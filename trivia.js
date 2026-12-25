let turn;   // { question, options, gone, picked, done }, saved so a refresh keeps the same question
let right;  // the right answer

function say(text) { $('message').textContent = text; }
const saveTurn = () => save('trivia:turn', turn);

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// A random question, with no repeats until they've all come up.
function nextQuestion() {
  let used = load('trivia:used', []);
  let pool = QUESTIONS.filter(q => !used.includes(q.question));
  if (!pool.length) { used = []; pool = QUESTIONS; }
  const q = pool[Math.floor(Math.random() * pool.length)];
  save('trivia:used', [...used, q.question]);
  turn = { question: q.question, options: shuffled([q.answer, ...q.wrong]), gone: [], picked: '', done: false };
  saveTurn();
  show();
}

function show() {
  right = QUESTIONS.find(q => q.question === turn.question).answer;
  $('question').firstElementChild.textContent = turn.question;
  $('answers').replaceChildren(...turn.options.map((option, i) => {
    const b = document.createElement('button'), letter = document.createElement('b'), text = document.createElement('span');
    b.type = 'button';
    b.className = 'hex';
    letter.textContent = 'ABCD'[i] + ':';
    text.textContent = option;
    b.append(letter, text);
    b.onclick = () => pick(option);
    return b;
  }));
  draw();
}

// Tapping picks an answer; tapping it again, or "Final answer", locks it in.
function pick(option) {
  if (turn.done || turn.gone.includes(option)) return;
  if (turn.picked === option) return lockIn();
  turn.picked = option;
  saveTurn();
  draw();
}

function lockIn() {
  if (turn.done || !turn.picked) return;
  turn.done = true;
  saveTurn();
  draw();
}

function fiftyFifty() {
  if (turn.done || turn.gone.length) return;
  turn.gone = shuffled(turn.options.filter(o => o !== right)).slice(0, 2);
  if (turn.gone.includes(turn.picked)) turn.picked = '';
  saveTurn();
  draw();
}

function draw() {
  [...$('answers').children].forEach((b, i) => {
    const option = turn.options[i], gone = turn.gone.includes(option);
    const isRight = turn.done && option === right, isWrong = turn.done && option === turn.picked && !isRight;
    b.classList.toggle('gone', gone);
    b.classList.toggle('picked', option === turn.picked && !turn.done);
    b.classList.toggle('right', isRight);
    b.classList.toggle('wrong', isWrong);
    b.firstElementChild.textContent = isRight ? '✓' : isWrong ? '✗' : 'ABCD'[i] + ':';
    b.disabled = gone || turn.done;
    b.setAttribute('aria-pressed', option === turn.picked);
  });
  $('fifty-btn').disabled = turn.done || turn.gone.length > 0;
  $('go-btn').textContent = turn.done ? 'Next question' : 'Final answer';
  $('go-btn').disabled = !turn.done && !turn.picked;
  say(!turn.done ? turn.picked ? 'Is that your final answer?' : ''
    : turn.picked === right ? 'That’s right!' : `Not this time. The answer is: ${right}`);
}

$('go-btn').onclick = () => turn.done ? nextQuestion() : lockIn();
$('fifty-btn').onclick = fiftyFifty;
// Let go of a clicked button so Enter goes to the game.
document.addEventListener('click', e => { if (e.detail) e.target.closest('main button')?.blur(); });
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const i = 'abcd'.indexOf(e.key.toLowerCase());
  if (e.key.length === 1 && i >= 0) pick(turn.options[i]);
  else if (e.key === 'Enter' && !e.target.closest?.('button, a')) $('go-btn').click();
});

turn = load('trivia:turn', null);
if (turn && QUESTIONS.some(q => q.question === turn.question && turn.options.includes(q.answer))) show();
else nextQuestion();
