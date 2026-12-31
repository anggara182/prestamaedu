// Enam Reels 4-10 Januari 2027 (tema pecahan) dengan karakter 3D. Naskah: vo/<ep>/lines.json.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import tn from "./timing-tn03.json"; import kk from "./timing-kk01.json"; import bs from "./timing-bs05.json"; import st from "./timing-st01.json"; import tk from "./timing-tk03.json"; import cl from "./timing-cl01.json";
import { Timing } from "./kit";
import { Ajakan, C, Confetti, DISPLAY, Em, Gerak, Kartu, Pecahan, Penuh, Pilihan, Prop, Reel, Scene, T1, Tema, ease, makeTiming, pop, useT } from "./r3d";

const cut = (T: ReturnType<typeof makeTiming>, i: number) => T.SEG[`l${i}`].start - 0.14;
const win = (T: ReturnType<typeof makeTiming>, i: number, j = i + 1): readonly [number, number] => [i === 1 ? 0 : cut(T, i), T.SEG[`l${j}`] ? cut(T, j) : T.total];
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const whoosh = (T: ReturnType<typeof makeTiming>, ls: number[]) => ls.map((i) => ({ at: cut(T, i), src: "whoosh", vol: 0.3 }));
const snd = (src: string, vol: number, ...at: number[]) => at.map((a) => ({ at: a, src, vol }));
/** Pembuka: judul langsung terbaca di frame pertama, adegan 3D satu layar. */
const Buka: React.FC<{ w: readonly [number, number]; scene: string; tema: Tema; eb: string; children: React.ReactNode; size?: number }> = ({ w, scene, tema, eb, children, size = 112 }) => {
  const t = useT(), fg = tema === "C" ? C.ink : "#fff";
  if (t > w[1] + 0.45) return null;
  const o = ease(t, w[1], w[1] + 0.4);
  return <AbsoluteFill style={{ opacity: 1 - o, transform: `translateY(${-o * 110}px)` }}><Penuh name={scene} tema={tema} dari={0} geser={90} skala={1.07} />
    <div style={{ position: "absolute", left: 72, top: 366, font: `600 38px/1 ${DISPLAY}`, color: fg, opacity: 0.92 }}>{eb}</div>
    <div style={{ position: "absolute", left: 72, right: 60, top: 424, font: `700 ${size}px/1.02 ${DISPLAY}`, letterSpacing: "-.012em", color: fg }}>{children}</div></AbsoluteFill>;
};
const Coret: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => { const t = useT(); return <span style={{ position: "relative", display: "inline-block" }}>{children}<i style={{ position: "absolute", left: -8, top: "54%", height: 12, borderRadius: 6, width: `calc(${ease(t, at, at + 0.35) * 100}% + ${t > at ? 16 : 0}px)`, background: "#D9342B" }} /></span>; };
const Cap: React.FC<{ at: number; top: number; children: React.ReactNode }> = ({ at, top, children }) => { const t = useT(), p = pop(t, at, { damping: 11, stiffness: 220, mass: 0.6 }); return <div style={{ position: "absolute", left: 72, top, padding: "20px 32px", borderRadius: 20, background: "#D9342B", color: "#fff", font: `800 58px/1 ${DISPLAY}`, opacity: clamp(p), transform: `scale(${1.5 - 0.5 * p})`, transformOrigin: "0 50%", zIndex: 5 }}>{children}</div>; };
const Uk: React.FC<{ x: number; y: number; o: number; children: React.ReactNode; bg?: string; c?: string; s?: number }> = ({ x, y, o, children, bg = "#fff", c = C.blueD, s = 44 }) => <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * o})`, opacity: clamp(o), padding: "16px 24px", borderRadius: 18, background: bg, color: c, font: `700 ${s}px/1.1 ${DISPLAY}`, boxShadow: "0 12px 30px -8px rgba(40,30,10,.3)", whiteSpace: "nowrap", zIndex: 4 }}>{children}</div>;
const Eq: React.FC<{ top: number; children: React.ReactNode; gap?: number }> = ({ top, children, gap = 34 }) => <div style={{ position: "absolute", left: 72, right: 72, top, display: "flex", justifyContent: "center", alignItems: "center", gap, font: `800 100px/1 ${DISPLAY}`, color: C.ink }}>{children}</div>;
const In: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => { const t = useT(), p = pop(t, at); return <span style={{ display: "inline-flex", opacity: clamp(p), transform: `translateY(${(1 - p) * 40}px)` }}>{children}</span>; };
/** Kertas dilipat n bagian; `lipat`, `warna` 0..1. */
const Kertas: React.FC<{ x: number; y: number; w: number; h: number; n: number; lipat: number; isi: number[]; warna: number; col: string; cols?: number; nomor?: number }> = ({ x, y, w, h, n, lipat, isi, warna, col, cols = n, nomor = 0 }) => {
  const rows = n / cols, cw = w / cols, ch = h / rows;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#fff", borderRadius: 10, boxShadow: "0 22px 44px -14px rgba(60,40,10,.32)" }}>
    {Array.from({ length: n }).map((_, i) => { const c = i % cols, r = Math.floor(i / cols), k = isi.indexOf(i), f = k < 0 ? 0 : clamp(warna * isi.length - k);
      return <div key={i} style={{ position: "absolute", left: c * cw, top: r * ch, width: cw, height: ch, overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${(1 - f) * 100}% 0)`, background: col, borderRadius: 8 }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg,rgba(20,40,70,${c % 2 ? 0.10 : 0}),rgba(20,40,70,${c % 2 ? 0 : 0.07}))`, opacity: lipat }} />{nomor > 0 && k >= 0 && f > 0.6 && <b style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", font: `800 ${nomor}px/1 ${DISPLAY}`, color: "#fff" }}>{k + 1}</b>}</div>; })}
    {Array.from({ length: cols - 1 }).map((_, i) => <div key={i} style={{ position: "absolute", left: (i + 1) * cw - 2, top: 0, width: 4, height: `${clamp(lipat * (cols - 1) - i) * 100}%`, background: "repeating-linear-gradient(180deg,#8FB0CC 0 14px,transparent 14px 24px)" }} />)}
    {rows > 1 && <div style={{ position: "absolute", left: 0, top: ch - 2, height: 4, width: `${lipat * 100}%`, background: "repeating-linear-gradient(90deg,#8FB0CC 0 14px,transparent 14px 24px)" }} />}
  </div>;
};
const Tile: React.FC<{ top: number; h: number; children: React.ReactNode }> = ({ top, h, children }) => <div style={{ position: "absolute", left: 72, width: 936, top, height: h, borderRadius: 36, overflow: "hidden", boxShadow: "0 24px 60px -18px rgba(60,40,10,.25)" }}>{children}</div>;

/* ================= TIPS NGAJAR #3 ================= */
const TN = makeTiming(tn as Timing);
const Roti: React.FC<{ x: number; y: number; s: number; buka: number; geser?: [number, number, number][]; o?: number }> = ({ x, y, s, buka, geser = [], o = 1 }) => {
  const D = [[1, -0.62], [-1, -0.62], [-1, 0.62], [1, 0.62]];
  return <><Prop name="p-piring" x={x} y={y + s * 0.02} s={s} o={o} />{[0, 1, 2, 3].map((i) => { const g = geser[i] ?? [0, 0, 1]; return <Prop key={i} name={`p-roti${i}`} x={x + D[i][0] * (buka * 26 - 9) + g[0]} y={y + D[i][1] * (buka * 26 - 9) + g[1]} s={s} o={o} st={{ filter: "none", transform: `scale(${g[2]})` }} />; })}</>;
};
export const TipsNgajar03: React.FC = () => {
  const t = useT(), { at } = TN, W = (i: number) => win(TN, i);
  const ambil = ease(t, at("l2", "Ambil"), at("l2", "Ambil") + 0.6), dua = ease(t, at("l3", "dua"), at("l3", "dua") + 0.6), lp = ease(t, at("l4", "Lipat"), at("l4", "empat") + 0.4), wr = ease(t, at("l4", "warnai"), at("l4", "satu") + 0.5);
  const bw = pop(t, at("l5", "jumlah")), au = pop(t, at("l5", "atas,"));
  return <Reel ep="tn03" timing={tn as Timing} tema="O" label="TIPS NGAJAR #3" hookEnd={W(1)[1]} cta={W(6)[0]} sfx={[...whoosh(TN, [2, 3, 4, 5, 6]), ...snd("pop", 0.35, at("l1", "roti"), at("l2", "dibagi"), at("l2", "Ambil"), at("l3", "dua"), at("l4", "Lipat"), at("l4", "tulis"), at("l5", "jumlah"), at("l5", "atas,")), ...snd("ding", 0.28, at("l2", "seperempat."), at("l3", "setengah."), at("l6", "follow") + 0.55)]}>
    <Buka w={W(1)} scene="h-tn03" tema="O" eb="Tips ngajar di rumah · Pecahan">Bingung pecahan?<br /><Em tema="O">Mulai dari roti.</Em></Buka>
    <Scene win={W(2)}><T1>1. Potong roti <Em>bersama</Em></T1>
      <Roti x={540} y={960} s={980} buka={ease(t, at("l2", "dibagi"), at("l2", "empat") + 0.3)} geser={[[0, 0, 1], [0, 0, 1], [0, 0, 1], [ambil * 100, ambil * 130, 1 + ambil * 0.08]]} />
      <Uk x={800} y={690} o={pop(t, at("l2", "empat"))}>4 bagian sama besar</Uk>
      <div style={{ position: "absolute", left: 130, top: 1250, display: "flex", alignItems: "center", gap: 34, opacity: clamp(pop(t, at("l2", "seperempat."))) }}><Pecahan a="1" b="4" s={110} c={C.blueD} /><span style={{ font: `700 56px/1.1 ${DISPLAY}`, color: C.ink }}>seperempat</span></div></Scene>
    <Scene win={W(3)}><T1>2. Minta anak <Em>menyebutkan</Em></T1>
      <Roti x={540} y={830} s={800} buka={1} geser={[[dua * 60, -dua * 24, 1], [0, 0, 1], [0, 0, 1], [dua * 60, dua * 24, 1]]} />
      <Uk x={540} y={1120} s={46} o={pop(t, at("l3", "berapa"))}>“Dua potong, berapa bagiannya?”</Uk>
      <Eq top={1195}><In at={at("l3", "Dua", 2)}><Pecahan a="2" b="4" s={104} c={C.blueD} /></In><In at={at("l3", "sama")}>=</In><In at={at("l3", "setengah.")}><Pecahan a="1" b="2" s={104} c="#C76A00" /></In></Eq></Scene>
    <Scene win={W(4)}><T1>3. Pindahkan <Em>ke kertas</Em></T1>
      <Kertas x={110} y={600} w={600} h={600} n={4} lipat={lp} isi={[0]} warna={wr} col={C.orange} />
      <div style={{ position: "absolute", left: 790, top: 740, opacity: clamp(pop(t, at("l4", "angkanya"))) }}><Pecahan a="1" b="4" s={190} c={C.blueD} /></div></Scene>
    <Scene win={W(5)}><T1>Arti <Em>dua angkanya</Em></T1>
      <div style={{ position: "absolute", left: 110, top: 600 }}><Pecahan a="1" b="4" s={370} c={C.ink} ca={t > at("l5", "atas,") ? "#D97700" : undefined} cb={t > at("l5", "jumlah") ? C.blue : undefined} /></div>
      <Kartu p={au} st={{ left: 430, right: 72, top: 690, padding: "44px 40px", font: `700 48px/1.18 ${DISPLAY}`, color: "#A85500" }}>Bagian yang diambil</Kartu>
      <Kartu p={bw} st={{ left: 430, right: 72, top: 1100, padding: "44px 40px", font: `700 48px/1.18 ${DISPLAY}`, color: C.blue }}>Jumlah semua bagian</Kartu></Scene>
    <Ajakan win={W(6)} tema="O" judul={<>Simpan buat<br /><Em tema="O">belajar nanti</Em></>} follow={at("l6", "follow")} biar="biar nggak ketinggalan tips ngajar lainnya" anak="t-nisa" />
  </Reel>;
};

/* ================= KENAPA, KAK? #1 ================= */
const KK = makeTiming(kk as Timing);
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
// 42 molekul: cair rapat dan acak -> kisi es sarang lebah (berongga), sesuai struktur es sebenarnya
const ES = (() => { const o: [number, number][] = []; for (let r = -4; r <= 4; r++) for (let c = -4; c <= 4; c++) if (Math.abs(r + c) <= 4 && (((c - r) % 3) + 3) % 3 !== 0) o.push([c + r / 2, r * 0.866]); return o; })();
const CAIR = (() => { const s = ES.map((_, i) => { const r = 50 * Math.sqrt(i + 0.5), a = i * 2.39996; return [r * Math.cos(a), r * Math.sin(a)] as [number, number]; }); const pakai = new Set<number>(), urut = ES.map((_, i) => i).sort((a, b) => Math.hypot(...ES[b]) - Math.hypot(...ES[a])), o: [number, number][] = [];
  urut.forEach((i) => { let m = -1, d = 1e9; s.forEach((q, k) => { const e = Math.hypot(q[0] - ES[i][0] * 90, q[1] - ES[i][1] * 90); if (!pakai.has(k) && e < d) { d = e; m = k; } }); pakai.add(m); o[i] = s[m]; }); return o; })();
const Molekul: React.FC<{ beku: number; cx: number; cy: number }> = ({ beku, cx, cy }) => {
  const t = useT();
  return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    {beku > 0.6 && ES.flatMap((a, i) => ES.slice(i + 1).filter((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.05).map((b, j) => <line key={`${i}-${j}`} x1={cx + a[0] * 97} y1={cy + a[1] * 97} x2={cx + b[0] * 97} y2={cy + b[1] * 97} stroke="#9CCBEE" strokeWidth={6} opacity={(beku - 0.6) / 0.4} />))}
    {ES.map((e, i) => { const hx = CAIR[i][0] + (e[0] * 97 - CAIR[i][0]) * beku, hy = CAIR[i][1] + (e[1] * 97 - CAIR[i][1]) * beku, s = 1, g = (1 - beku) * 11, x = cx + hx * s + g * (Math.sin(t * (2.2 + rnd(i, 1) * 2) + i) + (rnd(i, 2) - 0.5) * 1.6), y = cy + hy * s + g * (Math.cos(t * (2 + rnd(i, 3) * 2) + i * 2) + (rnd(i, 4) - 0.5) * 1.6), a = (1 - beku) * (rnd(i, 5) * 360 + t * 50 * (rnd(i, 6) - 0.5)) + beku * 30;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><circle cx={-23} cy={20} r={15} fill="#fff" stroke="#A9CBE6" strokeWidth={3} /><circle cx={23} cy={20} r={15} fill="#fff" stroke="#A9CBE6" strokeWidth={3} /><circle r={29} fill="#2B8AD6" /><circle cx={-9} cy={-10} r={8} fill="#fff" opacity={0.45} /></g>; })}
  </svg>;
};
export const KenapaKak01: React.FC = () => {
  const t = useT(), { at } = KK, W = (i: number) => win(KK, i), L = at("l2", "molekul");
  const z = ease(t, L - 0.5, L + 0.4), bk = ease(t, at("l3", "berbaris"), at("l3", "renggang.") + 0.1), naik = ease(t, at("l4", "memakan"), at("l4", "banyak.") + 0.2), ap = ease(t, at("l5", "mengapung,") - 0.3, at("l5", "mengapung,") + 0.6);
  return <Reel ep="kk01" timing={kk as Timing} tema="C" label="KENAPA, KAK? #1" hookEnd={W(1)[1]} cta={W(7)[0]} sfx={[...whoosh(KK, [2, 3, 4, 5, 6, 7]), ...snd("pop", 0.35, at("l1", "Kenapa"), L, at("l4", "es"), at("l5", "sepersepuluhnya"), at("l6", "Masukkan"), at("l6", "lihat")), ...snd("ding", 0.28, at("l3", "renggang."), at("l4", "massa"), at("l7", "follow") + 0.55)]}>
    <Buka w={W(1)} scene="h-kk01" tema="C" eb="Pertanyaan hari ini · IPA">Es batu berat.<br /><Em>Kok mengapung?</Em></Buka>
    <Scene win={W(2)}><T1>Lihat air <Em>dari dekat</Em></T1>
      <Tile top={520} h={860}><Img src={staticFile("r3d/s-gelas/bg.jpg")} style={{ width: 936, height: 860, transform: `scale(${1 + z * 0.5})`, transformOrigin: "50% 65%" }} /></Tile>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, clipPath: `circle(${z * 400}px at 540px 950px)` }}><div style={{ position: "absolute", left: 140, top: 550, width: 800, height: 800, borderRadius: "50%", background: "#E2F2FD" }} /><Molekul beku={0} cx={540} cy={950} /></div>
      <div style={{ position: "absolute", left: 540 - z * 400, top: 950 - z * 400, width: z * 800, height: z * 800, borderRadius: "50%", border: `${z * 14}px solid #fff`, boxShadow: "0 20px 50px rgba(20,60,100,.25)" }} />
      <Uk x={540} y={1395} o={pop(t, at("l2", "bergerak.") - 0.4)}>Cair: berdekatan dan bergerak</Uk></Scene>
    <Scene win={W(3)}><T1>{bk > 0.5 ? <>Es: rapi, <Em>renggang</Em></> : <>Saat <Em>membeku</Em></>}</T1>
      <Kartu p={1} st={{ left: 72, right: 72, top: 520, height: 860, background: bk > 0.5 ? "#F0F9FF" : "#E2F2FD" }}>{null}</Kartu><Molekul beku={bk} cx={540} cy={950} /></Scene>
    <Scene win={W(4)}><T1>Berat sama, <Em>ukuran beda</Em></T1>
      {[["Air", 0, "linear-gradient(180deg,#63B4EC,#2583CB)", 300], ["Es", 1, "linear-gradient(135deg,#F3FBFF,#BFE2F7)", 580]].map(([n, i, bg, x]) => { const s = 330 * (i ? 1 + 0.12 * naik : 1), p = pop(t, i ? at("l4", "es") - 0.2 : W(4)[0] + 0.2); return <React.Fragment key={String(n)}><div style={{ position: "absolute", left: (i ? 780 : 300) - s / 2, top: 1010 - s, width: s, height: s, borderRadius: 34, background: bg as string, boxShadow: "inset -14px -18px 30px rgba(20,70,120,.18), 0 26px 40px -14px rgba(20,60,100,.35)", display: "grid", placeItems: "center", font: `800 76px/1 ${DISPLAY}`, color: i ? C.blueD : "#fff", opacity: clamp(p) }}>{n as string}</div><div style={{ position: "absolute", left: (i ? 780 : 300) - 130, width: 260, top: 1034, textAlign: "center", font: `700 44px/1 ${DISPLAY}`, color: "#5B6470", opacity: clamp(p) }}>100 gram</div></React.Fragment>; })}
      <Uk x={780} y={590} o={pop(t, at("l4", "banyak."))}>lebih besar</Uk>
      <Kartu p={pop(t, at("l4", "Istilahnya,"))} st={{ left: 72, right: 72, top: 1160, padding: "40px 44px", textAlign: "center", font: `700 54px/1.2 ${DISPLAY}`, color: C.ink }}><Em>Massa jenis</Em> es lebih kecil daripada air</Kartu></Scene>
    <Scene win={W(5)}><T1>Makanya es <Em>mengapung</Em></T1>
      <Tile top={520} h={860}><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#F7FBFE,#E4F2FC)" }} />
        <div style={{ position: "absolute", left: 258, top: 214 + (1 - ap) * 330 + Math.sin(t * 2.2) * 7, width: 420, height: 420, borderRadius: 44, background: "linear-gradient(135deg,#FFFFFF,#CFEAFA 70%,#A9D5F2)", boxShadow: "inset -18px -20px 40px rgba(30,110,170,.18)" }} />
        <svg width={936} height={860} style={{ position: "absolute", inset: 0 }}><path d={`M0 ${256} ${Array.from({ length: 40 }).map((_, i) => `L${i * 24} ${256 + Math.sin(i * 0.5 + t * 2.4) * 6}`).join(" ")} L936 256 V860 H0Z`} fill="#2F93DD" opacity={0.5} /></svg><div style={{ position: "absolute", left: 258, top: 214 + (1 - ap) * 330 + Math.sin(t * 2.2) * 7, width: 420, height: 420, borderRadius: 44, border: "6px solid rgba(255,255,255,.85)", boxSizing: "border-box" }} /></Tile>
      <Uk x={800} y={700} o={pop(t, at("l5", "sepersepuluhnya"))} bg="#fff" c="#A85500">± 1/10 di atas</Uk><Uk x={540} y={1010} o={pop(t, at("l5", "sepersepuluhnya") + 0.5)}>± 9/10 di dalam air</Uk></Scene>
    <Scene win={W(6)}><T1>Coba <Em>di rumah</Em></T1>
      <Tile top={500} h={560}><Img src={staticFile("r3d/s-gelas/bg.jpg")} style={{ width: 936, height: 860, marginTop: -210 }} /></Tile>
      {[["Masukkan", "Masukkan es ke segelas air"], ["lihat", "Lihat berapa bagian yang muncul"]].map(([k, s], i) => <Kartu key={k} p={pop(t, at("l6", k))} st={{ left: 72, right: 72, top: 1110 + i * 160, padding: "38px 40px", display: "flex", gap: 28, alignItems: "center", font: `700 46px/1.1 ${DISPLAY}`, color: C.ink }}><b style={{ width: 62, height: 62, borderRadius: 18, background: C.blue, color: "#fff", display: "grid", placeItems: "center", flex: "none" }}>{i + 1}</b>{s}</Kartu>)}</Scene>
    <Ajakan win={W(7)} tema="C" judul={<>Punya pertanyaan<br /><Em>“kenapa”</Em> lain?</>} follow={at("l7", "follow")} biar="Tulis di komentar, nanti Kakak jawab" anak="t-dimas" />
  </Reel>;
};

