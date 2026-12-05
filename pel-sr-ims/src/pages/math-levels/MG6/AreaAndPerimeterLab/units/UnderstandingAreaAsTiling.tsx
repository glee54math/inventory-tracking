import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { GeoShow, geoPic, geoSteps, playMs, still } from "../../../shared/anim/GeoCheck";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, C, O, BLUE, BLUE_SOFT, INK, PAPER, VIOLET, playOnMiss, plusRow, runList, type RowSpec } from "../diagrams/apKit";
import { compareFrames, coverFrames, gapsFrames, gridFrames, moreRowFrames, partialFrames, sameAreaFrames, shapeFrames, unevenRows, type GapKind } from "../diagrams/scenes1";
import { understandingAreaAsTilingTest } from "./UnderstandingAreaAsTilingTest";

// ============================================================================
// WATCH (approved mockup, Unit 1): Cover it with squares · No gaps, no
// overlaps (pair), then the tabs Same area, new shape and Picture the lines
// (decision 7). Squares and rows blue, the area total violet, the top's
// marks orange (decision 5). Rows are added, never counted by ones, and no ×
// yet (decision 1). Watch answers 15, 8, 12, 20; Check answers 4, 16, 9, 18, 14
// (round 1, C1-01: Q4 is 14, so no Watch spot shows a Check answer).
// ============================================================================

const LOOK = {
  row1: { target: "u1-row1", label: "Watch: Cover it with squares, row 1", say: "Look here. Count one row." },
  add: { target: "u1-add", label: "Watch: Cover it with squares, add the rows", say: "Look here. Add the rows, one at a time." },
  covered: { target: "u1-covered", label: "Watch: Cover it with squares, every space", say: "Look here. Squares cover every space inside." },
  gap: { target: "u1-gap", label: "Watch: No gaps, no overlaps", say: "Look here. A gap is a space with no square." },
  same: { target: "u1-same", label: "Watch: Same area, new shape", say: "Look here. Watch the squares move. Count them before and after." },
  lines: { target: "u1-lines", label: "Watch: Picture the lines", say: "Look here. The top marks tell the squares in a row." },
};

