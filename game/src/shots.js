// shots.js — staged screenshot states. Each state drives the real game code
// (real words through submitWord), then freezes the timer so the shot is
// stable. ?shot=cover | play | howto | end, with ?seed=N for the bomb order.
import { submitWord, currentBomb } from './board.js';
import { BOMBS } from './rules.js';
import {
  renderAll, showFeedback, feedbackForGood,
  showEndScreen, showBoomScreen,
} from './render.js';

// Words that really are in words.txt and really contain each fuse.
// Each list scores past its bomb's target (AT 48/40, STR 69/55, ABLE 67/65).
const STAGED_WORDS = {
  AT: ['WATER', 'ATTACK', 'STATION', 'CAT', 'MARKET', 'BATTLE', 'PATTERN'],
  STR: ['STREET', 'STRONG', 'DESTROY', 'HISTORY', 'MASTER', 'STRUCTURE', 'STRAIGHT'],
  ABLE: ['TABLE', 'CAPABLE', 'AVAILABLE', 'STABLE', 'REASONABLE', 'COMFORTABLE'],
};

function playWords(game, wordList, words) {
  let last = null;
  for (const word of words) {
    last = submitWord(game, word, wordList);
    if (last.defused || game.over) break; // stop: the next bomb has its own fuse
  }
  return last;
}

// Find the bomb position (in the seeded order) whose fuse matches `fuse`,
// then jump the game there by defusing earlier bombs with staged words.
function jumpToFuse(game, wordList, fuse) {
  let guard = 0;
  while (currentBomb(game).fuse !== fuse && !game.over && guard < 5) {
    const bomb = currentBomb(game);
    playWords(game, wordList, STAGED_WORDS[bomb.fuse]);
    guard++;
  }
}

export function applyShot(game, wordList) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return false;
  game.frozen = true;

  if (shot === 'howto') {
    // Title + rules panel, empty board, fuse untouched.
    renderAll(game);
    showFeedback('Read the rules on the right, then type your first word.', 'neutral');
    return true;
  }

  if (shot === 'cover') {
    // Bomb 1 in progress: three scored words and green feedback visible.
    jumpToFuse(game, wordList, BOMBS[game.order[0]].fuse);
    const last = playWords(game, wordList, STAGED_WORDS[currentBomb(game).fuse].slice(0, 3));
    renderAll(game);
    if (last && last.ok) showFeedback(feedbackForGood(last), 'good');
    return true;
  }

  if (shot === 'play') {
    // Mid-round on the STR bomb: five scored words (42/55), target half reached.
    jumpToFuse(game, wordList, 'STR');
    const last = playWords(game, wordList, STAGED_WORDS.STR.slice(0, 5));
    renderAll(game);
    if (last && last.ok) showFeedback(feedbackForGood(last), 'good');
    return true;
  }

  if (shot === 'end') {
    // A finished run: defuse all three bombs in order, then show the end screen.
    for (const fuse of [BOMBS[game.order[0]].fuse, BOMBS[game.order[1]].fuse, BOMBS[game.order[2]].fuse]) {
      jumpToFuse(game, wordList, fuse);
      playWords(game, wordList, STAGED_WORDS[fuse]);
    }
    renderAll(game);
    showEndScreen(game);
    return true;
  }

  return false;
}
