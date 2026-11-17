// Real-life still scenes for Minggu 1 feed posts. 100% SVG, rig from ./Figure.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Look, Rig } from "./Figure";

const SK = {
  terang: { skin: "#E6B48F", skinLight: "#F4CDAE", skinShade: "#C9946E" },
  sawo: { skin: "#C98A5E", skinLight: "#DDA375", skinShade: "#A86C45" },
  coklat: { skin: "#A86E46", skinLight: "#BE8257", skinShade: "#875535" },
};
const GIRL: Look = { kind: "girl", casual: true, hair: "#1E1513", ...SK.sawo, shirt: "#4FA3DD", shirtShade: "#2E86C8", bottom: "#5A6B8C", bottomShade: "#45546F" };
const BOY: Look = { kind: "girl", boy: true, casual: true, hair: "#1A1412", ...SK.coklat, shirt: "#F39A1E", shirtShade: "#D07F0E", bottom: "#3B4A5E", bottomShade: "#2C3848" };
const MOM: Look = {
  kind: "woman", ...SK.terang, hair: "#1E1513", hijab: "#C9786B", hijabShade: "#A85E52", longSleeve: true,
  shirt: "#F1E4D3", shirtShade: "#D9C8B2", bottom: "#6B5A4E", bottomShade: "#54463C",
};
const TUTOR: Look = {
  kind: "woman", ...SK.terang, hair: "#1E1513", hijab: "#1F7FC4", hijabShade: "#17649C", hijabStyle: "pashmina",
  top: "kemeja", longSleeve: true, shirt: "#F7F4EE", shirtShade: "#DAD3C6", bottom: "#3B4A5E", bottomShade: "#2C3848",
};
const STUDENT: Look = {
  kind: "girl", hair: "#1E1513", hijab: "#FBFAF6", hijabShade: "#DCD6CA", hijabAccent: "#CFC8BA", hijabStyle: "bergo",
  longSleeve: true, longSkirt: true, ...SK.terang, shirt: "#F7F4EE", shirtShade: "#DAD3C6", bottom: "#B8282C", bottomShade: "#8E1C22", tie: "#B8282C", tieShade: "#8E1C22",
};
const base = { footA: [-48, 0] as [number, number], footB: [48, 0] as [number, number] };
const at = (x: number, y: number, look: Look, rig: Rig) => <g transform={`translate(${x} ${y})`}><Figure look={look} rig={rig} /></g>;

