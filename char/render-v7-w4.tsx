// Minggu 4: adegan feed baru (gradasi hanya di tokoh, grain lewat gradasi.py --no-gradient).
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./FigureV7";
import { shade } from "../video/src/rigv7/gradasi";
import { look, base } from "./cast";
import { Room, Desk, OpenBook, Pencil, PencilCup, BookStack, Lamp } from "./sets";

const at = (x: number, y: number, id: string, rig: Rig, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}><g dangerouslySetInnerHTML={{ __html: shade(renderToStaticMarkup(<Figure look={look(id)} rig={rig} />), `w${id}${x}`) }} /></g>;
const Whiteboard: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-230" y="-170" width="460" height="300" rx="14" fill="#FFFFFF" stroke="#B8C2CF" strokeWidth="12" />
    <text x="-170" y="-80" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="56" fill="#1F7FC4">3 × 4 = 12</text>
    <g fill="#F39A1E">{[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={-150 + c * 46} cy={-10 + r * 40} r="14" />))}</g>
    <path d="M60 10 q40 -30 80 0 t80 0" stroke="#E2620C" strokeWidth="7" fill="none" strokeLinecap="round" />
    <rect x="-120" y="140" width="240" height="14" rx="7" fill="#B8C2CF" />
  </g>
);
const SCENES: Record<string, { vb: string; node: React.ReactNode }> = {
  // Thu: anak jadi "guru", menjelaskan ke Kak Dinda
  guru: {
    vb: "-680 -1000 1360 858",
    node: (
      <>
        <Room top={-1000} win={false} shelfX={420} clock={null} />
        <Whiteboard x={-410} y={-620} />
        {at(-40, 150, "sd-tari", { expr: "senyum", ...base, handA: [-120, -470], handB: [-250, -800], gaze: [-0.7, -0.2], turn: -0.35, head: { tilt: -5 } })}
        {at(330, 170, "tentor-dinda", { expr: "senyum", ...base, elbows: [[-200, -560], [190, -560]], handA: [-80, -520], handB: [90, -530], gaze: [-1, -0.2], turn: -0.35, head: { tilt: -6, dy: 6 } })}
        <Desk y={-330} />
        <OpenBook x={360} y={-322} />
        <PencilCup x={600} y={-318} />
      </>
    ),
  },
  // Fri: belajar malam jelang ujian ditemani tentor
  temani: {
    vb: "-680 -1000 1360 858",
    node: (
      <>
        <Room top={-1000} win night shelfX={-640} clock={null} />
        {at(-230, 170, "tentor-laila", { expr: "senyum", ...base, elbows: [[-200, -560], [197, -546]], handA: [-60, -520], handB: [330, -560], gaze: [1, 0.8], turn: 0.3, head: { tilt: 6, dy: 6 } })}
        {at(230, 210, "smp-fajar", { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-40, -528], handB: [62, -532], gaze: [-0.4, 1], turn: -0.2, head: { tilt: -4, dy: 10 }, inHandB: <Pencil c="#1F7FC4" /> })}
        <Desk y={-330} />
        <OpenBook x={220} y={-322} />
        <Lamp x={520} y={-330} />
        <BookStack x={-560} y={-318} />
      </>
    ),
  },
};
mkdirSync("out-v7w4", { recursive: true });
for (const [name, sc] of Object.entries(SCENES)) writeFileSync(`out-v7w4/scene-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sc.vb}">${renderToStaticMarkup(<g>{sc.node}</g>)}</svg>`);
console.log("scenes", Object.keys(SCENES).length);
