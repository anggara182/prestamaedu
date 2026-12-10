// TIPS NGAJAR #2 — anak susah diajak membaca: 3 cara. Pola sama dengan TipsNgajar01; hook medium close-up + set (aturan 19 Nov).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import timing from "./timing-tn02.json";
import {
  C, DISPLAY, SERIF, makeTiming, useT, pop, ease, bob, Scene, Char, Pill, Background, Header, Subtitles, Check,
  FollowButton, FONT_CSS, useFonts, Soundtrack, Timing,
} from "./kit";

const T = makeTiming(timing as Timing);
const { at, SEG } = T;
const S = {
  hook: [0, SEG.l2.start - 0.15],
  dika: [SEG.l2.start - 0.15, SEG.l3.start - 0.12],
  c1: [SEG.l3.start - 0.12, SEG.l4.start - 0.12],
  c2: [SEG.l4.start - 0.12, SEG.l5.start - 0.12],
  c3: [SEG.l5.start - 0.12, SEG.l6.start - 0.12],
  recap: [SEG.l6.start - 0.12, SEG.l7.start - 0.12],
  cta: [SEG.l7.start - 0.12, T.total],
} as const;

const HookDesk: React.FC<{ t: number; enter: number; src: string }> = ({ t, enter, src }) => {
  if (t < enter) return null;
  const p = pop(t, enter, { damping: 15, stiffness: 120, mass: 0.9 });
  return <Img src={staticFile(src)} style={{ position: "absolute", left: 0, top: 1110, width: 1080, height: 810, transform: `translateY(${(1 - p) * 520 + bob(t, 4, 2.2)}px)`, filter: "drop-shadow(0 -6px 40px rgba(120,50,0,.20))" }} />;
};
const HookSet: React.FC<{ t: number }> = ({ t }) => (
  <Img src={staticFile("v7/hook-set.svg")} style={{ position: "absolute", left: 0, top: -15, width: 1080, height: 1950, filter: "blur(9px)", opacity: 0.75 * ease(t, 0.2, 1.0), transform: `scale(${1.04 - 0.03 * Math.min(1, t / 6)})`, transformOrigin: "50% 70%" }} />
);

/* ---------- 1 · hook ---------- */
const Hook: React.FC = () => {
  const t = useT();
  const w = (s: string, k = s, key = false) => ({ s, at: at("l1", k), key });
  const words = [w("Anak"), w("susah"), w("diajak"), w("membaca?", "membaca", true)];
  const badge = pop(t, at("l1", "tiga"), { damping: 10, stiffness: 200, mass: 0.6 });
  const bukan = pop(t, at("l1", "bukan"));
  return (
    <Scene win={S.hook}>
      <HookSet t={t} />
      <div style={{ position: "absolute", left: 72, top: 370, font: `600 34px ${DISPLAY}`, color: "#fff", opacity: ease(t, 0.1, 0.6) * 0.9 }}>Tips ngajar di rumah · Membaca</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 440, textAlign: "center", font: `700 108px/1.02 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>
        {words.map((x, i) => {
          const p = pop(t, x.at, { damping: 12, stiffness: 200, mass: 0.6 });
          return <span key={i} style={{ display: "inline-block", margin: "0 12px", opacity: p, transform: `translateY(${(1 - p) * 50}px) scale(${0.7 + 0.3 * p})`, ...(x.key ? { fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blueD } : {}) }}>{x.s}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 690, textAlign: "center", font: `600 46px ${DISPLAY}`, color: "#fff", opacity: bukan, transform: `translateY(${(1 - bukan) * 30}px)` }}>Bisa jadi bukan malas.</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", opacity: badge, transform: `scale(${0.5 + 0.5 * badge}) rotate(${(1 - badge) * -6}deg)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 34px", borderRadius: 999, background: "#fff", boxShadow: "0 18px 40px rgba(120,60,0,.25)" }}>
          <span style={{ font: `800 70px/1 ${DISPLAY}`, color: C.orange, letterSpacing: "-.03em" }}>3 cara</span>
          <span style={{ font: `600 38px/1.1 ${DISPLAY}`, color: C.ink }}>biar betah baca</span>
        </div>
      </div>
      <HookDesk t={t} enter={0.8} src="v7/hook-tn02-fg.svg" />
    </Scene>
  );
};

