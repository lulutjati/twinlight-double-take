// Shared drawing helpers for the Twinlight Studio painters. Every scene is
// procedural canvas art: no images, no fonts, no network.
export const TAU = Math.PI * 2;

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

export function disc(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
}

export function ring(c, x, y, r, stroke, width) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.stroke();
}

export function poly(c, pts, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, TAU);
  c.fill();
}

export function vgrad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}

export function label(c, text, x, y, size, fill, align = 'center', weight = 700) {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(text, x, y);
}

export function sans(c, text, x, y, size, fill, align = 'center', weight = 700) {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px 'Segoe UI', system-ui, sans-serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(text, x, y);
}

export function cloud(c, x, y, s, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, 46 * s, 17 * s, 0, 0, TAU);
  c.ellipse(x - 30 * s, y + 5 * s, 30 * s, 13 * s, 0, 0, TAU);
  c.ellipse(x + 32 * s, y + 5 * s, 32 * s, 14 * s, 0, 0, TAU);
  c.ellipse(x + 2 * s, y - 12 * s, 30 * s, 16 * s, 0, 0, TAU);
  c.fill();
}

export function star(c, x, y, r, fill, points = 5) {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
}

export function bird(c, x, y, s, stroke) {
  c.strokeStyle = stroke;
  c.lineWidth = 2.4 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.stroke();
  c.beginPath();
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.stroke();
}

export function pine(c, x, y, h, dark, light, snow = null) {
  poly(c, [[x - 4, y], [x + 4, y], [x + 3, y - h * 0.22], [x - 3, y - h * 0.22]], '#5a3d2b');
  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const ty = y - h * (0.16 + i * 0.27);
    const tw = h * (0.34 - i * 0.075);
    poly(c, [[x - tw, ty], [x + tw, ty], [x, ty - h * 0.42]], i % 2 ? light : dark);
    if (snow) {
      poly(c, [[x - tw * 0.55, ty - h * 0.13], [x + tw * 0.55, ty - h * 0.13], [x, ty - h * 0.42]], snow);
    }
  }
}

export function glow(c, x, y, r, inner) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
}
