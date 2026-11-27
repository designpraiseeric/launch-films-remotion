import React from "react";
import { Composition } from "remotion";
import { Film } from "./Film";
import { B } from "./kit";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Lukuluku" component={Film} width={1920} height={1080} fps={30} durationInFrames={B.total} defaultProps={{ withAudio: true }} />
    <Composition id="LukulukuPicture" component={Film} width={1920} height={1080} fps={30} durationInFrames={B.total} defaultProps={{ withAudio: false }} />
  </>
);
