// v7 "gaya lembut" test sheets (18 Nov 2026): close-up ala referensi adrian, full body, ekspresi.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Look, Rig, Expr } from "./FigureV7";
import { look, POSES } from "./cast";

const L = (id: string, over: Partial<Look> = {}) => ({ ...look(id), ...over }) as Look;
const adult = (l: Look) => l.kind !== "girl";
const vbBust = (l: Look) => (adult(l) ? "-240 -1095 480 480" : l.teen ? "-232 -1080 464 464" : "-230 -1090 460 460");

let n = 0;
const bust = (cx: number, cy: number, r: number, l: Look, rig: Rig, bg: string) => {
  const k = `c${n++}`;
  return (
    <g key={k}>
      <clipPath id={k}>
        <circle cx={cx} cy={cy} r={r} />
      </clipPath>
      <circle cx={cx} cy={cy} r={r} fill={bg} />
      <g clipPath={`url(#${k})`}>
        <svg x={cx - r} y={cy - r} width={2 * r} height={2 * r} viewBox={vbBust(l)}>
          <Figure look={l} rig={rig} />
        </svg>
      </g>
    </g>
  );
};
const full = (cx: number, base: number, s: number, l: Look, rig: Rig) => (
  <g key={`f${n++}`} transform={`translate(${cx} ${base}) scale(${s})`}>
    <ellipse cx="0" cy="4" rx="150" ry="22" fill="#5A3A1A" opacity="0.13" />
    <Figure look={l} rig={rig} />
  </g>
);
const sheet = (body: React.ReactNode) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350">${renderToStaticMarkup(<g>{body}</g>)}</svg>`;

const PAST = ["#E6EFF9", "#FCE9D2", "#E5F2EA", "#F7E4EC", "#ECE8F7", "#FFF0D2"];
const stand = (l: Look, expr: Expr = "senyum", extra: Partial<Rig> = {}) => ({ ...POSES.stand(adult(l)), expr, ...extra }) as Rig;

const TARI = L("sd-tari");
const DIMAS = L("sd-dimas");
const AISYAH = L("sd-aisyah");
const NISA = L("sd-nisa", { hairStyle: "kuncir" });
const FAJAR = L("smp-fajar");
const SALMA = L("smp-salma");
const DINDA = L("tentor-dinda");
const ARYA = L("tentor-arya");

mkdirSync("out-v7", { recursive: true });

// 1 · close-up (bust dalam lingkaran, seperti referensi)
const B: [Look, Partial<Rig>][] = [
  [TARI, { gaze: [0.2, 0] }],
  [DIMAS, { gaze: [-0.2, 0] }],
  [AISYAH, {}],
  [FAJAR, { turn: 0.25, gaze: [0.3, 0] }],
  [SALMA, { turn: -0.25, gaze: [-0.3, 0] }],
  [DINDA, {}],
];
writeFileSync(
  "out-v7/kv7-closeup.svg",
  sheet(B.map(([l, x], i) => bust(205 + (i % 3) * 335, 470 + Math.floor(i / 3) * 400, 150, l, stand(l, "senyum", x), PAST[i]))),
);

// 2 · full body
const F: [Look, Rig][] = [
  [NISA, POSES.wave(false)],
  [DIMAS, POSES.stand(false)],
  [AISYAH, POSES.book(false)],
  [TARI, POSES.point(false)],
  [FAJAR, { ...POSES.stand(false), turn: 0.2 }],
  [SALMA, POSES.book(false)],
  [DINDA, POSES.wave(true)],
  [ARYA, POSES.point(true)],
];
writeFileSync(
  "out-v7/kv7-fullbody.svg",
  sheet(F.map(([l, r], i) => full(150 + (i % 4) * 255, 660 + Math.floor(i / 4) * 575, adult(l) ? 0.42 : 0.4, l, r))),
);

// 3 · ekspresi
const E: [Look, Expr][] = [
  [TARI, "senyum"], [TARI, "kaget"], [TARI, "sedih"],
  [DIMAS, "netral"], [DIMAS, "nyengir"], [DIMAS, "datar"],
  [AISYAH, "senyum"], [AISYAH, "kaget"], [AISYAH, "sedih"],
];
writeFileSync(
  "out-v7/kv7-ekspresi.svg",
  sheet(E.map(([l, ex], i) => bust(215 + (i % 3) * 325, 395 + Math.floor(i / 3) * 315, 118, l, stand(l, ex), PAST[Math.floor(i / 3) * 2]))),
);
console.log("v7 sheets 3");
