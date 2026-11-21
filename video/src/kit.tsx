// Shared building blocks for every Prestama Reels pillar (Bahas Soal, Tips Ngajar, Trik Kilat).
// Same look as BahasSoal01/02: orange title/CTA, cream explanation, Apple-style blur subtitles, word-timed motion.
import React, { useEffect, useState } from "react";
import {
  AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, interpolate, spring, staticFile,
  useCurrentFrame, Easing,
} from "remotion";

export const FPS = 30;
export const C = {
  orange: "#F39A1E", orangeD: "#C96F00", blue: "#1F7FC4", blueD: "#0F4E86", ink: "#1D1D1F", muted: "#6B6F76",
  cream: "#FBF8F3", tintB: "#E3F0FA", tintO: "#FDEBD3", red: "#B3261E", line: "#E9E2D6", green: "#2EB872",
};
export const DISPLAY = "'Inter Tight', sans-serif";
export const SERIF = "'DM Serif Display', serif";

/* ---------- timing ---------- */
export type Word = { w: string; s: number; e: number; line: string };
export type Timing = { total: number; segments: { id: string; start: number; end: number }[]; words: Word[] };
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
export const makeTiming = (timing: Timing) => {
  const WORDS = timing.words;
  const SEG = Object.fromEntries(timing.segments.map((s) => [s.id, s]));
  /** Start time (s) of the nth occurrence of `word` in VO line `line`. */
  const at = (line: string, word: string, nth = 1): number => {
    let k = 0;
    for (const w of WORDS) if (w.line === line && norm(w.w) === norm(word) && ++k === nth) return w.s;
    throw new Error(`word not found: ${line}/${word}/${nth}`);
  };
  /** End time (s) of that word. */
  const end = (line: string, word: string, nth = 1): number => {
    let k = 0;
    for (const w of WORDS) if (w.line === line && norm(w.w) === norm(word) && ++k === nth) return w.e;
    throw new Error(`word not found: ${line}/${word}/${nth}`);
  };
  return { WORDS, SEG, at, end, total: timing.total };
};

/* ---------- motion ---------- */
export const useT = () => useCurrentFrame() / FPS;
export const pop = (t: number, start: number, cfg = { damping: 13, stiffness: 170, mass: 0.7 }) =>
  t < start ? 0 : spring({ frame: Math.round((t - start) * FPS), fps: FPS, config: cfg });
export const ease = (t: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(t, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 0.8, 0.2, 1) });
export const bob = (t: number, amp = 6, sp = 2.2, ph = 0) => Math.sin(t * sp + ph) * amp;

/* ---------- fonts ---------- */
export const FONT_CSS = `
@font-face{font-family:'Inter Tight';font-weight:500;src:url(${staticFile("fonts/InterTight-500.woff2")}) format('woff2')}
@font-face{font-family:'Inter Tight';font-weight:600;src:url(${staticFile("fonts/InterTight-600.woff2")}) format('woff2')}
@font-face{font-family:'Inter Tight';font-weight:700;src:url(${staticFile("fonts/InterTight-700.woff2")}) format('woff2')}
@font-face{font-family:'Inter Tight';font-weight:800;src:url(${staticFile("fonts/InterTight-800.woff2")}) format('woff2')}
@font-face{font-family:'DM Serif Display';font-style:italic;font-weight:400;src:url(${staticFile("fonts/DMSerifDisplay-italic.woff2")}) format('woff2')}
@font-face{font-family:'Montserrat';font-weight:800;src:url(${staticFile("fonts/Montserrat-800.woff2")}) format('woff2')}
`;
export const useFonts = () => {
  const [h] = useState(() => delayRender("fonts"));
  useEffect(() => {
    const fams = ["500 20px 'Inter Tight'", "600 20px 'Inter Tight'", "700 20px 'Inter Tight'", "800 20px 'Inter Tight'", "italic 400 20px 'DM Serif Display'", "800 20px Montserrat"];
    Promise.all(fams.map((f) => document.fonts.load(f))).then(() => continueRender(h));
  }, [h]);
};

