// Renders pose set v2 cutouts.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig } from "./Figure";
import { look } from "./cast";
import { POSES, ADULT } from "./poses2";
const FR = { full: "-400 -1290 800 1330", med: "-340 -1170 680 800", close: "-270 -1120 540 580" };
const Shadow: React.FC<{ y?: number }> = ({ y = 6 }) => <ellipse cx="0" cy={y} rx="150" ry="20" fill="#000" opacity="0.12" />;
const out: [string, string, Rig, keyof typeof FR, boolean][] = [
  ["sd-dimas", "run", POSES.run, "full", true], ["sd-nisa", "jump", POSES.jump, "full", true],
  ["sd-tari", "mindmap34", POSES.mindmap34, "close", false], ["sd-aisyah", "listen34", POSES.listen34, "close", false],
  ["sd-bayu", "blockJump", POSES.blockJump, "med", false], ["sd-zahra", "cheeks", POSES.cheeks, "close", false],
  ["sd-dimas", "pencil", POSES.pencil, "med", false], ["smp-fajar", "pointUp", POSES.pointUp, "med", false],
  ["smp-salma", "book34", POSES.book34, "med", false], ["sd-nisa", "cheeksHappy", POSES.cheeksHappy, "close", false],
  ["tentor-arya", "armsCrossed", ADULT.armsCrossed, "full", true], ["tentor-laila", "lean", ADULT.lean, "full", true],
  ["tentor-dinda", "wave34", ADULT.wave34, "full", true], ["tentor-sekar", "point34", ADULT.point34, "med", false],
  ["sd-tari", "mindmap34", POSES.mindmap34, "med", false], ["sd-aisyah", "listen34", POSES.listen34, "med", false],
];
mkdirSync("out-pose2", { recursive: true });
for (const [id, pose, rig, f, sh] of out) {
  const inner = <>{sh ? <Shadow y={pose === "jump" || pose === "blockJump" ? 40 : 6} /> : null}<Figure look={look(id)} rig={rig} /></>;
  writeFileSync(`out-pose2/${id}-${pose}-${f}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FR[f]}">${renderToStaticMarkup(<g>{inner}</g>)}</svg>`);
}
console.log("poses", out.length);
