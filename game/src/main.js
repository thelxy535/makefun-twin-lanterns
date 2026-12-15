// The Twin Lanterns — game flow: scenes, clicking and keyboard lens,
// markers, hints, timer, scoring, combos and the win celebration.
// A deterministic screenshot mode (?shot=bookshop|harbour|garden|win)
// renders a fixed mid-game state for the entry's screenshots.

import { LEVELS, SCENE_W, SCENE_H } from './scenes.js';
import { unlockAudio, startMusic, setMuted, isMuted, playFound,
  playMiss, playHint, playFanfare } from './audio.js';

const $ = (id) => document.getElementById(id);
const pictures = { left: document.querySelector('[data-side="left"]'),
                   right: document.querySelector('[data-side="right"]') };
const panels = { left: $('panelLeft'), right: $('panelRight') };

const state = {
  levelIndex: 0,
  found: new Set(),
  completed: new Set(),
  score: 0,
  mistakes: 0,
  hintsLeft: 3,
  combo: 0,
  bestCombo: 0,
  startedAt: null,
  elapsedBefore: 0,
  timerId: null,
  finished: false,
  shotMode: false,
  lens: { side: 'right', x: SCENE_W / 2, y: SCENE_H / 2, keyboard: false },
};

const level = () => LEVELS[state.levelIndex];
const remaining = () => level().differences.length - state.found.size;
const elapsedSeconds = () => state.elapsedBefore +
  (state.startedAt ? (Date.now() - state.startedAt) / 1000 : 0);

function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function setMessage(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
}

/* ---------------- rendering ---------------- */

function renderPictures() {
  const altered = new Set(level().differences.map((d) => d.id));
  pictures.left.innerHTML =
    `<svg class="scene" viewBox="0 0 ${SCENE_W} ${SCENE_H}" role="img" ` +
    `aria-label="${level().title}, original">${level().draw(new Set())}</svg>` +
    '<div class="lens mouse"></div><div class="lens keyboard"></div>';
  pictures.right.innerHTML =
    `<svg class="scene" viewBox="0 0 ${SCENE_W} ${SCENE_H}" role="img" ` +
    `aria-label="${level().title}, twin with ten changes">${level().draw(altered)}</svg>` +
    '<div class="lens mouse"></div><div class="lens keyboard"></div>';
  document.documentElement.style.setProperty('--accent', level().accent);
  for (const side of ['left', 'right']) {
    for (const id of state.found) addMarker(side, diffById(id), false);
  }
  placeKeyboardLens();
}

function diffById(id) {
  return level().differences.find((d) => d.id === id);
}

function addMarker(side, diff, animate = true) {
  const marker = document.createElement('div');
  marker.className = 'marker';
  marker.dataset.diff = diff.id;
  const size = Math.max(52, diff.r * 1.9);
  marker.style.width = `${size / SCENE_W * 100}%`;
  marker.style.height = `${size / SCENE_H * 100}%`;
  marker.style.left = `${diff.x / SCENE_W * 100}%`;
  marker.style.top = `${diff.y / SCENE_H * 100}%`;
  if (!animate) marker.style.animation = 'none';
  pictures[side].appendChild(marker);
}

function renderTabs() {
  $('levelTabs').innerHTML = LEVELS.map((lv, i) =>
    `<button type="button" role="tab" class="level-tab${i === state.levelIndex ? ' active' : ''}" ` +
    `data-level="${i}" aria-selected="${i === state.levelIndex}">` +
    `<span class="tab-title">${i + 1}. ${lv.title}${state.completed.has(lv.id) ? ' <span class="tab-done">&#10003;</span>' : ''}</span>` +
    `<span class="tab-sub">${lv.difficulty} &middot; ${lv.differences.length} differences</span></button>`
  ).join('');
  for (const tab of document.querySelectorAll('.level-tab')) {
    tab.addEventListener('click', () => { unlockAudio(); startMusic(); startLevel(Number(tab.dataset.level)); });
  }
}

