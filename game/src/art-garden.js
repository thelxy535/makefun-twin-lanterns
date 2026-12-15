// Scene 3 — "The Glasshouse Tea Party": a sunny garden inside a
// glasshouse, apple tree, flower beds, sunflowers and a cake-laden table.

import { rect, circle, ellipse, line, path, poly, text, group, flower,
  sprig, glow, teapot, teacup, rng, pick } from './art-helpers.js';

function glasshouseFrame() {
  let out = '';
  // arched glass panes over the whole scene
  for (let i = 0; i <= 6; i++) {
    const x = i * 100;
    out += path(`M${x} 300 L${x} 92 Q${x} 20 300 14`, 'rgba(0,0,0,0)',
      'stroke="rgba(255,255,255,.4)" stroke-width="4"');
    out += path(`M${600 - x} 300 L${600 - x} 92 Q${600 - x} 20 300 14`, 'rgba(0,0,0,0)',
      'stroke="rgba(255,255,255,.4)" stroke-width="4"');
  }
  out += path('M0 300 Q300 210 600 300', 'rgba(0,0,0,0)', 'stroke="rgba(255,255,255,.35)" stroke-width="4"');
  out += path('M0 196 Q300 108 600 196', 'rgba(0,0,0,0)', 'stroke="rgba(255,255,255,.3)" stroke-width="4"');
  out += path('M0 104 Q300 26 600 104', 'rgba(0,0,0,0)', 'stroke="rgba(255,255,255,.3)" stroke-width="4"');
  // finial at the crown
  out += line(300, 16, 300, 2, '#7a9a8a', 4) + circle(300, 8, 6, '#f6c453');
  // hanging planters from the frame
  for (const [hx, hy] of [[128, 128], [472, 128]]) {
    out += line(hx, hy - 58, hx, hy, 'rgba(90,110,90,.7)', 2.4);
    out += poly(`${hx - 24},${hy + 22} ${hx + 24},${hy + 22} ${hx + 17},${hy} ${hx - 17},${hy}`, '#c96f4a');
    out += sprig(hx - 8, hy + 2, 30, -34) + sprig(hx + 6, hy + 2, 34, 8) + sprig(hx + 14, hy + 2, 26, 36);
    out += flower(hx - 16, hy - 8, 9, '#e88ca0') + flower(hx + 12, hy - 14, 8, '#f2c14e') +
      flower(hx, hy - 22, 7, '#f6e3ec');
  }
  return out;
}

function appleTree(altered) {
  let out = ellipse(112, 452, 92, 15, 'rgba(40,80,40,.25)');
  // trunk and branches
  out += path('M96 452 q4 -70 -6 -118 l22 0 q-6 52 8 118 Z', '#7a4e30');
  out += path('M104 352 q-38 -34 -62 -40 M110 340 q30 -40 62 -52 M106 330 q-6 -44 -24 -66',
    'rgba(0,0,0,0)', 'stroke="#7a4e30" stroke-width="11" stroke-linecap="round"');
  out += path('M100 420 q6 14 2 30 M112 398 q-4 18 0 34', 'rgba(0,0,0,0)',
    'stroke="rgba(60,36,18,.4)" stroke-width="3.4"');
  // canopy blobs
  const blobs = [[58, 252, 52], [112, 216, 62], [168, 252, 50], [84, 292, 46],
    [146, 294, 44], [112, 262, 56], [40, 292, 34], [190, 292, 32]];
  for (const [bx, by, br] of blobs) out += circle(bx, by, br, '#4c9159');
  for (const [bx, by, br] of blobs) out += circle(bx - br * 0.28, by - br * 0.3, br * 0.62, '#5fae6e');
  const rand = rng(31);
  for (let i = 0; i < 60; i++) {
    const a = rand() * Math.PI * 2;
    const d = rand() * 82;
    out += ellipse((112 + Math.cos(a) * d).toFixed(0), (262 + Math.sin(a) * d * 0.72).toFixed(0),
      8, 4.6, rand() > 0.5 ? '#6fbc7e' : '#3e7d4e',
      `transform="rotate(${(rand() * 120 - 60).toFixed(0)} ${(112 + Math.cos(a) * d).toFixed(0)} ${(262 + Math.sin(a) * d * 0.72).toFixed(0)})" opacity=".8"`);
  }
  // apples; one ripe apple is picked (difference)
  const apples = [[66, 238], [132, 206], [172, 262], [92, 300], [150, 306], [44, 286], [196, 288]];
  for (const [ax, ay] of apples) {
    out += circle(ax, ay, 10, '#d64550') + circle(ax - 3.4, ay - 3.4, 3.2, 'rgba(255,255,255,.65)') +
      line(ax, ay - 9, ax + 3, ay - 16, '#5d3b26', 2.6) +
      ellipse(ax + 9, ay - 13, 7, 3.6, '#4c9159', `transform="rotate(-24 ${ax + 9} ${ay - 13})"`);
  }
  if (!altered.has('apple')) {
    out += circle(112, 258, 12, '#e0455a') + circle(108, 254, 3.8, 'rgba(255,255,255,.7)') +
      line(112, 247, 116, 239, '#5d3b26', 3) +
      ellipse(122, 242, 8, 4, '#4c9159', 'transform="rotate(-24 122 242)"');
  }
  // swing hanging from a branch
  out += line(168, 292, 168, 392, '#a88a64', 3) + line(204, 300, 204, 392, '#a88a64', 3) +
    rect(158, 392, 56, 9, '#8a5a36', 3);
  out += group(ellipse(0, 0, 17, 13, '#f2e3c8') + circle(13, -12, 10, '#f7ecd2') +
    ellipse(8, -26, 4.4, 13, '#f7ecd2', 'transform="rotate(-14 8 -26)"') +
    ellipse(18, -25, 4.4, 13, '#f7ecd2', 'transform="rotate(10 18 -25)"') +
    ellipse(8, -26, 2, 8, '#f2a7bb', 'transform="rotate(-14 8 -26)"') +
    circle(16, -13, 1.9, '#33241a') + circle(22, -9, 2.2, '#e88ca0') +
    ellipse(-6, 10, 10, 5, '#f7ecd2'), 'translate(182 378)');
  // the rabbit's bow changes colour (difference)
  const bow = altered.has('bow') ? '#41618f' : '#e0455a';
  out += poly('196,352 182,344 184,360', bow) + poly('196,352 210,344 208,360', bow) +
    circle(196, 352, 4.6, bow);
  return out;
}

