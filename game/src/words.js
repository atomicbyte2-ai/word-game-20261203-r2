// words.js — loads the curated word list (words.txt, same folder) and
// answers "is this a real word?" in O(1). The list is plain text, one word
// per line, all uppercase in the Set.
let cache = null;

export async function loadWordList() {
  if (cache) return cache;
  const response = await fetch('src/words.txt');
  if (!response.ok) throw new Error(`word list failed to load (${response.status})`);
  const text = await response.text();
  const words = new Set();
  for (const raw of text.split(/\s+/)) {
    const word = raw.trim().toUpperCase();
    if (word.length > 0) words.add(word);
  }
  cache = words;
  return words;
}
