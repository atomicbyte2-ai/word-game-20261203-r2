# FUSEWORD — build notes

Game: defuse 3 bombs with words. Each bomb shows FUSE letters (e.g. AT, STR,
ABLE). Every word typed must contain those letters in order (other letters may
sit between them). A good word scores and adds seconds to the burning fuse; a
bad word costs seconds and the game names the reason. Reach the bomb's target
score before the fuse burns out = DEFUSED, else BOOM.

## Polish ideas scored against the 5 judge criteria
(1 complete game on screen, 2 fun/depth + fresh twist, 3 feel/polish,
4 look/originality + readability at small size, 5 structure)

1. Burning fuse bar with a spark that travels as time runs out, plus the fuse
   letters highlighted inside every accepted word.
   Scores: 1:+ 2:+ 3:++ 4:++ 5:0 — BUILD. The fuse is the game's visual heart
   and makes time pressure readable at 300 px wide.
2. Big on-screen feedback line naming the exact reason a word failed
   (NOT A WORD / NO FUSE / ALREADY USED / TOO SHORT) in red, and a green
   "+12 pts, +4s" line for good words.
   Scores: 1:++ 2:+ 3:++ 4:+ 5:0 — BUILD. Feedback on every move is criterion 2.
3. Per-bomb target meter ("TARGET 120 — 87 scored") and a defused-stamp /
   BOOM moment with a big end screen (total score, bombs defused, best word,
   per-bomb lines, play again).
   Scores: 1:++ 2:0 3:++ 4:+ 5:0 — BUILD. Makes the round feel complete.
4. Rare-letter bonus with a small legend (J Q X Z worth 5, long words +bonus)
   and a "BEST WORD" slot that updates live.
   Scores: 1:0 2:++ 3:+ 4:0 5:0 — BUILD (cheap, adds depth and replay value).
5. Sound effects / animated explosion (canvas particles on BOOM).
   Scores: 1:0 2:0 3:+ 4:0 5:0 — SKIP. Judge sees no motion and hears no sound;
   effort is better spent on readable static states.
6. A how-to-play panel always visible beside the board (rules, controls, twist
   in one line) so every screenshot carries the rules.
   Scores: 1:++ 2:+ 3:+ 4:++ 5:0 — BUILD. The judge sees only screenshots.

Picked to build: 1, 2, 3, 4, 6. Skipped: 5 (no payoff for this judge).

## Fuse sets (each must have 15+ matching common words in words.txt)
- Bomb 1: AT — target 40, 90 s. Easy opener.
- Bomb 2: STR — target 55, 80 s.
- Bomb 3: ABLE — target 65, 75 s. Hardest, rarer fuse.

## Scoring
- 1 point per letter; rare letters J Q X Z = +4 extra each; word of 8+ letters
  +5 bonus; word of 6–7 letters +2 bonus.
- Good word adds +4 s to the fuse (capped at the bomb's starting time).
- Bad word costs −5 s. Words under 3 letters are TOO SHORT.
- A word must be in the word list, contain the fuse letters in order, and not
  have been used already on this bomb.

## Staged screenshot states (?shot=…)
- howto: title + how-to-play panel, empty board.
- play: mid-round, bomb 2, several scored words + green feedback visible.
- end: end screen with a defused run (2 of 3 defused, sample totals).
- cover (?shot=cover): title + twist line + bomb 1 in progress with feedback.
Default (no ?shot): title screen with START button.
Seed (?seed=N) picks fuse order deterministically; default seed 7.
