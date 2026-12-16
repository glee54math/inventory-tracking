import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck } from "../../../shared/components/KCheck";
import { BoardCheck } from "../../../shared/components/StepLines";
import { pv } from "../../../shared/components/placeWords";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { checkPic, hold, planVisual } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { checkRowsFrames, factTensFrames, platesFrames, type PlatesAt } from "../diagrams/ddScenes";
import { YN, answerPair, anyForm, lineShow, lineSteps, linesBoard, num, shareLines, yesNo, type AnsForm, type DLineMeta } from "../ddKit";
import { CHECKER, drawU2, faded, forgotTensLeft, placeW, placeWord, type U2Kind, qr } from "../ddLogic";
import { shareTensOnesTest } from "./ShareTensOnesTest";

// ============================================================================
// Unit 2: Share Tens and Ones (2-digit ÷ 1-digit). Built 2026-12-11 from the
// approved plan (1A, 15A, 12A). Each place is a Unit 1 problem; what is left
// over in the tens breaks into ones. Watch numbers 7 ÷ 3 and 72 ÷ 3.
// ============================================================================

export const UNIT_ID = "shareTensOnes";

export const LOOK = {
  fact: { target: "u2-fact", label: "Explore: 7 ÷ 3 helps with 7 tens ÷ 3", say: "Look here. The same fact, but tens." },
  ba: { target: "u2-ba", label: "Explore: 72 ÷ 3 on plates", say: "Look here. 72 is 7 tens and 2 ones." },
  shareT: { target: "u2-sharet", label: "Explore: 72 ÷ 3, Step 1", say: "Look here. Share the tens. Use a fact you know." },
  breakT: { target: "u2-breakt", label: "Explore: 72 ÷ 3, Step 2", say: "Look here. 1 ten breaks into 10 ones." },
  shareO: { target: "u2-shareo", label: "Explore: 72 ÷ 3, Step 3", say: "Look here. Share the ones." },
  combine: { target: "u2-combine", label: "Explore: 72 ÷ 3, Step 4", say: "Look here. Combine what each group got." },
  check: { target: "u2-check", label: "Explore: Check by multiplying", say: "Look here. Multiply, then add the remainder." },
};

const exFact = factTensFrames(7, 3);
const exPlates = platesFrames(72, 3);
const exRows = checkRowsFrames(72, 3);

/** The plates frame for each written line. */
export function platesPlans(at: PlatesAt, meta: DLineMeta[]): PicPlan[] {
  return meta.map((x) =>
    x.kind === "ba"
      ? { ask: at.start, from: at.ba, to: at.ba, ring: idStarts("t", "o") }
      : x.kind === "share" && x.k === 1
        ? { ask: at.ba, from: at.shareT, to: at.leftT, ring: idStarts("t") }
        : x.kind === "break"
          ? { ask: at.leftT, from: at.breakT, to: at.breakT, ring: idStarts("t", "b") }
          : x.kind === "share"
            ? { ask: at.breakT, from: at.shareO, to: at.leftO, ring: idStarts("o", "b") }
            : { ask: at.leftO, from: at.combine, to: at.combine, ring: idStarts("pl") }
  );
}
const lookOf = (x: DLineMeta) => (x.kind === "ba" ? LOOK.ba : x.kind === "share" && x.k === 1 ? LOOK.shareT : x.kind === "break" ? LOOK.breakT : x.kind === "share" ? LOOK.shareO : LOOK.combine);

