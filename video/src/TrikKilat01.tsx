// TRIK KILAT #1 — perkalian 9 pakai jari. Close-up hands (SVG), visuals keyed to VO words (timing-tk01.json).
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "./timing-tk01.json";
import {
  C, DISPLAY, SERIF, makeTiming, useT, pop, ease, Scene, Char, Background, Header, Subtitles,
  FollowButton, FONT_CSS, useFonts, Soundtrack, Timing,
} from "./kit";

const T = makeTiming(timing as Timing);
const { at, SEG } = T;
const S = {
  hook: [0, SEG.l2.start - 0.15],
  demo: [SEG.l2.start - 0.15, SEG.l6.start - 0.12],
  cta: [SEG.l6.start - 0.12, T.total],
} as const;

/* ---------- hands: palms to the viewer, thumbs inward, fingers numbered 1..10 left to right ---------- */
const SKIN = { base: "#E3AE85", light: "#EFC6A3", shade: "#C99068" }; // palet kulit cerah v7 (21 Nov)
const PALM_TOP = 360;
type F = { x: number; w: number; h: number; thumb?: -1 | 1 };
const LEFT: F[] = [{ x: 52, w: 62, h: 150 }, { x: 124, w: 64, h: 192 }, { x: 198, w: 64, h: 214 }, { x: 272, w: 62, h: 190 }, { x: 0, w: 66, h: 150, thumb: 1 }];
const FINGERS: F[] = [...LEFT, ...LEFT.slice().reverse().map((f) => ({ ...f, x: f.thumb ? 0 : 1000 - f.x - f.w, thumb: f.thumb ? (-1 as const) : undefined }))];
type Group = { from: number; to: number; p: number; color: string };
const Hands: React.FC<{ fold: number[]; labels: number; groups: Group[]; wave?: number }> = ({ fold, labels, groups, wave = 0 }) => {
  const inGroup = (n: number) => groups.find((g) => n >= g.from && n <= g.to && g.p > 0.05);
  const fingerNode = (f: F, i: number) => {
    const n = i + 1;
    const k = fold[i] ?? 0;
    const h = f.h * (1 - 0.66 * k);
    const g = inGroup(n);
    const body = (
      <g>
        <rect x={0} y={-h} width={f.w} height={h + 40} rx={f.w / 2} fill={k > 0.5 ? SKIN.shade : SKIN.base} />
        <rect x={f.w * 0.18} y={-h + 10} width={f.w * 0.3} height={Math.max(0, h - 40)} rx={8} fill={SKIN.light} opacity={0.45 * (1 - k)} />
        {k > 0.05 ? <path d={`M${f.w * 0.15} ${-h + 22} Q${f.w / 2} ${-h + 34} ${f.w * 0.85} ${-h + 22}`} stroke="#8A5532" strokeWidth="5" fill="none" strokeLinecap="round" opacity={k} /> : null}
        {g ? <rect x={-6} y={-h - 6} width={f.w + 12} height={h + 46} rx={f.w / 2 + 6} fill="none" stroke={g.color} strokeWidth="9" opacity={g.p} /> : null}
      </g>
    );
    const badgeY = -h - 58;
    const badge = (
      <g opacity={labels} transform={`translate(${f.w / 2} ${badgeY})`}>
        <circle r="30" fill={k > 0.5 ? C.red : g ? g.color : "#fff"} stroke={k > 0.5 || g ? "none" : C.line} strokeWidth="3" />
        <text y="11" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="30" fill={k > 0.5 || g ? "#fff" : C.ink}>{n}</text>
      </g>
    );
    if (f.thumb) {
      // thumb: base on the inner edge of the palm, tilted outward-up; badge kept upright, placed past the tip
      const left = f.thumb === 1;
      const ang = (left ? 34 : -34) * (Math.PI / 180);
      const cx = left ? 330 : 670, cy = 540;
      const reach = h + 70;
      const bx = cx + Math.sin(ang) * reach, by = cy - Math.cos(ang) * reach;
      return (
        <g key={n}>
          <g transform={`translate(${cx} ${cy}) rotate(${left ? 34 : -34}) translate(${-f.w / 2} 0)`}>{body}</g>
          <g opacity={labels} transform={`translate(${bx} ${by})`}>
            <circle r="30" fill={k > 0.5 ? C.red : g ? g.color : "#fff"} stroke={k > 0.5 || g ? "none" : C.line} strokeWidth="3" />
            <text y="11" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="30" fill={k > 0.5 || g ? "#fff" : C.ink}>{n}</text>
          </g>
        </g>
      );
    }
    return <g key={n} transform={`translate(${f.x} ${PALM_TOP + 20})`}>{body}{badge}</g>;
  };
  return (
    <svg viewBox="0 0 1000 760" style={{ width: "100%", display: "block", overflow: "visible" }}>
      {[0, 1].map((side) => (
        <g key={side} transform={`rotate(${(side ? -1 : 1) * wave * 4} ${side ? 810 : 190} 640)`}>
          {FINGERS.slice(side * 5, side * 5 + 5).map((f, i) => fingerNode(f, side * 5 + i))}
          <rect x={side ? 660 : 40} y={PALM_TOP} width={300} height={290} rx={90} fill={SKIN.base} />
          <path d={side ? "M700 520 Q800 560 900 520" : "M100 520 Q200 560 300 520"} stroke={SKIN.shade} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.5" />
          <rect x={side ? 690 : 70} y={630} width={240} height={130} rx={24} fill="#4FA3DD" />
          <rect x={side ? 690 : 70} y={630} width={240} height={26} rx={12} fill="#2E86C8" />
        </g>
      ))}
    </svg>
  );
};

