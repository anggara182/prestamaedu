// Shot set v2: characters framed as MCU/CU inside illustrated sets (kelas, kamar, ruang tamu, teras, halaman).
// Output: out-shot2/<name>.svg  (no text inside the SVGs: they are used as <img>, web fonts would not load)
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./Figure";
import { look } from "./cast";
import { Room, Porch, OpenBook, PencilCup, BookStack, Lamp } from "./sets";
import { POSES, ADULT, Block } from "./poses2";

type P = [number, number];

/* ---------- pointing finger (hand item, rotated toward ang degrees) ---------- */
const Finger: React.FC<{ ang: number; skin: string; w?: number }> = ({ ang, skin, w = 30 }) => (
  <g transform={`rotate(${ang})`}>
    <rect x={w * 0.2} y={-w * 0.28} width={w * 1.9} height={w * 0.56} rx={w * 0.28} fill={skin} />
    <ellipse cx={w * 0.35} cy={w * 0.55} rx={w * 0.42} ry={w * 0.26} fill={skin} transform={`rotate(25 ${w * 0.35} ${w * 0.55})`} />
  </g>
);

/* ---------- new sets ---------- */
const Classroom: React.FC<{ board?: number; win?: boolean }> = ({ board = -560, win = true }) => (
  <g>
    <rect x="-900" y="-1700" width="1800" height="1640" fill="#E6F0E9" />
    <rect x="-900" y="-560" width="1800" height="500" fill="#D5E6DA" />
    <rect x="-900" y="-574" width="1800" height="16" fill="#FFFFFF" opacity="0.7" />
    {/* whiteboard */}
    <g transform={`translate(${board} 0)`}>
      <rect x="-20" y="-1330" width="700" height="520" rx="14" fill="#9AA7B0" />
      <rect x="0" y="-1310" width="660" height="480" rx="8" fill="#FBFCFD" />
      <rect x="40" y="-822" width="580" height="20" rx="6" fill="#B9C3CA" />
      <rect x="440" y="-840" width="70" height="18" rx="5" fill="#1F7FC4" /><rect x="530" y="-838" width="54" height="16" rx="5" fill="#E9524A" />
      {/* doodles: fraction pie, bar chart, triangle, plus/equals */}
      <circle cx="140" cy="-1150" r="74" fill="none" stroke="#1F7FC4" strokeWidth="10" />
      <path d="M140 -1150 L140 -1224 A74 74 0 0 1 214 -1150Z" fill="#F39A1E" />
      <path d="M140 -1224 V-1076 M66 -1150 H214" stroke="#1F7FC4" strokeWidth="6" />
      <path d="M300 -1100 l40 0 m-20 -20 l0 40 M380 -1108 h40 m-40 16 h40" stroke="#0F4E86" strokeWidth="9" strokeLinecap="round" />
      <path d="M470 -1060 L520 -1200 L600 -1060Z" fill="none" stroke="#2EB872" strokeWidth="9" strokeLinejoin="round" />
      {[[80, 90], [150, 140], [220, 60], [290, 180]].map(([x, h], i) => <rect key={i} x={x} y={-880 - h} width="46" height={h} rx="4" fill={["#1F7FC4", "#F39A1E", "#2EB872", "#E9524A"][i]} />)}
      <path d="M360 -900 q60 -60 120 -20 t120 -40" stroke="#E9524A" strokeWidth="7" fill="none" strokeLinecap="round" />
    </g>
    {/* window */}
    {win ? <g>
    <rect x="300" y="-1360" width="380" height="560" rx="10" fill="#BFE3F7" />
    <circle cx="560" cy="-1230" r="50" fill="#FFF3C4" />
    <path d="M300 -1080 H680 M490 -1360 V-800" stroke="#FFFFFF" strokeWidth="16" />
    <rect x="300" y="-1360" width="380" height="560" rx="10" fill="none" stroke="#FFFFFF" strokeWidth="20" />
    </g> : null}
    {/* bunting */}
    <path d="M-900 -1500 Q-450 -1420 0 -1500 T900 -1500" stroke="#0F4E86" strokeWidth="5" fill="none" />
    {Array.from({ length: 12 }, (_, i) => { const x = -840 + i * 150; const y = -1484 + Math.sin(i * 0.9) * 10; return <path key={i} d={`M${x - 34} ${y} L${x + 34} ${y} L${x} ${y + 70}Z`} fill={["#F39A1E", "#1F7FC4", "#2EB872", "#FFE27A"][i % 4]} />; })}
    <rect x="-900" y="-120" width="1800" height="320" fill="#C9B79C" />
    <rect x="-900" y="-120" width="1800" height="14" fill="#B3A083" />
  </g>
);

