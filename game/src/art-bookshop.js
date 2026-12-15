// Scene 1 — "The Lantern Bookshop": a cosy evening reading room.
// drawBookshop(altered) renders the picture; `altered` is the set of
// difference ids changed on the right-hand panel (empty for the left).

import { rect, circle, ellipse, line, path, poly, text, group, bookRow,
  starField, flower, sprig, glow, sittingCat, teapot, teacup, rng } from './art-helpers.js';

function shelfUnit(x, seedBase, altered) {
  let out = rect(x - 6, 66, 152, 352, '#5d3b26', 6) + rect(x, 72, 140, 340, '#7a4e30', 4);
  const rows = [150, 232, 314, 396];
  rows.forEach((base, i) => {
    out += rect(x + 4, base - 66, 132, 62, '#4a2e1c', 3);
    out += bookRow(x + 8, base - 4, 124, seedBase + i * 17, -1, 56);
    out += rect(x + 2, base - 4, 136, 7, '#8a5a36', 2);
  });
  // little treasures tucked among the books
  out += ellipse(x + 118, 128, 11, 16, '#2e6f73') + rect(x + 112, 104, 12, 10, '#2e6f73', 3) +
    flower(x + 118, 96, 8, '#e88ca0');
  out += group(rect(-16, -7, 32, 9, '#a63d40', 2) + rect(-13, -16, 27, 9, '#2e6f73', 2) +
    rect(-10, -24, 22, 8, '#e0a458', 2), `translate(${x + 30} 232) rotate(-3)`);
  out += path(`M${x + 108} 286 h20 l-6 12 l6 12 h-20 l6 -12 Z`, '#cfe3e8', 'opacity=".85"') +
    poly(`${x + 112},306 ${x + 124},306 ${x + 118},296`, '#e0a458');
  return out;
}

function armchair(altered) {
  const fabric = '#7d3b4f';
  const fabricDark = '#652f40';
  let out = ellipse(268, 462, 96, 16, 'rgba(0,0,0,.22)');
  // wing back
  out += path('M196 462 v-118 q0 -34 30 -40 q42 -8 84 0 q30 6 30 40 v118 Z', fabric);
  out += path('M210 448 v-102 q0 -24 22 -29 q36 -7 72 0 q22 5 22 29 v102 Z', fabricDark);
  // button tufting
  for (const bx of [238, 268, 298]) for (const by of [348, 378, 408]) {
    out += circle(bx, by, 3.4, 'rgba(0,0,0,.28)') + circle(bx - 1, by - 1, 1.2, 'rgba(255,255,255,.35)');
  }
  // rolled arms
  out += ellipse(202, 404, 24, 44, fabric) + ellipse(334, 404, 24, 44, fabric);
  out += circle(202, 366, 21, fabric) + circle(334, 366, 21, fabric);
  out += circle(202, 366, 12, fabricDark) + circle(334, 366, 12, fabricDark);
  // seat cushion; the cushion flower changes colour (difference)
  out += rect(222, 416, 92, 34, '#8d4760', 12);
  out += flower(268, 433, 13, altered.has('cushion') ? '#7fc8bc' : '#f2c14e', '#fff3d6');
  // throw blanket over one arm
  out += path('M322 372 q26 6 24 44 l-4 40 q-14 6 -26 -2 l2 -62 q0 -14 4 -20 Z', '#2e6f73');
  out += path('M324 396 q12 5 23 2 M323 420 q12 5 22 2', 'rgba(0,0,0,0)',
    'stroke="#e8dcc0" stroke-width="3" stroke-dasharray="5 4"');
  // wooden feet
  out += rect(216, 452, 12, 18, '#4a2e1c', 3) + rect(308, 452, 12, 18, '#4a2e1c', 3);
  // an open book left on the seat
  out += group(path('M-30 0 q15 -8 30 0 q15 -8 30 0 v16 q-15 -8 -30 0 q-15 -8 -30 0 Z', '#f7ecd2') +
    line(0, 0, 0, 16, '#c9b48a', 2) +
    path('M-24 4 q10 -4 18 -1 M-24 10 q10 -4 18 -1 M6 3 q10 -3 18 1 M6 9 q10 -3 18 1', 'rgba(0,0,0,0)',
      'stroke="#9a8663" stroke-width="1.8"'),
    'translate(238 402) rotate(-8)');
  return out;
}

