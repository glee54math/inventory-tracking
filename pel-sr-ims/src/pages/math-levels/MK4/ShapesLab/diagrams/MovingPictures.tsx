import type { CSSProperties, ReactNode } from "react";
import { list, nums, useSteps } from "../../../shared/anim/timing";
import { StepSay } from "../../../shared/anim/voice";
import { Toned } from "../../../shared/components/colorWords";
import { palette } from "../../../shared/lib/palette";
import { shapeOutline } from "./Shape2D";
import { beat, MOTION_CSS, svgStyle, type PlayProps } from "../../../shared/anim/ShapePlayers";

/*
 * MK4 Explore moving pictures (Mr. Lee 2026-12-02: the approved mockup,
 * _planning/reviews/AllLabs_ExploreAnimations/mockups/mk3-mk4/, built into the
 * lab). Each is one example of an ExploreCarousel (shared/anim, layout="pair"):
 * it takes `playing` / `keepEnd` / `onFinished` (and `startAt`) and moves
 * before → action → after about one item a second (the read-aloud pace).
 * Captions are spoken (StepSay); a count says only the newest number.
 *
 *   - ComposePlayer (Unit 4): pieces start apart (turned), slide and turn into
 *     the outline one at a time, then the outline closes: "2 triangles make a
 *     rectangle." / "4 squares make a square." (counted 1 … 4).
 *   - WalkPlayer (Unit 3): a dot walks round a hexagon; each side lights and
 *     is numbered, then each corner. A circle: the dot goes round, "It is round
 *     all the way." (never says how many corners: that is CFU Q3's answer).
 *   - ChangePlayer (Unit 1): a rectangle tilts, grows, shrinks: "Still a rectangle."
 *   - PositionPlayer (Unit 1): a ball moves above, below, beside, in front of,
 *     behind a box; the last line names no position (no CFU choice).
 *   - FacePlayer (Unit 2): a cube's front lifts off as a flat square.
 *   - StampPlayer (Unit 2): a can presses on paper; its mark is a flat circle.
 *
 * Moving parts use CSS transitions on `transform` (class mk4-mv), turned off
 * with reduced motion (the after picture shows at once).
 */

// PlayProps, the shared helpers and ComposePlayer moved to shared/anim/ShapePlayers.tsx (2026-12-02, Step 8).
export { ComposePlayer, type PlayProps } from "../../../shared/anim/ShapePlayers";

// ---------------------------------------------------------------------------
// Unit 3: WalkPlayer
// ---------------------------------------------------------------------------

