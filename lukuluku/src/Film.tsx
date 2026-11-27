import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { B } from "./kit";
import { Act1 } from "./Act1";
import { Act2 } from "./Act2";
import { Act3 } from "./Act3";

/* One timeline; every act reads the absolute frame, so cuts stay exactly on the word map in beats.json. */
export const Film: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0E0E0F" }}>
      {f < B.act2 ? <Act1 /> : f < B.act3 ? <Act2 /> : <Act3 />}
      {withAudio && <Audio src={staticFile("audio/mix.wav")} />}
    </AbsoluteFill>
  );
};
