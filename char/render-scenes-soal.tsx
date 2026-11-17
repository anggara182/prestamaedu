// Story scenes for soal cerita (wide panels shown while the soal is read out). 100% SVG; cast from ./cast, sets from ./sets.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./Figure";
import { look, base } from "./cast";
import { Porch, Donut, DonutBox } from "./sets";

const fig = (x: number, y: number, s: number, id: string, rig: Rig) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Figure look={look(id)} rig={rig} /></g>
);

/* ---------- sets ---------- */
const SchoolYard: React.FC = () => (
  <g>
    <defs><linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFE7F8" /><stop offset="1" stopColor="#F2F8FD" /></linearGradient></defs>
    <rect x="-700" y="-1100" width="1400" height="1100" fill="url(#skyS)" />
    {/* classroom block */}
    <rect x="-700" y="-860" width="1400" height="400" fill="#F6EBDD" />
    <rect x="-700" y="-884" width="1400" height="40" fill="#C0533A" />
    {[-560, -300, -40, 220, 480].map((x) => (
      <g key={x}><rect x={x} y="-800" width="170" height="140" rx="8" fill="#BFE0F5" stroke="#FFFFFF" strokeWidth="12" /><path d={`M${x + 85} -800 V-660`} stroke="#FFFFFF" strokeWidth="8" /></g>
    ))}
    <rect x="-700" y="-600" width="1400" height="130" fill="#EBDCC8" />
    {/* tree */}
    <rect x="600" y="-760" width="36" height="300" fill="#8C5A3A" />
    <circle cx="618" cy="-800" r="110" fill="#3CB56A" /><circle cx="545" cy="-740" r="74" fill="#2E9E57" />
    <rect x="-700" y="-470" width="1400" height="470" fill="#9BD27A" /><rect x="-700" y="-470" width="1400" height="14" fill="#B6E098" />
  </g>
);
const Shop: React.FC = () => (
  <g>
    <rect x="-700" y="-1100" width="1400" height="1100" fill="#FDF1E2" />
    <rect x="-40" y="-1060" width="740" height="70" fill="#F39A1E" />
    <text x="330" y="-1012" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="40" letterSpacing="6" fill="#FFFFFF">TOKO DONAT</text>
    {/* shelves with donuts */}
    {[-900, -760].map((y) => (
      <g key={y}>
        <rect x="-40" y={y} width="680" height="16" rx="6" fill="#B07A4A" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Donut key={i} x={20 + i * 92} y={y - 38} r={34} c={["#F28CB1", "#7B4A2E", "#FFE27A", "#9FD3F5"][(i + (y === -900 ? 0 : 2)) % 4]} />)}
      </g>
    ))}
    {/* counter */}
    <rect x="-60" y="-600" width="760" height="600" fill="#C99566" />
    <rect x="-60" y="-600" width="760" height="40" fill="#DDB083" />
    <rect x="20" y="-540" width="600" height="120" rx="12" fill="#FFFFFF" opacity="0.6" />
    {[0, 1, 2, 3, 4].map((i) => <Donut key={i} x={80 + i * 120} y={-480} r={40} c={["#9FD3F5", "#F28CB1", "#FFE27A", "#7B4A2E", "#F28CB1"][i]} />)}
  </g>
);

