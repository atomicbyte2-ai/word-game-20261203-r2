# FUSEWORD — defuse the bomb with words

[![Bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/atomicbyte2-ai/word-game-20261203-r2/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/atomicbyte2-ai/word-game-20261203-r2/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

FUSEWORD is a small, complete word game that runs offline in a desktop
browser: serve `game/` with any static server and open `index.html`. Three
bombs, three burning fuses, one rule — every word must contain the bomb's
fuse letters. There is no install, no network request, and no account.

## Rules

Each bomb shows FUSE letters (for example AT). Type a real English word
that contains those letters in order; other letters may sit between them,
so WATER works for AT and STREET works for STR. A good word scores points
and adds 4 seconds to the burning fuse. A bad word costs 5 seconds, and
the game names the reason: NOT A WORD, NO FUSE, ALREADY USED, or TOO SHORT.
Reach the bomb's TARGET score before the fuse burns out and the bomb is
DEFUSED. Defuse all 3 bombs to win. Bomb 1 is AT (target 40, 90 seconds),
bomb 2 is STR (target 55, 80 seconds), bomb 3 is ABLE (target 65,
75 seconds). The bomb order is shuffled by `?seed=N`, so the same seed
always replays the same game.

## Scoring

1 point per letter; J, Q, X, Z are worth +4 each; words of 6–7 letters earn
a +2 bonus and words of 8+ letters a +5 bonus. The fuse letters inside each
accepted word are highlighted, and the best word of the run is tracked live.

## Controls

Type the word, press Enter or click DEFUSE. Play again from the end screen
to shuffle a fresh run (or reuse the same `?seed=` to replay it).

## The twist

The fuse letters are the only rule. One short fuse, one long word, one
lucky guess — that is the whole game. A short word you already know can
save a bomb, and a long word you barely remember can win it.

## Screenshots

The staged states behind the screenshots are driven by the game's real
code: `?shot=cover`, `?shot=play`, `?shot=howto`, `?shot=end` (with
`?seed=7`).