/* ================= BAHAS SOAL #5 ================= */
const BS = makeTiming(bs as Timing);
export const BahasSoal05: React.FC = () => {
  const t = useT(), { at } = BS, W = (i: number) => win(BS, i), OPS = ["3", "4", "6", "8"];
  const bagi = ease(t, at("l3", "dua"), at("l3", "seperdelapan.") - 0.2), hit = ease(t, at("l3", "Ada"), at("l3", "enam") + 0.3), lp = ease(t, at("l4", "Lipat"), at("l4", "besar.")), wr = ease(t, at("l4", "Tiga"), at("l4", "enam") + 0.4), J = at("l5", "C,");
  return <Reel ep="bs05" timing={bs as Timing} tema="B" label="BAHAS SOAL #5" hookEnd={W(1)[1]} cta={W(6)[0]} sfx={[...whoosh(BS, [2, 3, 4, 5, 6]), ...snd("thump", 0.5, at("l1", "Belum")), ...snd("pop", 0.35, at("l2", "Berapa"), at("l3", "dua"), at("l3", "Ada"), at("l4", "Lipat"), at("l4", "Tiga")), ...snd("ding", 0.35, J, at("l6", "Follow") + 0.55)]}>
    <Buka w={W(1)} scene="h-bs05" tema="B" eb="Matematika SD · Pecahan">Dibagi, hasilnya<br /><Coret at={at("l1", "Yakin?") - 0.1}>selalu lebih kecil?</Coret></Buka>
    {t < W(1)[1] + 0.2 && <Cap at={at("l1", "Belum")} top={700}>BELUM TENTU!</Cap>}
    <Scene win={W(2)}>
      <Tile top={364} h={490}><div style={{ position: "absolute", left: -18, top: -(745 + 190 * ease(t, at("l2", "pita") - 0.4, at("l2", "tiga") + 0.2)), transform: "scale(.9)", transformOrigin: "0 0" }}><Gerak name="h-bs05" mulai={W(2)[0]} /></div></Tile>
      <Uk x={540} y={818} s={40} o={pop(t, at("l2", "tiga")) * (1 - ease(t, at("l2", "dipotong,") - 0.1, at("l2", "dipotong,") + 0.2))}>pita ¾ meter</Uk><Uk x={540} y={818} s={40} o={pop(t, at("l2", "seperdelapan"))} c="#A85500">dipotong per ⅛ meter</Uk>
      <Kartu p={pop(t, W(2)[0] + 0.2)} st={{ left: 72, right: 72, top: 884, padding: "38px 44px", font: `600 48px/1.32 ${DISPLAY}`, color: C.ink }}>Nisa punya pita <b style={{ color: C.blue }}>¾ meter</b>. Pita itu dipotong, masing-masing <b style={{ color: C.blue }}>⅛ meter</b>. Berapa potong yang didapat?</Kartu>
      <Pilihan isi={OPS} top={1236} mulai={at("l2", "Berapa") - 0.2} /></Scene>
    <Scene win={W(3)}><T1>Cara 1. <Em>Lihat pitanya</Em></T1>
      <div style={{ position: "absolute", left: 90, width: 900, top: 640, height: 8, borderRadius: 4, background: "#C9D3DC" }} />{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 90 + i * 225 - 3, top: 616, width: 6, height: 56, borderRadius: 3, background: "#8A99A8" }} />)}
      <div style={{ position: "absolute", left: 760, width: 230, top: 556, textAlign: "right", font: `600 38px/1 ${DISPLAY}`, color: "#5B6470" }}>1 meter</div>
      {[0, 1, 2, 3, 4, 5].map((i) => { const g = bagi * 7, n = clamp(hit * 6 - i); return <div key={i} style={{ position: "absolute", left: 90 + i * 112.5 + g / 2, top: 720, width: 113.5 - g, height: 190, borderRadius: 4 + bagi * 14, background: ["#F39A1E", "#FFB648"][i % 2 && bagi > 0.3 ? 1 : 0], boxShadow: "inset 0 -14px 24px rgba(150,70,0,.18), 0 18px 26px -10px rgba(120,60,0,.35)", display: "grid", placeItems: "center", font: `800 70px/1 ${DISPLAY}`, color: "#fff", textShadow: "0 3px 10px rgba(120,50,0,.5)" }}><span style={{ opacity: n }}>{i + 1}</span></div>; })}
      {[0, 1, 2].map((q) => <div key={q} style={{ position: "absolute", left: 90 + q * 225, width: 225, top: 950, display: "flex", justifyContent: "center", opacity: clamp(pop(t, at("l3", "seperempat") + q * 0.12)) }}><div style={{ position: "absolute", left: 10, right: 10, top: 0, height: 20, border: "5px solid #8A99A8", borderTop: 0, borderRadius: "0 0 12px 12px" }} /><div style={{ marginTop: 44 }}><Pecahan a="1" b="4" s={58} c={C.blueD} /></div></div>)}
      <Kartu p={pop(t, at("l3", "berisi"))} st={{ left: 72, right: 72, top: 1220, padding: "38px 30px", display: "flex", justifyContent: "center", alignItems: "center", gap: 24, font: `700 50px/1 ${DISPLAY}`, color: C.ink }}><Pecahan a="1" b="4" s={62} /> berisi <b style={{ color: C.blue }}>2 potong</b> <Pecahan a="1" b="8" s={62} /></Kartu></Scene>
    <Scene win={W(4)}><T1>Cara 2. <Em>Lipat kertas</Em></T1>
      <Kertas x={120} y={590} w={840} h={500} n={8} cols={4} lipat={lp} isi={[0, 4, 1, 5, 2, 6]} warna={wr} col="#F39A1E" nomor={96} />
      <Eq top={1190}><In at={at("l4", "Tiga")}><Pecahan a="3" b="4" s={104} c="#C76A00" /></In><In at={at("l4", "enam") - 0.3}>=</In><In at={at("l4", "enam") - 0.2}><Pecahan a="6" b="8" s={104} c={C.blueD} /></In></Eq></Scene>
    <Scene win={W(5)}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", font: `800 330px/1 ${DISPLAY}`, transform: `scale(${0.6 + 0.4 * pop(t, J)})`, opacity: clamp(pop(t, J)) }}><Em>6</Em><span style={{ fontSize: 90, color: C.ink, marginLeft: 24 }}>potong</span></div>
      <Pilihan isi={OPS} top={770} mulai={W(5)[0] + 0.1} benar={2} nyala={J} /><Confetti t={t} start={J} x={540} y={620} />
      <Kartu p={pop(t, at("l5", "Membagi"))} st={{ left: 72, right: 72, top: 1050, padding: "40px 44px 46px" }}><div style={{ font: `700 38px/1 ${DISPLAY}`, color: "#A85500", marginBottom: 26 }}>Arti membagi di sini</div><div style={{ display: "flex", alignItems: "center", gap: 22, font: `700 50px/1.15 ${DISPLAY}`, color: C.ink }}>Berapa kali <Pecahan a="1" b="8" s={62} c={C.blue} /> muat di <Pecahan a="3" b="4" s={62} c={C.blue} />?</div></Kartu></Scene>
    <Ajakan win={W(6)} tema="B" judul={<>Jawabanmu tadi<br /><Em tema="B">bener nggak?</Em></>} follow={at("l6", "Follow")} biar="biar nggak ketinggalan materi lain" anak="t-nisa" />
  </Reel>;
};

