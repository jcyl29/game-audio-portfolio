import { projects } from "./projects.mjs";
import { mobileDialogQuery } from "./config.mjs";
import { videoPlayer, loadSoundcloud } from "./media-embeds.mjs";
import { disconnectPlayers } from "./media-playback.mjs";

export function initProjectDialogs() {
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
      disconnectPlayers(dialog);
      slot.textContent = "Video coming soon";
      soundcloud.replaceChildren();
      button.focus();
    });
  });
}