function birdhouse(altered) {
  const roof = altered.has('birdhouse') ? '#41618f' : '#c0392b';
  let out = rect(252, 356, 8, 96, '#8a5a36', 3) + ellipse(256, 456, 26, 7, 'rgba(40,80,40,.25)');
  out += rect(226, 292, 60, 66, '#f2d8a7', 5, 'stroke="#c8a06a" stroke-width="3"');
  out += poly(`218,296 294,296 256,258`, roof);
  out += poly(`218,296 294,296 286,308 226,308`, 'rgba(0,0,0,.14)');
  out += circle(256, 318, 13, '#4a3826') + circle(256, 318, 13, 'rgba(0,0,0,0)', 'stroke="#c8a06a" stroke-width="3.4"');
  // a chick peeking out
  out += circle(256, 322, 8.4, '#7fc8bc') + poly('262,322 271,325 262,328', '#f2a65a') +
    circle(258, 319, 1.8, '#22344a');
  out += line(240, 342, 272, 342, '#8a5a36', 5);
  out += flower(238, 300, 7, '#e88ca0') + flower(276, 348, 6.4, '#e88ca0');
  return out;
}

function teaTable(altered) {
  let out = ellipse(404, 478, 112, 15, 'rgba(40,80,40,.25)');
  // table with a checked cloth
  out += rect(352, 404, 10, 66, '#8a5a36', 3) + rect(448, 404, 10, 66, '#8a5a36', 3);
  out += path('M316 404 h178 l-14 44 q-75 16 -150 0 Z', '#fdf6e3');
  for (let i = 0; i < 6; i++) {
    out += path(`M${330 + i * 28} 404 l-4 42`, 'rgba(0,0,0,0)', 'stroke="rgba(201,111,138,.4)" stroke-width="7"');
  }
  out += path('M318 424 q87 18 174 0', 'rgba(0,0,0,0)', 'stroke="rgba(201,111,138,.4)" stroke-width="7"');
  out += ellipse(405, 404, 92, 13, '#fffaf0') + ellipse(405, 402, 92, 12, '#fdf6e3');
  // three-tier cake stand (top cherry is a difference)
  out += line(404, 402, 404, 300, '#b08a4f', 4.4) + ellipse(404, 404, 26, 6, '#b08a4f');
  out += ellipse(404, 388, 56, 10, '#f7ecd2', 'stroke="#d9c9a3" stroke-width="2.4"');
  out += ellipse(404, 346, 44, 9, '#f7ecd2', 'stroke="#d9c9a3" stroke-width="2.4"');
  out += ellipse(404, 308, 33, 8, '#f7ecd2', 'stroke="#d9c9a3" stroke-width="2.4"');
  // bottom tier: berry tarts
  for (const tx of [368, 404, 440]) {
    out += path(`M${tx - 16} 386 h32 l-5 10 h-22 Z`, '#d9a05b') +
      circle(tx - 6, 382, 6.4, '#7d3b8a') + circle(tx + 6, 382, 6.4, '#c0395a') +
      circle(tx, 376, 6.4, '#41618f');
  }
  // middle tier: cupcakes
  for (const tx of [378, 404, 430]) {
    out += poly(`${tx - 12},344 ${tx + 12},344 ${tx + 8},330 ${tx - 8},330`, '#c96f8a') +
      circle(tx, 328, 11, '#fdf0f4') + circle(tx, 318, 5, '#e0455a');
  }
  // top tier: the big cake
  out += rect(378, 272, 52, 34, '#f2a7bb', 6);
  out += path('M378 284 q7 12 13 2 q6 12 13 2 q7 10 13 0 q6 10 13 -2 v-14 h-52 Z', '#fdf0f4');
  out += rect(378, 298, 52, 5, 'rgba(255,255,255,.55)');
  for (const cx of [388, 404, 420]) out += circle(cx, 268, 6.4, '#c0392b') +
    circle(cx - 2, 266, 2, 'rgba(255,255,255,.7)');
  if (!altered.has('cherry')) {
    out += circle(404, 252, 8, '#d64550') + circle(401, 249, 2.6, 'rgba(255,255,255,.75)') +
      path('M404 245 q4 -8 12 -10', 'rgba(0,0,0,0)', 'stroke="#3e7d4e" stroke-width="2.6"');
  }
  // teapot and cups on the cloth
  out += teapot(330, 382, '#e88ca0', '#c96f8a');
  out += teacup(472, 394, '#7fc8bc') + teacup(446, 398, '#f2c14e');
  // two little chairs
  for (const [chx, flip] of [[306, 1], [504, -1]]) {
    out += group(rect(-6, -64, 12, 64, '#8a5a36', 4) + rect(-26, -6, 52, 10, '#a8741a', 4) +
      rect(-22, 4, 8, 44, '#8a5a36', 3) + rect(14, 4, 8, 44, '#8a5a36', 3) +
      path('M-6 -58 q-20 4 -18 24 M-6 -40 q-16 3 -15 18', 'rgba(0,0,0,0)',
        'stroke="#a8741a" stroke-width="5"'),
      `translate(${chx} 438) scale(${flip} 1)`);
  }
  return out;
}

