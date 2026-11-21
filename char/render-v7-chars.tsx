// v7 (gradasi + grain via gradasi.py): karakter Reels Bahas Soal #1, kulit palet cerah.
// Renders Prestama characters (rig adapted from the wni cast-bank) to standalone SVGs.
// Each pose is written in up to three framings: -full (feet), -med (waist up), -close (head & shoulders).
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Look, Rig } from "./FigureV7";

const SK = {
  terang: { skin: "#F7D6BC", skinLight: "#FCE7D6", skinShade: "#E7B898" },
  sawo: { skin: "#E3AE85", skinLight: "#EFC6A3", skinShade: "#C99068" },
  coklat: { skin: "#CC946A", skinLight: "#DFAC84", skinShade: "#AF784F" },
};
const WHITE = { shirt: "#F7F4EE", shirtShade: "#DAD3C6" };
const SD = { bottom: "#B8282C", bottomShade: "#8E1C22", tie: "#B8282C", tieShade: "#8E1C22" };
const SMP = { bottom: "#22305E", bottomShade: "#18234A", tie: "#22305E", tieShade: "#18234A" };

export const LOOKS: Record<string, Look> = {
  sdGirl: { kind: "girl", hair: "#1E1513", ...SK.sawo, ...WHITE, ...SD },
  sdBoy: { kind: "girl", boy: true, hair: "#1A1412", ...SK.coklat, ...WHITE, ...SD },
  sdHijab: {
    kind: "girl", hair: "#1E1513", hijab: "#FBFAF6", hijabShade: "#DCD6CA", hijabAccent: "#CFC8BA", hijabStyle: "bergo",
    longSleeve: true, longSkirt: true, ...SK.terang, ...WHITE, ...SD,
  },
  smpBoy: { kind: "girl", boy: true, longPants: true, hair: "#1A1412", ...SK.sawo, ...WHITE, ...SMP },
  tutor: {
    kind: "woman", ...SK.terang, hair: "#1E1513", hijab: "#1F7FC4", hijabShade: "#17649C", hijabStyle: "pashmina",
    top: "kemeja", longSleeve: true, shirt: "#F7F4EE", shirtShade: "#DAD3C6", bottom: "#3B4A5E", bottomShade: "#2C3848",
  },
};

/* ---------- props ---------- */
const Book: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x="-120" y="-90" width="240" height="170" rx="10" fill="#1F7FC4" />
    <rect x="-120" y="-90" width="120" height="170" rx="10" fill="#17649C" />
    <rect x="-108" y="-80" width="104" height="150" rx="6" fill="#FFF8EC" />
    <rect x="4" y="-80" width="104" height="150" rx="6" fill="#FFFDF7" />
    {[0, 1, 2, 3].map((k) => <rect key={k} x="18" y={-60 + k * 30} width={k === 3 ? 50 : 76} height="8" rx="4" fill="#D9CDB8" />)}
    {[0, 1, 2, 3].map((k) => <rect key={"l" + k} x="-94" y={-60 + k * 30} width={k === 2 ? 46 : 76} height="8" rx="4" fill="#D9CDB8" />)}
  </g>
);
// A mind-map card (visual learner)
const MindMap: React.FC = () => (
  <g>
    <rect x="-150" y="-110" width="300" height="210" rx="16" fill="#FFFDF7" />
    <rect x="-150" y="-110" width="300" height="210" rx="16" fill="none" stroke="#E6DCCB" strokeWidth="4" />
    <path d="M0 -6 L-88 -62 M0 -6 L92 -58 M0 -6 L-92 54 M0 -6 L88 58" stroke="#B9AE9C" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="0" cy="-6" rx="46" ry="28" fill="#F39A1E" />
    <circle cx="-92" cy="-62" r="22" fill="#1F7FC4" />
    <circle cx="94" cy="-58" r="22" fill="#2EB872" />
    <circle cx="-94" cy="56" r="22" fill="#E9524A" />
    <circle cx="90" cy="60" r="22" fill="#8D6CE0" />
  </g>
);
// Toy blocks (kinesthetic learner)
const Blocks: React.FC = () => (
  <g>
    <rect x="-110" y="-30" width="96" height="96" rx="10" fill="#1F7FC4" />
    <rect x="-110" y="-30" width="96" height="22" rx="10" fill="#4FA3DD" />
    <rect x="-4" y="-30" width="96" height="96" rx="10" fill="#F39A1E" />
    <rect x="-4" y="-30" width="96" height="22" rx="10" fill="#F8B95A" />
    <rect x="-60" y="-128" width="96" height="96" rx="10" fill="#2EB872" />
    <rect x="-60" y="-128" width="96" height="22" rx="10" fill="#5CCF92" />
  </g>
);
const Pencil: React.FC = () => (
  <g transform="rotate(-30)">
    <rect x="-9" y="-120" width="18" height="120" rx="3" fill="#F39A1E" />
    <rect x="-9" y="-136" width="18" height="18" rx="3" fill="#FF8FA3" />
    <path d="M-9 0 L9 0 L0 26Z" fill="#F6D2A8" />
    <path d="M-3 17 L3 17 L0 26Z" fill="#333" />
  </g>
);
const Headphones: React.FC = () => (
  <g transform="translate(0 -872)">
    <path d="M-118 10 Q-122 -150 0 -158 Q122 -150 118 10" stroke="#1F7FC4" strokeWidth="18" fill="none" strokeLinecap="round" />
    <rect x="-140" y="-20" width="40" height="72" rx="18" fill="#1F7FC4" />
    <rect x="100" y="-20" width="40" height="72" rx="18" fill="#17649C" />
  </g>
);

