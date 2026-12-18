import { SYM_POOL } from "../lib/unit5Gen";
import { INK, SHAPE } from "./kit";
import type { DrawSpec } from "./drawSteps";
import { LETTER_SHAPES, SGRID, makeSymDraw, reflectedOutline, symJudge, type SymDraw } from "./scenes5";
import type { Pt } from "../../../shared/anim/GeoNodes";

// Unit 5 "Draw it" (decision 4A): tap 2 dots to draw a line of symmetry.
// Any right line is accepted. Shared by the unit's Practice, Check and Test.

export const DRAW_POOL: Pt[][] = [...SYM_POOL.filter((s) => s.group !== "none").map((s) => s.pts), LETTER_SHAPES.T, LETTER_SHAPES.U, LETTER_SHAPES.E];

export const newSymDraw = () => makeSymDraw(DRAW_POOL);

export function symDrawSpec(t: SymDraw): DrawSpec {
  const P = (at: (i: number) => Pt) => (p: Pt): Pt => {
    const q = at(0);
    return [q[0] + p[0] * SGRID.gap, q[1] + p[1] * SGRID.gap];
  };
  return {
    grid: SGRID,
    mode: "line",
    color: "var(--qc, #7b4fd8)",
    dash: true,
    label: "A dot grid with a shape on it",
    given: (at) => <polygon points={t.pts.map(P(at)).map((q) => q.join(",")).join(" ")} style={{ fill: SHAPE, stroke: INK, strokeWidth: 3, strokeLinejoin: "round" }} />,
    judge: symJudge(t),
    overlay: (d, at) => {
      const r = reflectedOutline(t, d, at);
      return r ? <polygon points={r.map((q) => q.join(",")).join(" ")} style={{ fill: "none", stroke: "var(--bad, #c92a2a)", strokeWidth: 3, strokeDasharray: "7 5" }} /> : null;
    },
  };
}
