// Minggu 1 scenes, rig v7 (gaya lembut). Sama dengan char/render-v7-w1.tsx: kulit palet cerah, tanpa sosok orang tua.
import React from "react";
import { Figure, Look, Rig } from "./Figure";
import { Room, Desk, OpenBook, Lamp, Timer, PaperBall, Pencil, PencilCup, BookStack, Sticky, MathBook, TestPaper, Corkboard, Bubble, Eraser, BrokenPencil, Scribble, ToteBag, Porch } from "./sets";

const SK = {
  terang: { skin: "#F7D6BC", skinLight: "#FCE7D6", skinShade: "#E7B898" },
  sawo: { skin: "#E3AE85", skinLight: "#EFC6A3", skinShade: "#C99068" },
  coklat: { skin: "#CC946A", skinLight: "#DFAC84", skinShade: "#AF784F" },
};
const GIRL: Look = { kind: "girl", casual: true, hair: "#1E1513", ...SK.sawo, shirt: "#4FA3DD", shirtShade: "#2E86C8", bottom: "#5A6B8C", bottomShade: "#45546F" };
const BOY: Look = { kind: "girl", boy: true, casual: true, hair: "#1A1412", ...SK.coklat, shirt: "#F39A1E", shirtShade: "#D07F0E", bottom: "#3B4A5E", bottomShade: "#2C3848" };
const SIS: Look = {
  kind: "girl", hair: "#1E1513", hijab: "#F2A7B5", hijabShade: "#D98798", hijabAccent: "#E7A0B0", hijabStyle: "bergo", longSleeve: true, longSkirt: true,
  ...SK.terang, casual: true, shirt: "#B9A3E3", shirtShade: "#9A82CC", bottom: "#6F5BA8", bottomShade: "#584690",
};
const KAKAK: Look = { // kakak berkerudung (dulu "ibu")
  kind: "woman", ...SK.terang, hair: "#1E1513", hijab: "#C9786B", hijabShade: "#A85E52", longSleeve: true,
  shirt: "#F1E4D3", shirtShade: "#D9C8B2", bottom: "#6B5A4E", bottomShade: "#54463C",
};
const TUTOR: Look = {
  kind: "woman", ...SK.terang, hair: "#1E1513", hijab: "#1F7FC4", hijabShade: "#17649C", hijabStyle: "pashmina",
  top: "kemeja", longSleeve: true, shirt: "#F7F4EE", shirtShade: "#DAD3C6", bottom: "#3B4A5E", bottomShade: "#2C3848",
};
const STUDENT: Look = {
  kind: "girl", hair: "#1E1513", hijab: "#FBFAF6", hijabShade: "#DCD6CA", hijabAccent: "#CFC8BA", hijabStyle: "bergo",
  longSleeve: true, longSkirt: true, ...SK.terang, shirt: "#F7F4EE", shirtShade: "#DAD3C6", bottom: "#B8282C", bottomShade: "#8E1C22", tie: "#B8282C", tieShade: "#8E1C22",
};
const base = { footA: [-48, 0] as [number, number], footB: [48, 0] as [number, number] };
// Idle animation for every person in a scene (motion carousels): breathing, head tilt, glances, busy hands,
// waving when a hand is raised, head shake when shocked. Periods are 7 s / n so a 7 s video loops seamlessly.
const LOOP = 7;
const sn = (t: number, n: number, ph = 0) => Math.sin((2 * Math.PI * n * t) / LOOP + ph);
const animRig = (rig: Rig, t: number, ph: number): Rig => {
  const h = rig.head ?? {};
  const shocked = rig.expr === "kaget";
  const r: Rig = { ...rig, head: { ...h, tilt: (h.tilt ?? 0) + (shocked ? 6 * sn(t, 8, ph) : 2.5 * sn(t, 2, ph)), dy: (h.dy ?? 0) + 3 * Math.abs(sn(t, 4, ph)) } };
  if (rig.gaze) r.gaze = [rig.gaze[0] + 0.2 * sn(t, 2, ph + 1), rig.gaze[1]];
  const hb = rig.handB as [number, number];
  if (hb && hb[1] < -760 && !shocked) r.handB = [hb[0] + 34 * sn(t, 6, ph), hb[1] + 10 * Math.abs(sn(t, 6, ph))]; // wave
  else if (hb) r.handB = [hb[0] + 5 * sn(t, 8, ph), hb[1] + 4 * sn(t, 8, ph + 1.3)]; // writing / fidgeting
  const ha = rig.handA as [number, number];
  if (ha) r.handA = [ha[0], ha[1] + 3 * sn(t, 4, ph + 2)];
  return r;
};
const at = (x: number, y: number, look: Look, rig: Rig) => {
  const t = (globalThis as unknown as { __animT?: number }).__animT ?? 0;
  return <g transform={`translate(${x} ${y})`}><Figure look={look} rig={animRig(rig, t, x * 0.013)} /></g>;
};

