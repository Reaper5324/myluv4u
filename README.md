# myluv4u — A Little Piece of My Heart

A small, sequential birthday experience for Temoso, built with semantic HTML, CSS, and vanilla JavaScript. It includes the rainy-night opening and envelope, the birthday letter, a one-at-a-time memories gallery, a local music chapter, the proposal reveal, and a closing birthday message. The ten selected gallery slides carry short, affectionate captions.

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
  gallery.js        Phase 3 selected media, navigation, and playback controls
  music.js          Local audio playback, seeking, progress, and errors
assets/
  favicon.svg       myluv4u browser icon
  rain-window.svg   Custom moonlit rain-window scene used as the ambient backdrop
  images/           Existing personal photos and videos
  audio/            Existing audio track
_headers            Browser caching and revalidation rules for Netlify
netlify.toml        Netlify publish-directory configuration
```

Personal media remains in place and is served from project-relative paths. No external libraries, fonts, or media services are used. Both proposal choices lead to the same closing page. Choosing YES or NO submits the answer to the `proposal-answer` Netlify Form. Netlify stores submissions in the site Forms dashboard. Email delivery requires a deployed site and an email notification configured for `proposal-answer`. The page tells Temoso that submissions are stored in Netlify Forms.

See [ASSET_INVENTORY.md](ASSET_INVENTORY.md) for media formats, dimensions, durations, and the current gallery selection.

## Performance and caching

The song file is requested only when the visitor enters the music chapter. Gallery media loads one item at a time, and videos use metadata preloading. Netlify caches media in the browser for a day and revalidates app code on each visit; the Netlify CDN also caches static assets and invalidates them on new deploys.

## Deploy on Netlify

This is a static site with no build command. `netlify.toml` sets the project root (`.`) as the publish directory; `_headers` applies the cache rules.

For a Git-connected site, select the repository root as the base directory, leave the build command empty, and set the publish directory to `.`. For a manual deployment, publish this project folder with a recent Netlify CLI and review a preview deploy before publishing.

**Large-media deployment check:** the existing MP3 is about 60 MB and the largest video is about 12 MB. Netlify warns that files over 10 MB may fail to upload or may not work well on its CDN, so a deploy has not been attempted or verified. Keep the original files intact and verify these media files in a preview deploy before sharing the site. Browser caching improves repeat visits; it does not remove this deploy-size limitation.

### After deploying

- Open the deploy URL on desktop and mobile and complete the full journey.
- Open the second envelope and confirm the proposal appears.
- Select either answer and confirm it reaches the closing message.
- In Netlify, enable automatic form detection under **Forms > Form detection**, then redeploy so Netlify scans the form.
- In Netlify, open **Forms > Submission notifications > Add notification**, select the `proposal-answer` form, and add `maswikanengshaun@gmail.com` as the email recipient. Confirm the address if Netlify requests it.
- Play and seek the song, and play at least one gallery video.
- Check the browser console and network panel for missing files or failed range requests.
- Confirm that HTML/CSS/JavaScript revalidate and media responses carry the configured cache headers.
- Test the deploy again in Firefox as well as Chromium browsers.

See [PROJECT_STATUS.md](PROJECT_STATUS.md) for the current phase, asset inventory, checks performed, and known limitations.
