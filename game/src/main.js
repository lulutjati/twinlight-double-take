// Double Take — The Twinlight Studio. A spot-the-difference game in four
// hand-painted (procedural) scenes. Click a difference on either picture,
// or steer the magnifier with the arrow keys and press Enter.
import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { rr, disc, ring, label, sans, star, glow } from './art.js';
import { sfxFound, sfxMiss, sfxHint, sfxClear, sfxClick, setMuted, isMuted } from './audio.js';

const W = 1280;
const H = 720;
const PANEL_Y = 116;
const LEFT_X = 34;
const RIGHT_X = W - 34 - PANEL_W;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const state = {
  mode: 'title', // title | play | clear | victory
  scene: 0,
  score: 0,
  mistakes: 0,
  streak: 0,
  message: 'Find every difference between the twins.',
  cursor: { side: 0, x: 150, y: 432, shown: false },
  hint: null, // { id, until }
  missMark: null, // { side, x, y, at }
  foundAt: new Map(),
  buttons: [],
  startedAt: performance.now(),
};
const progress = SCENES.map(() => ({ found: new Set(), hints: 3, elapsed: 0, done: false, bonus: 0 }));
let lastTick = performance.now();
let view = { scale: 1, ox: 0, oy: 0 };

function scene() { return SCENES[state.scene]; }
function prog() { return progress[state.scene]; }
function remaining() { return scene().diffs.length - prog().found.size; }
function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}
function announce(text) { statusEl.textContent = text; }

/* Pre-render each picture once; markers and HUD draw on top. */
const pictureCache = new Map();
function picture(sceneIdx, side) {
  const key = `${sceneIdx}:${side}`;
  if (!pictureCache.has(key)) {
    const off = document.createElement('canvas');
    off.width = PANEL_W * 2;
    off.height = PANEL_H * 2;
    const c = off.getContext('2d');
    c.scale(2, 2);
    const alt = side === 1 ? new Set(SCENES[sceneIdx].diffs.map((d) => d.id)) : new Set();
    SCENES[sceneIdx].paint(c, alt);
    pictureCache.set(key, off);
  }
  return pictureCache.get(key);
}

function startScene(idx) {
  state.scene = idx;
  state.mode = 'play';
  state.hint = null;
  state.missMark = null;
  state.message = `${scene().title}: ${remaining()} difference${remaining() === 1 ? '' : 's'} to find.`;
  announce(state.message);
}

function guess(side, x, y) {
  if (state.mode !== 'play') return;
  const p = prog();
  let best = null;
  let bestDist = Infinity;
  for (const d of scene().diffs) {
    if (p.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + 8 && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    p.found.add(best.id);
    state.foundAt.set(`${state.scene}:${best.id}`, performance.now());
    state.streak += 1;
    const points = 100 + (state.streak - 1) * 20;
    state.score += points;
    if (state.hint && state.hint.id === best.id) state.hint = null;
    sfxFound(state.streak);
    if (remaining() === 0) {
      p.done = true;
      p.bonus = Math.max(0, Math.round(scene().par - p.elapsed)) * 5;
      state.score += p.bonus;
      state.mode = progress.every((q) => q.done) ? 'victory' : 'clear';
      state.message = `Scene clear! Time bonus +${p.bonus}.`;
      sfxClear();
    } else {
      state.message = `Found: ${best.label}. +${points} — ${remaining()} to go.`;
    }
    announce(state.message);
  } else {
    const already = scene().diffs.some((d) => p.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r);
    if (already) {
      state.message = 'That one is already circled.';
      announce(state.message);
      return;
    }
    state.mistakes += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - 25);
    state.missMark = { side, x, y, at: performance.now() };
    state.message = 'Not a difference. −25 points.';
    sfxMiss();
    announce(state.message);
  }
}

function useHint() {
  if (state.mode !== 'play') return;
  const p = prog();
  const open = scene().diffs.filter((d) => !p.found.has(d.id));
  if (open.length === 0) return;
  if (p.hints <= 0) {
    state.message = 'No hints left in this scene.';
    announce(state.message);
    return;
  }
  p.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  const pick = open[Math.floor(Math.random() * open.length)];
  state.hint = { id: pick.id, until: performance.now() + 2600 };
  state.message = `Hint: watch the pulsing ring. −50 (${p.hints} left)`;
  sfxHint();
  announce(state.message);
}

function restartScene() {
  const p = prog();
  state.score = Math.max(0, state.score - p.found.size * 100);
  progress[state.scene] = { found: new Set(), hints: 3, elapsed: 0, done: false, bonus: 0 };
  state.streak = 0;
  startScene(state.scene);
}

