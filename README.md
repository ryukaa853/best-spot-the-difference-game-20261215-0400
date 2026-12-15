# The Twin Conservatory — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ryukaa853/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ryukaa853/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two pictures. A handful of lies. **The Twin Conservatory** is an original
spot-the-difference game with five hand-painted twin scenes — a glass
conservatory, a lantern night market, an owl observatory, a ship's galley and
a mushroom forest. Each scene hides 7–10 differences: a clock telling the
wrong hour, a cat that left the rug, a whale that dived away, a fairy window
gone dark. Find them all before the clock runs out.

## How to play

- Click a difference in **either** picture — gold rings mark every find on both
  twins, and the counter up top always says how many are **still hiding**.
- A wrong guess costs **5 seconds and a heart** (three hearts per scene) and
  breaks your streak. Consecutive finds build a combo: 100, 125, 150…
- **Hint** (3 per scene) circles one lie in blue for −75 points.
- **Zen mode** removes the clock and hearts for a calm hunt.
- Keyboard: arrow keys move the golden lens (mirrored on both panels),
  `Enter`/`Space` marks, `H` hint, `R` restart, `1`–`5` scenes, `Z` Zen,
  `M` sound, `Esc` menu.
- Clearing a scene banks a time bonus and unlocks the next; the recap names
  every difference you found. Progress and best score persist in
  `localStorage`. Procedural WebAudio chimes reward each find — no audio files.

## Run it

Static files, no build step, no network:

```sh
node serve.ts          # then open http://localhost:8080
```

Hand the entry in (copies `game/` + `screenshots/` to `/output` and writes
the dossier):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Deterministic screenshot poses: `?shot=cover|play|deep|win&seed=20261215`.
Decorative jitter (stars, fireflies, petals) is seeded, so a seed always
paints the same twins; the differences themselves are hand-placed for fairness.

## Structure

- `game/src/levels.js` — the five scenes and their hand-placed differences
- `game/src/scenes.js` — the five twin-scene painters (original vector art)
- `game/src/paint.js` — shared illustration primitives (lanterns, cats, owls…)
- `game/src/render.js` — HUD, remaining counter, markers, screens, finale
- `game/src/main.js` — state, input, scoring, timer, hints, save, shot poses
- `game/src/audio.js` — procedural WebAudio sounds
- `game/src/config.js`, `game/src/random.js` — layout/palette, seeded RNG

<sub>Entered on [make.fun](https://make.fun/?ref=8tc4hwe6&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
