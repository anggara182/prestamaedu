// Port JS dari char/gradasi.py untuk karakter yang dirender per frame (carousel motion).
// Gradasi per bidang (cahaya dari kiri), garis tebal ikut gradasi kiri-kanan, grain halus opsional.
// Semua id di markup diberi akhiran unik supaya beberapa SVG inline di satu halaman tidak bentrok.
const EXCLUDE = new Set(["#2B201D", "#FFFFFF", "#FFFDF8", "#C8463F", "#EF8A80", "#9A3A33", "#E07A70", "#F2817F",
  "#5A3A1A", "#5A2400", "#E6EFF9", "#FCE9D2", "#E5F2EA", "#F7E4EC", "#ECE8F7", "#FFF0D2", "#E0524E"]);
const rgb = (h: string) => {
  let x = h.replace("#", "");
  if (x.length === 3) x = x.split("").map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16));
};
const hex = (v: number[]) => "#" + v.map((n) => Math.round(n).toString(16).padStart(2, "0").toUpperCase()).join("");
const norm = (h: string) => hex(rgb(h));
const mix = (h: string, to: string, t: number) => { const a = rgb(h), b = rgb(to); return hex(a.map((x, i) => x + (b[i] - x) * t)); };

export const shade = (markup: string, uid: string, grain?: number, light = 0.2, dark = 0.13, amt = 0.09) => {
  for (const id of new Set([...markup.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]))) {
    const n = `${id}_${uid}`;
    markup = markup.split(`id="${id}"`).join(`id="${n}"`).split(`url(#${id})`).join(`url(#${n})`).split(`href="#${id}"`).join(`href="#${n}"`);
  }
  const fills = new Set<string>(), strokes = new Set<string>();
  markup = markup.replace(/<(path|ellipse|circle|rect|polygon)\b[^>]*>/g, (t) => {
    const f = t.match(/\bfill="(#[0-9A-Fa-f]{3,6})"/);
    if (f && !EXCLUDE.has(norm(f[1]))) { const c = norm(f[1]); fills.add(c); t = t.replace(f[0], `fill="url(#gf${c.slice(1)}_${uid})"`); }
    const s = t.match(/\bstroke="(#[0-9A-Fa-f]{3,6})"/), w = t.match(/\bstroke-width="([0-9.]+)"/);
    if (s && w && parseFloat(w[1]) >= 18 && !EXCLUDE.has(norm(s[1]))) { const c = norm(s[1]); strokes.add(c); t = t.replace(s[0], `stroke="url(#gs${c.slice(1)}_${uid})"`); }
    return t;
  });
  const stops = (c: string) => `<stop offset="0" stop-color="${mix(c, "#FFFFFF", light)}"/><stop offset="0.5" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, "#2E2350", dark)}"/>`;
  let defs = [...fills].map((c) => `<linearGradient id="gf${c.slice(1)}_${uid}" x1="0.05" y1="0.15" x2="0.95" y2="0.65">${stops(c)}</linearGradient>`).join("");
  defs += [...strokes].map((c) => `<linearGradient id="gs${c.slice(1)}_${uid}" gradientUnits="userSpaceOnUse" x1="-260" y1="-720" x2="260" y2="-420">${stops(c)}</linearGradient>`).join("");
  if (!grain) return `<defs>${defs}</defs>${markup}`;
  defs += `<filter id="grn_${uid}" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${grain}" numOctaves="2" seed="7" result="n"/>` +
    `<feColorMatrix in="n" type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1" result="g"/>` +
    `<feComposite in="SourceGraphic" in2="g" operator="arithmetic" k1="${(amt * 2).toFixed(3)}" k2="${(1 - amt).toFixed(3)}" k3="0" k4="0" result="t"/>` +
    `<feComposite in="t" in2="SourceGraphic" operator="in"/></filter>`;
  return `<defs>${defs}</defs><g filter="url(#grn_${uid})">${markup}</g>`;
};
