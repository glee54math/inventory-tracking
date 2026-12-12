import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick, randInt } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { barsFrames, cutFrames, layAlongFrames } from "../diagrams/mcScenes";
import { StatementsCheck, checkPic, eqStep, hold, lengthStatements, num, pickTwo, planVisual, statementsStep } from "../mcKit";
import { COSTS, COUNT_THINGS, LENGTHS, WEIGHTS, drawTimes } from "../mcLogic";
import { B, G, O } from "../mcWords";
import { timesOrMoreTest } from "./TimesOrMoreTest";

// ============================================================================
// Unit 2: Times As Many or More Than? (4.OA.2). Rebuilt 2026-12-12 (Mr. Lee:
// 5C today's sizes to 225 ÷ 9, 12A twin stories kept and every equation
// WRITTEN: numbers typed, sign tapped; note u2 the multi-select). Watch
// numbers: Max 6 / Zoe 3 times or 3 more (round 1, E1-15: Ty is Unit 4's
// checker); rope 8 / hose 40 (and 32 feet longer); bike $45 = 5 × helmet.
// ============================================================================

export const UNIT_ID = "timesOrMore";

export const LOOK = {
  times: { target: "u2-times", label: "Explore: 3 times as many", say: "Look here. 3 times as many is 3 blocks of Max's 6." },
  more: { target: "u2-more", label: "Explore: 3 more", say: "Look here. 3 more is Max's bar and one more piece of 3." },
  lay: { target: "u2-lay", label: "Explore: How many times as long?", say: "Look here. Lay the short one along the long one. Count how many fit." },
  // Round 1, C1-03: how much longer (the difference) has its own Watch steps.
  longer: { target: "u2-longer", label: "Explore: How many times as long?", say: "Look here. How much longer? Take away the short one: 40 − 8 = 32." },
  cut: { target: "u2-cut", label: "Explore: Find the smaller amount", say: "Look here. Cut the big bar into equal parts. One part is the smaller amount." },
};

const exTimes = barsFrames({ a: "Max", b: "Zoe", one: 6, kind: "times", k: 3, thing: "cars" });
const exMore = barsFrames({ a: "Max", b: "Zoe", one: 6, kind: "more", k: 3, thing: "cars" });
const exLay = layAlongFrames(8, 5, "Rope", "Hose", "feet", "k");
const exCut = cutFrames(45, 5, "Bike", "Helmet", "p", true);

const timesWhy = (e: string, g: string) =>
  e === "×" && g === "+" ? "Times as many: multiply. Do not add." : e === "+" && g === "×" ? "More than: add. It is not times as many." : e === "×" ? "Times as many: multiply." : null;

