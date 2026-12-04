import { useState, type ReactNode } from "react";
import { useSteps } from "../../../shared/anim/timing";
import { StepSay } from "../../../shared/anim/voice";
import { Toned } from "../../../shared/components/colorWords";
import { palette } from "../../../shared/lib/palette";
import { beat, ComposePlayer, MOTION_CSS, svgStyle, type PlayProps } from "../../../shared/anim/ShapePlayers";
import { recipeById } from "../../../shared/anim/ComposeShapes";
import { RED } from "./ShapeTile";

/*
 * MG4 Explore moving pictures (Step 8, 2026-12-02, built while Mr. Lee was
 * away — no mockup; choices are listed in the build report). Each is one
 * example of an ExploreCarousel (layout="pair"): `playing` / `keepEnd` /
 * `onFinished` / `startAt`, about one step a second, captions spoken
 * (StepSay). Moving parts use CSS transitions (class mk4-mv from the shared
 * shape kit), off with reduced motion.
 *
 * Unit 3 (halves and fourths):
 *   - CutMatchPlayer: a square is cut, the parts pull apart, one part is laid
 *     on the other. Equal: "They match. 2 equal parts. Halves." Off-center:
 *     the extra sticks out, "They do not match. Not halves."
 *   - SmallerPlayer: two same squares, one cut into 2, one into 4; a fourth
 *     laid on a half covers only part: "More parts make smaller parts."
 * Unit 2 (composing): TowerPlayer, a cone comes down onto a cylinder.
 * Unit 1 (attributes): StillTrianglePlayer (sides counted, then turn / grow /
 * new color: "Still a triangle."), BentSidePlayer, OpenCornerPlayer
 * ("Not a triangle.").
 *
 * Colors (parts only): the two parts of a cut are blue and orange; a lit
 * side is orange and a corner violet (as in MK4); shape names stay plain.
 */

const ink = palette.ink;

/** One part of a cut square, drawn as a rect that slides (CSS transform). */
function Part({ x, y, w, h, fill, dx = 0, dy = 0, opacity = 1 }: { x: number; y: number; w: number; h: number; fill: string; dx?: number; dy?: number; opacity?: number }) {
  return (
    <g className="mk4-mv" style={{ transform: `translate(${dx}px, ${dy}px)`, opacity }}>
      <rect x={x} y={y} width={w} height={h} style={{ fill, stroke: ink, strokeWidth: 2.5 }} />
    </g>
  );
}

/** A cut line that draws itself (stroke-dashoffset), like NumeralTrace. */
function CutLine({ x1, y1, x2, y2, drawn }: { x1: number; y1: number; x2: number; y2: number; drawn: boolean }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      style={{
        stroke: ink,
        strokeWidth: 3,
        strokeDasharray: len,
        strokeDashoffset: drawn ? 0 : len,
        transition: "stroke-dashoffset 1s ease",
      }}
    />
  );
}

// ---------------------------------------------------------------------------
// Unit 3: CutMatchPlayer
// ---------------------------------------------------------------------------

/**
 * A square is cut (equal: down the middle; not equal: off-center), the parts
 * pull apart, then the orange part is laid on the blue part. Equal: they
 * match. Not equal: the extra sticks out and is ringed.
 */