function floorLamp(altered) {
  const shade = altered.has('lamp') ? '#7fc8bc' : '#f2a65a';
  let out = glow(150, 292, 86, 'warmGlow');
  out += ellipse(150, 468, 30, 8, 'rgba(0,0,0,.25)');
  out += rect(147, 316, 6, 146, '#3d2c20', 3) + ellipse(150, 466, 26, 7, '#3d2c20');
  out += poly(`116,316 184,316 168,258 132,258`, shade);
  out += poly(`116,316 184,316 178,296 122,296`, 'rgba(255,255,255,.22)');
  out += line(132, 258, 168, 258, 'rgba(0,0,0,.2)', 4);
  for (let i = 0; i < 7; i++) out += circle(124 + i * 9, 322, 3, '#f6c453');
  out += circle(150, 310, 9, '#ffe9b0');
  return out;
}

function windowScene(altered) {
  let out = '';
  // arched window frame
  out += path('M222 330 v-168 q0 -62 78 -62 q78 0 78 62 v168 Z', '#4a2e1c');
  out += path('M232 322 v-158 q0 -54 68 -54 q68 0 68 54 v158 Z', 'url(#nightSky)');
  // moon, stars, rooftops
  out += circle(338, 148, 19, '#f7ecd2') + circle(330, 142, 16, '#2c3e63', 'opacity=".55"');
  out += starField(240, 118, 120, 130, 41, 34);
  out += poly('232,322 232,282 268,262 300,282 300,322', '#1d2a47');
  out += poly('292,322 292,292 330,272 368,292 368,322', '#16223c');
  for (const [wx, wy] of [[250, 296], [276, 302], [316, 300], [344, 306], [258, 312]]) {
    out += rect(wx, wy, 9, 12, '#f6c453', 1, 'opacity=".92"');
  }
  out += rect(262, 252, 10, 18, '#16223c') + rect(336, 262, 10, 16, '#1d2a47');
  // a small bird on the sill line (difference: present / flown away)
  if (!altered.has('bird')) {
    out += group(
      ellipse(0, 0, 13, 11, '#e88ca0') + ellipse(2, 4, 8.4, 6.4, '#f7d3dd') +
      circle(11, -10, 8.4, '#f2a7bb') +
      poly('18,-11 29,-7 18,-4', '#f2a65a') + circle(13, -12, 1.9, '#33241a') +
      circle(16, -7, 2.6, '#e88ca0') +
      path('M-10 2 q-16 0 -22 10 q12 3 22 -3 Z', '#c96f8a') +
      path('M-5 -5 q11 -6 17 1 q-5 10 -16 8 q-5 -4 -1 -9 Z', '#d97f9c') +
      line(1, 10, 1, 17, '#8a5a36', 2) + line(7, 10, 7, 17, '#8a5a36', 2),
      'translate(260 210) scale(1.32)');
  }
  // glazing bars
  out += line(300, 112, 300, 322, '#4a2e1c', 7) + line(232, 216, 368, 216, '#4a2e1c', 7);
  out += path('M232 322 v-158 q0 -54 68 -54 q68 0 68 54 v158', 'rgba(0,0,0,0)',
    'stroke="#6b4429" stroke-width="5"');
  // curtains with tie-backs
  out += path('M222 108 q26 10 24 70 q-2 74 14 118 q-22 10 -38 -6 Z', '#8d4760');
  out += path('M378 108 q-26 10 -24 70 q2 74 -14 118 q22 10 38 -6 Z', '#8d4760');
  out += path('M234 118 q8 84 16 168 M366 118 q-8 84 -16 168', 'rgba(0,0,0,0)',
    'stroke="rgba(0,0,0,.22)" stroke-width="4"');
  out += circle(246, 252, 6, '#f6c453') + circle(354, 252, 6, '#f6c453');
  // hanging shop sign (difference: OPEN / READ)
  out += line(300, 216, 300, 238, '#d9c9a3', 2);
  out += rect(262, 238, 76, 34, '#f7ecd2', 8, 'stroke="#8a5a36" stroke-width="3"');
  out += text(300, 262, altered.has('sign') ? 'READ' : 'OPEN', 19, '#7d3b4f');
  // sill with tiny pots
  out += rect(214, 330, 172, 12, '#6b4429', 4);
  out += poly('238,330 258,330 254,314 242,314', '#c96f4a') + flower(248, 306, 8, '#e88ca0');
  out += poly('342,330 362,330 358,314 346,314', '#2e6f73') + sprig(352, 316, 20, -14) + sprig(352, 316, 22, 16);
  return out;
}

