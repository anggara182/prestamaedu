// v7: panel cerita BAHAS SOAL #2 (Dika merawat cabai) dengan rig FigureV7; gradasi + grain lewat gradasi.py.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Look, Rig } from "./FigureV7";
import { shade } from "../video/src/rigv7/gradasi";

const DIKA: Look = {
  kind: "girl", boy: true, casual: true, hair: "#1A1412",
  skin: "#CC946A", skinLight: "#DFAC84", skinShade: "#AF784F",
  shirt: "#2EB872", shirtShade: "#1F8F55", bottom: "#3B4A5E", bottomShade: "#2C3848",
};

/* ---------- set ---------- */
const VB = "-700 -1130 1400 1170"; // wide panel, ground at y=0
const Yard: React.FC<{ sun?: boolean }> = ({ sun }) => (
  <g>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D7ECFA" /><stop offset="1" stopColor="#F4FAFE" /></linearGradient>
    </defs>
    <rect x="-700" y="-1130" width="1400" height="1170" fill="url(#sky)" />
    {sun ? <g><circle cx="470" cy="-930" r="90" fill="#FFD66B" /><circle cx="470" cy="-930" r="130" fill="#FFD66B" opacity="0.25" /></g> : null}
    <g fill="#FFFFFF" opacity="0.9"><ellipse cx="-420" cy="-960" rx="120" ry="38" /><ellipse cx="-350" cy="-985" rx="80" ry="40" /></g>
    {/* fence */}
    {Array.from({ length: 15 }).map((_, i) => (
      <path key={i} d={`M${-700 + i * 100} -40 L${-700 + i * 100} -560 L${-650 + i * 100} -600 L${-600 + i * 100} -560 L${-600 + i * 100} -40Z`} fill="#F3E6D3" stroke="#E2CFB4" strokeWidth="6" />
    ))}
    <rect x="-700" y="-470" width="1400" height="26" fill="#E2CFB4" />
    <rect x="-700" y="-170" width="1400" height="26" fill="#E2CFB4" />
    {/* ground */}
    <rect x="-700" y="-50" width="1400" height="100" fill="#9BD27A" />
    <rect x="-700" y="-50" width="1400" height="16" fill="#B6E098" />
  </g>
);

const Stand: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x="-150" y="-230" width="300" height="34" rx="8" fill="#B07A4A" />
    <rect x="-150" y="-230" width="300" height="10" rx="5" fill="#C99566" />
    <rect x="-130" y="-200" width="26" height="200" fill="#94623A" />
    <rect x="104" y="-200" width="26" height="200" fill="#94623A" />
    <ellipse cx="0" cy="4" rx="170" ry="14" fill="#000" opacity="0.1" />
  </g>
);

