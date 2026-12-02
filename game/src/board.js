// board.js — the game state: which bomb is live, the burning fuse,
// the score, and the words already used. No DOM here; render.js draws it.
import { BOMBS, GOOD_WORD_TIME_BONUS, BAD_WORD_TIME_PENALTY, validateWord } from './rules.js';
import { scoreWord } from './scoring.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A deterministic shuffle of the three bombs, so ?seed=N replays the same game.
export function bombOrder(seed) {
  const order = [0, 1, 2];
  const rand = mulberry32(seed);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function createGame(seed) {
  const order = bombOrder(seed);
  return {
    seed,
    order,
    bombIndex: 0, // position in `order`
    timeLeft: BOMBS[order[0]].seconds,
    score: 0, // score on the current bomb
    totalScore: 0,
    usedWords: new Set(),
    accepted: [], // { word, points } on the current bomb
    bestWord: null, // { word, points } across the whole game
    defused: [], // bomb indexes (into BOMBS) already defused
    results: [], // per-bomb { bomb, defused, score, words }
    over: false,
    won: false,
    boomBomb: null,
    frozen: false, // screenshots freeze the timer
  };
}

export function currentBomb(game) {
  return BOMBS[game.order[game.bombIndex]];
}

// One tick of the burning fuse (dt seconds). Returns 'boom' when it hits zero.
export function tickFuse(game, dt) {
  if (game.over || game.frozen) return null;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  if (game.timeLeft <= 0) return 'boom';
  return null;
}

// Submit a word. Returns a result object render.js can show.
export function submitWord(game, rawWord, wordList) {
  const word = rawWord.trim().toUpperCase();
  const bomb = currentBomb(game);
  const check = validateWord(word, bomb, wordList, game.usedWords);
  if (!check.ok) {
    game.timeLeft = Math.max(0, game.timeLeft - BAD_WORD_TIME_PENALTY);
    const boom = game.timeLeft <= 0;
    if (boom) endBomb(game, false);
    return { ok: false, reason: check.reason, word, boom };
  }
  const points = scoreWord(word);
  game.usedWords.add(word);
  game.accepted.push({ word, points });
  game.score += points;
  game.totalScore += points;
  if (!game.bestWord || points > game.bestWord.points) game.bestWord = { word, points };
  game.timeLeft = Math.min(bomb.seconds, game.timeLeft + GOOD_WORD_TIME_BONUS);
  let defused = false;
  if (game.score >= bomb.target) {
    defused = true;
    endBomb(game, true);
  }
  return { ok: true, word, points, defused };
}

// Close out the current bomb and move on, or end the game.
function endBomb(game, defused) {
  const bomb = currentBomb(game);
  game.results.push({ bomb: game.order[game.bombIndex], defused, score: game.score, words: game.accepted.length });
  if (defused) game.defused.push(game.order[game.bombIndex]);
  if (!defused) {
    game.over = true;
    game.won = false;
    game.boomBomb = game.order[game.bombIndex];
    return;
  }
  if (game.bombIndex + 1 >= game.order.length) {
    game.over = true;
    game.won = true;
    return;
  }
  game.bombIndex++;
  game.score = 0;
  game.usedWords = new Set();
  game.accepted = [];
  game.timeLeft = currentBomb(game).seconds;
}

export function restartGame(game) {
  const fresh = createGame(game.seed);
  Object.assign(game, fresh);
  return game;
}
