// Still scenes for Minggu 2 (feed + Reels). 100% SVG; characters from ./cast, sets from ./sets.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./Figure";
import { look, base } from "./cast";
import { Room, Desk, OpenBook, Lamp, Timer, Pencil, PencilCup, BookStack } from "./sets";

const at = (x: number, y: number, id: string, rig: Rig) => <g transform={`translate(${x} ${y})`}><Figure look={look(id)} rig={rig} /></g>;

/* ---------- extra props ---------- */
export const Donut: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 34, c = "#F28CB1" }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy={r * 0.5} rx={r} ry={r * 0.3} fill="#000" opacity="0.08" />
    <circle r={r} fill="#E0A45E" />
    <path d={`M${-r * 0.92} ${-r * 0.1} Q${-r} ${-r * 0.95} 0 ${-r * 0.96} Q${r} ${-r * 0.95} ${r * 0.92} ${-r * 0.1} Q${r * 0.5} ${r * 0.25} 0 ${r * 0.05} Q${-r * 0.5} ${r * 0.25} ${-r * 0.92} ${-r * 0.1}Z`} fill={c} />
    <circle r={r * 0.3} fill="#FFFDF7" />
    {[[-0.5, -0.5, 20], [0.3, -0.62, -30], [0.62, -0.2, 60], [-0.68, -0.15, -60]].map(([dx, dy, rot], i) => (
      <rect key={i} x={dx * r - 4} y={dy * r - 2} width="8" height="4" rx="2" fill={["#FFFFFF", "#1F7FC4", "#FFE27A", "#2EB872"][i]} transform={`rotate(${rot} ${dx * r} ${dy * r})`} />
    ))}
  </g>
);
/** Open donut box (6 donuts, 3x2), seen from the front-top. */
export const DonutBox: React.FC<{ x: number; y: number; s?: number; open?: boolean; lid?: boolean }> = ({ x, y, s = 1, open = true, lid = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {open && lid ? <path d="M-150 -70 L150 -70 L170 -190 L-170 -190Z" fill="#F6E7CF" stroke="#E2CDAA" strokeWidth="4" /> : null}
    <rect x="-150" y="-70" width="300" height="140" rx="10" fill="#FFF6E8" stroke="#E2CDAA" strokeWidth="4" />
    {open ? [-90, 0, 90].flatMap((dx, i) => [<Donut key={`a${i}`} x={dx} y={-30} r={36} c={["#F28CB1", "#7B4A2E", "#FFE27A"][i]} />, <Donut key={`b${i}`} x={dx} y={30} r={36} c={["#7B4A2E", "#F28CB1", "#9FD3F5"][i]} />]) : null}
    <rect x="-150" y="40" width="300" height="34" rx="6" fill="#F39A1E" />
    <text x="0" y="65" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" letterSpacing="3" fill="#FFFFFF">DONAT</text>
  </g>
);
const ClosedBox: React.FC<{ y: number }> = ({ y }) => (
  <g transform={`translate(0 ${y})`}>
    <rect x="-150" y="-46" width="300" height="92" rx="10" fill="#FFF6E8" stroke="#E2CDAA" strokeWidth="4" />
    <rect x="-150" y="6" width="300" height="34" rx="6" fill="#F39A1E" />
    <text x="0" y="31" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" letterSpacing="3" fill="#FFFFFF">DONAT</text>
  </g>
);
const Phone: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-80" y="-34" width="160" height="34" rx="8" fill="#B07A4A" />
    <rect x="-46" y="-56" width="92" height="26" rx="8" fill="#1D1D1F" />
    <text x="0" y="-12" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="18" fill="#FFFFFF">HP PARKIR</text>
  </g>
);
const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-44 0 L44 0 L34 -96 L-34 -96Z" fill="#D9774A" />
    <ellipse cx="0" cy="-130" rx="70" ry="54" fill="#2E9E57" /><ellipse cx="-34" cy="-160" rx="36" ry="30" fill="#3CB56A" /><ellipse cx="34" cy="-150" rx="30" ry="26" fill="#3CB56A" />
  </g>
);
/** Laptop seen from the front with a video call on screen (tutor waving). */
const Laptop: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-250" y="-330" width="500" height="320" rx="22" fill="#2B2F3A" />
    <clipPath id="scr"><rect x="-232" y="-312" width="464" height="270" rx="10" /></clipPath>
    <g clipPath="url(#scr)">
      <rect x="-232" y="-312" width="464" height="270" fill="#E3F0FA" />
      <rect x="-232" y="-312" width="464" height="60" fill="#D2E6F5" />
      <g transform="translate(-30 245) scale(0.42)"><Figure look={look("tentor-laila")} rig={{ expr: "senyum", ...base, handA: [-150, -362], handB: [250, -980], head: { tilt: 4 } }} /></g>
      <rect x="120" y="-300" width="100" height="72" rx="8" fill="#FBF8F3" stroke="#FFFFFF" strokeWidth="4" />
      <circle cx="170" cy="-270" r="16" fill="#C98A5E" /><rect x="146" y="-254" width="48" height="24" rx="10" fill="#B9A3E3" />
      <rect x="-90" y="-80" width="180" height="30" rx="15" fill="#1D1D1F" opacity="0.55" />
      <circle cx="-50" cy="-65" r="8" fill="#FFFFFF" /><circle cx="0" cy="-65" r="8" fill="#E9524A" /><circle cx="50" cy="-65" r="8" fill="#FFFFFF" />
    </g>
    <circle cx="0" cy="-321" r="4" fill="#5A6070" />
    <path d="M-290 0 L290 0 L260 -16 L-260 -16Z" fill="#C7CCD6" />
    <rect x="-300" y="0" width="600" height="14" rx="7" fill="#AEB4C0" />
  </g>
);

