# myluv4u — A Little Piece of My Heart

A small, sequential birthday experience for Temoso, built with semantic HTML, CSS, and vanilla JavaScript. It includes the rainy-night opening and envelope, the birthday letter, a one-at-a-time memories gallery, a local music chapter, a second envelope with the owner-provided proposal, and a closing birthday message. Gallery captions are temporary placeholders pending owner copy.

## Run locally

Open the project folder in Visual Studio Code and use a local static server (for example, the Live Server extension). The site has no build step or runtime dependencies. Opening `index.html` directly may also work, but a local server is the recommended way to check relative asset paths.

## Project structure

```text
index.html
css/
  style.css         Shared design tokens, layout, envelope, and responsive styling
  animations.css    Chapter transitions and reduced-motion behavior
js/
  app.js            Envelope, letter, gallery, music, proposal, and closing transitions
  navigation.js     Reserved; not used yet
  gallery.js        Phase 3 selected media, navigation, and playback controls
  music.js          Local audio playback, seeking, progress, and errors
  proposal.js       Reserved; not used yet
assets/
  rain-window.svg  Custom moonlit rain-window scene used as the ambient backdrop
  images/           Existing personal photos and videos
  audio/            Existing audio track
```

Personal media remains in place and is served from project-relative paths. No external libraries, fonts, or media services are used.

See [ASSET_INVENTORY.md](ASSET_INVENTORY.md) for media formats, dimensions, durations, and the current gallery selection.

## Deployment

The project is a static site with no build command. Netlify deployment settings and verification steps will be documented when deployment preparation is in scope.

See [PROJECT_STATUS.md](PROJECT_STATUS.md) for the current phase, asset inventory, checks performed, and known limitations.
