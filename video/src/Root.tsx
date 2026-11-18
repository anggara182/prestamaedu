import React from "react";
import { Composition } from "remotion";
import { BahasSoal01, FPS } from "./BahasSoal01";
import { BahasSoal02 } from "./BahasSoal02";
import { BahasSoal02v2 } from "./BahasSoal02v2";
import { BahasSoal03 } from "./BahasSoal03";
import { TipsNgajar01 } from "./TipsNgajar01";
import { TrikKilat01 } from "./TrikKilat01";
import timing from "./timing.json";
import timing02 from "./timing02.json";
import tBs03 from "./timing-bs03.json";
import tTn01 from "./timing-tn01.json";
import tTk01 from "./timing-tk01.json";
import { MotionSlide } from "./MotionSlide";
import { SLIDES as P04 } from "./slides-p04";
import { SLIDES as W1 } from "./slides-w1";
const W1_IDS = ["SEL-1", "SEL-2", "SEL-3", "SEL-4", "SEL-5", "SEL-6", "SEL-7", "JUM-1", "JUM-2", "SAB-1", "SAB-2", "SAB-3"];

export const Root: React.FC = () => (
  <>
    <Composition id="BahasSoal01" component={BahasSoal01} durationInFrames={Math.ceil(timing.total * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="BahasSoal02" component={BahasSoal02} durationInFrames={Math.ceil(timing02.total * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="BahasSoal02v2" component={BahasSoal02v2} durationInFrames={Math.ceil(timing02.total * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="BahasSoal03" component={BahasSoal03} durationInFrames={Math.ceil(tBs03.total * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="TipsNgajar01" component={TipsNgajar01} durationInFrames={Math.ceil(tTn01.total * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="TrikKilat01" component={TrikKilat01} durationInFrames={Math.ceil(tTk01.total * FPS)} fps={FPS} width={1080} height={1920} />
    {P04.map((sl, i) => <Composition key={`p04-${i}`} id={`Carousel04-${i + 1}`} component={MotionSlide} defaultProps={{ ...sl, ambient: true }} durationInFrames={168} fps={24} width={1080} height={1350} />)}
    {W1.map((sl, i) => <Composition key={`w1-${i}`} id={`CarouselW1-${W1_IDS[i]}`} component={MotionSlide} defaultProps={{ ...sl, ambient: true }} durationInFrames={168} fps={24} width={1080} height={1350} />)}
  </>
);
