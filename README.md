# Justin’s game audio portfolio

A static, responsive portfolio built with HTML, CSS, and minimal JavaScript using an ES module. No installation or build step is required.

## Preview

Run from this directory:

```sh
python3 -m http.server 8765
```

Open [http://localhost:8765](http://localhost:8765).

## Customize

- Edit the name, hero, About, and contact placeholders in `index.html`.
- Edit project descriptions in the dialogs in `index.html` and the sections in `breakdown.html`.
- Edit `projects.mjs` to set each project's YouTube `videoId` and SoundCloud `soundcloudUrl` (track URL). Leave missing values empty for placeholders. Players load when a featured dialog or Additional Work entry opens.
- Edit `config.mjs` to change shared iframe settings. SoundCloud URLs are resolved through oEmbed.
- Replace the original placeholder illustrations in `assets/` with project thumbnails. Update the image paths and dimensions in `index.html` if needed.
- Replace the Discord and email placeholder text with links to the supplied contact details before launch.
- Adjust colors, typography, and breakpoints in `styles.css`.

Deploy the HTML, CSS, JavaScript, and `assets/` directory together to any static hosting service. Keep `breakdown.html` alongside `index.html` for the project links.