/* ---------- 2 · contoh: Dika ---------- */
const Dika: React.FC = () => {
  const t = useT();
  const card = pop(t, S.dika[0] + 0.1);
  const pages = Math.min(2, Math.floor(ease(t, at("l2", "Baru"), at("l2", "dua") + 0.4) * 2.99));
  const yawn = pop(t, at("l2", "menguap"));
  const close = pop(t, at("l2", "menutup"));
  return (
    <Scene win={S.dika}>
      <Pill t={t} start={S.dika[0] + 0.15} label="CONTOHNYA" bg={C.tintO} fg="#9A5400" />
      <div style={{ position: "absolute", left: 72, right: 72, top: 470, height: 700, borderRadius: 40, overflow: "hidden", background: "#F7E7CF", boxShadow: "0 24px 60px rgba(29,29,31,.10)", opacity: card, transform: `translateY(${(1 - card) * 60}px)` }}>
        <Img src={staticFile("v7/hook-set.svg")} style={{ position: "absolute", left: -80, top: -620, width: 1100, height: 1990, filter: "blur(10px)", opacity: 0.55 }} />
        <Img src={staticFile("v7/hook-tn02-fg.svg")} style={{ position: "absolute", left: -72, bottom: -40, width: 1080, height: 810 }} />
      </div>
      <div style={{ position: "absolute", left: 110, top: 520, padding: "16px 28px", borderRadius: 999, background: "#fff", font: `800 46px ${DISPLAY}`, color: C.blueD, boxShadow: "0 14px 30px rgba(29,29,31,.12)", opacity: pop(t, at("l2", "Baru")) }}>
        Halaman {pages} <span style={{ color: C.muted, fontWeight: 600 }}>dari 20</span>
      </div>
      <div style={{ position: "absolute", right: 110, top: 620, padding: "16px 28px", borderRadius: 24, background: C.orange, color: "#fff", font: `800 44px ${DISPLAY}`, opacity: yawn, transform: `scale(${0.6 + 0.4 * yawn}) rotate(${(1 - yawn) * 8}deg)` }}>hoaam…</div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1210, textAlign: "center", font: `700 52px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink, opacity: close, transform: `translateY(${(1 - close) * 30}px)` }}>
        Bukan malas, <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue }}>belum ketemu caranya.</span>
      </div>
    </Scene>
  );
};

/* ---------- 3 · cara 1: mulai dari yang ia suka ---------- */
const BOOKS = [
  { k: "Komik", label: "KOMIK", c: "#E9524A", icon: "💥" },
  { k: "hewan", label: "CERITA HEWAN", c: "#2EB872", icon: "🦊" },
  { k: "bola", label: "BUKU BOLA", c: "#1F7FC4", icon: "⚽" },
];
const Cara1: React.FC = () => {
  const t = useT();
  return (
    <Scene win={S.c1}>
      <Pill t={t} start={S.c1[0] + 0.15} label="CARA 1 · MULAI DARI YANG IA SUKA" bg={C.blue} fg="#fff" />
      <div style={{ position: "absolute", left: 72, right: 72, top: 520, display: "flex", justifyContent: "space-between" }}>
        {BOOKS.map((b, i) => {
          const p = pop(t, at("l3", b.k), { damping: 11, stiffness: 180, mass: 0.7 });
          return (
            <div key={i} style={{ width: 290, height: 400, borderRadius: "14px 28px 28px 14px", background: `linear-gradient(150deg, ${b.c}, ${b.c}cc)`, boxShadow: "0 24px 50px rgba(29,29,31,.16), inset 14px 0 0 rgba(0,0,0,.12)", padding: "40px 26px 30px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: p, transform: `translateY(${(1 - p) * 120}px) rotate(${(i - 1) * 4}deg)` }}>
              <div style={{ fontSize: 110, lineHeight: 1 }}>{b.icon}</div>
              <div style={{ font: `800 36px/1.1 ${DISPLAY}`, color: "#fff", letterSpacing: "-.01em" }}>{b.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1060, textAlign: "center", font: `700 56px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink, opacity: pop(t, at("l3", "semuanya")) }}>
        Semuanya <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue }}>boleh.</span>
      </div>
    </Scene>
  );
};

