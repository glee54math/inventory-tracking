import { useContext, useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { closeScene, divFactScene, oneZeroScene, type DivAt } from "../diagrams/dwScenes";
import { CHECKER, THINGS, divParts, divPlan, drawClose, drawDivFact, plural, skipList, type DivPart, type DivPlan, type FactBucket, type GroupSeg } from "../dwLogic";
import { A, C, O, Q } from "../dwWords";
import { ExploreWith, checkPic, fillIn, oneLine, planVisual, Recheck, YN, hold, num, still, twoLine, whyOf, yesNo } from "../dwKit";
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
  five: { target: "u3-five", label: "Explore: 56 ÷ 7", say: "Look here. Start with 5 groups, then count on." },
  oneZero: { target: "u3-one-zero", label: "Explore: 1 and 0", say: "Look here. Share into 1 group. Then share 0." },
  // Mr. Lee 2026-12-10 (rule page Q3 Skip): think in tens is 9 groups only, so it always takes away 1 group.
  ten: { target: "u3-ten", label: "Explore: 27 ÷ 3", say: "Look here. Start with 10 groups. Then take away 1 group." },
  tenOther: { target: "u3-ten-other", label: "Explore: 27 ÷ 3", say: "Look here. 9 rows of 3. How many in each row?" },
  close: { target: "u3-close", label: "Explore: one more row", say: "Look here. One more row adds 1 to the answer." },
};

/**
 * Each strategy part's picture: asked at the frame the last part ended on; the
 * show-it plays this part only. Round 1 (C1-01): the first part is asked on
 * `row1` (one row and "C in each row"), which is also its hint frame.
 */
function partPlan(at: Record<DivAt, number>, parts: DivPart[]): PicPlan[] {
  let ask = at.row1;
  return parts.map((pt, i) => {
    // Mr. Lee 2026-12-09: the groups sentence (5 rows and more, think in tens) plays the count on
    // or the take-away, then the "groups of" line (`count`); its hint shows the count on / take-away.
    // Round 3 (C3-37): every Show me starts one frame earlier (dwKit `lead`).
    const p: PicPlan =
      pt.key === "known"
        ? { ask, hint: at.row1, from: at.known, to: at.known }
        : pt.frame
          ? { ask, hint: at.on, from: at.on, to: at.count }
          : { ask, hint: i === 0 ? at.row1 : undefined, from: at.known, to: at.eq };
    ask = p.to;
    return p;
  });
}

// ============================================================================
// CHECK FOR UNDERSTANDING. First visit: 63 ÷ 9 (from 5 × 9); 8 ÷ 1 and 0 ÷ 8;
// 42 ÷ 6 then Ella's 48 ÷ 6 = 7; 36 ÷ 4 (☐ × 4 = 36) and 36 ÷ 9. A re-check
// (round 1, C1-18) draws fresh numbers for the same 4 kinds, never the Watch's.
// ============================================================================

