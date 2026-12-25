const MAX_WORDS = 12;

let challenge = null;   // { layout, name, key } when playing someone's link
let game;               // { layout, fill, revealed, seconds, helped, done } where done is '', 'solved' or 'shown'
let puzzle;             // the numbered grid worked out from game.layout
let wrong = new Set();  // squares crossed out by Check
let cell = 0;           // selected square
let entry;              // selected word

const gameKey = () => challenge ? challenge.key : 'cross:game';
const saveGame = () => save(gameKey(), game);
function say(text) { $('message').textContent = text; }
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// ---------- Challenge links ----------
const cleanWord = text => text.normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '');

function readChallenge() {
  const code = location.hash.match(/^#x=([\w-]+)$/)?.[1];
  if (!code) return null;
  try {
    const { n, w } = JSON.parse(decodeText(code));
    const layout = w.slice(0, MAX_WORDS).map(([word, clue, row, col, down]) =>
      ({ word: cleanWord(word), clue: String(clue).slice(0, 80), row: Number(row), col: Number(col), down: Boolean(down) }));
    const whole = layout.every(e => e.word.length > 1 && Number.isInteger(e.row) && Number.isInteger(e.col));
    return layout.length && whole && numberPuzzle(layout) ? { layout, name: String(n).slice(0, 20), key: 'cross:' + code } : null;
  } catch { return null; }
}

// ---------- Starting ----------
// Uses words that haven't come up yet, until too few are left to build a good puzzle.
function newLayout() {
  let used = load('cross:used', []);
  let pool = CLUES.filter(e => !used.includes(e.word));
  if (pool.length < 90) { used = []; pool = CLUES; }
  const layout = buildPuzzle(pool);
  save('cross:used', [...used, ...layout.map(e => e.word)]);
  return layout;
}

function open(fresh = false) {
  challenge = readChallenge();
  game = fresh ? null : load(gameKey(), null);
  if (!game) {
    game = { layout: challenge ? challenge.layout : newLayout(), fill: {}, revealed: [], seconds: 0, helped: false, done: '' };
    saveGame();
  }
  puzzle = numberPuzzle(game.layout);
  wrong = new Set();
  buildGrid();
  buildClues();
  selectEntry(puzzle.entries[0]);
  draw();
  say(game.done ? doneText() : challenge ? `${challenge.name || 'Someone'} made this crossword for you!` : 'Fill in the grid');
}

// Leaving a puzzle you've started shows its answers first. A challenge is kept as it is, so its link still works.
function newGame() {
  if (challenge) {
    history.replaceState(null, '', location.pathname + location.search);
    return open(true);
  }
  if (!game.done && Object.keys(game.fill).length) {
    game.done = 'shown';
    puzzle.letters.forEach((letter, i) => { if (letter && game.fill[i] !== letter) { game.fill[i] = letter; game.revealed.push(i); } });
    wrong.clear();
    saveGame();
    draw();
    return say(doneText());
  }
  open(true);
}

// ---------- Choosing squares and words ----------
const entryAt = (i, down) => puzzle.entries.find(e => e.down === down && e.cells.includes(i));

function select(i, wanted) {
  cell = i;
  entry = wanted;
  drawSelection();
}
const selectEntry = e => select(e.cells.find(i => !game.fill[i]) ?? e.cells[0], e);

function tapCell(i) {
  const other = entryAt(i, !entry.down);
  select(i, i === cell && other ? other : entryAt(i, entry.down) || other);
}

function step(by) {
  const n = puzzle.entries.length;
  selectEntry(puzzle.entries[(puzzle.entries.indexOf(entry) + by + n) % n]);
}

function arrow(dr, dc) {
  const turned = entryAt(cell, Boolean(dr));
  if (entry.down !== Boolean(dr) && turned) return select(cell, turned);
  let r = Math.floor(cell / puzzle.cols) + dr, c = cell % puzzle.cols + dc;
  for (; r >= 0 && c >= 0 && r < puzzle.rows && c < puzzle.cols; r += dr, c += dc) {
    const i = r * puzzle.cols + c;
    if (puzzle.letters[i]) return select(i, entryAt(i, Boolean(dr)) || entryAt(i, !dr));
  }
}

// ---------- Typing ----------
function press(key) {
  if (key === 'Enter') return step(1);
  if (game.done) return;
  const at = entry.cells.indexOf(cell);
  if (key === 'Backspace') {
    // Clears this square, or the one before it if this one is already empty.
    const i = game.fill[cell] && !game.revealed.includes(cell) ? cell : entry.cells[Math.max(0, at - 1)];
    if (!game.revealed.includes(i)) { delete game.fill[i]; wrong.delete(i); }
    cell = i;
  } else if (/^[a-z]$/i.test(key)) {
    if (!game.revealed.includes(cell)) { game.fill[cell] = key.toUpperCase(); wrong.delete(cell); }
    cell = entry.cells[Math.min(at + 1, entry.cells.length - 1)];
  } else return;
  saveGame();
  draw();
  finishIfFull(key !== 'Backspace');
}

function finishIfFull(justFilled) {
  const squares = puzzle.letters.map((letter, i) => letter ? i : -1).filter(i => i >= 0);
  if (squares.every(i => game.fill[i] === puzzle.letters[i])) {
    game.done = 'solved';
    saveGame();
    if (!challenge) recordStats();
    draw();
    say(doneText());
  } else if (justFilled && squares.every(i => game.fill[i])) say('Almost! Something isn’t right yet.');
  else say(challenge ? `From ${challenge.name || 'someone special'}` : 'Fill in the grid');
}

function doneText() {
  if (game.done === 'shown') return 'Here are the answers. Press New game for a new puzzle.';
  return `Solved in ${clock(game.seconds)}${game.helped ? ', with a little help' : ''}!`;
}

$('check-btn').onclick = () => {
  const filled = Object.keys(game.fill).map(Number);
  wrong = new Set(filled.filter(i => game.fill[i] !== puzzle.letters[i]));
  if (filled.length) game.helped = true;
  saveGame();
  draw();
  say(!filled.length ? 'Nothing to check yet' : wrong.size ? `${wrong.size} wrong ${wrong.size === 1 ? 'letter' : 'letters'}, crossed out` : 'Everything so far is right!');
};

$('reveal-btn').onclick = () => {
  for (const i of entry.cells) {
    if (game.fill[i] === puzzle.letters[i]) continue;
    game.fill[i] = puzzle.letters[i];
    game.revealed.push(i);
    game.helped = true;
    wrong.delete(i);
  }
  saveGame();
  draw();
  finishIfFull(true);
};

// ---------- Drawing ----------
function buildGrid() {
  const grid = $('cross');
  grid.style.setProperty('--cols', puzzle.cols);
  grid.style.setProperty('--rows', puzzle.rows);
  grid.replaceChildren(...puzzle.letters.map((letter, i) => {
    const div = document.createElement('div');
    if (letter) {
      div.className = 'sq';
      if (puzzle.numbers[i]) div.dataset.num = puzzle.numbers[i];
      div.onclick = () => tapCell(i);
    }
    return div;
  }));
}

function buildClues() {
  for (const down of [false, true]) {
    $(down ? 'down' : 'across').replaceChildren(...puzzle.entries.filter(e => e.down === down).map(e => {
      const li = document.createElement('li'), b = document.createElement('button'), num = document.createElement('b');
      b.type = 'button';
      num.textContent = e.num;
      b.append(num, `${e.clue} (${e.word.length})`);
      b.onclick = () => selectEntry(e);
      li.append(b);
      e.button = b;
      return li;
    }));
  }
}

function draw() {
  [...$('cross').children].forEach((div, i) => {
    if (!puzzle.letters[i]) return;
    div.textContent = game.fill[i] || '';
    div.classList.toggle('wrong', wrong.has(i));
    div.classList.toggle('revealed', game.revealed.includes(i));
  });
  for (const e of puzzle.entries) e.button.classList.toggle('full', e.cells.every(i => game.fill[i]));
  const done = Boolean(game.done);
  document.body.classList.toggle('cross-done', done);
  $('after').hidden = !done;
  $('share-btn').hidden = game.done !== 'solved';
  $('share-btn').textContent = 'Copy result';
  $('keyboard').hidden = $('check-btn').hidden = $('reveal-btn').hidden = done;
  $('time').textContent = clock(game.seconds);
  drawSelection();
}

function drawSelection() {
  [...$('cross').children].forEach((div, i) => {
    div.classList.toggle('in-word', entry.cells.includes(i));
    div.classList.toggle('here', i === cell);
  });
  for (const e of puzzle.entries) e.button.setAttribute('aria-pressed', e === entry);
  $('clue').textContent = `${entry.num} ${entry.down ? 'Down' : 'Across'}: ${entry.clue} (${entry.word.length})`;
  $('cross').children[cell].scrollIntoView({ block: 'nearest' });
}

for (const letters of ['qwertyuiop', 'asdfghjkl', 'zxcvbnm-']) {
  const row = document.createElement('div');
  row.className = 'keys';
  for (const ch of letters) {
    const b = document.createElement('button'), key = ch === '-' ? 'Backspace' : ch;
    b.type = 'button';
    b.dataset.key = key;
    b.textContent = ch === '-' ? '⌫' : ch;
    if (ch === '-') { b.className = 'wide'; b.setAttribute('aria-label', 'Backspace'); }
    b.onmousedown = e => e.preventDefault();
    b.onclick = () => press(key);
    row.append(b);
  }
  $('keyboard').append(row);
}

const ARROWS = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('button, a')) return;
  if (ARROWS[e.key]) { e.preventDefault(); arrow(...ARROWS[e.key]); }
  else if (e.key === ' ') { e.preventDefault(); tapCell(cell); }
  else press(e.key);
});

