import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import { pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { GeoPlay, GeoShow, geoPic, playMs, still } from "../../../shared/anim/GeoCheck";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { C } from "../diagrams/kit";
import { DrawCheck, drawPractice } from "../diagrams/drawSteps";
import {
  ISO,
  ISO_LINE,
  LETTER_LIST,
  LETTER_SHAPES,
  RECT,
  RECT_DIAG,
  allLinesFrames,
  foldFrames,
  howManyWatchFrames,
  lettersWatchFrames,
  middleWatchFrames,
  symDrawFrames,
  type SymDraw,
} from "../diagrams/scenes5";
import { newSymDraw, symDrawSpec } from "../diagrams/symDraw";
import { makeSymShape, nearMissLine, offCenterLines, type SymGroup } from "../lib/unit5Gen";
import { picSteps } from "../diagrams/tool";
import { ynStep } from "./testKit";
import { candidateFolds, foldWays, isSymmetryLine, symmetryLines, type FoldLine } from "../lib/geometry";
import { linesOfSymmetryTest } from "./LinesOfSymmetryTest";

// ============================================================================
// Unit 5 · Lines of Symmetry (4.G.3). Rebuilt 2026-12-17. Watch pair: Fold
// and match · Through the middle is not enough; tabs: How many? · Letters.
// A line is a line of symmetry only when the folded halves match exactly.
// ============================================================================

const LOOK = {
  fold: { target: "u5-fold", label: "Watch: Fold and match", say: "Look here. Fold on the line. Do the halves match?" },
  middle: { target: "u5-middle", label: "Watch: Through the middle is not enough", say: "Look here. A line through the middle can still miss." },
  many: { target: "u5-many", label: "Watch: How many?", say: "Look here. Find every fold that matches." },
  // Round 3 (C3-01): Check Q3 asks about a square, so its Look here opens the parallelogram step, not "A square: 4 lines".
  manyTry: { target: "u5-many-try", label: "Watch: How many?, try every fold", say: "Look here. Try every fold. Count only the folds that match." },
  letters: { target: "u5-letters", label: "Watch: Letters", say: "Look here. Letters can have lines of symmetry too." },
};

function Watch() {
  const ex = useMemo(() => ({ f: foldFrames(ISO, ISO_LINE), m: middleWatchFrames(), h: howManyWatchFrames(), l: lettersWatchFrames() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Fold and match and Through the middle is not enough"
      examples={[
        { id: "fold", label: "Fold and match", frames: ex.f.frames, spot: LOOK.fold.target, lookFrom: ex.f.at.fold },
        { id: "middle", label: "Through the middle is not enough", frames: ex.m.frames, spot: LOOK.middle.target, lookFrom: ex.m.at.diag },
        { id: "many", label: "How many?", frames: ex.h.frames, spot: LOOK.many.target, lookFrom: ex.h.at.square, moreSpots: [{ spot: LOOK.manyTry.target, lookFrom: ex.h.at.para }] },
        { id: "letters", label: "Letters", frames: ex.l.frames, spot: LOOK.letters.target, lookFrom: ex.l.at.T },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions, 4 of 8 answers typed.
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];
const KITE: Pt[] = [
  [3, 0],
  [6, 2],
  [3, 7],
  [0, 2],
];
const KITE_LINE: FoldLine = { a: [6, 0], d: [0, 1] };
const SQ: Pt[] = [
  [0, 0],
  [5, 0],
  [5, 5],
  [0, 5],
];
// Round 1 (C1-20): Q4 draws on an isosceles triangle (1 line), not a second rectangle.
const Q4_DRAW: SymDraw = {
  pts: [
    [1, 5],
    [4, 1],
    [7, 5],
  ],
  good: [[4, 58]],
  total: 1,
};

function SymmetryCheck({ onComplete }: { onComplete?: () => void }) {
  const f1 = useMemo(() => foldFrames(KITE, KITE_LINE), []);
  const a1 = useMemo(() => allLinesFrames(KITE), []);
  const f2 = useMemo(() => foldFrames(RECT, RECT_DIAG), []);
  const a2 = useMemo(() => allLinesFrames(RECT, { word: "rectangle" }), []);
  const a3 = useMemo(() => allLinesFrames(SQ, { word: "square" }), []);
  const h3 = useMemo(() => allLinesFrames(LETTER_SHAPES.H, { word: "letter H" }), []);
  const d4 = useMemo(() => symDrawFrames(Q4_DRAW), []);
  const a4 = useMemo(() => allLinesFrames(Q4_DRAW.pts, { word: "triangle" }), []);
  const spec4 = useMemo(() => symDrawSpec(Q4_DRAW), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="Fold on the dashed line. Do the two halves match?"
            picture={still(f1.frames, f1.at.ask, "A shape with a dashed line")}
            showPicture={<GeoShow frames={f1.frames} from={f1.at.ask} to={f1.at.verdict} />}
            options={yesNo}
            answer="yes"
            why={{ no: "Think about folding on the line. Does each part land on a matching part?" }}
            showText="The halves match. It is a line of symmetry."
            praise="Yes! The halves match."
            look={LOOK.fold}
            then={[
              {
                prompt: (
                  <>
                    How many <C>lines of symmetry</C> does this shape have?
                  </>
                ),
                answer: 1,
                tone: "c",
                picture: geoPic(a1.frames, { ask: a1.at.ask, from: a1.at.ask, to: a1.at.lines }, "A kite shape"),
                nudge: "Try other folds too. Do any others match?",
                why: { 2: "A fold across the shape does not match. The top and bottom are different.", 0: "The dashed line was a match." },
                showText: "Only the up-and-down fold matches. 1 line.",
                praise: "Yes! 1 line of symmetry.",
                look: LOOK.many,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Is the dashed line a line of symmetry?"
            picture={still(f2.frames, f2.at.ask, "A rectangle with a dashed line from corner to corner")}
            showPicture={<GeoShow frames={f2.frames} from={f2.at.ask} to={f2.at.verdict} />}
            options={yesNo}
            answer="no"
            why={{ yes: "It goes through the middle. Think about folding on the line. Do the corners land on corners?" }}
            showText="A part sticks out. Not a line of symmetry."
            praise="Yes, you are correct! It is not a line of symmetry."
            look={LOOK.middle}
            then={[
              {
                prompt: (
                  <>
                    How many <C>lines of symmetry</C> does a rectangle like this have?
                  </>
                ),
                answer: 2,
                tone: "c",
                picture: geoPic(a2.frames, { ask: a2.at.ask, from: a2.at.ask, to: a2.at.lines }, "A rectangle"),
                nudge: "Try a fold up and down. Then side to side.",
                why: { 4: "The corner-to-corner folds do not match.", 1: "Try the other way too." },
                showText: "Up and down, and side to side. 2 lines.",
                praise: "Yes! 2 lines of symmetry.",
                look: LOOK.middle,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={
              <>
                How many <C>lines of symmetry</C> does a square have?
              </>
            }
            answer={4}
            tone="c"
            picture={geoPic(a3.frames, { ask: a3.at.ask, from: a3.at.ask, to: a3.at.lines }, "A square")}
            nudge="Try up and down, side to side, and corner to corner."
            why={{ 2: "Try the corner-to-corner folds too.", 1: "Try other folds too." }}
            showText="1 up-and-down fold, 1 side-to-side fold and 2 corner-to-corner folds. 4 lines."
            praise="Yes! 4 lines of symmetry."
            look={LOOK.manyTry}
            then={[
              {
                prompt: (
                  <>
                    How many <C>lines of symmetry</C> does the letter H have?
                  </>
                ),
                answer: 2,
                tone: "c",
                picture: geoPic(h3.frames, { ask: h3.at.ask, from: h3.at.ask, to: h3.at.lines }, "The letter H"),
                nudge: "Try up and down. Then side to side.",
                why: { 1: "Try the other way too.", 4: "The corner-to-corner folds do not match." },
                showText: "Up and down, and side to side. 2 lines.",
                praise: "Yes! 2 lines of symmetry.",
                look: LOOK.letters,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <DrawCheck
            n={4}
            prompt={
              <>
                Tap 2 dots to draw a <C>line of symmetry</C>.
              </>
            }
            spec={spec4}
            look={LOOK.fold}
            show={{ frames: d4.frames, from: d4.at.ask, to: d4.at.drawn }}
            showText="Here the halves match."
            after={(_d, fin) => (
              <TypeCheck
                n={4}
                prompt={
                  <>
                    How many <C>lines of symmetry</C> does this triangle have?
                  </>
                }
                answer={1}
                tone="c"
                picture={(m) => (m === "show" ? <GeoPlay frames={a4.frames} from={a4.at.ask} to={a4.at.lines} /> : still(d4.frames, d4.at.ask, "A triangle on a dot grid"))}
                nudge="You found one. Does any other fold match?"
                why={{ 2: "A fold across the triangle does not match. The top and bottom are different.", 3: "Only 2 sides are the same length. The other folds do not match.", 0: "Your line was a match. That is 1." }}
                showText="Only the up-and-down fold matches. 1 line."
                praise="Yes! 1 line."
                look={LOOK.many}
                onComplete={fin}
              />
            )}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// EXPLORE + Now you try (decision 11A): fold a shape on each line; find
// every line of symmetry.
// ============================================================================

const TRY_SHAPE: Pt[] = [
  [3, 0],
  [6, 4],
  [3, 8],
  [0, 4],
];
function NowTry() {
  // Round 3 (C3-07): the rhombus's own corner-to-corner folds match; the slanted box lines are the wrong tries.
  const folds = useMemo(() => candidateFolds(TRY_SHAPE, { slants: true }), []);
  const frames = useMemo(() => folds.map((l) => foldFrames(TRY_SHAPE, l)), [folds]);
  const total = symmetryLines(TRY_SHAPE).length;
  const [i, setI] = useState(0);
  const [played, setPlayed] = useState(-1);
  const [found, setFound] = useState<number[]>([]);
  const f = frames[i];
  const ok = isSymmetryLine(TRY_SHAPE, folds[i]);
  const fold = () => {
    setPlayed(i);
    if (ok && !found.includes(i)) setFound([...found, i]);
  };
  return (
    <div {...lookHereSpot("u5-try")} className="lasc-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Pick a fold line. Fold the rhombus. Find both lines of symmetry.
      </ReadAloud>
      <div className="lasc-trypic">{played === i ? <GeoPlay key={`p${i}`} frames={f.frames} from={f.at.ask} to={f.at.verdict} /> : still(f.frames, f.at.ask, "A rhombus with a dashed fold line")}</div>
      <div className="control-row" data-readaloud-part>
        <button type="button" className="btn ghost" onClick={() => (setI((i + 1) % folds.length), setPlayed(-1))}>
          Next fold line
        </button>
        <button type="button" className="btn primary" onClick={fold}>
          Fold it
        </button>
      </div>
      {played === i && (
        <ReadAloud as="p" className={`feedback ${ok ? "good" : ""}`} role="status" style={{ margin: 0 }}>
          {ok ? <>The halves match! A <C>line of symmetry</C>.</> : "A part sticks out. Try another line."}
        </ReadAloud>
      )}
      <p className="lasc-tally" data-readaloud-part>
        Found {found.length} of {total}
        {found.length === total ? ". You found them all!" : ""}
      </p>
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
      {(introActive || showCheck) && <SymmetryCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const U5_BUCKETS = ["one", "many", "none", "letters", "draw"] as const;

/** A wrong line for this shape: through the middle, or just off it (C1-22). */
const wrongLine = (pts: Pt[]): FoldLine | null => {
  const bad = candidateFolds(pts).filter((l) => !isSymmetryLine(pts, l));
  const off = offCenterLines(pts);
  if (!bad.length && !off.length) return null;
  return off.length && (!bad.length || Math.random() < 0.25) ? pick(off) : nearMissLine({ pts });
};

/** Does a fold line go through a corner of the shape? (doubled coordinates, exact) */
const throughCorner = (pts: Pt[], l: FoldLine) => pts.some((p) => l.d[0] * (2 * p[1] - l.a[1]) - l.d[1] * (2 * p[0] - l.a[0]) === 0);
/**
 * Why the count is off (C1-19: a rectangle is not 4). Round 2 (E2-32): true
 * for each shape: a rectangle's corner-to-corner folds fail; a rhombus's
 * corner-to-corner folds are the ones that match; other shapes get the
 * general line.
 */
const countSlip = (n: number, pts: Pt[]) => (x: number) => {
  if (x === n) return null;
  if (n === 2 && x === 4 && pts.length === 4) {
    const lines = symmetryLines(pts);
    return lines.every((l) => throughCorner(pts, l)) ? "Only the corner-to-corner folds match. Check the others again." : "The corner-to-corner folds do not match.";
  }
  return x > n ? "Some of those folds do not match. Check each one." : `Try the other folds too: ${foldWays(pts)}.`;
};

/**
 * A shape (or letter) with a dashed line: a line of symmetry? (Yes 60% where
 * it can be; squares get near-miss lines just off the middle, C1-22.) A wrong
 * tap plays the fold (C1-11). Then how many lines in all.
 */
function foldProblem(bucket: SymGroup | "letters"): Problem {
  let pts: Pt[];
  let word = "shape";
  if (bucket === "letters") {
    const k = pick(LETTER_LIST);
    pts = LETTER_SHAPES[k];
    word = `letter ${k}`;
  } else pts = makeSymShape(bucket).pts;
  const lines = symmetryLines(pts);
  const wrong = wrongLine(pts);
  const yes = lines.length > 0 && (!wrong || Math.random() < 0.6);
  const line = yes ? pick(lines) : (wrong as FoldLine);
  const f = foldFrames(pts, line);
  const a = allLinesFrames(pts, { word });
  const n = lines.length;
  return {
    title: "Fold it",
    bucket,
    story: <>Look at the {word} and the dashed line.</>,
    visual: picSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.fold, from: f.at.ask, to: f.at.verdict }, label: `A ${word} with a dashed line`, playOnWrong: true },
      { frames: a.frames, plan: { ask: a.at.ask, hint: a.at.cands, from: a.at.ask, to: a.at.lines }, label: `A ${word}` },
    ]),
    steps: [
      ynStep(
        yes,
        {
          prompt: "Is the dashed line a line of symmetry?",
          hint: "Think about folding on the line. Does each part land on a matching part?",
          showMe: yes ? "The halves match." : "A part sticks out. The halves do not match.",
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.verdict),
          explain: yes ? "Yes! It is a line of symmetry." : "Yes, you are correct! It is not a line of symmetry.",
        },
        yes ? "Watch the fold. Each part lands on a matching part." : "Watch the fold. A part sticks out."
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many <C>lines of symmetry</C> does the {word} have?
          </>
        ),
        hint: `Try ${foldWays(pts)}. Count the folds that match.`,
        showMe: n === 0 ? "No fold matches. 0 lines." : `${n} ${n === 1 ? "fold matches" : "folds match"}.`,
        showMeHoldMs: playMs(a.frames, a.at.ask, a.at.lines),
        explain: `${n}.`,
        answer: n,
        tone: "c",
        diagnose: countSlip(n, pts),
      },
    ],
    wrapUp: (
      <>
        The {word} has {n} <C>{n === 1 ? "line" : "lines"} of symmetry</C>.
      </>
    ),
  };
}

function drawProblem(): Problem {
  const t = newSymDraw();
  const spec = symDrawSpec(t);
  const show = symDrawFrames(t);
  // Round 2 (C2-17): the count's help and Show me use every fold of this shape.
  const all = allLinesFrames(t.pts);
  return {
    title: "Draw it",
    bucket: "draw",
    story: (
      <>
        Draw a <C>line of symmetry</C> for the shape.
      </>
    ),
    visual: (done: number, help?: VisualHelp) => {
      if (help?.showMe && help.step === 0) return <GeoPlay frames={show.frames} from={show.at.ask} to={show.at.drawn} />;
      if (done >= 1 && help?.showMe && help.step === 1) return <GeoPlay frames={all.frames} from={all.at.ask} to={all.at.lines} />;
      if (done >= 1 && help && help.step === 1 && pointing(help, 1)) return still(all.frames, all.at.cands, "The shape and the folds to try");
      if (done >= 2) return still(all.frames, all.at.lines, "The lines of symmetry");
      return null;
    },
    steps: [
      drawPractice(
        {
          prompt: "Tap 2 dots on a line where the halves would match.",
          hint: t.pts.length === 4 ? "Try a line straight down the middle, straight across, or corner to corner." : "Try a line straight down the middle, straight across, or on a slant.",
          showMe: "Here the halves match.",
          showMeHoldMs: playMs(show.frames, show.at.ask, show.at.drawn),
          explain: "Your line is a line of symmetry.",
        },
        spec,
        "a line of symmetry"
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many <C>lines of symmetry</C> does the shape have?
          </>
        ),
        hint: "You found one. Try the other folds too.",
        showMe: `${t.total} ${t.total === 1 ? "fold matches" : "folds match"}.`,
        showMeHoldMs: playMs(all.frames, all.at.ask, all.at.lines),
        explain: `${t.total}.`,
        answer: t.total,
        tone: "c",
        diagnose: countSlip(t.total, t.pts),
      },
    ],
    wrapUp: (
      <>
        The shape has {t.total} <C>{t.total === 1 ? "line" : "lines"} of symmetry</C>.
      </>
    ),
  };
}

function Preview() {
  const f = useMemo(() => foldFrames(ISO, ISO_LINE), []);
  return <div className="lasc-preview">{still(f.frames, f.at.verdict, "A triangle folded on its line of symmetry")}</div>;
}

export const linesOfSymmetry: Unit = {
  id: "linesOfSymmetry",
  title: "Lines of Symmetry",
  goal: "Find the lines of symmetry of a shape: folds where the halves match.",
  standard: "4.G.3",
  keyIdea: (
    <>
      <p>
        A <C>line of symmetry</C> folds a shape into two halves that match exactly.
      </p>
      <p>Through the middle is not enough. Think about folding on the line. Does each part land on a matching part?</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    {
      label: "Fold it",
      make: (b) => foldProblem(b === "many" ? "many" : b === "none" ? "none" : b === "letters" ? "letters" : "one"),
      buckets: ["one", "many", "none", "letters"],
      bucketNames: { one: "Shapes with 1 line", many: "Shapes with 2 or more lines", none: "Shapes with no lines", letters: "Letters" },
    },
    { label: "Draw it", make: () => drawProblem(), buckets: ["draw"] },
  ],
  requiredBuckets: [...U5_BUCKETS],
  test: linesOfSymmetryTest,
};

