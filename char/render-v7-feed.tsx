// Aset figur post feed (Minggu 3+) dari video/src/rigv7/figs.tsx -> out-v7feed/*.svg (lalu gradasi.py --grain).
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { FIGS, drawFig } from "../video/src/rigv7/figs";
mkdirSync("out-v7feed", { recursive: true });
for (const [n, d] of Object.entries(FIGS)) writeFileSync(`out-v7feed/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${d.vb}">${renderToStaticMarkup(<g>{drawFig(n, null)}</g>)}</svg>`);
console.log("feed figs", Object.keys(FIGS).length);
