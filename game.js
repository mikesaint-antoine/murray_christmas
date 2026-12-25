const ROWS = 6, COLS = 5, FLIP_MS = 220;

// ---------- Rules ----------
// Exact matches claim their letters first, so repeated letters are colored correctly.
function scoreGuess(guess, answer) {
  const result = Array(COLS).fill('absent');
  const left = {};
  for (let i = 0; i < COLS; i++) {
    if (guess[i] === answer[i]) result[i] = 'correct';
    else left[answer[i]] = (left[answer[i]] || 0) + 1;
  }
  for (let i = 0; i < COLS; i++) {
    if (result[i] !== 'correct' && left[guess[i]]) {
      result[i] = 'present';
      left[guess[i]]--;
    }
  }
  return result;
}

// Random word, with no repeats until the whole list has been used.
function pickWord() {
  let used = load('used', []);
  let pool = ANSWERS.filter(w => !used.includes(w));
  if (!pool.length) { used = []; pool = ANSWERS; }
  const word = pool[Math.floor(Math.random() * pool.length)];
  save('used', [...used, word]);
  return word;
}

// ---------- Challenge links: the word is scrambled into the part of the URL after # ----------
function readChallenge() {
  const code = location.hash.match(/^#c=([\w-]+)$/)?.[1];
  if (!code) return null;
  try {
    const text = decodeText(code);
    const word = text.slice(0, COLS);
    return VALID_GUESSES.has(word) ? { word, name: text.slice(COLS, COLS + 20), key: 'challenge:' + code } : null;
  } catch { return null; }
}

// ---------- Game state ----------
let challenge = null;   // { word, name, key } when playing someone's link
let game;               // { answer, guesses }
let current = '';
let rejected = false;   // true right after a full word was refused
let busy = false;       // true while tiles are flipping
let revealTimer;

const won = () => game.guesses.at(-1) === game.answer;
const over = () => won() || game.guesses.length === ROWS;
const saveGame = () => save(challenge ? challenge.key : 'practice', game);

function start(fresh = false) {
  clearTimeout(revealTimer);
  busy = rejected = false;
  current = '';
  challenge = readChallenge();
  if (challenge) {
    game = load(challenge.key, { answer: challenge.word, guesses: [] });
  } else {
    game = fresh ? null : load('practice', null);
    if (!game) { game = { answer: pickWord(), guesses: [] }; saveGame(); }
  }
  $('banner').textContent = challenge
    ? `${challenge.name || 'Someone'} picked a secret word for you!`
    : 'Guess the five-letter word';
  drawBoard();
  drawKeyboard();
  say('');
  $('after').hidden = true;
  $('keyboard').hidden = false;
  if (over()) finish();
}

function say(text) { $('message').textContent = text; }

// ---------- Drawing ----------
function drawBoard() {
  $('board').replaceChildren(...Array.from({ length: ROWS }, (_, r) => {
    const row = document.createElement('div');
    row.className = 'row';
    const guess = game.guesses[r];
    const marks = guess && scoreGuess(guess, game.answer);
    for (let c = 0; c < COLS; c++) {
      const tile = document.createElement('div');
      tile.className = 'tile';
      if (guess) paintTile(tile, guess[c], marks[c]);
      row.append(tile);
    }
    return row;
  }));
}

const SPOKEN = { correct: 'right spot', present: 'wrong spot', absent: 'not in word' };
function paintTile(tile, letter, mark) {
  tile.textContent = letter;
  tile.classList.replace('filled', mark) || tile.classList.add(mark);
  tile.setAttribute('role', 'img');
  tile.setAttribute('aria-label', `${letter}, ${SPOKEN[mark]}`);
}

function drawCurrent() {
  [...$('board').children[game.guesses.length].children].forEach((tile, i) => {
    tile.textContent = current[i] || '';
    tile.classList.toggle('filled', i < current.length);
  });
}

function drawKeyboard() {
  const best = {};
  const rank = { absent: 1, present: 2, correct: 3 };
  for (const g of game.guesses) {
    scoreGuess(g, game.answer).forEach((m, i) => {
      if (rank[m] > (rank[best[g[i]]] || 0)) best[g[i]] = m;
    });
  }
  for (const key of document.querySelectorAll('.keys button')) {
    const mark = best[key.dataset.key];
    key.classList.remove('correct', 'present', 'absent');
    if (mark) key.classList.add(mark);
  }
}

// ---------- Playing ----------
function press(key) {
  if (busy || over()) return;
  if (key === 'Enter') return submit();
  // After a refused word, typing a letter starts the row over; Backspace edits it.
  if (rejected && /^[a-z]$/i.test(key)) current = '';
  if (key === 'Backspace') current = current.slice(0, -1);
  else if (/^[a-z]$/i.test(key) && current.length < COLS) current += key.toLowerCase();
  else return;
  rejected = false;
  say('');
  drawCurrent();
}

function reject(text) {
  say(text);
  const row = $('board').children[game.guesses.length];
  row.classList.remove('shake');
  void row.offsetWidth;   // restarts the animation
  row.classList.add('shake');
}

function submit() {
  if (current.length < COLS) return reject('Not enough letters');
  if (!VALID_GUESSES.has(current)) {
    rejected = true;
    return reject('Not in the word list. Try another word!');
  }

  const guess = current;
  const tiles = $('board').children[game.guesses.length].children;
  const marks = scoreGuess(guess, game.answer);
  game.guesses.push(guess);
  current = '';
  saveGame();
  if (over() && !challenge) recordStats();

  busy = true;
  const flip = i => {
    if (i < COLS) {
      paintTile(tiles[i], guess[i], marks[i]);
      tiles[i].classList.add('reveal');
      revealTimer = setTimeout(flip, FLIP_MS, i + 1);
    } else {
      busy = false;
      drawKeyboard();
      if (over()) finish();
    }
  };
  flip(0);
}

function finish() {
  const praise = ['Unbelievable!', 'Amazing!', 'Excellent!', 'Well done!', 'Nice work!', 'Phew, just made it!'];
  say(won() ? praise[game.guesses.length - 1] : `The word was ${game.answer.toUpperCase()}`);
  $('share-btn').textContent = 'Copy result';
  $('after').hidden = false;
  $('keyboard').hidden = true;
}

// Always starts a fresh random word. An unfinished practice word is revealed and not counted in the
// stats; an unfinished challenge stays saved, so its link picks up where it left off.
function newGame() {
  const skipped = !challenge && !over() ? game.answer : '';
  if (challenge) history.replaceState(null, '', location.pathname + location.search);
  start(true);
  if (skipped) say(`New game! The last word was ${skipped.toUpperCase()}`);
}

// ---------- Stats ----------
const emptyStats = () => ({ played: 0, won: 0, streak: 0, best: 0, dist: [0, 0, 0, 0, 0, 0] });

function recordStats() {
  const s = load('stats', emptyStats());
  s.played++;
  if (won()) {
    s.won++;
    s.streak++;
    s.best = Math.max(s.best, s.streak);
    s.dist[game.guesses.length - 1]++;
  } else s.streak = 0;
  save('stats', s);
}

function showStats() {
  const s = load('stats', emptyStats());
  const rows = {
    'Words played': s.played,
    'Words solved': s.played ? `${s.won} (${Math.round(100 * s.won / s.played)}%)` : 0,
    'Current streak': s.streak,
    'Best streak': s.best,
  };
  $('stats').replaceChildren(...Object.entries(rows).flatMap(([name, value]) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = name;
    dd.textContent = value;
    return [dt, dd];
  }));
  const most = Math.max(1, ...s.dist);
  $('dist').replaceChildren(...s.dist.map((n, i) => {
    const li = document.createElement('li'), bar = document.createElement('span');
    bar.className = 'bar';
    bar.style.width = `${85 * n / most}%`;
    bar.textContent = n;
    li.append(String(i + 1), bar);
    return li;
  }));
  $('stats-dialog').showModal();
}

