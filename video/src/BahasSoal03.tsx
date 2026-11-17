// BAHAS SOAL #3 — soal cerita dua langkah (donat). Final Bahas Soal template; visuals keyed to VO words (timing-bs03.json).
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "./timing-bs03.json";
import { IbuStory } from "./story";
import {
  C, DISPLAY, SERIF, makeTiming, useT, pop, ease, Scene, Char, Pill, Background, Header, Subtitles, Badge, Confetti,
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

/* ---------- donut graphics ---------- */
const GLAZE = ["#F28CB1", "#7B4A2E", "#FFE27A", "#9FD3F5"];
const Donut: React.FC<{ r?: number; c?: string }> = ({ r = 34, c = GLAZE[0] }) => (
  <svg width={r * 2.2} height={r * 2.2} viewBox="-44 -44 88 88" style={{ display: "block" }}>
    <circle r="40" fill="#E0A45E" />
    <path d="M-37 -4 Q-40 -38 0 -38 Q40 -38 37 -4 Q20 10 0 2 Q-20 10 -37 -4Z" fill={c} />
    <circle r="12" fill="#FFFDF7" />
    <rect x="-24" y="-24" width="9" height="4" rx="2" fill="#fff" transform="rotate(20 -20 -22)" />
    <rect x="10" y="-28" width="9" height="4" rx="2" fill={C.blue} transform="rotate(-30 14 -26)" />
    <rect x="22" y="-10" width="9" height="4" rx="2" fill="#2EB872" transform="rotate(60 26 -8)" />
  </svg>
);

/* ---------- scene 1: hook (myth) ---------- */
const Hook: React.FC = () => {
  const t = useT();
  const tStamp = at("l1", "Belum");
  const shake = t > tStamp && t < tStamp + 0.45 ? Math.sin((t - tStamp) * 70) * 18 * (1 - (t - tStamp) / 0.45) : 0;
  const words: [string, string][] = [["Ada", "Ada"], ["kata", "kata"], ["“sisa”,", "sisa"], ["pasti", "pasti"], ["langsung", "langsung"], ["dikurangi.", "dikurangi"]];
  const yakin = pop(t, at("l1", "Yakin"), { damping: 9, stiffness: 220, mass: 0.6 });
  const stamp = pop(t, tStamp, { damping: 10, stiffness: 260, mass: 0.6 });
  const strike = ease(t, tStamp, tStamp + 0.4);
  return (
    <Scene win={S.hook} shake={shake}>
      <div style={{ position: "absolute", left: 72, top: 370, font: `600 34px ${DISPLAY}`, color: "#fff", opacity: ease(t, 0.1, 0.6) * 0.9 }}>TKA SD · Matematika · Soal cerita</div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 450, textAlign: "center", font: `700 104px/1.04 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>
        {words.map(([w, k], i) => {
          const p = pop(t, at("l1", k), { damping: 12, stiffness: 200, mass: 0.6 });
          const key = k === "langsung";
          return (
            <span key={i} style={{ position: "relative", display: "inline-block", margin: "0 12px", opacity: p, transform: `translateY(${(1 - p) * 50}px) scale(${0.7 + 0.3 * p})`, fontFamily: key ? SERIF : undefined, fontStyle: key ? "italic" : undefined, fontWeight: key ? 400 : undefined, color: key ? C.blueD : undefined }}>
              {w}
              {key ? <span style={{ position: "absolute", left: -6, right: -6, top: "55%", height: 12, borderRadius: 6, background: C.red, transform: `scaleX(${strike})`, transformOrigin: "left" }} /> : null}
            </span>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center", font: `700 150px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: "#fff", opacity: yakin, transform: `scale(${0.5 + 0.5 * yakin}) rotate(${(1 - yakin) * -8}deg)` }}>Yakin?</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1010, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "14px 34px", border: `9px solid ${C.red}`, borderRadius: 20, background: "rgba(255,255,255,.95)", color: C.red, font: "800 64px/1 Montserrat", opacity: stamp, transform: `scale(${2.4 - 1.4 * stamp}) rotate(-6deg)` }}>BELUM TENTU!</div>
      </div>
      <Char name="cast/sd-dimas-think-med" x={540} bottom={1932} h={780} ar={680 / 790} enter={0.9} />
    </Scene>
  );
};

