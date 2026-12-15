// Scene 2 — "Harbour Lights at Dusk": a fishing harbour at sunset,
// lighthouse, sailboats, a fish stall and a lantern-lit dock.

import { rect, circle, ellipse, line, path, poly, text, group,
  starField, flower, glow, sittingCat, rng } from './art-helpers.js';

function cloud(cx, cy, s, colour, opacity = 0.9) {
  return group(ellipse(0, 0, 44, 15, colour) + ellipse(-30, 5, 30, 11, colour) +
    ellipse(30, 5, 32, 12, colour) + ellipse(-8, -11, 27, 14, colour) +
    ellipse(16, -8, 22, 11, colour),
    `translate(${cx} ${cy}) scale(${s})`, opacity);
}

function gull(cx, cy, s, colour = '#fff7ea') {
  return group(path('M-18 0 q9 -11 18 -2 q9 -9 18 0', 'rgba(0,0,0,0)',
    `stroke="${colour}" stroke-width="3.6" stroke-linecap="round"`) +
    ellipse(0, 2, 7, 4, colour),
    `translate(${cx} ${cy}) scale(${s})`);
}

function lighthouse(altered) {
  const band = altered.has('stripe') ? '#2e6f73' : '#c0392b';
  let out = glow(512, 128, 74, 'lampGlow');
  // light beam sweeping left over the water
  out += poly('512,128 268,196 286,238 512,150', '#ffe9a8', 'opacity=".20"');
  out += poly('512,128 300,84 330,58 512,112', '#ffe9a8', 'opacity=".13"');
  // rocky point
  out += poly('438,352 470,300 512,286 556,302 588,352 600,392 420,392', '#5b5f73');
  out += poly('462,352 496,308 528,322 548,352', '#6d7186');
  out += poly('486,392 516,344 552,360 572,392', '#4c5064');
  for (const [rx, ry, rw] of [[470, 366, 26], [528, 378, 34], [500, 340, 18]]) {
    out += ellipse(rx, ry, rw, 9, 'rgba(255,255,255,.14)');
  }
  // tapered tower with bands (middle band is a difference)
  out += poly('486,302 494,158 530,158 538,302', '#f7f0e0');
  out += poly('490,262 534,262 536,290 488,290', '#c0392b');
  out += poly('493,206 531,206 532,234 492,234', band);
  out += poly('495,158 529,158 530,178 494,178', '#c0392b');
  out += path('M494 158 L490 302 M530 158 L534 302', 'rgba(0,0,0,0)',
    'stroke="rgba(90,60,40,.35)" stroke-width="3"');
  // windows up the tower and the door
  out += rect(505, 186, 13, 18, '#33415e', 6) + rect(505, 240, 13, 18, '#f6c453', 6);
  out += path('M502 302 v-26 q10 -12 20 0 v26 Z', '#5d3b26') + circle(517, 288, 2.6, '#f6c453');
  // gallery, lamp room, roof
  out += rect(484, 146, 56, 10, '#33415e', 3);
  for (let i = 0; i < 7; i++) out += line(490 + i * 8, 146, 490 + i * 8, 132, '#33415e', 2.4);
  out += rect(496, 112, 32, 34, '#ffe9a8', 3, 'stroke="#33415e" stroke-width="4"');
  out += circle(512, 129, 10, '#fff6d8') + line(512, 112, 512, 146, '#33415e', 3);
  out += poly('490,114 534,114 512,84', '#c0392b') + circle(512, 80, 5, '#33415e');
  // keeper's cottage at the foot
  out += rect(428, 316, 62, 44, '#f2e3c8', 3) + poly('420,318 498,318 459,290', '#8a4b3a');
  out += rect(442, 330, 14, 16, '#f6c453', 2) + rect(466, 330, 14, 30, '#5d3b26', 2);
  out += rect(476, 296, 9, 18, '#8a7a68');
  out += path('M480 292 q-6 -12 3 -18 q8 -6 3 -16', 'rgba(0,0,0,0)',
    'stroke="rgba(255,255,255,.65)" stroke-width="4" stroke-linecap="round"');
  return out;
}

