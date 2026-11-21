// Animated story scenes for soal cerita (shown while the soal is read). Characters are the live SVG rig (rigv7/Figure.tsx),
// so arms, steps, heads and blinks move per frame. Every beat is passed in as a VO word time.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Figure as Figure7, Rig, P, Look } from "./rigv7/Figure";
import { look, base } from "./rigv7/cast";
import { Porch, Donut } from "./rigv7/sets";
import { shade } from "./rigv7/gradasi";

// 21 Nov 2026: rig v7 + gradasi/grain per frame (sama dengan board dan carousel). Panel cerita ±0,67 px/unit.
let uidSeq = 0;
const Figure: React.FC<{ look: Look; rig: Rig }> = ({ look: lk, rig }) => (
  <g dangerouslySetInnerHTML={{ __html: shade(renderToStaticMarkup(<Figure7 look={lk} rig={rig} />), `st${++uidSeq}`, 0.45) }} />
);
const rigClock = (t: number) => { (globalThis as unknown as { __rigFrame: number }).__rigFrame = Math.round(t * 30); };
import { ease, pop } from "./kit";

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpP = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const fig = (x: number, y: number, s: number, id: string, rig: Rig, key?: string) => (
  <g key={key} transform={`translate(${x} ${y}) scale(${s})`}><Figure look={look(id)} rig={rig} /></g>
);
/** Walk from x0 to x1 between t0 and t1: position, alternating feet and a little bounce. */
const walk = (t: number, t0: number, t1: number, x0: number, x1: number) => {
  const k = ease(t, t0, t1);
  const moving = t > t0 && t < t1;
  const ph = (t - t0) * 11;
  const s = Math.sin(ph), c = Math.cos(ph);
  const feet = moving
    ? { footA: [-48 + 26 * s, -Math.max(0, 22 * c)] as P, footB: [48 - 26 * s, -Math.max(0, -22 * c)] as P }
    : { footA: base.footA, footB: base.footB };
  return { x: lerp(x0, x1, k), bounce: moving ? -Math.abs(s) * 10 : 0, feet };
};
/** Crossfade weight of a shot that runs from a to b. */
const shotW = (t: number, a: number, b: number) => ease(t, a - 0.12, a + 0.22) * (1 - ease(t, b - 0.12, b + 0.22));
const Chip: React.FC<{ x: number; y: number; text: string; w: number; p: number }> = ({ x, y, text, w, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${0.4 + 0.6 * p})`} opacity={Math.min(1, p * 1.4)}>
      <rect x={-w / 2} y="-38" width={w} height="76" rx="38" fill="#0F4E86" />
      <text y="16" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="46" fill="#FFFFFF">{text}</text>
    </g>
  );
const Question: React.FC<{ x: number; y: number; p: number; t: number }> = ({ x, y, p, t }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 6) * 8}) scale(${p})`}>
      <circle r="62" fill="#FFFFFF" stroke="#0F4E86" strokeWidth="7" />
      <text y="28" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="84" fill="#F39A1E">?</text>
    </g>
  );