/** A dot walks round a hexagon: each side lights and is numbered, then each corner. */
export function WalkPlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  const p = shapeOutline("hexagon", 70, 100, 100);
  const n = p.length;
  // 0: "Count the sides."  1..n: the dot walks one side.  n+1: "6 sides."  n+2: "Count the corners."  n+3..2n+2: a corner.  2n+3: "6 corners."
  const count = 2 * n + 4;
  const i = useSteps({ count, waitOf: (k) => (k === 0 || k === n + 2 ? beat(1.8) : k === n + 1 || k === count - 1 ? beat(2.4) : beat()), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const sides = before ? 0 : Math.max(0, Math.min(n, i));
  const cornerPhase = !before && i >= n + 2;
  const corners = before ? 0 : Math.max(0, Math.min(n, i - (n + 2)));
  const dotAt = p[sides % n];
  const side = palette.b;
  const corner = palette.c;
  // Sides orange, corners violet, in the picture and the words (Mr. Lee 2026-12-02: color the parts; C1-08).
  const say: ReactNode = before || i === 0 ? (
    <>
      Count the <Toned tone="b">sides</Toned>.
    </>
  ) : i <= n ? (
    <>
      Count the <Toned tone="b">sides</Toned>: <Toned tone="b">{list(nums(0, sides))}</Toned>
    </>
  ) : i === n + 1 ? (
    <Toned tone="b">{n} sides.</Toned>
  ) : i === n + 2 ? (
    <>
      Count the <Toned tone="c">corners</Toned>.
    </>
  ) : i < count - 1 ? (
    <>
      Count the <Toned tone="c">corners</Toned>: <Toned tone="c">{list(nums(0, corners))}</Toned>
    </>
  ) : (
    <Toned tone="c">{n} corners.</Toned>
  );
  // The first count step follows "Count the …" — say only "1." (anim review E1-09).
  const speak = !before && (i === 1 || i === n + 3) ? "1." : undefined;
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 200 200" role="img" aria-label="a hexagon" style={svgStyle(220)}>
        {p.map((a, k) => {
          const b = p[(k + 1) % n];
          const lit = k < sides;
          const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          const out = [(mx - 100) * 0.22, (my - 100) * 0.22];
          return (
            <g key={`s${k}`}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="mk4-fade" style={{ stroke: lit ? side : palette.line, strokeWidth: lit ? 7 : 4, strokeLinecap: "round" }} />
              {lit && !cornerPhase && (
                <text x={mx + out[0]} y={my + out[1] + 6} textAnchor="middle" fontSize={17} fontWeight={800} style={{ fill: side }}>
                  {k + 1}
                </text>
              )}
            </g>
          );
        })}
        {cornerPhase &&
          p.map((a, k) => {
            const on = k < corners;
            return (
              <g key={`c${k}`}>
                <circle cx={a[0]} cy={a[1]} r={11} className="mk4-fade" style={{ fill: on ? corner : palette.paper, stroke: on ? corner : palette.line, strokeWidth: 2.5 }} />
                {on && (
                  <text x={a[0]} y={a[1] + 5} textAnchor="middle" fontSize={13} fontWeight={800} style={{ fill: palette.paper }}>
                    {k + 1}
                  </text>
                )}
              </g>
            );
          })}
        {!cornerPhase && (
          <g className="mk4-mv" style={{ transform: `translate(${dotAt[0]}px, ${dotAt[1]}px)` }}>
            <circle r={8} style={{ fill: palette.ink }} />
          </g>
        )}
      </svg>
      <StepSay style={{ marginTop: 6 }} speak={speak}>
        {say}
      </StepSay>
    </div>
  );
}

/**
 * A violet dot glides round a circle without stopping (the CFU show-it's trace
 * dot), twice: "Is there a corner?" … "The circle is round all the way." No
 * corner count (CFU Q3's answer). No stops: four stops can look like four
 * corners (anim review C1-07).
 */
export function CircleWalkPlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0: "Watch the dot go around."  1: one smooth turn ("Is there a corner?").  2: a second turn.  3: "The circle is round all the way."
  const count = 4;
  const lap = beat(4);
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(2) : k < 3 ? lap : beat(2.8)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const laps = before ? 0 : Math.max(0, Math.min(2, i));
  const say: ReactNode = before || i === 0 ? "Watch the dot go around." : i < 3 ? "Is there a corner?" : "The circle is round all the way.";
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 200 200" role="img" aria-label="a circle" style={svgStyle(220)}>
        <circle cx={100} cy={100} r={72} style={{ fill: palette.aSoft, stroke: palette.a, strokeWidth: 4 }} />
        {/* one CSS transition per lap: a steady glide, no stops */}
        <g
          className="mk4-glide"
          style={{ transform: `rotate(${laps * 360}deg)`, transformOrigin: "100px 100px", transition: laps === 0 ? "none" : `transform ${lap}ms linear` }}
        >
          <circle cx={172} cy={100} r={9} style={{ fill: palette.c }} />
        </g>
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 1: ChangePlayer, PositionPlayer
// ---------------------------------------------------------------------------

