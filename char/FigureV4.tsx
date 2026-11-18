import React, { useId } from "react";
import { useCurrentFrame } from "./stub/remotion.js";

/*
 * Code-only character rig (SVG). No AI images.
 * Coordinate system: feet on y=0, head top near y=-1010, x=0 is the body centre. Screen-left limb = "A", screen-right = "B".
 * Limbs are 2-bone IK chains: give a hand/foot target, the elbow/knee is solved.
 */

export type P = [number, number];
export type Expr = "senyum" | "netral" | "sedih" | "kaget" | "nyengir" | "datar";

const len = (x: number, y: number) => Math.hypot(x, y) || 0.0001;

export const ik = (s: P, t: P, l1: number, l2: number, bend: 1 | -1): { j: P; e: P } => {
  const dx = t[0] - s[0];
  const dy = t[1] - s[1];
  const d0 = len(dx, dy);
  const d = Math.min(d0, l1 + l2 - 0.5);
  const ux = dx / d0;
  const uy = dy / d0;
  const e: P = [s[0] + ux * d, s[1] + uy * d];
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return { j: [s[0] + ux * a - uy * h * bend, s[1] + uy * a + ux * h * bend], e };
};

/*
 * Joint boundaries (adrian 2026-11-03: "movement bone animationnya dikasi boundaries biar ga uncanny").
 * - reach is clamped so a limb never locks dead-straight (max 97% of full length) or folds flat (min 38 deg at the joint);
 * - elbows pick the natural side automatically: down and away from the body, never swinging up across the face;
 * - knees keep the requested side but get the same reach limits;
 * - head tilt, head offset and body lean are clamped.
 */
const JOINT_MIN_DEG = 38;
const REACH_MAX = 0.97;
const clampReach = (s: P, t: P, l1: number, l2: number, rmax = REACH_MAX): P => {
  const dx = t[0] - s[0];
  const dy = t[1] - s[1];
  const d0 = len(dx, dy);
  const dMax = (l1 + l2) * rmax;
  const c = Math.cos((JOINT_MIN_DEG * Math.PI) / 180);
  const dMin = Math.sqrt(l1 * l1 + l2 * l2 - 2 * l1 * l2 * c);
  const d = Math.max(dMin, Math.min(dMax, d0));
  return [s[0] + (dx / d0) * d, s[1] + (dy / d0) * d];
};
export const ikArm = (s: P, t: P, l1: number, l2: number, side: -1 | 1, force?: 1 | -1): { j: P; e: P } => {
  const tc = clampReach(s, t, l1, l2);
  if (force) return ik(s, tc, l1, l2, force);
  const c1 = ik(s, tc, l1, l2, 1);
  const c2 = ik(s, tc, l1, l2, -1);
  const score = (j: P) => j[1] + 0.8 * side * j[0]; // lower + further out = more natural
  return score(c1.j) >= score(c2.j) ? c1 : c2;
};
export const ikLeg = (s: P, t: P, l1: number, l2: number, side: -1 | 1, bend?: 1 | -1) => {
  const tc = clampReach(s, t, l1, l2, 0.995);
  if (bend) return ik(s, tc, l1, l2, bend);
  const c1 = ik(s, tc, l1, l2, 1);
  const c2 = ik(s, tc, l1, l2, -1);
  return side * c1.j[0] >= side * c2.j[0] ? c1 : c2; // knees never knock inward
};
const clampN = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

const EX: Record<Expr, { browY: number; browRot: number; open: number; lid: number; mouth: string }> = {
  senyum: { browY: -6, browRot: -6, open: 0.92, lid: 0.08, mouth: "open" },
  netral: { browY: 0, browRot: 0, open: 1, lid: 0.12, mouth: "smile" },
  sedih: { browY: -4, browRot: 16, open: 0.86, lid: 0.32, mouth: "frown" },
  kaget: { browY: -16, browRot: -3, open: 1.18, lid: 0, mouth: "o" },
  nyengir: { browY: -2, browRot: -10, open: 0.8, lid: 0.3, mouth: "smirk" },
  datar: { browY: 2, browRot: 4, open: 0.9, lid: 0.38, mouth: "flat" },
};

export type Look = {
  kind: "girl" | "man" | "woman";
  hijab?: string;
  mustache?: string;
  old?: boolean; // grey temples + forehead lines
  hijabShade?: string;
  skin: string;
  skinLight: string;
  skinShade: string;
  hair: string;
  shirt: string;
  shirtShade: string;
  bottom: string;
  bottomShade: string;
  /* cast-bank variation (2026-11-09). All optional: old looks render exactly as before. */
  hairStyle?: "hijab" | "bob" | "panjang" | "kuncir" | "keriting" | "sanggul" | "pixie" | "cepak" | "botak" | "gondrong" | "ikal";
  hijabStyle?: "lebar" | "bergo" | "pashmina";
  hijabAccent?: string;
  glasses?: "bulat" | "kotak";
  hat?: "peci" | "helm" | "topi" | "caping" | "proyek";
  hatColor?: string;
  beard?: boolean;
  build?: "kurus" | "sedang" | "gemuk";
  bottomStyle?: "rok" | "celana";
  top?: "kaos" | "kemeja" | "jaket" | "batik";
  /* Prestama: school kids */
  boy?: boolean;
  longPants?: boolean;
  longSleeve?: boolean;
  longSkirt?: boolean;
  casual?: boolean; // kaos at home: round neckline, no collar/badge
  tie?: string;
  tieShade?: string;
};

export const NISA: Look = {
  kind: "girl",
  skin: "#C98A5E",
  skinLight: "#DDA375",
  skinShade: "#A86C45",
  hair: "#1E1513",
  shirt: "#F6F3EC",
  shirtShade: "#D9D3C4",
  bottom: "#B8282C",
  bottomShade: "#8E1C22",
};

export const BAPAK: Look = {
  kind: "man",
  skin: "#A86E46",
  skinLight: "#BE8257",
  skinShade: "#875535",
  hair: "#1A1412",
  shirt: "#6E7A4E",
  shirtShade: "#55603B",
  bottom: "#3C3E44",
  bottomShade: "#2A2B30",
};

const useBlink = (seed = 0) => {
  const frame = useCurrentFrame();
  const ph = (frame + seed * 37 + 60) % 104;
  return ph < 2 ? 0.08 : ph < 4 ? 0.45 : 1;
};

export const IBU: Look = {
  kind: "woman",
  skin: "#B87A4E",
  skinLight: "#CC9063",
  skinShade: "#966039",
  hair: "#1E1513",
  hijab: "#2F6B57",
  hijabShade: "#22513F",
  shirt: "#C9773F",
  shirtShade: "#A55E2E",
  bottom: "#3B2F2A",
  bottomShade: "#2A211D",
};

/* ---------- Style system (Prestama v4: own look, not the cast-bank one) ---------- */
export type Style = {
  key: string; name: string; note: string;
  face: "bulat" | "oval" | "lingkaran";
  eyes: "bean" | "dot" | "happy" | "anime";
  brows: "kapsul" | "tipis" | "none";
  nose: "titik" | "garis" | "none";
  cheeks: "lembut" | "bulat" | "none";
  shade: "kilap" | "dua" | "datar";
  headK: number; limbK: number;
  outline?: "stiker" | "offset";
  riso?: boolean;
};
export const STYLES: Style[] = [
  { key: "lembut", name: "Lembut", note: "Kilap gradien halus, mata kacang, pipi merona. Paling dekat ke gaya Apple.", face: "bulat", eyes: "bean", brows: "kapsul", nose: "titik", cheeks: "lembut", shade: "kilap", headK: 1.08, limbK: 1 },
  { key: "stiker", name: "Stiker", note: "Garis tepi gelap + bingkai putih seperti stiker. Tegas di feed kecil.", face: "bulat", eyes: "dot", brows: "tipis", nose: "garis", cheeks: "bulat", shade: "dua", headK: 1.04, limbK: 1, outline: "stiker" },
  { key: "chibi", name: "Chibi", note: "Kepala besar, badan mungil, mata kacang. Paling imut untuk murid.", face: "bulat", eyes: "bean", brows: "kapsul", nose: "none", cheeks: "bulat", shade: "dua", headK: 1.3, limbK: 1.12 },
  { key: "geometrik", name: "Geometrik", note: "Kepala lingkaran sempurna, fitur minimal, warna datar. Rapi dan editorial.", face: "lingkaran", eyes: "dot", brows: "none", nose: "none", cheeks: "none", shade: "datar", headK: 1, limbK: 0.86 },
  { key: "riso", name: "Riso", note: "Cetak risograf: bayangan biru geser + butiran. Terasa hangat dan artsy.", face: "bulat", eyes: "happy", brows: "tipis", nose: "titik", cheeks: "bulat", shade: "datar", headK: 1.06, limbK: 1, riso: true },
  { key: "offset", name: "Garis Offset", note: "Isi warna datar dengan garis tepi yang sengaja meleset. Gaya ilustrasi majalah.", face: "oval", eyes: "dot", brows: "tipis", nose: "garis", cheeks: "none", shade: "datar", headK: 1, limbK: 0.94, outline: "offset" },
  { key: "anime", name: "Anime Ringan", note: "Mata besar berkilau, wajah oval, shading lembut. Ekspresif untuk Reels.", face: "oval", eyes: "anime", brows: "tipis", nose: "garis", cheeks: "lembut", shade: "kilap", headK: 1.1, limbK: 0.96 },
];
let ST: Style = STYLES[0];
export const setStyle = (k: string) => { ST = STYLES.find((x) => x.key === k) ?? STYLES[0]; };
export const curStyle = () => ST;

