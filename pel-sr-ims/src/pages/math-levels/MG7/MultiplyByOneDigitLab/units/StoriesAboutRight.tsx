import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { matFrames, roundFrames, storyFrames } from "../diagrams/mbScenes";
import { checkPic, hold, num, planVisual, yesNo, CHECKER, NAMES } from "../mbKit";
import { drawAbout, drawStory, roundIt, roundUnit } from "../mbLogic";
import { GROUP_STORIES, ROW_STORIES } from "../stories";
import { storiesAboutRightTest } from "./StoriesAboutRightTest";

// ============================================================================
// Unit 5: Stories and "Is It About Right?" (kept, 8A). Built 2026-12-11 from
// the approved plan. Find the equal groups in a story; check an answer by
// rounding (MG6 words: never a number ending in 5, never "which ten is
// closer" about a middle number). Stories never print the computation; the
// hint after a miss may. Watch numbers 7 bags of 36 marbles, 252 about 280.
// ============================================================================

export const UNIT_ID = "storiesAboutRight";

export const LOOK = {
  groups: { target: "u5-groups", label: "Explore: 7 bags of 36", say: "Look here. Find the equal groups. How many in each?" },
  turn: { target: "u5-turn", label: "Explore: 7 bags of 36", say: "Look here. 7 groups of 36 is 36 × 7." },
  round: { target: "u5-round", label: "Explore: Is it about right?", say: "Look here. Round to the nearest ten." },
  est: { target: "u5-est", label: "Explore: Is it about right?", say: "Look here. Multiply the rounded number. Is the answer close?" },
  // Round 2, E2-29: no "estimate" (not taught); the Watch's own numbers.
  far: { target: "u5-far", label: "Explore: Is it about right?", say: "Look here. 2142 is far from 280. It is not about right." },
  // Round 2, C2-13: the multiplying itself (36 × 7 on a place mat).
  mult: { target: "u5-mult", label: "Explore: 36 × 7 on a place mat", say: "Look here. Start at the ones. Carry to the next place." },
};

const exStory = storyFrames(7, 36, "marbles", "bags");
// Round 1, C1-07: the Watch shows both answers: 252 is about right, Ben's 2142 is not (Watch-only numbers).
const exRound = roundFrames(36, 7, 252, { far: { who: CHECKER.u5, claim: 2142 } });
const exMat = matFrames(36, 7);