/* ---------- layout pieces ---------- */
export const Scene: React.FC<{ win: readonly [number, number]; children: React.ReactNode; shake?: number }> = ({ win, children, shake = 0 }) => {
  const t = useT();
  const [a, b] = win;
  if (t < a - 0.05 || t > b + 0.45) return null;
  const inP = ease(t, a, a + 0.5);
  const outP = ease(t, b, b + 0.4);
  const y = (1 - inP) * 90 - outP * 110;
  return <AbsoluteFill style={{ opacity: inP * (1 - outP), transform: `translate(${shake}px, ${y}px)` }}>{children}</AbsoluteFill>;
};

/** Character / scene image anchored at its bottom edge. */
export const Char: React.FC<{ name: string; x: number; bottom: number; h: number; ar: number; enter: number; flip?: boolean; from?: "bottom" | "left" | "right"; ph?: number; noBob?: boolean }> = ({ name, x, bottom, h, ar, enter, flip, from = "bottom", ph = 0, noBob }) => {
  const t = useT();
  const p = pop(t, enter, { damping: 15, stiffness: 120, mass: 0.9 });
  const w = h * ar;
  if (t < enter) return null;
  const off = (1 - p) * (from === "bottom" ? 700 : 0);
  const offX = (1 - p) * (from === "left" ? -700 : from === "right" ? 700 : 0);
  return (
    <Img src={staticFile(`v7char/${name}.svg`)} style={{
      position: "absolute", left: x - w / 2, top: bottom - h, height: h, width: w,
      transform: `translate(${offX}px, ${off + (noBob ? 0 : bob(t, 6, 2.2, ph))}px) ${flip ? "scaleX(-1)" : ""}`,
      filter: "drop-shadow(0 20px 28px rgba(40,20,0,.14))",
    }} />
  );
};

export const Pill: React.FC<{ t: number; start: number; label: string; bg: string; fg: string; top?: number }> = ({ t, start, label, bg, fg, top = 370 }) => {
  const p = pop(t, start);
  return (
    <div style={{ position: "absolute", left: 72, top, transform: `translateX(${(1 - p) * -120}px)`, opacity: p }}>
      <span style={{ display: "inline-block", padding: "18px 30px", borderRadius: 999, background: bg, color: fg, font: `700 30px ${DISPLAY}`, letterSpacing: ".04em" }}>{label}</span>
    </div>
  );
};

/** Cream page with an orange circle wipe over the title (0..hookEnd) and the CTA (ctaStart..). */
export const Background: React.FC<{ hookEnd: number; ctaStart: number }> = ({ hookEnd, ctaStart }) => {
  const t = useT();
  const r1 = 1 - ease(t, hookEnd - 0.05, hookEnd + 0.5);
  const r2 = ease(t, ctaStart - 0.1, ctaStart + 0.55);
  const r = Math.max(r1, r2) * 160;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(120% 70% at 50% 0%, #FFFFFF 0%, #FBF8F3 55%, #F5EEE3 100%)" }}>
      <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 80% 5%,#F8B04A 0%,#F39A1E 55%,#E8860C 100%)", clipPath: `circle(${r}% at 50% 45%)` }} />
    </AbsoluteFill>
  );
};

