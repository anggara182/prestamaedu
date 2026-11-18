// v5 board: remaja + kakak tentor (dewasa muda). No parents / middle-aged characters.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure } from "./FigureV5";
import { Rig } from "./Figure";
import { look } from "./cast";
const base = { footA: [-48, 0] as [number, number], footB: [48, 0] as [number, number] };
const Book = () => (
  <g transform="rotate(-8) translate(-10 6)"><rect x="-46" y="-58" width="92" height="116" rx="8" fill="#1F7FC4" /><rect x="-46" y="-58" width="14" height="116" rx="5" fill="#17649C" /><rect x="-22" y="-36" width="54" height="24" rx="5" fill="#FFF8EC" /></g>
);
type C = { id: string; x: number; s: number; rig: Rig };
const A = (r: Partial<Rig>): Rig => ({ expr: "senyum", ...base, handA: [-150, -400], handB: [150, -400], ...r } as Rig);
const BigBook = () => (
  <g><rect x="-70" y="-50" width="140" height="100" rx="8" fill="#F39A1E" /><rect x="-60" y="-42" width="56" height="84" rx="4" fill="#FFF8EC" /><rect x="4" y="-42" width="56" height="84" rx="4" fill="#FFF3E0" /></g>
);
const LINE: C[] = [
  { id: "smp-salma", x: 110, s: 0.56, rig: { expr: "senyum", ...base, footB: [60, -6], turn: 0.25, head: { tilt: 5 }, handA: [-120, -470], inHandA: <Book />, handB: [150, -356] } },
  { id: "smp-fajar", x: 280, s: 0.56, rig: { expr: "nyengir", ...base, footA: [-60, 0], lean: -3, turn: -0.2, head: { tilt: -6 }, handA: [-150, -356], handB: [130, -1000] } },
  { id: "tentor-laila", x: 458, s: 0.58, rig: A({ turn: 0.25, head: { tilt: 6, dy: 6 }, gaze: [0, 0.5], elbows: [[-150, -580], [150, -580]], handA: [-62, -560], handB: [62, -560], front: <g transform="translate(0 -560)"><BigBook /></g> }) },
  { id: "tentor-arya", x: 640, s: 0.58, rig: A({ turn: -0.25, head: { tilt: -4 }, handA: [-140, -470], inHandA: <Book />, handB: [150, -400], footA: [-66, 0] }) },
  { id: "tentor-sekar", x: 810, s: 0.58, rig: A({ turn: 0.2, head: { tilt: 5 }, handB: [150, -980], footA: [-70, 0] }) },
  { id: "tentor-dinda", x: 975, s: 0.56, rig: A({ turn: -0.3, expr: "nyengir", head: { tilt: -6 } }) },
];
const HEADS = [["smp-salma", "senyum", 0.25], ["tentor-laila", "senyum", 0.3], ["tentor-arya", "senyum", -0.25], ["tentor-sekar", "netral", 0.2]] as const;
mkdirSync("out-v5", { recursive: true });
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350">${renderToStaticMarkup(
  <g>
    <rect width="1080" height="1350" fill="#FBF8F3" />
    {HEADS.map(([id, expr, turn], i) => {
      const adult = id.startsWith("tentor");
      return (
        <g key={id} transform={`translate(${150 + i * 260} 300)`}>
          <circle r="118" fill="#F6E6D6" />
          <clipPath id={`m${i}`}><circle r="118" /></clipPath>
          <g clipPath={`url(#m${i})`}>
            <g transform={`scale(${adult ? 0.62 : 0.52}) translate(0 ${adult ? 935 : 905})`}>
              <Figure look={look(id)} rig={{ ...base, expr, turn, head: { tilt: turn * 14 }, handA: [-150, adult ? -400 : -356], handB: [150, adult ? -400 : -356] }} />
            </g>
          </g>
        </g>
      );
    })}
    {LINE.map((c) => (
      <g key={c.id} transform={`translate(${c.x} 1290) scale(${c.s})`}>
        <ellipse cx="0" cy="6" rx="150" ry="20" fill="#000" opacity="0.08" />
        <Figure look={look(c.id)} rig={c.rig} />
      </g>
    ))}
  </g>,
)}</svg>`;
writeFileSync("out-v5/muda.svg", svg);
