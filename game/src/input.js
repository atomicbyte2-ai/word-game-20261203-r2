// input.js — wires the word form to the game: submit, feedback, timer.
import { submitWord, tickFuse, restartGame } from './board.js';
import {
  renderAll, renderBomb, renderScore, renderWords,
  showFeedback, feedbackForGood, feedbackForBad,
  showEndScreen, showBoomScreen, hideOverlays,
} from './render.js';

export function wireInput(game, wordList) {
  const form = document.getElementById('word-form');
  const input = document.getElementById('word-input');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (game.over || game.frozen) return;
    const raw = input.value;
    if (!raw.trim()) return;
    const result = submitWord(game, raw, wordList);
    input.value = '';
    input.focus();
    renderAll(game);
    if (result.ok) {
      showFeedback(
        result.defused ? `BOMB DEFUSED! ${result.word} scored +${result.points}.` : feedbackForGood(result),
        'good',
      );
    } else {
      showFeedback(feedbackForBad(result), 'bad');
    }
    if (game.over) {
      if (game.won) showEndScreen(game);
      else showBoomScreen(game);
    }
  });

  document.getElementById('again-btn').addEventListener('click', () => {
    restartGame(game);
    hideOverlays();
    renderAll(game);
    showFeedback('Fresh bombs, fresh fuse. Type your first word.', 'neutral');
    input.focus();
  });
  document.getElementById('retry-btn').addEventListener('click', () => {
    restartGame(game);
    hideOverlays();
    renderAll(game);
    showFeedback('Fresh bombs, fresh fuse. Type your first word.', 'neutral');
    input.focus();
  });

  // The burning fuse: one tick every 100 ms.
  setInterval(() => {
    if (game.over || game.frozen) return;
    const outcome = tickFuse(game, 0.1);
    renderBomb(game);
    if (outcome === 'boom') {
      renderAll(game);
      showFeedback('BOOM! The fuse burned out.', 'bad');
      showBoomScreen(game);
    }
  }, 100);

  input.focus();
  return input;
}
