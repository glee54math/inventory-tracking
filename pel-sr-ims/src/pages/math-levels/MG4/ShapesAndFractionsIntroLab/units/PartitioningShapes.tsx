import { useState } from "react";
import { ShapePartition, PARTITION_META, type PartitionShape, type SharePattern, type SquareCutStyle } from "../diagrams/ShapePartition";
import { CutMatchPlayer, SmallerPlayer } from "../diagrams/MovingPictures";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Toned } from "../../../shared/components/colorWords";
import { randInt, pick } from "../../../shared/lib/math";
import { choice, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { partitioningShapesTest } from "./PartitioningShapesTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";

const SHAPES: PartitionShape[] = ["circle", "square"];

/** A clearly-unequal split for 2 parts: far enough from 0.5 that the size difference is obvious. */
function skewFraction(): number {
  return randInt(12, 32) / 100;
}
/**
 * 4 parts, not all the same size. Circle wedges [a, b, a, rest] always add to
 * 1 with every part at least 0.1 (anim review C1-26: the old numbers gave a
 * negative or sliver last part 55% of the time, so the circle showed 3 parts).
 * Square: an off-center plus cut [v, h].
 */
function fourUnequal(shape: PartitionShape): number[] {
  if (shape === "circle") {
    const a = randInt(10, 18) / 100;
    const b = randInt(30, 40) / 100;
    return [a, b, a, 1 - 2 * a - b];
  }
  return [randInt(12, 32) / 100, randInt(42, 62) / 100];
}
const showingMe = (help: VisualHelp | undefined, step: number) => !!help && help.step === step && help.showMe;

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================

// Rebuilt 2026-12-02 (Step 8, built while Mr. Lee was away): one question at a
// time (KCheck), 2 of 4 typed on the number pad, follow-up steps on the right,
// "Look here" on the 2nd miss, show it on the 3rd; the two-button pick has a
// twin that keeps the trap and puts its answer on the button tapped wrong.
// The CFU uses circles and pizzas; Explore uses squares.
// Round 1 (anim review): parts are numbered on "show" only (C1-02); follow-up
// choices are said in the prompt (E1-19); "has" not "is cut into" (E1-23);
// "part" everywhere, no "slice" (E1-20); retry reasons are not questions (E1-24).

const LOOK = {
  match: { target: "u3-match", label: "Explore: halves match", say: "Look here. Put one part on the other. Do they match?" },
  notHalves: { target: "u3-not-halves", label: "Explore: not halves", say: "Look here. These parts do not match." },
  cut: { target: "u3-cut", label: "Explore: cut a square", say: "Look here. Count the parts. Look at their size." },
  smaller: { target: "u3-smaller", label: "Explore: a fourth on a half", say: "Look here. Put a fourth on a half." },
};

const partWord = (t: string, tone: "a" | "b" = "a") => <Toned tone={tone}>{t}</Toned>;

function PartitioningCheck({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="This circle has equal parts. How many parts?"
            answer={2}
            tone="a"
            picture={(m) => <ShapePartition shape="circle" pattern="halves-equal" orientation={0} width={150} height={150} numbered={m === "show" || m === "done"} />}
            nudge="Count the parts. Touch each one."
            why={{ 1: "Count each part. There is more than 1.", 4: "Count again. Touch each part." }}
            showText="1, 2. 2 equal parts."
            praise="Yes! 2 equal parts."
            look={LOOK.cut}
            then={[
              {
                prompt: "Is each part a half or a fourth?",
                answer: "half",
                options: [
                  { id: "half", label: "A half" },
                  { id: "fourth", label: "A fourth" },
                ],
                nudge: "2 equal parts are halves.",
                why: { fourth: "Fourths are 4 equal parts. Here there are 2." },
                showText: "2 equal parts are halves. Each part is a half.",
                praise: "Yes! Each part is a half.",
                look: LOOK.match,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="This circle has 2 parts. Are they halves? Yes or no?"
            picture={<ShapePartition shape="circle" pattern="halves-unequal" unequalFractions={[0.22, 0.78]} width={150} height={150} />}
            showPicture={<ShapePartition shape="circle" pattern="halves-unequal" unequalFractions={[0.22, 0.78]} width={150} height={150} ringBig />}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="no"
            why={{ yes: "Not yet. Look at the size of each part." }}
            showText="One part is bigger. They are not the same size. They are not halves."
            praise="Right! They are not the same size. They are not halves."
            look={LOOK.notHalves}
            // Twin: the trap kept (a cut that looks different: across the circle),
            // the answer on the button tapped wrong ("Yes").
            twin={{
              prompt: "This circle has 2 parts. Are they halves? Yes or no?",
              picture: <ShapePartition shape="circle" pattern="halves-equal" orientation={45} width={150} height={150} />,
              showPicture: <ShapePartition shape="circle" pattern="halves-equal" orientation={45} width={150} height={150} numbered />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "yes",
              why: { no: "Look again. Look at how big each part is." },
              showText: "The 2 parts are the same size. They are halves.",
              praise: "Yes! Same size. Halves.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="This square has equal parts. How many parts?"
            answer={4}
            tone="b"
            picture={(m) => <ShapePartition shape="square" pattern="fourths-equal" cutStyle="x" width={150} height={150} numbered={m === "show" || m === "done"} />}
            nudge="Count the parts. Touch each one."
            why={{ 2: "Count again. There are more than 2.", 3: "Count again. Touch each part." }}
            showText="1, 2, 3, 4. 4 equal parts."
            praise="Yes! 4 equal parts."
            look={LOOK.match}
            then={[
              {
                prompt: "Is each part a half or a fourth?",
                answer: "fourth",
                options: [
                  { id: "half", label: "A half" },
                  { id: "fourth", label: "A fourth" },
                ],
                nudge: "4 equal parts are fourths.",
                why: { half: "Halves are 2 equal parts. Here there are 4." },
                showText: "4 equal parts are fourths. Each part is a fourth.",
                praise: "Yes! Each part is a fourth.",
                look: LOOK.smaller,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Two pizzas, the same size. Which part is bigger: a half or a fourth? Or are they the same?"
            picture={
              <div className="control-row" style={{ gap: 16 }}>
                <ShapePartition shape="circle" pattern="halves-equal" width={110} height={110} label="A pizza cut into halves" />
                <ShapePartition shape="circle" pattern="fourths-equal" width={110} height={110} label="A same-size pizza cut into fourths" />
              </div>
            }
            showPicture={
              <div className="control-row" style={{ gap: 16 }}>
                <ShapePartition shape="circle" pattern="halves-equal" width={110} height={110} highlight={0} label="A pizza cut into halves, one half ringed" />
                <ShapePartition shape="circle" pattern="fourths-equal" width={110} height={110} highlight={0} label="A same-size pizza cut into fourths, one fourth ringed" />
              </div>
            }
            options={[
              { id: "half", label: "A half" },
              { id: "fourth", label: "A fourth" },
              { id: "same", label: "The same" },
            ]}
            answer="half"
            why={{ fourth: "One pizza has 4 parts. Look at how big each part is.", same: "Look at one part from each pizza." }}
            showText="One pizza has 4 parts. Its parts are smaller. A half is bigger."
            praise="Yes! A half is bigger. More parts make smaller parts."
            look={LOOK.smaller}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// EXPLORE
// ============================================================================

/**
 * Moving pictures (2026-12-02, built while Mr. Lee was away; side by side):
 * halves that match | a cut that is not in the middle ("Not halves."), and a
 * tab: halves vs fourths of same squares ("More parts make smaller parts.").
 */
function WatchCuts() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Halves?"
      examples={[
        {
          id: "match",
          label: "Halves",
          spot: LOOK.cut.target,
          lookFrom: 1,
          moreSpots: [{ spot: LOOK.match.target, lookFrom: 3 }],
          say: "Cut the square down the middle. Put one part on the other. They match. They are halves. Each part is half of the square. 2 halves make the whole square.",
          render: (p) => <CutMatchPlayer equal {...p} />,
        },
        {
          id: "not",
          label: "Not halves",
          spot: LOOK.notHalves.target,
          lookFrom: 3,
          say: "Cut it. Not in the middle. The parts do not match. They are not halves.",
          render: (p) => <CutMatchPlayer equal={false} {...p} />,
        },
        {
          id: "smaller",
          label: "More parts",
          spot: LOOK.smaller.target,
          lookFrom: 6,
          say: "Two squares, the same size. Halves and fourths. 4 fourths make the whole square. We also say 4 quarters. A fourth is smaller than a half. 2 fourths cover a half. More parts make smaller parts.",
          render: (p) => <SmallerPlayer {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [shape, setShape] = useState<PartitionShape>("circle");
  // Starts on "4 parts, not the same": it answers no Check question (anim review C1-31).
  const [pieceCount, setPieceCount] = useState<"2" | "4">("4");
  const [equal, setEqual] = useState<"equal" | "unequal">("unequal");
  const [cutStyle, setCutStyle] = useState<SquareCutStyle>("plus");
  const [skew, setSkew] = useState(0.3);

  const pattern: SharePattern = pieceCount === "2" ? (equal === "equal" ? "halves-equal" : "halves-unequal") : equal === "equal" ? "fourths-equal" : "fourths-unequal";
  const meta = PARTITION_META[pattern];
  const unequalFractions =
    equal === "unequal"
      ? shape === "circle"
        ? pieceCount === "2"
          ? [skew, 1 - skew]
          : [skew / 2, (1 - skew) / 2, skew / 2, (1 - skew) / 2]
        : pieceCount === "2"
          ? [skew]
          : [skew, 1 - skew]
      : undefined;
  const name = meta.pieceCount === 2 ? "halves" : "fourths";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCuts />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented label="Shape" value={shape} onChange={setShape} options={SHAPES.map((s) => ({ id: s, label: s === "circle" ? "Circle" : "Square" }))} />
        {!introActive && (
          <button
            type="button"
            className="btn ghost"
            style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined}
            onClick={() => setShowCheck((v) => !v)}
          >
            Check for Understanding
          </button>
        )}
      </div>
      <div className="control-row" data-readaloud-part>
        <Segmented label="Parts" value={pieceCount} onChange={setPieceCount} options={[{ id: "2", label: "2" }, { id: "4", label: "4" }]} />
        <Segmented label="Same size?" value={equal} onChange={setEqual} options={[{ id: "equal", label: "Same size" }, { id: "unequal", label: "Not the same" }]} />
      </div>
      {shape === "square" && pieceCount === "4" && equal === "equal" && (
        <Segmented label="Cut" value={cutStyle} onChange={setCutStyle} options={[{ id: "plus", label: "4 small squares" }, { id: "x", label: "4 triangles" }]} />
      )}
      {equal === "unequal" && (
        <div className="control-row" data-readaloud-part>
          <Stepper label="Move the cut" value={Math.round(skew * 100)} min={10} max={40} step={5} onChange={(v) => setSkew(v / 100)} tone="b" />
        </div>
      )}
      <ShapePartition shape={shape} pattern={pattern} cutStyle={cutStyle} unequalFractions={unequalFractions} width={160} height={160} />
      <ReadAloud as="p" className="muted small">
        {meta.equal ? (
          <>
            {meta.pieceCount} equal {partWord("parts")}. They are {name}. Each part is {meta.pieceCount === 2 ? "half" : "a fourth"} of the {shape}.
          </>
        ) : (
          <>
            {meta.pieceCount} {partWord("parts")}. They are not all the same size. They are not {name}.
          </>
        )}
      </ReadAloud>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <PartitioningCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE — one ProblemType per bucket (grade-1 English, 2026-12-02)
// Round 1 (anim review C1-27, C1-02, C1-33): the parts are numbered on "Show
// me" only; the "same size?" kinds start with a typed count (the count is the
// trap); a same-size problem counts for the equal kind's star; the compare
// kind asks bigger OR smaller, then a typed "how many fourths cover a half?".
// ============================================================================

function equalProblem(four: boolean): Problem {
  const shape = pick(SHAPES);
  const pattern: SharePattern = four ? "fourths-equal" : "halves-equal";
  const cutStyle: SquareCutStyle = pick(["plus", "x"]);
  const orientation = shape === "square" ? (four ? undefined : pick(["v", "h", "diag"] as const)) : pick([-90, 0, 45]);
  const n = four ? 4 : 2;
  const name = four ? "a fourth" : "a half";
  const plural = four ? "fourths" : "halves";
  return {
    title: "Look at the parts",
    bucket: four ? "fourths-equal" : "halves-equal",
    story: `This ${shape} has equal parts.`,
    visual: (done, help) => (
      <ShapePartition shape={shape} pattern={pattern} cutStyle={cutStyle} orientation={orientation} width={140} height={140} numbered={showingMe(help, 0) || done >= 1} />
    ),
    steps: [
      {
        kind: "number",
        prompt: "How many equal parts?",
        hint: "Count the parts. Touch each one.",
        showMe: `Count: ${Array.from({ length: n }, (_, k) => k + 1).join(", ")}. ${n} equal parts.`,
        explain: `${n} equal parts.`,
        answer: n,
      },
      choice(
        {
          prompt: "Is each part a half or a fourth?",
          hint: four ? "4 equal parts are fourths." : "2 equal parts are halves.",
          explain: `${n} equal parts. Each part is ${name}. ${n} ${plural} make the whole ${shape}.${four ? " We also say 4 quarters." : ""}`,
        },
        four ? "A fourth" : "A half",
        [four ? "A half" : "A fourth"]
      ),
    ],
    wrapUp: `${n} equal parts. Each part is ${name}. ${n} ${plural} make the whole ${shape}.`,
  };
}

function unequalProblem(four: boolean): Problem {
  const shape = pick(SHAPES);
  // 1 time in 3 the parts ARE the same size, so "No" is not always the answer (MG3 lesson C2-04).
  const same = Math.random() < 1 / 3;
  const pattern: SharePattern = four ? (same ? "fourths-equal" : "fourths-unequal") : same ? "halves-equal" : "halves-unequal";
  const a = skewFraction();
  const fractions = four ? fourUnequal(shape) : shape === "circle" ? [a, 1 - a] : [a];
  const n = four ? 4 : 2;
  const name = four ? "fourths" : "halves";
  const Name = name[0].toUpperCase() + name.slice(1);
  return {
    // Title and story never say the count the typed step asks for (anim review round 2, C2-36 / E2-38).
    title: "Same size?",
    // A same-size problem counts for the equal kind's star, so the "not halves" star needs a real unequal one (C1-33).
    bucket: same ? (four ? "fourths-equal" : "halves-equal") : four ? "fourths-unequal" : "halves-unequal",
    story: `Look at this ${shape}.`,
    visual: (_done, help) =>
      same ? (
        <ShapePartition shape={shape} pattern={pattern} width={140} height={140} numbered={showingMe(help, 0)} />
      ) : (
        <ShapePartition shape={shape} pattern={pattern} unequalFractions={fractions} width={140} height={140} numbered={showingMe(help, 0)} ringBig={pointing(help, 1)} />
      ),
    steps: [
      {
        kind: "number",
        prompt: "How many parts?",
        hint: "Count the parts. Touch each one.",
        showMe: `Count: ${Array.from({ length: n }, (_, k) => k + 1).join(", ")}. ${n} parts.`,
        explain: `${n} parts.`,
        answer: n,
      },
      choice(
        {
          prompt: `Are they ${name}?`,
          hint: "Look at how big each part is.",
          showMe: same ? `The parts are the same size. They are ${name}.` : "Some parts are bigger. They are not all the same size.",
          explain: same ? `Yes. ${n} equal parts are ${name}.` : `No. ${Name} are the same size. These are not.`,
        },
        // C3-50: the same two buttons in both cases (labels name, never give a reason).
        same ? `Yes. They are ${name}.` : `No. They are not ${name}.`,
        [same ? `No. They are not ${name}.` : `Yes. They are ${name}.`]
      ),
    ],
    wrapUp: same ? `${n} equal parts. They are ${name}.` : `They are not ${name}. The parts are not all the same size.`,
  };
}

function compareHalvesFourthsProblem(): Problem {
  const shape = pick(SHAPES);
  // The two pictures switch sides, so "the left one" is never the answer by habit.
  const halvesLeft = Math.random() < 0.5;
  // Bigger or smaller, half and half, so the answer is not always "A half" (C1-27).
  const askBigger = Math.random() < 0.5;
  const whole = pick(["cover", "halves", "fourths"] as const);
  // Show me on "How many fourths cover a half?" rings the 2 fourths on the same half as the
  // ringed half (C2-46): left half + top-left/bottom-left fourths (square), right half + the
  // two right wedges (circle).
  const coverFourths = shape === "circle" ? [0, 1] : [0, 3];
  const pair = (help?: boolean, cover?: boolean) => {
    const halves = (
      <div style={{ textAlign: "center" }} key="h">
        <ShapePartition shape={shape} pattern="halves-equal" width={120} height={120} highlight={help || cover ? 0 : undefined} />
        <ReadAloud as="p" className="muted small">
          {partWord("Halves")}
        </ReadAloud>
      </div>
    );
    const fourths = (
      <div style={{ textAlign: "center" }} key="f">
        <ShapePartition shape={shape} pattern="fourths-equal" width={120} height={120} highlight={help && !cover ? 0 : undefined} highlights={cover ? coverFourths : undefined} />
        <ReadAloud as="p" className="muted small">
          {partWord("Fourths", "b")}
        </ReadAloud>
      </div>
    );
    return (
      <div className="control-row" style={{ gap: 20 }} data-readaloud-part>
        {halvesLeft ? [halves, fourths] : [fourths, halves]}
      </div>
    );
  };
  return {
    title: "Halves and fourths",
    bucket: "compare-halves-fourths",
    story: `Two ${shape}s, the same size. One has halves. One has fourths.`,
    visual: (_done, help) => pair(pointing(help, 0) || pointing(help, 1), whole === "cover" && showingMe(help, 1)),
    steps: [
      choice(
        {
          prompt: askBigger ? "Which part is bigger?" : "Which part is smaller?",
          hint: "Look at one part from each.",
          showMe: askBigger ? "Look at the parts with a ring. The half is bigger." : "Look at the parts with a ring. The fourth is smaller.",
          explain: askBigger ? "A half is bigger than a fourth." : "A fourth is smaller than a half.",
        },
        askBigger ? "A half" : "A fourth",
        [askBigger ? "A fourth" : "A half", "The same"]
      ),
      // Typed, and the answer changes: 2 fourths cover a half, 2 halves or 4 fourths make the whole (1.G.3 "the whole").
      {
        kind: "number",
        prompt: whole === "cover" ? "How many fourths cover a half?" : whole === "halves" ? `How many halves make the whole ${shape}?` : `How many fourths make the whole ${shape}?`,
        hint: whole === "cover" ? "Put a fourth on the half. Then put another fourth on it." : "Count the parts of the whole shape.",
        showMe: whole === "cover" ? "1 fourth covers part of the half. 2 fourths cover all of it." : whole === "halves" ? "Count the halves: 1, 2." : "Count the fourths: 1, 2, 3, 4.",
        explain: whole === "cover" ? "2 fourths cover a half." : whole === "halves" ? `2 halves make the whole ${shape}.` : `4 fourths make the whole ${shape}.`,
        answer: whole === "fourths" ? 4 : 2,
      },
    ],
    wrapUp: "A fourth is smaller than a half. More parts make smaller parts.",
  };
}

/** Static snapshot for the cover page's preview carousel. */
function Preview() {
  return <ShapePartition shape="circle" pattern="fourths-equal" width={130} height={130} />;
}

export const partitioningShapes: Unit = {
  id: "partitioningShapes",
  title: "Halves and Fourths",
  goal: "Cut shapes into 2 or 4 equal parts. Name them halves and fourths.",
  standard: "1.G.3",
  keyIdea: (
    <>
      <p>Halves are 2 equal parts. Fourths are 4 equal parts. The parts must be the same size.</p>
      <p>2 halves make the whole shape. 4 fourths make the whole shape. We also say 4 quarters.</p>
      <p>More parts make smaller parts. A fourth is smaller than a half. 2 fourths cover a half.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    // Round 1 (anim review C1-27): each kind makes halves OR fourths, so the count and the name are not always
    // the same; the star goes to the bucket the picture shows.
    { label: "Equal parts", make: (b) => equalProblem(b === "fourths-equal" ? true : b === "halves-equal" ? false : Math.random() < 0.5), buckets: ["halves-equal", "fourths-equal"] },
    { label: "Same size?", make: (b) => unequalProblem(b === "fourths-unequal" ? true : b === "halves-unequal" ? false : Math.random() < 0.5), buckets: ["halves-unequal", "fourths-unequal"] },
    { label: "Halves and fourths", make: compareHalvesFourthsProblem, buckets: ["compare-halves-fourths"] },
  ],
  requiredBuckets: ["halves-equal", "halves-unequal", "fourths-equal", "fourths-unequal", "compare-halves-fourths"],
  test: partitioningShapesTest,
};
