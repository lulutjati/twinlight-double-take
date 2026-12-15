# Double Take — The Twinlight Studio

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/lulutjati/twinlight-double-take/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/lulutjati/twinlight-double-take/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game set in a painter's studio where every painting
hangs beside its twin — and the twin is never quite identical.

## The scenes

Four hand-built, fully procedural canvas paintings (no image assets, no
network), each with 7–8 differences to find:

1. **Harbor Dawn** — first light over Twinlight Bay: lighthouse beam, sail
   stripe, a gull that may or may not be there.
2. **Lantern Lane** — a night market of lanterns, noodle stalls and one
   elusive cat.
3. **Pinecrest Cabin** — snowfall, chimney smoke, a snowman with two scarves.
4. **Coral Reef** — a spotted turtle, a treasure chest, and a missing pearl.

## How to play

- Click a difference on **either** picture to circle it in green on both.
- The medallion between the twins counts how many differences remain.
- Wrong clicks cost 25 points and break your streak; streaks earn bonuses.
- Three hints per scene (H) pulse a ring around one unfound difference (−50).
- Beat the par time for a time bonus; clear all four scenes for a grade.
- Keyboard: arrow keys steer the magnifier, Enter guesses, Tab switches
  sides, 1–4 jump between scenes, R restarts, M mutes.
- Sound is synthesized live with WebAudio — no audio files.

## Run it

Static files, no build step:

```sh
node serve.ts        # then open http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `game/index.html`.

## Layout

- `game/index.html` + `game/style.css` — the page shell.
- `game/src/scenes.js` — the four scene painters and difference metadata.
- `game/src/art.js` — shared procedural drawing helpers.
- `game/src/main.js` — game state, HUD, markers, input, screenshot states.
- `game/src/audio.js` — WebAudio synth sound effects.
- `main.ts` — hands the entry in (copies `game/` + `screenshots/`, writes
  the dossier with `vendor/makefun-game.ts`).
- `shots.json` — the deterministic `?shot=` states behind `screenshots/`.

MIT licensed. Built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