/* ---------- 4 · cara 2: baca bergantian ---------- */
const Cara2: React.FC = () => {
  const t = useT();
  const tB = at("l4", "Bunda"), tA = at("l4", "anak");
  const book = pop(t, S.c2[0] + 0.2);
  const pB = ease(t, tB, tB + 0.5), pA = ease(t, tA, tA + 0.5);
  const lines = (n: number, col: string, p: number) => Array.from({ length: n }).map((_, i) => (
    <div key={i} style={{ height: 16, borderRadius: 8, margin: "0 0 18px", width: `${90 - (i % 3) * 12}%`, background: p > (i + 1) / (n + 1) ? col : "#E2DCCF" }} />
  ));
  return (
    <Scene win={S.c2}>
      <Pill t={t} start={S.c2[0] + 0.15} label="CARA 2 · BACA BERGANTIAN" bg={C.blue} fg="#fff" />
      <div style={{ position: "absolute", left: 72, right: 72, top: 500, height: 600, display: "flex", borderRadius: 32, overflow: "hidden", boxShadow: "0 24px 60px rgba(29,29,31,.12)", opacity: book, transform: `scale(${0.9 + 0.1 * book})` }}>
        <div style={{ flex: 1, background: "#FFFDF7", padding: "50px 40px", borderRight: "3px solid #EDE6D8" }}>
          <div style={{ font: `800 30px ${DISPLAY}`, color: C.orangeD, marginBottom: 26, opacity: pop(t, tB) }}>KAKAK / BUNDA</div>{lines(8, "#FFD27A", pB)}
        </div>
        <div style={{ flex: 1, background: "#FFFFFF", padding: "50px 40px" }}>
          <div style={{ font: `800 30px ${DISPLAY}`, color: C.blue, marginBottom: 26, opacity: pop(t, tA) }}>ANAK</div>{lines(8, "#A9DAFA", pA)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1150, textAlign: "center", font: `700 50px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink, opacity: pop(t, at("l4", "ringan,")) }}>
        Lebih ringan, <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue }}>nggak sendirian.</span>
      </div>
    </Scene>
  );
};

/* ---------- 5 · cara 3: ceritakan ulang ---------- */
const Cara3: React.FC = () => {
  const t = useT();
  const q = pop(t, at("l5", "Tanya"), { damping: 11, stiffness: 190, mass: 0.7 });
  const a = pop(t, at("l5", "seru") + 0.5, { damping: 11, stiffness: 190, mass: 0.7 });
  const ok = pop(t, at("l5", "paham"));
  return (
    <Scene win={S.c3}>
      <Pill t={t} start={S.c3[0] + 0.15} label="CARA 3 · AJAK CERITA ULANG" bg={C.blue} fg="#fff" />
      <div style={{ position: "absolute", left: 72, width: 720, top: 500, padding: "34px 40px", borderRadius: "40px 40px 40px 8px", background: "#fff", boxShadow: "0 20px 50px rgba(29,29,31,.10)", font: `700 52px/1.2 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink, opacity: q, transform: `scale(${0.7 + 0.3 * q})`, transformOrigin: "0 100%" }}>
        “Tadi bagian <span style={{ color: C.orange }}>paling seru</span> yang mana?”
      </div>
      <div style={{ position: "absolute", right: 72, width: 640, top: 790, padding: "30px 38px", borderRadius: "40px 40px 8px 40px", background: C.blue, color: "#fff", font: `700 46px/1.25 ${DISPLAY}`, opacity: a, transform: `scale(${0.7 + 0.3 * a})`, transformOrigin: "100% 100%" }}>
        “Pas rubahnya nolong temannya!” ⭐
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1080, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, opacity: ok }}>
        <Check s={56} /><span style={{ font: `800 46px ${DISPLAY}`, color: C.blueD }}>Kelihatan sudah paham atau belum</span>
      </div>
      <Char name="cast/tentor-dinda-point-med" x={250} bottom={1932} h={460} ar={680 / 790} enter={S.c3[0] + 0.3} noBob />
      <Char name="cast/sd-dimas-think-med" x={820} bottom={1932} h={420} ar={680 / 790} enter={S.c3[0] + 0.45} ph={1.1} noBob />
    </Scene>
  );
};

