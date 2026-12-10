// Animated characters for motion carousels (rig v7 gradasi + grain, 19 Nov 2026): rig poses change over time (drawn on twos), rendered to SVG strings.
// Every motion uses periods of 7 s / n so the 7 s video loops seamlessly.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Figure, Rig } from "./rigv7/Figure";
import { look } from "./rigv7/cast";
import { POSES, ADULT, MindMap, Headphones, Block, Book } from "./rigv7/poses2";
import { Finger } from "./rigv7/sets2";
import { sceneFront } from "./rigv7/scenesW1";
import { shade } from "./rigv7/gradasi";
import { FIGS, drawFig } from "./rigv7/figs";

type P = [number, number];
const TAU = Math.PI * 2;
const LOOP = 7;
const s = (t: number, n: number, ph = 0) => Math.sin((TAU * n * t) / LOOP + ph);
const add = (p: P, dx: number, dy: number): P => [p[0] + dx, p[1] + dy];

type Def = { vb: string; draw: (t: number) => React.ReactNode };
const FIG = (id: string, rig: Rig) => <Figure look={look(id)} rig={rig} />;

const tari = (t: number, full = false) => {
  const b = POSES.mindmap34, bob = 12 * s(t, 4, Math.PI / 2), rot = -6 + 3.5 * s(t, 4);
  const fig = FIG("sd-tari", { ...b, handA: add(b.handA as P, 0, bob), handB: add(b.handB as P, 0, bob), head: { ...b.head, tilt: 8 + 5 * s(t, 2) }, gaze: [0.5 + 0.3 * s(t, 2), 0.4],
    front: <g transform={`translate(14 ${-600 + bob}) rotate(${rot})`}><MindMap /></g> });
  return full ? <>{shadow(8, 150)}{fig}</> : fig;
};
const aisyah = (t: number, full = false) => {
  const b = POSES.listen34, beat = Math.abs(s(t, 8)), lift = -10 * beat;
  const fig = FIG("sd-aisyah", { ...b, handA: add(b.handA as P, 0, 6 * s(t, 8)), handB: add(b.handB as P, 0, -6 * s(t, 8)), gaze: [-0.4 + 0.6 * s(t, 2), -0.3], expr: s(t, 2, 1) > 0.6 ? "nyengir" : "senyum" });
  return <>{full ? shadow(8, 150 - 14 * beat) : null}<g transform={`translate(0 ${full ? lift : lift * 0.5})`}>{fig}</g></>;
};
const bayu = (t: number, full = false) => {
  const b = POSES.blockJump, up = s(t, 4), hop = full ? Math.abs(s(t, 8)) : 0;
  const rig: Rig = { ...b, handB: [210 + 10 * up, -940 - 50 * up], handA: [-180 - 8 * up, -720 + 50 * up], head: { tilt: 6 * s(t, 4) }, gaze: [0.4 * s(t, 4), -0.4] };
  if (full) { rig.footA = [-58, -46 - 30 * hop]; rig.footB = [62, -22 - 30 * hop]; rig.inHandA = <Block c="#1F7FC4" />; }
  const fig = FIG("sd-bayu", rig);
  return full ? <>{shadow(26, 120 - 22 * hop)}<g transform={`translate(0 ${-34 * hop})`}>{fig}</g></> : fig;
};
const dinda = (t: number) => {
  const b = ADULT.wave34, w = s(t, 6);
  return FIG("tentor-dinda", { ...b, handB: [270 + 45 * w, -990 + 18 * Math.abs(w)], head: { tilt: 6 + 4 * s(t, 2), dx: 16 }, gaze: [0.6, 0.1 * s(t, 2)] });
};
const salma = (t: number) => {
  const b = POSES.book34, bob = 10 * s(t, 4, Math.PI / 2);
  return FIG("smp-salma", { ...b, handA: add(b.handA as P, 0, bob), handB: add(b.handB as P, 0, bob), head: { ...b.head, tilt: 6 + 4 * s(t, 2) }, gaze: [0.4 + 0.2 * s(t, 2), 0.6],
    front: <g transform={`translate(18 ${-520 + bob}) rotate(${-5 + 2.5 * s(t, 4)})`}><Book /></g> });
};
const nisaPoint = (t: number) => {
  const b = POSES.pointUp, up = 14 * s(t, 4);
  return FIG("sd-nisa", { ...b, handB: [150, -1080 + up], inHandB: <Finger ang={-88 + 6 * s(t, 4)} skin={look("sd-nisa").skin as string} w={30} />, head: { ...b.head, tilt: -7 + 4 * s(t, 2) }, gaze: [0.5 + 0.2 * s(t, 2), -1] });
};
const scene = (name: string) => (t: number) => <>{sceneFront(name, t).nodes}</>;
const shadow = (y: number, rx: number) => <ellipse cx="0" cy={y} rx={rx} ry="22" fill="#5A2400" opacity="0.18" />;

