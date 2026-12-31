// Linguaggio grafico del sito: punti sparsi che si mettono in ordine.
// Ogni figura è un SVG statico: --a posizione sparsa, --b posizione finale, --d ritardo, --f colore.
// L'animazione è tutta in CSS (classe .play aggiunta quando la figura entra in vista).
const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const SPECTRUM = [[100, 210, 255], [76, 157, 255], [139, 124, 255], [226, 120, 220], [255, 127, 168], [255, 164, 92]];
export const spectrum = (t) => {
  const x = Math.max(0, Math.min(1, t)) * (SPECTRUM.length - 1), i = Math.min(Math.floor(x), SPECTRUM.length - 2), f = x - i;
  return '#' + SPECTRUM[i].map((a, k) => Math.round(a + (SPECTRUM[i + 1][k] - a) * f).toString(16).padStart(2, '0')).join('');
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// pts: [x, y, t, spento?]  t (0–1) decide colore e ritardo
export function dots(pts, { w, h, r = 4, cls = '', seed = 7, color = null, from = null, delay = 650 }) {
  const rand = rng(seed), free = [];
  let gap = Math.sqrt((w * h) / pts.length) * 0.8;
  while (!from && free.length < pts.length) {
    for (let k = 0; k < 3000 && free.length < pts.length; k++) {
      const p = [r + rand() * (w - 2 * r), r + rand() * (h - 2 * r)];
      if (free.every((q) => dist(p, q) > gap)) free.push(p);
    }
    gap *= 0.9;
  }
  const out = [...pts].sort((a, b) => a[2] - b[2]).map((p) => {
    let q;
    if (from) q = from(p);
    else { let best = 0, bd = 1e9; free.forEach((z, i) => { const d = dist(z, p) + rand() * h * 0.15; if (d < bd) { bd = d; best = i; } }); q = free.splice(best, 1)[0]; }
    const n = (v) => +v.toFixed(1);
    return `<circle r="${r}"${p[3] ? ' class="off"' : ''} style="--a:translate(${n(q[0])}px,${n(q[1])}px);--b:translate(${n(p[0])}px,${n(p[1])}px);--d:${Math.round(p[2] * delay)}ms${color ? '' : `;--f:${spectrum(p[2])}`}"/>`;
  }).join('');
  return `<svg class="dir ${cls}" data-dir viewBox="0 0 ${w} ${h}" aria-hidden="true"${color ? ` style="--f:${color}"` : ''}>${out}</svg>`;
}

export function arrow(ax, ay, bx, by, step, head, rows) {
  const L = dist([ax, ay], [bx, by]), u = [(bx - ax) / L, (by - ay) / L], v = [-u[1], u[0]], P = [];
  for (let r = 0; r < rows; r++) {
    const tip = L - r * step * 1.3;
    P.push([tip, 0]);
    for (let k = 1; k <= head; k++) P.push([tip - k * step * 0.72, k * step * 0.72], [tip - k * step * 0.72, -k * step * 0.72]);
  }
  for (let d = L - rows * step * 1.3; d >= 0; d -= step) (rows > 1 ? [-0.5, 0.5] : [0]).forEach((o) => P.push([d, o * step]));
  return P.map(([d, o]) => [ax + u[0] * d + v[0] * o, ay + u[1] * d + v[1] * o, d / L]);
}
export const ring = (cx, cy, r, n) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * i) / n - 1.5708), cy + r * Math.sin((2 * Math.PI * i) / n - 1.5708), i / n]);
export const calendar = (x, y, g, cols, rows, on) => Array.from({ length: cols * rows }, (_, i) => [x + (i % cols) * g, y + Math.floor(i / cols) * g, i / (cols * rows), on.includes(i % cols) ? 0 : 1]);
// battito: linea piatta che prende vita (punti a distanza costante lungo il tracciato)
export const pulse = (w, h, n) => {
  const k = (t, c, s) => Math.exp(-(((t - c) / s) ** 2));
  const at = (t) => [6 + t * (w - 12), h * 0.62 - h * 0.9 * (0.1 * k(t, 0.3, 0.03) - 0.12 * k(t, 0.42, 0.014) + 0.62 * k(t, 0.47, 0.022) - 0.34 * k(t, 0.53, 0.018) + 0.17 * k(t, 0.67, 0.04)), t];
  const fine = Array.from({ length: 1600 }, (_, i) => at(i / 1599)), len = [0];
  for (let i = 1; i < fine.length; i++) len.push(len[i - 1] + dist(fine[i], fine[i - 1]));
  return Array.from({ length: n }, (_, i) => fine[len.findIndex((l) => l >= (len[len.length - 1] * i) / (n - 1) - 1e-6)]);
};