/* ---------- 6 · rekap ---------- */
const STEPS = ["Mulai dari yang ia suka", "Baca bergantian", "Ajak cerita ulang"];
const Recap: React.FC = () => {
  const t = useT();
  const tm = pop(t, at("l6", "Sepuluh"), { damping: 10, stiffness: 220, mass: 0.6 });
  return (
    <Scene win={S.recap}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 400, font: `700 84px/1.02 ${DISPLAY}`, letterSpacing: "-.045em", color: C.ink }}>
        3 cara <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue }}>betah membaca</span>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 600, display: "flex", flexDirection: "column", gap: 20 }}>
        {STEPS.map((s, i) => {
          const p = pop(t, S.recap[0] + 0.25 + i * 0.18);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, padding: "28px 34px", borderRadius: 30, background: "#fff", border: `3px solid ${C.line}`, opacity: p, transform: `translateX(${(1 - p) * -80}px)` }}>
              <span style={{ font: `italic 400 72px/1 ${SERIF}`, color: C.blue, width: 64 }}>{i + 1}</span>
              <span style={{ font: `800 44px/1.15 ${DISPLAY}`, letterSpacing: "-.025em", color: C.ink }}>{s}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1140, display: "flex", justifyContent: "center", opacity: tm, transform: `scale(${0.6 + 0.4 * tm})` }}>
        <div style={{ padding: "22px 40px", borderRadius: 999, background: C.blue, color: "#fff", font: `800 50px ${DISPLAY}`, boxShadow: "0 22px 50px rgba(31,127,196,.3)" }}>⏱ 10 menit setiap hari</div>
      </div>
    </Scene>
  );
};

/* ---------- 7 · CTA ---------- */
const Bookmark: React.FC<{ fill: number }> = ({ fill }) => (
  <svg width="96" height="112" viewBox="0 0 48 56"><path d="M8 4 H40 V52 L24 40 L8 52Z" fill={`rgba(255,255,255,${fill})`} stroke="#fff" strokeWidth="5" strokeLinejoin="round" /></svg>
);
const Cta: React.FC = () => {
  const t = useT();
  const head = pop(t, at("l7", "Simpan"));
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
  { at: at("l1", "membaca"), src: "pop", vol: 0.3 },
  { at: at("l1", "tiga"), src: "pop", vol: 0.4 },
  { at: S.dika[0], src: "whoosh", vol: 0.35 },
  { at: at("l2", "menguap"), src: "pop", vol: 0.3 },
  { at: S.c1[0], src: "whoosh", vol: 0.35 },
  { at: at("l3", "Komik"), src: "pop", vol: 0.25 },
  { at: at("l3", "hewan"), src: "pop", vol: 0.25 },
  { at: at("l3", "bola"), src: "pop", vol: 0.25 },
  { at: S.c2[0], src: "whoosh", vol: 0.35 },
  { at: S.c3[0], src: "whoosh", vol: 0.35 },
  { at: at("l5", "Tanya"), src: "pop", vol: 0.3 },
  { at: at("l5", "paham"), src: "ding", vol: 0.3 },
  { at: S.recap[0], src: "whoosh", vol: 0.3 },
  { at: at("l6", "Sepuluh"), src: "ding", vol: 0.3 },
  { at: S.cta[0], src: "whoosh", vol: 0.35 },
  { at: at("l7", "buat"), src: "pop", vol: 0.35 },
  { at: at("l7", "follow") + 0.4, src: "pop", vol: 0.45 },
  { at: at("l7", "follow") + 0.55, src: "ding", vol: 0.25 },
];

export const TipsNgajar02: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ fontFamily: DISPLAY, overflow: "hidden" }}>
      <style>{FONT_CSS}</style>
      <Background hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Hook />
      <Dika />
      <Cara1 />
      <Cara2 />
      <Cara3 />
      <Recap />
      <Cta />
      <Header label="TIPS NGAJAR #2" hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Subtitles words={T.WORDS} from={S.dika[0] + 0.1} to={S.cta[0]} />
      <Soundtrack vo="vo-tn02.wav" music="music.mp3" timing={timing as Timing} sfx={SFX} />
    </AbsoluteFill>
  );
};
