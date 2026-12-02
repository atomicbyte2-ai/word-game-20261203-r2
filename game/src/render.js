// render.js — draws the game state into the DOM. One function per screen area.
import { BOMBS, REJECT_REASONS, fusePositions } from './rules.js';
import { scoreBreakdown } from './scoring.js';
import { currentBomb } from './board.js';

const $ = (id) => document.getElementById(id);

export function renderAll(game) {
  renderBomb(game);
  renderScore(game);
  renderWords(game);
  renderTabs(game);
}

export function renderBomb(game) {
  const bomb = currentBomb(game);
  $('bomb-num').textContent = String(game.bombIndex + 1);
  $('time-left').textContent = `${Math.ceil(game.timeLeft)}s`;
  const fraction = Math.max(0, game.timeLeft / bomb.seconds);
  $('fuse-fill').style.width = `${fraction * 100}%`;
  $('spark').style.right = `calc(${(1 - fraction) * 100}% - 13px)`;
  const tiles = $('fuse-letters');
  tiles.innerHTML = '';
  for (const ch of bomb.fuse) {
    const tile = document.createElement('div');
    tile.className = 'fuse-tile';
    tile.textContent = ch;
    tiles.appendChild(tile);
  }
  $('target').textContent = String(bomb.target);
}

export function renderScore(game) {
  const bomb = currentBomb(game);
  $('score').textContent = String(game.score);
  $('best-word').textContent = game.bestWord ? `${game.bestWord.word} (${game.bestWord.points})` : '—';
  $('target-fill').style.width = `${Math.min(100, (game.score / bomb.target) * 100)}%`;
}

export function renderWords(game) {
  const bomb = currentBomb(game);
  const list = $('word-list');
  list.innerHTML = '';
  for (const entry of game.accepted) {
    const li = document.createElement('li');
    li.appendChild(highlightedWord(entry.word, bomb.fuse));
    const pts = document.createElement('span');
    pts.textContent = ` +${entry.points}`;
    li.appendChild(pts);
    list.appendChild(li);
  }
  $('empty-list').hidden = game.accepted.length > 0;
}

// A word with its fuse letters wrapped in a highlight span.
export function highlightedWord(word, fuse) {
  const span = document.createElement('span');
  const hits = new Set(fusePositions(word, fuse));
  for (let i = 0; i < word.length; i++) {
    if (hits.has(i)) {
      const b = document.createElement('b');
      b.className = 'fuse-hit';
      b.textContent = word[i];
      span.appendChild(b);
    } else {
      span.appendChild(document.createTextNode(word[i]));
    }
  }
  return span;
}

export function showFeedback(text, kind) {
  const el = $('feedback');
  el.textContent = text;
  el.className = kind; // 'good' | 'bad' | 'neutral'
}

export function feedbackForGood(result) {
  return `+${result.points} pts, +4s — ${result.word} defuses the fuse! (${scoreBreakdown(result.word)})`;
}

export function feedbackForBad(result) {
  const reason = REJECT_REASONS[result.reason] || 'Bad word.';
  return `${result.word ? `${result.word} — ` : ''}${reason} (−5s)`;
}

export function renderTabs(game) {
  const tabs = $('bomb-tabs');
  tabs.innerHTML = '';
  game.order.forEach((bombIdx, pos) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bomb-tab';
    if (pos === game.bombIndex) btn.classList.add('active');
    if (game.defused.includes(bombIdx)) btn.classList.add('defused');
    btn.textContent = game.defused.includes(bombIdx)
      ? `Bomb ${pos + 1} ✓ DEFUSED`
      : `Bomb ${pos + 1}: ${BOMBS[bombIdx].fuse}`;
    btn.disabled = pos !== game.bombIndex;
    tabs.appendChild(btn);
  });
}

export function showEndScreen(game) {
  $('end-title').textContent = game.won ? 'ALL BOMBS DEFUSED' : 'GAME OVER';
  $('end-sub').textContent = game.won
    ? 'You beat the clock. Every fuse is out.'
    : `The fuse burned out on bomb ${game.bombIndex + 1}.`;
  const stats = $('end-stats');
  stats.innerHTML = '';
  const totalWords = game.results.reduce((n, r) => n + r.words, 0);
  const cells = [
    ['TOTAL SCORE', String(game.totalScore)],
    ['BOMBS DEFUSED', `${game.defused.length} / 3`],
    ['WORDS FOUND', String(totalWords)],
    ['BEST WORD', game.bestWord ? `${game.bestWord.word} (${game.bestWord.points})` : '—'],
  ];
  for (const [label, value] of cells) {
    const box = document.createElement('div');
    box.className = 'score-box';
    const l = document.createElement('span');
    l.className = 'label';
    l.textContent = label;
    const v = document.createElement('span');
    v.textContent = value;
    box.appendChild(l);
    box.appendChild(v);
    stats.appendChild(box);
  }
  const list = $('end-bombs');
  list.innerHTML = '';
  for (const r of game.results) {
    const li = document.createElement('li');
    const mark = document.createElement('span');
    mark.className = r.defused ? 'ok' : 'no';
    mark.textContent = r.defused ? 'DEFUSED' : 'BOOM';
    li.appendChild(mark);
    li.appendChild(document.createTextNode(` — Bomb ${r.bomb + 1} (${BOMBS[r.bomb].fuse}): ${r.score} pts, ${r.words} words`));
    list.appendChild(li);
  }
  $('end-screen').hidden = false;
}

export function showBoomScreen(game) {
  $('boom-sub').textContent = `The fuse burned out on bomb ${game.bombIndex + 1} (${currentBomb(game).fuse}). You scored ${game.totalScore} points.`;
  $('boom-screen').hidden = false;
}

export function hideOverlays() {
  $('end-screen').hidden = true;
  $('boom-screen').hidden = true;
}
