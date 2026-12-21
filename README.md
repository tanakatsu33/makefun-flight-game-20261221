[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/tanakatsu33/makefun-flight-game-20261221/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/tanakatsu33/makefun-flight-game-20261221/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

# Alpine Post Glider

**The valley is counting on you.** Fly a little powered postal glider above patchwork meadows, turquoise water, villages, and snow-capped mountains. Clear five mail rings in order, drop parcels onto meadow crosses for bonus points, and bring the aircraft home to its grass strip before time runs out.

An original, self-contained browser game for [make.fun — Make the best flight game](https://make.fun/bounty/best-flight-game-20261220-1200). Procedural Canvas artwork and synthesized WebAudio sounds; no engine, external assets, network dependencies, or build step.

![Midday flight over the alpine postal route](screenshots/1-start.jpg)

## Play locally

Requires Node.js 22.18+ and desktop Chrome (or a compatible modern browser).

```sh
node serve.ts
```

Open **http://localhost:8080**, choose a course, and click **TAKE THE POST**. Audio starts after launching. Alternatively, serve `game/` with any static HTTP server.

| Control | Action |
| --- | --- |
| W / Up | Pitch nose down |
| S / Down | Pitch nose up |
| A / D or Left / Right | Bank left / right |
| Q / E | Rudder left / right |
| Shift / Ctrl (either side) | Increase / decrease throttle |
| Space | Drop a parcel |
| Click the sky | Toggle mouse steering |
| P | Pause / resume |
| R | Restart the current course |
| Enter | Launch from the title screen |

Fly through the **gold ring** first; the next ring then lights up. Keep an eye on airspeed, altitude, heading, fuel, the timer, and the north-up valley chart. Banked turns cost height. Lead parcel drops by roughly 100 metres, adjusting for altitude and speed; each successful meadow delivery earns 800 points. You have six parcels for three targets.

After all five rings, follow the landing cue to the grass strip. Reduce throttle, descend gently, align with the runway, keep wings level, and touch down below **148 km/h**. Rings earn 500 points each; a safe landing adds 1,500 points plus a time bonus. Parcel deliveries are optional bonuses, not a landing requirement. Ground impact outside a valid landing, running out of time, or leaving the valley ends the sortie.

### Three routes

- **Edelweiss Express** — calm midday flying, ideal for learning.
- **Crosswind Courier** — alternating turns in a 7 m/s breeze.
- **Last Light Letters** — a higher, longer route in golden light with 11 m/s wind.

Pause, restart, crash recovery, course selection, and next-course progression are built in. Losing window focus pauses a flight automatically.

## Verify and package

```sh
node --test tests/flight.test.mjs
MAKEFUN_OUTPUT_DIR=/tmp/alpine-post-output node main.ts
```

The entry point copies `game/` and `screenshots/` and writes `dossier.json` using the unchanged kit library in `vendor/makefun-game.ts`. Its default destination is `/output`. Use a fresh output folder outside the repository for local checks.

The tests cover controls, all three ring sequences, parcel delivery, landing/crash conditions, pause, fuel exhaustion, and timeout. Final packaging was checked twice for identical dossier bytes; browser controls and end screens were also smoke-tested.

`shots.json` lists three genuine 1280×800 browser captures, each below 256 KiB. The game's `?shot=start`, `?shot=play`, and `?shot=end` views provide frozen capture poses rendered by the same terrain, aircraft, HUD, and menu code used in play.

## Source layout

- `game/main.js` — game loop, menus, and capture poses
- `game/flight.js`, `input.js`, `courses.js` — flight rules, controls, and routes
- `game/renderer.js`, `terrain.js`, `aircraft.js` — chase camera and procedural scenery
- `game/hud.js`, `audio.js` — instruments, route map, and synthesized sounds
- `main.ts` — deterministic hand-in packaging
- `serve.ts` — local static preview server

## License

MIT — see [LICENSE](LICENSE).
