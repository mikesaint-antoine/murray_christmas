const ROUNDS = 3, MISSES = 5, VOWEL_COST = 250, SOLVE_MIN = 1000;
const ROW = 12, MAX_ROWS = 4;
const VOWELS = 'AEIOU', ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const BANKRUPT = 'BANKRUPT', LOSE = 'LOSE A TURN';
const WEDGES = [2500, 600, 700, 500, 650, BANKRUPT, 800, 500, 600, 550, 900, 500,
  LOSE, 700, 600, 500, 850, BANKRUPT, 650, 500, 1000, 600, 550, 700];
const SPIN_MS = matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 3600;

let challenge = null;   // { text, hint, name, key } when playing someone's link
let game = null;        // null on the setup screen; see startGame for its contents
let spinning = false;
let angle = 0;
let timer;

// phase: 'turn' (spin, buy or solve), 'consonant', 'vowel', 'round-over' or 'game-over'
const gameKey = () => challenge ? challenge.key : 'wheel:game';
const saveGame = () => save(gameKey(), game);
const solo = () => game.players.length === 1;
const player = () => game.players[game.turn];
const money = n => '$' + n.toLocaleString('en-US');
function say(text) { $('message').textContent = text; }

// ---------- The puzzle ----------
const isLetter = c => ALPHABET.includes(c);
const lettersOf = text => [...text.toUpperCase()].filter(isLetter).join('');
// Letters still hidden, from the given set.
const hidden = set => [...set].filter(c => game.text.includes(c) && !game.called.includes(c));
const CONSONANTS = [...ALPHABET].filter(c => !VOWELS.includes(c)).join('');

// Splits a phrase into rows, or returns null if it doesn't fit the board.
function layout(text) {
  const rows = [];
  for (const word of text.split(' ')) {
    if (word.length > ROW) return null;
    const last = rows.at(-1);
    if (last !== undefined && last.length + 1 + word.length <= ROW) rows[rows.length - 1] += ' ' + word;
    else rows.push(word);
  }
  return rows.length <= MAX_ROWS ? rows : null;
}

