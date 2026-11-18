// Shot set v2: characters framed as MCU/CU inside illustrated sets (kelas, kamar, ruang tamu, teras, halaman).
// Output: out-shot2/<name>.svg  (no text inside the SVGs: they are used as <img>, web fonts would not load)
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./Figure";
import { look } from "./cast";
import { Room, Porch, OpenBook, PencilCup, BookStack, Lamp } from "./sets";
import { POSES, ADULT, Block } from "./poses2";
import { Finger, Classroom, LivingRoom, Yard } from "./sets2";

type P = [number, number];

/* ---------- shots ---------- */
type Shot = { name: string; id: string; rig: Rig; set: React.ReactNode; fx?: number; vb: string; extra?: React.ReactNode; flip?: boolean };
const skin = (id: string) => look(id).skin as string;
const wash = (vb: string) => { const [x, y, w, h] = vb.split(" ").map(Number); return <rect x={x - 200} y={y - 200} width={w + 400} height={h + 400} fill="#FFFFFF" opacity="0.14" />; };

const shots: Shot[] = [
  // kids, CU (head+shoulders) and MCU (chest up)
  { name: "tari-mindmap-kelas", id: "sd-tari", rig: POSES.mindmap34, set: <Classroom board={-760} />, fx: 60, vb: "-330 -1180 640 700" },
  { name: "aisyah-dengar-kamar", id: "sd-aisyah", rig: POSES.listen34, set: <Room top={-1700} shelfX={-460} clock={[-330, -1180]} />, fx: 40, vb: "-300 -1180 640 700" },
  { name: "bayu-balok-ruangtamu", id: "sd-bayu", rig: POSES.blockJump, set: <LivingRoom />, fx: 0, vb: "-360 -1260 720 820",
    extra: <g transform="translate(-260 -470)"><Block c="#1F7FC4" /><g transform="translate(0 -84)"><Block c="#E9524A" /></g></g> },
  { name: "zahra-pipi-kamar", id: "sd-zahra", rig: POSES.cheeks, set: <Room top={-1700} night shelfX={-520} clock={null} />, fx: -40, vb: "-330 -1140 600 600" },
  { name: "dimas-pensil-kelas", id: "sd-dimas", rig: POSES.pencil, set: <Classroom board={-700} />, fx: 0, vb: "-360 -1260 720 820" },
  { name: "fajar-tunjuk-kamar", id: "smp-fajar", rig: { ...POSES.pointUp, inHandB: <Finger ang={-88} skin={skin("smp-fajar")} w={36} /> }, set: <Room top={-1700} shelfX={-480} clock={[-360, -1250]} />, fx: 0, vb: "-360 -1300 720 860" },
  { name: "salma-buku-ruangtamu", id: "smp-salma", rig: POSES.book34, set: <LivingRoom />, fx: 60, vb: "-320 -1220 720 820" },
  { name: "nisa-senang-halaman", id: "sd-nisa", rig: POSES.cheeksHappy, set: <Yard />, fx: 0, vb: "-320 -1150 640 640" },
  // adults, MCU
  { name: "sekar-tunjuk-kelas", id: "tentor-sekar", rig: { ...ADULT.point34, inHandB: <Finger ang={-14} skin={skin("tentor-sekar")} w={34} /> }, set: <Classroom board={40} win={false} />, fx: -160, vb: "-520 -1100 860 720" },
  { name: "arya-silang-kelas", id: "tentor-arya", rig: ADULT.armsCrossed, set: <Classroom board={-820} />, fx: 40, vb: "-300 -1100 680 720" },
  { name: "dinda-lambai-teras", id: "tentor-dinda", rig: ADULT.wave34, set: <g><rect x="-900" y="-1700" width="1800" height="700" fill="#D7ECFA" /><rect x="-900" y="-1030" width="1800" height="90" fill="#B95E36" /><Porch /></g>, fx: 100, vb: "-260 -1110 760 740" },
  { name: "laila-tunjuk-ruangtamu", id: "tentor-laila", rig: { ...ADULT.point34, inHandB: <Finger ang={-14} skin={skin("tentor-laila")} w={34} /> }, set: <LivingRoom />, fx: -160, vb: "-520 -1100 860 720" },
];

mkdirSync("out-shot2", { recursive: true });
for (const s of shots) {
  const fig = <g transform={`translate(${s.fx ?? 0} 0)`}><Figure look={look(s.id)} rig={s.rig} /></g>;
  const body = <g>{s.set}{wash(s.vb)}{s.extra}{fig}</g>;
  writeFileSync(`out-shot2/${s.name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.vb}" preserveAspectRatio="xMidYMid slice">${renderToStaticMarkup(body)}</svg>`);
}
console.log("shots", shots.length);
