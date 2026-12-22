import { projects } from './projects.mjs';

const navigation = document.querySelector('.navigation');
const toggle = navigation.querySelector('.menu-toggle');
const menu = navigation.querySelector('nav');

function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}

toggle.addEventListener('click', () => setMenu(menu.hidden));

document.addEventListener('click', event => {
  if (!navigation.contains(event.target) || event.target.closest('nav a')) {
    setMenu(false);
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});

function soundcloudEmbedUrl(project) {
  if (!project.soundcloudEmbed) return '';
  // Accept iframe HTML copied from SoundCloud or a JSON-escaped string.
  let html = project.soundcloudEmbed.trim();
  try {
    if (html.startsWith('"')) html = JSON.parse(html);
  } catch {
    // Continue with the copied HTML.
  }
  html = html.replace(/\\+"/g, '"').replace(/\\+'/g, "'");
  const iframe = new DOMParser().parseFromString(html, 'text/html').querySelector('iframe');
  if (!iframe) return '';
  try {
    const url = new URL(iframe.getAttribute('src'));
    return url.origin === 'https://w.soundcloud.com' && url.pathname === '/player/'
      ? url.href : '';
  } catch {
    return '';
  }
}

function soundcloudSource(project) {
  if (soundcloudEmbedUrl(project)) return soundcloudEmbedUrl(project);
  if (project.soundcloudUrl) return project.soundcloudUrl;
  return /^\d+$/.test(project.soundcloudId)
    ? 'https://api.soundcloud.com/tracks/' + project.soundcloudId
    : '';
}

function videoPlayer(project) {
  const iframe = document.createElement('iframe');
  iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(project.videoId) + '?autoplay=1';
  iframe.title = project.title + ' video';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  const container = document.createElement('div');
  container.className = 'video-slot';
  container.append(iframe);
  return container;
}

async function loadSoundcloud(container, project) {
  const source = soundcloudSource(project);
  if (!source) return;
  const player = document.createElement('div');
  player.textContent = 'Loading SoundCloud player…';
  container.replaceChildren(player);
  try {
    let src = soundcloudEmbedUrl(project);
    if (!src) {
      const endpoint = new URL('https://soundcloud.com/oembed');
      endpoint.searchParams.set('format', 'json');
      endpoint.searchParams.set('url', source);
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error('SoundCloud oEmbed unavailable');
      const data = await response.json();
      src = soundcloudEmbedUrl({ soundcloudEmbed: data.html });
    }
    if (!src) throw new Error('Invalid SoundCloud player');
    const iframe = document.createElement('iframe');
    const playerUrl = new URL(src);
    playerUrl.searchParams.set('visual', 'false');
    playerUrl.searchParams.set('show_artwork', 'false');
    iframe.src = playerUrl.href;
    iframe.className = 'soundcloud-player';
    iframe.title = project.title + ' SoundCloud player';
    iframe.allow = 'autoplay';
    iframe.width = '100%';
    iframe.height = '166';
    player.replaceChildren(iframe);
  } catch {
    const link = document.createElement('a');
    link.href = source;
    link.textContent = 'Open on SoundCloud ↗';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    player.replaceChildren('SoundCloud player unavailable. ', link);
  }
}

document.querySelectorAll('[data-dialog]').forEach(button => {
  const dialog = document.getElementById(button.dataset.dialog);
  const project = projects[dialog.dataset.project];
  const slot = dialog.querySelector('[data-video-slot]');
  const soundcloud = dialog.querySelector('[data-soundcloud]');

  const overview = dialog.querySelector('.dialog-overview');
  const breakdown = dialog.querySelector('.dialog-links > a');
  const mobile = matchMedia('(max-width: 600px)');

  function fitOverview() {
    overview.hidden = false;
    if (!dialog.open || !mobile.matches) return;
    const bottom = breakdown.getBoundingClientRect().bottom -
      dialog.getBoundingClientRect().top + dialog.scrollTop;
    overview.hidden = bottom + 16 > dialog.clientHeight;
  }

  const observer = new ResizeObserver(fitOverview);
  observer.observe(dialog);
  observer.observe(soundcloud);
  mobile.addEventListener('change', fitOverview);

  button.addEventListener('click', () => {
    if (project.videoId) slot.replaceChildren(videoPlayer(project));
    loadSoundcloud(soundcloud, project);
    dialog.showModal();
    dialog.scrollTop = 0;
    fitOverview();
  });

  dialog.addEventListener('close', () => {
    slot.textContent = 'Video coming soon';
    soundcloud.replaceChildren();
    button.focus();
  });
});

document.querySelectorAll('[data-additional-project]').forEach(entry => {
  const project = projects[entry.dataset.additionalProject];
  const details = entry.querySelector('details');
  const media = entry.querySelector('[data-additional-media]');
  const placeholder = media.textContent;
  details.addEventListener('toggle', () => {
    media.replaceChildren();
    if (!details.open) {
      media.textContent = placeholder;
      return;
    }
    if (project.videoId) media.append(videoPlayer(project));
    if (soundcloudSource(project)) {
      const audio = document.createElement('div');
      audio.className = 'soundcloud-slot';
      media.append(audio);
      loadSoundcloud(audio, project);
    }
    if (!media.childNodes.length) media.textContent = placeholder;
  });
});