function nextScene() {
  const next = progress.findIndex((p) => !p.done);
  if (next === -1) { state.mode = 'victory'; return; }
  startScene(next);
}

function grade() {
  if (state.score >= 3600 && state.mistakes <= 4) return 'S — Twinlight Master';
  if (state.score >= 3000) return 'A — Eagle Eye';
  if (state.score >= 2400) return 'B — Sharp Spotter';
  if (state.score >= 1600) return 'C — Keen Observer';
  return 'D — Warming Up';
}

/* ------------------------------- drawing ------------------------------- */
function panel(x, side, now) {
  ctx.save();
  rr(ctx, x - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 18);
  ctx.fillStyle = '#241a3e';
  ctx.fill();
  ctx.strokeStyle = '#c8a84e';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  rr(ctx, x, PANEL_Y, PANEL_W, PANEL_H, 13);
  ctx.clip();
  ctx.drawImage(picture(state.scene, side), x, PANEL_Y, PANEL_W, PANEL_H);
  // Found markers on both twins.
  const p = prog();
  scene().diffs.forEach((d, i) => {
    if (!p.found.has(d.id)) return;
    const at = state.foundAt.get(`${state.scene}:${d.id}`) || 0;
    const age = shot ? 1 : Math.min(1, (now - at) / 320);
    const pop = 1 + Math.sin(age * Math.PI) * 0.18;
    const r = (d.r - 6) * pop;
    ring(ctx, x + d.x, PANEL_Y + d.y, r, 'rgba(20,16,40,0.55)', 7);
    ring(ctx, x + d.x, PANEL_Y + d.y, r, '#3ce88a', 4);
    ring(ctx, x + d.x, PANEL_Y + d.y, r - 5, 'rgba(255,255,255,0.85)', 1.8);
    const bx = x + d.x + r * 0.72;
    const by = PANEL_Y + d.y - r * 0.72;
    disc(ctx, bx, by, 13, '#1f9a5a');
    ring(ctx, bx, by, 13, '#ffffff', 2.5);
    sans(ctx, String(i + 1), bx, by + 1, 14, '#ffffff');
  });
  // Hint pulse.
  if (state.hint && now < state.hint.until) {
    const d = scene().diffs.find((q) => q.id === state.hint.id);
    if (d) {
      const pulse = shot ? 0.6 : (Math.sin(now / 160) + 1) / 2;
      ring(ctx, x + d.x, PANEL_Y + d.y, d.r + 8 + pulse * 14, `rgba(255,215,106,${0.95 - pulse * 0.45})`, 5);
      ring(ctx, x + d.x, PANEL_Y + d.y, d.r - 2, '#ffd76a', 3);
    }
  }
  // Mistake X.
  if (state.missMark && state.missMark.side === side && now - state.missMark.at < 750) {
    const { x: mx, y: my } = state.missMark;
    const a = 1 - (now - state.missMark.at) / 750;
    ctx.strokeStyle = `rgba(232,78,60,${a})`;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + mx - 15, PANEL_Y + my - 15); ctx.lineTo(x + mx + 15, PANEL_Y + my + 15);
    ctx.moveTo(x + mx + 15, PANEL_Y + my - 15); ctx.lineTo(x + mx - 15, PANEL_Y + my + 15);
    ctx.stroke();
  }
  // Keyboard magnifier.
  if (state.cursor.shown && state.cursor.side === side && state.mode === 'play') {
    const cx = x + state.cursor.x;
    const cy = PANEL_Y + state.cursor.y;
    ring(ctx, cx, cy, 30, 'rgba(255,255,255,0.95)', 3.5);
    ring(ctx, cx, cy, 30, 'rgba(20,16,40,0.5)', 7);
    ctx.strokeStyle = '#ffd76a';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 21, cy + 21); ctx.lineTo(cx + 42, cy + 42); ctx.stroke();
    disc(ctx, cx, cy, 3, '#ffd76a');
  }
  ctx.restore();
  // Twin tag.
  rr(ctx, x + 14, PANEL_Y + 12, 104, 27, 13);
  ctx.fillStyle = 'rgba(20,16,40,0.78)';
  ctx.fill();
  sans(ctx, side === 0 ? 'ORIGINAL' : 'THE TWIN', x + 66, PANEL_Y + 26, 13, '#ffe9b8');
}

function pill(x, y, w, text, fill = '#2c2150', color = '#f4ecd8', size = 17) {
  rr(ctx, x, y, w, 38, 19);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,168,78,0.55)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  sans(ctx, text, x + w / 2, y + 20, size, color);
}

