// Motion version of a canvas carousel slide (1080x1350).
// The slide HTML/CSS comes straight from the canvas (src/motion_carousel.py); every element tagged a-* gets a
// CSS keyframe animation that is paused and scrubbed by --t, so each Remotion frame is deterministic.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { animateImgs } from "./charAnim";

const FONT_CSS = () => `
@font-face{font-family:Inter;font-weight:100 900;src:url(${staticFile("fonts/Inter-400.woff2")}) format('woff2')}
${[500, 600, 700, 800, 900].map((w) => `@font-face{font-family:'Inter Tight';font-weight:${w};src:url(${staticFile(`fonts/InterTight-${w}.woff2`)}) format('woff2')}`).join("\n")}
@font-face{font-family:Montserrat;font-weight:800;src:url(${staticFile("fonts/Montserrat-800.woff2")}) format('woff2')}
@font-face{font-family:'DM Serif Display';font-style:italic;font-weight:400;src:url(${staticFile("fonts/DMSerifDisplay-italic.woff2")}) format('woff2')}
@font-face{font-family:Caveat;font-weight:500 700;src:url(${staticFile("fonts/Caveat-700.woff2")}) format('woff2')}
`;

// Apple-ish motion: soft blur-in text, characters rising in then breathing, slow Ken Burns on blurred sets.
const ANIM_CSS = `
.mroot [class*="a-"]{animation-play-state:paused!important;animation-fill-mode:both!important}
.a-blur{animation:aBlur .9s cubic-bezier(.2,.75,.15,1) calc(var(--d) - var(--t)) both}
.a-fade{animation:aFade .8s ease-out calc(var(--d) - var(--t)) both}
.a-kb{animation:aKb 7s cubic-bezier(.25,.6,.3,1) calc(0s - var(--t)) both;transform-origin:50% 40%}
.a-rise{animation:aRise 1.1s cubic-bezier(.18,.85,.2,1) calc(var(--d) - var(--t)) both, aSway 3.6s ease-in-out calc(var(--d) + 1.1s - var(--t)) infinite alternate;transform-origin:50% 100%}
@keyframes aBlur{from{opacity:0;translate:0 34px;filter:blur(14px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes aFade{from{opacity:0}to{opacity:1}}
@keyframes aKb{from{scale:1.14}to{scale:1}}
@keyframes aRise{from{opacity:0;translate:0 90px}to{opacity:1;translate:0 0}}
@keyframes aSway{from{rotate:-.9deg}to{rotate:.9deg}}
/* ambient (cover slide): full design from frame 0, seamless 7 s loop */
.ambient .a-blur,.ambient .a-fade{animation:none!important}
.ambient .a-rise{animation:none!important}
@keyframes aSwayA{from{rotate:-1.3deg}to{rotate:1.3deg}}
.ambient .a-kb{animation:none!important}
@keyframes aBreath{from{scale:1.02}to{scale:1.07}}
`;

const useFonts = () => {
  const [h] = useState(() => delayRender("fonts"));
  useEffect(() => {
    const fams = ["400 20px Inter", "600 20px Inter", "800 20px 'Inter Tight'", "700 20px 'Inter Tight'", "900 20px 'Inter Tight'", "800 20px Montserrat", "italic 400 20px 'DM Serif Display'", "700 20px Caveat"];
    Promise.all(fams.map((f) => document.fonts.load(f))).then(() => continueRender(h));
  }, [h]);
};

export const MotionSlide: React.FC<{ css: string; html: string; ambient?: boolean }> = ({ css, html, ambient }) => {
  useFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drawing = Math.floor(frame / 2); // animate on twos
  const body = animateImgs(html, (drawing * 2) / fps, drawing).replace(/@@([\w.-]+)/g, (_, f) => staticFile(`v7/${f}`));
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <style>{FONT_CSS() + css + ANIM_CSS}</style>
      <div className={ambient ? "mroot ambient" : "mroot"} style={{ ["--t" as string]: `${(frame / fps).toFixed(4)}s` }} dangerouslySetInnerHTML={{ __html: body }} />
    </AbsoluteFill>
  );
};
