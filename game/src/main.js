// main.js — bootstrap: load the word list, build the game from ?seed=,
// wire input, and apply a staged screenshot state when ?shot= is set.
import { loadWordList } from './words.js';
import { createGame } from './board.js';
import { renderAll, showFeedback } from './render.js';
import { wireInput } from './input.js';
import { applyShot } from './shots.js';

function seedFromUrl() {
  const raw = new URLSearchParams(window.location.search).get('seed');
  const parsed = Number.parseInt(raw ?? '', 10);
  return Number.isInteger(parsed) ? parsed : 7;
}

async function boot() {
  const game = createGame(seedFromUrl());
  let wordList;
  try {
    wordList = await loadWordList();
  } catch (err) {
    showFeedback(`The word list failed to load: ${err.message}`, 'bad');
    return;
  }
  renderAll(game);
  wireInput(game, wordList);
  const staged = applyShot(game, wordList);
  if (!staged) showFeedback('Type your first word to start the fuse.', 'neutral');
  // Expose the live game for play-testing in the browser console.
  window.__fuseword = { game, wordList };
}

boot();