function button(id, x, y, w, h, text, primary = false) {
  state.buttons.push({ id, x, y, w, h });
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = primary ? '#c8a84e' : '#2c2150';
  ctx.fill();
  ctx.strokeStyle = primary ? '#ffe9b8' : 'rgba(200,168,78,0.7)';
  ctx.lineWidth = 2;
  ctx.stroke();
  sans(ctx, text, x + w / 2, y + h / 2 + 1, 17, primary ? '#241a3e' : '#ffe9b8');
}

function drawHeader(now) {
  label(ctx, 'DOUBLE TAKE', 36, 34, 31, '#ffe9b8', 'left');
  sans(ctx, 'THE TWINLIGHT STUDIO', 38, 62, 13, '#b8a8d8', 'left');
  label(ctx, `${state.scene + 1}. ${scene().title}`, W / 2, 32, 29, '#ffffff');
  sans(ctx, scene().subtitle, W / 2, 60, 15, '#cbbde8');
  const p = prog();
  pill(36, 76, 252, `FOUND ${p.found.size} / ${scene().diffs.length}   •   ${remaining()} REMAIN`, '#1f4a3a', '#b8ffd8', 16);
  pill(452, 76, 128, `TIME ${fmtTime(p.elapsed)}`);
  pill(592, 76, 150, `SCORE ${state.score}`);
  pill(754, 76, 140, `STREAK ×${state.streak}`);
  button('hint', 906, 76, 150, 38, `HINT (${p.hints})  H`);
  button('mute', 1068, 76, 82, 38, isMuted() ? 'MUTED' : 'SOUND');
  button('help', 1160, 76, 86, 38, 'HELP');
  void now;
}

function drawDivider() {
  const cx = W / 2;
  const cy = PANEL_Y + PANEL_H / 2;
  glow(ctx, cx, cy, 74, 'rgba(200,168,78,0.4)');
  disc(ctx, cx, cy, 43, '#241a3e');
  ring(ctx, cx, cy, 43, '#c8a84e', 3);
  ring(ctx, cx, cy, 36, 'rgba(255,233,184,0.5)', 1.6);
  label(ctx, String(remaining()), cx, cy - 9, 38, '#ffe9b8');
  sans(ctx, remaining() === 1 ? 'LEFT' : 'LEFT', cx, cy + 20, 13, '#b8a8d8');
  sans(ctx, '◀', cx - 58, cy, 20, '#c8a84e');
  sans(ctx, '▶', cx + 58, cy, 20, '#c8a84e');
}

function drawFooter() {
  const p = prog();
  // Difference pips.
  scene().diffs.forEach((d, i) => {
    const x = 52 + i * 42;
    const y = 652;
    const found = p.found.has(d.id);
    disc(ctx, x, y, 16, found ? '#1f9a5a' : '#2c2150');
    ring(ctx, x, y, 16, found ? '#b8ffd8' : 'rgba(200,168,78,0.65)', 2);
    sans(ctx, found ? '✓' : '?', x, y + 1, 16, found ? '#ffffff' : '#b8a8d8');
  });
  sans(ctx, state.message, 52, 692, 17, '#f4ecd8', 'left', 600);
  // Scene tabs.
  SCENES.forEach((s, i) => {
    const x = 760 + i * 122;
    const active = i === state.scene;
    state.buttons.push({ id: `scene:${i}`, x, y: 632, w: 112, h: 40 });
    rr(ctx, x, 632, 112, 40, 12);
    ctx.fillStyle = active ? '#c8a84e' : '#2c2150';
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,168,78,0.7)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    sans(ctx, `${progress[i].done ? '✓ ' : ''}${i + 1} ${s.title.split(' ')[0]}`, x + 56, 653, 15, active ? '#241a3e' : '#ffe9b8');
  });
  sans(ctx, 'Click either picture  •  Arrows + Enter  •  H hint  •  R restart  •  M mute', 1004, 692, 14, '#9a8ab8');
}

function overlayCard(w, h) {
  ctx.fillStyle = 'rgba(16,12,34,0.62)';
  ctx.fillRect(0, 0, W, H);
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  rr(ctx, x, y, w, h, 24);
  ctx.fillStyle = '#241a3e';
  ctx.fill();
  ctx.strokeStyle = '#c8a84e';
  ctx.lineWidth = 3;
  ctx.stroke();
  return { x, y };
}