export function CutMatchPlayer({ equal, playing, keepEnd, onFinished, startAt }: PlayProps & { equal: boolean }) {
  // 0 "A square." (no cut yet)  1 "Cut it."  2 "Pull the parts apart."  3 "Put one part on the other."  4 match / no match
  // 5 the word.  Equal only: 6 "Each part is half of the square."  7 the parts go back: "2 halves make the whole square."
  // Round 1 (anim review C1-30): the square is whole until the cut; the cut line draws itself, then the parts come apart.
  const count = equal ? 8 : 6;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(1.6) : k === 3 ? beat(2) : k >= 4 ? beat(2.4) : beat(1.6)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = before ? 0 : i;
  const X = 40;
  const Y = 34;
  const S = 120;
  const f = equal ? 0.5 : 0.3;
  const wl = S * f;
  const wr = S - wl;
  const cut = s >= 2;
  const whole = equal && s >= 7;
  const apart = s >= 2 && !whole;
  const laid = s >= 3 && !whole;
  // Apart: left part moves left, right part moves right. Laid: the orange part sits on the blue part's left edge.
  const ldx = apart ? -14 : 0;
  const rdx = laid ? X - 14 - (X + wl) : apart ? 14 : 0;
  const ringOn = !equal && s >= 4;
  const say: ReactNode =
    before || s === 0 ? (
      "A square."
    ) : s === 1 ? (
      equal ? "Cut it down the middle." : "Cut it. Not in the middle."
    ) : s === 2 ? (
      // Plain ink: the 2 parts are blue and orange (round 1 review E1-23).
      "Pull the 2 parts apart."
    ) : s === 3 ? (
      <>
        Put one <Toned tone="b">part</Toned> on the other <Toned tone="a">part</Toned>.
      </>
    ) : s === 4 ? (
      equal ? "They match. 2 equal parts." : "They do not match."
    ) : s === 5 ? (
      equal ? "They are halves." : "Not the same size. They are not halves."
    ) : s === 6 ? (
      "Each part is half of the square."
    ) : (
      "2 halves make the whole square."
    );
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 300 190" role="img" aria-label="a square cut into 2 parts" style={svgStyle(320)}>
        {cut ? (
          <>
            <Part x={X} y={Y} w={wl} h={S} fill={palette.aSoft} dx={ldx} />
            <Part x={X + wl} y={Y} w={wr} h={S} fill={palette.bSoft} dx={rdx} opacity={laid ? 0.78 : 1} />
          </>
        ) : (
          <>
            <rect x={X} y={Y} width={S} height={S} style={{ fill: palette.aSoft, stroke: ink, strokeWidth: 2.5 }} />
            <CutLine x1={X + wl} y1={Y} x2={X + wl} y2={Y + S} drawn={s >= 1} />
          </>
        )}
        {ringOn && (
          <rect x={X - 14 + wl - 2} y={Y - 4} width={wr - wl + 4} height={S + 8} rx={8} className="mk4-fade" style={{ fill: "none", stroke: palette.c, strokeWidth: 4, strokeDasharray: "7 5" }} />
        )}
        {whole && <rect x={X - 4} y={Y - 4} width={S + 8} height={S + 8} rx={8} className="mk4-fade" style={{ fill: "none", stroke: palette.c, strokeWidth: 4 }} />}
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 3: SmallerPlayer
// ---------------------------------------------------------------------------

/**
 * Two same squares: one cut into 2, one into 4 (each whole until its cut:
 * C1-30); "4 fourths make the whole square. We also say 4 quarters." (1.G.3,
 * Mr. Lee decision 2 while away); a fourth laid on a half covers only part.
 */
export function SmallerPlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0 "Two squares. Same size."  1 cut into 2.  2 "Halves."  3 cut into 4.  4 "Fourths."  5 whole + quarters.
  // 6 lay a fourth on a half.  7 "The fourth is smaller."  8 one more fourth: "2 fourths cover the half."
  // 9 "More parts make smaller parts."  (Step 8 teaches "cover", asked in Practice and the Test: anim review round 2, C2-46 / E2-44.)
  const count = 10;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(1.8) : k === 5 ? beat(3) : k >= 7 ? beat(2.6) : beat(1.8)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = before ? 0 : i;
  const S = 110;
  const L = { x: 18, y: 40 };
  const R = { x: 172, y: 40 };
  const h = S / 2;
  const leftCut = s >= 2;
  const rightCut = s >= 4;
  // The moving fourth: the right square's top-left fourth, laid on the left square's left half.
  const laid = s >= 6;
  const fdx = laid ? L.x - R.x : 0;
  // The second fourth (bottom-left of the right square) covers the rest of the half at step 8.
  const laid2 = s >= 8;
  const fdx2 = laid2 ? L.x - R.x : 0;
  const say: ReactNode =
    before || s === 0 ? (
      "Two squares. Same size."
    ) : s === 1 ? (
      "Cut this one into 2."
    ) : s === 2 ? (
      <>
        2 equal parts. <Toned tone="a">Halves</Toned>.
      </>
    ) : s === 3 ? (
      "Cut this one into 4."
    ) : s === 4 ? (
      <>
        4 equal parts. <Toned tone="b">Fourths</Toned>.
      </>
    ) : s === 5 ? (
      <>
        4 <Toned tone="b">fourths</Toned> make the whole square. We also say 4 <Toned tone="b">quarters</Toned>.
      </>
    ) : s === 6 ? (
      <>
        Put a <Toned tone="b">fourth</Toned> on a <Toned tone="a">half</Toned>.
      </>
    ) : s === 7 ? (
      <>
        The <Toned tone="b">fourth</Toned> is smaller.
      </>
    ) : s === 8 ? (
      <>
        Put one more <Toned tone="b">fourth</Toned> on the <Toned tone="a">half</Toned>. 2 <Toned tone="b">fourths</Toned> cover the <Toned tone="a">half</Toned>.
      </>
    ) : (
      "More parts make smaller parts."
    );
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 300 190" role="img" aria-label="two same squares cut into parts" style={svgStyle(320)}>
        {/* left square: whole, then halves (blue) */}
        {leftCut ? (
          <>
            <rect x={L.x} y={L.y} width={h} height={S} style={{ fill: palette.aSoft, stroke: ink, strokeWidth: 2.5 }} />
            <rect x={L.x + h} y={L.y} width={h} height={S} style={{ fill: palette.aSoft, stroke: ink, strokeWidth: 2.5 }} />
          </>
        ) : (
          <>
            <rect x={L.x} y={L.y} width={S} height={S} style={{ fill: palette.aSoft, stroke: ink, strokeWidth: 2.5 }} />
            <CutLine x1={L.x + h} y1={L.y} x2={L.x + h} y2={L.y + S} drawn={s >= 1} />
          </>
        )}
        {/* right square: whole, then fourths (orange) */}
        {rightCut ? (
          [1, 3].map((k) => <rect key={k} x={R.x + (k % 2) * h} y={R.y + Math.floor(k / 2) * h} width={h} height={h} style={{ fill: palette.bSoft, stroke: ink, strokeWidth: 2.5 }} />)
        ) : (
          <>
            <rect x={R.x} y={R.y} width={S} height={S} style={{ fill: palette.bSoft, stroke: ink, strokeWidth: 2.5 }} />
            <CutLine x1={R.x + h} y1={R.y} x2={R.x + h} y2={R.y + S} drawn={s >= 3} />
            <CutLine x1={R.x} y1={R.y + h} x2={R.x + S} y2={R.y + h} drawn={s >= 3} />
          </>
        )}
        {/* the fourth that moves */}
        {rightCut && <Part x={R.x} y={R.y} w={h} h={h} fill={palette.bSoft} dx={fdx} opacity={laid ? 0.85 : 1} />}
        {rightCut && <Part x={R.x} y={R.y + h} w={h} h={h} fill={palette.bSoft} dx={fdx2} opacity={laid2 ? 0.85 : 1} />}
        {s === 5 && <rect x={R.x - 4} y={R.y - 4} width={S + 8} height={S + 8} rx={8} className="mk4-fade" style={{ fill: "none", stroke: palette.c, strokeWidth: 4 }} />}
        {s === 7 && (
          <rect x={L.x - 3} y={L.y + h - 1} width={h + 6} height={h + 4} rx={6} className="mk4-fade" style={{ fill: "none", stroke: palette.c, strokeWidth: 4, strokeDasharray: "7 5" }} />
        )}
        {s === 8 && <rect x={L.x - 4} y={L.y - 4} width={h + 8} height={S + 8} rx={8} className="mk4-fade" style={{ fill: "none", stroke: palette.c, strokeWidth: 4 }} />}
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 2: TowerPlayer
// ---------------------------------------------------------------------------

/**
 * A rectangular prism; a cone comes down and sits on it: "A rectangular prism
 * and a cone make a tower." Round 2 review C2-02 / E2-25: the prism is new in
 * 1st grade (cube, cone, cylinder, sphere came from MK4), so it is named here
 * by voice, alone on screen, before Practice and the Tests ask for it. (Was a
 * cylinder; the CFU's tower question still uses the cylinder.)
 */
export function TowerPlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0 "A rectangular prism."  1 "A cone comes down."  2 "The cone sits on top."  3 the line.
  const count = 4;
  const i = useSteps({ count, waitOf: (k) => (k === 3 ? beat(2.8) : beat(1.8)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = before ? 0 : i;
  const down = s >= 1;
  const cx = 142;
  // The prism: a long low box. Front face, top face, right side face.
  const fx = cx - 60;
  const fy = 124;
  const fw = 120;
  const fh = 52;
  const dx = 18;
  const dy = 14;
  const say: ReactNode =
    before || s === 0 ? (
      <>
        A <Toned tone="a">rectangular prism</Toned>.
      </>
    ) : s === 1 ? (
      <>
        A <Toned tone="b">cone</Toned> comes down.
      </>
    ) : s === 2 ? (
      <>
        The <Toned tone="b">cone</Toned> sits on top.
      </>
    ) : (
      <>
        A <Toned tone="a">rectangular prism</Toned> and a <Toned tone="b">cone</Toned> make a tower.
      </>
    );
  const st = { fill: palette.aSoft, stroke: ink, strokeWidth: 2.5, strokeLinejoin: "round" as const };
  const tcx = cx + dx / 2;
  const tcy = fy - dy / 2;
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 300 200" role="img" aria-label="a cone on top of a rectangular prism" style={svgStyle(320)}>
        {/* rectangular prism */}
        <polygon points={`${fx},${fy} ${fx + dx},${fy - dy} ${fx + fw + dx},${fy - dy} ${fx + fw},${fy}`} style={st} />
        <polygon points={`${fx + fw},${fy} ${fx + fw + dx},${fy - dy} ${fx + fw + dx},${fy + fh - dy} ${fx + fw},${fy + fh}`} style={{ ...st, fill: palette.aSoft, opacity: 0.85 }} />
        <rect x={fx} y={fy} width={fw} height={fh} style={st} />
        {/* cone, comes down onto the prism's top */}
        <g className="mk4-mv" style={{ transform: `translate(0px, ${down ? 0 : -125}px)`, opacity: down ? 1 : 0.9 }}>
          <path d={`M ${tcx - 34} ${tcy} L ${tcx} ${tcy - 74} L ${tcx + 34} ${tcy} A 34 6 0 0 1 ${tcx - 34} ${tcy} Z`} style={{ fill: palette.bSoft, stroke: ink, strokeWidth: 2.5 }} />
        </g>
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 1: StillTrianglePlayer, BentSidePlayer, OpenCornerPlayer
// ---------------------------------------------------------------------------

const TRI: [number, number][] = [
  [100, 34],
  [166, 150],
  [34, 150],
];

/** A dot walks the 3 sides (each lights orange and is numbered), then the triangle turns, grows, and changes color. */
export function StillTrianglePlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0 "Count the sides."  1..3 a side.  4 "3 straight sides."  5 "Turn it."  6 "Make it big."  7 "A new color."  8 "Still a triangle."
  const count = 9;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(1.8) : k <= 3 ? beat() : k === 8 ? beat(2.8) : beat(1.8)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = before ? 0 : i;
  const lit = Math.min(3, s);
  const turned = s >= 5;
  const big = s >= 6;
  const recolor = s >= 7;
  const fill = recolor ? RED : palette.aSoft;
  const dot = TRI[lit % 3];
  const say: ReactNode =
    before || s === 0 ? (
      <>
        A triangle. Count the <Toned tone="b">sides</Toned>.
      </>
    ) : s <= 3 ? (
      <Toned tone="b">{`${s}.`}</Toned>
    ) : s === 4 ? (
      <>
        <Toned tone="b">3 straight sides</Toned>.
      </>
    ) : s === 5 ? (
      "Turn it."
    ) : s === 6 ? (
      "Make it big."
    ) : s === 7 ? (
      "Make it red."
    ) : (
      "It is still a triangle."
    );
  const t = `rotate(${turned ? 50 : 0}deg) scale(${big ? 1.12 : 0.86})`;
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      {/* 210 high: the grown, turned triangle's corner stays inside (anim review C1-13). */}
      <svg viewBox="0 0 200 210" role="img" aria-label="a triangle" style={svgStyle(220)}>
        <g className="mk4-mv" style={{ transform: t, transformOrigin: "100px 110px" }}>
          <polygon points={TRI.map((p) => p.join(",")).join(" ")} className="mk4-fade" style={{ fill, stroke: ink, strokeWidth: 3, strokeLinejoin: "round" }} />
          {TRI.map((a, k) => {
            const b = TRI[(k + 1) % 3];
            const on = k < lit && s <= 4;
            const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
            return (
              <g key={k}>
                {on && <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: palette.b, strokeWidth: 7, strokeLinecap: "round" }} />}
                {on && (
                  <text x={mx + (mx - 100) * 0.25} y={my + (my - 110) * 0.25 + 6} textAnchor="middle" fontSize={16} fontWeight={800} style={{ fill: palette.b }}>
                    {k + 1}
                  </text>
                )}
              </g>
            );
          })}
          {s <= 3 && <circle cx={dot[0]} cy={dot[1]} r={8} className="mk4-mv" style={{ fill: ink }} />}
        </g>
      </svg>
      <StepSay style={{ marginTop: 6 }} speak={!before && s >= 1 && s <= 3 ? `${s}.` : undefined}>
        {say}
      </StepSay>
    </div>
  );
}