/* ================= SIAP TKA #1 ================= */
const ST = makeTiming(st as Timing);
export const SiapTka01: React.FC = () => {
  const t = useT(), { at } = ST, W = (i: number) => win(ST, i), P = (a: string, b: string) => <Pecahan a={a} b={b} s={56} />, OPS = [P("1", "2"), P("3", "4"), "1", <span key="d" style={{ display: "flex", alignItems: "center", gap: 6 }}>1{P("1", "4")}</span>];
  const kue = pop(t, at("l2", "Tiga")), teh = pop(t, at("l2", "setengah")), sisa = pop(t, at("l3", "Sisa.")), pakai = ease(t, at("l5", "Dikurangi"), at("l5", "lima") + 0.9), J = at("l6", "B,");
  return <Reel ep="st01" timing={st as Timing} tema="O" label="SIAP TKA #1" hookEnd={W(1)[1]} cta={W(7)[0]} sfx={[...whoosh(ST, [2, 3, 4, 5, 6, 7]), ...snd("thump", 0.5, at("l1", "Belum")), ...snd("pop", 0.35, at("l2", "Tiga"), at("l2", "setengah"), at("l2", "Berapa"), at("l3", "Sisa."), at("l4", "jadi"), at("l5", "Dikurangi")), ...snd("ding", 0.35, J, at("l7", "follow") + 0.55)]}>
    <Buka w={W(1)} scene="h-st01" tema="O" eb="Soal latihan · Matematika SD">Soal cerita susah<br /><Coret at={at("l1", "Yakin?") - 0.1}>di hitungannya?</Coret></Buka>
    {t < W(1)[1] + 0.2 && <Cap at={at("l1", "Belum")} top={700}>BELUM TENTU!</Cap>}
    <Scene win={W(2)}>
      <Prop name="p-gula2" x={540 - 300 * ease(t, at("l2", "Tiga") - 0.3, at("l2", "Tiga") + 0.3)} y={610} s={520} />
      <Prop name="p-kue" x={560} y={630} s={370} o={clamp(kue)} /><Prop name="p-teh" x={870} y={610} s={370} o={clamp(teh)} />
      <Uk x={560} y={800} o={kue} s={42}>¾ kg</Uk><Uk x={870} y={800} o={teh} s={42}>½ kg</Uk>
      <Kartu p={pop(t, W(2)[0] + 0.25)} st={{ left: 72, right: 72, top: 846, padding: "34px 42px", font: `600 44px/1.32 ${DISPLAY}`, color: C.ink }}><span style={{ font: `700 32px/1 ${DISPLAY}`, color: "#A85500", display: "block", marginBottom: 14 }}>Soal latihan</span>Kak Dinda punya <b>2 kg</b> gula. <b>¾ kg</b> dipakai untuk kue dan <b>½ kg</b> untuk es teh. Berapa kilogram sisa gulanya?</Kartu>
      <Pilihan isi={OPS} top={1235} mulai={at("l2", "Berapa") - 0.2} /></Scene>
    <Scene win={W(3)}><T1>1. Tandai <Em>yang ditanya</Em></T1>
      <Kartu p={1} st={{ left: 72, right: 72, top: 540, padding: "54px 48px", font: `700 68px/1.25 ${DISPLAY}`, color: C.ink }}>Berapa kilogram <span style={{ position: "relative", display: "inline-block", color: sisa > 0.5 ? "#fff" : C.ink, zIndex: 1, padding: "0 14px" }}><i style={{ position: "absolute", inset: "4px 0", borderRadius: 14, background: C.blue, zIndex: -1, transform: `scaleX(${clamp(sisa)})`, transformOrigin: "0 50%" }} />sisa</span> gulanya?</Kartu>
      {[["terpakai,", "Cari yang terpakai"], ["kurangi", "2 kg dikurangi yang terpakai"]].map(([k, s], i) => <Kartu key={k} p={pop(t, at("l3", k) - 0.2)} st={{ left: 72, right: 72, top: 900 + i * 190, padding: "44px 40px", display: "flex", gap: 28, alignItems: "center", font: `700 50px/1.1 ${DISPLAY}`, color: C.ink }}><b style={{ width: 66, height: 66, borderRadius: 18, background: C.orange, color: C.ink, display: "grid", placeItems: "center", flex: "none" }}>{i + 1}</b>{s}</Kartu>)}</Scene>
    <Scene win={W(4)}><T1>2. Hitung <Em>yang terpakai</Em></T1>
      <Eq top={530}><Pecahan a="1" b="2" s={100} c={C.blueD} /><In at={at("l4", "sama")}>=</In><In at={at("l4", "dua")}><Pecahan a="2" b="4" s={100} c={C.blueD} /></In></Eq>
      {[0, 1, 2, 3, 4].map((i) => { const p = pop(t, (i < 3 ? at("l4", "Tiga") : at("l4", "dua", 2)) + (i % 3) * 0.15); return <Prop key={i} name="p-gula4" x={160 + i * 190} y={950} s={390 * (0.6 + 0.4 * p)} o={clamp(p)} />; })}
      <div style={{ position: "absolute", left: 200, top: 1090, width: 300, textAlign: "center", font: `700 42px/1 ${DISPLAY}`, color: "#A85500", opacity: clamp(pop(t, at("l4", "Tiga"))) }}>untuk kue</div><div style={{ position: "absolute", left: 675, top: 1090, width: 300, textAlign: "center", font: `700 42px/1 ${DISPLAY}`, color: "#A85500", opacity: clamp(pop(t, at("l4", "dua", 2))) }}>untuk es teh</div>
      <Eq top={1190}><In at={at("l4", "Tiga")}><Pecahan a="3" b="4" s={104} /></In><In at={at("l4", "ditambah")}>+</In><In at={at("l4", "dua", 2)}><Pecahan a="2" b="4" s={104} /></In><In at={at("l4", "jadi")}>=</In><In at={at("l4", "lima")}><Pecahan a="5" b="4" s={104} c="#C76A00" /></In></Eq></Scene>
    <Scene win={W(5)}><T1>3. Kurangi <Em>dari 2 kg</Em></T1>
      {Array.from({ length: 8 }).map((_, i) => { const p = pop(t, at("l5", "delapan") - 0.5 + i * 0.09), k = i < 5 ? clamp(pakai * 5 - i) : 0; return <Prop key={i} name="p-gula4" x={180 + (i % 4) * 240} y={680 + Math.floor(i / 4) * 290} s={440} o={clamp(p) * (1 - 0.82 * k)} st={{ transform: `scale(${(0.7 + 0.3 * p) * (1 - 0.18 * k)})` }} />; })}
      <Eq top={1190}><In at={at("l5", "delapan")}><Pecahan a="8" b="4" s={104} /></In><In at={at("l5", "Dikurangi")}>−</In><In at={at("l5", "lima")}><Pecahan a="5" b="4" s={104} c="#C76A00" /></In><In at={at("l5", "sisanya")}>=</In><In at={at("l5", "tiga")}><Pecahan a="3" b="4" s={104} c={C.blue} /></In></Eq></Scene>
    <Scene win={W(6)}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 390, display: "flex", justifyContent: "center", alignItems: "center", gap: 34, transform: `scale(${0.6 + 0.4 * pop(t, J)})`, opacity: clamp(pop(t, J)) }}><Pecahan a="3" b="4" s={150} c={C.blue} /><span style={{ font: `800 130px/1 ${DISPLAY}`, color: C.ink }}>kg</span></div>
      <Pilihan isi={OPS} top={770} mulai={W(6)[0] + 0.1} benar={1} nyala={J} /><Confetti t={t} start={J} x={540} y={620} />
      <Kartu p={pop(t, at("l6", "Cek"))} st={{ left: 72, right: 72, top: 1050, padding: "40px 40px 46px" }}><div style={{ font: `700 38px/1 ${DISPLAY}`, color: "#A85500", marginBottom: 28 }}>Cek lagi: terpakai + sisa</div><div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 26, font: `800 74px/1 ${DISPLAY}`, color: C.ink }}><Pecahan a="5" b="4" s={76} /><span>+</span><Pecahan a="3" b="4" s={76} c={C.blue} /><In at={at("l6", "pas")}><span style={{ display: "flex", alignItems: "center", gap: 26 }}>= <Pecahan a="8" b="4" s={76} /> = 2 kg</span></In></div></Kartu></Scene>
    <Ajakan win={W(7)} tema="O" judul={<>Simpan buat<br /><Em tema="O">latihan TKA</Em></>} follow={at("l7", "follow")} biar="biar nggak ketinggalan soal berikutnya" anak="t-dimas" />
  </Reel>;
};

