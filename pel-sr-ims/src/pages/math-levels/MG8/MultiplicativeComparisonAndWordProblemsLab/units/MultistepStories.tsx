import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck } from "../../../shared/components/KCheck";
import { BoardCheck, LinesBoard } from "../../../shared/components/StepLines";
import { BoardSlot } from "../../../shared/components/boardSlot";
import { pick } from "../../../shared/lib/math";
import { customStep, type BoardCellFn, type BoardView, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { aboutFrames, boxesFrames, packsFrames, restShareFrames, shareChangeFrames, threeStepFrames } from "../diagrams/mcScenes";
import { CHECKER, ComparePick, YN, checkPic, hold, num, planVisual, specChecks, specLines, specSteps, yesNo, type LineSpec, type Way, NAMES } from "../mcKit";
import { drawAbout, drawBoxes, drawMultFirst, drawShareFirst, drawTakeShare, drawThree, ten } from "../mcLogic";
import { O, Rd, V } from "../mcWords";
import { multistepTest } from "./MultistepStoriesTest";
import { multFirstStory, addFirstStory, threeStory, boxStory, aboutStory, type MultiStory } from "../msStories";

// ============================================================================
// Unit 3: Multistep Word Problems (4.OA.3). Rebuilt 2026-12-12 (Mr. Lee: 7B
// two lines, no ( ), never "parentheses"; 8A Compare ways required; 9A
// written steps checked line by line; 10A about right inside this unit; note
// u3: a turned × is wrong, an addition either way is right, the boxes' brackets
// fill in step by step). Watch: Mia 6 packs of 22, gives away 31; Pat's 163.
// ============================================================================

export const UNIT_ID = "multistepStories";

export const LOOK = {
  one: { target: "u3-one", label: "Explore: One equation", say: "Look here. One equation for the whole story. Multiply first, then take away." },
  steps: { target: "u3-steps", label: "Explore: One equation", say: "Look here. Do the steps in the story's order." },
  about: { target: "u3-about", label: "Explore: Is it about right?", say: "Look here. Round the 2-digit numbers to the nearest ten. Then estimate." },
  far: { target: "u3-far", label: "Explore: Is it about right?", say: "Look here. Pat's 163 is far from 90. It is not about right." },
  boxes: { target: "u3-boxes", label: "Explore: Add first or multiply first?", say: "Look here. One box first: add. Then multiply by the number of boxes." },
  three: { target: "u3-three", label: "Explore: Three steps", say: "Look here. Find each kind. Then add them." },
};

const exPacks = packsFrames(6, 22, "−", 31, "s", "stickers");
const exAbout = aboutFrames({
  roundCap: (
    <>
      Is 101 about right? Round 22 and 31 to the nearest ten. <O>22</O> is about <O>20</O>. <Rd>31</Rd> is about <Rd>30</Rd>.
    </>
  ),
  roundWork: <>22 is about 20. 31 is about 30.</>,
  estCap: (
    <>
      6 × 20 − 30 = <V>90</V>. The answer is about <V>90</V>.
    </>
  ),
  est: 90,
  ours: 101,
  exact: 101,
  claim: { who: CHECKER.u3, value: 163, why: <>He added the 31.</> },
});
const exBoxes = boxesFrames(4, 12, 9, "pencils", "pens", "n");
const exThree = threeStepFrames(3, 12, 2, 15, "pencils", "erasers", "k");

// ============================================================================
// CHECK FOR UNDERSTANDING (plan Unit 3)
// ============================================================================

// Round 1, E1-18: sign reasons are sentences.
const multWhy = (e: string, g: string) => (e === "×" ? "Equal groups: multiply." : e === "+" ? (g === "×" ? "Add the 9 more. Do not multiply." : "Leo finds more. Add.") : null);

function Check({ onComplete }: { onComplete?: () => void }) {
  // Round 1, L5 (E1-16): letters only n, k, p, w, s, h.
  const leo = packsFrames(5, 14, "+", 9, "n", "marbles");
  const ana = restShareFrames(96, 16, 8, "s");
  const trip = aboutFrames({ roundCap: <>Round 18 and 12 to the nearest ten. 18 is about 20. 12 is about 10.</>, roundWork: <>18 is about 20. 12 is about 10.</>, estCap: <>4 × 20 + 10 = 90.</>, est: 90, ours: null, exact: 84, claim: { who: CHECKER.u3, value: 84 } });
  const kai = aboutFrames({ roundCap: <>Round 21 and 32 to the nearest ten. 21 is about 20. 32 is about 30.</>, roundWork: <>21 is about 20. 32 is about 30.</>, estCap: <>7 × 20 − 30 = 110.</>, est: 110, ours: null, exact: 115, claim: { who: CHECKER.u3, value: 179 } });
  const kaiPacks = packsFrames(7, 21, "−", 32, "n", "crayons");
  const q1: LineSpec[] = [
    { label: "Equation.", toks: [5, "×", 14, "+", 9, "=", "n"], signs: "tap", hint: "5 bags of 14: 5 × 14. Then 9 more.", show: "", signWhy: multWhy, turned: "Same total. Write the number of bags first." },
    { label: "Step 1.", toks: [5, "×", 14, "=", 70], signs: "wait", hint: "Multiply first: 5 × 14.", show: "", turned: "Same total. Write the number of bags first." },
    { label: "Step 2.", toks: [70, "+", 9, "=", 79], signs: "wait", hint: "Add the 9 more to 70.", show: "" },
    { label: "Answer.", toks: ["n", "=", 79], signs: "tap", hint: "n is the answer to Step 2.", show: "", tone: "c" },
  ];
  const q2: LineSpec[] = [
    { label: "Step 1.", toks: [96, "−", 16, "=", 80], signs: "tap", hint: "Rosa keeps 16 first. Take them away from 96.", show: "", signWhy: (e) => (e === "−" ? "Rosa keeps 16 out. Take away." : null) },
    { label: "Step 2.", toks: [80, "÷", 8, "=", "s"], signs: "tap", hint: "Share the rest equally into 8 bags.", show: "", signWhy: (e) => (e === "÷" ? "Shared equally: divide." : null) },
    { label: "Answer.", toks: ["s", "=", 10], signs: "tap", hint: "What times 8 is 80?", show: "", tone: "c" },
  ];
  const est3: LineSpec[] = [{ label: "Estimate:", toks: [{ given: 4 }, "×", 20, "+", 10, "=", 90], signs: "print", hint: "18 is about 20. 12 is about 10. Then 4 × 20 + 10.", show: "" }];
  const est4: LineSpec[] = [{ label: "Estimate:", toks: [{ given: 7 }, "×", 20, "−", 30, "=", 110], signs: "print", hint: "21 is about 20. 32 is about 30. Then 7 × 20 − 30.", show: "" }];
  const board = (specs: LineSpec[], id: string, wait: boolean) => (cell: BoardCellFn, view: BoardView) => (
    <LinesBoard lines={specLines(specs, id, !wait || view.step > 0 || view.finished)} cell={cell} now={view.finished ? specs.length : view.step} />
  );
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <BoardCheck
            n={1}
            prompt="Leo has 5 bags of 14 marbles. Leo finds 9 more marbles. How many marbles does Leo have now? Call it n."
            board={board(q1, "q1", true)}
            steps={specChecks(q1, "q1", LOOK.one, [undefined, "Right! 5 × 14 = 70.", "Right! 70 + 9 = 79.", "Yes! n = 79. Leo has 79 marbles."])}
            picture={(i, mode) => checkPic(leo.frames, [{ ask: leo.at.packs, hint: leo.at.change, from: leo.at.packs, to: leo.at.eq }, { ask: leo.at.eq, from: leo.at.total, to: leo.at.total }, { ask: leo.at.total, from: leo.at.end, to: leo.at.end }, { ask: leo.at.end, from: leo.at.end, to: leo.at.end }][i], { label: "5 bags of 14, and 9 more" })(mode)}
            onComplete={done}
          />
        ),
        (done) => (
          <BoardCheck
            n={2}
            prompt="Rosa has 96 stickers. Rosa keeps 16. Rosa shares the rest equally into 8 bags. How many stickers are in each bag? Call it s."
            board={board(q2, "q2", false)}
            steps={specChecks(q2, "q2", LOOK.steps, ["Right! 96 − 16 = 80.", "Right! 80 ÷ 8 = s.", "Yes! s = 10. Each bag gets 10."])}
            picture={(i, mode) => checkPic(ana.frames, [{ ask: ana.at.start, from: ana.at.take, to: ana.at.rest }, { ask: ana.at.rest, from: ana.at.cut, to: ana.at.cut }, { ask: ana.at.cut, from: ana.at.end, to: ana.at.end }][i], { label: "96, keep 16, share the rest" })(mode)}
            onComplete={done}
          />
        ),
        (done) => (
          <BoardCheck
            n={3}
            prompt={`4 kids go on a trip. The trip costs $18 for each kid. They also pay $12 for the bus. ${CHECKER.u3} says the total is $84. First, estimate. Round 18 and 12 to the nearest ten.`}
            board={board(est3, "q3", false)}
            steps={specChecks(est3, "q3", LOOK.about, ["Right! The total is about $90."])}
            picture={(_i, mode) => checkPic(trip.frames, { ask: trip.at.round, from: trip.at.round, to: trip.at.est }, { label: "A number line to 150" })(mode)}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={`${CHECKER.u3} says the total is $84. Is $84 about right?`}
            picture={checkPic(trip.frames, { ask: trip.at.est, from: trip.at.band, to: trip.at.claim }, { label: "84 and 90 on a number line" })}
            showPicture={checkPic(trip.frames, { ask: trip.at.est, from: trip.at.band, to: trip.at.claim })("show")}
            options={YN}
            answer="yes"
            why={{ no: "84 is close to 90. Look at the number line." }}
            showText="Watch: 84 is close to 90. It is about right."
            praise="Yes! 84 is close to 90."
            look={LOOK.about}
            then={[
              {
                // Round 2, C2-03: asked in story words; the computation is only in the help after a miss.
                prompt: "Now check. How many dollars do the 4 kids pay, without the bus?",
                answer: 72,
                tone: "c",
                nudge: "4 kids pay $18 each: 4 × 18 = 4 × 10 + 4 × 8.",
                why: { 22: "Multiply. Do not add.", 84: "That is the total with the bus. Leave out the bus." },
                showText: "Watch: 4 × 18 = 72. Then 72 + 12 = 84.",
                praise: "Yes! 72. And 72 + 12 = 84, so Pat is right.",
                look: LOOK.steps,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <BoardCheck
            n={5}
            prompt={`Kai has 7 boxes of 21 crayons. Kai gives away 32. ${CHECKER.u3} says Kai has 179 left. First, estimate. Round 21 and 32 to the nearest ten.`}
            board={board(est4, "q5", false)}
            steps={specChecks(est4, "q5", LOOK.about, ["Right! About 110 are left."])}
            picture={(_i, mode) => checkPic(kai.frames, { ask: kai.at.round, from: kai.at.round, to: kai.at.est }, { label: "A number line to 200" })(mode)}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={6}
            prompt={`${CHECKER.u3} says Kai has 179 left. Is 179 about right?`}
            picture={checkPic(kai.frames, { ask: kai.at.est, from: kai.at.band, to: kai.at.claim }, { label: "179 and 110 on a number line" })}
            showPicture={checkPic(kai.frames, { ask: kai.at.est, from: kai.at.band, to: kai.at.claim })("show")}
            options={YN}
            answer="no"
            why={{ yes: "179 is far from 110." }}
            showText="Watch: 179 is far from 110. It is not about right."
            praise="Right! 179 is far from 110."
            look={LOOK.far}
            then={[
              {
                prompt: "Kai has n crayons left. n = ☐",
                answer: 115,
                tone: "c",
                picture: checkPic(kaiPacks.frames, { ask: kaiPacks.at.packs, hint: kaiPacks.at.change, from: kaiPacks.at.packs, to: kaiPacks.at.end }, { label: "7 boxes of 21, give away 32" }),
                nudge: "7 × 21 − 32 = n. Multiply first. Then take away.",
                why: { 179: "That is Pat's answer. Take away the 32. Do not add it.", 147: "That is 7 × 21. Now take away 32." },
                showText: "Watch: 7 × 21 = 147. 147 − 32 = 115.",
                praise: "Yes! n = 115. That is close to 110.",
                look: LOOK.one,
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
// EXPLORE
// ============================================================================

function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="One equation, and is it about right?"
      examples={[
        { id: "one", label: "6 packs of 22, give away 31", spot: LOOK.one.target, lookFrom: exPacks.at.eq, frames: exPacks.frames, moreSpots: [{ spot: LOOK.steps.target, lookFrom: exPacks.at.total }] },
        { id: "about", label: "Is it about right?", spot: LOOK.about.target, lookFrom: exAbout.at.round, frames: exAbout.frames, moreSpots: [{ spot: LOOK.far.target, lookFrom: exAbout.at.claim }] },
        { id: "boxes", label: "Add first or multiply first?", spot: LOOK.boxes.target, lookFrom: exBoxes.at.oneBox, frames: exBoxes.frames },
        { id: "three", label: "Three steps", spot: LOOK.three.target, lookFrom: exThree.at.first, frames: exThree.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <Check onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE (5 buckets)
// ============================================================================

export const U3_BUCKETS = ["multFirst", "addFirst", "threeSteps", "compareWays", "aboutRight"] as const;

/** A written-steps Problem from a story (board of lines; the Step lines' signs wait for the Equation line when it has one). */
function linesProblem(st: MultiStory, bucket: string, title: string, frames: Parameters<typeof planVisual>[0], plan: PicPlan[]): Problem {
  const steps: Step[] = specSteps(st.lines, "p");
  const hasEq = st.lines[0].label.startsWith("Equation");
  hold(steps, frames, plan);
  return {
    title,
    bucket,
    story: st.text,
    steps,
    board: (cell, view) => <LinesBoard lines={specLines(st.lines, "p", !hasEq || view.step > 0 || view.finished)} cell={cell} now={view.finished ? st.lines.length : view.step} />,
    visual: planVisual(frames, plan, { words: true, label: st.label }),
    wrapUp: st.wrap,
  };
}

function multFirstProblem(): Problem {
  const share = Math.random() < 0.35;
  const minus = Math.random() < 0.5;
  if (share) {
    const { T, k, c } = drawShareFirst(minus);
    const st = multFirstStory({ kind: "share", T, k, c, minus, who: pick(NAMES) });
    const { frames, at } = shareChangeFrames(T, k, minus ? "−" : "+", c, st.letter);
    // Round 1, C1-01: no ask frame or Show me prints the next box's number (the share comes after the equation).
    return linesProblem(st, "multFirst", "One equation", frames, [
      { ask: at.start, from: at.cut, to: at.change },
      { ask: at.change, from: at.solve, to: at.solve },
      { ask: at.solve, from: at.end, to: at.end },
      // Round 2, C2-16: the Answer line's Show me plays the share, then the answer (not one still frame).
      { ask: at.end, from: at.solve, to: at.end },
    ]);
  }
  const { k, e, c } = drawMultFirst(minus);
  const st = multFirstStory({ kind: "groups", k, e, c, minus, who: pick(NAMES) });
  const { frames, at } = packsFrames(k, e, minus ? "−" : "+", c, st.letter, st.noun);
  // Round 3, C3-02: the Equation line is asked on the blocks (k blocks of e, no total, no
  // sign); after a miss the picture draws the change, so Look here never rings an empty box.
  return linesProblem(st, "multFirst", "One equation", frames, [
    { ask: at.packs, hint: at.change, from: at.packs, to: at.eq },
    { ask: at.eq, from: at.total, to: at.total },
    { ask: at.total, from: at.end, to: at.end },
    // Round 2, C2-16: the Answer line's Show me plays the product, then the answer.
    { ask: at.end, from: at.total, to: at.end },
  ]);
}

function addFirstProblem(): Problem {
  const r = Math.random();
  if (r < 0.4) {
    const { k, a, b } = drawBoxes();
    const st = addFirstStory({ kind: "boxes", k, a, b, who: pick(NAMES) });
    const { frames, at } = boxesFrames(k, a, b, st.kindA, st.kindB, st.letter);
    // Round 1, C1-01: the Answer line's ask frame has the equation, not the total.
    return linesProblem(st, "addFirst", "Add first", frames, [
      { ask: at.start, from: at.oneBox, to: at.oneBox },
      { ask: at.brackets, from: at.boxEq, to: at.boxEq },
      { ask: at.boxEq, from: at.allBoxes, to: at.allBoxes },
    ]);
  }
  const { T, c, k } = drawTakeShare();
  const st = addFirstStory({ kind: "takeShare", T, c, k, who: pick(NAMES) });
  const { frames, at } = restShareFrames(T, c, k, st.letter);
  return linesProblem(st, "addFirst", "Take away first", frames, [
    { ask: at.start, from: at.take, to: at.rest },
    { ask: at.rest, from: at.cut, to: at.cut },
    { ask: at.cut, from: at.end, to: at.end },
  ]);
}

function threeStepsProblem(): Problem {
  const d = drawThree();
  const st = threeStory({ ...d, who: pick(NAMES) });
  const { frames, at } = threeStepFrames(d.k1, d.e1, d.k2, d.e2, st.kindA, st.kindB, st.letter);
  // Round 1, C1-01: the Answer line's ask frame has Step 3's equation, not the sum.
  return linesProblem(st, "threeSteps", "Three steps", frames, [
    { ask: at.start, from: at.first, to: at.first },
    { ask: at.first, from: at.second, to: at.second },
    { ask: at.second, from: at.eq3, to: at.eq3 },
    { ask: at.eq3, from: at.sum, to: at.sum },
  ]);
}

/**
 * Compare ways (8A): Way 1 one box first, Way 2 each kind first, both graded;
 * then the pick and a true reason (never graded). Note u3: the picture's
 * brackets fill in step by step (box 1 after its sum; the other boxes' numbers
 * only once "k × (sum) = total" is right).
 */
function compareWaysProblem(): Problem {
  const { k, a, b } = drawBoxes();
  const st = boxStory({ k, a, b, who: pick(NAMES) });
  const t = a + b;
  const w1: LineSpec[] = [
    { label: "Step 1.", toks: [a, "+", b, "=", t], signs: "tap", hint: `One box first: ${a} ${st.kindA} and ${b} ${st.kindB}.`, show: `${a} + ${b} = ${t}.`, signWhy: (e) => (e === "+" ? "One box: add the two kinds." : null) },
    { label: "Step 2.", toks: [k, "×", t, "=", k * t], signs: "tap", hint: `${k} boxes of ${t}. Write the number of boxes first.`, show: `${k} × ${t} = ${k * t}.`, signWhy: (e) => (e === "×" ? `${k} equal boxes: multiply.` : null), turned: "Same total. Write the number of boxes first." },
  ];
  const w2: LineSpec[] = [
    { label: "Step 1.", toks: [k, "×", a, "=", k * a], signs: "tap", hint: `All the ${st.kindA}: ${k} boxes of ${a}.`, show: `${k} × ${a} = ${k * a}.`, turned: "Same total. Write the number of boxes first." },
    { label: "Step 2.", toks: [k, "×", b, "=", k * b], signs: "tap", hint: `All the ${st.kindB}: ${k} boxes of ${b}.`, show: `${k} × ${b} = ${k * b}.`, turned: "Same total. Write the number of boxes first." },
    { label: "Step 3.", toks: [k * a, "+", k * b, "=", k * t], signs: "tap", hint: `Add the ${st.kindA} and the ${st.kindB}.`, show: `${k * a} + ${k * b} = ${k * t}.` },
  ];
  const ways: [Way, Way] = [
    {
      name: "One box first",
      phrase: "one box first",
      reasons: [
        { text: "It has only 2 steps.", ok: true },
        { text: "It adds small numbers first.", ok: true },
        { text: "It does not multiply.", ok: false },
      ],
    },
    {
      name: "Each kind first",
      phrase: "each kind first",
      reasons: [
        { text: `It tells how many ${st.kindA} there are.`, ok: true },
        { text: "It has only 2 steps.", ok: false },
        { text: `It tells how many ${st.kindB} there are.`, ok: true },
      ],
    },
  ];
  const s1 = specSteps(w1, "w1");
  const s2 = specSteps(w2, "w2");
  const pickStep = customStep({ prompt: "Compare the two ways.", hint: "", explain: "Both ways give the same answer." }, (onDone) => <ComparePick ways={ways} onDone={() => onDone()} />, "You picked a way.");
  pickStep.noHint = true;
  const steps: Step[] = [...s1, ...s2, pickStep];
  const { frames, at } = boxesFrames(k, a, b, st.kindA, st.kindB, "n");
  // Note u3 / round 1, C1-13: once Way 1's equation and answer are right, every
  // bracket shows its number. Round 2, C2-02: Way 2 starts on `boxSums` (each
  // box's sum, with Way 1's total hidden); the total shows again in `both`.
  const plan: PicPlan[] = [
    { ask: at.start, from: at.oneBox, to: at.oneBox },
    { ask: at.brackets, from: at.boxEq, to: at.allBoxes },
    { ask: at.boxSums, from: at.kindA, to: at.kindA },
    { ask: at.kindA, from: at.kindB, to: at.kindB },
    { ask: at.kindB, from: at.both, to: at.both },
    { ask: at.both, from: at.both, to: at.both },
  ];
  hold(steps, frames, plan);
  const B1 = s1.length;
  return {
    title: "Compare ways",
    bucket: "compareWays",
    story: `${st.text} Do it both ways. Way 1: one box first. Way 2: each kind first.`,
    steps,
    board: (cell, view) => {
      const inSecond = !view.finished && view.step >= B1 && view.step < B1 + s2.length;
      // While Way 2 is worked, Way 1's numbers show ✓ (so Way 2 can't be copied); both show again for the pick.
      const c1 = (id: string) => (inSecond ? <span className="board-cell filled" style={{ width: "3.4em" }} aria-label="done">✓</span> : cell(id));
      return (
        <div className="mc-compare-board">
          <p className="mc-compare-name">Way 1: one box first</p>
          <LinesBoard lines={specLines(w1, "w1", true)} cell={c1} now={view.finished || view.step >= B1 ? w1.length : view.step} />
          <p className="mc-compare-name">Way 2: each kind first</p>
          <LinesBoard lines={specLines(w2, "w2", true)} cell={cell} now={view.finished || view.step >= B1 + w2.length ? w2.length : view.step < B1 ? -1 : view.step - B1} />
          {!view.finished && view.step >= B1 + w2.length && <BoardSlot />}
        </div>
      );
    },
    visual: planVisual(frames, plan, { label: `${k} boxes of ${a} ${st.kindA} and ${b} ${st.kindB}` }),
    wrapUp: `${k} × ${t} = ${k * t}. ${k * a} + ${k * b} = ${k * t}. Both ways give ${k * t}.`,
  };
}

/** Is it about right? (10A): the estimate line, Yes / No (half each), then Step 1 (right) or the real answer (wrong). */
function aboutRightProblem(): Problem {
  const right = Math.random() < 0.5;
  const d = drawAbout(right);
  const st = aboutStory(d, pick(NAMES));
  const est: LineSpec[] = [{ label: "Estimate:", toks: [{ given: d.k }, "×", ten(d.e), d.op, ten(d.c), "=", d.est], signs: "print", hint: `${d.e} is about ${ten(d.e)}. ${d.c} is about ${ten(d.c)}. Then ${d.k} × ${ten(d.e)} ${d.op} ${ten(d.c)}.`, show: `${d.k} × ${ten(d.e)} ${d.op} ${ten(d.c)} = ${d.est}.` }];
  const [estStep] = specSteps(est, "a");
  estStep.prompt = `Round ${d.e} and ${d.c} to the nearest ten. Estimate.`;
  estStep.diagnose = (v) => (v[0] === d.e || v[1] === d.c ? "Round it to the nearest ten." : null);
  const { frames, at } = aboutFrames({
    roundCap: (
      <>
        Round {d.e} and {d.c} to the nearest ten. {d.e} is about {ten(d.e)}. {d.c} is about {ten(d.c)}.
      </>
    ),
    roundWork: (
      <>
        {d.e} is about {ten(d.e)}. {d.c} is about {ten(d.c)}.
      </>
    ),
    estCap: (
      <>
        {d.k} × {ten(d.e)} {d.op} {ten(d.c)} = <V>{d.est}</V>.
      </>
    ),
    est: d.est,
    ours: null,
    exact: d.exact,
    claim: { who: CHECKER.u3, value: d.claim },
  });
  const packs = packsFrames(d.k, d.e, d.op, d.c, "n", st.noun);
  const steps: Step[] = [
    estStep,
    yesNo(`Is ${st.amt(d.claim)} about right?`, right, {
      hint: `Is ${d.claim} close to ${d.est}?`,
      explain: right ? `Yes! ${d.claim} is close to ${d.est}.` : `Right! ${d.claim} is far from ${d.est}.`,
      showMe: right ? `${d.claim} is close to ${d.est}. It is about right.` : `${d.claim} is far from ${d.est}. It is not about right.`,
    }),
    right
      ? // Round 2, C2-03: asked in story words ("How many crayons are in the 4 boxes?"); the hint after a miss shows the computation.
        num(`Now check. ${st.partAsk}`, d.k * d.e, { hint: `${d.k} × ${d.e} = ${d.k} × ${ten(d.e) === d.e ? d.e : Math.floor(d.e / 10) * 10} + ${d.k} × ${d.e % 10}.`, explain: `${d.k} × ${d.e} = ${d.k * d.e}. ${d.k * d.e} ${d.op} ${d.c} = ${d.exact}.`, diagnose: (v) => (v === d.k + d.e ? "Multiply. Do not add." : null) })
      : num(`Find the real answer. ${st.ask} Call it n. n = ☐`, d.exact, {
          hint: `${d.k} × ${d.e} ${d.op} ${d.c} = n. Multiply first.`,
          explain: `${d.k} × ${d.e} = ${d.k * d.e}. ${d.k * d.e} ${d.op} ${d.c} = ${d.exact}. That is close to ${d.est}.`,
          diagnose: (v) => (v === d.claim ? `That is ${CHECKER.u3}'s answer. It is not about right.` : v === d.k * d.e ? `That is ${d.k} × ${d.e}. Now ${d.op === "+" ? "add" : "take away"} ${d.c}.` : null),
        }),
  ];
  const plan: PicPlan[] = [
    { ask: at.round, from: at.round, to: at.est },
    { ask: at.est, from: at.band, to: at.claim, playOnMiss: true },
    // Round 2 fixes: the check's ask picture shows the groups (the start frame is empty); Show me then adds them up.
    { ask: packs.at.packs, from: packs.at.packs, to: right ? packs.at.total : packs.at.end, frames: packs.frames },
  ];
  hold(steps, frames, plan);
  return {
    title: "Is it about right?",
    bucket: "aboutRight",
    story: `${st.text} ${CHECKER.u3} says ${st.claimWords(d.claim)} Is it about right?`,
    steps,
    board: (cell, view) => (
      <>
        <LinesBoard lines={specLines(est, "a", true)} cell={cell} now={view.finished || view.step > 0 ? 1 : 0} />
      </>
    ),
    visual: planVisual(frames, plan, { label: "A number line" }),
    wrapUp: `${d.k} × ${d.e} ${d.op} ${d.c} = ${d.exact}. ${d.exact} is close to ${d.est}.`,
  };
}

export const multistepStories: Unit = {
  id: UNIT_ID,
  title: "Multistep Word Problems",
  goal: "Write equations with a letter for a story with two or three steps. Solve it. Check that it is about right.",
  standard: "4.OA.3",
  keyIdea: (
    <>
      <p>
        Find the steps in the story&apos;s order. 6 packs of 22, give away 31: 6 × 22 − 31 = s. Multiply first. Then take away. If you add or take away first, write each step on its own line.
      </p>
      <p>
        To check, round the 2-digit numbers to the nearest ten. Then estimate. Your answer should be close to the estimate.
      </p>
    </>
  ),
  preview: () => <Still frames={exPacks.frames} k={exPacks.at.change} label="6 packs of 22, take away 31" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "One equation", make: () => multFirstProblem(), buckets: ["multFirst"] },
    { label: "Add or take away first", make: () => addFirstProblem(), buckets: ["addFirst"] },
    { label: "Three steps", make: () => threeStepsProblem(), buckets: ["threeSteps"] },
    { label: "Compare ways", make: () => compareWaysProblem(), buckets: ["compareWays"] },
    { label: "Is it about right?", make: () => aboutRightProblem(), buckets: ["aboutRight"] },
  ],
  requiredBuckets: [...U3_BUCKETS],
  test: multistepTest,
};
