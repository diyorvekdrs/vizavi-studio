# Look: Voxel Build (Blocky 3D)

**Suits:** Building something step by step: a goal, a project, a home, “block by block” stories.

The user picked this look in Vizavi Studio. Build the whole video in it – it is binding, like a saved style: palette, type, layout, texture, motion and the Never list. Keep the content, story and timing from the narration and the brief; adapt the layout to this project's frame size(s). Look at `look/` (three frames of the look) first.

Build it with the **HTML engine** (canvas/SVG/DOM; see ENGINE_html.md). Rules below are written per frame size fraction, so they hold for 9:16, 16:9 and 1:1 alike.

## The look
- A blocky voxel world on a grassy hill: flat blocky clouds, small trees, flowers, terraced grass and dirt.
- Every texture drawn in code on a 16×16 canvas with nearest-neighbour filtering (planks, logs, stone, grass).
- Captions in Pixelify Sans Bold, white with a dark outline; line one drops in letter by letter, the payoff word slams in.

## How it moves
- The build assembles block by block in order – foundation, walls, roof, the last block – each block dropping in with a bounce; position and scale are functions of time only.
- Payoff: the last piece slams in with a puff of dust, the windows light up warm, smoke rises. Hold.

## Never
- Mojang's textures, logos, characters or the word “Minecraft” on screen.
- A whole world: one satisfying build, one payoff.
- Smooth shapes or realistic materials.

## Frame sizes
9:16: the build in the middle, captions in the top third. 16:9: build centre, caption above. 1:1: build centre.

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
@font-face { font-family: 'Pixelify Sans'; font-style: normal; font-weight: 700; font-display: block; src: url(assets/pixelify-sans-latin-700-normal.woff2) format('woff2'); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: 'Pixelify Sans'; font-style: normal; font-weight: 700; font-display: block; src: url(assets/pixelify-sans-latin-ext-700-normal.woff2) format('woff2'); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
```

## Before you hand it over
Watch the motion strips the checks make and hold each beat against “How it moves” and “Never”: those words are the fix list – name the rule a frame breaks and fix that, rather than adding effects.