/* ---------- scene 2: soal ---------- */
const OPTS = ["1 donat", "15 donat", "24 donat", "33 donat"];
const Soal: React.FC = () => {
  const t = useT();
  const tOpts = at("l2", "Berapa");
  const hl = ease(t, at("l2", "sisa"), at("l2", "sisa") + 0.4);
  return (
    <Scene win={S.soal}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 390, height: 400, borderRadius: 32, overflow: "hidden", boxShadow: "0 24px 60px rgba(29,29,31,.12)" }}>
        <IbuStory t={t} T={{ a0: SEG.l2.start - 0.15, boxes: at("l2", "empat"), kotak: at("l2", "kotak"), b0: at("l2", "Setiap") - 0.1, lid: at("l2", "Setiap") + 0.1, six: at("l2", "enam"), c0: at("l2", "Sembilan") - 0.1, nine: at("l2", "Sembilan"), tetangga: at("l2", "tetangga"), sisa: at("l2", "sisa"), end: SEG.l3.start }} />
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 818, background: "#fff", borderRadius: 36, padding: "32px 40px", boxShadow: "0 24px 60px rgba(29,29,31,.08)" }}>
        <div style={{ font: `700 24px ${DISPLAY}`, letterSpacing: ".07em", color: C.orangeD, marginBottom: 14 }}>SOAL CERITA</div>
        <p style={{ margin: "0 0 18px", font: `500 36px/1.42 ${DISPLAY}`, letterSpacing: "-.01em", color: C.ink }}>
          Ibu membeli <b>4 kotak</b> donat. Setiap kotak berisi <b>6 donat</b>. Sebanyak <b>9 donat</b> dibagikan ke tetangga.
        </p>
        <p style={{ margin: 0, font: `700 40px/1.3 ${DISPLAY}`, letterSpacing: "-.02em", color: C.ink }}>
          Berapa <span style={{ backgroundImage: "linear-gradient(transparent 58%, rgba(243,154,30,.45) 58%)", backgroundRepeat: "no-repeat", backgroundSize: `${hl * 100}% 100%` }}>sisa donat</span> Ibu?
        </p>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1178, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {OPTS.map((o, i) => {
          const p = pop(t, tOpts + 0.12 * i);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 22px", borderRadius: 24, background: "#fff", border: `2px solid ${C.line}`, font: `700 36px/1.2 ${DISPLAY}`, letterSpacing: "-.02em", opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
              <Badge L={"ABCD"[i]} />{o}
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

/* ---------- scene 3: cara 1 · lihat gambarnya (4 boxes x 6 donuts, 9 go to the neighbour) ---------- */
const BOX_W = 440, BOX_H = 220, GX = 72, GY = 480, GAP = 56;
const boxPos = (b: number) => ({ x: GX + (b % 2) * (BOX_W + GAP), y: GY + Math.floor(b / 2) * (BOX_H + 48) });
const donutPos = (b: number, j: number) => { const p = boxPos(b); return { x: p.x + 46 + (j % 3) * 126, y: p.y + 12 + Math.floor(j / 3) * 84 }; };
// the 9 given away: all of box 4 and 3 from box 3
const GIVEN = [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [2, 3], [2, 4], [2, 5]];
const PLATE = { x: 560, y: 1150 };
const platePos = (k: number) => ({ x: PLATE.x + 60 + (k % 3) * 104, y: PLATE.y + 16 + Math.floor(k / 3) * 70 });
const Visual: React.FC = () => {
  const t = useT();
  const tBox = at("l3", "empat");
  const tSix = at("l3", "enam");
  const tAll = at("l3", "semuanya");
  const tGive = at("l3", "Sembilan");
  const tLeft = at("l3", "lima");
  const eq = pop(t, tAll);
  const plate = pop(t, tGive - 0.2);
  const left = pop(t, tLeft, { damping: 10, stiffness: 220, mass: 0.6 });
  return (
    <Scene win={S.visual}>
      <Pill t={t} start={S.visual[0] + 0.15} label="CARA 1 · LIHAT GAMBARNYA" bg={C.tintB} fg={C.blueD} />
      {[0, 1, 2, 3].map((b) => {
        const p = pop(t, tBox + b * 0.12);
        const { x, y } = boxPos(b);
        return (
          <div key={b} style={{ position: "absolute", left: x, top: y, width: BOX_W, height: BOX_H, borderRadius: 22, background: "#FFF6E8", border: "4px solid #E2CDAA", opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -4, height: 40, borderRadius: "0 0 20px 20px", background: C.orange, color: "#fff", font: `800 22px ${DISPLAY}`, letterSpacing: ".2em", display: "grid", placeItems: "center" }}>KOTAK {b + 1}</div>
          </div>
        );
      })}
      {/* plate for the neighbour */}
      <div style={{ position: "absolute", left: PLATE.x, top: PLATE.y, width: 410, height: 220, borderRadius: 120, background: "#fff", border: `4px solid ${C.line}`, opacity: plate, transform: `scale(${0.8 + 0.2 * plate})` }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: -52, textAlign: "center", font: `700 28px ${DISPLAY}`, color: C.orangeD }}>Untuk tetangga: 9</div>
      </div>
      {[0, 1, 2, 3].flatMap((b) => [0, 1, 2, 3, 4, 5].map((j) => {
        const gi = GIVEN.findIndex(([gb, gj]) => gb === b && gj === j);
        const p = pop(t, tSix + (b * 6 + j) * 0.025);
        const from = donutPos(b, j);
        const m = gi >= 0 ? ease(t, tGive + gi * 0.06, tGive + gi * 0.06 + 0.7) : 0;
        const to = gi >= 0 ? platePos(gi) : from;
        const x = from.x + (to.x - from.x) * m, y = from.y + (to.y - from.y) * m - Math.sin(m * Math.PI) * 120;
        const glow = gi < 0 ? left : 0;
        return (
          <div key={`${b}-${j}`} style={{ position: "absolute", left: x, top: y, opacity: p, transform: `scale(${(0.4 + 0.6 * p) * (1 + 0.08 * glow)})`, filter: glow > 0.5 ? "drop-shadow(0 0 10px rgba(31,127,196,.55))" : "none" }}>
            <Donut r={36} c={GLAZE[(b + j) % 4]} />
          </div>
        );
      }))}
      {/* 4 x 6 = 24 */}
      <div style={{ position: "absolute", left: 72, top: 1150, width: 460, opacity: eq, transform: `translateY(${(1 - eq) * 30}px)` }}>
        <div style={{ font: `800 64px/1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink }}>4 × 6 = <span style={{ color: C.blue }}>24</span></div>
        <div style={{ marginTop: 20, font: `800 56px/1 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink, opacity: left }}>24 − 9 = <span style={{ color: C.blue }}>15</span></div>
      </div>
    </Scene>
  );
};

/* ---------- scene 4: cara 2 · tutup botol ---------- */
const CAP = 104, CG = 26, CX = (1080 - (6 * CAP + 5 * CG)) / 2, CY = 500;
const CAP_COL = [C.blue, C.orange, C.green, "#E9524A"];
const capRemoved = (r: number, c: number) => r === 3 || (r === 2 && c >= 3);
const Praktik: React.FC = () => {
  const t = useT();
  const tRows = at("l4", "Susun");
  const tSix = at("l4", "enam");
  const tTake = at("l4", "Ambil");
  const tCount = at("l4", "hitung");
  const tFifteen = at("l4", "lima");
  const tConcept = at("l4", "Ini");
  const tMul = at("l4", "Kalikan");
  const tSub = at("l4", "kurangi");
  const big = pop(t, tFifteen, { damping: 10, stiffness: 220, mass: 0.6 });
  const concept = pop(t, tConcept);
  const s1 = pop(t, tMul), s2 = pop(t, tSub);
  let n = 0;
  return (
    <Scene win={S.praktik}>
      <Pill t={t} start={S.praktik[0] + 0.15} label="CARA 2 · PAKAI TUTUP BOTOL" bg={C.tintO} fg="#9A5400" />
      {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4, 5].map((c) => {
        const removed = capRemoved(r, c);
        const idx = removed ? -1 : n++;
        const p = pop(t, Math.min(tRows + r * 0.18, tSix) + c * 0.04);
        const k = removed ? ease(t, tTake + (c * 0.04 + (3 - r) * 0.1), tTake + 0.6 + (c * 0.04 + (3 - r) * 0.1)) : 0;
        const num = idx >= 0 ? ease(t, tCount + idx * 0.06, tCount + idx * 0.06 + 0.15) : 0;
        return (
          <div key={`${r}-${c}`} style={{
            position: "absolute", left: CX + c * (CAP + CG) + k * 700, top: CY + r * (CAP + CG) - k * 60, width: CAP, height: CAP, borderRadius: "50%",
            background: CAP_COL[r], boxShadow: "inset 0 -10px 0 rgba(0,0,0,.15), 0 8px 16px rgba(0,0,0,.12)", border: "6px solid rgba(255,255,255,.5)",
            opacity: p * (1 - k), transform: `scale(${0.5 + 0.5 * p})`, display: "grid", placeItems: "center", color: "#fff", font: `800 40px ${DISPLAY}`,
          }}><span style={{ opacity: num }}>{idx + 1}</span></div>
        );
      }))}
      <div style={{ position: "absolute", right: 72, top: CY + 2 * (CAP + CG) + 20, font: `800 120px/1 ${DISPLAY}`, letterSpacing: "-.04em", color: C.blue, opacity: big * (1 - concept), transform: `scale(${0.6 + 0.4 * big})` }}>15!</div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 1050, padding: "34px 40px", borderRadius: 32, background: "#fff", border: `3px solid ${C.blue}`, opacity: concept, transform: `translateY(${(1 - concept) * 60}px)` }}>
        <div style={{ font: `800 46px ${DISPLAY}`, letterSpacing: "-.03em", color: C.blueD, marginBottom: 22 }}>Soal cerita dua langkah</div>
        <div style={{ display: "flex", gap: 18 }}>
          {[["1", "Kalikan", "4 × 6 = 24", s1], ["2", "Kurangi", "24 − 9 = 15", s2]].map(([n2, lab, eqn, p]) => (
            <div key={n2 as string} style={{ flex: 1, padding: "20px 22px", borderRadius: 22, background: (p as number) > 0.5 ? C.tintB : "#F7F4EE", opacity: 0.35 + 0.65 * (p as number), transform: `scale(${0.95 + 0.05 * (p as number)})` }}>
              <div style={{ font: `700 26px ${DISPLAY}`, color: C.orangeD, letterSpacing: ".05em" }}>LANGKAH {n2}</div>
              <div style={{ marginTop: 6, font: `800 38px ${DISPLAY}`, color: C.ink, letterSpacing: "-.02em" }}>{lab}</div>
              <div style={{ marginTop: 6, font: `700 36px ${DISPLAY}`, color: C.blue }}>{eqn}</div>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
};

/* ---------- scene 5: jawaban ---------- */
const Jawab: React.FC = () => {
  const t = useT();
  const tNum = at("l5", "lima");
  const tJawab = at("l5", "Jawabannya");
  const tB = at("l5", "B");
  const tTrik = at("l5", "Triknya");
  const num = pop(t, tNum, { damping: 10, stiffness: 200, mass: 0.6 });
  const bOn = pop(t, tB, { damping: 9, stiffness: 220, mass: 0.6 });
  const trik = pop(t, tTrik);
  const hl1 = ease(t, at("l5", "hitung"), at("l5", "hitung") + 0.6);
  const hl2 = ease(t, at("l5", "cari"), at("l5", "cari") + 0.5);
  return (
    <Scene win={S.jawab}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", opacity: num, transform: `scale(${0.6 + 0.4 * num})` }}>
        <span style={{ font: `800 190px/1 ${DISPLAY}`, letterSpacing: "-.05em", color: C.blue }}>15</span>
        <span style={{ marginLeft: 20, font: `italic 400 86px/1 ${SERIF}`, color: C.ink }}>donat</span>
      </div>
      <div style={{ position: "absolute", left: 72, right: 72, top: 640, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
        {"ABCD".split("").map((L, i) => {
          const p = pop(t, tJawab + i * 0.08);
          const isB = L === "B";
          return (
            <div key={L} style={{
              display: "grid", placeItems: "center", height: 150, borderRadius: 28, font: `700 64px ${DISPLAY}`,
              background: isB ? `rgba(31,127,196,${bOn})` : "#fff", color: isB && bOn > 0.5 ? "#fff" : C.ink, border: `2px solid ${isB && bOn > 0.5 ? C.blue : C.line}`,
              opacity: p * (isB ? 1 : 1 - 0.55 * bOn), transform: `scale(${(0.6 + 0.4 * p) * (isB ? 1 + 0.14 * bOn : 1)})`, boxShadow: isB ? `0 20px 44px rgba(31,127,196,${0.35 * bOn})` : "none",
            }}>{L}</div>
          );
        })}
      </div>
      <Confetti t={t} start={tB} x={420} y={715} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 880, background: C.tintB, borderRadius: 36, padding: "44px 46px", opacity: trik, transform: `translateY(${(1 - trik) * 120}px)` }}>
        <div style={{ font: `700 28px ${DISPLAY}`, letterSpacing: ".07em", color: C.blueD, marginBottom: 18 }}>TRIK CEPAT</div>
        <div style={{ font: `700 50px/1.2 ${DISPLAY}`, letterSpacing: "-.03em", color: C.ink }}>
          <span style={{ backgroundImage: "linear-gradient(transparent 60%, rgba(243,154,30,.5) 60%)", backgroundRepeat: "no-repeat", backgroundSize: `${hl1 * 100}% 100%` }}>Hitung dulu jumlah semuanya,</span><br />
          <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, color: C.blue, backgroundImage: "linear-gradient(transparent 60%, rgba(243,154,30,.5) 60%)", backgroundRepeat: "no-repeat", backgroundSize: `${hl2 * 100}% 100%` }}>baru cari sisanya.</span>
        </div>
      </div>
    </Scene>
  );
};

