# Justin’s game audio portfolio

A static, responsive portfolio built with HTML, CSS, and minimal JavaScript using an ES module. No installation or build step is required.

## Preview

Run from this directory:

```sh
python3 -m http.server 8765
```

Open [http://localhost:8765](http://localhost:8765).

## Development formatting

Install the development tools with pnpm:

```sh
pnpm install
pnpm run check
pnpm format
pnpm run hooks:install
```

`check` runs Oxfmt formatting checks for HTML, CSS, JavaScript, and ES modules, followed by Oxlint for JavaScript. `format` writes formatted files. The optional `hooks:install` command enables the repository's pre-commit check in your local Git configuration. Use Node.js 20.19+ or 22.12+.

The static site can be hosted without installing these tools.

## Customize

- Edit the name, hero, About, and contact placeholders in `index.html`.
- Edit project descriptions in the dialogs in `index.html` and the sections in `breakdown.html`.
- Edit `projects.mjs` to set each project's YouTube `videoId` and SoundCloud `soundcloudUrl` (track URL). Leave missing values empty for placeholders. Players load when a featured dialog or Additional Work entry opens.
- Edit `config.mjs` to change shared iframe settings. SoundCloud URLs are resolved through oEmbed.
- Replace the original placeholder illustrations in `assets/` with project thumbnails. Update the image paths and dimensions in `index.html` if needed.
- Replace the Discord and email placeholder text with links to the supplied contact details before launch.
- Adjust colors, typography, and breakpoints in `styles.css`.

Deploy the HTML, CSS, JavaScript, and `assets/` directory together to any static hosting service. Keep `breakdown.html` alongside `index.html` for the project links.
