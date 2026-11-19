// v7 "gaya lembut" (18 Nov 2026): rig/pose lama (Figure.tsx), kepala baru ala referensi adrian, tanpa garis, tekstur kuas.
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
  teen?: boolean; // v5: SMP proportions (smaller head, longer legs)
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

/* ---------- Head v7 · gaya lembut (18 Nov 2026, referensi adrian) ----------
 * Wajah bulat lebar hampir tanpa dagu, mata titik hitam + satu kilau, hidung lengkung kecil, mulut kecil,
 * pipi merah muda lembut (hanya perempuan), tanpa garis tepi. Siswi: poni rata. Kerudung: tudung bulat + jendela wajah. */
const darken = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (s: number) => Math.round(((n >> s) & 255) * k).toString(16).padStart(2, "0");
  return `#${c(16)}${c(8)}${c(0)}`;
};
type FX7 = { eye: "dot" | "big" | "half" | "wink"; brow: number; browY: number; mouth: "grin" | "smile" | "frown" | "o" | "smirk" | "flat" };
const EX7: Record<Expr, FX7> = {
  senyum: { eye: "dot", brow: -4, browY: 0, mouth: "grin" },
  netral: { eye: "dot", brow: 0, browY: 0, mouth: "smile" },
  sedih: { eye: "dot", brow: 18, browY: 2, mouth: "frown" },
  kaget: { eye: "big", brow: -4, browY: -9, mouth: "o" },
  nyengir: { eye: "wink", brow: -8, browY: 0, mouth: "smirk" },
  datar: { eye: "half", brow: 4, browY: 4, mouth: "flat" },
};
const INK = "#2B201D";
const LIP = "#C8463F";
const MOUTHLINE = "#8A3A30";

const Glasses7: React.FC<{ kind: "bulat" | "kotak"; fx: number; eyeX: number; eyeY: number }> = ({ kind, fx, eyeX, eyeY }) => (
  <g stroke="#2A2422" strokeWidth="5" fill="rgba(255,255,255,0.14)">
    {kind === "bulat" ? (
      <>
        <circle cx={-eyeX + fx} cy={eyeY} r="23" />
        <circle cx={eyeX + fx} cy={eyeY} r="23" />
      </>
    ) : (
      <>
        <rect x={-eyeX + fx - 26} y={eyeY - 19} width="52" height="38" rx="11" />
        <rect x={eyeX + fx - 26} y={eyeY - 19} width="52" height="38" rx="11" />
      </>
    )}
    <path d={`M${-eyeX + 23 + fx} ${eyeY - 3} Q${fx} ${eyeY - 9} ${eyeX - 23 + fx} ${eyeY - 3}`} fill="none" />
  </g>
);

