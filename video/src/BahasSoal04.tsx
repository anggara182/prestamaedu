// BAHAS SOAL #4 — arti kata dari konteks ("gigih"). Template Bahas Soal final; hook medium close-up + set (aturan 19 Nov).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import timing from "./timing-bs04.json";
import {
  C, DISPLAY, SERIF, makeTiming, useT, pop, ease, bob, Scene, Char, Background, Header, Subtitles, Badge, Confetti, Pill,
  FollowButton, FONT_CSS, useFonts, Soundtrack, Timing,
} from "./kit";

const T = makeTiming(timing as Timing);
const { at, SEG } = T;
const S = {
  hook: [0, SEG.l2.start - 0.15],
  soal: [SEG.l2.start - 0.15, SEG.l3.start - 0.12],
  visual: [SEG.l3.start - 0.12, SEG.l4.start - 0.12],
  praktik: [SEG.l4.start - 0.12, SEG.l5.start - 0.12],
  jawab: [SEG.l5.start - 0.12, SEG.l6.start - 0.12],
  cta: [SEG.l6.start - 0.12, T.total],
} as const;
const HL = (p: number, c = "rgba(243,154,30,.5)"): React.CSSProperties => ({ backgroundImage: `linear-gradient(transparent 58%, ${c} 58%)`, backgroundRepeat: "no-repeat", backgroundSize: `${p * 100}% 100%` });

const HookDesk: React.FC<{ t: number; enter: number }> = ({ t, enter }) => {
  if (t < enter) return null;
  const p = pop(t, enter, { damping: 15, stiffness: 120, mass: 0.9 });
  return <Img src={staticFile("v7/hook-bs04-fg.svg")} style={{ position: "absolute", left: 0, top: 1110, width: 1080, height: 810, transform: `translateY(${(1 - p) * 520 + bob(t, 4, 2.2)}px)`, filter: "drop-shadow(0 -6px 40px rgba(120,50,0,.20))" }} />;
};

/* ---------- 1 · hook (mitos) ---------- */
const Hook: React.FC = () => {
  const t = useT();
  const tStamp = at("l1", "Belum");
  const shake = t > tStamp && t < tStamp + 0.45 ? Math.sin((t - tStamp) * 70) * 18 * (1 - (t - tStamp) / 0.45) : 0;
  const words: [string, string][] = [["Arti", "Arti"], ["kata", "kata"], ["sulit", "sulit"], ["harus", "harus"], ["dicari", "dicari"], ["di", "di"], ["kamus.", "kamus"]];
  const yakin = pop(t, at("l1", "Yakin"), { damping: 9, stiffness: 220, mass: 0.6 });
  const stamp = pop(t, tStamp, { damping: 10, stiffness: 260, mass: 0.6 });
  const strike = ease(t, tStamp, tStamp + 0.4);
  return (
    <Scene win={S.hook} shake={shake}>
      <Img src={staticFile("v7/hook-set.svg")} style={{ position: "absolute", left: 0, top: -15, width: 1080, height: 1950, filter: "blur(9px)", opacity: 0.75 * ease(t, 0.2, 1.0) }} />
      <div style={{ position: "absolute", left: 72, top: 370, font: `600 34px ${DISPLAY}`, color: "#fff", opacity: ease(t, 0.1, 0.6) * 0.9 }}>TKA SD · Bahasa Indonesia · Arti kata</div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 450, textAlign: "center", font: `700 104px/1.04 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>
        {words.map(([w, k], i) => {
          const p = pop(t, at("l1", k), { damping: 12, stiffness: 200, mass: 0.6 });
          const key = k === "harus";
          return (
            <span key={i} style={{ position: "relative", display: "inline-block", margin: "0 12px", opacity: p, transform: `translateY(${(1 - p) * 50}px) scale(${0.7 + 0.3 * p})`, fontFamily: key ? SERIF : undefined, fontStyle: key ? "italic" : undefined, fontWeight: key ? 400 : undefined, color: key ? C.blueD : undefined }}>
              {w}
              {key ? <span style={{ position: "absolute", left: -6, right: -6, top: "55%", height: 12, borderRadius: 6, background: C.red, transform: `scaleX(${strike})`, transformOrigin: "left" }} /> : null}
            </span>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", font: `700 140px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff", opacity: yakin, transform: `scale(${0.5 + 0.5 * yakin}) rotate(${(1 - yakin) * -8}deg)` }}>Yakin?</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 975, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "14px 34px", border: `9px solid ${C.red}`, borderRadius: 20, background: "rgba(255,255,255,.95)", color: C.red, font: "800 60px/1 Montserrat", opacity: stamp, transform: `scale(${2.4 - 1.4 * stamp}) rotate(-6deg)` }}>BELUM TENTU!</div>
      </div>
      <HookDesk t={t} enter={0.9} />
    </Scene>
  );
};

