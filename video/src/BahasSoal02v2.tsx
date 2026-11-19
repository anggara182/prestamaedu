// BAHAS SOAL #2 v2 — same VO, timing and audio as BahasSoal02, restyled to the v2 (Apple-style) system:
// blurred illustrated set behind orange scenes, frosted glass cards, straight typography.
// 19 Nov 2026: karakter dan panel komik pakai rig v7 (gradasi + grain), aset di public/v7 dan public/ep02v7.
import React, { useEffect, useState } from "react";
import {
  AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, interpolate, spring, staticFile,
  useCurrentFrame, Easing,
} from "remotion";
import timing from "./timing02.json";

const FPS = 30;
const C = {
  orange: "#F39A1E", orangeD: "#C96F00", blue: "#1F7FC4", blueD: "#0F4E86", ink: "#1D1D1F", muted: "#6B6F76",
  cream: "#FBF8F3", tintB: "#E3F0FA", tintO: "#FDEBD3", red: "#D64541", line: "#E9E2D6", blueV: "#1E78CC", blueV2: "#1259A6",
};
const BLUE_TXT: React.CSSProperties = { background: "linear-gradient(180deg,#1E78CC,#1259A6)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };
const GLASS: React.CSSProperties = { background: "rgba(255,255,255,.66)", backdropFilter: "blur(30px) saturate(1.5)", WebkitBackdropFilter: "blur(30px) saturate(1.5)", border: "1px solid rgba(255,255,255,.9)", boxShadow: "0 30px 60px -34px rgba(15,40,80,.3), inset 0 1px 0 rgba(255,255,255,.95)" };
const DISPLAY = "'Inter Tight', sans-serif";
const SERIF = "'DM Serif Display', serif";

type Word = { w: string; s: number; e: number; line: string };
const WORDS = timing.words as Word[];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
/** Start time (s) of the nth occurrence of `word` in VO line `line`. */
const at = (line: string, word: string, nth = 1): number => {
  let k = 0;
  for (const w of WORDS) if (w.line === line && norm(w.w) === norm(word) && ++k === nth) return w.s;
  throw new Error(`word not found: ${line}/${word}/${nth}`);
};
const SEG = Object.fromEntries(timing.segments.map((s) => [s.id, s]));

// Scene windows (s)
const S = {
  hook: [0, SEG.l2.start - 0.15],
  soal: [SEG.l2.start - 0.15, SEG.l3.start - 0.12],
  visual: [SEG.l3.start - 0.12, SEG.l4.start - 0.12],
  praktik: [SEG.l4.start - 0.12, SEG.l5.start - 0.12],
  jawab: [SEG.l5.start - 0.12, SEG.l6.start - 0.12],
  cta: [SEG.l6.start - 0.12, timing.total],
} as const;

/* ---------- motion helpers ---------- */
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, start: number, cfg = { damping: 13, stiffness: 170, mass: 0.7 }) =>
  t < start ? 0 : spring({ frame: Math.round((t - start) * FPS), fps: FPS, config: cfg });
const ease = (t: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(t, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 0.8, 0.2, 1) });
const bob = (t: number, amp = 6, sp = 2.2, ph = 0) => Math.sin(t * sp + ph) * amp;

/* ---------- fonts ---------- */
const FONT_CSS = `
@font-face{font-family:'Inter Tight';font-weight:500;src:url(${staticFile("fonts/InterTight-500.woff2")}) format('woff2')}
@font-face{font-family:'Inter Tight';font-weight:600;src:url(${staticFile("fonts/InterTight-600.woff2")}) format('woff2')}
@font-face{font-family:'Inter Tight';font-weight:700;src:url(${staticFile("fonts/InterTight-700.woff2")}) format('woff2')}
@font-face{font-family:'Inter Tight';font-weight:800;src:url(${staticFile("fonts/InterTight-800.woff2")}) format('woff2')}
@font-face{font-family:'DM Serif Display';font-style:italic;font-weight:400;src:url(${staticFile("fonts/DMSerifDisplay-italic.woff2")}) format('woff2')}
@font-face{font-family:'Montserrat';font-weight:800;src:url(${staticFile("fonts/Montserrat-800.woff2")}) format('woff2')}
@font-face{font-family:'Inter Tight';font-weight:900;src:url(${staticFile("fonts/InterTight-900.woff2")}) format('woff2')}
@font-face{font-family:Inter;font-weight:100 900;src:url(${staticFile("fonts/Inter-400.woff2")}) format('woff2')}
`;
const useFonts = () => {
  const [h] = useState(() => delayRender("fonts"));
  useEffect(() => {
    const fams = ["500 20px 'Inter Tight'", "600 20px 'Inter Tight'", "700 20px 'Inter Tight'", "800 20px 'Inter Tight'", "italic 400 20px 'DM Serif Display'", "800 20px Montserrat"];
    Promise.all(fams.map((f) => document.fonts.load(f))).then(() => continueRender(h));
  }, [h]);
};

