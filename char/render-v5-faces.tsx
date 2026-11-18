// Close-up face sheet for hijab characters (v5) + one non-hijab reference
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "node:fs";
import { Figure } from "./FigureV5";
import { look } from "./cast";
const base = { footA: [-48, 0] as [number, number], footB: [48, 0] as [number, number] };
const IDS: [string, number][] = [["sd-aisyah", 0.2], ["smp-salma", -0.2], ["sd-zahra", 0], ["tentor-laila", 0.25], ["tentor-dinda", -0.2], ["sd-nisa", 0.2]];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 380">${renderToStaticMarkup(
  <g>
    <rect width="1800" height="380" fill="#FBF8F3" />
    {IDS.map(([id, turn], i) => {
      const adult = id.startsWith("tentor");
      const teen = id.startsWith("smp");
      return (
        <g key={id} transform={`translate(${150 + i * 300} 190)`}>
          <circle r="150" fill="#F6E6D6" />
          <clipPath id={`f${i}`}><circle r="150" /></clipPath>
          <g clipPath={`url(#f${i})`}>
            <g transform={`scale(${adult ? 0.82 : 0.72}) translate(0 ${adult ? 930 : teen ? 960 : 905})`}>
              <Figure look={look(id)} rig={{ ...base, expr: "senyum", turn, head: { tilt: turn * 12 }, handA: [-150, adult ? -400 : -356], handB: [150, adult ? -400 : -356] }} />
            </g>
          </g>
        </g>
      );
    })}
  </g>,
)}</svg>`;
writeFileSync("out-v5/faces.svg", svg);
