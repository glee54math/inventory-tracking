import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import { customStep, pictureChoice, type ChoiceStep, type Problem, type RatioStep } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { GeoShow, geoPic, geoSteps, playMs, still } from "../../../shared/anim/GeoCheck";
import { A, B, C, PARTS_NAME, equalMap, nums, offByOneStair, partSizes, relabel, stairMap, stripsMap, widthsMap, wholeSize, type PartMap } from "../diagrams/qp";
import { fourthsFrames, notThirdsFrames, partsFrames, stairFrames, workBack4Frames, workBackFrames } from "../diagrams/scenes3";
import { CutGrid, CutTry } from "../diagrams/tools";
import { partitioningTest } from "./PartitioningEqualAreasTest";

// ============================================================================
// WATCH (mockup, Unit 3; decisions 8, 9, 12, 15): Cut into 4 equal parts ·
// Same area, new shape (pair), then the tabs Not thirds and Work back from
// 1/4. The counted part blue, cuts orange, the whole violet. "Area is how
// many squares cover it" once (decision 8). No × or ÷ (decision 9).
// ============================================================================

const LOOK = {
  count: { target: "u3-fourths", label: "Watch: Cut into 4 equal parts, the count", say: "Look here. Count the squares in each part." },
  frac: { target: "u3-fourths-one", label: "Watch: Cut into 4 equal parts, 1 part", say: "Look here. 1 part of 4 equal parts." },
  same: { target: "u3-stair", label: "Watch: Same area, new shape", say: "Look here. Same number of squares: same area." },
  diff: { target: "u3-not", label: "Watch: Not thirds", say: "Look here. The parts do not have the same area." },
  // Round 2 (C2-05): this label prints as is ("Look here first: …"), so no slash fraction.
  back: { target: "u3-back", label: "Watch: Work back from 1 fourth", say: "Look here. Make parts like the blue one. Count on." },
};

