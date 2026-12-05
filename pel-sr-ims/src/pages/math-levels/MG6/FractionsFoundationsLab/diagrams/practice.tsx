import type { ReactNode } from "react";
import { GeoPlay, geoSteps, type PicPlan } from "../../../shared/anim/GeoCheck";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import type { VisualHelp } from "../../../shared/engine/types";

/*
 * Practice pictures for this lab (round 1 fix C1-04, 2026-12-05): the shared
 * `geoSteps` (shared/anim/GeoCheck.tsx, read only), plus one rule for Yes / No
 * steps. A wrong tap on a two-button step keeps the same question (only the
 * other button is left), so the picture must teach right then: a step marked
 * `choice` plays its show-it (from → to) once after a wrong tap, like the
 * Check does (Mr. Lee 2026-12-05, two-button wrong tap; all labs). A tapped
 * "Show hint" with no wrong tap still shows the still hint frame, so the
 * answer is not given before a try.
 */

export interface FfStep {
  frames: Frame[];
  plan: PicPlan;
  label?: string;
  wordFirst?: boolean;
  /** A Yes / No (two-button) step: a wrong tap plays from → to. */
  choice?: boolean;
}

export function ffSteps(list: FfStep[]) {
  const base = geoSteps(list);
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = Math.min(help?.step ?? done, list.length - 1);
    const s = list[i];
    if (s.choice && help && help.step === i && help.wrong > 0 && !help.showMe && done <= i)
      return <GeoPlay key={`w${i}`} frames={s.frames} from={s.plan.from} to={s.plan.to} />;
    return base(done, help);
  };
}
