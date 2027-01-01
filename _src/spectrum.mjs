// Spettro del sito: dal freddo dell'analisi al caldo del contatto.
export const SPECTRUM = [[100, 210, 255], [76, 157, 255], [139, 124, 255], [226, 120, 220], [255, 127, 168], [255, 164, 92]];
export const spectrum = (t) => {
  const x = Math.max(0, Math.min(1, t)) * (SPECTRUM.length - 1), i = Math.min(Math.floor(x), SPECTRUM.length - 2), f = x - i;
  return '#' + SPECTRUM[i].map((a, k) => Math.round(a + (SPECTRUM[i + 1][k] - a) * f).toString(16).padStart(2, '0')).join('');
};
