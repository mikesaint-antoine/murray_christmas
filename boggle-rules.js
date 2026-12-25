// Boggle rules: the dice, scoring, and finding words. A board is 16 letters, row by row; q means "Qu".
const SIZE = 4;
const DICE = ['aaeegn', 'abbjoo', 'achops', 'affkps', 'aoottw', 'cimotu', 'deilrx', 'delrvy',
  'distty', 'eeghnw', 'eeinsu', 'ehrtvw', 'eiosst', 'elrtty', 'himnuq', 'hlnnrz'];

const face = letter => letter === 'q' ? 'qu' : letter;
const points = word => [0, 0, 0, 1, 1, 2, 3, 5][word.length] ?? 11;
const total = words => words.reduce((sum, w) => sum + points(w), 0);

const touching = (a, b) => a !== b &&
  Math.abs(a % SIZE - b % SIZE) <= 1 && Math.abs(Math.floor(a / SIZE) - Math.floor(b / SIZE)) <= 1;
const NEIGHBORS = Array.from({ length: SIZE * SIZE }, (_, a) =>
  Array.from({ length: SIZE * SIZE }, (_, b) => b).filter(b => touching(a, b)));

// Shake the box: shuffle the dice, then roll each one.
function rollBoard() {
  const dice = [...DICE];
  for (let i = dice.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [dice[i], dice[j]] = [dice[j], dice[i]];
  }
  return dice.map(d => d[Math.floor(Math.random() * 6)]).join('');
}

// The tiles that spell `text`, or null. A typed "q" counts as the start of the Qu tile.
function findPath(board, text) {
  const path = [];
  const visit = (tile, rest) => {
    const f = face(board[tile]);
    if (path.includes(tile) || !(rest.startsWith(f) || rest === 'q' && f === 'qu')) return false;
    path.push(tile);
    if (rest.length <= f.length || NEIGHBORS[tile].some(n => visit(n, rest.slice(f.length)))) return true;
    path.pop();
    return false;
  };
  for (let i = 0; text && i < board.length; i++) if (visit(i, text)) return path;
  return null;
}

// Every word on the board, as word -> path. The letter check rules out most words cheaply.
const letterMask = text => { let m = 0; for (const c of text) m |= 1 << c.charCodeAt(0) - 97; return m; };
const HUNT_MASKS = Int32Array.from(HUNT_WORDS, letterMask);
const HUNT_SET = new Set(HUNT_WORDS);
function solve(board) {
  const missing = ~letterMask([...board].map(face).join(''));
  const found = new Map();
  HUNT_WORDS.forEach((word, i) => {
    // A word ending in a bare q ("tranq") can't be made, because that tile is always Qu.
    const path = !(HUNT_MASKS[i] & missing) && !word.endsWith('q') && findPath(board, word);
    if (path) found.set(word, path);
  });
  return found;
}

// A fair board: rolls again if there is very little to find.
function dealBoard() {
  for (;;) {
    const board = rollBoard();
    if (solve(board).size >= 50) return board;
  }
}
