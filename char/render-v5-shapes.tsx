// Karakter v5: one character (Nisa) in 5 shape variants (head size, proportions, limb weight, face silhouette).
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, V5, kidFrame, FaceShape } from "./FigureV5";
import { look } from "./cast";

export const SHAPES: { key: string; name: string; note: string; s: { head: number; leg: number; torso: number; limb: number; face: FaceShape; sh: number } }[] = [
  { key: "telur", name: "Telur · standar", note: "Kepala telur dengan dagu, proporsi 1:4. Seimbang untuk SD dan SMP.", s: { head: 1, leg: 1, torso: 1, limb: 1, face: "telur", sh: 1 } },
  { key: "bulat", name: "Bulat imut", note: "Kepala besar dan bulat, badan pendek, tangan-kaki lebih tebal. Paling menggemaskan untuk anak SD.", s: { head: 1.32, leg: 0.8, torso: 0.88, limb: 1.2, face: "bulat", sh: 0.94 } },
  { key: "ramping", name: "Ramping remaja", note: "Kepala lebih kecil, wajah oval, kaki panjang. Terasa lebih dewasa, cocok untuk SMP.", s: { head: 0.86, leg: 1.26, torso: 1.08, limb: 0.82, face: "oval", sh: 0.96 } },
  { key: "kotak", name: "Kotak lembut", note: "Kepala kotak bersudut bulat, badan kokoh. Kesan mainan yang rapi dan modern.", s: { head: 1.1, leg: 0.94, torso: 1, limb: 1.24, face: "kotak", sh: 1.14 } },
  { key: "tembam", name: "Pipi tembam", note: "Dahi lebih kecil, pipi melebar ke bawah. Wajah anak yang lembut dan hangat.", s: { head: 1.2, leg: 0.9, torso: 0.94, limb: 1.04, face: "tembam", sh: 1 } },
];
const SmallBook = () => (
  <g transform="rotate(-8) translate(-10 6)">
    <rect x="-46" y="-58" width="92" height="116" rx="8" fill="#1F7FC4" />
    <rect x="-46" y="-58" width="14" height="116" rx="5" fill="#17649C" />
    <rect x="-22" y="-36" width="54" height="24" rx="5" fill="#FFF8EC" />
  </g>
);
const svg = (inner: React.ReactNode) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350">${renderToStaticMarkup(<g>{inner}</g>)}</svg>`;
mkdirSync("out-v5", { recursive: true });
const nisa = look("sd-nisa");
for (const sp of SHAPES) {
  V5.shape = { ...sp.s };
  const fr = kidFrame();
  const headR = 154 * 1.1 * sp.s.head;
  const head = (cx: number, cy: number, r: number, expr: "senyum" | "nyengir", turn: number, k: number) => {
    const sc = (0.76 * r) / headR;
    return (
      <g transform={`translate(${cx} ${cy})`}>
        <circle r={r} fill="#F6E6D6" />
        <clipPath id={`c${k}`}><circle r={r} /></clipPath>
        <g clipPath={`url(#c${k})`}>
          <g transform={`scale(${sc}) translate(0 ${-fr.headY + 34})`}>
            <Figure look={nisa} rig={{ expr, turn, head: { tilt: turn * 14 }, footA: [-48, 0], footB: [48, 0], handA: [-150, fr.hipY + 64], handB: [150, fr.hipY + 64] }} />
          </g>
        </g>
      </g>
    );
  };
  writeFileSync(
    `out-v5/bentuk-${sp.key}.svg`,
    svg(
      <>
        <rect width="1080" height="1350" fill="#FBF8F3" />
        <g transform="translate(330 1285) scale(0.92)">
          <ellipse cx="0" cy="6" rx="170" ry="22" fill="#000" opacity="0.08" />
          <Figure look={nisa} rig={{ expr: "senyum", footA: [-62, 0], footB: [40, -4], lean: 3, turn: 0.3, head: { tilt: 6, dx: 6 }, handA: [-118, fr.hipY - 40], inHandA: <SmallBook />, handB: [250, fr.shY - 200] }} />
        </g>
        {head(830, 520, 175, "senyum", 0.15, 1)}
        {head(830, 960, 175, "nyengir", -0.45, 2)}
      </>,
    ),
  );
}
V5.shape = { head: 1, leg: 1, torso: 1, limb: 1, face: "telur", sh: 1 };
console.log("shapes", SHAPES.length);
