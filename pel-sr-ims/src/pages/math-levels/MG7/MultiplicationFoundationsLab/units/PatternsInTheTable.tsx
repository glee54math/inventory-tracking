import { useMemo } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import type { PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick, randInt } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { columnScene, ninesScene, pairsScene, twinsScene } from "../diagrams/mfScenes";
import { evenWord, factParts, factPlan, isEven, skipList } from "../mfLogic";
import { A, C, G, O, Rd } from "../mfWords";
import { ExploreWith, checkPic, planVisual, NAMES, YN, hold, num, pickStep, still, yesNo } from "../mfKit";
import { patternsInTheTableTest } from "./PatternsInTheTableTest";

// ============================================================================
// Unit 5: Patterns (3.OA.9). Rebuilt 2026-12-06 from the approved mockup with
// Mr. Lee's answers: fifth (3A); the pairs picture first, then the rules in
// words: odd × odd = odd, even × any number = even (12A). A column of the
// table adds the same number each step; every answer has a twin across the
// line (turn it); the 9s add 10 and take away 1. Unit id kept.
// Round 1 fixes (2026-12-06): twins hide every answer and ask the twin's
// number, then its total (C1-22); even / odd picks the answer's kind first,
// half each (C1-23); column claims and the 9s digits are practiced (C1-24);
// "most answers have a twin" (E1-13); a column also comes as words only, as
// on the Test (C1-01, C1-02).
// ============================================================================

// Watch numbers (never Check numbers): the 6s column; 3 groups of 5 (odd); 3 groups of 4 (even);
// 2 × 4 and its twin; the 9s to 5 × 9.
const exColumn = columnScene(6, 10, { shown: 1, stops: [10], watch: true });
const exOdd = pairsScene(3, 5, { rule: true });
const exEven = pairsScene(3, 4, { rule: true });
const exTwins = twinsScene(2, 4, { size: 5, watch: true });
const exNines = ninesScene(1, 5, { watch: true });