function drawTitle() {
  const { x, y } = overlayCard(640, 470);
  star(ctx, W / 2 - 150, y + 74, 17, '#ffd76a');
  star(ctx, W / 2 + 150, y + 74, 17, '#ffd76a');
  label(ctx, 'DOUBLE TAKE', W / 2, y + 72, 54, '#ffe9b8');
  sans(ctx, 'THE TWINLIGHT STUDIO', W / 2, y + 112, 16, '#b8a8d8');
  const lines = [
    'Four paintings hang in the studio — each with a twin.',
    'The twin is never quite identical. Spot every difference',
    'and click it on either picture to circle it in green.',
    '',
    'Wrong clicks cost 25 points. Hints cost 50 (three per scene).',
    'Streaks earn bonus points, and beating par time pays extra.',
    'Keyboard: arrows steer the magnifier, Enter guesses,',
    'H hint · R restart · 1–4 scenes · M mute.',
  ];
  lines.forEach((t, i) => sans(ctx, t, W / 2, y + 156 + i * 27, 17, '#f4ecd8', 'center', 500));
  button('start', W / 2 - 130, y + 392, 260, 52, 'START SPOTTING', true);
  void x;
}

function drawClear() {
  const p = prog();
  const { y } = overlayCard(560, 380);
  label(ctx, 'SCENE CLEAR!', W / 2, y + 66, 44, '#b8ffd8');
  label(ctx, scene().title, W / 2, y + 112, 26, '#ffe9b8');
  const rows = [
    [`Differences found`, `${scene().diffs.length} / ${scene().diffs.length}`],
    [`Time (par ${fmtTime(scene().par)})`, fmtTime(p.elapsed)],
    [`Time bonus`, `+${p.bonus}`],
    [`Score so far`, String(state.score)],
  ];
  rows.forEach(([k, v], i) => {
    sans(ctx, k, W / 2 - 170, y + 162 + i * 36, 18, '#cbbde8', 'left', 500);
    sans(ctx, v, W / 2 + 170, y + 162 + i * 36, 18, '#ffffff', 'right');
  });
  button('next', W / 2 - 140, y + 312, 280, 50, 'NEXT SCENE  →', true);
}

function drawVictory() {
  const { y } = overlayCard(620, 440);
  star(ctx, W / 2, y + 58, 26, '#ffd76a');
  label(ctx, 'ALL TWINS SOLVED!', W / 2, y + 112, 42, '#ffe9b8');
  label(ctx, grade(), W / 2, y + 156, 27, '#b8ffd8');
  const totalTime = progress.reduce((sum, p) => sum + p.elapsed, 0);
  const rows = [
    ['Final score', String(state.score)],
    ['Mistakes', String(state.mistakes)],
    ['Total time', fmtTime(totalTime)],
    ['Scenes cleared', `${progress.filter((p) => p.done).length} / ${SCENES.length}`],
  ];
  rows.forEach(([k, v], i) => {
    sans(ctx, k, W / 2 - 180, y + 202 + i * 36, 18, '#cbbde8', 'left', 500);
    sans(ctx, v, W / 2 + 180, y + 202 + i * 36, 18, '#ffffff', 'right');
  });
  button('again', W / 2 - 140, y + 364, 280, 50, 'PLAY AGAIN', true);
}

function draw(now) {
  ctx.setTransform(view.scale, 0, 0, view.scale, view.ox, view.oy);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1d1538');
  bg.addColorStop(1, '#141021');
  ctx.fillStyle = bg;
  ctx.fillRect(-view.ox / view.scale, -view.oy / view.scale, W + (2 * view.ox) / view.scale, H + (2 * view.oy) / view.scale);
  state.buttons = [];
  drawHeader(now);
  panel(LEFT_X, 0, now);
  panel(RIGHT_X, 1, now);
  drawDivider();
  drawFooter();
  if (state.mode === 'title') drawTitle();
  if (state.mode === 'clear') drawClear();
  if (state.mode === 'victory') drawVictory();
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.mode === 'play' && !shot) prog().elapsed += dt;
  draw(now);
  requestAnimationFrame(frame);
}

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  const scale = Math.min(canvas.width / W, canvas.height / H);
  view = { scale, ox: (canvas.width - W * scale) / 2, oy: (canvas.height - H * scale) / 2 };
}
window.addEventListener('resize', resize);
resize();

function toLogical(event) {
  const rect = canvas.getBoundingClientRect();
  const px = ((event.clientX - rect.left) / rect.width) * canvas.width;
  const py = ((event.clientY - rect.top) / rect.height) * canvas.height;
  return { x: (px - view.ox) / view.scale, y: (py - view.oy) / view.scale };
}

