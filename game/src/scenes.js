// The four Twinlight Studio scenes. Each painter draws one 560x500 picture;
// the right-hand copy is painted with a set of active difference ids, and
// each difference changes exactly one readable detail. The metadata lists
// where every difference lives so clicks, markers and hints agree.
import { TAU, seeded, rr, disc, ring, poly, line, ellipse, vgrad, label, cloud, star, bird, pine, glow } from './art.js';

export const PANEL_W = 560;
export const PANEL_H = 500;

/* ------------------------------------------------------------------ */
/* Scene 1: Harbor Dawn                                               */
/* ------------------------------------------------------------------ */
function paintHarbor(c, alt) {
  c.fillStyle = vgrad(c, 0, 320, [[0, '#2e4a7a'], [0.45, '#7a6aa8'], [0.78, '#e8907c'], [1, '#f7c08a']]);
  c.fillRect(0, 0, PANEL_W, 322);
  const rnd = seeded(11);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * PANEL_W, y = rnd() * 150;
    disc(c, x, y, 1 + rnd() * 1.4, `rgba(255,246,220,${0.25 + rnd() * 0.5})`);
  }
  // Sun (difference: colour)
  glow(c, 455, 88, 92, 'rgba(255,190,110,0.55)');
  disc(c, 455, 88, 34, alt.has('sun') ? '#e84e3c' : '#ffd76a');
  disc(c, 455, 88, 27, alt.has('sun') ? '#f0684c' : '#ffe89a');
  cloud(c, 120, 118, 0.9, 'rgba(255,205,190,0.85)');
  cloud(c, 330, 62, 0.7, 'rgba(255,220,205,0.8)');
  cloud(c, 505, 168, 0.62, 'rgba(255,196,180,0.75)');
  cloud(c, 215, 168, 0.55, 'rgba(246,190,190,0.7)');
  // Gulls (difference: one gull missing)
  bird(c, 96, 58, 1, '#2c3550');
  if (!alt.has('gull')) bird(c, 168, 66, 1.15, '#232c46');
  bird(c, 238, 44, 0.85, '#2c3550');
  bird(c, 392, 140, 0.8, '#3a4060');
  // Distant headland + cottages
  poly(c, [[0, 322], [0, 268], [90, 238], [210, 252], [300, 292], [330, 322]], '#4a4468');
  poly(c, [[330, 322], [430, 282], [560, 300], [560, 322]], '#5a4f74');
  const cottage = (x, y, w, wall, roof, lit) => {
    c.fillStyle = wall; c.fillRect(x, y, w, 34);
    poly(c, [[x - 5, y], [x + w + 5, y], [x + w / 2, y - 20]], roof);
    c.fillStyle = lit ? '#ffd76a' : '#2c3550';
    c.fillRect(x + 7, y + 10, 11, 13);
    c.fillRect(x + w - 18, y + 10, 11, 13);
    c.fillStyle = '#4a3226'; c.fillRect(x + w / 2 - 6, y + 14, 12, 20);
  };
  cottage(128, 278, 52, '#e8d8c0', '#a84a3c', true);
  cottage(192, 286, 46, '#d8c8e0', '#5a4a7a', !alt.has('window'));
  cottage(452, 292, 44, '#e0d0b8', '#7a4a5a', true);
  // Sea
  c.fillStyle = vgrad(c, 322, 500, [[0, '#e8a07c'], [0.18, '#7a7aa8'], [0.55, '#3c5a8a'], [1, '#274a74']]);
  c.fillRect(0, 322, PANEL_W, 178);
  const waves = seeded(23);
  for (let i = 0; i < 70; i++) {
    const x = waves() * PANEL_W, y = 330 + waves() * 162, w = 12 + waves() * 30;
    c.strokeStyle = `rgba(255,230,200,${0.1 + waves() * 0.28})`;
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 3, x + w, y); c.stroke();
  }
  // Sun glitter path
  for (let i = 0; i < 26; i++) {
    const y = 330 + i * 6.5, w = 14 + i * 2.2;
    line(c, 455 - w / 2 + ((i * 37) % 17) - 8, y, 455 + w / 2, y, 'rgba(255,205,130,0.5)', 2.4);
  }
  // Lighthouse on its rock (difference: beam)
  poly(c, [[8, 356], [34, 318], [96, 312], [122, 356], [110, 372], [22, 372]], '#3c3a54');
  poly(c, [[34, 318], [96, 312], [88, 330], [44, 334]], '#565270');
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? '#e8e2d4' : '#c84a3c';
    const y = 196 + i * 24, w = 30 - i * 1.6;
    c.fillRect(64 - w / 2, y, w, 24);
  }
  c.fillStyle = '#2c3550'; c.fillRect(46, 182, 36, 14);
  disc(c, 64, 172, 11, '#ffd76a');
  ring(c, 64, 172, 11, '#2c3550', 3);
  poly(c, [[48, 164], [80, 164], [64, 144]], '#a83a30');
  disc(c, 64, 142, 4, '#ffd76a');
  c.fillStyle = '#2c3550'; c.fillRect(58, 268, 12, 20);
  if (!alt.has('beam')) {
    const beam = c.createLinearGradient(70, 0, 250, 0);
    beam.addColorStop(0, 'rgba(255,226,150,0.55)');
    beam.addColorStop(1, 'rgba(255,226,150,0)');
    c.fillStyle = beam;
    poly(c, [[74, 164], [252, 128], [252, 196], [74, 182]], beam);
    glow(c, 64, 172, 40, 'rgba(255,220,140,0.7)');
  }
  // Sailboat (difference: sail stripe)
  const boat = (x, y, s, hull, stripe) => {
    line(c, x, y - 118 * s, x, y, '#4a3226', 4 * s);
    poly(c, [[x + 5 * s, y - 112 * s], [x + 5 * s, y - 12 * s], [x + 62 * s, y - 12 * s]], '#f4ecd8');
    c.save();
    c.beginPath();
    c.moveTo(x + 5 * s, y - 112 * s); c.lineTo(x + 5 * s, y - 12 * s); c.lineTo(x + 62 * s, y - 12 * s);
    c.closePath(); c.clip();
    c.fillStyle = stripe;
    c.fillRect(x, y - 58 * s, 70 * s, 15 * s);
    c.restore();
    poly(c, [[x - 5 * s, y - 104 * s], [x - 5 * s, y - 12 * s], [x - 44 * s, y - 12 * s]], '#e2d4ba');
    poly(c, [[x, y - 118 * s], [x + 26 * s, y - 110 * s], [x, y - 100 * s]], '#c84a3c');
    poly(c, [[x - 52 * s, y], [x + 66 * s, y], [x + 48 * s, y + 20 * s], [x - 34 * s, y + 20 * s]], hull);
    c.fillStyle = 'rgba(255,255,255,0.35)';
    c.fillRect(x - 52 * s, y, 118 * s, 4 * s);
    ellipse(c, x + 6 * s, y + 30 * s, 62 * s, 6 * s, 'rgba(20,30,60,0.3)');
  };
  boat(322, 386, 1, '#7a3c34', alt.has('sail') ? '#1f8a8a' : '#c84a3c');
  // Dinghy (difference: hull colour)
  boat(492, 368, 0.52, alt.has('dinghy') ? '#2e7a4e' : '#3c5a9a', '#e8a03c');
  // Buoy (difference: colour)
  ellipse(c, 150, 458, 34, 6, 'rgba(20,30,60,0.35)');
  poly(c, [[132, 452], [168, 452], [158, 414], [142, 414]], alt.has('buoy') ? '#1f9a9a' : '#d84a3c');
  c.fillStyle = '#f4ecd8'; c.fillRect(137, 430, 26, 9);
  disc(c, 150, 406, 7, '#ffd76a');
  ring(c, 150, 406, 7, '#2c3550', 2.5);
  line(c, 150, 414, 150, 420, '#2c3550', 3);
  // Jumping fish (difference: present / absent)
  if (!alt.has('fish')) {
    c.save();
    c.translate(438, 448); c.rotate(-0.5);
    ellipse(c, 0, 0, 30, 12, '#8ac8d8');
    poly(c, [[-26, 0], [-44, -13], [-44, 13]], '#5a9ab8');
    disc(c, 18, -3, 3.4, '#1c2c40');
    c.strokeStyle = '#5a9ab8'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(6, 0, 9, -1.1, 1.1); c.stroke();
    c.restore();
  }
  for (let i = 0; i < 7; i++) {
    const a = -0.4 - i * 0.32;
    disc(c, 438 + Math.cos(a) * 34, 470 + Math.sin(a) * 16, 2.6, 'rgba(220,240,255,0.85)');
  }
  ellipse(c, 438, 474, 40, 6, 'rgba(220,240,255,0.35)');
  // Foreground pier posts
  for (const x of [24, 250, 536]) {
    c.fillStyle = '#3a2c22'; c.fillRect(x, 452, 12, 48);
    c.fillStyle = '#54402e'; c.fillRect(x, 452, 12, 7);
  }
}