/* ---------- props ---------- */
const CANDY = ["#E9524A", "#F39A1E", "#2EB872", "#1F7FC4", "#8D6CE0", "#F6C344"];
const Candy: React.FC<{ x: number; y: number; c: string; s?: number; r?: number }> = ({ x, y, c, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-16 0 L-30 -12 L-28 0 L-30 12Z" fill={c} opacity="0.8" /><path d="M16 0 L30 -12 L28 0 L30 12Z" fill={c} opacity="0.8" />
    <ellipse rx="18" ry="14" fill={c} /><path d="M-8 -7 Q0 -11 8 -7" stroke="#fff" strokeWidth="3" fill="none" opacity="0.6" />
  </g>
);
/** Candy jar held in front (centre at 0,0); n candies inside. */
const Jar: React.FC<{ n: number; label?: string }> = ({ n, label }) => (
  <g>
    <rect x="-95" y="-150" width="190" height="200" rx="34" fill="#E8F4FC" opacity="0.92" stroke="#B8D8EE" strokeWidth="6" />
    <rect x="-70" y="-176" width="140" height="34" rx="10" fill="#F39A1E" />
    {Array.from({ length: n }).map((_, i) => <Candy key={i} x={-58 + (i % 4) * 39} y={30 - Math.floor(i / 4) * 28} c={CANDY[i % 6]} s={0.85} r={(i * 37) % 40 - 20} />)}
    {label ? <g><rect x="-44" y="-128" width="88" height="44" rx="10" fill="#FFFFFF" /><text x="0" y="-96" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="32" fill="#0F4E86">{label}</text></g> : null}
  </g>
);
const Handful: React.FC<{ n?: number }> = ({ n = 5 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <Candy key={i} x={-30 + (i % 3) * 30} y={-14 - Math.floor(i / 3) * 24} c={CANDY[(i + 2) % 6]} s={0.8} r={i * 23} />)}</g>
);
const Question: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="62" fill="#FFFFFF" stroke="#0F4E86" strokeWidth="7" />
    <text y="28" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="84" fill="#F39A1E">?</text>
  </g>
);
const Plate: React.FC = () => (
  <g>
    <ellipse cx="0" cy="0" rx="130" ry="30" fill="#FFFFFF" stroke="#D9CDB8" strokeWidth="5" />
    {[[-70, -18], [-20, -24], [30, -18], [80, -14], [-45, -44], [5, -48], [55, -40], [-15, -70], [30, -70]].map(([x, y], i) => <Donut key={i} x={x} y={y} r={24} c={["#F28CB1", "#7B4A2E", "#FFE27A", "#9FD3F5"][i % 4]} />)}
  </g>
);

