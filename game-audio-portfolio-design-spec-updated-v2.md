# Game Audio Portfolio --- Website Design Specification

## 1. Purpose and Positioning

Create a concise, polished portfolio that introduces Justin as a **Game
Composer & Sound Designer** and helps indie game developers, game-jam
teams, small studios, and creative collaborators understand the work and
get in touch.

This is a creative collaboration portfolio, not a traditional résumé
website.

### Primary positioning

**Title:** Game Composer & Sound Designer

**Hero copy:**

> Creating music and sound that bring game worlds to life. Seeking
> opportunities to collaborate with indie developers and game-jam teams.

The wording should communicate active interest in collaboration rather
than passive availability.

### Supporting background

-   Software engineering experience is a secondary differentiator, not
    the main identity.
-   Mention software engineering briefly in the About section as a
    complementary technical perspective when collaborating with game
    developers.
-   Do not mention engineering in the hero or project cards.
-   Do not advertise programming as a service or imply that the
    portfolio is seeking software engineering roles.
-   Include previous voice acting and on-camera acting experience in the
    About narrative as part of the creative journey. Do not present
    voice acting as a service being solicited.

## 2. Site Structure

Build a single-page portfolio with these sections:

1.  Header and navigation
2.  Hero
3.  Projects
4.  About
5.  Contact

Use semantic HTML and clear section IDs for navigation.

## 3. Header and Navigation

-   Place the name/logo on the left and a compact hamburger menu on the
    right.
-   Menu links: Projects, About, Contact.
-   Clicking a link should smooth-scroll to the relevant section and
    close the menu.
-   Close the menu when the user clicks outside it or presses Escape.
-   Clicking the name/logo returns to the top of the page.
-   Ensure keyboard accessibility, visible focus states, and sensible
    focus behavior.

## 4. Hero

-   Display the user's name as a placeholder until final copy is
    supplied.

-   Prominently display: **Game Composer & Sound Designer**.

-   Use the approved supporting copy:

    > Creating music and sound that bring game worlds to life. Seeking
    > opportunities to collaborate with indie developers and game-jam
    > teams.

### Background treatment

-   Use a dark, atmospheric, CSS-only background.
-   Build a subtle starfield or abstract texture with layered
    radial/linear gradients and pseudo-elements.
-   Use a deep navy/charcoal base with restrained accents and high text
    contrast.
-   Avoid literal spaceships or recognizable game imagery, neon, heavy
    glow, and gamer-HUD styling.

## 5. Projects

Use the section heading **Projects** (not "Selected Projects").

Present two prominent featured-project cards:

1.  **Star Fox --- Audio Reimagining**
2.  **Black Myth: Wukong --- Audio Reimagining**

Both projects may use the same "Audio Reimagining" descriptor for
consistency. Keep these as the primary focus: they are the strongest,
most substantial demonstrations of the user's game-audio work.

Below the featured projects, add a visually quieter **Additional Work**
section. This section should accommodate work that demonstrates other
musical abilities or technical exploration without making it compete
with the two featured projects.

Initial Additional Work entries:

1.  **Perpetual Motion --- György Kurtág**
    -   A video recording of a piano performance from Piano Literature
        class.
    -   The recording is a live/classroom-style video, not a studio
        production. The notes are audible and come through clearly.
    -   Present it honestly as a piano performance; do not imply
        studio-quality recording.
    -   The piece demonstrates piano playing, reading fluency, rhythmic
        consistency, and the ability to recognize and execute its
        repeating, ascending-and-descending keyboard pattern.
    -   Do not frame the performance as a memorization showcase. The
        performer reads the score while playing and relies on
        recognizing the pattern rather than memorizing every note.
    -   Include the video only if its audio and performance remain clear
        enough to make a positive impression.
