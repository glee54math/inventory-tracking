import { useState } from "react";
import { StepCarousel, StepPlay } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, type NumberStep, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { ShowPlay, StillFrame, addFrames, checkPic, inRows, ofKind, planVisual, showMs, wordFirst, type StepPlan } from "../diagrams/Moves";
import { DigitsSum, T3, pv } from "../diagrams/easColors";
import { drawFindTen, drawMany, drawTwo, onesFactHint, onesFactWhy, onesW, placeSums, tensW, type PlaceSums } from "../logic";
import { addingFourTwoDigitNumbersTest } from "./AddingFourTwoDigitNumbersTest";

// ============================================================================
// Unit 3: Adding Two-Digit Numbers, 2 to 4 numbers (2.NBT.5, 2.NBT.6).
// Rebuilt 2026-12-03 from the approved mockup. Mr. Lee's decisions: starts with
// two 2-digit numbers (38 + 25; 2.NBT.5 was not taught before this lab), then
// 3 and 4 numbers. Method: put the tens together, put the ones together, 10 ones
// make a new ten; written work "Tens: 30 + 20 = 50. Ones: 8 + 5 = 13. 50 + 13 = 63."
// No carry / column words. Sums stay at 99 or less (2.NBT.6 does not need more;
// adding into the hundreds is Unit 4).
// ============================================================================

const EX_TWO = [38, 25];
const EX_THREE = [16, 27, 19];
const EX_FOUR = [23, 15, 17, 25];
const exThree = addFrames(EX_THREE);
const exTwo = addFrames(EX_TWO, { F: 36 });

const LOOK = {
  two: { target: "u3-two", label: "Explore: 38 + 25", say: "Look here. Add the tens. Add the ones. 10 ones make a new ten." },
  twoT: { target: "u3-two-t", label: "Explore: 38 + 25", say: "Look here. Put the tens together." },
  twoO: { target: "u3-two-o", label: "Explore: 38 + 25", say: "Look here. Put the ones together." },
  twoEnd: { target: "u3-two-end", label: "Explore: 38 + 25", say: "Look here. 10 ones make a new ten." },
  threeT: { target: "u3-three-t", label: "Explore: 16 + 27 + 19", say: "Look here. Put the tens together." },
  threeO: { target: "u3-three-o", label: "Explore: 16 + 27 + 19", say: "Look here. Put the ones together." },
  three: { target: "u3-three", label: "Explore: 16 + 27 + 19", say: "Look here. Put the tens together. Then the ones." },
  // Straight to "Put the ones together. 22 ones." then the two new tens.
  newTens: { target: "u3-newtens", label: "Explore: 22 ones make 2 new tens", say: "Look here. 10 ones make a new ten. 10 more ones make another." },
  // Round 1 (E1-09): "ones" is never a pronoun.
  findTen: { target: "u3-findten", label: "Explore: find a ten first", say: "Look here. Find two of the ones that make 10." },
};

const tensPrompt = (s: PlaceSums) => (
  <>
    Add the <T3 tone="a">tens</T3>: <T3 tone="a">{s.tv.join(" + ")}</T3> = ☐
  </>
);
const onesPrompt = (s: PlaceSums, order?: number[]) => (
  <>
    Add the <T3 tone="b">ones</T3>: <T3 tone="b">{(order ?? s.ov).join(" + ")}</T3> = ☐
  </>
);

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 3). One question at a time; every
// question types the place sums. Numbers (47 + 36, 28 + 14 + 35, 18 + 26 + 29,
// 34 + 12 + 16 + 25) are not the Explore examples.
// ============================================================================

function AddingCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = addFrames([47, 36]);
  const q2 = addFrames([28, 14, 35]);
  const q3 = addFrames([18, 26, 29]);
  const q4 = addFrames([34, 12, 16, 25], { pairs: [[0, 2]] });
  const q4pair = q4.at.tens + 2; // after "4 and 6 make 10. A new ten."
  const s1 = placeSums([47, 36]);
  const s2 = placeSums([28, 14, 35]);
  const s3 = placeSums([18, 26, 29]);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                <DigitsSum nums={[47, 36]} />. {tensPrompt(s1)}
              </>
            }
            answer={70}
            tone="a"
            picture={checkPic(q1.frames, q1.at.start, q1.at.tens, inRows("stick"))}
            nudge={pv("Count the sticks by 10s.")}
            why={{ 7: pv("That is 7 tens. What are 7 tens worth?"), 13: pv("Add the tens, not the ones.") }}
            showText={pv("Watch: put the tens together. 7 tens is 70.")}
            praise="Yes! 40 + 30 = 70."
            look={LOOK.twoT}
            then={[
              {
                prompt: onesPrompt(s1),
                answer: 13,
                tone: "b",
                picture: checkPic(q1.frames, q1.at.tens, q1.at.ones, inRows("cube")),
                // Round 1 (C1-12): make a ten (MG2's words), not "count on 6".
                nudge: onesFactHint(7, 6),
                why: { 12: onesFactWhy(7, 6), 14: onesFactWhy(7, 6) },
                showText: pv("Watch: put the ones together. 13 ones."),
                praise: "Yes! 7 + 6 = 13.",
                look: LOOK.twoO,
              },
              {
                prompt: "70 + 13 = ☐",
                answer: 83,
                tone: "c",
                picture: checkPic(q1.frames, q1.at.ones, q1.at.end, ofKind("cube")),
                nudge: pv("13 ones is 1 ten and 3 ones. 70 and 1 more ten is 80."),
                why: { 73: "Count the new ten too.", 713: pv("You wrote 7, then 13. 10 ones make a new ten.") },
                showText: pv("Watch: 10 ones make a new ten. 8 tens, 3 ones. 83."),
                praise: "Yes! 47 + 36 = 83.",
                look: LOOK.twoEnd,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={
              <>
                <DigitsSum nums={[28, 14, 35]} />. {tensPrompt(s2)}
              </>
            }
            answer={60}
            tone="a"
            picture={checkPic(q2.frames, q2.at.start, q2.at.tens, inRows("stick"))}
            nudge={pv("Count all the sticks by 10s.")}
            why={{ 6: pv("That is 6 tens. What are 6 tens worth?"), 50: pv("Count the sticks in every row.") }}
            showText={pv("Watch: put the tens together. 6 tens is 60.")}
            praise="Yes! 20 + 10 + 30 = 60."
            look={LOOK.threeT}
            then={[
              {
                prompt: onesPrompt(s2),
                answer: 17,
                tone: "b",
                picture: checkPic(q2.frames, q2.at.tens, q2.at.ones, inRows("cube")),
                nudge: "8 + 4 is 12. Then add 5.",
                why: { 12: "Add the 5 too.", 13: "Add all three: 8, 4 and 5." },
                showText: pv("Watch: put the ones together. 17 ones."),
                praise: "Yes! 8 + 4 + 5 = 17.",
                look: LOOK.threeO,
              },
              {
                prompt: (
                  <>
                    <DigitsSum nums={[28, 14, 35]} /> = ☐
                  </>
                ),
                answer: 77,
                tone: "c",
                picture: checkPic(q2.frames, q2.at.ones, q2.at.end, ofKind("cube")),
                nudge: pv("60 and 17. 10 ones make a new ten."),
                why: { 67: "Count the new ten too.", 617: pv("You wrote 6, then 17. 10 ones make a new ten.") },
                showText: pv("Watch: 10 ones make a new ten. 7 tens, 7 ones. 77."),
                praise: "Yes! 28 + 14 + 35 = 77.",
                look: LOOK.three,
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
                <DigitsSum nums={[18, 26, 29]} />. {tensPrompt(s3)}
              </>
            }
            answer={50}
            tone="a"
            picture={checkPic(q3.frames, q3.at.start, q3.at.tens, inRows("stick"))}
            nudge={pv("Count all the sticks by 10s.")}
            why={{ 5: pv("That is 5 tens. What are 5 tens worth?") }}
            showText={pv("Watch: put the tens together. 5 tens is 50.")}
            praise="Yes! 10 + 20 + 20 = 50."
            look={LOOK.threeT}
            then={[
              {
                prompt: onesPrompt(s3),
                answer: 23,
                tone: "b",
                picture: checkPic(q3.frames, q3.at.tens, q3.at.ones, inRows("cube")),
                nudge: "8 + 6 is 14. Then add 9.",
                why: { 14: "Add the 9 too.", 22: "8 + 6 is 14. 14 + 9. Count again." },
                showText: pv("Watch: put the ones together. 23 ones."),
                praise: "Yes! 8 + 6 + 9 = 23.",
                look: LOOK.threeO,
              },
              {
                prompt: pv("23 ones make ☐ new tens and 3 ones."),
                answer: 2,
                tone: "c",
                picture: checkPic(q3.frames, q3.at.ones, q3.at.newTens, ofKind("cube")),
                // Round 2 (E2-09): no "each 10 ones".
                nudge: pv("10 ones make a new ten. Then 10 more ones make another."),
                why: { 1: pv("23 ones is more than 20. Make another ten."), 3: pv("3 ones are left. How many tens did the rest make?"), 20: "Count the new tens: 1, 2 …" },
                showText: pv("Watch: 10 ones make a new ten. 10 more ones make another. 2 new tens."),
                praise: pv("Yes! 2 new tens and 3 ones."),
                look: LOOK.newTens,
              },
              {
                prompt: (
                  <>
                    <DigitsSum nums={[18, 26, 29]} /> = ☐
                  </>
                ),
                answer: 73,
                tone: "c",
                picture: checkPic(q3.frames, q3.at.newTens, q3.at.end),
                nudge: pv("5 tens and 2 new tens. Then 3 ones."),
                why: { 63: "There are 2 new tens. Count both.", 53: "Count the 2 new tens too.", 523: pv("You wrote 5, then 23. 10 ones make a new ten.") },
                showText: pv("Watch: 7 tens, 3 ones. 73."),
                praise: "Yes! 18 + 26 + 29 = 73.",
                look: LOOK.newTens,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={
              <>
                <DigitsSum nums={[34, 12, 16, 25]} />. Look at the <T3 tone="b">ones</T3>. Which two make 10?
              </>
            }
            picture={(m) => <StillFrame frames={q4.frames} k={q4.at.start} ring={m === "wrong" ? inRows("cube") : undefined} />}
            showPicture={<ShowPlay frames={q4.frames} from={q4.at.start} to={q4pair} />}
            options={[
              { id: "4-6", label: <T3 tone="b">4 and 6</T3> },
              { id: "2-5", label: <T3 tone="b">2 and 5</T3> },
              { id: "4-2", label: <T3 tone="b">4 and 2</T3> },
            ]}
            answer="4-6"
            why={{ "2-5": "2 + 5 is 7, not 10.", "4-2": "4 + 2 is 6, not 10." }}
            showText={pv("Watch: 4 and 6 make 10. A new ten.")}
            praise="Yes! 4 + 6 = 10."
            look={LOOK.findTen}
            then={[
              {
                prompt: onesPrompt(placeSums([34, 12, 16, 25]), [4, 6, 2, 5]),
                answer: 17,
                tone: "b",
                picture: checkPic(q4.frames, q4pair, q4.at.ones, inRows("cube")),
                nudge: "4 and 6 make 10. Then add 2 and 5.",
                why: { 10: "Add the 2 and the 5 too.", 7: "Add the 10 too." },
                showText: pv("Watch: 10 and 7 more. 17 ones."),
                praise: "Yes! 10 + 2 + 5 = 17.",
                look: LOOK.findTen,
              },
              {
                prompt: (
                  <>
                    <DigitsSum nums={[34, 12, 16, 25]} /> = ☐
                  </>
                ),
                answer: 87,
                tone: "c",
                picture: checkPic(q4.frames, q4.at.ones, q4.at.end),
                nudge: pv("Count the sticks by 10s. Then the cubes."),
                why: { 77: "Count the new ten too.", 717: pv("You wrote 7, then 17. 10 ones make a new ten.") },
                showText: pv("Watch: 8 tens, 7 ones. 87."),
                praise: "Yes! 34 + 12 + 16 + 25 = 87.",
                look: LOOK.findTen,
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
      pairLabel="38 + 25 and 16 + 27 + 19"
      examples={[
        {
          id: "two",
          label: "38 + 25",
          spot: LOOK.two.target,
          frames: exTwo.frames,
          moreSpots: [
            { spot: LOOK.twoT.target, lookFrom: exTwo.at.tens },
            { spot: LOOK.twoO.target, lookFrom: exTwo.at.ones },
            { spot: LOOK.twoEnd.target, lookFrom: exTwo.at.ones + 1 },
          ],
        },
        {
          id: "three",
          label: "16 + 27 + 19",
          spot: LOOK.three.target,
          moreSpots: [
            { spot: LOOK.threeT.target, lookFrom: exThree.at.tens },
            { spot: LOOK.threeO.target, lookFrom: exThree.at.ones },
            { spot: LOOK.newTens.target, lookFrom: exThree.at.ones },
          ],
          // Round 1 (E1-11): every step, ending with the decided "40 + 22 = 62".
          frames: exThree.frames,
        },
        {
          id: "findTen",
          label: "Find a ten first",
          spot: LOOK.findTen.target,
          // Round 2 (E2-06): "ones" is a place, never a pronoun (E1-09's words); said once.
          frames: addFrames(EX_FOUR, { F: 26, pairs: [[0, 2], [1, 3]], start: "23 + 15 + 17 + 25. Look at the ones. Find two that make 10." }).frames,
        },
      ]}
    />
  );
}

const TRY_DEFAULTS = [45, 29, 13, 11];

function TryIt() {
  // 45 + 29 = 74 (a new ten); not a Check answer. 4 numbers: 98 (≤ 99).
  const [count, setCount] = useState<"2" | "3" | "4">("2");
  const [vals, setVals] = useState<number[]>(TRY_DEFAULTS);
  const [run, setRun] = useState(0);
  const k = Number(count);
  const nums = vals.slice(0, k);
  const sum = nums.reduce((a, b) => a + b, 0);
  const s = placeSums(nums);
  const { frames } = addFrames(nums, { F: k === 4 ? 26 : 30 });
  const setVal = (i: number, v: number) => {
    setVals((old) => old.map((x, j) => (j === i ? v : x)));
    setRun(0);
  };
  return (
    <div {...lookHereSpot("u3-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Pick 2, 3 or 4 numbers. Then tap Watch.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="How many numbers"
          value={count}
          onChange={(v) => {
            setCount(v);
            setVals(TRY_DEFAULTS);
            setRun(0);
          }}
          options={[
            { id: "2", label: "2" },
            { id: "3", label: "3" },
            { id: "4", label: "4" },
          ]}
        />
      </div>
      <div className="control-row" data-readaloud-part>
        {nums.map((v, i) => (
          // The sum stays at 99 or less: each number's top is 99 minus the others.
          <Stepper key={i} label={`Number ${i + 1}`} value={v} min={10} max={Math.min(99, 99 - (sum - v))} onChange={(x) => setVal(i, x)} tone="c" />
        ))}
        <button type="button" className="btn primary" onClick={() => setRun((r) => r + 1)}>
          ▶️ Watch
        </button>
      </div>
      <div style={{ maxWidth: 480 }}>{run ? <StepPlay key={run} frames={frames} /> : <StillFrame frames={frames} k={0} work={false} />}</div>
      {run > 0 && (
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>
          <T3 tone="a">Tens: {s.tSum}.</T3> <T3 tone="b">Ones: {s.oSum}.</T3> {nums.join(" + ")} = {s.total}.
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
      <TryIt />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <AddingCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const ADD_BUCKETS = ["two", "twoNewTen", "three", "four", "manyOnes", "findTen"] as const;
export type AddBucket = (typeof ADD_BUCKETS)[number];

function tensStep(s: PlaceSums): NumberStep {
  const t = s.tSum / 10;
  return {
    kind: "number",
    prompt: tensPrompt(s),
    hint: pv("Count the sticks by 10s."),
    showMe: pv(`Put the tens together. ${tensW(t)} is ${s.tSum}.`),
    explain: <T3 tone="a">Tens: {s.tv.join(" + ")} = {s.tSum}.</T3>,
    answer: s.tSum,
    tone: "a",
    diagnose: (v) => (v === t ? `You typed ${t}. Count the tens by 10s.` : v === s.oSum ? "Add the tens, not the ones." : null),
  };
}

function onesStep(s: PlaceSums, order?: number[]): NumberStep {
  const two = s.ov.length === 2;
  const big = Math.max(...s.ov);
  const small = Math.min(...s.ov);
  return {
    kind: "number",
    prompt: onesPrompt(s, order),
    // Round 1 (C1-12): over 10, make a ten (MG2's words).
    // Round 2 (E2-14): name the pair that makes 10 (the step above found it).
    hint: two ? onesFactHint(big, small) : order ? `${order[0]} + ${order[1]} is 10. Then add the rest.` : "Add two at a time. Look for a 10.",
    showMe: pv(`Put the ones together. ${onesW(s.oSum)}.`),
    explain: <T3 tone="b">Ones: {(order ?? s.ov).join(" + ")} = {s.oSum}.</T3>,
    answer: s.oSum,
    tone: "b",
    diagnose: (v) => (v === s.tSum ? "Add the ones, not the tens." : null),
  };
}

function newTensStep(s: PlaceSums): NumberStep {
  return {
    kind: "number",
    // Round 1 (C1-14): the Check's frame ("23 ones make ☐ new tens and 3 ones.").
    // Round 2 (E2-10): no "and 0 ones" (20 or 30 ones).
    prompt: pv(s.oSum % 10 ? `${s.oSum} ones make ☐ new tens and ${onesW(s.oSum % 10)}.` : `${s.oSum} ones make ☐ new tens.`),
    // Round 2 (E2-09): no "each 10 ones".
    hint: pv("10 ones make a new ten. Then 10 more ones make another."),
    showMe: pv(`10 ones make a new ten. ${s.newTens === 2 ? "10 more ones make another." : "10 more make another, and another."} ${s.newTens} new tens.`),
    explain: pv(s.oSum % 10 ? `${s.oSum} ones = ${s.newTens} tens and ${onesW(s.oSum % 10)}.` : `${s.oSum} ones = ${s.newTens} tens.`),
    answer: s.newTens,
    tone: "c",
    // Round 1 (E1-10): true at every value (20 ones too).
    diagnose: (v) => (v === 1 ? `${onesW(s.oSum - 10)} are still left. Make another ten.` : v === s.oSum % 10 ? "That is the ones. How many new tens?" : null),
  };
}

function totalStep(s: PlaceSums): NumberStep {
  const left = s.oSum % 10;
  return {
    kind: "number",
    prompt: (
      <>
        So <DigitsSum nums={s.nums} /> = ?
      </>
    ),
    // Round 1 (E1-13): "50 and 8 more ones."
    hint: s.oSum >= 10 ? pv(`${s.tSum} and ${s.oSum}. 10 ones make a new ten.`) : pv(`${s.tSum} and ${s.oSum} more ${s.oSum === 1 ? "one" : "ones"}.`),
    showMe: pv(`${s.tSum} + ${s.oSum} = ${s.total}.`),
    explain: `${s.tSum} + ${s.oSum} = ${s.total}.`,
    answer: s.total,
    tone: "c",
    diagnose: (v) => {
      if (s.oSum >= 10 && v === s.tSum + left) return s.newTens > 1 ? "Count the new tens too." : "Count the new ten too.";
      // Round 1 (E1-02): say what was written, not "side by side".
      if (s.oSum >= 10 && v === Number(`${s.tSum / 10}${s.oSum}`)) return `You wrote ${s.tSum / 10}, then ${s.oSum}. 10 ones make a new ten.`;
      if (s.newTens > 1 && v === s.total - 10) return "There is more than 1 new ten. Count them all.";
      if (v === s.tSum) return "Add the ones too.";
      return null;
    },
  };
}

function addProblem(bucket: Exclude<AddBucket, "findTen">): Problem {
  const nums =
    bucket === "two"
      ? drawTwo(false)
      : bucket === "twoNewTen"
        ? drawTwo(true)
        : bucket === "three"
          ? drawMany(3, "teen")
          : bucket === "four"
            ? drawMany(4, pick(["under", "teen"] as const))
            : drawMany(pick([3, 4] as const), "many");
  const s = placeSums(nums);
  const { frames, at } = addFrames(nums, { F: nums.length === 4 ? 26 : 30 });
  const plan: StepPlan[] = [
    { from: at.start, to: at.tens, ring: inRows("stick") },
    { from: at.tens, to: at.ones, ring: inRows("cube") },
  ];
  const steps: NumberStep[] = [tensStep(s), onesStep(s)];
  if (bucket === "manyOnes") {
    plan.push({ from: at.ones, to: at.newTens, ring: ofKind("cube") });
    steps.push(newTensStep(s));
    plan.push({ from: at.newTens, to: at.end });
  } else plan.push({ from: at.ones, to: at.end, ring: ofKind("cube") });
  steps.push(totalStep(s));
  steps.forEach((st, i) => (st.showMeHoldMs = showMs(frames, plan[i].from, plan[i].to)));
  // Round 1 (C1-02): half the draws are words only at first, as in the Test; the blocks come in as help.
  const bare = Math.random() < 0.5;
  return {
    // Round 1 (E1-13): digits, as in "Add 3 numbers".
    title: `Add ${nums.length} numbers`,
    bucket,
    story: (
      <>
        Add: <DigitsSum nums={nums} />
      </>
    ),
    visual: bare ? wordFirst(planVisual(frames, plan), steps.length) : planVisual(frames, plan),
    steps,
    wrapUp: (
      <>
        <T3 tone="a">Tens: {s.tSum}.</T3> <T3 tone="b">Ones: {s.oSum}.</T3> {s.tSum} + {s.oSum} = {s.total}.
      </>
    ),
  };
}

/** Find a ten first: pick the two ones that make 10, then add the ones and the total. */
function findTenProblem(): Problem {
  const { nums, pair } = drawFindTen();
  const s = placeSums(nums);
  const [i, j] = pair;
  const { frames, at } = addFrames(nums, { F: 26, pairs: [pair] });
  const pairDone = at.tens + 2;
  const rest = s.ov.filter((_, k) => k !== i && k !== j);
  // Wrong pairs: other pairs of ones (none makes 10); one key per value pair.
  const label = (a: number, b: number) => `${a} and ${b}`;
  const rightLabel = label(s.ov[i], s.ov[j]);
  const wrongs: string[] = [];
  const seen = new Set([[s.ov[i], s.ov[j]].sort().join("-")]);
  for (const [x, y] of shuffle([
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
  ])) {
    const key = [s.ov[x], s.ov[y]].sort().join("-");
    if (seen.has(key) || s.ov[x] + s.ov[y] === 10) continue;
    seen.add(key);
    wrongs.push(label(s.ov[x], s.ov[y]));
    if (wrongs.length === 2) break;
  }
  const order = [s.ov[i], s.ov[j], ...rest];
  const plan: StepPlan[] = [
    { from: at.start, to: pairDone, ring: inRows("cube") },
    { from: pairDone, to: at.ones, ring: inRows("cube") },
    { from: at.ones, to: at.end },
  ];
  const pickStep: Step = choice(
    {
      // Round 1 (E1-09): "ones" is never a pronoun.
      prompt: pv("Look at the ones. Which two make 10?"),
      hint: pv("Look at the ones. Add two at a time."),
      showMe: pv(`${s.ov[i]} and ${s.ov[j]} make 10. A new ten.`),
      showMeHoldMs: showMs(frames, plan[0].from, plan[0].to),
      explain: `${s.ov[i]} + ${s.ov[j]} = 10.`,
    },
    rightLabel,
    wrongs
  );
  const ones = onesStep(s, order);
  const total = totalStep(s);
  ones.showMeHoldMs = showMs(frames, plan[1].from, plan[1].to);
  total.showMeHoldMs = showMs(frames, plan[2].from, plan[2].to);
  const bare = Math.random() < 0.5; // Round 1 (C1-02), as above.
  return {
    title: "Find a ten first",
    bucket: "findTen",
    story: (
      <>
        Add: <DigitsSum nums={nums} />
      </>
    ),
    visual: bare ? wordFirst(planVisual(frames, plan), 3) : planVisual(frames, plan),
    steps: [pickStep, ones, total],
    wrapUp: (
      <>
        <T3 tone="b">
          {s.ov[i]} + {s.ov[j]} = 10.
        </T3>{" "}
        {s.tSum} + {s.oSum} = {s.total}.
      </>
    ),
  };
}

export function addingProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as AddBucket) ?? pick(ADD_BUCKETS);
  if (bucket === "findTen") return findTenProblem();
  return addProblem(bucket);
}

export const addingFourTwoDigitNumbers: Unit = {
  id: "addingFourTwoDigitNumbers",
  title: "Adding Two-Digit Numbers",
  // Round 1 (E1-13): not "4 two-digit" (two numbers in a row).
  goal: "Add 2, 3 or 4 numbers like 38. Add the tens. Add the ones. Put them together.",
  standard: "2.NBT.5, 2.NBT.6",
  keyIdea: (
    <>
      <p>{pv("Put the tens together. Put the ones together. 10 ones make a new ten.")}</p>
      <p>
        <T3 tone="a">Tens: 30 + 20 = 50.</T3> <T3 tone="b">Ones: 8 + 5 = 13.</T3> 50 + 13 = 63.
      </p>
      <p>{pv("23 ones make 2 new tens and 3 ones.")}</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [{ label: "Adding Two-Digit Numbers", make: addingProblem, buckets: [...ADD_BUCKETS], bucketNames: { two: "Two numbers", twoNewTen: "Two numbers: a new ten", three: "Three numbers", four: "Four numbers", manyOnes: "Lots of ones", findTen: "Find a ten first" } }],
  requiredBuckets: [...ADD_BUCKETS],
  test: addingFourTwoDigitNumbersTest,
};
