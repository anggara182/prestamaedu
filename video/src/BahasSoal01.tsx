// BAHAS SOAL #1 — Reels 1080x1920. Every visual beat is keyed to a word in the VO (src/timing.json).
import React, { useEffect, useState } from "react";
import {
  AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, interpolate, spring, staticFile,
  useCurrentFrame, Easing,
} from "remotion";
import timing from "./timing.json";

export const FPS = 30;
const C = {
  orange: "#F39A1E", orangeD: "#C96F00", blue: "#1F7FC4", blueD: "#0F4E86", ink: "#1D1D1F", muted: "#6B6F76",
  cream: "#FBF8F3", tintB: "#E3F0FA", tintO: "#FDEBD3", red: "#B3261E", line: "#E9E2D6",
};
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
    <Img src={staticFile(`char/${name}.svg`)} style={{
      position: "absolute", left: x - w / 2, top: bottom - h, height: h, width: w,
      transform: `translate(${offX}px, ${off + bob(t, 6, 2.2, ph)}px) ${flip ? "scaleX(-1)" : ""}`,
      filter: "drop-shadow(0 20px 28px rgba(40,20,0,.14))",
    }} />
  );
};

const Pill: React.FC<{ t: number; start: number; label: string; sub: string; bg: string; fg: string }> = ({ t, start, label, sub, bg, fg }) => {
  const p = pop(t, start);
  return (
    <div style={{ position: "absolute", left: 72, top: 370, transform: `translateX(${(1 - p) * -120}px)`, opacity: p }}>
      <span style={{ display: "inline-block", padding: "18px 30px", borderRadius: 999, background: bg, color: fg, font: `700 30px ${DISPLAY}`, letterSpacing: ".04em" }}>{label}</span>
      <div style={{ marginTop: 18, font: `500 32px ${DISPLAY}`, color: C.muted }}>{sub}</div>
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
    <AbsoluteFill style={{ background: "radial-gradient(120% 70% at 50% 0%, #FFFFFF 0%, #FBF8F3 55%, #F5EEE3 100%)" }}>
      <AbsoluteFill style={{
        background: "radial-gradient(120% 80% at 80% 5%,#F8B04A 0%,#F39A1E 55%,#E8860C 100%)",
        clipPath: `circle(${r}% at 50% 45%)`,
      }} />
    </AbsoluteFill>
  );
};