function harbourTown(altered) {
  let out = '';
  const houses = [
    [8, 238, 62, 92, '#e8b4a0', '#8a4b3a'], [66, 218, 56, 112, '#f2d8a7', '#a63d40'],
    [118, 246, 58, 84, '#a8c8bc', '#5d6e8a'], [172, 228, 52, 102, '#e8c8d8', '#7d3b4f'],
  ];
  for (const [hx, hy, hw, hh, wall, roof] of houses) {
    out += rect(hx, hy, hw, hh, wall, 3);
    out += poly(`${hx - 5},${hy + 2} ${hx + hw + 5},${hy + 2} ${hx + hw / 2},${hy - 30}`, roof);
    out += rect(hx + hw - 16, hy - 26, 10, 20, '#9a8a7a');
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
      const wx = hx + 10 + c * (hw - 30);
      const wy = hy + 14 + r * 28;
      if (wy + 16 > hy + hh - 6) continue;
      const lit = (r + c + hx) % 3 !== 0;
      out += rect(wx, wy, 13, 17, lit ? '#ffd98a' : '#44557a', 2) +
        line(wx + 6.5, wy, wx + 6.5, wy + 17, 'rgba(70,50,30,.5)', 1.6);
    }
  }
  // one particular window goes dark (difference)
  out += rect(80, 260, 13, 17, altered.has('window') ? '#44557a' : '#ffd98a', 2) +
    line(86.5, 260, 86.5, 277, 'rgba(70,50,30,.5)', 1.6);
  // church spire behind the roofs
  out += rect(232, 232, 30, 98, '#d9cbb2', 3) + poly('228,234 266,234 247,168', '#44557a') +
    circle(247, 162, 4.5, '#f6c453') + line(247, 150, 247, 162, '#f6c453', 3);
  out += path('M240 262 v-16 q7 -9 14 0 v16 Z', '#ffd98a');
  out += circle(247, 216, 9, '#f7f0e0') + line(247, 216, 247, 209, '#44557a', 2.4) +
    line(247, 216, 252, 219, '#44557a', 2.4);
  // harbour wall
  out += rect(0, 326, 300, 16, '#6d7186') + rect(0, 326, 300, 5, '#8a8fa5');
  for (let i = 0; i < 10; i++) out += rect(8 + i * 30, 334, 20, 4, 'rgba(0,0,0,.18)', 2);
  return out;
}

