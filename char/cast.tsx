// Prestama cast data: 20 stock characters + 6 poses. Rendered by render-cast.tsx, reused by scene scripts.
import React from "react";
import { Look, Rig } from "./Figure";

const SK = {
  // v5 (18 Nov, adrian: "jangan sawo matang semua, cenderung cerah")
  terang: { skin: "#F7D6BC", skinLight: "#FCE7D6", skinShade: "#E7B898" },
  kuning: { skin: "#F2C9A3", skinLight: "#F9DEC4", skinShade: "#DDAB83" },
  sawo: { skin: "#E3AE85", skinLight: "#EFC6A3", skinShade: "#C99068" },
  coklat: { skin: "#CC946A", skinLight: "#DFAC84", skinShade: "#AF784F" },
};
const WHITE = { shirt: "#F7F4EE", shirtShade: "#DAD3C6" };
const SD = { bottom: "#B8282C", bottomShade: "#8E1C22", tie: "#B8282C", tieShade: "#8E1C22" };
const SMP = { bottom: "#22305E", bottomShade: "#18234A", tie: "#22305E", tieShade: "#18234A" };
const NAVY = { bottom: "#3B4A5E", bottomShade: "#2C3848" };

type CastMember = { id: string; name: string; role: string; group: "tentor" | "sd" | "smp" | "ortu"; look: Look };
export const CAST: CastMember[] = [
  // ---- tentor ----
  { id: "tentor-laila", name: "Kak Laila", role: "Tentor · pashmina", group: "tentor", look: { kind: "woman", ...SK.terang, hair: "#1E1513", hijab: "#1F7FC4", hijabShade: "#17649C", hijabStyle: "pashmina", top: "kemeja", longSleeve: true, ...WHITE, ...NAVY } },
  { id: "tentor-dinda", name: "Kak Dinda", role: "Tentor · hijab lebar", group: "tentor", look: { kind: "woman", ...SK.kuning, hair: "#1E1513", hijab: "#7FA88B", hijabShade: "#5F8A6D", hijabStyle: "lebar", top: "kemeja", longSleeve: true, shirt: "#F4EBDD", shirtShade: "#DCCFBC", bottom: "#6B5A4E", bottomShade: "#54463C" } },
  { id: "tentor-sekar", name: "Kak Sekar", role: "Tentor · kacamata", group: "tentor", look: { kind: "woman", ...SK.kuning, hair: "#2A1D17", hairStyle: "bob", glasses: "bulat", top: "kemeja", shirt: "#CFE3F3", shirtShade: "#A9C8E2", bottomStyle: "celana", ...NAVY } },
  { id: "tentor-arya", name: "Kak Arya", role: "Tentor · kemeja", group: "tentor", look: { kind: "man", ...SK.kuning, hair: "#1A1412", hairStyle: "cepak", glasses: "kotak", top: "kemeja", shirt: "#1F7FC4", shirtShade: "#17649C", bottom: "#2C3848", bottomShade: "#1F2836" } },
  { id: "tentor-bima", name: "Kak Bima", role: "Tentor · batik", group: "tentor", look: { kind: "man", ...SK.coklat, hair: "#1A1412", hairStyle: "ikal", top: "batik", shirt: "#B9773A", shirtShade: "#94592A", bottom: "#3A3530", bottomShade: "#2A2622" } },
  { id: "tentor-ayu", name: "Kak Ayu", role: "Tentor · kasual", group: "tentor", look: { kind: "woman", ...SK.terang, hair: "#22170F", hairStyle: "kuncir", top: "kaos", shirt: "#F39A1E", shirtShade: "#D07F0E", bottomStyle: "celana", bottom: "#33415A", bottomShade: "#263247" } },
  // ---- murid SD ----
  { id: "sd-nisa", name: "Nisa", role: "SD · seragam", group: "sd", look: { kind: "girl", hair: "#1E1513", ...SK.kuning, ...WHITE, ...SD } },
  { id: "sd-dimas", name: "Dimas", role: "SD · seragam", group: "sd", look: { kind: "girl", boy: true, hair: "#1A1412", ...SK.kuning, ...WHITE, ...SD } },
  { id: "sd-aisyah", name: "Aisyah", role: "SD · seragam berhijab", group: "sd", look: { kind: "girl", hair: "#1E1513", hijab: "#FBFAF6", hijabShade: "#DCD6CA", hijabAccent: "#CFC8BA", hijabStyle: "bergo", longSleeve: true, longSkirt: true, ...SK.terang, ...WHITE, ...SD } },
  { id: "sd-rendi", name: "Rendi", role: "SD · Pramuka", group: "sd", look: { kind: "girl", boy: true, hair: "#1A1412", ...SK.sawo, shirt: "#B8925C", shirtShade: "#977442", bottom: "#6B4E2E", bottomShade: "#553C22", tie: "#C62828", tieShade: "#9E1F1F" } },
  { id: "sd-bayu", name: "Bayu", role: "SD · baju rumah", group: "sd", look: { kind: "girl", boy: true, casual: true, hair: "#1A1412", ...SK.sawo, shirt: "#F39A1E", shirtShade: "#D07F0E", ...NAVY } },
  { id: "sd-tari", name: "Tari", role: "SD · baju rumah", group: "sd", look: { kind: "girl", casual: true, hair: "#1E1513", ...SK.terang, shirt: "#4FA3DD", shirtShade: "#2E86C8", bottom: "#5A6B8C", bottomShade: "#45546F" } },
  { id: "sd-zahra", name: "Zahra", role: "SD · baju rumah berhijab", group: "sd", look: { kind: "girl", casual: true, hair: "#1E1513", hijab: "#F2A7B5", hijabShade: "#D98798", hijabStyle: "bergo", longSleeve: true, longSkirt: true, ...SK.kuning, shirt: "#B9A3E3", shirtShade: "#9A82CC", bottom: "#6F5BA8", bottomShade: "#584690" } },
  // ---- murid SMP ----
  { id: "smp-fajar", name: "Fajar", role: "SMP · seragam", group: "smp", look: { kind: "girl", teen: true, boy: true, longPants: true, hair: "#1A1412", ...SK.kuning, ...WHITE, ...SMP } },
  { id: "smp-salma", name: "Salma", role: "SMP · seragam berhijab", group: "smp", look: { kind: "girl", hair: "#1E1513", hijab: "#FBFAF6", hijabShade: "#DCD6CA", hijabAccent: "#CFC8BA", hijabStyle: "bergo", teen: true, longSleeve: true, longSkirt: true, ...SK.kuning, ...WHITE, ...SMP } },
  { id: "smp-kevin", name: "Kevin", role: "SMP · baju santai", group: "smp", look: { kind: "girl", teen: true, boy: true, casual: true, longPants: true, hair: "#1A1412", ...SK.kuning, shirt: "#2EB872", shirtShade: "#1F8F55", bottom: "#3B4A5E", bottomShade: "#2C3848" } },
  // ---- orang tua (tidak dipakai lagi: adrian 18 Nov, karakter hanya anak, remaja, dewasa muda) ----
  { id: "ortu-bunda", name: "Bunda Hana", role: "Orang tua · berhijab", group: "ortu", look: { kind: "woman", ...SK.terang, hair: "#1E1513", hijab: "#C9786B", hijabShade: "#A85E52", longSleeve: true, shirt: "#F1E4D3", shirtShade: "#D9C8B2", bottom: "#6B5A4E", bottomShade: "#54463C" } },
  { id: "ortu-ibu", name: "Ibu Maya", role: "Orang tua", group: "ortu", look: { kind: "woman", ...SK.kuning, hair: "#2A1D17", hairStyle: "sanggul", top: "kemeja", shirt: "#E9C46A", shirtShade: "#CBA74E", bottom: "#4A5568", bottomShade: "#38404F" } },
  { id: "ortu-ayah", name: "Ayah Rudi", role: "Orang tua · batik", group: "ortu", look: { kind: "man", ...SK.sawo, hair: "#1A1412", hairStyle: "cepak", mustache: "#241A16", top: "batik", shirt: "#2F6E9E", shirtShade: "#22557B", bottom: "#2C3848", bottomShade: "#1F2836" } },
  { id: "ortu-kakek", name: "Kakek Harun", role: "Kakek · peci", group: "ortu", look: { kind: "man", ...SK.coklat, hair: "#8E8A85", old: true, hat: "peci", hatColor: "#1D1D1F", glasses: "bulat", top: "kemeja", shirt: "#F1E8D8", shirtShade: "#D8CBB4", bottom: "#4A4036", bottomShade: "#382F27" } },
];