const LOOK = {
  column: { target: "u5-column", label: "Explore: The 6s column", say: "Look here. Add the same number each step." },
  odd: { target: "u5-odd", label: "Explore: 3 groups of 5", say: "Look here. Can every dot find a partner?" },
  even: { target: "u5-even", label: "Explore: 3 groups of 4", say: "Look here. Groups of an even number pair up." },
  twins: { target: "u5-twins", label: "Explore: Twins", say: "Look here. The twin is across the line." },
  nines: { target: "u5-nines", label: "Explore: The 9s", say: "Look here. Add 10, take away 1." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING: the 4s column; Lee says the 3s are all odd; 8 × 3 and its twin; 7 × 9 to 8 × 9.
// ============================================================================

function PatternsCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => columnScene(4, 8, { shown: 3, stops: [4, 7] }), []);
  const q2col = useMemo(() => columnScene(3, 6, { shown: 6, stops: [] }), []);
  const q2 = useMemo(() => pairsScene(2, 3), []);
  const q3 = useMemo(() => twinsScene(8, 3, { size: 8, hideTwin: true }), []);
  const q4 = useMemo(() => ninesScene(7, 8), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="The 4s column. 3 × 4 = 12. 4 × 4 = ☐"
            answer={16}
            tone="c"
            picture={checkPic(q1.frames, { ask: q1.at.ask, from: q1.stops[0], to: q1.stops[0] }, { label: "The 4s column of the times table" })}
            nudge="One more group of 4. 12 + 4."
            why={{ 13: "Add a group of 4, not 1.", 15: "12 + 4. Count on 4 from 12." }}
            showText="Watch: 12 + 4 = 16."
            praise="Yes! 4 × 4 = 16."
            look={LOOK.column}
            then={[
              {
                prompt: "Each step down adds ☐.",
                answer: 4,
                tone: "b",
                nudge: "Each step is one more group of 4.",
                why: { 1: "Each step adds a group of 4, not 1.", 16: "That is a number in the column. What does each step add?" },
                showText: "Watch: 4, 8, 12, 16. Each step adds 4.",
                praise: "Yes! Each step adds 4.",
                look: LOOK.column,
              },
              {
                prompt: "Keep adding 4. 7 × 4 = ☐",
                answer: 28,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.stops[0], from: q1.stops[1], to: q1.stops[1] }),
                nudge: "16, 20, 24 … Add 4 each step.",
                why: { 24: "That is 6 × 4. One more step.", 32: "That is 8 × 4. One step back." },
                showText: "Watch: 16, 20, 24, 28.",
                praise: "Yes! 7 × 4 = 28.",
                look: LOOK.column,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Lee says every answer in the 3s column is odd. Is he right?"
            picture={(m) => checkPic(q2col.frames, { ask: q2col.at.ask, from: q2col.at.ask, to: q2col.at.ask })(m)}
            // Round 3 (C3-01): the show-it (and right-answer replay) stops at the pairs; "2 × 3 = 6. So 6 is even." are the next boxes.
            showPicture={checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.join })("show")}
            options={YN}
            answer="no"
            why={{ yes: "Look at 2 × 3. Can every dot find a partner?" }}
            showText="Watch: 2 groups of 3. The left-overs pair up. Nothing is alone."
            praise="Right! Not every answer is odd."
            look={LOOK.even}
            then={[
              {
                prompt: "2 × 3 = ☐",
                answer: 6,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.join, from: q2.at.pairs, to: q2.at.join }),
                nudge: "2 groups of 3. 3 + 3.",
                why: { 5: "That is 2 + 3. 2 groups of 3.", 9: "That is 3 × 3." },
                showText: "Watch: 3, 6.",
                praise: "Yes! 6.",
                look: LOOK.even,
              },
              {
                prompt: "Is 6 even or odd?",
                options: [
                  { id: "even", label: "even" },
                  { id: "odd", label: "odd" },
                ],
                answer: "even",
                picture: checkPic(q2.frames, { ask: q2.at.join, from: q2.at.join, to: q2.at.result }),
                nudge: "Every dot has a partner.",
                why: { odd: "The two left-overs pair up. Nothing is alone." },
                showText: "Watch: nothing is alone. 6 is even.",
                praise: "Yes! 6 is even.",
                look: LOOK.even,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="8 × 3 = 24. Is 3 × 8 the same total?"
            picture={(m) => checkPic(q3.frames, { ask: q3.at.one, from: q3.at.one, to: q3.at.line })(m)}
            showPicture={checkPic(q3.frames, { ask: q3.at.one, from: q3.at.one, to: q3.at.line })("show")}
            options={YN}
            answer="yes"
            why={{ no: "Turn 8 rows of 3. You get 3 rows of 8." }}
            showText="Watch: 8 × 3 and 3 × 8 are twins across the line."
            praise="Yes! They are twins."
            look={LOOK.twins}
            then={[
              {
                prompt: "3 × 8 = ☐",
                answer: 24,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.one, from: q3.at.two, to: q3.at.line }),
                nudge: "The twin has the same total as 8 × 3.",
                why: { 11: "That is 3 + 8. Turn 8 × 3.", 21: "That is 3 × 7. Use the twin." },
                showText: "Watch: 3 × 8 = 24, the same as 8 × 3.",
                praise: "Yes! 3 × 8 = 24.",
                look: LOOK.twins,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="The 9s column. 7 × 9 = 63. Add 10: 63 + 10 = ☐"
            answer={73}
            tone="c"
            picture={checkPic(q4.frames, { ask: q4.at.ask, from: q4.adds[0], to: q4.adds[0] }, { label: "The 9s column of the times table" })}
            nudge="Add 1 ten. The tens digit goes up 1."
            why={{ 64: "Add 10, not 1.", 72: "First add 10. Then take away 1." }}
            showText="Watch: 63 + 10 = 73."
            praise="Yes! 73."
            look={LOOK.nines}
            then={[
              {
                prompt: "Take away 1. 8 × 9 = ☐",
                answer: 72,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.adds[0], from: q4.stops[0], to: q4.stops[0] }),
                nudge: "73 − 1.",
                why: { 74: "Take away 1. Do not add.", 73: "Now take away 1." },
                showText: "Watch: 73 − 1 = 72. So 8 × 9 = 72.",
                praise: "Yes! 8 × 9 = 72.",
                look: LOOK.nines,
              },
              {
                // Round 2 (C2-03): the pattern makes a number that changes (a missing digit), not always 9.
                // Round 3 (E3-43, E3-45): say "one digit" up front; the why for 0 doesn't give the digit.
                prompt: "The digits of a 9s answer add to 9. 9 × 9 = 8☐. Type the missing digit.",
                answer: 1,
                tone: "b",
                nudge: "8 + ☐ = 9.",
                why: { 9: "The digits add to 9. 8 + ☐ = 9.", 81: "Type only the missing digit.", 0: "8 + 0 = 8, not 9. 8 + ☐ = 9." },
                showText: "Watch: 8 + 1 = 9. So 9 × 9 = 81.",
                praise: "Yes! 9 × 9 = 81.",
                look: LOOK.nines,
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
      pairLabel="A column and odd groups"
      examples={[
        { id: "column", label: "The 6s column", spot: LOOK.column.target, lookFrom: exColumn.at.ask, frames: exColumn.frames },
        { id: "odd", label: "3 groups of 5", spot: LOOK.odd.target, lookFrom: exOdd.at.pairs, frames: exOdd.frames },
        { id: "even", label: "3 groups of 4", spot: LOOK.even.target, lookFrom: exEven.at.pairs, frames: exEven.frames },
        { id: "twins", label: "Twins", spot: LOOK.twins.target, lookFrom: exTwins.at.one, frames: exTwins.frames },
        { id: "nines", label: "The 9s", spot: LOOK.nines.target, lookFrom: exNines.at.ask, frames: exNines.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return <ExploreWith watch={<Watch />} check={(done) => <PatternsCheck onComplete={done} />} onIntroDone={onIntroDone} />;
}

// ============================================================================
// PRACTICE
// ============================================================================

export const PATTERN_BUCKETS = ["column", "evenOdd", "ruleCheck", "twins", "nines"] as const;
type PatternBucket = (typeof PATTERN_BUCKETS)[number];

function columnProblem(): Problem {
  const k = pick([2, 3, 4, 6, 7, 8, 9]);
  // Round 1 (C1-01, C1-02): about half the draws are the Test's words form: three answers of a column, no column name.
  if (Math.random() < 0.5) {
    // Round 2 (C2-04): s from 4, so the sequence never starts at k (its first number is not the answer).
    const s = randInt(4, 8);
    const seq = [s - 2, s - 1, s].map((x) => x * k);
    const { frames, at, stops } = columnScene(k, s + 1, { shown: s, stops: [s + 1] });
    const steps: Step[] = [
      num(`A column of the times table goes ${seq.join(", ")}. Each step down adds ☐.`, k, { tone: "b", hint: `${seq[1]} − ${seq[0]} = ☐. Each step adds the same.`, showMe: `${seq[0]} + ${k} = ${seq[1]}. Each step adds ${k}.`, explain: `Each step adds ${k}.`, diagnose: (v) => (v === 1 ? "Each step adds a group, not 1." : null) }),
      num("The next answer down is ☐.", (s + 1) * k, { hint: `Add ${k} to ${seq[2]}.`, showMe: `${seq[2]} + ${k} = ${(s + 1) * k}.`, explain: `${seq[2]} + ${k} = ${(s + 1) * k}.`, diagnose: (v) => (v === seq[2] + 1 ? `Add ${k}, not 1.` : null) }),
    ];
    const plan: PicPlan[] = [
      { ask: at.ask, from: at.ask, to: at.ask },
      { ask: at.ask, from: stops[0], to: stops[0] },
    ];
    hold(steps, frames, plan);
    return {
      title: "A column",
      bucket: "column",
      story: <>Find the pattern.</>,
      steps,
      visual: planVisual(frames, plan, { words: true, label: "A column of the times table" }),
      wrapUp: (
        <>
          Each step adds <O>{k}</O>. The next answer is <C>{(s + 1) * k}</C>.
        </>
      ),
    };
  }
  const s = randInt(2, 4);
  const j = s + 1;
  const j2 = randInt(s + 3, 9);
  const { frames, at, stops } = columnScene(k, j2, { shown: s, stops: [j, j2] });
  const steps: Step[] = [
    num("Each step down adds ☐.", k, { tone: "b", hint: `Each step is one more group of ${k}.`, showMe: `${skipList(k, s)}. Each step adds ${k}.`, explain: `Each step adds ${k}.`, diagnose: (v) => (v === 1 ? `Each step adds a group of ${k}, not 1.` : null) }),
    num(`${j} × ${k} = ☐`, j * k, { hint: `${s} × ${k} = ${s * k}. Add ${k}.`, showMe: `${s * k} + ${k} = ${j * k}.`, explain: `${j} × ${k} = ${j * k}.`, diagnose: (v) => (v === s * k + 1 ? `Add ${k}, not 1.` : null) }),
    num(`Keep adding ${k}. ${j2} × ${k} = ☐`, j2 * k, { hint: `Add ${k} each step from ${j * k}.`, showMe: `${skipList(k, j2 - j, j * k)}.`, explain: `${j2} × ${k} = ${j2 * k}.`, diagnose: (v) => (v === (j2 - 1) * k ? "One more step." : v === (j2 + 1) * k ? "One step too far." : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.ask, from: at.ask, to: at.ask },
    { ask: at.ask, from: stops[0], to: stops[0] },
    { ask: stops[0], from: stops[1], to: stops[1] },
  ];
  hold(steps, frames, plan);
  return {
    title: "A column",
    bucket: "column",
    story: (
      <>
        The <O>{k}s</O> column of the times table.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { label: "A column of the times table" }),
    wrapUp: (
      <>
        Each step adds <O>{k}</O>. {j2} × {k} = <C>{j2 * k}</C>.
      </>
    ),
  };
}

/** Two factors whose answer is odd or even (round 1, C1-23: the kind is picked first, half each). */
const drawParity = (odd: boolean, max: number): [number, number] => {
  for (;;) {
    const Gn = randInt(2, max);
    const N = randInt(2, max);
    if (Gn !== N && isEven(Gn * N) !== odd) return [Gn, N];
  }
};

function evenOddProblem(): Problem {
  // Words draws use factors 2–9, as on the Test (C1-01); the pairs picture wraps the bags into rows.
  const words = Math.random() < 0.5;
  const [Gn, N] = drawParity(Math.random() < 0.5, words ? 9 : 7);
  const T = Gn * N;
  const { frames, at } = pairsScene(Gn, N);
  const product = num(`${Gn} × ${N} = ☐`, T, { hint: `Skip count by ${N}s, ${Gn} times.`, showMe: `${skipList(N, Gn)}.`, explain: `${Gn} × ${N} = ${T}.`, diagnose: (v) => (v === Gn + N ? "That adds. Skip count." : null) });
  // Round 2 (C2-01 B): the words draws ask even or odd first, from the two numbers, as the Test does.
  const rule = isEven(Gn) || isEven(N) ? "An even number times any number is even." : "Odd × odd is odd.";
  const steps: Step[] = words
    ? [
        pickStep(`${Gn} × ${N}. Is the answer even or odd?`, ["even", "odd"], isEven(T) ? 0 : 1, { hint: "Is one of the numbers even?", showMe: rule, explain: rule }),
        product,
      ]
    : [
        product,
        pickStep(`Is ${T} even or odd?`, ["even", "odd"], isEven(T) ? 0 : 1, { hint: "Can every dot find a partner?", showMe: isEven(T) ? "Every dot has a partner." : "One dot is alone.", explain: `${T} is ${evenWord(T)}.` }),
      ];
  const plan: PicPlan[] = words
    ? [
        // at.result prints the product, so the parity help stops at the pairs (at.join).
        { ask: at.ask, from: at.pairs, to: at.join, playOnMiss: true },
        { ask: at.join, from: at.result, to: at.result },
      ]
    : [
        { ask: at.ask, from: at.ask, to: at.ask },
        // Round 3 (C3-05): a wrong tap plays the pairs (two-button rule).
        { ask: at.ask, from: at.pairs, to: at.result, playOnMiss: true },
      ];
  hold(steps, frames, plan);
  return {
    title: "Even or odd?",
    bucket: "evenOdd",
    story: (
      <>
        <A>{Gn}</A> groups of <O>{N}</O>.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words, label: "Groups of dots in pairs" }),
    wrapUp: (
      <>
        {Gn} × {N} = <C>{T}</C>. {T} is {isEven(T) ? <G>even</G> : <Rd>odd</Rd>}.
      </>
    ),
  };
}

function ruleCheckProblem(): Problem {
  const who = pick(NAMES);
  // Round 1 (C1-24): about a third of the claims are about a whole column of the table.
  if (Math.random() < 1 / 3) {
    const yes = Math.random() < 0.5;
    const k = yes ? pick([2, 4, 6, 8]) : pick([3, 4, 5, 6, 7, 9]);
    const said = yes || isEven(k) ? (yes ? "even" : "odd") : pick(["even", "odd"]);
    // The follow-up fact shows why: an odd column has even answers (2 × k) and odd ones (3 × k).
    const j = yes || isEven(k) ? randInt(2, 5) : said === "odd" ? 2 : 3;
    const T = j * k;
    const why = isEven(k) ? `Each step adds ${k}, an even number. Every answer is even.` : `${j} × ${k} = ${T}, and ${T} is ${evenWord(T)}.`;
    const { frames, at } = pairsScene(j, k);
    const steps: Step[] = [
      yesNo(`${who} says every answer in the ${k}s column is ${said}. Is that right?`, yes, { hint: `Try ${j} × ${k}. Is it ${said}?`, showMe: why, explain: yes ? `Yes! ${why}` : `Right! ${why}` }),
      num(`${j} × ${k} = ☐`, T, { hint: `Skip count by ${k}s, ${j} times.`, showMe: `${skipList(k, j)}.`, explain: `${j} × ${k} = ${T}. ${T} is ${evenWord(T)}.`, diagnose: (v) => (v === j + k ? "That adds. Skip count." : null) }),
    ];
    // Round 3 (C3-06): the claim's show-it stops at the pairs (at.result prints the next step's product).
    const plan: PicPlan[] = [
      { ask: at.ask, from: at.pairs, to: at.join, playOnMiss: true },
      { ask: at.join, from: at.join, to: at.result },
    ];
    hold(steps, frames, plan);
    return {
      title: "Even or odd? Check it.",
      bucket: "ruleCheck",
      // Round 3 (E3-44): no column is on screen, so the story doesn't say "Look at".
      story: <>Think about every answer in one column of the times table.</>,
      steps,
      visual: planVisual(frames, plan, { words: true, label: "Groups of dots in pairs" }),
      wrapUp: (
        <>
          {isEven(k) ? (
            <>
              {j} × {k} = <C>{T}</C>. {T} is {evenWord(T)}. {why}
            </>
          ) : (
            why
          )}
        </>
      ),
    };
  }
  const [Gn, N] = drawParity(Math.random() < 0.5, 7);
  const T = Gn * N;
  const claimEven = Math.random() < 0.5;
  const right = claimEven === isEven(T);
  const { frames, at } = pairsScene(Gn, N);
  const why = isEven(N) || isEven(Gn) ? "An even number times any number is even." : "Odd × odd is odd.";
  const steps: Step[] = [
    yesNo(`${who} says the answer to ${Gn} × ${N} is ${claimEven ? "even" : "odd"}. Is that right?`, right, { hint: "Can every dot find a partner?", showMe: why, explain: right ? `Yes! ${why}` : `Right! ${why}` }),
    num(`${Gn} × ${N} = ☐`, T, { hint: `Skip count by ${N}s, ${Gn} times.`, showMe: `${skipList(N, Gn)}.`, explain: `${Gn} × ${N} = ${T}. ${T} is ${evenWord(T)}.` }),
  ];
  // Round 3 (C3-06): as above, the claim's show-it stops at the pairs.
  const plan: PicPlan[] = [
    { ask: at.ask, from: at.pairs, to: at.join, playOnMiss: true },
    { ask: at.join, from: at.join, to: at.result },
  ];
  hold(steps, frames, plan);
  return {
    title: "Even or odd? Check it.",
    bucket: "ruleCheck",
    story: <>Even or odd? Check the pairs.</>,
    steps,
    visual: planVisual(frames, plan, { words: true, label: "Groups of dots in pairs" }),
    wrapUp: (
      <>
        {Gn} × {N} = <C>{T}</C>. {T} is {evenWord(T)}. {why}
      </>
    ),
  };
}

/** Round 1 (C1-22): the table hides every answer; the student finds the twin, then its total. */
function twinsProblem(): Problem {
  const r = randInt(2, 9);
  let c = randInt(2, 9);
  if (c === r) c = r === 9 ? 8 : r + 1;
  const T = r * c;
  const { frames, at } = twinsScene(r, c, { size: Math.max(5, r, c), hideAll: true });
  const parts = factParts(factPlan(c, r));
  const shows = parts.map((x) => x.show);
  const steps: Step[] = [
    num(`${r} × ${c}. Its twin is ${c} × ☐.`, r, { tone: "a", hint: "The twin has the same numbers, turned.", showMe: `${r} × ${c} and ${c} × ${r} are twins.`, explain: `The twin is ${c} × ${r}.`, diagnose: (v) => (v === c ? "Turn it. The other number goes there." : null) }),
    num(`${c} × ${r} = ☐`, T, { hint: shows.length > 1 ? shows.slice(0, -1).join(" ") : parts[0].hint, showMe: shows.join(" "), explain: `${c} × ${r} = ${r} × ${c} = ${T}. Twins have the same total.`, diagnose: (v) => (v === r + c ? "That adds. Multiply." : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.one, from: at.two, to: at.two },
    { ask: at.two, from: at.line, to: at.value },
  ];
  hold(steps, frames, plan);
  return {
    title: "Twins",
    bucket: "twins",
    story: <>Most answers in the table have a twin.</>,
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: "A times table" }),
    wrapUp: (
      <>
        {r} × {c} = {c} × {r} = <C>{T}</C>.
      </>
    ),
  };
}

function ninesProblem(): Problem {
  const k = randInt(1, 8);
  const v = 9 * k;
  const n = v + 9;
  const { frames, at, stops, adds, digitsAt } = ninesScene(k, k + 1, { digits: true });
  const steps: Step[] = [
    num(`${k} × 9 = ${v}. Add 10: ${v} + 10 = ☐`, v + 10, { hint: k === 1 ? "Add 1 ten. 9 and 1 ten." : "Add 1 ten. The tens digit goes up 1.", showMe: `${v} + 10 = ${v + 10}.`, explain: `${v} + 10 = ${v + 10}.`, diagnose: (x) => (x === v + 1 ? "Add 10, not 1." : x === v + 9 ? "First add 10. Then take away 1." : null) }),
    num(`Take away 1. ${k + 1} × 9 = ☐`, n, { hint: `${v + 10} − 1.`, showMe: `${v + 10} − 1 = ${n}.`, explain: `${k + 1} × 9 = ${n}.`, diagnose: (x) => (x === v + 11 ? "Take away 1. Do not add." : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.ask, from: adds[0], to: adds[0] },
    { ask: adds[0], from: stops[0], to: stops[0] },
  ];
  // Round 1 (C1-24): the digits of a 9s answer, in about half the draws. Round 2 (C2-03): the pattern
  // makes a missing digit for a new fact m × 9, so the answer changes from draw to draw. m is below the
  // picture's last row (m ≥ k + 2), so the column picture never shows m × 9.
  if (k <= 7 && Math.random() < 0.5) {
    const m = randInt(k + 2, 9);
    const t = m - 1;
    const o = 10 - m;
    // Round 3 (E3-43): say "one digit" up front.
    steps.push(num(`The digits of a 9s answer add to 9. ${m} × 9 = ${t}☐. Type the missing digit.`, o, { tone: "b", hint: `${t} + ☐ = 9.`, showMe: `${t} + ${o} = 9. So ${m} × 9 = ${9 * m}.`, explain: `${m} × 9 = ${9 * m}. ${t} + ${o} = 9.`, diagnose: (x) => (x === 9 ? `The digits add to 9. ${t} + ☐ = 9.` : x === 9 * m ? "Type only the missing digit." : null) }));
    // Round 3 (C3-09): help rings the digits of the answers shown ("The digits add to 9.").
    plan.push({ ask: stops[0], hint: digitsAt, from: stops[0], to: digitsAt });
  }
  hold(steps, frames, plan);
  return {
    title: "The 9s",
    bucket: "nines",
    story: <>The 9s: add 10, take away 1.</>,
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: "The 9s column" }),
    wrapUp: (
      <>
        {k + 1} × 9 = <C>{n}</C>.
      </>
    ),
  };
}

export function patternsMake(target?: string): Problem {
  const b = (target as PatternBucket) ?? pick(PATTERN_BUCKETS);
  if (b === "evenOdd") return evenOddProblem();
  if (b === "ruleCheck") return ruleCheckProblem();
  if (b === "twins") return twinsProblem();
  if (b === "nines") return ninesProblem();
  return columnProblem();
}

function Preview() {
  return still(exTwins.frames, exTwins.at.line, "The times table: twins across the line");
}

export const patternsInTheTable: Unit = {
  id: "patternsInTheTable",
  title: "Patterns",
  goal: "Find patterns in the times table and say why they work.",
  standard: "3.OA.9",
  keyIdea: (
    <>
      <p>A column adds the same number each step. Each step is one more group.</p>
      <p>
        Groups of an even number pair up: even × any number is <G>even</G>. Odd × odd is <Rd>odd</Rd>.
      </p>
      <p>Most answers have a twin across the line. The 9s add 10 and take away 1.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "A column", make: () => columnProblem(), buckets: ["column"] },
    { label: "Even or odd?", make: () => evenOddProblem(), buckets: ["evenOdd"] },
    { label: "Even or odd? Check it.", make: () => ruleCheckProblem(), buckets: ["ruleCheck"] },
    { label: "Twins", make: () => twinsProblem(), buckets: ["twins"] },
    { label: "The 9s", make: () => ninesProblem(), buckets: ["nines"] },
  ],
  requiredBuckets: [...PATTERN_BUCKETS],
  test: patternsInTheTableTest,
};