function sailboat(altered) {
  let out = ellipse(268, 414, 96, 13, 'rgba(20,30,60,.28)');
  // reflection shimmer
  const rand = rng(55);
  for (let i = 0; i < 16; i++) {
    const ry = 420 + rand() * 44;
    const rw = 14 + rand() * 46;
    out += line(268 - rw / 2 + (rand() - 0.5) * 60, ry, 268 + rw / 2 + (rand() - 0.5) * 60, ry,
      'rgba(255,205,140,.4)', 2.6);
  }
  // mast and rigging
  out += line(268, 402, 268, 196, '#5d3b26', 6);
  out += line(268, 200, 196, 396, 'rgba(50,40,60,.55)', 2) +
    line(268, 200, 344, 396, 'rgba(50,40,60,.55)', 2) +
    line(268, 300, 352, 396, 'rgba(50,40,60,.4)', 1.8);
  // mainsail with a painted emblem (difference: sun / moon)
  out += path('M276 208 q58 66 62 178 l-62 0 Z', '#fdf6e3');
  out += path('M276 208 q58 66 62 178 l-20 0 q-6 -96 -42 -168 Z', 'rgba(232,180,120,.35)');
  if (altered.has('sail')) {
    out += path('M322 282 a17 17 0 1 0 8 30 a21 21 0 1 1 -8 -30 Z', '#41618f');
  } else {
    out += circle(316, 298, 15, '#f2a65a') + circle(316, 298, 8, '#f6c453');
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      out += line((316 + Math.cos(a) * 19).toFixed(1), (298 + Math.sin(a) * 19).toFixed(1),
        (316 + Math.cos(a) * 26).toFixed(1), (298 + Math.sin(a) * 26).toFixed(1), '#f2a65a', 3.4);
    }
  }
  // jib sail with stripes
  out += path('M260 216 q-44 74 -52 170 l52 0 Z', '#f7ecd2');
  out += path('M252 262 q-24 40 -32 76 l32 0 Z', '#c96f8a', 'opacity=".85"');
  out += path('M258 226 q-12 20 -19 42 l19 0 Z', '#2e6f73', 'opacity=".8"');
  // pennant flag at the masthead (difference: colour)
  out += poly(`268,196 300,204 268,214`, altered.has('flag') ? '#2e9e6b' : '#e0455a');
  // hull with portholes and a name board
  out += path('M184 390 h172 l-22 34 q-64 14 -128 0 Z', '#8a4b3a');
  out += path('M184 390 h172 l-6 12 h-160 Z', '#a85f47');
  out += rect(238, 396, 64, 13, '#f7ecd2', 4) + text(270, 407, 'LARK', 11, '#8a4b3a');
  for (const px of [208, 226, 316, 334]) out += circle(px, 402, 5.4, '#ffd98a', 'stroke="#5d3b26" stroke-width="2.4"');
  // a fisher with a lantern in the stern
  out += circle(206, 362, 11, '#f2c49b') + path('M194 360 a12 10 0 0 1 24 0 Z', '#f6c453') +
    rect(192, 358, 28, 5, '#e0a458', 2);
  out += path('M194 392 v-18 q12 -8 24 0 v18 Z', '#41618f');
  out += glow(226, 378, 26, 'lampGlow') + rect(219, 368, 14, 18, '#ffe9a8', 3, 'stroke="#5d3b26" stroke-width="2.6"');
  return out;
}

function rowboatAndBuoy(altered) {
  let out = ellipse(118, 442, 66, 9, 'rgba(20,30,60,.25)');
  out += path('M58 424 h122 l-16 24 q-46 10 -90 0 Z', '#2e6f73');
  out += path('M58 424 h122 l-5 10 h-112 Z', '#3a8a8f');
  out += rect(88, 414, 14, 12, '#c96f4a', 2) + rect(112, 410, 16, 16, '#e0a458', 2) +
    rect(136, 415, 12, 11, '#a63d40', 2);
  out += line(150, 420, 188, 448, '#8a5a36', 5) + ellipse(192, 452, 11, 5, '#a8741a',
    'transform="rotate(38 192 452)"');
  out += line(76, 420, 44, 446, '#8a5a36', 5);
  // mooring rope to a post
  out += path('M64 428 q-30 16 -52 8', 'rgba(0,0,0,0)', 'stroke="rgba(240,225,195,.8)" stroke-width="2.6" stroke-dasharray="6 4"');
  // striped buoy bobbing nearby (difference: colour)
  const buoy = altered.has('buoy') ? '#2e9e6b' : '#e0455a';
  out += ellipse(412, 452, 30, 7, 'rgba(20,30,60,.25)');
  out += path('M396 452 q2 -30 16 -38 q14 8 16 38 Z', buoy);
  out += path('M398 436 q14 7 28 0 l1 10 q-15 7 -30 0 Z', '#fdf6e3');
  out += circle(412, 408, 6, '#f6c453') + line(412, 414, 412, 420, '#5d3b26', 3);
  out += path('M384 458 q14 -7 28 0 q14 7 28 0', 'rgba(0,0,0,0)',
    'stroke="rgba(255,240,210,.75)" stroke-width="2.6"');
  return out;
}

