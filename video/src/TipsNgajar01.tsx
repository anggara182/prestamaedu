// TIPS NGAJAR #1 — 3 langkah nemenin anak ngerjain soal cerita. Same Prestama Reels look; visuals keyed to VO words (timing-tn01.json).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import timing from "./timing-tn01.json";
import { RaniStory } from "./story";
import {
  C, DISPLAY, SERIF, makeTiming, useT, pop, ease, bob, Scene, Char, Pill, Background, Header, Subtitles, Check,
  FollowButton, FONT_CSS, useFonts, Soundtrack, Timing,
} from "./kit";

const T = makeTiming(timing as Timing);
const { at, end, SEG } = T;
const S = {
  hook: [0, SEG.l2.start - 0.15],
  soal: [SEG.l2.start - 0.15, SEG.l4.start - 0.12], // soal + langkah 1 share the card
  step2: [SEG.l4.start - 0.12, SEG.l5.start - 0.12],
  step3: [SEG.l5.start - 0.12, SEG.l6.start - 0.12],
  recap: [SEG.l6.start - 0.12, SEG.l7.start - 0.12],
  cta: [SEG.l7.start - 0.12, T.total],
} as const;

const mark = (p: number): React.CSSProperties => ({ backgroundImage: "linear-gradient(transparent 60%, rgba(243,154,30,.5) 60%)", backgroundRepeat: "no-repeat", backgroundSize: `${p * 100}% 100%` });

/* ---------- small drawings ---------- */
const CANDY = ["#E9524A", "#F39A1E", "#2EB872", "#1F7FC4", "#8D6CE0", "#F6C344"];
const Candy: React.FC<{ c: string; s?: number }> = ({ c, s = 64 }) => (
  <svg width={s * 1.6} height={s} viewBox="-48 -30 96 60" style={{ display: "block" }}>
    <path d="M-22 0 L-44 -18 L-40 0 L-44 18Z" fill={c} opacity="0.8" />
    <path d="M22 0 L44 -18 L40 0 L44 18Z" fill={c} opacity="0.8" />
    <ellipse rx="25" ry="20" fill={c} />
    <path d="M-12 -10 Q0 -16 12 -10" stroke="#fff" strokeWidth="4" fill="none" opacity="0.6" strokeLinecap="round" />
  </svg>
);
const Friend: React.FC<{ n: number }> = ({ n }) => (
  <svg width="170" height="170" viewBox="-85 -85 170 170" style={{ display: "block" }}>
    <circle cx="0" cy="-22" r="40" fill="none" stroke={C.blueD} strokeWidth="6" />
    <circle cx="-13" cy="-28" r="4.5" fill={C.blueD} /><circle cx="13" cy="-28" r="4.5" fill={C.blueD} />
    <path d="M-14 -10 Q0 2 14 -10" stroke={C.blueD} strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M-52 70 Q-50 20 0 20 Q50 20 52 70" stroke={C.blueD} strokeWidth="6" fill="none" strokeLinecap="round" />
    <text x="0" y="66" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontWeight="800" fontSize="22" fill={C.orangeD}>TEMAN {n}</text>
  </svg>
);
/** Hand-drawn circle around an inline word. */
const Ring: React.FC<{ p: number; pad?: number }> = ({ p, pad = 14 }) => (
  <svg style={{ opacity: p > 0.02 ? 1 : 0, position: "absolute", left: -pad, top: -pad * 0.8, width: `calc(100% + ${pad * 2}px)`, height: `calc(100% + ${pad * 1.6}px)`, overflow: "visible", pointerEvents: "none" }} viewBox="0 0 100 100" preserveAspectRatio="none">
    <path d="M50 4 C82 2 98 22 97 50 C96 80 76 97 48 96 C18 95 2 78 3 50 C4 22 22 6 56 6" fill="none" stroke={C.orange} strokeWidth="5" vectorEffect="non-scaling-stroke" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
  </svg>
);
const Key: React.FC<{ p: number; children: React.ReactNode }> = ({ p, children }) => (
  <span style={{ position: "relative", display: "inline-block", fontWeight: 800, color: p > 0.3 ? C.blueD : undefined }}>{children}<Ring p={p} /></span>
);