function renderHud(bumpRemaining = false) {
  $('remainingValue').textContent = remaining();
  $('foundValue').textContent = `${state.found.size} / ${level().differences.length}`;
  $('timeValue').textContent = formatTime(elapsedSeconds());
  $('scoreValue').textContent = state.score.toLocaleString('en-GB');
  $('mistakeValue').textContent = state.mistakes;
  $('hintCount').textContent = `×${state.hintsLeft}`;
  $('hintButton').disabled = state.hintsLeft === 0 || state.finished;
  $('progressDots').innerHTML = level().differences.map((d) =>
    `<span class="dot${state.found.has(d.id) ? ' found' : ''}"></span>`).join('');
  const badge = $('comboBadge');
  if (state.combo >= 2) {
    badge.textContent = `COMBO ×${state.combo}`;
    badge.classList.add('show');
  } else {
    badge.classList.remove('show');
  }
  if (bumpRemaining) {
    const stat = document.querySelector('.remaining-stat');
    stat.classList.remove('bump');
    void stat.offsetWidth;
    stat.classList.add('bump');
  }
}

/* ---------------- game flow ---------------- */

function startTimer() {
  stopTimer();
  if (state.shotMode) return;
  state.startedAt = Date.now();
  state.timerId = setInterval(() => { $('timeValue').textContent = formatTime(elapsedSeconds()); }, 250);
}
function stopTimer() {
  if (state.timerId) clearInterval(state.timerId);
  state.timerId = null;
  if (state.startedAt) {
    state.elapsedBefore = elapsedSeconds();
    state.startedAt = null;
  }
}

function startLevel(index, keepScore = false) {
  state.levelIndex = ((index % LEVELS.length) + LEVELS.length) % LEVELS.length;
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.combo = 0;
  state.bestCombo = 0;
  state.finished = false;
  state.elapsedBefore = 0;
  if (!keepScore) state.score = 0;
  $('winOverlay').hidden = true;
  renderTabs();
  renderPictures();
  renderHud();
  setMessage(`${level().title} — ${level().subtitle}. Ten things changed in the twin picture; can you find them all?`);
  startTimer();
}

function guess(side, x, y) {
  if (state.finished) return;
  unlockAudio();
  startMusic();
  const hit = level().differences.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    state.found.add(hit.id);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const points = 200 + (state.combo - 1) * 25;
    state.score += points;
    addMarker('left', hit);
    addMarker('right', hit);
    scorePop(side, hit, `+${points}`);
    playFound(state.combo);
    if (remaining() === 0) {
      renderHud(true);
      finishLevel();
      return;
    }
    setMessage(`Found it — ${hit.name.toLowerCase()}. ${remaining()} still hiding…`, 'good');
    renderHud(true);
  } else {
    const already = level().differences.some((d) =>
      state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
    if (already) {
      setMessage('You already found that one — keep hunting!', '');
      return;
    }
    state.mistakes += 1;
    state.combo = 0;
    state.score = Math.max(0, state.score - 50);
    state.elapsedBefore += 3; // a miss costs three seconds
    missMark(side, x, y);
    panels[side].classList.remove('shake');
    void panels[side].offsetWidth;
    panels[side].classList.add('shake');
    playMiss();
    setMessage('Not there — that spot is identical. (−50 points, +3 seconds)', 'bad');
    renderHud();
  }
}

function scorePop(side, diff, text) {
  const pop = document.createElement('div');
  pop.className = 'score-pop';
  pop.textContent = text;
  pop.style.left = `${diff.x / SCENE_W * 100}%`;
  pop.style.top = `${diff.y / SCENE_H * 100}%`;
  pictures[side].appendChild(pop);
  setTimeout(() => pop.remove(), 1100);
}

function missMark(side, x, y) {
  const mark = document.createElement('div');
  mark.className = 'miss-x';
  mark.textContent = '✕';
  mark.style.left = `${x / SCENE_W * 100}%`;
  mark.style.top = `${y / SCENE_H * 100}%`;
  pictures[side].appendChild(mark);
  setTimeout(() => mark.remove(), 900);
}

function useHint() {
  if (state.finished || state.hintsLeft === 0) return;
  unlockAudio();
  const unfound = level().differences.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 150);
  state.combo = 0;
  playHint();
  showHintRing(diff);
  setMessage('The lantern glows near something that changed… (−150 points)');
  renderHud();
}

function showHintRing(diff) {
  for (const side of ['left', 'right']) {
    const ring = document.createElement('div');
    ring.className = 'hint-ring';
    const size = Math.max(86, diff.r * 2.9);
    ring.style.width = `${size / SCENE_W * 100}%`;
    ring.style.height = `${size / SCENE_H * 100}%`;
    ring.style.left = `${diff.x / SCENE_W * 100}%`;
    ring.style.top = `${diff.y / SCENE_H * 100}%`;
    pictures[side].appendChild(ring);
    if (!state.shotMode) setTimeout(() => ring.remove(), 2600);
  }
}