/* ------------------------------------------------------------------ */
/* Scene 2: Lantern Lane (night market)                               */
/* ------------------------------------------------------------------ */
function paintMarket(c, alt) {
  c.fillStyle = vgrad(c, 0, 500, [[0, '#191436'], [0.5, '#2c2050'], [1, '#3c2850']]);
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  const rnd = seeded(41);
  for (let i = 0; i < 90; i++) {
    disc(c, rnd() * PANEL_W, rnd() * 240, 0.8 + rnd() * 1.5, `rgba(255,244,214,${0.3 + rnd() * 0.6})`);
  }
  // Moon (difference: full / crescent)
  glow(c, 78, 72, 66, 'rgba(255,240,200,0.5)');
  disc(c, 78, 72, 27, '#f7ead0');
  disc(c, 68, 64, 5, '#e2d2ae'); disc(c, 88, 82, 4, '#e2d2ae'); disc(c, 80, 58, 3, '#e2d2ae');
  if (alt.has('moon')) disc(c, 94, 64, 24, '#1d1740');
  // Rooftops
  poly(c, [[0, 250], [0, 196], [70, 168], [150, 196], [150, 250]], '#241a44');
  poly(c, [[400, 250], [400, 188], [482, 158], [560, 190], [560, 250]], '#201740');
  poly(c, [[150, 252], [230, 206], [340, 206], [400, 252]], '#2a1e4e');
  for (const [x, y] of [[36, 214], [96, 222], [452, 206], [512, 216], [262, 226], [316, 226]]) {
    c.fillStyle = '#ffd76a'; c.fillRect(x, y, 13, 16);
    c.strokeStyle = '#191436'; c.lineWidth = 2; c.strokeRect(x, y, 13, 16);
    line(c, x + 6.5, y, x + 6.5, y + 16, '#191436', 2);
  }
  // String lights + lanterns (differences: lantern colour, missing bulb)
  const string = (x0, y0, x1, y1, sag, bulbs, skipIndex = -1) => {
    c.strokeStyle = 'rgba(20,14,40,0.9)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x0, y0);
    c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1); c.stroke();
    for (let i = 1; i < bulbs; i++) {
      if (i === skipIndex) continue;
      const t = i / bulbs;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
      glow(c, x, y + 7, 17, 'rgba(255,205,120,0.55)');
      disc(c, x, y + 7, 4.6, '#ffd76a');
    }
  };
  string(0, 96, 280, 78, 56, 9);
  string(280, 78, 560, 100, 56, 9, alt.has('bulb') ? 1 : -1);
  const lantern = (x, y, col) => {
    line(c, x, y - 26, x, y - 13, '#14102e', 2.5);
    glow(c, x, y, 40, 'rgba(255,190,110,0.45)');
    ellipse(c, x, y, 17, 20, col);
    c.strokeStyle = 'rgba(0,0,0,0.28)'; c.lineWidth = 1.6;
    for (const dx of [-11, -5, 0, 5, 11]) {
      c.beginPath(); c.ellipse(x, y, Math.max(2, 17 - Math.abs(dx) * 0.9), 20, 0, 0, TAU); c.stroke();
    }
    c.fillStyle = '#8a5a20'; c.fillRect(x - 7, y - 24, 14, 5); c.fillRect(x - 7, y + 19, 14, 5);
    line(c, x, y + 24, x, y + 38, '#e8b84a', 2.5);
  };
  lantern(96, 148, '#e84e3c');
  lantern(210, 128, alt.has('lantern') ? '#2ea86a' : '#e84e3c');
  lantern(356, 128, '#e8a03c');
  lantern(478, 150, '#c84a8a');
  // Ground
  c.fillStyle = vgrad(c, 428, 500, [[0, '#4a3458'], [1, '#2e2044']]);
  c.fillRect(0, 428, PANEL_W, 72);
  const cobble = seeded(53);
  for (let i = 0; i < 60; i++) {
    ellipse(c, cobble() * PANEL_W, 436 + cobble() * 58, 13 + cobble() * 12, 4.5, 'rgba(255,220,190,0.08)');
  }
  // Stall helper
  const stall = (x, w, awnA, awnB) => {
    c.fillStyle = '#5a4030'; c.fillRect(x, 330, 8, 104); c.fillRect(x + w - 8, 330, 8, 104);
    c.fillStyle = '#6e4e36'; c.fillRect(x - 4, 396, w + 8, 12);
    c.fillStyle = '#54382a'; c.fillRect(x - 4, 408, w + 8, 26);
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? awnB : awnA;
      const sx = x - 10 + (i * (w + 20)) / 6;
      poly(c, [[sx, 292], [sx + (w + 20) / 6, 292], [sx + (w + 20) / 6 - 6, 330], [sx + 6, 330]], c.fillStyle);
      disc(c, sx + (w + 20) / 12, 330, (w + 20) / 12, c.fillStyle);
    }
    glow(c, x + w / 2, 362, 62, 'rgba(255,200,120,0.35)');
  };
  // Fruit stall (differences: awning, fruit colour)
  stall(34, 172, alt.has('awning') ? '#2e6ab8' : '#c83c3c', '#f4ecd8');
  const fruitCol = alt.has('fruit') ? '#7ac84e' : '#f08a2e';
  for (const [fx, fy] of [[58, 384], [84, 384], [110, 384], [71, 368], [97, 368], [84, 352]]) {
    disc(c, fx, fy, 13, fruitCol);
    disc(c, fx - 4, fy - 5, 4, 'rgba(255,255,255,0.45)');
    line(c, fx, fy - 13, fx + 3, fy - 18, '#3c6a2e', 2.5);
  }
  for (const [fx, fy] of [[142, 384], [168, 384], [155, 368]]) {
    disc(c, fx, fy, 13, '#c83c5a'); disc(c, fx - 4, fy - 5, 4, 'rgba(255,255,255,0.45)');
  }
  c.fillStyle = '#8a6238'; c.fillRect(44, 388, 140, 9);
  // Noodle stall + sign (difference: sign glyph)
  stall(226, 168, '#2e8a7a', '#f4ecd8');
  rr(c, 252, 176, 116, 56, 8); c.fillStyle = '#f7ead0'; c.fill();
  c.strokeStyle = '#a83a30'; c.lineWidth = 4; rr(c, 252, 176, 116, 56, 8); c.stroke();
  if (alt.has('sign')) {
    disc(c, 310, 204, 15, '#e8a03c');
    disc(c, 318, 198, 13, '#f7ead0');
  } else {
    star(c, 310, 204, 17, '#c83c3c');
  }
  label(c, 'NOODLES', 310, 248, 17, '#ffd76a');
  // Steaming bowls
  for (const bx of [262, 310, 358]) {
    poly(c, [[bx - 20, 382], [bx + 20, 382], [bx + 12, 398], [bx - 12, 398]], '#e8eef4');
    ellipse(c, bx, 382, 20, 5, '#e8a03c');
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.5;
    for (const dx of [-8, 4]) {
      c.beginPath(); c.moveTo(bx + dx, 372);
      c.quadraticCurveTo(bx + dx - 6, 360, bx + dx, 348); c.stroke();
    }
  }
  // Toy stall + umbrella (difference: umbrella colour)
  stall(418, 128, '#7a4ab8', '#f4ecd8');
  line(c, 478, 330, 478, 238, '#3a2c22', 4);
  poly(c, [[420, 268], [536, 268], [478, 222]], alt.has('umbrella') ? '#f08a2e' : '#8a4ac8');
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2;
  for (const dx of [-38, -14, 14, 38]) line(c, 478, 228, 478 + dx, 268, 'rgba(0,0,0,0.25)', 2);
  disc(c, 478, 220, 5, '#ffd76a');
  for (const [tx, col] of [[446, '#e84e3c'], [478, '#2ea8c8'], [510, '#e8c83c']]) {
    disc(c, tx, 372, 14, col);
    disc(c, tx - 5, 366, 4.5, 'rgba(255,255,255,0.5)');
    line(c, tx, 358, tx, 340, '#d8d0c0', 1.6);
  }
  // Crates + cat (difference: cat present / absent)
  c.fillStyle = '#7a5636'; c.fillRect(424, 402, 56, 34);
  c.strokeStyle = '#54382a'; c.lineWidth = 3; c.strokeRect(424, 402, 56, 34);
  line(c, 424, 419, 480, 419, '#54382a', 3);
  c.fillStyle = '#8a6238'; c.fillRect(492, 414, 48, 26);
  c.strokeRect(492, 414, 48, 26);
  if (!alt.has('cat')) {
    ellipse(c, 452, 392, 21, 13, '#5a5470');
    disc(c, 472, 380, 11, '#5a5470');
    poly(c, [[464, 373], [466, 361], [472, 370]], '#5a5470');
    poly(c, [[474, 370], [480, 361], [482, 373]], '#5a5470');
    disc(c, 469, 379, 1.8, '#ffd76a'); disc(c, 477, 379, 1.8, '#ffd76a');
    c.strokeStyle = '#5a5470'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(433, 396); c.quadraticCurveTo(416, 388, 420, 368); c.stroke();
  }
  // String of paper flags over the lane
  const flagCols = ['#e84e3c', '#e8a03c', '#2ea86a', '#2e8ac8', '#c84a8a'];
  for (let i = 0; i < 10; i++) {
    const x = 30 + i * 54, y = 262 + Math.sin(i * 0.9) * 7;
    poly(c, [[x, y], [x + 26, y], [x + 13, y + 24]], flagCols[i % 5]);
  }
}

