// Prestama rig v5: "flat vector modern" look (premium stock-illustration style), own drawing, cast-bank free.
// Same Rig/Look API as ./Figure (IK, poses and scenes keep working), new drawing:
//  - egg-shaped head with chin, ears, 3/4 turn; dot eyes (happy arcs on smile), short thick brows, c/L nose,
//    open grin with teeth, pink blush with 2-3 hatch strokes
//  - chunky hair with lighter highlight planes; hijab with cel folds
//  - tube limbs, hands with fingers (open / relaxed / grip), school shoes + socks
//  - flat colors + hard cel shadows; optional thin dark outline (V5.outline)
import React, { useId } from "react";
import { useCurrentFrame } from "./stub/remotion.js";
import { ikArm, ikLeg, ik, Look, Rig, P, Expr } from "./Figure";
export type { Look, Rig, P, Expr } from "./Figure";
export { ik, ikArm, ikLeg } from "./Figure";

export type FaceShape = "telur" | "bulat" | "kotak" | "oval" | "tembam";
// kid body/shape knobs (adults unchanged): head size, leg & torso length, limb thickness, face silhouette
export const V5 = { outline: false, shape: { head: 1, leg: 1, torso: 1, limb: 1, face: "telur" as FaceShape, sh: 1 } };
export const TEEN = { head: 0.9, leg: 1.14, torso: 1.06, limb: 0.92, face: "telur" as FaceShape, sh: 1.04 };
export const kidFrame = (shape: typeof V5.shape = V5.shape) => {
  const { head: H, leg: L, torso: T } = shape;
  const hipY = -420 * L, shY = hipY - 292 * T;
  return { hipY, shY, headY: shY - (174 + (H - 1) * 130) };
};
const LINE = "#2A1D18";
const INK = "#1F140F";
const N = { stroke: "none" } as const;
const len = (x: number, y: number) => Math.hypot(x, y) || 0.0001;
const clampN = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

const useBlink = (seed = 0) => {
  const frame = useCurrentFrame();
  const ph = (frame + seed * 37 + 60) % 104;
  return ph < 3;
};

type Face = { eyes: "dot" | "happy" | "wide"; brow: number; browY: number; mouth: "grin" | "smileOpen" | "smile" | "frown" | "o" | "smirk" | "flat" };
const FX: Record<Expr, Face> = {
  senyum: { eyes: "dot", brow: -4, browY: -2, mouth: "smileOpen" },
  netral: { eyes: "dot", brow: 0, browY: 0, mouth: "smile" },
  sedih: { eyes: "dot", brow: 20, browY: 4, mouth: "frown" },
  kaget: { eyes: "wide", brow: -8, browY: -14, mouth: "o" },
  nyengir: { eyes: "happy", brow: -8, browY: -4, mouth: "grin" },
  datar: { eyes: "dot", brow: 8, browY: 4, mouth: "flat" },
};