/**
 * A rectangle tilts 45° (it looks like a new shape: the "diamond" mix-up of CFU
 * Q1), then grows and shrinks while still tilted: "Still a rectangle." Not a
 * CFU Q1 choice (square / triangle) and not Q3's count (anim review C1-04).
 * Shape names plain (Mr. Lee 2026-12-02: color the parts only).
 */
export function ChangePlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0: "A rectangle."  1: "Turn it."  2: still.  3: "Make it big."  4: still.  5: "Make it small."  6: still.
  const count = 7;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(1.8) : k % 2 === 1 ? beat(1.8) : beat(2)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const s = i < 0 ? 0 : i;
  const turn = s >= 1 ? 45 : 0;
  const scale = s >= 5 ? 0.6 : s >= 3 ? 1.2 : 1;
  const say: ReactNode = s === 0 ? "A rectangle." : s === 1 ? "Turn it." : s === 3 ? "Make it big." : s === 5 ? "Make it small." : "Still a rectangle.";
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 200 200" role="img" aria-label="a rectangle" style={svgStyle(220)}>
        <g className="mk4-mv" style={{ transform: `rotate(${turn}deg) scale(${scale})`, transformOrigin: "100px 100px" }}>
          <rect x={45} y={72} width={110} height={56} style={{ fill: palette.a, stroke: palette.ink, strokeWidth: 3, strokeLinejoin: "round" }} />
        </g>
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

type Spot = "above" | "below" | "beside" | "inFrontOf" | "behind";
const SPOTS: Spot[] = ["above", "below", "beside", "inFrontOf", "behind"];
const SPOT_WORD: Record<Spot, string> = { above: "above", below: "below", beside: "beside", inFrontOf: "in front of", behind: "behind" };
const BOX = { cx: 110, cy: 106, half: 30 };
const BALL_R = 24;
const spotXY = (s: Spot): [number, number] => {
  if (s === "above") return [BOX.cx, BOX.cy - 20 - BOX.half - BALL_R];
  if (s === "below") return [BOX.cx, BOX.cy + 20 + BOX.half + BALL_R];
  if (s === "beside") return [BOX.cx + 20 + BOX.half + BALL_R, BOX.cy];
  if (s === "inFrontOf") return [BOX.cx + BOX.half * 0.55, BOX.cy + BOX.half * 0.55];
  // Behind: up-left, so about a third of the ball peeks out (anim review C1-05).
  return [BOX.cx - BOX.half * 0.9, BOX.cy - BOX.half * 0.9];
};

/**
 * A ball moves round a box; each stop gets its position word. The last line
 * names no position (every position is a CFU Q4/Q5 choice). One ball element
 * slides everywhere; for "behind" a copy of the box is drawn over it, so the
 * ball slides there instead of jumping (C1-05). Colors: "ball" blue, "box"
 * orange, the position word in bold blue (it tells where the ball is; Mr. Lee
 * 2026-12-02: color the parts; C1-06).
 */