function dockForeground(altered) {
  let out = '';
  // dock planks across the bottom
  out += rect(0, 468, 600, 52, '#6b4a30');
  for (let i = 0; i < 12; i++) out += line(i * 52, 468, i * 52 - 14, 520, 'rgba(40,24,12,.45)', 3);
  out += rect(0, 468, 600, 7, '#8a623e');
  // fish stall, left
  out += rect(22, 398, 118, 74, '#7a4e30', 4);
  out += rect(16, 446, 130, 10, '#5d3b26', 3);
  for (let i = 0; i < 6; i++) {
    out += poly(`${14 + i * 23},398 ${37 + i * 23},398 ${32 + i * 23},368 ${19 + i * 23},368`,
      i % 2 ? '#fdf6e3' : '#c96f8a');
  }
  out += path('M14 398 q68 14 138 0 l0 8 q-69 13 -138 0 Z', 'rgba(0,0,0,.14)');
  // sign board (difference: FISH / CRAB)
  out += rect(40, 406, 82, 26, '#f7ecd2', 5, 'stroke="#5d3b26" stroke-width="3"');
  out += text(81, 425, altered.has('sign') ? 'CRAB' : 'FISH', 17, '#8a4b3a');
  // fish on ice in the stall front
  out += rect(30, 436, 102, 12, '#dfeeF2'.toLowerCase(), 4);
  for (const fx of [48, 78, 108]) {
    out += group(ellipse(0, 0, 13, 5.4, '#9fc4d4') + poly('-12,0 -20,-6 -20,6', '#7fa8bc') +
      circle(7, -1.6, 1.7, '#22344a'), `translate(${fx} 442)`);
  }
  // crates and barrels, right
  out += group(rect(-34, -34, 68, 68, '#a8741a', 4) +
    path('M-34 -34 L34 34 M34 -34 L-34 34', 'rgba(0,0,0,0)', 'stroke="#7a5210" stroke-width="5"') +
    rect(-34, -34, 68, 68, 'none', 4, 'stroke="#7a5210" stroke-width="5"'),
    'translate(492 438)');
  out += group(rect(-27, -27, 54, 54, '#b9832e', 4) +
    path('M-27 -27 L27 27 M27 -27 L-27 27', 'rgba(0,0,0,0)', 'stroke="#855c14" stroke-width="4.4"') +
    rect(-27, -27, 54, 54, 'none', 4, 'stroke="#855c14" stroke-width="4.4"'),
    'translate(486 382) rotate(-4)');
  // a star stencilled on the big crate (difference: present / plain)
  if (!altered.has('crate')) {
    out += path('M492 424 l4.4 9.6 10.5 1.2 -7.7 7.2 2 10.3 -9.2 -5.2 -9.2 5.2 2 -10.3 -7.7 -7.2 10.5 -1.2 Z', '#f7ecd2');
  }
  for (const bx of [552, 584]) {
    out += path(`M${bx - 17} 472 v-52 q17 -9 34 0 v52 q-17 8 -34 0 Z`, '#8a5a36');
    out += path(`M${bx - 17} 436 q17 8 34 0 M${bx - 17} 460 q17 8 34 0`, 'rgba(0,0,0,0)',
      'stroke="#4a3826" stroke-width="4"');
    out += ellipse(bx, 420, 17, 6, '#a8741a');
  }
  // coiled rope and a bucket
  out += ellipse(408, 492, 30, 10, 'rgba(0,0,0,0)', 'stroke="#d9c9a3" stroke-width="6"') +
    ellipse(408, 492, 17, 5.6, 'rgba(0,0,0,0)', 'stroke="#c4ae84" stroke-width="5"');
  out += poly('330,500 362,500 357,472 335,472', '#7fa8bc') +
    path('M335 472 q11 -14 22 0', 'rgba(0,0,0,0)', 'stroke="#5d7f92" stroke-width="3.4"');
  // lantern post centre (difference: lantern colour)
  const lantern = altered.has('lantern') ? '#9fe8c8' : '#ffd98a';
  out += rect(292, 392, 7, 84, '#33415e', 3) + ellipse(295, 480, 20, 6, 'rgba(0,0,0,.3)');
  out += path('M295 392 q0 -18 20 -18', 'rgba(0,0,0,0)', 'stroke="#33415e" stroke-width="6"');
  out += glow(318, 392, 40, 'lampGlow');
  out += rect(306, 376, 24, 32, lantern, 5, 'stroke="#33415e" stroke-width="3.4"');
  out += line(318, 376, 318, 408, 'rgba(51,65,94,.55)', 2.4) + poly('302,378 334,378 318,364', '#33415e');
  // bunting from the post to the stall
  out += path('M150 392 Q222 430 292 400', 'rgba(0,0,0,0)', 'stroke="rgba(240,225,195,.85)" stroke-width="2.2"');
  const flagCols = ['#e0455a', '#f6c453', '#2e9e6b', '#41618f', '#e88ca0', '#f2a65a', '#7fc8bc'];
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const fx = 150 + t * 142;
    const fy = 392 + Math.sin(t * Math.PI) * 26 + t * 8;
    out += poly(`${fx - 9},${fy} ${fx + 9},${fy + 2} ${fx},${fy + 20}`, flagCols[i]);
  }
  // the harbour cat watching the boats
  out += sittingCat(196, 446, '#5b5f73', true, false);
  return out;
}

