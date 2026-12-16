import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { TONE_H } from "../../../shared/anim/placeColors";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import { lookHereSpot, useLookHereRequest } from "../../../shared/lib/lookHere";
import { pointing, type NumberStep, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { pv } from "../../../shared/components/placeWords";
import { idStarts, showMs, type PicPlan } from "../../../shared/anim/StepCheck";
import { checkPic, leadIn, planVisual } from "../mfKit";
import { FactsTable, missFrames, multFrames } from "../diagrams/TensGroups";
import { drawMult, drawReverse, hundredsW, placesW, tensW, type MultKind } from "../tensLogic";
import { multiplyMultiplesOfTenTest } from "./MultiplyingByMultiplesOfTenTest";

// ============================================================================
// Unit 6: Multiplying by Tens (3.NBT.3). Built 2026-12-05 in MG6 Place Value
// from the approved mockup (_planning/reviews/MG6_PlaceValueAndFluencyTo1000Lab/),
// reviewed there in 2 rounds, then moved to the END of MG7 Multiplication
// Foundations the same day (Mr. Lee, rule page AllLabs_RuleProposals_2026-12-05
// Q3: × and the times facts are taught in this lab first). Students now know
// the facts, so the unit leans on them: 6 × 7 = 42, so 6 × 70 = 42 tens = 420.
// 70 is 7 tens; 10 tens make 1 hundred. Never the word "multiple" (decision 3).
// The times-facts table is help in Explore and after a Practice miss, never on
// a Test (decision 12). The unit id is kept. It has no Yes / No question, so
// the Q4 follow-up rule adds nothing here.
// ============================================================================

// Watch numbers (never Check numbers): 6 × 70, 5 × 60, 4 × ☐ = 280. Their answers on the way (42 tens,
// 420, 30 tens, 300, 28 tens, 70) are not Check answers either (round 1, C1-12: Check Q2 is 8 × 50).
const ex70 = multFrames(6, 7, { factWord: true });
const ex60 = multFrames(5, 6, { zero: true });
const exMiss = missFrames(4, 280);

const LOOK = {
  groups: { target: "u6-groups", label: "Explore: 6 × 70", say: "Look here. 70 is 7 tens. 6 × 7 = 42 tens." },
  hund: { target: "u6-groups-hund", label: "Explore: 6 × 70", say: "Look here. 10 tens make 1 hundred." },
  end: { target: "u6-groups-end", label: "Explore: 6 × 70", say: "Look here. 42 tens = 420." },
  zero: { target: "u6-zero", label: "Explore: 5 × 60", say: "Look here. The fact already ends in 0. Count the zeros." },
  facts: { target: "u6-facts", label: "Explore: Times facts", say: "Look here. Find the times fact." },
  missTens: { target: "u6-miss", label: "Explore: Missing number", say: "Look here. 280 is 28 tens." },
  missShare: { target: "u6-miss-share", label: "Explore: Missing number", say: "Look here. Share the tens into the groups." },
  missEnd: { target: "u6-miss-end", label: "Explore: Missing number", say: "Look here. 7 tens in each group. 70." },
};

const sticks = idStarts("s", "fl", "big");

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 4): 4 × 80, 8 × 50 (was 6 × 50; round 1,
// C1-12), 9 × 70, 3 × ☐ = 240.
// ============================================================================

function TimesTensCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = multFrames(4, 8);
  const q2 = multFrames(8, 5, { zero: true });
  const q3 = multFrames(9, 7);
  const q4 = missFrames(3, 240);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={pv("4 × 80. How many tens in all? 4 × 8 = ☐ tens")}
            answer={32}
            tone="a"
            picture={checkPic(q1.frames, { ask: q1.at.count, from: q1.at.count, to: q1.at.fact, ring: idStarts("s") }, { label: "4 groups of 8 tens" })}
            nudge={pv("80 is 8 tens. 4 groups of 8 tens.")}
            why={{ 12: "4 groups of 8 tens. Not 4 + 8.", 8: pv("That is one group. There are 4 groups.") }}
            showText={pv("Watch: 4 groups of 8 tens. 4 × 8 = 32. 32 tens.")}
            praise={pv("Yes! 32 tens.")}
            look={LOOK.groups}
            then={[
              {
                prompt: pv("32 tens = 3 hundreds and ☐ tens"),
                answer: 2,
                tone: "a",
                picture: checkPic(q1.frames, { ask: q1.at.fact, from: q1.at.fact, to: q1.at.hund, ring: idStarts("s") }),
                nudge: pv("10 tens make 1 hundred. 30 tens make 3 hundreds. How many tens are left?"),
                why: { 32: pv("3 hundreds use 30 of the tens. How many are left?"), 20: pv("Type only how many tens are left.") },
                showText: pv("Watch: 30 tens make 3 hundreds. 2 tens are left."),
                praise: pv("Yes! 3 hundreds and 2 tens."),
                look: LOOK.hund,
              },
              {
                prompt: "4 × 80 = ☐",
                answer: 320,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.hund, from: q1.at.hund, to: q1.at.end, ring: sticks }),
                nudge: pv("3 hundreds and 2 tens. 300 + 20."),
                why: { 32: pv("32 tens is not 32. What is 32 tens?"), 3200: pv("32 tens has one 0 at the end, not two. Try again."), 302: pv("2 tens is 20, not 2.") },
                showText: pv("Watch: 32 tens = 3 hundreds and 2 tens = 320."),
                praise: "Yes! 4 × 80 = 320.",
                look: LOOK.end,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={pv("8 × 50. How many tens in all?")}
            answer={40}
            tone="a"
            picture={checkPic(q2.frames, { ask: q2.at.count, from: q2.at.count, to: q2.at.fact, ring: idStarts("s") }, { label: "8 groups of 5 tens" })}
            nudge={pv("50 is 5 tens. 8 groups of 5 tens. 8 × 5.")}
            why={{ 13: "8 groups of 5 tens. Not 8 + 5.", 400: pv("That is 8 × 50. How many tens is that?") }}
            showText={pv("Watch: 8 groups of 5 tens. 8 × 5 = 40. 40 tens.")}
            praise={pv("Yes! 40 tens.")}
            look={LOOK.groups}
            then={[
              // Round 1 (C1-13): typed, not a 40 / 400 / 4000 pick (the middle one was always right).
              {
                prompt: "So 8 × 50 = ☐",
                answer: 400,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.fact, from: q2.at.fact, to: q2.at.end, ring: sticks }),
                nudge: pv("40 tens. 10 tens make 1 hundred."),
                why: { 40: pv("40 tens, not 40 ones."), 4000: pv("40 tens. 10 tens make 1 hundred. Try again.") },
                showText: pv("Watch: 8 × 5 = 40. 40 already ends in 0. 40 tens = 400. 400 has two zeros."),
                praise: "Yes! 8 × 50 = 400.",
                look: LOOK.zero,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="9 × 7 = ☐"
            answer={63}
            tone="a"
            picture={checkPic(q3.frames, { ask: q3.at.count, from: q3.at.count, to: q3.at.fact, ring: idStarts("s") }, { words: true, label: "9 groups of 7 tens" })}
            nudge="Use the times facts. 9 × 7 is the same as 7 × 9."
            why={{ 16: "9 groups of 7. Not 9 + 7.", 56: "That is 8 × 7. Add one more 7.", 72: "That is 9 × 8. Take away one 9." }}
            showText="Watch: 9 groups of 7. 9 × 7 = 63."
            praise="Yes! 9 × 7 = 63."
            look={LOOK.facts}
            then={[
              {
                prompt: "9 × 70 = ☐",
                answer: 630,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.fact, from: q3.at.fact, to: q3.at.end, ring: sticks }, { words: true }),
                nudge: pv("70 is 7 tens. 9 × 7 = 63, so 63 tens."),
                why: { 63: pv("63 tens is not 63. What is 63 tens?"), 6300: pv("63 tens has one 0 at the end, not two. Try again.") },
                showText: pv("Watch: 63 tens = 6 hundreds and 3 tens = 630."),
                praise: "Yes! 9 × 70 = 630.",
                look: LOOK.end,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={pv("240 = ☐ tens")}
            answer={24}
            tone="a"
            picture={checkPic(q4.frames, { ask: q4.at.start, from: q4.at.start, to: q4.at.tens, ring: idStarts("mf", "ms") }, { words: true, label: "240 shared into 3 groups" })}
            nudge={pv("2 hundreds is 20 tens. Then 4 more tens.")}
            why={{ 240: pv("How many tens make 240?"), 6: pv("2 hundreds is 20 tens, not 2.") }}
            showText={pv("Watch: break the hundreds. 240 is 24 tens.")}
            praise={pv("Yes! 240 = 24 tens.")}
            look={LOOK.missTens}
            then={[
              {
                prompt: pv("3 groups. 24 tens. How many tens in each group?"),
                answer: 8,
                tone: "a",
                picture: checkPic(q4.frames, { ask: q4.at.tens, from: q4.at.tens, to: q4.at.share, ring: idStarts("mb", "ms") }, { words: true }),
                nudge: "3 × ☐ = 24. Share 24 into 3 equal groups.",
                why: { 80: pv("Type how many tens, not the number."), 21: "Share them. Do not take away." },
                showText: pv("Watch: share the 24 tens. 8 tens in each group."),
                praise: pv("Yes! 8 tens in each group."),
                look: LOOK.missShare,
              },
              {
                prompt: "3 × ☐ = 240",
                answer: 80,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.share, from: q4.at.share, to: q4.at.end, ring: idStarts("gl") }, { words: true }),
                nudge: pv("8 tens in each group. 8 tens is what number?"),
                why: { 8: pv("8 tens is not 8. What is 8 tens?"), 800: pv("8 tens has one 0 at the end, not two. Try again.") },
                showText: pv("Watch: 8 tens = 80. 3 × 80 = 240."),
                praise: "Yes! 3 × 80 = 240.",
                look: LOOK.missEnd,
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
      pairLabel="6 × 70 and 5 × 60"
      examples={[
        {
          id: "groups",
          label: "6 × 70",
          spot: LOOK.groups.target,
          lookFrom: ex70.at.count,
          frames: ex70.frames,
          moreSpots: [
            { spot: LOOK.hund.target, lookFrom: ex70.at.hund },
            { spot: LOOK.end.target, lookFrom: ex70.at.result },
          ],
        },
        {
          id: "zero",
          label: "5 × 60: the times fact ends in 0",
          spot: LOOK.zero.target,
          lookFrom: ex60.at.zero,
          frames: ex60.frames,
        },
        {
          id: "miss",
          label: "Missing number: 4 × ☐ = 280",
          spot: LOOK.missTens.target,
          lookFrom: exMiss.at.tens,
          frames: exMiss.frames,
          moreSpots: [
            { spot: LOOK.missShare.target, lookFrom: exMiss.at.share },
            { spot: LOOK.missEnd.target, lookFrom: exMiss.at.each },
          ],
        },
      ]}
    />
  );
}

function FactsButton() {
  const [open, setOpen] = useState(false);
  // Check Q3's "Look here" opens the table (round 1, C1-14); no fact is marked.
  useLookHereRequest((id) => {
    if (id === LOOK.facts.target) setOpen(true);
  });
  return (
    <div {...lookHereSpot(LOOK.facts.target)} style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
      <button type="button" className="btn ghost" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        Times facts
      </button>
      {open && <FactsTable />}
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <FactsButton />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <TimesTensCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const MULT10_BUCKETS = ["byTen", "easyFact", "hardFact", "reverse", "zeroFact"] as const;
const GROUP_BUCKETS = ["byTen", "easyFact", "hardFact", "zeroFact"] as const;
type GroupBucket = (typeof GROUP_BUCKETS)[number];

const hold = (steps: Step[], frames: Parameters<typeof showMs>[0], plan: PicPlan[]) =>
  steps.forEach((st, i) => {
    const p = plan[i] && leadIn(plan[i]);
    if (p) st.showMeHoldMs = showMs(p.frames ?? frames, p.from, p.to);
  });

/** "How many tens in all?" */
function tensStep(g: number, m: number): NumberStep {
  const f = g * m;
  return {
    kind: "number",
    prompt: pv(`${g} × ${m * 10}. ${m * 10} is ${tensW(m)}. How many tens in all?`),
    hint: m === 1 ? pv(`${g} groups of 1 ten.`) : pv(`${g} groups of ${tensW(m)}. Use the fact ${g} × ${m}.`),
    showMe: pv(`${g} × ${m} = ${f}. That is ${tensW(f)}.`),
    explain: pv(`${g} × ${m} = ${f}. ${tensW(f)}.`),
    answer: f,
    tone: "a",
    diagnose: (v) => (v === g + m ? `${g} groups of ${tensW(m)}. Not ${g} + ${m}.` : v === f * 10 ? "Type how many tens." : null),
  };
}

/** "42 tens = ☐ hundreds and 2 tens" or "… 4 hundreds and ☐ tens" (one place asked, at random). */
function splitStep(f: number): NumberStep {
  const H = Math.floor(f / 10);
  const T = f % 10;
  const askH = Math.random() < 0.5;
  return {
    kind: "number",
    // Round 1 (E1-02): ☐ for a blank inside a sentence (a "?" before a word is read "question mark").
    // Round 2 (E2-29): the word after ☐ agrees with the answer ("☐ hundred" when it is 1; grammar wins).
    prompt: askH ? pv(`${f} tens = ☐ ${H === 1 ? "hundred" : "hundreds"} and ${tensW(T)}`) : pv(`${f} tens = ${hundredsW(H)} and ☐ ${T === 1 ? "ten" : "tens"}`),
    // Lead, after round 2: when the hundreds are asked, the hint doesn't say them.
    hint: askH || H === 1 ? pv(`10 tens make 1 hundred. How many hundreds can you make with ${f} tens?`) : pv(`10 tens make 1 hundred. ${H * 10} tens make ${hundredsW(H)}.`),
    showMe: pv(`${f} tens = ${hundredsW(H)} and ${tensW(T)}.`),
    explain: pv(`${f} tens = ${hundredsW(H)} and ${tensW(T)}.`),
    answer: askH ? H : T,
    tone: askH ? TONE_H : "a",
    diagnose: (v) => (askH && v === H * 100 ? "Type how many hundreds." : !askH && v === T * 10 ? "Type how many tens." : null),
  };
}

/**
 * "So 4 × 20 = ?" typed. `zero` (the fact already ends in 0, 5 × 60): typed too (round 1, C1-13; it
 * was a 30 / 300 / 3000 pick whose middle one was always right). The miss lines say how to find it,
 * never the answer (E1-03).
 */
function productStep(g: number, m: number, o: { zero?: boolean } = {}): NumberStep {
  const f = g * m;
  return {
    kind: "number",
    prompt: `So ${g} × ${m * 10} = ?`,
    hint: o.zero ? pv(`${tensW(f)}. 10 tens make 1 hundred.`) : pv(`${tensW(f)}. What number is ${tensW(f)}?`),
    showMe: o.zero ? pv(`${g} × ${m} = ${f}. ${f} already ends in 0. ${tensW(f)} = ${f * 10}. ${f * 10} has two zeros.`) : pv(`${tensW(f)} = ${f * 10}.`),
    explain: `${g} × ${m * 10} = ${f * 10}.`,
    answer: f * 10,
    tone: "c",
    diagnose: (v) =>
      v === f
        ? o.zero
          ? `${tensW(f)}, not ${f} ones. What number is ${tensW(f)}?`
          : `${tensW(f)} is not ${f}. What is ${tensW(f)}?`
        : v === f * 100
          ? `${tensW(f)} is not ${f * 100}. 10 tens make 1 hundred.`
          : null,
  };
}

function groupProblem(bucket: GroupBucket): Problem {
  const [g, m] = drawMult(bucket as MultKind);
  const f = g * m;
  const zero = bucket === "zeroFact";
  const { frames, at } = multFrames(g, m, { zero });
  const steps: Step[] = [tensStep(g, m)];
  const plan: PicPlan[] = [{ ask: at.count, from: at.count, to: at.fact, ring: idStarts("s") }];
  if (zero) {
    steps.push(productStep(g, m, { zero: true }));
    // Round 2 (C2-04): Show me plays only the "already ends in 0" line and "So …" (step 1 already did the
    // fact; the zero line is the strategy). Playing every bundle again held "Got it" for about 47 s at Slow.
    plan.push({ ask: at.fact, from: at.zero ?? at.result, to: at.end, ring: idStarts("s", "fl") });
  } else if (f >= 10) {
    steps.push(splitStep(f), productStep(g, m));
    plan.push({ ask: at.fact, from: at.fact, to: at.hund, ring: idStarts("s") }, { ask: at.hund, from: at.hund, to: at.end, ring: idStarts("s", "fl", "big") });
  } else {
    steps.push(productStep(g, m));
    plan.push({ ask: at.fact, from: at.fact, to: at.end, ring: idStarts("s", "big") });
  }
  hold(steps, frames, plan);
  return {
    title: "Multiply by tens",
    bucket,
    story: `${g} × ${m * 10}`,
    steps,
    // Half the draws are words only at first, as on the Test. The times facts come in as help after a miss or
    // the hint on the tens step, for every fact (round 1, C1-14; most "easy" facts have a 6-9). Never on a Test.
    visual: planVisual(frames, plan, {
      words: Math.random() < 0.5,
      label: `${g} groups of ${tensW(m)}`,
      extra: m > 1 ? (i, help) => (i === 0 && pointing(help, 0) ? <FactsTable /> : null) : undefined,
    }),
    wrapUp: `${g} × ${m * 10} = ${g} × ${tensW(m)} = ${tensW(f)} = ${f * 10}.`,
  };
}

function reverseProblem(): Problem {
  const { g, m, total } = drawReverse();
  const tens = total / 10;
  const { frames, at } = missFrames(g, total);
  const steps: Step[] = [
    {
      kind: "number",
      prompt: pv(`How many tens make ${total}?`),
      // Round 2 (E2-32): under 100, "60 has 6 tens" is the answer, so the hint says how to count.
      hint: total < 100 ? pv(`Count by tens to ${total}. How many tens did you count?`) : pv(`1 hundred is 10 tens. ${total} has ${placesW(Math.floor(tens / 10), tens % 10, 0)}.`),
      showMe: pv(`${total} is ${tens} tens.`),
      explain: pv(`${total} is ${tens} tens.`),
      answer: tens,
      tone: "a",
      diagnose: (v) => (v === total ? "Type how many tens." : null),
    },
    {
      kind: "number",
      prompt: pv(`${g} groups. ${tens} tens. How many tens in each group?`),
      hint: `${g} × ☐ = ${tens}. Share ${tens} into ${g} equal groups.`,
      showMe: pv(`${tensW(m)} in each group.`),
      explain: pv(`${g} × ${m} = ${tens}. ${tensW(m)} in each group.`),
      answer: m,
      tone: "a",
      diagnose: (v) => (v === m * 10 ? "Type how many tens." : v === tens - g ? "Share them. Do not take away." : null),
    },
    {
      kind: "number",
      prompt: `${g} × ☐ = ${total}`,
      hint: pv(`${tensW(m)} in each group. What number is ${tensW(m)}?`),
      showMe: pv(`${tensW(m)} = ${m * 10}. ${g} × ${m * 10} = ${total}.`),
      explain: `${g} × ${m * 10} = ${total}.`,
      answer: m * 10,
      tone: "c",
      diagnose: (v) => (v === m ? `${tensW(m)} is not ${m}. What number is ${tensW(m)}?` : v === m * 100 ? `${tensW(m)} is not ${m * 100}. What number is ${tensW(m)}?` : null),
    },
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.start, to: at.tens, ring: idStarts("mf", "ms") },
    { ask: at.tens, from: at.tens, to: at.share, ring: idStarts("gx") },
    { ask: at.share, from: at.share, to: at.end, ring: idStarts("gl") },
  ];
  hold(steps, frames, plan);
  return {
    title: "Missing number",
    bucket: "reverse",
    story: `${g} × ☐ = ${total}`,
    steps,
    // The tens count is never printed before step 1 asks it (look, Blocker fixed): the picture starts with the hundreds and tens.
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${total} shared into ${g} groups` }),
    wrapUp: `${total} is ${tens} tens. ${tensW(m)} in each group. ${g} × ${m * 10} = ${total}.`,
  };
}

export function groupsMake(targetBucket?: string): Problem {
  return groupProblem((targetBucket as GroupBucket) ?? pick(GROUP_BUCKETS));
}
export function reverseMake(): Problem {
  return reverseProblem();
}

export const multiplyMultiplesOfTen: Unit = {
  id: "multiplyMultiplesOfTen",
  title: "Multiplying by Tens",
  goal: "Multiply a number by a tens number like 70.",
  standard: "3.NBT.3",
  keyIdea: (
    <>
      <p>{pv("6 × 70 means 6 groups of 70. 70 is 7 tens.")}</p>
      <p>{pv("Use the times fact: 6 × 7 = 42. So 6 × 70 = 42 tens.")}</p>
      <p>{pv("10 tens make 1 hundred. 42 tens = 420.")}</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Multiply by tens", make: groupsMake, buckets: [...GROUP_BUCKETS], bucketNames: { byTen: "Times 10", easyFact: "Easy fact times tens", hardFact: "Harder fact times tens", zeroFact: "A fact with 0" } },
    { label: "Missing number", make: reverseMake, buckets: ["reverse"] },
  ],
  requiredBuckets: [...MULT10_BUCKETS],
  test: multiplyMultiplesOfTenTest,
};