/* ---------- sets ---------- */
type RoomP = { top: number; win?: boolean; shelf?: boolean; shelfX?: number; clock?: [number, number] | null; clockR?: number; time?: [number, number]; wall?: string; night?: boolean };
const Room: React.FC<RoomP> = ({ top, win = true, shelf = true, shelfX = -620, clock = [-455, -790], clockR = 52, time = [15, 55], wall = "#F6EBDD", night }) => (
  <g>
    <defs>
      <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9EC5E8" /><stop offset="1" stopColor="#F9C784" /></linearGradient>
      <linearGradient id="nite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14204A" /><stop offset="1" stopColor="#34477F" /></linearGradient>
    </defs>
    <rect x="-680" y={top} width="1360" height="1200" fill={wall} />
    <rect x="-680" y="-120" width="1360" height="200" fill="#EBDCC8" />
    {win ? <g>
    <rect x="250" y="-780" width="330" height="360" rx="10" fill={night ? "url(#nite)" : "url(#dusk)"} />
    {night ? <g>
      <path d="M492 -720 a44 44 0 1 0 30 76 a36 36 0 1 1 -30 -76Z" fill="#FFE7A8" />
      {[[300, -740], [360, -660], [320, -500], [540, -560], [450, -470]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 4 : 5} fill="#FFFFFF" opacity="0.85" />)}
    </g> : <circle cx="470" cy="-520" r="40" fill="#FFE2A8" opacity="0.9" />}
    <path d="M250 -600 H580 M415 -780 V-420" stroke="#FFFFFF" strokeWidth="14" />
    <rect x="250" y="-780" width="330" height="360" rx="10" fill="none" stroke="#FFFFFF" strokeWidth="18" />
    <path d="M220 -800 Q260 -600 230 -400 L200 -400 L200 -800Z" fill="#E8A87C" />
    <path d="M610 -800 Q570 -600 600 -400 L630 -400 L630 -800Z" fill="#E8A87C" />
    </g> : null}
    {/* shelf + books */}
    {shelf ? <g transform={`translate(${shelfX + 620} 0)`}>
    <rect x="-620" y="-560" width="330" height="18" rx="6" fill="#B07A4A" />
    {[["#1F7FC4", 40], ["#F39A1E", 34], ["#2EB872", 44], ["#E9524A", 30], ["#8D6CE0", 38], ["#F6C344", 36]].map(([c, w], i, arr) => {
      const x = -610 + arr.slice(0, i).reduce((s, a) => s + (a[1] as number) + 6, 0);
      return <rect key={i} x={x} y={-560 - 110 + (i % 2) * 14} width={w as number} height={110 - (i % 2) * 14} rx="4" fill={c as string} />;
    })}
    </g> : null}
    {/* wall clock */}
    {clock ? <g transform={`translate(${clock[0]} ${clock[1]}) scale(${clockR / 52})`}>
      <circle r="52" fill="#FFFFFF" stroke="#0F4E86" strokeWidth="10" />
      {[0, 3, 6, 9].map((k) => <rect key={k} x="-2.5" y="-42" width="5" height="9" rx="2" fill="#0F4E86" transform={`rotate(${k * 30})`} />)}
      <line x1="0" y1="0" x2="0" y2="-34" stroke="#1D1D1F" strokeWidth="5" strokeLinecap="round" transform={`rotate(${time[1] * 6})`} />
      <line x1="0" y1="0" x2="0" y2="-22" stroke="#1D1D1F" strokeWidth="7" strokeLinecap="round" transform={`rotate(${(time[0] % 12) * 30 + time[1] * 0.5})`} />
      <circle r="5" fill="#F39A1E" />
    </g> : null}
  </g>
);
const Desk: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x="-680" y={y} width="1360" height="400" fill="#C99566" />
    <rect x="-680" y={y} width="1360" height="34" fill="#DDB083" />
    <rect x="-680" y={y + 34} width="1360" height="10" fill="#B07A4A" />
  </g>
);
const OpenBook: React.FC<{ x: number; y: number; s?: number; scribble?: boolean; smudge?: boolean; check?: boolean }> = ({ x, y, s = 1, scribble, smudge, check }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 0 L0 10 L150 0 L150 -16 L0 -6 L-150 -16Z" fill="#E6DCC8" />
    <path d="M-146 -16 Q-70 -36 0 -6 L0 4 Q-70 -24 -146 -4Z" fill="#FFFDF7" />
    <path d="M146 -16 Q70 -36 0 -6 L0 4 Q70 -24 146 -4Z" fill="#FFFFFF" />
    {scribble ? <path d="M30 -14 q20 -10 40 0 t40 0" stroke="#E9524A" strokeWidth="4" fill="none" /> : null}
    {smudge ? <g fill="#B9B3A8" opacity="0.6"><ellipse cx="60" cy="-14" rx="34" ry="5" /><ellipse cx="-70" cy="-16" rx="26" ry="4" /></g> : null}
    {check ? <path d="M70 -40 l16 18 l34 -44" stroke="#2EB872" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
  </g>
);
const Lamp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <polygon points="-40,-250 40,-250 170,30 -170,30" fill="#FFE7A8" opacity="0.35" />
    <ellipse cx="0" cy="0" rx="70" ry="16" fill="#0F4E86" />
    <path d="M0 -6 L-30 -150 L20 -250" stroke="#0F4E86" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-10 -260 L70 -300 L110 -220 L30 -200Z" fill="#1F7FC4" />
    <circle cx="50" cy="-218" r="12" fill="#FFF2C6" />
  </g>
);
const Timer: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="62" rx="70" ry="12" fill="#000" opacity="0.12" />
    <rect x="-14" y="-86" width="28" height="22" rx="6" fill="#D07F0E" />
    <circle cx="0" cy="0" r="72" fill="#F39A1E" />
    <circle cx="0" cy="0" r="56" fill="#FFFFFF" />
    <text x="0" y="12" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="34" fill="#0F4E86">20:00</text>
  </g>
);
const PaperBall: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 26 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#FFFFFF" stroke="#D9CDB8" strokeWidth="3" />
    <path d={`M${-r * 0.6} ${-r * 0.2} L${r * 0.2} ${r * 0.1} L${-r * 0.1} ${r * 0.6} M${r * 0.1} ${-r * 0.6} L${r * 0.5} ${r * 0.2}`} stroke="#D9CDB8" strokeWidth="3" fill="none" />
  </g>
);
const Pencil: React.FC<{ c?: string }> = ({ c = "#F39A1E" }) => (
  <g transform="rotate(-30)">
    <rect x="-8" y="-110" width="16" height="110" rx="3" fill={c} />
    <rect x="-8" y="-124" width="16" height="16" rx="3" fill="#FF8FA3" />
    <path d="M-8 0 L8 0 L0 22Z" fill="#F6D2A8" />
  </g>
);
const PencilCup: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-24" y="-150" width="12" height="90" rx="4" fill="#F39A1E" transform="rotate(-8)" />
    <rect x="4" y="-156" width="12" height="96" rx="4" fill="#2EB872" transform="rotate(7)" />
    <rect x="-40" y="-100" width="80" height="100" rx="12" fill="#1F7FC4" />
    <rect x="-40" y="-100" width="80" height="18" rx="9" fill="#4FA3DD" />
  </g>
);
const BookStack: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-90" y="-40" width="180" height="40" rx="6" fill="#0F4E86" />
    <rect x="-80" y="-78" width="166" height="38" rx="6" fill="#F39A1E" />
    <rect x="-86" y="-112" width="170" height="34" rx="6" fill="#2EB872" />
  </g>
);
const Sticky: React.FC<{ x: number; y: number; lines: string[]; r?: number; c?: string }> = ({ x, y, lines, r = -4, c = "#FFE27A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="-80" y="-70" width="160" height="150" fill={c} />
    <rect x="-80" y="-70" width="160" height="22" fill="#000" opacity="0.06" />
    <circle cx="0" cy="-62" r="9" fill="#E9524A" />
    {lines.map((t, i) => <text key={i} x="0" y={-6 + i * 44} textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="34" fill="#1D1D1F">{t}</text>)}
  </g>
);
/** Closed book standing on the desk, cover facing the viewer (base at y). */
const MathBook: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(7)`}>
    <rect x="-100" y="-250" width="200" height="250" rx="10" fill="#17649C" />
    <rect x="-100" y="-250" width="24" height="250" rx="6" fill="#0F4E86" />
    <rect x="-64" y="-212" width="146" height="40" rx="6" fill="#FFFFFF" />
    <text x="9" y="-183" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="21" letterSpacing="1" fill="#0F4E86">MATEMATIKA</text>
    <g fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="46" fill="#FFC266" textAnchor="middle">
      <text x="-22" y="-104">+</text><text x="44" y="-104">÷</text><text x="-22" y="-40">×</text><text x="44" y="-40">−</text>
    </g>
  </g>
);
/** Test paper held up in front of the chest (figure coords, under the hands). */
const TestPaper: React.FC<{ score: string; good?: boolean }> = ({ score, good }) => (
  <g>
    <rect x="-130" y="-720" width="260" height="320" rx="8" fill="#FFFFFF" stroke="#D9CDB8" strokeWidth="4" />
    <rect x="-104" y="-692" width="110" height="10" rx="5" fill="#C9C2B4" />
    <rect x="-104" y="-668" width="80" height="10" rx="5" fill="#C9C2B4" />
    {[0, 1, 2, 3].map((k) => <rect key={k} x="-104" y={-600 + k * 42} width={k % 2 ? 150 : 190} height="10" rx="5" fill="#E2DCCF" />)}
    {good ? null : [0, 2].map((k) => <path key={k} d={`M70 ${-612 + k * 42} l22 22 m0 -22 l-22 22`} stroke="#E23B2E" strokeWidth="6" strokeLinecap="round" />)}
    <ellipse cx="62" cy="-668" rx="58" ry="44" fill="none" stroke={good ? "#2EB872" : "#E23B2E"} strokeWidth="6" transform="rotate(-8 62 -668)" />
    <text x="62" y="-650" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="54" fill={good ? "#2EB872" : "#E23B2E"}>{score}</text>
  </g>
);
const Corkboard: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-170" y="-150" width="340" height="300" rx="14" fill="#C8955F" stroke="#9C6B3D" strokeWidth="12" />
    <g transform="translate(-58 8) rotate(-5) scale(0.7) translate(0 560)"><TestPaper score="90" good /></g>
    <path d="M-136 -60 l9 18 20 3 -14 14 3 20 -18 -9 -18 9 3 -20 -14 -14 20 -3Z" fill="#F6C344" stroke="#E0A92A" strokeWidth="3" />
    <g transform="translate(92 -10) rotate(6)">
      <rect x="-56" y="-70" width="112" height="130" fill="#FFFFFF" />
      <circle cx="18" cy="-34" r="16" fill="#F6C344" />
      <path d="M-46 46 L-14 -4 L10 26 L26 8 L46 46Z" fill="#2EB872" />
      <circle cx="0" cy="-64" r="7" fill="#1F7FC4" />
    </g>
    <circle cx="-62" cy="-96" r="8" fill="#E9524A" />
  </g>
);
const Bubble: React.FC<{ x: number; y: number; w: number; h: number; tail: [number, number]; lines: string[] }> = ({ x, y, w, h, tail, lines }) => (
  <g>
    <path d={`M${x + 50} ${y + h - 4} L${tail[0]} ${tail[1]} L${x + 140} ${y + h - 4}Z`} fill="#FFFFFF" stroke="#0F4E86" strokeWidth="6" strokeLinejoin="round" />
    <rect x={x} y={y} width={w} height={h} rx="40" fill="#FFFFFF" stroke="#0F4E86" strokeWidth="6" />
    <rect x={x + 46} y={y + h - 10} width="98" height="12" fill="#FFFFFF" />
    {lines.map((t, i) => <text key={i} x={x + w / 2} y={y + 78 + i * 62} textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="54" letterSpacing="-1.5" fill="#0F4E86">{t}</text>)}
  </g>
);
const Eraser: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-40" y="-30" width="80" height="34" rx="8" fill="#FF8FA3" transform="rotate(-10)" />
    <rect x="-40" y="-30" width="34" height="34" rx="8" fill="#1F7FC4" transform="rotate(-10)" />
    {[[60, -4], [80, 0], [96, -6], [72, 4]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r="5" fill="#FF8FA3" opacity="0.7" />)}
  </g>
);
const BrokenPencil: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform="rotate(-12)"><rect x="-90" y="-16" width="80" height="16" rx="3" fill="#F39A1E" /><rect x="-106" y="-16" width="18" height="16" rx="3" fill="#FF8FA3" /><path d="M-10 -16 l8 4 -6 4 8 4 -10 4Z" fill="#F6D2A8" /></g>
    <g transform="translate(40 -6) rotate(18)"><path d="M0 -16 l-8 4 6 4 -8 4 10 4 L50 0 L50 -16Z" fill="#F39A1E" /><path d="M50 -16 L72 -8 L50 0Z" fill="#F6D2A8" /></g>
  </g>
);
const Scribble: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke="#1D1D1F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-70 0 q20 -40 40 -6 t36 -10 q22 -34 40 0 t30 -4 q-20 30 -50 8 t-40 18 q-30 6 -46 -20" />
    <path d="M-96 -40 l-16 -16 M100 -44 l18 -16 M4 -62 v-22" stroke="#E9524A" />
  </g>
);
const ToteBag: React.FC = () => (
  <g>
    <path d="M-20 0 Q0 -60 30 0" stroke="#0F4E86" strokeWidth="8" fill="none" />
    <rect x="-50" y="0" width="110" height="120" rx="12" fill="#0F4E86" />
    <rect x="-30" y="24" width="70" height="40" rx="6" fill="#F39A1E" />
  </g>
);
const Porch: React.FC = () => (
  <g>
    <rect x="-680" y="-1100" width="1360" height="420" fill="#D7ECFA" />
    <rect x="-680" y="-700" width="1360" height="700" fill="#F3E6D3" />
    <rect x="-680" y="-1000" width="1360" height="60" fill="#B95E36" />
    {/* door (open) */}
    <rect x="-560" y="-880" width="330" height="880" fill="#8C5A3A" />
    <rect x="-540" y="-860" width="290" height="860" fill="#6B4A32" />
    <rect x="-540" y="-860" width="290" height="860" fill="#F6EBDD" opacity="0.55" />
    <path d="M-250 -860 L-150 -820 L-150 30 L-250 0Z" fill="#B07A4A" />
    {/* window + plants */}
    <rect x="-60" y="-760" width="220" height="200" rx="8" fill="#BFE0F5" stroke="#FFFFFF" strokeWidth="14" />
    <g transform="translate(-630 -130) scale(0.8)">
      <path d="M-50 0 L50 0 L40 140 L-40 140Z" fill="#D9774A" />
      <ellipse cx="0" cy="-30" rx="80" ry="60" fill="#2E9E57" /><ellipse cx="-40" cy="-60" rx="40" ry="34" fill="#3CB56A" />
    </g>
    <rect x="-680" y="-40" width="1360" height="120" fill="#D9C8B2" />
  </g>
);

/* ---------- scenes ---------- */
const SEL_VB = "-680 -1000 1360 858";
const SCENES: Record<string, { vb: string; node: React.ReactNode }> = {
  // Senin: 20 menit sehari. Duduk menulis, siku di meja.
  belajar20: {
    vb: "-680 -900 1360 760",
    node: (
      <>
        <Room top={-900} />
        {at(-120, 210, GIRL, { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-45, -528], handB: [62, -532], gaze: [0.1, 1], head: { tilt: -6, dy: 14 }, inHandB: <Pencil /> })}
        <Desk y={-330} />
        <OpenBook x={-110} y={-322} />
        <Lamp x={360} y={-330} />
        <Timer x={150} y={-400} />
      </>
    ),
  },
  // Selasa: anak buntu mengerjakan PR, ibu menenangkan dari belakang.
  prSulit: {
    vb: "-680 -1000 1360 840",
    node: (
      <>
        <Room top={-1000} />
        {at(330, 130, MOM, { expr: "senyum", ...base, handA: [-305, -625], handB: [140, -420], gaze: [-1, 0.6], turn: -0.35, head: { tilt: -8, dy: 10 } })}
        {at(-80, 210, BOY, { expr: "sedih", ...base, elbows: [[-150, -560], [112, -578]], handA: [-40, -528], handB: [52, -740], gaze: [0, 1], head: { tilt: 10, dy: 30, dx: 8 } })}
        <Desk y={-330} />
        <OpenBook x={-90} y={-322} scribble />
        <PaperBall x={-430} y={-350} /><PaperBall x={-360} y={-342} r={20} /><PaperBall x={190} y={-348} r={22} />
      </>
    ),
  },
  // Jumat: les privat di rumah, tentor menunjuk buku murid.
  lesDiRumah: {
    vb: "-680 -1000 1360 760",
    node: (
      <>
        <Room top={-1000} win={false} shelfX={330} clock={[-570, -850]} wall="#D9E9F6" />
        {at(-230, 170, TUTOR, { expr: "senyum", ...base, elbows: [[-200, -560], [197, -546]], handA: [-60, -520], handB: [370, -520], gaze: [1, 0.8], turn: 0.3, head: { tilt: 6, dy: 6 } })}
        {at(230, 210, STUDENT, { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-40, -528], handB: [62, -532], gaze: [-0.4, 1], turn: -0.15, head: { tilt: -5, dy: 10 }, inHandB: <Pencil /> })}
        <Desk y={-330} />
        <OpenBook x={200} y={-322} />
        <PencilCup x={-520} y={-318} />
        <BookStack x={520} y={-318} />
      </>
    ),
  },
  /* ---- Selasa carousel: 5 tanda (anak yang sama dengan cover) ---- */
  // 1 · PR selesai jauh lebih lama: malam, jam 21.30, PR 5 soal belum beres.
  tanda1: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} night shelf={false} clock={[-540, -820]} clockR={74} time={[21, 30]} />
        <Sticky x={-345} y={-800} lines={["PR MTK", "5 soal"]} />
        {at(-60, 210, BOY, { expr: "datar", ...base, elbows: [[-150, -560], [150, -560]], handA: [-45, -528], handB: [62, -532], gaze: [-1, -0.9], turn: -0.25, head: { tilt: -6, dy: 8 }, inHandB: <Pencil c="#1F7FC4" /> })}
        <Desk y={-330} />
        <OpenBook x={-50} y={-322} smudge />
        <BookStack x={-470} y={-318} />
        <Lamp x={390} y={-330} />
      </>
    ),
  },
  // 2 · Menghindari pelajaran tertentu: tangan dilipat, buang muka dari buku Matematika.
  tanda2: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} time={[16, 0]} />
        {at(-120, 200, BOY, { expr: "datar", ...base, elbows: [[-128, -560], [128, -575]], handA: [45, -615], handB: [-45, -600], gaze: [-1, 0.1], turn: -0.45, head: { tilt: -8, dy: 6 } })}
        <Desk y={-330} />
        <MathBook x={230} y={-318} />
        <PencilCup x={430} y={-318} />
      </>
    ),
  },
  // 3 · Nilai turun tiba-tiba: memegang kertas ulangan 55, nilai 90 lama di papan.
  tanda3: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} win={false} shelf={false} clock={[-540, -830]} time={[13, 10]} />
        <Corkboard x={400} y={-620} />
        <g transform="translate(-110 300) scale(1.25)">
          <Figure look={BOY} rig={{ expr: "sedih", ...base, handA: [-128, -480], handB: [128, -480], gaze: [0.2, 1], head: { tilt: 6, dy: 20 }, front: <g><TestPaper score="55" /><circle cx="-122" cy="-500" r="17" fill={BOY.skin} /><circle cx="122" cy="-500" r="17" fill={BOY.skinShade} /></g> }} />
        </g>
      </>
    ),
  },
  // 4 · Sering bilang "aku nggak bisa": bahu turun, tangan di pangkuan.
  tanda4: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} win={false} clock={null} />
        {at(-150, 210, BOY, { expr: "sedih", ...base, handA: [-96, -420], handB: [96, -420], gaze: [0, 1], head: { tilt: 8, dy: 34 } })}
        <Bubble x={40} y={-940} w={470} h={200} tail={[-10, -650]} lines={["Aku nggak", "bisa…"]} />
        <Desk y={-330} />
        <OpenBook x={-140} y={-322} smudge />
        <Eraser x={170} y={-330} />
        <PaperBall x={420} y={-350} />
      </>
    ),
  },
  // 5 · Mudah frustrasi: kedua tangan di kepala, pensil patah, kertas diremas.
  tanda5: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} time={[19, 40]} />
        <Scribble x={-80} y={-880} />
        {at(-80, 210, BOY, { expr: "kaget", ...base, handA: [-120, -900], handB: [120, -900], gaze: [0, 0.3], head: { dy: 10 } })}
        <Desk y={-330} />
        <OpenBook x={-80} y={-322} scribble />
        <BrokenPencil x={220} y={-326} />
        <PaperBall x={-440} y={-350} /><PaperBall x={-370} y={-342} r={20} /><PaperBall x={420} y={-350} r={24} />
      </>
    ),
  },
  // 7 · Penutup: anak yang sama, kini semangat belajar bersama kakak tentor.
  selesai: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} win={false} shelfX={330} clock={[-570, -850]} time={[16, 30]} />
        {at(-230, 170, TUTOR, { expr: "senyum", ...base, elbows: [[-200, -560], [197, -546]], handA: [-60, -520], handB: [370, -520], gaze: [1, 0.6], turn: 0.3, head: { tilt: 6, dy: 6 } })}
        {at(230, 210, BOY, { expr: "nyengir", ...base, elbows: [[-150, -560], [170, -780]], handA: [-40, -528], handB: [160, -930], gaze: [-0.8, 0], turn: -0.25, head: { tilt: -4 } })}
        <Desk y={-330} />
        <OpenBook x={200} y={-322} check />
        <PencilCup x={-520} y={-318} />
        <BookStack x={520} y={-318} />
      </>
    ),
  },
  // Minggu: tentor datang ke rumah, disambut ibu dan anak di pintu.
  tentorDatang: {
    vb: "-680 -1100 1360 980",
    node: (
      <>
        <Porch />
        {at(-410, 60, MOM, { expr: "senyum", ...base, handA: [-150, -356], handB: [170, -640], gaze: [1, 0.2], turn: 0.35 })}
        {at(-150, 120, GIRL, { expr: "senyum", ...base, elbows: [[-125, -555], [185, -640]], handA: [-140, -420], handB: [195, -790], gaze: [1, 0], turn: 0.35, head: { tilt: 4 } })}
        {at(370, 60, TUTOR, { expr: "senyum", ...base, elbows: [[-170, -540], [150, -550]], handA: [-30, -645], handB: [150, -380], gaze: [-1, 0.2], turn: -0.35, head: { tilt: -4 }, inHandB: <ToteBag /> })}
      </>
    ),
  },
};

mkdirSync("out-w1", { recursive: true });
for (const [name, sc] of Object.entries(SCENES)) {
  writeFileSync(`out-w1/scene-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sc.vb}">${renderToStaticMarkup(<g>{sc.node}</g>)}</svg>`);
}
console.log("scenes", Object.keys(SCENES).length);