/* ---------- scenes ---------- */
// lesDiRumah split into layers (v3 feed: room can be blurred/feathered while the people stay crisp on top)
const LES_BG = <Room top={-1000} win={false} shelfX={330} clock={[-570, -850]} wall="#D9E9F6" />;
const LES_FG = () => (
  <>
        {at(-230, 170, TUTOR, { expr: "senyum", ...base, elbows: [[-200, -560], [197, -546]], handA: [-60, -520], handB: [370, -520], gaze: [1, 0.8], turn: 0.3, head: { tilt: 6, dy: 6 } })}
        {at(230, 210, STUDENT, { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-40, -528], handB: [62, -532], gaze: [-0.4, 1], turn: -0.15, head: { tilt: -5, dy: 10 }, inHandB: <Pencil /> })}
        <Desk y={-330} />
        <OpenBook x={200} y={-322} />
        <PencilCup x={-520} y={-318} />
        <BookStack x={520} y={-318} />
  </>
);
const SEL_VB = "-680 -1000 1360 858";
export const buildScenes = (): Record<string, { vb: string; node: React.ReactNode }> => ({
  // Senin: 20 menit sehari. Duduk menulis, siku di meja.
  belajar20: {
    vb: "-680 -900 1360 760",
    node: (
      <>
        <Room top={-900} />
        {at(-120, 210, GIRL, { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-45, -528], handB: [62, -532], gaze: [0.1, 1], head: { tilt: -6, dy: 14 }, inHandB: <Pencil /> })}
        <Desk y={-330} />
        <OpenBook x={-110} y={-322} />
        <Lamp x={360} y={-330} />
        <Timer x={150} y={-400} />
      </>
    ),
  },
  // Selasa: anak buntu mengerjakan PR, kakak menenangkan dari belakang.
  prSulit: {
    vb: "-680 -1000 1360 840",
    node: (
      <>
        <Room top={-1000} />
        {at(330, 130, KAKAK, { expr: "senyum", ...base, handA: [-305, -625], handB: [140, -420], gaze: [-1, 0.6], turn: -0.35, head: { tilt: -8, dy: 10 } })}
        {at(-80, 210, BOY, { expr: "sedih", ...base, elbows: [[-150, -560], [112, -578]], handA: [-40, -528], handB: [52, -740], gaze: [0, 1], head: { tilt: 10, dy: 30, dx: 8 } })}
        <Desk y={-330} />
        <OpenBook x={-90} y={-322} scribble />
        <PaperBall x={-430} y={-350} /><PaperBall x={-360} y={-342} r={20} /><PaperBall x={190} y={-348} r={22} />
      </>
    ),
  },
  // Jumat: les privat di rumah, tentor menunjuk buku murid.
  lesDiRumah: {
    vb: "-680 -1000 1360 760",
    node: (
      <>
        {LES_BG}
        {LES_FG()}
      </>
    ),
  },
  /* ---- Selasa carousel: 5 tanda (anak yang sama dengan cover) ---- */
  // 1 · PR selesai jauh lebih lama: malam, jam 21.30, PR 5 soal belum beres.
  tanda1: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} night shelf={false} clock={[-540, -820]} clockR={74} time={[21, 30]} />
        <Sticky x={-345} y={-800} lines={["PR MTK", "5 soal"]} />
        {at(-60, 210, BOY, { expr: "datar", ...base, elbows: [[-150, -560], [150, -560]], handA: [-45, -528], handB: [62, -532], gaze: [-1, -0.9], turn: -0.25, head: { tilt: -6, dy: 8 }, inHandB: <Pencil c="#1F7FC4" /> })}
        <Desk y={-330} />
        <OpenBook x={-50} y={-322} smudge />
        <BookStack x={-470} y={-318} />
        <Lamp x={390} y={-330} />
      </>
    ),
  },
  // 2 · Menghindari pelajaran tertentu: tangan dilipat, buang muka dari buku Matematika.
  tanda2: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} time={[16, 0]} />
        {at(-120, 200, BOY, { expr: "datar", ...base, elbows: [[-128, -560], [128, -575]], handA: [45, -615], handB: [-45, -600], gaze: [-1, 0.1], turn: -0.45, head: { tilt: -8, dy: 6 } })}
        <Desk y={-330} />
        <MathBook x={230} y={-318} />
        <PencilCup x={430} y={-318} />
      </>
    ),
  },
  // 3 · Nilai turun tiba-tiba: memegang kertas ulangan 55, nilai 90 lama di papan.
  tanda3: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} win={false} shelf={false} clock={[-540, -830]} time={[13, 10]} />
        <Corkboard x={400} y={-620} />
        <g transform="translate(-110 300) scale(1.25)">
          {(() => {
            // holding the test paper: head/gaze move via animRig, paper and both hands bob together
            const t = (globalThis as unknown as { __animT?: number }).__animT ?? 0;
            const b = 5 * sn(t, 4, 0.6);
            const r = animRig({ expr: "sedih", ...base, gaze: [0.2, 1], head: { tilt: 6, dy: 20 } }, t, 0);
            return <Figure look={BOY} rig={{ ...r, handA: [-128, -480 + b], handB: [128, -480 + b], front: <g transform={`translate(0 ${b})`}><TestPaper score="55" /><circle cx="-122" cy="-500" r="17" fill={BOY.skin} /><circle cx="122" cy="-500" r="17" fill={BOY.skinShade} /></g> }} />;
          })()}
        </g>
      </>
    ),
  },
  // 4 · Sering bilang "aku nggak bisa": bahu turun, tangan di pangkuan.
  tanda4: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} win={false} clock={null} />
        {at(-150, 210, BOY, { expr: "sedih", ...base, handA: [-96, -420], handB: [96, -420], gaze: [0, 1], head: { tilt: 8, dy: 34 } })}
        <Bubble x={40} y={-940} w={470} h={200} tail={[-10, -650]} lines={["Aku nggak", "bisa…"]} />
        <Desk y={-330} />
        <OpenBook x={-140} y={-322} smudge />
        <Eraser x={170} y={-330} />
        <PaperBall x={420} y={-350} />
      </>
    ),
  },
  // 5 · Mudah frustrasi: kedua tangan di kepala, pensil patah, kertas diremas.
  tanda5: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} time={[19, 40]} />
        <Scribble x={-80} y={-880} />
        {at(-80, 210, BOY, { expr: "kaget", ...base, handA: [-120, -900], handB: [120, -900], gaze: [0, 0.3], head: { dy: 10 } })}
        <Desk y={-330} />
        <OpenBook x={-80} y={-322} scribble />
        <BrokenPencil x={220} y={-326} />
        <PaperBall x={-440} y={-350} /><PaperBall x={-370} y={-342} r={20} /><PaperBall x={420} y={-350} r={24} />
      </>
    ),
  },
  // 7 · Penutup: anak yang sama, kini semangat belajar bersama kakak tentor.
  selesai: {
    vb: SEL_VB,
    node: (
      <>
        <Room top={-1000} win={false} shelfX={330} clock={[-570, -850]} time={[16, 30]} />
        {at(-230, 170, TUTOR, { expr: "senyum", ...base, elbows: [[-200, -560], [197, -546]], handA: [-60, -520], handB: [370, -520], gaze: [1, 0.6], turn: 0.3, head: { tilt: 6, dy: 6 } })}
        {at(230, 210, BOY, { expr: "nyengir", ...base, elbows: [[-150, -560], [170, -780]], handA: [-40, -528], handB: [160, -930], gaze: [-0.8, 0], turn: -0.25, head: { tilt: -4 } })}
        <Desk y={-330} />
        <OpenBook x={200} y={-322} check />
        <PencilCup x={-520} y={-318} />
        <BookStack x={520} y={-318} />
      </>
    ),
  },
  // Minggu: tentor datang ke rumah, disambut kakak dan adik di pintu.
  tentorDatang: {
    vb: "-680 -1100 1360 980",
    node: (
      <>
        <Porch />
        {at(-420, 110, SIS, { expr: "senyum", ...base, handA: [-150, -356], handB: [150, -356], gaze: [1, 0.2], turn: 0.3 })}
        {at(-150, 120, GIRL, { expr: "senyum", ...base, elbows: [[-125, -555], [185, -640]], handA: [-140, -420], handB: [195, -790], gaze: [1, 0], turn: 0.35, head: { tilt: 4 } })}
        {at(370, 60, TUTOR, { expr: "senyum", ...base, elbows: [[-170, -540], [150, -550]], handA: [-30, -645], handB: [150, -380], gaze: [-1, 0.2], turn: -0.35, head: { tilt: -4 }, inHandB: <ToteBag /> })}
      </>
    ),
  },
});

/** Front layer (people, desk, props) of a scene at animation time t (seconds). */
export const sceneFront = (name: string, t: number) => {
  (globalThis as unknown as { __animT?: number }).__animT = t;
  const sc = buildScenes()[name];
  const kids = React.Children.toArray((sc.node as React.ReactElement<{ children: React.ReactNode }>).props.children);
  return { vb: sc.vb, nodes: kids.filter((c) => !(React.isValidElement(c) && (c.type === Room || c.type === Porch))) };
};
