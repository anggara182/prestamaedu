// TRIK KILAT #2 — kali sebelas: pisahkan, jumlahkan, taruh di tengah. 3 contoh (11×23, 11×45, 11×36). Hook MCU + set.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import timing from "./timing-tk02.json";
import {
  C, DISPLAY, SERIF, makeTiming, useT, pop, ease, bob, Scene, Char, Background, Header, Subtitles,
  FollowButton, FONT_CSS, useFonts, Soundtrack, Timing,
} from "./kit";

const T = makeTiming(timing as Timing);
const { at, SEG } = T;
const S = {
  hook: [0, SEG.l2.start - 0.15],
  demo: [SEG.l2.start - 0.15, SEG.l5.start - 0.12],
  cta: [SEG.l5.start - 0.12, T.total],
} as const;

const Hook: React.FC = () => {
  const t = useT();
  const title = pop(t, at("l1", "Kali"), { damping: 12, stiffness: 200, mass: 0.6 });
  const key = pop(t, at("l1", "tanpa"), { damping: 10, stiffness: 220, mass: 0.6 });
  const bisa = pop(t, at("l1", "Bisa"), { damping: 9, stiffness: 240, mass: 0.6 });
  const desk = t >= 0.8 ? pop(t, 0.8, { damping: 15, stiffness: 120, mass: 0.9 }) : 0;
  return (
    <Scene win={S.hook}>
      <Img src={staticFile("v7/hook-set.svg")} style={{ position: "absolute", left: 0, top: -15, width: 1080, height: 1950, filter: "blur(9px)", opacity: 0.75 * ease(t, 0.2, 1.0) }} />
      <div style={{ position: "absolute", left: 72, top: 370, font: `600 34px ${DISPLAY}`, color: "#fff", opacity: ease(t, 0.1, 0.6) * 0.9 }}>Trik kilat · Matematika SD</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 450, textAlign: "center", color: "#fff" }}>
        <div style={{ font: `800 180px/0.95 ${DISPLAY}`, letterSpacing: "-.05em", opacity: title, transform: `scale(${0.6 + 0.4 * title})` }}>Kali 11</div>
        <div style={{ marginTop: 18, font: `italic 400 104px/1 ${SERIF}`, color: C.blueD, opacity: key, transform: `translateY(${(1 - key) * 40}px) rotate(${(1 - key) * -6}deg)` }}>tanpa coret-coret!</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", opacity: bisa, transform: `scale(${0.5 + 0.5 * bisa}) rotate(-4deg)` }}>
        <div style={{ padding: "16px 34px", borderRadius: 999, background: "#fff", color: C.orange, font: `800 60px/1 ${DISPLAY}`, boxShadow: "0 18px 40px rgba(120,60,0,.25)" }}>Bisa banget ⚡</div>
      </div>
      {t >= 0.8 ? <Img src={staticFile("v7/hook-tk02-fg.svg")} style={{ position: "absolute", left: 0, top: 1110, width: 1080, height: 810, transform: `translateY(${(1 - desk) * 520 + bob(t, 4, 2.2)}px)`, filter: "drop-shadow(0 -6px 40px rgba(120,50,0,.20))" }} /> : null}
    </Scene>
  );
};