function Watch() {
  const ex = useMemo(() => ({ cv: coverFrames(), gp: gapsFrames(2, 4, "both"), sa: sameAreaFrames(), pl: partialFrames(4, 5) }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Cover it and No gaps"
      examples={[
        {
          id: "cover",
          label: "Cover it with squares",
          frames: ex.cv.frames,
          spot: LOOK.row1.target,
          lookFrom: ex.cv.at.row1,
          moreSpots: [
            { spot: LOOK.add.target, lookFrom: ex.cv.at.row2 },
            { spot: LOOK.covered.target, lookFrom: ex.cv.at.noGaps },
          ],
        },
        { id: "gaps", label: "No gaps, no overlaps", frames: ex.gp.frames, spot: LOOK.gap.target, lookFrom: ex.gp.at.gap },
        { id: "same", label: "Same area, new shape", frames: ex.sa.frames, spot: LOOK.same.target, lookFrom: ex.sa.at.move2 },
        { id: "lines", label: "Picture the lines", frames: ex.pl.frames, spot: LOOK.lines.target, lookFrom: ex.pl.at.top },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 1): one question at a time;
// each finishes the problem on the right. Yes / No answers: No, Yes.
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

function AreaCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => gridFrames(4, 4), []);
  const q2 = useMemo(() => gapsFrames(3, 3, "gap", "Some squares are on this rectangle."), []);
  const q3 = useMemo(() => gridFrames(3, 6, { edge: true, ask: "Mia counted only the pink squares on the edge." }), []);
  const q4 = useMemo(
    () =>
      compareFrames(
        [
          { c0: 0, n: 7 },
          { c0: 0, n: 7 },
        ],
        [
          { c0: 0, n: 2 },
          { c0: 0, n: 6 },
          { c0: 0, n: 6 },
        ]
      ),
    []
  );
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many squares are in one <A>row</A>?
              </>
            }
            answer={4}
            tone="a"
            picture={geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.hintRow, from: q1.at.ask, to: q1.at.row }, "4 rows of squares")}
            nudge="A row goes across. Count the top row."
            why={{ 16: "That is all the squares. Count just one row." }}
            showText="Watch: the top row. 1, 2, 3, 4."
            praise={
              <>
                Yes! 4 squares in each <A>row</A>.
              </>
            }
            look={LOOK.row1}
            then={[
              {
                prompt: (
                  <>
                    Add the <A>rows</A>: 4 + 4 + 4 + 4. What is the <C>area</C>?
                  </>
                ),
                answer: 16,
                tone: "c",
                picture: geoPic(q1.frames, { ask: q1.at.row, hint: q1.at.hintAdd, from: q1.at.row, to: q1.at.area }, "4 rows of 4 squares"),
                nudge: "Add one row at a time: 4, then 8, then …",
                why: { 12: "That is 3 rows. Add the 4th row too.", 8: "That is 2 rows. Add every row.", 4: "That is one row. Add the rows." },
                showText: "4, 8, 12, 16. The area is 16 square units.",
                praise: (
                  <>
                    Yes! The <C>area</C> is <C>16</C> square units.
                  </>
                ),
                look: LOOK.add,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Do the squares cover it with no gaps and no overlaps?"
            picture={still(q2.frames, q2.at.ask, "Squares on a rectangle, with a gap")}
            showPicture={<GeoShow frames={q2.frames} from={q2.at.ask} to={q2.at.fix} />}
            options={yesNo}
            answer="no"
            why={{ yes: "Look for a space with no square." }}
            showText="Look: a gap. A space has no square. Slide the square into the gap."
            praise="Right! There is a gap. A space has no square."
            look={LOOK.gap}
            then={[
              {
                prompt: "With no gaps, how many squares cover it?",
                answer: 9,
                tone: "c",
                picture: geoPic(q2.frames, { ask: q2.at.fix, hint: q2.at.fix, from: q2.at.fix, to: q2.at.area }, "The squares, with no gaps and no overlaps"),
                nudge: "Add the rows: 3, then 6, then …",
                why: { 8: "Count the square that moved in too.", 3: "That is one row. Add the rows.", 6: "That is 2 rows. Add every row." },
                showText: "3, 6, 9. 9 squares cover it.",
                praise: (
                  <>
                    Yes! 3 + 3 + 3 = <C>9</C>. The <C>area</C> is 9 square units.
                  </>
                ),
                look: LOOK.add,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Mia counted only the pink squares on the edge. Should she count the middle squares too?"
            picture={still(q3.frames, q3.at.ask, "3 rows of 6 squares, the edge squares pink")}
            showPicture={<GeoShow frames={q3.frames} from={q3.at.hintAdd} to={q3.at.middle} />}
            options={yesNo}
            answer="yes"
            why={{ no: "The middle is inside the shape too." }}
            showText="The middle squares are inside too. They count."
            praise="Yes! The middle squares are inside. Count them too."
            look={LOOK.covered}
            then={[
              {
                prompt: (
                  <>
                    What is the <C>area</C>? Add the <A>rows</A>.
                  </>
                ),
                answer: 18,
                tone: "c",
                picture: geoPic(q3.frames, { ask: q3.at.middle, hint: q3.at.hintAdd, from: q3.at.row, to: q3.at.area }, "3 rows of 6 squares"),
                nudge: (
                  <>
                    6 in each <A>row</A>. Add one row at a time.
                  </>
                ),
                why: { 14: "14 is only the edge. Count the middle too.", 6: "That is one row. Add the rows.", 9: "Add the rows of 6: 6, 12, …" },
                showText: "6, 12, 18. The area is 18 square units.",
                praise: (
                  <>
                    Yes! 6 + 6 + 6 = <C>18</C> square units.
                  </>
                ),
                look: LOOK.add,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={
              <>
                What is the <C>area</C> of shape A?
              </>
            }
            answer={14}
            tone="c"
            picture={geoPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.addA }, "Shape A and shape B")}
            nudge={
              <>
                Add the <A>rows</A> of A: 7, then …
              </>
            }
            why={{ 7: "That is one row. Add the rows.", 9: "2 + 7 adds the sides. Add the rows." }}
            showText="7, 14. A is 14 square units."
            praise={
              <>
                Yes! A is <C>14</C> square units.
              </>
            }
            look={LOOK.add}
            then={[
              {
                prompt: (
                  <>
                    What is the <C>area</C> of shape B?
                  </>
                ),
                answer: 14,
                tone: "c",
                picture: geoPic(q4.frames, { ask: q4.at.addA, from: q4.at.addA, to: q4.at.addB }, "Shape A and shape B"),
                nudge: (
                  <>
                    Add the <A>rows</A> of B: 2, 6 and 6.
                  </>
                ),
                why: { 6: "That is one row. Add every row.", 8: "Add the last row too." },
                showText: "2 + 6 + 6 = 14. B is 14 square units.",
                praise: (
                  <>
                    Yes! B is <C>14</C> square units.
                  </>
                ),
                look: LOOK.add,
              },
              {
                prompt: "Which has more area, or are they the same?",
                answer: "same",
                options: [
                  { id: "a", label: "A" },
                  { id: "b", label: "B" },
                  { id: "same", label: "The same" },
                ],
                picture: geoPic(q4.frames, { ask: q4.at.addB, from: q4.at.addB, to: q4.at.end }, "Shape A and shape B"),
                nudge: "Look at the two areas.",
                why: { a: "A looks longer. Look at the areas: 14 and 14.", b: "B looks taller. Look at the areas: 14 and 14." },
                showText: "Both are 14 square units. The same area.",
                praise: "Yes! The same area. The shapes look different.",
                look: LOOK.same,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// NOW YOU TRY (decision 9): lay the rows on a rectangle, then type the area.
// Rectangles avoid the Check answers (4, 16, 9, 18, 14; round 1, C1-02: 2 × 9
// was Check Q3's 18). The last running total waits until the area is typed.
// ============================================================================

const TRY_RECTS: [number, number][] = [
  [3, 7],
  [4, 3],
  [3, 8],
  [5, 5],
];

function NowTry() {
  const [k, setK] = useState(0);
  const [laid, setLaid] = useState(0);
  const [val, setVal] = useState("");
  const [fb, setFb] = useState<{ ok: boolean; node: ReactNode } | null>(null);
  const [R, Cn] = TRY_RECTS[k];
  const s = 30;
  const W = Cn * s + 90;
  const H = R * s + 20;
  const next = () => {
    setK((k + 1) % TRY_RECTS.length);
    setLaid(0);
    setVal("");
    setFb(null);
  };
  const check = () => {
    if (val === "") return;
    const ok = Number(val) === R * Cn;
    setFb({
      ok,
      node: ok ? (
        <>
          Yes! {plusRow(Cn, R)} = <C>{R * Cn}</C> square units.
        </>
      ) : (
        <>
          Add the <A>rows</A>: {Cn} in each <A>row</A>.
        </>
      ),
    });
    if (!ok) setVal("");
  };
  return (
    <div {...lookHereSpot("u1-try")} className="aap-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Lay the <A>rows</A> to cover the rectangle.
      </ReadAloud>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`A rectangle with ${laid} of ${R} rows laid`} style={{ width: "100%", maxWidth: 360, display: "block" }}>
        <rect x={10} y={10} width={Cn * s} height={R * s} style={{ fill: PAPER, stroke: INK, strokeWidth: 3 }} />
        {Array.from({ length: laid }, (_, r) => (
          <g key={r}>
            {Array.from({ length: Cn }, (_, c) => (
              <rect key={c} x={10 + c * s} y={10 + r * s} width={s} height={s} style={{ fill: BLUE_SOFT, stroke: BLUE, strokeWidth: 1.5 }} />
            ))}
            {Cn > 5 && <line x1={10 + 5 * s} x2={10 + 5 * s} y1={10 + r * s} y2={10 + (r + 1) * s} style={{ stroke: "var(--aap-five, #1e3a8a)", strokeWidth: 3.5 }} />}
            {(r < R - 1 || fb?.ok) && (
              <text x={10 + Cn * s + 30} y={10 + r * s + s / 2 + 7} textAnchor="middle" style={{ fontSize: 19, fontWeight: 800, fill: VIOLET }}>
                {Cn * (r + 1)}
              </text>
            )}
          </g>
        ))}
        <rect x={10} y={10} width={Cn * s} height={R * s} style={{ fill: "none", stroke: INK, strokeWidth: 3 }} />
      </svg>
      <div className="control-row" data-readaloud-part>
        <button type="button" className="btn primary" disabled={laid >= R} onClick={() => setLaid(laid + 1)}>
          Lay a row
        </button>
        <button type="button" className="btn ghost" onClick={next}>
          New rectangle
        </button>
      </div>
      {laid >= R && (
        <>
          <ReadAloud as="p" style={{ fontWeight: 700, margin: 0 }}>
            No gaps. What is the <C>area</C>? Add the <A>rows</A>.
          </ReadAloud>
          <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
            <input
              className="answer qc"
              inputMode="numeric"
              autoComplete="off"
              aria-label="The area"
              value={val}
              maxLength={2}
              onChange={(e) => /^\d{0,2}$/.test(e.target.value) && setVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && check()}
            />
            <button type="button" className="btn primary" disabled={val === ""} onClick={check}>
              Check
            </button>
          </div>
        </>
      )}
      {fb && (
        <ReadAloud as="p" className={`feedback ${fb.ok ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
          {fb.node}
        </ReadAloud>
      )}
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <NowTry />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <AreaCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE. Every Check idea is a bucket: count a row then add the rows
// (grid), only marks drawn (partial), gaps and overlaps (gaps), the middle
// counts (middle), looks different is not more area (compare), rows of
// different sizes (shape). Sizes: up to 6 rows, up to 10 in a row.
// ============================================================================

export const TILING_BUCKETS = ["grid", "partial", "gaps", "middle", "compare", "shape"] as const;
type Bucket = (typeof TILING_BUCKETS)[number];

const edgeOf = (r: number, c: number) => (r <= 2 || c <= 2 ? r * c : 2 * c + 2 * (r - 2));

/** Wrong areas with a name: only the edge, one row, rows + squares in a row. */
function areaWhy(r: number, c: number) {
  return (v: number): string | null => {
    if (r >= 3 && c >= 3 && v === edgeOf(r, c)) return "That is only the edge. The middle squares count too.";
    if (v === c && r > 1) return `That is one row. Add all ${r} rows.`;
    if (v === r + c && r + c !== r * c) return `Do not add the sides. Add the rows: ${plusRow(c, r)}.`;
    return null;
  };
}

const sizes = (): [number, number] => {
  const R = randInt(2, 6);
  const Cn = randInt(R >= 5 ? 2 : 3, R >= 5 ? 6 : 10);
  return [R, Cn];
};

function gridProblem(): Problem {
  const [R, Cn] = sizes();
  const g = gridFrames(R, Cn);
  const area = {
    kind: "number" as const,
    prompt: (
      <>
        What is the <C>area</C>? Add the <A>rows</A>.
      </>
    ),
    hint: `${Cn} in each row. Add one row at a time.`,
    showMe: `Add the rows: ${runList(Cn, R)}.`,
    showMeHoldMs: playMs(g.frames, g.at.row, g.at.area),
    explain: `${plusRow(Cn, R)} = ${R * Cn} square units.`,
    answer: R * Cn,
    tone: "c" as const,
    suffix: "square units",
    diagnose: areaWhy(R, Cn),
  };
  // Half the draws are words first (no picture until help), as the Test asks.
  if (Math.random() < 0.5) {
    // Round 1 (C1-04): the "one more row" step has its own picture (the new row
    // drawn in another shade) and a Show me.
    const m = moreRowFrames(R, Cn);
    return {
      title: "Add the rows",
      bucket: "grid",
      story: (
        <>
          Squares cover a rectangle. It has {R} <A>rows</A>. Each <A>row</A> has {Cn} squares.
        </>
      ),
      visual: geoSteps([
        { frames: g.frames, plan: { ask: g.at.ask, hint: g.at.hintAdd, from: g.at.row, to: g.at.area }, label: "The rectangle", wordFirst: true },
        { frames: m.frames, plan: { ask: m.at.ask, hint: m.at.old, from: m.at.old, to: m.at.area }, label: "The rectangle with one more row" },
      ]),
      steps: [
        { ...area, prompt: "What is the area in square units?" },
        {
          kind: "number",
          prompt: (
            <>
              Lay one more <A>row</A> of {Cn}. What is the <C>area</C> now?
            </>
          ),
          hint: `${R * Cn} and ${Cn} more.`,
          showMe: `Before: ${R * Cn}. One more row: ${R * Cn} + ${Cn} = ${(R + 1) * Cn}.`,
          showMeHoldMs: playMs(m.frames, m.at.old, m.at.area),
          explain: `${R * Cn} + ${Cn} = ${(R + 1) * Cn}.`,
          answer: (R + 1) * Cn,
          tone: "c",
          suffix: "square units",
          diagnose: (v) => (v === R * Cn ? `That is before the new row. Add ${Cn} more.` : null),
        },
      ],
      wrapUp: (
        <>
          {plusRow(Cn, R)} = <C>{R * Cn}</C>. One more row: <C>{(R + 1) * Cn}</C>.
        </>
      ),
    };
  }
  return {
    title: "Add the rows",
    bucket: "grid",
    story: <>Squares cover this rectangle.</>,
    visual: geoSteps([
      { frames: g.frames, plan: { ask: g.at.ask, hint: g.at.hintRow, from: g.at.ask, to: g.at.row }, label: "A rectangle covered by squares" },
      { frames: g.frames, plan: { ask: g.at.row, hint: g.at.hintAdd, from: g.at.row, to: g.at.area }, label: "The rectangle" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many squares are in one <A>row</A>?
          </>
        ),
        hint: "A row goes across. Count the top row.",
        showMe: `The top row: ${Array.from({ length: Cn }, (_, i) => i + 1).join(", ")}.`,
        showMeHoldMs: playMs(g.frames, g.at.ask, g.at.row),
        explain: `${Cn} in each row.`,
        answer: Cn,
        tone: "a",
        diagnose: (v) => (v === R && R !== Cn ? "You counted the rows. Count the squares in one row." : v === R * Cn ? "That is all the squares. Count one row." : null),
      },
      area,
    ],
    wrapUp: (
      <>
        {R} <A>rows</A> of {Cn}: {plusRow(Cn, R)} = <C>{R * Cn}</C> square units.
      </>
    ),
  };
}

function partialProblem(): Problem {
  const R = randInt(2, 5);
  let Cn = randInt(3, 8);
  if (Cn === R) Cn += 1;
  const p = partialFrames(R, Cn);
  return {
    title: "Only marks",
    bucket: "partial",
    story: <>This rectangle has only a few marks.</>,
    visual: geoSteps([
      { frames: p.frames, plan: { ask: p.at.ask, from: p.at.ask, to: p.at.top, done: p.at.top }, label: "A rectangle with marks" },
      { frames: p.frames, plan: { ask: p.at.top, from: p.at.top, to: p.at.side, done: p.at.side }, label: "The rectangle" },
      { frames: p.frames, plan: { ask: p.at.side, hint: p.at.lines, from: p.at.lines, to: p.at.area }, label: "The rectangle" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many squares fit in each <A>row</A>?
          </>
        ),
        hint: "Look at the marks on the top.",
        showMe: `The top has ${Cn} units.`,
        showMeHoldMs: playMs(p.frames, p.at.ask, p.at.top),
        explain: `${Cn} squares in each row.`,
        answer: Cn,
        tone: "b",
        diagnose: (v) => (v === R ? "That is the side. Look at the top." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            How many <A>rows</A>?
          </>
        ),
        hint: "Look at the marks on the side.",
        showMe: `The side has ${R} units. ${R} rows.`,
        showMeHoldMs: playMs(p.frames, p.at.top, p.at.side),
        explain: `${R} rows.`,
        answer: R,
        tone: "a",
        diagnose: (v) => (v === Cn ? "That is the top. Look at the side." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the <C>area</C>?
          </>
        ),
        hint: `Draw the lines in your head. Add ${R} rows of ${Cn}.`,
        showMe: `Add the rows: ${runList(Cn, R)}.`,
        showMeHoldMs: playMs(p.frames, p.at.lines, p.at.area),
        explain: `${plusRow(Cn, R)} = ${R * Cn} square units.`,
        answer: R * Cn,
        tone: "c",
        suffix: "square units",
        diagnose: areaWhy(R, Cn),
      },
    ],
    wrapUp: (
      <>
        {R} <A>rows</A> of <O>{Cn}</O>: {plusRow(Cn, R)} = <C>{R * Cn}</C> square units.
      </>
    ),
  };
}

function gapsProblem(): Problem {
  // Balanced by construction: laid right half the time; a gap or an overlap the other half.
  const kind: GapKind = Math.random() < 0.5 ? "right" : pick(["gap", "overlap"] as GapKind[]);
  const R = randInt(2, 4);
  const Cn = randInt(3, 6);
  const g = gapsFrames(R, Cn, kind, "Some squares are on this rectangle.");
  const right = kind === "right";
  const markAt = kind === "gap" ? g.at.gap : kind === "overlap" ? g.at.overlap : g.at.fits;
  return {
    title: "No gaps, no overlaps",
    bucket: "gaps",
    story: <>Some squares are on this rectangle.</>,
    // Two-button rule (C1-03): a wrong tap keeps the question and plays the show-it at once.
    visual: playOnMiss(
      geoSteps([
        { frames: g.frames, plan: { ask: g.at.ask, hint: g.at.ask, from: g.at.ask, to: right ? g.at.fits : g.at.fix, done: g.at.fix }, label: "Squares on a rectangle" },
        { frames: g.frames, plan: { ask: g.at.fix, from: g.at.fix, to: g.at.area }, label: "The squares, with no gaps and no overlaps" },
      ]),
      0,
      g.frames,
      g.at.ask,
      right ? g.at.fits : g.at.fix
    ),
    steps: [
      choice(
        {
          prompt: "Do the squares cover it with no gaps and no overlaps?",
          hint: "Look for a space with no square, or squares on top of each other.",
          showMe: right ? "No gaps. No overlaps." : kind === "gap" ? "A gap: a space has no square." : "An overlap: two squares cover the same space.",
          showMeHoldMs: playMs(g.frames, g.at.ask, markAt),
          explain: right ? "Yes. No gaps and no overlaps." : kind === "gap" ? "No. There is a gap." : "No. Two squares overlap.",
        },
        right ? "Yes" : "No",
        [right ? "No" : "Yes"]
      ),
      {
        kind: "number",
        prompt: "With no gaps or overlaps, how many squares cover it?",
        hint: `Add the rows: ${Cn} in each row.`,
        showMe: `Add the rows: ${runList(Cn, R)}.`,
        showMeHoldMs: playMs(g.frames, g.at.fix, g.at.area),
        explain: `${plusRow(Cn, R)} = ${R * Cn}.`,
        answer: R * Cn,
        tone: "c",
        diagnose: (v) => (v === R * Cn - 1 ? (kind === "gap" ? "Count the square that moved in too." : "Count every square. Add the rows.") : areaWhy(R, Cn)(v)),
      },
    ],
    wrapUp: (
      <>
        No gaps, no overlaps: {plusRow(Cn, R)} = <C>{R * Cn}</C> square units.
      </>
    ),
  };
}

function middleProblem(): Problem {
  const R = randInt(3, 6);
  let Cn = randInt(4, R >= 5 ? 8 : 10);
  if (Cn === R) Cn += 1;
  const g = gridFrames(R, Cn, { edge: true, ask: "The edge squares are pink." });
  return {
    title: "The middle counts",
    bucket: "middle",
    story: <>The edge squares of this rectangle are pink.</>,
    visual: geoSteps([
      { frames: g.frames, plan: { ask: g.at.ask, hint: g.at.hintRow, from: g.at.ask, to: g.at.row, done: g.at.hintRow }, label: "A rectangle, edge squares pink" },
      { frames: g.frames, plan: { ask: g.at.hintRow, hint: g.at.middle, from: g.at.row, to: g.at.area }, label: "The rectangle" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many squares are in one <A>row</A>?
          </>
        ),
        hint: "Count the top row.",
        showMe: `The top row: ${Array.from({ length: Cn }, (_, i) => i + 1).join(", ")}.`,
        showMeHoldMs: playMs(g.frames, g.at.ask, g.at.row),
        explain: `${Cn} in each row.`,
        answer: Cn,
        tone: "a",
        diagnose: (v) => (v === R ? "You counted the rows. Count the squares in one row." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the <C>area</C>?
          </>
        ),
        hint: "The middle squares count too. Add every row.",
        showMe: `The middle counts. Add the rows: ${runList(Cn, R)}.`,
        showMeHoldMs: playMs(g.frames, g.at.row, g.at.area),
        explain: `${plusRow(Cn, R)} = ${R * Cn} square units.`,
        answer: R * Cn,
        tone: "c",
        suffix: "square units",
        diagnose: areaWhy(R, Cn),
      },
    ],
    wrapUp: (
      <>
        Every square inside counts: {plusRow(Cn, R)} = <C>{R * Cn}</C>.
      </>
    ),
  };
}

/** Named wrong areas for a shape's rows (C1-05): one row; a rectangle's two sides added. */
function rowsWhy(rows: RowSpec[]) {
  const same = rows.every((r) => r.n === rows[0].n);
  const total = rows.reduce((t, r) => t + r.n, 0);
  return (v: number): string | null => {
    if (v === total) return null;
    if (same && rows.length > 1 && v === rows.length + rows[0].n) return "That adds the sides. Add the rows.";
    if (rows.length > 1 && v === rows[0].n) return "That is one row. Add every row.";
    return null;
  };
}

/** A rectangle and a shape that looks different; which has more area is decided first (a third each). */
function compareProblem(): Problem {
  const want = pick(["A", "B", "Same"] as const);
  const R = randInt(2, 4);
  const Cn = randInt(3, 6);
  const tA = R * Cn;
  const diff = Math.min(randInt(1, 3), tA - 5);
  const tB = want === "Same" ? tA : want === "A" ? tA - diff : tA + diff;
  const rowsA: RowSpec[] = Array.from({ length: R }, () => ({ c0: 0, n: Cn }));
  // B looks different: more rows and uneven (often looks bigger when it is smaller).
  const rowsB = unevenRows(tB, Math.min(5, Math.max(R + 1, Math.ceil(tB / 6)), tB - 1));
  const swap = Math.random() < 0.5;
  // Half the time the rectangle is B (so "A" is not always the rectangle).
  const left = swap ? rowsB : rowsA;
  const rightRows = swap ? rowsA : rowsB;
  const tL = swap ? tB : tA;
  const tR = swap ? tA : tB;
  const ans = tL === tR ? "The same" : tL > tR ? "A" : "B";
  const f = compareFrames(left, rightRows);
  return {
    title: "Which has more area?",
    bucket: "compare",
    story: <>Here are shape A and shape B.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.addA, done: f.at.addA }, label: "Shape A and shape B" },
      { frames: f.frames, plan: { ask: f.at.addA, from: f.at.addA, to: f.at.addB, done: f.at.addB }, label: "Shape A and shape B" },
      { frames: f.frames, plan: { ask: f.at.addB, from: f.at.addB, to: f.at.end }, label: "Shape A and shape B" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            What is the <C>area</C> of A?
          </>
        ),
        hint: "Add the rows of A.",
        showMe: `A: ${left.map((r) => r.n).join(" + ")} = ${tL}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.addA),
        explain: `A is ${tL} square units.`,
        answer: tL,
        tone: "c",
        diagnose: rowsWhy(left),
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the <C>area</C> of B?
          </>
        ),
        hint: "Add the rows of B.",
        showMe: `B: ${rightRows.map((r) => r.n).join(" + ")} = ${tR}.`,
        showMeHoldMs: playMs(f.frames, f.at.addA, f.at.addB),
        explain: `B is ${tR} square units.`,
        answer: tR,
        tone: "c",
        diagnose: rowsWhy(rightRows),
      },
      {
        ...choice(
          {
            prompt: "Which has more area, or are they the same?",
            hint: "Look at the two areas, not how the shapes look.",
            explain: ans === "The same" ? `Both are ${tL}. The same area.` : `${Math.max(tL, tR)} is more than ${Math.min(tL, tR)}.`,
          },
          ans,
          ["A", "B", "The same"].filter((x) => x !== ans)
        ),
        choices: ["A", "B", "The same"],
        correct: ["A", "B", "The same"].indexOf(ans),
      },
    ],
    wrapUp: <>A is {tL} square units. B is {tR} square units.</>,
  };
}

function shapeProblem(): Problem {
  const nRows = randInt(3, 5);
  const total = randInt(nRows * 2 + 1, Math.min(nRows * 7, 30));
  const rows = shuffle(unevenRows(total, nRows));
  const f = shapeFrames(rows, { ask: "Squares cover this shape." });
  const first = rows[0].n;
  return {
    title: "Rows of different sizes",
    bucket: "shape",
    story: <>Squares cover this shape. It is not a rectangle.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.ask }, label: "A shape covered by squares" },
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.row, from: f.at.row, to: f.at.area }, label: "The shape" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>rows</A>?
          </>
        ),
        hint: "A row goes across. Count the rows.",
        explain: `${nRows} rows.`,
        answer: nRows,
        tone: "a",
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the <C>area</C>? Add each <A>row</A>.
          </>
        ),
        hint: "The rows are not the same. Add each row.",
        showMe: `Add the rows: ${rows.map((r) => r.n).join(" + ")}.`,
        showMeHoldMs: playMs(f.frames, f.at.row, f.at.area),
        explain: `${rows.map((r) => r.n).join(" + ")} = ${total} square units.`,
        answer: total,
        tone: "c",
        suffix: "square units",
        diagnose: (v) => (v === first * nRows && first * nRows !== total ? "The rows are not the same. Add each row." : null),
      },
    ],
    wrapUp: (
      <>
        {rows.map((r) => r.n).join(" + ")} = <C>{total}</C> square units.
      </>
    ),
  };
}

export function tilingProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...TILING_BUCKETS]);
  if (bucket === "partial") return partialProblem();
  if (bucket === "gaps") return gapsProblem();
  if (bucket === "middle") return middleProblem();
  if (bucket === "compare") return compareProblem();
  if (bucket === "shape") return shapeProblem();
  return gridProblem();
}

