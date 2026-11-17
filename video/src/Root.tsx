import React from "react";
import { Composition } from "remotion";
import { BahasSoal01, FPS } from "./BahasSoal01";
import { BahasSoal02 } from "./BahasSoal02";
import timing from "./timing.json";
import timing02 from "./timing02.json";

export const Root: React.FC = () => (
  <>
    <Composition id="BahasSoal01" component={BahasSoal01} durationInFrames={Math.ceil(timing.total * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="BahasSoal02" component={BahasSoal02} durationInFrames={Math.ceil(timing02.total * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