/* ---------- scenes ---------- */
const VB = "-680 -1000 1360 858";
const SCENES: Record<string, { vb: string; node: React.ReactNode }> = {
  // Tips Ngajar hook: Bunda menemani Bayu mengerjakan soal cerita.
  bundaTemani: {
    vb: VB,
    node: (
      <>
        <Room top={-1000} win={false} shelfX={330} clock={[-570, -850]} time={[19, 0]} />
        {at(-230, 170, "ortu-bunda", { expr: "senyum", ...base, elbows: [[-200, -560], [197, -546]], handA: [-60, -520], handB: [370, -520], gaze: [1, 0.7], turn: 0.3, head: { tilt: 6, dy: 6 } })}
        {at(230, 210, "sd-bayu", { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-40, -528], handB: [62, -532], gaze: [-0.5, 1], turn: -0.2, head: { tilt: -5, dy: 10 }, inHandB: <Pencil c="#1F7FC4" /> })}
        <Desk y={-330} />
        <OpenBook x={200} y={-322} />
        <PencilCup x={-520} y={-318} />
        <BookStack x={520} y={-318} />
      </>
    ),
  },
  // Selasa feed: sudut belajar yang bikin betah (callouts are placed in HTML).
  sudutBelajar: {
    vb: "-680 -1000 1360 960",
    node: (
      <>
        <Room top={-1000} win shelfX={-640} clock={[-80, -860]} time={[16, 0]} />
        {at(-60, 210, "sd-tari", { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-45, -528], handB: [62, -532], gaze: [0.1, 1], head: { tilt: -5, dy: 12 }, inHandB: <Pencil c="#1F7FC4" /> })}
        <Desk y={-330} />
        <OpenBook x={-50} y={-322} />
        <Lamp x={380} y={-330} />
        <Timer x={200} y={-400} />
        <PencilCup x={-330} y={-318} />
        <Phone x={-540} y={-318} />
      </>
    ),
  },
  // Rabu feed: Ibu membeli 4 kotak donat.
  donat: {
    vb: "-560 -1160 1120 980",
    node: (
      <>
        <rect x="-560" y="-1160" width="1120" height="980" fill="#FDEBD3" />
        <circle cx="0" cy="-640" r="430" fill="#FFFFFF" opacity="0.6" />
        <g transform="translate(0 40)">
          <Figure look={look("ortu-bunda")} rig={{
            expr: "senyum", ...base, elbows: [[-185, -540], [185, -540]], handA: [-162, -405], handB: [162, -405], gaze: [0, 0.2], head: { tilt: 3 },
            front: <g><ClosedBox y={-390} /><ClosedBox y={-482} /><ClosedBox y={-574} /><DonutBox x={0} y={-690} s={1} lid={false} /><circle cx="-160" cy="-405" r="22" fill="#E6B48F" /><circle cx="160" cy="-405" r="22" fill="#C9946E" /></g>,
          }} />
        </g>
        <Donut x={-400} y={-260} r={46} c="#F28CB1" /><Donut x={410} y={-300} r={40} c="#9FD3F5" /><Donut x={-430} y={-860} r={30} c="#FFE27A" /><Donut x={430} y={-900} r={34} c="#7B4A2E" />
      </>
    ),
  },
  // Minggu feed: les privat online dari luar Jogja.
  lesOnline: {
    vb: VB,
    node: (
      <>
        <Room top={-1000} win={false} shelfX={-640} clock={[560, -850]} time={[16, 0]} wall="#F6EBDD" />
        {at(-300, 210, "sd-zahra", { expr: "senyum", ...base, elbows: [[-150, -560], [150, -570]], handA: [-40, -528], handB: [150, -840], gaze: [1, 0.2], turn: 0.4, head: { tilt: 5, dy: 4 } })}
        <Desk y={-330} />
        <OpenBook x={-260} y={-322} />
        <Laptop x={250} y={-318} />
        <PencilCup x={-560} y={-318} />
      </>
    ),
  },
};

mkdirSync("out-w2", { recursive: true });
for (const [name, sc] of Object.entries(SCENES)) {
  writeFileSync(`out-w2/scene-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sc.vb}">${renderToStaticMarkup(<g>{sc.node}</g>)}</svg>`);
}
console.log("scenes", Object.keys(SCENES).length);
