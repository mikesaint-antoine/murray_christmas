const GAME_MS = 3 * 60 * 1000;

let challenge = null;   // { board, score, name, key } when playing someone's link
let game = null;        // { board, found, endsAt, over }, or null before Start
let answers = null;     // every word on the board -> its tiles
let word = '';          // what is being entered now
let path = [];          // the tiles it uses, if it is on the board
let ticker;

const playing = () => game && !game.over;
const gameKey = () => challenge ? challenge.key : 'hunt:game';
const saveGame = () => save(gameKey(), game);

// ---------- Challenge links: board, score to beat, and name, after the # ----------
function readChallenge() {
  const code = location.hash.match(/^#b=([\w-]+)$/)?.[1];
  if (!code) return null;
  try {
    const m = decodeText(code).match(/^([a-z]{16})(\d{1,4})\|(.*)$/s);
    return m && { board: m[1], score: Number(m[2]), name: m[3].slice(0, 20), key: 'hunt:' + code };
  } catch { return null; }
}

// ---------- Starting and ending ----------
function open() {
  clearInterval(ticker);
  challenge = readChallenge();
  game = load(gameKey(), null);
  answers = game && solve(game.board);
  enter('', []);
  say('');
  if (playing()) tick();   // a refresh doesn't stop the clock
  draw();
}

function startGame() {
  const board = challenge ? challenge.board : dealBoard();
  answers = solve(board);
  game = { board, found: [], endsAt: Date.now() + GAME_MS, over: false };
  saveGame();
  say('');
  draw();
  tick();
}

function tick() {
  clearInterval(ticker);
  ticker = setInterval(checkTime, 200);
  checkTime();
}
function checkTime() {
  if (!playing()) return clearInterval(ticker);
  if (Date.now() >= game.endsAt) return finish('Time’s up!');
  drawTime();
}

function finish(text) {
  clearInterval(ticker);
  game.over = true;
  saveGame();
  recordStats();
  enter('', []);
  draw();
  say(text);
  scrollTo(0, 0);
}

function newGame() {
  if (challenge) history.replaceState(null, '', location.pathname + location.search);
  save('hunt:game', null);
  open();
  scrollTo(0, 0);
}

// ---------- Entering words ----------
function enter(text, tiles) {
  word = text;
  path = tiles;
  drawWord();
}
const spell = tiles => tiles.map(i => face(game.board[i])).join('');

function submit() {
  if (!playing()) return;
  if (Date.now() >= game.endsAt) return checkTime();
  const w = word;
  if (!w) return;
  enter('', []);
  const shown = w.toUpperCase();
  if (w.length < 3) return say('Words need at least three letters');
  if (game.found.includes(w)) return say(`You already have ${shown}`);
  if (!answers.has(w)) return say(HUNT_SET.has(w) || !findPath(game.board, w)
    ? `${shown} isn’t on the board` : `${shown} isn’t in the word list`);
  game.found.push(w);
  saveGame();
  say(`${shown}: ${plural(points(w), 'point')}!`);
  drawScore();
  drawList();
}

function typeKey(key) {
  if (!playing()) return;
  if (key === 'Enter') return submit();
  if (key === 'Escape') return enter('', []);
  let text = word;
  // One press removes the whole Qu tile when it was tapped in.
  if (key === 'Backspace') text = text.slice(0, game.board[path.at(-1)] === 'q' && text.endsWith('qu') ? -2 : -1);
  else if (/^[a-z]$/i.test(key) && text.length < 17) text += key.toLowerCase();
  else return;
  say('');
  enter(text, findPath(game.board, text) || []);
}

// Tapping: add a touching tile, tap an earlier one to go back to it, or tap the last one again to enter.
function tapTile(i) {
  const at = path.indexOf(i);
  let next;
  if (at >= 0 && at === path.length - 1) return path.length > 1 ? submit() : enter('', []);
  if (at >= 0) next = path.slice(0, at + 1);
  else if (path.length && touching(path.at(-1), i)) next = [...path, i];
  else next = [i];
  say('');
  enter(spell(next), next);
}

// Dragging: tiles join as the pointer nears their middle, so diagonals don't catch the corners.
let drag = null;   // { first, moved, x, y }
function tileAt(x, y, reach) {
  return [...$('grid').children].findIndex(tile => {
    const r = tile.getBoundingClientRect();
    return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) < r.width * reach;
  });
}
function dragOver(i) {
  if (i < 0) return;
  if (!drag.moved) {
    if (i === drag.first) return;
    drag.moved = true;
    say('');
    path = [drag.first];
  }
  if (i === path.at(-2)) path = path.slice(0, -1);   // backing up
  else if (!path.includes(i) && touching(path.at(-1), i)) path = [...path, i];
  enter(spell(path), path);
}
$('grid').onpointerdown = e => {
  if (!playing() || drag || e.button) return;
  const first = tileAt(e.clientX, e.clientY, .7);
  if (first < 0) return;
  e.preventDefault();
  try { $('grid').setPointerCapture(e.pointerId); } catch { /* the drag still works inside the grid */ }
  drag = { first, moved: false, x: e.clientX, y: e.clientY, id: e.pointerId };
};
$('grid').onpointermove = e => {
  if (!drag || e.pointerId !== drag.id || !playing()) return;
  // Fast swipes skip pixels, so check points along the way.
  const steps = Math.ceil(Math.hypot(e.clientX - drag.x, e.clientY - drag.y) / 8);
  for (let s = 1; s <= steps; s++) {
    dragOver(tileAt(drag.x + (e.clientX - drag.x) * s / steps, drag.y + (e.clientY - drag.y) * s / steps, .42));
  }
  drag.x = e.clientX;
  drag.y = e.clientY;
};
$('grid').onpointerup = e => {
  if (!drag || e.pointerId !== drag.id) return;
  const { first, moved } = drag;
  drag = null;
  if (!playing()) return;
  moved ? submit() : tapTile(first);
};
$('grid').onpointercancel = () => { drag = null; if (playing()) enter('', []); };

