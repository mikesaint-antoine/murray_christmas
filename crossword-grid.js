// Building crosswords. A layout is a list of { word, clue, row, col, down }.

// Puts `entry` on the board if it fits by crossword rules. Returns how many words it crosses, or -1.
function tryPlace(cells, size, entry, row, col, down, first) {
  const { word } = entry, dr = down ? 1 : 0, dc = down ? 0 : 1;
  const at = (r, c) => cells.get(r * 100 + c);
  if (row < 0 || col < 0 || row + dr * (word.length - 1) >= size || col + dc * (word.length - 1) >= size) return -1;
  if (at(row - dr, col - dc) || at(row + dr * word.length, col + dc * word.length)) return -1;
  let crossings = 0;
  for (let i = 0; i < word.length; i++) {
    const r = row + dr * i, c = col + dc * i, here = at(r, c);
    if (here) {
      if (here.letter !== word[i] || here[down ? 'down' : 'across']) return -1;
      crossings++;
    } else if (at(r + dc, c + dr) || at(r - dc, c - dr)) return -1;   // would touch a neighbor
  }
  return crossings || first ? crossings : -1;
}

function put(cells, entry, row, col, down) {
  [...entry.word].forEach((letter, i) => {
    const key = (row + (down ? i : 0)) * 100 + col + (down ? 0 : i);
    const cell = cells.get(key) || { letter };
    cell[down ? 'down' : 'across'] = true;
    cells.set(key, cell);
  });
}

// One attempt: start with the first word, then keep adding whichever placement crosses the most.
function attempt(entries, size, limit) {
  const cells = new Map(), layout = [];
  const add = (entry, row, col, down) => { put(cells, entry, row, col, down); layout.push({ ...entry, row, col, down }); };
  const [first, ...rest] = entries;
  add(first, Math.floor(size / 2), Math.floor((size - first.word.length) / 2), false);
  let waiting = rest, crossings = 0, added = true;
  while (added && layout.length < limit) {
    added = false;
    const later = [];
    for (const entry of waiting) {
      if (layout.length >= limit) break;
      let best = null;
      for (const [key, cell] of cells) {
        if (cell.across && cell.down) continue;
        const r = Math.floor(key / 100), c = key % 100, down = Boolean(cell.across);
        for (let i = 0; i < entry.word.length; i++) {
          if (entry.word[i] !== cell.letter) continue;
          const row = down ? r - i : r, col = down ? c : c - i;
          const n = tryPlace(cells, size, entry, row, col, down, false);
          const score = n + Math.random() * .9;
          if (n > 0 && (!best || score > best.score)) best = { row, col, down, n, score };
        }
      }
      if (best) {
        add(entry, best.row, best.col, best.down);
        crossings += best.n;
        added = true;
      } else later.push(entry);
    }
    waiting = later;
  }
  return { layout, crossings, left: waiting };
}

const shuffled = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// A random puzzle from the clue list: several tries, keeping the one with the most crossings.
function buildPuzzle(pool, size = 10, count = 12) {
  let best = null;
  for (let t = 0; t < 25; t++) {
    const picks = shuffled(pool.filter(e => e.word.length <= size)).slice(0, 45);
    const start = picks.findIndex(e => e.word.length >= 7);
    if (start > 0) picks.unshift(...picks.splice(start, 1));
    const result = attempt(picks, size, count);
    const score = result.layout.length * 3 + result.crossings;
    if (!best || score > best.score) best = { ...result, score };
  }
  return best.layout;
}

// A puzzle that must use every word given. Returns { layout } or { left } with the words that wouldn't fit.
function buildCustom(entries, size = 13) {
  let best = null;
  for (let t = 0; t < 300; t++) {
    const order = t % 2 ? shuffled(entries) : shuffled(entries).sort((a, b) => b.word.length - a.word.length);
    const result = attempt(order, size, entries.length);
    if (!best || result.left.length < best.left.length || (result.left.length === best.left.length && result.crossings > best.crossings)) best = result;
  }
  return best.left.length ? { left: best.left.map(e => e.word) } : { layout: best.layout };
}

// Checks a layout (for example from a link) and works out its grid and clue numbers.
// Returns { rows, cols, letters: [letter or ''], numbers: [n or 0], entries: [{ num, down, clue, word, cells }] } or null.
function numberPuzzle(layout) {
  const cells = new Map();
  for (let i = 0; i < layout.length; i++) {
    const e = layout[i];
    if (tryPlace(cells, 13, e, e.row, e.col, e.down, i === 0) < 0) return null;
    put(cells, e, e.row, e.col, e.down);
  }
  const rs = [...cells.keys()].map(k => Math.floor(k / 100)), cs = [...cells.keys()].map(k => k % 100);
  const top = Math.min(...rs), left = Math.min(...cs);
  const rows = Math.max(...rs) - top + 1, cols = Math.max(...cs) - left + 1;
  const index = (r, c) => (r - top) * cols + c - left;
  const letters = Array(rows * cols).fill(''), numbers = Array(rows * cols).fill(0);
  for (const [k, cell] of cells) letters[index(Math.floor(k / 100), k % 100)] = cell.letter;
  [...new Set(layout.map(e => index(e.row, e.col)))].sort((a, b) => a - b).forEach((i, n) => { numbers[i] = n + 1; });
  const entries = layout.map(e => {
    const start = index(e.row, e.col);
    return { num: numbers[start], down: e.down, clue: e.clue, word: e.word, cells: [...e.word].map((_, i) => start + i * (e.down ? cols : 1)) };
  }).sort((a, b) => a.down - b.down || a.num - b.num);
  return { rows, cols, letters, numbers, entries };
}