2.  **Axelay --- Cosmic Dance**
    -   A music reinterpretation / synthesis study, not an original
        composition.
    -   Its main technical value is the Reaktor instrument the user
        built for the exercise.
    -   The finished piece has some unnatural transitions and is not as
        polished or compelling as the featured Star Fox project.
    -   Keep its presentation modest and accurately describe it as an
        exploration of synthesis and Reaktor instrument building.
    -   Do not present it as a flagship composition or imply that the
        music is original.

The Additional Work section should use a smaller, simpler presentation
than the featured project cards. It may use compact entries with a
thumbnail or video still, title, concise description, and a link or
embedded media where appropriate. Do not force these pieces into the
same full project-card treatment as Star Fox and Wukong.

### Project card design

Each card should include:

-   16:9 thumbnail.
-   Subtle play overlay.
-   Project title.
-   One concise sentence describing the work.
-   Accurate contribution tags.
-   Entire card clickable.

Recommended thumbnail dimensions: 1920 × 1080. Use WebP or JPEG and
`object-fit: cover`.

Actual thumbnails, videos, audio links, URLs, and detailed writeups will
be inserted later. Use clear placeholders for now.

### Project 1: Star Fox --- Audio Reimagining

**Short description:**

> A complete audio reimagining of a scene from Star Fox (1993),
> featuring original music and sound design.

**Contributions:**

-   Original music composition.
-   Sound effects, including lasers and explosions.
-   Character vocalizations and radio-style elements.
-   A subtle musical nod to the original Corneria theme.

The Corneria reference is an Easter egg, not the basis of the
composition. Do not imply official affiliation with Nintendo or the
original game's developers.

### Project 2: Black Myth: Wukong --- Audio Reimagining

This project is a complete audio reimagining of a five-minute animated
sequence, with music, sound effects, ambience, Foley, and character
performances.

**Short description:**

> A complete audio reimagining of a five-minute animated sequence,
> featuring orchestral music arrangements, original sound design, Foley,
> ambience, and character performances.

**Scope:** 5-minute animation · 22 scenes

The scene count is verified: the project writeup explicitly states that
the animation was divided into 22 scenes, and the breakdown numbers them
consecutively from 1 through 22.

#### Music arrangement and orchestration

-   Recreated and arranged substantial portions of *Celestial Symphony*
    using a fan-made piano reduction transcribed into MIDI as a starting
    point.
-   Expanded the piano reduction into a fuller arrangement using Logic
    Pro software instruments, including strings, brass, woodwinds, and
    percussion.
-   Identified missing percussion by comparing the reduction against the
    original recording, then selected and incorporated suitable sounds.
-   Transcribed *Unfinished* by ear, using memory of the piece and a
    pitch-detection tool to work out the notes.
-   Structured the music into approximately eight sections aligned with
    moments in the animation.
-   Used instrument groups, bus routing, reverb sends, and automation to
    shape the orchestral space and musical transitions.

Describe this contribution as transcription, arrangement, and
orchestration/reconstruction---not original composition.

#### Sound design

-   Designed and layered creature vocalizations, impacts, magical
    effects, and environmental sounds.
-   Combined and processed source sounds to create distinctive
    creatures. Examples include:
    -   Hawk, walrus, and crocodile layers for a monstrous bird.
    -   Emu, hawk, and vulture layers for a nine-headed bird.
    -   Snake hiss and puma sounds for a red snake.
    -   Macaque and human vocalizations for Wukong and his clones.
-   Used techniques such as pitch shifting, time stretching, EQ,
    transient shaping, reverb, and spatial placement.
-   Designed specific effects for actions and magical events, including
    Wukong's staff materializing from his ear.

#### Foley

-   Recorded custom Foley for character movement, clothing, footsteps,
    and object interactions.
-   Used blanket recordings to create cape and clothing movement.
-   Built a makeshift damp cave-floor surface from an oven tray, gravel,
    flooring, sponge, and water to record footsteps.
-   Recorded ceramic bowls and glasses for the feast scene.
-   Also recorded hand claps, footsteps, and other physical
    interactions.

#### Voice acting and vocal design

-   Performed dialogue for all characters in the ending sequence,
    including Wukong, Erlang, and Buddha.
