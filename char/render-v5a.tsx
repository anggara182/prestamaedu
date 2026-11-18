// v5 style re-render of render-v3.tsx (same poses/framing, rig FigureV5)
// v3 (Apple-style) layers: set-only backgrounds (blurred later in CSS) + figure-only foregrounds, for depth-of-field shots.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./FigureV5";
import { look } from "./cast";
import { Room, Porch } from "./sets";
import { POSES, ADULT } from "./poses2";
import { Finger, Classroom, LivingRoom, Yard } from "./sets2";

const svg = (vb: string, node: React.ReactNode) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${renderToStaticMarkup(<g>{node}</g>)}</svg>`;
const BGVB = "-720 -1620 1440 1800";
const wide = (c: string) => <rect x="-1000" y="-1800" width="2000" height="2200" fill={c} />;
const BG: Record<string, React.ReactNode> = {
  kelas: <Classroom board={-560} />,
  kamar: <g>{wide("#F6EBDD")}<Room top={-1700} shelfX={-560} clock={[-420, -1200]} /><rect x="-1000" y="-120" width="2000" height="400" fill="#EBDCC8" /></g>,
  ruangtamu: <LivingRoom />,
  halaman: <Yard />,
  teras: <g>{wide("#F3E6D3")}<rect x="-1000" y="-1800" width="2000" height="1100" fill="#D7ECFA" /><rect x="-1000" y="-1030" width="2000" height="90" fill="#B95E36" /><Porch /><rect x="-1000" y="-40" width="2000" height="400" fill="#D9C8B2" /></g>,
};
const skin = (id: string) => look(id).skin as string;
const FG: [string, string, Rig, string][] = [
  ["nisa-tunjuk", "sd-nisa", { ...POSES.pointUp, inHandB: <Finger ang={-88} skin={skin("sd-nisa")} w={30} /> }, "-380 -1260 760 950"],
  ["fajar-tunjuk", "smp-fajar", { ...POSES.pointUp, inHandB: <Finger ang={-88} skin={skin("smp-fajar")} w={36} /> }, "-380 -1260 760 950"],
  ["zahra-pipi", "sd-zahra", POSES.cheeks, "-340 -1140 680 800"],
  ["nisa-senang", "sd-nisa", POSES.cheeksHappy, "-340 -1140 680 800"],
  ["tari-mindmap", "sd-tari", POSES.mindmap34, "-340 -1150 680 800"],
  ["aisyah-dengar", "sd-aisyah", POSES.listen34, "-340 -1150 680 800"],
  ["bayu-balok", "sd-bayu", POSES.blockJump, "-360 -1260 720 900"],
  ["dimas-pensil", "sd-dimas", POSES.pencil, "-340 -1180 680 820"],
  ["salma-buku", "smp-salma", POSES.book34, "-340 -1160 680 820"],
  ["dinda-lambai", "tentor-dinda", ADULT.wave34, "-330 -1120 760 860"],
  ["arya-silang", "tentor-arya", ADULT.armsCrossed, "-330 -1100 660 820"],
  ["sekar-tunjuk", "tentor-sekar", { ...ADULT.point34, inHandB: <Finger ang={-14} skin={skin("tentor-sekar")} w={34} /> }, "-330 -1100 760 800"],
  ["laila-tunjuk", "tentor-laila", { ...ADULT.point34, inHandB: <Finger ang={-14} skin={skin("tentor-laila")} w={34} /> }, "-330 -1100 760 800"],
];
mkdirSync("out-v5a", { recursive: true });
for (const [k, n] of Object.entries(BG)) writeFileSync(`out-v5a/bg-${k}.svg`, svg(BGVB, n));
for (const [name, id, rig, vb] of FG) writeFileSync(`out-v5a/fg-${name}.svg`, svg(vb, <Figure look={look(id)} rig={rig} />).replace(' preserveAspectRatio="xMidYMid slice"', ""));
console.log("v3", Object.keys(BG).length, FG.length);