function sunflowersAndBeds(altered) {
  let out = '';
  // sunflower cluster, right (one head changes petal colour)
  const heads = [[548, 252, 30, '#f2c14e'], [504, 300, 24, '#f2c14e'], [572, 322, 22, '#f6a93b']];
  heads.forEach(([hx, hy, hr, petal], idx) => {
    out += path(`M${hx} 470 q${idx % 2 ? 12 : -12} -90 0 ${hy + hr - 462}`, 'rgba(0,0,0,0)',
      'stroke="#3e7d4e" stroke-width="7"');
    out += ellipse(hx - 22, hy + 92, 24, 11, '#4c9159', `transform="rotate(-28 ${hx - 22} ${hy + 92})"`);
    out += ellipse(hx + 22, hy + 122, 24, 11, '#35704a', `transform="rotate(24 ${hx + 22} ${hy + 122})"`);
    const colour = idx === 0 && altered.has('sunflower') ? '#e88ca0' : petal;
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2;
      out += ellipse((hx + Math.cos(a) * hr * 0.92).toFixed(1), (hy + Math.sin(a) * hr * 0.92).toFixed(1),
        (hr * 0.42).toFixed(1), (hr * 0.2).toFixed(1), colour,
        `transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${(hx + Math.cos(a) * hr * 0.92).toFixed(1)} ${(hy + Math.sin(a) * hr * 0.92).toFixed(1)})"`);
    }
    out += circle(hx, hy, hr * 0.58, '#7a4e30') + circle(hx, hy, hr * 0.44, '#8a5f36');
    const rand = rng(80 + idx);
    for (let i = 0; i < 22; i++) {
      const a = rand() * Math.PI * 2;
      const d = rand() * hr * 0.4;
      out += circle((hx + Math.cos(a) * d).toFixed(1), (hy + Math.sin(a) * d).toFixed(1), 2.2, '#5d3b26');
    }
  });
  // flower beds along the bottom with a stone path between
  out += path('M0 520 v-64 q120 -26 230 -6 l10 70 Z', '#6b4a30');
  out += path('M600 520 v-70 q-90 -20 -170 -2 l8 72 Z', '#6b4a30');
  const rand = rng(2024);
  const petalCols = ['#e88ca0', '#f2c14e', '#c96f8a', '#f6e3ec', '#a88ad4', '#f28a5f'];
  for (let i = 0; i < 42; i++) {
    const inLeft = i < 24;
    const fx = inLeft ? 14 + rand() * 205 : 452 + rand() * 134;
    const fy = 462 + rand() * 46;
    out += line(fx, fy + 14, fx, fy + 3, '#3e7d4e', 2.6) +
      flower(Math.round(fx), Math.round(fy), 6 + rand() * 5, pick(rand, petalCols));
  }
  // one proud tulip changes colour (difference)
  out += line(150, 492, 150, 464, '#3e7d4e', 3.4);
  out += path('M138 438 q2 22 12 26 q10 -4 12 -26 l-8 8 -4 -12 -4 12 Z',
    altered.has('tulip') ? '#a88ad4' : '#e0455a');
  out += ellipse(134, 480, 16, 6, '#4c9159', 'transform="rotate(-30 134 480)"') +
    ellipse(166, 480, 16, 6, '#35704a', 'transform="rotate(30 166 480)"');
  // stepping-stone path up the middle
  for (const [sx, sy, sw] of [[300, 506, 58], [292, 478, 46], [306, 454, 36], [298, 434, 28]]) {
    out += ellipse(sx, sy, sw, 11, '#d9cbb2') + ellipse(sx, sy - 3, sw - 6, 8, '#e8dcc0');
  }
  return out;
}