export const Header: React.FC<{ label: string; hookEnd: number; ctaStart: number }> = ({ label, hookEnd, ctaStart }) => {
  const t = useT();
  const onColor = t < hookEnd + 0.2 || t > ctaStart + 0.2;
  const fg = onColor ? "#fff" : C.ink;
  return (
    <>
      <div style={{ position: "absolute", left: 72, top: 270, padding: "16px 26px", borderRadius: 999, background: onColor ? "#fff" : C.orange, color: onColor ? C.orangeD : "#fff", font: `700 30px ${DISPLAY}`, letterSpacing: ".02em" }}>{label}</div>
      <div style={{ position: "absolute", right: 72, top: 264, display: "flex", alignItems: "center", gap: 12 }}>
        <Img src={staticFile(onColor ? "logo-white.png" : "logo-blue.png")} style={{ height: 46 }} />
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Montserrat", fontWeight: 800, lineHeight: 0.92 }}>
          <span style={{ fontSize: 24, color: onColor ? fg : C.orange }}>PRESTAMA</span>
          <span style={{ fontSize: 19.4, letterSpacing: ".035em", color: onColor ? fg : C.blue }}>EDUCATION</span>
        </div>
      </div>
    </>
  );
};

/* ---------- subtitles: Apple-style blur reveal, bold dark blue, no box, max 4 words ---------- */
type Chunk = { words: Word[]; s: number; e: number };
const chunksOf = (WORDS: Word[]): Chunk[] => {
  const out: Chunk[] = [];
  let cur: Word[] = [];
  WORDS.forEach((w, i) => {
    cur.push(w);
    const next = WORDS[i + 1];
    const brk = /[,.!?:]$/.test(w.w) || cur.length >= 4 || !next || next.line !== w.line;
    if (brk) { out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e }); cur = []; }
  });
  return out;
};
export const Subtitles: React.FC<{ words: Word[]; from: number; to: number; top?: number }> = ({ words, from, to, top = 1495 }) => {
  const t = useT();
  const CH = React.useMemo(() => chunksOf(words), [words]);
  if (t < from || t >= to) return null;
  const idx = CH.findIndex((c, i) => t >= c.s - 0.08 && t < (CH[i + 1] ? Math.min(CH[i + 1].s - 0.08, c.e + 0.6) : c.e + 0.6));
  if (idx < 0) return null;
  const ch = CH[idx];
  const next = CH[idx + 1];
  const endAt = next ? Math.min(next.s - 0.08, ch.e + 0.6) : ch.e + 0.6;
  const out = ease(t, endAt - 0.18, endAt);
  return (
    <div style={{ position: "absolute", left: 110, right: 150, top, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "2px 13px", maxWidth: 820, opacity: 1 - out, filter: `blur(${out * 10}px)` }}>
        {ch.words.map((w, i) => {
          const p = ease(t, w.s - 0.06, w.s + 0.3);
          return (
            <span key={i} style={{
              font: `800 52px/1.15 ${DISPLAY}`, letterSpacing: "-.025em", color: C.blueD,
              opacity: p, filter: `blur(${(1 - p) * 14}px)`, transform: `translateY(${(1 - p) * 10}px) scale(${0.96 + 0.04 * p})`,
              textShadow: "0 0 14px rgba(255,255,255,.55)",
            }}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- small graphics ---------- */
export const Badge: React.FC<{ L: string; on?: boolean; s?: number }> = ({ L, on, s = 54 }) => (
  <b style={{ flex: `0 0 ${s}px`, display: "grid", placeItems: "center", width: s, height: s, borderRadius: "50%", background: on ? "#fff" : C.tintB, color: C.blue, font: `700 ${s * 0.48}px ${DISPLAY}` }}>{L}</b>
);
export const Check: React.FC<{ s?: number; bg?: string; fg?: string }> = ({ s = 40, bg = C.blue, fg = "#fff" }) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill={bg} /><path d="M12 21 L18 27 L29 14" stroke={fg} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Confetti: React.FC<{ t: number; start: number; x: number; y: number }> = ({ t, start, x, y }) => {
  if (t < start || t > start + 1.6) return null;
  const k = t - start;
  const cols = [C.orange, C.blue, C.green, "#E9524A", "#FFC266"];
  return (
    <>
      {Array.from({ length: 26 }).map((_, i) => {
        const a = (i / 26) * Math.PI * 2 + (i % 3) * 0.2;
        const v = 520 + (i % 5) * 90;
        return <div key={i} style={{ position: "absolute", left: x + Math.cos(a) * v * k, top: y + Math.sin(a) * v * k + 900 * k * k, width: 18, height: 26, borderRadius: 4, background: cols[i % 5], transform: `rotate(${k * 720 + i * 30}deg)`, opacity: 1 - k / 1.6 }} />;
      })}
    </>
  );
};

/** Follow button that gets tapped and flips to "Following". */
export const FollowButton: React.FC<{ t: number; tFollow: number; top: number }> = ({ t, tFollow, top }) => {
  const btn = pop(t, tFollow - 0.15);
  const tTap = tFollow + 0.4;
  const press = t > tTap && t < tTap + 0.18 ? 0.9 : 1;
  const followed = t >= tTap + 0.12;
  const flip = pop(t, tTap + 0.12, { damping: 12, stiffness: 240, mass: 0.5 });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", opacity: btn, transform: `scale(${(0.5 + 0.5 * btn) * press})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "26px 54px", borderRadius: 999, font: `700 54px ${DISPLAY}`, letterSpacing: "-.02em", background: followed ? C.blue : "#fff", color: followed ? "#fff" : C.blue, boxShadow: "0 18px 40px rgba(120,60,0,.25)" }}>
        {followed ? (
          <svg width="46" height="46" viewBox="0 0 46 46" style={{ transform: `scale(${flip})` }}><circle cx="23" cy="23" r="21" fill="#fff" /><path d="M13 24 L20 31 L33 16" stroke={C.blue} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        ) : (
          <svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill={C.blue} /><path d="M23 13 V33 M13 23 H33" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>
        )}
        {followed ? "Following" : "Follow"}
      </div>
    </div>
  );
};

/** Words that pop in one by one as they are spoken. */
export const PopWords: React.FC<{ t: number; words: { w: string; at: number; style?: React.CSSProperties }[]; style: React.CSSProperties }> = ({ t, words, style }) => (
  <div style={style}>
    {words.map((x, i) => {
      const p = pop(t, x.at, { damping: 12, stiffness: 200, mass: 0.6 });
      return <span key={i} style={{ display: "inline-block", margin: "0 12px", opacity: p, transform: `translateY(${(1 - p) * 50}px) scale(${0.7 + 0.3 * p})`, ...x.style }}>{x.w}</span>;
    })}
  </div>
);
export const serifKey: React.CSSProperties = { fontFamily: SERIF, fontStyle: "italic", fontWeight: 400 };

/* ---------- audio ---------- */
/** Music bed ducked under the voice, louder in the gaps, faded at both ends. */
export const makeMusicVolume = (timing: Timing, up = 0.32, duckTo = 0.16) => (f: number) => {
  const t = f / FPS;
  let duck = 0;
  for (const s of timing.segments) {
    const d = Math.min(t - (s.start - 0.25), s.end + 0.35 - t) / 0.25;
    duck = Math.max(duck, Math.min(1, Math.max(0, d)));
  }
  const fadeIn = Math.min(1, t / 0.4);
  const fadeOut = Math.min(1, Math.max(0, (timing.total - t) / 1.5));
  return (up - (up - duckTo) * duck) * fadeIn * fadeOut;
};
export const Soundtrack: React.FC<{ vo: string; music: string; timing: Timing; sfx: { at: number; src: string; vol: number }[] }> = ({ vo, music, timing, sfx }) => (
  <>
    <Audio src={staticFile(vo)} />
    <Audio src={staticFile(music)} volume={makeMusicVolume(timing)} />
    {sfx.map((s, i) => (
      <Sequence key={i} from={Math.max(0, Math.round(s.at * FPS))} durationInFrames={30}>
        <Audio src={staticFile(`sfx/${s.src}.wav`)} volume={s.vol} />
      </Sequence>
    ))}
  </>
);