/* ---------- Head ---------- */
export const Head: React.FC<{
  look: Look;
  expr: Expr;
  gaze?: P;
  turn?: number;
  sway?: number;
  wet?: boolean;
  id: string;
}> = ({ look, expr, gaze = [0, 0], turn = 0, sway = 0, wet, id }) => {
  const e = EX[expr];
  const blink = useBlink(look.kind === "man" ? 3 : 0);
  const open = Math.max(0.1, e.open * blink);
  const girl = look.kind === "girl";
  const woman = look.kind === "woman";
  const hairOn = woman && !!look.hairStyle && look.hairStyle !== "hijab";
  const hs = look.hijabStyle ?? "lebar";
  const hj = woman || (girl && !!look.hijab);
  const fx = turn * 18;
  const ink = "#24160F";
  const W = ST.face === "lingkaran" ? 114 : girl ? 114 : 100;
  const faceD =
    ST.face === "lingkaran"
      ? `M${-W} 6 A${W} ${W} 0 1 1 ${W} 6 A${W} ${W} 0 1 1 ${-W} 6Z`
      : ST.face === "oval"
        ? `M${-W} -6 C${-W} -84 ${-W * 0.56} -126 0 -126 C${W * 0.56} -126 ${W} -84 ${W} -6 C${W} 72 ${W * 0.46} 132 0 132 C${-W * 0.46} 132 ${-W} 72 ${-W} -6Z`
        : `M${-W} 0 C${-W} -70 ${-W * 0.58} -120 0 -120 C${W * 0.58} -120 ${W} -70 ${W} 0 C${W} 80 ${W * 0.62} 124 0 124 C${-W * 0.62} 124 ${-W} 80 ${-W} 0Z`;
  const eyeX = girl ? 44 : 40;
  const eyeY = ST.eyes === "anime" ? 26 : 22;
  const sheen = (d: string, k = 1) => (ST.shade === "kilap" ? <path d={d} fill={`url(#sh${id})`} opacity={k} /> : null);
  const eye = (side: -1 | 1) => {
    const x = side * eyeX + fx;
    const gx = gaze[0] * 5 + turn * 3, gy = gaze[1] * 4;
    const happy = ST.eyes === "happy" && (expr === "senyum" || expr === "nyengir");
    if (happy) return <path key={side} transform={`translate(${x} ${eyeY})`} d="M-15 5 Q0 -12 15 5" stroke={ink} strokeWidth="6.5" fill="none" strokeLinecap="round" />;
    if (ST.eyes === "dot" || ST.eyes === "happy")
      return (
        <g key={side} transform={`translate(${x} ${eyeY})`}>
          <ellipse cx={gx} cy={gy} rx="9.5" ry={12 * open} fill={ink} />
          {open > 0.5 ? <circle cx={gx + 3} cy={gy - 4.5} r="3" fill="#fff" /> : null}
        </g>
      );
    if (ST.eyes === "bean")
      return (
        <g key={side} transform={`translate(${x} ${eyeY})`}>
          <ellipse cx={gx} cy={gy} rx="12" ry={17 * open} fill={ink} />
          {open > 0.5 ? <><circle cx={gx + 4} cy={gy - 7} r="5" fill="#fff" /><circle cx={gx - 4} cy={gy + 6} r="2.2" fill="#fff" opacity="0.8" /></> : null}
          {(girl && !look.boy) || woman ? <path d={`M${side * 10} -14 q${side * 6} -4 ${side * 9} -12`} stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" /> : null}
        </g>
      );
    // anime
    return (
      <g key={side} transform={`translate(${x} ${eyeY}) scale(1 ${open})`}>
        <clipPath id={`ae${id}${side}`}><path d="M-25 2 C-25 -24 25 -24 25 2 C25 24 -25 24 -25 2Z" /></clipPath>
        <path d="M-25 2 C-25 -24 25 -24 25 2 C25 24 -25 24 -25 2Z" fill="#FFFDF8" />
        <g clipPath={`url(#ae${id}${side})`}>
          <circle cx={gx} cy={gy + 2} r="18" fill={`url(#ir${id})`} />
          <circle cx={gx} cy={gy + 2} r="8.5" fill="#1A0D08" />
          <circle cx={gx + 7} cy={gy - 6} r="6.5" fill="#fff" />
          <circle cx={gx - 6} cy={gy + 9} r="3" fill="#fff" opacity="0.85" />
        </g>
        <path d="M-28 0 C-20 -27 20 -27 28 -2" stroke={ink} strokeWidth="6.5" fill="none" strokeLinecap="round" />
        {(girl && !look.boy) || woman ? <path d={`M${side * 26} -3 q${side * 8} -2 ${side * 12} -11`} stroke={ink} strokeWidth="4.5" fill="none" strokeLinecap="round" /> : null}
      </g>
    );
  };
  const brow = (side: -1 | 1) => {
    if (ST.brows === "none") return null;
    const y = (ST.eyes === "anime" ? -16 : ST.eyes === "bean" ? -14 : -10) + e.browY;
    return (
      <g key={"b" + side} transform={`translate(${side * eyeX + fx} ${y}) rotate(${side * e.browRot})`}>
        {ST.brows === "kapsul" ? (
          <rect x="-15" y="-5.5" width="30" height="11" rx="5.5" fill={look.hair} />
        ) : (
          <path d="M-16 3 Q0 -6 16 3" stroke={look.hair} strokeWidth={look.kind === "man" ? 7 : 5} fill="none" strokeLinecap="round" />
        )}
      </g>
    );
  };
  const mouthD: Record<string, React.ReactNode> = {
    smile: <path d="M-17 -2 Q0 13 17 -2" stroke="#4A1E16" strokeWidth="5" fill="none" strokeLinecap="round" />,
    open: (
      <g>
        <path d="M-22 -4 Q0 -1 22 -4 Q20 22 0 24 Q-20 22 -22 -4Z" fill="#5A2219" />
        <path d="M-12 14 Q0 8 12 14 Q8 22 0 23 Q-8 22 -12 14Z" fill="#EF7F74" />
      </g>
    ),
    frown: <path d="M-15 8 Q0 -4 15 8" stroke="#4A1E16" strokeWidth="5" fill="none" strokeLinecap="round" />,
    o: <ellipse cy="6" rx="10" ry="13" fill="#5A2219" />,
    smirk: <path d="M-16 4 Q4 8 18 -5" stroke="#4A1E16" strokeWidth="5" fill="none" strokeLinecap="round" />,
    flat: <path d="M-12 4 L12 4" stroke="#4A1E16" strokeWidth="5" fill="none" strokeLinecap="round" />,
  };
  const cheek = (side: -1 | 1) =>
    ST.cheeks === "lembut" ? (
      <ellipse key={"c" + side} cx={side * (eyeX + 18) + fx} cy={66} rx="24" ry="14" fill={`url(#bl${id})`} />
    ) : ST.cheeks === "bulat" ? (
      <circle key={"c" + side} cx={side * (eyeX + 16) + fx} cy={64} r="13" fill="#F28B86" opacity={girl ? 0.6 : 0.4} />
    ) : null;
  /* new default hair (not the cast-bank pigtails / spiky fringe) */
  const girlBack = "M-126 0 Q-134 -152 0 -154 Q134 -152 126 0 Q130 96 108 156 Q84 168 72 126 L-72 126 Q-84 168 -108 156 Q-130 96 -126 0Z";
  const girlFront = "M-118 -6 Q-122 -138 0 -140 Q122 -138 118 -6 Q112 -64 78 -84 Q40 -46 -16 -66 Q-60 -80 -84 -60 Q-108 -42 -118 -6Z";
  const boyHair = "M-116 -6 Q-126 -126 -36 -150 Q36 -170 92 -136 Q128 -104 116 -6 L102 -18 Q98 -64 66 -84 Q30 -62 -18 -82 Q-66 -66 -102 -18Z";
  const boyTuft = "M-40 -146 Q-18 -186 32 -170 Q8 -164 -2 -142Z";
  return (
    <g>
      <defs>
        <linearGradient id={`sh${id}`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#3A1A08" stopOpacity="0.16" />
        </linearGradient>
        <radialGradient id={`bl${id}`}><stop offset="0" stopColor="#FF7E78" stopOpacity={girl ? 0.55 : 0.36} /><stop offset="1" stopColor="#FF7E78" stopOpacity="0" /></radialGradient>
        <linearGradient id={`ir${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A2016" /><stop offset="1" stopColor="#9A6038" /></linearGradient>
        <clipPath id={`fc${id}`}><path d={faceD} /></clipPath>
      </defs>
      {/* back layer: hair / hijab */}
      {woman && hairOn ? (
        <HairBack look={look} sway={sway} />
      ) : hj && hs === "bergo" ? (
        <g>
          <path d="M-132 -10 Q-140 -160 0 -166 Q140 -160 132 -10 Q134 84 156 172 Q0 196 -156 172 Q-134 84 -132 -10Z" fill={look.hijab} />
          {ST.shade !== "datar" ? <path d="M40 -154 Q140 -134 132 -10 Q134 84 156 172 Q114 182 72 184 Q114 84 40 -154Z" fill={look.hijabShade} opacity="0.55" /> : null}
          {sheen("M-132 -10 Q-140 -160 0 -166 Q140 -160 132 -10 Q134 84 156 172 Q0 196 -156 172 Q-134 84 -132 -10Z")}
        </g>
      ) : woman && hs === "pashmina" ? (
        <g>
          <path d="M-134 -10 Q-142 -160 0 -166 Q142 -160 134 -10 Q136 92 124 204 Q0 224 -154 204 Q-136 92 -134 -10Z" fill={look.hijab} />
          {ST.shade !== "datar" ? <path d="M60 -144 Q144 -124 134 -10 Q136 92 124 204 L84 208 Q114 82 60 -144Z" fill={look.hijabShade} opacity="0.55" /> : null}
          {sheen("M-134 -10 Q-142 -160 0 -166 Q142 -160 134 -10 Q136 92 124 204 Q0 224 -154 204 Q-136 92 -134 -10Z")}
        </g>
      ) : woman ? (
        <g>
          <path d="M-138 -10 Q-144 -160 0 -166 Q144 -160 138 -10 Q140 112 182 218 Q0 240 -182 218 Q-140 112 -138 -10Z" fill={look.hijab} />
          {ST.shade !== "datar" ? <path d="M40 -154 Q144 -134 138 -10 Q140 112 182 218 Q124 230 72 232 Q124 102 40 -154Z" fill={look.hijabShade} opacity="0.55" /> : null}
          {sheen("M-138 -10 Q-144 -160 0 -166 Q144 -160 138 -10 Q140 112 182 218 Q0 240 -182 218 Q-140 112 -138 -10Z")}
        </g>
      ) : girl && look.boy ? (
        <path d={boyHair} fill={look.hair} />
      ) : girl ? (
        <g>
          <path d={girlBack} fill={look.hair} />
          {sheen(girlBack, 0.7)}
        </g>
      ) : look.hairStyle === "gondrong" ? (
        <path fill={look.hair} d="M-112 0 Q-124 -150 0 -156 Q124 -150 112 0 Q124 90 112 170 Q60 186 40 160 L-40 160 Q-60 186 -112 170 Q-124 90 -112 0Z" />
      ) : look.hairStyle === "ikal" ? (
        <g fill={look.hair}>
          {[-90, -60, -28, 4, 36, 68, 94].map((x, i) => <circle key={i} cx={x} cy={-104 - (i % 2) * 18 + Math.abs(x) * 0.25} r="34" />)}
          <path d="M-104 -10 Q-112 -114 0 -130 Q112 -114 104 -10Z" />
        </g>
      ) : look.hairStyle === "botak" ? null : look.hairStyle === "cepak" ? (
        <path d="M-104 -10 Q-112 -122 0 -136 Q112 -122 104 -10 L96 -20 Q92 -80 0 -96 Q-92 -80 -96 -20Z" fill={look.hair} />
      ) : (
        <path d={boyHair} fill={look.hair} transform="scale(0.9)" />
      )}
      {/* ears */}
      {!hj ? <ellipse cx={-W + 2} cy="24" rx="15" ry="21" fill={look.skin} /> : null}
      {!hj ? <ellipse cx={W - 2} cy="24" rx="15" ry="21" fill={ST.shade === "datar" ? look.skin : look.skinShade} /> : null}
      {/* face */}
      <path d={faceD} fill={look.skin} />
      {ST.shade === "dua" ? <g clipPath={`url(#fc${id})`}><ellipse cx={W * 1.25} cy="20" rx={W * 0.75} ry="190" fill={look.skinShade} opacity="0.55" /></g> : null}
      {sheen(faceD)}
      {cheek(-1)}
      {cheek(1)}
      {brow(-1)}
      {brow(1)}
      {eye(-1)}
      {eye(1)}
      {ST.nose === "titik" ? <ellipse cx={fx * 1.3} cy="52" rx="6.5" ry="4.5" fill={look.skinShade} /> : ST.nose === "garis" ? <path d={`M${3 + fx * 1.3} 40 Q${-6 + fx * 1.3} 54 ${5 + fx * 1.3} 56`} stroke={look.skinShade} strokeWidth="4.5" fill="none" strokeLinecap="round" /> : null}
      {look.kind === "man" && look.mustache ? <path d={`M${-26 + fx} 76 Q${fx} 66 ${26 + fx} 76 Q${fx} 72 ${-26 + fx} 76Z`} stroke={look.mustache} strokeWidth="7" fill={look.mustache} strokeLinejoin="round" /> : null}
      {look.old ? (
        <g stroke={look.skinShade} strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.8">
          <path d={`M${-30 + fx} -60 Q${fx} -66 ${30 + fx} -60`} />
          <path d={`M${-66 + fx} 46 q-6 14 4 26`} />
          <path d={`M${66 + fx} 46 q6 14 -4 26`} />
        </g>
      ) : null}
      <g transform={`translate(${fx} ${girl ? 86 : 92})`}>{mouthD[e.mouth]}</g>
      {look.beard ? <path d="M-94 34 Q-86 124 0 142 Q86 124 94 34 Q76 112 0 122 Q-76 112 -94 34Z" fill={look.hair} opacity="0.42" /> : null}
      {look.glasses ? <Glasses kind={look.glasses} fx={fx} eyeX={eyeX} /> : null}
      {/* front layer: fringe / hijab front */}
      {woman && hairOn ? (
        <HairFront look={look} />
      ) : hj && (hs === "bergo" || (woman && hs !== "pashmina")) ? (
        <g>
          <path d="M-116 34 Q-130 -138 0 -144 Q130 -138 116 34 Q108 -40 86 -68 Q42 -96 0 -94 Q-42 -96 -86 -68 Q-108 -40 -116 34Z" fill={look.hijab} />
          <path d="M-116 34 Q-118 104 -62 142 Q-30 160 0 162 L0 180 Q-82 176 -130 112 Q-140 62 -116 34Z" fill={look.hijab} />
          <path d="M116 34 Q118 104 62 142 Q30 160 0 162 L0 180 Q82 176 130 112 Q140 62 116 34Z" fill={ST.shade === "datar" ? look.hijab : look.hijabShade} />
          {hs === "bergo" ? <path d="M-98 -98 Q0 -134 98 -98 Q106 -86 94 -78 Q0 -108 -94 -78 Q-106 -86 -98 -98Z" fill={look.hijabAccent ?? look.hijabShade} /> : null}
          {ST.shade === "kilap" ? <path d="M-70 -116 Q0 -136 60 -120" stroke="#fff" strokeWidth="7" fill="none" opacity="0.3" strokeLinecap="round" /> : null}
        </g>
      ) : woman && hs === "pashmina" ? (
        <g>
          <path d="M-116 34 Q-130 -138 0 -144 Q130 -138 116 34 Q108 -40 86 -68 Q42 -96 0 -94 Q-42 -96 -86 -68 Q-108 -40 -116 34Z" fill={look.hijab} />
          <path d="M-116 34 Q-114 114 -42 154 Q20 180 116 124 Q134 62 116 34 Q114 104 42 136 Q-30 144 -116 34Z" fill={look.hijab} />
          <path d="M104 62 Q174 122 164 254 Q154 304 124 324 Q144 224 100 132Z" fill={look.hijabShade} />
          {ST.shade === "kilap" ? <path d="M-70 -116 Q0 -136 60 -120" stroke="#fff" strokeWidth="7" fill="none" opacity="0.3" strokeLinecap="round" /> : null}
        </g>
      ) : girl && look.boy ? (
        <g>
          <path d={boyTuft} fill={look.hair} />
          {ST.shade === "kilap" ? <path d="M-60 -118 Q-10 -138 40 -124" stroke="#fff" strokeWidth="7" fill="none" opacity="0.22" strokeLinecap="round" /> : null}
        </g>
      ) : girl ? (
        <g>
          <path d={girlFront} fill={look.hair} />
          {/* hair clip (Prestama orange) */}
          <rect x="52" y="-96" width="40" height="15" rx="7.5" fill="#F39A1E" transform="rotate(-24 72 -88)" />
          {ST.shade === "kilap" ? <path d="M-74 -112 Q-20 -132 34 -120" stroke="#fff" strokeWidth="8" fill="none" opacity="0.25" strokeLinecap="round" /> : null}
        </g>
      ) : look.hairStyle === "gondrong" ? (
        <g fill={look.hair}>
          <path d="M0 -150 Q-80 -150 -110 -90 Q-122 -40 -112 20 L-98 10 Q-100 -50 -70 -84 Q-30 -100 -4 -120Z" />
          <path d="M0 -150 Q80 -150 110 -90 Q122 -40 112 20 L98 10 Q100 -50 70 -84 Q30 -100 4 -120Z" />
        </g>
      ) : null}
      {wet ? (
        <g fill="#BFE6F2" opacity="0.9">
          <path d="M-96 40 q-6 14 0 20 q6 -6 0 -20Z" />
        </g>
      ) : null}
      {look.hat ? <Hat kind={look.hat} color={look.hatColor} /> : null}
    </g>
  );
};

/* ---------- cast-bank head parts ---------- */
const Glasses: React.FC<{ kind: "bulat" | "kotak"; fx: number; eyeX: number }> = ({ kind, fx, eyeX }) => (
  <g transform={`translate(${fx} 18)`} stroke="#15100C" strokeWidth="6" fill="rgba(255,255,255,0.10)">
    {kind === "bulat" ? (
      <>
        <circle cx={-eyeX} r="31" />
        <circle cx={eyeX} r="31" />
      </>
    ) : (
      <>
        <rect x={-eyeX - 36} y="-24" width="72" height="50" rx="10" />
        <rect x={eyeX - 36} y="-24" width="72" height="50" rx="10" />
      </>
    )}
    <path d={`M${-eyeX + 31} -4 Q0 -12 ${eyeX - 31} -4`} fill="none" />
    <path d={`M${-eyeX - 32} -6 L-98 -12 M${eyeX + 32} -6 L98 -12`} fill="none" />
    <path d={`M${-eyeX - 16} -12 l12 -4 M${eyeX - 16} -12 l12 -4`} stroke="#fff" strokeWidth="4" opacity="0.5" strokeLinecap="round" />
  </g>
);

const Hat: React.FC<{ kind: "peci" | "helm" | "topi" | "caping" | "proyek"; color?: string }> = ({ kind, color }) => {
  if (kind === "peci")
    return (
      <g>
        <path d="M-102 -96 L-96 -170 Q0 -184 96 -170 L102 -96 Q0 -110 -102 -96Z" fill={color ?? "#141216"} />
        <path d="M-96 -170 Q0 -184 96 -170 Q0 -160 -96 -170Z" fill="#2A272E" />
        <path d="M-60 -160 L-62 -104" stroke="#2A272E" strokeWidth="4" />
      </g>
    );
  if (kind === "caping")
    return (
      <g>
        <path d="M-230 -70 L0 -230 L230 -70 Q0 -40 -230 -70Z" fill={color ?? "#D8B56A"} />
        <path d="M0 -230 L230 -70 Q120 -56 60 -54Z" fill="#000" opacity="0.12" />
        {[-150, -80, 0, 80, 150].map((x) => <path key={x} d={`M0 -228 L${x} -60`} stroke="#B08E46" strokeWidth="3" />)}
        <path d="M-110 -60 Q-120 40 -60 120 M110 -60 Q120 40 60 120" stroke="#8A6A32" strokeWidth="4" fill="none" />
      </g>
    );
  if (kind === "proyek")
    return (
      <g>
        <path d="M-124 -70 Q-130 -196 0 -200 Q130 -196 124 -70Z" fill={color ?? "#F2B90F"} />
        <path d="M-150 -70 L150 -70 Q150 -54 130 -52 L-130 -52 Q-150 -54 -150 -70Z" fill={color ?? "#F2B90F"} />
        <path d="M-150 -62 L150 -62" stroke="#000" strokeWidth="4" opacity="0.15" />
        <path d="M-14 -196 L-14 -74 M14 -196 L14 -74" stroke="#000" strokeWidth="5" opacity="0.12" />
      </g>
    );
  if (kind === "helm")
    return (
      <g>
        <path d="M-128 -10 Q-142 -196 0 -200 Q142 -196 128 -10 L116 -12 Q112 -92 0 -104 Q-112 -92 -116 -12Z" fill={color ?? "#0D9154"} />
        <path d="M30 -196 Q134 -180 128 -10 L116 -12 Q114 -110 30 -196Z" fill="#000" opacity="0.18" />
        <path d="M-110 -70 Q0 -100 110 -70" stroke="#EFEDE6" strokeWidth="10" fill="none" opacity="0.8" />
        <path d="M-118 -12 Q-112 80 -50 120 M118 -12 Q112 80 50 120" stroke="#1A1A1A" strokeWidth="6" fill="none" />
      </g>
    );
  return (
    <g>
      <path d="M-112 -74 Q-116 -174 0 -178 Q116 -174 112 -74 Q0 -96 -112 -74Z" fill={color ?? "#0C23BF"} />
      <path d="M-30 -84 Q80 -100 176 -66 Q110 -52 -20 -66Z" fill={color ?? "#0C23BF"} />
      <path d="M-30 -84 Q80 -100 176 -66 Q110 -60 -20 -70Z" fill="#000" opacity="0.2" />
      <circle cy="-174" r="9" fill="#000" opacity="0.25" />
    </g>
  );
};

const HairBack: React.FC<{ look: Look; sway: number }> = ({ look, sway }) => {
  const h = look.hair;
  switch (look.hairStyle) {
    case "bob":
      return <path d="M0 -156 Q-128 -152 -138 -40 Q-142 60 -128 132 Q-90 146 -60 128 L60 128 Q90 146 128 132 Q142 60 138 -40 Q128 -152 0 -156Z" fill={h} />;
    case "panjang":
      return <path d="M0 -156 Q-132 -152 -140 -40 Q-150 120 -146 310 Q-96 330 -50 306 L50 306 Q96 330 146 310 Q150 120 140 -40 Q132 -152 0 -156Z" fill={h} />;
    case "kuncir":
      return (
        <g>
          <g transform={`translate(112 -70) rotate(${-14 + sway})`}>
            <path d="M-26 0 Q70 30 74 150 Q76 220 40 262 Q46 170 -10 60 Q-24 30 -26 0Z" fill={h} />
            <path d="M10 40 Q50 100 50 200" stroke="#fff" strokeWidth="5" opacity="0.12" fill="none" />
            <ellipse cx="-8" cy="6" rx="18" ry="16" fill="#D00E0E" />
          </g>
          <path d="M-118 0 Q-126 -146 0 -152 Q126 -146 118 0Z" fill={h} />
        </g>
      );
    case "keriting":
      return (
        <g fill={h}>
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (Math.PI * (i + 0.5)) / 14 + Math.PI;
            const r = 136;
            return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 1.05 + 10} r="46" />;
          })}
          <circle cx="-128" cy="60" r="44" />
          <circle cx="128" cy="60" r="44" />
          <circle cx="-118" cy="104" r="36" />
          <circle cx="118" cy="104" r="36" />
          <path d="M-130 0 Q-130 -150 0 -154 Q130 -150 130 0Z" />
        </g>
      );
    case "pixie":
      return <path d="M-120 20 Q-130 -150 0 -156 Q130 -150 120 20 Q112 40 100 30 L-100 30 Q-112 40 -120 20Z" fill={h} />;
    case "sanggul":
      return (
        <g fill={h}>
          <circle cx="0" cy="-160" r="54" />
          <path d="M-118 0 Q-126 -146 0 -152 Q126 -146 118 0Z" />
        </g>
      );
    default:
      return null;
  }
};