/* ---------- scene 1: hook ---------- */
const Hook: React.FC = () => {
  const t = useT();
  const w = (s: string, k = s, key = false) => ({ s, at: at("l1", k), key });
  const words = [w("Anak"), w("sering"), w("mentok"), w("di"), w("soal", "soal", true), w("cerita?", "cerita", true)];
  const badge = pop(t, at("l1", "tiga"), { damping: 10, stiffness: 200, mass: 0.6 });
  const scene = pop(t, 0.5, { damping: 15, stiffness: 110, mass: 0.9 });
  return (
    <Scene win={S.hook}>
      <div style={{ position: "absolute", left: 72, top: 370, font: `600 34px ${DISPLAY}`, color: "#fff", opacity: ease(t, 0.1, 0.6) * 0.9 }}>Tips ngajar di rumah · Matematika SD</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 440, textAlign: "center", font: `700 108px/1.02 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>
        {words.map((x, i) => {
          const p = pop(t, x.at, { damping: 12, stiffness: 200, mass: 0.6 });
          return <span key={i} style={{ display: "inline-block", margin: "0 12px", opacity: p, transform: `translateY(${(1 - p) * 50}px) scale(${0.7 + 0.3 * p})`, ...(x.key ? { fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blueD } : {}) }}>{x.s}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, display: "flex", justifyContent: "center", opacity: badge, transform: `scale(${0.5 + 0.5 * badge}) rotate(${(1 - badge) * -6}deg)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 34px", borderRadius: 999, background: "#fff", boxShadow: "0 18px 40px rgba(120,60,0,.25)" }}>
          <span style={{ font: `800 70px/1 ${DISPLAY}`, color: C.orange, letterSpacing: "-.03em" }}>3 langkah</span>
          <span style={{ font: `600 38px/1.1 ${DISPLAY}`, color: C.ink }}>buat nemenin</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 100, width: 880, top: 1000, height: 555, borderRadius: 40, overflow: "hidden", boxShadow: "0 30px 60px rgba(120,55,0,.35)", border: "8px solid rgba(255,255,255,.9)", opacity: scene, transform: `translateY(${(1 - scene) * 300 + bob(t, 4, 1.6)}px)` }}>
        <Img src={staticFile("v7w2/scene-bundaTemani.svg")} style={{ width: "100%", display: "block", marginTop: -10 }} />
      </div>
    </Scene>
  );
};

