// Pose set v2 (data): more dynamic poses and angles (run, jump, cheeks, point-up, arms crossed, lean, 3/4 turn, props).
import React from "react";
import { Figure, Rig, P } from "./Figure";

export const MindMap: React.FC = () => (
  <g>
    <rect x="-150" y="-110" width="300" height="210" rx="16" fill="#FFFDF7" stroke="#E6DCCB" strokeWidth="4" />
    <path d="M0 -6 L-88 -62 M0 -6 L92 -58 M0 -6 L-92 54 M0 -6 L88 58" stroke="#B9AE9C" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="0" cy="-6" rx="46" ry="28" fill="#F39A1E" />
    <circle cx="-92" cy="-62" r="22" fill="#1F7FC4" /><circle cx="94" cy="-58" r="22" fill="#2EB872" />
    <circle cx="-94" cy="56" r="22" fill="#E9524A" /><circle cx="90" cy="60" r="22" fill="#8D6CE0" />
  </g>
);
export const Headphones: React.FC = () => (
  <g transform="translate(0 -872)">
    <path d="M-118 10 Q-122 -150 0 -158 Q122 -150 118 10" stroke="#1F7FC4" strokeWidth="18" fill="none" strokeLinecap="round" />
    <rect x="-140" y="-20" width="40" height="72" rx="18" fill="#1F7FC4" /><rect x="100" y="-20" width="40" height="72" rx="18" fill="#17649C" />
  </g>
);
export const Block: React.FC<{ c?: string }> = ({ c = "#2EB872" }) => (
  <g><rect x="-48" y="-48" width="96" height="96" rx="10" fill={c} /><rect x="-48" y="-48" width="96" height="22" rx="10" fill="#fff" opacity="0.35" /></g>
);
export const BigPencil: React.FC = () => (
  <g transform="rotate(-38) scale(2.1)">
    <rect x="-9" y="-150" width="18" height="150" rx="3" fill="#F39A1E" />
    <rect x="-9" y="-166" width="18" height="18" rx="3" fill="#FF8FA3" />
    <path d="M-9 0 L9 0 L0 26Z" fill="#F6D2A8" /><path d="M-3 17 L3 17 L0 26Z" fill="#333" />
  </g>
);
export const Book: React.FC = () => (
  <g>
    <rect x="-120" y="-90" width="240" height="170" rx="10" fill="#1F7FC4" /><rect x="-120" y="-90" width="120" height="170" rx="10" fill="#17649C" />
    <rect x="-108" y="-80" width="104" height="150" rx="6" fill="#FFF8EC" /><rect x="4" y="-80" width="104" height="150" rx="6" fill="#FFFDF7" />
  </g>
);

export const base2 = { footA: [-48, 0] as P, footB: [48, 0] as P };
// child-scale poses (girl/boy kind); adults get their own where needed
export const POSES: Record<string, Rig> = {
  run: { expr: "nyengir", footA: [-150, -10], footB: [120, -110], handA: [-210, -520], handB: [200, -720], lean: 8, turn: 0.45, head: { tilt: 5, dx: 10 }, gaze: [0.8, -0.2] },
  jump: { expr: "nyengir", footA: [-110, -130], footB: [100, -80], handA: [-240, -980], handB: [235, -950], head: { tilt: -4 } },
  cheeks: { expr: "kaget", ...base2, handA: [-96, -836], handB: [96, -836], head: { tilt: 7 }, gaze: [0.2, -0.2] },
  cheeksHappy: { expr: "senyum", ...base2, handA: [-96, -836], handB: [96, -836], head: { tilt: -8 }, turn: -0.3 },
  pointUp: { expr: "senyum", ...base2, handA: [-150, -356], handB: [150, -1080], head: { tilt: -7, dy: -6 }, gaze: [0.5, -1], turn: 0.25 },
  mindmap34: { expr: "senyum", ...base2, handA: [-120, -600], handB: [120, -600], turn: 0.45, head: { tilt: 8, dx: 12 }, gaze: [0.5, 0.4], shoulders: [[-72, -680], [102, -684]], front: <g transform="translate(14 -600) rotate(-6)"><MindMap /></g> },
  listen34: { expr: "senyum", ...base2, handA: [-112, -870], handB: [112, -870], turn: -0.4, head: { tilt: -10, dx: -10 }, gaze: [-0.4, -0.3], front: <Headphones /> },
  blockJump: { expr: "nyengir", footA: [-100, -110], footB: [90, -60], handA: [-180, -700], handB: [210, -980], head: { tilt: 6 }, inHandB: <Block />, inHandA: <Block c="#F39A1E" /> },
  pencil: { expr: "senyum", ...base2, handA: [-150, -356], handB: [130, -720], turn: 0.3, head: { tilt: 8, dx: 8 }, gaze: [0.6, -0.4], inHandB: <BigPencil /> },
  book34: { expr: "senyum", ...base2, handA: [-60, -540], handB: [90, -540], turn: 0.4, head: { tilt: 6, dx: 10 }, gaze: [0.4, 0.6], shoulders: [[-70, -680], [104, -684]], front: <g transform="translate(18 -520) rotate(-5)"><Book /></g> },
};
export const ADULT: Record<string, Rig> = {
  armsCrossed: { expr: "senyum", ...base2, elbows: [[-176, -560], [176, -556]], handA: [70, -600], handB: [-70, -590], turn: 0.25, head: { tilt: 4, dx: 6 } },
  lean: { expr: "senyum", ...base2, handA: [-150, -362], handB: [240, -770], lean: 5, turn: 0.35, head: { tilt: 6, dx: 10 }, gaze: [0.6, 0] },
  wave34: { expr: "senyum", ...base2, handA: [-120, -400], handB: [270, -990], turn: 0.5, head: { tilt: 6, dx: 16 }, shoulders: [[-84, -715], [148, -719]], gaze: [0.6, 0] },
  point34: { expr: "senyum", ...base2, handA: [-130, -400], handB: [330, -780], turn: 0.5, head: { tilt: 4, dx: 16 }, shoulders: [[-84, -715], [148, -719]], gaze: [0.8, -0.1] },
};