function wallClock(altered) {
  let out = circle(300, 56, 30, '#5d3b26') + circle(300, 56, 25, '#f7ecd2');
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    out += circle((300 + Math.sin(a) * 20).toFixed(1), (56 - Math.cos(a) * 20).toFixed(1),
      i % 3 === 0 ? 2.6 : 1.5, '#7d3b4f');
  }
  // hands: ten past seven, or five to nine (difference)
  const [hx, hy, mx, my] = altered.has('clock') ? [288, 46, 318, 48] : [290, 66, 308, 38];
  out += line(300, 56, hx, hy, '#33241a', 4.4) + line(300, 56, mx, my, '#33241a', 3) +
    circle(300, 56, 3.6, '#a63d40');
  return out;
}

function sideTable(altered) {
  let out = ellipse(446, 472, 58, 10, 'rgba(0,0,0,.22)');
  out += rect(404, 394, 84, 10, '#6b4429', 4);
  out += rect(412, 404, 8, 62, '#5d3b26', 3) + rect(472, 404, 8, 62, '#5d3b26', 3);
  out += rect(412, 440, 68, 7, '#5d3b26', 3);
  // books on the lower shelf
  out += rect(420, 422, 44, 8, '#41618f', 2) + rect(424, 414, 38, 8, '#a63d40', 2);
  out += teapot(438, 368, '#2e6f73', '#f2a65a');
  out += teacup(474, 380, '#e88ca0');
  // a second cup appears (difference)
  if (altered.has('cup')) out += teacup(410, 382, '#7fc8bc');
  // spectacles resting by the pot
  out += circle(462, 392, 7, 'rgba(0,0,0,0)', 'stroke="#8a5a36" stroke-width="2.4"') +
    circle(478, 392, 7, 'rgba(0,0,0,0)', 'stroke="#8a5a36" stroke-width="2.4"') +
    line(469, 392, 471, 392, '#8a5a36', 2.4);
  return out;
}

function plantAndGlobe(altered) {
  let out = '';
  // tall plant in a striped pot, right foreground
  out += ellipse(540, 482, 40, 9, 'rgba(0,0,0,.22)');
  out += sprig(540, 428, 92, -30, '#3e7d4e') + sprig(540, 428, 108, -8, '#4c9159') +
    sprig(540, 428, 96, 18, '#35704a') + sprig(540, 428, 76, 38, '#4c9159');
  out += flower(506, 352, 12, altered.has('plant') ? '#f2c14e' : '#e88ca0');
  out += flower(566, 366, 10, '#e88ca0') + flower(540, 330, 9, '#f6e3ec');
  out += poly('512,482 568,482 560,428 520,428', '#c96f4a');
  out += path('M516 448 h48 M519 464 h42', 'rgba(0,0,0,0)', 'stroke="#f7ecd2" stroke-width="5"');
  out += rect(514, 422, 52, 10, '#a85638', 4);
  // globe on a stand, left foreground
  out += ellipse(66, 486, 36, 8, 'rgba(0,0,0,.22)');
  out += path('M66 486 v-26 M44 486 q22 -12 44 0', 'rgba(0,0,0,0)', 'stroke="#5d3b26" stroke-width="6" stroke-linecap="round"');
  out += circle(66, 424, 34, '#7fb3c8');
  out += path('M44 406 q14 -12 26 -2 q-4 12 -18 12 q-12 0 -8 -10 Z', '#5f9e6e') +
    path('M66 438 q16 -6 24 6 q-8 12 -22 8 q-10 -6 -2 -14 Z', '#6fae7c') +
    path('M40 434 q8 -4 12 4 q-4 8 -12 4 Z', '#5f9e6e');
  out += ellipse(66, 424, 34, 12, 'rgba(0,0,0,0)', 'stroke="rgba(70,110,140,.6)" stroke-width="2"') +
    ellipse(66, 424, 13, 34, 'rgba(0,0,0,0)', 'stroke="rgba(70,110,140,.6)" stroke-width="2"');
  out += path('M36 448 a40 40 0 0 1 60 -52', 'rgba(0,0,0,0)', 'stroke="#b08a4f" stroke-width="4"');
  return out;
}

