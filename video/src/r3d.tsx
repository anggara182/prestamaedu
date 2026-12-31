// Komponen Reels dengan karakter 3D (render dari desain-3d/rig3d/reels.py -> public/r3d/). Gaya v2: Inter Tight, tanpa kapsul, tanpa miring.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import META from "./r3d-meta.json";
import { C, DISPLAY, Scene, Subtitles, Confetti, FONT_CSS, Soundtrack, Timing, bob, ease, makeTiming, pop, useFonts, useT } from "./kit";

export type Tema = "O" | "B" | "C";
type Meta = { w: number; h: number; x?: number; y?: number; bw?: number; bh?: number; n?: number };
const M = META as Record<string, Meta>;
export const TEMA = {
  O: { bg: "radial-gradient(120% 80% at 75% 5%,#FFBE4D 0%,#F79A22 50%,#EC8510 100%)", fg: "#fff", em: "linear-gradient(180deg,#1E78CC,#0F4E86)", lab: "#A85500", teduh: "rgba(206,104,0,.42)" },
  B: { bg: "radial-gradient(120% 80% at 75% 5%,#3FA2F5 0%,#2583CB 45%,#1259A6 100%)", fg: "#fff", em: "linear-gradient(180deg,#fff,#FFE0B0)", lab: "#0F4E86", teduh: "rgba(14,74,134,.55)" },
  C: { bg: "radial-gradient(120% 80% at 70% 0%,#fff 0%,#FBF4E8 50%,#F1E3CB 100%)", fg: C.ink, em: "linear-gradient(180deg,#2F93DD,#0F5FA8)", lab: "#fff", teduh: "rgba(255,255,255,0)" },
} as const;
const KREM = "radial-gradient(120% 70% at 50% 0%, #FFFFFF 0%, #FBF8F3 55%, #F5EEE3 100%)";

// tepi potongan gambar dilembutkan supaya menyatu dengan latar
const G = (d: string) => `linear-gradient(${d},transparent 0,#000 36px,#000 calc(100% - 36px),transparent 100%)`;
const TEPI: React.CSSProperties = { WebkitMaskImage: `${G("90deg")},linear-gradient(180deg,transparent 0,#000 36px,#000 100%)`, WebkitMaskComposite: "source-in", maskComposite: "intersect" };
/** Tokoh 3D bergerak: 12 gambar/detik bolak-balik, sesekali berkedip. Koordinat = kanvas asli adegan. */
export const Gerak: React.FC<{ name: string; style?: React.CSSProperties; mulai?: number }> = ({ name, style, mulai = 0 }) => {
  const t = useT(), m = M[name] ?? { w: 1080, h: 1920 }, n = m.n ?? 0, sprite = name.startsWith("t-") || name.startsWith("p-"), ext = sprite ? "webp" : "jpg";
  const src = (f: string) => staticFile(`r3d/${name}/${f}.${ext}`);
  if (!n) return <Img src={src("bg")} style={{ width: m.w, height: m.h, ...style }} />;
  const per = 2 * (n - 1), k = Math.max(0, Math.floor((t - mulai) * 12)) , i = k % per, siklus = Math.floor((k + 1) / per);
  let f = `f${String(i < n ? i : per - i).padStart(2, "0")}`;
  if (siklus % 2 === 1) { if (i === per - 1 || i === 1) f = "b0"; if (i === 0) f = "b1"; }
  return (
    <div style={{ position: "relative", width: m.w, height: m.h, filter: name === "h-bs05" ? "brightness(1.09) saturate(1.04)" : undefined, ...style }}>
      {!sprite && <Img src={src("bg")} style={{ position: "absolute", left: 0, top: 0, width: m.w, height: m.h }} />}
      <Img src={src(f)} style={{ position: "absolute", left: m.x, top: m.y, width: m.bw, height: m.bh, ...(sprite ? {} : TEPI) }} />
    </div>
  );
};
/** Adegan 3D satu layar penuh dengan kamera maju pelan. */
export const Penuh: React.FC<{ name: string; tema: Tema; dari: number; geser?: number; skala?: number }> = ({ name, tema, dari, geser = 60, skala = 1.04 }) => {
  const t = useT(), z = skala + 0.012 * Math.min(8, Math.max(0, t - dari));
  return <><div style={{ position: "absolute", inset: 0, transform: `translateY(${geser}px) scale(${z})`, transformOrigin: "50% 100%" }}><Gerak name={name} mulai={dari} /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 900, background: `linear-gradient(180deg,${TEMA[tema].teduh},transparent)` }} /></>;
};
export const Prop: React.FC<{ name: string; x: number; y: number; s: number; o?: number; st?: React.CSSProperties }> = ({ name, x, y, s, o = 1, st }) => (
  <Img src={staticFile(`r3d/${name}/bg.webp`)} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, opacity: o, filter: "drop-shadow(0 18px 18px rgba(70,40,0,.20))", ...st }} />
);

