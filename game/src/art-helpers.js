// Small SVG drawing helpers shared by every hand-drawn scene in the game.
// Every picture is built from these primitives in code: no image files,
// no fonts, no network. A scene function receives the set of difference
// ids that are "altered" on the right-hand panel and draws accordingly.

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function rect(x, y, w, h, fill, rx = 0, extra = '') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
}
export function circle(cx, cy, r, fill, extra = '') {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
}
export function ellipse(cx, cy, rx, ry, fill, extra = '') {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
}
export function line(x1, y1, x2, y2, stroke, w = 2, extra = '') {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
}
export function path(d, fill, extra = '') {
  return `<path d="${d}" fill="${fill}" ${extra}/>`;
}
export function poly(points, fill, extra = '') {
  return `<polygon points="${points}" fill="${fill}" ${extra}/>`;
}
export function text(x, y, str, size, fill, anchor = 'middle', weight = 700, family = 'Georgia, serif', extra = '') {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}" font-family="${family}" ${extra}>${esc(str)}</text>`;
}
export function group(inner, transform = '', opacity = '') {
  const t = transform ? ` transform="${transform}"` : '';
  const o = opacity !== '' ? ` opacity="${opacity}"` : '';
  return `<g${t}${o}>${inner}</g>`;
}

// Deterministic pseudo-random generator so both panels (and every
// screenshot) draw exactly the same decorative detail.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
export function pick(rand, arr) {
  return arr[Math.floor(rand() * arr.length) % arr.length];
}

// A row of book spines with varied heights, colours and gilt bands.
// `gapAt` (book index) leaves one slot empty: a classic difference.
export function bookRow(x, yBase, width, seed, gapAt = -1, maxH = 58) {
  const rand = rng(seed);
  const palette = ['#a63d40', '#2e6f73', '#e0a458', '#5b4b8a', '#3f7d4e', '#c96f4a',
    '#41618f', '#8a5a44', '#b5533c', '#2f4858', '#d9b166', '#6d8ea0'];
  let out = '';
  let cx = x;
  let i = 0;
  while (cx < x + width - 12) {
    const w = 13 + Math.floor(rand() * 9);
    const h = maxH - Math.floor(rand() * 16);
    const c = pick(rand, palette);
    const lean = rand() > 0.93 ? ` transform="rotate(-7 ${cx + w / 2} ${yBase})"` : '';
    if (i !== gapAt) {
      out += `<g${lean}>${rect(cx, yBase - h, w, h, c, 2)}` +
        rect(cx + 2, yBase - h + 6, w - 4, 3, 'rgba(255,235,190,.75)') +
        rect(cx + 2, yBase - 12, w - 4, 3, 'rgba(255,235,190,.55)') +
        rect(cx + w / 2 - 1, yBase - h + 14, 2, h - 30, 'rgba(0,0,0,.18)') + '</g>';
    } else {
      out += rect(cx + 2, yBase - 8, w - 4, 8, 'rgba(0,0,0,.25)', 2);
    }
    cx += w + 2;
    i++;
  }
  return out;
}

// Scattered stars / sparkles inside a box.
export function starField(x, y, w, h, seed, n = 40, colour = '#fff6d8') {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const sx = x + rand() * w;
    const sy = y + rand() * h;
    const r = 1 + rand() * 1.9;
    out += circle(sx.toFixed(1), sy.toFixed(1), r.toFixed(1), colour, `opacity="${(0.45 + rand() * 0.55).toFixed(2)}"`);
    if (rand() > 0.82) {
      out += path(`M${sx} ${sy - 6} L${sx + 1.6} ${sy - 1.6} L${sx + 6} ${sy} L${sx + 1.6} ${sy + 1.6} L${sx} ${sy + 6} L${sx - 1.6} ${sy + 1.6} L${sx - 6} ${sy} L${sx - 1.6} ${sy - 1.6} Z`, colour, 'opacity=".8"');
    }
  }
  return out;
}