function starRating() {
  const time = elapsedSeconds();
  let stars = 1;
  if (time <= level().parSeconds * 1.6 && state.mistakes <= 6) stars = 2;
  if (time <= level().parSeconds && state.mistakes <= 3 && state.hintsLeft >= 2) stars = 3;
  return stars;
}

function finishLevel() {
  state.finished = true;
  stopTimer();
  const timeBonus = Math.max(0, Math.round((level().parSeconds * 1.5 - elapsedSeconds()) * 5));
  state.score += timeBonus;
  state.completed.add(level().id);
  playFanfare();
  const stars = starRating();
  $('winStars').innerHTML = [1, 2, 3].map((i) =>
    `<span class="${i <= stars ? 'star-on' : 'star-off'}">★</span>`).join('');
  $('winTitle').textContent = state.completed.size === LEVELS.length
    ? 'All three scenes solved!' : 'Every difference found!';
  $('winSummary').innerHTML =
    `<strong>${level().title}</strong> cleared in <strong>${formatTime(elapsedSeconds())}</strong> ` +
    `with ${state.mistakes} miss${state.mistakes === 1 ? '' : 'es'}` +
    (state.bestCombo >= 3 ? ` and a best combo of ×${state.bestCombo}` : '') +
    `.<br>Time bonus +${timeBonus} &middot; Score <strong>${state.score.toLocaleString('en-GB')}</strong>`;
  $('nextButton').innerHTML = state.levelIndex === LEVELS.length - 1
    ? 'Back to the bookshop &#8594;' : 'Next scene &#8594;';
  $('winOverlay').hidden = false;
  renderTabs();
  renderHud(true);
  setMessage('Scene complete — every last difference found. Beautifully spotted!', 'good');
  launchConfetti();
}

function launchConfetti() {
  const box = $('confetti');
  box.innerHTML = '';
  const colours = ['#ff5a6e', '#f6c453', '#7fc8bc', '#e88ca0', '#a88ad4', '#f28a5f'];
  for (let i = 0; i < 90; i++) {
    const bit = document.createElement('div');
    bit.className = 'confetti-bit';
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.background = colours[i % colours.length];
    bit.style.animationDuration = `${1.9 + Math.random() * 1.8}s`;
    bit.style.animationDelay = `${Math.random() * 0.7}s`;
    if (state.shotMode) { // freeze the celebration mid-air for screenshots
      bit.style.top = `${4 + Math.random() * 82}%`;
      bit.style.animation = 'none';
      bit.style.opacity = '0.92';
    }
    bit.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.appendChild(bit);
  }
}

/* ---------------- input: mouse lens + keyboard lens ---------------- */

function picturePoint(side, event) {
  const rect = pictures[side].getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * SCENE_W,
    y: (event.clientY - rect.top) / rect.height * SCENE_H,
  };
}

for (const side of ['left', 'right']) {
  pictures[side].addEventListener('pointermove', (event) => {
    const lens = pictures[side].querySelector('.lens.mouse');
    if (!lens) return;
    const rect = pictures[side].getBoundingClientRect();
    lens.style.left = `${event.clientX - rect.left}px`;
    lens.style.top = `${event.clientY - rect.top}px`;
  });
  pictures[side].addEventListener('click', (event) => {
    const point = picturePoint(side, event);
    state.lens = { side, x: point.x, y: point.y, keyboard: false };
    guess(side, point.x, point.y);
  });
}

function placeKeyboardLens() {
  for (const side of ['left', 'right']) {
    const lens = pictures[side].querySelector('.lens.keyboard');
    if (!lens) continue;
    if (state.lens.keyboard && state.lens.side === side) {
      lens.style.left = `${state.lens.x / SCENE_W * 100}%`;
      lens.style.top = `${state.lens.y / SCENE_H * 100}%`;
      lens.style.display = 'block';
    } else {
      lens.style.display = 'none';
    }
  }
}