export function drawBookshop(altered) {
  let out = `<defs>
    <linearGradient id="wallWarm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f3e2c2"/><stop offset=".62" stop-color="#ecd3ac"/>
      <stop offset="1" stop-color="#dfc08e"/></linearGradient>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#24365e"/><stop offset=".7" stop-color="#3a4f7d"/>
      <stop offset="1" stop-color="#5b6fa0"/></linearGradient>
    <radialGradient id="warmGlow">
      <stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/>
      <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
    <linearGradient id="floorWood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9a6a42"/><stop offset="1" stop-color="#7a4e30"/></linearGradient>
  </defs>`;
  out += rect(0, 0, 600, 520, 'url(#wallWarm)');
  // subtle wallpaper diamonds
  const rand = rng(7);
  for (let i = 0; i < 46; i++) {
    const dx = 14 + rand() * 572;
    const dy = 14 + rand() * 300;
    out += poly(`${dx},${dy - 5} ${dx + 5},${dy} ${dx},${dy + 5} ${dx - 5},${dy}`, 'rgba(160,110,60,.16)');
  }
  // picture rail + wainscot
  out += rect(0, 344, 600, 8, '#c8a06a');
  out += rect(0, 352, 600, 66, '#e2c491');
  for (let i = 0; i < 8; i++) out += rect(18 + i * 74, 362, 56, 46, 'none', 4, 'stroke="#c8a06a" stroke-width="3"');
  // floorboards
  out += rect(0, 418, 600, 102, 'url(#floorWood)');
  for (let i = 0; i < 9; i++) out += line(i * 72 - 30, 520, i * 62 + 40, 418, 'rgba(60,36,18,.35)', 2.4);
  out += line(0, 448, 600, 448, 'rgba(60,36,18,.25)', 2) + line(0, 484, 600, 484, 'rgba(60,36,18,.25)', 2);
  // rug with a medallion (difference: star / moon)
  out += ellipse(300, 486, 196, 34, '#7d3b4f') + ellipse(300, 486, 178, 28, '#96506a') +
    ellipse(300, 486, 150, 21, '#7d3b4f');
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2;
    out += circle((300 + Math.cos(a) * 164).toFixed(1), (486 + Math.sin(a) * 24).toFixed(1), 3, '#f2c14e');
  }
  if (altered.has('rug')) {
    out += path('M312 474 a13 13 0 1 0 6 22 a16 16 0 1 1 -6 -22 Z', '#f2c14e');
  } else {
    out += path('M300 470 l4.5 10 11 1.4 -8 7.6 2 10.8 -9.5 -5.4 -9.5 5.4 2 -10.8 -8 -7.6 11 -1.4 Z', '#f2c14e');
  }
  out += shelfUnit(18, 101, altered);
  out += shelfUnit(430, 307, altered);
  // the crimson book with a gilt star (difference: taken from the shelf)
  if (!altered.has('redbook')) {
    out += group(rect(-11, -30, 22, 60, '#b02a30', 3) + rect(-11, -30, 22, 7, '#8c1f24', 3) +
      path('M0 -12 l3.4 7.4 8.1 1 -5.9 5.6 1.5 8 -7.1 -4 -7.1 4 1.5 -8 -5.9 -5.6 8.1 -1 Z', '#f6c453') +
      rect(-7, 14, 14, 3, 'rgba(246,196,83,.8)'), 'translate(492 196)');
  }
  // leaning ladder against the right shelves
  out += group(line(-16, 0, -4, -300, '#8a5a36', 7) + line(26, 0, 38, -300, '#8a5a36', 7) +
    [0, 1, 2, 3, 4, 5].map((i) => line(-13 + i * 2, -44 - i * 46, 29 + i * 2, -44 - i * 46, '#a8741a', 6)).join(''),
    'translate(404 462)');
  out += windowScene(altered);
  out += wallClock(altered);
  // string of warm bulbs across the top
  out += path('M8 26 Q300 84 592 26', 'rgba(0,0,0,0)', 'stroke="rgba(90,60,30,.6)" stroke-width="2.4"');
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const bx = 20 + t * 560;
    const by = 30 + Math.sin(t * Math.PI) * 34;
    out += line(bx, by - 4, bx, by + 4, '#5d3b26', 2) + glow(bx, by + 11, 15, 'warmGlow') +
      circle(bx, by + 11, 5.4, i % 2 ? '#ffd98a' : '#ffb37a');
  }
  out += floorLamp(altered);
  out += armchair(altered);
  out += sideTable(altered);
  out += plantAndGlobe(altered);
  // the shop cat asleep on the rug (difference: eyes open)
  out += ellipse(364, 494, 46, 9, 'rgba(0,0,0,.2)');
  out += sittingCat(364, 440, '#e8a15c', altered.has('cat'), false);
  // stack of books by the chair
  out += group(rect(-30, -10, 60, 12, '#41618f', 3) + rect(-26, -22, 52, 12, '#a63d40', 3) +
    rect(-21, -33, 42, 11, '#3f7d4e', 3) + rect(-16, -43, 32, 10, '#e0a458', 3) +
    flower(0, -52, 8, '#e88ca0'), 'translate(150 500)');
  return out;
}
