import React from "react";
import { registerRoot, Composition, staticFile } from "remotion";
import { makeShort } from "./shorts/Short";
import * as A from "./episodes/shorts-pieges-v12/episode";
import * as B from "./episodes/shorts-pieges-v17/episode";
import * as C from "./episodes/shorts-pieges-v18/episode";
import * as D from "./episodes/shorts-images-23/episode";
const EPS: any[] = [A, B, C, D];
const R: React.FC = () => React.createElement(React.Fragment, null, ...EPS.flatMap((Ep) => { const Comp = makeShort(Ep.visuels); return Ep.SHORTS.map((def: any) => React.createElement(Composition as any, {
  key: Ep.EPISODE_ID + def.id, id: `short-${Ep.EPISODE_ID}-${def.id}`, component: Comp, fps: 30, width: 1080, height: 1920, durationInFrames: 1,
  defaultProps: { episodeId: Ep.EPISODE_ID, def, data: null, niveau: def.niveau, chapitre: def.chapitre, site: "astrolabcours.fr", chaine: "@mathsetmagique" },
  calculateMetadata: async ({ props }: any) => { const r = await fetch(staticFile(`shorts/${Ep.EPISODE_ID}/${def.id}.json`)); const data = await r.json(); return { durationInFrames: Math.round(data.duree * 30), props: { ...props, data } }; },
})); }));
registerRoot(R);