-   Recorded and processed character voices using effects such as pitch
    shifting and reverb to establish distinct character identities.
-   Designed additional creature vocalizations and vocal efforts using a
    combination of sourced animal and human sounds, edited and layered
    to fit the characters and action.

Distinguish the user's performed character dialogue from creature vocal
efforts created using sourced audio. Do not imply that every creature
sound was personally voiced.

#### Ambience and mixing

-   Built environmental ambience to establish locations and continuity
    between scenes.
-   Used different reverb treatments according to the environment
    depicted.
-   Grouped instruments into buses (for example, strings, brass,
    percussion, and woodwinds).
-   Used reverb sends, automation, and spatial processing to create
    cohesive environments.
-   Applied binaural panning to follow moving creatures and combatants.
    In the combat sequence, automated weapon-impact panning to follow
    the circular movement of six combatants.

#### Suggested contribution tags

-   Music Arrangement
-   Orchestration
-   Sound Design
-   Foley
-   Voice Acting

These tags reflect the work documented in the project writeup. Do not
use "Original Composition" for the Wukong music contribution.

### Project modals

Use the native HTML `<dialog>` element.

Each project modal should include:

-   YouTube video embed.
-   SoundCloud link to a score-only version, where applicable.
-   Link to a detailed project breakdown.
-   Clear close control.

Behavior:

-   Open the modal when the project card is clicked.
-   Attempt autoplay after the user clicks the card, but do not depend
    on autoplay being permitted.
-   Stop or reset the video when the dialog closes.
-   Support Escape and keyboard interaction.
-   Manage focus appropriately when opening and closing.

Responsive behavior:

-   Desktop: centered overlay.
-   Mobile: near-full-screen or full-screen presentation.
-   Prioritize the video on mobile.
-   Keep the close control easy to reach.
-   Keep secondary links accessible.
-   Prevent horizontal scrolling.

## 6. About

The About section should feel personal and conversational, not like a
résumé or formal artist statement. Aim for two or three short
paragraphs.

### Narrative direction

Build the story around this progression:

1.  **Early connection to game music:** Music was part of childhood. The
    user felt an emotional connection to 8-bit Nintendo music, including
    *Super Mario Bros.* and the original NES *Ninja Gaiden*. The
    emotional connection came before knowing who composed the music.
2.  **Soundtracks that stay:** When a game's soundtrack resonates, the
    user seeks it out and listens repeatedly, sometimes for weeks. It
    can become the background to studying or coding. Repeated listening
    makes melodies so familiar that they are unconsciously hummed.
3.  **Discovering composers:** Curiosity about the people behind the
    music developed later. Nobuo Uematsu (*Final Fantasy*, *Chrono
    Trigger*) was a major influence; Michiru Yamane (*Castlevania*) was
    another.
4.  **A long interlude:** There was an approximately 20-year period
    between the childhood connection to game music and seriously
    pursuing music. Much of adult life focused on software engineering.
    Music remained important, even when it was not an active creative
    pursuit.
5.  **Creative reawakening:** The user eventually felt drawn back toward
    creative work. This renewed interest included a period of voice
    acting and on-camera acting before music became the central focus.
6.  **Present day:** The user is pursuing music more seriously through
    studies in music technology, synthesis, composition, and scoring for
    visual media, while developing game-composition and sound-design
    skills through original projects.
7.  **Technical perspective:** Briefly mention software engineering as a
    complementary perspective that can be useful when collaborating with
    game developers.

### Tone and guardrails

-   Let the story communicate the creative reawakening without relying
    on grandiose language.
-   Do not compare the user with "typical gamers."
-   Do not imply that the user stopped caring about music during the
    long interlude.
-   Do not make the About section read like a technical résumé.
-   Do not list employers, years of experience, or engineering
    technologies.
-   Keep the story genuine, concise, and grounded.

## 7. Contact

-   Discord is the primary contact method, particularly for game-jam
    collaboration.
-   Email is secondary.
-   Use placeholders until the actual Discord handle and email address
    are supplied.