export const Head: React.FC<{
  look: Look;
  expr: Expr;
  gaze?: P;
  turn?: number;
  sway?: number;
  wet?: boolean;
  id: string;
}> = ({ look, expr, gaze = [0, 0], turn = 0, sway = 0, wet, id }) => {
  const e = EX7[expr];
  const blink = useBlink(look.kind === "man" ? 3 : 0);
  const kid = look.kind === "girl";
  const woman = look.kind === "woman";
  const man = look.kind === "man";
  const boy = (kid && !!look.boy) || man;
  const hairOn = woman && !!look.hairStyle && look.hairStyle !== "hijab";
  const hj = (woman && !hairOn) || (kid && !!look.hijab);
  const bangs = kid && !look.boy && !hj;
  const hs = look.hijabStyle ?? "lebar";
  const fx = turn * 16;
  const W = kid ? 120 : 110;
  const eyeX = kid ? 46 : 42;
  const eyeY = kid ? 4 : 0;
  const noseY = 32;
  const mouthY = kid ? 62 : 66;
  const er = kid ? 1 : 0.9;
  const faceD = kid
    ? "M-120 -12 C-120 -94 -70 -130 0 -130 C70 -130 120 -94 120 -12 C120 70 76 120 0 120 C-76 120 -120 70 -120 -12Z"
    : "M-110 -16 C-110 -98 -64 -132 0 -132 C64 -132 110 -98 110 -16 C110 72 62 126 0 126 C-62 126 -110 72 -110 -16Z";
  const gx = gaze[0] * 4 + turn * 3;
  const gy = gaze[1] * 3 + (expr === "sedih" ? 3 : 0);

  const eye = (side: -1 | 1) => {
    const x = side * eyeX + fx + gx;
    const y = eyeY + gy;
    const kind = blink < 0.5 ? "closed" : e.eye === "wink" && side === 1 ? "happy" : e.eye === "wink" ? "dot" : e.eye;
    if (kind === "closed") return <path d={`M${x - 9 * er} ${y + 1} Q${x} ${y + 5} ${x + 9 * er} ${y + 1}`} stroke={INK} strokeWidth="4.5" fill="none" strokeLinecap="round" />;
    if (kind === "happy") return <path d={`M${x - 10 * er} ${y + 4} Q${x} ${y - 9} ${x + 10 * er} ${y + 4}`} stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />;
    const rx = (kind === "big" ? 10.5 : 8.5) * er;
    const ry = (kind === "big" ? 13 : 10.5) * er;
    return (
      <g>
        {kind === "half" ? (
          <>
            <clipPath id={`ec${id}${side}`}>
              <rect x={x - 20} y={y - 2 * er} width="40" height="30" />
            </clipPath>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={INK} clipPath={`url(#ec${id}${side})`} />
            <circle cx={x + 2.6 * er} cy={y + 2.5 * er} r={2.2 * er} fill="#fff" />
          </>
        ) : (
          <>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={INK} />
            <circle cx={x + 2.8 * er} cy={y - 4 * er} r={3 * er} fill="#fff" />
          </>
        )}
      </g>
    );
  };
  const brow = (side: -1 | 1) => (
    <path
      transform={`translate(${side * eyeX + fx} ${bangs ? eyeY - 15 : eyeY - 30 + e.browY}) rotate(${side * e.brow}) scale(${bangs ? 0.8 : 1})`}
      d="M-12 2 Q0 -5 12 2"
      stroke={look.hair}
      strokeWidth={kid ? 6 : 5.5}
      fill="none"
      strokeLinecap="round"
      opacity="0.9"
    />
  );
  const mouth: Record<FX7["mouth"], React.ReactNode> = {
    grin: (
      <g>
        <path d="M-21 -4 Q0 0 21 -4 Q18 21 0 23 Q-18 21 -21 -4Z" fill={LIP} />
        <path d="M-19 -3 Q0 1 19 -3 L17.5 3.5 Q0 7 -17.5 3.5Z" fill="#fff" />
        <path d="M-9 17 Q0 12 9 17 Q0 22 -9 17Z" fill="#EF8A80" />
      </g>
    ),
    smile: <path d="M-15 -1 Q0 11 15 -1" stroke={MOUTHLINE} strokeWidth="5" fill="none" strokeLinecap="round" />,
    frown: <path d="M-12 8 Q0 -2 12 8" stroke={MOUTHLINE} strokeWidth="5" fill="none" strokeLinecap="round" />,
    o: (
      <g>
        <ellipse cy="6" rx="10" ry="13" fill="#9A3A33" />
        <ellipse cy="12" rx="6" ry="4.5" fill="#E07A70" />
      </g>
    ),
    smirk: <path d="M-15 3 Q4 10 17 -5" stroke={MOUTHLINE} strokeWidth="5" fill="none" strokeLinecap="round" />,
    flat: <path d="M-10 4 L10 4" stroke={MOUTHLINE} strokeWidth="5" strokeLinecap="round" />,
  };
  const earsOn = !hj && !bangs && !(hairOn && ["bob", "panjang", "keriting", "gondrong"].includes(look.hairStyle ?? ""));
  const ear = (side: -1 | 1) => (
    <g>
      <ellipse cx={side * (W - 4)} cy="14" rx="15" ry="21" fill={look.skin} />
      <path d={`M${side * (W - 1)} 6 q${side * 6} 8 0 16`} stroke={look.skinShade} strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  );
  const pig = (side: -1 | 1) => (
    <g transform={`translate(${side * 132} 14) rotate(${side * -24 + sway})`}>
      <path d="M-26 0 Q-40 72 -14 138 Q0 160 14 138 Q38 72 26 0Z" fill={look.hair} />
      <ellipse cy="6" rx="18" ry="12" fill="#E0524E" />
    </g>
  );
  const hood = "M0 -162 C-104 -162 -146 -92 -144 -4 C-142 66 -118 124 -66 150 L66 150 C118 124 142 66 144 -4 C146 -92 104 -162 0 -162Z";
  const win = kid
    ? "M-106 -4 C-106 -78 -62 -110 0 -110 C62 -110 106 -78 106 -4 C106 64 66 112 0 112 C-66 112 -106 64 -106 -4Z"
    : "M-98 -8 C-98 -82 -58 -114 0 -114 C58 -114 98 -82 98 -8 C98 66 58 118 0 118 C-58 118 -98 66 -98 -8Z";
  const hShade = look.hijabShade ?? look.hijab ?? "#ccc";

  let back: React.ReactNode = null;
  let front: React.ReactNode = null;
  if (hj) {
    back = <path d={hood} fill={look.hijab} />;
    front = (
      <g>
        <path d={`${hood} ${win}`} fillRule="evenodd" fill={look.hijab} />
        <path d="M58 -152 C122 -130 146 -66 144 -4 C142 66 118 124 66 150 L44 150 C98 116 120 64 118 -6 C116 -76 96 -124 58 -152Z" fill={hShade} opacity="0.45" />
        {hs === "bergo" ? <path d="M-94 -98 Q0 -134 94 -98 Q102 -88 92 -82 Q0 -114 -92 -82 Q-102 -88 -94 -98Z" fill={hShade} opacity="0.55" /> : null}
        {woman && hs === "pashmina" ? <path d="M100 60 Q170 120 160 250 Q150 300 120 320 Q140 220 96 130Z" fill={hShade} /> : null}
      </g>
    );
  } else if (hairOn) {
    back = <HairBack look={look} sway={sway} />;
    front = <HairFront look={look} />;
  } else if (bangs) {
    back =
      look.hairStyle === "kuncir" ? (
        <>
          {pig(-1)}
          {pig(1)}
          <path d="M-150 40 C-156 -92 -96 -168 0 -168 C96 -168 156 -92 150 40Z" fill={look.hair} />
        </>
      ) : (
        <path d="M0 -170 C-114 -170 -156 -96 -156 -8 C-156 44 -152 82 -144 108 Q-118 116 -92 108 L92 108 Q118 116 144 108 C152 82 156 44 156 -8 C156 -96 114 -170 0 -170Z" fill={look.hair} />
      );
    front =
      look.hairStyle === "kuncir" ? (
        <path d="M-138 22 C-150 -66 -102 -156 0 -156 C102 -156 150 -66 138 22 L120 30 C120 6 116 -6 108 -20 Q0 -16 -108 -20 C-116 -6 -120 6 -120 30Z" fill={look.hair} />
      ) : (
        <path d="M-142 64 C-152 -62 -102 -156 0 -156 C102 -156 152 -62 142 64 L120 72 C120 24 116 -4 108 -20 Q0 -16 -108 -20 C-116 -4 -120 24 -120 72Z" fill={look.hair} />
      );
  } else if (kid) {
    back = <path d="M-134 -4 C-140 -106 -88 -166 0 -166 C88 -166 140 -106 134 -4Z" fill={look.hair} />;
    front = <path d="M-128 -10 C-132 -104 -84 -158 0 -158 C84 -158 132 -104 128 -10 L118 -16 C116 -44 108 -60 98 -66 Q64 -50 34 -64 Q2 -46 -30 -62 Q-62 -48 -96 -64 C-108 -58 -116 -42 -118 -16Z" fill={look.hair} />;
  } else if (man) {
    const hsM = look.hairStyle;
    back =
      hsM === "botak" ? null : hsM === "gondrong" ? (
        <path d="M-112 0 Q-124 -150 0 -156 Q124 -150 112 0 Q124 90 112 170 Q60 186 40 160 L-40 160 Q-60 186 -112 170 Q-124 90 -112 0Z" fill={look.hair} />
      ) : hsM === "ikal" ? (
        <g fill={look.hair}>
          {[-96, -64, -32, 0, 32, 64, 96].map((x, i) => <circle key={i} cx={x} cy={-118 - (i % 2) * 16 + Math.abs(x) * 0.3} r="38" />)}
        </g>
      ) : (
        <path d="M-122 -6 C-128 -106 -82 -158 0 -158 C82 -158 128 -106 122 -6Z" fill={look.hair} />
      );
    front =
      hsM === "botak" ? null : hsM === "gondrong" ? (
        <g fill={look.hair}>
          <path d="M0 -158 Q-84 -158 -116 -96 Q-128 -42 -118 20 L-104 10 Q-106 -52 -74 -88 Q-32 -106 -4 -126Z" />
          <path d="M0 -158 Q84 -158 116 -96 Q128 -42 118 20 L104 10 Q106 -52 74 -88 Q32 -106 4 -126Z" />
        </g>
      ) : hsM === "ikal" ? (
        <g fill={look.hair}>
          {[-88, -58, -28, 2, 32, 62, 90].map((x, i) => <circle key={i} cx={x} cy={-96 - (i % 2) * 10 + Math.abs(x) * 0.35} r="26" />)}
        </g>
      ) : hsM === "cepak" ? (
        <path d="M-116 -16 C-120 -108 -76 -150 0 -150 C76 -150 120 -108 116 -16 L106 -22 C104 -56 96 -74 86 -80 Q0 -70 -86 -80 C-96 -74 -104 -56 -106 -22Z" fill={look.hair} />
      ) : (
        <path d="M-118 -12 C-122 -106 -78 -152 0 -152 C78 -152 122 -106 118 -12 L108 -18 C106 -50 98 -66 88 -72 Q56 -58 26 -72 Q-6 -56 -36 -70 Q-66 -56 -90 -70 C-100 -62 -106 -44 -108 -18Z" fill={look.hair} />
      );
  }
  const blushOn = !boy;
  return (
    <g>
      <defs>
        <filter id={`bl${id}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      {back}
      {earsOn ? (
        <>
          {ear(-1)}
          {ear(1)}
        </>
      ) : null}
      <path d={faceD} fill={look.skin} />
      {blushOn ? (
        <g filter={`url(#bl${id})`} opacity="0.62">
          <ellipse cx={-70 + fx} cy="38" rx="27" ry="18" fill="#F2817F" />
          <ellipse cx={70 + fx} cy="38" rx="27" ry="18" fill="#F2817F" />
        </g>
      ) : null}
      {!bangs || expr === "sedih" ? (
        <>
          {brow(-1)}
          {brow(1)}
        </>
      ) : null}
      {eye(-1)}
      {eye(1)}
      <path d={`M${fx * 1.25 - 2} ${noseY - 7} q8 5 1 12`} stroke={darken(look.skinShade, 0.84)} strokeWidth="4" fill="none" strokeLinecap="round" />
      <g transform={`translate(${fx * 1.1} ${mouthY}) scale(${kid ? 1.2 : 1.08})`}>{mouth[e.mouth]}</g>
      {look.beard ? <path d="M-94 34 Q-86 124 0 142 Q86 124 94 34 Q76 112 0 122 Q-76 112 -94 34Z" fill={look.hair} opacity="0.35" /> : null}
      {look.glasses ? <Glasses7 kind={look.glasses} fx={fx} eyeX={eyeX} eyeY={eyeY} /> : null}
      {front}
      {wet ? (
        <g fill="#BFE6F2" opacity="0.9">
          <path d="M-96 40 q-6 14 0 20 q6 -6 0 -20Z" />
          <path d="M100 70 q-6 14 0 20 q6 -6 0 -20Z" />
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
        </g>
      );
    case "pixie":
      return (
        <g fill={h}>
          <path d="M-118 10 Q-128 -146 10 -150 Q120 -146 116 -20 Q90 -96 30 -96 Q-30 -70 -90 -60 Q-110 -30 -104 14Z" />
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

const limb = (s: P, j: P, e: P, w: number, color: string) => (
  <path d={`M${s[0]} ${s[1]} L${j[0]} ${j[1]} L${e[0]} ${e[1]}`} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);

/* Tekstur kuas/gouache (v7): tepi sedikit bergelombang + bintik halus + sapuan tipis. 100% filter SVG. */
export const Texture: React.FC<{ id: string; strength?: number }> = ({ id, strength = 1 }) => (
  <filter id={`tx${id}`} x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={2} seed={4} result="warp" />
    <feDisplacementMap in="SourceGraphic" in2="warp" scale={4} xChannelSelector="R" yChannelSelector="G" result="shape" />
    <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves={1} seed={9} result="grain" />
    <feTurbulence type="fractalNoise" baseFrequency="0.016 0.022" numOctaves={3} seed={2} result="blot" />
    <feComposite in="grain" in2="blot" operator="arithmetic" k1={0} k2={0.5} k3={0.5} k4={0} result="mix" />
    <feColorMatrix in="mix" type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1" result="gray" />
    <feComposite in="shape" in2="gray" operator="arithmetic" k1={0.55 * strength} k2={1.02 - 0.275 * strength} k3={0} k4={0} result="tex" />
    <feComposite in="tex" in2="shape" operator="in" />
  </filter>
);

export const Figure: React.FC<{ look: Look; rig: Rig; texture?: boolean }> = ({ look, rig, texture = false }) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const girl = look.kind === "girl";
  const bw = look.build === "gemuk" ? 1.22 : look.build === "kurus" ? 0.88 : 1;
  const SH = (girl ? 98 : 130) * bw; // half shoulder width
  const shY = girl ? -712 : -735;
  const hipY = girl ? -420 : -470;
  const [ua, fa] = girl ? [150, 140] : [190, 175];
  const [th, sh] = girl ? [215, 205] : [245, 225];
  const armW = girl ? 30 : 36;
  const legW = girl ? 34 : 44;
  const h0 = rig.head ?? {};
  const head = rig.freeBend ? h0 : { dx: clampN(h0.dx ?? 0, -30, 30), dy: clampN(h0.dy ?? 0, -20, 40), tilt: clampN(h0.tilt ?? 0, -12, 12) };
  const lean = rig.freeBend ? rig.lean ?? 0 : clampN(rig.lean ?? 0, -8, 8);
  const headC: P = [head.dx ?? 0, (girl ? -872 : -905) + (head.dy ?? 0)];
  const headScale = girl ? (look.teen ? 0.95 : 1.04) : 0.9;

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
    return <path d={`M${s[0]} ${s[1]} L${m[0]} ${m[1]}`} stroke={look.shirt} strokeWidth={armW + 22} strokeLinecap="round" />;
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
      <circle cx={a.e[0]} cy={a.e[1]} r={armW * 0.72} fill={shade ? look.skinShade : look.skin} />
      {item ? <g transform={`translate(${a.e[0]} ${a.e[1]})`}>{item}</g> : null}
    </g>
  );
  const foot = (e: P, side: -1 | 1) => (
    <ellipse cx={e[0] + side * 10} cy={e[1] - 6} rx={girl ? 32 : 38} ry={girl ? 15 : 15} fill={look.hijab ? "#2B2B30" : look.skinShade} />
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
      <path d={`M${SH - 40} ${shY} Q${SH} ${shY} ${SH} ${shY + 20} L84 ${hipY - 40} L44 ${hipY - 40}Z`} fill={look.shirtShade} opacity="0.7" />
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
          <path d={`M-86 ${hipY - 46} L86 ${hipY - 46} L${LB} ${hy} Q0 ${hy + 14} ${-LA} ${hy}Z`} fill={look.bottom} />
          {[-80, -40, 0, 40, 80].map((x) => (
            <path key={x} d={`M${x * 0.6} ${hipY - 30} L${x < 0 ? (x * 1.3 * LA) / 136 : (x * 1.3 * LB) / 136} ${hy + 2}`} stroke={look.bottomShade} strokeWidth="4" opacity="0.6" />
          ))}
          <path d={`M60 ${hipY - 46} L86 ${hipY - 46} L${LB} ${hy} L${LB - 36} ${hy + 6}Z`} fill={look.bottomShade} opacity="0.5" />
          </>); })()}
        </>
      ) : (
        <>
          {(() => { const LA = hemFor(-1, 86, hipY - 46, hipY + 130, 128), LB = hemFor(1, 86, hipY - 46, hipY + 130, 128); return (<>
          <path d={`M-86 ${hipY - 46} L86 ${hipY - 46} L${LB} ${hipY + 130} Q0 ${hipY + 146} ${-LA} ${hipY + 130}Z`} fill={look.bottom} />
          {[-80, -40, 0, 40, 80].map((x) => (
            <path key={x} d={`M${x * 0.6} ${hipY - 30} L${x < 0 ? (x * LA) / 128 : (x * LB) / 128} ${hipY + 132}`} stroke={look.bottomShade} strokeWidth="4" opacity="0.7" />
          ))}
          <path d={`M60 ${hipY - 46} L86 ${hipY - 46} L${LB} ${hipY + 130} L${LB - 32} ${hipY + 136}Z`} fill={look.bottomShade} opacity="0.5" />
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

  return (
    <g filter={texture ? `url(#tx${id})` : undefined}>
      {texture ? <defs><Texture id={id} /></defs> : null}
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
};
