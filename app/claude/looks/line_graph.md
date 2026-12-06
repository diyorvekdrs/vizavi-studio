# Look: Line Graph (Minimal data)

**Suits:** Growth and results: one real number that climbs – followers, revenue, savings, progress.

The user picked this look in Vizavi Studio. Build the whole video in it – it is binding, like a saved style: palette, type, layout, texture, motion and the Never list. Keep the content, story and timing from the narration and the brief; adapt the layout to this project's frame size(s). Look at `look/` (three frames of the look) first.

Build it with the **HTML engine** (canvas/SVG/DOM; see ENGINE_html.md). Rules below are written per frame size fraction, so they hold for 9:16, 16:9 and 1:1 alike.

## The look
- White (or black) ground, nothing else on it: one smooth black line, two faint gridlines, small grey axis labels, one plain label above one big number.
- Type: the number in Inter Tight Bold, huge (~11 % of frame height), tight tracking, on one line – it shrinks itself if long. Label and axis in Inter Medium, small and grey.
- Line ~0.8 % of the short side, round caps, a solid dot at its tip and a thin dotted drop line under the tip.

## How it moves
- The line draws itself left to right on one slow ease (power1.inOut, ~2.5 s); the number counts with the tip – it shows the value under the tip, never runs ahead.
- It lands on the exact final value and holds at least a second. Nothing else moves.

## Never
- Invented data: use the user's numbers (from the narration or brief); if only a start and end are given, say the curve is illustrative.
- Callouts, chips like “83× growth”, arrows, confetti or marketing words on the graphic.
- A second line, a bar chart, colour gradients, 3D.

## Frame sizes
9:16: label and number in the top third, graph below. 16:9: number on the left third, graph on the right two thirds. 1:1: number on top, graph below, tighter.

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
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 500; font-display: block; src: url(assets/inter-latin-500-normal.woff2) format('woff2'); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 500; font-display: block; src: url(assets/inter-latin-ext-500-normal.woff2) format('woff2'); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
@font-face { font-family: 'Inter Tight'; font-style: normal; font-weight: 700; font-display: block; src: url(assets/inter-tight-cyrillic-700-normal.woff2) format('woff2'); unicode-range: U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116; }
@font-face { font-family: 'Inter Tight'; font-style: normal; font-weight: 700; font-display: block; src: url(assets/inter-tight-latin-700-normal.woff2) format('woff2'); unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family: 'Inter Tight'; font-style: normal; font-weight: 700; font-display: block; src: url(assets/inter-tight-latin-ext-700-normal.woff2) format('woff2'); unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF; }
```

## Before you hand it over
Watch the motion strips the checks make and hold each beat against “How it moves” and “Never”: those words are the fix list – name the rule a frame breaks and fix that, rather than adding effects.