/* ---------- 2 · soal (adegan hujan) ---------- */
const OPTS = ["malas", "pantang menyerah", "terburu-buru", "sedih"];
const Rain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg style={{ position: "absolute", inset: 0 }} width="936" height="380" viewBox="0 0 936 380">
      {Array.from({ length: 46 }).map((_, i) => {
        const x = (i * 97) % 936, y = ((i * 53 + f * 22) % 460) - 60;
        return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 34} stroke="#CFE7FA" strokeWidth="4" strokeLinecap="round" opacity="0.8" />;
      })}
    </svg>
  );
};
const Soal: React.FC = () => {
  const t = useT();
  const tOpts = at("l2", "Kata", 1);
  const hl = ease(t, at("l2", "gigih"), at("l2", "gigih") + 0.4);
  const panel = pop(t, S.soal[0] + 0.1);
  const walk = ease(t, S.soal[0], at("l2", "Ia")) * 260;
  return (
    <Scene win={S.soal}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 390, height: 380, borderRadius: 32, overflow: "hidden", background: "linear-gradient(180deg,#7C93AD,#A9BCD0)", boxShadow: "0 24px 60px rgba(29,29,31,.12)", opacity: panel }}>
        <div style={{ position: "absolute", right: 60, bottom: 40, width: 230, height: 170, background: "#F6EBDD", borderRadius: 10 }}>
          <div style={{ position: "absolute", left: -20, right: -20, top: -60, height: 70, background: "#C9786B", clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 18, textAlign: "center", font: `800 26px ${DISPLAY}`, color: C.blueD }}>SEKOLAH</div>
          <div style={{ position: "absolute", left: 90, bottom: 0, width: 50, height: 80, background: "#B07A4A", borderRadius: "8px 8px 0 0" }} />
        </div>
        <div style={{ position: "absolute", left: 30 + walk, bottom: -150, width: 300, height: 352 }}>
          <svg style={{ position: "absolute", left: 30, top: -30, overflow: "visible" }} width="240" height="140" viewBox="-120 -70 240 140">
            <path d="M-118 10 Q0 -130 118 10 Q88 -6 59 10 Q30 -6 0 10 Q-30 -6 -59 10 Q-88 -6 -118 10Z" fill={C.orange} />
            <line x1="0" y1="8" x2="0" y2="120" stroke="#3A2A26" strokeWidth="6" />
          </svg>
          <Img src={staticFile("v7/w3-dimas-mikir.svg")} style={{ position: "absolute", left: 0, top: 30, width: 300 }} />
        </div>
        <Rain />
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 800, background: "#fff", borderRadius: 36, padding: "32px 40px", boxShadow: "0 24px 60px rgba(29,29,31,.08)" }}>
        <div style={{ font: `700 24px ${DISPLAY}`, letterSpacing: ".07em", color: C.orangeD, marginBottom: 14 }}>ARTI KATA</div>
        <p style={{ margin: "0 0 18px", font: `500 36px/1.42 ${DISPLAY}`, letterSpacing: "-.01em", color: C.ink }}>
          Meskipun hujan deras, Bima tetap berangkat ke sekolah. Ia <b style={HL(hl)}>gigih</b> karena tidak mau ketinggalan ujian.
        </p>
        <p style={{ margin: 0, font: `700 40px/1.3 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}>Kata <b>gigih</b> paling tepat berarti …</p>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1185, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {OPTS.map((o, i) => {
          const p = pop(t, tOpts + 0.12 * i);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 22px", borderRadius: 24, background: "#fff", border: `2px solid ${C.line}`, font: `700 34px/1.2 ${DISPLAY}`, letterSpacing: "-.02em", opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
              <Badge L={"ABCD"[i]} />{o}
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

/* ---------- 3 · cara 1 · lihat petunjuknya ---------- */
const Visual: React.FC = () => {
  const t = useT();
  const pH = ease(t, at("l3", "Hujan"), at("l3", "Hujan") + 0.5);
  const lH = pop(t, at("l3", "rintangan"));
  const pT = ease(t, at("l3", "tetap"), at("l3", "tetap") + 0.5);
  const lT = pop(t, at("l3", "berangkat") + 0.2);
  const res = pop(t, at("l3", "artinya"), { damping: 10, stiffness: 220, mass: 0.6 });
  return (
    <Scene win={S.visual}>
      <Pill t={t} start={S.visual[0] + 0.15} label="CARA 1 · LIHAT PETUNJUKNYA" bg={C.blue} fg="#fff" />
      <div style={{ position: "absolute", left: 72, right: 72, top: 500, background: "#fff", borderRadius: 36, padding: "56px 50px", boxShadow: "0 24px 60px rgba(29,29,31,.08)", font: `600 54px/1.6 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}>
        Meskipun <span style={HL(pH)}>hujan deras</span>, Bima <span style={HL(pT, "rgba(31,127,196,.35)")}>tetap berangkat</span> ke sekolah. Ia <b style={{ color: C.blue }}>gigih</b> …
      </div>
      <div style={{ position: "absolute", left: 90, top: 920, padding: "14px 26px", borderRadius: 999, background: C.tintO, color: "#9A5400", font: `800 38px ${DISPLAY}`, opacity: lH, transform: `scale(${0.6 + 0.4 * lH})` }}>🌧 rintangan</div>
      <div style={{ position: "absolute", right: 90, top: 920, padding: "14px 26px", borderRadius: 999, background: C.tintB, color: C.blueD, font: `800 38px ${DISPLAY}`, opacity: lT, transform: `scale(${0.6 + 0.4 * lT})` }}>🚶 tetap jalan</div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1070, padding: "34px 40px", borderRadius: 32, background: C.blue, color: "#fff", textAlign: "center", font: `800 56px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", opacity: res, transform: `translateY(${(1 - res) * 60}px)` }}>
        gigih = <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400 }}>tidak mudah menyerah</span>
      </div>
    </Scene>
  );
};

/* ---------- 4 · cara 2 · coba langsung (ganti kata) ---------- */
const TRY = [{ k: "malas", w: "malas", ok: false }, { k: "terburu-buru", w: "terburu-buru", ok: false }, { k: "pantang", w: "pantang menyerah", ok: true }];
const Praktik: React.FC = () => {
  const t = useT();
  const times = TRY.map((x) => at("l4", x.k));
  let cur = -1; times.forEach((tt, i) => { if (t >= tt) cur = i; });
  const cx = cur >= 0 ? TRY[cur] : null;
  const verdict = cur >= 0 ? pop(t, times[cur] + 0.45, { damping: 10, stiffness: 240, mass: 0.6 }) : 0;
  const swap = cur >= 0 ? pop(t, times[cur], { damping: 12, stiffness: 220, mass: 0.6 }) : 0;
  const konsep = pop(t, at("l4", "disebut"));
  return (
    <Scene win={S.praktik}>
      <Pill t={t} start={S.praktik[0] + 0.15} label="CARA 2 · GANTI KATANYA" bg={C.blue} fg="#fff" />
      <div style={{ position: "absolute", left: 72, right: 72, top: 520, background: "#fff", borderRadius: 36, padding: "60px 50px", boxShadow: "0 24px 60px rgba(29,29,31,.08)", font: `600 58px/1.5 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink, textAlign: "center" }}>
        Ia <span style={{ display: "inline-block", minWidth: 300, padding: "0 18px", borderRadius: 18, background: cx ? (verdict > 0.5 ? (cx.ok ? "#DFF3E6" : "#FBE3E1") : C.tintB) : "#EFEDE6", color: cx ? (cx.ok ? "#1E8A4C" : C.ink) : C.muted, transform: `scale(${0.85 + 0.15 * swap})` }}>{cx ? cx.w : "…"}</span>
        <br />karena tidak mau ketinggalan ujian.
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, display: "flex", justifyContent: "center", gap: 26 }}>
        {TRY.map((x, i) => {
          const done = cur > i || (cur === i && verdict > 0.5);
          return <div key={i} style={{ padding: "14px 24px", borderRadius: 999, font: `800 34px ${DISPLAY}`, background: done ? (x.ok ? "#1E8A4C" : C.red) : "#fff", color: done ? "#fff" : C.muted, border: `2px solid ${done ? "transparent" : C.line}`, opacity: t >= times[i] ? 1 : 0.35 }}>{x.w} {done ? (x.ok ? "✓" : "✗") : ""}</div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1060, background: C.tintO, borderRadius: 32, padding: "30px 38px", opacity: konsep, transform: `translateY(${(1 - konsep) * 50}px)` }}>
        <div style={{ font: `700 26px ${DISPLAY}`, letterSpacing: ".07em", color: "#9A5400", marginBottom: 10 }}>NAMANYA</div>
        <div style={{ font: `800 54px/1.15 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink }}>Petunjuk <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.orangeD }}>konteks</span></div>
        <div style={{ marginTop: 8, font: `500 32px/1.35 ${DISPLAY}`, color: C.muted }}>Arti kata ditebak dari kalimat di sekitarnya.</div>
      </div>
    </Scene>
  );
};

/* ---------- 5 · jawaban ---------- */
const Jawab: React.FC = () => {
  const t = useT();
  const tJ = at("l5", "jawabannya");
  const tB = at("l5", "B");
  const num = pop(t, tJ, { damping: 10, stiffness: 200, mass: 0.6 });
  const bOn = pop(t, tB, { damping: 9, stiffness: 220, mass: 0.6 });
  const trik = pop(t, at("l5", "Trik"));
  const hl1 = ease(t, at("l5", "cari"), at("l5", "cari") + 0.6);
  const hl2 = ease(t, at("l5", "ganti"), at("l5", "ganti") + 0.5);
  return (
    <Scene win={S.jawab}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, textAlign: "center", opacity: num, transform: `scale(${0.6 + 0.4 * num})` }}>
        <span style={{ font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.blue }}>pantang </span>
        <span style={{ font: `italic 400 110px/1 ${SERIF}`, color: C.ink }}>menyerah</span>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 600, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
        {"ABCD".split("").map((L, i) => {
          const p = pop(t, tJ + i * 0.08); const isB = L === "B";
          return <div key={L} style={{ display: "grid", placeItems: "center", height: 150, borderRadius: 28, font: `700 64px ${DISPLAY}`, background: isB ? `rgba(31,127,196,${bOn})` : "#fff", color: isB && bOn > 0.5 ? "#fff" : C.ink, border: `2px solid ${isB && bOn > 0.5 ? C.blue : C.line}`, opacity: p * (isB ? 1 : 1 - 0.55 * bOn), transform: `scale(${(0.6 + 0.4 * p) * (isB ? 1 + 0.14 * bOn : 1)})`, boxShadow: isB ? `0 20px 44px rgba(31,127,196,${0.35 * bOn})` : "none" }}>{L}</div>;
        })}
      </div>
      <Confetti t={t} start={tB} x={420} y={675} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 850, background: C.tintB, borderRadius: 36, padding: "44px 46px", opacity: trik, transform: `translateY(${(1 - trik) * 120}px)` }}>
        <div style={{ font: `700 28px ${DISPLAY}`, letterSpacing: ".07em", color: C.blueD, marginBottom: 18 }}>TRIK CEPAT</div>
        <div style={{ font: `700 50px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink }}>
          <span style={HL(hl1)}>Cari kata petunjuk di sekitarnya,</span><br />
          <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue, ...HL(hl2) }}>lalu coba ganti dengan pilihan.</span>
        </div>
      </div>
    </Scene>
  );
};

