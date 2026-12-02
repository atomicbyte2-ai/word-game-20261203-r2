// scoring.js — points for a word, and the running best word.
// 1 point per letter; J Q X Z are rare, so +4 each; long words earn a bonus.
export const RARE_LETTERS = new Set(['J', 'Q', 'X', 'Z']);
export const RARE_BONUS = 4;
export const MEDIUM_BONUS = 2; // 6-7 letters
export const LONG_BONUS = 5; // 8+ letters

export function scoreWord(word) {
  let points = word.length;
  for (const ch of word) {
    if (RARE_LETTERS.has(ch)) points += RARE_BONUS;
  }
  if (word.length >= 8) points += LONG_BONUS;
  else if (word.length >= 6) points += MEDIUM_BONUS;
  return points;
}

// Human-readable breakdown, e.g. "7 letters + rare J (+4) + long word (+5)".
export function scoreBreakdown(word) {
  const parts = [`${word.length} letters`];
  const rare = [...word].filter((ch) => RARE_LETTERS.has(ch));
  if (rare.length > 0) parts.push(`rare ${rare.join('')} (+${RARE_BONUS * rare.length})`);
  if (word.length >= 8) parts.push(`long word (+${LONG_BONUS})`);
  else if (word.length >= 6) parts.push(`long word (+${MEDIUM_BONUS})`);
  return parts.join(' + ');
}