/* ================= TRIK KILAT #3 ================= */
const TK = makeTiming(tk as Timing);
const Silang: React.FC<{ n: number; a: [number, number]; b: [number, number]; tA: number; tB: number; tX: number; t1: number; t2: number; menang: number; tM: number; w: readonly [number, number] }> = ({ n, a, b, tA, tB, tX, t1, t2, menang, tM, w }) => {
  const t = useT(), x1 = ease(t, tX, tX + 0.45), x2 = ease(t, tX + 0.25, tX + 0.7), m = pop(t, tM), hasil = [a[0] * b[1], b[0] * a[1]];
  return <Scene win={w}><T1>Contoh {n}: <Em>kali silang</Em></T1>
    <div style={{ position: "absolute", right: 72, top: 492, display: "flex", gap: 14 }}>{[1, 2, 3].map((i) => <i key={i} style={{ width: 22, height: 22, borderRadius: 11, background: i <= n ? C.orange : "#E3DACA" }} />)}</div>
    {[a, b].map((f, i) => { const cx = i ? 790 : 290, on = menang === i && t > tM, p = pop(t, i ? tB : tA), h = pop(t, i ? t2 : t1), dim = menang !== i ? clamp(m) * 0.45 : 0; return <React.Fragment key={i}>
      <div style={{ position: "absolute", left: cx - 190, width: 380, top: 560, textAlign: "center", font: `800 150px/1 ${DISPLAY}`, color: on ? "#C76A00" : C.blue, opacity: clamp(h) * (1 - dim), transform: `translateY(${(1 - h) * 50}px)` }}>{hasil[i]}</div>
      <div style={{ position: "absolute", left: cx - 190, width: 380, top: 750, height: 480, borderRadius: 44, background: on ? "linear-gradient(180deg,#FFB13C,#EE8A12)" : "#fff", boxShadow: "0 26px 60px -18px rgba(60,40,10,.28)", display: "grid", placeItems: "center", opacity: clamp(p) * (1 - dim), transform: `scale(${(0.7 + 0.3 * p) * (on ? 1 + 0.05 * m : 1)})` }}><Pecahan a={f[0]} b={f[1]} s={170} c={C.ink} /></div></React.Fragment>; })}
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: 1 - 0.6 * clamp(m) }}>{([[370, 880, 710, 1105, x1], [710, 880, 370, 1105, x2]] as number[][]).map(([X, Y, u, v, k], i) => <line key={i} x1={X} y1={Y} x2={X + (u - X) * k} y2={Y + (v - Y) * k} stroke={i ? "#1F7FC4" : "#E5544B"} strokeWidth={12} strokeLinecap="round" opacity={k > 0 ? 0.9 : 0} />)}</svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1290, textAlign: "center", font: `700 58px/1.1 ${DISPLAY}`, color: C.ink, opacity: clamp(m) }}>{(menang ? b : a).join("/")} <Em>lebih besar</Em></div></Scene>;
};
export const TrikKilat03: React.FC = () => {
  const t = useT(), { at } = TK, W = (i: number) => win(TK, i);
  return <Reel ep="tk03" timing={tk as Timing} tema="C" label="TRIK KILAT #3" hookEnd={W(1)[1]} cta={W(6)[0]} sfx={[...whoosh(TK, [2, 3, 4, 5, 6]), ...snd("pop", 0.3, at("l1", "Bisa"), at("l2", "sepuluh."), at("l2", "sembilan."), at("l3", "satu."), at("l3", "puluh.", 2), at("l4", "tujuh,"), at("l4", "delapan.")), ...snd("ding", 0.3, at("l2", "besar,"), at("l3", "besar."), at("l4", "besar."), at("l6", "follow") + 0.55)]}>
    <Buka w={W(1)} scene="h-tk03" tema="C" eb="Trik kilat · Pecahan" size={104}>Mana lebih besar?<br /><Em>Tanpa samakan<br />penyebut!</Em></Buka>
    <Silang n={1} w={W(2)} a={[2, 3]} b={[3, 5]} tA={at("l2", "dua")} tB={at("l2", "tiga")} tX={at("l2", "Kali")} t1={at("l2", "sepuluh.")} t2={at("l2", "sembilan.")} menang={0} tM={at("l2", "besar,")} />
    <Silang n={2} w={W(3)} a={[3, 4]} b={[5, 7]} tA={at("l3", "tiga")} tB={at("l3", "lima")} tX={at("l3", "pertujuh.") + 0.5} t1={at("l3", "satu.") - 0.5} t2={at("l3", "puluh.", 2)} menang={0} tM={at("l3", "lebih")} />
    <Silang n={3} w={W(4)} a={[3, 7]} b={[4, 9]} tA={at("l4", "tiga")} tB={at("l4", "empat")} tX={at("l4", "persembilan.") + 0.4} t1={at("l4", "tujuh,") - 0.4} t2={at("l4", "delapan.") - 0.4} menang={1} tM={at("l4", "lebih")} />
    <Scene win={W(5)}><T1>Ingat <Em>letak hasilnya</Em></T1>
      {[[290, "2", "3", "2 × 5"], [790, "3", "5", "3 × 3"]].map(([cx, p, q, h], i) => <React.Fragment key={i}><div style={{ position: "absolute", left: Number(cx) - 200, width: 400, top: 590, textAlign: "center", font: `800 92px/1 ${DISPLAY}`, color: i ? C.blue : "#D9342B", opacity: clamp(pop(t, at("l5", "hasilnya") + i * 0.3)) }}>{h}</div><div style={{ position: "absolute", left: Number(cx) - 190, width: 380, top: 750, height: 480, borderRadius: 44, background: "#fff", boxShadow: "0 26px 60px -18px rgba(60,40,10,.28)", display: "grid", placeItems: "center" }}><Pecahan a={p} b={q} s={160} ca={i ? C.blue : "#D9342B"} /></div></React.Fragment>)}
      <div style={{ position: "absolute", left: 72, right: 72, top: 1290, textAlign: "center", font: `600 46px/1.25 ${DISPLAY}`, color: C.ink, opacity: clamp(pop(t, at("l5", "atas"))) }}>Tulis di atas angka atas yang dikalikan</div></Scene>
    <Ajakan win={W(6)} tema="C" judul={<>5/8 atau 3/5,<br /><Em>mana lebih besar?</Em></>} follow={at("l6", "follow")} biar="Tulis jawabanmu di komentar" anak="t-nisa" />
  </Reel>;
};