/* ------------------------------------------------------------------ head */
type HeadProps = { look: Look; expr: Expr; gaze?: P; turn?: number; sway?: number; id: string; layer: "back" | "front" };
export const Head: React.FC<HeadProps> = ({ look, expr, gaze = [0, 0], turn = 0, id, layer }) => {
  const f = FX[expr];
  const blink = useBlink(look.kind === "man" ? 3 : 0);
  const kid = look.kind === "girl";
  const woman = look.kind === "woman";
  const man = look.kind === "man";
  const boy = kid && !!look.boy;
  const hj = (woman && (!look.hairStyle || look.hairStyle === "hijab")) || (kid && !!look.hijab);
  const hs = look.hijabStyle ?? "lebar";
  const t = clampN(turn, -1, 1);
  const fx = t * 18;
  const W = kid ? 106 : 96;
  // 3/4 turn: keep the skull symmetric (adrian 18 Nov: lopsided heads looked creepy), only a slight jaw shift
  const wl = W * (1 + 0.02 * t), wr = W * (1 - 0.04 * t), cx = t * 6;
  const fs: FaceShape = kid ? V5.shape.face : "telur";
  const faceD = kid && fs === "bulat"
    ? `M${-wl - 8} 4 C${-wl - 8} -74 ${-wl * 0.62} -118 ${cx * 0.3} -118 C${wr * 0.62} -118 ${wr + 8} -74 ${wr + 8} 4 C${wr + 8} 78 ${wr * 0.6 + cx} 120 ${cx} 120 C${-wl * 0.6 + cx} 120 ${-wl - 8} 78 ${-wl - 8} 4Z`
    : kid && fs === "kotak"
    ? `M${-wl} -60 Q${-wl} -118 ${-wl + 56} -118 L${wr - 56} -118 Q${wr} -118 ${wr} -60 L${wr} 60 Q${wr} 124 ${wr - 64 + cx} 124 L${-wl + 64 + cx} 124 Q${-wl} 124 ${-wl} 60Z`
    : kid && fs === "oval"
    ? `M${-wl * 0.9} -10 C${-wl * 0.9} -86 ${-wl * 0.54} -126 ${cx * 0.3} -126 C${wr * 0.54} -126 ${wr * 0.9} -86 ${wr * 0.9} -10 C${wr * 0.9} 66 ${wr * 0.5 + cx} 128 ${cx} 138 C${-wl * 0.5 + cx} 128 ${-wl * 0.9} 66 ${-wl * 0.9} -10Z`
    : kid && fs === "tembam"
    ? `M${-wl * 0.9} -30 C${-wl * 0.88} -96 ${-wl * 0.5} -120 ${cx * 0.3} -120 C${wr * 0.5} -120 ${wr * 0.88} -96 ${wr * 0.9} -30 C${wr * 1.1} 30 ${wr * 1.12} 84 ${wr * 0.6 + cx} 112 Q${cx} 130 ${-wl * 0.6 + cx} 112 C${-wl * 1.12} 84 ${-wl * 1.1} 30 ${-wl * 0.9} -30Z`
    : man
    ? `M${-wl} -8 C${-wl} -82 ${-wl * 0.6} -124 ${cx * 0.3} -124 C${wr * 0.6} -124 ${wr} -82 ${wr} -8 C${wr} 66 ${wr * 0.82 + cx} 116 ${cx + 30} 130 Q${cx} 138 ${cx - 30} 130 C${-wl * 0.82 + cx} 116 ${-wl} 66 ${-wl} -8Z`
    : `M${-wl} -6 C${-wl} -80 ${-wl * 0.6} -120 ${cx * 0.3} -120 C${wr * 0.6} -120 ${wr} -80 ${wr} -6 C${wr} 64 ${wr * 0.62 + cx} 118 ${cx} ${kid ? 128 : 134} C${-wl * 0.62 + cx} 118 ${-wl} 64 ${-wl} -6Z`;
  const hl = mix(look.hair, "#8C7A9C", 0.32); // hair highlight plane
  const hd = mix(look.hair, "#000000", 0.25);
  const skinS = look.skinShade;

  /* ---------------- back layer: hair / hijab behind the head and neck ---------------- */
  if (layer === "back") {
    if (hj) {
      // hood seen from behind the face: dome + fall to the shoulders (the body drape covers the chest)
      const long = woman ? 176 : 164, wide = woman ? 124 : 128;
      const d = `M-122 -6 C-126 -108 -64 -140 0 -140 C64 -140 126 -108 122 -6 C126 60 ${wide - 8} ${long - 50} ${wide} ${long} Q0 ${long + 24} ${-wide} ${long} C${-wide + 8} ${long - 50} -126 60 -122 -6Z`;
      return (
        <g>
          <path d={d} fill={look.hijab} />
          <clipPath id={`hb${id}`}><path d={d} /></clipPath>
          <ellipse cx="168" cy="10" rx="118" ry="240" fill={look.hijabShade} opacity="0.55" clipPath={`url(#hb${id})`} {...N} />
        </g>
      );
    }
    if (woman && look.hairStyle && look.hairStyle !== "hijab") {
      const st = look.hairStyle;
      if (st === "bob")
        return <path d="M-120 0 C-128 -128 -60 -158 0 -158 C60 -158 128 -128 120 0 C124 60 120 104 104 126 Q70 134 50 112 L-50 112 Q-70 134 -104 126 C-120 104 -124 60 -120 0Z" fill={look.hair} />;
      if (st === "sanggul")
        return <g fill={look.hair}><circle cx="0" cy="-150" r="56" /><path d="M-114 0 C-120 -126 -56 -152 0 -152 C56 -152 120 -126 114 0 Q96 40 70 50 L-70 50 Q-96 40 -114 0Z" /></g>;
      return <path d="M-118 0 C-126 -128 -60 -158 0 -158 C60 -158 126 -128 118 0 C122 90 116 180 96 230 Q60 240 40 200 L-40 200 Q-60 240 -96 230 C-116 180 -122 90 -118 0Z" fill={look.hair} />;
    }
    const fsb: FaceShape = V5.shape.face;
    if (kid && !boy && fsb === "bulat")
      return <path d="M-136 10 C-144 -132 -68 -168 0 -168 C68 -168 144 -132 136 10 C140 82 122 128 94 142 Q62 152 52 126 L-52 126 Q-62 152 -94 142 C-122 128 -140 82 -136 10Z" fill={look.hair} />;
    if (kid && !boy && fsb === "kotak")
      return <path d="M-128 -56 Q-128 -156 -60 -158 L60 -158 Q128 -156 128 -56 L128 122 Q128 144 104 144 L-104 144 Q-128 144 -128 122Z" fill={look.hair} />;
    if (kid && !boy && fsb === "oval")
      return <path d="M-114 0 C-120 -128 -60 -158 0 -158 C60 -158 120 -128 114 0 L122 214 Q102 242 70 230 L66 120 L-66 120 L-70 230 Q-102 242 -122 214Z" fill={look.hair} />;
    if (kid && !boy && fsb === "tembam")
      return (
        <g fill={look.hair}>
          <circle cx="-104" cy="-118" r="44" />
          <circle cx="104" cy="-118" r="44" />
          <path d="M-120 20 C-128 -116 -60 -150 0 -150 C60 -150 128 -116 120 20 C122 60 112 86 96 96 L-96 96 C-112 86 -122 60 -120 20Z" />
        </g>
      );
    if (kid && !boy)
      return (
        <g>
          <path d="M-122 6 C-130 -122 -62 -154 0 -154 C62 -154 130 -122 122 6 C126 66 118 112 100 134 Q78 146 64 124 L-64 124 Q-78 146 -100 134 C-118 112 -126 66 -122 6Z" fill={look.hair} />
          <path d="M70 60 C90 80 98 110 100 134 Q82 142 70 128Z" fill={hd} {...N} />
        </g>
      );
    return null;
  }

  /* ---------------- front layer ---------------- */
  const ex = kid ? 40 : 37, ey = kid ? 24 : 18;
  const eye = (side: -1 | 1) => {
    const x = side * ex + fx + (side === Math.sign(t) ? -t * 4 : 0);
    const gx = gaze[0] * 5, gy = gaze[1] * 4;
    if (blink || f.eyes === "happy" || (expr === "senyum" && kid && false))
      return <path key={side} d={`M${x - 15} ${ey + 2} Q${x} ${ey - 12} ${x + 15} ${ey + 2}`} stroke={INK} strokeWidth="4.6" fill="none" strokeLinecap="round" />;
    const big = f.eyes === "wide";
    // eye (adrian ref 18 Nov): white sclera, big brown iris (dark top -> warm bottom), dark pupil,
    // one catchlight top-right, thick dark upper lid across the top
    const k = (kid ? 1 : 0.86) * (big ? 1.12 : 1);
    const sc = `M${-18 * k} 0 C${-18 * k} ${-16 * k} ${18 * k} ${-16 * k} ${18 * k} 0 C${18 * k} ${17 * k} ${-18 * k} ${18 * k} ${-18 * k} 0Z`;
    const ix = gx * 0.9, iy = gy * 0.8 + 1 * k;
    return (
      <g key={side} transform={`translate(${x} ${ey})`}>
        <linearGradient id={`ir${id}${side}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A2014" />
          <stop offset="0.55" stopColor="#6A3E22" />
          <stop offset="1" stopColor="#9A6436" />
        </linearGradient>
        <clipPath id={`sc${id}${side}`}><path d={sc} /></clipPath>
        <path d={sc} fill="#FFFBF2" {...N} />
        <g clipPath={`url(#sc${id}${side})`} {...N}>
          <circle cx={ix} cy={iy} r={(big ? 11.5 : 13.5) * k} fill={`url(#ir${id}${side})`} />
          <circle cx={ix} cy={iy} r={(big ? 11.5 : 13.5) * k} fill="none" stroke="#2A160C" strokeWidth={1.6 * k} opacity="0.6" />
          <circle cx={ix} cy={iy - 1 * k} r={(big ? 5.5 : 7) * k} fill="#120A06" />
          <circle cx={ix + 4.4 * k} cy={iy - 5.2 * k} r={2.8 * k} fill="#FFFFFF" />
        </g>
        <path d={`M${-20 * k} ${-1 * k} C${-16 * k} ${-18 * k} ${16 * k} ${-18 * k} ${20 * k} ${-3 * k}`} stroke={INK} strokeWidth={4.2 * k} fill="none" strokeLinecap="round" />
        {(kid && !boy) || woman ? <path d={`M${side * 19 * k} ${-4 * k} l${side * 5 * k} ${-3 * k}`} stroke={INK} strokeWidth={2.4 * k} strokeLinecap="round" /> : null}
      </g>
    );
  };
  const brow = (side: -1 | 1) => (
    <path
      key={"b" + side}
      transform={`translate(${side * ex + fx} ${(kid ? -18 : -20) + f.browY}) rotate(${side * f.brow})`}
      d={side < 0 ? "M-14 3 Q-2 -5 14 -1" : "M-14 -1 Q2 -5 14 3"}
      stroke={hd === "#000000" ? INK : mix(look.hair, INK, 0.4)}
      strokeWidth={man ? 8 : 6.5}
      fill="none"
      strokeLinecap="round"
    />
  );
  const s = t >= 0 ? 1 : -1;
  const nx = fx * 1.35;
  const nose = kid ? (
    <path d={`M${nx - 3 * s} 46 q${9 * s} 6 0 13`} stroke={skinS} strokeWidth="4.5" fill="none" strokeLinecap="round" />
  ) : (
    <path d={`M${nx} 26 L${nx + 9 * s} 56 Q${nx + 2 * s} 62 ${nx - 6 * s} 58`} stroke={skinS} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  const my = kid ? 82 : 88, mx = fx * 1.1;
  const mouth: Record<Face["mouth"], React.ReactNode> = {
    grin: (
      <g transform={`translate(${mx} ${my}) scale(0.86)`}>
        <clipPath id={`m${id}`}><path d="M-27 -4 Q0 2 27 -4 Q23 30 0 32 Q-23 30 -27 -4Z" /></clipPath>
        <path d="M-27 -4 Q0 2 27 -4 Q23 30 0 32 Q-23 30 -27 -4Z" fill="#6E2219" />
        <g clipPath={`url(#m${id})`} {...N}>
          <path d="M-30 -8 L30 -8 L30 7 Q0 12 -30 7Z" fill="#fff" />
          <ellipse cx="0" cy="28" rx="13" ry="8" fill="#E9776A" />
        </g>
      </g>
    ),
    smileOpen: (
      <g transform={`translate(${mx} ${my})`}>
        <clipPath id={`ms${id}`}><path d="M-17 -2 Q0 3 17 -2 Q14 14 0 16 Q-14 14 -17 -2Z" /></clipPath>
        <path d="M-17 -2 Q0 3 17 -2 Q14 14 0 16 Q-14 14 -17 -2Z" fill="#7A2A20" />
        <g clipPath={`url(#ms${id})`} {...N}>
          <path d="M-20 -6 L20 -6 L20 4 Q0 8 -20 4Z" fill="#fff" />
          <ellipse cx="0" cy="16" rx="8" ry="5" fill="#E9776A" />
        </g>
      </g>
    ),
    smile: <path d={`M${mx - 16} ${my} Q${mx} ${my + 13} ${mx + 16} ${my}`} stroke="#6E2219" strokeWidth="5" fill="none" strokeLinecap="round" />,
    frown: <path d={`M${mx - 14} ${my + 8} Q${mx} ${my - 4} ${mx + 14} ${my + 8}`} stroke="#6E2219" strokeWidth="5" fill="none" strokeLinecap="round" />,
    o: <ellipse cx={mx} cy={my + 8} rx="10" ry="13" fill="#6E2219" />,
    smirk: <path d={`M${mx - 15} ${my + 4} Q${mx + 4} ${my + 8} ${mx + 17} ${my - 5}`} stroke="#6E2219" strokeWidth="5" fill="none" strokeLinecap="round" />,
    flat: <path d={`M${mx - 12} ${my + 4} L${mx + 12} ${my + 4}`} stroke="#6E2219" strokeWidth="5" fill="none" strokeLinecap="round" />,
  };
  const cheek = (side: -1 | 1) => {
    if (boy || man) return null; // adrian 18 Nov: cheek blush/hatch only for girls & women
    const x = side * (ex + 20) + fx * 0.9, y = kid ? 64 : 60;
    return (
      <g key={"c" + side} {...N}>
        <ellipse cx={x} cy={y} rx="18" ry="10" fill="#F27C74" opacity={kid ? 0.2 : 0.14} />
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M${x - 9 + k * 7} ${y + 4} l5 -8`} stroke="#E0605A" strokeWidth="2" opacity="0.4" strokeLinecap="round" />
        ))}
      </g>
    );
  };
  const ear = (side: -1 | 1) => {
    if (hj) return null;
    if ((t > 0.3 && side > 0) || (t < -0.3 && side < 0)) return null;
    const x = (side * (side < 0 ? wl : wr) - side * 4) * (fs === "oval" ? 0.9 : fs === "bulat" ? 1.06 : fs === "tembam" ? 0.96 : 1);
    return (
      <g key={"e" + side} transform={`translate(${x} 20) scale(${side} 1)`}>
        <path d="M-2 -24 C16 -28 26 -10 22 6 C18 22 6 26 -2 22Z" fill={look.skin} />
        <path d="M2 -12 C12 -12 14 0 8 8" stroke={skinS} strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    );
  };

  /* hair / hijab front pieces */
  let front: React.ReactNode = null;
  let behindFace: React.ReactNode = null;
  if (hj) {
    const outer = "M0 -134 C70 -134 122 -96 124 -18 C126 62 112 142 72 178 Q0 202 -72 178 C-112 142 -126 62 -124 -18 C-122 -96 -70 -134 0 -134Z";
    // face window (18 Nov rev): covers more forehead, slimmer oval with a softly tapered chin
    const win = kid
      ? "M-96 -8 C-98 -56 -60 -80 0 -80 C60 -80 98 -56 96 -8 C97 54 60 114 0 126 C-60 114 -97 54 -96 -8Z"
      : "M-88 -12 C-90 -60 -54 -84 0 -84 C54 -84 90 -60 88 -12 C89 56 54 120 0 132 C-54 120 -89 56 -88 -12Z";
    const band = kid
      ? "M-94 -22 C-92 -62 -56 -86 0 -86 C56 -86 92 -62 94 -22 C86 -56 52 -72 0 -72 C-52 -72 -86 -56 -94 -22Z"
      : "M-86 -26 C-84 -66 -50 -90 0 -90 C50 -90 84 -66 86 -26 C78 -60 46 -76 0 -76 C-46 -76 -78 -60 -86 -26Z";
    front = (
      <g>
        <path d={outer + " " + win} fill={look.hijab} fillRule="evenodd" />
        <g {...N}>
          <clipPath id={`hr${id}`}><path d={outer + " " + win} clipRule="evenodd" /></clipPath>
          <g clipPath={`url(#hr${id})`}>
            <ellipse cx="172" cy="0" rx="120" ry="230" fill={look.hijabShade} opacity="0.6" />
            <path d="M-130 120 Q0 200 130 120 L130 220 L-130 220Z" fill={look.hijabShade} opacity="0.35" />
          </g>
        </g>
        {/* soft shadow the hood casts onto the face edge (no hard rim around the face) */}
        <g {...N}>
          <clipPath id={`hw${id}`}><path d={win} /></clipPath>
          <path d={win} fill="none" stroke={look.skinShade} strokeWidth="12" opacity="0.2" clipPath={`url(#hw${id})`} />
        </g>
        {/* ciput band along the forehead */}
        <path d={band} fill={kid && hs === "bergo" ? look.hijabAccent ?? look.hijabShade : look.hijabShade} />
        {woman && hs === "pashmina" ? <path d="M108 70 C168 120 172 220 150 300 Q138 330 118 336 C140 250 132 160 100 120Z" fill={look.hijabShade} /> : null}
        <path d="M-66 -114 Q-20 -128 30 -122" stroke="#fff" strokeWidth="8" fill="none" opacity="0.3" strokeLinecap="round" />
      </g>
    );
  } else if (boy || man) {
    const st = look.hairStyle;
    if (st === "botak") front = null;
    else if (st === "ikal")
      front = (
        <g fill={look.hair}>
          {[-92, -64, -32, 0, 32, 64, 92].map((x, i) => <circle key={i} cx={x} cy={-96 - (i % 2) * 18 + Math.abs(x) * 0.28} r="32" />)}
          <path d="M-104 -6 Q-112 -112 0 -128 Q112 -112 104 -6 L94 -30 Q60 -70 0 -76 Q-60 -70 -94 -30Z" />
          {[-60, 0, 54].map((x, i) => <circle key={"h" + i} cx={x} cy={-122 + Math.abs(x) * 0.2} r="11" fill={hl} {...N} />)}
        </g>
      );
    else if (man && st === "cepak")
      front = (
        <g>
          <path d="M-104 -8 C-112 -96 -66 -138 0 -140 C66 -138 112 -96 104 -8 L96 -36 C90 -70 70 -86 40 -92 C10 -84 -30 -84 -60 -90 C-84 -80 -96 -60 -98 -30Z" fill={look.hair} />
          <path d="M-60 -126 C-30 -138 20 -140 54 -128 C20 -122 -24 -118 -50 -110Z" fill={hl} {...N} />
        </g>
      );
    else
      front = (
        <g>
          <path d="M-112 -4 C-122 -96 -86 -146 -10 -156 C40 -164 92 -150 112 -112 C126 -84 122 -40 114 -4 L104 -30 C100 -58 90 -74 72 -84 C64 -66 48 -60 30 -66 C10 -60 -10 -62 -26 -76 C-40 -60 -64 -58 -84 -48 C-96 -40 -102 -26 -104 -12Z" fill={look.hair} />
          <path d="M-70 -128 C-40 -148 10 -154 50 -144 C14 -138 -30 -128 -58 -112Z" fill={hl} {...N} />
          {man ? <path d="M-102 -14 L-100 26 L-92 26 L-92 -20Z M102 -14 L100 26 L92 26 L92 -20Z" fill={look.hair} /> : null}
        </g>
      );
  } else if (woman && look.hairStyle && look.hairStyle !== "hijab") {
    front = (
      <g>
        <path d="M-112 6 C-118 -104 -62 -140 4 -140 C72 -140 118 -102 112 0 C100 -52 84 -78 60 -90 C40 -60 -10 -50 -50 -66 C-80 -54 -100 -30 -112 6Z" fill={look.hair} />
        <path d="M-70 -118 C-40 -134 6 -136 36 -128 C6 -120 -34 -110 -60 -96Z" fill={hl} {...N} />
      </g>
    );
  } else if (kid) {
    // girl: fringe follows the face silhouette; orange clip on every variant
    const fringe =
      fs === "bulat" ? "M-124 4 C-130 -112 -64 -152 0 -152 C64 -152 130 -112 124 4 C116 -48 98 -76 72 -88 C44 -70 -44 -70 -72 -88 C-98 -76 -116 -48 -124 4Z"
      : fs === "kotak" ? "M-118 -8 L-118 -84 Q-116 -146 -52 -148 L52 -148 Q116 -146 118 -84 L118 -8 L102 -8 L102 -58 L-102 -58 L-102 -8Z"
      : fs === "oval" ? "M-108 16 C-114 -100 -60 -142 0 -142 C60 -142 114 -100 108 16 C100 -46 72 -88 10 -98 L0 -118 L-10 -98 C-72 -88 -100 -46 -108 16Z"
      : fs === "tembam" ? "M-110 -20 C-114 -110 -58 -140 0 -140 C58 -140 114 -110 110 -20 C100 -56 84 -74 60 -80 C46 -64 30 -64 18 -78 C2 -62 -16 -62 -30 -78 C-46 -64 -64 -66 -78 -80 C-94 -70 -104 -50 -110 -20Z"
      : "M-112 2 C-118 -98 -62 -136 10 -138 C80 -138 120 -100 116 -8 C106 -48 92 -70 70 -86 C58 -58 26 -48 -12 -58 C-44 -62 -72 -54 -90 -38 C-102 -26 -108 -12 -112 2Z";
    front = (
      <g>
        <path d={fringe} fill={look.hair} />
        {fs === "telur" ? <path d="M70 -86 C82 -70 94 -48 100 -22 C104 -50 96 -72 84 -86Z" fill={hd} {...N} /> : null}
        <path d="M-74 -116 C-44 -132 0 -136 30 -128 C0 -120 -40 -108 -64 -94Z" fill={hl} {...N} />
        <g transform="rotate(-24 76 -98)">
          <rect x="52" y="-106" width="48" height="17" rx="8.5" fill="#F39A1E" />
          <rect x="58" y="-103" width="16" height="5" rx="2.5" fill="#FFD08A" {...N} />
        </g>
      </g>
    );
  }
  if (kid && !boy && !hj) behindFace = null;
  return (
    <g>
      {ear(-1)}
      {ear(1)}
      {behindFace}
      <path d={faceD} fill={look.skin} />
      {/* under-hair / jaw shade */}
      <g {...N}>
        <clipPath id={`fc${id}`}><path d={faceD} /></clipPath>
        <g clipPath={`url(#fc${id})`}>
          <ellipse cx={wr * 1.2 - t * 30} cy="30" rx={W * 0.55} ry="170" fill={skinS} opacity="0.32" />
        </g>
      </g>
      {cheek(-1)}
      {cheek(1)}
      {brow(-1)}
      {brow(1)}
      {eye(-1)}
      {eye(1)}
      {nose}
      {man && look.mustache ? <path d={`M${mx - 24} ${my - 8} Q${mx} ${my - 18} ${mx + 24} ${my - 8} Q${mx} ${my - 12} ${mx - 24} ${my - 8}Z`} fill={look.mustache} stroke={look.mustache} strokeWidth="6" strokeLinejoin="round" /> : null}
      {mouth[f.mouth]}
      {look.beard ? <path d="M-94 30 Q-86 124 0 142 Q86 124 94 30 Q76 110 0 120 Q-76 110 -94 30Z" fill={look.hair} opacity="0.5" {...N} /> : null}
      {look.old ? <path d={`M${-28 + fx} -58 Q${fx} -64 ${28 + fx} -58`} stroke={skinS} strokeWidth="3.5" fill="none" strokeLinecap="round" /> : null}
      {front}
      {look.glasses ? (
        <g transform={`translate(${fx} ${ey})`} fill="rgba(255,255,255,0.12)" stroke={INK} strokeWidth="5">
          {look.glasses === "bulat" ? <><circle cx={-ex} r="27" /><circle cx={ex} r="27" /></> : <><rect x={-ex - 28} y="-20" width="56" height="40" rx="10" /><rect x={ex - 28} y="-20" width="56" height="40" rx="10" /></>}
          <path d={`M${-ex + 27} -4 Q0 -12 ${ex - 27} -4`} fill="none" />
        </g>
      ) : null}
      {look.hat === "peci" ? <path d="M-96 -82 L-90 -150 Q0 -168 90 -150 L96 -82 Q0 -98 -96 -82Z" fill={look.hatColor ?? "#1D1D1F"} /> : null}
    </g>
  );
};

/* ------------------------------------------------------------------ body */
const tube = (pts: P[], w: number, color: string) => {
  const d = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
  return (
    <g>
      {V5.outline ? <path d={d} stroke={LINE} strokeWidth={w + 8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

type HandKind = "open" | "relax" | "grip";
const Hand: React.FC<{ j: P; e: P; kind: HandKind; skin: string; shade: string; k: number }> = ({ j, e, kind, skin, shade, k }) => {
  const a = Math.atan2(e[1] - j[1], e[0] - j[0]);
  const ly = -Math.sin(a); // world x of local +y
  const sgn = ly * (0 - e[0]) >= 0 ? 1 : -1; // thumb toward the body midline
  const deg = (a * 180) / Math.PI;
  const fing = (x0: number, y0: number, l: number, ang: number, w = 10) => {
    const r = (ang * Math.PI) / 180;
    return <path d={`M${x0} ${y0} L${x0 + Math.cos(r) * l} ${y0 + Math.sin(r) * l}`} stroke={skin} strokeWidth={w} strokeLinecap="round" />;
  };
  const outlineFing = (x0: number, y0: number, l: number, ang: number, w = 10) => {
    const r = (ang * Math.PI) / 180;
    return V5.outline ? <path d={`M${x0} ${y0} L${x0 + Math.cos(r) * l} ${y0 + Math.sin(r) * l}`} stroke={LINE} strokeWidth={w + 7} strokeLinecap="round" /> : null;
  };
  let body: React.ReactNode;
  if (kind === "open") {
    const F: [number, number, number][] = [[-12, 20, -14], [-4, 24, -4], [4, 23, 6], [12, 18, 16]];
    body = (
      <g>
        {F.map(([y, l, ang], i) => <g key={"o" + i}>{outlineFing(26, y, l, ang)}</g>)}
        {outlineFing(10, 12, 20, 62, 11)}
        <path d="M-4 -16 C12 -20 28 -18 32 -8 C36 4 32 14 22 17 C10 20 -2 18 -4 16Z" fill={skin} />
        {F.map(([y, l, ang], i) => <g key={i}>{fing(26, y, l, ang)}</g>)}
        {fing(10, 12, 20, 62, 11)}
      </g>
    );
  } else if (kind === "grip") {
    body = (
      <g>
        <rect x="-4" y="-17" width="40" height="34" rx="14" fill={skin} />
        {[-8, 0, 8].map((y) => <path key={y} d={`M26 ${y} L34 ${y}`} stroke={shade} strokeWidth="3" strokeLinecap="round" />)}
        {outlineFing(8, 12, 18, -8, 11)}
        {fing(8, 12, 18, -8, 11)}
      </g>
    );
  } else {
    body = (
      <g>
        {outlineFing(8, 12, 16, 50, 11)}
        <path d="M-4 -16 C14 -20 34 -14 38 -2 C40 10 32 18 16 18 C4 18 -4 16 -4 16Z" fill={skin} />
        {[-6, 2, 9].map((y) => <path key={y} d={`M27 ${y} Q32 ${y + 2} 35 ${y + 5}`} stroke={shade} strokeWidth="3" fill="none" strokeLinecap="round" />)}
        {fing(8, 12, 16, 50, 11)}
      </g>
    );
  }
  return <g transform={`translate(${e[0]} ${e[1]}) rotate(${deg}) scale(${k} ${k * sgn})`}>{body}</g>;
};

export const Figure: React.FC<{ look: Look; rig: Rig }> = ({ look, rig }) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const kid = look.kind === "girl";
  const woman = look.kind === "woman";
  const bw = look.build === "gemuk" ? 1.22 : look.build === "kurus" ? 0.88 : 1;
  const SH = (kid ? 96 * ((look.teen ? TEEN : V5.shape).sh ?? 1) : 128) * bw;
  const KS = look.teen ? TEEN : V5.shape, KF = kidFrame(KS), AK = (KS.leg + KS.torso) / 2;
  const shY = kid ? KF.shY : -735;
  const hipY = kid ? KF.hipY : -470;
  const [ua, fa] = kid ? [150 * AK, 140 * AK] : [190, 175];
  const [th, sh] = kid ? [215 * KS.leg, 205 * KS.leg] : [245, 225];
  const armW = kid ? 32 * KS.limb : 36;
  const legW = kid ? 34 * KS.limb : 42;
  const h0 = rig.head ?? {};
  const head = rig.freeBend ? h0 : { dx: clampN(h0.dx ?? 0, -30, 30), dy: clampN(h0.dy ?? 0, -20, 40), tilt: clampN(h0.tilt ?? 0, -12, 12) };
  const lean = rig.freeBend ? rig.lean ?? 0 : clampN(rig.lean ?? 0, -8, 8);
  const headScale = kid ? 1.1 * KS.head : 0.86;
  const headC: P = [head.dx ?? 0, (kid ? KF.headY : -912) + (head.dy ?? 0)];

  const sA: P = rig.shoulders ? rig.shoulders[0] : [-SH + 16, shY + 18];
  const sB: P = rig.shoulders ? rig.shoulders[1] : [SH - 16, shY + 18];
  const aA = rig.elbows ? { j: rig.elbows[0], e: rig.handA } : rig.freeBend ? ik(sA, rig.handA, ua, fa, rig.bendA ?? 1) : ikArm(sA, rig.handA, ua, fa, -1, rig.forceA);
  const aB = rig.elbows ? { j: rig.elbows[1], e: rig.handB } : rig.freeBend ? ik(sB, rig.handB, ua, fa, rig.bendB ?? -1) : ikArm(sB, rig.handB, ua, fa, 1, rig.forceB);
  const hA: P = [-34 * (kid ? 1 : 1.3) * bw, hipY];
  const hB: P = [34 * (kid ? 1 : 1.3) * bw, hipY];
  const lA = rig.legs ? { j: rig.legs.kA, e: rig.legs.fA } : rig.freeBend ? ik(hA, rig.footA, th, sh, rig.kneeA ?? -1) : ikLeg(hA, rig.footA, th, sh, -1, rig.kneeA);
  const lB = rig.legs ? { j: rig.legs.kB, e: rig.legs.fB } : rig.freeBend ? ik(hB, rig.footB, th, sh, rig.kneeB ?? 1) : ikLeg(hB, rig.footB, th, sh, 1, rig.kneeB);

  const shirtS = look.shirtShade;
  /* ---------- arms ---------- */
  const arm = (s: P, a: { j: P; e: P }, side: -1 | 1, back: boolean, item: React.ReactNode) => {
    const skin = back ? look.skinShade : look.skin;
    const up = a.e[1] < shY - 20;
    const kind: HandKind = item ? "grip" : up ? "open" : "relax";
    const k = len(a.j[0] - s[0], a.j[1] - s[1]);
    const m: P = [s[0] + (a.j[0] - s[0]) * (kid ? 64 : 72) / k, s[1] + (a.j[1] - s[1]) * (kid ? 64 : 72) / k];
    const cuffK = 22 / len(a.e[0] - a.j[0], a.e[1] - a.j[1]);
    const cuff: P = [a.e[0] - (a.e[0] - a.j[0]) * cuffK, a.e[1] - (a.e[1] - a.j[1]) * cuffK];
    const sleeveC = back ? shirtS : look.shirt;
    return (
      <g>
        {look.longSleeve ? (
          <>
            {tube([s, a.j, cuff], armW + 14, sleeveC)}
            {tube([cuff, cuff], armW + 16, back ? mix(shirtS, "#000000", 0.08) : shirtS)}
          </>
        ) : (
          <>
            {tube([s, a.j, a.e], armW, skin)}
            {(() => {
              const dx = m[0] - s[0], dy = m[1] - s[1], L = len(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
              const r0 = (armW + 22) / 2, r1 = (armW + 16) / 2;
              const b0: P = [s[0] - ux * 18, s[1] - uy * 18];
              const d = `M${b0[0] + nx * r0} ${b0[1] + ny * r0} L${m[0] + nx * r1} ${m[1] + ny * r1} Q${m[0] + ux * 6} ${m[1] + uy * 6} ${m[0] - nx * r1} ${m[1] - ny * r1} L${b0[0] - nx * r0} ${b0[1] - ny * r0} A${r0} ${r0} 0 0 1 ${b0[0] + nx * r0} ${b0[1] + ny * r0}Z`;
              return (
                <g>
                  <circle cx={s[0]} cy={s[1]} r={r0 + 2} fill={sleeveC} stroke="none" />
                  <path d={d} fill={sleeveC} />
                  <path d={`M${m[0] + nx * (r1 - 2)} ${m[1] + ny * (r1 - 2)} Q${m[0] + ux * 4} ${m[1] + uy * 4} ${m[0] - nx * (r1 - 2)} ${m[1] - ny * (r1 - 2)}`} stroke={shirtS} strokeWidth="4" fill="none" strokeLinecap="round" />
                </g>
              );
            })()}
          </>
        )}
        {item ? <g transform={`translate(${a.e[0]} ${a.e[1]})`}>{item}</g> : null}
        <Hand j={a.j} e={a.e} kind={kind} skin={skin} shade={look.skinShade} k={kid ? 0.95 : 1.1} />
      </g>
    );
  };

  /* ---------- legs + shoes ---------- */
  const shoeC = look.casual ? mix(look.shirt, "#1A1A1A", 0.15) : "#2A2A31";
  const shoe = (e: P, side: -1 | 1) => (
    <g transform={`translate(${e[0] + side * 6} ${e[1]}) scale(${side * (kid ? 1 : 1.16)} ${kid ? 1 : 1.1})`}>
      <path d="M-26 -4 C-28 -24 -10 -32 6 -32 C24 -32 38 -20 42 -8 C44 2 38 6 30 6 L-22 6 C-26 6 -26 2 -26 -4Z" fill={shoeC} />
      <path d="M-26 1 L42 1" stroke={look.casual ? "#F4F1EA" : "#55555E"} strokeWidth="6" strokeLinecap="round" />
      <path d="M2 -26 C14 -26 24 -20 28 -14" stroke="#fff" strokeWidth="4" opacity="0.25" fill="none" strokeLinecap="round" />
    </g>
  );
  const covered = (kid && !!look.longSkirt && !look.boy && !look.longPants) || (woman && look.bottomStyle !== "celana");
  const sockTop = (l: { j: P; e: P }): P => {
    const k = 56 / len(l.j[0] - l.e[0], l.j[1] - l.e[1]);
    return [l.e[0] + (l.j[0] - l.e[0]) * k, l.e[1] - 6 + (l.j[1] - l.e[1]) * k];
  };
  const leg = (h: P, l: { j: P; e: P }, side: -1 | 1) => {
    const skin = side < 0 ? look.skin : look.skinShade;
    const ank: P = [l.e[0], l.e[1] - 22];
    if (covered) return <g>{shoe(l.e, side)}</g>;
    if (kid && look.longPants) return <g>{tube([h, l.j, ank], legW + 16, side < 0 ? look.bottom : look.bottomShade)}{shoe(l.e, side)}</g>;
    if (kid)
      return (
        <g>
          {tube([h, l.j, ank], legW, skin)}
          {look.casual ? null : tube([sockTop(l), ank], legW + 6, side < 0 ? "#FAF8F3" : "#E2DED6")}
          {shoe(l.e, side)}
        </g>
      );
    return <g>{tube([h, l.j, ank], legW + 20, side < 0 ? look.bottom : look.bottomShade)}{shoe(l.e, side)}</g>;
  };

  // skirt hem that never lets a leg poke out (from v3/v4)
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
  const shortsLeg = (h: P, knee: P, side: -1 | 1) => {
    const dx = knee[0] - h[0], dy = knee[1] - h[1], L = len(dx, dy);
    const ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const top: P = [h[0] - ux * 34 + side * 6, h[1] - uy * 34];
    const hem: P = [h[0] + ux * L * 0.56, h[1] + uy * L * 0.56];
    const wt = legW * 1.25, wh = legW * 1.04;
    const pts: P[] = [[top[0] + nx * wt, top[1] + ny * wt], [hem[0] + nx * wh, hem[1] + ny * wh], [hem[0] - nx * wh, hem[1] - ny * wh], [top[0] - nx * wt, top[1] - ny * wt]];
    return <path d={`M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L")}Z`} fill={side < 0 ? look.bottom : look.bottomShade} strokeLinejoin="round" />;
  };

  /* ---------- torso ---------- */
  const kidTorsoD = `M${-SH + 20} ${shY - 10} Q${-SH - 4} ${shY - 6} ${-SH - 2} ${shY + 40} L-84 ${hipY - 34} Q0 ${hipY - 26} 84 ${hipY - 34} L${SH + 2} ${shY + 40} Q${SH + 4} ${shY - 6} ${SH - 20} ${shY - 10}Z`;
  const uniformTop = (
    <g>
      <path d={`M-34 ${shY - 12} L0 ${shY + 30} L34 ${shY - 12}Z`} fill={look.skinShade} {...N} />
      <path d={`M-4 ${shY + 30} L-44 ${shY - 16} L-54 ${shY + 22} Q-30 ${shY + 42} -4 ${shY + 30}Z`} fill={look.shirt} stroke={shirtS} strokeWidth="3" strokeLinejoin="round" />
      <path d={`M4 ${shY + 30} L44 ${shY - 16} L54 ${shY + 22} Q30 ${shY + 42} 4 ${shY + 30}Z`} fill={look.shirt} stroke={shirtS} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
  const tie = look.tie ? (
    <g>
      <path d={`M-13 ${shY + 24} L13 ${shY + 24} L9 ${shY + 46} L-9 ${shY + 46}Z`} fill={look.tieShade ?? look.tie} />
      <path d={`M-9 ${shY + 46} L9 ${shY + 46} L19 ${shY + (kid ? 176 * KS.torso : 230)} L0 ${shY + (kid ? 198 * KS.torso : 254)} L-19 ${shY + (kid ? 176 * KS.torso : 230)}Z`} fill={look.tie} />
      <path d={`M2 ${shY + 48} L9 ${shY + 46} L19 ${shY + (kid ? 176 * KS.torso : 230)} L0 ${shY + (kid ? 198 * KS.torso : 254)}Z`} fill={look.tieShade ?? look.tie} opacity="0.55" {...N} />
    </g>
  ) : null;
  const pocket = <path d={`M28 ${shY + 74} L68 ${shY + 74} L68 ${shY + 112} Q48 ${shY + 118} 28 ${shY + 112}Z M28 ${shY + 86} L68 ${shY + 86}`} fill="none" stroke={shirtS} strokeWidth="3.5" strokeLinejoin="round" />;
  const buttons = [0, 1, 2].map((k) => <circle key={k} cx="-26" cy={shY + 92 + k * 52} r="0" />);
  void buttons;

  const kidBottom = look.boy ? (
    <g>
      <path d={`M-90 ${hipY - 46} L90 ${hipY - 46} L102 ${hipY + 24} Q0 ${hipY + 66} -102 ${hipY + 24}Z`} fill={look.bottom} />
      {shortsLeg(hA, lA.j, -1)}
      {shortsLeg(hB, lB.j, 1)}
      <path d={`M30 ${hipY - 40} L90 ${hipY - 46} L102 ${hipY + 24} Q70 ${hipY + 40} 40 ${hipY + 44}Z`} fill={look.bottomShade} opacity="0.6" {...N} />
      <rect x="-90" y={hipY - 54} width="180" height="20" rx="6" fill="#2B2B30" />
      <rect x="-12" y={hipY - 54} width="24" height="20" rx="4" fill="#D8C47A" />
    </g>
  ) : (
    (() => {
      const long = !!look.longSkirt;
      const hy = long ? Math.max(lA.e[1], lB.e[1]) - 34 : hipY + 140 * KS.leg;
      const LA = long ? hemFor(-1, 86, hipY - 46, hy, 136, 1, true) : hemFor(-1, 86, hipY - 46, hy, 130);
      const LB = long ? hemFor(1, 86, hipY - 46, hy, 136, 1, true) : hemFor(1, 86, hipY - 46, hy, 130);
      const d = `M-86 ${hipY - 46} L86 ${hipY - 46} C100 ${hipY + 30} ${LB + 6} ${hy - (long ? 90 : 50)} ${LB} ${hy} Q0 ${hy + 18} ${-LA} ${hy} C${-LA - 6} ${hy - (long ? 90 : 50)} -100 ${hipY + 30} -86 ${hipY - 46}Z`;
      return (
        <g>
          <path d={d} fill={look.bottom} />
          <g {...N}>
            <clipPath id={`sk${id}`}><path d={d} /></clipPath>
            <g clipPath={`url(#sk${id})`} fill={look.bottomShade}>
              <path d={`M50 ${hipY - 46} L130 ${hipY - 46} L${LB + 40} ${hy + 30} L${LB * 0.45} ${hy + 30}Z`} opacity="0.55" />
              <path d={`M-30 ${hipY - 20} L-18 ${hipY - 20} L${-LA * 0.3} ${hy + 30} L${-LA * 0.46} ${hy + 30}Z`} opacity="0.28" />
            </g>
          </g>
          <rect x="-88" y={hipY - 56} width="176" height="20" rx="8" fill={look.bottomShade} />
        </g>
      );
    })()
  );

  const torso = kid ? (
    <g>
      <path d={kidTorsoD} fill={look.shirt} />
      <path d={`M${SH - 34} ${shY - 6} Q${SH + 4} ${shY} ${SH + 2} ${shY + 40} L84 ${hipY - 34} L52 ${hipY - 30} Q66 ${shY + 140} ${SH - 34} ${shY - 6}Z`} fill={shirtS} opacity="0.6" {...N} />
      {look.casual ? (
        <g>
          <path d={`M-38 ${shY - 10} Q0 ${shY + 32} 38 ${shY - 10}Z`} fill={look.skinShade} {...N} />
          <path d={`M-40 ${shY - 10} Q0 ${shY + 34} 40 ${shY - 10}`} stroke={shirtS} strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d={`M-70 ${shY + 120} Q-20 ${shY + 140} 30 ${shY + 128}`} stroke={shirtS} strokeWidth="4" fill="none" opacity="0.6" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {uniformTop}
          {pocket}
          <rect x={-SH + 4} y={shY + 36} width="0" height="0" />
        </g>
      )}
      {kidBottom}
      {tie}
    </g>
  ) : (
    (() => {
      const belly = look.build === "gemuk" ? 34 : 0;
      const torsoD = `M${-SH} ${shY + 30} Q${-SH + 4} ${shY} ${-SH + 40} ${shY - 8} L${SH - 40} ${shY - 8} Q${SH - 4} ${shY} ${SH} ${shY + 30} Q${100 * bw + belly} ${hipY - 120} ${100 * bw} ${hipY + 10} L${-100 * bw} ${hipY + 10} Q${-100 * bw - belly} ${hipY - 120} ${-SH} ${shY + 30}Z`;
      return (
        <g>
          <path d={torsoD} fill={look.shirt} />
          {look.top === "batik" ? (
            <g opacity="0.55" {...N}>
              <clipPath id={`tc${id}`}><path d={torsoD} /></clipPath>
              <g clipPath={`url(#tc${id})`}>
                {Array.from({ length: 36 }).map((_, i) => {
                  const cx = -180 + (i % 6) * 72 + (Math.floor(i / 6) % 2) * 36, cy = shY + 20 + Math.floor(i / 6) * 50;
                  return <g key={i} transform={`translate(${cx} ${cy})`}><circle r="14" fill="none" stroke={shirtS} strokeWidth="5" /><circle r="4" fill={shirtS} /></g>;
                })}
              </g>
            </g>
          ) : null}
          <path d={`M${SH - 50} ${shY - 6} Q${SH} ${shY} ${SH} ${shY + 30} L${100 * bw} ${hipY + 10} L${50 * bw} ${hipY + 10} Q${70 * bw} ${shY + 160} ${SH - 50} ${shY - 6}Z`} fill={shirtS} opacity="0.65" {...N} />
          {look.hijab ? null : <path d={`M-42 ${shY - 8} L0 ${shY + 40} L42 ${shY - 8}Z`} fill={look.skinShade} {...N} />}
          {look.top === "kemeja" || !look.top ? (
            <g>
              <path d={`M-4 ${shY + 40} L-50 ${shY - 14} L-64 ${shY + 30} Q-34 ${shY + 50} -4 ${shY + 40}Z`} fill={look.shirt} stroke={shirtS} strokeWidth="3.5" strokeLinejoin="round" />
              <path d={`M4 ${shY + 40} L50 ${shY - 14} L64 ${shY + 30} Q34 ${shY + 50} 4 ${shY + 40}Z`} fill={look.shirt} stroke={shirtS} strokeWidth="3.5" strokeLinejoin="round" />
              <path d={`M0 ${shY + 44} L0 ${hipY}`} stroke={shirtS} strokeWidth="3.5" />
              {[0, 1, 2, 3].map((k) => <circle key={k} cx="9" cy={shY + 74 + k * 58} r="5" fill={shirtS} {...N} />)}
              <path d={`M${-92 * bw} ${shY + 66} L${-46 * bw} ${shY + 66} L${-46 * bw} ${shY + 108} Q${-69 * bw} ${shY + 114} ${-92 * bw} ${shY + 108}Z`} fill="none" stroke={shirtS} strokeWidth="3.5" />
            </g>
          ) : (
            <path d={`M-42 ${shY - 8} Q0 ${shY + 34} 42 ${shY - 8}`} stroke={shirtS} strokeWidth="8" fill="none" strokeLinecap="round" />
          )}
          <rect x={-104 * bw} y={hipY - 4} width={208 * bw} height="38" rx="10" fill={look.bottom} />
          {tie}
        </g>
      );
    })()
  );

  /* ---------- neck + hijab drape ---------- */
  const nW = (kid ? 24 : 30) * (look.build === "gemuk" ? 1.18 : 1);
  const nTop = headC[1] + 80 * headScale;
  const nx = head.dx ?? 0;
  const neck = (
    <g>
      <path d={`M${nx - nW} ${nTop} L${nx + nW} ${nTop} L${nW + 6} ${shY + 4} L${-nW - 6} ${shY + 4}Z`} fill={look.skin} />
      <path d={`M${nx - nW} ${nTop} L${nx + nW} ${nTop} L${nx + nW + 2} ${headC[1] + 140 * headScale} Q${nx} ${headC[1] + 156 * headScale} ${nx - nW - 2} ${headC[1] + 140 * headScale}Z`} fill={look.skinShade} {...N} />
    </g>
  );
  const hs0 = look.hijabStyle ?? "lebar";
  const drape = look.hijab ? (() => {
    const top = headC[1] + 70;
    const dw = kid ? 104 : woman && hs0 === "pashmina" ? SH - 4 : SH + 6;
    const dl = kid ? 150 : woman && hs0 === "pashmina" ? 190 : 250;
    const d = `M${-dw * 0.86} ${top} L${dw * 0.86} ${top} C${dw} ${shY - 10} ${dw + 6} ${shY + dl * 0.5} ${dw * 0.78} ${shY + dl * 0.86} Q${dw * 0.3} ${shY + dl * 1.04} 0 ${shY + dl * 1.06} Q${-dw * 0.3} ${shY + dl * 1.04} ${-dw * 0.78} ${shY + dl * 0.86} C${-dw - 6} ${shY + dl * 0.5} ${-dw} ${shY - 10} ${-dw * 0.86} ${top}Z`;
    return (
      <g>
        <path d={d} transform="translate(0 10)" fill={mix(look.shirtShade, "#000000", 0.08)} opacity="0.55" {...N} />
        <path d={d} fill={look.hijab} stroke={look.hijabShade} strokeWidth="3" />
        <g {...N}>
          <clipPath id={`dr${id}`}><path d={d} /></clipPath>
          <ellipse cx={dw * 1.15} cy={shY + dl * 0.4} rx={dw * 0.8} ry={dl * 1.2} fill={look.hijabShade} opacity="0.5" clipPath={`url(#dr${id})`} />
        </g>
        <path d={`M${-dw * 0.48} ${shY + dl * 0.22} Q${-dw * 0.4} ${shY + dl * 0.62} ${-dw * 0.2} ${shY + dl * 0.9}`} stroke={look.hijabShade} strokeWidth="4" fill="none" opacity="0.8" strokeLinecap="round" />
        <path d={`M${dw * 0.1} ${shY + dl * 0.3} Q${dw * 0.16} ${shY + dl * 0.7} ${dw * 0.08} ${shY + dl * 0.98}`} stroke={look.hijabShade} strokeWidth="4" fill="none" opacity="0.6" strokeLinecap="round" />
      </g>
    );
  })() : null;

  const headT = `translate(${headC[0]} ${headC[1]}) rotate(${head.tilt ?? 0}) scale(${headScale})`;
  const hp = { look, expr: rig.expr, gaze: rig.gaze, turn: rig.turn, sway: rig.sway, id };
  const womanSkirt =
    woman && look.bottomStyle !== "celana" && !rig.seated && !rig.legs ? (
      <g transform={`rotate(${lean * 0.5} 0 ${hipY}) scale(${bw} 1)`}>
        {(() => {
          const hy = Math.max(lA.e[1], lB.e[1]) - 64;
          const LA = hemFor(-1, 106, hipY - 6, hy, 150, bw, true), LB = hemFor(1, 106, hipY - 6, hy, 150, bw, true);
          return (
            <>
              <path d={`M-106 ${hipY - 6} L106 ${hipY - 6} Q${130 + (LB - 150) * 0.6} ${hipY + 200} ${LB} ${hy} Q0 ${hy + 16} ${-LA} ${hy} Q${-130 - (LA - 150) * 0.6} ${hipY + 200} -106 ${hipY - 6}Z`} fill={look.bottom} />
              <path d={`M40 ${hipY - 6} L106 ${hipY - 6} Q${130 + (LB - 150) * 0.6} ${hipY + 200} ${LB} ${hy} Q${LB - 30} ${hy + 6} ${LB - 58} ${hy + 8} Q90 ${hipY + 200} 40 ${hipY - 6}Z`} fill={look.bottomShade} opacity="0.7" {...N} />
              <path d={`M-40 ${hipY + 80} Q-50 ${hipY + 260} -60 ${hy}`} stroke={look.bottomShade} strokeWidth="4" fill="none" opacity="0.6" strokeLinecap="round" />
            </>
          );
        })()}
      </g>
    ) : null;

  return (
    <g stroke={V5.outline ? LINE : undefined} strokeWidth={V5.outline ? 4 : undefined} strokeLinejoin="round">
      {rig.underBody}
      {!rig.seated ? <>{leg(hA, lA, -1)}{leg(hB, lB, 1)}</> : null}
      {womanSkirt}
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        <g transform={headT}><Head {...hp} layer="back" /></g>
        {rig.armABehind ? arm(sA, aA, -1, true, rig.inHandA) : null}
        {look.hijab ? null : neck}
        {torso}
        {drape}
        <g transform={headT}><Head {...hp} layer="front" /></g>
        {rig.seated ? (
          <g>
            {tube([hA, lA.j, lA.e], legW, look.skin)}
            {tube([hB, lB.j, lB.e], legW, look.skinShade)}
            {shoe(lA.e, -1)}
            {shoe(lB.e, 1)}
          </g>
        ) : null}
        {rig.prop}
        {rig.armABehind ? null : arm(sA, aA, -1, false, rig.inHandA)}
        {arm(sB, aB, 1, true, rig.inHandB)}
      </g>
      {rig.front}
    </g>
  );
};