// ---------- Clock ----------
setInterval(() => {
  if (game.done || document.hidden || document.querySelector('dialog[open]')) return;
  game.seconds++;
  $('time').textContent = clock(game.seconds);
  saveGame();
}, 1000);

// ---------- Stats and sharing ----------
function recordStats() {
  const s = load('cross:stats', { solved: 0, alone: 0, best: 0 });
  s.solved++;
  if (!game.helped) {
    s.alone++;
    s.best = s.best ? Math.min(s.best, game.seconds) : game.seconds;
  }
  save('cross:stats', s);
}
$('stats-btn').onclick = () => {
  const s = load('cross:stats', { solved: 0, alone: 0, best: 0 });
  const rows = { 'Puzzles solved': s.solved, 'Solved without help': s.alone, 'Best time': s.alone ? clock(s.best) : '–' };
  $('stats').replaceChildren(...Object.entries(rows).flatMap(([name, value]) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = name;
    dd.textContent = value;
    return [dt, dd];
  }));
  $('stats-dialog').showModal();
};
$('share-btn').onclick = async () => {
  const text = `Murray Christmas Crossword: solved ${challenge?.name ? challenge.name + '’s puzzle ' : ''}in ${clock(game.seconds)}${game.helped ? ' with a little help' : ''}`;
  $('share-btn').textContent = await copy(text) ? 'Copied!' : 'Could not copy';
};