/* ------------------------------------------------------------------ */
/* Scene 3: Pinecrest Cabin                                           */
/* ------------------------------------------------------------------ */
function paintCabin(c, alt) {
  c.fillStyle = vgrad(c, 0, 380, [[0, '#1e2c52'], [0.55, '#4a5a8a'], [0.85, '#c88a7a'], [1, '#e8b08a']]);
  c.fillRect(0, 0, PANEL_W, 392);
  const rnd = seeded(67);
  for (let i = 0; i < 80; i++) {
    disc(c, rnd() * PANEL_W, rnd() * 190, 0.8 + rnd() * 1.5, `rgba(255,248,226,${0.35 + rnd() * 0.6})`);
  }
  disc(c, 498, 62, 21, '#f7ead0');
  disc(c, 490, 56, 4, '#e2d2ae');
  // Mountains
  poly(c, [[0, 300], [110, 150], [230, 300]], '#5a6a9a');
  poly(c, [[78, 196], [110, 150], [144, 198], [124, 186], [108, 202], [94, 186]], '#eef2fa');
  poly(c, [[330, 300], [452, 132], [560, 300]], '#4e5e8c');
  poly(c, [[416, 184], [452, 132], [490, 186], [468, 172], [450, 190], [434, 172]], '#eef2fa');
  poly(c, [[170, 300], [290, 190], [400, 300]], '#66749e');
  // Snow ground
  c.fillStyle = vgrad(c, 360, 500, [[0, '#eef2fa'], [1, '#c8d4ec']]);
  c.beginPath();
  c.moveTo(0, 378);
  c.quadraticCurveTo(150, 356, 300, 374);
  c.quadraticCurveTo(440, 390, 560, 372);
  c.lineTo(560, 500); c.lineTo(0, 500); c.closePath(); c.fill();
  // Frozen pond
  ellipse(c, 392, 466, 128, 24, '#a8c8e8');
  ellipse(c, 392, 462, 112, 19, '#c4dcf4');
  c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2;
  for (const [x, y, w] of [[330, 460, 44], [420, 472, 56], [368, 480, 34]]) {
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y - 4); c.stroke();
  }
  // Pines (difference: star on the tall pine)
  pine(c, 44, 392, 150, '#22443c', '#2e5a4c', 'rgba(238,242,250,0.85)');
  pine(c, 92, 398, 196, '#1e3e36', '#2a5244', 'rgba(238,242,250,0.9)');
  if (!alt.has('star')) {
    glow(c, 92, 182, 34, 'rgba(255,220,130,0.65)');
    star(c, 92, 182, 15, '#ffd76a');
  }
  pine(c, 522, 396, 168, '#22443c', '#2e5a4c', 'rgba(238,242,250,0.85)');
  pine(c, 478, 388, 116, '#2a5244', '#356452', 'rgba(238,242,250,0.8)');
  pine(c, 140, 384, 96, '#2a5244', '#356452', 'rgba(238,242,250,0.75)');
  // Cabin
  c.fillStyle = '#6e4a30'; c.fillRect(168, 262, 196, 128);
  for (let y = 274; y < 390; y += 16) line(c, 168, y, 364, y, 'rgba(40,24,14,0.45)', 2.5);
  poly(c, [[150, 268], [382, 268], [330, 196], [202, 196]], '#7a3c34');
  poly(c, [[150, 268], [382, 268], [368, 250], [164, 250]], '#eef2fa');
  poly(c, [[202, 196], [330, 196], [318, 182], [214, 182]], '#eef2fa');
  // Icicles
  for (let i = 0; i < 9; i++) {
    const x = 176 + i * 24;
    poly(c, [[x, 268], [x + 8, 268], [x + 4, 282 + (i % 3) * 5]], 'rgba(200,226,248,0.95)');
  }
  // Chimney + smoke (difference: smoke)
  c.fillStyle = '#8a7a72'; c.fillRect(322, 158, 30, 52);
  c.fillStyle = '#6e5e56'; c.fillRect(318, 150, 38, 12);
  if (!alt.has('smoke')) {
    for (let i = 0; i < 5; i++) {
      const x = 337 + i * 13, y = 136 - i * 17, r = 11 + i * 5;
      disc(c, x, y, r, `rgba(240,242,250,${0.85 - i * 0.13})`);
    }
  }
  // Window (difference: lit / dark)
  const lit = !alt.has('window');
  if (lit) glow(c, 215, 310, 56, 'rgba(255,205,110,0.55)');
  c.fillStyle = '#4a3226'; c.fillRect(192, 284, 46, 52);
  c.fillStyle = lit ? '#ffd76a' : '#33507a';
  c.fillRect(197, 289, 36, 42);
  line(c, 215, 289, 215, 331, '#4a3226', 4);
  line(c, 197, 310, 233, 310, '#4a3226', 4);
  if (lit) {
    poly(c, [[197, 289], [212, 289], [197, 306]], '#c84a5a');
    poly(c, [[233, 289], [218, 289], [233, 306]], '#c84a5a');
  }
  // Door + wreath (difference: wreath)
  c.fillStyle = '#54382a'; c.fillRect(282, 292, 44, 98);
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2.5; c.strokeRect(282, 292, 44, 98);
  disc(c, 318, 344, 4, '#e8b84a');
  if (!alt.has('wreath')) {
    ring(c, 304, 322, 15, '#2e6a44', 8);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      disc(c, 304 + Math.cos(a) * 15, 322 + Math.sin(a) * 15, 3, '#d84a3c');
    }
    poly(c, [[304, 338], [292, 348], [304, 352]], '#d84a3c');
    poly(c, [[304, 338], [316, 348], [304, 352]], '#d84a3c');
  }
  // Wood pile + lantern by the door
  for (let i = 0; i < 6; i++) {
    const x = 170 + (i % 3) * 22, y = 378 - Math.floor(i / 3) * 17;
    disc(c, x, y, 10, '#a87a4e');
    ring(c, x, y, 6, '#7a5636', 2);
  }
  glow(c, 348, 322, 34, 'rgba(255,205,110,0.6)');
  c.fillStyle = '#2c3550'; c.fillRect(340, 306, 16, 26);
  c.fillStyle = '#ffd76a'; c.fillRect(343, 310, 10, 16);
  // Snowman (difference: scarf colour)
  ellipse(c, 452, 404, 34, 8, 'rgba(120,140,190,0.35)');
  disc(c, 452, 382, 27, '#f4f7fc');
  disc(c, 452, 340, 20, '#fbfcfe');
  disc(c, 452, 310, 14.5, '#ffffff');
  disc(c, 447, 307, 2.2, '#232c46'); disc(c, 457, 307, 2.2, '#232c46');
  poly(c, [[452, 311], [470, 315], [452, 317]], '#f08a2e');
  for (const y of [334, 348, 374, 390]) disc(c, 452, y, 2.8, '#232c46');
  line(c, 434, 340, 408, 322, '#5a3d2b', 4);
  line(c, 470, 340, 496, 318, '#5a3d2b', 4);
  const scarf = alt.has('scarf') ? '#1f9a9a' : '#d84a3c';
  c.fillStyle = scarf; c.fillRect(436, 320, 32, 9);
  c.fillRect(460, 328, 10, 26);
  line(c, 460, 354, 470, 354, scarf, 3);
  // Sled (difference: colour)
  const sled = alt.has('sled') ? '#2e6ab8' : '#c83c3c';
  c.strokeStyle = sled; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(88, 452); c.lineTo(186, 452); c.quadraticCurveTo(204, 452, 200, 434); c.stroke();
  for (const x of [104, 132, 160]) line(c, x, 452, x, 436, sled, 4.5);
  c.fillStyle = sled; c.fillRect(92, 428, 96, 9);
  c.fillStyle = '#e8b84a'; c.fillRect(118, 408, 34, 21);
  poly(c, [[118, 408], [152, 408], [135, 396]], '#c84a8a');
  line(c, 135, 396, 135, 429, '#f4ecd8', 3);
  // Rabbit (difference: present / absent)
  for (const [x, y] of [[398, 452], [414, 458], [430, 452]]) {
    ellipse(c, x, y, 6, 3, 'rgba(140,160,205,0.7)');
  }
  if (!alt.has('rabbit')) {
    ellipse(c, 420, 436, 19, 13, '#eef2fa');
    disc(c, 437, 428, 10, '#fbfcfe');
    ellipse(c, 433, 406, 4.5, 13, '#fbfcfe', -0.18);
    ellipse(c, 443, 407, 4.5, 13, '#fbfcfe', 0.15);
    ellipse(c, 433, 407, 2, 9, '#f0b8c8', -0.18);
    ellipse(c, 443, 408, 2, 9, '#f0b8c8', 0.15);
    disc(c, 440, 427, 1.9, '#232c46');
    disc(c, 402, 432, 6, '#ffffff');
  }
  // Falling snow, fixed pattern
  const snow = seeded(71);
  for (let i = 0; i < 70; i++) {
    disc(c, snow() * PANEL_W, snow() * 470, 1.2 + snow() * 2, 'rgba(255,255,255,0.75)');
  }
}

