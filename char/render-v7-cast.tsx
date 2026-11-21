// Prestama cast: 20 stock characters (tentor, murid SD/SMP, orang tua) x 6 poses x med/full, plus group sheets.
// 100% SVG from ./Figure. Hijab wearers always cover aurat (drape to chest, long sleeves, long skirt, shoes).
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Look, Rig } from "./FigureV7";

import { CAST, POSES, adultOf } from "./cast";

const FRAMES = { full: "-360 -1200 720 1230", med: "-340 -1160 680 790" };
const Shadow = () => <ellipse cx="0" cy="4" rx="150" ry="20" fill="#000" opacity="0.12" />;
const svg = (inner: React.ReactNode, vb: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${renderToStaticMarkup(<g>{inner}</g>)}</svg>`;

mkdirSync("out-v7cast", { recursive: true });
let n = 0;
for (const c of CAST) {
  for (const [p, rig] of Object.entries(POSES)) {
    for (const f of ["full", "med"] as const) {
      writeFileSync(`out-v7cast/${c.id}-${p}-${f}.svg`, svg(<>{f === "full" ? <Shadow /> : null}<Figure look={c.look} rig={rig(adultOf(c.look))} /></>, FRAMES[f]));
      n++;
    }
  }
}

/* ---------- group sheets (one render per sheet so SVG ids stay unique) ---------- */
const GROUPS: Record<string, { title: string; pose: string }> = {
  tentor: { title: "Tentor", pose: "wave" },
  sd: { title: "Murid SD", pose: "wave" },
  smp: { title: "Murid SMP", pose: "wave" },
  ortu: { title: "Orang tua", pose: "wave" },
};
for (const [g, meta] of Object.entries(GROUPS)) {
  const members = CAST.filter((c) => c.group === g);
  const CW = 620, W = members.length * CW + 80, H = 1500;
  const inner = (
    <>
      <rect x="0" y="0" width={W} height={H} fill="#FBF8F3" />
      {members.map((c, i) => (
        <g key={c.id} transform={`translate(${80 / 2 + CW * i + CW / 2} 1240)`}>
          <ellipse cx="0" cy="8" rx="170" ry="22" fill="#000" opacity="0.1" />
          <Figure look={c.look} rig={POSES[i % 2 ? "stand" : meta.pose](adultOf(c.look))} />
          <text x="0" y="110" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="700" fontSize="54" fill="#1D1D1F" letterSpacing="-1.5">{c.name}</text>
          <text x="0" y="168" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="500" fontSize="36" fill="#6B6F76">{c.role}</text>
        </g>
      ))}
    </>
  );
  writeFileSync(`out-v7cast/sheet-${g}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${renderToStaticMarkup(<g>{inner}</g>)}</svg>`);
}
console.log("cast", CAST.length, "chars,", n, "svgs + 4 sheets");