// Tidies a phrase someone typed: capitals, plain quotes, single spaces, simple punctuation only.
function cleanPhrase(text) {
  const t = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[‘’]/g, "'")
    .toUpperCase().replace(/[^A-Z0-9 '&,.!?-]/g, '').trim().replace(/\s+/g, ' ');
  return lettersOf(t).length >= 3 && layout(t) ? t : null;
}

function pickPuzzle() {
  const all = Object.entries(PUZZLES).flatMap(([hint, list]) => list.map(text => ({ hint, text })));
  let used = load('wheel:used', []);
  let pool = all.filter(p => !used.includes(p.text));
  if (!pool.length) { used = []; pool = all; }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  save('wheel:used', [...used, pick.text]);
  return { hint: pick.hint, text: pick.text.toUpperCase() };
}

function readChallenge() {
  const code = location.hash.match(/^#p=([\w-]+)$/)?.[1];
  if (!code) return null;
  try {
    const [phrase, hint = '', name = ''] = decodeText(code).split('|');
    const text = cleanPhrase(phrase);
    return text && { text, hint: hint.slice(0, 30) || 'Secret phrase', name: name.slice(0, 20), key: 'wheel:' + code };
  } catch { return null; }
}

// ---------- Starting and ending ----------
function open() {
  clearTimeout(timer);
  spinning = false;
  challenge = readChallenge();
  game = load(gameKey(), null);
  if (game) say(game.message);
  draw();
}

function startGame(names) {
  game = {
    players: names.map(name => ({ name, total: 0, round: 0 })),
    round: 0, solved: 0, turn: 0, misses: 0, called: '', phase: 'turn', value: 0, message: '',
  };
  startRound();
}

function startRound() {
  Object.assign(game, challenge ? { text: challenge.text, hint: challenge.hint } : pickPuzzle());
  Object.assign(game, { called: '', misses: 0, phase: 'turn', turn: game.round % game.players.length });
  game.players.forEach(p => { p.round = 0; });
  update(solo() ? 'Spin the wheel to start!' : `${player().name} goes first. Spin the wheel!`);
}

// Saves and redraws after every move.
function update(text) {
  game.message = text;
  saveGame();
  draw();
  say(text);
}

function endRound(winner, text) {
  if (winner) {
    const won = Math.max(winner.round, SOLVE_MIN);
    winner.total += won;
    game.solved++;
    text = `${text} ${solo() ? 'You win' : `${winner.name} wins`} ${money(won)}!`;
  }
  game.players.forEach(p => { p.round = 0; });
  game.phase = 'round-over';
  if (challenge) game.phase = 'game-over';
  update(text);
}

function nextRound() {
  if (game.phase === 'game-over') return newGame();
  if (game.round + 1 < ROUNDS) {
    game.round++;
    return startRound();
  }
  game.phase = 'game-over';
  if (solo()) recordStats();
  update(finalText());
}

function finalText() {
  if (solo()) return `Game over! You won ${money(player().total)}.`;
  const best = Math.max(...game.players.map(p => p.total));
  const top = game.players.filter(p => p.total === best).map(p => p.name);
  return top.length > 1 ? `It’s a tie between ${top.join(' and ')} with ${money(best)}!` : `${top[0]} wins the game with ${money(best)}!`;
}

// An unfinished puzzle's answer is shown, except a challenge, whose link picks up where it left off.
function newGame() {
  const unfinished = game && !challenge && !['round-over', 'game-over'].includes(game.phase);
  const answer = unfinished ? game.text : '';
  if (challenge) history.replaceState(null, '', location.pathname + location.search);
  save('wheel:game', null);
  open();
  $('skipped').textContent = answer && `The answer was: ${answer}`;
}

// ---------- Taking a turn ----------
function miss(text) {
  if (solo()) {
    game.misses++;
    if (game.misses >= MISSES) return endRound(null, `${text} That was your last miss.`);
    game.phase = 'turn';
    return update(`${text} ${MISSES - game.misses === 1 ? '1 miss' : `${MISSES - game.misses} misses`} left.`);
  }
  game.turn = (game.turn + 1) % game.players.length;
  game.phase = 'turn';
  update(`${text} ${player().name}, it’s your turn.`);
}

function spin() {
  if (spinning || game.phase !== 'turn' || !hidden(CONSONANTS).length) return;
  spinning = true;
  const i = Math.floor(Math.random() * WEDGES.length);
  const size = 360 / WEDGES.length;
  // Turn so this wedge stops under the pointer, a little off center to look natural.
  const target = -(i + .5 + (Math.random() - .5) * .8) * size;
  angle += 360 * 4 + (((target - angle) % 360) + 360) % 360;
  $('wheel').style.transition = `transform ${SPIN_MS}ms cubic-bezier(.15, .7, .2, 1)`;
  $('wheel').style.transform = `rotate(${angle}deg)`;
  say('Spinning…');
  drawButtons();
  timer = setTimeout(() => {
    say(typeof WEDGES[i] === 'number' ? money(WEDGES[i]) + '!' : WEDGES[i] + '!');
    timer = setTimeout(land, 900, WEDGES[i]);   // a moment to see where it stopped
  }, SPIN_MS);
}

function land(wedge) {
  spinning = false;
  if (wedge === BANKRUPT) {
    player().round = 0;
    return miss('Bankrupt!');
  }
  if (wedge === LOSE) return miss('Lose a turn!');
  game.value = wedge;
  game.phase = 'consonant';
  update(`${money(wedge)}! Pick a consonant.`);
}

const canBuy = () => player().round >= VOWEL_COST && hidden(VOWELS).length > 0;
function buyVowel() {
  if (spinning || game.phase !== 'turn' || !canBuy()) return;
  game.phase = 'vowel';
  update('Pick a vowel for $250.');
}

function pick(letter) {
  const vowel = VOWELS.includes(letter);
  if (!game || spinning || game.phase !== (vowel ? 'vowel' : 'consonant') || game.called.includes(letter)) return;
  const count = [...game.text].filter(c => c === letter).length;
  game.called += letter;
  if (vowel) player().round -= VOWEL_COST;
  if (!count) return miss(`No ${letter}.`);
  if (!vowel) player().round += game.value * count;
  if (!hidden(ALPHABET).length) return endRound(player(), 'That’s the whole puzzle!');
  game.phase = 'turn';
  const found = count === 1 ? `One ${letter}` : `${count} ${letter}’s`;
  update(`${found}${vowel ? '' : ` for ${money(game.value * count)}`}!`
    + (hidden(CONSONANTS).length ? '' : ' Only vowels are left.'));
  flash(letter);
}

function solve(answer) {
  if (spinning || game.phase !== 'turn') return;
  if (lettersOf(answer) === lettersOf(game.text)) endRound(player(), 'That’s it!');
  else miss('Sorry, that’s not it.');
}

// ---------- Drawing ----------
function draw() {
  $('setup').hidden = Boolean(game);
  $('table').hidden = !game;
  if (!game) return drawSetup();

  const over = game.phase === 'round-over' || game.phase === 'game-over';
  document.body.dataset.phase = over ? 'over' : game.phase === 'turn' ? 'turn' : 'pick';
  $('category').textContent = challenge ? `${challenge.name || 'Someone'} made this puzzle: ${game.hint}`
    : `Puzzle ${game.round + 1} of ${ROUNDS}: ${game.hint}`;
  drawBoard($('puzzle'), over);
  // Lets the wheel shrink to fit under longer puzzles and extra players.
  $('table').style.setProperty('--rows', layout(game.text).length);
  $('table').classList.toggle('shared', !solo());

  $('players').replaceChildren(...game.players.map((p, i) => {
    const div = document.createElement('div'), name = document.createElement('b'), info = document.createElement('span');
    const active = i === game.turn && !over;
    div.className = 'player';
    if (active && !solo()) { div.classList.add('active'); div.setAttribute('aria-current', 'true'); }
    name.textContent = (active && !solo() ? '▶ ' : '') + p.name;
    info.textContent = over ? `${money(p.total)} total` : `${money(p.round)} · ${money(p.total)} banked`;
    div.append(name, info);
    return div;
  }));
  if (solo()) {
    const left = document.createElement('div');
    left.className = 'player';
    left.textContent = `Misses left: ${MISSES - game.misses}`;
    $('players').append(left);
  }

  $('lower').hidden = over;
  $('next').hidden = !over;
  $('share-btn').hidden = game.phase !== 'game-over';
  $('share-btn').textContent = 'Copy result';
  $('next-btn').textContent = game.phase === 'game-over' ? 'New game' : game.round + 1 < ROUNDS ? 'Next puzzle' : 'See final score';
  const wrong = [...game.called].filter(c => !game.text.includes(c));
  $('called').textContent = !over && wrong.length ? `Not in the puzzle: ${wrong.join(' ')}` : '';
  drawButtons();
}

function drawButtons() {
  const turn = game.phase === 'turn' && !spinning;
  $('spin-btn').disabled = !turn || !hidden(CONSONANTS).length;
  $('vowel-btn').disabled = !turn || !canBuy();
  $('solve-btn').disabled = !turn;
  $('cancel-btn').hidden = game.phase !== 'vowel';
  for (const b of $('letters').children) {
    const c = b.textContent, vowel = VOWELS.includes(c);
    b.disabled = game.called.includes(c) || game.phase !== (vowel ? 'vowel' : 'consonant');
    b.classList.toggle('used', game.called.includes(c));
  }
}

function drawBoard(el, showAll) {
  const spoken = [];
  el.className = 'puzzle';
  el.setAttribute('role', 'img');
  el.replaceChildren(...layout(game.text).map(row => {
    const div = document.createElement('div');
    for (const c of row) {
      const cell = document.createElement('span');
      if (c !== ' ') {
        const show = showAll || !isLetter(c) || game.called.includes(c);
        cell.className = 'cell';
        cell.dataset.letter = show ? c : '';
        cell.textContent = show ? c : '';
        spoken.push(show ? c : 'blank');
      } else spoken.push(',');
      div.append(cell);
    }
    spoken.push(',');
    return div;
  }));
  el.setAttribute('aria-label', 'Puzzle: ' + spoken.join(' '));
}
function flash(letter) {
  $('puzzle').querySelectorAll(`[data-letter=${letter}]`).forEach(c => c.classList.add('new'));
}

function drawSetup() {
  document.body.dataset.phase = 'setup';
  $('skipped').textContent = '';
  $('setup-title').textContent = challenge
    ? `${challenge.name || 'Someone'} made a puzzle for you!` : 'Who’s playing?';
  $('setup-players').hidden = Boolean(challenge);
  drawNames();
}
function drawNames() {
  const count = Number($('setup').elements.count.value);
  const names = load('wheel:names', []);
  $('names').replaceChildren(...Array.from({ length: count > 1 ? count : 0 }, (_, i) => {
    const label = document.createElement('label'), input = document.createElement('input');
    input.maxLength = 12;
    input.autocomplete = 'off';
    input.value = names[i] || '';
    input.placeholder = `Player ${i + 1}`;
    label.append(`Player ${i + 1}`, input);
    return label;
  }));
}

// The wheel itself: wedges run clockwise from the top.
{
  const NS = 'http://www.w3.org/2000/svg';
  const colors = ['#a3283a', '#f0cf6a', '#1f5f8b', '#f3ead7', '#2f6b4f', '#f2b8a0'];
  const size = 360 / WEDGES.length;
  const at = (deg, r) => [r * Math.sin(deg * Math.PI / 180), -r * Math.cos(deg * Math.PI / 180)].map(n => n.toFixed(2)).join(' ');
  WEDGES.forEach((w, i) => {
    const path = document.createElementNS(NS, 'path'), text = document.createElementNS(NS, 'text');
    const fill = w === BANKRUPT ? '#111' : w === LOSE ? '#fff' : colors[i % colors.length];
    path.setAttribute('d', `M0 0 L${at(i * size, 98)} A98 98 0 0 1 ${at((i + 1) * size, 98)} Z`);
    path.setAttribute('fill', fill);
    text.setAttribute('transform', `rotate(${(i + .5) * size - 90})`);
    text.setAttribute('x', 89);
    text.setAttribute('fill', w === BANKRUPT || w !== LOSE && i % 2 === 0 ? '#fff' : '#1d2b26');
    text.setAttribute('class', typeof w === 'number' ? 'amount' : 'special');
    text.textContent = typeof w === 'number' ? '$' + w : w;
    $('wheel').append(path, text);
  });
  const hub = document.createElementNS(NS, 'circle');
  hub.setAttribute('r', 16);
  hub.setAttribute('fill', '#34584a');
  $('wheel').append(hub);
}

for (const c of ALPHABET) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = c;
  b.onclick = () => pick(c);
  $('letters').append(b);
}

// ---------- Stats and sharing ----------
function recordStats() {
  const s = load('wheel:stats', { played: 0, solved: 0, best: 0, winnings: 0 });
  s.played++;
  s.solved += game.solved;
  s.best = Math.max(s.best, player().total);
  s.winnings += player().total;
  save('wheel:stats', s);
}

$('stats-btn').onclick = () => {
  const s = load('wheel:stats', { played: 0, solved: 0, best: 0, winnings: 0 });
  const rows = {
    'Games played': s.played,
    'Puzzles solved': `${s.solved} of ${s.played * ROUNDS}`,
    'Best game': money(s.best),
    'Total winnings': money(s.winnings),
  };
  $('stats').replaceChildren(...Object.entries(rows).flatMap(([name, value]) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = name;
    dd.textContent = value;
    return [dt, dd];
  }));
  $('stats-dialog').showModal();
};