// A simple five-petal flower with a golden heart.
export function flower(cx, cy, r, petal, heart = '#f6c453') {
  cx = Number(cx); cy = Number(cy); r = Number(r);
  let out = '';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    out += ellipse((cx + Math.cos(a) * r * 0.72).toFixed(1), (cy + Math.sin(a) * r * 0.72).toFixed(1),
      (r * 0.62).toFixed(1), (r * 0.45).toFixed(1), petal,
      `transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${(cx + Math.cos(a) * r * 0.72).toFixed(1)} ${(cy + Math.sin(a) * r * 0.72).toFixed(1)})"`);
  }
  return out + circle(cx, cy, r * 0.42, heart) + circle(cx - r * 0.12, cy - r * 0.12, r * 0.14, 'rgba(255,255,255,.65)');
}

// A leafy sprig: stem with alternating leaves.
export function sprig(x, y, len, angle, colour = '#3e7d4e') {
  const rad = angle * Math.PI / 180;
  const ex = x + Math.sin(rad) * len;
  const ey = y - Math.cos(rad) * len;
  let out = line(x, y, ex.toFixed(1), ey.toFixed(1), '#2f613c', 3);
  for (let i = 1; i <= 4; i++) {
    const t = i / 5;
    const px = x + (ex - x) * t;
    const py = y + (ey - y) * t;
    const side = i % 2 ? 1 : -1;
    out += ellipse((px + side * 10).toFixed(1), (py - 3).toFixed(1), 11, 5.5, colour,
      `transform="rotate(${side * -32} ${(px + side * 10).toFixed(1)} ${(py - 3).toFixed(1)})"`);
  }
  return out;
}

// Soft radial glow (lamp light, sun halo) using a shared gradient id.
export function glow(cx, cy, r, id) {
  return circle(cx, cy, r, `url(#${id})`);
}

// A cat sitting in profile-ish front view; `awake` swaps closed eyes for
// open ones, `patch` adds a contrasting ear patch.
export function sittingCat(cx, cy, body, awake, patch) {
  const dark = 'rgba(0,0,0,.22)';
  let out = '';
  // tail curling round the front
  out += path(`M${cx + 26} ${cy + 34} q34 4 30 -16 q-3 -14 -18 -12`, 'rgba(0,0,0,0)',
    `stroke="${body}" stroke-width="11" stroke-linecap="round"`);
  out += path(`M${cx + 52} ${cy + 12} q4 -8 -4 -12`, 'rgba(0,0,0,0)',
    `stroke="${dark}" stroke-width="5" stroke-linecap="round"`);
  // haunches and chest
  out += ellipse(cx, cy + 26, 34, 30, body);
  out += ellipse(cx, cy + 34, 19, 22, 'rgba(255,248,235,.9)');
  out += ellipse(cx - 24, cy + 50, 13, 7, body) + ellipse(cx + 24, cy + 50, 13, 7, body);
  out += line(cx - 28, cy + 48, cx - 28, cy + 54, dark, 2) + line(cx + 28, cy + 48, cx + 28, cy + 54, dark, 2);
  // head and ears
  out += poly(`${cx - 24},${cy - 18} ${cx - 30},${cy - 44} ${cx - 6},${cy - 30}`, body);
  out += poly(`${cx + 24},${cy - 18} ${cx + 30},${cy - 44} ${cx + 6},${cy - 30}`, patch ? '#5b4b8a' : body);
  out += poly(`${cx - 22},${cy - 24} ${cx - 26},${cy - 38} ${cx - 12},${cy - 29}`, '#f2a7a7');
  out += poly(`${cx + 22},${cy - 24} ${cx + 26},${cy - 38} ${cx + 12},${cy - 29}`, '#f2a7a7');
  out += circle(cx, cy - 12, 27, body);
  // forehead stripes
  out += line(cx - 9, cy - 36, cx - 8, cy - 27, dark, 3) + line(cx, cy - 38, cx, cy - 28, dark, 3) +
    line(cx + 9, cy - 36, cx + 8, cy - 27, dark, 3);
  // muzzle, nose, whiskers
  out += ellipse(cx, cy + 1, 14, 9, 'rgba(255,248,235,.95)');
  out += poly(`${cx - 4},${cy - 3} ${cx + 4},${cy - 3} ${cx},${cy + 2}`, '#d96a6a');
  out += line(cx - 14, cy - 1, cx - 34, cy - 5, 'rgba(90,70,50,.55)', 1.6) +
    line(cx - 14, cy + 3, cx - 33, cy + 5, 'rgba(90,70,50,.55)', 1.6) +
    line(cx + 14, cy - 1, cx + 34, cy - 5, 'rgba(90,70,50,.55)', 1.6) +
    line(cx + 14, cy + 3, cx + 33, cy + 5, 'rgba(90,70,50,.55)', 1.6);
  if (awake) {
    out += ellipse(cx - 11, cy - 15, 5.5, 7, '#274035') + ellipse(cx + 11, cy - 15, 5.5, 7, '#274035') +
      circle(cx - 12.5, cy - 18, 1.8, '#fff') + circle(cx + 9.5, cy - 18, 1.8, '#fff');
  } else {
    out += path(`M${cx - 17} ${cy - 15} q6 5 12 0`, 'rgba(0,0,0,0)', 'stroke="#4a3826" stroke-width="2.6" stroke-linecap="round"') +
      path(`M${cx + 5} ${cy - 15} q6 5 12 0`, 'rgba(0,0,0,0)', 'stroke="#4a3826" stroke-width="2.6" stroke-linecap="round"');
  }
  // collar with a bell
  out += path(`M${cx - 16} ${cy + 12} q16 10 32 0`, 'rgba(0,0,0,0)', 'stroke="#a63d40" stroke-width="5" stroke-linecap="round"') +
    circle(cx, cy + 19, 5, '#f6c453') + circle(cx, cy + 21, 1.6, '#a8741a');
  return out;
}