function activate(id) {
  sfxClick();
  if (id === 'start') startScene(0);
  else if (id === 'next') nextScene();
  else if (id === 'again') {
    progress.forEach((p, i) => { progress[i] = { found: new Set(), hints: 3, elapsed: 0, done: false, bonus: 0 }; void p; });
    state.score = 0; state.mistakes = 0; state.streak = 0;
    startScene(0);
  } else if (id === 'hint') useHint();
  else if (id === 'mute') setMuted(!isMuted());
  else if (id === 'help') state.mode = 'title';
  else if (id.startsWith('scene:')) startScene(Number(id.slice(6)));
}

canvas.addEventListener('pointerdown', (event) => {
  const { x, y } = toLogical(event);
  const hit = [...state.buttons].reverse().find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
  if (hit) { activate(hit.id); return; }
  if (state.mode !== 'play') return;
  for (const [side, px] of [[0, LEFT_X], [1, RIGHT_X]]) {
    if (x >= px && x <= px + PANEL_W && y >= PANEL_Y && y <= PANEL_Y + PANEL_H) {
      state.cursor = { side, x: x - px, y: y - PANEL_Y, shown: false };
      guess(side, x - px, y - PANEL_Y);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (state.mode === 'title' && (key === 'enter' || key === ' ')) { startScene(0); return; }
  if ((state.mode === 'clear' || state.mode === 'victory') && (key === 'enter' || key === ' ' || key === 'n')) {
    activate(state.mode === 'clear' ? 'next' : 'again');
    return;
  }
  const step = event.shiftKey ? 42 : 14;
  const cur = state.cursor;
  if (key.startsWith('arrow')) {
    cur.shown = true;
    if (key === 'arrowleft') cur.x -= step;
    if (key === 'arrowright') cur.x += step;
    if (key === 'arrowup') cur.y -= step;
    if (key === 'arrowdown') cur.y += step;
    if (cur.x < 0 && cur.side === 1) { cur.side = 0; cur.x = PANEL_W + cur.x; }
    if (cur.x > PANEL_W && cur.side === 0) { cur.side = 1; cur.x = cur.x - PANEL_W; }
    cur.x = Math.max(0, Math.min(PANEL_W, cur.x));
    cur.y = Math.max(0, Math.min(PANEL_H, cur.y));
    event.preventDefault();
  } else if (key === 'enter' || key === ' ') {
    if (state.mode === 'play') guess(cur.side, cur.x, cur.y);
    event.preventDefault();
  } else if (key === 'tab') {
    cur.side = 1 - cur.side;
    cur.shown = true;
    event.preventDefault();
  } else if (key === 'h') useHint();
  else if (key === 'r') restartScene();
  else if (key === 'm') setMuted(!isMuted());
  else if (key === 'escape') state.mode = 'title';
  else if (['1', '2', '3', '4'].includes(key)) startScene(Number(key) - 1);
});

/* Deterministic screenshot states (?shot=cover|market|reef|victory). */
function applyShot() {
  const preset = (idx, foundIds, elapsed, score, streak, message) => {
    state.scene = idx;
    state.mode = 'play';
    progress[idx].found = new Set(foundIds);
    progress[idx].elapsed = elapsed;
    state.score = score;
    state.streak = streak;
    state.message = message;
    foundIds.forEach((id) => state.foundAt.set(`${idx}:${id}`, 0));
  };
  if (shot === 'cover') {
    preset(0, ['sun', 'gull', 'sail'], 42, 340, 3, 'Found: the sail stripe changed colour. +140 — 5 to go.');
    state.cursor = { side: 1, x: 150, y: 432, shown: true };
  } else if (shot === 'market') {
    preset(1, ['moon', 'lantern', 'sign', 'cat'], 65, 760, 4, 'Found: the market cat slipped away. +160 — 4 to go.');
  } else if (shot === 'reef') {
    preset(3, ['turtle', 'leader', 'chest'], 58, 1180, 3, 'Hint: watch the pulsing ring. −50 (2 left)');
    progress[3].hints = 2;
    state.hint = { id: 'pearl', until: Infinity };
  } else if (shot === 'victory') {
    SCENES.forEach((s, i) => {
      progress[i].found = new Set(s.diffs.map((d) => d.id));
      progress[i].done = true;
      progress[i].elapsed = [64, 82, 71, 88][i];
      s.diffs.forEach((d) => state.foundAt.set(`${i}:${d.id}`, 0));
    });
    state.scene = 2;
    state.mode = 'victory';
    state.score = 3840;
    state.mistakes = 3;
    state.streak = 7;
    state.message = 'Every twin in the studio is solved.';
  }
}
if (shot) applyShot();
requestAnimationFrame(frame);