/* ---------- scene 6: CTA ---------- */
const Cta: React.FC = () => {
  const t = useT();
  const head = ["Jawabanmu", "tadi", "bener", "nggak?"];
  const biar = pop(t, at("l6", "biar"));
  return (
    <Scene win={S.cta}>
      <div style={{ position: "absolute", left: 72, right: 72, top: 520, textAlign: "center", font: `700 110px/1.02 ${DISPLAY}`, letterSpacing: "-.045em", color: "#fff" }}>
        {head.map((w) => {
          const p = pop(t, at("l6", w));
          return <span key={w} style={{ display: "inline-block", margin: "0 14px", opacity: p, transform: `translateY(${(1 - p) * 60}px) scale(${0.7 + 0.3 * p})` }}>{w}</span>;
        })}
      </div>
      <FollowButton t={t} tFollow={at("l6", "Follow")} top={800} />
      <div style={{ position: "absolute", left: 72, right: 72, top: 950, textAlign: "center", font: `600 46px/1.25 ${DISPLAY}`, color: "#fff", opacity: biar, transform: `translateY(${(1 - biar) * 30}px)` }}>biar nggak ketinggalan materi lain</div>
      <Char name="cast/tentor-laila-wave-med" x={360} bottom={1932} h={800} ar={680 / 790} enter={S.cta[0] + 0.5} />
      <Char name="cast/sd-nisa-cheer-med" x={760} bottom={1932} h={680} ar={680 / 790} enter={S.cta[0] + 0.75} ph={1.3} />
    </Scene>
  );
};