// A steaming teapot with a patterned belly.
export function teapot(cx, cy, body, lidColour) {
  let out = '';
  out += path(`M${cx - 30} ${cy} q-26 -4 -30 -26 q16 2 24 14 Z`, body); // spout
  out += path(`M${cx + 30} ${cy - 14} q26 -2 22 16 q-3 16 -24 14`, 'rgba(0,0,0,0)',
    `stroke="${body}" stroke-width="8" stroke-linecap="round"`); // handle
  out += ellipse(cx, cy, 36, 27, body);
  out += ellipse(cx, cy + 22, 24, 6, 'rgba(0,0,0,.16)');
  out += path(`M${cx - 20} ${cy - 22} q20 -14 40 0 q-20 7 -40 0 Z`, lidColour);
  out += circle(cx, cy - 32, 6, lidColour);
  // painted dots and a band
  out += path(`M${cx - 35} ${cy + 6} q35 12 70 0`, 'rgba(0,0,0,0)', 'stroke="rgba(255,248,235,.85)" stroke-width="4"');
  for (const dx of [-20, -7, 7, 20]) out += circle(cx + dx, cy - 6, 3.4, 'rgba(255,248,235,.9)');
  // steam curls
  out += path(`M${cx - 52} ${cy - 34} q-6 -12 2 -20 q7 -7 2 -16`, 'rgba(0,0,0,0)',
    'stroke="rgba(255,255,255,.75)" stroke-width="3.4" stroke-linecap="round"') +
    path(`M${cx - 38} ${cy - 38} q-5 -10 2 -17`, 'rgba(0,0,0,0)',
      'stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-linecap="round"');
  return out;
}

export function teacup(cx, cy, colour) {
  return path(`M${cx - 15} ${cy} h30 q-2 14 -15 14 q-13 0 -15 -14 Z`, colour) +
    path(`M${cx + 15} ${cy + 2} q12 1 8 8 q-3 6 -11 4`, 'rgba(0,0,0,0)',
      `stroke="${colour}" stroke-width="4"`) +
    ellipse(cx, cy + 17, 19, 3.6, 'rgba(0,0,0,.14)') +
    ellipse(cx, cy, 15, 3.4, '#7a4a2b');
}