function Watch() {
  const ex = useMemo(() => ({ fo: fourthsFrames(), st: stairFrames(), nt: notThirdsFrames(), wb: workBack4Frames() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Cut into 4 equal parts and Same area, new shape"
      examples={[
        { id: "fourths", label: "Cut into 4 equal parts", frames: ex.fo.frames, spot: LOOK.count.target, lookFrom: ex.fo.at.count, moreSpots: [{ spot: LOOK.frac.target, lookFrom: ex.fo.at.one }] },
        { id: "stair", label: "Same area, new shape", frames: ex.st.frames, spot: LOOK.same.target, lookFrom: ex.st.at.blue },
        { id: "notThirds", label: "Not thirds", frames: ex.nt.frames, spot: LOOK.diff.target, lookFrom: ex.nt.at.count },
        { id: "back", label: "Work back from 1/4", frames: ex.wb.frames, spot: LOOK.back.target, lookFrom: ex.wb.at.lay },
      ]}
    />
  );
}

// ============================================================================
// CHECK (look list): one question at a time; 7 of 9 answers typed; fractions
// typed top first in two stacked boxes. Pictures kept off the Watch's (Watch:
// 2 rows of 4 in fourths, an 8-and-8 cut, 2-2-4, 1/4 of 8).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

const Q2_MAP = widthsMap(2, [1, 1, 1, 3]);
const Q3_MAP: PartMap = [
  [0, 0, 0, 0],
  [0, 0, 0, 1],
  [0, 1, 1, 1],
  [1, 1, 1, 1],
];

function PartsCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => partsFrames(stripsMap(2, 6, 3), { order: ["count", "frac"], blue: 0 }), []);
  const q2 = useMemo(() => partsFrames(Q2_MAP, { order: ["tint", "blue", "other", "count"], blue: 0, other: 3 }), []);
  const q3 = useMemo(() => partsFrames(Q3_MAP, { order: ["tint", "blue", "count", "frac"], blue: 0, whole: "1 whole square" }), []);
  const q4 = useMemo(() => workBackFrames(stripsMap(3, 3, 3)), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="How many equal parts does this rectangle have?"
            answer={3}
            tone="b"
            picture={geoPic(q1.frames, { ask: q1.at.ask, from: q1.at.ask, to: q1.at.count }, "A rectangle of squares in parts")}
            nudge="Count the parts. Check that each has the same number of squares."
            why={{ 6: "Count the parts, not the squares in a row.", 12: "Count the parts, not the squares." }}
            showText="Watch: 4, 4, 4 squares. 3 equal parts."
            praise={
              <>
                Yes! 3 equal parts. Each has 4 squares.
              </>
            }
            look={LOOK.count}
            then={[
              {
                prompt: (
                  <>
                    What fraction of the area is the <A>blue part</A>?
                  </>
                ),
                answer: "1/3",
                frac: true,
                picture: geoPic(q1.frames, { ask: q1.at.count, from: q1.at.count, to: q1.at.frac }, "A rectangle in 3 equal parts, 1 blue"),
                nudge: "Top: the blue part. Bottom: how many equal parts.",
                why: { "3/1": "The numbers are switched. The bottom number tells the equal parts.", "1/4": "Count the equal parts again. There are 3." },
                showText: "1 part of 3 equal parts is 1/3 of the area.",
                praise: (
                  <>
                    Yes! The <A>blue part</A> is 1/3 of the area.
                  </>
                ),
                look: LOOK.frac,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="This rectangle has 4 parts. Is the blue part 1/4 of the rectangle?"
            picture={still(q2.frames, q2.at.ask, "A rectangle in 4 parts, 1 blue")}
            showPicture={<GeoShow frames={q2.frames} from={q2.at.ask} to={q2.at.tint} />}
            options={yesNo}
            answer="no"
            why={{ yes: "4 parts, but are they equal? Count the squares in each part." }}
            showText="Count each part. The parts do not all have the same number of squares. They are not fourths."
            praise="Right! The parts do not have the same area."
            look={LOOK.diff}
            then={[
              {
                prompt: (
                  <>
                    How many squares are in the <A>blue part</A>?
                  </>
                ),
                answer: 2,
                tone: "a",
                picture: geoPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.blue }, "A rectangle in 4 parts, 1 blue"),
                nudge: "Count the blue squares.",
                why: { 1: "Count both rows of the blue part." },
                showText: "Watch: 1, 2. 2 blue squares.",
                praise: (
                  <>
                    Yes! 2 <A>blue</A> squares.
                  </>
                ),
                look: LOOK.diff,
              },
              {
                prompt: "How many squares are in the biggest part?",
                answer: 6,
                picture: geoPic(q2.frames, { ask: q2.at.blue, from: q2.at.blue, to: q2.at.other }, "A rectangle in 4 parts, 1 blue"),
                nudge: "Count the squares in the biggest part, row by row.",
                why: { 3: "Count both rows of the biggest part." },
                showText: "Watch: 1, 2, 3, 4, 5, 6. 6 squares. 2 is not 6, so these are not fourths.",
                praise: "Yes! 6 squares. 2 is not 6. The parts are not fourths.",
                look: LOOK.diff,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="This square has 2 parts. Do the parts have the same area?"
            picture={still(q3.frames, q3.at.ask, "A square of squares cut into 2 parts, 1 blue")}
            showPicture={<GeoShow frames={q3.frames} from={q3.at.ask} to={q3.at.tint} />}
            options={yesNo}
            answer="yes"
            why={{ no: "The shapes are different. Count the squares in each part." }}
            showText="Count each part. Both parts have the same number of squares. Same area, different shapes."
            praise="Yes! Same area. The shapes do not have to match."
            look={LOOK.same}
            then={[
              {
                prompt: (
                  <>
                    How many squares are in each part?
                  </>
                ),
                answer: 8,
                tone: "a",
                picture: geoPic(q3.frames, { ask: q3.at.ask, from: q3.at.ask, to: q3.at.blue }, "A square cut into 2 parts, 1 blue"),
                nudge: "Count the blue squares. The white part has the same.",
                why: { 16: "16 is the whole square. Count one part.", 7: "Count each blue square once. Go row by row." },
                showText: `Watch: ${nums(8)}. 8 blue squares.`,
                praise: "Yes! 8 squares in each part.",
                look: LOOK.same,
              },
              {
                prompt: (
                  <>
                    What fraction of the area is the <A>blue part</A>?
                  </>
                ),
                answer: "1/2",
                frac: true,
                picture: geoPic(q3.frames, { ask: q3.at.count, from: q3.at.count, to: q3.at.frac }, "A square cut into 2 equal parts, 1 blue"),
                nudge: "Top: the blue part. Bottom: how many equal parts.",
                why: { "2/1": "The numbers are switched. The bottom number tells the equal parts.", "8/16": "That is the same amount. Name the part: 1 of 2 equal parts." },
                showText: "1 part of 2 equal parts is 1/2 of the area.",
                praise: (
                  <>
                    Yes! The <A>blue part</A> is 1/2 of the area.
                  </>
                ),
                look: LOOK.frac,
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
                This <A>blue part</A> is 1/3 of a rectangle. How many squares are in the <C>whole</C> rectangle?
              </>
            }
            answer={9}
            tone="c"
            picture={geoPic(q4.frames, { ask: q4.at.ask, hint: q4.at.four, from: q4.at.ask, to: q4.at.whole }, "A blue part of 3 squares")}
            nudge="3 equal parts make the whole. Make 3 parts like the blue one. Count on by 3."
            why={{ 3: "The blue part has 3 squares. The whole rectangle has 3 parts like it.", 6: "Make one more part. 3 parts make the whole rectangle." }}
            showText="Watch: make 3 parts like the blue one: 3, 6, 9. The whole rectangle has 9 squares."
            praise={
              <>
                Yes! 3, 6, 9. The <C>whole</C> rectangle has 9 squares.
              </>
            }
            look={LOOK.back}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// EXPLORE: the Watch, then "Now you try" (decision 16: cut a rectangle into
// equal parts; any parts with the same number of squares are right).
// ============================================================================

function NowTry() {
  return (
    <div {...lookHereSpot("u3-try")} className="qp-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Pick how many parts. Tap the lines to cut. Make every part the same area.
      </ReadAloud>
      <CutTry />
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
      {(introActive || showCheck) && <PartsCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const PART_BUCKETS = ["name", "cut", "judge", "back"] as const;
type Bucket = (typeof PART_BUCKETS)[number];

const yn = (yes: boolean, base: { prompt: ReactNode; hint: ReactNode; explain: ReactNode; showMe?: ReactNode; showMeHoldMs?: number }): ChoiceStep =>
  pictureChoice(
    base,
    [
      ["Yes", "Yes"],
      ["No", "No"],
    ],
    yes ? 0 : 1
  );

const fracStep = (n: number, d: number, base: Omit<RatioStep, "kind" | "answer" | "stacked" | "tones">): RatioStep => ({
  ...base,
  kind: "ratio",
  answer: [n, d],
  stacked: true,
  tones: ["a", "b"],
  equivalentHint: `That is the same amount. Name the part: 1 of ${d} equal parts.`,
  diagnose: base.diagnose ?? ((a, b) => (a === d && b === n ? "You switched the numbers. The bottom number tells the equal parts." : null)),
});

/** Wholes that are not rectangles (an L or a stair of squares) in equal parts. */
export const ODD_WHOLES: PartMap[] = [
  [
    [0, -1, -1],
    [0, 1, -1],
    [0, 1, 1],
  ],
  [
    [0, 0, -1, -1],
    [1, 1, -1, -1],
    [2, 2, 3, 3],
  ],
  [
    [0, -1],
    [0, -1],
    [1, 1],
  ],
  // Round 1 (C1-10c): an L in 3 parts.
  [
    [0, -1, -1, -1],
    [0, -1, -1, -1],
    [1, 1, 2, 2],
  ],
  // Round 2 (C2-08): more wholes in 3, 4 and 6 parts, so halves are not most of the draws.
  [
    [0, -1],
    [0, -1],
    [1, 1],
    [2, 2],
  ],
  [
    [0, -1, -1],
    [0, -1, -1],
    [1, 2, 3],
    [1, 2, 3],
  ],
  [
    [0, 0, -1, -1],
    [1, 1, -1, -1],
    [2, 2, 3, 3],
    [4, 4, 5, 5],
  ],
];

/** An equal-parts whole: strips of a rectangle, a stair cut, or a whole that is not a rectangle. */
export function equalWhole(): { m: PartMap; word: string } {
  const r = Math.random();
  if (r < 0.2) {
    const m = pick(ODD_WHOLES);
    return { m: relabel(m), word: "a shape" };
  }
  // Round 2 (C2-08): stairs (always 2 parts) 10% of draws, so n = 2 is about a quarter.
  if (r < 0.3) {
    const [rows, cols] = pick([
      [2, 4],
      [4, 4],
      [2, 6],
      [3, 4],
    ] as [number, number][]);
    const m = stairMap(rows, cols);
    if (m) return { m: relabel(m), word: rows === cols ? "a square" : "a rectangle" };
  }
  const [rows, cols, n] = pick([
    [2, 4, 4],
    [2, 6, 3],
    [1, 6, 3],
    [3, 4, 4],
    [2, 3, 3],
    [2, 8, 4],
    [1, 8, 4],
    [3, 6, 6],
    [2, 6, 6],
    [4, 2, 2],
    [4, 4, 4],
    [4, 4, 2],
  ] as [number, number, number][]);
  return { m: relabel(equalMap(rows, cols, n)), word: rows === cols ? "a square" : "a rectangle" };
}

/** What a whole is called in a sentence (round 1, E1-20: never a bare "this whole"). */
export const shapeWord = (m: PartMap) => (m.flat().some((v) => v < 0) ? "shape" : m.length === m[0].length ? "square" : "rectangle");

/** Not-equal parts: uneven strips. */
export function unevenWhole(): PartMap {
  const [rows, widths] = pick([
    [2, [1, 1, 2]],
    [2, [1, 1, 1, 3]],
    [1, [2, 2, 4]],
    [2, [1, 2]],
    [2, [1, 1, 1, 2]],
    [3, [1, 2]],
    [2, [2, 1, 1]],
  ] as [number, number[]][]);
  return relabel(widthsMap(rows, widths));
}

/** Wholes that are not rectangles, in parts that are not equal (so "this shape" is not always a Yes). */
export const ODD_UNEVEN: PartMap[] = [
  [
    [0, -1, -1],
    [0, 0, -1],
    [0, 1, 1],
  ],
  [
    [0, -1, -1, -1],
    [0, -1, -1, -1],
    [1, 1, 1, 2],
  ],
  [
    [0, 0, -1, -1],
    [0, 1, -1, -1],
    [2, 2, 3, 3],
  ],
];

/** Not-equal parts that look about the same (round 1, C1-06): a stair cut one square off, any size the Yes draws use. */
export function nearWhole(): PartMap {
  const [rows, cols] = pick([
    [2, 4],
    [4, 4],
    [2, 6],
    [3, 4],
  ] as [number, number][]);
  return relabel(offByOneStair(rows, cols) ?? widthsMap(2, [1, 2]));
}

/** How many equal parts; then the blue part's fraction. */
function nameProblem(): Problem {
  const { m, word } = equalWhole();
  const sizes = partSizes(m);
  const n = sizes.length;
  const blue = Math.floor(Math.random() * n);
  const f = partsFrames(m, { order: ["tint", "count", "frac"], blue, whole: word === "a shape" ? "1 whole shape" : undefined });
  return {
    title: "Name the part",
    bucket: "name",
    // Round 1 (E1-24): "Here is a rectangle in parts."
    story: <>Here is {word} in parts.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.tint, from: f.at.ask, to: f.at.count }, label: "A whole of squares in parts, 1 blue" },
      { frames: f.frames, plan: { ask: f.at.count, from: f.at.count, to: f.at.frac }, label: "A whole of squares in parts, 1 blue" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: <>How many equal parts?</>,
        hint: "Count the squares in each part. Are they the same? Then count the parts.",
        showMe: `Each part has ${sizes[0]} squares. ${n} equal parts.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
        explain: `${n} equal parts.`,
        answer: n,
        tone: "b",
        diagnose: (v) => (v === wholeSize(m) ? "That is how many squares. Count the parts." : v === sizes[0] ? "That is how many squares are in one part. Count the parts." : null),
      },
      fracStep(1, n, {
        prompt: (
          <>
            What fraction of the area is the <A>blue part</A>?
          </>
        ),
        hint: "Top: 1 blue part. Bottom: how many equal parts.",
        showMe: `1 part of ${n} equal parts: 1/${n}.`,
        showMeHoldMs: playMs(f.frames, f.at.count, f.at.frac),
        explain: `1/${n} of the area.`,
      }),
    ],
    wrapUp: (
      <>
        {n} equal parts. The <A>blue part</A> is 1/{n} of the area.
      </>
    ),
  };
}

const CUTS: [number, number, number][] = [
  [2, 4, 2],
  [2, 4, 4],
  [3, 4, 3],
  [3, 4, 4],
  [3, 4, 6],
  [2, 6, 3],
  [2, 6, 4],
  [4, 4, 4],
  [4, 4, 2],
  [2, 3, 3],
  [2, 6, 6],
];

/** Cut a rectangle into n equal parts (any shapes); then name each part's fraction. */
function cutProblem(): Problem {
  const [rows, cols, n] = pick(CUTS);
  const total = rows * cols;
  const sample = equalMap(rows, cols, n);
  const f = partsFrames(sample, { order: ["cut", "count", "frac"], cut: false });
  return {
    title: "Cut it",
    bucket: "cut",
    story: (
      <>
        Cut this rectangle into {n} parts with the same area.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.count, done: f.at.ask }, label: "1 whole rectangle of squares" },
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.count, from: f.at.count, to: f.at.frac, done: f.at.ask }, label: "1 whole rectangle of squares" },
    ]),
    steps: [
      customStep(
        {
          prompt: (
            <>
              Tap the lines to <B>cut</B>. Make {n} parts with the same number of squares.
            </>
          ),
          hint: `Make ${n} parts. Count the squares in each part. Each part must have the same number of squares.`,
          showMe: "Here is one way. Your parts can have other shapes.",
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
          explain: `${n} equal parts. Each has ${total / n} squares.`,
        },
        (onDone, onWrong, onEdit, prev) => <CutGrid rows={rows} cols={cols} target={n} start={prev?.[0]} onCheck={(ok, why, text) => (ok ? onDone([text]) : onWrong(why))} onEdit={onEdit} />,
        `${n} equal parts`
      ),
      fracStep(1, n, {
        prompt: <>What fraction of the area is each part?</>,
        hint: "Top: 1 part. Bottom: how many equal parts.",
        showMe: `1 part of ${n} equal parts: 1/${n}.`,
        showMeHoldMs: playMs(f.frames, f.at.count, f.at.frac),
        explain: `1/${n} of the area.`,
      }),
    ],
    wrapUp: (
      <>
        {n} equal parts. Each part is 1/{n} of the area.
      </>
    ),
  };
}

/**
 * Is the blue part 1 / n? Equal parts (Yes), or not (No): uneven strips, or
 * (round 1, C1-06) a stair cut one square off that looks about equal, on the
 * same sizes as the Yes stairs. Then count the blue squares.
 */
function judgeProblem(): Problem {
  const yes = Math.random() < 0.5;
  // Round 1 (C1-06): the No draws use the same layouts as the Yes draws (stairs, squares, shapes that are not rectangles).
  const r = Math.random();
  const m = yes ? equalWhole().m : r < 0.4 ? nearWhole() : r < 0.8 ? unevenWhole() : relabel(pick(ODD_UNEVEN));
  const sizes = partSizes(m);
  const n = sizes.length;
  const total = wholeSize(m);
  // Round 1 (C1-10c): any part can be blue, except (for a No) one that is a fair share.
  // Round 3 (E3-45, lead's call B): a 1-square part is never blue ("1 blue squares").
  const can = sizes.map((z, k) => ((yes || z * n !== total) && z > 1 ? k : -1)).filter((k) => k >= 0);
  const blue = pick(can);
  const word = shapeWord(m);
  const f = partsFrames(m, { order: ["tint", "others", "blue", "count"], blue });
  return {
    title: "Equal parts?",
    bucket: "judge",
    story: (
      <>
        This {word} has {n} parts.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.tint, from: f.at.ask, to: f.at.tint }, label: "A whole of squares in parts, 1 blue" },
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.others, from: f.at.others, to: f.at.blue }, label: "A whole of squares in parts, 1 blue" },
    ]),
    steps: [
      yn(yes, {
        prompt: (
          <>
            Is the <A>blue part</A> 1/{n} of the {word}?
          </>
        ),
        hint: "Count the squares in each part. Does each part have the same number?",
        showMe: yes ? "Count each part. Each part has the same number of squares." : "Count each part. The parts do not all have the same number of squares.",
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.tint),
        explain: yes ? "Yes! The parts are equal." : "Right! The parts do not have the same area.",
      }),
      {
        kind: "number",
        prompt: (
          <>
            How many squares are in the <A>blue part</A>?
          </>
        ),
        hint: "Count the blue squares, row by row.",
        showMe: `Count: ${nums(sizes[blue])}.`,
        showMeHoldMs: playMs(f.frames, f.at.others, f.at.blue),
        explain: `${sizes[blue]} blue squares.`,
        answer: sizes[blue],
        tone: "a",
      },
    ],
    wrapUp: yes ? (
      <>
        Every part has {sizes[0]} squares. The <A>blue part</A> is 1/{n}.
      </>
    ) : (
      <>
        The parts have {sizes.join(", ")} squares. They are not {PARTS_NAME[n] ?? "equal parts"}.
      </>
    ),
  };
}

/** Work back: a blue part of p squares is 1 / n. How many parts make the whole? How many squares in the whole? */
function backProblem(): Problem {
  // Round 1 (C1-12): parts up to 5 squares (as on the Test); no picture half the time.
  const p = pick([2, 3, 4, 5]);
  const n = pick([2, 3, 4]);
  const noPic = Math.random() < 0.5;
  const m = stripsMap(p, n, n);
  const f = workBackFrames(m);
  const counts = Array.from({ length: n }, (_, k) => (k + 1) * p).join(", ");
  return {
    title: "Work back",
    bucket: "back",
    story: noPic ? (
      <>
        A <A>blue part</A> has {p} squares. It is 1/{n} of a rectangle.
      </>
    ) : (
      <>
        This <A>blue part</A> is 1/{n} of a rectangle.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.four }, label: "A blue part", wordFirst: noPic },
      { frames: f.frames, plan: { ask: f.at.four, from: f.at.four, to: f.at.whole }, label: "A blue part", wordFirst: noPic },
    ]),
    steps: [
      {
        kind: "number",
        prompt: <>How many parts like the blue one make the whole?</>,
        hint: "The bottom number tells how many equal parts make the whole.",
        showMe: `The bottom number is ${n}: ${n} equal parts make the whole.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.four),
        explain: `${n} parts.`,
        answer: n,
        tone: "b",
        diagnose: (v) => (v === p ? `The blue part has ${p} squares. Look at the bottom number.` : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            How many squares are in the <C>whole</C>?
          </>
        ),
        // Round 1 (E1-28): "copies" read as "more"; say how many parts in all.
        hint: `Make ${n} parts like the blue one. Count on by ${p}.`,
        showMe: `Make ${n} parts like the blue one: ${counts}.`,
        showMeHoldMs: playMs(f.frames, f.at.four, f.at.whole),
        explain: `${counts}. ${n * p} squares.`,
        answer: n * p,
        tone: "c",
        diagnose: (v) => (v === p ? "That is the blue part. The whole rectangle has more parts." : v === p * (n - 1) ? "Make one more part." : null),
      },
    ],
    wrapUp: (
      <>
        {n} parts of {p} squares. The <C>whole</C> rectangle has {n * p} squares.
      </>
    ),
  };
}

export function partsProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...PART_BUCKETS]);
  if (bucket === "cut") return cutProblem();
  if (bucket === "judge") return judgeProblem();
  if (bucket === "back") return backProblem();
  return nameProblem();
}

function Preview() {
  const f = useMemo(() => fourthsFrames(), []);
  return <div className="qp-preview">{still(f.frames, f.at.one, "A rectangle in 4 equal parts, 1 blue")}</div>;
}

export const partitioningEqualAreas: Unit = {
  id: "partitioningEqualAreas",
  title: "Equal Areas and Unit Fractions",
  goal: "Cut a shape into parts with the same area. Name 1 part as a fraction of the whole.",
  standard: "3.G.2",
  keyIdea: (
    <>
      <p>Count the squares in each part. Same number of squares, same area. The shapes can be different.</p>
      <p>
        1 part of <B>4 equal parts</B> is 1/4 of the area.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Name the part", make: () => nameProblem(), buckets: ["name"] },
    { label: "Cut it", make: () => cutProblem(), buckets: ["cut"] },
    { label: "Equal parts?", make: () => judgeProblem(), buckets: ["judge"] },
    { label: "Work back", make: () => backProblem(), buckets: ["back"] },
  ],
  requiredBuckets: [...PART_BUCKETS],
  test: partitioningTest,
};