const HairFront: React.FC<{ look: Look }> = ({ look }) => {
  const h = look.hair;
  switch (look.hairStyle) {
    case "bob":
    case "panjang":
      return (
        <g>
          <path d="M0 -152 Q-84 -158 -126 -96 Q-144 -40 -138 40 Q-136 96 -124 130 L-98 122 Q-104 50 -100 -10 Q-92 -62 -56 -82 Q-18 -96 -2 -118Z" fill={h} />
          <path d="M0 -152 Q84 -158 126 -96 Q144 -40 138 40 Q136 96 124 130 L98 122 Q104 50 100 -10 Q92 -62 56 -82 Q18 -96 2 -118Z" fill={h} />
          <path d="M-8 -142 Q-70 -144 -108 -92" stroke="#fff" strokeWidth="6" fill="none" opacity="0.14" strokeLinecap="round" />
        </g>
      );
    case "pixie":
      return (
        <g fill={h}>
          <path d="M-118 10 Q-128 -146 10 -150 Q120 -146 116 -20 Q90 -96 30 -96 Q-30 -70 -90 -60 Q-110 -30 -104 14Z" />
          <path d="M-60 -118 Q0 -136 60 -120" stroke="#fff" strokeWidth="6" fill="none" opacity="0.14" strokeLinecap="round" />
        </g>
      );
    case "keriting":
      return (
        <g fill={h}>
          {[-84, -50, -16, 18, 52, 86].map((x, i) => (
            <circle key={i} cx={x} cy={-112 + Math.abs(x) * 0.28} r="30" />
          ))}
        </g>
      );
    default:
      /* kuncir / sanggul: hair swept back, clean hairline */
      return (
        <g>
          <path d="M-112 -6 Q-120 -134 0 -140 Q120 -134 112 -6 Q104 -74 64 -94 Q0 -112 -64 -94 Q-104 -74 -112 -6Z" fill={h} />
          <path d="M-60 -116 Q-10 -130 40 -120" stroke="#fff" strokeWidth="6" fill="none" opacity="0.14" strokeLinecap="round" />
        </g>
      );
  }
};

