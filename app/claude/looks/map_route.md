# Look: Map Route (3D map)

**Suits:** Trips and places: getting from A to B, where something is, a journey told on a map.

The user picked this look in Vizavi Studio. Build the whole video in it – it is binding, like a saved style: palette, type, layout, texture, motion and the Never list. Keep the content, story and timing from the narration and the brief; adapt the layout to this project's frame size(s). Look at `look/` (three frames of the look) first.

Build it with the **HTML engine** (canvas/SVG/DOM; see ENGINE_html.md). Rules below are written per frame size fraction, so they hold for 9:16, 16:9 and 1:1 alike.

## The look
- A clean white 3D city seen from above at an angle: white blocks with soft shadows, green parks, a light blue river, small grey place labels.
- One coloured route (accent, e.g. #2F7CF6) with a moving dot; a red pin; a white rounded ETA card with an icon and a destination card, Inter.
- Soft daylight, no textures, no clutter.

## How it moves
- The route draws itself start → destination while the camera follows the moving dot; the ETA counts down.
- The pin drops with a bounce, the destination card pops, the camera pulls back to show the whole trip, then holds.

## Never
- Real map tiles, logos of map apps or real street data you don't have – names are decoration unless the user gave them.
- More than one route, extra arrows or callouts.
- Dark mode or neon.

## Frame sizes
9:16: the route runs bottom to top, cards top and middle. 16:9: route runs left to right, cards on the right. 1:1: diagonal route.

## Working example (`look/example/`)
A finished, working scene in this look (fixed 1080×1920 unless it says otherwise), adapted from Artem Novitckii's claude-animation-skills (MIT, `look/example/LICENSE.txt`). Read it for technique – how the shapes, textures, light and motion are made – then build this project's own scenes from the narration and brief. Never ship the example scene itself.

## Wiring it into the HTML engine
- Copy what you use into `episode/`: your page and scripts, and `look/vendor/three/` (three.js r169 + the addons the example imports) as `episode/vendor/...`. Everything stays local – no CDN.
- Load `vz.js` first and put everything visible inside `<div id="stage">`.
- Time comes only from the renderer: three.js draws in `VZ.onFrame(t => renderAt(t))`; remove `hf-seek` listeners, `requestAnimationFrame` loops, `performance.now()` and `?render=1` switches. Async setup → `VZ.waitFor(promise)`.
- Fonts: use the `@font-face` rules below (`assets/`), not the example's `fonts/` paths.
- Captions and cues follow the narration: `VZ.words` (final word timing), caption text as DOM text with `data-vz-caption`.
- Several sizes ordered → `responsive: true` and recompose per aspect (camera aspect `VZ.W / VZ.H`, `renderer.setSize(VZ.W, VZ.H, false)`).
- WebGL renders slower than 2D: keep geometry and post-processing modest, check stills before the full render.

## Fonts (already in this project's `assets/`)
```css
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 500; font-display: block; src: url(assets/inter-latin-500-normal.woff2) format('woff2'); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 500; font-display: block; src: url(assets/inter-latin-ext-500-normal.woff2) format('woff2'); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 600; font-display: block; src: url(assets/inter-latin-600-normal.woff2) format('woff2'); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 600; font-display: block; src: url(assets/inter-latin-ext-600-normal.woff2) format('woff2'); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 700; font-display: block; src: url(assets/inter-latin-700-normal.woff2) format('woff2'); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 700; font-display: block; src: url(assets/inter-latin-ext-700-normal.woff2) format('woff2'); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
```

## Before you hand it over
Watch the motion strips the checks make and hold each beat against “How it moves” and “Never”: those words are the fix list – name the rule a frame breaks and fix that, rather than adding effects.
