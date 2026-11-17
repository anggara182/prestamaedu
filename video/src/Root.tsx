import React from "react";
import { Composition } from "remotion";
import { BahasSoal01, FPS } from "./BahasSoal01";
import timing from "./timing.json";

export const Root: React.FC = () => (
  <Composition
    id="BahasSoal01"
    component={BahasSoal01}
    durationInFrames={Math.ceil(timing.total * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
