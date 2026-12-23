// Shared settings for embedded media players.
export const youtube = {
  embedBaseUrl: "https://www.youtube-nocookie.com/embed/",
  parameters: { autoplay: "1" },
  allow:
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
  allowFullscreen: true,
  titleSuffix: "video",
};

export const soundcloud = {
  oembedUrl: "https://soundcloud.com/oembed",
  oembedFormat: "json",
  playerOrigin: "https://w.soundcloud.com",
  playerPath: "/player/",
  parameters: { visual: "false", show_artwork: "false" },
  allow: "autoplay",
  titleSuffix: "SoundCloud player",
  className: "soundcloud-player",
};

export const mobileDialogQuery = "(max-width: 600px)";