/* ---------- Props ---------- */
export const Bag: React.FC<{ x: number; y: number; rot?: number; w?: number }> = ({ x, y, rot = 0, w = 250 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${w / 250})`}>
    <path d="M-60 -78 Q0 -112 60 -78" stroke="#1C2A55" strokeWidth="12" fill="none" />
    <rect x="-125" y="-80" width="250" height="140" rx="40" fill="#24366E" />
    <rect x="-125" y="-80" width="250" height="60" rx="30" fill="#2E4384" />
    <rect x="-80" y="-6" width="160" height="56" rx="16" fill="#1C2A55" />
    <path d="M-70 4 h140" stroke="#C8CCD8" strokeWidth="4" strokeDasharray="10 8" />
  </g>
);

export const Shoe: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-34 -8 Q-36 -30 -12 -30 L8 -30 Q14 -10 36 -6 Q44 -2 42 10 L-34 10Z" fill="#17161A" />
    <path d="M-30 10 h72" stroke="#3A3940" strokeWidth="5" />
    <path d="M-20 -22 Q-4 -14 8 -24" stroke="#3A3940" strokeWidth="3" fill="none" />
  </g>
);

/* ---------- Body ---------- */
export type Rig = {
  handA: P;
  handB: P;
  footA: P;
  footB: P;
  bendA?: 1 | -1;
  bendB?: 1 | -1;
  kneeA?: 1 | -1;
  kneeB?: 1 | -1;
  head?: { dx?: number; dy?: number; tilt?: number };
  lean?: number;
  expr: Expr;
  gaze?: P;
  turn?: number;
  sway?: number;
  wet?: boolean;
  seated?: boolean; // head drawn under the knees (hugging pose)
  prop?: React.ReactNode; // drawn under the arms (bag on head: hands grip on top)
  front?: React.ReactNode; // drawn last (desk etc.)
  legs?: { kA: P; fA: P; kB: P; fB: P }; // manual knees/feet (seated)
  elbows?: [P, P]; // manual elbows (folded arms)
  underBody?: React.ReactNode;
  inHandA?: React.ReactNode;
  inHandB?: React.ReactNode;
  towel?: boolean;
  freeBend?: boolean; // old behaviour: no joint limits, explicit bend flags (episode 5 poses)
  forceA?: 1 | -1; // override the automatic elbow side
  forceB?: 1 | -1;
  shoulders?: [P, P]; // override shoulder joints (3/4 turned torso: both shoulders shift toward the facing side)
  armABehind?: boolean; // far arm drawn behind the torso (pushing, reaching across)
};

/* v4 limb: tapered (root -> joint -> end), rounded joints, filled shape instead of a uniform stroke */
const seg = (a: P, b: P, wa: number, wb: number) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  const p = (q: P, w: number, k: number) => `${(q[0] + nx * w * k).toFixed(1)} ${(q[1] + ny * w * k).toFixed(1)}`;
  const c = (q: P, r: number) => `M${(q[0] - r).toFixed(1)} ${q[1].toFixed(1)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  return `M${p(a, wa / 2, 1)} L${p(b, wb / 2, 1)} L${p(b, wb / 2, -1)} L${p(a, wa / 2, -1)}Z ${c(a, wa / 2)} ${c(b, wb / 2)}`;
};
const limb = (s: P, j: P, e: P, w: number, color: string) => (
  <g fill={color}>
    <path d={seg(s, j, w * 1.12, w * 0.9)} />
    <path d={seg(j, e, w * 0.9, w * 0.7)} />
  </g>
);

export const Figure: React.FC<{ look: Look; rig: Rig }> = ({ look, rig }) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const girl = look.kind === "girl";
  const bw = look.build === "gemuk" ? 1.22 : look.build === "kurus" ? 0.88 : 1;
  const SH = (girl ? 98 : 130) * bw; // half shoulder width
  const shY = girl ? -712 : -735;
  const hipY = girl ? -420 : -470;
  const [ua, fa] = girl ? [150, 140] : [190, 175];
  const [th, sh] = girl ? [215, 205] : [245, 225];
  const armW = (girl ? 30 : 36) * ST.limbK;
  const legW = (girl ? 34 : 44) * ST.limbK;
  const h0 = rig.head ?? {};
  const head = rig.freeBend ? h0 : { dx: clampN(h0.dx ?? 0, -30, 30), dy: clampN(h0.dy ?? 0, -20, 40), tilt: clampN(h0.tilt ?? 0, -12, 12) };
  const lean = rig.freeBend ? rig.lean ?? 0 : clampN(rig.lean ?? 0, -8, 8);
  const headScale = (girl ? 1 : 0.8) * (girl ? ST.headK : 1 + (ST.headK - 1) * 0.5);
  const headC: P = [head.dx ?? 0, (girl ? -872 : -905) + (head.dy ?? 0) - (headScale / (girl ? 1 : 0.8) - 1) * 110];

  const sA: P = rig.shoulders ? rig.shoulders[0] : [-SH + 12, shY + 16];
  const sB: P = rig.shoulders ? rig.shoulders[1] : [SH - 12, shY + 16];
  const aA = rig.elbows ? { j: rig.elbows[0], e: rig.handA } : rig.freeBend ? ik(sA, rig.handA, ua, fa, rig.bendA ?? 1) : ikArm(sA, rig.handA, ua, fa, -1, rig.forceA);
  const aB = rig.elbows ? { j: rig.elbows[1], e: rig.handB } : rig.freeBend ? ik(sB, rig.handB, ua, fa, rig.bendB ?? -1) : ikArm(sB, rig.handB, ua, fa, 1, rig.forceB);
  const hA: P = [-34 * (girl ? 1 : 1.3) * bw, hipY];
  const hB: P = [34 * (girl ? 1 : 1.3) * bw, hipY];
  const lA = rig.legs ? { j: rig.legs.kA, e: rig.legs.fA } : rig.freeBend ? ik(hA, rig.footA, th, sh, rig.kneeA ?? -1) : ikLeg(hA, rig.footA, th, sh, -1, rig.kneeA);
  const lB = rig.legs ? { j: rig.legs.kB, e: rig.legs.fB } : rig.freeBend ? ik(hB, rig.footB, th, sh, rig.kneeB ?? 1) : ikLeg(hB, rig.footB, th, sh, 1, rig.kneeB);

  const sleeve = (s: P, j: P) => {
    const k = (girl ? 70 : 80) / len(j[0] - s[0], j[1] - s[1]);
    const m: P = [s[0] + (j[0] - s[0]) * k, s[1] + (j[1] - s[1]) * k];
    return (
      <g>
        <path d={seg(s, m, armW + 30, armW + 18)} fill={look.shirt} />
      </g>
    );
  };
  const arm = (s: P, a: { j: P; e: P }, shade: boolean, item: React.ReactNode) => (
    <g>
      {look.longSleeve ? (
        <>
          {limb(s, a.j, a.e, armW + 16, shade ? look.shirtShade : look.shirt)}
          {sleeve(s, a.j)}
        </>
      ) : (
        <>
          {limb(s, a.j, a.e, armW, shade ? look.skinShade : look.skin)}
          {sleeve(s, a.j)}
        </>
      )}
      {(() => { const ang = (Math.atan2(a.e[1] - a.j[1], a.e[0] - a.j[0]) * 180) / Math.PI; const c = shade ? look.skinShade : look.skin; return (
        <g transform={`translate(${a.e[0]} ${a.e[1]}) rotate(${ang})`}>
          <ellipse cx={armW * 0.25} cy="0" rx={armW * 0.82} ry={armW * 0.66} fill={c} />
          <ellipse cx={armW * 0.1} cy={-armW * 0.58} rx={armW * 0.3} ry={armW * 0.24} fill={c} transform={`rotate(-30 ${armW * 0.1} ${-armW * 0.58})`} />
        </g>); })()}
      {item ? <g transform={`translate(${a.e[0]} ${a.e[1]})`}>{item}</g> : null}
    </g>
  );
  const shoe = look.casual ? look.shirtShade : "#2B2B30";
  const foot = (e: P, side: -1 | 1) => (
    <g transform={`translate(${e[0] + side * 8} ${e[1]}) scale(${side * (girl ? 1 : 1.18)} ${girl ? 1 : 1.1})`}>
      <path d="M-30 -4 Q-34 -30 -4 -30 Q24 -30 36 -10 Q40 0 32 2 L-28 2Z" fill={shoe} />
      <rect x="-33" y="-4" width="72" height="9" rx="4.5" fill="#F4F1EA" />
    </g>
  );
  const coveredLegs = (girl && !!look.longSkirt && !look.boy && !look.longPants) || (look.kind === "woman" && look.bottomStyle !== "celana");
  const leg = (h: P, l: { j: P; e: P }, side: -1 | 1) =>
    coveredLegs ? (
      <g>{foot(l.e, side)}</g>
    ) : girl && look.longPants ? (
      <g>
        {limb(h, l.j, l.e, legW + 14, side < 0 ? look.bottom : look.bottomShade)}
        <ellipse cx={l.e[0] + side * 10} cy={l.e[1] - 8} rx={34} ry={15} fill="#2B2B30" />
      </g>
    ) : girl ? (
      <g>
        {limb(h, l.j, l.e, legW, side < 0 ? look.skin : look.skinShade)}
        {foot(l.e, side)}
      </g>
    ) : (
      <g>
        {limb(h, l.j, l.e, legW + 22, side < 0 ? look.bottom : look.bottomShade)}
        <path d={`M${l.e[0] - 30} ${l.e[1] - 40} L${l.e[0] + 30} ${l.e[1] - 40}`} stroke={look.bottomShade} strokeWidth="18" strokeLinecap="round" />
        {foot(l.e, side)}
      </g>
    );

  // Skirt hem that never lets a leg poke out: for each side, widen the hem until every leg point between
  // waist and hem sits inside the skirt edge (straight line from waist corner to hem corner).
  const hemFor = (side: -1 | 1, wx: number, wy: number, hy: number, base: number, sx = 1, feetOnly = false) => {
    let hl = base;
    const r = feetOnly ? 46 : legW / 2 + 12;
    for (const l of [{ h: hA, ...lA }, { h: hB, ...lB }]) {
      for (const [p, q] of (feetOnly ? [[l.e, l.e]] : [[l.h, l.j], [l.j, l.e]]) as [P, P][]) {
        for (let k = 0; k <= 8; k++) {
          const x = (p[0] + (q[0] - p[0]) * (k / 8)) / sx, y = p[1] + (q[1] - p[1]) * (k / 8);
          if (side * x <= 0) continue;
          if (feetOnly && y >= hy - 10) { if (side * x + r * 0.7 > hl) hl = side * x + r * 0.7; continue; }
          if (y < wy + 24 || y > hy) continue;
          const need = wx + ((side * x + r - wx) * (hy - wy)) / (y - wy);
          if (need > hl) hl = need;
        }
      }
    }
    return Math.min(hl, base + 170);
  };

  // Shorts leg: a tapered tube from just inside the hip down ~58% of the thigh, oriented along the thigh bone.
  const shortsLeg = (h: P, knee: P, side: -1 | 1) => {
    const dx = knee[0] - h[0], dy = knee[1] - h[1], L = len(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const top: P = [h[0] - ux * 34 + side * 6, h[1] - uy * 34];
    const hem: P = [h[0] + ux * L * 0.58, h[1] + uy * L * 0.58];
    const wt = legW * 1.25, wh = legW * 1.02;
    const pts: P[] = [[top[0] + nx * wt, top[1] + ny * wt], [hem[0] + nx * wh, hem[1] + ny * wh], [hem[0] - nx * wh, hem[1] - ny * wh], [top[0] - nx * wt, top[1] - ny * wt]];
    const d = `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L")}Z`;
    return (
      <g>
        <path d={d} fill={side < 0 ? look.bottom : look.bottomShade} stroke={side < 0 ? look.bottom : look.bottomShade} strokeWidth="6" strokeLinejoin="round" />
        <path d={`M${(hem[0] + nx * wh).toFixed(1)} ${(hem[1] + ny * wh).toFixed(1)} L${(hem[0] - nx * wh).toFixed(1)} ${(hem[1] - ny * wh).toFixed(1)}`} stroke={look.bottomShade} strokeWidth="9" strokeLinecap="round" opacity="0.8" />
      </g>
    );
  };

  const headNode = (
    <g transform={`translate(${headC[0]} ${headC[1]}) rotate(${head.tilt ?? 0}) scale(${headScale})`}>
      <Head look={look} expr={rig.expr} gaze={rig.gaze} turn={rig.turn} sway={rig.sway} wet={rig.wet} id={id} />
    </g>
  );

  const belly = look.build === "gemuk" ? 34 : 0;
  const torsoD = `M${-SH} ${shY + 30} Q${-SH + 4} ${shY} ${-SH + 40} ${shY - 8} L${SH - 40} ${shY - 8} Q${SH - 4} ${shY} ${SH} ${shY + 30} Q${100 * bw + belly} ${hipY - 120} ${100 * bw} ${hipY + 10} L${-100 * bw} ${hipY + 10} Q${-100 * bw - belly} ${hipY - 120} ${-SH} ${shY + 30}Z`;
  const torso = girl ? (
    <g>
      <path d={`M${-SH} ${shY + 20} Q${-SH} ${shY} ${-SH + 30} ${shY - 6} L${SH - 30} ${shY - 6} Q${SH} ${shY} ${SH} ${shY + 20} L84 ${hipY - 40} L-84 ${hipY - 40}Z`} fill={look.shirt} />
      <path d={`M${SH - 40} ${shY} Q${SH} ${shY} ${SH} ${shY + 20} L84 ${hipY - 40} L44 ${hipY - 40}Z`} fill={look.shirtShade} opacity={ST.shade === "datar" ? 0 : 0.7} />
      {look.casual ? (
        <path d={`M-38 ${shY - 6} Q0 ${shY + 30} 38 ${shY - 6}`} fill={look.skin} stroke={look.shirtShade} strokeWidth="6" />
      ) : (
        <>
          <path d={`M-40 ${shY - 6} L0 ${shY + 50} L40 ${shY - 6}`} fill="none" stroke={look.shirtShade} strokeWidth="5" />
          <path d={`M-44 ${shY - 8} L-8 ${shY + 44} L-60 ${shY + 30}Z`} fill="#fff" stroke={look.shirtShade} strokeWidth="3" />
          <path d={`M44 ${shY - 8} L8 ${shY + 44} L60 ${shY + 30}Z`} fill="#fff" stroke={look.shirtShade} strokeWidth="3" />
          <line x1="0" y1={shY + 52} x2="0" y2={hipY - 44} stroke={look.shirtShade} strokeWidth="3" />
          <rect x="30" y={shY + 70} width="44" height="15" rx="2" fill={look.tie ?? "#C62828"} />
        </>
      )}
      {look.tie ? (
        <g>
          <path d={`M-15 ${shY + 30} L15 ${shY + 30} L10 ${shY + 58} L-10 ${shY + 58}Z`} fill={look.tieShade ?? look.tie} />
          <path d={`M-10 ${shY + 58} L10 ${shY + 58} L22 ${shY + 196} L0 ${shY + 222} L-22 ${shY + 196}Z`} fill={look.tie} />
          <path d={`M3 ${shY + 60} L10 ${shY + 58} L22 ${shY + 196} L0 ${shY + 222}Z`} fill={look.tieShade ?? look.tie} opacity="0.6" />
        </g>
      ) : null}
      {look.boy ? (
        <g>
          {/* boned shorts: a seat over both hips + one leg tube per thigh that follows the leg IK */}
          <path d={`M-92 ${hipY - 46} L92 ${hipY - 46} L104 ${hipY + 26} Q0 ${hipY + 70} -104 ${hipY + 26}Z`} fill={look.bottom} />
          <path d={`M40 ${hipY - 46} L92 ${hipY - 46} L104 ${hipY + 26} Q70 ${hipY + 44} 40 ${hipY + 48}Z`} fill={look.bottomShade} opacity="0.6" />
          {shortsLeg(hA, lA.j, -1)}
          {shortsLeg(hB, lB.j, 1)}
          <rect x="-92" y={hipY - 52} width="184" height="22" rx="6" fill="#2B2B30" />
          <rect x="-14" y={hipY - 52} width="28" height="22" rx="3" fill="#C9B26A" />
        </g>
      ) : (<>
      {/* skirt */}
      {look.longSkirt ? (
        <>
          {(() => { const hy = Math.max(lA.e[1], lB.e[1]) - 34; const LA = hemFor(-1, 86, hipY - 46, hy, 136, 1, true), LB = hemFor(1, 86, hipY - 46, hy, 136, 1, true); return (<>
          <path d={`M-86 ${hipY - 46} L86 ${hipY - 46} C${100} ${hipY + 40} ${LB + 6} ${hy - 90} ${LB} ${hy} Q0 ${hy + 20} ${-LA} ${hy} C${-LA - 6} ${hy - 90} -100 ${hipY + 40} -86 ${hipY - 46}Z`} fill={look.bottom} />
          {ST.shade !== "datar" ? <path d={`M44 ${hipY - 46} L86 ${hipY - 46} C100 ${hipY + 40} ${LB + 6} ${hy - 90} ${LB} ${hy} Q${LB - 40} ${hy + 10} ${LB - 70} ${hy + 12} C70 ${hy - 120} 60 ${hipY + 40} 44 ${hipY - 46}Z`} fill={look.bottomShade} opacity="0.55" /> : null}
          <path d={`M-30 ${hipY + 10} Q-40 ${(hipY + hy) / 2} -54 ${hy - 10}`} stroke={look.bottomShade} strokeWidth="4" fill="none" opacity="0.45" strokeLinecap="round" />
          <path d={`M-86 ${hipY - 46} L86 ${hipY - 46}`} stroke={look.bottomShade} strokeWidth="10" opacity="0.35" />
          </>); })()}
        </>
      ) : (
        <>
          {(() => { const LA = hemFor(-1, 86, hipY - 46, hipY + 130, 128), LB = hemFor(1, 86, hipY - 46, hipY + 130, 128); return (<>
          <path d={`M-86 ${hipY - 46} L86 ${hipY - 46} C96 ${hipY + 10} ${LB + 4} ${hipY + 80} ${LB} ${hipY + 130} Q0 ${hipY + 150} ${-LA} ${hipY + 130} C${-LA - 4} ${hipY + 80} -96 ${hipY + 10} -86 ${hipY - 46}Z`} fill={look.bottom} />
          {ST.shade !== "datar" ? <path d={`M44 ${hipY - 46} L86 ${hipY - 46} C96 ${hipY + 10} ${LB + 4} ${hipY + 80} ${LB} ${hipY + 130} Q${LB - 30} ${hipY + 138} ${LB - 56} ${hipY + 140} C60 ${hipY + 60} 56 ${hipY} 44 ${hipY - 46}Z`} fill={look.bottomShade} opacity="0.55" /> : null}
          <path d={`M-30 ${hipY} Q-38 ${hipY + 60} -48 ${hipY + 124}`} stroke={look.bottomShade} strokeWidth="4" fill="none" opacity="0.45" strokeLinecap="round" />
          </>); })()}
        </>
      )}
      </>)}
    </g>
  ) : (
    <g>
      {look.top === "jaket" ? <path d={`M-70 ${shY - 4} Q-80 ${shY - 60} 0 ${shY - 64} Q80 ${shY - 60} 70 ${shY - 4}Z`} fill={look.shirtShade} /> : null}
      <path id={`torso${id}`} d={torsoD} fill={look.shirt} />
      {look.top === "batik" ? (
        <g clipPath={`url(#tc${id})`} opacity="0.55">
          <clipPath id={`tc${id}`}><path d={torsoD} /></clipPath>
          {Array.from({ length: 36 }).map((_, i) => {
            const cx = -180 + (i % 6) * 72 + (Math.floor(i / 6) % 2) * 36;
            const cy = shY + 20 + Math.floor(i / 6) * 50;
            return <g key={i} transform={`translate(${cx} ${cy})`}><circle r="14" fill="none" stroke={look.shirtShade} strokeWidth="5" /><circle r="4" fill={look.shirtShade} /></g>;
          })}
        </g>
      ) : null}
      <path d={`M${SH - 50} ${shY - 6} Q${SH} ${shY} ${SH} ${shY + 30} L${100 * bw} ${hipY + 10} L${50 * bw} ${hipY + 10}Z`} fill={look.shirtShade} opacity="0.8" />
      {look.build === "gemuk" ? <path d={`M${-96 * bw} ${hipY - 60} Q0 ${hipY + 4} ${96 * bw} ${hipY - 60}`} stroke={look.shirtShade} strokeWidth="5" fill="none" opacity="0.6" /> : null}
      {/* neckline: skin dips into the collar so the neck reads as part of the body */}
      {look.hijab ? null : <path d={`M-46 ${shY - 8} Q0 ${shY + 34} 46 ${shY - 8}Z`} fill={look.skin} />}
      <path d={`M-46 ${shY - 8} Q0 ${shY + 34} 46 ${shY - 8}`} stroke={look.shirtShade} strokeWidth="6" fill="none" />
      {look.top === "kemeja" ? (
        <g>
          <path d={`M-50 ${shY - 12} L-6 ${shY + 40} L-66 ${shY + 34}Z`} fill={look.shirt} stroke={look.shirtShade} strokeWidth="4" strokeLinejoin="round" />
          <path d={`M50 ${shY - 12} L6 ${shY + 40} L66 ${shY + 34}Z`} fill={look.shirt} stroke={look.shirtShade} strokeWidth="4" strokeLinejoin="round" />
          <line x1="0" y1={shY + 40} x2="0" y2={hipY} stroke={look.shirtShade} strokeWidth="4" />
          {[0, 1, 2, 3].map((k) => <circle key={k} cx="10" cy={shY + 70 + k * 60} r="5" fill={look.shirtShade} />)}
          <rect x={-90 * bw} y={shY + 60} width="44" height="36" rx="4" fill="none" stroke={look.shirtShade} strokeWidth="4" />
        </g>
      ) : null}
      {look.top === "jaket" ? (
        <g>
          <line x1="4" y1={shY + 20} x2="4" y2={hipY + 6} stroke="#D7D2C8" strokeWidth="6" />
          <path d={`M-40 ${shY - 6} L-10 ${shY + 60} L-10 ${hipY + 6}`} stroke={look.shirtShade} strokeWidth="5" fill="none" />
          <path d={`M${-100 * bw} ${hipY - 10} L${100 * bw} ${hipY - 10}`} stroke={look.shirtShade} strokeWidth="16" />
        </g>
      ) : null}
      <rect x={-104 * bw} y={hipY - 4} width={208 * bw} height="40" rx="10" fill={look.bottom} />
    </g>
  );

  /* Neck (fixed 2026-11-09, adrian "floating head, lehernya ga nyatu"): tapered column that starts inside the
   * jaw, follows head dx, flares into the trapezius at the shoulder line, with a chin shadow so head and body join. */
  const nk = headScale * (girl ? 1 : 1.05);
  const nTop = headC[1] + 70 * headScale;
  const chinY = headC[1] + 118 * headScale;
  const nx = head.dx ?? 0;
  const nW = (girl ? 30 : 38) * nk * (look.build === "gemuk" ? 1.18 : look.build === "kurus" ? 0.92 : 1);
  /* Hijab drape (Prestama): the veil falls over neck and chest so no skin shows below the face. */
  const dS = girl ? 82 : SH - 18;
  const dB = girl ? 158 : 226;
  const drape = look.hijab ? (
    <g>
      <path d={`M${-dS} ${shY - 6} Q${-dS - 22} ${shY + dB * 0.55} ${-dS * 0.5} ${shY + dB * 0.88} Q0 ${shY + dB} ${dS * 0.5} ${shY + dB * 0.88} Q${dS + 22} ${shY + dB * 0.55} ${dS} ${shY - 6} L${dS * 0.85} ${headC[1] + 70} L${-dS * 0.85} ${headC[1] + 70}Z`} fill={look.hijab} />
      <path d={`M${dS * 0.2} ${headC[1] + 70} L${dS * 0.85} ${headC[1] + 70} L${dS} ${shY - 6} Q${dS + 22} ${shY + dB * 0.55} ${dS * 0.5} ${shY + dB * 0.88} Q${dS * 0.3} ${shY + dB * 0.95} ${dS * 0.15} ${shY + dB * 0.97} Q${dS * 0.5} ${shY + dB * 0.5} ${dS * 0.2} ${headC[1] + 70}Z`} fill={look.hijabShade ?? look.hijab} opacity="0.55" />
      <path d={`M${-dS * 0.55} ${shY + dB * 0.3} Q${-dS * 0.35} ${shY + dB * 0.7} ${-dS * 0.1} ${shY + dB * 0.9}`} stroke={look.hijabShade ?? look.hijab} strokeWidth="4" fill="none" opacity="0.5" strokeLinecap="round" />
    </g>
  ) : null;
  const neck = (
    <g>
      <path
        d={`M${nx - nW} ${nTop} L${nx + nW} ${nTop} Q${nx + nW} ${shY - 26} ${nW + 22} ${shY - 12} Q${nW + 50} ${shY - 6} ${SH - 70} ${shY + 8} L${-SH + 70} ${shY + 8} Q${-nW - 50} ${shY - 6} ${-nW - 22} ${shY - 12} Q${nx - nW} ${shY - 26} ${nx - nW} ${nTop}Z`}
        fill={look.skin}
      />
      <path d={`M${nx + nW * 0.2} ${nTop} L${nx + nW} ${nTop} Q${nx + nW} ${shY - 26} ${nW + 22} ${shY - 12} L${nW * 0.3} ${shY - 10}Z`} fill={look.skinShade} opacity="0.55" />
      <path d={`M${nx - nW} ${chinY - 10} Q${nx} ${chinY + 22 * nk} ${nx + nW} ${chinY - 10} L${nx + nW} ${chinY - 30} L${nx - nW} ${chinY - 30}Z`} fill={look.skinShade} opacity="0.7" />
    </g>
  );

  const fig = (
    <g>
      {rig.underBody}
      {!rig.seated ? (
        <>
          {leg(hA, lA, -1)}
          {leg(hB, lB, 1)}
        </>
      ) : null}
      {look.kind === "woman" && look.bottomStyle !== "celana" && !rig.seated && !rig.legs ? (
        <g transform={`rotate(${lean * 0.5} 0 ${hipY}) scale(${bw} 1)`}>
          {/* long skirt (rok) for the woman look; only the feet show under the hem */}
          {(() => { const hy = Math.max(lA.e[1], lB.e[1]) - 64; const LA = hemFor(-1, 106, hipY - 6, hy, 150, bw, true), LB = hemFor(1, 106, hipY - 6, hy, 150, bw, true); return (<>
          <path d={`M-106 ${hipY - 6} L106 ${hipY - 6} Q${130 + (LB - 150) * 0.6} ${hipY + 200} ${LB} ${hy} Q0 ${hy + 16} ${-LA} ${hy} Q${-130 - (LA - 150) * 0.6} ${hipY + 200} -106 ${hipY - 6}Z`} fill={look.bottom} />
          <path d={`M40 ${hipY - 6} L106 ${hipY - 6} Q${130 + (LB - 150) * 0.6} ${hipY + 200} ${LB} ${hy} Q${LB - 30} ${hy + 6} ${LB - 58} ${hy + 8} Q90 ${hipY + 200} 40 ${hipY - 6}Z`} fill={look.bottomShade} opacity="0.7" />
          </>); })()}
          <path d={`M-40 ${hipY + 80} Q-50 ${hipY + 260} -60 ${Math.max(lA.e[1], lB.e[1]) - 60}`} stroke={look.bottomShade} strokeWidth="4" fill="none" opacity="0.6" />
        </g>
      ) : null}
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        {rig.armABehind ? arm(sA, aA, true, rig.inHandA) : null}
        {look.hijab ? null : neck}
        {torso}
        {drape}
        {rig.towel ? (
          <g>
            <path d={`M${-SH - 4} ${shY + 20} Q${-SH + 10} ${shY - 20} -52 ${shY - 10} L-44 ${shY + 20} Q-60 ${shY + 40} -60 ${shY + 170} L-98 ${shY + 174} Q-104 ${shY + 80} ${-SH - 4} ${shY + 20}Z`} fill="#EADFC6" />
            <path d={`M-98 ${shY + 160} h38`} stroke="#5C9BC9" strokeWidth="7" />
          </g>
        ) : null}
        {headNode}
        {rig.seated ? (
          <>
            <g>
              {limb(hA, lA.j, lA.e, legW, look.skin)}
              {limb(hB, lB.j, lB.e, legW, look.skinShade)}
              <path d={`M-110 ${hipY + 20} Q${lA.j[0] - 40} ${lA.j[1] - 30} ${lA.j[0]} ${lA.j[1] - 24} Q0 ${lA.j[1] - 40} ${lB.j[0]} ${lB.j[1] - 24} Q${lB.j[0] + 40} ${lB.j[1] - 30} 110 ${hipY + 20}Z`} fill={look.bottom} />
              <path d={`M20 ${lB.j[1] - 30} Q${lB.j[0] + 40} ${lB.j[1] - 30} 110 ${hipY + 20} L60 ${hipY + 20}Z`} fill={look.bottomShade} opacity="0.5" />
              {foot(lA.e, -1)}
              {foot(lB.e, 1)}
            </g>
          </>
        ) : null}
        {rig.prop}
        {rig.armABehind ? null : arm(sA, aA, false, rig.inHandA)}
        {arm(sB, aB, true, rig.inHandB)}
      </g>
      {rig.front}
    </g>
  );
  const fid = `f${id}`;
  if (ST.outline === "stiker")
    return (
      <g>
        <filter id={fid} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d1" />
          <feFlood floodColor="#2A1C14" result="c1" /><feComposite in="c1" in2="d1" operator="in" result="o1" />
          <feMorphology in="SourceAlpha" operator="dilate" radius="15" result="d2" />
          <feFlood floodColor="#FFFFFF" result="c2" /><feComposite in="c2" in2="d2" operator="in" result="o2" />
          <feMerge><feMergeNode in="o2" /><feMergeNode in="o1" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <g filter={`url(#${fid})`}>{fig}</g>
      </g>
    );
  if (ST.outline === "offset")
    return (
      <g>
        <filter id={fid} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="d" />
          <feComposite in="d" in2="SourceAlpha" operator="out" result="ring" />
          <feFlood floodColor="#1E2A44" result="c" /><feComposite in="c" in2="ring" operator="in" result="line" />
          <feOffset in="line" dx="-11" dy="-8" result="lo" />
          <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="lo" /></feMerge>
        </filter>
        <g filter={`url(#${fid})`}>{fig}</g>
      </g>
    );
  if (ST.riso)
    return (
      <g>
        <filter id={fid + "g"} x="-20%" y="-20%" width="140%" height="140%">
          <feFlood floodColor="#2F8FE0" result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" />
        </filter>
        <filter id={fid} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.5" result="a" />
          <feComposite in="SourceGraphic" in2="a" operator="in" />
        </filter>
        <g transform="translate(10 8)" opacity="0.45" style={{ mixBlendMode: "multiply" }} filter={`url(#${fid}g)`}>{fig}</g>
        <g filter={`url(#${fid})`}>{fig}</g>
      </g>
    );
  return fig;
};
