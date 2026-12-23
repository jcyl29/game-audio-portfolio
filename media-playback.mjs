const mediaPlayers = new Map();
let youtubeApi;
let soundcloudApi;

function loadScript(src, ready) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.addEventListener("error", reject, { once: true });
    ready(resolve, script);
    document.head.append(script);
  });
}

function loadYouTubeApi() {
  youtubeApi ??= loadScript("https://www.youtube.com/iframe_api", (resolve) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
  });
  return youtubeApi;
}

function loadSoundCloudApi() {
  soundcloudApi ??= loadScript("https://w.soundcloud.com/player/api.js", (resolve, script) => {
    script.addEventListener("load", () => resolve(window.SC), { once: true });
  });
  return soundcloudApi;
}

function pauseOtherPlayers(current) {
  for (const [frame, pause] of mediaPlayers) {
    if (!frame.isConnected) {
      mediaPlayers.delete(frame);
    } else if (frame !== current) {
      pause();
    }
  }
}

export async function connectYouTube(frame) {
  try {
    const YT = await loadYouTubeApi();
    if (!frame.isConnected) return;
    new YT.Player(frame, {
      events: {
        onReady: (event) => {
          if (!frame.isConnected) return;
          mediaPlayers.set(frame, () => event.target.pauseVideo());
          if (event.target.getPlayerState() === YT.PlayerState.PLAYING) pauseOtherPlayers(frame);
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.PLAYING && frame.isConnected) pauseOtherPlayers(frame);
        },
      },
    });
  } catch (error) {
    console.warn("YouTube playback coordination unavailable", error);
  }
}

export async function connectSoundCloud(frame) {
  try {
    const SC = await loadSoundCloudApi();
    if (!frame.isConnected) return;
    const widget = SC.Widget(frame);
    mediaPlayers.set(frame, () => widget.pause());
    widget.bind(SC.Widget.Events.PLAY, () => {
      if (frame.isConnected) pauseOtherPlayers(frame);
    });
  } catch (error) {
    console.warn("SoundCloud playback coordination unavailable", error);
  }
}

export function disconnectPlayers(container) {
  for (const frame of mediaPlayers.keys()) {
    if (container.contains(frame)) mediaPlayers.delete(frame);
  }
}
