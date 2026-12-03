import type { CSSProperties, ReactNode } from "react";
import { countStepMs } from "./countPace";
import { list, nums, useSteps } from "./timing";
import { StepSay } from "./voice";
import { Toned } from "../components/colorWords";
import { palette, diagramFont } from "../lib/palette";
import { toneColor } from "./Shape2D";
import { slotPts, type ComposeRecipe } from "./ComposeShapes";

/*
 * Shape moving pictures shared by the shape labs (moved from MK4's
 * MovingPictures.tsx on 2026-12-02, Step 8, so MG4 can reuse them; MK4 imports
 * them back from here unchanged). Each takes `playing` / `keepEnd` /
 * `onFinished` / `startAt` like every ExploreCarousel example.
 *
 *   - ComposePlayer: pieces start apart (turned), slide and turn into the
 *     outline one at a time, then the outline closes ("2 triangles make a
 *     rectangle." / "4 small squares make a big square.").
 *
 * Helpers (PlayProps, beat, MOTION_CSS, svgStyle, pts, center) are exported
 * for the labs' own players. Moving parts use CSS transitions (class mk4-mv),
 * turned off with reduced motion.
 */

export interface PlayProps {
  playing: boolean;
  keepEnd: boolean;
  onFinished: () => void;
  startAt?: number;
}

export const beat = (k = 1) => Math.round(countStepMs() * k);

export const MOTION_CSS = `.mk4-mv{transition:transform .9s ease, opacity .5s ease}
.mk4-fade{transition:opacity .5s ease, fill .4s ease, stroke .4s ease}
@media (prefers-reduced-motion: reduce){.mk4-mv,.mk4-fade,.mk4-glide{transition:none!important}}`;

export const svgStyle = (max: number): CSSProperties => ({ display: "block", width: "100%", maxWidth: max, height: "auto", fontFamily: diagramFont });
export const pts = (p: [number, number][]) => p.map((q) => q.join(",")).join(" ");
export const center = (p: [number, number][]): [number, number] => [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length];

// ---------------------------------------------------------------------------
// Unit 4: ComposePlayer
// ---------------------------------------------------------------------------

/**
 * Pieces slide and turn from the right into the outline, one at a time, then
 * the outline closes. Triangles: then the outline's sides are counted ("Count
 * the outside: 1 … 4", the way CFU Q2's help tells the new shape; anim review
 * C1-11). Squares: counted as they land ("Count the small squares: 1 …").
 * The first caption names the pieces with no number (the count is found, not
 * given; C1-10). Every piece starts fully inside the picture: its start spot
 * is its turned bounding-box center (C1-09). Colors: the pieces' word and count
 * in the piece blue; the made shape's name plain (shape names stay plain);
 * a counted outside side is orange like every lit side in MK4 (Mr. Lee
 * 2026-12-02: color the parts).
 */