const LivingRoom: React.FC = () => (
  <g>
    <rect x="-900" y="-1700" width="1800" height="1640" fill="#F7E6D2" />
    {/* striped wallpaper hint */}
    {Array.from({ length: 19 }, (_, i) => <rect key={i} x={-900 + i * 100} y="-1700" width="40" height="1640" fill="#F2DCC3" />)}
    {/* frames */}
    <rect x="-560" y="-1300" width="200" height="250" rx="8" fill="#FFFFFF" stroke="#B07A4A" strokeWidth="14" />
    <path d="M-540 -1080 l60 -90 l40 50 l30 -30 l50 70Z" fill="#7CC6A0" /><circle cx="-410" cy="-1220" r="22" fill="#F39A1E" />
    <rect x="-320" y="-1230" width="150" height="150" rx="75" fill="#FFFFFF" stroke="#1F7FC4" strokeWidth="12" />
    <circle cx="-245" cy="-1170" r="28" fill="#F6C9A0" /><path d="M-290 -1100 q45 -50 90 0Z" fill="#1F7FC4" />
    {/* floor lamp */}
    <rect x="566" y="-1100" width="12" height="1000" fill="#5C4A3A" />
    <path d="M490 -1240 L650 -1240 L610 -1100 L530 -1100Z" fill="#FFD48A" />
    <ellipse cx="572" cy="-1100" rx="160" ry="60" fill="#FFE7B0" opacity="0.35" />
    {/* sofa */}
    <rect x="-760" y="-560" width="1240" height="300" rx="70" fill="#1F7FC4" />
    <rect x="-720" y="-360" width="1160" height="240" rx="40" fill="#1A6DAB" />
    <rect x="-820" y="-460" width="150" height="360" rx="60" fill="#17649C" /><rect x="410" y="-460" width="150" height="360" rx="60" fill="#17649C" />
    <rect x="-520" y="-520" width="200" height="150" rx="30" fill="#F39A1E" transform="rotate(-8 -420 -445)" />
    {/* plant */}
    <g transform="translate(720 -120)">
      <path d="M-60 0 L60 0 L48 -150 L-48 -150Z" fill="#D9774A" />
      <ellipse cx="0" cy="-230" rx="100" ry="110" fill="#2E9E57" /><ellipse cx="-50" cy="-300" rx="50" ry="60" fill="#3CB56A" /><ellipse cx="60" cy="-280" rx="44" ry="50" fill="#3CB56A" />
    </g>
    <rect x="-900" y="-120" width="1800" height="320" fill="#D2B48C" />
    <rect x="-900" y="-120" width="1800" height="14" fill="#BF9F76" />
  </g>
);

const Yard: React.FC = () => (
  <g>
    <defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8CCBF2" /><stop offset="1" stopColor="#E3F3FC" /></linearGradient></defs>
    <rect x="-900" y="-1700" width="1800" height="1700" fill="url(#sky2)" />
    <ellipse cx="-500" cy="-1350" rx="140" ry="50" fill="#FFFFFF" opacity="0.9" /><ellipse cx="-420" cy="-1380" rx="90" ry="50" fill="#FFFFFF" opacity="0.9" />
    <ellipse cx="420" cy="-1500" rx="120" ry="40" fill="#FFFFFF" opacity="0.8" />
    {/* house wall behind fence */}
    <rect x="200" y="-1150" width="700" height="1100" fill="#F6E3C6" /><path d="M150 -1150 L550 -1420 L950 -1150Z" fill="#C8643A" />
    <rect x="320" y="-950" width="200" height="200" rx="8" fill="#BFE0F5" stroke="#FFFFFF" strokeWidth="14" />
    {/* tree */}
    <rect x="-640" y="-900" width="60" height="860" fill="#8C5A3A" />
    <circle cx="-610" cy="-1000" r="220" fill="#2E9E57" /><circle cx="-480" cy="-1100" r="130" fill="#3CB56A" /><circle cx="-740" cy="-900" r="120" fill="#3CB56A" />
    {/* fence */}
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-900 + i * 84} -40 V-440 l26 -34 l26 34 V-40Z`} fill="#FFFFFF" />)}
    <rect x="-900" y="-380" width="1800" height="22" fill="#F1EDE6" /><rect x="-900" y="-180" width="1800" height="22" fill="#F1EDE6" />
    <rect x="-900" y="-60" width="1800" height="300" fill="#7DC383" /><rect x="-900" y="-60" width="1800" height="20" fill="#6AB571" />
  </g>
);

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