document.addEventListener('keydown', (event) => {
  const key = event.key;
  const step = event.shiftKey ? 42 : 17;
  const move = (dx, dy) => {
    state.lens.keyboard = true;
    state.lens.x = Math.min(SCENE_W - 8, Math.max(8, state.lens.x + dx));
    state.lens.y = Math.min(SCENE_H - 8, Math.max(8, state.lens.y + dy));
    placeKeyboardLens();
    event.preventDefault();
  };
  if (key === 'ArrowLeft' || key === 'a') move(-step, 0);
  else if (key === 'ArrowRight' || key === 'd') move(step, 0);
  else if (key === 'ArrowUp' || key === 'w') move(0, -step);
  else if (key === 'ArrowDown' || key === 's') move(0, step);
  else if (key === 'Enter' || key === ' ') {
    if (document.activeElement?.tagName === 'BUTTON' && !state.lens.keyboard) return;
    state.lens.keyboard = true;
    placeKeyboardLens();
    guess(state.lens.side, state.lens.x, state.lens.y);
    event.preventDefault();
  } else if (key === 'Tab') {
    state.lens.side = state.lens.side === 'left' ? 'right' : 'left';
    state.lens.keyboard = true;
    placeKeyboardLens();
    setMessage(`Lens moved to ${state.lens.side === 'left' ? 'Picture A, the original' : 'Picture B, the twin'}.`);
    event.preventDefault();
  } else if (key === 'h' || key === 'H') useHint();
  else if (key === 'r' || key === 'R') startLevel(state.levelIndex);
  else if (key === 'm' || key === 'M') toggleSound();
  else if (['1', '2', '3'].includes(key)) startLevel(Number(key) - 1);
});

function toggleSound() {
  unlockAudio();
  const nowMuted = setMuted(!isMuted());
  $('soundButton').innerHTML = nowMuted ? '&#128263;' : '&#128266;';
  $('soundButton').setAttribute('aria-pressed', String(!nowMuted));
}

$('hintButton').addEventListener('click', useHint);
$('restartButton').addEventListener('click', () => { unlockAudio(); startLevel(state.levelIndex); });
$('soundButton').addEventListener('click', toggleSound);
$('nextButton').addEventListener('click', () => startLevel(state.levelIndex + 1, true));
$('againButton').addEventListener('click', () => startLevel(state.levelIndex));

/* ---------------- deterministic screenshot states ---------------- */

const SHOTS = {
  bookshop: { level: 0, found: ['clock', 'lamp', 'redbook', 'cat'], time: 84,
    score: 1450, mistakes: 1, hintsLeft: 2, combo: 3,
    message: 'Found it — the shop cat woke up. 6 still hiding…' },
  harbour: { level: 1, found: ['flag', 'sail', 'sign', 'lantern'], time: 132,
    score: 1580, mistakes: 2, hintsLeft: 2, combo: 2, hint: 'stripe',
    message: 'The lantern glows near something that changed…' },
  garden: { level: 2, found: ['apple', 'butterfly', 'cherry', 'sunflower', 'can'], time: 161,
    score: 2140, mistakes: 1, hintsLeft: 3, combo: 4,
    message: 'Found it — the watering can turned red. 5 still hiding…' },
  win: { level: 2, found: 'all', time: 148, score: 3260, mistakes: 2,
    hintsLeft: 2, combo: 5, message: 'Scene complete — every last difference found.' },
};

function applyShot(name) {
  const shot = SHOTS[name];
  if (!shot) return false;
  state.shotMode = true;
  document.body.classList.add('shot');
  startLevel(shot.level);
  state.found = new Set(shot.found === 'all'
    ? level().differences.map((d) => d.id) : shot.found);
  state.elapsedBefore = shot.time;
  state.score = shot.score;
  state.mistakes = shot.mistakes;
  state.hintsLeft = shot.hintsLeft;
  state.combo = shot.combo;
  state.bestCombo = shot.combo;
  renderPictures();
  renderHud();
  setMessage(shot.message, 'good');
  if (shot.hint) showHintRing(diffById(shot.hint));
  if (name === 'win') {
    state.completed = new Set(LEVELS.map((l) => l.id));
    // stage the score so finishLevel's time bonus lands on the shot total
    const bonus = Math.max(0, Math.round((level().parSeconds * 1.5 - shot.time) * 5));
    state.score = shot.score - bonus;
    finishLevel();
  }
  return true;
}

const params = new URLSearchParams(location.search);
if (!applyShot(params.get('shot'))) {
  const startAt = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get('level') || 1) - 1));
  startLevel(startAt);
}