/* ------------------------------------------------------------------ */
/* Scene 4: Coral Reef                                                */
/* ------------------------------------------------------------------ */
function paintReef(c, alt) {
  c.fillStyle = vgrad(c, 0, 500, [[0, '#3ca8c8'], [0.4, '#1f7aa8'], [1, '#144a74']]);
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  // Light rays
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 112;
    poly(c, [[x, 0], [x + 44, 0], [x + 96, 420], [x + 10, 420]], 'rgba(255,248,200,0.10)');
  }
  const motes = seeded(83);
  for (let i = 0; i < 70; i++) {
    disc(c, motes() * PANEL_W, motes() * 470, 1 + motes() * 2, 'rgba(230,248,255,0.5)');
  }
  // Sandy floor
  c.fillStyle = vgrad(c, 428, 500, [[0, '#e8d8a8'], [1, '#c8b078']]);
  c.beginPath();
  c.moveTo(0, 448);
  c.quadraticCurveTo(160, 428, 320, 446);
  c.quadraticCurveTo(460, 460, 560, 442);
  c.lineTo(560, 500); c.lineTo(0, 500); c.closePath(); c.fill();
  const pebble = seeded(89);
  for (let i = 0; i < 44; i++) {
    ellipse(c, pebble() * PANEL_W, 452 + pebble() * 42, 4 + pebble() * 8, 2.6, 'rgba(150,120,70,0.35)');
  }
  // Coral branches (difference: left coral colour)
  const coral = (x, y, s, col) => {
    c.strokeStyle = col; c.lineCap = 'round';
    const branch = (bx, by, ang, len, w, depth) => {
      if (depth === 0 || len < 6) { disc(c, bx, by, w * 0.75, col); return; }
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      line(c, bx, by, ex, ey, col, w);
      branch(ex, ey, ang - 0.42, len * 0.74, w * 0.72, depth - 1);
      branch(ex, ey, ang + 0.38, len * 0.74, w * 0.72, depth - 1);
    };
    branch(x, y, -Math.PI / 2, 42 * s, 11 * s, 4);
  };
  coral(70, 448, 1.15, alt.has('coral') ? '#e8c83c' : '#f06a8a');
  coral(516, 452, 0.95, '#f08a4e');
  coral(196, 458, 0.62, '#c84a9a');
  // Seaweed
  const weed = (x, h, col) => {
    c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, 462);
    c.bezierCurveTo(x - 16, 462 - h * 0.4, x + 16, 462 - h * 0.7, x - 4, 462 - h);
    c.stroke();
  };
  weed(128, 128, '#2e9a6a'); weed(148, 96, '#37b078'); weed(404, 112, '#2e9a6a'); weed(424, 84, '#37b078');
  // Anemone + clownfish corner
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI;
    line(c, 352, 458, 352 + Math.cos(a) * 26, 458 - Math.sin(a) * 22, '#f08ac8', 5);
  }
  disc(c, 352, 456, 9, '#d86ab0');
  // Turtle (difference: shell spots)
  c.save();
  c.translate(285, 132); c.rotate(0.06);
  ellipse(c, -52, 20, 20, 9, '#4e9a6a', 0.6);
  ellipse(c, 40, 26, 22, 10, '#4e9a6a', -0.5);
  ellipse(c, 0, 0, 58, 38, '#2e7a52');
  ellipse(c, 0, -4, 48, 30, '#3c9468');
  c.strokeStyle = 'rgba(20,70,44,0.55)'; c.lineWidth = 2.5;
  for (const dx of [-30, -10, 12, 32]) {
    c.beginPath(); c.ellipse(dx, -4, 13, 24, 0, 0, TAU); c.stroke();
  }
  if (!alt.has('turtle')) {
    for (const [dx, dy] of [[-26, -16], [2, -22], [28, -12], [-12, 8], [18, 10]]) {
      disc(c, dx, dy, 6.5, '#e8d878');
    }
  }
  disc(c, 66, -8, 15, '#5aa878');
  disc(c, 71, -12, 2.6, '#14402c');
  c.strokeStyle = '#14402c'; c.lineWidth = 2;
  c.beginPath(); c.arc(72, -4, 6, 0.2, 1.6); c.stroke();
  c.restore();
  // Fish school + leader (difference: leader colour)
  const fish = (x, y, s, col, flip = 1) => {
    c.save(); c.translate(x, y); c.scale(flip * s, s);
    ellipse(c, 0, 0, 17, 9, col);
    poly(c, [[-15, 0], [-27, -9], [-27, 9]], col);
    disc(c, 9, -2, 2.2, '#10283c');
    c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(2, -8); c.quadraticCurveTo(6, 0, 2, 8); c.stroke();
    c.restore();
  };
  fish(430, 205, 1.5, alt.has('leader') ? '#9a4ae8' : '#f08a2e');
  fish(378, 238, 0.95, '#f0b84e');
  fish(472, 248, 0.9, '#f0b84e');
  fish(414, 278, 0.8, '#e8d878');
  fish(112, 196, 1, '#4ec8d8', -1);
  fish(158, 228, 0.85, '#4ec8d8', -1);
  fish(84, 240, 0.75, '#7adce8', -1);
  fish(240, 300, 0.9, '#f06a8a');
  fish(300, 330, 0.75, '#f08ac8');
  // Bubbles (difference: column present / absent)
  if (!alt.has('bubbles')) {
    for (let i = 0; i < 7; i++) {
      const x = 470 + Math.sin(i * 1.4) * 13, y = 168 - i * 19, r = 4 + (i % 3) * 2.4;
      ring(c, x, y, r, 'rgba(230,248,255,0.9)', 2);
      disc(c, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.9)');
    }
  }
  for (const [x, y, r] of [[96, 120, 5], [108, 96, 4], [352, 84, 4.5], [364, 62, 3.4]]) {
    ring(c, x, y, r, 'rgba(230,248,255,0.8)', 2);
  }
  // Starfish (difference: present / absent)
  if (!alt.has('starfish')) {
    star(c, 180, 332, 24, '#f08ab0');
    star(c, 180, 332, 13, '#f7b8d0');
    disc(c, 180, 332, 3.4, '#d86a94');
  }
  ellipse(c, 180, 368, 34, 10, '#8a7a9a');
  ellipse(c, 180, 362, 26, 9, '#a08ab0');
  // Treasure chest (difference: open / closed)
  c.fillStyle = '#6e4a2a'; c.fillRect(78, 424, 86, 40);
  c.strokeStyle = '#4a2e18'; c.lineWidth = 3; c.strokeRect(78, 424, 86, 40);
  for (const x of [96, 146]) { c.fillStyle = '#c8a83c'; c.fillRect(x, 424, 9, 40); }
  if (alt.has('chest')) {
    c.beginPath(); c.arc(121, 424, 43, Math.PI, 0); c.closePath();
    c.fillStyle = '#7e5632'; c.fill();
    c.strokeStyle = '#4a2e18'; c.stroke();
    c.fillStyle = '#c8a83c'; c.fillRect(113, 392, 16, 20);
    disc(c, 121, 402, 4, '#4a2e18');
  } else {
    glow(c, 121, 414, 52, 'rgba(255,220,120,0.55)');
    for (let i = 0; i < 12; i++) {
      disc(c, 92 + (i % 6) * 12, 418 - Math.floor(i / 6) * 9, 6, '#ffd76a');
      ring(c, 92 + (i % 6) * 12, 418 - Math.floor(i / 6) * 9, 6, '#c8a83c', 1.6);
    }
    star(c, 121, 402, 8, '#7adce8');
    c.save(); c.translate(80, 424); c.rotate(-0.9);
    c.beginPath(); c.arc(41, 0, 43, Math.PI, 0); c.closePath();
    c.fillStyle = '#7e5632'; c.fill();
    c.strokeStyle = '#4a2e18'; c.lineWidth = 3; c.stroke();
    c.restore();
  }
  // Clam + pearl (difference: pearl)
  ellipse(c, 285, 462, 34, 12, '#b088c8');
  c.save(); c.translate(285, 458); c.rotate(-0.5);
  ellipse(c, 0, -8, 34, 13, '#c8a0dc');
  c.restore();
  c.strokeStyle = 'rgba(90,50,120,0.5)'; c.lineWidth = 2.5;
  for (const dx of [-20, -8, 4, 16]) {
    c.beginPath(); c.moveTo(285 + dx, 470); c.quadraticCurveTo(285 + dx, 456, 285 + dx * 0.6, 450); c.stroke();
  }
  if (!alt.has('pearl')) {
    glow(c, 285, 448, 30, 'rgba(255,244,230,0.7)');
    disc(c, 285, 448, 10, '#fff6ea');
    disc(c, 281, 444, 3.4, '#ffffff');
  }
  // Anchor (difference: present / absent)
  if (!alt.has('anchor')) {
    c.strokeStyle = '#3c4658'; c.lineWidth = 8; c.lineCap = 'round';
    line(c, 468, 382, 468, 452, '#3c4658', 8);
    line(c, 440, 398, 496, 398, '#3c4658', 7);
    c.beginPath(); c.arc(468, 434, 30, 0.25, Math.PI - 0.25); c.stroke();
    poly(c, [[436, 440], [452, 428], [454, 450]], '#3c4658');
    poly(c, [[500, 440], [484, 428], [482, 450]], '#3c4658');
    ring(c, 468, 374, 10, '#3c4658', 6);
    c.strokeStyle = 'rgba(120,90,60,0.8)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(468, 364); c.quadraticCurveTo(500, 330, 536, 336); c.stroke();
  }
  // Shells on the sand
  for (const [x, y, col] of [[216, 478, '#f7c8d8'], [356, 484, '#f0e0c8'], [60, 484, '#c8e0f0']]) {
    c.beginPath(); c.arc(x, y, 11, Math.PI, 0); c.closePath();
    c.fillStyle = col; c.fill();
    c.strokeStyle = 'rgba(120,90,70,0.5)'; c.lineWidth = 1.8;
    for (const dx of [-6, 0, 6]) line(c, x, y, x + dx, y - 10, 'rgba(120,90,70,0.5)', 1.8);
  }
}

