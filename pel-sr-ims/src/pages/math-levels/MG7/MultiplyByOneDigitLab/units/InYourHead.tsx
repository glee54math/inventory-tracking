import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { headFrames, matFrames } from "../diagrams/mbScenes";
import { HeadCheck, headProblem } from "../checks";
import { checkPic, hold, num, planVisual, yesNo, YN, CHECKER } from "../mbKit";
import { drawHead, faded, work, wrongAnswers, type HeadKind } from "../mbLogic";
import { inYourHeadTest } from "./InYourHeadTest";

// ============================================================================
// Unit 4: In Your Head (right to left, one line). Built 2026-12-11 from the
// approved plan. Help levels (6A): early, side facts + the head cloud; later,
// the head cloud only; Tests, one answer box. Watch number 345 × 6.
// ============================================================================

export const UNIT_ID = "inYourHead";

export const LOOK = {
  ones: { target: "u4-ones", label: "Explore: 345 × 6 in your head", say: "Look here. Start at the ones. Write one digit. Keep the rest in your head." },
  tens: { target: "u4-tens", label: "Explore: 345 × 6 in your head", say: "Look here. Multiply, then add what you kept." },
  end: { target: "u4-end", label: "Explore: 345 × 6 in your head", say: "Look here. The last place: write all of it." },
};

const exHead = headFrames(345, 6);

