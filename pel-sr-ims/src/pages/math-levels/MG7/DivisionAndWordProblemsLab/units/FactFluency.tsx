import { useContext, useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { closeScene, divFactScene, oneZeroScene, type DivAt } from "../diagrams/dwScenes";
import { NAMES, THINGS, divParts, divPlan, drawClose, drawDivFact, plural, skipList, type DivPart, type FactBucket } from "../dwLogic";
import { A, C, O, Q } from "../dwWords";
import { ExploreWith, checkPic, planVisual, Recheck, YN, hold, num, still, whyOf, yesNo } from "../dwKit";
import { factFluencyTest } from "./FactFluencyTest";

// ============================================================================
// Unit 3: Division Facts (3.OA.7). Rebuilt 2026-12-06 from the approved mockup
// with Mr. Lee's answers: strategy first (think of the × fact, then start from
// a fact you know), facts to 10 × 10 (13A), 0 ÷ n and n ÷ 1 in the Watch, never
// ÷ 0 (6A), the square facts kept but no square-fact count question (5A), the
// ÷ Fact Warm-up from this unit on (7). Unit id kept (saved progress);
// requiresIntro + reintroEverySolved 20 (7).
// ============================================================================

const COOKIES = THINGS.find((t) => t.many === "cookies") ?? THINGS[0];

// Watch numbers (never Check numbers): 56 ÷ 7; 6 ÷ 1 and 0 ÷ 4; 27 ÷ 3; 24 ÷ 4 then 28 ÷ 4.
const exFive = divFactScene(divPlan(56, 7));
const exOneZero = oneZeroScene(6, 4, COOKIES);
const exTen = divFactScene(divPlan(27, 3));
const exClose = closeScene(4, 6);

const LOOK = {
  five: { target: "u3-five", label: "Explore: 56 ÷ 7", say: "Look here. Start with 5 rows, then count on." },
  oneZero: { target: "u3-one-zero", label: "Explore: 1 and 0", say: "Look here. Share into 1 group. Then share 0." },
  ten: { target: "u3-ten", label: "Explore: 27 ÷ 3", say: "Look here. 10 rows take away 1 row." },
  tenOther: { target: "u3-ten-other", label: "Explore: 27 ÷ 3", say: "Look here. 9 rows of 3. How many in each row?" },
  close: { target: "u3-close", label: "Explore: one more row", say: "Look here. One more row adds 1 to the answer." },
};

/**
 * Each strategy part's picture: asked at the frame the last part ended on; the
 * show-it plays this part only. Round 1 (C1-01): the first part is asked on
 * `row1` (one row and "C in each row"), which is also its hint frame.
 */
function partPlan(at: Record<DivAt, number>, parts: DivPart[], kind: string): PicPlan[] {
  let ask = at.row1;
  return parts.map((pt, i) => {
    // Round 2 (C2-27): "10 rows take away 1" plays the take-away, and its hint shows it. Round 3
    // (C3-37): every Show me starts one frame earlier (dwKit `lead`), here at `known`, so the
    // red slash is seen being drawn.
    const tenLast = kind === "fromTen" && pt.key === "total";
    const from = pt.key === "known" ? at.known : pt.key === "on" ? at.on : tenLast ? at.on : kind === "fromFive" ? at.count : at.known;
    const to = pt.key === "known" ? at.known : pt.key === "on" ? at.on : at.eq;
    const p: PicPlan = { ask, hint: i === 0 ? at.row1 : tenLast ? at.on : undefined, from, to };
    ask = to;
    return p;
  });
}

// ============================================================================
// CHECK FOR UNDERSTANDING. First visit: 63 ÷ 9 (from 5 × 9); 8 ÷ 1 and 0 ÷ 8;
// 42 ÷ 6 then Ana's 48 ÷ 6 = 7; 36 ÷ 4 (☐ × 4 = 36) and 36 ÷ 9. A re-check
// (round 1, C1-18) draws fresh numbers for the same 4 kinds, never the Watch's.
// ============================================================================

interface FactsNums {
  /** Q1: 5 rows and count on (R 6–8). */
  q1: { N: number; C: number };
  /** Q2: n ÷ 1 and 0 ÷ n. */
  q2: number;
  /** Q3: N = C × R, then one more row (the claim keeps R). */
  q3: { C: number; R: number };
  /** Q4: 10 rows take away 1 (R = 9), then the other way. */
  q4: { N: number; C: number };
}

const FIRST: FactsNums = { q1: { N: 63, C: 9 }, q2: 8, q3: { C: 6, R: 7 }, q4: { N: 36, C: 4 } };

function drawFacts(): FactsNums {
  let c1: number, r1: number;
  do {
    c1 = pick([3, 4, 6, 7, 8, 9]);
    r1 = pick([6, 7, 8]);
  } while (c1 === r1 || (c1 === 7 && r1 === 8));
  let c3: number, r3: number;
  do {
    c3 = pick([3, 4, 6, 7, 8, 9]);
    r3 = pick([6, 7, 8]);
    // Never the Watch's 24 ÷ 4 or 28 ÷ 4 (round 2, C2-33).
  } while (c3 === r3 || (c3 === c1 && r3 === r1) || (c3 === 4 && (r3 === 6 || r3 === 7)));
  const c4 = pick([4, 6, 7, 8]);
  return { q1: { N: c1 * r1, C: c1 }, q2: pick([2, 3, 5, 7, 8, 9]), q3: { C: c3, R: r3 }, q4: { N: 9 * c4, C: c4 } };
}

function FactsCheck({ onComplete }: { onComplete?: () => void }) {
  const re = useContext(Recheck);
  // Round 2 (C2-24): read once when the Check opens. Passing it the first time
  // flips `re`; the passed Check must stay on screen, not redraw.
  const [d] = useState(() => (re ? drawFacts() : FIRST));
  const q1 = useMemo(() => divFactScene(divPlan(d.q1.N, d.q1.C)), [d]);
  const q2a = useMemo(() => divFactScene(divPlan(d.q2, 1)), [d]);
  const q2b = useMemo(() => divFactScene(divPlan(0, d.q2)), [d]);
  const q3 = useMemo(() => closeScene(d.q3.C, d.q3.R), [d]);
  const q4 = useMemo(() => divFactScene(divPlan(d.q4.N, d.q4.C), { other: true }), [d]);
  // Q1
  const { N: N1, C: C1 } = d.q1;
  const R1 = N1 / C1;
  const F1 = 5 * C1;
  const on1 = skipList(C1, R1 - 5, F1);
  // Q2
  const n2 = d.q2;
  // Q3
  const { C: C3, R: R3 } = d.q3;
  const N3 = C3 * R3;
  const M3 = N3 + C3;
  // Q4
  const { N: N4, C: C4 } = d.q4;
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={`${N1} ÷ ${C1}. Start with 5 × ${C1} = ${F1}. Count on by ${C1}s: ${on1}. How many more ${C1}s?`}
            answer={R1 - 5}
            tone="a"
            picture={checkPic(q1.frames, { ask: q1.at.known, from: q1.at.on, to: q1.at.on }, { label: `Rows of ${C1} dots` })}
            nudge={`${F1}, then ${on1}. Count the jumps.`}
            why={whyOf(R1 - 5, [
              [
                R1,
                <>
                  That is all the rows. How many <b>more</b> after 5?
                </>,
              ],
              [N1, `${N1} is the total. Count the ${C1}s after ${F1}.`],
              [N1 - F1, `That is ${N1} − ${F1}. How many ${C1}s is that?`],
            ])}
            showText={`Watch: ${on1}. That is ${plural(R1 - 5, "more row", "more rows")} of ${C1}.`}
            praise={`Yes! ${plural(R1 - 5, "more row", "more rows")}.`}
            look={LOOK.five}
            then={[
              {
                prompt: `5 rows and ${plural(R1 - 5, "more row", "more rows")}. So ${N1} ÷ ${C1} = ☐`,
                answer: R1,
                tone: "a",
                picture: checkPic(q1.frames, { ask: q1.at.on, from: q1.at.count, to: q1.at.eq }),
                nudge: `Add the rows: 5 + ${R1 - 5}.`,
                why: whyOf(R1, [
                  [R1 - 5, `${R1 - 5} is the number of rows after 5. Add the 5 rows.`],
                  [C1, `${C1} is in each row. How many rows?`],
                  [N1 - C1, "Divide. Do not take away."],
                ]),
                showText: `Watch: 5 + ${R1 - 5} = ${R1} rows. ${R1} × ${C1} = ${N1}.`,
                praise: `Yes! ${N1} ÷ ${C1} = ${R1}.`,
                look: LOOK.five,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={`${n2} ÷ 1 = ☐`}
            answer={n2}
            tone="b"
            picture={checkPic(q2a.frames, { ask: q2a.at.ask, from: q2a.at.count, to: q2a.at.eq }, { label: `${n2} dots and 1 group` })}
            nudge={`Share ${n2} into 1 group. How many are in it?`}
            // Round 1 (E1-06): no reason says the answer.
            why={whyOf(n2, [
              [1, "1 is the group. How many go in it?"],
              [n2 - 1, "Nothing is taken away. Put them all in 1 group."],
              [0, `Share ${n2} into 1 group. Count what is in it.`],
            ])}
            showText={`Watch: all ${n2} go in the 1 group.`}
            praise={`Yes! ${n2} ÷ 1 = ${n2}.`}
            look={LOOK.oneZero}
            then={[
              {
                prompt: `0 ÷ ${n2} = ☐`,
                answer: 0,
                tone: "b",
                picture: checkPic(q2b.frames, { ask: q2b.at.ask, from: q2b.at.count, to: q2b.at.eq }),
                nudge: "There is nothing to share.",
                why: whyOf(0, [
                  [n2, `${n2} is the number of groups. There is nothing to put in them.`],
                  [1, "There is nothing to share. What does each group get?"],
                ]),
                showText: "Watch: 0 to share. Each group gets 0.",
                praise: `Yes! 0 ÷ ${n2} = 0.`,
                look: LOOK.oneZero,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={`${N3} ÷ ${C3} = ☐`}
            answer={R3}
            tone="a"
            picture={checkPic(q3.frames, { ask: q3.at.row1, hint: q3.at.row1, from: q3.at.rows, to: q3.at.f1 }, { label: `Rows of ${C3} dots` })}
            nudge={`Think: what times ${C3} is ${N3}? 5 × ${C3} = ${5 * C3}. Count on by ${C3}s.`}
            why={whyOf(R3, [
              [C3, `${C3} is in each row. How many rows?`],
              [N3 - C3, "Divide. Do not take away."],
              [R3 + 1, `${R3 + 1} × ${C3} is ${M3}. That is too many.`],
            ])}
            showText={`Watch: ${skipList(C3, 3)} … ${N3}. ${R3} rows of ${C3}.`}
            praise={`Yes! ${R3} × ${C3} = ${N3}.`}
            look={LOOK.five}
            then={[
              {
                prompt: `Ana says ${M3} ÷ ${C3} = ${R3}. Is she right?`,
                answer: "no",
                options: YN,
                picture: checkPic(q3.frames, { ask: q3.at.f1, from: q3.at.more, to: q3.at.f2 }),
                nudge: `${M3} is ${N3} and one more ${C3}.`,
                why: { yes: `${M3} has one more row of ${C3} than ${N3}.` },
                showText: `Watch: one more row of ${C3} makes ${M3}. That is ${R3 + 1} rows.`,
                praise: `Right! ${M3} has one more row.`,
                look: LOOK.close,
              },
              {
                prompt: `${M3} ÷ ${C3} = ☐`,
                answer: R3 + 1,
                tone: "a",
                nudge: `${N3} ÷ ${C3} = ${R3}. One more row of ${C3}.`,
                why: whyOf(R3 + 1, [
                  [R3, `That is ${N3} ÷ ${C3}. ${M3} has one more row.`],
                  [C3, `${C3} is in each row. How many rows?`],
                ]),
                showText: `Watch: ${R3} rows and 1 more row is ${R3 + 1} rows.`,
                praise: `Yes! ${M3} ÷ ${C3} = ${R3 + 1}.`,
                look: LOOK.close,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={`${N4} ÷ ${C4}. Think: ☐ × ${C4} = ${N4}. What goes in the blank?`}
            answer={9}
            tone="a"
            picture={checkPic(q4.frames, { ask: q4.at.row1, hint: q4.at.row1, from: q4.at.known, to: q4.at.count }, { label: `Rows of ${C4} dots` })}
            nudge={`10 × ${C4} = ${10 * C4}. Take away 1 row of ${C4}.`}
            why={whyOf(9, [
              [10, `10 × ${C4} is ${10 * C4}. Take away 1 row.`],
              [C4, `${C4} is in each row. How many rows?`],
              [N4 - C4, "Divide. Do not take away."],
            ])}
            showText={`Watch: 10 rows is ${10 * C4}. Take away 1 row: ${N4}. 9 rows.`}
            praise={`Yes! 9 × ${C4} = ${N4}.`}
            look={LOOK.ten}
            then={[
              {
                prompt: `The other way: ${N4} ÷ 9 = ☐`,
                answer: C4,
                tone: "b",
                picture: checkPic(q4.frames, { ask: q4.at.other, from: q4.at.eq, to: q4.at.eq }),
                nudge: `${N4} in 9 rows. How many in each row? Think: 9 × ☐ = ${N4}.`,
                why: whyOf(C4, [
                  [9, "9 is the number of rows. How many in each row?"],
                  [N4 - 9, "Divide. Do not take away."],
                ]),
                showText: `Watch: 9 rows of ${C4}. ${N4} ÷ 9 = ${C4}.`,
                praise: `Yes! ${N4} ÷ 9 = ${C4}.`,
                look: LOOK.tenOther,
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
      pairLabel="56 ÷ 7, then 1 and 0"
      examples={[
        { id: "five", label: "56 ÷ 7: 5 rows and count on", spot: LOOK.five.target, lookFrom: exFive.at.known, frames: exFive.frames },
        { id: "oneZero", label: "6 ÷ 1 and 0 ÷ 4", spot: LOOK.oneZero.target, lookFrom: exOneZero.at.one, frames: exOneZero.frames },
        { id: "ten", label: "27 ÷ 3: think in tens", spot: LOOK.ten.target, lookFrom: exTen.at.known, moreSpots: [{ spot: LOOK.tenOther.target, lookFrom: exTen.at.count }], frames: exTen.frames },
        { id: "close", label: "24 ÷ 4, then 28 ÷ 4", spot: LOOK.close.target, lookFrom: exClose.at.more, frames: exClose.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return <ExploreWith watch={<Watch />} check={(done) => <FactsCheck onComplete={done} />} onIntroDone={onIntroDone} />;
}

// ============================================================================
// PRACTICE
// ============================================================================

export const FACT_BUCKETS = ["easy", "skip", "fromFive", "fromTen", "squares", "closeFacts"] as const;

const TITLES: Record<FactBucket, string> = {
  easy: "Easy facts: 1, 2, 5, 10 and 0",
  skip: "Skip count",
  fromFive: "5 rows and more",
  // Round 3 (C3-40 + E3-35, lead's call A): a title that names no answer (R = 10 draws answer 10).
  fromTen: "Think in tens",
  squares: "Square facts (7 rows of 7)",
  closeFacts: "One more row",
};

const wordsFirst = () => Math.random() < 0.5;

function strategyProblem(bucket: Exclude<FactBucket, "closeFacts">): Problem {
  const [N, Cn] = drawDivFact(bucket);
  const p = divPlan(N, Cn);
  const { R } = p;
  const { frames, at } = divFactScene(p, { other: true });
  const parts = divParts(p);
  const steps: Step[] = parts.map((pt) =>
    num(pt.prompt, pt.answer, {
      tone: pt.tone,
      hint: pt.hint,
      showMe: pt.show,
      explain: pt.show,
      diagnose: (v) => (pt.key !== "total" ? null : v === N - Cn && N > 0 ? "Divide. Do not take away." : v === Cn && Cn !== R ? `${Cn} is in each row. How many rows?` : null),
    })
  );
  const plan = partPlan(at, parts, p.kind);
  // The rest of the problem: the other ÷ fact, or the × check (squares, 0 and 1).
  if (p.kind === "zero" || p.kind === "one" || R === Cn) {
    const a = p.kind === "one" ? N : R;
    const b = p.kind === "one" ? 1 : Cn;
    steps.push(num(`Check it: ${a} × ${b} = ☐`, a * b, { hint: `${a} rows of ${b}.`, showMe: `${a} × ${b} = ${a * b}.`, explain: `${a} × ${b} = ${a * b}. It checks.`, diagnose: (v) => (v === a + b ? "That adds. Multiply." : null) }));
  } else {
    // Round 1 (E1-06): the hint no longer says the answer; asked on the rows with no "in each row" label (C1-04).
    steps.push(num(`The other way: ${N} ÷ ${R} = ☐`, Cn, { tone: "b", hint: `${N} in ${plural(R, "row")}. How many in each row? Think: ${R} × ☐ = ${N}.`, showMe: `${plural(R, "row")} of ${Cn}. ${N} ÷ ${R} = ${Cn}.`, explain: `${N} ÷ ${R} = ${Cn}.`, diagnose: (v) => (v === R ? `${R} is the number of rows. How many in each row?` : null) }));
  }
  const otherWay = !(p.kind === "zero" || p.kind === "one" || R === Cn);
  plan.push({ ask: otherWay ? at.other : at.eq, from: at.eq, to: at.eq });
  hold(steps, frames, plan);
  return {
    // Round 2 (C2-25): one title for the bucket, whatever the answer.
    title: TITLES[bucket],
    bucket,
    story: (
      <>
        <C>{N}</C> ÷ <O>{Cn}</O> = <Q />
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: Cn === 1 || N === 0 ? "Dots and groups" : `Rows of ${Cn} dots` }),
    wrapUp: (
      <>
        <C>{N}</C> ÷ <O>{Cn}</O> = <A>{R}</A>.
      </>
    ),
  };
}

/**
 * One more row. Round 1 (C1-02): the follow-up is the same for both answers and
 * is never on screen: "One more row again: P ÷ C = ☐" (P = M + C). X4: the
 * first hint starts from 5 × C only when 5 rows fit in the total.
 */
function closeProblem(): Problem {
  const { N, C: Cn, R, M, claim, right } = drawClose();
  const P = M + Cn;
  const who = pick(NAMES);
  const { frames, at } = closeScene(Cn, R, { again: true });
  const steps: Step[] = [
    num(`${N} ÷ ${Cn} = ☐`, R, {
      tone: "a",
      hint: R > 5 ? `Think: what times ${Cn} is ${N}? Start with 5 × ${Cn} = ${5 * Cn}.` : `Think: what times ${Cn} is ${N}? Skip count by ${Cn}s to ${N}.`,
      showMe: `${plural(R, "row")} of ${Cn} is ${N}.`,
      explain: `${R} × ${Cn} = ${N}.`,
      diagnose: (v) => (v === Cn ? `${Cn} is in each row. How many rows?` : v === N - Cn ? "Divide. Do not take away." : null),
    }),
    yesNo(`${who.name} says ${M} ÷ ${Cn} = ${claim}. Is ${who.he.toLowerCase()} right?`, right, {
      hint: `${M} is ${N} and one more ${Cn}.`,
      showMe: `One more row of ${Cn}: ${plural(R + 1, "row")}. ${M} ÷ ${Cn} = ${R + 1}.`,
      // E1-05: nothing here says the next step's answer.
      explain: right ? `Yes! One more row adds 1. ${who.name} is right.` : `Right! ${M} has one more row than ${N}.`,
    }),
    num(`One more row again: ${P} ÷ ${Cn} = ☐`, R + 2, {
      tone: "a",
      hint: `${P} is ${M} and one more row of ${Cn}.`,
      showMe: `${plural(R + 1, "row")} and 1 more row: ${plural(R + 2, "row")}.`,
      explain: `${P} ÷ ${Cn} = ${R + 2}.`,
      diagnose: (v) => (v === R + 1 ? `That is ${M} ÷ ${Cn}. ${P} has one more row.` : v === R ? `That is ${N} ÷ ${Cn}. ${P} has 2 more rows.` : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.row1, hint: at.row1, from: at.rows, to: at.f1 },
    { ask: at.f1, from: at.more, to: at.f2, playOnMiss: true },
    { ask: at.f2, from: at.more2, to: at.f3 },
  ];
  hold(steps, frames, plan);
  return {
    title: TITLES.closeFacts,
    bucket: "closeFacts",
    story: (
      <>
        <C>{N}</C> ÷ <O>{Cn}</O>, then <C>{M}</C> ÷ <O>{Cn}</O>
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: wordsFirst(), label: `Rows of ${Cn} dots` }),
    wrapUp: (
      <>
        One more row of <O>{Cn}</O> adds 1: <C>{M}</C> ÷ <O>{Cn}</O> = <A>{R + 1}</A> and <C>{P}</C> ÷ <O>{Cn}</O> = <A>{R + 2}</A>.
      </>
    ),
  };
}

export function factsMake(target?: string): Problem {
  const b = (target as FactBucket) ?? pick(FACT_BUCKETS);
  if (b === "closeFacts") return closeProblem();
  return strategyProblem(b);
}

function Preview() {
  return still(exFive.frames, exFive.at.count, "56 ÷ 7: 5 rows and 3 more rows");
}

export const factFluency: Unit = {
  id: "factFluency",
  title: "Division Facts",
  goal: "Think of the × fact. Start from a fact you know.",
  standard: "3.OA.7",
  keyIdea: (
    <>
      <p>
        To divide, think of the × fact. <C>20</C> ÷ <O>5</O>: what times <O>5</O> is <C>20</C>?
      </p>
      <p>Start from a fact you know: 5 rows, then count on. Or 10 rows, then take away 1 row.</p>
      <p>A number ÷ 1 is the same number. 0 ÷ a number is 0.</p>
      <p>The answer to a division is called the quotient.</p>
      <p>Use the Division Fact Warm-up to get fast.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  reintroEverySolved: 20,
  problems: [
    { label: TITLES.easy, make: () => strategyProblem("easy"), buckets: ["easy"] },
    { label: TITLES.skip, make: () => strategyProblem("skip"), buckets: ["skip"] },
    { label: TITLES.fromFive, make: () => strategyProblem("fromFive"), buckets: ["fromFive"] },
    { label: TITLES.fromTen, make: () => strategyProblem("fromTen"), buckets: ["fromTen"] },
    { label: TITLES.squares, make: () => strategyProblem("squares"), buckets: ["squares"] },
    { label: TITLES.closeFacts, make: () => closeProblem(), buckets: ["closeFacts"] },
  ],
  requiredBuckets: [...FACT_BUCKETS],
  test: factFluencyTest,
};
