import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck } from "../../../shared/components/KCheck";
import { BoardCheck } from "../../../shared/components/StepLines";
import { pv } from "../../../shared/components/placeWords";
import type { ExploreTarget } from "../../../shared/components/CfuPointers";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { checkPic, hold, planVisual } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { checkRowsFrames, matFrames, type MatAt } from "../diagrams/ddScenes";
import { YN, answerPair, anyForm, enoughAsk, enoughWhy, enoughYes, lineShow, lineSteps, linesBoard, num, shareLines, yesNo, type AnsForm, type DLineMeta } from "../ddKit";
import { CHECKER, PLACES, digitsOf, drawU3, faded, fmtN, placeW, shareWork, zeroClaim, type U3Kind, qr } from "../ddLogic";
import { shareBiggerTest } from "./ShareBiggerTest";

// ============================================================================
// Unit 3: Share Bigger Numbers (3-digit ÷ 1-digit) on a place mat. Built
// 2026-12-11 from the approved plan. Every problem starts with the Yes/No
// "Are there enough hundreds to put 1 in each of the 4 groups?" (note u3).
// Watch numbers 156 ÷ 4 (No) and 412 ÷ 4 (Yes, a 0 in the tens).
// ============================================================================

export const UNIT_ID = "shareBigger";

export const LOOK = {
  enough: { target: "u3-enough", label: "Explore: 156 ÷ 4", say: "Look here. 1 hundred is not enough for 4 groups." },
  ba: { target: "u3-ba", label: "Explore: 156 ÷ 4", say: "Look here. Break the number apart by place." },
  brk: { target: "u3-brk", label: "Explore: 156 ÷ 4", say: "Look here. 1 hundred breaks into 10 tens." },
  share: { target: "u3-share", label: "Explore: 412 ÷ 4", say: "Look here. Share each place. Use a fact you know." },
  // Round 2, E2-02: one wording ("1 ten is not enough for 4 groups."), never "won't share".
  zero: { target: "u3-zero", label: "Explore: 412 ÷ 4", say: "Look here. 1 ten is not enough for 4 groups. Keep the 0." },
  combine: { target: "u3-combine", label: "Explore: 412 ÷ 4", say: "Look here. Combine what each group got." },
};

const exSmall = matFrames(156, 4, { enough: true });
const exZero = matFrames(412, 4, { enough: true });

/** The mat frame for each written line. */
export function matPlans(at: MatAt, meta: DLineMeta[], start = at.start): PicPlan[] {
  let prev = start;
  return meta.map((x) => {
    const p: PicPlan =
      x.kind === "ba"
        ? // Round 1, C1-15: Show me plays from the start, not one still frame.
          { ask: prev, from: at.start, to: at.ba, ring: idStarts("sh") }
        : x.kind === "share"
          ? { ask: prev, from: at.share[x.i], to: at.share[x.i], ring: idStarts(`sh${x.k}`, `e${x.k}`) }
          : x.kind === "break"
            ? { ask: prev, from: at.brk[x.i], to: at.brk[x.i], ring: idStarts(`sh${x.k - 1}`) }
            : { ask: prev, from: at.combine, to: at.combine, ring: idStarts("e") };
    prev = p.to;
    return p;
  });
}
const lookOf = (x: DLineMeta, zeroAt?: number) => (x.kind === "ba" ? LOOK.ba : x.kind === "share" ? (x.k === zeroAt ? LOOK.zero : LOOK.share) : x.kind === "break" ? LOOK.brk : LOOK.combine);
/** Round 1, E1-21: "Look at the hundreds: 2 hundreds. Can each of the 3 groups get 1 hundred?" (never "Is 2 3 or more?"). */
const canEach = (n: number, d: number) => {
  const k = digitsOf(n).length - 1;
  const top = Math.floor(n / 10 ** k);
  return pv(`Look at the ${PLACES[k][1]}: ${placeW(k, top)}. Can each of the ${d} groups get 1 ${PLACES[k][0]}?`);
};
/** The place whose share gives 0 after the first place (a 0 in the answer). */
const zeroPlace = (n: number, d: number) => shareWork(n, d).places.find((p, i) => i > 0 && p.q === 0)?.k;