$('share-btn').onclick = async () => {
  const scores = game.players.map(p => `${solo() ? 'I won' : p.name + ':'} ${money(p.total)}`).join(', ');
  const extra = challenge ? (game.solved ? ' and solved the puzzle!' : ' (the puzzle beat me)') : solo() ? ` and solved ${game.solved} of ${ROUNDS} puzzles` : '';
  $('share-btn').textContent = await copy(`Murray Christmas Wheel of Fortune: ${scores}${extra}`) ? 'Copied!' : 'Could not copy';
};

$('challenge-btn').onclick = () => {
  $('challenge-form').reset();
  $('c-error').textContent = '';
  $('c-result').hidden = true;
  $('challenge-dialog').showModal();
};
$('challenge-form').onsubmit = e => {
  e.preventDefault();
  const text = cleanPhrase($('c-phrase').value);
  $('c-error').textContent = text ? '' : 'That won’t fit on the board. Try a shorter phrase, with words of 12 letters or fewer.';
  $('c-result').hidden = !text;
  if (!text) return;
  const plain = id => $(id).value.replaceAll('|', ' ').trim();
  $('c-link').value = `${location.href.split('#')[0]}#p=${encodeText([text, plain('c-hint'), plain('c-name')].join('|'))}`;
  $('c-copy').textContent = 'Copy link';
};
$('challenge-form').oninput = () => { $('c-result').hidden = true; };
$('c-copy').onclick = async () => {
  const ok = await copy($('c-link').value);
  if (!ok) $('c-link').select();
  $('c-copy').textContent = ok ? 'Copied!' : 'Press copy on the selected link';
};