function LinesCheck({ n, d, q, form, onComplete }: { n: number; d: number; q: number; form: AnsForm; onComplete?: () => void }) {
  const { lines, meta } = shareLines(n, d, { form });
  const { frames, at } = platesFrames(n, d);
  const plans = platesPlans(at, meta);
  const steps = lineSteps(lines, meta);
  return (
    <BoardCheck
      n={q}
      prompt={`${n} ÷ ${d}. Fill in the written steps, one line at a time.`}
      board={linesBoard(lines)}
      steps={steps.map((s, i) => ({ cells: s.cells, hint: meta[i].hint, show: lineShow(lines[i]), look: lookOf(meta[i]), diagnose: meta[i].diagnose }))}
      picture={(i, mode) => checkPic(frames, plans[i], { label: `${n} in blocks, ${d} plates` })(mode)}
      onComplete={onComplete}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (plan; round 1, L2): 85 ÷ 2, 91 ÷ 7 (its lines
// differ from the 72 ÷ 3 Watch), Sam says 97 ÷ 4 = 24 R 1 (Yes), Sam says
// 75 ÷ 5 = 11 (No). Round 1, C1-09 / C1-15: a wrong tap says only the reason,
// and its picture plays and stops before the follow-up's number.
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const rows = checkRowsFrames(97, 4);
  const sam = platesFrames(75, 5);
  const who = CHECKER.u2;
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => <LinesCheck q={1} n={85} d={2} form="R" onComplete={done} />,
        (done) => <LinesCheck q={2} n={91} d={7} form="words" onComplete={done} />,
        (done) => (
          <PickCheck
            n={3}
            prompt={`${who} says 97 ÷ 4 = 24 R 1. Is ${who} right?`}
            picture={<Still frames={rows.frames} k={rows.at.rows} label="4 rows of 24" />}
            showPicture={checkPic(rows.frames, { ask: rows.at.rows, from: rows.at.rows, to: rows.at.ones })("show")}
            options={YN}
            answer="yes"
            why={{ no: "Check by multiplying: 4 groups of 24, plus 1. Do you get back to 97?" }}
            showText="Check by multiplying: 4 groups of 24, plus 1. Do you get back to 97?"
            praise="Yes! Check it by multiplying."
            look={LOOK.check}
            then={[
              {
                prompt: "Check by multiplying: 4 × 24 = ☐",
                answer: 96,
                tone: "c",
                picture: checkPic(rows.frames, { ask: rows.at.rows, from: rows.at.tens, to: rows.at.sum, ring: idStarts("t", "o") }),
                nudge: pv("4 × 2 tens = 8 tens. 4 × 4 ones = 16 ones. Add them."),
                why: { 28: "Multiply. Do not add.", 816: "8 tens is 80. 80 + 16." },
                showText: "Watch: 80 + 16 = 96.",
                praise: "Yes! 4 × 24 = 96.",
                look: LOOK.check,
              },
              {
                prompt: "Add the remainder: 96 + 1 = ☐",
                answer: 97,
                tone: "c",
                picture: checkPic(rows.frames, { ask: rows.at.sum, from: rows.at.same, to: rows.at.same }),
                nudge: "Add the 1 left over.",
                why: { 96: "Add the remainder too." },
                showText: "Watch: 96 + 1 = 97. We get back to 97.",
                praise: "Yes! We get back to 97. Sam is right.",
                look: LOOK.check,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={`${who} says 75 ÷ 5 = 11. Is ${who} right?`}
            picture={<Still frames={sam.frames} k={sam.at.start} label="75 in blocks, 5 plates" />}
            showPicture={checkPic(sam.frames, { ask: sam.at.start, from: sam.at.ba, to: sam.at.shareT })("show")}
            options={YN}
            answer="no"
            why={{ yes: pv("Check by multiplying: 5 × 11 = 55, not 75. Look at the tens left over.") }}
            showText={pv("Sam did not break the tens left over into ones.")}
            praise="Right! Sam forgot the tens left over."
            look={LOOK.shareT}
            then={[
              {
                prompt: pv("7 tens ÷ 5 = 1 ten with ☐ tens left over"),
                answer: 2,
                tone: "c",
                picture: checkPic(sam.frames, { ask: sam.at.ba, from: sam.at.shareT, to: sam.at.leftT, ring: idStarts("t") }),
                nudge: "5 × 1 = 5. Take 5 tens from the 7 tens.",
                why: { 1: "That is how many each plate gets. How many are left?", 12: "Take away. Do not add." },
                showText: pv("Watch: 7 − 5 = 2. 2 tens are left over."),
                praise: pv("Yes! 2 tens left over."),
                look: LOOK.shareT,
              },
              {
                prompt: pv("Break them: 2 tens + 5 ones = ☐ ones"),
                answer: 25,
                tone: "b",
                picture: checkPic(sam.frames, { ask: sam.at.leftT, from: sam.at.breakT, to: sam.at.breakT, ring: idStarts("b") }),
                nudge: pv("1 ten = 10 ones. So 2 tens = 20 ones. Add the 5 ones."),
                why: { 7: pv("2 tens is 20 ones, not 2.") },
                showText: pv("Watch: 20 ones + 5 ones = 25 ones."),
                praise: pv("Yes! 25 ones."),
                look: LOOK.breakT,
              },
              {
                prompt: "So 75 ÷ 5 = ☐",
                answer: 15,
                tone: "c",
                picture: checkPic(sam.frames, { ask: sam.at.breakT, from: sam.at.shareO, to: sam.at.combine, ring: idStarts("pl") }),
                nudge: pv("25 ones ÷ 5 = 5 ones each. Add the 1 ten each."),
                why: { 11: "That is Sam's answer. Share the 25 ones.", 6: pv("1 ten is 10. 10 + 5.") },
                showText: pv("Watch: 1 ten + 5 ones = 15. 75 ÷ 5 = 15."),
                praise: "Yes! 75 ÷ 5 = 15.",
                look: LOOK.combine,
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
      pairLabel="A fact helps, then 72 ÷ 3 on plates"
      examples={[
        { id: "fact", label: "7 ÷ 3 helps with 7 tens ÷ 3", spot: LOOK.fact.target, lookFrom: exFact.at.tens, frames: exFact.frames },
        {
          id: "plates",
          label: "72 ÷ 3 on plates",
          spot: LOOK.ba.target,
          lookFrom: exPlates.at.ba,
          frames: exPlates.frames,
          moreSpots: [
            { spot: LOOK.shareT.target, lookFrom: exPlates.at.shareT },
            { spot: LOOK.breakT.target, lookFrom: exPlates.at.breakT },
            { spot: LOOK.shareO.target, lookFrom: exPlates.at.shareO },
            { spot: LOOK.combine.target, lookFrom: exPlates.at.combine },
          ],
        },
        { id: "rows", label: "Check by multiplying", spot: LOOK.check.target, lookFrom: exRows.at.rows, frames: exRows.frames },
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

export const U2_BUCKETS: U2Kind[] = ["noBreak", "breakTen", "leftOver", "claim"];
const LINE_BUCKETS = ["noBreak", "breakTen", "leftOver"] as const;

export function u2LinesProblem(bucket: U2Kind): Problem {
  const [n, d] = drawU2(bucket);
  // Fading (10A): after 3 clean problems in a row, the Break apart line is written in.
  const { lines, meta, quo, rem } = shareLines(n, d, { fadeBa: faded(UNIT_ID, bucket), form: anyForm() });
  const { frames, at } = platesFrames(n, d);
  const steps: Step[] = lineSteps(lines, meta);
  const plan = platesPlans(at, meta);
  hold(steps, frames, plan);
  return {
    title: "Written steps",
    bucket,
    story: `${n} ÷ ${d}. Fill in the written steps, one line at a time.`,
    steps,
    board: linesBoard(lines),
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${n} in blocks, ${d} plates` }),
    wrapUp: `${n} ÷ ${d} = ${qr(quo, rem)}.`,
  };
}

/** Sam forgot the tens left over (right half the time). 4 steps either way; step 2 is the same. */
function claimProblem(): Problem {
  const [n, d] = drawU2("claim");
  const q = Math.floor(n / d);
  const r = n % d;
  const T = Math.floor(n / 10);
  const O = n % 10;
  const qT = Math.floor(T / d);
  const lT = T - qT * d;
  const ones = lT * 10 + O;
  const right = Math.random() < 0.5;
  const f = forgotTensLeft(n, d);
  const who = CHECKER.u2;
  const said = right ? (r ? `${qr(q, r)}` : String(q)) : f.rem ? `${qr(f.quo, f.rem)}` : String(f.quo);
  const { frames, at } = platesFrames(n, d);
  const form = anyForm();
  // Round 1, E1-17: grammar wins next to the blank ("☐ ten" when the answer is 1).
  const tensLeft = num(pv(`Share the tens: ${placeW(1, T)} ÷ ${d} = ${placeW(1, qT)} with ☐ ${placeWord(1, lT)} left over`), lT, {
    hint: `${d} × ${qT} = ${d * qT}. Take that from ${T}.`,
    explain: pv(`${T} − ${d * qT} = ${lT}. ${placeW(1, lT)} left over.`),
    diagnose: (v) => (v === qT ? "That is how many each group gets. How many are left?" : null),
  });
  const steps: Step[] = [
    yesNo(`${who} says ${n} ÷ ${d} = ${said}. Is ${who} right?`, right, {
      hint: `Check by multiplying: ${d} × the answer, plus the remainder. Do you get back to ${n}?`,
      // Round 2, E2-06: the place word agrees with the tens left over ("the ten left over" at 1).
      explain: right ? `Yes! ${who} shared the ${placeWord(1, lT)} left over too.` : `Right! ${who} forgot the ${placeWord(1, lT)} left over.`,
      // Round 1, C1-09: only the reason; the next box asks how many tens are left over.
      showMe: pv(right ? `Share the tens. Then break the ${placeWord(1, lT)} left over into ones. ${who} did.` : `Share the tens. ${who} did not break the ${placeWord(1, lT)} left over into ones.`),
    }),
    tensLeft,
    ...(right
      ? [
          // Round 3, E3-01: with nothing left over there is no add step.
          num(`Check by multiplying: ${d} × ${q} = ☐`, d * q, { hint: `Multiply the tens, then the ones, then add.`, explain: r ? `${d} × ${q} = ${d * q}.` : `${d} × ${q} = ${d * q}. Nothing is left over. We get back to ${n}. ${who} is right.`, diagnose: (v) => (v === d + q ? "Multiply. Do not add." : null) }),
          ...(r ? [num(`Add the remainder: ${d * q} + ${r} = ☐`, n, { hint: "Add the remainder.", explain: `${d * q} + ${r} = ${n}. ${who} is right.` })] : []),
        ]
      : [
          num(pv(`Break ${lT === 1 ? "it" : "them"}: ${placeW(1, lT)} + ${placeW(0, O)} = ☐ ones`), ones, {
            hint: pv(`1 ten = 10 ones. ${placeW(1, lT)} = ${lT * 10} ones.`),
            explain: pv(`${lT * 10} + ${O} = ${placeW(0, ones)}.`),
            tone: "b",
            diagnose: (v) => (v === lT + O ? `${placeW(1, lT)} is ${lT * 10} ones, not ${lT}.` : null),
          }),
          // Round 2, E2-10.
          answerPair(`${n} ÷ ${d} = `, q, r, form, { hint: pv(`Share the ${placeW(0, ones)}. Then add the ${placeW(1, qT)} each group got.`), explain: `${n} ÷ ${d} = ${qr(q, r)}.` }),
        ]),
  ];
  // Round 2, C2-06: a right claim is checked over the rows picture (Check by multiplying): the multiply
  // step at the rows (rows → sum), the add step at the sum with a two-frame Show me (sum → back to n).
  const rows = checkRowsFrames(n, d);
  const plan: PicPlan[] = [
    // Round 1, C1-09: the wrong-tap replay stops before the tens left over are counted (the next box).
    { ask: at.start, from: at.ba, to: at.shareT, ring: idStarts("t"), playOnMiss: true },
    { ask: at.ba, from: at.shareT, to: at.leftT, ring: idStarts("t") },
    right ? { ask: rows.at.rows, from: rows.at.tens, to: r ? rows.at.sum : rows.at.same, ring: idStarts("t", "o"), frames: rows.frames } : { ask: at.leftT, from: at.breakT, to: at.breakT, ring: idStarts("b") },
    ...(right && !r ? [] : [right ? { ask: rows.at.sum, from: rows.at.sum, to: rows.at.same, ring: idStarts("sum"), frames: rows.frames } : { ask: at.breakT, from: at.shareO, to: at.combine, ring: idStarts("pl") }]),
  ];
  hold(steps, frames, plan);
  return {
    title: "Is it right?",
    bucket: "claim",
    story: `${who} found ${n} ÷ ${d}.`,
    steps,
    visual: planVisual(frames, plan, { label: `${n} in blocks, ${d} plates` }),
    wrapUp: `${n} ÷ ${d} = ${qr(q, r)}.`,
  };
}

export const shareTensOnes: Unit = {
  id: UNIT_ID,
  title: "Share Tens and Ones",
  goal: "Share the tens, then the ones. Break the tens left over into ones.",
  standard: "4.NBT.6",
  keyIdea: (
    <>
      <p>{pv("Share the tens first. Use a fact you know.")}</p>
      <p>{pv("Break the tens left over into ones. Share the ones. Combine what each group got.")}</p>
    </>
  ),
  preview: () => <Still frames={exPlates.frames} k={exPlates.at.shareT} label="Tens shared onto plates" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Written steps", make: (b) => u2LinesProblem((b as U2Kind) ?? LINE_BUCKETS[Math.floor(Math.random() * LINE_BUCKETS.length)]), buckets: [...LINE_BUCKETS], bucketNames: { noBreak: "No ten to break", breakTen: "Break a ten", leftOver: "Some left over" } },
    { label: "Is it right?", make: () => claimProblem(), buckets: ["claim"] },
  ],
  requiredBuckets: [...U2_BUCKETS],
  test: shareTensOnesTest,
};