// ============================================================================
// CHECK FOR UNDERSTANDING (plan, round 1 A2): 48 crayons in each of 6 boxes;
// Ben says 52 × 7 = 664 (round, estimate, Yes / No, then the answer).
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const box = storyFrames(6, 48, "crayons", "boxes");
  const rd = roundFrames(52, 7, 664);
  const m52 = matFrames(52, 7);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="A box has 48 crayons. There are 6 boxes. How many crayons in all?"
            answer={288}
            tone="c"
            picture={checkPic(box.frames, { ask: box.at.start, from: box.at.groups, to: box.at.end, ring: idStarts("sb") }, { words: true, label: "6 boxes of 48 crayons" })}
            nudge="6 equal groups of 48. That is 48 × 6."
            why={{ 54: "Multiply. Do not add.", 248: "8 × 6 = 48. Carry the 4 tens.", 2448: "Add the carry. Do not write the parts side by side." }}
            showText="Watch: 6 groups of 48 = 48 × 6 = 288."
            praise="Yes! 288 crayons."
            look={LOOK.groups}
            onComplete={done}
          />
        ),
        // Round 1, A2 (Mr. Lee 2026-12-11): Q2 has its own numbers (not Q1's 48 × 6, not a Watch number). E1-14: one question, asked last.
        (done) => (
          <TypeCheck
            n={2}
            prompt={`${CHECKER.u5} says 52 × 7 = 664. Check it by rounding. Round 52 to the nearest ten: ☐`}
            answer={50}
            tone="c"
            picture={checkPic(rd.frames, { ask: rd.at.start, from: rd.at.between, to: rd.at.closer, ring: idStarts("tlo", "thi") }, { label: "52 on a number line" })}
            nudge="52 is between 50 and 60. Which is it closer to?"
            why={{ 60: "52 is closer to 50.", 52: "Round it: 50 or 60?" }}
            showText="Watch: 52 is between 50 and 60. It is closer to 50."
            praise="Yes! 52 is about 50."
            look={LOOK.round}
            then={[
              {
                prompt: "50 × 7 = ☐",
                answer: 350,
                tone: "c",
                picture: checkPic(rd.frames, { ask: rd.at.closer, from: rd.at.est, to: rd.at.est, ring: idStarts("lhi", "llo") }),
                nudge: "5 × 7 = 35. So 50 × 7 is 35 tens.",
                why: { 35: "35 tens, not 35.", 57: "Multiply. Do not add." },
                showText: "Watch: 50 × 7 = 350.",
                praise: "Yes! The answer is about 350.",
                look: LOOK.est,
              },
              {
                prompt: "Is 664 about right?",
                answer: "no",
                options: [
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ],
                picture: checkPic(rd.frames, { ask: rd.at.est, from: rd.at.verdict, to: rd.at.verdict }),
                nudge: "Is 664 close to 350?",
                why: { yes: "664 is far from 350." },
                showText: "Watch: 664 is far from 350. It is not about right.",
                praise: "Right! 664 is far from 350.",
                look: LOOK.far,
              },
              {
                prompt: "52 × 7 = ☐",
                answer: 364,
                tone: "c",
                picture: checkPic(m52.frames, { ask: m52.at.ba, from: m52.at.mult[0], to: m52.at.combine }, { words: true, label: "52 × 7 on a place mat" }),
                nudge: "2 × 7 = 14: write 4, carry 1. 5 × 7 = 35, + 1.",
                why: { 664: "That is Ben's answer. It is not about right.", 354: "Add the carry.", 3514: "Add the carry. Do not write the parts side by side." },
                showText: "Watch: 52 × 7 = 364. 364 is close to 350.",
                praise: "Yes! 364. That is close to 350.",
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

// ============================================================================
// EXPLORE
// ============================================================================

function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="A story, and is it about right?"
      examples={[
        { id: "story", label: "7 bags of 36 marbles", spot: LOOK.groups.target, lookFrom: exStory.at.groups, frames: exStory.frames, moreSpots: [{ spot: LOOK.turn.target, lookFrom: exStory.at.turn }] },
        {
          id: "round",
          label: "Is it about right? 252 and 2142",
          spot: LOOK.round.target,
          lookFrom: exRound.at.between,
          frames: exRound.frames,
          moreSpots: [
            { spot: LOOK.est.target, lookFrom: exRound.at.est },
            ...(exRound.at.far !== undefined ? [{ spot: LOOK.far.target, lookFrom: exRound.at.far }] : []),
          ],
        },
        // Round 2, C2-13: the multiplying has its own Watch (the Check's last step points here).
        { id: "mult", label: "36 × 7 on a place mat", spot: LOOK.mult.target, lookFrom: exMat.at.mult[0], frames: exMat.frames },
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

export const U5_BUCKETS = ["groupsStory", "rowsStory", "aboutRight"] as const;

function storyProblem(rows: boolean): Problem {
  const [n, m] = drawStory();
  const st = pick(rows ? ROW_STORIES : GROUP_STORIES);
  const who = pick(NAMES);
  const { frames, at } = storyFrames(m, n, st.things, st.holder);
  const steps: Step[] = [
    num(rows ? "How many rows?" : "How many equal groups?", m, { hint: `Find the number of ${st.holder} in the story.`, explain: `${m} ${st.holder}.`, diagnose: (v) => (v === n ? `That is how many in each. How many ${st.holder}?` : null) }),
    // Round 1, E1-13: "on one shelf", "in one row" (the story's own word).
    num(rows ? "How many in each row?" : "How many in each group?", n, { hint: `Find how many ${st.things} are ${st.one}.`, explain: `${n} ${st.things} in each.`, diagnose: (v) => (v === m ? `That is how many ${st.holder}.` : null) }),
    num(st.ask, n * m, {
      hint: `${m} ${rows ? "rows" : "groups"} of ${n}. That is ${n} × ${m}.`,
      explain: `${n} × ${m} = ${n * m}. ${n * m} ${st.things}.`,
      diagnose: (v) => (v === n + m ? "Multiply. Do not add." : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.start, to: at.groups, ring: idStarts("sb") },
    { ask: at.groups, from: at.groups, to: at.groups, ring: idStarts("sl") },
    { ask: at.groups, from: at.turn, to: at.end, ring: idStarts("sb") },
  ];
  hold(steps, frames, plan);
  return {
    title: rows ? "Rows story" : "Equal groups story",
    bucket: rows ? "rowsStory" : "groupsStory",
    story: `${st.text(n, m, who)} ${st.ask}`,
    steps,
    // A story starts with words only; the picture comes in when help is needed.
    visual: planVisual(frames, plan, { words: true, label: `${m} ${st.holder} of ${n}` }),
    wrapUp: `${n} × ${m} = ${n * m}. ${n * m} ${st.things} in all.`,
  };
}

function aboutProblem(): Problem {
  const right = Math.random() < 0.5;
  const { n, m, claim, est } = drawAbout(right);
  // Round 1, E1-10: the checker in Unit 5 is always Ben.
  const who = CHECKER.u5;
  const R = roundIt(n);
  const unit = roundUnit(n) === 10 ? "ten" : "hundred";
  const lo = Math.floor(n / roundUnit(n)) * roundUnit(n);
  const o = n % 10;
  const { frames, at } = roundFrames(n, m, claim);
  const mat = matFrames(n, m);
  const steps: Step[] = [
    num(`Round ${n} to the nearest ${unit}.`, R, {
      hint: `${n} is between ${lo} and ${lo + roundUnit(n)}. Which is it closer to?`,
      explain: `${n} is about ${R}.`,
      diagnose: (v) => (v === n ? `Round it: ${lo} or ${lo + roundUnit(n)}?` : v === lo || v === lo + roundUnit(n) ? `${n} is closer to the other one.` : null),
    }),
    num(`${R} × ${m} = ☐`, est, { hint: `${R / roundUnit(n)} × ${m}, then that many ${unit}s.`, explain: `${R} × ${m} = ${est}. The answer is about ${est}.` }),
    yesNo(`Is ${claim} about right?`, right, {
      hint: `Is ${claim} close to ${est}?`,
      explain: right ? `Yes! ${claim} is close to ${est}.` : `Right! ${claim} is far from ${est}.`,
      showMe: right ? `${claim} is close to ${est}. It is about right.` : `${claim} is far from ${est}. It is not about right.`,
    }),
    // Round 2, M2 (C2-02): both kinds have 4 steps, so the step meter can't tell Yes from No. A right
    // claim checks its ones (real work, never the claim's own number); a wrong claim goes on to n × m.
    right
      ? // Round 3, E3-39: the words name the number the blank asks (the ones of n), and no "too" after a number.
        num(`Check the last digit. Multiply the ones: ${o} × ${m} = ☐`, o * m, {
          hint: `Use the times fact ${o} × ${m}.`,
          explain: `${o} × ${m} = ${o * m}. ${who}'s answer also ends in ${(o * m) % 10}.`,
          diagnose: (v) => (v === o + m ? "Multiply. Do not add." : v === (o * m) % 10 && v !== o * m ? `Type all of ${o} × ${m}.` : null),
        })
      : num(`${n} × ${m} = ☐`, n * m, {
          hint: "Start at the ones. Carry to the next place.",
          explain: `${n} × ${m} = ${n * m}. That is close to ${est}.`,
          diagnose: (v) => (v === claim ? `That is ${who}'s answer. It is not about right.` : null),
        }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.between, to: at.closer, ring: idStarts("tlo", "thi") },
    { ask: at.closer, from: at.est, to: at.est, ring: idStarts("ln", "dot") },
    { ask: at.est, from: at.verdict, to: at.verdict, playOnMiss: true },
    // Round 2, C2-13: the last step's Show me multiplies on a place mat (it was one still frame).
    right ? { ask: mat.at.ba, from: mat.at.mult[0], to: mat.at.mult[0], ring: idStarts("md0"), frames: mat.frames } : { ask: mat.at.ba, from: mat.at.mult[0], to: mat.at.combine, frames: mat.frames },
  ];
  hold(steps, frames, plan);
  return {
    title: "Is it about right?",
    bucket: "aboutRight",
    // Round 1, E1-14 / E1-24: the same "says" frame as Units 1–4.
    story: `${who} says ${n} × ${m} = ${claim}. Is it about right? Round to check.`,
    steps,
    visual: planVisual(frames, plan, { label: `${n} on a number line` }),
    wrapUp: right ? `${claim} is close to ${est}. ${n} × ${m} = ${n * m}.` : `${n} × ${m} = ${n * m}. About ${est}.`,
  };
}

export const storiesAboutRight: Unit = {
  id: UNIT_ID,
  title: "Stories and Is It About Right?",
  goal: "Find the equal groups in a story. Check your answer by rounding.",
  standard: "3.OA.8, 3.NBT.1, 4.NBT.5",
  keyIdea: (
    <>
      <p>Find the equal groups: how many groups, and how many in each. Multiply.</p>
      <p>To check, round the bigger number. Multiply. Your answer should be close. Far from it? Check your work again.</p>
    </>
  ),
  preview: () => <Still frames={exStory.frames} k={exStory.at.groups} label="Bags of marbles" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Equal groups story", make: () => storyProblem(false), buckets: ["groupsStory"] },
    { label: "Rows story", make: () => storyProblem(true), buckets: ["rowsStory"] },
    { label: "Is it about right?", make: () => aboutProblem(), buckets: ["aboutRight"] },
  ],
  requiredBuckets: [...U5_BUCKETS],
  test: storiesAboutRightTest,
};