export const Em: React.FC<{ tema?: Tema; children: React.ReactNode }> = ({ tema = "C", children }) => (
  <span style={{ background: TEMA[tema].em, WebkitBackgroundClip: "text", color: "transparent", paddingBottom: ".08em" }}>{children}</span>
);
export const T1: React.FC<{ children: React.ReactNode; top?: number; size?: number; o?: number; color?: string; align?: "left" | "center" }> = ({ children, top = 372, size = 76, o = 1, color = C.ink, align = "left" }) => (
  <div style={{ position: "absolute", left: 72, right: 72, top, font: `700 ${size}px/1.08 ${DISPLAY}`, letterSpacing: "-.012em", color, opacity: o, transform: `translateY(${(1 - o) * 30}px)`, textAlign: align }}>{children}</div>
);
export const Kartu: React.FC<{ p: number; st: React.CSSProperties; children: React.ReactNode }> = ({ p, st, children }) => (
  <div style={{ position: "absolute", background: "#fff", borderRadius: 36, boxShadow: "0 24px 60px -18px rgba(60,40,10,.22)", opacity: Math.min(1, p), transform: `translateY(${(1 - p) * 60}px)`, ...st }}>{children}</div>
);
export const Pecahan: React.FC<{ a: React.ReactNode; b: React.ReactNode; s?: number; c?: string; ca?: string; cb?: string; oa?: number }> = ({ a, b, s = 90, c = "currentColor", ca, cb, oa = 1 }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", font: `800 ${s}px/1 ${DISPLAY}`, color: c }}>
    <span style={{ color: ca, opacity: oa, padding: "0 .12em .06em" }}>{a}</span><span style={{ width: "100%", height: s * 0.075, borderRadius: 9, background: c }} /><span style={{ color: cb, padding: ".08em .12em 0" }}>{b}</span>
  </span>
);
export const Pilihan: React.FC<{ isi: React.ReactNode[]; top: number; mulai: number; benar?: number; nyala?: number }> = ({ isi, top, mulai, benar, nyala = 1e9 }) => {
  const t = useT();
  return <div style={{ position: "absolute", left: 72, right: 72, top, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18 }}>
    {isi.map((x, i) => {
      const p = pop(t, mulai + i * 0.1), on = i === benar && t > nyala, q = i === benar ? pop(t, nyala) : 0;
      return <div key={i} style={{ height: 196, borderRadius: 28, background: on ? C.blue : "#DDECF8", color: on ? "#fff" : C.ink, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, opacity: Math.min(1, p) * (t > nyala && !on ? 0.45 : 1), transform: `translateY(${(1 - p) * 50}px) scale(${1 + 0.07 * q})` }}>
        <b style={{ font: `700 34px/1 ${DISPLAY}`, color: on ? "#FFD79A" : "#A85500" }}>{"ABCD"[i]}</b><span style={{ font: `800 50px/1 ${DISPLAY}` }}>{x}</span></div>;
    })}</div>;
};