/* ---------- panels ---------- */
const VB_TN = "-700 -1000 1400 628"; // 936 x 420 in the video
const KS = 0.55, KY = -400; // kids full body, feet on the yard
const Chip: React.FC<{ x: number; y: number; t: string; w?: number }> = ({ x, y, t, w = 260 }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y="-38" width={w} height="76" rx="38" fill="#0F4E86" /><text y="16" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="46" fill="#FFFFFF">{t}</text></g>
);
const Shadow = ({ x }: { x: number }) => <ellipse cx={x} cy={KY + 4} rx="80" ry="12" fill="#000" opacity="0.12" />;
const VB_BS = "-700 -1100 1400 600"; // 936 x 400 in the video
const kidHold: Rig = { expr: "senyum", ...base, elbows: [[-118, -560], [118, -560]], handA: [-66, -505], handB: [66, -505], gaze: [0.2, 0.4] };
const PANELS: Record<string, { vb: string; node: React.ReactNode }> = {
  // Tips Ngajar #1: "Rani punya 24 permen."
  rani1: {
    vb: VB_TN,
    node: (<><SchoolYard /><Shadow x={-150} />{fig(-150, KY, KS, "sd-nisa", { ...kidHold, front: <g transform="translate(0 -500)"><Jar n={24} /></g> })}<Chip x={170} y={-760} t="24 permen" w={300} /></>),
  },
  // "Ia membagikan 5 permen kepada masing-masing 3 temannya."
  rani2: {
    vb: VB_TN,
    node: (
      <>
        <SchoolYard />
        {[-470, -120, 170, 460].map((x) => <Shadow key={x} x={x} />)}
        {fig(-470, KY, KS, "sd-nisa", { expr: "senyum", ...base, elbows: [[-118, -560], [190, -620]], handA: [-66, -505], handB: [250, -640], gaze: [1, 0], turn: 0.35, front: <g transform="translate(-20 -500)"><Jar n={9} /></g>, inHandB: <Handful /> })}
        {[["sd-dimas", -120], ["sd-aisyah", 170], ["sd-rendi", 460]].map(([id, x], i) =>
          <g key={i}>{fig(x as number, KY, KS, id as string, { expr: "senyum", ...base, elbows: [[-150, -580], [118, -560]], handA: [-190, -640], handB: [150, -400], gaze: [-1, 0], turn: -0.3, inHandA: <Handful /> })}</g>)}
        {[-120, 170, 460].map((x) => <Chip key={x} x={x} y={-930} t="5" w={90} />)}
      </>
    ),
  },
  // "Berapa sisa permen Rani?"
  rani3: {
    vb: VB_TN,
    node: (<><SchoolYard /><Shadow x={-150} />{fig(-150, KY, KS, "sd-nisa", { ...kidHold, expr: "netral", gaze: [0, 1], head: { tilt: 6, dy: 10 }, front: <g transform="translate(0 -500)"><Jar n={9} /></g> })}<Question x={60} y={-890} /><Chip x={290} y={-720} t="sisa?" w={200} /></>),
  },
  // Bahas Soal #3: "Ibu membeli 4 kotak donat."
  ibu1: {
    vb: VB_BS,
    node: (
      <>
        <Shop />
        <g transform="translate(-330 -248) scale(0.74)">
          <Figure look={look("ortu-bunda")} rig={{
            expr: "senyum", ...base, elbows: [[-185, -540], [185, -540]], handA: [-162, -405], handB: [162, -405], gaze: [0.4, 0.2], head: { tilt: 3 },
            front: <g>{[-390, -482, -574].map((y) => <g key={y} transform={`translate(0 ${y})`}><rect x="-150" y="-46" width="300" height="92" rx="10" fill="#FFF6E8" stroke="#E2CDAA" strokeWidth="4" /><rect x="-150" y="6" width="300" height="34" rx="6" fill="#F39A1E" /><text x="0" y="31" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" letterSpacing="3" fill="#FFFFFF">DONAT</text></g>)}<DonutBox x={0} y={-690} lid={false} /><circle cx="-160" cy="-405" r="22" fill="#E6B48F" /><circle cx="160" cy="-405" r="22" fill="#C9946E" /></g>,
          }} />
        </g>
        <g transform="translate(-120 -900)"><rect x="-90" y="-38" width="180" height="76" rx="38" fill="#0F4E86" /><text x="0" y="16" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="46" fill="#FFFFFF">4 kotak</text></g>
      </>
    ),
  },
  // "Setiap kotak berisi 6 donat."
  ibu2: {
    vb: VB_BS,
    node: (
      <>
        <rect x="-700" y="-1100" width="1400" height="600" fill="#FDEBD3" />
        <rect x="-700" y="-640" width="1400" height="140" fill="#C99566" /><rect x="-700" y="-640" width="1400" height="26" fill="#DDB083" />
        <DonutBox x={-60} y={-760} s={1.6} />
        <g transform="translate(330 -900)"><circle r="78" fill="#1F7FC4" /><text y="30" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="86" fill="#FFFFFF">6</text><text y="128" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="700" fontSize="34" fill="#0F4E86">per kotak</text></g>
      </>
    ),
  },
  // "Sembilan donat dibagikan ke tetangga."
  ibu3: {
    vb: VB_BS,
    node: (
      <>
        <g transform="translate(0 -60)"><Porch /></g>
        <g transform="translate(-300 -160) scale(0.78)">
          <Figure look={look("ortu-ibu")} rig={{ expr: "senyum", ...base, elbows: [[-150, -470], [175, -560]], handA: [-150, -362], handB: [300, -600], gaze: [1, 0.2], turn: 0.35 }} />
        </g>
        <g transform="translate(250 -160) scale(0.78)">
          <Figure look={look("ortu-bunda")} rig={{ expr: "senyum", ...base, elbows: [[-180, -560], [150, -470]], handA: [-330, -610], handB: [150, -362], gaze: [-1, 0.2], turn: -0.35, inHandA: <g transform="translate(-10 -10)"><Plate /></g> }} />
        </g>
        <g transform="translate(-30 -1010)"><rect x="-95" y="-34" width="190" height="68" rx="34" fill="#0F4E86" /><text x="0" y="16" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="44" fill="#FFFFFF">9 donat</text></g>
      </>
    ),
  },
};

mkdirSync("out-soal", { recursive: true });
for (const [name, p] of Object.entries(PANELS)) {
  writeFileSync(`out-soal/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${p.vb}">${renderToStaticMarkup(<g>{p.node}</g>)}</svg>`);
}
console.log("panels", Object.keys(PANELS).length);