const Leaf: React.FC<{ x: number; y: number; r: number; s?: number; c?: string }> = ({ x, y, r, s = 1, c = "#2E9E57" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 Q36 -28 84 0 Q36 28 0 0Z" fill={c} />
    <path d="M4 0 L76 0" stroke="#1F7A41" strokeWidth="3" opacity={c === "#2E9E57" ? 0.6 : 0.3} />
  </g>
);
const Chili: React.FC<{ x: number; y: number; r: number; s?: number; c?: string }> = ({ x, y, r, s = 1, c = "#E23B2E" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 Q10 40 -4 86 Q-8 96 -14 86 Q-12 44 -8 2Z" fill={c} />
    <path d="M-3 8 Q4 40 -4 70" stroke="#fff" strokeWidth="3" opacity="0.35" fill="none" />
    <path d="M-10 0 Q-4 -12 4 -2" stroke="#2E7D46" strokeWidth="6" fill="none" strokeLinecap="round" />
  </g>
);

/** Chili plant in a pot standing on the stand (pot base at y=-230). */
const Plant: React.FC<{ x: number; lush?: boolean; yellow?: boolean }> = ({ x, lush, yellow }) => {
  const H = lush ? 560 : 400;
  const leaves: [number, number, number][] = lush
    ? [[0, -420, -150], [0, -420, -30], [0, -520, -160], [0, -520, -20], [0, -620, -140], [0, -620, -40], [0, -720, -120], [0, -720, -60], [-30, -470, 170], [30, -470, 10], [-20, -580, 190], [20, -680, 0], [0, -780, -95]]
    : [[0, -420, -150], [0, -420, -30], [0, -510, -160], [0, -510, -20], [0, -590, -130], [0, -590, -50], [0, -640, -95]];
  const chilies: [number, number, number][] = lush
    ? [[-70, -470, 20], [60, -460, -15], [-110, -560, 25], [95, -570, -20], [-60, -650, 15], [70, -660, -10], [-20, -500, 5], [20, -600, -5], [-140, -480, 30], [130, -490, -25]]
    : [];
  return (
    <g transform={`translate(${x} 0)`}>
      {/* stem + branches */}
      <path d={`M0 -380 Q-6 ${-380 - H / 2} 0 ${-380 - H + 140}`} stroke="#2E7D46" strokeWidth="14" fill="none" strokeLinecap="round" />
      {leaves.map(([lx, ly, r], i) => <Leaf key={i} x={lx} y={ly} r={r} s={lush ? 1.15 : 1} />)}
      {yellow ? <g><Leaf x={-14} y={-470} r={165} s={1.5} c="#E7C43C" /><Leaf x={-150} y={-236} r={-170} s={0.8} c="#E7C43C" /></g> : null}
      {chilies.map(([cx, cy, r], i) => <Chili key={i} x={cx} y={cy} r={r} s={1.1} c={i % 4 === 3 ? "#F0802C" : "#E23B2E"} />)}
      {/* pot */}
      <path d="M-95 -380 L95 -380 L75 -230 L-75 -230Z" fill="#D9774A" />
      <rect x="-105" y="-400" width="210" height="34" rx="10" fill="#E88A5C" />
      <path d="M40 -380 L95 -380 L75 -230 L48 -230Z" fill="#B95E36" opacity="0.6" />
      <ellipse cx="0" cy="-392" rx="88" ry="10" fill="#6B4A32" />
    </g>
  );
};

/* ---------- hand props ---------- */
const Can: React.FC = () => (
  <g transform="rotate(-18)">
    <rect x="-70" y="-60" width="130" height="100" rx="22" fill="#1F7FC4" />
    <rect x="-70" y="-60" width="130" height="24" rx="12" fill="#4FA3DD" />
    <path d="M58 -20 L170 -78" stroke="#1F7FC4" strokeWidth="18" strokeLinecap="round" />
    <ellipse cx="174" cy="-80" rx="20" ry="12" fill="#17649C" transform="rotate(-28 174 -80)" />
    <path d="M-60 -60 Q-10 -130 50 -60" stroke="#17649C" strokeWidth="14" fill="none" />
  </g>
);
const Drops: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g fill="#6FC3F2">
    {[[0, 0], [30, 50], [-20, 70], [14, 120], [44, 150], [-10, 170]].map(([dx, dy], i) => (
      <path key={i} d={`M${x + dx} ${y + dy} q8 14 0 22 q-8 -8 0 -22Z`} />
    ))}
  </g>
);
const Bag: React.FC = () => (
  <g transform="rotate(35)">
    <path d="M-50 -70 L50 -70 L60 60 L-60 60Z" fill="#F6F1E4" stroke="#D9CDB8" strokeWidth="5" />
    <rect x="-40" y="-20" width="80" height="44" rx="6" fill="#2EB872" />
    <text x="0" y="10" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" fill="#fff">NPK</text>
  </g>
);
const Granules: React.FC<{ x: number; y: number; x2: number; y2: number }> = ({ x, y, x2, y2 }) => (
  <g fill="#7FD3A0">
    {Array.from({ length: 14 }).map((_, i) => {
      const k = i / 13;
      const px = x + (x2 - x) * k + Math.sin(i * 1.7) * 12;
      const py = y + (y2 - y) * k * k + Math.cos(i * 2.1) * 8;
      return <circle key={i} cx={px} cy={py} r={7} />;
    })}
  </g>
);
const Scissors: React.FC = () => (
  <g transform="rotate(-10)">
    <path d="M0 0 L90 -14 L92 -4 Z" fill="#C9D2DC" />
    <path d="M0 0 L90 14 L92 4 Z" fill="#AEB8C4" />
    <circle cx="-30" cy="-16" r="18" fill="none" stroke="#F39A1E" strokeWidth="10" />
    <circle cx="-30" cy="16" r="18" fill="none" stroke="#F39A1E" strokeWidth="10" />
    <circle cx="0" cy="0" r="6" fill="#6B6F76" />
  </g>
);

/* ---------- panels ---------- */
const base = { footA: [-48, 0] as [number, number], footB: [48, 0] as [number, number] };
const dika = (x: number, rig: Rig) => <g transform={`translate(${x} 0)`}><ellipse cx="0" cy="4" rx="140" ry="18" fill="#000" opacity="0.12" /><g dangerouslySetInnerHTML={{ __html: shade(renderToStaticMarkup(<Figure look={DIKA} rig={rig} />), "dk") }} /></g>; // gradasi hanya di tokoh; latar tetap rata

const PANELS: Record<string, React.ReactNode> = {
  // 1 · menyiram
  siram: (
    <>
      <Yard sun />
      <Stand x={250} /><Plant x={250} />
      <Drops x={250} y={-690} />
      {dika(-180, { expr: "senyum", ...base, handA: [-150, -356], handB: [210, -640], gaze: [0.8, 0.2], head: { tilt: 4 }, inHandB: <Can /> })}
    </>
  ),
  // 2 · memupuk
  pupuk: (
    <>
      <Yard />
      <Stand x={250} /><Plant x={250} />
      <Granules x={110} y={-560} x2={230} y2={-400} />
      {dika(-180, { expr: "netral", ...base, handA: [-150, -356], handB: [220, -560], gaze: [0.8, 0.5], head: { tilt: 6, dy: 6 }, inHandB: <Bag /> })}
    </>
  ),
  // 3 · memotong daun yang menguning
  potong: (
    <>
      <Yard />
      <Stand x={230} /><Plant x={230} yellow />
      {dika(-130, { expr: "netral", ...base, handA: [-150, -356], handB: [200, -455], gaze: [0.9, 0.5], head: { tilt: 8, dy: 8 }, inHandB: <Scissors /> })}
    </>
  ),
  // 4 · tumbuh subur dan berbuah lebat
  subur: (
    <>
      <Yard sun />
      <Stand x={230} /><Plant x={230} lush />
      {dika(-220, { expr: "senyum", footA: [-56, 0], footB: [56, 0], handA: [-215, -930], handB: [215, -930] })}
    </>
  ),
};

mkdirSync("out-ep02v7", { recursive: true });
for (const [name, node] of Object.entries(PANELS)) {
  writeFileSync(`out-ep02v7/panel-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB}">${renderToStaticMarkup(<g>{node}</g>)}</svg>`);
}
console.log("panels", Object.keys(PANELS).length);
