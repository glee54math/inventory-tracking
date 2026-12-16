import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, ofIds, Still, type Piece, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck } from "../../../shared/components/KCheck";
import { BoardCheck } from "../../../shared/components/StepLines";
import { pv } from "../../../shared/components/placeWords";
import type { BoardCellFn, Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { checkPic, hold, planVisual } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { bracketFrames, checkRowsFrames, type BracketAt } from "../diagrams/ddScenes";
import { LadderBracket, YN, answerPair, anyForm, ladderStages, num, yesNo, type BStage } from "../ddKit";
import { CHECKER, STAGE_A, STAGE_B, drawU5, fmtN, placeW, zeroClaim, type U5Kind, qr } from "../ddLogic";
import { shortWayTest } from "./ShortWayTest";

// ============================================================================
// Unit 5: The Short Way (the bracket). Built 2026-12-11 from the approved plan
// (3A, 4B, 11A). Round 4 (Mr. Lee 2026-12-12, Q4 / Q5 / S-1): the bracket is
// the SHARED long-division ladder (shared/diagrams/DivisionLadder.tsx,
// ManualDivisionLadder's board form, via ddKit LadderBracket), classic layout,
// one box per number; the engine checks a row at a time and marks each box
// right or wrong (a wrong box is a miss). Stage A: each row's step name beside
// it. Stage B (opens when Stage A is done; the shell locks it): bracket only; a
// miss brings the names back, and that solve is not clean. The R box only when
// something is left over. 4-digit numbers only here. Watch numbers 156 ÷ 4,
// 412 ÷ 4, 2,346 ÷ 5.
// ============================================================================

export const UNIT_ID = "shortWay";

export const LOOK = {
  q: { target: "u5-q", label: "Explore: 156 ÷ 4 the short way", say: "Look here. Share, and write the number on top." },
  p: { target: "u5-p", label: "Explore: 156 ÷ 4 the short way", say: "Look here. Multiply to find what is used." },
  r: { target: "u5-r", label: "Explore: 156 ÷ 4 the short way", say: "Look here. Subtract, then bring down the next digit." },
  // Round 2, E2-02: "is not enough for 4 groups", never "won't share".
  zero: { target: "u5-zero", label: "Explore: 412 ÷ 4", say: "Look here. 1 ten is not enough for 4 groups. Write 0 on top." },
  R: { target: "u5-rem", label: "Explore: 2,346 ÷ 5", say: "Look here. The last number at the bottom is the remainder." },
};

// Round 1, E1-26: the first frame names the bracket.
const ex156 = bracketFrames(156, 4, { intro: "156 ÷ 4 the short way. This sign is the bracket. 156 goes inside. 4 goes outside." });
const ex412 = bracketFrames(412, 4, { intro: "412 ÷ 4 on the bracket.", zeroSay: { 1: pv("1 ten is not enough for 4 groups. Write 0 on top. Keep the 0.") } });
// Round 4: 2,346 ÷ 5 (was 2,345 ÷ 5, which has nothing left over, so it had no R to point at).
const ex2345 = bracketFrames(2346, 5, { intro: "2,346 ÷ 5. Four digits, the same steps." });

/**
 * The bracket frame for each stage. Round 4 review: a top box's miss picture is its hint frame (C4-06:
 * "31 tens ÷ 7 = ?" with the number being shared ringed; the digit on top is not drawn yet), and the R
 * box's miss picture rings the last number at the bottom, never the answer line (English "outside" note).
 */
function bracketPlans(at: BracketAt, stages: BStage[]): PicPlan[] {
  let prev = at.start;
  return stages.map((st) => {
    const k = st.kind === "q" ? at.q[st.c] : st.kind === "p" ? at.p[st.c] : st.kind === "r" ? at.r[st.c] : at.answer;
    // What a miss rings is always drawn on the miss picture: the number being shared (q), the digit on top
    // and the divisor (p: multiply them), the number and the product under it (r), the last number at the bottom (R).
    const cur = at.curIds[st.c];
    const ring =
      st.kind === "q"
        ? ofIds(cur)
        : st.kind === "p"
          ? ofIds([`q${st.c}`, "dv"])
          : st.kind === "r"
            ? (pc: Piece) => cur.includes(pc.id) || pc.id.startsWith(`p${st.c}_`)
            : idStarts(`r${st.c}_`);
    const p: PicPlan = { ask: prev, from: k, to: k, ring, hint: st.kind === "q" ? at.hint?.[st.c] : undefined };
    prev = k;
    return p;
  });
}
const lookOf = (st: BStage, zeroAt: number) => (st.kind === "q" ? (st.c === zeroAt ? LOOK.zero : LOOK.q) : st.kind === "p" ? LOOK.p : st.kind === "r" ? LOOK.r : LOOK.R);
const zeroCycle = (stages: BStage[]) => stages.find((s) => s.kind === "q" && s.c > 0 && s.cells[0].answer === 0)?.c ?? -1;

/** The Bracket only prompt (round 4, Q5 classic: no lead top boxes any more, so one prompt). */
const B_ONLY = "Fill in the next blank.";

/** A Check on the bracket, a row at a time. `stageA`: names beside each row; else bracket only, names after a miss. */
function BracketCheck({ q, n, d, stageA, onComplete }: { q: number; n: number; d: number; stageA: boolean; onComplete?: () => void }) {
  const { stages } = ladderStages(n, d);
  const { frames, at } = bracketFrames(n, d, { hints: true });
  const plans = bracketPlans(at, stages);
  const z = zeroCycle(stages);
  return (
    <BoardCheck
      n={q}
      prompt={stageA ? `${fmtN(n)} ÷ ${d} the short way. Fill in one blank at a time.` : `${fmtN(n)} ÷ ${d} the short way. Bracket only.`}
      board={(cell, view) => <LadderBracket n={n} d={d} cell={cell} view={view} names={stageA ? "on" : "miss"} />}
      steps={stages.map((st) => ({ cells: st.cells, name: stageA ? st.prompt : B_ONLY, hint: st.hint, show: `Watch: ${st.show}`, look: lookOf(st, z), diagnose: st.diagnose }))}
      picture={(i, mode) => checkPic(frames, plans[i], { words: true, label: `${fmtN(n)} ÷ ${d} on the bracket` })(mode)}
      onComplete={onComplete}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (plan): 84 ÷ 3 and 745 ÷ 5 (Stage A), Zoe says
// 624 ÷ 6 = 14, 2,347 ÷ 4 (Stage B).
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const zoe = bracketFrames(624, 6);
  const who = CHECKER.u5;
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => <BracketCheck q={1} n={84} d={3} stageA onComplete={done} />,
        (done) => <BracketCheck q={2} n={745} d={5} stageA onComplete={done} />,
        (done) => (
          <PickCheck
            n={3}
            prompt={`${who} says 624 ÷ 6 = 14. Is ${who} right?`}
            picture={<Still frames={zoe.frames} k={zoe.at.start} label="624 ÷ 6 on the bracket" />}
            // Round 1, C1-09 / C1-15: it plays and stops before the 0 goes on top (the next box asks it).
            showPicture={checkPic(zoe.frames, { ask: zoe.at.start, from: zoe.at.q[0], to: zoe.at.r[0] })("show")}
            options={YN}
            answer="no"
            why={{ yes: "Check by multiplying: 6 × 14 = 84. Is that close to 624?" }}
            showText="Zoe's answer is too small. 6 × 14 is not close to 624."
            praise="Right! Zoe's answer is too small."
            look={LOOK.zero}
            then={[
              {
                prompt: pv("2 tens shared into 6 groups: ☐ tens in each group"),
                answer: 0,
                tone: "a",
                picture: checkPic(zoe.frames, { ask: zoe.at.r[0], from: zoe.at.q[1], to: zoe.at.q[1], ring: idStarts("q1") }),
                nudge: "2 tens for 6 groups. Can every group get 1 ten?",
                // Round 2, E2-10.
                why: { 2: "There are 2 tens. How many does each group get?", 1: "6 × 1 = 6. That is more than 2." },
                showText: pv("Watch: 2 is less than 6. 0 tens in each group."),
                praise: pv("Yes! 0 tens in each group."),
                look: LOOK.zero,
              },
              {
                prompt: "So 624 ÷ 6 = ☐",
                answer: 104,
                tone: "c",
                picture: checkPic(zoe.frames, { ask: zoe.at.q[1], from: zoe.at.r[1], to: zoe.at.answer, ring: idStarts("q") }),
                nudge: "1 hundred, 0 tens, then share the 24 ones.",
                why: { 14: "That is Zoe's answer. Keep the 0.", 140: "Look at the ones: 24 ÷ 6." },
                showText: "Watch: 24 ÷ 6 = 4. 624 ÷ 6 = 104.",
                praise: "Yes! 624 ÷ 6 = 104.",
                look: LOOK.zero,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => <BracketCheck q={4} n={2347} d={4} stageA={false} onComplete={done} />,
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
      pairLabel="156 ÷ 4, then 412 ÷ 4"
      examples={[
        {
          id: "b156",
          label: "156 ÷ 4 the short way",
          spot: LOOK.q.target,
          lookFrom: ex156.at.q[0],
          frames: ex156.frames,
          moreSpots: [
            { spot: LOOK.p.target, lookFrom: ex156.at.p[0] },
            { spot: LOOK.r.target, lookFrom: ex156.at.r[0] },
          ],
        },
        { id: "b412", label: "412 ÷ 4: a 0 on top", spot: LOOK.zero.target, lookFrom: ex412.at.q[1], frames: ex412.frames },
        { id: "b2345", label: "2,346 ÷ 5: four digits", spot: LOOK.R.target, lookFrom: ex2345.at.r[ex2345.at.r.length - 1], frames: ex2345.frames },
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
// PRACTICE: Stage A ("Steps named": each row's name beside it) and Stage B
// ("Bracket only"). Round 1, E1-02: the labels were "Names beside" / "Bracket only".
// ============================================================================

/**
 * 8 required kinds (round 2, L8: Zoe's "Is it right?" is open from the start). Stars: the 4
 * "Steps named" kinds alone give ceil(5 × 8 / 16) = 3. Round 2, L12 (11A: stars 4 and 5 need
 * Stage B): the shell caps this unit at 3 stars until all 3 "Bracket only" kinds have their 2 clean
 * solves, whatever other kinds are starred (MG8_OneDigitDivisionLab.tsx starCount). Stage B still
 * opens when the 4 "Steps named" kinds are done (Zoe is not part of the lock).
 */
export const U5_BUCKETS: string[] = [...STAGE_A, "claim", ...STAGE_B];
/** The problem types that open only after Stage A (the shell locks them). */
export const STAGE_B_TYPES = [2];

function bracketProblem(kind: U5Kind, stageA: boolean): Problem {
  const [n, d] = drawU5(kind);
  // Round 4 (Q5 classic): Stage A and B have the same layout; Stage B hides the names.
  const { stages, quo, rem } = ladderStages(n, d);
  const { frames, at } = bracketFrames(n, d, { hints: true });
  const steps: Step[] = stages.map((st) => ({
    kind: "cells",
    // Round 1, E1-27 / E1-25: say what to type and where; Stage B says "blank" (a box is a container or the area model).
    prompt: stageA ? st.prompt : B_ONLY,
    hint: st.hint,
    explain: st.show,
    cells: st.cells,
    answerLabel: String(st.cells[st.cells.length - 1].answer),
    diagnose: st.diagnose,
  }));
  const plan = bracketPlans(at, stages);
  hold(steps, frames, plan);
  return {
    title: stageA ? "Steps named" : "Bracket only",
    bucket: kind,
    story: stageA ? `${fmtN(n)} ÷ ${d} the short way. Fill in one blank at a time.` : `${fmtN(n)} ÷ ${d} the short way. Bracket only.`,
    steps,
    board: (cell: BoardCellFn, view) => <LadderBracket n={n} d={d} cell={cell} view={view} names={stageA ? "on" : "miss"} />,
    // The board is the picture; the moving bracket comes in for help.
    visual: planVisual(frames, plan, { words: true, label: `${fmtN(n)} ÷ ${d} on the bracket` }),
    wrapUp: `${fmtN(n)} ÷ ${d} = ${qr(quo, rem)}.`,
  };
}

/**
 * Zoe's claim (round 2, L8 / C2-04: the Test's Zoe kind is practiced). The claim pool and wrong claims
 * are Ben's (ddLogic `zeroClaim`): half the answers have a 0 in the tens and half have no 0, so a 0
 * never decides it. Step 2 (both ways) is a bracket box the claim doesn't print: how many ones there
 * are to share after the tens (the second bring-down; 10 or more). A right claim is then checked by
 * multiplying; a wrong one asks the answer.
 */
function claimProblem(): Problem {
  const yes = Math.random() < 0.5;
  // Round 3, C3-03: the replay prints Zoe's check (d × her answer + R); redraw the rare claim whose check
  // equals a later box's answer (822 ÷ 8: 8 × 12 + 6 = 102, the answer).
  let c = zeroClaim(yes);
  for (let k = 0; k < 50 && !c.right && [c.q, c.tens.next].includes(c.d * c.said + c.r); k++) c = zeroClaim(yes);
  const { n, d, q, r, right, tens } = c;
  const who = CHECKER.u5;
  // Round 3, C3-03: a caption-only frame checks Zoe's claim by multiplying (her answer and R).
  const { frames, at } = bracketFrames(n, d, { check: { said: c.said, r } });
  const got = d * c.said + r;
  const check = `Check by multiplying: ${d} × ${c.said}${r ? ` + ${r}` : ""} = ${got}. ${right ? `We get back to ${n}.` : `${got} is not ${n}.`}`;
  // Round 3, C3-07: a right claim's multiply box is asked over the rows picture (as in Units 2 and 3).
  const rows = checkRowsFrames(n, d);
  const why = right
    ? c.zero
      ? `Yes! ${who} kept the 0 in the tens.`
      : `Yes! Each digit of ${who}'s answer is right.`
    : c.how === "drop"
      ? `Right! ${who} left out the 0.`
      : c.how === "add"
        ? `Right! The tens digit is not 0. Each group gets some tens.`
        : `Right! The ones digit of ${who}'s answer is wrong.`;
  const L = tens.left;
  const o = tens.nextDigit!;
  const steps: Step[] = [
    yesNo(`${who} says ${n} ÷ ${d} = ${qr(c.said, r)}. Is ${who} right?`, right, {
      // Round 3, E3-01: no "+ 0" at R 0.
      hint: `Check by multiplying: ${d} × ${c.said}${r ? ` + ${r}` : ""}. Do you get back to ${n}?`,
      explain: why,
      showMe: check,
    }),
    // Round 3, E3-04: the Test's words.
    num(pv(`${n} ÷ ${d} on the bracket. After the tens, how many ones are there to share? ☐`), tens.next!, {
      hint: pv(`Subtract in the tens. Then bring down the ${o}.`),
      explain: pv(`${tens.cur} − ${tens.used} = ${placeW(1, L)} left. Bring down the ${o}: ${placeW(0, tens.next!)}.`),
      tone: "b",
      diagnose: (v) => (v === L ? `Bring down the ${o} too.` : v === o ? "Write what is left in the tens first. Then bring down." : null),
    }),
    right
      ? num(`Check by multiplying: ${d} × ${q} = ☐`, d * q, { hint: `Multiply each place by ${d}. Then add the parts.`, explain: r ? `${d} × ${q} = ${d * q}. ${d * q} + ${r} = ${n}. ${who} is right.` : `${d} × ${q} = ${d * q}. Nothing is left over. We get back to ${n}. ${who} is right.`, diagnose: (v) => (v === d + q ? "Multiply. Do not add." : null) })
      : answerPair(`${n} ÷ ${d} = `, q, r, anyForm(), { hint: c.zero ? "Share the ones. Write each digit on top. Keep the 0." : "Share the ones. Write each digit on top.", explain: `${n} ÷ ${d} = ${qr(q, r)}.` }),
  ];
  // Round 3, C3-03: the wrong-tap replay (and Show me) is the multiply check, a caption on the empty
  // bracket: it shows why, and no follow-up number.
  const plan: PicPlan[] = [
    { ask: at.start, from: at.claim!, to: at.claim!, ring: idStarts("n"), playOnMiss: true },
    { ask: at.r[0], from: at.q[1], to: at.r[1], ring: idStarts("r1") },
    right ? { ask: rows.at.rows, from: rows.at.tens, to: rows.at.sum, ring: idStarts("lb"), frames: rows.frames } : { ask: at.r[1], from: at.q[2], to: at.answer, ring: idStarts("q") },
  ];
  hold(steps, frames, plan);
  return {
    title: "Is it right?",
    bucket: "claim",
    story: `${who} found ${n} ÷ ${d}.`,
    steps,
    // About half the draws start with no picture (the Test has none).
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${fmtN(n)} ÷ ${d} on the bracket` }),
    wrapUp: `${n} ÷ ${d} = ${qr(q, r)}.`,
  };
}

export const shortWay: Unit = {
  id: UNIT_ID,
  title: "The Short Way",
  goal: "Write the same steps the short way, on the bracket.",
  standard: "4.NBT.6",
  keyIdea: (
    <>
      <p>Share a place and write the number on top. Multiply to find what is used. Subtract. Bring down the next digit.</p>
      <p>Do it again until there are no digits left to bring down. The last number at the bottom is what is left over. If it is not 0, write it after R.</p>
    </>
  ),
  preview: () => <Still frames={ex156.frames} k={ex156.at.answer} label="156 ÷ 4 on the bracket" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Steps named", make: (b) => bracketProblem((b as U5Kind) ?? STAGE_A[Math.floor(Math.random() * STAGE_A.length)], true), buckets: [...STAGE_A], bucketNames: { aThree: "Three-digit number", aSmallFirst: "First digit too small", aZero: "A 0 in the answer", aLeft: "Some left over" } },
    { label: "Is it right?", make: () => claimProblem(), buckets: ["claim"] },
    { label: "Bracket only", make: (b) => bracketProblem((b as U5Kind) ?? STAGE_B[Math.floor(Math.random() * STAGE_B.length)], false), buckets: [...STAGE_B], bucketNames: { bThree: "Three-digit number", bFour: "Four-digit number", bLeft: "Some left over" } },
  ],
  requiredBuckets: [...U5_BUCKETS],
  test: shortWayTest,
};