const Kepala: React.FC<{ label: string; warna: boolean; tema: Tema }> = ({ label, warna, tema }) => {
  const putih = warna && tema !== "C";
  return <>
    <div style={{ position: "absolute", left: 72, top: 264, padding: "16px 24px", borderRadius: 16, background: putih ? "#fff" : C.blue, color: putih ? TEMA[tema].lab : "#fff", font: `700 32px/1 ${DISPLAY}` }}>{label}</div>
    <div style={{ position: "absolute", right: 72, top: 266, display: "flex", alignItems: "center", gap: 12 }}>
      <Img src={staticFile(putih ? "logo-white.png" : "logo-blue-orange.png")} style={{ height: 54 }} />
      <div style={{ display: "flex", flexDirection: "column", fontFamily: "Montserrat", fontWeight: 800, lineHeight: 0.94 }}>
        <span style={{ fontSize: 28, color: putih ? "#fff" : C.orange }}>PRESTAMA</span><span style={{ fontSize: 22.6, letterSpacing: ".035em", color: putih ? "#fff" : C.blue }}>EDUCATION</span>
      </div>
    </div></>;
};
const Ikuti: React.FC<{ at: number; top: number; tema: Tema }> = ({ at, top, tema }) => {
  const t = useT(), p = pop(t, at - 0.2), tap = at + 0.45, sudah = t > tap + 0.1, tekan = t > tap && t < tap + 0.18 ? 0.93 : 1;
  return <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", opacity: Math.min(1, p), transform: `scale(${(0.7 + 0.3 * p) * tekan})` }}>
    <div style={{ padding: "30px 60px", borderRadius: 24, font: `700 54px/1 ${DISPLAY}`, background: sudah ? (tema === "B" ? "#0B3F73" : C.blue) : tema === "C" ? C.orange : "#fff", color: sudah ? "#fff" : tema === "C" ? C.ink : C.blueD, boxShadow: "0 18px 40px -8px rgba(60,30,0,.35)" }}>{sudah ? "Following ✓" : "Follow @prestamaedu.id"}</div></div>;
};
/** Ajakan penutup: latar warna pilar, dua tokoh 3D, tanpa subtitle. */
export const Ajakan: React.FC<{ win: readonly [number, number]; tema: Tema; judul: React.ReactNode; follow: number; biar: string; anak: string; atas?: React.ReactNode }> = ({ win, tema, judul, follow, biar, anak, atas }) => {
  const t = useT(), a = win[0], p = pop(t, a + 0.1), q = pop(t, follow + 0.7), d = pop(t, a + 0.15, { damping: 16, stiffness: 120, mass: 0.9 }), k = pop(t, a + 0.35, { damping: 16, stiffness: 120, mass: 0.9 });
  return <Scene win={win}>
    {atas}
    <T1 top={430} size={104} color={TEMA[tema].fg} o={Math.min(1, p)} align="center">{judul}</T1>
    <Ikuti at={follow} top={atas ? 900 : 800} tema={tema} />
    <div style={{ position: "absolute", left: 90, right: 90, top: atas ? 1035 : 940, textAlign: "center", font: `600 42px/1.25 ${DISPLAY}`, color: TEMA[tema].fg, opacity: Math.min(1, q) }}>{biar}</div>
    <div style={{ position: "absolute", left: -38, bottom: -70, width: 760, height: 900, transform: `translateY(${(1 - d) * 800}px) scale(1.1)`, transformOrigin: "50% 100%" }}><Gerak name="t-dinda" mulai={a} /></div>
    <div style={{ position: "absolute", left: 404, bottom: -70, width: 760, height: 900, transform: `translateY(${(1 - k) * 800}px) scale(1.02)`, transformOrigin: "50% 100%" }}><Gerak name={anak} mulai={a + 0.4} /></div>
  </Scene>;
};

/** Bingkai satu Reels: latar, kepala, subtitle, musik. `penuh` = rentang adegan 3D satu layar. */
export const Reel: React.FC<{ ep: string; timing: Timing; tema: Tema; label: string; hookEnd: number; cta: number; sfx: { at: number; src: string; vol: number }[]; penuh?: [number, number][]; children: React.ReactNode }> = ({ ep, timing, tema, label, hookEnd, cta, sfx, penuh = [], children }) => {
  useFonts();
  const t = useT(), w = makeTiming(timing).WORDS, r = ease(t, cta - 0.1, cta + 0.5) * 160, di = penuh.some(([a, b]) => t >= a && t < b), warna = t < hookEnd + 0.15 || t > cta + 0.15 || di;
  return <AbsoluteFill style={{ background: "#FBF8F3" }}>
    <style>{FONT_CSS}</style>
    <AbsoluteFill style={{ background: KREM }} />
    <AbsoluteFill style={{ background: TEMA[tema].bg, clipPath: `circle(${r}% at 50% 45%)` }} />
    {children}
    <Kepala label={label} warna={warna} tema={tema} />
    {penuh.length ? <SubPenuh words={w} rentang={penuh} from={hookEnd} to={cta} /> : <Subtitles words={w} from={hookEnd} to={cta - 0.05} />}
    <Soundtrack vo={`vo-${ep}.wav`} music="music.mp3" timing={timing} sfx={sfx} />
  </AbsoluteFill>;
};
// di atas adegan penuh, subtitle pindah ke dinding (putih)
const SubPenuh: React.FC<{ words: Timing["words"]; rentang: [number, number][]; from: number; to: number }> = ({ words, rentang, from, to }) => {
  const t = useT(), di = rentang.some(([a, b]) => t >= a && t < b);
  return <><style>{`.putih span{color:#fff!important;text-shadow:0 4px 26px rgba(6,40,80,.55)!important;font-size:64px!important}`}</style><div className={di ? "putih" : ""}><Subtitles words={words} from={from} to={to - 0.05} top={di ? 384 : 1495} /></div></>;
};
export { Confetti, Scene, bob, ease, pop, useT, makeTiming, C, DISPLAY };
