// v7 · hook Reels Bahas Soal #2 (19 Nov 2026, adrian: "gedein / medium close up, kasih objek, set partial biar ga white space").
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
const rig: Rig = { ...POSES.cheeks, expr: "kaget", gaze: [0.15, -0.35], head: { tilt: 6 } };
const FG = (
  <g>
    <g transform={`translate(0 ${FIG_Y})`}><Figure look={look("sd-zahra")} rig={rig} /></g>
    <TopDesk />
    <BookStack x={-318} y={DESK_Y + 78} />
    <PencilCup x={306} y={DESK_Y + 84} />
    <Sheet />
    <g transform={`translate(146 ${DESK_Y + 88}) rotate(-70)`}><Pencil c="#1F7FC4" /></g>
  </g>
);
// Set diberi rona oranye di dalam SVG (multiply dengan oranye brand) supaya latar hook tetap oranye; di video tinggal di-blur.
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
const VB_FG = "-360 -820 720 540"; // 1080 x 810 px: kepala mulai ~y 1140 di layar
const VB_SET = "-360 -1580 720 1300"; // latar penuh setinggi layar (1920 px), koordinat sama
mkdirSync("out-v7", { recursive: true });
const svg = (vb: string, n: React.ReactNode) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${renderToStaticMarkup(<g>{n}</g>)}</svg>`;
writeFileSync("out-v7/hook02-fg.svg", svg(VB_FG, FG));
writeFileSync("out-v7/hook02-set.svg", svg(VB_SET, SET));
console.log("hook02 2");
