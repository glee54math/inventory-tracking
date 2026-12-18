import type { Pt } from "../../../shared/anim/GeoNodes";
import { BLUE, GREEN, GRIDLINE } from "./kit";
import { BoxLine, cellId, dotCell, gridSize, type Drawn2 } from "./draw";
import type { DrawSpec } from "./drawSteps";
import { LGRID, crossZ, dotZ, type DrawLines } from "./scenes2";

// Unit 2 "Draw it" (decision 4A): the spec for "draw a line through P that is
// parallel / perpendicular to the blue line". Any right line is accepted.
// Shared by the unit's Practice, its Check and its Test.

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** The blue line's smallest step, pointing right (or down when it goes straight up and down). */
export function blueStep(t: DrawLines): Pt {
  const d: Pt = [t.g[1][0] - t.g[0][0], t.g[1][1] - t.g[0][1]];
  const k = gcd(d[0], d[1]) || 1;
  let u: Pt = [d[0] / k, d[1] / k];
  if (u[0] < 0 || (u[0] === 0 && u[1] < 0)) u = [-u[0], -u[1]];
  return u;
}

/** A step in words: "2 right and 1 up", "1 right", "1 down" (screen y goes down). */
export function stepWords(v: Pt): string {
  const parts: string[] = [];
  if (v[0] !== 0) parts.push(`${Math.abs(v[0])} ${v[0] > 0 ? "right" : "left"}`);
  if (v[1] !== 0) parts.push(`${Math.abs(v[1])} ${v[1] > 0 ? "down" : "up"}`);
  return parts.join(" and ");
}

/** The perpendicular step: swap the numbers, up becomes down (pointing right, or down). */
export function perpStep(t: DrawLines): Pt {
  const u = blueStep(t);
  let e: Pt = [-u[1], u[0]];
  if (e[0] < 0 || (e[0] === 0 && e[1] < 0)) e = [-e[0], -e[1]];
  return e;
}

/** The hint for a Draw it (round 1, E1-10: built from the blue line's own step). */
export function drawHint(t: DrawLines): string {
  const b = blueStep(t);
  const u = stepWords(b);
  // A straight blue line: no numbers to swap.
  if (b[0] === 0 || b[1] === 0) {
    const across = b[1] === 0;
    const mine = (t.want === "parallel") === across ? "straight across" : "straight up and down";
    return `The blue line goes ${across ? "straight across" : "straight up and down"}. Your line goes ${mine} through P.`;
  }
  if (t.want === "parallel") return `The blue line goes ${u}. From P, go ${u} too.`;
  // Round 2 (E2-31): say what changes. The step always points right, so only up / down flips.
  const flip = b[1] > 0 ? "Down becomes up." : "Up becomes down.";
  return `The blue line goes ${u}. For your line, swap the numbers. ${flip} From P, go ${stepWords(perpStep(t))}.`;
}

/**
 * Round 1 (C1-07): a reason for each kind of miss. A parallel line drawn for
 * a perpendicular task gets its own line (it never crosses). Round 2 (C2-18):
 * in Practice the reason stands alone, since the engine shows the hint under
 * it; the Check (`withStep`) has no separate hint, so it adds the step from P.
 */
export function linesJudge(t: DrawLines, withStep = false) {
  const pId = cellId(LGRID, t.P);
  const d: Pt = [t.g[1][0] - t.g[0][0], t.g[1][1] - t.g[0][1]];
  return (dr: Drawn2): string | null => {
    if (dr.ids.length < 2) return "Tap 2 dots.";
    if (!dr.ids.includes(pId)) return "Your line must go through P.";
    const other = dr.ids[0] === pId ? dr.ids[1] : dr.ids[0];
    const c = dotCell(LGRID, other);
    const e: Pt = [c[0] - t.P[0], c[1] - t.P[1]];
    if (t.want === "parallel") return crossZ(d, e) === 0 ? null : withStep ? `These lines would meet. ${drawHint(t)}` : "These lines would meet. They are not parallel.";
    if (dotZ(d, e) === 0) return null;
    if (crossZ(d, e) === 0) return "Your line runs the same way as the blue line. They never cross. Perpendicular lines cross at a right angle.";
    if (!withStep) return "Not a right angle where they cross.";
    const b = blueStep(t);
    return b[0] === 0 || b[1] === 0 ? `Not a right angle where they cross. ${drawHint(t)}` : `Not a right angle where they cross. From P, go ${stepWords(perpStep(t))}.`;
  };
}

export function linesDrawSpec(t: DrawLines, withStep = false): DrawSpec {
  const { W, H } = gridSize(LGRID);
  const box: [number, number, number, number] = [6, 6, W - 6, H - 6];
  const pId = cellId(LGRID, t.P);
  const g = LGRID;
  const squares = (
    <g style={{ stroke: GRIDLINE, strokeWidth: 1.2 }}>
      {Array.from({ length: g.cols }, (_, c) => (
        <line key={`v${c}`} x1={g.x0 + c * g.gap} y1={g.y0} x2={g.x0 + c * g.gap} y2={g.y0 + (g.rows - 1) * g.gap} />
      ))}
      {Array.from({ length: g.rows }, (_, r) => (
        <line key={`h${r}`} x1={g.x0} y1={g.y0 + r * g.gap} x2={g.x0 + (g.cols - 1) * g.gap} y2={g.y0 + r * g.gap} />
      ))}
    </g>
  );
  return {
    grid: LGRID,
    mode: "line",
    color: GREEN,
    names: { [pId]: "P" },
    label: "A dot grid with a blue line and point P",
    given: (at) => (
      <>
        {squares}
        <BoxLine a={at(cellId(LGRID, t.g[0]))} b={at(cellId(LGRID, t.g[1]))} box={box} color={BLUE} />
      </>
    ),
    judge: linesJudge(t, withStep),
  };
}
