# makefun-twin-lanterns

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/thelxy535/makefun-twin-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/thelxy535/makefun-twin-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Twin Lanterns** — a hand-drawn spot-the-difference game. Three richly
illustrated scenes (a lantern-lit bookshop, a harbour at dusk, a glasshouse
tea party), each hiding exactly ten changes in its twin picture. Every pixel
is drawn in code as SVG — no image files, no fonts, no network — and every
sound is synthesised with WebAudio.

## Play

- Click a difference in **either** picture; found changes are ringed on both
  panels with a check badge, and the big counter shows how many still hide.
- Combos raise the score; a miss costs 50 points and 3 seconds.
- Three lantern hints per scene pulse around a change that is still hiding.
- Keyboard: arrow keys / WASD move the lens, Enter marks, Tab swaps picture,
  H hint, R restart, 1–3 switch scene, M mute.
- Finish a scene for a star rating, time bonus and confetti; clear all three.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

The game is plain static files under `game/` and plays offline in a desktop
browser. `main.ts` hands the entry in: it copies `game/` and `screenshots/`
to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored make.fun library.

## Layout

- `game/index.html` — page frame: scoreboard, scene tabs, the two pictures
- `game/src/main.js` — game flow: clicking, keyboard lens, hints, scoring, win
- `game/src/scenes.js` — the three scenes and their ten differences each
- `game/src/art-bookshop.js` / `art-harbor.js` / `art-garden.js` — scene art
- `game/src/art-helpers.js` — shared SVG drawing primitives
- `game/src/audio.js` — synthesised chimes, fanfare and music-box loop
- `screenshots/` — four real renders (`?shot=bookshop|harbour|garden|win`)

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
