// rules.js — the fuse sets, and what makes a word count for a bomb.
// One bomb = one fuse (letters in order), one target score, one fuse time.
export const BOMBS = [
  { fuse: 'AT', target: 40, seconds: 90, label: 'Bomb 1 — warm-up fuse' },
  { fuse: 'STR', target: 55, seconds: 80, label: 'Bomb 2 — tangled fuse' },
  { fuse: 'ABLE', target: 65, seconds: 75, label: 'Bomb 3 — long fuse' },
];

export const MIN_WORD_LENGTH = 3;
export const GOOD_WORD_TIME_BONUS = 4; // seconds added to the fuse
export const BAD_WORD_TIME_PENALTY = 5; // seconds lost on a bad word

// True when every letter of `fuse` appears in `word`, in order.
// Other letters may sit between them: WATER contains A...T, STREET contains S...T...R.
export function fuseContains(word, fuse) {
  let at = 0;
  for (const ch of word) {
    if (at < fuse.length && ch === fuse[at]) at++;
  }
  return at === fuse.length;
}

// Positions of the fuse letters inside the word, for highlighting.
export function fusePositions(word, fuse) {
  const positions = [];
  let at = 0;
  for (let i = 0; i < word.length; i++) {
    if (at < fuse.length && word[i] === fuse[at]) {
      positions.push(i);
      at++;
    }
  }
  return at === fuse.length ? positions : [];
}

export const REJECT_REASONS = {
  TOO_SHORT: 'TOO SHORT — words need at least 3 letters.',
  NOT_A_WORD: 'NOT A WORD — that is not in the word list.',
  NO_FUSE: 'NO FUSE — the word must contain the fuse letters in order.',
  ALREADY_USED: 'ALREADY USED — that word already defused part of this bomb.',
};

// Check a word against the bomb. Returns { ok: true } or { ok: false, reason }.
export function validateWord(word, bomb, wordList, usedWords) {
  if (word.length < MIN_WORD_LENGTH) return { ok: false, reason: 'TOO_SHORT' };
  if (!wordList.has(word)) return { ok: false, reason: 'NOT_A_WORD' };
  if (!fuseContains(word, bomb.fuse)) return { ok: false, reason: 'NO_FUSE' };
  if (usedWords.has(word)) return { ok: false, reason: 'ALREADY_USED' };
  return { ok: true };
}
