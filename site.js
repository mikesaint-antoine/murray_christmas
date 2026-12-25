// Shared by every game page: the side menu, saved data, copying, and challenge-link codes.

// To add a game, make its page and add a line here.
const GAMES = [
  { name: 'Wordle', page: 'wordle.html' },
  { name: 'Boggle', page: 'boggle.html' },
  { name: 'Wheel of Fortune', page: 'wheel.html' },
  { name: 'Crossword', page: 'crossword.html' },
  { name: 'Movie Trivia', page: 'trivia.html' },
];

const $ = id => document.getElementById(id);

// ---------- Saved data (kept in this browser only) ----------
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private browsing: play on without saving */ }
}

// ---------- Sharing ----------
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}
// Scrambles text into URL-safe letters, so a challenge isn't readable at a glance.
function encodeText(text) {
  const bytes = new TextEncoder().encode(text);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function decodeText(code) {
  const raw = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
  return new TextDecoder().decode(Uint8Array.from(raw, c => c.charCodeAt(0)));
}

// ---------- Side menu ----------
function gameLink(game) {
  const a = document.createElement('a');
  a.href = game.page;
  a.textContent = game.name;
  if (game.page === document.body.dataset.page) a.setAttribute('aria-current', 'page');
  return a;
}
{
  const list = document.createElement('ul');
  for (const page of [{ name: 'Home', page: 'index.html' }, ...GAMES]) {
    const li = document.createElement('li');
    li.append(gameLink(page));
    list.append(li);
  }
  $('side').append(list);

  // On phones the menu slides in from the side.
  const toggle = open => {
    document.body.classList.toggle('menu-open', open);
    $('menu-btn').setAttribute('aria-expanded', open);
  };
  $('menu-btn').onclick = () => toggle(!document.body.classList.contains('menu-open'));
  $('shade').onclick = () => toggle(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
}