const SFX = [
  { at: at("l1", "Ada"), src: "pop", vol: 0.35 },
  { at: at("l1", "Yakin"), src: "pop", vol: 0.4 },
  { at: at("l1", "Belum"), src: "thump", vol: 0.7 },
  { at: S.soal[0], src: "whoosh", vol: 0.35 },
  { at: at("l2", "Berapa"), src: "pop", vol: 0.3 },
  { at: S.visual[0], src: "whoosh", vol: 0.35 },
  { at: at("l3", "empat"), src: "pop", vol: 0.3 },
  { at: at("l3", "semuanya"), src: "ding", vol: 0.25 },
  { at: at("l3", "Sembilan"), src: "whoosh", vol: 0.3 },
  { at: at("l3", "lima"), src: "ding", vol: 0.3 },
  { at: S.praktik[0], src: "whoosh", vol: 0.35 },
  { at: at("l4", "Ambil"), src: "whoosh", vol: 0.3 },
  { at: at("l4", "lima"), src: "ding", vol: 0.3 },
  { at: at("l4", "Ini"), src: "pop", vol: 0.3 },
  { at: S.jawab[0], src: "whoosh", vol: 0.35 },
  { at: at("l5", "B"), src: "ding", vol: 0.45 },
  { at: S.cta[0], src: "whoosh", vol: 0.35 },
  { at: at("l6", "Follow") + 0.4, src: "pop", vol: 0.45 },
  { at: at("l6", "Follow") + 0.55, src: "ding", vol: 0.25 },
];

export const BahasSoal03: React.FC = () => {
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
      <Header label="BAHAS SOAL #3" hookEnd={S.hook[1]} ctaStart={S.cta[0]} />
      <Subtitles words={T.WORDS} from={S.soal[0] + 0.1} to={S.cta[0]} />
      <Soundtrack vo="vo-bs03.wav" music="music.mp3" timing={timing as Timing} sfx={SFX} />
    </AbsoluteFill>
  );
};
export const BS03_TOTAL = T.total;
