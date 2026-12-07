# Kala and the Three Bronze Bells

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/wahyu516/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/wahyu516/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original point-and-click adventure that plays offline in a desktop browser
from its own static files (`game/index.html`, no network requests, no build
step). One hour before the moonrise festival, Kala must make the garden's
three silent bronze bells ring again.

## The game

- **4 painted scenes** — the frangipani courtyard, the lotus pond pavilion,
  the bronze workshop, and the moon tower — all drawn in code on canvas,
  with a walking character, glowing labelled hotspots, and hover names.
- **Classic verbs and a satchel**: Look / Talk / Take / Use, plus inventory
  items (brass key, silk ribbon, oil flask, bronze clapper, moon seed)
  selected and applied to hotspots.
- **A complete puzzle chain**: find the hidden workshop key, earn Ibu Sari's
  ribbon and the bell order, lift the hot clapper from the forge, oil the
  rusted pond crank to raise the moon seed, restore the Moon bell, bloom
  the planter, then ring Lotus → Rain → Moon in order for the ending.
- **Dialogue with memory**: Ibu Sari's hints change as you progress; every
  hotspot answers, wrong bell orders tangle and reset with a hint.
- **Synthesised bell audio** (WebAudio, mutable), an objective tracker, and
  a festival ending with the whole garden in bloom.

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes the dossier built by
`vendor/makefun-game.ts`. Screenshots are real renders of the game's own
code (`?shot=courtyard|pond|workshop|tower`).

MIT licensed; original story, art, names and sounds.