/* ---------- poses ---------- */
const base = { footA: [-48, 0] as [number, number], footB: [48, 0] as [number, number] };
const POSES: Record<string, Rig> = {
  wave: { expr: "senyum", ...base, handA: [-150, -356], handB: [215, -930], head: { tilt: 4 } },
  point: { expr: "senyum", ...base, handA: [-150, -356], handB: [330, -800], head: { tilt: 3, dx: 6 }, gaze: [0.6, -0.2] },
  think: { expr: "netral", ...base, handA: [-60, -560], handB: [36, -770], head: { tilt: -6 }, gaze: [-0.6, -0.6] },
  listen: { expr: "netral", ...base, handA: [-150, -356], handB: [128, -860], head: { tilt: 8 }, gaze: [-0.4, 0] },
  book: {
    expr: "senyum", ...base, handA: [-70, -520], handB: [70, -520], head: { tilt: -3, dy: 6 }, gaze: [0, 0.6],
    front: <g transform="translate(0 -500)"><Book /></g>,
  },
  mindmap: {
    expr: "senyum", ...base, handA: [-120, -560], handB: [120, -560], gaze: [0, 0.2],
    front: <g transform="translate(0 -560)"><MindMap /></g>,
  },
  blocks: {
    expr: "senyum", ...base, handA: [-100, -540], handB: [96, -540], head: { tilt: 4 }, gaze: [0, 0.5],
    front: <g transform="translate(0 -540)"><Blocks /></g>,
  },
  cheer: { expr: "senyum", footA: [-56, 0], footB: [56, 0], handA: [-215, -930], handB: [215, -930] },
  stand: { expr: "netral", ...base, handA: [-150, -356], handB: [150, -356] },
  headphones: { expr: "senyum", ...base, handA: [-112, -870], handB: [112, -870], head: { tilt: -4 }, front: <Headphones /> },
};

const Shadow = () => <ellipse cx="0" cy="4" rx="150" ry="20" fill="#000" opacity="0.12" />;
const FRAMES = {
  full: "-340 -1170 680 1190",
  med: "-330 -1130 660 760",
  close: "-250 -1090 500 520",
};
const svg = (inner: React.ReactNode, vb: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${renderToStaticMarkup(<g>{inner}</g>)}</svg>`;

mkdirSync("out-v7chars", { recursive: true });
const combos: [string, string, (keyof typeof FRAMES)[]][] = [
  ["sdGirl", "wave", ["full", "med"]],
  ["sdGirl", "think", ["med", "close"]],
  ["sdGirl", "mindmap", ["med"]],
  ["sdGirl", "book", ["full", "med"]],
  ["sdGirl", "cheer", ["full", "med"]],
  ["sdBoy", "point", ["full", "med"]],
  ["sdBoy", "think", ["med", "close"]],
  ["sdBoy", "blocks", ["med", "full"]],
  ["sdBoy", "cheer", ["full", "med"]],
  ["sdHijab", "listen", ["med", "close"]],
  ["sdHijab", "headphones", ["med", "close"]],
  ["sdHijab", "book", ["full", "med"]],
  ["smpBoy", "book", ["full", "med"]],
  ["smpBoy", "point", ["med"]],
  ["tutor", "point", ["full", "med"]],
  ["tutor", "wave", ["full", "med"]],
  ["tutor", "stand", ["full", "med"]],
];
let n = 0;
for (const [l, p, frames] of combos) {
  for (const f of frames) {
    const inner = <>{f === "full" ? <Shadow /> : null}<Figure look={LOOKS[l]} rig={POSES[p]} /></>;
    const name = `${l.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}-${p}-${f}`;
    writeFileSync(`out-v7chars/${name}.svg`, svg(inner, FRAMES[f]));
    n++;
  }
}

/* ---------- scene: les privat di rumah (tutor + student at a desk) ---------- */
const Desk: React.FC = () => (
  <g>
    <rect x="-760" y="-430" width="1520" height="430" fill="#E8C9A0" />
    <rect x="-760" y="-430" width="1520" height="40" fill="#F2DCBD" />
    <rect x="-760" y="-390" width="1520" height="12" fill="#D2AE82" />
    <g transform="translate(-10 -470) scale(0.85)"><Book /></g>
    <g transform="translate(330 -430)">
      <rect x="-40" y="-110" width="80" height="110" rx="12" fill="#1F7FC4" />
      <rect x="-40" y="-110" width="80" height="20" rx="10" fill="#4FA3DD" />
      <rect x="-24" y="-170" width="12" height="80" rx="4" fill="#F39A1E" transform="rotate(-8)" />
      <rect x="4" y="-176" width="12" height="86" rx="4" fill="#2EB872" transform="rotate(6)" />
    </g>
  </g>
);
const tutorDesk: Rig = {
  expr: "senyum", footA: [-48, 0], footB: [48, 0], handA: [-140, -560], handB: [190, -575], gaze: [0.6, 0.4], head: { tilt: 5 },
};
const kidDesk: Rig = {
  expr: "senyum", footA: [-48, 0], footB: [48, 0], handA: [-130, -520], handB: [70, -505], gaze: [-0.5, 0.5], head: { tilt: -4, dy: 6 },
  inHandA: <Pencil />,
};
const scene = (
  <>
    <g transform="translate(-250 130)"><Figure look={LOOKS.tutor} rig={tutorDesk} /></g>
    <g transform="translate(220 70)"><Figure look={LOOKS.sdGirl} rig={kidDesk} /></g>
    <Desk />
  </>
);
writeFileSync("out-v7chars/scene-desk.svg", svg(scene, "-560 -1090 1120 1090"));
writeFileSync("out-v7chars/scene-desk-wide.svg", svg(scene, "-680 -1000 1360 720"));
console.log(`wrote ${n + 2} svgs`);
