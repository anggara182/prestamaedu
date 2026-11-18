// v5 style re-render of render-v3-lineup.tsx (same poses/framing, rig FigureV5)
// Full-body lineup for the gaya-belajar cover (v3): one kid per learning style, with soft floor shadow.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./FigureV5";
import { look } from "./cast";
import { POSES, Block } from "./poses2";
const VB = "-330 -1240 660 1300";
const sh = (y: number, rx = 150) => <ellipse cx="0" cy={y} rx={rx} ry="22" fill="#5A2400" opacity="0.18" />;
const items: [string, string, Rig, number][] = [
  ["lineup-tari", "sd-tari", POSES.mindmap34, 8],
  ["lineup-aisyah", "sd-aisyah", POSES.listen34, 8],
  ["lineup-bayu", "sd-bayu", { ...POSES.blockJump, footA: [-58, -46], footB: [62, -22], inHandA: <Block c="#1F7FC4" /> }, 26],
];
mkdirSync("out-v5a", { recursive: true });
for (const [n, id, rig, y] of items)
  writeFileSync(`out-v5a/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB}">${renderToStaticMarkup(<g>{sh(y, y > 20 ? 120 : 150)}<Figure look={look(id)} rig={rig} /></g>)}</svg>`);
console.log("lineup", items.length);