/* ---------- shared pieces ---------- */
const Scene: React.FC<{ win: readonly [number, number]; children: React.ReactNode; shake?: number }> = ({ win, children, shake = 0 }) => {
  const t = useT();
  const [a, b] = win;
  if (t < a - 0.05 || t > b + 0.45) return null;
  const inP = ease(t, a, a + 0.5);
  const outP = ease(t, b, b + 0.4);
  const y = (1 - inP) * 90 - outP * 110;
  return (
    <AbsoluteFill style={{ opacity: inP * (1 - outP), transform: `translate(${shake}px, ${y}px)` }}>{children}</AbsoluteFill>
  );
};

const Char: React.FC<{ name: string; x: number; bottom: number; h: number; ar: number; enter: number; flip?: boolean; from?: "bottom" | "left" | "right"; ph?: number }> = ({ name, x, bottom, h, ar, enter, flip, from = "bottom", ph = 0 }) => {
  const t = useT();
  const p = pop(t, enter, { damping: 15, stiffness: 120, mass: 0.9 });
  const w = h * ar;
  if (t < enter) return null;
  const off = (1 - p) * (from === "bottom" ? 700 : 0);
  const offX = (1 - p) * (from === "left" ? -700 : from === "right" ? 700 : 0);
  return (
    <Img src={staticFile(name.includes("/") ? name : `char/${name}.svg`)} style={{
      position: "absolute", left: x - w / 2, top: bottom - h, height: h, width: w,
      transform: `translate(${offX}px, ${off + bob(t, 6, 2.2, ph)}px) ${flip ? "scaleX(-1)" : ""}`,
      filter: "drop-shadow(0 26px 44px rgba(120,50,0,.28))",
    }} />
  );
};

