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

document.querySelectorAll('[data-dialog]').forEach(button => {
  const dialog = document.getElementById(button.dataset.dialog);
  const project = projects[dialog.dataset.project];
  const slot = dialog.querySelector('[data-video-slot]');
  const soundcloud = dialog.querySelector('[data-soundcloud]');

  if (project.soundcloudUrl || project.soundcloudId) {
    const link = document.createElement('a');
    link.href = project.soundcloudUrl || (
      'https://w.soundcloud.com/player/?url=' +
      encodeURIComponent('https://api.soundcloud.com/tracks/' + project.soundcloudId)
    );
    link.textContent = 'Listen on SoundCloud ↗';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    soundcloud.replaceWith(link);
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