function picketFence() {
  let out = '';
  for (let i = 0; i < 15; i++) {
    const fx = 6 + i * 41;
    if (fx > 196 && fx < 330) continue;
    out += poly(`${fx},428 ${fx + 20},428 ${fx + 20},372 ${fx + 10},360 ${fx},372`, '#fdf6e3',
      'stroke="#d9c9a3" stroke-width="2"');
  }
  out += rect(0, 388, 600, 8, '#f2e3c8') + rect(0, 412, 600, 8, '#f2e3c8');
  return out;
}

function gardenDetails(altered) {
  let out = '';
  // watering can by the path (difference: colour)
  const can = altered.has('can') ? '#e0455a' : '#2e8a8f';
  out += ellipse(352, 500, 34, 8, 'rgba(40,80,40,.25)');
  out += path('M330 498 v-34 q22 -10 44 0 v34 q-22 8 -44 0 Z', can);
  out += path('M330 472 l-30 -20 q-6 10 2 16 l28 16 Z', can) +
    ellipse(300, 452, 9, 6, can, 'transform="rotate(-32 300 452)"');
  out += path('M374 468 q24 2 20 18 q-3 13 -20 12', 'rgba(0,0,0,0)',
    `stroke="${can}" stroke-width="7"`);
  out += path('M338 464 q14 -16 28 0', 'rgba(0,0,0,0)', `stroke="${can}" stroke-width="6"`);
  out += flower(352, 482, 9, '#fdf6e3', '#f2c14e');
  // toadstools by the tree (big one's spots are a difference)
  out += rect(216, 478, 15, 26, '#f7ecd2', 6);
  out += path('M196 482 a28 20 0 0 1 56 0 Z', '#d64550');
  out += circle(212, 470, 5, '#fdf6e3') + circle(236, 466, 4, '#fdf6e3');
  if (!altered.has('mushroom')) out += circle(224, 458, 5.4, '#fdf6e3') + circle(244, 476, 3.6, '#fdf6e3');
  out += rect(262, 492, 10, 16, '#f7ecd2', 5) + path('M250 494 a17 12 0 0 1 34 0 Z', '#e88a5f') +
    circle(262, 486, 3.4, '#fdf6e3');
  // butterflies (the big one changes colour)
  const wing = altered.has('butterfly') ? '#f2a65a' : '#7d6fd4';
  out += group(ellipse(-17, -9, 18, 12, wing, 'transform="rotate(-32 -17 -9)"') +
    ellipse(17, -9, 18, 12, wing, 'transform="rotate(32 17 -9)"') +
    ellipse(-14, 10, 14, 9, wing, 'transform="rotate(28 -14 10)"') +
    ellipse(14, 10, 14, 9, wing, 'transform="rotate(-28 14 10)"') +
    circle(-18, -10, 4.4, 'rgba(255,255,255,.75)') + circle(18, -10, 4.4, 'rgba(255,255,255,.75)') +
    ellipse(0, 0, 4.4, 15, '#3a3049') + circle(0, -16, 5, '#3a3049') +
    path('M-2 -20 q-10 -12 -18 -12 M2 -20 q10 -12 18 -12', 'rgba(0,0,0,0)',
      'stroke="#3a3049" stroke-width="2.4" stroke-linecap="round"'),
    'translate(356 150) rotate(-8)');
  out += group(ellipse(-11, -6, 12, 8, '#e88ca0', 'transform="rotate(-30 -11 -6)"') +
    ellipse(11, -6, 12, 8, '#e88ca0', 'transform="rotate(30 11 -6)"') +
    ellipse(0, 0, 3.2, 10, '#3a3049') + circle(0, -11, 3.6, '#3a3049'),
    'translate(96 140) rotate(10)');
  // a bee looping over the beds (difference: present / away)
  if (!altered.has('bee')) {
    out += path('M428 208 q26 -22 44 -6 q14 13 -2 24', 'rgba(0,0,0,0)',
      'stroke="rgba(90,80,60,.45)" stroke-width="2.4" stroke-dasharray="5 5"');
    out += group(ellipse(0, 0, 15, 11, '#f6c453') +
      path('M-6 -10 v20 M3 -11 v22', 'rgba(0,0,0,0)', 'stroke="#3a3049" stroke-width="5"') +
      ellipse(-3, -14, 11, 6, 'rgba(255,255,255,.8)', 'transform="rotate(-24 -3 -14)"') +
      ellipse(8, -13, 9, 5, 'rgba(255,255,255,.65)', 'transform="rotate(18 8 -13)"') +
      circle(13, -2, 2, '#3a3049') + poly('-15,0 -23,3 -15,6', '#3a3049'),
      'translate(470 228) rotate(-10)');
  }
  return out;
}

