// v5 style re-render of render-v3-extra.tsx (same poses/framing, rig FigureV5)
// v3 extra foregrounds: Sekar hugging a book (P03), and the P09 pair (tentor arriving with tote bag, kid with tablet).
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./FigureV5";
import { look } from "./cast";
import { ToteBag } from "./sets";
import { POSES, ADULT, Book, base2 } from "./poses2";
type P = [number, number];
const Tablet: React.FC = () => (
  <g>
    <rect x="-150" y="-104" width="300" height="208" rx="22" fill="#1D1D1F" />
    <rect x="-136" y="-90" width="272" height="180" rx="12" fill="#DCEEFB" />
    <circle cx="0" cy="-14" r="34" fill="#1F7FC4" /><circle cx="0" cy="-12" r="22" fill="#E7B48A" />
    <path d="M-52 62 Q0 10 52 62Z" fill="#1F7FC4" />
    <rect x="-118" y="-78" width="54" height="10" rx="5" fill="#F39A1E" />
  </g>
);
const svg = (vb: string, n: React.ReactNode) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${renderToStaticMarkup(<g>{n}</g>)}</svg>`;
const sh = (rx = 150) => <ellipse cx="0" cy="8" rx={rx} ry="22" fill="#04183C" opacity="0.22" />;
const ClosedBook: React.FC = () => (
  <g transform="rotate(10)">
    <rect x="-70" y="-26" width="140" height="196" rx="10" fill="#1F7FC4" />
    <rect x="58" y="-18" width="14" height="180" rx="4" fill="#FFF8EC" />
    <rect x="-70" y="-26" width="22" height="196" rx="8" fill="#17649C" />
    <rect x="-34" y="20" width="76" height="12" rx="6" fill="#F39A1E" />
  </g>
);
const SK = look("tentor-sekar");
const sekarBook: Rig = { expr: "senyum", ...base2, handA: [-62, -522], handB: [118, -528], elbows: [[-146, -455], [200, -452]] as [P, P], turn: 0.4, head: { tilt: 5, dx: 14 }, gaze: [0.7, 0.1], shoulders: [[-84, -715], [148, -719]] as [P, P],
  front: <g><g transform="translate(26 -596) rotate(-6) scale(.95)"><Book /></g><circle cx="-62" cy="-522" r="22" fill={SK.skin as string} /><circle cx="118" cy="-528" r="22" fill={SK.skinShade as string} /></g> };
const tentorArrive: Rig = { ...ADULT.wave34, handA: [-150, -420], inHandA: <g transform="translate(-10 0)"><ToteBag /></g> };
const kidTablet: Rig = { ...POSES.book34, handA: [-70, -560], handB: [100, -560], front: <g transform="translate(18 -560) rotate(-4) scale(.9)"><Tablet /></g>, gaze: [0.3, 0.7] };
mkdirSync("out-v5a", { recursive: true });
writeFileSync("out-v5a/fg-sekar-buku.svg", svg("-330 -1100 760 800", <Figure look={look("tentor-sekar")} rig={sekarBook} />));
writeFileSync("out-v5a/full-tentor-datang.svg", svg("-360 -1290 760 1340", <>{sh(170)}<Figure look={look("tentor-laila")} rig={tentorArrive} /></>));
writeFileSync("out-v5a/full-anak-tablet.svg", svg("-330 -1240 660 1300", <>{sh(150)}<Figure look={look("smp-salma")} rig={kidTablet} /></>));
console.log("extra 3");