/* ---------- props ---------- */
const Book: React.FC = () => (
  <g>
    <rect x="-120" y="-90" width="240" height="170" rx="10" fill="#1F7FC4" />
    <rect x="-120" y="-90" width="120" height="170" rx="10" fill="#17649C" />
    <rect x="-108" y="-80" width="104" height="150" rx="6" fill="#FFF8EC" />
    <rect x="4" y="-80" width="104" height="150" rx="6" fill="#FFFDF7" />
    {[0, 1, 2, 3].map((k) => <rect key={k} x="18" y={-60 + k * 30} width={k === 3 ? 50 : 76} height="8" rx="4" fill="#D9CDB8" />)}
    {[0, 1, 2, 3].map((k) => <rect key={"l" + k} x="-94" y={-60 + k * 30} width={k === 2 ? 46 : 76} height="8" rx="4" fill="#D9CDB8" />)}
  </g>
);

/* ---------- poses (child coordinates; adults reuse them, arms are longer so they bend more) ---------- */
export const base = { footA: [-48, 0] as [number, number], footB: [48, 0] as [number, number] };
export const POSES: Record<string, (adult: boolean) => Rig> = {
  stand: (a) => ({ expr: "senyum", ...base, handA: a ? [-150, -362] : [-150, -356], handB: a ? [150, -362] : [150, -356] }),
  wave: (a) => ({ expr: "senyum", ...base, handA: a ? [-150, -362] : [-150, -356], handB: a ? [250, -980] : [215, -930], head: { tilt: 4 } }),
  point: (a) => ({ expr: "senyum", ...base, handA: a ? [-150, -362] : [-150, -356], handB: a ? [290, -820] : [268, -790], head: { tilt: 3, dx: 6 }, gaze: [0.6, -0.2] }),
  cheer: (a) => ({ expr: "senyum", footA: [-56, 0], footB: [56, 0], handA: a ? [-250, -990] : [-215, -930], handB: a ? [250, -990] : [215, -930] }),
  think: (a) => ({ expr: "netral", ...base, handA: a ? [-70, -600] : [-60, -560], handB: a ? [40, -800] : [36, -770], head: { tilt: -6 }, gaze: [-0.6, -0.6] }),
  book: (a) => ({ expr: "senyum", ...base, elbows: a ? [[-150, -555], [150, -555]] : [[-118, -560], [118, -560]], handA: a ? [-80, -520] : [-66, -505], handB: a ? [80, -520] : [66, -505], head: { tilt: -3, dy: 6 }, gaze: [0, 0.6], front: <g transform={`translate(0 ${a ? -500 : -480})`}><Book /></g> }),
};
export const adultOf = (l: Look) => l.kind !== "girl";
export const look = (id: string) => { const c = CAST.find((x) => x.id === id); if (!c) throw new Error(id); return c.look; };