// ---------- Setup ----------
$('setup').onchange = e => { if (e.target.name === 'count') drawNames(); };
$('setup').onsubmit = e => {
  e.preventDefault();
  const names = [...$('names').querySelectorAll('input')].map(i => i.value.trim());
  if (challenge || !names.length) return startGame(['You']);
  save('wheel:names', names);
  startGame(names.map((n, i) => n || `Player ${i + 1}`));
};
$('spin-btn').onclick = spin;
$('vowel-btn').onclick = buyVowel;
$('cancel-btn').onclick = () => { game.phase = 'turn'; update('Spin, buy a vowel, or solve.'); };
$('next-btn').onclick = nextRound;
$('restart-btn').onclick = newGame;
$('help-btn').onclick = () => $('help-dialog').showModal();
$('solve-btn').onclick = () => {
  drawBoard($('solve-board'), false);
  $('solve-text').value = '';
  $('solve-dialog').showModal();
  $('solve-text').focus();
};
$('solve-cancel').onclick = () => $('solve-dialog').close();
$('solve-form').onsubmit = e => {
  e.preventDefault();
  $('solve-dialog').close();
  solve($('solve-text').value);
};
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (/^[a-z]$/i.test(e.key)) pick(e.key.toUpperCase());
});
window.addEventListener('hashchange', open);

open();
if (!load('wheel:seenHelp', false)) { save('wheel:seenHelp', true); $('help-dialog').showModal(); }