export function drawHarbour(altered) {
  let out = `<defs>
    <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a3f6e"/><stop offset=".42" stop-color="#9a5a7d"/>
      <stop offset=".74" stop-color="#e88a5f"/><stop offset="1" stop-color="#f7b267"/></linearGradient>
    <linearGradient id="seaWater" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d6a8f"/><stop offset=".3" stop-color="#4a5a8a"/>
      <stop offset="1" stop-color="#2c3e63"/></linearGradient>
    <radialGradient id="lampGlow">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity=".6"/>
      <stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
    <radialGradient id="sunGlow">
      <stop offset="0" stop-color="#ffd98a" stop-opacity=".85"/>
      <stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  </defs>`;
  out += rect(0, 0, 600, 340, 'url(#duskSky)');
  out += starField(10, 8, 580, 110, 97, 44, '#ffeedd');
  // one bright early star (difference: it winks out)
  if (!altered.has('star')) {
    out += path('M150 44 l3.4 10 10 3.4 -10 3.4 -3.4 10 -3.4 -10 -10 -3.4 10 -3.4 Z', '#fff6d8') +
      circle(150, 57, 3.4, '#fff');
  }
  // setting sun and its glow
  out += glow(330, 318, 120, 'sunGlow') + circle(330, 322, 40, '#ffb37a') +
    circle(330, 322, 32, '#ffd98a');
  out += cloud(120, 84, 1.05, '#8a5a7d', 0.85) + cloud(330, 58, 0.8, '#7d5276', 0.8) +
    cloud(500, 96, 0.7, '#9a627e', 0.75) + cloud(210, 140, 0.62, '#c97a72', 0.8) +
    cloud(430, 176, 0.55, '#d98a6a', 0.7);
  // gulls wheeling over the harbour (one is a difference)
  out += gull(96, 150, 0.9) + gull(168, 118, 0.7) + gull(404, 128, 0.8) + gull(458, 168, 0.62);
  if (!altered.has('gull')) out += gull(258, 92, 1.0);
  // distant headland
  out += poly('0,340 0,300 90,282 190,306 300,330 420,322 600,338 600,340', '#5b4a6e', 'opacity=".55"');
  // sea
  out += rect(0, 338, 600, 182, 'url(#seaWater)');
  const rand = rng(123);
  for (let i = 0; i < 52; i++) {
    const wy = 346 + rand() * 118;
    const wx = rand() * 570;
    const ww = 12 + rand() * 38;
    const warm = Math.abs(wx + ww / 2 - 330) < 90;
    out += line(wx, wy, wx + ww, wy, warm ? 'rgba(255,190,120,.55)' : 'rgba(200,215,245,.34)', 2.4);
  }
  // sun path on the water
  for (let i = 0; i < 12; i++) {
    const wy = 350 + i * 10;
    const ww = 26 + i * 7;
    out += line(330 - ww / 2 + (i % 3 - 1) * 8, wy, 330 + ww / 2 + (i % 3 - 1) * 8, wy,
      'rgba(255,205,140,.6)', 3.4);
  }
  out += harbourTown(altered);
  out += lighthouse(altered);
  out += sailboat(altered);
  out += rowboatAndBuoy(altered);
  out += dockForeground(altered);
  return out;
}