/** One side bends into a curve: "A side is not straight. Not a triangle." */
export function BentSidePlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0 "Look at this shape."  1 "One side bends."  2 "This side is not straight."  3 "Not a triangle."
  const count = 4;
  const i = useSteps({ count, waitOf: (k) => (k === 3 ? beat(2.8) : beat(1.8)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = before ? 0 : i;
  const bent = s >= 1;
  const [a, b, c] = TRI;
  const say: ReactNode =
    before || s === 0 ? "Look at this shape." : s === 1 ? (
      <>
        One <Toned tone="b">side</Toned> bends.
      </>
    ) : s === 2 ? (
      <>
        This <Toned tone="b">side</Toned> is not straight.
      </>
    ) : (
      "It is not a triangle."
    );
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 200 190" role="img" aria-label="a shape" style={svgStyle(220)}>
        {/* the straight version fades out; the bent version fades in (a path change can't glide on every iPad) */}
        <polygon points={[a, b, c].map((p) => p.join(",")).join(" ")} className="mk4-fade" style={{ fill: palette.aSoft, stroke: ink, strokeWidth: 3, strokeLinejoin: "round", opacity: bent ? 0 : 1 }} />
        <path
          d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} Q 100 196 ${c[0]} ${c[1]} Z`}
          className="mk4-fade"
          style={{ fill: palette.aSoft, stroke: ink, strokeWidth: 3, strokeLinejoin: "round", opacity: bent ? 1 : 0 }}
        />
        {s >= 2 && <path d={`M ${b[0]} ${b[1]} Q 100 196 ${c[0]} ${c[1]}`} style={{ fill: "none", stroke: palette.b, strokeWidth: 7, strokeLinecap: "round" }} />}
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

/** A corner pulls open: "It is not closed. Not a triangle." */
export function OpenCornerPlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0 "Look at this shape."  1 "One corner opens."  2 "It is not closed."  3 "Not a triangle."
  const count = 4;
  const i = useSteps({ count, waitOf: (k) => (k === 3 ? beat(2.8) : beat(1.8)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = before ? 0 : i;
  const open = s >= 1;
  const [a, b, c] = TRI;
  const say: ReactNode =
    before || s === 0 ? "Look at this shape." : s === 1 ? (
      <>
        One <Toned tone="c">corner</Toned> opens. There is a gap.
      </>
    ) : s === 2 ? (
      "It is not closed."
    ) : (
      "It is not a triangle."
    );
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 200 190" role="img" aria-label="a shape" style={svgStyle(220)}>
        <line x1={b[0]} y1={b[1]} x2={c[0]} y2={c[1]} style={{ stroke: ink, strokeWidth: 3, strokeLinecap: "round" }} />
        <line x1={c[0]} y1={c[1]} x2={a[0]} y2={a[1]} style={{ stroke: ink, strokeWidth: 3, strokeLinecap: "round" }} />
        {/* the right side swings open at the top corner */}
        <g className="mk4-mv" style={{ transform: `rotate(${open ? 16 : 0}deg)`, transformOrigin: `${b[0]}px ${b[1]}px` }}>
          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: ink, strokeWidth: 3, strokeLinecap: "round" }} />
        </g>
        {s >= 2 && <circle cx={a[0] + 14} cy={a[1] + 4} r={20} className="mk4-fade" style={{ fill: "none", stroke: palette.c, strokeWidth: 4, strokeDasharray: "6 5" }} />}
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 2: TwoWaysPlayer (anim review C1-18: the same shape, made two ways)
// ---------------------------------------------------------------------------

/**
 * 2 squares make a rectangle (its 4 outside sides counted), then 2 triangles
 * make the SAME rectangle: "2 ways. Same rectangle." `startAt` 100 or more
 * starts the second half (the triangles) at step startAt − 100, for a "Look
 * here" that points at it (CFU Q3).
 */
export function TwoWaysPlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  const second = (startAt ?? 0) >= 100;
  const [phase, setPhase] = useState(second ? 1 : 0);
  return phase === 0 ? (
    <ComposePlayer
      key="squares"
      recipe={recipeById("squares2ToRectangle")}
      plain
      outsideCount
      lastSay="2 squares make a rectangle."
      playing={playing}
      keepEnd
      onFinished={() => setPhase(1)}
      startAt={second ? undefined : startAt}
    />
  ) : (
    <ComposePlayer
      key="triangles"
      recipe={recipeById("trianglesToRectangleWide")}
      plain
      lastSay="2 triangles make the same rectangle. 2 ways."
      playing={playing}
      keepEnd={keepEnd}
      onFinished={onFinished}
      startAt={second ? (startAt ?? 100) - 100 : undefined}
    />
  );
}

// ---------------------------------------------------------------------------
// Unit 2: HousePlayer, HalfCirclesPlayer (anim review round 2, 2026-12-02,
// decided while Mr. Lee was away, pending his OK)
// ---------------------------------------------------------------------------

const HOUSE_OUTLINE: [number, number][] = [
  [60, 90],
  [100, 40],
  [140, 90],
  [140, 170],
  [60, 170],
];

/**
 * Two DIFFERENT shapes join (C2-47): a square slides in, a triangle goes on
 * top, "A house." Then the 5 outside sides are counted (CFU Q1 / Q2 point here).
 */
export function HousePlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0 "A square and a triangle."  1 square slides in.  2 triangle on top.  3 "A house."
  // 4 "Count the outside sides."  5..9 "1." … "5."  10 "5 outside sides."
  const count = 11;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(1.8) : k >= 5 && k <= 9 ? beat() : k === 10 ? beat(2.8) : beat(1.8)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = before ? 0 : i;
  const sqIn = s >= 1;
  const triIn = s >= 2;
  const lit = s >= 5 ? Math.min(5, s - 4) : 0;
  const say: ReactNode =
    before || s === 0 ? (
      <>
        A <Toned tone="a">square</Toned> and a <Toned tone="b">triangle</Toned>.
      </>
    ) : s === 1 ? (
      <>
        The <Toned tone="a">square</Toned> slides in.
      </>
    ) : s === 2 ? (
      <>
        The <Toned tone="b">triangle</Toned> goes on top.
      </>
    ) : s === 3 ? (
      "They join. A house."
    ) : s === 4 ? (
      <>
        Count the outside <Toned tone="b">sides</Toned>.
      </>
    ) : s <= 9 ? (
      <Toned tone="b">{`${s - 4}.`}</Toned>
    ) : (
      <>
        <Toned tone="b">5 outside sides</Toned>.
      </>
    );
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 220 190" role="img" aria-label="a square and a triangle make a house" style={svgStyle(240)}>
        <g className="mk4-mv" style={{ transform: `translate(${sqIn ? 0 : -45}px, 0px)` }}>
          <rect x={60} y={90} width={80} height={80} style={{ fill: palette.aSoft, stroke: ink, strokeWidth: 2.5 }} />
        </g>
        <g className="mk4-mv" style={{ transform: `translate(${triIn ? 0 : 75}px, 0px)` }}>
          <polygon points="60,90 140,90 100,40" style={{ fill: palette.bSoft, stroke: ink, strokeWidth: 2.5 }} />
        </g>
        {HOUSE_OUTLINE.map((a, k) => {
          if (k >= lit) return null;
          const b = HOUSE_OUTLINE[(k + 1) % HOUSE_OUTLINE.length];
          const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          const dx = mx - 100;
          const dy = my - 115;
          const len = Math.hypot(dx, dy) || 1;
          return (
            <g key={k}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: palette.b, strokeWidth: 6, strokeLinecap: "round" }} />
              <text x={mx + (dx / len) * 14} y={my + (dy / len) * 14 + 5} textAnchor="middle" fontSize={15} fontWeight={800} style={{ fill: palette.b }}>
                {k + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <StepSay style={{ marginTop: 6 }} speak={!before && s >= 5 && s <= 9 ? `${s - 4}.` : undefined}>
        {say}
      </StepSay>
    </div>
  );
}

const HC = { cx: 110, cy: 95, r: 60 };
const halfPath = (left: boolean) => `M ${HC.cx} ${HC.cy - HC.r} A ${HC.r} ${HC.r} 0 0 ${left ? 0 : 1} ${HC.cx} ${HC.cy + HC.r} Z`;
/** The 4 round-cornered parts: top-right, bottom-right, bottom-left, top-left. */
const QUARTERS: { d: string; off: [number, number]; at: [number, number] }[] = [
  { d: `M ${HC.cx} ${HC.cy} L ${HC.cx} ${HC.cy - HC.r} A ${HC.r} ${HC.r} 0 0 1 ${HC.cx + HC.r} ${HC.cy} Z`, off: [18, -18], at: [HC.cx + 26, HC.cy - 20] },
  { d: `M ${HC.cx} ${HC.cy} L ${HC.cx + HC.r} ${HC.cy} A ${HC.r} ${HC.r} 0 0 1 ${HC.cx} ${HC.cy + HC.r} Z`, off: [18, 18], at: [HC.cx + 26, HC.cy + 34] },
  { d: `M ${HC.cx} ${HC.cy} L ${HC.cx} ${HC.cy + HC.r} A ${HC.r} ${HC.r} 0 0 1 ${HC.cx - HC.r} ${HC.cy} Z`, off: [-18, 18], at: [HC.cx - 26, HC.cy + 34] },
  { d: `M ${HC.cx} ${HC.cy} L ${HC.cx - HC.r} ${HC.cy} A ${HC.r} ${HC.r} 0 0 1 ${HC.cx} ${HC.cy - HC.r} Z`, off: [-18, -18], at: [HC.cx - 26, HC.cy - 20] },
];

/**
 * 1.G.2's curved pieces (C2-39): 2 half circles slide together, "2 half
 * circles make a circle." Then 4 round-cornered parts slide together, counted
 * 1–4: "4 of these make a circle too." (Shown, never named "quarter circle".)
 */
export function HalfCirclesPlayer({ playing, keepEnd, onFinished, startAt }: PlayProps) {
  // 0 "A half circle."  1 "Another half circle."  2 slide together.  3 "2 half circles make a circle."
  // 4 "Now 4 parts."  5 slide together.  6–9 count "1." … "4." (round 3, C3-59)
  // 10 "4 of these parts make a circle too." (E3-52)
  // 11 the top 2 parts are ringed: "2 of these parts make a half circle." (round 1 review C1-09: Practice asks it)
  const count = 12;
  const i = useSteps({ count, waitOf: (k) => (k === 3 || k >= 10 ? beat(2.8) : k >= 6 && k <= 9 ? beat(1) : beat(1.8)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const s = before ? 0 : i;
  const halves = s <= 3;
  const joined = halves ? s >= 2 : s >= 5;
  const say: ReactNode =
    before || s === 0 ? (
      <>
        A <Toned tone="a">half circle</Toned>.
      </>
    ) : s === 1 ? (
      <>
        Another <Toned tone="b">half circle</Toned>.
      </>
    ) : s === 2 ? (
      "They slide together."
    ) : s === 3 ? (
      "2 half circles make a circle."
    ) : s === 4 ? (
      "Now 4 parts."
    ) : s === 5 ? (
      "They slide together."
    ) : s <= 9 ? (
      `${s - 5}.`
    ) : s === 10 ? (
      "4 of these parts make a circle too."
    ) : (
      "2 of these parts make a half circle."
    );
  return (
    <div data-tts-skip>
      <style>{MOTION_CSS}</style>
      <svg viewBox="0 0 220 190" role="img" aria-label={halves ? "2 half circles" : "4 parts of a circle"} style={svgStyle(240)}>
        {halves ? (
          <>
            <g className="mk4-mv" style={{ transform: `translate(${joined ? 0 : -45}px, 0px)` }}>
              <path d={halfPath(true)} style={{ fill: palette.aSoft, stroke: ink, strokeWidth: 2.5 }} />
            </g>
            <g className="mk4-mv" style={{ transform: `translate(${joined ? 0 : 45}px, 0px)`, opacity: s >= 1 ? 1 : 0 }}>
              <path d={halfPath(false)} style={{ fill: palette.bSoft, stroke: ink, strokeWidth: 2.5 }} />
            </g>
            {s === 3 && <circle cx={HC.cx} cy={HC.cy} r={HC.r + 6} className="mk4-fade" style={{ fill: "none", stroke: palette.c, strokeWidth: 4 }} />}
          </>
        ) : (
          <>
          {QUARTERS.map((q, k) => (
            <g key={k} className="mk4-mv" style={{ transform: `translate(${joined ? 0 : q.off[0]}px, ${joined ? 0 : q.off[1]}px)` }}>
              <path d={q.d} style={{ fill: k % 2 ? palette.bSoft : palette.aSoft, stroke: ink, strokeWidth: 2.5 }} />
              {s >= 6 + k && s <= 10 && (
                <text x={q.at[0]} y={q.at[1]} textAnchor="middle" fontSize={16} fontWeight={800} style={{ fill: ink }}>
                  {k + 1}
                </text>
              )}
            </g>
          ))}
          {s === 11 && (
            <path
              d={`M ${HC.cx - HC.r - 5} ${HC.cy} A ${HC.r + 5} ${HC.r + 5} 0 0 1 ${HC.cx + HC.r + 5} ${HC.cy} Z`}
              className="mk4-fade"
              style={{ fill: "none", stroke: palette.c, strokeWidth: 4, strokeLinejoin: "round" }}
            />
          )}
          </>
        )}
      </svg>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}
