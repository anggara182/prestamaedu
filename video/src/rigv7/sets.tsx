// Shared SVG sets and props for still scenes (rooms, desks, books, props). Used by render-scenes-*.tsx.
import React from "react";

/* ---------- sets ---------- */
export type RoomP = { top: number; win?: boolean; shelf?: boolean; shelfX?: number; clock?: [number, number] | null; clockR?: number; time?: [number, number]; wall?: string; night?: boolean };
export const Room: React.FC<RoomP> = ({ top, win = true, shelf = true, shelfX = -620, clock = [-455, -790], clockR = 52, time = [15, 55], wall = "#F6EBDD", night }) => (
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
export const Desk: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x="-680" y={y} width="1360" height="400" fill="#C99566" />
    <rect x="-680" y={y} width="1360" height="34" fill="#DDB083" />
    <rect x="-680" y={y + 34} width="1360" height="10" fill="#B07A4A" />
  </g>
);
export const OpenBook: React.FC<{ x: number; y: number; s?: number; scribble?: boolean; smudge?: boolean; check?: boolean }> = ({ x, y, s = 1, scribble, smudge, check }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 0 L0 10 L150 0 L150 -16 L0 -6 L-150 -16Z" fill="#E6DCC8" />
    <path d="M-146 -16 Q-70 -36 0 -6 L0 4 Q-70 -24 -146 -4Z" fill="#FFFDF7" />
    <path d="M146 -16 Q70 -36 0 -6 L0 4 Q70 -24 146 -4Z" fill="#FFFFFF" />
    {scribble ? <path d="M30 -14 q20 -10 40 0 t40 0" stroke="#E9524A" strokeWidth="4" fill="none" /> : null}
    {smudge ? <g fill="#B9B3A8" opacity="0.6"><ellipse cx="60" cy="-14" rx="34" ry="5" /><ellipse cx="-70" cy="-16" rx="26" ry="4" /></g> : null}
    {check ? <path d="M70 -40 l16 18 l34 -44" stroke="#2EB872" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
  </g>
);
export const Lamp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <polygon points="-40,-250 40,-250 170,30 -170,30" fill="#FFE7A8" opacity="0.35" />
    <ellipse cx="0" cy="0" rx="70" ry="16" fill="#0F4E86" />
    <path d="M0 -6 L-30 -150 L20 -250" stroke="#0F4E86" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-10 -260 L70 -300 L110 -220 L30 -200Z" fill="#1F7FC4" />
    <circle cx="50" cy="-218" r="12" fill="#FFF2C6" />
  </g>
);
export const Timer: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="62" rx="70" ry="12" fill="#000" opacity="0.12" />
    <rect x="-14" y="-86" width="28" height="22" rx="6" fill="#D07F0E" />
    <circle cx="0" cy="0" r="72" fill="#F39A1E" />
    <circle cx="0" cy="0" r="56" fill="#FFFFFF" />
    <text x="0" y="12" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="34" fill="#0F4E86">20:00</text>
  </g>
);
export const PaperBall: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 26 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#FFFFFF" stroke="#D9CDB8" strokeWidth="3" />
    <path d={`M${-r * 0.6} ${-r * 0.2} L${r * 0.2} ${r * 0.1} L${-r * 0.1} ${r * 0.6} M${r * 0.1} ${-r * 0.6} L${r * 0.5} ${r * 0.2}`} stroke="#D9CDB8" strokeWidth="3" fill="none" />
  </g>
);
export const Pencil: React.FC<{ c?: string }> = ({ c = "#F39A1E" }) => (
  <g transform="rotate(-30)">
    <rect x="-8" y="-110" width="16" height="110" rx="3" fill={c} />
    <rect x="-8" y="-124" width="16" height="16" rx="3" fill="#FF8FA3" />
    <path d="M-8 0 L8 0 L0 22Z" fill="#F6D2A8" />
  </g>
);
export const PencilCup: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-24" y="-150" width="12" height="90" rx="4" fill="#F39A1E" transform="rotate(-8)" />
    <rect x="4" y="-156" width="12" height="96" rx="4" fill="#2EB872" transform="rotate(7)" />
    <rect x="-40" y="-100" width="80" height="100" rx="12" fill="#1F7FC4" />
    <rect x="-40" y="-100" width="80" height="18" rx="9" fill="#4FA3DD" />
  </g>
);
export const BookStack: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-90" y="-40" width="180" height="40" rx="6" fill="#0F4E86" />
    <rect x="-80" y="-78" width="166" height="38" rx="6" fill="#F39A1E" />
    <rect x="-86" y="-112" width="170" height="34" rx="6" fill="#2EB872" />
  </g>
);
export const Sticky: React.FC<{ x: number; y: number; lines: string[]; r?: number; c?: string }> = ({ x, y, lines, r = -4, c = "#FFE27A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="-80" y="-70" width="160" height="150" fill={c} />
    <rect x="-80" y="-70" width="160" height="22" fill="#000" opacity="0.06" />
    <circle cx="0" cy="-62" r="9" fill="#E9524A" />
    {lines.map((t, i) => <text key={i} x="0" y={-6 + i * 44} textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="34" fill="#1D1D1F">{t}</text>)}
  </g>
);
/** Closed book standing on the desk, cover facing the viewer (base at y). */
export const MathBook: React.FC<{ x: number; y: number }> = ({ x, y }) => (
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
export const TestPaper: React.FC<{ score: string; good?: boolean }> = ({ score, good }) => (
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
export const Corkboard: React.FC<{ x: number; y: number }> = ({ x, y }) => (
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
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; tail: [number, number]; lines: string[] }> = ({ x, y, w, h, tail, lines }) => (
  <g>
    <path d={`M${x + 50} ${y + h - 4} L${tail[0]} ${tail[1]} L${x + 140} ${y + h - 4}Z`} fill="#FFFFFF" stroke="#0F4E86" strokeWidth="6" strokeLinejoin="round" />
    <rect x={x} y={y} width={w} height={h} rx="40" fill="#FFFFFF" stroke="#0F4E86" strokeWidth="6" />
    <rect x={x + 46} y={y + h - 10} width="98" height="12" fill="#FFFFFF" />
    {lines.map((t, i) => <text key={i} x={x + w / 2} y={y + 78 + i * 62} textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="54" letterSpacing="-1.5" fill="#0F4E86">{t}</text>)}
  </g>
);
export const Eraser: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-40" y="-30" width="80" height="34" rx="8" fill="#FF8FA3" transform="rotate(-10)" />
    <rect x="-40" y="-30" width="34" height="34" rx="8" fill="#1F7FC4" transform="rotate(-10)" />
    {[[60, -4], [80, 0], [96, -6], [72, 4]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r="5" fill="#FF8FA3" opacity="0.7" />)}
  </g>
);
export const BrokenPencil: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform="rotate(-12)"><rect x="-90" y="-16" width="80" height="16" rx="3" fill="#F39A1E" /><rect x="-106" y="-16" width="18" height="16" rx="3" fill="#FF8FA3" /><path d="M-10 -16 l8 4 -6 4 8 4 -10 4Z" fill="#F6D2A8" /></g>
    <g transform="translate(40 -6) rotate(18)"><path d="M0 -16 l-8 4 6 4 -8 4 10 4 L50 0 L50 -16Z" fill="#F39A1E" /><path d="M50 -16 L72 -8 L50 0Z" fill="#F6D2A8" /></g>
  </g>
);
export const Scribble: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke="#1D1D1F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-70 0 q20 -40 40 -6 t36 -10 q22 -34 40 0 t30 -4 q-20 30 -50 8 t-40 18 q-30 6 -46 -20" />
    <path d="M-96 -40 l-16 -16 M100 -44 l18 -16 M4 -62 v-22" stroke="#E9524A" />
  </g>
);
export const ToteBag: React.FC = () => (
  <g>
    <path d="M-20 0 Q0 -60 30 0" stroke="#0F4E86" strokeWidth="8" fill="none" />
    <rect x="-50" y="0" width="110" height="120" rx="12" fill="#0F4E86" />
    <rect x="-30" y="24" width="70" height="40" rx="6" fill="#F39A1E" />
  </g>
);
export const Porch: React.FC = () => (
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


/* ---------- donuts (Minggu 2 soal cerita) ---------- */
export const Donut: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 34, c = "#F28CB1" }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy={r * 0.5} rx={r} ry={r * 0.3} fill="#000" opacity="0.08" />
    <circle r={r} fill="#E0A45E" />
    <path d={`M${-r * 0.92} ${-r * 0.1} Q${-r} ${-r * 0.95} 0 ${-r * 0.96} Q${r} ${-r * 0.95} ${r * 0.92} ${-r * 0.1} Q${r * 0.5} ${r * 0.25} 0 ${r * 0.05} Q${-r * 0.5} ${r * 0.25} ${-r * 0.92} ${-r * 0.1}Z`} fill={c} />
    <circle r={r * 0.3} fill="#FFFDF7" />
    {[[-0.5, -0.5, 20], [0.3, -0.62, -30], [0.62, -0.2, 60], [-0.68, -0.15, -60]].map(([dx, dy, rot], i) => (
      <rect key={i} x={dx * r - 4} y={dy * r - 2} width="8" height="4" rx="2" fill={["#FFFFFF", "#1F7FC4", "#FFE27A", "#2EB872"][i]} transform={`rotate(${rot} ${dx * r} ${dy * r})`} />
    ))}
  </g>
);
/** Open donut box (6 donuts, 3x2), seen from the front-top. */
export const DonutBox: React.FC<{ x: number; y: number; s?: number; open?: boolean; lid?: boolean }> = ({ x, y, s = 1, open = true, lid = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {open && lid ? <path d="M-150 -70 L150 -70 L170 -190 L-170 -190Z" fill="#F6E7CF" stroke="#E2CDAA" strokeWidth="4" /> : null}
    <rect x="-150" y="-70" width="300" height="140" rx="10" fill="#FFF6E8" stroke="#E2CDAA" strokeWidth="4" />
    {open ? [-90, 0, 90].flatMap((dx, i) => [<Donut key={`a${i}`} x={dx} y={-30} r={36} c={["#F28CB1", "#7B4A2E", "#FFE27A"][i]} />, <Donut key={`b${i}`} x={dx} y={30} r={36} c={["#7B4A2E", "#F28CB1", "#9FD3F5"][i]} />]) : null}
    <rect x="-150" y="40" width="300" height="34" rx="6" fill="#F39A1E" />
    <text x="0" y="65" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" letterSpacing="3" fill="#FFFFFF">DONAT</text>
  </g>
);