/* ================= Rani & permen (Tips Ngajar #1) ================= */
const CANDY = ["#E9524A", "#F39A1E", "#2EB872", "#1F7FC4", "#8D6CE0", "#F6C344"];
const Candy: React.FC<{ x: number; y: number; c: string; s?: number; r?: number }> = ({ x, y, c, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-16 0 L-30 -12 L-28 0 L-30 12Z" fill={c} opacity="0.8" /><path d="M16 0 L30 -12 L28 0 L30 12Z" fill={c} opacity="0.8" />
    <ellipse rx="18" ry="14" fill={c} /><path d="M-8 -7 Q0 -11 8 -7" stroke="#fff" strokeWidth="3" fill="none" opacity="0.6" />
  </g>
);
const Jar: React.FC<{ n: number }> = ({ n }) => (
  <g>
    <rect x="-95" y="-150" width="190" height="200" rx="34" fill="#E8F4FC" opacity="0.92" stroke="#B8D8EE" strokeWidth="6" />
    <rect x="-70" y="-176" width="140" height="34" rx="10" fill="#F39A1E" />
    {Array.from({ length: n }).map((_, i) => <Candy key={i} x={-58 + (i % 4) * 39} y={30 - Math.floor(i / 4) * 28} c={CANDY[i % 6]} s={0.85} r={(i * 37) % 40 - 20} />)}
  </g>
);
const Handful: React.FC = () => <g>{Array.from({ length: 5 }).map((_, i) => <Candy key={i} x={-30 + (i % 3) * 30} y={-14 - Math.floor(i / 3) * 24} c={CANDY[(i + 2) % 6]} s={0.8} r={i * 23} />)}</g>;
const SchoolYard: React.FC = () => (
  <g>
    <rect x="-700" y="-1100" width="1400" height="1100" fill="#DCEEFA" />
    <rect x="-700" y="-860" width="1400" height="400" fill="#F6EBDD" />
    <rect x="-700" y="-884" width="1400" height="40" fill="#C0533A" />
    {[-560, -300, -40, 220, 480].map((x) => <g key={x}><rect x={x} y="-800" width="170" height="140" rx="8" fill="#BFE0F5" stroke="#FFFFFF" strokeWidth="12" /><path d={`M${x + 85} -800 V-660`} stroke="#FFFFFF" strokeWidth="8" /></g>)}
    <rect x="-700" y="-600" width="1400" height="130" fill="#EBDCC8" />
    <rect x="600" y="-760" width="36" height="300" fill="#8C5A3A" />
    <circle cx="618" cy="-800" r="110" fill="#3CB56A" /><circle cx="545" cy="-740" r="74" fill="#2E9E57" />
    <rect x="-700" y="-470" width="1400" height="470" fill="#9BD27A" /><rect x="-700" y="-470" width="1400" height="14" fill="#B6E098" />
  </g>
);
const KS = 0.55, KY = -400;
const Shadow = ({ x }: { x: number }) => <ellipse cx={x} cy={KY + 4} rx="80" ry="12" fill="#000" opacity="0.12" />;
const holdJar = (extra: Partial<Rig> = {}): Rig => ({ expr: "senyum", ...base, elbows: [[-118, -560], [118, -560]], handA: [-66, -505], handB: [66, -505], gaze: [0.2, 0.4], ...extra });

export type RaniTimes = { a0: number; n24: number; b0: number; give: [number, number, number]; c0: number; q: number; sisa: number; end: number };
export const RaniStory: React.FC<{ t: number; T: RaniTimes }> = ({ t, T }) => {
  rigClock(t);
  const wA = shotW(t, T.a0, T.b0), wB = shotW(t, T.b0, T.c0), wC = shotW(t, T.c0, T.end + 5);
  const zoom = (a: number, b: number) => `translate(0 -686) scale(${1 + 0.05 * ease(t, a, b)}) translate(0 686)`;
  // shot A: Rani walks in with a jar of 24
  const wk = walk(t, T.a0, T.a0 + 1.0, -760, -150);
  const chip24 = pop(t, T.n24);
  // shot B: three handfuls fly to three friends
  const FR: [string, number][] = [["sd-dimas", -120], ["sd-aisyah", 170], ["sd-rendi", 460]];
  const gone = T.give.filter((g) => t >= g).length;
  const throwK = Math.max(...T.give.map((g) => ease(t, g - 0.25, g) * (1 - ease(t, g + 0.25, g + 0.55))));
  const raniB = holdJar({ elbows: [[-118, -560], lerpP([118, -560], [196, -626], throwK)], handB: lerpP([66, -505], [250, -650], throwK), gaze: [1, 0], turn: 0.35 });
  const jarB: P = [-470 + KS * -20, KY + KS * -500];
  // shot C
  const q = pop(t, T.q, { damping: 9, stiffness: 200, mass: 0.6 });
  const tilt = ease(t, T.c0, T.c0 + 0.6) * 7;
  return (
    <svg viewBox="-700 -1000 1400 628" style={{ width: "100%", height: "100%", display: "block" }}>
      {wA > 0.01 ? (
        <g opacity={wA} transform={zoom(T.a0, T.b0)}>
          <SchoolYard /><Shadow x={wk.x} />
          {fig(wk.x, KY + wk.bounce, KS, "sd-nisa", holdJar({ ...wk.feet, front: <g transform="translate(0 -500)"><Jar n={24} /></g> }))}
          {chip24 > 0.01 ? [[-60, -820], [-250, -760], [-40, -700]].map(([x, y], i) => <path key={i} transform={`translate(${wk.x + 130 + x * 0.3} ${y}) scale(${pop(t, T.n24 + i * 0.1)})`} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6Z" fill="#F6C344" />) : null}
          <Chip x={200} y={-760} text="24 permen" w={300} p={chip24} />
        </g>
      ) : null}
      {wB > 0.01 ? (
        <g opacity={wB} transform={zoom(T.b0, T.c0)}>
          <SchoolYard />
          {[-470, ...FR.map((f) => f[1])].map((x) => <Shadow key={x} x={x} />)}
          {fig(-470, KY, KS, "sd-nisa", { ...raniB, front: <g transform="translate(-20 -500)"><Jar n={24 - 5 * gone} /></g> })}
          {FR.map(([id, x], i) => {
            const g = T.give[i];
            const reach = ease(t, g - 0.2, g + 0.2);
            const got = t >= g + 0.45;
            return fig(x, KY - (got ? Math.abs(Math.sin((t - g) * 8)) * 8 * (1 - ease(t, g + 0.45, g + 1.2)) : 0), KS, id, {
              expr: got ? "nyengir" : "senyum", ...base, handA: lerpP([-150, -362], [-190, -640], reach), handB: [150, -362], gaze: [-1, 0], turn: -0.3,
              inHandA: got ? <Handful /> : undefined,
            }, id);
          })}
          {FR.map(([, x], i) => {
            const g = T.give[i];
            const m = ease(t, g - 0.1, g + 0.45);
            if (m <= 0 || m >= 1) return null;
            const to: P = [x + KS * -190, KY + KS * -640];
            const px = lerp(jarB[0], to[0], m), py = lerp(jarB[1], to[1], m) - Math.sin(m * Math.PI) * 140;
            return <g key={i} transform={`translate(${px} ${py}) scale(${KS * 1.3})`}><Handful /></g>;
          })}
          {FR.map(([, x], i) => <Chip key={i} x={x + 112} y={-830} text="5" w={90} p={pop(t, T.give[i] + 0.45)} />)}
        </g>
      ) : null}
      {wC > 0.01 ? (
        <g opacity={wC} transform={zoom(T.c0, T.end)}>
          <SchoolYard /><Shadow x={-150} />
          {fig(-150, KY, KS, "sd-nisa", holdJar({ expr: "netral", gaze: [0, 1], head: { tilt, dy: tilt * 1.5 }, front: <g transform="translate(0 -500)"><Jar n={9} /></g> }))}
          <Question x={60} y={-890} p={q} t={t} />
          <Chip x={300} y={-720} text="sisa?" w={200} p={pop(t, T.sisa)} />
        </g>
      ) : null}
    </svg>
  );
};

/* ================= Ibu & donat (Bahas Soal #3) ================= */
const GLAZE = ["#F28CB1", "#7B4A2E", "#FFE27A", "#9FD3F5"];
const Shop: React.FC = () => (
  <g>
    <rect x="-700" y="-1100" width="1400" height="1100" fill="#FDF1E2" />
    <rect x="-40" y="-1060" width="740" height="70" fill="#F39A1E" />
    <text x="330" y="-1012" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="40" letterSpacing="6" fill="#FFFFFF">TOKO DONAT</text>
    {[-900, -760].map((y) => (
      <g key={y}><rect x="-40" y={y} width="680" height="16" rx="6" fill="#B07A4A" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <Donut key={i} x={20 + i * 92} y={y - 38} r={34} c={GLAZE[(i + (y === -900 ? 0 : 2)) % 4]} />)}</g>
    ))}
    <rect x="-60" y="-600" width="760" height="600" fill="#C99566" /><rect x="-60" y="-600" width="760" height="40" fill="#DDB083" />
  </g>
);
const ClosedBox: React.FC<{ y: number; p: number }> = ({ y, p }) => (
  <g transform={`translate(0 ${y}) scale(${p})`} opacity={Math.min(1, p * 1.5)}>
    <rect x="-150" y="-46" width="300" height="92" rx="10" fill="#FFF6E8" stroke="#E2CDAA" strokeWidth="4" />
    <rect x="-150" y="6" width="300" height="34" rx="6" fill="#F39A1E" />
    <text x="0" y="31" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" letterSpacing="3" fill="#FFFFFF">DONAT</text>
  </g>
);
/** Donut box from the front; lid opens with `open`, donut j shows with `d[j]`. */
const OpenBox: React.FC<{ open: number; d: number[] }> = ({ open, d }) => (
  <g>
    {open > 0.02 ? <path d={`M-150 -70 L150 -70 L${150 + 20 * open} ${-70 - 120 * open} L${-150 - 20 * open} ${-70 - 120 * open}Z`} fill="#F6E7CF" stroke="#E2CDAA" strokeWidth="4" /> : null}
    <rect x="-150" y="-70" width="300" height="140" rx="10" fill="#FFF6E8" stroke="#E2CDAA" strokeWidth="4" />
    {[-90, 0, 90].flatMap((dx, i) => [0, 1].map((r) => {
      const j = r * 3 + i, p = d[j] ?? 1;
      return p > 0.08 ? <g key={j} transform={`translate(${dx} ${r ? 30 : -30}) scale(${p})`}><Donut x={0} y={0} r={36} c={GLAZE[(j * 3 + 1) % 4]} /></g> : null;
    }))}
    <rect x="-150" y="40" width="300" height="34" rx="6" fill="#F39A1E" />
    <text x="0" y="65" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" letterSpacing="3" fill="#FFFFFF">DONAT</text>
  </g>
);
const PlateOf: React.FC<{ d: number[] }> = ({ d }) => (
  <g>
    <ellipse cx="0" cy="0" rx="130" ry="30" fill="#FFFFFF" stroke="#D9CDB8" strokeWidth="5" />
    {[[-70, -18], [-20, -24], [30, -18], [80, -14], [-45, -44], [5, -48], [55, -40], [-15, -70], [30, -70]].map(([x, y], i) =>
      (d[i] ?? 0) > 0.08 ? <g key={i} transform={`translate(${x} ${y}) scale(${d[i]})`}><Donut x={0} y={0} r={24} c={GLAZE[i % 4]} /></g> : null)}
  </g>
);

export type IbuTimes = { a0: number; boxes: number; kotak: number; b0: number; lid: number; six: number; c0: number; nine: number; tetangga: number; sisa: number; end: number };
export const IbuStory: React.FC<{ t: number; T: IbuTimes }> = ({ t, T }) => {
  rigClock(t);
  const wA = shotW(t, T.a0, T.b0), wB = shotW(t, T.b0, T.c0), wC = shotW(t, T.c0, T.end + 5);
  const zoom = (a: number, b: number) => `translate(0 -800) scale(${1 + 0.05 * ease(t, a, b)}) translate(0 800)`;
  const holdBoxes: Rig = { expr: "senyum", ...base, elbows: [[-185, -540], [185, -540]], handA: [-162, -405], handB: [162, -405], gaze: [0.4, 0.2], head: { tilt: 3 } };
  const wk = walk(t, T.a0, T.a0 + 0.9, -900, -330);
  const bp = [0, 1, 2, 3].map((i) => pop(t, T.boxes + i * 0.17, { damping: 11, stiffness: 220, mass: 0.6 }));
  const lid = ease(t, T.lid, T.lid + 0.45);
  const six = Array.from({ length: 6 }, (_, j) => pop(t, T.lid + 0.35 + j * 0.09, { damping: 10, stiffness: 240, mass: 0.5 }));
  const wkC = walk(t, T.c0 - 0.1, T.c0 + 0.8, 700, 250);
  const nine = Array.from({ length: 9 }, (_, i) => pop(t, T.nine + 0.1 + i * 0.07, { damping: 10, stiffness: 240, mass: 0.5 }));
  const reach = ease(t, T.tetangga - 0.2, T.tetangga + 0.3);
  return (
    <svg viewBox="-700 -1100 1400 600" style={{ width: "100%", height: "100%", display: "block" }}>
      {wA > 0.01 ? (
        <g opacity={wA} transform={zoom(T.a0, T.b0)}>
          <Shop />
          <g transform={`translate(${wk.x} ${-248 + wk.bounce * 0.74}) scale(0.74)`}>
            <Figure look={look("ortu-bunda")} rig={{
              ...holdBoxes, ...wk.feet,
              front: <g><ClosedBox y={-390} p={bp[0]} /><ClosedBox y={-482} p={bp[1]} /><ClosedBox y={-574} p={bp[2]} />
                {bp[3] > 0.01 ? <g transform={`translate(0 -690) scale(${bp[3]})`}><OpenBox open={0} d={[1, 1, 1, 1, 1, 1]} /></g> : null}
                <circle cx="-160" cy="-405" r="22" fill="#E6B48F" /><circle cx="160" cy="-405" r="22" fill="#C9946E" /></g>,
            }} />
          </g>
          <Chip x={-110} y={-900} text="4 kotak" w={180} p={pop(t, T.kotak)} />
        </g>
      ) : null}
      {wB > 0.01 ? (
        <g opacity={wB} transform={zoom(T.b0, T.c0)}>
          <rect x="-700" y="-1100" width="1400" height="600" fill="#FDEBD3" />
          <rect x="-700" y="-640" width="1400" height="140" fill="#C99566" /><rect x="-700" y="-640" width="1400" height="26" fill="#DDB083" />
          <g transform="translate(-60 -760) scale(1.6)"><OpenBox open={lid} d={six} /></g>
          <g transform={`translate(330 -900) scale(${pop(t, T.six)})`}><circle r="78" fill="#1F7FC4" /><text y="30" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="86" fill="#FFFFFF">6</text><text y="128" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="700" fontSize="34" fill="#0F4E86">per kotak</text></g>
        </g>
      ) : null}
      {wC > 0.01 ? (
        <g opacity={wC} transform={zoom(T.c0, T.end)}>
          <g transform="translate(0 -60)"><Porch /></g>
          <g transform="translate(-300 -160) scale(0.78)">
            <Figure look={look("ortu-ibu")} rig={{ expr: reach > 0.5 ? "nyengir" : "senyum", ...base, handA: [-150, -362], handB: lerpP([150, -362], [300, -600], reach), gaze: [1, 0.2], turn: 0.35 }} />
          </g>
          <g transform={`translate(${wkC.x} ${-160 + wkC.bounce * 0.78}) scale(0.78)`}>
            <Figure look={look("ortu-bunda")} rig={{ expr: "senyum", ...base, ...wkC.feet, elbows: [[-180, -560], [150, -470]], handA: [-330, -610], handB: [150, -362], gaze: [-1, 0.2], turn: -0.35, inHandA: <g transform="translate(-10 -10)"><PlateOf d={nine} /></g> }} />
          </g>
          <Chip x={-30} y={-1010} text="9 donat" w={190} p={pop(t, T.nine)} />
          <Chip x={460} y={-1010} text="sisa?" w={170} p={pop(t, T.sisa)} />
        </g>
      ) : null}
    </svg>
  );
};