export function drawGarden(altered) {
  let out = `<defs>
    <linearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#aee3f5"/><stop offset=".55" stop-color="#d8f2e2"/>
      <stop offset="1" stop-color="#f7f0d0"/></linearGradient>
    <linearGradient id="lawnGreen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fce7e"/><stop offset="1" stop-color="#5fae5e"/></linearGradient>
    <radialGradient id="sunHalo">
      <stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/>
      <stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>
  </defs>`;
  out += rect(0, 0, 600, 520, 'url(#gardenSky)');
  // sun with rays, top left of the glass
  out += glow(84, 74, 76, 'sunHalo');
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    out += line((84 + Math.cos(a) * 36).toFixed(1), (74 + Math.sin(a) * 36).toFixed(1),
      (84 + Math.cos(a) * 50).toFixed(1), (74 + Math.sin(a) * 50).toFixed(1), '#f6c453', 5);
  }
  out += circle(84, 74, 31, '#ffd94d') + circle(84, 74, 24, '#ffe98a') +
    circle(76, 70, 3, '#c98a1a') + circle(93, 70, 3, '#c98a1a') +
    path('M74 82 q10 8 20 0', 'rgba(0,0,0,0)', 'stroke="#c98a1a" stroke-width="3" stroke-linecap="round"');
  // soft clouds
  for (const [cx, cy, s] of [[250, 84, 1], [470, 66, 0.8], [360, 128, 0.62]]) {
    out += group(ellipse(0, 0, 42, 15, '#ffffff') + ellipse(-28, 5, 28, 11, '#ffffff') +
      ellipse(28, 5, 30, 12, '#ffffff') + ellipse(-6, -11, 26, 14, '#ffffff'),
      `translate(${cx} ${cy}) scale(${s})`, 0.92);
  }
  // rolling hedge hills
  out += path('M0 356 q110 -64 250 -34 q150 32 350 -18 v216 h-600 Z', '#7cc47a');
  out += path('M0 392 q160 -46 320 -18 q160 28 280 -8 v154 h-600 Z', 'url(#lawnGreen)');
  const rand = rng(64);
  for (let i = 0; i < 70; i++) {
    const gx = rand() * 600;
    const gy = 380 + rand() * 130;
    out += path(`M${gx} ${gy} q2 -9 5 -12 M${gx + 5} ${gy} q0 -10 -3 -14`, 'rgba(0,0,0,0)',
      'stroke="rgba(46,110,60,.5)" stroke-width="2"');
  }
  out += picketFence();
  out += appleTree(altered);
  out += birdhouse(altered);
  out += teaTable(altered);
  out += sunflowersAndBeds(altered);
  out += gardenDetails(altered);
  out += glasshouseFrame();
  return out;
}
