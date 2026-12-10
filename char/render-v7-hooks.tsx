// v7 · hook Reels Minggu 3+ (pola sama dengan render-v7-hook02.tsx). Dulu: hook Reels Bahas Soal #2 (19 Nov 2026, adrian: "gedein / medium close up, kasih objek, set partial biar ga white space").
// Zahra medium close-up di balik meja + lembar soal TKA, pensil, buku, cangkir pensil. Set kamar parsial (rak + jendela) terpisah
// untuk di-blur di video. Skala tampil 1,5 px/unit (lebar 720 unit = 1080 px).
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./FigureV7";
import { look } from "./cast";
import { POSES } from "./poses2";
import { Room, BookStack, PencilCup, Pencil } from "./sets";

const FIG_Y = 260; // figure translated down: head top ~ -789, eyes ~ -608
const DESK_Y = -420;
// Meja dilihat setinggi mata: permukaan atas (dalam) + tepi depan, supaya barang benar-benar terletak di atasnya.
const TopDesk = () => (
  <g>
    <rect x="-680" y={DESK_Y} width="1360" height="128" fill="#DDB083" />
    <rect x="-680" y={DESK_Y + 128} width="1360" height="22" fill="#B07A4A" />
    <rect x="-680" y={DESK_Y + 150} width="1360" height="300" fill="#C99566" />
  </g>
);
// Lembar soal TKA tergeletak di meja (perspektif), kalimat pertama distabilo.
const Sheet = () => (
  <g transform={`translate(-20 ${DESK_Y + 22}) rotate(-3)`}>
    <path d="M-150 0 L150 0 L176 92 L-176 92Z" fill="#FFFFFF" />
    <path d="M-150 0 L150 0 L152 7 L-152 7Z" fill="#EDE6D8" />
    <rect x="-118" y="16" width="70" height="12" rx="6" fill="#1F7FC4" />
    <rect x="-124" y="40" width="200" height="12" rx="6" fill="#FFD27A" />
    <rect x="-128" y="62" width="240" height="10" rx="5" fill="#E2DCCF" />
    <rect x="-132" y="80" width="190" height="10" rx="5" fill="#E2DCCF" />
  </g>
);
// Buku terbuka tergeletak di meja (perspektif).
const OpenBookFlat = () => (
  <g transform={`translate(-10 ${DESK_Y + 24}) rotate(-2)`}>
    <path d="M-190 6 L0 18 L190 6 L210 96 L0 110 L-210 96Z" fill="#E6DCC8" />
    <path d="M-186 0 Q-90 -14 0 12 L0 104 Q-96 82 -204 92Z" fill="#FFFDF7" />
    <path d="M186 0 Q90 -14 0 12 L0 104 Q96 82 204 92Z" fill="#FFFFFF" />
    {[0, 1, 2].map((k) => <rect key={k} x={-170 + k * 4} y={28 + k * 20} width="140" height="8" rx="4" fill="#D9CDB8" />)}
    {[0, 1, 2].map((k) => <rect key={"r" + k} x={30} y={28 + k * 20} width="140" height="8" rx="4" fill="#D9CDB8" />)}
  </g>
);
const Paper11 = () => (
  <g transform={`translate(-30 ${DESK_Y + 22}) rotate(-3)`}>
    <path d="M-150 0 L150 0 L176 92 L-176 92Z" fill="#FFFFFF" />
    <text x="0" y="66" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="54" fill="#0F4E86">11 × 23 = ?</text>
  </g>
);
const Lamp = () => (
  <g transform={`translate(-300 ${DESK_Y + 70})`}>
    <ellipse cx="0" cy="0" rx="58" ry="14" fill="#0F4E86" />
    <path d="M0 -6 L18 -170 L-60 -260" stroke="#1F7FC4" strokeWidth="14" fill="none" strokeLinecap="round" />
    <path d="M-60 -260 L-150 -230 L-96 -300Z" fill="#1F7FC4" />
  </g>
);
const SET = (
  <g>
    <defs>
      <filter id="tintO" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#F39A1E" result="o" />
        <feBlend in="SourceGraphic" in2="o" mode="multiply" result="m" />
        <feComposite in="m" in2="SourceGraphic" operator="in" />
      </filter>
    </defs>
    <g filter="url(#tintO)"><Room top={-1700} wall="#F6EBDD" shelfX={-560} clock={0 as unknown as [number, number]} /></g>
  </g>
);
const fig = (id: string, rig: Rig) => <g transform={`translate(0 ${FIG_Y})`}><Figure look={look(id)} rig={rig} /></g>;
const HOOKS: Record<string, React.ReactNode> = {
  // Tips Ngajar #2: Dika bosan membaca (bukan malas), buku terbuka, lampu.
  tn02: <g>{fig("sd-bayu", { expr: "datar", footA: [-48, 0], footB: [48, 0], handA: [-140, -560], handB: [140, -560], elbows: [[-190, -520], [190, -520]], head: { tilt: 12, dy: 22 }, gaze: [0, 0.8] })}<TopDesk /><Lamp /><OpenBookFlat /><PencilCup x={306} y={DESK_Y + 84} /></g>,
  // Bahas Soal #4: Bima kaget dengan kata sulit, lembar soal.
  bs04: <g>{fig("sd-dimas", { ...POSES.cheeks, gaze: [0.1, -0.3], head: { tilt: 6 } })}<TopDesk /><BookStack x={-318} y={DESK_Y + 78} /><Sheet /><g transform={`translate(146 ${DESK_Y + 88}) rotate(-70)`}><Pencil c="#1F7FC4" /></g></g>,
  // Trik Kilat #2: Tari bersemangat, kertas 11 × 23.
  tk02: <g>{fig("sd-tari", { expr: "senyum", footA: [-48, 0], footB: [48, 0], handA: [-215, -930], handB: [215, -930], head: { tilt: -4 }, gaze: [0, 0.2] })}<TopDesk /><BookStack x={-318} y={DESK_Y + 78} /><Paper11 /><PencilCup x={306} y={DESK_Y + 84} /></g>,
};
const VB_FG = "-360 -820 720 540";
const VB_SET = "-360 -1580 720 1300";
mkdirSync("out-v7", { recursive: true });
const svg = (vb: string, n: React.ReactNode) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${renderToStaticMarkup(<g>{n}</g>)}</svg>`;
for (const [k, n] of Object.entries(HOOKS)) writeFileSync(`out-v7/hook-${k}-fg.svg`, svg(VB_FG, n));
writeFileSync("out-v7/hook-set.svg", svg(VB_SET, SET));
console.log("hooks", Object.keys(HOOKS).length);