interface FactsNums {
  /** Q1: 5 rows and count on (R 6–8). */
  q1: { N: number; C: number };
  /** Q2: n ÷ 1 and 0 ÷ n. */
  q2: number;
  /** Q3: N = C × R, then one more row (the claim keeps R). */
  q3: { C: number; R: number };
  /** Q4: 10 groups take away 1 (R = 9; Mr. Lee 2026-12-10, Q3 Skip undoes the round 4 8-groups re-check), then the other way. */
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
  const R4 = N4 / C4;
  const K4 = 10 - R4;
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        // Mr. Lee 2026-12-09: the fact you know first (never printed next to the ÷ it helps with),
        // then the groups sentence one box at a time: 5 groups + ☐ groups, then ☐ groups in all.
        (done) => (
          <TypeCheck
            n={1}
            prompt={`Start with a fact you know. 5 × ${C1} = ☐`}
            answer={F1}
            tone="c"
            picture={checkPic(q1.frames, { ask: q1.at.row1, from: q1.at.known, to: q1.at.known }, { label: `Rows of ${C1} dots` })}
            nudge={`5 groups of ${C1}. Skip count by ${C1}s, 5 times.`}
            // Round 4 (E4-42): a reason never confirms a later box's answer.
            why={whyOf(F1, [
              [R1, `That is not 5 × ${C1}. Skip count by ${C1}s, 5 times.`],
              [5 + C1, "That adds. Multiply."],
              [N1, `${N1} is the total. Find 5 × ${C1} first: 5 groups of ${C1}.`],
            ])}
            showText={`Watch: 5 groups of ${C1}. 5 × ${C1} = ${F1}.`}
            praise={`Yes! 5 × ${C1} = ${F1}.`}
            look={LOOK.five}
            then={[
              {
                // Mr. Lee 2026-12-10 (rule page Q1 Skip, undoes C5-01): grammar wins next to a blank too,
                // "☐ group of 9" when the answer is 1. Q3 note: the sentence is one line, never stacked.
                prompt: oneLine(`${N1} = 5 groups of ${C1} + ☐ ${R1 - 5 === 1 ? "group" : "groups"} of ${C1}`),
                answer: R1 - 5,
                tone: "a",
                picture: checkPic(q1.frames, { ask: q1.at.known, from: q1.at.on, to: q1.at.on }),
                nudge: `Count on by ${C1}s from ${F1} to ${N1}. Count the jumps.`,
                why: whyOf(R1 - 5, [
                  // Round 6 (C6-02): a reason never names a later box's answer ("all the groups").
                  [R1, <>Count only the jumps from {F1} to {N1}. How many <b>more</b> groups?</>],
                  [N1, `${N1} is the total. Count the ${C1}s after ${F1}.`],
                  [N1 - F1, `That is ${N1} − ${F1}. How many groups of ${C1} is that?`],
                ]),
                showText: `Watch: ${on1}. That is ${plural(R1 - 5, "more group", "more groups")} of ${C1}.`,
                praise: `Yes! ${plural(R1 - 5, "more group", "more groups")}.`,
                look: LOOK.five,
              },
              {
                // Round 5 (E5-63 b): say what the blank is ("That is" was unclear).
                prompt: twoLine(oneLine(`${N1} = 5 groups of ${C1} + ${R1 - 5} ${R1 - 5 === 1 ? "group" : "groups"} of ${C1} = ☐ groups of ${C1}`), `The number of groups is ${N1} ÷ ${C1}.`),
                answer: R1,
                tone: "a",
                picture: checkPic(q1.frames, { ask: q1.at.on, from: q1.at.count, to: q1.at.eq }),
                nudge: `Add the groups: 5 + ${R1 - 5}.`,
                why: whyOf(R1, [
                  [R1 - 5, `${R1 - 5} is the number of groups after 5. Add the 5 groups.`],
                  [C1, `${C1} is in each group. How many groups?`],
                  [N1 - C1, "Divide. Do not take away."],
                ]),
                showText: `Watch: 5 + ${R1 - 5} = ${R1} groups. ${R1} × ${C1} = ${N1}.`,
                praise: `Yes! ${R1} groups of ${C1}. ${N1} ÷ ${C1} = ${R1}.`,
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
                prompt: `Ella says ${M3} ÷ ${C3} = ${R3}. Is she right?`,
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
        // Mr. Lee 2026-12-09: the fact you know (10 groups), then the groups sentence, then the other way.
        (done) => (
          <TypeCheck
            n={4}
            prompt={`Start with a fact you know. 10 × ${C4} = ☐`}
            answer={10 * C4}
            tone="c"
            picture={checkPic(q4.frames, { ask: q4.at.row1, from: q4.at.known, to: q4.at.known }, { label: `Rows of ${C4} dots` })}
            nudge={`10 groups of ${C4} is ${C4} tens.`}
            // Round 4 (E4-42): a reason never confirms a later box's answer.
            why={whyOf(10 * C4, [
              [R4, `That is not 10 × ${C4}. 10 groups of ${C4} is ${C4} tens.`],
              [10 + C4, "That adds. Multiply."],
              [N4, `${N4} is the total. Find 10 × ${C4} first: 10 groups of ${C4}.`],
            ])}
            showText={`Watch: 10 groups of ${C4}. 10 × ${C4} = ${10 * C4}.`}
            praise={`Yes! 10 × ${C4} = ${10 * C4}.`}
            look={LOOK.ten}
            then={[
              // Round 5 (C5-08, as Q1): the take-away is its own box, then the total groups with the
              // take-away printed. Asked on the 10 groups (the take-away is not drawn yet). Mr. Lee
              // 2026-12-10 (Q1, Q3 Skip): always take away 1, so "☐ group of 4" (grammar next to a blank).
              {
                prompt: oneLine(`${N4} = 10 groups of ${C4} − ☐ ${K4 === 1 ? "group" : "groups"} of ${C4}`),
                answer: K4,
                tone: "a",
                picture: checkPic(q4.frames, { ask: q4.at.known, from: q4.at.on, to: q4.at.on }),
                nudge: `Count back by ${C4}s from ${10 * C4} to ${N4}. Count the jumps.`,
                why: whyOf(K4, [
                  // Round 6 (C6-02 + E6-70): no "groups are left" (box 3's answer); active voice.
                  [R4, `Count only the jumps back from ${10 * C4} to ${N4}. How many groups do you take away?`],
                  [10 * C4 - N4, `That is ${10 * C4} − ${N4}. How many groups of ${C4} is that?`],
                  [C4, `${C4} is in each group. How many groups do you take away?`],
                  [10, "That is all 10 groups. How many do you take away?"],
                ]),
                showText: `Watch: count back by ${C4}s from ${10 * C4} to ${N4}. Take away ${plural(K4, "group")} of ${C4}.`,
                praise: `Yes! Take away ${plural(K4, "group")} of ${C4}.`,
                look: LOOK.ten,
              },
              {
                prompt: oneLine(`${N4} = 10 groups of ${C4} − ${plural(K4, "group")} of ${C4} = ☐ groups of ${C4}`),
                answer: R4,
                tone: "a",
                picture: checkPic(q4.frames, { ask: q4.at.on, from: q4.at.count, to: q4.at.count }),
                nudge: `${10 * C4} take away ${plural(K4, "group")} of ${C4} is ${N4}. 10 groups take away ${plural(K4, "group")}.`,
                why: whyOf(R4, [
                  [10, `10 groups is ${10 * C4}. ${N4} is ${plural(K4, "group")} less.`],
                  [C4, `${C4} is in each group. How many groups?`],
                  [10 + K4, `Take away ${plural(K4, "group")}. Do not add.`],
                ]),
                showText: `Watch: 10 groups take away ${plural(K4, "group")}: ${R4} groups of ${C4}. ${N4} ÷ ${C4} = ${R4}.`,
                praise: `Yes! ${R4} groups of ${C4}. ${N4} ÷ ${C4} = ${R4}.`,
                look: LOOK.ten,
              },
              {
                prompt: `The other way: ${N4} ÷ ${R4} = ☐`,
                answer: C4,
                tone: "b",
                picture: checkPic(q4.frames, { ask: q4.at.other, from: q4.at.eq, to: q4.at.eq }),
                nudge: `${N4} in ${R4} rows. How many in each row? Think: ${R4} × ☐ = ${N4}.`,
                why: whyOf(C4, [
                  [R4, `${R4} is the number of rows. How many in each row?`],
                  [N4 - R4, "Divide. Do not take away."],
                ]),
                showText: `Watch: ${R4} rows of ${C4}. ${N4} ÷ ${R4} = ${C4}.`,
                praise: `Yes! ${N4} ÷ ${R4} = ${C4}.`,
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
        { id: "five", label: "56 ÷ 7: 5 groups and count on", spot: LOOK.five.target, lookFrom: exFive.at.known, frames: exFive.frames },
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
  // Round 4 (C4-06 + E4-41): "groups", the word of the sentence the student fills in.
  fromFive: "5 groups and more",
  // Round 3 (C3-40 + E3-35, lead's call A): a title that names no answer (R = 10 draws answer 10).
  fromTen: "Think in tens",
  // Round 5 (C5-04): no example in the title ("7 groups of 7" printed the answer to 49 ÷ 7).
  squares: "Square facts",
  closeFacts: "One more row",
};

const wordsFirst = () => Math.random() < 0.5;

/**
 * Named reasons for a groups sentence (fillIn): `typed` in blank order. Round 4
 * (English §5 b): "7 groups of 3" typed for "3 groups of 7" is true but the
 * sentence is about groups of 7, so it says which way round.
 */
function groupsWhy(frame: GroupSeg[], p: DivPlan) {
  const { N, C: Cn, R } = p;
  // The 5 numbers after "N =" sit at frame[1], [3], [5], [7], [9]; slot k of each blank, in order.
  const slots = [1, 3, 5, 7, 9].filter((pos) => typeof frame[pos] === "object").map((pos) => (pos - 1) / 2);
  const vals = p.kind === "fromFive" ? [5, Cn, R - 5, Cn, R] : [10, Cn, 10 - R, Cn, R];
  return (typed: (number | null)[]): string | null => {
    const at = (slot: number) => (slots.includes(slot) ? typed[slots.indexOf(slot)] : vals[slot]);
    for (const [a, b] of [
      [0, 1],
      [2, 3],
    ]) {
      if (vals[a] !== vals[b] && slots.includes(a) && slots.includes(b) && at(a) === vals[b] && at(b) === vals[a]) return `Each group has ${Cn}. Write ${plural(vals[a], "group")} of ${Cn}.`;
    }
    // Round 6 (C6-05): the start was a blank and the student wrote a different true sentence
    // ("28 = 4 groups of 4 + 3 groups of 4 = 7 groups of 4"): right math, not the strategy.
    const start = at(0);
    const k = at(2);
    if (slots.includes(0) && start !== null && k !== null && start !== vals[0] && at(1) === Cn && at(3) === Cn && at(4) === R && (p.kind === "fromFive" ? start + k : start - k) === R)
      return `That is true too, but start from ${vals[0]} groups.`;
    const g = at(4);
    if (g === null || g === R) return null;
    if (p.kind === "fromFive" && g === R - 5) return "That is the number of groups after 5. Add the 5 groups.";
    if (p.kind === "fromTen" && g === 10) return `10 groups of ${Cn} is ${10 * Cn}. ${N} is less than that. Take away groups.`;
    if (g === Cn) return `${Cn} is in each group. How many groups?`;
    return null;
  };
}

/** Round 4 (E4-42): a wrong number in the "fact you know" box gets what the box asks, never a later box's answer. */
function knownWhy(p: DivPlan, v: number): string | null {
  const { N, C: Cn, R } = p;
  const ten = p.kind === "fromTen";
  if (v === R) return ten ? `That is not 10 × ${Cn}. 10 groups of ${Cn} is ${Cn} tens.` : `That is not 5 × ${Cn}. Skip count by ${Cn}s, 5 times.`;
  if (v === N) return `${N} is the total. Find ${ten ? 10 : 5} × ${Cn} first: ${ten ? 10 : 5} groups of ${Cn}.`;
  if (v === (ten ? 10 : 5) + Cn) return "That adds. Multiply.";
  return null;
}

function strategyProblem(bucket: Exclude<FactBucket, "closeFacts">): Problem {
  const [N, Cn] = drawDivFact(bucket);
  const p = divPlan(N, Cn);
  const { R } = p;
  const { frames, at } = divFactScene(p, { other: true });
  const parts = divParts(p);
  const steps: Step[] = parts.map((pt) =>
    pt.frame
      ? fillIn(pt.prompt, pt.frame, {
          hint: pt.hint,
          showMe: pt.show,
          explain: pt.show,
          diagnose: groupsWhy(pt.frame, p),
        })
      : num(pt.prompt, pt.answer, {
          tone: pt.tone,
          hint: pt.hint,
          showMe: pt.show,
          explain: pt.show,
          diagnose: (v) => (pt.key === "known" ? knownWhy(p, v) : v === N - Cn && N > 0 ? "Divide. Do not take away." : v === Cn && Cn !== R ? `${Cn} is in each group. How many groups?` : null),
        })
  );
  const plan = partPlan(at, parts);
  // The rest of the problem: the other ÷ fact. Mr. Lee 2026-12-09: a square found with the groups
  // sentence ("81 = 9 groups of 9") needs no "9 × 9" check after it. Round 4 (C4-17): nor does a
  // square found by skip counting (9 ÷ 3, 16 ÷ 4; also 4 ÷ 2, 25 ÷ 5, 100 ÷ 10): its check only
  // copied the total from the story. Round 5 (C5-09): nor do N ÷ 1 and 0 ÷ C ("Check it: 6 × 1"
  // copied the 6 just typed).
  const framed = parts.some((pt) => pt.frame);
  const otherWay = !(p.kind === "zero" || p.kind === "one" || R === Cn);
  if (otherWay) {
    // Round 1 (E1-06): the hint no longer says the answer; asked on the rows with no "in each row" label (C1-04).
    steps.push(num(`The other way: ${N} ÷ ${R} = ☐`, Cn, { tone: "b", hint: `${N} in ${plural(R, "row")}. How many in each row? Think: ${R} × ☐ = ${N}.`, showMe: `${plural(R, "row")} of ${Cn}. ${N} ÷ ${R} = ${Cn}.`, explain: `${N} ÷ ${R} = ${Cn}.`, diagnose: (v) => (v === R ? `${R} is the number of rows. How many in each row?` : null) }));
    plan.push({ ask: at.other, from: at.eq, to: at.eq });
  }
  hold(steps, frames, plan);
  return {
    // Round 2 (C2-25): one title for the bucket, whatever the answer.
    title: TITLES[bucket],
    bucket,
    // Round 4 (English §5 a, after Mr. Lee's decision 4): the groups-sentence kinds ask in groups, so
    // no ÷ sits above their "fact you know" × step; the ÷ comes in the last step and the wrap-up.
    // Round 5 (E5-60): said "56 equals how many groups of 7?" ("?" alone is read "what number").
    story: framed ? (
      <span data-tts-say={`${N} equals how many groups of ${Cn}?`}>
        <C>{N}</C> = <Q /> groups of <O>{Cn}</O>
      </span>
    ) : (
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
  const who = CHECKER;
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
  return still(exFive.frames, exFive.at.count, "56 ÷ 7: 5 groups and 3 more groups");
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
      <p>Start from a fact you know: 5 groups, then count on. Or 10 groups, then take away 1 group.</p>
      <p>A number ÷ 1 is the same number. 0 ÷ a number is 0.</p>
      {/* Round 6 (E6-72): teach the tab's word. 5 is never a square fact draw, so no answer shows. */}
      <p>A square fact uses the same number twice, like 5 × 5.</p>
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