/* ---------- 6 · CTA ---------- */
const Cta: React.FC = () => {
  const t = useT();
  const head = ["Jawabanmu", "tadi", "bener", "nggak?"];
  const biar = pop(t, at("l6", "biar"));
  return (
    <Scene win={S.cta}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 520, textAlign: "center", font: `700 110px/1.02 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>
        {head.map((w) => { const p = pop(t, at("l6", w)); return <span key={w} style={{ display: "inline-block", margin: "0 14px", opacity: p, transform: `translateY(${(1 - p) * 60}px) scale(${0.7 + 0.3 * p})` }}>{w}</span>; })}
      </div>
      <FollowButton t={t} tFollow={at("l6", "Follow")} top={800} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 950, textAlign: "center", font: `600 46px/1.25 ${DISPLAY}`, color: "#fff", opacity: biar, transform: `translateY(${(1 - biar) * 30}px)` }}>biar nggak ketinggalan materi lain</div>
      <Char name="cast/tentor-laila-wave-med" x={360} bottom={1932} h={800} ar={680 / 790} enter={S.cta[0] + 0.5} />
      <Char name="cast/sd-nisa-cheer-med" x={760} bottom={1932} h={680} ar={680 / 790} enter={S.cta[0] + 0.75} ph={1.3} />
    </Scene>
  );
};

const SFX = [
  { at: at("l1", "Arti"), src: "pop", vol: 0.35 },
  { at: at("l1", "Yakin"), src: "pop", vol: 0.4 },
  { at: at("l1", "Belum"), src: "thump", vol: 0.7 },
  { at: S.soal[0], src: "whoosh", vol: 0.35 },
  { at: at("l2", "Kata", 1), src: "pop", vol: 0.3 },
  { at: S.visual[0], src: "whoosh", vol: 0.35 },
  { at: at("l3", "rintangan"), src: "pop", vol: 0.3 },
  { at: at("l3", "artinya"), src: "ding", vol: 0.3 },
  { at: S.praktik[0], src: "whoosh", vol: 0.35 },
  { at: at("l4", "malas") + 0.45, src: "pop", vol: 0.25 },
  { at: at("l4", "terburu-buru") + 0.45, src: "pop", vol: 0.25 },
  { at: at("l4", "pantang") + 0.45, src: "ding", vol: 0.35 },
  { at: S.jawab[0], src: "whoosh", vol: 0.35 },
  { at: at("l5", "B"), src: "ding", vol: 0.45 },
  { at: S.cta[0], src: "whoosh", vol: 0.35 },
  { at: at("l6", "Follow") + 0.4, src: "pop", vol: 0.45 },
  { at: at("l6", "Follow") + 0.55, src: "ding", vol: 0.25 },
];

export const BahasSoal04: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ fontFamily: DISPLAY, overflow: "hidden" }}>
      <style>{FONT_CSS}</style>
      <Background hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Hook />
      <Soal />
      <Visual />
      <Praktik />
      <Jawab />
      <Cta />
      <Header label="BAHAS SOAL #4" hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Subtitles words={T.WORDS} from={S.soal[0] + 0.1} to={S.cta[0]} />
      <Soundtrack vo="vo-bs04.wav" music="music.mp3" timing={timing as Timing} sfx={SFX} />
    </AbsoluteFill>
  );
};
