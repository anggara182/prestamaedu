// Karakter v5 study boards (flat vector modern). Output out-v5/*.svg (1080x1350)
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, V5 } from "./FigureV5";
import { Rig } from "./Figure";
import { look } from "./cast";

const W = 1080, H = 1350;
const svg = (inner: React.ReactNode) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${renderToStaticMarkup(<g>{inner}</g>)}</svg>`;
const base = { footA: [-48, 0] as [number, number], footB: [48, 0] as [number, number] };
const SmallBook = () => (
  <g transform="rotate(-8) translate(-10 6)">
    <rect x="-46" y="-58" width="92" height="116" rx="8" fill="#1F7FC4" />
    <rect x="-46" y="-58" width="14" height="116" rx="5" fill="#17649C" stroke="none" />
    <rect x="-22" y="-36" width="54" height="24" rx="5" fill="#FFF8EC" stroke="none" />
  </g>
);
const BigBook = () => (
  <g>
    <path d="M-124 -86 Q-62 -100 0 -84 Q62 -100 124 -86 L124 84 Q62 70 0 86 Q-62 70 -124 84Z" fill="#1F7FC4" />
    <path d="M-112 -76 Q-56 -88 -4 -74 L-4 76 Q-56 62 -112 74Z" fill="#FFFDF7" />
    <path d="M4 -74 Q56 -88 112 -76 L112 74 Q56 62 4 76Z" fill="#F7F1E5" />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-92} ${-46 + k * 28} L-24 ${-50 + k * 28}`} stroke="#D9CDB8" strokeWidth="6" strokeLinecap="round" />)}
    {[0, 1, 2].map((k) => <path key={"r" + k} d={`M24 ${-50 + k * 28} L92 ${-46 + k * 28}`} stroke="#D9CDB8" strokeWidth="6" strokeLinecap="round" />)}
  </g>
);
type C = { id: string; x: number; s: number; flip?: boolean; rig: Rig };
const KIDS: C[] = [
  { id: "sd-nisa", x: 170, s: 0.62, rig: { expr: "senyum", ...base, footA: [-62, 0], footB: [40, -4], lean: 3, turn: 0.3, head: { tilt: 6, dx: 6 }, handA: [-120, -470], inHandA: <SmallBook />, handB: [170, -950] } },
  { id: "sd-aisyah", x: 425, s: 0.64, rig: { expr: "nyengir", footA: [-72, -50], footB: [56, -12], lean: -3, turn: -0.2, head: { tilt: -7 }, handA: [-150, -990], handB: [150, -990] } },
  { id: "sd-bayu", x: 668, s: 0.64, rig: { expr: "senyum", ...base, footB: [92, -36], lean: 5, turn: 0.35, head: { tilt: 8, dx: 10 }, handA: [-150, -380], handB: [180, -960] } },
  { id: "smp-salma", x: 920, s: 0.6, rig: { expr: "senyum", footA: [-30, 0], footB: [70, -8], lean: -2, turn: -0.3, head: { tilt: -9, dy: 8 }, elbows: [[-118, -560], [118, -560]], handA: [-66, -505], handB: [66, -505], gaze: [0, 0.6], front: <g transform="translate(0 -480) scale(0.8)"><BigBook /></g> } },
];
const HEADS: { id: string; expr: Rig["expr"]; turn: number }[] = [
  { id: "sd-nisa", expr: "senyum", turn: 0.3 }, { id: "sd-bayu", expr: "nyengir", turn: -0.3 }, { id: "sd-aisyah", expr: "netral", turn: 0.25 }, { id: "sd-dimas", expr: "kaget", turn: -0.2 },
];
const heads = (list: typeof HEADS, y: number, r = 118, gap = 260, x0 = 150) =>
  list.map((h, i) => {
    const adult = !h.id.startsWith("sd") && !h.id.startsWith("smp");
    return (
      <g key={h.id + i} transform={`translate(${x0 + i * gap} ${y})`}>
        <circle r={r} fill="#F6E6D6" stroke="none" />
        <clipPath id={`hc${y}${i}`}><circle r={r} /></clipPath>
        <g clipPath={`url(#hc${y}${i})`}>
          <g transform={`scale(${(adult ? 0.6 : 0.52) * r / 118}) translate(0 ${adult ? 930 : 905})`}>
            <Figure look={look(h.id)} rig={{ ...base, handA: [-150, -356], handB: [150, -356], expr: h.expr, turn: h.turn, head: { tilt: h.turn * 14 } }} />
          </g>
        </g>
      </g>
    );
  });
const line = (list: C[]) =>
  list.map((c) => (
    <g key={c.id} transform={`translate(${c.x} 1290) scale(${c.flip ? -c.s : c.s} ${c.s})`}>
      <ellipse cx="0" cy="6" rx="150" ry="20" fill="#000" opacity="0.08" stroke="none" />
      <Figure look={look(c.id)} rig={c.rig} />
    </g>
  ));
mkdirSync("out-v5", { recursive: true });
for (const ol of [false, true]) {
  V5.outline = ol;
  writeFileSync(`out-v5/murid-${ol ? "garis" : "polos"}.svg`, svg(<><rect width={W} height={H} fill="#FBF8F3" />{heads(HEADS, 300)}{line(KIDS)}</>));
}
V5.outline = false;
const EXP: Rig["expr"][] = ["senyum", "nyengir", "netral", "kaget", "sedih", "datar"];
writeFileSync(
  "out-v5/ekspresi.svg",
  svg(
    <>
      <rect width={W} height={H} fill="#FBF8F3" />
      {heads(EXP.slice(0, 3).map((e, i) => ({ id: "sd-nisa", expr: e, turn: [0.3, -0.25, 0][i] })), 330, 150, 340, 200)}
      {heads(EXP.slice(3).map((e, i) => ({ id: "sd-bayu", expr: e, turn: [-0.2, 0.25, 0][i] })), 700, 150, 340, 200)}
      {heads([{ id: "sd-aisyah", expr: "senyum", turn: -0.3 }, { id: "smp-fajar", expr: "senyum", turn: 0.3 }, { id: "sd-zahra", expr: "nyengir", turn: 0 }], 1070, 150, 340, 200)}
    </>,
  ),
);
console.log("ok");
