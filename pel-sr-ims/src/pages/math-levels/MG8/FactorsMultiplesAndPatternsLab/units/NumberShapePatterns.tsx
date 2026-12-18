import { useMemo, useState } from "react";
import { StepCarousel, StepPlay } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { fillIn } from "../../../shared/components/groupsSentence";
import { customStep, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ComparePick, YN, checkPic, hold, num, planVisual, yesNo, type Way } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { Bl, Or, buildFrames, dotsFrames, farFrames, hopsFrames, sumFrames, tilesFrames } from "../diagrams/fmScenes";
import { pickStep } from "../fmKit";
import { CHECKER, coin, doubleTerms, drawFeature, doubleWords, oddEven, pick, randInt, ruleWords, stageOf, termAt, termsOf, type AddRule, type DoubleRule } from "../lib/fmLogic";
import { numberShapePatternsTest, nth } from "./NumberShapePatternsTest";

// ============================================================================
// Unit 4: Number and Shape Patterns (4.OA.5). Rebuilt 2026-12-13 from Mr.
// Lee's mockup answers: 12A (one "double, then add" kind with the pairs
// picture), 13A + note (the pairs picture AND the sums rules, taught in the
// Watch, asked in the Check and Practice), 14A (Compare ways is a required
// Practice kind), 15B (Stage 10 = a + 9 × b with the table and the tiles).
// Watch numbers: start 1 add 3; 7 + 3, 4 + 3, 4 + 6; tiles 4 add 3; start 5
// add 5. Check numbers: 5 + 3; start 3 add 5; tiles 3 add 2; 50 and start 4 add 4.
// Round 1 (2026-12-13): "term" and "rule" taught in the first Watch (E1-06); a 4th tab adds an even
// number and ends with a subtract rule (C1-19); replays and ask pictures never show a follow-up's
// answer (C1-03); "Is Sam right?" asks a term at a drawn place (C1-10); Compare way 1 hides until
// way 2 is done (C1-11); half the sums draws have no kind words (C1-12); "adds" is never a noun (E1-16).
// ============================================================================

export const UNIT_ID = "numberShapePatterns";

export const LOOK = {
  pairs: { target: "u4-pairs", label: "Explore: Start at 1. Add 3.", say: "Look here. Pairs show odd and even. Odd has one dot with no partner." },
  never: { target: "u4-never", label: "Explore: Start at 1. Add 3.", say: "Look here. The rule never said odd or even, but the terms take turns." },
  sums: { target: "u4-sums", label: "Explore: Start at 1. Add 3.", say: "Look here. Odd plus odd is even. Even plus odd is odd." },
  tiles: { target: "u4-tiles", label: "Explore: a growing shape", say: "Look here. Each stage adds the same number of tiles." },
  far: { target: "u4-far", label: "Explore: a growing shape", say: "Look here. Stage 10 is Stage 1, then 9 more groups of tiles." },
  // Round 4, items 19–20.
  build: { target: "u4-build", label: "Explore: a growing shape", say: "Look here. Each stage adds the same number. Stage 10 is Stage 1 plus 9 more stages." },
  same: { target: "u4-same", label: "Explore: a growing shape", say: "Look here. Stage 1 is 3, and each stage adds 3. So Stage 10 is 10 groups of 3." },
  five: { target: "u4-five", label: "Explore: Start at 5. Add 5.", say: "Look here. Adding an odd number switches odd and even." },
  mult: { target: "u4-mult", label: "Explore: Start at 5. Add 5.", say: "Look here. Start at 5 and add 5: the terms are the multiples of 5." },
  even: { target: "u4-even", label: "Explore: Start at 4. Add 6.", say: "Look here. Adding an even number keeps odd or even the same." },
};

// E1-06: the first Watch names the rule and the terms before the pairs come in.
const exDots = dotsFrames(termsOf({ start: 1, step: 3 }, 5), { rule: "Start at 1. Add 3.", teach: true });
const exSums = [sumFrames(7, 3), sumFrames(4, 3), sumFrames(4, 6)];
const exA = {
  frames: [...exDots.frames, ...exSums.flatMap((x) => x.frames)],
  never: exDots.at.never,
  sums: exDots.frames.length + exSums[0].at.join,
};
const exTiles0 = tilesFrames(4, 3);
// Round 4, item 19: the table built row by row (how 4 + 9 × 3 works); item 20: when Stage 1 is the
// same as the stage-to-stage number, Stage 10 is 10 groups of it.
const exBuild = buildFrames(4, 3);
const exSame = tilesFrames(3, 3);
const exTiles = {
  frames: [...exTiles0.frames, ...exBuild.frames, ...exSame.frames],
  at: { stages: exTiles0.at.stages, far: exTiles0.at.far, table: exTiles0.at.table, build: exTiles0.frames.length + exBuild.at.rows[1], same: exTiles0.frames.length + exBuild.frames.length + exSame.at.more },
};
const exFive = dotsFrames(termsOf({ start: 5, step: 5 }, 5), { rule: "Start at 5. Add 5." });
// C1-19: an even step keeps odd or even the same; then a subtract rule works the same way.
const exSix = dotsFrames(termsOf({ start: 4, step: 6 }, 5), { rule: "Start at 4. Add 6.", end: "The terms go even, even, even. Adding an even number keeps odd or even the same." });
const exSub = dotsFrames(termsOf({ start: 31, step: -4 }, 5), { rule: "Start at 31. Subtract 4.", end: "We can subtract too. 4 is even, so the terms stay odd." });
const exEven = { frames: [...exSix.frames, ...exSub.frames], never: exSix.at.never };

