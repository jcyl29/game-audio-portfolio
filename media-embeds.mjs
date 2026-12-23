import { youtube, soundcloud } from "./config.mjs";
import { connectYouTube, connectSoundCloud } from "./media-playback.mjs";

function createPlayer(src, title, settings) {
  const iframe = document.createElement("iframe");
  iframe.src = src;
  iframe.title = title + " " + settings.titleSuffix;
  iframe.allow = settings.allow;
  if (settings.allowFullscreen) iframe.allowFullscreen = true;
  if (settings.className) iframe.className = settings.className;
  return iframe;
}

export function videoPlayer(project) {
  const url = new URL(encodeURIComponent(project.videoId), youtube.embedBaseUrl);
  url.search = new URLSearchParams(youtube.parameters);
  url.searchParams.set("enablejsapi", "1");
  url.searchParams.set("origin", location.origin);
  const container = document.createElement("div");
  container.className = "video-slot";
  const frame = createPlayer(url.href, project.title, youtube);
  container.append(frame);
  // The caller inserts the container before the API finishes loading.
  connectYouTube(frame);
  return container;
}

export async function loadSoundcloud(container, project) {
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
    const frame = createPlayer(url.href, project.title, soundcloud);
    player.replaceChildren(frame);
    connectSoundCloud(frame);
  } catch {
    const link = document.createElement("a");
    link.href = project.soundcloudUrl;
    link.textContent = "Open on SoundCloud ↗";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    player.replaceChildren("SoundCloud player unavailable. ", link);
  }
}