export function PositionPlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0..4: one position each.  5: "Where is the ball now? You say it."
  const count = SPOTS.length + 1;
  const i = useSteps({ count, waitOf: (k) => (k < 3 ? beat(2.2) : k < 5 ? beat(3) : beat(2.6)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const s = i < 0 ? 0 : Math.min(i, SPOTS.length - 1);
  const spot = SPOTS[s];
  const [x, y] = spotXY(spot);
  const behind = spot === "behind";
  const ballW = <Toned tone="a">ball</Toned>;
  const boxW = <Toned tone="b">box</Toned>;
  // Bold but plain: a position word is not a part of the picture (anim review E2-19).
  const word = <strong>{SPOT_WORD[spot]}</strong>;
  const say: ReactNode =
    i >= SPOTS.length ? (
      <>Where is the {ballW} now? You say it.</>
    ) : spot === "inFrontOf" ? (
      <>
        The {ballW} is {word} the {boxW}. The {ballW} hides part of the {boxW}.
      </>
    ) : spot === "behind" ? (
      <>
        The {ballW} is {word} the {boxW}. The {boxW} hides part of the {ballW}.
      </>
    ) : (
      <>
        The {ballW} is {word} the {boxW}.
      </>
    );
  const box = (key: string, extra?: CSSProperties, className?: string) => (
    <rect key={key} className={className} x={BOX.cx - BOX.half} y={BOX.cy - BOX.half} width={BOX.half * 2} height={BOX.half * 2} style={{ fill: palette.b, stroke: palette.ink, strokeWidth: 3, ...extra }} />
  );
  // Going "behind": the ball slides out to the left of the box first (still in front), the
  // covering box fades in, then the ball slides behind, so it never passes through the box
  // (anim review C2-04). Reduced motion: straight to the end picture.
  const [fx, fy] = spotXY("inFrontOf");
  const behindCss = `@keyframes mk4-behind { 0% { transform: translate(${fx}px, ${fy}px); } 50% { transform: translate(40px, ${fy}px); } 100% { transform: translate(${x}px, ${y}px); } }
@keyframes mk4-cover { from { opacity: 0; } to { opacity: 1; } }
.mk4-behind-go { animation: mk4-behind 1.4s ease-in-out forwards; }
.mk4-cover { opacity: 0; animation: mk4-cover 0.2s ease 0.7s forwards; }
@media (prefers-reduced-motion: reduce) { .mk4-behind-go { animation: none; } .mk4-cover { opacity: 1; animation: none; } }`;
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS + behindCss}</style>
      <svg viewBox="0 0 220 212" role="img" aria-label="a box and a ball" style={svgStyle(220)}>
        <line x1={10} y1={208} x2={210} y2={208} style={{ stroke: palette.line, strokeWidth: 2 }} />
        {box("under")}
        <g key={behind ? "go-behind" : "ball"} className={behind ? "mk4-behind-go" : "mk4-mv"} style={{ transform: `translate(${x}px, ${y}px)` }}>
          <circle r={BALL_R} style={{ fill: palette.a, stroke: palette.ink, strokeWidth: 3 }} />
        </g>
        {behind && box("over", undefined, "mk4-cover")}
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 2: FacePlayer, StampPlayer
// ---------------------------------------------------------------------------

/**
 * A cube; its front turns orange, lifts off onto a paper card, and is a flat
 * square. The flat shape is orange, the solid blue (Mr. Lee 2026-12-03: a
 * different color for the 2D shape that lifts off; replaces "one blue",
 * C1-08), and its words match ("front", "square" in orange). "front", not
 * "face" (Mr. Lee, anim review E1-01).
 */
export function FacePlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0: "A cube. It is solid."  1: "Look at the front."  2: "Lift it off."  3: "The front is a square."  4: "The square is flat, like a drawing." (Mr. Lee OK 2026-12-03)
  const count = 5;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(2.4) : beat(2.2)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const s = i < 0 ? 0 : i;
  const glow = s === 1;
  const marked = s >= 1;
  const lifted = s >= 2;
  const front = <Toned tone="b">front</Toned>;
  const square = <Toned tone="b">square</Toned>;
  const say: ReactNode =
    s === 0 ? (
      "A cube. It is solid."
    ) : s === 1 ? (
      <>Look at the {front}.</>
    ) : s === 2 ? (
      "Lift it off."
    ) : s === 3 ? (
      <>
        The {front} is a {square}.
      </>
    ) : (
      <>The {square} is flat, like a drawing.</>
    );
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 300 180" role="img" aria-label="a cube and its flat front on paper" style={svgStyle(300)}>
        {/* top and side faces */}
        <polygon points="40,60 70,30 150,30 120,60" style={{ fill: palette.aSoft, stroke: palette.ink, strokeWidth: 2.5, strokeLinejoin: "round" }} />
        <polygon points="120,60 150,30 150,110 120,140" style={{ fill: palette.a, opacity: 0.75, stroke: palette.ink, strokeWidth: 2.5, strokeLinejoin: "round" }} />
        <rect x={40} y={60} width={80} height={80} style={{ fill: marked ? palette.b : palette.a, stroke: glow ? palette.c : palette.ink, strokeWidth: glow ? 6 : 2.5 }} className="mk4-fade" />
        {/* a flat paper card: the lifted front lies on it, like a drawing */}
        <rect x={188} y={48} width={104} height={104} rx={6} className="mk4-fade" style={{ fill: palette.paper, stroke: palette.line, strokeWidth: 2, opacity: lifted ? 1 : 0 }} />
        {/* the lifted front: a flat square, orange (the flat shape's color) */}
        <g className="mk4-mv" style={{ transform: lifted ? "translate(160px, 0px)" : "translate(0px, 0px)", opacity: lifted ? 1 : 0 }}>
          <rect x={40} y={60} width={80} height={80} style={{ fill: palette.b, stroke: palette.ink, strokeWidth: 2.5 }} />
        </g>
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

/**
 * A can presses on tilted paper; the mark lifts off onto a face-on paper card
 * and is a true circle (anim review C1-01: never an oval named "circle"; the
 * unit's C3-03). The flat mark is orange, the can blue (Mr. Lee 2026-12-03).
 */
export function StampPlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0: "A can. It is solid."  1: "Press it on the paper."  2: "Lift it up."  3: "A circle!"  4: "The circle is flat, like a drawing." (E2-16)
  const count = 5;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(2.2) : beat(2.2)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const s = i < 0 ? 0 : i;
  const down = s === 1;
  const mark = s >= 2;
  const faceOn = s >= 3;
  const circle = <Toned tone="b">circle</Toned>;
  const say: ReactNode =
    s === 0 ? (
      "A can. It is solid."
    ) : s === 1 ? (
      "Press it on the paper."
    ) : s === 2 ? (
      "Lift it up."
    ) : s === 3 ? (
      <>A {circle}!</>
    ) : (
      <>The {circle} is flat, like a drawing.</>
    );
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 330 200" role="img" aria-label="a can and a flat circle" style={svgStyle(320)}>
        {/* the paper under the can */}
        <polygon points="20,160 200,160 230,190 50,190" style={{ fill: palette.paper, stroke: palette.line, strokeWidth: 2 }} />
        {/* a face-on paper card: the mark is shown flat, as a true circle */}
        <rect x={232} y={40} width={92} height={92} rx={6} className="mk4-fade" style={{ fill: palette.paper, stroke: palette.line, strokeWidth: 2, opacity: faceOn ? 1 : 0 }} />
        <ellipse
          cx={125}
          cy={175}
          rx={38}
          ry={10}
          className="mk4-mv"
          style={{
            fill: palette.b,
            opacity: mark ? 1 : 0,
            transformBox: "fill-box",
            transformOrigin: "center",
            // Lifted onto the card and seen face-on: rx 38 → 34, ry 10 → 34 (a circle).
            transform: faceOn ? "translate(153px, -89px) scale(0.895, 3.4)" : "translate(0px, 0px) scale(1, 1)",
          }}
        />
        {/* the can */}
        <g className="mk4-mv" style={{ transform: down ? "translate(0px, 70px)" : "translate(0px, 0px)" }}>
          <rect x={87} y={30} width={76} height={70} style={{ fill: palette.a, stroke: palette.ink, strokeWidth: 2.5 }} />
          {/* its flat end turns orange when it presses (the mark it leaves) */}
          <ellipse cx={125} cy={100} rx={38} ry={10} className="mk4-fade" style={{ fill: s >= 1 ? palette.b : palette.a, stroke: palette.ink, strokeWidth: 2.5 }} />
          <ellipse cx={125} cy={30} rx={38} ry={10} style={{ fill: palette.aSoft, stroke: palette.ink, strokeWidth: 2.5 }} />
        </g>
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}