document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (e.key === 'Enter' && e.target.closest?.('button, a')) return;   // Enter is pressing that button or link
  typeKey(e.key);
});

// ---------- Drawing ----------
const plural = (n, thing) => `${n} ${thing}${n === 1 ? '' : 's'}`;
function say(text) { $('message').textContent = text; }

function draw() {
  const over = Boolean(game?.over);
  document.body.classList.toggle('hunt-over', over);
  $('banner').textContent = challenge
    ? `${challenge.name || 'Someone'} scored ${challenge.score} on this board. Can you beat it?`
    : 'Find as many words as you can';
  $('grid').replaceChildren(...Array.from({ length: SIZE * SIZE }, (_, i) => {
    const tile = document.createElement('div');
    tile.className = 'die';
    if (game) tile.textContent = game.board[i] === 'q' ? 'Qu' : game.board[i].toUpperCase();
    return tile;
  }));
  $('grid').setAttribute('aria-label', game ? 'Letters: ' + [...game.board].map(face).join(' ') : 'Letters are hidden until you start');
  $('start-btn').hidden = Boolean(game);
  $('controls').hidden = !playing();
  $('results').hidden = !over;
  drawTime();
  drawScore();
  over ? drawResults() : drawList();
}

function drawTime() {
  const left = !game ? GAME_MS : game.over ? 0 : Math.max(0, game.endsAt - Date.now());
  const s = Math.ceil(left / 1000);
  $('time').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  $('time').classList.toggle('low', Boolean(playing()) && s <= 15);
}

function drawScore() {
  const found = game ? game.found : [];
  $('score').textContent = total(found);
  $('count').textContent = found.length;
}

function drawWord() {
  $('current').textContent = word.toUpperCase();
  showPath(path);
}
function showPath(tiles) {
  [...$('grid').children].forEach((tile, i) => {
    tile.classList.toggle('on', tiles.includes(i));
    tile.classList.toggle('last', i === tiles.at(-1));
  });
}

function drawList() {
  $('list-title').textContent = 'Your words';
  $('list-note').textContent = game?.found.length ? '' : 'Words you find will show up here.';
  const ul = document.createElement('ul');
  ul.className = 'chips';
  for (const w of (game ? [...game.found].reverse() : [])) {
    const li = document.createElement('li');
    li.textContent = w;
    ul.append(li);
  }
  $('list').replaceChildren(ul);
}

