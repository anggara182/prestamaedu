// node stills.mjs <Comp> <detik,detik,...> [outdir] : gambar cek setengah ukuran
import { bundle } from "@remotion/bundler"; import { renderStill, selectComposition, openBrowser } from "@remotion/renderer"; import fs from "fs";
const jobs = process.argv.slice(2).filter((a) => a.includes(":")); const out = "/tmp/w/st"; fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: "src/index.ts" }); const b = await openBrowser("chrome").catch(() => undefined);
for (const j of jobs) { const [id, ts] = j.split(":"); const composition = await selectComposition({ serveUrl, id, puppeteerInstance: b });
  for (const s of ts.split(",")) { await renderStill({ composition, serveUrl, puppeteerInstance: b, frame: Math.min(composition.durationInFrames - 1, Math.round(+s * 30)), output: `${out}/${id}-${s.padStart(5, "0")}.jpg`, imageFormat: "jpeg", scale: 0.4 }); } console.log(id); }
process.exit(0);
