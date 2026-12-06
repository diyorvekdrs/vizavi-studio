# Look: Hairline (Black-and-white line art)

**Suits:** Quiet ideas about steady progress or one thing becoming many: habits, compounding, patience, choices.

The user picked this look in Vizavi Studio. Build the whole video in it – it is binding, like a saved style: palette, type, layout, texture, motion and the Never list. Keep the content, story and timing from the narration and the brief; adapt the layout to this project's frame size(s). Look at `look/` (three frames of the look) first.

Build it with the **HTML engine** (canvas/SVG/DOM; see ENGINE_html.md). Rules below are written per frame size fraction, so they hold for 9:16, 16:9 and 1:1 alike.

## The look
- Pure black (or pure white) ground, hairline strokes (~0.25 % of the short side) in near-white, one or a few solid white dots, a little sparkle dust at the payoff.
- One motif per idea: steps a dot climbs (`look/example/index.html`), or a dot that grows into a branching tree whose tips light up (`look/example/tree.html`). Invent a new motif the same way (a maze, a line that wanders, a circle that fills).
- Type: one quiet lowercase line in Poppins Regular, ~3.5 % of frame height, ending with a full stop; it swaps to a second line at the payoff.

## How it moves
- Lines draw on (stroke-dash), the dot hops on small eased arcs; everything calm and even, one thing at a time.
- Payoff: an orbit or ring draws around the dot (or the tips light up), a pulse ring goes out once, the text swaps to line two. Hold after it.

## Never
- Colour, gradients, glow, thick strokes or filled shapes beyond the dots.
- Bold, capitals, emojis or exclamation marks.
- More than one line of text on screen.

## Frame sizes
9:16: text near the top, motif in the middle. 16:9: motif centred, text above it. 1:1: same as 16:9, tighter.

## Working example (`look/example/`)
A finished, working scene in this look (fixed 1080×1920 unless it says otherwise), adapted from Artem Novitckii's claude-animation-skills (MIT, `look/example/LICENSE.txt`). Read it for technique – how the shapes, textures, light and motion are made – then build this project's own scenes from the narration and brief. Never ship the example scene itself.

## Wiring it into the HTML engine
- Copy what you use into `episode/`: your page and scripts, and `look/vendor/gsap.min.js` (GSAP 3.13) as `episode/vendor/...`. Everything stays local – no CDN.
- Load `vz.js` first and put everything visible inside `<div id="stage">`.
- Time comes only from the renderer: a GSAP timeline is built `{paused: true}` and driven by `VZ.onFrame(t => tl.seek(t, false))`; remove `hf-seek` listeners, `requestAnimationFrame` loops, `performance.now()` and `?render=1` switches. Async setup → `VZ.waitFor(promise)`.
- Fonts: use the `@font-face` rules below (`assets/`), not the example's `fonts/` paths.
- Captions and cues follow the narration: `VZ.words` (final word timing), caption text as DOM text with `data-vz-caption`.
- Several sizes ordered → `responsive: true` and recompose per aspect.

## Fonts (already in this project's `assets/`)
```css
@font-face { font-family: 'Poppins'; font-style: normal; font-weight: 400; font-display: block; src: url(assets/poppins-latin-400-normal.woff2) format('woff2'); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: 'Poppins'; font-style: normal; font-weight: 400; font-display: block; src: url(assets/poppins-latin-ext-400-normal.woff2) format('woff2'); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
```

## Before you hand it over
Watch the motion strips the checks make and hold each beat against “How it moves” and “Never”: those words are the fix list – name the rule a frame breaks and fix that, rather than adding effects.
