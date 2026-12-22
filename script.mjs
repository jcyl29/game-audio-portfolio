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

function soundcloudLink(project) {
  if (project.soundcloudUrl) return project.soundcloudUrl;
  if (!project.soundcloudId) return '';
  return 'https://w.soundcloud.com/player/?url=' +
    encodeURIComponent('https://api.soundcloud.com/tracks/' + project.soundcloudId);
}

function mediaLink(label, href) {
  const link = document.createElement('a');
  link.href = href;
  link.textContent = label;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

document.querySelectorAll('[data-dialog]').forEach(button => {
  const dialog = document.getElementById(button.dataset.dialog);
  const project = projects[dialog.dataset.project];
  const slot = dialog.querySelector('[data-video-slot]');
  const soundcloud = dialog.querySelector('[data-soundcloud]');

  const audioUrl = soundcloudLink(project);
  if (audioUrl) {
    soundcloud.replaceWith(mediaLink('Listen on SoundCloud ↗', audioUrl));
  }

  button.addEventListener('click', () => {
    if (project.videoId) {
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(project.videoId) + '?autoplay=1';
      iframe.title = project.title + ' audio reimagining';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      slot.replaceChildren(iframe);
    }
    dialog.showModal();
  });

  dialog.addEventListener('close', () => {
    slot.textContent = 'Video coming soon';
    button.focus();
  });
});

document.querySelectorAll('[data-additional-project]').forEach(entry => {
  const project = projects[entry.dataset.additionalProject];
  const media = entry.querySelector('[data-additional-media]');
  const links = [];
  if (project.videoId) {
    links.push(mediaLink('Watch on YouTube ↗', 'https://www.youtube.com/watch?v=' + encodeURIComponent(project.videoId)));
  }
  const audioUrl = soundcloudLink(project);
  if (audioUrl) links.push(mediaLink('Listen on SoundCloud ↗', audioUrl));
  if (links.length) media.replaceChildren(...links.flatMap((link, index) => index ? [' · ', link] : [link]));
});