function drawResults() {
  const mine = new Set(game.found);
  const all = [...answers.keys()].filter(w => mine.has(w) || !HIDDEN_WORDS.has(w));
  const score = total(game.found);

  $('result-title').textContent = !challenge ? `You scored ${plural(score, 'point')}`
    : score > challenge.score ? `You win, ${score} to ${challenge.score}!`
    : score < challenge.score ? `${challenge.name || 'They'} won, ${challenge.score} to ${score}`
    : `It’s a tie at ${score}!`;
  $('result-text').textContent = `You found ${mine.size} of the ${all.length} words on this board.`;
  $('share-btn').textContent = 'Copy result';

  $('list-title').textContent = 'All the words';
  $('list-note').textContent = 'Words with a ✓ are ones you found. Tap any word to see where it was.';
  const lengths = [...new Set(all.map(w => w.length))].sort((a, b) => b - a);
  $('list').replaceChildren(...lengths.flatMap(n => {
    const words = all.filter(w => w.length === n);
    const h = document.createElement('h3'), ul = document.createElement('ul');
    h.textContent = `${n} letters (${plural(points(words[0]), 'point')} each)`;
    ul.className = 'chips';
    for (const w of words) {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button';
      b.textContent = mine.has(w) ? `✓ ${w}` : w;
      b.classList.toggle('mine', mine.has(w));
      b.setAttribute('aria-pressed', 'false');
      b.onclick = () => {
        $('list').querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-pressed', 'true');
        $('current').textContent = w.toUpperCase();
        showPath(answers.get(w));
        say('');
      };
      li.append(b);
      ul.append(li);
    }
    return [h, ul];
  }));
}

// ---------- Stats ----------
const longest = words => words.reduce((best, w) => w.length > best.length ? w : best, '');

function recordStats() {
  const s = load('hunt:stats', { played: 0, points: 0, best: 0, mostWords: 0, longest: '' });
  const score = total(game.found);
  s.played++;
  s.points += score;
  s.best = Math.max(s.best, score);
  s.mostWords = Math.max(s.mostWords, game.found.length);
  s.longest = longest([s.longest, ...game.found]);
  save('hunt:stats', s);
}

$('stats-btn').onclick = () => {
  const s = load('hunt:stats', null);
  const rows = {
    'Games played': s?.played ?? 0,
    'Best score': s?.best ?? 0,
    'Average score': s ? Math.round(s.points / s.played) : 0,
    'Most words in a game': s?.mostWords ?? 0,
    'Longest word': s?.longest.toUpperCase() || '–',
  };
  $('stats').replaceChildren(...Object.entries(rows).flatMap(([name, value]) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = name;
    dd.textContent = value;
    return [dt, dd];
  }));
  $('stats-dialog').showModal();
};

// ---------- Sharing ----------
$('share-btn').onclick = async () => {
  const best = longest(game.found);
  const text = `Murray Christmas Boggle: ${plural(total(game.found), 'point')}, ${plural(game.found.length, 'word')}`
    + (best ? `. Longest: ${best.toUpperCase()}` : '');
  $('share-btn').textContent = await copy(text) ? 'Copied!' : 'Could not copy';
};

function openChallenge() {
  const over = Boolean(game?.over);
  $('c-text').textContent = over
    ? `Send someone this same board. They’ll try to beat your score of ${total(game.found)}.`
    : 'Play a game first. When it’s over, you can send someone the same board and see if they can beat your score.';
  $('challenge-form').hidden = !over;
  $('c-result').hidden = true;
  $('challenge-dialog').showModal();
}
$('challenge-btn').onclick = $('send-btn').onclick = openChallenge;
$('challenge-form').onsubmit = e => {
  e.preventDefault();
  const code = encodeText(`${game.board}${total(game.found)}|${$('c-name').value.trim()}`);
  $('c-link').value = `${location.href.split('#')[0]}#b=${code}`;
  $('c-copy').textContent = 'Copy link';
  $('c-result').hidden = false;
};
$('challenge-form').oninput = () => { $('c-result').hidden = true; };
$('c-copy').onclick = async () => {
  const ok = await copy($('c-link').value);
  if (!ok) $('c-link').select();
  $('c-copy').textContent = ok ? 'Copied!' : 'Press copy on the selected link';
};

// ---------- Setup ----------
$('start-btn').onclick = startGame;
$('back-btn').onclick = () => typeKey('Backspace');
$('enter-btn').onclick = submit;
$('end-btn').onclick = () => finish('Game over');
$('restart-btn').onclick = $('again-btn').onclick = newGame;
$('help-btn').onclick = () => $('help-dialog').showModal();
// Let go of a clicked button so the Enter key goes to the game.
document.addEventListener('click', e => { if (e.detail) e.target.closest('main button, .tools button')?.blur(); });
document.querySelectorAll('dialog').forEach(d =>
  d.addEventListener('close', () => setTimeout(() => document.activeElement?.blur())));
window.addEventListener('hashchange', open);

open();
if (!load('hunt:seenHelp', false)) { save('hunt:seenHelp', true); $('help-dialog').showModal(); }
