// Hijab check sheet (v5): Aisyah, Salma, Zahra, Kak Laila, Kak Dinda, Bunda Hana — close-up + full
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure } from "./FigureV5";
import { look } from "./cast";
const base = { footA: [-48, 0] as [number, number], footB: [48, 0] as [number, number] };
const IDS = ["sd-aisyah", "smp-salma", "sd-zahra", "tentor-laila", "tentor-dinda", "ortu-bunda"];
mkdirSync("out-v5", { recursive: true });
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 1300">${renderToStaticMarkup(
  <g>
    <rect width="1800" height="1300" fill="#FBF8F3" />
    {IDS.map((id, i) => {
      const adult = !id.startsWith("sd") && !id.startsWith("smp");
      return (
        <g key={id}>
          <g transform={`translate(${150 + i * 300} 300) scale(${adult ? 0.95 : 0.82}) translate(0 ${adult ? 900 : 880})`}>
            <Figure look={look(id)} rig={{ ...base, expr: "senyum", turn: 0.2, handA: [-150, adult ? -400 : -356], handB: [150, adult ? -400 : -356] }} />
          </g>
          <g transform={`translate(${150 + i * 300} 1260) scale(${adult ? 0.5 : 0.56})`}>
            <Figure look={look(id)} rig={{ ...base, expr: "senyum", turn: -0.2, handA: [-150, adult ? -400 : -356], handB: [adult ? 250 : 215, adult ? -980 : -930] }} />
          </g>
        </g>
      );
    })}
  </g>,
)}</svg>`;
writeFileSync("out-v5/hijab-check.svg", svg);