function Preview() {
  const f = useMemo(() => coverFrames(), []);
  return still(f.frames, f.at.area, "3 rows of 5 squares");
}

export const understandingAreaAsTiling: Unit = {
  id: "understandingAreaAsTiling",
  title: "Cover a Shape with Squares",
  goal: "Cover a shape with unit squares. Add the rows to find the area.",
  standard: "3.MD.5, 3.MD.6",
  keyIdea: (
    <>
      <p>
        <C>Area</C> tells how many unit squares cover a shape. No gaps. No overlaps.
      </p>
      <p>
        Count one <A>row</A>. Then add the <A>rows</A>, one at a time. Every square inside counts.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Add the rows", make: () => gridProblem(), buckets: ["grid"] },
    { label: "Only marks", make: () => partialProblem(), buckets: ["partial"] },
    { label: "No gaps", make: () => gapsProblem(), buckets: ["gaps"] },
    { label: "The middle counts", make: () => middleProblem(), buckets: ["middle"] },
    { label: "Which has more?", make: () => compareProblem(), buckets: ["compare"] },
    { label: "Rows of different sizes", make: () => shapeProblem(), buckets: ["shape"] },
  ],
  requiredBuckets: [...TILING_BUCKETS],
  test: understandingAreaAsTilingTest,
};