/* ================= CERITA LES #1 ================= */
const CL = makeTiming(cl as Timing);
export const CeritaLes01: React.FC = () => {
  const t = useT(), { at } = CL, W = (i: number) => win(CL, i), M = at("l4", "Makin");
  const l3 = ease(t, at("l3", "dilipat"), at("l3", "tiga,") + 0.2), l4 = ease(t, at("l3", "satu", 2), at("l3", "empat.") + 0.2), w3 = ease(t, at("l3", "mewarnai"), at("l3", "satu", 3) + 0.4), tm = ease(t, W(4)[0] + 0.1, at("l4", "sepertiga") + 0.3);
  const full = (i: number, scene: string) => { const [a, b] = W(i); if (t < a || t > b + 0.4) return null; const o = ease(t, b, b + 0.35); return <AbsoluteFill style={{ opacity: ease(t, a, a + 0.25) * (1 - o) }}><Penuh name={scene} tema="B" dari={a} /></AbsoluteFill>; };
  return <Reel ep="cl01" timing={cl as Timing} tema="B" label="CERITA LES #1" hookEnd={W(1)[1]} cta={W(6)[0]} penuh={[[W(2)[0], W(2)[1]], [W(5)[0], W(5)[1]]]} sfx={[...whoosh(CL, [2, 3, 4, 5, 6]), ...snd("pop", 0.35, at("l1", "Dika"), at("l3", "dilipat"), at("l3", "satu", 2), at("l3", "mewarnai")), ...snd("ding", 0.35, at("l4", "lebih"), at("l6", "follow") + 0.55)]}>
    {full(2, "h-cl02")}
    <Buka w={W(1)} scene="h-cl01" tema="B" eb="Cerita ilustrasi · Pecahan"><span style={{ display: "flex", alignItems: "center", gap: 34, marginTop: 14 }}><Pecahan a="1" b="4" s={130} c="#fff" /><span style={{ font: `600 70px/1 ${DISPLAY}` }}>atau</span><Pecahan a="1" b="3" s={130} c="#fff" /></span><span style={{ display: "block", marginTop: 22, fontSize: 92 }}><Em tema="B">Mana lebih besar?</Em></span></Buka>
    {t > at("l1", "Dika") && t < W(1)[1] + 0.2 && <Uk x={800} y={900} o={pop(t, at("l1", "Dika") + 0.3) * (1 - ease(t, W(1)[1] - 0.1, W(1)[1] + 0.2))} s={40}>¼, karena 4 &gt; 3?</Uk>}
    <Scene win={W(3)}><T1>Lipat, lalu <Em>warnai satu</Em></T1>
      <Kertas x={110} y={540} w={860} h={360} n={3} lipat={l3} isi={[0]} warna={w3} col="#F39A1E" /><Kertas x={110} y={1000} w={860} h={360} n={4} lipat={l4} isi={[0]} warna={w3} col="#2583CB" />
      <Uk x={860} y={920} o={pop(t, at("l3", "tiga,"))}>lipat 3</Uk><Uk x={860} y={1380} o={pop(t, at("l3", "empat."))}>lipat 4</Uk></Scene>
    <Scene win={W(4)}><T1><Em>1/3</Em> ternyata lebih besar</T1>
      <Kertas x={110} y={540} w={860} h={330} n={3} lipat={1} isi={[0]} warna={1} col="#F39A1E" /><Kertas x={110} y={540 + 460 - tm * 95} w={860} h={330} n={4} lipat={1} isi={[0]} warna={1} col="#2583CB" />
      <div style={{ position: "absolute", left: 253, top: 660, transform: "translate(-50%,-50%)" }}>{null}</div>
      <div style={{ position: "absolute", left: 214, top: 600 }}><Pecahan a="1" b="3" s={92} c="#fff" /></div><div style={{ position: "absolute", left: 178, top: 600 + 460 - tm * 95 }}><Pecahan a="1" b="4" s={92} c="#fff" /></div>
      {[[325, "#1259A6"], [396, "#C76A00"]].map(([x, c]) => <div key={x} style={{ position: "absolute", left: Number(x) - 3, top: 500, height: 780, width: 6, background: String(c), opacity: 0.85 * clamp(pop(t, at("l4", "lebih"))) }} />)}
      <Kartu p={pop(t, M)} st={{ left: 72, right: 72, top: 1300, padding: "32px 20px", textAlign: "center", font: `700 40px/1.2 ${DISPLAY}`, color: C.ink }}>Makin banyak dibagi, <Em>makin kecil</Em> bagiannya</Kartu></Scene>
    {full(5, "h-cl05")}
    <Ajakan win={W(6)} tema="B" judul={<>Si kecil suka belajar<br /><Em tema="B">dengan cara apa?</Em></>} follow={at("l6", "follow")} biar="biar nggak ketinggalan cerita berikutnya" anak="t-dimas" />
  </Reel>;
};
export const REELS3D = [["TipsNgajar03", TipsNgajar03, tn], ["KenapaKak01", KenapaKak01, kk], ["BahasSoal05", BahasSoal05, bs], ["SiapTka01", SiapTka01, st], ["TrikKilat03", TrikKilat03, tk], ["CeritaLes01", CeritaLes01, cl]] as const;