const Header: React.FC = () => {
  const t = useT();
  const onColor = t < S.hook[1] + 0.2 || t > S.cta[0] + 0.2;
  const fg = onColor ? "#fff" : C.ink;
  return (
    <>
      <div style={{ position: "absolute", left: 72, top: 270, padding: "16px 26px", borderRadius: 999, background: onColor ? "#fff" : C.orange, color: onColor ? C.orangeD : "#fff", font: `700 30px ${DISPLAY}`, letterSpacing: ".02em" }}>BAHAS SOAL #1</div>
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
const SUB_HIDE_FROM = at("l6", "Prestama");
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

/* ---------- scene 1: hook ---------- */
const Hook: React.FC = () => {
  const t = useT();
  const tStamp = at("l1", "salah");
  const shakeP = t > tStamp && t < tStamp + 0.45 ? Math.sin((t - tStamp) * 70) * 18 * (1 - (t - tStamp) / 0.45) : 0;
  const tok = (txt: string, start: number) => {
    const p = pop(t, start, { damping: 11, stiffness: 200, mass: 0.6 });
    return <span style={{ display: "inline-block", transform: `scale(${2.2 - 1.2 * p})`, opacity: p, margin: "0 10px" }}>{txt}</span>;
  };
  const wrongP = pop(t, at("l1", "dua", 2));
  const strike = ease(t, at("l1", "Padahal"), at("l1", "Padahal") + 0.45);
  const stamp = pop(t, tStamp, { damping: 10, stiffness: 260, mass: 0.6 });
  return (
    <Scene win={S.hook} shake={shakeP}>
      <div style={{ position: "absolute", left: 72, top: 370, font: `600 34px ${DISPLAY}`, color: "#fff", opacity: ease(t, 0.1, 0.6) * 0.9 }}>TKA SD · Matematika · Pecahan</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", font: `700 190px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: "#fff" }}>
        {tok("2½", at("l1", "Dua"))}{tok("−", at("l1", "dikurangi"))}{tok("¾", at("l1", "tiga"))}{tok("= ?", at("l1", "kilo", 2))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 730, display: "flex", justifyContent: "center", opacity: wrongP, transform: `translateY(${(1 - wrongP) * 60}px) rotate(${(1 - wrongP) * -6}deg)` }}>
        <div style={{ position: "relative", font: `700 150px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "rgba(255,255,255,.85)" }}>
          2¼ kg
          <div style={{ position: "absolute", left: -10, top: "52%", height: 14, width: `${strike * 105}%`, background: C.red, borderRadius: 7 }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 905, display: "flex", justifyContent: "center" }}>
        <div style={{
          padding: "14px 34px", border: `9px solid ${C.red}`, borderRadius: 20, background: "rgba(255,255,255,.95)",
          color: C.red, font: "800 70px/1 Montserrat", opacity: stamp, transform: `scale(${2.4 - 1.4 * stamp}) rotate(-8deg)`,
        }}>SALAH</div>
      </div>
      <Char name="sd-girl-think-med" x={540} bottom={1932} h={988} ar={660 / 760} enter={0.9} />
    </Scene>
  );
};

/* ---------- scene 2: soal ---------- */
const Mark: React.FC<{ t: number; start: number; children: React.ReactNode }> = ({ t, start, children }) => {
  const p = ease(t, start, start + 0.35);
  return (
    <span style={{
      backgroundImage: `linear-gradient(transparent 58%, rgba(243,154,30,.45) 58%)`, backgroundRepeat: "no-repeat",
      backgroundSize: `${p * 100}% 100%`, fontWeight: 700, color: p > 0.5 ? C.ink : "inherit",
    }}>{children}</span>
  );
};
const Soal: React.FC = () => {
  const t = useT();
  const opts = ["1½ kg", "1¾ kg", "2¼ kg", "1¼ kg"];
  const t0 = at("l2", "Sisanya");
  return (
    <Scene win={S.soal}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 400, background: "#fff", borderRadius: 40, padding: "60px 56px", boxShadow: "0 24px 60px rgba(29,29,31,.08)" }}>
        <div style={{ font: `700 28px ${DISPLAY}`, letterSpacing: ".07em", color: C.orangeD, marginBottom: 26 }}>SOAL</div>
        <p style={{ margin: 0, font: `500 58px/1.38 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}>
          Ibu membeli <Mark t={t} start={at("l2", "dua")}>2½ kg</Mark> gula, lalu memakai <Mark t={t} start={at("l2", "tiga")}>¾ kg</Mark> untuk membuat kue. <Mark t={t} start={t0}>Berapa sisa gula Ibu?</Mark>
        </p>
      </div>
      <div style={{ position: "absolute", left: 72, right: 120, top: 1040, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
        {opts.map((o, i) => {
          const p = pop(t, t0 + 0.12 * i);
          return (
            <div key={o} style={{
              display: "flex", alignItems: "center", gap: 22, padding: "28px 30px", borderRadius: 26, background: "#fff", border: `2px solid ${C.line}`,
              font: `700 52px ${DISPLAY}`, letterSpacing: "-.02em", opacity: p, transform: `scale(${0.6 + 0.4 * p})`,
            }}>
              <b style={{ display: "grid", placeItems: "center", width: 66, height: 66, borderRadius: "50%", background: C.tintB, color: C.blue, font: `700 30px ${DISPLAY}` }}>{"ABCD"[i]}</b>{o}
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

/* ---------- scene 3: cara visual (fraction bars) ---------- */
const Visual: React.FC = () => {
  const t = useT();
  const tGrow = at("l3", "Ubah");
  const tSplit1 = at("l3", "Satu");
  const tSplitAll = at("l3", "jadi", 2);
  const tTen = at("l3", "sepuluh");
  const tTake = at("l3", "tiga", 2);
  const tLeft = at("l3", "tujuh");
  const rows = [
    { label: "1 kg", n: 4, w: 760, split: tSplit1 },
    { label: "1 kg", n: 4, w: 760, split: tSplitAll },
    { label: "½ kg", n: 2, w: 372, split: tSplitAll },
  ];
  let idx = 0;
  const eq1 = pop(t, tTen);
  const eq2 = pop(t, at("l3", "Dipakai"));
  const eq3 = pop(t, tLeft);
  return (
    <Scene win={S.visual}>
      <Pill t={t} start={S.visual[0] + 0.15} label="CARA 1 · LIHAT GAMBARNYA" sub="Untuk anak visual" bg={C.tintB} fg={C.blueD} />
      <div style={{ position: "absolute", left: 160, top: 540 }}>
        {rows.map((r, ri) => {
          const grow = ease(t, tGrow + ri * 0.18, tGrow + ri * 0.18 + 0.6);
          const sp = ease(t, r.split, r.split + 0.45);
          return (
            <div key={ri} style={{ marginBottom: 34 }}>
              <div style={{ font: `600 32px ${DISPLAY}`, color: C.muted, marginBottom: 14, opacity: grow }}>{r.label}</div>
              <div style={{ display: "flex", gap: 16 * sp, width: r.w * grow, overflow: sp < 1 ? "hidden" : "visible", borderRadius: 18, height: 130 }}>
                {Array.from({ length: r.n }).map((_, k) => {
                  const n = ++idx;
                  const gone = n >= 8;
                  const fly = gone ? ease(t, tTake + (10 - n) * 0.25, tTake + (10 - n) * 0.25 + 0.6) : 0;
                  const numP = pop(t, tSplitAll + 0.15 + (n - 1) * 0.11);
                  const pulse = !gone && t > tLeft ? 1 + 0.08 * Math.max(0, Math.sin((t - tLeft - n * 0.06) * 9)) * Math.max(0, 1 - (t - tLeft) / 1.2) : 1;
                  return (
                    <div key={k} style={{
                      flex: "0 0 178px", height: 130, borderRadius: 18 * sp, background: C.orange, position: "relative",
                      transform: `translate(${fly * 160}px, ${-fly * 420}px) rotate(${fly * 28}deg) scale(${pulse})`, opacity: 1 - fly,
                      boxShadow: sp > 0.5 ? "inset 0 -10px 0 rgba(0,0,0,.08)" : "none",
                    }}>
                      <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", font: `700 54px ${DISPLAY}`, color: "#fff", opacity: numP, transform: `scale(${numP})` }}>{n}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 160, top: 1180, font: `700 70px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink }}>
        <div style={{ opacity: eq1, transform: `translateY(${(1 - eq1) * 30}px)` }}>2½ kg = <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue }}>10/4</span></div>
        <div style={{ opacity: eq2, transform: `translateY(${(1 - eq2) * 30}px)`, marginTop: 10 }}>10/4 − 3/4 = <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue, display: "inline-block", transform: `scale(${0.6 + 0.4 * eq3})`, opacity: Math.max(0.15, eq3) }}>7/4</span></div>
      </div>
    </Scene>
  );
};

/* ---------- scene 4: cara praktik (gelas takar) ---------- */
const Cup: React.FC<{ fill: number }> = ({ fill }) => (
  <svg viewBox="0 0 150 180" width="150" height="180">
    <defs><clipPath id="cupclip"><path d="M18 20 L132 20 L118 170 Q75 178 32 170 Z" /></clipPath></defs>
    <path d="M18 20 L132 20 L118 170 Q75 178 32 170 Z" fill={C.tintB} />
    <g clipPath="url(#cupclip)"><rect x="0" y={176 - 110 * fill} width="150" height="180" fill="#FFFDF7" /><ellipse cx="75" cy={176 - 110 * fill} rx="60" ry="9" fill="#fff" /></g>
    <path d="M18 20 L132 20 L118 170 Q75 178 32 170 Z" fill="none" stroke="#9CC6E6" strokeWidth="5" />
    <text x="75" y="140" textAnchor="middle" fontFamily="Inter Tight" fontWeight="700" fontSize="40" fill={C.blue}>¼</text>
  </svg>
);
const Praktik: React.FC = () => {
  const t = useT();
  const tOne = at("l4", "Ambil");
  const tFill = at("l4", "Isi");
  const tTake = at("l4", "ambil", 2);
  const tLeft = at("l4", "Tinggal");
  const tAlias = at("l4", "alias");
  const heroIn = pop(t, tOne);
  const heroOut = ease(t, tFill - 0.1, tFill + 0.3);
  const t7 = pop(t, tLeft);
  const t74 = pop(t, tAlias);
  return (
    <Scene win={S.praktik}>
      <Pill t={t} start={S.praktik[0] + 0.15} label="CARA 2 · COBA LANGSUNG" sub="Untuk anak kinestetik" bg={C.tintO} fg="#9A5400" />
      {/* hero cup */}
      <div style={{ position: "absolute", left: 540 - 150, top: 620, transform: `scale(${heroIn * 2 * (1 - heroOut)})`, transformOrigin: "50% 50%", opacity: 1 - heroOut }}>
        <div style={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Cup fill={1} />
          <div style={{ font: `700 34px ${DISPLAY}`, color: C.blueD }}>¼ kg</div>
        </div>
      </div>
      {/* grid of 10 */}
      <div style={{ position: "absolute", left: 96, top: 560, width: 888, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "26px 12px", justifyItems: "center" }}>
        {Array.from({ length: 10 }).map((_, i) => {
          const p = pop(t, tFill + 0.08 + i * 0.1);
          const fill = ease(t, tFill + 0.2 + i * 0.1, tFill + 0.8 + i * 0.1);
          const out = i >= 7 ? ease(t, tTake + (i - 7) * 0.18, tTake + (i - 7) * 0.18 + 0.55) : 0;
          return (
            <div key={i} style={{ opacity: p * (1 - out), transform: `translate(${out * 700}px, ${-out * 80}px) rotate(${out * 25}deg) scale(${0.4 + 0.6 * p})` }}>
              <Cup fill={fill} />
            </div>
          );
        })}
      </div>
      <Char name="sd-boy-point-med" x={290} bottom={1932} h={900} ar={660 / 760} enter={at("l4", "buat")} from="left" />
      <div style={{ position: "absolute", left: 520, top: 1010, width: 400, font: `700 64px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink }}>
        <div style={{ opacity: t7, transform: `translateY(${(1 - t7) * 30}px)` }}>Sisa <span style={{ color: C.orangeD }}>7 gelas</span></div>
        <div style={{ opacity: t74, transform: `translateY(${(1 - t74) * 30}px)`, marginTop: 8 }}>= <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue }}>7/4 kg</span></div>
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
  const tFrac = at("l5", "Tujuh");
  const tSama = at("l5", "sama");
  const tMixed = at("l5", "satu");
  const tJadi = at("l5", "Jadi");
  const tB = at("l5", "B");
  const tTrik = at("l5", "Triknya");
  const f = pop(t, tFrac);
  const move = ease(t, tSama, tSama + 0.5);
  const m = pop(t, tMixed, { damping: 10, stiffness: 180, mass: 0.7 });
  const bOn = pop(t, tB, { damping: 9, stiffness: 220, mass: 0.6 });
  const trik = pop(t, tTrik);
  const hl1 = ease(t, at("l5", "samakan"), at("l5", "samakan") + 0.4);
  const hl2 = ease(t, at("l5", "baru"), at("l5", "baru") + 0.4);
  return (
    <Scene win={S.jawab}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400 - move * 40, textAlign: "center", font: `700 ${190 - move * 90}px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: move > 0.5 ? C.muted : C.ink, opacity: f, transform: `scale(${0.6 + 0.4 * f})` }}>
        7/4 kg{move > 0.3 ? " =" : ""}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", font: `700 230px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.blue, opacity: m, transform: `scale(${0.4 + 0.6 * m})` }}>
        1<span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400 }}>¾</span> kg
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 850, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
        {"ABCD".split("").map((L, i) => {
          const p = pop(t, tJadi + i * 0.08);
          const isB = L === "B";
          return (
            <div key={L} style={{
              display: "grid", placeItems: "center", height: 150, borderRadius: 28, font: `700 64px ${DISPLAY}`,
              background: isB ? `rgba(31,127,196,${bOn})` : "#fff", color: isB && bOn > 0.5 ? "#fff" : C.ink, border: `2px solid ${isB && bOn > 0.5 ? C.blue : C.line}`,
              opacity: p * (isB ? 1 : 1 - 0.55 * bOn), transform: `scale(${(0.6 + 0.4 * p) * (isB ? 1 + 0.14 * bOn : 1)})`,
              boxShadow: isB ? `0 20px 44px rgba(31,127,196,${0.35 * bOn})` : "none",
            }}>{L}</div>
          );
        })}
      </div>
      <Confetti t={t} start={tB} x={420} y={925} />
      <div style={{ position: "absolute", left: 72, right: 120, top: 1080, background: C.tintB, borderRadius: 36, padding: "46px 52px", opacity: trik, transform: `translateY(${(1 - trik) * 120}px)` }}>
        <div style={{ font: `700 28px ${DISPLAY}`, letterSpacing: ".07em", color: C.blueD, marginBottom: 18 }}>TRIK CEPAT</div>
        <div style={{ font: `700 62px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink }}>
          <span style={{ backgroundImage: "linear-gradient(transparent 60%, rgba(243,154,30,.5) 60%)", backgroundRepeat: "no-repeat", backgroundSize: `${hl1 * 100}% 100%` }}>Samakan penyebut dulu,</span><br />
          <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue, backgroundImage: "linear-gradient(transparent 60%, rgba(243,154,30,.5) 60%)", backgroundRepeat: "no-repeat", backgroundSize: `${hl2 * 100}% 100%` }}>baru kurangi.</span>
        </div>
      </div>
    </Scene>
  );
};

/* ---------- scene 6: CTA ---------- */
const Cta: React.FC = () => {
  const t = useT();
  const head = ["Kamu", "bener", "nggak,", "hayoo?"];
  const tFollow = at("l6", "Follow");
  const btn = pop(t, tFollow - 0.15);
  const tTap = tFollow + 0.4;
  const press = t > tTap && t < tTap + 0.18 ? 0.9 : 1;
  const followed = t >= tTap + 0.12;
  const flip = pop(t, tTap + 0.12, { damping: 12, stiffness: 240, mass: 0.5 });
  const tBiar = at("l6", "biar");
  const biar = pop(t, tBiar);
  const pill = pop(t, at("l6", "Prestama"));
  const brand = pop(t, at("l6", "langkah"));
  return (
    <Scene win={S.cta}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 380, textAlign: "center", font: `700 110px/1.02 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>
        {head.map((w, i) => {
          const p = pop(t, at("l6", w));
          return <span key={w} style={{ display: "inline-block", margin: "0 14px", opacity: p, transform: `translateY(${(1 - p) * 60}px) scale(${0.7 + 0.3 * p})` }}>{w}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", opacity: btn, transform: `scale(${(0.5 + 0.5 * btn) * press})` }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 18, padding: "26px 54px", borderRadius: 999, font: `700 54px ${DISPLAY}`, letterSpacing: "-.02em",
          background: followed ? C.blue : "#fff", color: followed ? "#fff" : C.blue, boxShadow: "0 18px 40px rgba(120,60,0,.25)",
        }}>
          {followed ? (
            <svg width="46" height="46" viewBox="0 0 46 46" style={{ transform: `scale(${flip})` }}><circle cx="23" cy="23" r="21" fill="#fff" /><path d="M13 24 L20 31 L33 16" stroke={C.blue} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          ) : (
            <svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill={C.blue} /><path d="M23 13 V33 M13 23 H33" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>
          )}
          {followed ? "Following" : "Follow"}
        </div>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 790, textAlign: "center", font: `600 46px/1.25 ${DISPLAY}`, color: "#fff", opacity: biar, transform: `translateY(${(1 - biar) * 30}px)` }}>
        biar nggak ketinggalan materi lain
      </div>
      <Char name="tutor-wave-med" x={350} bottom={1932} h={874} ar={660 / 760} enter={at("l6", "Follow") + 0.6} />
      <Char name="sd-hijab-book-med" x={775} bottom={1932} h={745} ar={660 / 760} enter={at("l6", "Follow") + 0.85} ph={1.3} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 880, display: "flex", justifyContent: "center", opacity: pill, transform: `translateY(${(1 - pill) * 80}px)` }}>
        <div style={{ background: "#fff", borderRadius: 30, padding: "26px 34px", font: `700 37px ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink, whiteSpace: "nowrap" }}>
          Les privat SD &amp; SMP · <span style={{ color: C.blue }}>Tentor datang ke rumah</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: brand, transform: `translateY(${(1 - brand) * 40}px)` }}>
        <Img src={staticFile("logo-white.png")} style={{ height: 64 }} />
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Montserrat", fontWeight: 800, lineHeight: 0.92, color: "#fff" }}>
          <span style={{ fontSize: 34 }}>PRESTAMA</span><span style={{ fontSize: 27.4, letterSpacing: ".035em" }}>EDUCATION</span>
        </div>
        <div style={{ width: 2, height: 56, background: "rgba(255,255,255,.6)", margin: "0 8px" }} />
        <div style={{ font: `600 34px ${DISPLAY}`, color: "#fff" }}>Langkah Pasti Menuju Prestasi</div>
      </div>
    </Scene>
  );
};

/* ---------- sound design ---------- */
const SFX: { at: number; src: string; vol: number }[] = [
  { at: at("l1", "Dua"), src: "pop", vol: 0.35 },
  { at: at("l1", "tiga"), src: "pop", vol: 0.35 },
  { at: at("l1", "salah"), src: "thump", vol: 0.7 },
  { at: S.soal[0], src: "whoosh", vol: 0.35 },
  { at: at("l2", "Sisanya"), src: "pop", vol: 0.3 },
  { at: S.visual[0], src: "whoosh", vol: 0.35 },
  { at: at("l3", "sepuluh"), src: "pop", vol: 0.3 },
  { at: at("l3", "tiga", 2), src: "whoosh", vol: 0.3 },
  { at: at("l3", "tujuh"), src: "ding", vol: 0.25 },
  { at: S.praktik[0], src: "whoosh", vol: 0.35 },
  { at: at("l4", "Isi"), src: "pop", vol: 0.3 },
  { at: at("l4", "ambil", 2), src: "whoosh", vol: 0.3 },
  { at: S.jawab[0], src: "whoosh", vol: 0.35 },
  { at: at("l5", "B"), src: "ding", vol: 0.45 },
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

export const BahasSoal01: React.FC = () => {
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
      <Audio src={staticFile("vo.wav")} />
      <Audio src={staticFile("music.mp3")} volume={musicVolume} />
      {SFX.map((s, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s.at * FPS))} durationInFrames={30}>
          <Audio src={staticFile(`sfx/${s.src}.wav`)} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