export function ComposePlayer({
  recipe,
  playing,
  keepEnd,
  onFinished,
  startAt,
  plain = false,
  outsideCount = false,
  lastSay,
}: PlayProps & {
  recipe: ComposeRecipe;
  /** Opt-in (MG4, 2026-12-02): no "small" / "big" ("2 squares make a rectangle."; anim review E1-06). MK4 leaves it off. */
  plain?: boolean;
  /** Opt-in (MG4): count the outside sides for squares too, as for triangles. */
  outsideCount?: boolean;
  /** Opt-in (MG4): the last caption instead of "N pieces make a …". */
  lastSay?: ReactNode;
}) {
  const n = recipe.slots.length;
  const tri = recipe.pieceKind === "triangle";
  const sides = recipe.outline.length;
  const outside = tri || outsideCount ? sides : 0;
  // 0: pieces apart.  1..n: one piece slides in each step.  n+1: the outline closes.
  // n+2 .. n+1+outside: one outside side lit each step (triangles).  last: the line.
  const closeAt = n + 1;
  const last = closeAt + outside + 1;
  const count = last + 1;
  const i = useSteps({
    count,
    waitOf: (k) => (k === 0 ? beat(2) : k <= n ? beat(1.6) : k === closeAt ? beat(1.4) : k < last ? beat() : beat(2.8)),
    playing,
    onFinished,
    keepEnd,
    reduceJump: true,
    startAt,
  });
  const before = i < 0;
  const placed = before ? 0 : Math.max(0, Math.min(n, i));
  const closed = !before && i >= closeAt;
  const lit = before ? 0 : Math.max(0, Math.min(outside, i - closeAt));
  const word = recipe.pieceWord;
  const big = recipe.resultLabel.toLowerCase();
  const pieces = tri || plain ? word : `small ${word}`;
  const made = tri || plain ? big : `big ${big}`;
  // Start box centers: side by side (2 long pieces) or a 2 × 2 grid (4 pieces), right of the outline.
  const startOf = (k: number): [number, number] => (n <= 2 ? [240 + k * 82, 100] : [255 + (k % 2) * 62, 50 + Math.floor(k / 2) * 72]);
  const turnOf = (k: number) => (tri ? (k === 0 ? 90 : -90) : 0);
  const color = toneColor("a");
  const say: ReactNode =
    before || i === 0 ? (
      <>
        <Toned tone="a">{tri ? "Triangles" : plain ? "Squares" : "Small squares"}</Toned>.
      </>
    ) : i <= n ? (
      tri ? (
        i === 1 ? "Turn one. Slide it in." : "Turn the other one. Slide it in."
      ) : (
        <>
          Count the <Toned tone="a">{pieces}</Toned>: <Toned tone="a">{list(nums(0, placed))}</Toned>
        </>
      )
    ) : i === closeAt ? (
      <>
        The <Toned tone="a">{pieces}</Toned> join.
      </>
    ) : i < last ? (
      <>
        Count the outside <Toned tone="b">sides</Toned>: <Toned tone="b">{list(nums(0, lit))}</Toned>
      </>
    ) : (
      lastSay ?? (
        <>
          <Toned tone="a">
            {n} {pieces}
          </Toned>{" "}
          make a {made}.
        </>
      )
    );
  const ol = recipe.outline;
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 364 200" role="img" aria-label={`${n} ${pieces} make a ${made}`} style={svgStyle(340)}>
        {recipe.slots.map((sl, k) => {
          const p = slotPts(recipe, sl);
          const xs = p.map((q) => q[0]);
          const ys = p.map((q) => q[1]);
          // The bounding-box center: a turn about the box center keeps it fixed, so the turned piece sits inside its start spot.
          const [bx, by] = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
          const [cx, cy] = center(p);
          const inPlace = k < placed;
          const [sx, sy] = startOf(k);
          const t = inPlace ? "translate(0px, 0px) rotate(0deg)" : `translate(${sx - bx}px, ${sy - by}px) rotate(${turnOf(k)}deg)`;
          return (
            <g key={k} className="mk4-mv" style={{ transform: t, transformBox: "fill-box", transformOrigin: "center" }}>
              <polygon points={pts(p)} style={{ fill: color, stroke: palette.ink, strokeWidth: 2.5, strokeLinejoin: "round" }} />
              {!tri && inPlace && (
                <text x={cx} y={cy + 8} textAnchor="middle" fontSize={22} fontWeight={800} style={{ fill: palette.paper, stroke: palette.ink, strokeWidth: 1 }}>
                  {k + 1}
                </text>
              )}
            </g>
          );
        })}
        {/* the outline: dashed until the pieces are in, then closed (violet); its sides light one by one when counted */}
        {ol.map((a, k) => {
          const b2 = ol[(k + 1) % ol.length];
          const on = k < lit;
          const [mx, my] = [(a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2];
          const [ox, oy] = center(ol);
          const dx = mx - ox;
          const dy = my - oy;
          const len = Math.hypot(dx, dy) || 1;
          return (
            <g key={`o${k}`}>
              <line
                x1={a[0]}
                y1={a[1]}
                x2={b2[0]}
                y2={b2[1]}
                className="mk4-fade"
                style={{ stroke: on ? palette.b : closed ? palette.c : palette.line, strokeWidth: on ? 8 : closed ? 5 : 3, strokeDasharray: closed ? undefined : "6 6", strokeLinecap: "round" }}
              />
              {on && (
                <text x={mx + (dx / len) * 16} y={my + (dy / len) * 16 + 6} textAnchor="middle" fontSize={17} fontWeight={800} style={{ fill: palette.b }}>
                  {k + 1}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