// ============================================================================
// CHECK FOR UNDERSTANDING (plan): 23 × 4 with the cloud; 58 × 6 one fact at a
// time; 238 × 7 with no help on screen; Sam says 63 × 5 = 3015.
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const f58 = matFrames(58, 6);
  const f238 = matFrames(238, 7);
  const sam = headFrames(63, 5);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => <HeadCheck q={1} n={23} m={4} prompt="In your head: 23 × 4. Type what you keep in the cloud." look={LOOK.ones} onComplete={done} />,
        (done) => (
          <TypeCheck
            n={2}
            prompt="In your head: 58 × 6. Start at the ones: 8 × 6 = ☐"
            answer={48}
            tone="b"
            picture={checkPic(f58.frames, { ask: f58.at.ba, from: f58.at.mult[0], to: f58.at.mult[0], ring: idStarts("md0") }, { words: true, label: "58 × 6 on a place mat" })}
            nudge="Use the times fact 8 × 6."
            why={{ 14: "Multiply. Do not add.", 42: "That is 7 × 6. One more 6." }}
            showText="Watch: 8 × 6 = 48."
            praise="Yes! 8 × 6 = 48."
            look={LOOK.ones}
            then={[
              {
                prompt: "Write the 8. Keep ☐ in your head.",
                answer: 4,
                tone: "c",
                picture: checkPic(f58.frames, { ask: f58.at.mult[0], from: f58.at.rewrite[0], to: f58.at.rewrite[0], ring: idStarts("mv0") }, { words: true }),
                nudge: "48 is 4 tens and 8 ones. Keep the tens.",
                why: { 8: "You wrote the 8. Keep the tens.", 48: "Keep only the tens." },
                showText: "Watch: 48. Write 8, keep 4.",
                praise: "Yes! Keep 4.",
                look: LOOK.ones,
              },
              {
                prompt: "58 × 6 = ☐",
                answer: 348,
                tone: "c",
                picture: checkPic(f58.frames, { ask: f58.at.rewrite[0], from: f58.at.mult[1], to: f58.at.combine, ring: idStarts("md1", "ch1") }, { words: true }),
                nudge: "Tens: 5 × 6, then add the 4 you kept. Write it in front of the 8.",
                why: { 308: "Add the 4 you kept.", 3048: "5 × 6 + 4 = 34. Write 34 in front of the 8." },
                showText: "Watch: 5 × 6 = 30. 30 + 4 = 34. Write 34. 348.",
                praise: "Yes! 58 × 6 = 348.",
                look: LOOK.tens,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="238 × 7 = ☐"
            answer={1666}
            tone="c"
            picture={checkPic(f238.frames, { ask: f238.at.ba, from: f238.at.mult[0], to: f238.at.combine, ring: idStarts("md") }, { words: true, label: "238 × 7 on a place mat" })}
            nudge="Start at the ones: 8 × 7. Write one digit, keep the rest. Then the tens, then the hundreds."
            why={{ 1416: "Add what you kept each time.", 142156: "Add what you kept. Do not write the parts side by side." }}
            showText="Watch: 8 × 7 = 56: write 6, keep 5. 3 × 7 = 21, + 5 = 26: write 6, keep 2. 2 × 7 = 14, + 2 = 16: write 16. 1666."
            praise="Yes! 238 × 7 = 1666."
            look={LOOK.tens}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Sam says 63 × 5 = 3015. Is Sam right?"
            showPicture={<Still frames={sam.frames} k={sam.at.place[0]} label="63 × 5 in your head" />}
            options={YN}
            answer="no"
            why={{ yes: "Sam wrote 30 and 15 side by side. Keep the 1 from 15 in your head and add it to the tens." }}
            // Round 1, C1-05: the show line stops before the tens (the next box asks 63 × 5).
            showText="Watch: 3 × 5 = 15. Write 5, keep 1. Sam did not keep the 1."
            praise="Right! Sam wrote 30 and 15 side by side."
            look={LOOK.ones}
            then={[
              {
                prompt: "63 × 5 = ☐",
                answer: 315,
                tone: "c",
                // Round 2, C2-13: Show me plays the tens step (6 × 5 + 1) to the end, not one still.
                picture: (mode) => (mode === "ask" ? null : checkPic(sam.frames, { ask: sam.at.place[0], from: sam.at.place[1], to: sam.at.end, ring: idStarts("hd") }, { label: "63 × 5 in your head" })(mode)),
                nudge: "Ones: 3 × 5 = 15. Write 5, keep 1. Tens: 6 × 5 + 1.",
                why: { 3015: "That is Sam's answer.", 305: "Add the 1 you kept." },
                showText: "Watch: 6 × 5 = 30, + 1 = 31. Write 31 in front of the 5: 315.",
                praise: "Yes! 63 × 5 = 315.",
                look: LOOK.tens,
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
      examples={[
        {
          id: "head",
          label: "345 × 6 in your head",
          spot: LOOK.ones.target,
          lookFrom: exHead.at.place[0],
          frames: exHead.frames,
          moreSpots: [
            { spot: LOOK.tens.target, lookFrom: exHead.at.place[1] },
            { spot: LOOK.end.target, lookFrom: exHead.at.place[2] },
          ],
        },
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

export const U4_BUCKETS = ["twoDigit", "threeDigit", "zeroMiddle", "over1000", "mistake"] as const;
const HEAD_BUCKETS = ["twoDigit", "threeDigit", "zeroMiddle", "over1000"] as const;

/**
 * Side by side (Sam's mistake) or right; Yes / No, then follow-ups. Round 2, M2 (C2-02): both kinds
 * have 3 steps (the step meter can't tell Yes from No): Yes / No, the ones fact, then what you keep
 * (right claim) or n × m (wrong claim). C2-05: the show-it stops at "Start at the ones", and the
 * keep step doesn't print the product's digits for the student to copy.
 */
function mistakeProblem(): Problem {
  const [n, m] = drawHead("mistake");
  // Round 1, C1-01: the claim is right half the time.
  const right = Math.random() < 0.5;
  const side = wrongAnswers(n, m).find((v) => String(v).length > String(n * m).length) ?? wrongAnswers(n, m)[0];
  const claim = right ? n * m : side;
  // Round 1, E1-10: the checker in Unit 4 is always Sam.
  const who = CHECKER.u4;
  const ws = work(n, m);
  const o = ws[0];
  const tenW = o.carryOut === 1 ? "ten" : "tens";
  // Round 3, C3-02 / C3-03: two extra frames ("3 × 4 = ?" and "3 × 4 = 12"), so the Yes/No replay and the
  // ones-fact Show me stop before the next box's answer.
  const { frames, at } = headFrames(n, m, { split: true });
  const steps: Step[] = [
    yesNo(`${who} says ${n} × ${m} = ${claim}. Is ${who} right?`, right, {
      hint: `Start at the ones: ${o.d} × ${m}. Write one digit. Did ${who} keep the rest and add it?`,
      explain: right ? `Yes! ${n} × ${m} = ${claim}.` : `Right! ${who} wrote the parts side by side.`,
      showMe: right ? `Start at the ones: ${o.d} × ${m}. ${who} kept the rest and added it.` : `Start at the ones: ${o.d} × ${m}. ${who} wrote the parts side by side.`,
    }),
    num(`Start at the ones: ${o.d} × ${m} = ☐`, o.prod, {
      hint: `Use the times fact ${o.d} × ${m}.`,
      explain: `${o.d} × ${m} = ${o.prod}.`,
      diagnose: (v) => (v === o.d + m ? "Multiply. Do not add." : null),
    }),
    right
      ? num(`Write one digit. Keep ☐ in your head.`, o.carryOut, {
          // Round 2, E2-26: "Keep the ten" when it is 1.
          hint: `${o.prod} is ${o.carryOut} ${tenW} and ${o.write} ${o.write === 1 ? "one" : "ones"}. Keep the ${tenW}.`,
          explain: `Write ${o.write}. Keep ${o.carryOut}.`,
          diagnose: (v) => (v === o.write ? `You write the ${o.write}. Keep the rest.` : v === o.prod ? `Keep only the ${tenW}.` : null),
        })
      : num(`${n} × ${m} = ☐`, n * m, {
          hint: `Write ${o.write}, keep ${o.carryOut}. Then the next place, and add what you kept.`,
          explain: `${n} × ${m} = ${n * m}.`,
          diagnose: (v) => (v === side ? "Keep the carry in your head and add it. Do not write the parts side by side." : null),
        }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.onesAsk!, to: at.onesAsk!, ring: idStarts("hd0"), playOnMiss: true },
    { ask: at.start, from: at.onesFact!, to: at.onesFact!, ring: idStarts("hd0") },
    right ? { ask: at.start, from: at.place[0], to: at.place[0], ring: idStarts("hd0") } : { ask: at.place[0], from: at.place[1], to: at.end, ring: idStarts("hd") },
  ];
  hold(steps, frames, plan);
  return {
    title: "Is it right?",
    bucket: "mistake",
    // Round 1, E1-11: no "found … in their head".
    story: `${who} did ${n} × ${m} in one line, with no steps.`,
    steps,
    visual: planVisual(frames, plan, { label: `${n} × ${m} in your head` }),
    wrapUp: `${n} × ${m} = ${n * m}.`,
  };
}

export const inYourHead: Unit = {
  id: UNIT_ID,
  title: "In Your Head",
  goal: "Start at the ones. Keep the carry in your head. Write the answer.",
  standard: "3.NBT.3, 4.NBT.5",
  keyIdea: (
    <>
      <p>Start at the ones. Multiply. Write one digit.</p>
      <p>Keep the rest in your head. Add it after you multiply the next place.</p>
    </>
  ),
  preview: () => <Still frames={exHead.frames} k={exHead.at.place[1]} label="In your head, with a head cloud" />,
  Explore,
  requiresIntro: true,
  problems: [
    {
      label: "In your head",
      make: (b) => {
        const bucket = (b as HeadKind) ?? pick(HEAD_BUCKETS);
        const [n, m] = drawHead(bucket);
        // 6A: early, the side facts; after 3 clean problems in a row, the head cloud only.
        return headProblem(n, m, bucket, { side: !faded(UNIT_ID, bucket) });
      },
      buckets: [...HEAD_BUCKETS], bucketNames: { twoDigit: "Two-digit number", threeDigit: "Three-digit number", zeroMiddle: "A 0 in the middle", over1000: "Answer over 1000" },
    },
    { label: "Is it right?", make: () => mistakeProblem(), buckets: ["mistake"] },
  ],
  requiredBuckets: [...U4_BUCKETS],
  test: inYourHeadTest,
};
