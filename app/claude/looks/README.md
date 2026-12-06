# Looks

Nineteen signature looks the user can pick in **New project → Look**. Each has a recipe (`<id>.md`, which goes into
the package as `LOOK.md`), three reference frames (`stills/`, which go in as `look/`) and the fonts it needs
(`fonts/`, which are copied into the project's `assets/`). The cards and moving thumbnails are in `../../ui/looks/`.

The looks are adapted from **Shaan Johari's** style cards,
[“Animation styles you can build with Claude (or Codex)”](https://ruby-cotija-fb5.notion.site/Animation-styles-you-can-build-with-Claude-or-Codex-3fa28691eca3814ebb34c73a7cc261bf)
(new styles appear on his Instagram first: @viashaan). The recipes here are rewritten for Vizavi Studio's HTML engine and
any frame size. The thumbnails are our own renders.

Nine more (Line Graph, Hairline, Flat Space, Map Route, Exploded View, Low-Poly PS1, Voxel Build, Stick-Figure Explainer,
3D Cartoon What-If) are adapted from **Artem Novitckii's**
[claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) (MIT licence, `ref/LICENSE.txt`). Each of
those also ships his working page in `ref/<id>/` (goes into the package as `look/example/`) and the libraries it loads from
`vendor/` (GSAP 3.13 – GreenSock's standard no-charge licence, in the file header; three.js r169 – MIT, `vendor/three/LICENSE`).
His look names that point at real creators or brands are replaced with plain names; the styles are not affiliated with them.
Their thumbnails and frames are renders of his pages (`dev/looks/artem/`).

Fonts: all SIL Open Font License 1.1 (licence next to each family in `fonts/OFL-*.txt`), from Google Fonts via Fontsource.

To change a look or add one: edit `dev/looks/make_looks.py` (recipes) and `dev/looks/thumb/scenes.js` (thumbnails), then
see `dev/README.md`.