/* ---------- scene 2: soal + langkah 1 (baca & lingkari) ---------- */
const Soal: React.FC = () => {
  const t = useT();
  const step1 = SEG.l3.start - 0.12;
  const r24 = ease(t, at("l3", "dua"), at("l3", "dua") + 0.5);
  const r5 = ease(t, at("l3", "lima"), at("l3", "lima") + 0.5);
  const r3 = ease(t, at("l3", "tiga"), at("l3", "tiga") + 0.5);
  const rS = ease(t, at("l3", "sisa"), at("l3", "sisa") + 0.5);
  const known = pop(t, at("l3", "dua") + 0.2);
  const asked = pop(t, at("l3", "sisa") + 0.2);
  const read = ease(t, at("l3", "baca"), end("l3", "bersama."));
  const story = ease(t, SEG.l2.start - 0.1, SEG.l2.start + 0.35) * (1 - ease(t, SEG.l3.start - 0.25, SEG.l3.start + 0.2));
  return (
    <Scene win={S.soal}>
      {story > 0.01 ? (
        <div style={{ position: "absolute", left: 72, right: 72, top: 975, height: 420, borderRadius: 32, overflow: "hidden", opacity: story, transform: `translateY(${(1 - story) * 40}px)`, boxShadow: "0 24px 60px rgba(29,29,31,.12)" }}>
          <RaniStory t={t} T={{ a0: SEG.l2.start, n24: at("l2", "dua"), b0: at("l2", "Ia") - 0.1, give: [at("l2", "lima"), at("l2", "masing-masing"), at("l2", "tiga")], c0: at("l2", "Berapa") - 0.1, q: at("l2", "Berapa") + 0.2, sisa: at("l2", "sisa"), end: SEG.l3.start }} />
        </div>
      ) : null}
      <Pill t={t} start={S.soal[0] + 0.15} label="CONTOH SOAL" bg={C.tintO} fg="#9A5400" />
      {t >= step1 ? <Pill t={t} start={step1 + 0.05} label="LANGKAH 1 · BACA & LINGKARI" bg={C.blue} fg="#fff" /> : null}
      <div style={{ position: "absolute", left: 72, right: 72, top: 470, background: "#fff", borderRadius: 40, padding: "48px 50px", boxShadow: "0 24px 60px rgba(29,29,31,.08)" }}>
        <p style={{ margin: "0 0 28px", font: `500 46px/1.5 ${DISPLAY}`, letterSpacing: "-.015em", color: C.ink }}>
          <span style={mark(read)}>Rani punya <Key p={r24}>24</Key> permen. Ia membagikan <Key p={r5}>5</Key> permen kepada masing-masing <Key p={r3}>3 temannya</Key>.</span>
        </p>
        <p style={{ margin: 0, font: `700 50px/1.3 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}>Berapa <Key p={rS}>sisa</Key> permen Rani?</p>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1040, display: "flex", gap: 18 }}>
        <div style={{ flex: 1.6, padding: "26px 30px", borderRadius: 28, background: C.tintB, opacity: known, transform: `translateY(${(1 - known) * 40}px)` }}>
          <div style={{ font: `700 24px ${DISPLAY}`, letterSpacing: ".08em", color: C.blueD, marginBottom: 12 }}>DIKETAHUI</div>
          <div style={{ font: `700 34px/1.45 ${DISPLAY}`, color: C.ink }}>
            <div style={{ opacity: r24 }}>24 permen</div><div style={{ opacity: r5 }}>5 permen per teman</div><div style={{ opacity: r3 }}>3 teman</div>
          </div>
        </div>
        <div style={{ flex: 1, padding: "26px 30px", borderRadius: 28, background: C.tintO, opacity: asked, transform: `translateY(${(1 - asked) * 40}px)` }}>
          <div style={{ font: `700 24px ${DISPLAY}`, letterSpacing: ".08em", color: "#9A5400", marginBottom: 12 }}>DITANYA</div>
          <div style={{ font: `800 46px/1.2 ${DISPLAY}`, color: C.ink }}>Sisa permen?</div>
        </div>
      </div>
    </Scene>
  );
};

/* ---------- scene 3: langkah 2 · gambar ceritanya ---------- */
const PAPER = { x: 72, y: 470, w: 936, h: 920 };
const candyHome = (i: number) => ({ x: PAPER.x + 70 + (i % 6) * 136, y: PAPER.y + 60 + Math.floor(i / 6) * 78 });
const friendX = (f: number) => PAPER.x + 70 + f * 290;
const candyAway = (f: number, k: number) => ({ x: friendX(f) + 6 + (k % 3) * 62, y: PAPER.y + 690 + Math.floor(k / 3) * 54 });
const Step2: React.FC = () => {
  const t = useT();
  const tDraw = at("l4", "Dua");
  const tFriends = at("l4", "tiga");
  const tGive = at("l4", "mendapat");
  const left = ease(t, tGive + 0.85, tGive + 1.1);
  return (
    <Scene win={S.step2}>
      <Pill t={t} start={S.step2[0] + 0.15} label="LANGKAH 2 · GAMBAR CERITANYA" bg={C.blue} fg="#fff" />
      <div style={{ position: "absolute", left: PAPER.x, top: PAPER.y, width: PAPER.w, height: PAPER.h, borderRadius: 30, background: "#fff", boxShadow: "0 24px 60px rgba(29,29,31,.08)", backgroundImage: "repeating-linear-gradient(transparent 0 58px, #E3F0FA 58px 61px)", transform: "rotate(-0.6deg)" }}>
        <div style={{ position: "absolute", left: 40, top: 400, font: `italic 400 44px ${SERIF}`, color: C.orangeD, opacity: pop(t, tFriends) }}>dibagi ke 3 teman, masing-masing 5</div>
      </div>
      {[0, 1, 2].map((f) => {
        const p = pop(t, tFriends + f * 0.15);
        return <div key={f} style={{ position: "absolute", left: friendX(f) + 10, top: PAPER.y + 480, opacity: p, transform: `scale(${0.6 + 0.4 * p})` }}><Friend n={f + 1} /></div>;
      })}
      {Array.from({ length: 24 }).map((_, i) => {
        const p = pop(t, tDraw + i * 0.035);
        const given = i >= 9; // candies 9..23 go to friends, 0..8 stay with Rani
        const g = i - 9, f = Math.floor(g / 5), k = g % 5;
        const m = given ? ease(t, tGive + f * 0.18 + k * 0.04, tGive + f * 0.18 + k * 0.04 + 0.5) : 0;
        const a = candyHome(i), b = given ? candyAway(f, k) : a;
        const x = a.x + (b.x - a.x) * m, y = a.y + (b.y - a.y) * m - Math.sin(m * Math.PI) * 90;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, opacity: p, transform: `scale(${(0.3 + 0.7 * p) * (given ? 1 - 0.3 * m : 1 + 0.1 * left)})` }}>
            <Candy c={CANDY[i % 6]} s={given ? 56 : 64} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: PAPER.x + 40, top: PAPER.y + 232, padding: "10px 22px", borderRadius: 999, background: C.blue, color: "#fff", font: `800 32px ${DISPLAY}`, opacity: left, transform: `scale(${0.7 + 0.3 * left})` }}>Sisa punya Rani: 9</div>
    </Scene>
  );
};

/* ---------- scene 4: langkah 3 · tulis kalimat matematika ---------- */
const Typed: React.FC<{ text: string; a: number; b: number; style: React.CSSProperties }> = ({ text, a, b, style }) => {
  const t = useT();
  const n = Math.round(ease(t, a, b) * text.length);
  return <div style={style}>{text.slice(0, n)}<span style={{ opacity: n > 0 && n < text.length ? 1 : 0, color: C.orange }}>|</span></div>;
};
const Step3: React.FC = () => {
  const t = useT();
  const res = pop(t, at("l5", "sisanya"), { damping: 10, stiffness: 220, mass: 0.6 });
  const eqStyle: React.CSSProperties = { font: `800 110px/1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink, height: 130 };
  return (
    <Scene win={S.step3}>
      <Pill t={t} start={S.step3[0] + 0.15} label="LANGKAH 3 · TULIS KALIMAT MATEMATIKA" bg={C.blue} fg="#fff" />
      <div style={{ position: "absolute", left: 72, right: 72, top: 470, height: 880, borderRadius: 30, background: "#fff", boxShadow: "0 24px 60px rgba(29,29,31,.08)", padding: "60px 60px" }}>
        <div style={{ font: `700 28px ${DISPLAY}`, letterSpacing: ".07em", color: C.orangeD, marginBottom: 26, opacity: pop(t, at("l5", "Tiga")) }}>① YANG DIBAGIKAN</div>
        <Typed text="3 × 5 = 15" a={at("l5", "Tiga")} b={end("l5", "belas.")} style={eqStyle} />
        <div style={{ font: `700 28px ${DISPLAY}`, letterSpacing: ".07em", color: C.orangeD, margin: "60px 0 26px", opacity: pop(t, at("l5", "Dua")) }}>② SISANYA</div>
        <Typed text="24 − 15 = 9" a={at("l5", "Dua")} b={end("l5", "belas", 2)} style={eqStyle} />
        <div style={{ position: "absolute", left: 60, right: 60, bottom: 60, display: "flex", alignItems: "center", gap: 22, padding: "26px 32px", borderRadius: 26, background: C.tintB, opacity: res, transform: `scale(${0.8 + 0.2 * res})` }}>
          <Check s={64} />
          <span style={{ font: `800 58px/1 ${DISPLAY}`, color: C.blueD, letterSpacing: "-.03em" }}>Sisa <span style={{ color: C.blue }}>9</span> permen</span>
        </div>
      </div>
    </Scene>
  );
};

/* ---------- scene 5: recap ---------- */
const STEPS = ["Baca & lingkari kata kunci", "Gambar ceritanya", "Tulis kalimat matematikanya"];
const Recap: React.FC = () => {
  const t = useT();
  const tKey = at("l6", "menggambar");
  const key = pop(t, tKey, { damping: 10, stiffness: 220, mass: 0.6 });
  return (
    <Scene win={S.recap}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 400, font: `700 84px/1.02 ${DISPLAY}`, letterSpacing: "-.045em", color: C.ink }}>
        3 langkah <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue }}>soal cerita</span>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 640, display: "flex", flexDirection: "column", gap: 22 }}>
        {STEPS.map((s, i) => {
          const p = pop(t, S.recap[0] + 0.25 + i * 0.18);
          const hot = i === 1 ? key : 0;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, padding: "30px 34px", borderRadius: 30, background: hot > 0.5 ? C.blue : "#fff", border: `3px solid ${hot > 0.5 ? C.blue : C.line}`, opacity: p, transform: `translateX(${(1 - p) * -80}px) scale(${1 + 0.04 * hot})`, boxShadow: hot > 0.5 ? "0 22px 50px rgba(31,127,196,.3)" : "none" }}>
              <span style={{ font: `italic 400 76px/1 ${SERIF}`, color: hot > 0.5 ? "#fff" : C.blue, width: 70 }}>{i + 1}</span>
              <span style={{ font: `800 44px/1.15 ${DISPLAY}`, letterSpacing: "-.025em", color: hot > 0.5 ? "#fff" : C.ink }}>{s}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1180, textAlign: "center", font: `700 40px/1.3 ${DISPLAY}`, color: C.orangeD, opacity: key, transform: `translateY(${(1 - key) * 30}px)` }}>
        Bisa menggambar = sudah paham soalnya
      </div>
    </Scene>
  );
};

