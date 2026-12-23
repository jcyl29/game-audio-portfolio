import { projects } from "./projects.mjs";
import { videoPlayer, loadSoundcloud } from "./media-embeds.mjs";
import { disconnectPlayers } from "./media-playback.mjs";

export function initAdditionalProjects() {
  document.querySelectorAll("[data-additional-project]").forEach((entry) => {
    const project = projects[entry.dataset.additionalProject];
    const details = entry.querySelector("details");
    const media = entry.querySelector("[data-additional-media]");
    const placeholder = media.textContent;
    details.addEventListener("toggle", () => {
      disconnectPlayers(media);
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
}
