# The Vowel Thief — a word game

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/veneraxyz/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry-v1/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/veneraxyz/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry-v1/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**The Vowel Thief** — someone stole every vowel in town. A word appears with only
its consonants showing, plus one clue. Type the missing vowels (A E I O U) to
fill the empty tiles, press Enter to check. All vowels right: the word is saved
and you score 100 + 10 per second left. Wrong vowels cost 1 life; each word
gives you 30 seconds. Save all 10 words with 3 lives.

The thief dares you: check with DARE (D key or the DARE button) and a right
answer pays double — but a wrong guess costs 2 lives. Rounds climb from
WARM-UP through ON THE TRAIL into THE THIEF'S LAIR, drawn from a 52-word
pool in three difficulty tiers. Every saved word lights one house in town —
light all 10 to bring the town back.

The twist: you never see the word — only its skeleton and one clue, and every
vowel you place is a bet. The thief dares you to double the bet — double
points, or double the price.

## Play

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome — no install, no network, keyboard + mouse. Or run `node serve.ts`
from the kit starter pattern (not shipped here).

## Files

- `game/index.html` — the page; `game/style.css` — all styling
- `game/src/words.js` — the word list (52 words, 3 tiers) + clues, vowel-slot helpers
- `game/src/game.js` — state and rules (rounds, lives, timer, scoring, dare, zones)
- `game/src/render.js` — screens, tiles, HUD, town lights, feedback
- `game/src/input.js` — keyboard + mouse input
- `game/src/main.js` — bootstrap, round timer, check flow
- `main.ts` — copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `vendor/makefun-game.ts` — the make.fun dossier library (unchanged, from the kit)
