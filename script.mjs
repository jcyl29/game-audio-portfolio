import { projects } from "./projects.mjs";
import { youtube, soundcloud, mobileDialogQuery } from "./config.mjs";

const navigation = document.querySelector(".navigation");
const toggle = navigation.querySelector(".menu-toggle");
const menu = navigation.querySelector("nav");

function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
}

toggle.addEventListener("click", () => setMenu(menu.hidden));

document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target) || event.target.closest("nav a")) {
    setMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});

function createPlayer(src, title, settings) {
  const iframe = document.createElement("iframe");
  iframe.src = src;
  iframe.title = title + " " + settings.titleSuffix;
  iframe.allow = settings.allow;
  if (settings.allowFullscreen) iframe.allowFullscreen = true;
  if (settings.className) iframe.className = settings.className;
  return iframe;
}

function videoPlayer(project) {
  const url = new URL(encodeURIComponent(project.videoId), youtube.embedBaseUrl);
  url.search = new URLSearchParams(youtube.parameters);
  const container = document.createElement("div");
  container.className = "video-slot";
  container.append(createPlayer(url.href, project.title, youtube));
  return container;
}

async function loadSoundcloud(container, project) {
  if (!project.soundcloudUrl) return;
  const player = document.createElement("div");
  player.textContent = "Loading SoundCloud player…";
  container.replaceChildren(player);

  try {
    const endpoint = new URL(soundcloud.oembedUrl);
    endpoint.searchParams.set("format", soundcloud.oembedFormat);
    endpoint.searchParams.set("url", project.soundcloudUrl);
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error("SoundCloud oEmbed unavailable");
    const data = await response.json();
    const markup = new DOMParser().parseFromString(data.html, "text/html");
    const src = markup.querySelector("iframe")?.getAttribute("src");
    const url = new URL(src);
    if (url.origin !== soundcloud.playerOrigin || url.pathname !== soundcloud.playerPath) {
      throw new Error("Invalid SoundCloud player");
    }
    for (const [key, value] of Object.entries(soundcloud.parameters)) {
      url.searchParams.set(key, value);
    }
    player.replaceChildren(createPlayer(url.href, project.title, soundcloud));
  } catch {
    const link = document.createElement("a");
    link.href = project.soundcloudUrl;
    link.textContent = "Open on SoundCloud ↗";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    player.replaceChildren("SoundCloud player unavailable. ", link);
  }
}

document.querySelectorAll("[data-dialog]").forEach((button) => {
  const dialog = document.getElementById(button.dataset.dialog);
  const project = projects[dialog.dataset.project];
  const slot = dialog.querySelector("[data-video-slot]");
  const soundcloud = dialog.querySelector("[data-soundcloud]");

  const overview = dialog.querySelector(".dialog-overview");
  const breakdown = dialog.querySelector(".dialog-links > a");
  const mobile = matchMedia(mobileDialogQuery);
  const dialogInner = dialog.querySelector(".dialog-inner");

  function fitOverview() {
    overview.hidden = false;
    if (!dialog.open || !mobile.matches) return;
    const bottom =
      breakdown.getBoundingClientRect().bottom -
      dialog.getBoundingClientRect().top +
      dialog.scrollTop;
    const bottomPadding = parseFloat(getComputedStyle(dialogInner).paddingBottom);
    overview.hidden = bottom + bottomPadding > dialog.clientHeight;
  }

  const observer = new ResizeObserver(fitOverview);
  observer.observe(dialog);
  observer.observe(soundcloud);
  mobile.addEventListener("change", fitOverview);

  button.addEventListener("click", () => {
    if (project.videoId) slot.replaceChildren(videoPlayer(project));
    loadSoundcloud(soundcloud, project);
    dialog.showModal();
    dialog.scrollTop = 0;
    fitOverview();
  });

  dialog.addEventListener("close", () => {
    slot.textContent = "Video coming soon";
    soundcloud.replaceChildren();
    button.focus();
  });
});

document.querySelectorAll("[data-additional-project]").forEach((entry) => {
  const project = projects[entry.dataset.additionalProject];
  const details = entry.querySelector("details");
  const media = entry.querySelector("[data-additional-media]");
  const placeholder = media.textContent;
  details.addEventListener("toggle", () => {
    media.replaceChildren();
    if (!details.open) {
      media.textContent = placeholder;
      return;
    }
    if (project.videoId) media.append(videoPlayer(project));
    if (project.soundcloudUrl) {
      const audio = document.createElement("div");
      audio.className = "soundcloud-slot";
      media.append(audio);
      loadSoundcloud(audio, project);
    }
    if (!media.childNodes.length) media.textContent = placeholder;
  });
});