/* ---------- scene 6: CTA ---------- */
const Bookmark: React.FC<{ fill: number }> = ({ fill }) => (
  <svg width="96" height="112" viewBox="0 0 48 56"><path d="M8 4 H40 V52 L24 40 L8 52Z" fill={`rgba(255,255,255,${fill})`} stroke="#fff" strokeWidth="5" strokeLinejoin="round" /></svg>
);
const Cta: React.FC = () => {
  const t = useT();
  const tSave = at("l7", "Simpan");
  const head = pop(t, tSave);
  const saved = ease(t, at("l7", "buat"), at("l7", "buat") + 0.3);
  const biar = pop(t, at("l7", "biar"));
  return (
    <Scene win={S.cta}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 460, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: head, transform: `translateY(${(1 - head) * 60}px)` }}>
        <div style={{ transform: `scale(${1 + 0.15 * Math.sin(saved * Math.PI)})` }}><Bookmark fill={saved} /></div>
        <div style={{ textAlign: "center", font: `700 104px/1.02 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>Simpan buat<br /><span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blueD }}>nemenin belajar</span></div>
      </div>
      <FollowButton t={t} tFollow={at("l7", "follow")} top={900} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 1050, textAlign: "center", font: `600 44px/1.25 ${DISPLAY}`, color: "#fff", opacity: biar, transform: `translateY(${(1 - biar) * 30}px)` }}>biar nggak ketinggalan tips ngajar lainnya</div>
      <Char name="cast/tentor-dinda-wave-med" x={340} bottom={1932} h={720} ar={680 / 790} enter={S.cta[0] + 0.5} />
      <Char name="cast/sd-bayu-cheer-med" x={770} bottom={1932} h={600} ar={680 / 790} enter={S.cta[0] + 0.75} ph={1.3} />
    </Scene>
  );
};

const SFX = [
  { at: at("l1", "mentok"), src: "pop", vol: 0.3 },
  { at: at("l1", "tiga"), src: "pop", vol: 0.4 },
  { at: S.soal[0], src: "whoosh", vol: 0.35 },
  { at: SEG.l3.start, src: "whoosh", vol: 0.3 },
  { at: at("l3", "dua"), src: "pop", vol: 0.25 },
  { at: at("l3", "lima"), src: "pop", vol: 0.25 },
  { at: at("l3", "tiga"), src: "pop", vol: 0.25 },
  { at: at("l3", "sisa"), src: "pop", vol: 0.25 },
  { at: S.step2[0], src: "whoosh", vol: 0.35 },
  { at: at("l4", "mendapat"), src: "whoosh", vol: 0.25 },
  { at: S.step3[0], src: "whoosh", vol: 0.35 },
  { at: at("l5", "sisanya"), src: "ding", vol: 0.35 },
  { at: S.recap[0], src: "whoosh", vol: 0.3 },
  { at: at("l6", "menggambar"), src: "ding", vol: 0.25 },
  { at: S.cta[0], src: "whoosh", vol: 0.35 },
  { at: at("l7", "buat"), src: "pop", vol: 0.35 },
  { at: at("l7", "follow") + 0.4, src: "pop", vol: 0.45 },
  { at: at("l7", "follow") + 0.55, src: "ding", vol: 0.25 },
];

export const TipsNgajar01: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ fontFamily: DISPLAY, overflow: "hidden" }}>
      <style>{FONT_CSS}</style>
      <Background hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Hook />
      <Soal />
      <Step2 />
      <Step3 />
      <Recap />
      <Cta />
      <Header label="TIPS NGAJAR #1" hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Subtitles words={T.WORDS} from={S.soal[0] + 0.1} to={S.cta[0]} />
      <Soundtrack vo="vo-tn01.wav" music="music.mp3" timing={timing as Timing} sfx={SFX} />
    </AbsoluteFill>
  );
};