// ---------- Sharing ----------
function resultText() {
  const emoji = { correct: '🟩', present: '🟨', absent: '⬜' };
  const grid = game.guesses.map(g => scoreGuess(g, game.answer).map(m => emoji[m]).join('')).join('\n');
  return `Murray Christmas Wordle ${won() ? game.guesses.length : 'X'}/${ROWS}\n${grid}`;
}

$('share-btn').onclick = async () => {
  $('share-btn').textContent = await copy(resultText()) ? 'Copied!' : 'Could not copy';
};

$('challenge-btn').onclick = () => {
  $('challenge-form').reset();
  $('c-error').textContent = '';
  $('c-result').hidden = true;
  $('challenge-dialog').showModal();
};

$('challenge-form').onsubmit = e => {
  e.preventDefault();
  const word = $('c-word').value.trim().toLowerCase();
  const ok = VALID_GUESSES.has(word);
  $('c-error').textContent = ok ? '' : 'Please pick a five-letter word from the dictionary.';
  $('c-result').hidden = !ok;
  if (!ok) return;
  $('c-link').value = location.href.split('#')[0] + '#c=' + encodeText(word + $('c-name').value.trim());
  $('c-copy').textContent = 'Copy link';
};
// Editing the word or name makes the old link out of date, so hide it.
$('challenge-form').oninput = () => { $('c-result').hidden = true; };

$('c-copy').onclick = async () => {
  const ok = await copy($('c-link').value);
  if (!ok) $('c-link').select();
  $('c-copy').textContent = ok ? 'Copied!' : 'Press copy on the selected link';
};

// ---------- Setup ----------
for (const letters of ['qwertyuiop', 'asdfghjkl', '+zxcvbnm-']) {
  const row = document.createElement('div');
  row.className = 'keys';
  for (const ch of letters) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.key = ch === '+' ? 'Enter' : ch === '-' ? 'Backspace' : ch;
    b.textContent = ch === '+' ? 'Enter' : ch === '-' ? '⌫' : ch;
    if (ch === '+' || ch === '-') b.className = 'wide';
    if (ch === '-') b.setAttribute('aria-label', 'Backspace');
    b.onmousedown = e => e.preventDefault();   // don't take focus, so a real Enter key still submits
    b.onclick = () => press(b.dataset.key);
    row.append(b);
  }
  $('keyboard').append(row);
}

document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (e.key === 'Enter' && e.target.closest?.('button, a')) return;   // Enter is pressing that button or link
  press(e.key);
});

for (const id of ['new-btn', 'restart-btn']) $(id).onclick = () => { $(id).blur(); newGame(); };
$('help-btn').onclick = () => $('help-dialog').showModal();
$('stats-btn').onclick = showStats;
// Browsers hand focus back to the opening button; release it so Enter goes to the game.
document.querySelectorAll('dialog').forEach(d =>
  d.addEventListener('close', () => setTimeout(() => document.activeElement?.blur())));
window.addEventListener('hashchange', () => start());

start();
if (!load('seenHelp', false)) { save('seenHelp', true); $('help-dialog').showModal(); }