/* ---------- scene 1: hook ---------- */
const Hook: React.FC = () => {
  const t = useT();
  const title = pop(t, at("l1", "Perkalian"), { damping: 12, stiffness: 200, mass: 0.6 });
  const key = pop(t, at("l1", "pakai"), { damping: 10, stiffness: 220, mass: 0.6 });
  const hands = pop(t, 0.6, { damping: 14, stiffness: 120, mass: 0.9 });
  return (
    <Scene win={S.hook}>
      <div style={{ position: "absolute", left: 72, top: 370, font: `600 34px ${DISPLAY}`, color: "#fff", opacity: ease(t, 0.1, 0.6) * 0.9 }}>Trik kilat · Matematika SD</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 450, textAlign: "center", color: "#fff" }}>
        <div style={{ font: `800 170px/0.95 ${DISPLAY}`, letterSpacing: "-.05em", opacity: title, transform: `scale(${0.6 + 0.4 * title})` }}>Perkalian 9</div>
        <div style={{ marginTop: 18, font: `italic 400 130px/1 ${SERIF}`, color: C.blueD, opacity: key, transform: `translateY(${(1 - key) * 40}px) rotate(${(1 - key) * -6}deg)` }}>pakai jari!</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 920, opacity: hands, transform: `translateY(${(1 - hands) * 400}px)` }}>
        <Hands fold={[]} labels={0} groups={[]} wave={Math.sin(t * 5)} />
      </div>
    </Scene>
  );
};

/* ---------- scene 2: three worked examples ---------- */
const Eq: React.FC<{ a: string; b: string; ans?: [string, string]; p: number; ansP: number }> = ({ a, b, ans, p, ansP }) => (
  <div style={{ textAlign: "center", font: `800 132px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink, opacity: p, transform: `scale(${0.7 + 0.3 * p})` }}>
    {a} × {b} = {ansP > 0.02 && ans ? (
      <span style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * ansP})` }}><span style={{ color: C.blue }}>{ans[0]}</span><span style={{ color: C.orange }}>{ans[1]}</span></span>
    ) : <span style={{ color: C.muted }}>?</span>}
  </div>
);
type Ex = { b: number; L: number; R: number; start: number; eqAt: number; foldA: number; foldB: number; lAt: number; rAt: number; ansAt: number };
const EXS: Ex[] = [
  { b: 3, L: 2, R: 7, start: SEG.l2.start, eqAt: at("l2", "sembilan"), foldA: at("l2", "Tekuk"), foldB: at("l2", "ketiga") + 0.2, lAt: at("l3", "kiri"), rAt: at("l3", "kanan"), ansAt: at("l3", "dua", 2) },
  { b: 7, L: 6, R: 3, start: SEG.l4.start, eqAt: at("l4", "Sembilan"), foldA: at("l4", "Tekuk"), foldB: at("l4", "ketujuh") + 0.2, lAt: at("l4", "Kiri"), rAt: at("l4", "kanan"), ansAt: at("l4", "enam", 2) },
  { b: 9, L: 8, R: 1, start: SEG.l5.start, eqAt: at("l5", "Sembilan"), foldA: at("l5", "Tekuk"), foldB: at("l5", "kesembilan") + 0.2, lAt: at("l5", "Kiri"), rAt: at("l5", "kanan"), ansAt: at("l5", "delapan", 2) },
];
const Demo: React.FC = () => {
  const t = useT();
  let k = 0;
  EXS.forEach((e, i) => { if (t >= e.start - 0.12) k = i; });
  const ex = EXS[k];
  const next = EXS[k + 1];
  const labels = ease(t, at("l2", "sepuluh"), at("l2", "sepuluh") + 0.6);
  const f = ease(t, ex.foldA, ex.foldB) * (next ? 1 - ease(t, next.start - 0.3, next.start + 0.1) : 1);
  const gL = pop(t, ex.lAt), gR = pop(t, ex.rAt);
  const ans = pop(t, ex.ansAt, { damping: 10, stiffness: 220, mass: 0.6 });
  const eq = pop(t, ex.eqAt);
  const fold = Array.from({ length: 10 }, (_, i) => (i === ex.b - 1 ? f : 0));
  const groups: Group[] = [{ from: 1, to: ex.b - 1, p: gL, color: C.blue }, { from: ex.b + 1, to: 10, p: gR, color: C.orange }];
  const ansDigits = String(9 * ex.b).split("") as [string, string];
  return (
    <Scene win={S.demo}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400 }}>
        <Eq a="9" b={String(ex.b)} ans={ansDigits} p={eq} ansP={ans} />
      </div>
      <div style={{ position: "absolute", left: 72, top: 560, display: "flex", gap: 10 }}>
        {EXS.map((e, i) => <span key={i} style={{ width: 16, height: 16, borderRadius: "50%", background: i <= k ? C.orange : C.line }} />)}
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 600 }}>
        <Hands fold={fold} labels={labels} groups={groups} />
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1330, display: "flex", justifyContent: "space-between" }}>
        {[{ n: ex.L, p: gL, lab: "di kiri", col: C.blue }, { n: ex.R, p: gR, lab: "di kanan", col: C.orange }].map((g, i) => (
          <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 14, padding: "14px 28px", borderRadius: 999, background: "#fff", border: `4px solid ${g.col}`, opacity: g.p, transform: `scale(${0.6 + 0.4 * g.p})` }}>
            <span style={{ font: `800 64px/1 ${DISPLAY}`, color: g.col }}>{g.n}</span>
            <span style={{ font: `700 32px ${DISPLAY}`, color: C.ink }}>jari {g.lab}</span>
          </div>
        ))}
      </div>
    </Scene>
  );
};