// ============================================================================
// CHECK FOR UNDERSTANDING (plan Unit 2)
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const t = barsFrames({ a: "Sam", b: "Lu", one: 7, kind: "times", k: 4, thing: "cards" });
  const m = barsFrames({ a: "Sam", b: "Lu", one: 7, kind: "more", k: 4, thing: "cards" });
  const pen = layAlongFrames(3, 5, "Pen", "Book", "dollars", "k", true);
  const str = layAlongFrames(6, 4, "String", "Ribbon", "inches", "k");
  const dog = cutFrames(40, 5, "Dog", "Cat", "p", false, "pounds", "cats");
  // Round 2, C2-05: the picture choices have no "4 more" / "4 blocks" tag (told apart by their shape).
  const tN = barsFrames({ a: "Sam", b: "Lu", one: 7, kind: "times", k: 4, thing: "cards", noTag: true });
  const mN = barsFrames({ a: "Sam", b: "Lu", one: 7, kind: "more", k: 4, thing: "cards", noTag: true });
  const picMore = (
    <span className="mc-pic-choice">
      <Still frames={mN.frames} k={mN.at.blocks} label="Picture: Sam's bar, and Lu's bar with one more piece" />
    </span>
  );
  const picTimes = (
    <span className="mc-pic-choice">
      <Still frames={tN.frames} k={tN.at.blocks} label="Picture: Sam's bar, and Lu's bar of 4 blocks" />
    </span>
  );
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          // Round 1, C1-09: Story A is not always "times as many" (here it is "more").
          <PickCheck
            n={1}
            prompt="Sam has 7 cards. Story A: Lu has 4 more. Story B: Lu has 4 times as many. Which picture is Story A?"
            showPicture={checkPic(m.frames, { ask: m.at.start, from: m.at.blocks, to: m.at.blocks })("show")}
            options={[
              { id: "copies", label: picTimes },
              { id: "piece", label: picMore },
            ]}
            answer="piece"
            why={{ copies: "That bar is 4 blocks of 7. Story A is 4 more: Sam's bar and one more piece." }}
            showText="Watch: 4 more is Sam's 7 and one more piece of 4."
            praise="Yes! 4 more is Sam's bar and one more piece."
            look={LOOK.more}
            then={[
              {
                prompt: "Story A: Lu has ☐ cards.",
                answer: 11,
                tone: "c",
                picture: checkPic(m.frames, { ask: m.at.blocks, from: m.at.eq, to: m.at.end }, { label: "7 and 4 more" }),
                nudge: "4 more: Sam's 7 and a piece of 4.",
                why: { 28: "That is Story B. Story A is 4 more.", 3: "4 more. Add. Do not take away." },
                showText: "Watch: 7 + 4 = 11.",
                praise: "Yes! 7 + 4 = 11.",
                look: LOOK.more,
              },
              {
                prompt: "Story B: Lu has ☐ cards.",
                answer: 28,
                tone: "c",
                picture: checkPic(t.frames, { ask: t.at.blocks, from: t.at.eq, to: t.at.end }, { label: "4 blocks of 7" }),
                nudge: "4 times as many: 4 blocks of 7. That is 4 × 7.",
                why: { 11: "That is Story A. Story B is 4 times as many.", 24: "Count the blocks: 4 blocks of 7." },
                showText: "Watch: 4 × 7 = 28.",
                praise: "Yes! 4 × 7 = 28.",
                look: LOOK.times,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="A pen costs $3. A book costs $15. The book costs ☐ times as much as the pen."
            answer={5}
            tone="a"
            picture={checkPic(pen.frames, { ask: pen.at.start, from: pen.at.lay, to: pen.at.count }, { label: "The pen's bar along the book's bar" })}
            nudge="Count by 3s up to 15. How many 3s?"
            why={{ 12: "This asks how many times. How many 3s make 15?", 18: "Do not add. How many 3s make 15?", 45: "Do not multiply 15 by 3. How many 3s make 15?" }}
            showText="Watch: 3, 6, 9, 12, 15. 5 pens cost as much as the book."
            praise="Yes! The book costs 5 times as much."
            look={LOOK.lay}
            then={[
              {
                prompt: "How many dollars more does the book cost?",
                answer: 12,
                tone: "c",
                picture: checkPic(pen.frames, { ask: pen.at.end, from: pen.at.diff, to: pen.at.diff }, { label: "$3 and $15" }),
                nudge: "How much more: 15 − 3.",
                why: { 5: "5 tells how many times. This asks how much more.", 18: "Take away. Do not add." },
                showText: "Watch: 15 − 3 = 12.",
                praise: "Yes! $12 more.",
                look: LOOK.longer,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="A string is 6 inches long. A ribbon is 24 inches long. 24 = ☐ × 6. How many strings fit along the ribbon?"
            answer={4}
            tone="a"
            picture={checkPic(str.frames, { ask: str.at.start, from: str.at.lay, to: str.at.count }, { label: "Strings along the ribbon" })}
            nudge="Lay strings along the ribbon: 6, 12, and so on."
            why={{ 18: "This asks how many strings fit. How many 6s make 24?", 30: "Do not add. How many 6s make 24?" }}
            showText="Watch: 6, 12, 18, 24. 4 strings fit."
            praise="Yes! 24 = 4 × 6."
            look={LOOK.lay}
            then={[
              {
                prompt: "How many inches longer is the ribbon?",
                answer: 18,
                tone: "c",
                picture: checkPic(str.frames, { ask: str.at.end, from: str.at.diff, to: str.at.diff }, { label: "6 inches and 24 inches" }),
                nudge: "How much longer: 24 − 6.",
                why: { 4: "4 tells how many times. This asks how many inches longer.", 30: "Take away. Do not add." },
                showText: "Watch: 24 − 6 = 18.",
                praise: "Yes! 18 inches longer.",
                look: LOOK.longer,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <StatementsCheck
            n={4}
            prompt="The string is 6 inches long. The ribbon is 24 inches long. Pick the 2 true statements."
            items={[
              { text: "The ribbon is 4 times as long as the string.", ok: true },
              { text: "The ribbon is 18 times as long as the string.", ok: false },
              { text: "The string is 4 times as long as the ribbon.", ok: false },
              { text: "The ribbon is 18 inches longer than the string.", ok: true },
              { text: "The ribbon is 4 inches longer than the string.", ok: false },
            ]}
            picture={(mode) => checkPic(str.frames, { ask: str.at.end, from: str.at.both, to: str.at.both }, { label: "Strings along the ribbon" })(mode)}
            hint="4 tells how many times. 18 tells how many inches longer. Find those 2 statements."
            show="Watch: the ribbon is 4 times as long. It is 18 inches longer."
            look={LOOK.longer}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={5}
            prompt="A dog weighs 40 pounds. That is 5 times as much as a cat. The cat weighs p pounds. Which equation fits?"
            picture={checkPic(dog.frames, { ask: dog.at.start, from: dog.at.cut, to: dog.at.eq }, { label: "The dog's bar cut in 5 parts" })}
            showPicture={checkPic(dog.frames, { ask: dog.at.start, from: dog.at.cut, to: dog.at.eq })("show")}
            options={[
              { id: "a", label: "5 × p = 40" },
              { id: "b", label: "40 × 5 = p" },
              { id: "c", label: "40 − 5 = p" },
            ]}
            answer="a"
            why={{ b: "The dog is the big one. 5 cats weigh as much as the dog.", c: "5 times as much. It is not 5 less." }}
            showText="Watch: the dog weighs as much as 5 cats. 5 × p = 40."
            praise="Yes! 5 × p = 40."
            look={LOOK.cut}
            then={[
              {
                prompt: "p = ☐",
                answer: 8,
                tone: "b",
                picture: checkPic(dog.frames, { ask: dog.at.eq, from: dog.at.parts, to: dog.at.end }, { label: "One part of 40" }),
                nudge: "What times 5 is 40?",
                why: { 200: "The cat is the smaller one. Divide 40 into 5 parts.", 35: "5 times as much. Do not take away." },
                showText: "Watch: 40 ÷ 5 = 8. The cat weighs 8 pounds.",
                praise: "Yes! p = 8. The cat weighs 8 pounds.",
                look: LOOK.cut,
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
      pairLabel="3 times as many, and 3 more"
      examples={[
        { id: "times", label: "3 times as many", spot: LOOK.times.target, lookFrom: exTimes.at.blocks, frames: exTimes.frames },
        { id: "more", label: "3 more", spot: LOOK.more.target, lookFrom: exMore.at.blocks, frames: exMore.frames },
        { id: "lay", label: "How many times as long?", spot: LOOK.lay.target, lookFrom: exLay.at.lay, frames: exLay.frames, moreSpots: [{ spot: LOOK.longer.target, lookFrom: exLay.at.diff }] },
        { id: "cut", label: "Find the smaller amount", spot: LOOK.cut.target, lookFrom: exCut.at.cut, frames: exCut.frames },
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
// PRACTICE (6 buckets; every equation is written)
// ============================================================================

export const U2_BUCKETS = ["timesBigger", "howManyTimes", "findSmaller", "moreThan", "twins", "statements"] as const;

function timesSteps(a: string, b: string, one: number, k: number, thing: string, id: string, label?: string): Step[] {
  return [
    eqStep([k, "×", one, "=", "n"], id, {
      prompt: `${label ? `${label}: c` : "C"}all ${b}'s ${thing} n. Write the equation.`,
      hint: `${k} times as many: ${k} blocks of ${one}. Write the number of blocks first.`,
      showMe: `${k} × ${one} = n.`,
      signWhy: timesWhy,
      turned: "Same total. Write the number of blocks first.",
      label: "Equation:",
    }),
    num("n = ☐", k * one, { hint: `${k} × ${one} = ?`, explain: `${k} × ${one} = ${k * one}. ${b} has ${k * one} ${thing}.`, diagnose: (v) => (v === k + one ? "Times as many. Multiply." : null) }),
  ];
}
function moreSteps(a: string, b: string, one: number, k: number, thing: string, id: string, label?: string): Step[] {
  return [
    eqStep([one, "+", k, "=", "n"], id, {
      prompt: `${label ? `${label}: c` : "C"}all ${b}'s ${thing} n. Write the equation.`,
      hint: `${k} more: ${a}'s ${one} and one more piece of ${k}.`,
      showMe: `${one} + ${k} = n.`,
      signWhy: timesWhy,
      label: "Equation:",
    }),
    num("n = ☐", one + k, { hint: `${one} + ${k} = ?`, explain: `${one} + ${k} = ${one + k}. ${b} has ${one + k} ${thing}.`, diagnose: (v) => (v === k * one ? "More than. Add. Do not multiply." : null) }),
  ];
}

function timesBiggerProblem(): Problem {
  const { one, k } = drawTimes({ big: Math.random() < 0.5 });
  const [a, b] = pickTwo();
  const thing = pick(COUNT_THINGS);
  const { frames, at } = barsFrames({ a, b, one, kind: "times", k, thing });
  const steps = timesSteps(a, b, one, k, thing, "e");
  const plan: PicPlan[] = [
    { ask: at.start, from: at.blocks, to: at.eq },
    { ask: at.eq, from: at.end, to: at.end },
  ];
  hold(steps, frames, plan);
  return {
    title: "Times as many",
    bucket: "timesBigger",
    story: `${a} has ${one} ${thing}. ${b} has ${k} times as many.`,
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${a}'s bar and ${b}'s bar` }),
    wrapUp: `${k} × ${one} = ${k * one}.`,
  };
}

/** A short amount and k whose first skip-count labels never show k (3 and 6, 3 and 9, 4 and 8 are left out). */
function drawLay(o: Parameters<typeof drawTimes>[0] = {}) {
  for (;;) {
    const d = drawTimes(o);
    if (!(d.k % d.one === 0 && d.k / d.one <= 3)) return d;
  }
}

function howManyTimesProblem(): Problem {
  const money = Math.random() < 0.4;
  const { one: short, k } = drawLay({ big: Math.random() < 0.4 });
  const long = short * k;
  const L = pick(LENGTHS);
  const C = pick(COSTS);
  const sN = money ? C.small : L.short;
  const lN = money ? C.big : L.long;
  const unit = money ? "dollars" : L.unit;
  const { frames, at } = layAlongFrames(short, k, sN[0].toUpperCase() + sN.slice(1), lN[0].toUpperCase() + lN.slice(1), unit, "k", money);
  // Round 1, E1-09: the frame "The tent costs k times as much as the kite." (the subject first).
  const story = money
    ? `A ${sN} costs $${short}. A ${lN} costs $${long}. The ${lN} costs k times as much as the ${sN}. What is k?`
    : `A ${sN} is ${short} ${unit} long. A ${lN} is ${long} ${unit} long. The ${lN} is k times as long as the ${sN}. What is k?`;
  const steps: Step[] = [
    eqStep(["k", "×", short, "=", long], "e", {
      prompt: "Write the equation.",
      hint: money ? `k ${sN}s cost as much as the ${lN}: k × ${short} = ${long}.` : `k ${sN}s fit along the ${lN}: k × ${short} = ${long}.`,
      showMe: `k × ${short} = ${long}.`,
      signWhy: (e, g) => (g === "−" || g === "+" ? `How many times: k blocks of ${short}. Multiply.` : null),
      label: "Equation:",
      extra: (v) => (v[1] === long && v[2] === short ? `The ${lN} is the total. Write it after the =.` : null),
    }),
    num("k = ☐", k, {
      hint: `What times ${short} is ${long}? Count by ${short}s.`,
      explain: `${k} × ${short} = ${long}. The ${lN} ${money ? "costs" : "is"} ${k} times as ${money ? "much" : "long"}.`,
      tone: "a",
      diagnose: (v) => (v === long - short ? `This asks how many times. Count by ${short}s.` : v === long * short ? `Do not multiply them. How many ${sN}s ${money ? `cost as much as the ${lN}` : `fit along the ${lN}`}?` : null),
    }),
  ];
  // Round 1, C1-01: the k step's ask frame is the equation frame (half laid, no k tag); its Show me counts the rest.
  const plan: PicPlan[] = [
    { ask: at.start, from: at.lay, to: at.eq },
    { ask: at.eq, from: at.count, to: at.end },
  ];
  hold(steps, frames, plan);
  return {
    title: "How many times?",
    bucket: "howManyTimes",
    story,
    steps,
    visual: planVisual(frames, plan, { label: `The ${sN} and the ${lN}` }),
    wrapUp: `k × ${short} = ${long}, so k = ${k}.`,
  };
}

function findSmallerProblem(): Problem {
  const money = Math.random() < 0.6;
  const { one, k } = drawTimes({ big: Math.random() < 0.5 });
  const big = one * k;
  const it = money ? pick(COSTS) : pick(WEIGHTS);
  // Round 1, E1-21: the story ends with its question.
  const story = money
    ? `A ${it.big} costs $${big}. That is ${k} times as much as a ${it.small}. How much does the ${it.small} cost? Call it p.`
    : `A ${it.big} weighs ${big} pounds. That is ${k} times as much as a ${it.small}. How much does the ${it.small} weigh? Call it p.`;
  const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
  const { frames, at } = cutFrames(big, k, cap(it.big), cap(it.small), "p", money, "pounds", it.smalls);
  const steps: Step[] = [
    eqStep([k, "×", "p", "=", big], "e", {
      prompt: "Write the equation.",
      // Round 1, E1-07: a stored plural, and what is true ("weighs as much as 5 puppies").
      hint: `The ${it.big} ${money ? "costs" : "weighs"} as much as ${k} ${it.smalls}: ${k} × p = ${big}.`,
      showMe: `${k} × p = ${big}.`,
      signWhy: (e, g) => (g === "−" || g === "+" ? `${k} times as much: ${k} equal parts of p. Multiply.` : null),
      label: "Equation:",
    }),
    num("p = ☐", one, {
      hint: `What times ${k} is ${big}? Cut ${big} into ${k} equal parts.`,
      explain: `${k} × ${one} = ${big}. p = ${one}.`,
      tone: "b",
      diagnose: (v) => (v === big * k ? `The ${it.small} is the smaller one. Divide.` : v === big - k ? `${k} times as much. Do not take away.` : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.cut, to: at.eq },
    { ask: at.eq, from: at.parts, to: at.end },
  ];
  hold(steps, frames, plan);
  return {
    title: "Find the smaller amount",
    bucket: "findSmaller",
    story,
    steps,
    visual: planVisual(frames, plan, { label: `The ${it.big}'s bar cut in ${k} parts` }),
    wrapUp: `${k} × p = ${big}. p = ${one}.`,
  };
}

function moreThanProblem(): Problem {
  const one = randInt(4, 40);
  const k = randInt(3, 30);
  const [a, b] = pickTwo();
  const thing = pick(COUNT_THINGS);
  const { frames, at } = barsFrames({ a, b, one, kind: "more", k, thing });
  const steps = moreSteps(a, b, one, k, thing, "e");
  const plan: PicPlan[] = [
    { ask: at.start, from: at.blocks, to: at.eq },
    { ask: at.eq, from: at.end, to: at.end },
  ];
  hold(steps, frames, plan);
  return {
    title: "More than",
    bucket: "moreThan",
    story: `${a} has ${one} ${thing}. ${b} has ${k} more.`,
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${a}'s bar and ${b}'s bar` }),
    wrapUp: `${one} + ${k} = ${one + k}.`,
  };
}

/**
 * Twin stories (12A): tap the picture for Story A, then write and solve both.
 * Round 1, C1-09: Story A is "times as many" about half the time (else "more").
 */
function twinsProblem(): Problem {
  const { one, k } = drawTimes({ max: 150 });
  const [a, b] = pickTwo();
  const thing = pick(COUNT_THINGS);
  const t = barsFrames({ a, b, one, kind: "times", k, thing });
  const m = barsFrames({ a, b, one, kind: "more", k, thing });
  // Round 2, C2-05: the picture choices (and the pick's replay) have no tag; the tag comes back on the solved pictures.
  const tN = barsFrames({ a, b, one, kind: "times", k, thing, noTag: true });
  const mN = barsFrames({ a, b, one, kind: "more", k, thing, noTag: true });
  const aTimes = Math.random() < 0.5;
  const timesLeft = Math.random() < 0.5;
  const pics = timesLeft ? [tN, mN] : [mN, tN];
  const aPic = aTimes === timesLeft ? 0 : 1;
  const timesWords = `${b} has ${k} times as many.`;
  const moreWords = `${b} has ${k} more.`;
  const pickA: Step = {
    kind: "choice",
    prompt: "Which picture is Story A?",
    choices: ["Picture 1", "Picture 2"],
    display: pics.map((p, i) => (
      <span key={i} className="mc-pic-choice">
        <Still frames={p.frames} k={p.at.blocks} label={`Picture ${i + 1}`} />
      </span>
    )),
    correct: aPic,
    hint: aTimes ? `Story A is ${k} times as many: ${k} blocks of ${a}'s ${one}.` : `Story A is ${k} more: ${a}'s bar and one more piece of ${k}.`,
    explain: aTimes ? `Story A is ${k} blocks of ${one}.` : `Story A is ${one} and one more piece of ${k}.`,
    showMe: aTimes ? `${k} times as many is ${k} blocks of ${a}'s ${one}. The other picture has one more piece.` : `${k} more is ${a}'s bar and one more piece. The other picture has ${k} blocks.`,
  };
  const A = aTimes ? timesSteps(a, b, one, k, thing, "a", "Story A") : moreSteps(a, b, one, k, thing, "a", "Story A");
  const Bs = aTimes ? moreSteps(a, b, one, k, thing, "b", "Story B") : timesSteps(a, b, one, k, thing, "b", "Story B");
  const steps: Step[] = [pickA, ...A, ...Bs];
  const fa = aTimes ? t : m;
  const fb = aTimes ? m : t;
  const faN = aTimes ? tN : mN;
  const plan: PicPlan[] = [
    // Round 2, C2-06: a wrong tap plays Story A's bar being built (untagged), then the same question stays.
    { ask: faN.at.start, from: faN.at.start, to: faN.at.blocks, frames: faN.frames, playOnMiss: true },
    { ask: fa.at.blocks, from: fa.at.eq, to: fa.at.eq, frames: fa.frames },
    { ask: fa.at.eq, from: fa.at.end, to: fa.at.end, frames: fa.frames },
    { ask: fb.at.blocks, from: fb.at.eq, to: fb.at.eq, frames: fb.frames },
    { ask: fb.at.eq, from: fb.at.end, to: fb.at.end, frames: fb.frames },
  ];
  hold(steps, fa.frames, plan);
  const aWrap = aTimes ? `${k} × ${one} = ${k * one}` : `${one} + ${k} = ${one + k}`;
  const bWrap = aTimes ? `${one} + ${k} = ${one + k}` : `${k} × ${one} = ${k * one}`;
  return {
    title: "Twin stories",
    bucket: "twins",
    story: `${a} has ${one} ${thing}. Story A: ${aTimes ? timesWords : moreWords} Story B: ${aTimes ? moreWords : timesWords}`,
    steps,
    visual: planVisual(fa.frames, plan, { words: true, label: "Story A and Story B" }),
    wrapUp: `Story A: ${aWrap}. Story B: ${bWrap}.`,
  };
}

function statementsProblem(): Problem {
  const { one: s, k } = drawLay({ max: 120 });
  const L = pick(LENGTHS);
  const long = s * k;
  const cap = (x: string) => x[0].toUpperCase() + x.slice(1);
  const { frames, at } = layAlongFrames(s, k, cap(L.short), cap(L.long), L.unit, "k");
  const steps: Step[] = [
    num(`The ${L.long} is ☐ times as long as the ${L.short}.`, k, {
      hint: `How many ${L.short}s fit along the ${L.long}? Count by ${s}s.`,
      explain: `${k} × ${s} = ${long}.`,
      tone: "a",
      diagnose: (v) => (v === long - s ? `This asks how many times. Count by ${s}s.` : null),
    }),
    num(`How many ${L.unit} longer is the ${L.long}?`, long - s, {
      hint: `How much longer: ${long} − ${s}.`,
      explain: `${long} − ${s} = ${long - s}.`,
      diagnose: (v) => (v === k ? `${k} tells how many times. This asks how many ${L.unit} longer.` : v === long + s ? "Take away. Do not add." : null),
    }),
    statementsStep(lengthStatements(L.short, L.long, s, k, L.unit), {
      prompt: "Pick the 2 true statements.",
      hint: `${k} tells how many times. ${long - s} tells how many ${L.unit} longer. Find those 2 statements.`,
      showMe: `The ${L.long} is ${k} times as long as the ${L.short}. It is ${long - s} ${L.unit} longer.`,
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.lay, to: at.count },
    { ask: at.end, from: at.diff, to: at.diff },
    { ask: at.end, from: at.both, to: at.both },
  ];
  hold(steps, frames, plan);
  return {
    title: "True statements",
    bucket: "statements",
    story: `A ${L.short} is ${s} ${L.unit} long. A ${L.long} is ${long} ${L.unit} long.`,
    steps,
    visual: planVisual(frames, plan, { label: `The ${L.short} and the ${L.long}` }),
    wrapUp: `The ${L.long} is ${k} times as long. It is ${long - s} ${L.unit} longer.`,
  };
}

export const timesOrMore: Unit = {
  id: UNIT_ID,
  title: "Times As Many or More Than?",
  goal: "Solve times-as-many stories by multiplying or dividing. Know how they are different from more-than stories.",
  standard: "4.OA.2",
  keyIdea: (
    <>
      <p>
        <B>3</B> times as many as <O>6</O> is 3 blocks of 6: 3 × 6 = 18. <G>3</G> more than <O>6</O> is the bar of 6 and one more piece of 3: 6 + 3 = 9.
      </p>
      <p>To find how many times, think of a multiplication fact: k × 8 = 40. To find how much longer, take away: 40 − 8.</p>
    </>
  ),
  preview: () => <Still frames={exTimes.frames} k={exTimes.at.blocks} label="3 blocks of 6" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Times as many", make: () => timesBiggerProblem(), buckets: ["timesBigger"] },
    { label: "How many times?", make: () => howManyTimesProblem(), buckets: ["howManyTimes"] },
    { label: "Find the smaller amount", make: () => findSmallerProblem(), buckets: ["findSmaller"] },
    { label: "More than", make: () => moreThanProblem(), buckets: ["moreThan"] },
    { label: "Twin stories", make: () => twinsProblem(), buckets: ["twins"] },
    { label: "True statements", make: () => statementsProblem(), buckets: ["statements"] },
  ],
  requiredBuckets: [...U2_BUCKETS],
  test: timesOrMoreTest,
};