type Ex = { n: number; start: number; split: number; sum: number; place: number; res: number };
const EXS: Ex[] = [
  { n: 23, start: SEG.l2.start, split: at("l2", "Pisahkan"), sum: at("l2", "Jumlahkan"), place: at("l2", "Taruh"), res: at("l2", "Hasilnya") },
  { n: 45, start: SEG.l3.start, split: at("l3", "Empat", 2) - 0.5, sum: at("l3", "Empat", 2), place: at("l3", "Taruh"), res: at("l3", "Hasilnya") },
  { n: 36, start: SEG.l4.start, split: at("l4", "Tiga", 2) - 0.5, sum: at("l4", "Tiga", 2), place: at("l4", "Hasilnya") - 0.5, res: at("l4", "Hasilnya") },
];
const Tile: React.FC<{ d: string | number; col: string; bg: string; s?: number }> = ({ d, col, bg, s = 1 }) => (
  <div style={{ width: 170 * s, height: 200 * s, borderRadius: 34 * s, background: bg, color: col, display: "grid", placeItems: "center", font: `800 ${130 * s}px/1 ${DISPLAY}`, letterSpacing: "-.04em", boxShadow: "0 18px 40px rgba(29,29,31,.10)" }}>{d}</div>
);
const Demo: React.FC = () => {
  const t = useT();
  let k = 0; EXS.forEach((e, i) => { if (t >= e.start - 0.12) k = i; });
  const ex = EXS[k];
  const a = Math.floor(ex.n / 10), b = ex.n % 10, s = a + b;
  const eq = pop(t, ex.start + 0.1);
  const sp = ease(t, ex.split, ex.split + 0.5);
  const sumP = pop(t, ex.sum, { damping: 10, stiffness: 220, mass: 0.6 });
  const place = ease(t, ex.place, ex.place + 0.5);
  const res = pop(t, ex.res, { damping: 10, stiffness: 220, mass: 0.6 });
  const gap = 60 + sp * 200;
  return (
    <Scene win={S.demo}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 410, textAlign: "center", font: `800 140px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.ink, opacity: eq, transform: `scale(${0.7 + 0.3 * eq})` }}>
        11 × {ex.n} = {res > 0.02 ? <span style={{ display: "inline-block", transform: `scale(${0.6 + 0.4 * res})` }}><span style={{ color: C.blue }}>{a}</span><span style={{ color: C.orange }}>{s}</span><span style={{ color: C.blue }}>{b}</span></span> : <span style={{ color: C.muted }}>?</span>}
      </div>
      <div style={{ position: "absolute", left: 72, top: 590, display: "flex", gap: 10 }}>
        {EXS.map((e, i) => <span key={i} style={{ width: 16, height: 16, borderRadius: "50%", background: i <= k ? C.orange : C.line }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, height: 260 }}>
        <div style={{ position: "absolute", left: 540 - 85 - gap / 2 - 85, top: 0 }}><Tile d={a} col="#fff" bg={C.blue} /></div>
        <div style={{ position: "absolute", left: 540 + gap / 2, top: 0 }}><Tile d={b} col="#fff" bg={C.blue} /></div>
        <div style={{ position: "absolute", left: 540 - 85 * 0.8, top: 20 + (1 - place) * 200, opacity: place > 0.01 ? Math.min(1, place * 3) : 0, transform: `scale(${(0.6 + 0.4 * sumP) * 0.8})` }}><Tile d={s} col="#fff" bg={C.orange} /></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1010, display: "flex", justifyContent: "center", opacity: sumP * (1 - 0.3 * place) }}>
        <div style={{ padding: "16px 34px", borderRadius: 999, background: C.tintO, color: "#9A5400", font: `800 56px/1 ${DISPLAY}` }}>{a} + {b} = {s}</div>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1150, textAlign: "center", font: `700 46px/1.25 ${DISPLAY}`, color: C.blueD, opacity: place }}>
        Jumlahnya <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.orangeD }}>ditaruh di tengah</span>
      </div>
    </Scene>
  );
};

const Cta: React.FC = () => {
  const t = useT();
  const q = pop(t, at("l5", "sebelas"));
  const cm = pop(t, at("l5", "Tulis"));
  const biar = pop(t, at("l5", "biar"));
  return (
    <Scene win={S.cta}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, textAlign: "center", font: `800 160px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: "#fff", opacity: q, transform: `scale(${0.6 + 0.4 * q})` }}>
        11 × 27 = <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blueD }}>?</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, display: "flex", justifyContent: "center", opacity: cm, transform: `translateY(${(1 - cm) * 40}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 30px", borderRadius: 26, background: "rgba(255,255,255,.18)", border: "3px solid rgba(255,255,255,.7)", font: `700 42px ${DISPLAY}`, color: "#fff" }}>
          <svg width="48" height="48" viewBox="0 0 48 48"><path d="M8 10 H40 V32 H22 L12 40 V32 H8Z" fill="#fff" /></svg>
          Tulis jawabanmu di komentar
        </div>
      </div>
      <FollowButton t={t} tFollow={at("l5", "follow")} top={850} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 1000, textAlign: "center", font: `600 44px/1.25 ${DISPLAY}`, color: "#fff", opacity: biar, transform: `translateY(${(1 - biar) * 30}px)` }}>biar nggak ketinggalan trik kilat lainnya</div>
      <Char name="cast/sd-tari-cheer-med" x={330} bottom={1932} h={640} ar={680 / 790} enter={S.cta[0] + 0.5} />
      <Char name="cast/sd-rendi-wave-med" x={760} bottom={1932} h={640} ar={680 / 790} enter={S.cta[0] + 0.75} ph={1.3} />
    </Scene>
  );
};

const SFX = [
  { at: at("l1", "Kali"), src: "pop", vol: 0.4 },
  { at: at("l1", "Bisa"), src: "pop", vol: 0.35 },
  { at: S.demo[0], src: "whoosh", vol: 0.35 },
  ...EXS.flatMap((e) => [
    { at: e.split, src: "whoosh", vol: 0.25 },
    { at: e.sum, src: "pop", vol: 0.3 },
    { at: e.place, src: "pop", vol: 0.25 },
    { at: e.res, src: "ding", vol: 0.4 },
  ]),
  { at: S.cta[0], src: "whoosh", vol: 0.35 },
  { at: at("l5", "follow") + 0.4, src: "pop", vol: 0.45 },
  { at: at("l5", "follow") + 0.55, src: "ding", vol: 0.25 },
];

export const TrikKilat02: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ fontFamily: DISPLAY, overflow: "hidden" }}>
      <style>{FONT_CSS}</style>
      <Background hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Hook />
      <Demo />
      <Cta />
      <Header label="TRIK KILAT #2" hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Subtitles words={T.WORDS} from={S.demo[0] + 0.1} to={S.cta[0]} />
      <Soundtrack vo="vo-tk02.wav" music="music.mp3" timing={timing as Timing} sfx={SFX} />
    </AbsoluteFill>
  );
};