// ---------- Making a crossword ----------
function addWordRow() {
  const n = $('c-words').children.length;
  if (n >= MAX_WORDS) return;
  const div = document.createElement('div'), word = document.createElement('input'), clue = document.createElement('input');
  div.className = 'word-row';
  word.maxLength = 14;
  word.placeholder = 'Word';
  word.setAttribute('aria-label', `Word ${n + 1}`);
  clue.maxLength = 80;
  clue.placeholder = 'Clue';
  clue.setAttribute('aria-label', `Clue ${n + 1}`);
  word.autocomplete = clue.autocomplete = 'off';
  div.append(word, clue);
  $('c-words').append(div);
  $('c-add').hidden = n + 1 >= MAX_WORDS;
}
$('c-add').onclick = addWordRow;

// The words are kept while the dialog is closed, so a half-made puzzle isn't lost.
$('challenge-btn').onclick = () => $('challenge-dialog').showModal();
for (let i = 0; i < 5; i++) addWordRow();

function readRows() {
  const entries = [...$('c-words').children].map(div => {
    const [word, clue] = [...div.children].map(input => input.value.trim());
    return { word: cleanWord(word), clue, typed: word };
  }).filter(e => e.typed || e.clue);
  const bad = entries.find(e => e.word.length < 2 || e.word.length > 12);
  if (bad) return { error: bad.typed ? `“${bad.typed}” needs to be 2 to 12 letters.` : 'One of your clues has no word.' };
  const bare = entries.find(e => !e.clue);
  if (bare) return { error: `“${bare.typed}” needs a clue.` };
  if (entries.length < 3) return { error: 'Add at least three words.' };
  if (new Set(entries.map(e => e.word)).size < entries.length) return { error: 'You have the same word twice.' };
  const { layout, left } = buildCustom(entries);
  return layout ? { layout } : { error: `Couldn’t fit ${left.join(', ')}. Try words that share more letters, or take one out.` };
}
$('challenge-form').onsubmit = e => {
  e.preventDefault();
  const { layout, error } = readRows();
  $('c-error').textContent = error || '';
  $('c-result').hidden = Boolean(error);
  if (error) return;
  const data = { n: $('c-name').value.trim(), w: layout.map(e => [e.word, e.clue, e.row, e.col, e.down ? 1 : 0]) };
  $('c-link').value = `${location.href.split('#')[0]}#x=${encodeText(JSON.stringify(data))}`;
  $('c-copy').textContent = 'Copy link';
  $('c-copy').scrollIntoView({ block: 'nearest' });
};
$('challenge-form').oninput = () => { $('c-result').hidden = true; };
$('c-copy').onclick = async () => {
  const ok = await copy($('c-link').value);
  if (!ok) $('c-link').select();
  $('c-copy').textContent = ok ? 'Copied!' : 'Press copy on the selected link';
};

// ---------- Setup ----------
$('prev-btn').onclick = () => step(-1);
$('next-btn').onclick = () => step(1);
$('restart-btn').onclick = $('again-btn').onclick = newGame;
$('help-btn').onclick = () => $('help-dialog').showModal();
// Let go of a clicked button so Enter and the space bar go to the puzzle.
document.addEventListener('click', e => { if (e.detail) e.target.closest('main button, .tools button')?.blur(); });
document.querySelectorAll('dialog').forEach(d =>
  d.addEventListener('close', () => setTimeout(() => document.activeElement?.blur())));
window.addEventListener('hashchange', () => open());

open();
if (!load('cross:seenHelp', false)) { save('cross:seenHelp', true); $('help-dialog').showModal(); }
