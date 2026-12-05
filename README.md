# Rainy Nights — A Little Piece of My Heart

A small, sequential birthday experience for Temoso, built with semantic HTML, CSS, and vanilla JavaScript. The current implementation includes the Phase 1 rainy-night opening and envelope, followed by the Phase 2 birthday letter.

## Run locally

Open the project folder in Visual Studio Code and use a local static server (for example, the Live Server extension). The site has no build step or runtime dependencies. Opening `index.html` directly may also work, but a local server is the recommended way to check relative asset paths.

## Project structure

```text
index.html
css/
  style.css         Shared design tokens, layout, envelope, and responsive styling
  animations.css    Opening interaction and reduced-motion behavior
js/
  app.js            Phase 1 interaction state and transition
  navigation.js     Reserved existing file; not used in Phase 1
  gallery.js        Reserved existing file; not used in Phase 1
  music.js          Reserved existing file; not used in Phase 1
  proposal.js       Reserved existing file; not used in Phase 1
assets/
  images/           Existing personal photos and videos
  audio/            Existing audio track
```

The existing media remains in place and is referenced using project-relative paths when introduced in a later approved phase. No external libraries, fonts, or media services are required by the current opening screen.

## Deployment

The project is a static site with no build command. Netlify deployment settings and verification steps will be documented when deployment preparation is in scope.

See [PROJECT_STATUS.md](PROJECT_STATUS.md) for the current phase, asset inventory, checks performed, and known limitations.