const DEFS: Record<string, Def> = {
  "fg-tari-mindmap.svg": { vb: "-340 -1150 680 800", draw: (t) => tari(t) },
  "fg-aisyah-dengar.svg": { vb: "-340 -1150 680 800", draw: (t) => aisyah(t) },
  "fg-bayu-balok.svg": { vb: "-360 -1260 720 900", draw: (t) => bayu(t) },
  "fg-dinda-lambai.svg": { vb: "-330 -1120 760 860", draw: (t) => dinda(t) },
  "lineup-tari.svg": { vb: "-330 -1240 660 1300", draw: (t) => tari(t, true) },
  "lineup-aisyah.svg": { vb: "-330 -1240 660 1300", draw: (t) => aisyah(t, true) },
  "lineup-bayu.svg": { vb: "-330 -1240 660 1300", draw: (t) => bayu(t, true) },
  "fg-salma-buku.svg": { vb: "-340 -1160 680 820", draw: (t) => salma(t) },
  "fg-nisa-tunjuk.svg": { vb: "-380 -1260 760 950", draw: (t) => nisaPoint(t) },
  ...Object.fromEntries((["belajar20", "lesDiRumah", "prSulit", "selesai", "tanda1", "tanda2", "tanda3", "tanda4", "tanda5", "tentorDatang"] as const).map((n) => [`layer-${n}-fg.svg`, {
    vb: { belajar20: "-680 -900 1360 760", lesDiRumah: "-680 -1000 1360 760", prSulit: "-680 -1000 1360 840", tentorDatang: "-680 -1100 1360 980" }[n as string] ?? "-680 -1000 1360 858",
    draw: scene(n),
  }])),
};
// Minggu 3+: semua figur feed dari rigv7/figs.tsx
Object.keys(FIGS).forEach((n) => { DEFS[`${n}.svg`] = { vb: FIGS[n].vb, draw: (t) => drawFig(n, t) }; });
void Headphones;

const attr = (a: string, k: string) => a.match(new RegExp(`${k}="([^"]*)"`))?.[1] ?? "";

let uidSeq = 0;
/** Replace <img src="@@file"> tags of animated characters with inline SVG for drawing time t (seconds). */
export const animateImgs = (html: string, t: number, drawing: number) => {
  (globalThis as unknown as { __rigFrame: number }).__rigFrame = (drawing * 104) / 42; // blink every 3.5 s
  return html.replace(/<img([^>]*?)src="@@([\w.-]+)"([^>]*)>/g, (m, pre, file, post) => {
    const d = DEFS[file];
    if (!d) return m;
    const a = pre + post, [, , vw, vh] = d.vb.split(" ").map(Number);
    let style = attr(a, "style");
    const h = Number(style.match(/height:\s*([\d.]+)px/)?.[1] ?? vh);
    style = style.replace(/;?\s*width:\s*[\d.]+px/, "") + `;width:${((h * vw) / vh).toFixed(1)}px`;
    // v7: gradasi + grain seperti aset board (grain = 0,7 x piksel per unit tampil)
    const inner = shade(renderToStaticMarkup(<g>{d.draw(t)}</g>), `a${++uidSeq}`, +(0.7 * (h / vh)).toFixed(3));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${d.vb}" class="${attr(a, "class")}" style="${style}" role="img" aria-label="${attr(a, "alt")}">${inner}</svg>`;
  });
};