/* ---------- scene 3: CTA ---------- */
const Cta: React.FC = () => {
  const t = useT();
  const q = pop(t, at("l6", "sembilan"));
  const cm = pop(t, at("l6", "Tulis"));
  const biar = pop(t, at("l6", "biar"));
  return (
    <Scene win={S.cta}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, textAlign: "center", font: `800 170px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: "#fff", opacity: q, transform: `scale(${0.6 + 0.4 * q})` }}>
        9 × 5 = <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blueD }}>?</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, display: "flex", justifyContent: "center", opacity: cm, transform: `translateY(${(1 - cm) * 40}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 30px", borderRadius: 26, background: "rgba(255,255,255,.18)", border: "3px solid rgba(255,255,255,.7)", font: `700 42px ${DISPLAY}`, color: "#fff" }}>
          <svg width="48" height="48" viewBox="0 0 48 48"><path d="M8 10 H40 V32 H22 L12 40 V32 H8Z" fill="#fff" /></svg>
          Tulis jawabanmu di komentar
        </div>
      </div>
      <FollowButton t={t} tFollow={at("l6", "follow")} top={850} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 1000, textAlign: "center", font: `600 44px/1.25 ${DISPLAY}`, color: "#fff", opacity: biar, transform: `translateY(${(1 - biar) * 30}px)` }}>biar nggak ketinggalan trik kilat lainnya</div>
      <Char name="cast/sd-tari-cheer-med" x={330} bottom={1932} h={640} ar={680 / 790} enter={S.cta[0] + 0.5} />
      <Char name="cast/sd-rendi-wave-med" x={760} bottom={1932} h={640} ar={680 / 790} enter={S.cta[0] + 0.75} ph={1.3} />
    </Scene>
  );
};

const SFX = [
  { at: at("l1", "Perkalian"), src: "pop", vol: 0.4 },
  { at: at("l1", "pakai"), src: "pop", vol: 0.35 },
  { at: S.demo[0], src: "whoosh", vol: 0.35 },
  { at: at("l2", "sepuluh"), src: "pop", vol: 0.25 },
  ...EXS.flatMap((e) => [
    { at: e.foldA, src: "pop", vol: 0.3 },
    { at: e.lAt, src: "pop", vol: 0.25 },
    { at: e.rAt, src: "pop", vol: 0.25 },
    { at: e.ansAt, src: "ding", vol: 0.4 },
  ]),
  { at: S.cta[0], src: "whoosh", vol: 0.35 },
  { at: at("l6", "follow") + 0.4, src: "pop", vol: 0.45 },
  { at: at("l6", "follow") + 0.55, src: "ding", vol: 0.25 },
];

export const TrikKilat01: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ fontFamily: DISPLAY, overflow: "hidden" }}>
      <style>{FONT_CSS}</style>
      <Background hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Hook />
      <Demo />
      <Cta />
      <Header label="TRIK KILAT #1" hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Subtitles words={T.WORDS} from={S.demo[0] + 0.1} to={S.cta[0]} />
      <Soundtrack vo="vo-tk01.wav" music="music.mp3" timing={timing as Timing} sfx={SFX} />
    </AbsoluteFill>
  );
};
