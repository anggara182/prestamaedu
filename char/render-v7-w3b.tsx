// Minggu 3 (versi ulang 23 Nov): adegan feed dengan tokoh beraksi + properti. Gradasi hanya di tokoh, grain lewat gradasi.py --no-gradient.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./FigureV7";
import { shade } from "../video/src/rigv7/gradasi";
import { look, base } from "./cast";
import { Room, Desk, OpenBook, Lamp, Pencil, PencilCup, BookStack, TestPaper } from "./sets";

const at = (x: number, y: number, id: string, rig: Rig, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}><g dangerouslySetInnerHTML={{ __html: shade(renderToStaticMarkup(<Figure look={look(id)} rig={rig} />), `w${id}${x}`) }} /></g>;

const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-44 0 L44 0 L34 -96 L-34 -96Z" fill="#D9774A" />
    <ellipse cx="0" cy="-130" rx="70" ry="54" fill="#2E9E57" /><ellipse cx="-34" cy="-160" rx="36" ry="30" fill="#3CB56A" /><ellipse cx="34" cy="-150" rx="30" ry="26" fill="#3CB56A" />
  </g>
);
/** Lembar soal di meja dengan satu baris disorot (yang ditunjuk anak). */
const Worksheet: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-170 0 L170 0 L150 -70 L-150 -70Z" fill="#FFFFFF" stroke="#E2DACB" strokeWidth="3" />
    <path d="M-120 -52 L60 -52" stroke="#D6CCBA" strokeWidth="7" strokeLinecap="round" />
    <path d="M-130 -34 L110 -34" stroke="#FFC266" strokeWidth="14" strokeLinecap="round" opacity="0.8" />
    <path d="M-130 -34 L110 -34" stroke="#C9A36A" strokeWidth="6" strokeLinecap="round" />
    <path d="M-140 -14 L40 -14" stroke="#D6CCBA" strokeWidth="7" strokeLinecap="round" />
  </g>
);

const VB = "-680 -1000 1360 858";
const SCENES: Record<string, { vb: string; node: React.ReactNode }> = {
  // Post 1: Kak Laila bertanya "bagian mana yang bikin bingung?", Dimas menunjuk baris di lembar soal.
  tanya: {
    vb: VB,
    node: (
      <>
        <Room top={-1000} win shelfX={-640} clock={null} />
        {at(-250, 170, "tentor-laila", { expr: "senyum", ...base, elbows: [[-200, -560], [197, -546]], handA: [-60, -520], handB: [330, -560], gaze: [1, 0.8], turn: 0.3, head: { tilt: 7, dy: 6 } })}
        {at(250, 210, "sd-dimas", { expr: "netral", ...base, elbows: [[-150, -560], [-30, -640]], handA: [-40, -528], handB: [-170, -575], gaze: [-0.8, 1], turn: -0.3, head: { tilt: -8, dy: 12 } })}
        <Desk y={-330} />
        <Worksheet x={40} y={-322} />
        <PencilCup x={520} y={-318} />
        <BookStack x={-560} y={-318} />
      </>
    ),
  },
  // Post 12: les privat SMP, Kak Arya mendampingi Salma.
  smp: {
    vb: VB,
    node: (
      <>
        <Room top={-1000} win={false} shelfX={420} clock={[-560, -840]} time={[16, 0]} />
        {at(-240, 170, "tentor-arya", { expr: "senyum", ...base, elbows: [[-200, -560], [190, -560]], handA: [-60, -520], handB: [300, -540], gaze: [1, 0.6], turn: 0.3, head: { tilt: 5, dy: 6 } })}
        {at(240, 210, "smp-salma", { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-40, -528], handB: [62, -532], gaze: [-0.4, 0.9], turn: -0.2, head: { tilt: -4, dy: 10 }, inHandB: <Pencil c="#1F7FC4" /> })}
        <Desk y={-330} />
        <OpenBook x={220} y={-322} />
        <BookStack x={-580} y={-318} />
        <Plant x={560} y={-330} s={0.8} />
      </>
    ),
  },
  // Carousel 5 kebiasaan, slide "baca bersama": Zahra dan Bayu berbagi satu buku.
  bersama: {
    vb: VB,
    node: (
      <>
        <Room top={-1000} win shelfX={-640} clock={null} />
        {at(-170, 210, "sd-zahra", { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-40, -528], handB: [110, -530], gaze: [0.6, 1], turn: 0.25, head: { tilt: 6, dy: 10 } })}
        {at(170, 210, "sd-bayu", { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-110, -530], handB: [40, -528], gaze: [-0.6, 1], turn: -0.25, head: { tilt: -6, dy: 10 } })}
        <Desk y={-330} />
        <OpenBook x={0} y={-322} s={1.25} />
        <Lamp x={480} y={-330} />
        <PencilCup x={-520} y={-318} />
      </>
    ),
  },
  // Carousel 5 kebiasaan, slide "sudut baca": Aisyah membaca di sudut yang terang.
  sudut: {
    vb: VB,
    node: (
      <>
        <Room top={-1000} win shelfX={-640} clock={null} />
        {at(-40, 210, "sd-aisyah", { expr: "senyum", ...base, elbows: [[-150, -560], [150, -560]], handA: [-70, -530], handB: [70, -530], gaze: [0, 1], head: { tilt: -4, dy: 12 } })}
        <Desk y={-330} />
        <OpenBook x={-40} y={-322} s={1.15} />
        <Lamp x={330} y={-330} />
        <BookStack x={-420} y={-318} />
        <Plant x={560} y={-330} s={0.8} />
      </>
    ),
  },
  // Post 16: Bayu melangkah naik satu anak tangga (badan penuh, kaki kanan terangkat).
  naik: {
    vb: "-360 -1250 720 1290",
    node: at(0, 0, "sd-bayu", { expr: "senyum", footA: [-40, 0], footB: [120, -230], handA: [-190, -560], handB: [220, -960], gaze: [0.5, -0.3], turn: 0.2, head: { tilt: 5 } }),
  },
  // Post 5: Nisa memegang lembar latihan bercentang, bangga dengan usahanya.
  puji: {
    vb: "-340 -1150 680 1150",
    node: at(0, 0, "sd-nisa", {
      expr: "senyum", ...base, elbows: [[-170, -470], [170, -470]], handA: [-128, -560], handB: [128, -560], gaze: [0, 0.1], head: { tilt: 4 },
      front: <g><TestPaper score="✓" good /><circle cx="-128" cy="-560" r="22" fill="#E8B48C" /><circle cx="128" cy="-560" r="22" fill="#E8B48C" /></g>,
    }),
  },
};

mkdirSync("out-v7w3b", { recursive: true });
for (const [name, sc] of Object.entries(SCENES)) {
  writeFileSync(`out-v7w3b/scene-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sc.vb}">${renderToStaticMarkup(<g>{sc.node}</g>)}</svg>`);
}
console.log("scenes", Object.keys(SCENES).length);