function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Odd and even, then a growing shape"
      examples={[
        {
          id: "dots",
          label: "Start at 1. Add 3.",
          spot: LOOK.pairs.target,
          lookFrom: exDots.at.terms[0],
          frames: exA.frames,
          moreSpots: [
            { spot: LOOK.never.target, lookFrom: exA.never },
            { spot: LOOK.sums.target, lookFrom: exA.sums },
          ],
        },
        { id: "tiles", label: "A growing shape", spot: LOOK.tiles.target, lookFrom: exTiles.at.stages[1], frames: exTiles.frames, moreSpots: [{ spot: LOOK.far.target, lookFrom: exTiles.at.far }, { spot: LOOK.build.target, lookFrom: exTiles.at.build }, { spot: LOOK.same.target, lookFrom: exTiles.at.same }] },
        { id: "five", label: "Start at 5. Add 5.", spot: LOOK.five.target, lookFrom: exFive.at.never, frames: exFive.frames, moreSpots: [{ spot: LOOK.mult.target, lookFrom: exFive.at.terms[1] }] },
        { id: "six", label: "Start at 4. Add 6.", spot: LOOK.even.target, lookFrom: exEven.never, frames: exEven.frames },
      ]}
    />
  );
}

/**
 * Round 4, item 19: an ungraded "Want to see how 3 + 9 × 2 works?". Yes plays the table built row by
 * row (with its voice); No goes on. Used in the Check and as Practice's last step.
 */