export const SCENES = [
  {
    id: 'harbor', title: 'Harbor Dawn', subtitle: 'First light over Twinlight Bay',
    par: 90, paint: paintHarbor,
    diffs: [
      { id: 'sun', x: 455, y: 88, r: 44, label: 'the sun changed colour' },
      { id: 'gull', x: 168, y: 66, r: 38, label: 'a gull flew away' },
      { id: 'beam', x: 168, y: 160, r: 50, label: 'the lighthouse beam went out' },
      { id: 'window', x: 215, y: 300, r: 38, label: 'a cottage window went dark' },
      { id: 'sail', x: 355, y: 335, r: 48, label: 'the sail stripe changed colour' },
      { id: 'dinghy', x: 492, y: 358, r: 40, label: 'the little boat changed colour' },
      { id: 'buoy', x: 150, y: 432, r: 42, label: 'the buoy changed colour' },
      { id: 'fish', x: 438, y: 446, r: 44, label: 'the jumping fish vanished' },
    ],
  },
  {
    id: 'market', title: 'Lantern Lane', subtitle: 'The night market is open',
    par: 105, paint: paintMarket,
    diffs: [
      { id: 'moon', x: 78, y: 72, r: 42, label: 'the moon became a crescent' },
      { id: 'bulb', x: 311, y: 101, r: 34, label: 'a string bulb went missing' },
      { id: 'lantern', x: 210, y: 128, r: 42, label: 'a lantern changed colour' },
      { id: 'sign', x: 310, y: 204, r: 44, label: 'the noodle sign changed its mark' },
      { id: 'umbrella', x: 478, y: 252, r: 48, label: 'the umbrella changed colour' },
      { id: 'awning', x: 120, y: 310, r: 48, label: 'the fruit awning changed colour' },
      { id: 'fruit', x: 84, y: 374, r: 44, label: 'the oranges became apples' },
      { id: 'cat', x: 452, y: 388, r: 44, label: 'the market cat slipped away' },
    ],
  },
  {
    id: 'cabin', title: 'Pinecrest Cabin', subtitle: 'Snowfall at the edge of the pines',
    par: 90, paint: paintCabin,
    diffs: [
      { id: 'smoke', x: 362, y: 104, r: 48, label: 'the chimney smoke stopped' },
      { id: 'star', x: 92, y: 182, r: 40, label: 'the pine-top star vanished' },
      { id: 'window', x: 215, y: 310, r: 42, label: 'the cabin window went dark' },
      { id: 'wreath', x: 304, y: 326, r: 40, label: 'the door wreath vanished' },
      { id: 'scarf', x: 452, y: 330, r: 42, label: 'the snowman changed scarves' },
      { id: 'sled', x: 140, y: 436, r: 48, label: 'the sled changed colour' },
      { id: 'rabbit', x: 420, y: 428, r: 44, label: 'the rabbit hopped away' },
    ],
  },
  {
    id: 'reef', title: 'Coral Reef', subtitle: 'Treasure under the Twinlight tide',
    par: 105, paint: paintReef,
    diffs: [
      { id: 'turtle', x: 285, y: 130, r: 52, label: 'the turtle lost its spots' },
      { id: 'bubbles', x: 470, y: 108, r: 44, label: 'a column of bubbles vanished' },
      { id: 'leader', x: 430, y: 205, r: 46, label: 'the lead fish changed colour' },
      { id: 'coral', x: 70, y: 362, r: 52, label: 'the coral changed colour' },
      { id: 'starfish', x: 180, y: 334, r: 42, label: 'the starfish vanished' },
      { id: 'chest', x: 121, y: 424, r: 50, label: 'the treasure chest closed' },
      { id: 'pearl', x: 285, y: 450, r: 42, label: 'the pearl vanished' },
      { id: 'anchor', x: 468, y: 416, r: 50, label: 'the old anchor vanished' },
    ],
  },
];