Suggested invitation:

> Interested in working together? Get in touch.

Make contact methods easy to find and use.

## 8. Visual Design

### Direction

Use a minimalist visual direction.

-   Dark background.
-   Serif typography for headings.
-   Clean, readable body typography.
-   Google Fonts may be loaded.
-   Deep navy/charcoal, warm off-white or cream text, muted gray, and
    restrained purple accents.
-   Subtle borders and generous whitespace.
-   No light/dark toggle is needed.

Avoid:

-   Literal spaceships or game imagery in the hero.
-   Neon colors.
-   Heavy glow effects.
-   Gamer HUD or interface styling.
-   Excessive animation or decoration.

### Responsive layout

Design mobile-first. Desktop should adapt from the mobile layout rather
than dictate it.

-   Stack project cards on mobile.
-   Allow cards to sit side-by-side on wider screens.
-   Ensure readable typography and comfortable touch targets.
-   Ensure modals work well on small screens.
-   Avoid horizontal overflow.

## 9. Technical Requirements

-   Plain semantic HTML and CSS, with minimal vanilla JavaScript in
    ES modules using the `.mjs` extension. Keep content in HTML.
-   No external JavaScript or CSS frameworks or unnecessary libraries.
-   Use native browser capabilities wherever practical:
    -   `<dialog>` for project modals.
    -   `<nav>` for navigation.
    -   `<main>`, `<section>`, and `<article>` for page structure.
    -   `<button>` for actions.
    -   `<a>` for navigation and external links.
    -   `<iframe>` for video embeds.

### Accessibility

-   Keyboard support for all interactive elements.
-   Visible focus indicators.
-   Appropriate focus management for dialogs and navigation.
-   Descriptive alt text for meaningful images.
-   Sufficient text contrast.
-   Respect `prefers-reduced-motion`.

### Performance

-   Keep the site lightweight.
-   Optimize images.
-   Lazy-load video embeds or defer loading until a modal opens where
    practical.
-   Avoid unnecessary dependencies and heavy effects.

## 10. Initial Scope and Acceptance Criteria

The initial version should include:

-   Responsive single-page layout.
-   Header and navigation.
-   Hero.
-   Two prominent featured-project cards.
-   A smaller Additional Work section for the Kurtág piano performance
    and Axelay/Reaktor study.
-   Functional project modals for the featured projects; use a
    proportionate, simpler media treatment for Additional Work.
-   About section.
-   Contact section.
-   Placeholders for missing assets, links, and contact information.

Do not delay the first launch for a demo reel, elaborate animations, or
extensive copywriting.

### Acceptance criteria

-   The site clearly identifies the user as a Game Composer & Sound
    Designer.
-   Visitors quickly understand the type of work and the invitation to
    collaborate.
-   Both featured projects are presented accurately and remain the
    visual focus of the Projects section.
-   Additional Work is visually secondary and includes the Kurtág piano
    performance and Axelay/Reaktor synthesis study without presenting
    either as a flagship game-audio project.
-   The Kurtág entry is described as a piano performance and its
    recording is represented honestly as a clear live/classroom video,
    not studio-quality audio.
-   The Axelay entry is described as a synthesis/Reaktor instrument
    exploration, not an original composition; do not hide or overstate
    its limitations.
-   Star Fox communicates original music and sound design.
-   Black Myth: Wukong communicates music
    transcription/arrangement/orchestration, sound design, Foley,
    ambience, and voice acting.
-   The Wukong project scope is accurately stated as a five-minute
    sequence divided into 22 scenes.
-   The Wukong voice-acting description distinguishes performed
    character dialogue from sourced and processed creature
    vocalizations.
-   Project modals work on desktop and mobile.
-   The About section communicates the personal creative journey,
    including the long interlude and return to music.
-   Contact methods are easy to find.
-   The site is responsive, accessible, and lightweight.
-   The implementation uses semantic HTML, CSS, and vanilla JavaScript
    without unnecessary dependencies.
