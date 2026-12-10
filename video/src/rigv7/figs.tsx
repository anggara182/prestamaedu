// Figur post feed (Minggu 3+), rig v7. Satu definisi dipakai gambar statis (char/render-v7-feed.tsx, t=0)
// dan carousel motion (charAnim, idle 7 dtk loop). Nama = nama file aset (tanpa .svg).
import React from "react";
import { Figure, Rig } from "./Figure";
import { look, POSES as CP } from "./cast";
import { POSES, ADULT } from "./poses2";

type P = [number, number];
const LOOP = 7;
const sn = (t: number, n: number, ph = 0) => Math.sin((2 * Math.PI * n * t) / LOOP + ph);
const KID = "-340 -1150 680 800";
const ADU = "-330 -1120 760 860";
export type FigDef = { vb: string; id: string; rig: Rig };
const F = (id: string, rig: Rig, vb = id.startsWith("tentor") ? ADU : KID): FigDef => ({ vb, id, rig });
export const FIGS: Record<string, FigDef> = {
  "w3-laila-tunjuk": F("tentor-laila", ADULT.point34),
  "w3-laila-lambai": F("tentor-laila", ADULT.wave34),
  "w3-dinda-lambai": F("tentor-dinda", ADULT.wave34),
  "w3-dinda-tunjuk": F("tentor-dinda", ADULT.point34),
  "w3-dinda-silang": F("tentor-dinda", ADULT.armsCrossed),
  "w3-tari-sorak": F("sd-tari", { ...CP.cheer(false) }, "-360 -1260 720 900"),
  "w3-tari-senyum": F("sd-tari", { ...CP.stand(false), gaze: [0.3, 0] }),
  "w3-tari-pensil": F("sd-tari", POSES.pencil),
  "w3-nisa-buku": F("sd-nisa", POSES.book34),
  "w3-nisa-mikir": F("sd-nisa", { ...CP.think(false) }),
  "w3-dimas-mikir": F("sd-dimas", { ...CP.think(false) }),
  "w3-dimas-pensil": F("sd-dimas", POSES.pencil),
  "w3-fajar-santai": F("smp-fajar", { ...CP.stand(false), turn: 0.25, gaze: [0.4, 0] }),
  "w3-fajar-tunjuk": F("smp-fajar", POSES.pointUp, "-380 -1260 760 950"),
  "w3-salma-buku": F("smp-salma", POSES.book34),
  "w3-zahra-lambai": F("sd-zahra", { ...CP.wave(false) }, "-360 -1260 720 900"),
  "w3-zahra-kaget": F("sd-zahra", POSES.cheeks),
  "w3-bayu-senyum": F("sd-bayu", { ...CP.stand(false), turn: -0.2, gaze: [-0.3, 0] }),
  "w3-aisyah-buku": F("sd-aisyah", POSES.book34),
  "w3-aisyah-dengar": F("sd-aisyah", POSES.listen34),
};
const add = (p: P | undefined, dx: number, dy: number): P | undefined => (p ? [p[0] + dx, p[1] + dy] : p);
/** Idle 7 dtk loop: napas, kepala miring, lirikan, tangan bergerak kecil, lambaian kalau tangan terangkat. */
export const idle = (rig: Rig, t: number, ph = 0): Rig => {
  const h = rig.head ?? {};
  const r: Rig = { ...rig, head: { ...h, tilt: (h.tilt ?? 0) + 3 * sn(t, 2, ph), dy: (h.dy ?? 0) + 3 * Math.abs(sn(t, 4, ph)) } };
  if (rig.gaze) r.gaze = [rig.gaze[0] + 0.2 * sn(t, 2, ph + 1), rig.gaze[1]];
  const hb = rig.handB as P | undefined;
  if (hb && hb[1] < -900 && !rig.inHandB) r.handB = [hb[0] + 30 * sn(t, 6, ph), hb[1] + 10 * Math.abs(sn(t, 6, ph))];
  else r.handB = add(hb, 4 * sn(t, 8, ph), 5 * sn(t, 4, ph + 1.3));
  r.handA = add(rig.handA as P | undefined, 0, 4 * sn(t, 4, ph + 2));
  return r;
};
export const drawFig = (name: string, t: number | null) => {
  const d = FIGS[name];
  return <Figure look={look(d.id)} rig={t === null ? d.rig : idle(d.rig, t, name.length)} />;
};