function SeeHow({ a, b, onDone }: { a: number; b: number; onDone: () => void }) {
  const [mode, setMode] = useState<"ask" | "play" | "done">("ask");
  const f = useMemo(() => buildFrames(a, b), [a, b]);
  const finish = () => {
    setMode("done");
    onDone();
  };
  return (
    <div className="fmp-see-how" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <p data-readaloud-part style={{ margin: 0, fontSize: 20 }}>
        Want to see how <Bl>{a}</Bl> + <Or>9 × {b}</Or> works?
      </p>
      {mode === "ask" && (
        <div className="control-row">
          <button type="button" className="btn" onClick={() => setMode("play")}>
            Yes
          </button>
          <button type="button" className="btn ghost" onClick={finish}>
            No
          </button>
        </div>
      )}
      {mode !== "ask" && <StepPlay frames={f.frames} from={f.at.start} to={f.at.end} pace="show" />}
      {mode === "play" && (
        <div className="control-row">
          <button type="button" className="btn" onClick={finish}>
            Go on ▶
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING
// ============================================================================

const OE = [
  { id: "odd", label: "odd" },
  { id: "even", label: "even" },
];

function Check({ onComplete }: { onComplete?: () => void }) {
  const s53 = sumFrames(5, 3);
  const s63 = sumFrames(6, 3);
  // C1-03: the first two asks see 5 terms; the 6th term has its own frames.
  const d35 = dotsFrames(termsOf({ start: 3, step: 5 }, 5), { rule: "Start at 3. Add 5." });
  // Round 4, item 16: the 6th term over a picture of the 4th, a blurred 5th and a "?" 6th.
  const far35 = farFrames(termsOf({ start: 3, step: 5 }, 6), 4, 6, 5);
  const t32 = tilesFrames(3, 2, 4);
  const h50 = hopsFrames(50, 4);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="5 + 3 is odd + odd. Is the sum odd or even?"
            picture={<Still frames={s53.frames} k={s53.at.start} label="5 dots and 3 dots in pairs" />}
            showPicture={checkPic(s53.frames, { ask: s53.at.start, from: s53.at.join, to: s53.at.join })("show")}
            options={OE}
            answer="even"
            why={{ odd: "Look at the dots with no partner. Put them together." }}
            showText="Watch: the two dots with no partner make a pair. Odd + odd is even."
            praise="Yes! Odd + odd is even."
            look={LOOK.sums}
            then={[
              {
                prompt: "5 + 3 = ☐",
                answer: 8,
                tone: "c",
                picture: checkPic(s53.frames, { ask: s53.at.start, from: s53.at.rule, to: s53.at.rule }),
                nudge: "Count on 3 from 5.",
                why: { 15: "Add. Do not multiply." },
                showText: "Watch: 5 + 3 = 8. 8 is even.",
                praise: "Yes! 8 is even.",
                look: LOOK.sums,
              },
              {
                prompt: "6 + 3 is even + odd. Is the sum odd or even?",
                answer: "odd",
                options: OE,
                picture: checkPic(s63.frames, { ask: s63.at.start, from: s63.at.join, to: s63.at.rule }),
                nudge: "Even has every dot in a pair. Odd has one with no partner. Put them together.",
                why: { even: "One dot still has no partner." },
                showText: "Watch: one dot still has no partner. Even + odd is odd.",
                praise: "Yes! Even + odd is odd. 6 + 3 = 9.",
                look: LOOK.sums,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="Start at 3. Add 5. 3, 8, 13, ☐"
            answer={18}
            tone="c"
            picture={checkPic(d35.frames, { ask: d35.at.terms[2], from: d35.at.terms[3], to: d35.at.terms[3] }, { label: "The terms as pairs" })}
            nudge="Add 5 to 13."
            why={{ 17: "Add 5 to 13. Count on carefully.", 14: "The rule says add 5, not 1." }}
            showText="Watch: 13 + 5 = 18."
            praise="Yes! 18 comes next."
            look={LOOK.pairs}
            then={[
              {
                prompt: "Is the 10th term odd or even?",
                answer: "even",
                options: OE,
                picture: checkPic(d35.frames, { ask: d35.at.terms[3], from: d35.at.terms[4], to: d35.at.never }),
                nudge: "3 is odd. Adding 5, an odd number, switches odd and even each time.",
                why: { odd: "Odd, even, odd, even. The 1st term is odd. Which are the even terms?" },
                showText: "Watch: odd, even, odd, even. Every 2nd term is even. The 10th term is even.",
                praise: "Yes! The 10th term is even.",
                look: LOOK.never,
              },
              {
                prompt: "The 6th term is ☐",
                answer: 28,
                tone: "c",
                picture: checkPic(far35.frames, { ask: far35.at.start, from: far35.at.fill[0], to: far35.at.fill[1] }),
                nudge: "The 4th term is 18. Add 5 to get the 5th. Then add 5 again.",
                why: { 23: "That is the 5th term. Add 5 more.", 33: "That is the 7th term.", 30: "18 + 5 + 5. Add 5 two times, not 6 × 5.", 24: "Add 5 for each jump: 2 jumps from the 4th term." },
                showText: "Watch: 18, 23, 28. The 6th term is 28.",
                praise: "Yes! 28. It is even, like every 2nd term.",
                look: LOOK.pairs,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="Stage 1 has 3 tiles. Each stage adds 2 tiles. How many tiles are in Stage 4?"
            answer={9}
            tone="c"
            picture={checkPic(t32.frames, { ask: t32.at.stages[1], from: t32.at.stages[2], to: t32.at.stages[3] }, { label: "A growing shape" })}
            nudge="Stage 2 has 5. Add 2 for each stage after that."
            why={{ 8: "Stage 4 has Stage 1, then 3 more groups of 2.", 11: "That is Stage 5." }}
            showText="Watch: 3, 5, 7, 9. Stage 4 has 9 tiles."
            praise="Yes! 9 tiles."
            look={LOOK.tiles}
            then={[
              {
                // Round 4, item 18 (rule D4): the next stage first, then Stage 10 in two steps.
                prompt: "How many tiles are in Stage 5?",
                answer: 11,
                tone: "c",
                picture: checkPic(t32.frames, { ask: t32.at.table, from: t32.at.next, to: t32.at.next }),
                nudge: "Stage 4 has 9. Add 2.",
                why: { 10: "Each stage adds 2, not 1.", 13: "That is Stage 6. Add 2 one time.", 18: "Add 2. Do not multiply." },
                showText: "Watch: 9 + 2 = 11. Stage 5 has 11.",
                praise: "Yes! 11 tiles.",
                look: LOOK.tiles,
              },
              {
                prompt: "Stage 10 is Stage 1 plus ☐ more stages.",
                answer: 9,
                tone: "c",
                picture: checkPic(t32.frames, { ask: t32.at.askFar, from: t32.at.more, to: t32.at.more }),
                nudge: "Count the stages after Stage 1: 2, 3, 4 and so on to 10.",
                why: { 10: "Stage 1 is already there. Count the stages after it: 2 to 10.", 8: "Count 2, 3, 4, 5, 6, 7, 8, 9, 10." },
                showText: "Watch: Stages 2 to 10 are 9 more stages.",
                praise: "Yes! 9 more stages. Each one adds 2.",
                look: LOOK.far,
              },
              {
                prompt: (
                  <>
                    Stage 10 = <Bl>3</Bl> + <Or>9 × 2</Or> = ☐
                  </>
                ),
                answer: 21,
                tone: "c",
                picture: checkPic(t32.frames, { ask: t32.at.more, from: t32.at.far, to: t32.at.far }),
                nudge: "Multiply first: 9 × 2. Then add the 3 tiles of Stage 1.",
                why: { 23: "Stage 10 has Stage 1, then 9 more groups of 2, not 10.", 18: "Add the 3 tiles of Stage 1 too.", 24: "Multiply first: 9 × 2 = 18. Then add 3." },
                showText: "Watch: 9 × 2 = 18. 3 + 18 = 21.",
                praise: "Yes! Stage 10 has 21 tiles.",
                look: LOOK.far,
              },
            ]}
            onComplete={done}
          />
        ),
        // Round 4, item 19: not graded.
        (done) => <SeeHow a={3} b={2} onDone={done} />,
        (done) => (
          <PickCheck
            n={4}
            prompt={`Start at 4. Add 4. ${CHECKER.u4} says 50 is a term. Is ${CHECKER.u4} right?`}
            picture={<Still frames={h50.frames} k={h50.at.start} label="A number line with hops of 4" />}
            showPicture={checkPic(h50.frames, { ask: h50.at.start, from: h50.at.blind, to: h50.at.decide })("show")}
            options={YN}
            answer="no"
            why={{ yes: "The terms are the multiples of 4. Is 50 a multiple of 4?" }}
            showText="Watch: the terms go 4, 8, 12 and so on. We hop over 50."
            praise="Right! 50 is not a term."
            look={LOOK.mult}
            then={[
              {
                prompt: "4 × 12 = ☐",
                answer: 48,
                tone: "c",
                picture: checkPic(h50.frames, { ask: h50.at.hops[10], from: h50.at.hops[11], to: h50.at.hops[11] }),
                nudge: "10 groups of 4 is 40. Add 2 more groups.",
                why: { 16: "Multiply. Do not add.", 44: "That is 4 × 11. One more 4." },
                showText: "Watch: 40 + 8 = 48.",
                praise: "Yes! 48 is a term.",
                look: LOOK.mult,
              },
              {
                prompt: "4 × 13 = ☐",
                answer: 52,
                tone: "c",
                picture: checkPic(h50.frames, { ask: h50.at.hops[11], from: h50.at.hops[12], to: h50.at.between }),
                nudge: "Add 4 to 48.",
                why: { 17: "Multiply. Do not add.", 51: "Add 4, not 3." },
                showText: "Watch: 48 + 4 = 52. 50 is between 48 and 52.",
                praise: `Yes! 50 is between 48 and 52. ${CHECKER.u4} is not right.`,
                look: LOOK.mult,
              },
            ]}
            onComplete={done}
          />
        ),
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
// PRACTICE
// ============================================================================

export const U4_BUCKETS = ["continue", "double", "feature", "sums", "shape", "compare"];

/** An add or subtract rule (not a Watch or Check rule). */
export function drawRule(): AddRule {
  for (;;) {
    const r: AddRule = coin(0.7) ? { start: randInt(1, 20), step: randInt(2, 9) } : { start: randInt(60, 99), step: -randInt(2, 9) };
    if ((r.start === 1 && r.step === 3) || (r.start === 3 && r.step === 5) || (r.start === 5 && r.step === 5) || (r.start === 4 && r.step === 4)) continue;
    if (termAt(r, 6) <= 0) continue;
    return r;
  }
}

/** Continue the pattern (add or subtract): the next two terms, then the 6th. */
function continueProblem(): Problem {
  const r = drawRule();
  const t = termsOf(r, 6);
  const { frames, at } = dotsFrames(t.slice(0, 5), { rule: ruleWords(r) });
  const steps: Step[] = [
    fillIn(`${ruleWords(r)} Write the next two terms.`, [`${t[0]}, ${t[1]}, ${t[2]}, `, { blank: t[3] }, ", ", { blank: t[4] }], {
      hint: `${r.step > 0 ? "Add" : "Subtract"} ${Math.abs(r.step)} each time, starting from ${t[2]}.`,
      explain: `${t[2]}, ${t[3]}, ${t[4]}.`,
      diagnose: (v) => (v[0] === t[2] + 1 || v[0] === t[2] - 1 ? `The rule says ${r.step > 0 ? "add" : "subtract"} ${Math.abs(r.step)}, not 1.` : null),
    }),
    num(`The 6th term is ☐`, t[5], { hint: `${r.step > 0 ? "Add" : "Subtract"} ${Math.abs(r.step)} once more.`, explain: `${t[4]} ${r.step > 0 ? "+" : "−"} ${Math.abs(r.step)} = ${t[5]}.` }),
  ];
  const plan: PicPlan[] = [
    { ask: at.terms[2], from: at.terms[3], to: at.terms[4] },
    { ask: at.terms[4], from: at.terms[4], to: at.never },
  ];
  hold(steps, frames, plan);
  return { title: "Continue the pattern", bucket: "continue", story: ruleWords(r), steps, visual: planVisual(frames, plan, { words: coin(), label: "The terms as pairs" }), wrapUp: `${t.join(", ")} and so on.` };
}

/** 12A: double it, then add (or subtract) a small number; the pairs picture says why the terms stay odd or even. */
function doubleProblem(): Problem {
  const r: DoubleRule = pick([
    { start: 1, add: 1 },
    { start: 2, add: 1 },
    { start: 3, add: 1 },
    { start: 1, add: 2 },
    { start: 2, add: 2 },
    { start: 3, add: 2 },
    { start: 3, add: -1 },
    { start: 4, add: -1 },
    { start: 5, add: -1 },
    // C1-29: two more rules that stay even, so "always odd" is not right most of the time.
    { start: 4, add: 2 },
    { start: 5, add: 2 },
  ]);
  const t = doubleTerms(r, 4);
  const { frames, at } = dotsFrames(t, { rule: doubleWords(r) });
  const after = t[1] % 2 ? "odd" : "even";
  const choices = ["always odd", "always even"];
  const steps: Step[] = [
    fillIn(`${doubleWords(r)} Write the next two terms.`, [`${t[0]}, ${t[1]}, `, { blank: t[2] }, ", ", { blank: t[3] }], {
      hint: `Double ${t[1]} first. Then ${r.add > 0 ? "add" : "subtract"} ${Math.abs(r.add)}.`,
      explain: `${t[1]} × 2 = ${t[1] * 2}. ${t[1] * 2} ${r.add > 0 ? "+" : "−"} ${Math.abs(r.add)} = ${t[2]}.`,
      diagnose: (v) => (v[0] === t[1] * 2 ? `You doubled. Now ${r.add > 0 ? "add" : "subtract"} ${Math.abs(r.add)}.` : v[0] === t[1] + 2 ? "Double means times 2." : null),
    }),
    // Round 4, item 23 (rule D4): ask the reasons, then the answer.
    pickStep("A double is always ☐.", ["odd", "even"], 1, {
      hint: "Doubling makes pairs. Does any dot have no partner?",
      explain: "A double is always even. Every dot has a partner.",
      why: { 0: "A double is 2 of the same number. Each dot gets a partner from the other one." },
    }),
    pickStep(`Even ${r.add > 0 ? "+" : "−"} ${Math.abs(r.add)} is always ☐.`, ["odd", "even"], after === "odd" ? 0 : 1, {
      hint: Math.abs(r.add) % 2 ? `${Math.abs(r.add)} is odd. ${r.add > 0 ? "Adding" : "Taking away"} 1 leaves one dot with no partner.` : `${Math.abs(r.add)} is even. ${r.add > 0 ? "Adding" : "Taking away"} a pair keeps every dot in a pair.`,
      explain: `Even ${r.add > 0 ? "+" : "−"} ${Math.abs(r.add)} is always ${after}.`,
      why: { [after === "odd" ? 1 : 0]: Math.abs(r.add) % 2 ? "Start with pairs. 1 more or 1 less leaves one dot alone." : "Start with pairs. Adding a pair keeps every dot in a pair." },
    }),
    pickStep("So after the 1st term, are the terms always odd or always even?", choices, after === "odd" ? 0 : 1, {
      hint: `Each term after the 1st is a double ${r.add > 0 ? "+" : "−"} ${Math.abs(r.add)}. You just found what that always is.`,
      explain: `A double is even. Even ${r.add > 0 ? "+" : "−"} ${Math.abs(r.add)} is ${after}. The terms are always ${after}.`,
      why: { [after === "odd" ? 1 : 0]: `Use your last answer: even ${r.add > 0 ? "+" : "−"} ${Math.abs(r.add)}.` },
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.terms[1], from: at.terms[2], to: at.terms[3] },
    { ask: at.terms[3], from: at.terms[1], to: at.terms[3] },
    { ask: at.terms[3], from: at.never, to: at.never },
    { ask: at.terms[3], from: at.never, to: at.never },
  ];
  hold(steps, frames, plan);
  return { title: "Double, then add or subtract", bucket: "double", story: doubleWords(r), steps, visual: planVisual(frames, plan, { words: coin(), label: "The terms as pairs" }), wrapUp: `${t.join(", ")}. After the 1st term, always ${after}.` };
}

/**
 * A feature the rule never said (Sam's claim, right about half the time). Round 1, C1-10: the
 * follow-up asks a term at a drawn place, so it never copies the printed start and the place says
 * nothing about the answer: a wrong claim asks a term that does not fit, from the 3rd to the 8th;
 * a right claim asks any term from the 4th to the 8th.
 */
function featureProblem(): Problem {
  const right = coin();
  const who = CHECKER.u4;
  const { r, claim, t, j } = drawFeature(right);
  const { frames, at } = dotsFrames(t.slice(0, 5), { rule: ruleWords(r) });
  const steps: Step[] = [
    yesNo(`${ruleWords(r)} ${who} says ${claim}. Is ${who} right?`, right, { hint: "Write the first few terms. Check each one.", explain: right ? "Yes! It is true for every term." : "Right! One term does not fit." }),
  ];
  const sign = r.step > 0 ? "+" : "−";
  const inOrder = (k: number) => `Write the terms in order: ${t.slice(0, k).join(", ")}, ☐`;
  // Round 4, item 21 (rule D4): a far term (5th or later) comes after the next term, with the terms shown.
  if (j >= 4)
    steps.push(
      num(`${t[0]}, ${t[1]}, ${t[2]}, ☐`, t[3], { hint: `${ruleWords(r)} ${t[2]} ${sign} ${Math.abs(r.step)} = ☐.`, explain: `${t[2]} ${sign} ${Math.abs(r.step)} = ${t[3]}.` })
    );
  steps.push(
    num(j >= 4 ? `${t.slice(0, 4).join(", ")}. The ${nth(j + 1)} term is ☐` : `${t.slice(0, j).join(", ")}, ☐`, t[j], {
      hint: `${ruleWords(r)} ${inOrder(Math.max(j, 4))}`,
      explain: right ? `${t.slice(0, j + 1).join(", ")}. ${t[j]} fits, like every term.` : `${t.slice(0, j + 1).join(", ")}. ${t[j]} does not fit, so ${who} is not right.`,
      diagnose: (v) => (j >= 4 && v === t[j - 1] ? `That is the ${nth(j)} term. ${sign === "+" ? "Add" : "Subtract"} ${Math.abs(r.step)} once more.` : j >= 4 && v === t[j + 1] ? `That is the ${nth(j + 2)} term. Count the places again.` : null),
    })
  );
  const plan: PicPlan[] = [
    // Round 2, C2-12: a wrong tap replays the terms only up to the one before the term the follow-up
    // asks (the 5 drawn terms are the 1st to 5th), so the replay never shows its answer.
    { ask: at.start, from: at.terms[0], to: j <= 4 ? at.terms[j - 1] : at.never, playOnMiss: true },
    ...(j >= 4 ? [{ ask: at.terms[2], from: at.terms[3], to: at.terms[3] }] : []),
    { ask: j >= 4 ? at.terms[3] : at.start, from: at.terms[0], to: at.terms[Math.min(j, 4)] },
  ];
  hold(steps, frames, plan);
  return { title: `Is ${who} right?`, bucket: "feature", story: ruleWords(r), steps, visual: planVisual(frames, plan, { words: coin(), label: "The terms as pairs" }), wrapUp: `${t.slice(0, 6).join(", ")} and so on.` };
}

/**
 * Odd and even sums (13A): odd or even first, then the sum. Round 1, C1-12: half the draws ask with
 * no kind words and no picture (as on the Test); the kinds and the pairs picture come with help.
 * C1-27: the picture shows the ones digits, labeled "The ones: 2 is even" (no ones digit is 0).
 */
function sumsProblem(): Problem {
  let a = 0;
  let b = 0;
  do {
    a = randInt(11, 49);
    b = randInt(11, 49);
  } while (a % 10 === 0 || b % 10 === 0);
  const s = a + b;
  const bare = coin();
  const { frames, at } = sumFrames(a % 10, b % 10, { ones: true, full: [a, b] });
  const cap = (w: string) => w[0].toUpperCase() + w.slice(1);
  // Round 4, item 23 (rule D4): the kinds (when the question does not say them), then the rule, then the sum.
  const KINDS = ["odd + odd", "odd + even", "even + odd", "even + even"];
  const kinds = `${oddEven(a)} + ${oddEven(b)}`;
  const steps: Step[] = [
    ...(bare
      ? [
          pickStep(`${a} + ${b} is ☐`, KINDS, KINDS.indexOf(kinds), {
            hint: `Look at the ones. Is ${a % 10} odd or even? Is ${b % 10} odd or even?`,
            explain: `${a} is ${oddEven(a)}. ${b} is ${oddEven(b)}. ${a} + ${b} is ${kinds}.`,
            why: Object.fromEntries(KINDS.map((k, i) => [i, k.startsWith(oddEven(a)) ? `${a} is right. Look at the ones of ${b}: ${b % 10}.` : `Look at the ones of ${a}: ${a % 10}.`])),
          }),
        ]
      : []),
    pickStep(`${a} + ${b} is ${kinds}. ${cap(kinds)} is always ☐.`, ["odd", "even"], s % 2 ? 0 : 1, {
      hint: "Put the pairs together. Is a dot left with no partner? Odd + odd is even. Even + even is even. Even + odd is odd.",
      explain: `${cap(kinds)} is always ${oddEven(s)}.`,
      why: { [s % 2 ? 1 : 0]: s % 2 ? "Put them together. Is a dot still left with no partner?" : "Put them together. Do the dots with no partner make a pair?" },
    }),
    num(`${a} + ${b} = ☐`, s, {
      hint: "Add the tens. Then add the ones.",
      explain: `${a} + ${b} = ${s}. It is ${oddEven(s)}.`,
      diagnose: (v) => (v % 2 !== s % 2 ? `${cap(kinds)} is ${oddEven(s)}, so the sum is ${oddEven(s)}. Add again.` : null),
    }),
  ];
  const plan: PicPlan[] = [
    ...(bare ? [{ ask: at.start, from: at.start, to: at.start, ring: idStarts("la", "lb") }] : []),
    { ask: at.start, from: at.join, to: at.rule },
    { ask: at.join, from: at.rule, to: at.rule },
  ];
  hold(steps, frames, plan);
  // E2-15: no story (it only repeated the question).
  return { title: "Odd or even sums", bucket: "sums", story: "", steps, visual: planVisual(frames, plan, { words: bare || coin(), label: `The ones of ${a} and ${b} as pairs` }), wrapUp: `${a} + ${b} = ${s}, ${oddEven(s)}.` };
}

/**
 * A growing shape (15B): the table, then Stage 10. Round 4: the next stage, then "Stage 10 is Stage 1
 * plus ☐ more stages", then the formula (item 18); when Stage 1 is the same as the number each stage
 * adds (about half the draws), Stage 10 is 10 groups of it (item 20); then the ungraded "Want to see
 * how it works?" (item 19).
 */
function shapeProblem(): Problem {
  let a: number;
  let b: number;
  const same = coin();
  do {
    b = randInt(2, 5);
    a = same ? b : randInt(2, 6);
  } while ((a === 4 && b === 3) || (a === 3 && b === 2) || (a === 3 && b === 3) || (!same && a === b));
  const { frames, at } = tilesFrames(a, b, 4);
  const s10 = stageOf(a, b, 10);
  const steps: Step[] = [
    // Round 2, E2-10: no "table" that is not on screen; "adds 2 tiles", as in the Check and the Test.
    fillIn(`Stage 1 has ${a} tiles. Each stage adds ${b} tiles. How many tiles are in Stages 2, 3 and 4?`, ["Stage 2: ", { blank: stageOf(a, b, 2) }, ", Stage 3: ", { blank: stageOf(a, b, 3) }, ", Stage 4: ", { blank: stageOf(a, b, 4) }], {
      hint: `Add ${b} each stage, starting from ${a}.`,
      explain: `${a}, ${stageOf(a, b, 2)}, ${stageOf(a, b, 3)}, ${stageOf(a, b, 4)}.`,
      diagnose: (v) => (v[0] === a + 1 ? `Each stage adds ${b}, not 1.` : v[0] === a * b && a * b !== a + b ? `Add ${b}. Do not multiply.` : null),
    }),
    num("How many tiles are in Stage 5?", stageOf(a, b, 5), {
      hint: `Stage 4 has ${stageOf(a, b, 4)}. Add ${b}.`,
      explain: `${stageOf(a, b, 4)} + ${b} = ${stageOf(a, b, 5)}.`,
      diagnose: (v) => (v === stageOf(a, b, 6) ? `That is Stage 6. Add ${b} one time.` : null),
    }),
    same
      ? num(`Stage 1 is ${b} tiles. Each stage adds ${b}. Stage 10 is ☐ groups of ${b}.`, 10, {
          hint: `Stage 1 is 1 group of ${b}. Stage 2 is 2 groups. Stage 3 is 3 groups.`,
          explain: `Stage 10 is 10 groups of ${b}.`,
          diagnose: (v) => (v === 9 ? `Stage 1 is a group of ${b} too. Count it.` : null),
        })
      : num("Stage 10 is Stage 1 plus ☐ more stages.", 9, {
          hint: "Count the stages after Stage 1: 2, 3, 4 and so on to 10.",
          explain: "Stages 2 to 10 are 9 more stages.",
          diagnose: (v) => (v === 10 ? "Stage 1 is already there. Count the stages after it: 2 to 10." : null),
        }),
    same
      ? fillIn("How many tiles are in Stage 10?", ["Stage 10 = ", { blank: 10 }, ` × ${b} = `, { blank: s10 }], {
          hint: `10 groups of ${b}. 10 × ${b} = ☐.`,
          explain: `Stage 10 = 10 × ${b} = ${s10}.`,
          diagnose: (v) => (v[0] === 9 ? `Stage 1 is a group of ${b} too: 10 groups.` : v[1] === 9 * b ? `That is 9 groups of ${b}. Stage 10 is 10 groups.` : null),
        })
      : fillIn("How many tiles are in Stage 10?", ["Stage 10 = ", a, " + ", { blank: 9 }, ` × ${b} = `, { blank: s10 }], {
          hint: `Stage 10 is Stage 1, then 9 more groups of ${b}. Multiply first. Then add ${a}.`,
          explain: `${a} + 9 × ${b} = ${a} + ${9 * b} = ${s10}.`,
          diagnose: (v) => (v[0] === 10 ? "Stage 1 is the start. Count the stages after it." : v[1] === (a + 9) * b ? "Multiply first. Then add." : v[1] === a + 10 * b ? `That is ${a} + 10 × ${b}. Stage 1 is already there: 9 more groups.` : v[1] === 10 * b && a !== b ? `Stage 1 has ${a} tiles, not ${b}. Start with ${a}. Then add 9 groups of ${b}.` : null),
        }),
  ];
  const plan: PicPlan[] = [
    { ask: at.stages[0], from: at.stages[1], to: at.stages[3] },
    { ask: at.table, from: at.next, to: at.next },
    { ask: at.askFar, from: at.more, to: at.more },
    { ask: at.more, from: at.far, to: at.far },
  ];
  if (!same) {
    const see = customStep({ prompt: "", hint: "", explain: "" }, (onDone) => <SeeHow a={a} b={b} onDone={() => onDone()} />, "Okay.");
    see.noHint = true;
    steps.push(see);
    plan.push({ ask: at.far, from: at.far, to: at.far });
  }
  hold(steps, frames, plan);
  return { title: "Growing shape", bucket: "shape", story: "A shape grows.", steps, visual: planVisual(frames, plan, { words: coin(), label: "A growing shape" }), wrapUp: `Stage 10 has ${s10} tiles.` };
}

const WAYS: Way[] = [
  {
    name: "Write the terms",
    phrase: "writing every term",
    reasons: [
      { text: "I can see every term.", ok: true },
      { text: "It is fast for a far term.", ok: false },
    ],
  },
  {
    name: "Use the pattern",
    phrase: "the odd and even pattern",
    reasons: [
      { text: "It is fast for a far term.", ok: true },
      { text: "I can see every term.", ok: false },
    ],
  },
];

/** 14A: Is the 12th term odd or even? Way 1: write the terms. Way 2: the pattern. Then pick a way and a true reason (not graded). */
function compareProblem(): Problem {
  let r: AddRule;
  do r = { start: randInt(2, 9), step: randInt(2, 7) };
  while (r.start === 3 && r.step === 5);
  const t = termsOf(r, 12);
  const odd12 = t[11] % 2 === 1;
  const flips = r.step % 2 === 1;
  const steps: Step[] = [
    fillIn(`Way 1: write the terms. ${ruleWords(r)}`, [`${t[0]}, `, { blank: t[1] }, ", ", { blank: t[2] }, ", ", { blank: t[3] }, ", ", { blank: t[4] }, ", ", { blank: t[5] }], { hint: `Add ${r.step} each time.`, explain: t.slice(0, 6).join(", ") }),
    fillIn("Keep going.", [`${t[5]}, `, { blank: t[6] }, ", ", { blank: t[7] }, ", ", { blank: t[8] }, ", ", { blank: t[9] }, ", ", { blank: t[10] }, ", ", { blank: t[11] }], { hint: `Add ${r.step} each time.`, explain: t.slice(5).join(", ") }),
    pickStep("So is the 12th term odd or even?", ["odd", "even"], odd12 ? 0 : 1, { hint: `Look at your last term, ${t[11]}.`, explain: `${t[11]} is ${odd12 ? "odd" : "even"}.` }),
    // Round 4, item 24: way 2 says what it is, over the terms colored odd / even (never the 12th).
    pickStep(
      <>
        Way 2: use the pattern odd, even, odd, even.{" "}
        {t.slice(0, 4).map((v, i) => (
          <span key={i}>
            {v % 2 ? <Or>{v}</Or> : <Bl>{v}</Bl>}
            {", "}
          </span>
        ))}
        and so on. Is {r.start} odd or even?
      </>,
      ["odd", "even"],
      r.start % 2 ? 0 : 1,
      { hint: "Make pairs. Is one left with no partner? Orange is odd. Blue is even.", explain: `${r.start} is ${oddEven(r.start)}.`, why: { [r.start % 2 ? 1 : 0]: `Look at the color of ${r.start}. Orange is odd. Blue is even.` } }
    ),
    // Round 2, E2-08 + E2-12: no "add" as a noun; the hint gives the even-step fact too (the Watch's words).
    pickStep(`When you add ${r.step} each time, what happens?`, ["switches odd and even", "keeps odd or even the same"], flips ? 0 : 1, {
      hint: `Is ${r.step} odd or even? Adding an odd number switches odd and even. Adding an even number keeps odd or even the same.`,
      explain: flips ? `${r.step} is odd, so adding ${r.step} switches odd and even each time.` : `${r.step} is even, so odd stays odd and even stays even.`,
      why: { [flips ? 1 : 0]: flips ? "Look at the colors. Do they take turns?" : "Look at the colors. Are they all the same?" },
    }),
    pickStep("Way 2: use the pattern odd, even, odd, even. Is the 12th term odd or even?", ["odd", "even"], odd12 ? 0 : 1, {
      hint: flips ? `The terms take turns. The 1st is ${oddEven(r.start)}. Every 2nd term is the other one.` : `Every term is ${oddEven(r.start)}, like the 1st.`,
      explain: `The 12th term is ${odd12 ? "odd" : "even"}. Both ways agree.`,
      why: { [odd12 ? 1 : 0]: flips ? "The 2nd, 4th and 6th terms are all the same kind. The 12th term is that kind too. What kind is the 2nd term?" : `Every term is ${oddEven(r.start)}, like the 1st.` },
    }),
  ];
  // C1-11: way 1's work hides while way 2 is worked, way 2's last step (index 5) included; it comes
  // back for the pick (index 6). Round 2: it was 5, so way 1's "even" showed above way 2's last question.
  for (let k = 0; k < 3; k++) steps[k].hideDoneUntil = 6;
  const pickWay = customStep({ prompt: "Compare the two ways.", hint: "", explain: "Both ways give the same answer." }, (onDone) => <ComparePick ways={WAYS} onDone={() => onDone()} />, "You picked a way.");
  pickWay.noHint = true;
  steps.push(pickWay);
  const { frames, at } = dotsFrames(t.slice(0, 5), { rule: ruleWords(r) });
  const plan: PicPlan[] = [
    { ask: at.terms[0], from: at.terms[1], to: at.terms[4] },
    { ask: at.terms[4], from: at.terms[4], to: at.terms[4] },
    { ask: at.terms[4], from: at.never, to: at.never },
    { ask: at.start, from: at.terms[0], to: at.terms[0], ring: idStarts("d0") },
    { ask: at.terms[1], from: at.terms[0], to: at.never },
    { ask: at.never, from: at.never, to: at.never },
    { ask: at.never, from: at.never, to: at.never },
  ];
  hold(steps, frames, plan);
  return { title: "Compare ways", bucket: "compare", story: `${ruleWords(r)} Find out two ways: is the 12th term odd or even?`, steps, visual: planVisual(frames, plan, { words: true, label: "The terms as pairs" }), wrapUp: `The 12th term is ${t[11]}, ${odd12 ? "odd" : "even"}.` };
}

export const numberShapePatternsUnit: Unit = {
  id: UNIT_ID,
  title: "Number and Shape Patterns",
  goal: "Follow a rule to make a pattern. Find features the rule never said, like odd and even.",
  standard: "4.OA.5",
  keyIdea: (
    <>
      <p>Follow the rule from the start. Each number we get is a term. Pairs show odd and even. An odd number has one dot with no partner.</p>
      <p>Odd + odd is even. Even + even is even. Even + odd is odd.</p>
      <p>Stage 10 is Stage 1, then 9 more groups of the same size.</p>
    </>
  ),
  preview: () => <Still frames={exTiles.frames} k={exTiles.at.table} label="A growing shape and its table" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Continue the pattern", make: () => continueProblem(), buckets: ["continue"] },
    { label: "Double, then add or subtract", make: () => doubleProblem(), buckets: ["double"] },
    { label: `Is ${CHECKER.u4} right?`, make: () => featureProblem(), buckets: ["feature"] },
    { label: "Odd or even sums", make: () => sumsProblem(), buckets: ["sums"] },
    { label: "Growing shape", make: () => shapeProblem(), buckets: ["shape"] },
    { label: "Compare ways", make: () => compareProblem(), buckets: ["compare"] },
  ],
  requiredBuckets: [...U4_BUCKETS],
  test: numberShapePatternsTest,
};