/** The enough Yes/No, then the lines (a Check question; note u3: the lines are the Yes/No's follow-up). */
function EnoughThenLines({ n, d, q, form, onComplete }: { n: number; d: number; q: number; form: AnsForm; onComplete?: () => void }) {
  const [phase, setPhase] = useState(0);
  const { lines, meta } = shareLines(n, d, { form });
  const { frames, at } = matFrames(n, d, { enough: true });
  const plans = matPlans(at, meta, at.enough);
  const steps = lineSteps(lines, meta);
  const yes = enoughYes(n, d);
  const k = digitsOf(n).length - 1;
  const top = Math.floor(n / 10 ** k);
  const z = zeroPlace(n, d);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <PickCheck
        n={q}
        prompt={enoughAsk(n, d)}
        picture={<Still frames={frames} k={at.start} label={`${fmtN(n)} on a place mat with ${d} groups`} />}
        showPicture={checkPic(frames, { ask: at.start, from: at.ba, to: at.enough! })("show")}
        options={YN}
        answer={yes ? "yes" : "no"}
        why={yes ? { no: canEach(n, d) } : { yes: canEach(n, d) }}
        showText={pv(`Watch: ${enoughWhy(n, d)}`)}
        praise={yes ? pv(`Yes! ${placeW(k, top)} ${top === 1 ? "is" : "are"} enough.`) : pv(`Right! ${placeW(k, top)} ${top === 1 ? "is" : "are"} not enough. Break ${top === 1 ? "it" : "them"} into ${PLACES[k - 1][1]}.`)}
        look={LOOK.enough}
        onComplete={() => setPhase(1)}
      />
      {phase >= 1 && (
        <BoardCheck
          n={q}
          prompt={`${fmtN(n)} ÷ ${d}. Fill in the written steps, one line at a time.`}
          board={linesBoard(lines)}
          steps={steps.map((s, i) => ({ cells: s.cells, hint: meta[i].hint, show: lineShow(lines[i]), look: lookOf(meta[i], z), diagnose: meta[i].diagnose }))}
          picture={(i, mode) => checkPic(frames, plans[i], { label: `${fmtN(n)} on a place mat with ${d} groups` })(mode)}
          onComplete={onComplete}
        />
      )}
    </div>
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (plan): 693 ÷ 3 (Yes), 287 ÷ 3 (No), 618 ÷ 3 (Yes,
// a 0 in the tens), Ben says 832 ÷ 4 = 28.
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const ben = matFrames(832, 4);
  const who = CHECKER.u3;
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => <EnoughThenLines q={1} n={693} d={3} form="words" onComplete={done} />,
        (done) => <EnoughThenLines q={2} n={287} d={3} form="R" onComplete={done} />,
        (done) => <EnoughThenLines q={3} n={618} d={3} form="words" onComplete={done} />,
        (done) => (
          <PickCheck
            n={4}
            prompt={`${who} says 832 ÷ 4 = 28. Is ${who} right?`}
            picture={<Still frames={ben.frames} k={ben.at.start} label="832 on a place mat with 4 groups" />}
            // Round 1, C1-09 / C1-15: it plays and stops before the tens are shared (the next box asks them).
            showPicture={checkPic(ben.frames, { ask: ben.at.start, from: ben.at.share[0], to: ben.at.brk[0] })("show")}
            options={YN}
            answer="no"
            why={{ yes: "Check by multiplying: 4 × 28 = 112. Is that close to 832?" }}
            showText="Ben's answer is too small. 4 × 28 is not close to 832."
            praise="Right! Ben's answer is too small."
            look={LOOK.zero}
            then={[
              {
                prompt: pv("3 tens ÷ 4 = ☐ tens with 3 tens left over"),
                answer: 0,
                tone: "a",
                picture: checkPic(ben.frames, { ask: ben.at.brk[0], from: ben.at.share[1], to: ben.at.share[1], ring: idStarts("e1") }),
                nudge: "3 tens for 4 groups. Can every group get 1 ten?",
                why: { 1: "4 × 1 = 4. That is more than 3.", 3: "3 is what is left over. How many does each group get?" },
                showText: pv("Watch: 3 is less than 4. Each group gets 0 tens."),
                praise: pv("Yes! 0 tens in each group."),
                look: LOOK.zero,
              },
              {
                prompt: "So 832 ÷ 4 = ☐",
                answer: 208,
                tone: "c",
                picture: checkPic(ben.frames, { ask: ben.at.share[1], from: ben.at.brk[1], to: ben.at.combine, ring: idStarts("e") }),
                nudge: pv("2 hundreds, 0 tens, then share the 32 ones."),
                why: { 28: "That is Ben's answer. Keep the 0.", 280: "Look at the ones: 32 ones ÷ 4." },
                showText: pv("Watch: 2 hundreds + 0 tens + 8 ones = 208."),
                praise: "Yes! 832 ÷ 4 = 208.",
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
      pairLabel="156 ÷ 4, then 412 ÷ 4"
      examples={[
        {
          id: "small",
          label: "156 ÷ 4: not enough hundreds",
          spot: LOOK.enough.target,
          lookFrom: exSmall.at.enough,
          frames: exSmall.frames,
          moreSpots: [
            { spot: LOOK.ba.target, lookFrom: exSmall.at.ba },
            { spot: LOOK.brk.target, lookFrom: exSmall.at.brk[0] },
          ],
        },
        {
          id: "zero",
          label: "412 ÷ 4: a 0 in the answer",
          spot: LOOK.share.target,
          lookFrom: exZero.at.share[0],
          frames: exZero.frames,
          moreSpots: [
            { spot: LOOK.zero.target, lookFrom: exZero.at.share[1] },
            { spot: LOOK.combine.target, lookFrom: exZero.at.combine },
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

export const U3_BUCKETS: U3Kind[] = ["threeDigit", "smallFirst", "zeroIn", "claim"];
const LINE_BUCKETS = ["threeDigit", "smallFirst", "zeroIn"] as const;

/** The enough Yes/No step (note u3; a wrong tap keeps the question; the lines are its follow-up). */
export function enoughStep(n: number, d: number): Step {
  const yes = enoughYes(n, d);
  return yesNo(enoughAsk(n, d), yes, {
    hint: canEach(n, d),
    explain: pv(yes ? `Yes! ${enoughWhy(n, d)}` : `Right! ${enoughWhy(n, d)}`),
    showMe: pv(enoughWhy(n, d)),
  });
}

export function u3LinesProblem(bucket: U3Kind, look?: ExploreTarget): Problem {
  const [n, d] = drawU3(bucket);
  void look;
  const { lines, meta, quo, rem } = shareLines(n, d, { fadeBa: faded(UNIT_ID, bucket), form: anyForm() });
  const { frames, at } = matFrames(n, d, { enough: true });
  const steps: Step[] = [enoughStep(n, d), ...lineSteps(lines, meta)];
  const plan: PicPlan[] = [{ ask: at.start, from: at.enough!, to: at.enough!, ring: idStarts(`sh${digitsOf(n).length - 1}`), playOnMiss: true }, ...matPlans(at, meta, at.enough)];
  hold(steps, frames, plan);
  return {
    title: "Written steps",
    bucket,
    story: `${n} ÷ ${d}. First, are there enough hundreds? Then fill in the written steps.`,
    steps,
    board: linesBoard(lines, undefined, 1),
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${n} on a place mat with ${d} groups` }),
    wrapUp: `${n} ÷ ${d} = ${qr(quo, rem)}.`,
  };
}

/**
 * Ben's claim (right half the time). Round 2, L7 / C2-03: half the answers have a 0 in the tens and half
 * have no 0; a wrong claim leaves the 0 out, writes a 0 in the tens, or has a wrong ones digit, so
 * neither "has a 0" nor "a 0 in the tens" decides it (ddLogic `zeroClaim`). Step 2 (both ways) breaks
 * the tens left over into ones (10 or more, never a printed digit). A right claim is then checked by
 * multiplying (multiply first, then add the remainder, over the rows picture; C2-06); a wrong one asks
 * the answer.
 */
function claimProblem(): Problem {
  const c = zeroClaim(Math.random() < 0.5);
  const { n, d, q, r, right, tens } = c;
  const who = CHECKER.u3;
  const said = r ? `${qr(c.said, r)}` : String(c.said);
  const { frames, at } = matFrames(n, d);
  const rows = checkRowsFrames(n, d);
  const form = anyForm();
  // Round 2, E2-09: "the ones digit", never "Ben's ones".
  const why = right
    ? c.zero
      ? `Yes! ${who} kept the 0 in the tens.`
      : `Yes! Each place of ${who}'s answer is right.`
    : c.how === "drop"
      ? `Right! ${who} left out the 0.`
      : c.how === "add"
        ? `Right! The tens digit is not 0. Each group gets some tens.`
        : `Right! The ones digit of ${who}'s answer is wrong.`;
  const L = tens.left;
  const o = tens.nextDigit!;
  const steps: Step[] = [
    yesNo(`${who} says ${n} ÷ ${d} = ${said}. Is ${who} right?`, right, {
      // Round 3, E3-01: no "+ 0" at R 0.
      hint: `Check by multiplying: ${d} × ${c.said}${r ? ` + ${r}` : ""}. Do you get back to ${n}?`,
      explain: why,
      showMe: `Share the hundreds, then the tens, then the ones. Check each place of ${who}'s answer.`,
    }),
    num(pv(`Share the tens. Break the ${placeW(1, L)} left over into ones: ${placeW(1, L)} + ${placeW(0, o)} = ☐ ones`), tens.next!, {
      hint: pv(`1 ten = 10 ones. ${placeW(1, L)} = ${L * 10} ones. Add the ${placeW(0, o)}.`),
      explain: pv(`${L * 10} + ${o} = ${placeW(0, tens.next!)}.`),
      tone: "b",
      diagnose: (v) => (v === L + o ? `${placeW(1, L)} ${L === 1 ? "is" : "are"} ${L * 10} ones, not ${L}.` : null),
    }),
    ...(right
      ? [
          // Round 3, E3-01: with nothing left over there is no add step.
          num(`Check by multiplying: ${d} × ${q} = ☐`, d * q, { hint: `Multiply each place by ${d}. Then add the parts.`, explain: r ? `${d} × ${q} = ${d * q}.` : `${d} × ${q} = ${d * q}. Nothing is left over. We get back to ${n}. ${who} is right.`, diagnose: (v) => (v === d + q ? "Multiply. Do not add." : null) }),
          ...(r ? [num(`Add the remainder: ${d * q} + ${r} = ☐`, n, { hint: "Add the remainder.", explain: `${d * q} + ${r} = ${n}. ${who} is right.`, diagnose: (v) => (v === d * q ? "Add the remainder too." : null) })] : []),
        ]
      : [answerPair(`${n} ÷ ${d} = `, q, r, form, { hint: c.zero ? "Write each place's number. Keep the 0 in the tens." : "Write each place's number. Share the ones.", explain: `${n} ÷ ${d} = ${qr(q, r)}.` })]),
  ];
  // Round 1, C1-09: the wrong-tap replay stops at the tens, before the ones are made.
  const plan: PicPlan[] = [
    { ask: at.start, from: at.share[0], to: at.share[1], ring: idStarts("e1"), playOnMiss: true },
    { ask: at.share[1], from: at.brk[1], to: at.brk[1], ring: idStarts("sh0") },
    ...(right
      ? [
          { ask: rows.at.rows, from: rows.at.tens, to: r ? rows.at.sum : rows.at.same, ring: idStarts("lb"), frames: rows.frames },
          ...(r ? [{ ask: rows.at.sum, from: rows.at.sum, to: rows.at.same, ring: idStarts("sum"), frames: rows.frames }] : []),
        ]
      : [{ ask: at.brk[1], from: at.share[2], to: at.combine, ring: idStarts("e") }]),
  ];
  hold(steps, frames, plan);
  return {
    title: "Is it right?",
    bucket: "claim",
    story: `${who} found ${n} ÷ ${d}.`,
    steps,
    visual: planVisual(frames, plan, { label: `${n} on a place mat with ${d} groups` }),
    wrapUp: `${n} ÷ ${d} = ${qr(q, r)}.`,
  };
}

export const shareBigger: Unit = {
  id: UNIT_ID,
  title: "Share Bigger Numbers",
  goal: "Share hundreds, then tens, then ones. Break what is left over into the next place.",
  standard: "4.NBT.6",
  keyIdea: (
    <>
      <p>{pv("Too few hundreds for every group? Break them into tens.")}</p>
      <p>Share one place at a time. If a place is not enough for every group, each group gets 0 there. Keep the 0.</p>
    </>
  ),
  preview: () => <Still frames={exZero.frames} k={exZero.at.combine} label="412 shared on a place mat" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Written steps", make: (b) => u3LinesProblem((b as U3Kind) ?? LINE_BUCKETS[Math.floor(Math.random() * LINE_BUCKETS.length)]), buckets: [...LINE_BUCKETS], bucketNames: { threeDigit: "Three-digit number", smallFirst: "First digit too small", zeroIn: "A 0 in the answer" } },
    { label: "Is it right?", make: () => claimProblem(), buckets: ["claim"] },
  ],
  requiredBuckets: [...U3_BUCKETS],
  test: shareBiggerTest,
};
