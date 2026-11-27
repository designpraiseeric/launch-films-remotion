import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame} from 'remotion';
import {loadFonts} from './fonts';
import {C} from './theme';
import {TOTAL, cue} from './tl';
import {Reveal, outStyle} from './Transitions';
import SC from './scenes.json';
import {Hook, TitleScene} from './Act1';
import {Inside, Grounded, Extension, References, Readings} from './Act2';
import {RunThrough, Tips} from './Act3';
import {GetIt, End} from './Act4';
import {Prompter, PROMPT_TOTAL} from './Prompter';
loadFonts();
const COMP: Record<string, React.FC> = {hook: Hook, title: TitleScene, inside: Inside, grounded: Grounded, extension: Extension, refs: References, readings: Readings, run: RunThrough, tips: Tips, getit: GetIt, end: End};
export const END_HOLD = 30 * 2; // extra seconds on the routes card
export const FILM_TOTAL = TOTAL + END_HOLD;
export const scenes = () => {
  const s = (SC as any[]).map(x => ({...x, a: x.at ? cue(x.at[0], x.at[1], x.at[2], x.at[3]) : 0}));
  return s.map((x, i) => ({...x, b: i + 1 < s.length ? s[i + 1].a : FILM_TOTAL, dNext: i + 1 < s.length ? s[i + 1].d : 0, trNext: i + 1 < s.length ? s[i + 1].tr : 'cut'}));
};
const Film: React.FC = () => {
  const f = useCurrentFrame(); const S = scenes();
  return <AbsoluteFill style={{background: C.bg}}>
    {S.filter(s => f >= s.a && f < s.b + s.dNext).map(s => {
      const X = COMP[s.id]; const pin = s.d ? (f - s.a) / s.d : 1; const pout = s.dNext ? (f - s.b) / s.dNext : 0;
      return <AbsoluteFill key={s.id} style={{zIndex: s.a}}>
        <Reveal type={s.tr} p={pin} x={s.o ? s.o[0] : 960} y={s.o ? s.o[1] : 540}><AbsoluteFill style={outStyle(s.trNext, pout)}><X /></AbsoluteFill></Reveal>
      </AbsoluteFill>;
    })}
  </AbsoluteFill>;
};
export const Root: React.FC = () => <>
  <Composition id="Film" component={Film} durationInFrames={FILM_TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="Prompter" component={Prompter} durationInFrames={PROMPT_TOTAL} fps={30} width={1920} height={1080} />
</>;