const Pill: React.FC<{ t: number; start: number; label: string; sub: string; bg: string; fg: string }> = ({ t, start, label, sub, bg, fg }) => {
  const p = pop(t, start);
  return (
    <div style={{ position: "absolute", left: 72, top: 370, transform: `translateX(${(1 - p) * -120}px)`, opacity: p }}>
      <span style={{ display: "block", font: `600 30px ${DISPLAY}`, color: C.muted, letterSpacing: "-.005em" }}>{label.split(" · ")[0].replace("CARA", "Cara")}</span>
      <span style={{ display: "block", marginTop: 4, font: `800 64px/1 ${DISPLAY}`, letterSpacing: "-.04em", ...(bg === C.tintB ? BLUE_TXT : { background: "linear-gradient(95deg,#FFB547,#E2620C)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }) }}>{(label.split(" · ")[1] || "").toLowerCase().replace(/^./, (c) => c.toUpperCase())}</span>
      {sub ? <div style={{ marginTop: 18, font: `500 32px ${DISPLAY}`, color: C.muted }}>{sub}</div> : null}
    </div>
  );
};

/* ---------- background + header ---------- */
const Background: React.FC = () => {
  const t = useT();
  // orange circle wipe: covers the hook, shrinks away, grows back for the CTA
  const r1 = 1 - ease(t, S.hook[1] - 0.05, S.hook[1] + 0.5);
  const r2 = ease(t, S.cta[0] - 0.1, S.cta[0] + 0.55);
  const r = Math.max(r1, r2) * 160;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(55% 32% at 100% 0%,rgba(243,154,30,.22),rgba(243,154,30,0) 70%),radial-gradient(60% 34% at 0% 100%,rgba(31,127,196,.18),rgba(31,127,196,0) 70%),linear-gradient(180deg,#FDFBF7,#F6F1E8)" }}>
      <AbsoluteFill style={{ clipPath: `circle(${r}% at 50% 45%)`, overflow: "hidden" }}>
        <Img src={staticFile("v3/bg-halaman.svg")} style={{ position: "absolute", inset: -80, width: 1240, height: 2080, objectFit: "cover", filter: "blur(30px) saturate(1.2)", transform: `scale(${1.08 - 0.04 * Math.min(1, t / 8)})` }} />
        <AbsoluteFill style={{ background: "radial-gradient(70% 40% at 10% 0%,rgba(255,200,120,.75),rgba(255,200,120,0) 70%),linear-gradient(180deg,rgba(244,150,28,.95) 0%,rgba(243,146,24,.84) 45%,rgba(236,112,10,.62) 100%)" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Header: React.FC = () => {
  const t = useT();
  const onColor = t < S.hook[1] + 0.2 || t > S.cta[0] + 0.2;
  const fg = onColor ? "#fff" : C.ink;
  return (
    <>
      <div style={{ position: "absolute", left: 72, top: 278, font: `700 32px ${DISPLAY}`, letterSpacing: "-.01em", color: onColor ? "#fff" : C.orangeD }}>Bahas Soal <span style={{ opacity: 0.7 }}>#2</span></div>
      <div style={{ position: "absolute", right: 72, top: 264, display: "flex", alignItems: "center", gap: 12 }}>
        <Img src={staticFile(onColor ? "v3/logo-white.png" : "v3/logo-blue-orange.png")} style={{ height: 46 }} />
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Montserrat", fontWeight: 800, lineHeight: 0.92 }}>
          <span style={{ fontSize: 24, color: onColor ? fg : C.orange }}>PRESTAMA</span>
          <span style={{ fontSize: 19.4, letterSpacing: ".035em", color: onColor ? fg : C.blue }}>EDUCATION</span>
        </div>
      </div>
    </>
  );
};

/* ---------- subtitles (karaoke, word-timed) ---------- */
type Chunk = { words: Word[]; s: number; e: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: Word[] = [];
  WORDS.forEach((w, i) => {
    cur.push(w);
    const next = WORDS[i + 1];
    const brk = /[,.!?:]$/.test(w.w) || cur.length >= 4 || !next || next.line !== w.line;
    if (brk) { out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e }); cur = []; }
  });
  return out;
})();
const Subtitles: React.FC = () => {
  const t = useT();
  // captions only during the explanation (light background); none on the orange title and CTA
  if (t < S.soal[0] + 0.1 || t >= S.cta[0]) return null;
  const idx = CHUNKS.findIndex((c, i) => t >= c.s - 0.08 && t < (CHUNKS[i + 1] ? Math.min(CHUNKS[i + 1].s - 0.08, c.e + 0.6) : c.e + 0.6));
  if (idx < 0) return null;
  const ch = CHUNKS[idx];
  // Apple-style reveal: each word sharpens out of a blur as it is spoken; the whole line blurs away at the end.
  const next = CHUNKS[idx + 1];
  const endAt = next ? Math.min(next.s - 0.08, ch.e + 0.6) : ch.e + 0.6;
  const out = ease(t, endAt - 0.18, endAt);
  return (
    <div style={{ position: "absolute", left: 110, right: 150, top: 1495, display: "flex", justifyContent: "center" }}>
      <div style={{
        display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "2px 13px", maxWidth: 820,
        opacity: 1 - out, filter: `blur(${out * 10}px)`,
      }}>
        {ch.words.map((w, i) => {
          const p = ease(t, w.s - 0.06, w.s + 0.3);
          return (
            <span key={i} style={{
              font: `800 52px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: C.blueV2,
              opacity: p, filter: `blur(${(1 - p) * 14}px)`, transform: `translateY(${(1 - p) * 10}px) scale(${0.96 + 0.04 * p})`,
              textShadow: "0 0 14px rgba(255,255,255,.55)",
            }}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
};


/* ---------- content ---------- */
const SENT = [
  "Setiap pagi, Dika menyiram tanaman cabai di halaman rumahnya.",
  "Ia juga memberi pupuk setiap dua minggu sekali.",
  "Saat ada daun yang menguning, Dika segera memotongnya.",
  "Berkat ketekunannya, tanaman cabai Dika tumbuh subur dan berbuah lebat.",
];
const OPTS = [
  "Dika menyiram tanaman cabai setiap pagi.",
  "Dika memberi pupuk setiap dua minggu sekali.",
  "Ketekunan Dika membuat tanaman cabainya tumbuh subur.",
  "Daun cabai yang menguning harus segera dipotong.",
];
const Badge: React.FC<{ L: string; on?: boolean }> = ({ L, on }) => (
  <b style={{ flex: "0 0 54px", display: "grid", placeItems: "center", width: 54, height: 54, borderRadius: "50%", background: on ? "#fff" : "#F2EEE6", color: on ? C.blueV2 : C.muted, font: `700 26px ${DISPLAY}` }}>{L}</b>
);
const Check: React.FC<{ s?: number; bg?: string; fg?: string }> = ({ s = 40, bg = C.blueV, fg = "#fff" }) => (
  <svg width={s} height={s} viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill={bg} /><path d="M12 21 L18 27 L29 14" stroke={fg} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/* Medium close-up for the hook: Zahra behind a desk (char/render-v7-hook02.tsx), full width, rises in from the bottom. */
const HookDesk: React.FC<{ t: number; enter: number }> = ({ t, enter }) => {
  if (t < enter) return null;
  const p = pop(t, enter, { damping: 15, stiffness: 120, mass: 0.9 });
  return (
    <Img src={staticFile("v7/hook02-fg.svg")} style={{
      position: "absolute", left: 0, top: 1110, width: 1080, height: 810,
      transform: `translateY(${(1 - p) * 520 + bob(t, 4, 2.2)}px)`,
      filter: "drop-shadow(0 -6px 40px rgba(120,50,0,.20))",
    }} />
  );
};

/* ---------- scene 1: hook (myth, not tied to the A–D options) ---------- */
const Hook: React.FC = () => {
  const t = useT();
  const tStamp = at("l1", "Belum");
  const shakeP = t > tStamp && t < tStamp + 0.45 ? Math.sin((t - tStamp) * 70) * 18 * (1 - (t - tStamp) / 0.45) : 0;
  const q = ["Gagasan", "utama", "pasti", "ada", "di", "kalimat", "pertama."];
  const yakin = pop(t, at("l1", "Yakin"), { damping: 9, stiffness: 220, mass: 0.6 });
  const stamp = pop(t, tStamp, { damping: 10, stiffness: 260, mass: 0.6 });
  const strike = ease(t, tStamp, tStamp + 0.4);
  return (
    <Scene win={S.hook} shake={shakeP}>
      {/* 19 Nov: set kamar parsial (rak, jendela) di paling belakang + medium close-up Zahra di balik meja, supaya hook tidak kosong */}
      <Img src={staticFile("v7/hook02-set.svg")} style={{ position: "absolute", left: 0, top: -15, width: 1080, height: 1950, filter: "blur(9px)", opacity: 0.75 * ease(t, 0.2, 1.0), transform: `scale(${1.04 - 0.03 * Math.min(1, t / 6)})`, transformOrigin: "50% 70%" }} />
      <div style={{ position: "absolute", left: 72, top: 370, font: `600 34px ${DISPLAY}`, color: "#fff", opacity: ease(t, 0.1, 0.6) * 0.9 }}>TKA SD · Bahasa Indonesia · Gagasan utama</div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 450, textAlign: "center", font: `700 104px/1.04 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>
        {q.map((w, i) => {
          const p = pop(t, at("l1", w), { damping: 12, stiffness: 200, mass: 0.6 });
          const key = w === "pasti";
          return (
            <span key={i} style={{ position: "relative", display: "inline-block", margin: "0 12px", opacity: p, transform: `translateY(${(1 - p) * 50}px) scale(${0.7 + 0.3 * p})`, ...(key ? BLUE_TXT : {}) }}>
              {w}
              {key ? <span style={{ position: "absolute", left: -6, right: -6, top: "55%", height: 12, borderRadius: 6, background: C.red, transform: `scaleX(${strike})`, transformOrigin: "left" }} /> : null}
            </span>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center", font: `800 160px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: "#fff", opacity: yakin, transform: `scale(${0.6 + 0.4 * yakin})`, filter: `blur(${(1 - yakin) * 12}px)` }}>Yakin?</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1010, display: "flex", justifyContent: "center" }}>
        <div style={{ font: `800 112px/1 ${DISPLAY}`, letterSpacing: "-.045em", ...BLUE_TXT, opacity: stamp, transform: `scale(${1.6 - 0.6 * stamp})`, filter: `blur(${(1 - stamp) * 10}px)` }}>Belum tentu.</div>
      </div>
      <HookDesk t={t} enter={0.9} />
    </Scene>
  );
};

/* ---------- scene 2: soal ---------- */
const Soal: React.FC = () => {
  const t = useT();
  const tOpts = at("l2", "yang");
  const hl = ease(t, at("l2", "Gagasan"), at("l2", "Gagasan") + 0.4);
  return (
    <Scene win={S.soal}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 400, borderRadius: 40, padding: "46px 48px", ...GLASS }}>
        <div style={{ font: `600 28px ${DISPLAY}`, color: C.muted, marginBottom: 18 }}>Baca paragraf ini</div>
        <p style={{ margin: "0 0 26px", font: `500 34px/1.5 ${DISPLAY}`, letterSpacing: "-.01em", color: C.ink }}>{SENT.join(" ")}</p>
        <p style={{ margin: 0, font: `700 38px/1.3 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}>
          <span style={{ backgroundImage: "linear-gradient(transparent 58%, rgba(243,154,30,.45) 58%)", backgroundRepeat: "no-repeat", backgroundSize: `${hl * 100}% 100%` }}>Gagasan utama</span> paragraf tersebut adalah …
        </p>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 930, display: "flex", flexDirection: "column", gap: 12 }}>
        {OPTS.map((o, i) => {
          const p = pop(t, tOpts + 0.12 * i);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 22px", borderRadius: 24, ...GLASS, font: `600 29px/1.3 ${DISPLAY}`, letterSpacing: "-.01em", opacity: p, transform: `translateX(${(1 - p) * -60}px)` }}>
              <Badge L={"ABCD"[i]} />{o}
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

/* ---------- scene 3: cara 1 · lihat polanya (illustrated panels) ---------- */
const PANEL_AR = 1400 / 1170;
const PANELS = [
  { src: "ep02v7/panel-siram.svg", cap: "Menyiram setiap pagi" },
  { src: "ep02v7/panel-pupuk.svg", cap: "Memberi pupuk" },
  { src: "ep02v7/panel-potong.svg", cap: "Memotong daun kuning" },
  { src: "ep02v7/panel-subur.svg", cap: "Tumbuh subur, berbuah lebat" },
];
const Box: React.FC<{ label: string; main?: boolean; on: number }> = ({ label, main, on }) => (
  <div style={{
    flex: main ? "0 0 280px" : "0 0 140px", height: 130, borderRadius: 20, display: "grid", placeItems: "center", textAlign: "center",
    background: main ? `linear-gradient(150deg, rgba(30,120,204,${0.3 + 0.7 * on}), rgba(18,89,166,${0.3 + 0.7 * on}))` : "rgba(255,255,255,.9)", color: main && on > 0.5 ? "#fff" : C.ink,
    border: main ? "none" : "1.5px solid rgba(29,29,31,.12)", font: `700 ${main ? 30 : 24}px/1.15 ${DISPLAY}`, letterSpacing: "-.01em", padding: "0 12px",
  }}>{label}</div>
);
const Visual: React.FC = () => {
  const t = useT();
  const tK = [at("l3", "Kalimat", 1), at("l3", "Kalimat", 2), at("l3", "Kalimat", 3), at("l3", "Kalimat", 4)];
  const tRin = at("l3", "Ketiganya");
  const tContoh = at("l3", "contoh");
  const tMain = at("l3", "Itulah");
  const tDiag = at("l3", "Paragraf") - 0.2;
  const tInd = at("l3", "induktif");
  const tDed0 = at("l3", "Kalau");
  const tDed = at("l3", "deduktif");
  const zoom = ease(t, tMain, tMain + 0.6);
  const gridOut = ease(t, tDiag, tDiag + 0.4);
  const diag = ease(t, tDiag + 0.2, tDiag + 0.7);
  const rin = ease(t, tRin, tRin + 0.4);
  const contoh = pop(t, tContoh);
  const indOn = pop(t, tInd);
  const ded = ease(t, tDed0, tDed0 + 0.5);
  const dedOn = pop(t, tDed);
  const W = 458, H = W / PANEL_AR, G = 20, TOP = 500;
  return (
    <Scene win={S.visual}>
      <Pill t={t} start={S.visual[0] + 0.15} label="CARA 1 · LIHAT POLANYA" sub="" bg={C.tintB} fg={C.blueD} />
      {/* panel grid */}
      <div style={{ position: "absolute", left: 72, top: TOP, width: 936, height: 2 * (H + 66) + G, opacity: 1 - gridOut }}>
        {PANELS.map((pn, i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const p = pop(t, tK[i] - 0.1);
          const isMain = i === 3;
          const tag = pop(t, tK[i] + 0.25);
          const x0 = col * (W + G), y0 = row * (H + 66 + G);
          // the conclusion panel grows to the full grid width
          const z = isMain ? zoom : 0;
          const w = W + (936 - W) * z, h = w / PANEL_AR;
          const x = x0 + (0 - x0) * z, y = y0 + (0 - y0) * z;
          const dim = !isMain && zoom > 0 ? 1 - zoom : 1;
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, width: w, zIndex: isMain ? 2 : 1, opacity: p * dim, transform: `scale(${0.85 + 0.15 * p})` }}>
              <div style={{ position: "relative", borderRadius: 30, overflow: "hidden", height: h, boxShadow: isMain && tag > 0.5 ? `0 0 0 ${4 * tag}px ${C.blueV}, 0 30px 60px -20px rgba(18,89,166,.45)` : rin > 0.5 ? "0 0 0 3px rgba(243,154,30,.9), 0 24px 44px -26px rgba(120,60,0,.35)" : "0 24px 44px -26px rgba(29,29,31,.35)" }}>
                <Img src={staticFile(pn.src)} style={{ width: "100%", height: "100%", display: "block" }} />
                <span style={{ position: "absolute", left: 14, top: 14, display: "grid", placeItems: "center", width: 48, height: 48, borderRadius: "50%", background: "#fff", color: isMain ? C.blue : C.orangeD, font: `800 24px ${DISPLAY}` }}>{i + 1}</span>
                <span style={{ position: "absolute", right: 14, top: 14, padding: "8px 14px", borderRadius: 12, background: isMain ? "linear-gradient(150deg,#1E78CC,#1259A6)" : "linear-gradient(150deg,#FFB547,#E2620C)", color: "#fff", font: `800 18px ${DISPLAY}`, letterSpacing: ".08em", opacity: tag, transform: `scale(${0.6 + 0.4 * tag})` }}>{isMain ? (z > 0.5 ? "GAGASAN UTAMA" : "KESIMPULAN") : "RINCIAN"}</span>
              </div>
              <div style={{ marginTop: 10, font: `700 ${26 + 10 * z}px/1.2 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink, textAlign: "center" }}>{pn.cap}</div>
            </div>
          );
        })}
      </div>
      {/* "rincian = contoh kegiatan" note */}
      <div style={{ position: "absolute", left: 0, right: 0, top: TOP + 2 * (H + 66) + G + 10, display: "flex", justifyContent: "center", opacity: contoh * (1 - zoom) * (1 - gridOut) }}>
        <div style={{ font: `600 30px ${DISPLAY}`, color: C.muted }}>Rincian = <span style={{ color: C.orangeD, fontWeight: 800 }}>contoh kegiatan Dika</span></div>
      </div>
      {/* induktif vs deduktif */}
      <div style={{ position: "absolute", left: 72, right: 72, top: 520, opacity: diag, transform: `translateY(${(1 - diag) * 40}px)` }}>
        <div style={{ padding: "30px 30px 34px", borderRadius: 34, ...GLASS, boxShadow: indOn > 0.5 ? `0 0 0 3px ${C.blueV}, 0 30px 60px -30px rgba(18,89,166,.4)` : GLASS.boxShadow }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <span style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.035em", ...BLUE_TXT }}>Induktif</span>
            <span style={{ font: `700 24px ${DISPLAY}`, color: C.orangeD, opacity: indOn }}>← paragraf Dika</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Box label="Rincian" on={0} /><Box label="Rincian" on={0} /><Box label="Rincian" on={0} />
            <span style={{ font: `700 44px ${DISPLAY}`, color: C.blue }}>→</span>
            <Box label="Gagasan utama di akhir" main on={indOn} />
          </div>
          <div style={{ marginTop: 18, font: `500 30px/1.35 ${DISPLAY}`, color: C.muted }}>Rincian dulu, gagasan utama di akhir.</div>
        </div>
        <div style={{ marginTop: 34, padding: "30px 30px 34px", borderRadius: 34, ...GLASS, boxShadow: dedOn > 0.5 ? `0 0 0 3px ${C.blueV}, 0 30px 60px -30px rgba(18,89,166,.4)` : GLASS.boxShadow, opacity: ded, transform: `translateY(${(1 - ded) * 30}px)` }}>
          <div style={{ font: `800 52px ${DISPLAY}`, letterSpacing: "-.035em", ...BLUE_TXT, marginBottom: 20 }}>Deduktif</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Box label="Gagasan utama di awal" main on={dedOn} />
            <span style={{ font: `700 44px ${DISPLAY}`, color: C.blue }}>→</span>
            <Box label="Rincian" on={0} /><Box label="Rincian" on={0} /><Box label="Rincian" on={0} />
          </div>
          <div style={{ marginTop: 18, font: `500 30px/1.35 ${DISPLAY}`, color: C.muted }}>Gagasan utama dulu, baru rinciannya.</div>
        </div>
      </div>
    </Scene>
  );
};

/* ---------- scene 4: cara 2 · kasih judul (story-book cover) ---------- */
const TITLE = "Rajin Merawat, Cabai Tumbuh Subur";
const Praktik: React.FC = () => {
  const t = useT();
  const tType0 = at("l4", "rajin");
  const tType1 = at("l4", "subur") + 0.35;
  const typed = Math.round(ease(t, tType0, tType1) * TITLE.length);
  const caret = Math.floor(t * 2.2) % 2 === 0;
  const tAll = at("l4", "semua");
  const book = pop(t, at("l4", "Coba"));
  const cP = pop(t, at("l4", "sama"));
  const CW = 640, CH = CW / PANEL_AR;
  return (
    <Scene win={S.praktik}>
      <Pill t={t} start={S.praktik[0] + 0.15} label="CARA 2 · KASIH JUDUL" sub="" bg={C.tintO} fg="#9A5400" />
      {/* book */}
      <div style={{ position: "absolute", left: (1080 - CW) / 2, top: 480, width: CW, opacity: book, transform: `translateY(${(1 - book) * 80}px)` }}>
        <div style={{ position: "absolute", left: -22, top: 10, bottom: -10, width: 30, borderRadius: "14px 0 0 14px", background: "linear-gradient(180deg,#1E78CC,#0F4E86)" }} />
        <div style={{ position: "relative", borderRadius: "8px 22px 22px 8px", overflow: "hidden", height: CH, boxShadow: "0 40px 80px -30px rgba(18,60,120,.45)" }}>
          <Img src={staticFile("ep02v7/panel-subur.svg")} style={{ width: "100%", height: "100%", display: "block" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, padding: "22px 26px 26px", background: "rgba(255,255,255,.72)", backdropFilter: "blur(18px)", minHeight: 160 }}>
            <div style={{ font: `600 22px ${DISPLAY}`, color: C.muted, marginBottom: 6 }}>Judul</div>
            <div style={{ font: `800 44px/1.1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink }}>
              {TITLE.slice(0, typed)}<span style={{ display: "inline-block", width: 4, height: 44, marginLeft: 4, verticalAlign: "-6px", background: C.orange, opacity: caret && typed < TITLE.length ? 1 : 0 }} />
            </div>
          </div>
        </div>
      </div>
      {/* every panel is covered by the title */}
      <div style={{ position: "absolute", left: 72, right: 72, top: 1040, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {PANELS.map((pn, i) => {
          const c = pop(t, tAll + i * 0.18);
          return (
            <div key={i} style={{ position: "relative", opacity: 0.35 + 0.65 * c }}>
              <div style={{ borderRadius: 18, overflow: "hidden", boxShadow: c > 0.5 ? `0 0 0 3px ${C.blueV}` : "0 14px 30px -18px rgba(29,29,31,.4)", aspectRatio: `${PANEL_AR}` }}>
                <Img src={staticFile(pn.src)} style={{ width: "100%", height: "100%", display: "block" }} />
              </div>
              <span style={{ position: "absolute", right: -8, top: -12, transform: `scale(${c})` }}><Check s={44} /></span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1250, display: "flex", alignItems: "center", gap: 18, opacity: cP, transform: `translateY(${(1 - cP) * 60}px)` }}>
        <div style={{ font: `800 64px/1 ${DISPLAY}`, ...BLUE_TXT }}>=</div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 16, padding: "16px 22px", borderRadius: 24, background: "linear-gradient(150deg,#1E78CC,#1259A6)", font: `700 28px/1.3 ${DISPLAY}`, letterSpacing: "-.01em", color: "#fff" }}>
          <Badge L="C" on />{OPTS[2]}
        </div>
      </div>
    </Scene>
  );
};

/* ---------- scene 5: jawaban ---------- */
const Confetti: React.FC<{ t: number; start: number; x: number; y: number }> = ({ t, start, x, y }) => {
  if (t < start || t > start + 1.6) return null;
  const k = t - start;
  const cols = [C.orange, C.blue, "#2EB872", "#E9524A", "#FFC266"];
  return (
    <>
      {Array.from({ length: 26 }).map((_, i) => {
        const a = (i / 26) * Math.PI * 2 + (i % 3) * 0.2;
        const v = 520 + (i % 5) * 90;
        const px = x + Math.cos(a) * v * k;
        const py = y + Math.sin(a) * v * k + 900 * k * k;
        return <div key={i} style={{ position: "absolute", left: px, top: py, width: 18, height: 26, borderRadius: 4, background: cols[i % 5], transform: `rotate(${k * 720 + i * 30}deg)`, opacity: 1 - k / 1.6 }} />;
      })}
    </>
  );
};
const Jawab: React.FC = () => {
  const t = useT();
  const tJadi = at("l5", "Jadi");
  const tC = at("l5", "C");
  const tTrik = at("l5", "Triknya");
  const cOn = pop(t, tC, { damping: 9, stiffness: 220, mass: 0.6 });
  const quote = pop(t, tC + 0.25);
  const trik = pop(t, tTrik);
  const hl1 = ease(t, at("l5", "cari"), at("l5", "cari") + 0.5);
  const hl2 = ease(t, at("l5", "Gagasan"), at("l5", "Gagasan") + 0.5);
  return (
    <Scene win={S.jawab}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 400, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
        {"ABCD".split("").map((L, i) => {
          const p = pop(t, tJadi + i * 0.08);
          const isC = L === "C";
          return (
            <div key={L} style={{
              display: "grid", placeItems: "center", height: 150, borderRadius: 28, font: `700 64px ${DISPLAY}`,
              ...GLASS, background: isC && cOn > 0.02 ? `linear-gradient(150deg, rgba(30,120,204,${cOn}), rgba(18,89,166,${cOn}))` : GLASS.background, color: isC && cOn > 0.5 ? "#fff" : C.ink,
              opacity: p * (isC ? 1 : 1 - 0.55 * cOn), transform: `scale(${(0.6 + 0.4 * p) * (isC ? 1 + 0.14 * cOn : 1)})`,
              boxShadow: isC ? `0 30px 60px -20px rgba(18,89,166,${0.5 * cOn})` : GLASS.boxShadow,
            }}>{L}</div>
          );
        })}
      </div>
      <Confetti t={t} start={tC} x={660} y={475} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 600, textAlign: "center", font: `800 54px/1.16 ${DISPLAY}`, letterSpacing: "-.035em", ...BLUE_TXT, opacity: quote, transform: `translateY(${(1 - quote) * 40}px)` }}>
        "Ketekunan Dika membuat tanaman cabainya tumbuh subur."
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 890, borderRadius: 40, padding: "44px 46px", ...GLASS, opacity: trik, transform: `translateY(${(1 - trik) * 120}px)` }}>
        <div style={{ font: `700 30px ${DISPLAY}`, color: C.orangeD, marginBottom: 18 }}>Trik cepat</div>
        <div style={{ font: `700 46px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink }}>
          <span style={{ backgroundImage: "linear-gradient(transparent 60%, rgba(243,154,30,.5) 60%)", backgroundRepeat: "no-repeat", backgroundSize: `${hl1 * 100}% 100%` }}>Cari kalimat yang merangkum<br />kalimat lainnya.</span><br />
          <span style={{ color: C.blueV2, backgroundImage: "linear-gradient(transparent 60%, rgba(243,154,30,.5) 60%)", backgroundRepeat: "no-repeat", backgroundSize: `${hl2 * 100}% 100%` }}>Gagasan utama bisa di awal,<br />bisa juga di akhir.</span>
        </div>
      </div>
    </Scene>
  );
};

/* ---------- scene 6: CTA ---------- */
const Cta: React.FC = () => {
  const t = useT();
  const head = ["Jawabanmu", "tadi", "bener", "nggak?"];
  const tFollow = at("l6", "Follow");
  const btn = pop(t, tFollow - 0.15);
  const tTap = tFollow + 0.4;
  const press = t > tTap && t < tTap + 0.18 ? 0.9 : 1;
  const followed = t >= tTap + 0.12;
  const flip = pop(t, tTap + 0.12, { damping: 12, stiffness: 240, mass: 0.5 });
  const tBiar = at("l6", "biar");
  const biar = pop(t, tBiar);

  return (
    <Scene win={S.cta}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 520, textAlign: "center", font: `700 110px/1.02 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>
        {head.map((w, i) => {
          const p = pop(t, at("l6", w));
          return <span key={w} style={{ display: "inline-block", margin: "0 14px", opacity: p, transform: `translateY(${(1 - p) * 60}px) scale(${0.7 + 0.3 * p})` }}>{w}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", opacity: btn, transform: `scale(${(0.5 + 0.5 * btn) * press})` }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 18, padding: "26px 54px", borderRadius: 999, font: `700 54px ${DISPLAY}`, letterSpacing: "-.02em",
          background: followed ? "linear-gradient(150deg,#1E78CC,#1259A6)" : "#fff", color: followed ? "#fff" : C.blueV2, boxShadow: "0 24px 50px -16px rgba(120,60,0,.4)",
        }}>
          {followed ? (
            <svg width="46" height="46" viewBox="0 0 46 46" style={{ transform: `scale(${flip})` }}><circle cx="23" cy="23" r="21" fill="#fff" /><path d="M13 24 L20 31 L33 16" stroke={C.blue} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          ) : (
            <svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill={C.blue} /><path d="M23 13 V33 M13 23 H33" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>
          )}
          {followed ? "Following" : "Follow"}
        </div>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 950, textAlign: "center", font: `600 46px/1.25 ${DISPLAY}`, color: "#fff", opacity: biar, transform: `translateY(${(1 - biar) * 30}px)` }}>
        biar nggak ketinggalan materi lain
      </div>
      <Char name="v7/fg-dinda-lambai.svg" x={360} bottom={1932} h={820} ar={760 / 860} enter={S.cta[0] + 0.5} />
      <Char name="v7/fg-salma-buku.svg" x={770} bottom={1932} h={700} ar={680 / 820} enter={S.cta[0] + 0.75} ph={1.3} />
    </Scene>
  );
};


/* ---------- sound design ---------- */
const SFX: { at: number; src: string; vol: number }[] = [
  { at: at("l1", "Gagasan"), src: "pop", vol: 0.35 },
  { at: at("l1", "Yakin"), src: "pop", vol: 0.4 },
  { at: at("l1", "Belum"), src: "thump", vol: 0.7 },
  { at: S.soal[0], src: "whoosh", vol: 0.35 },
  { at: at("l2", "yang"), src: "pop", vol: 0.3 },
  { at: S.visual[0], src: "whoosh", vol: 0.35 },
  { at: at("l3", "Kalimat", 1), src: "pop", vol: 0.3 },
  { at: at("l3", "Kalimat", 2), src: "pop", vol: 0.3 },
  { at: at("l3", "Kalimat", 3), src: "pop", vol: 0.3 },
  { at: at("l3", "Itulah"), src: "ding", vol: 0.3 },
  { at: at("l3", "induktif"), src: "pop", vol: 0.3 },
  { at: at("l3", "deduktif"), src: "pop", vol: 0.3 },
  { at: S.praktik[0], src: "whoosh", vol: 0.35 },
  { at: at("l4", "semua"), src: "pop", vol: 0.3 },
  { at: at("l4", "sama"), src: "ding", vol: 0.25 },
  { at: S.jawab[0], src: "whoosh", vol: 0.35 },
  { at: at("l5", "C"), src: "ding", vol: 0.45 },
  { at: S.cta[0], src: "whoosh", vol: 0.35 },
  { at: at("l6", "Follow") + 0.4, src: "pop", vol: 0.45 },
  { at: at("l6", "Follow") + 0.55, src: "ding", vol: 0.25 },
];

/** Music bed: ducked to ~-32 LUFS under the voice, ~-26 LUFS in the gaps, faded at both ends. */
const MUSIC_UP = 0.32, MUSIC_DUCK = 0.16;
const musicVolume = (f: number) => {
  const t = f / FPS;
  let duck = 0;
  for (const s of timing.segments) {
    const d = Math.min(t - (s.start - 0.25), s.end + 0.35 - t) / 0.25;
    duck = Math.max(duck, Math.min(1, Math.max(0, d)));
  }
  const fadeIn = Math.min(1, t / 0.4);
  const fadeOut = Math.min(1, Math.max(0, (timing.total - t) / 1.5));
  return (MUSIC_UP - (MUSIC_UP - MUSIC_DUCK) * duck) * fadeIn * fadeOut;
};


export const BahasSoal02v2: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ fontFamily: DISPLAY, overflow: "hidden" }}>
      <style>{FONT_CSS}</style>
      <Background />
      <Hook />
      <Soal />
      <Visual />
      <Praktik />
      <Jawab />
      <Cta />
      <Header />
      <Subtitles />
      <Audio src={staticFile("vo02.wav")} />
      <Audio src={staticFile("music_long.mp3")} volume={musicVolume} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s.at * FPS))} durationInFrames={30}>
          <Audio src={staticFile(`sfx/${s.src}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
