import { pick } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { StillFrame, addFrames, takeFrames } from "../diagrams/Moves";
import { clearNumber, closeTo, drawAdd3, drawJudge, drawSub2, drawSub3, hundredsW, onesW, placeSums, takePlan, tensW } from "../logic";

// ---------- end-of-unit test: Adding and Subtracting Within 1000 ----------
// Rebuilt 2026-12-03. 10 questions over all 7 Practice buckets (add3, add3Both,
// sub2, sub3, sub3BreakHundred, sub3ZeroTens, estimate). Self-contained (no
// import from AddSubtractWithin1000.tsx). No color words; grey blocks (`plain`).

const addBlocks = (nums: number[]) => <StillFrame frames={addFrames(nums, { plain: true }).frames} k={0} work={false} plain />;
const takeBlocks = (a: number, b: number) => <StillFrame frames={takeFrames(a, b, { plain: true }).frames} k={0} work={false} plain />;

const addQ = (nums: number[], difficulty: TestQuestion["difficulty"], picture: boolean): TestQuestion[] => {
  const s = placeSums(nums);
  return [
    {
      visual: picture ? addBlocks(nums) : null,
      difficulty,
      step: {
        kind: "number",
        prompt: `${nums.join(" + ")} = ?`,
        hint: "Add the hundreds, the tens and the ones.",
        explain: `${s.hSum} + ${s.tSum} + ${s.oSum} = ${s.total}.`,
        answer: s.total,
      },
    },
  ];
};

const takeQ = (a: number, b: number, difficulty: TestQuestion["difficulty"], picture: boolean): TestQuestion[] => [
  {
    visual: picture ? takeBlocks(a, b) : null,
    difficulty,
    // Round 1 (E1-22): you take away in a place, not the place.
    // Round 2 (E2-04): true for the no-tens question too (403 − 158; Module Test Q18).
    step: { kind: "number", prompt: `${a} − ${b} = ?`, hint: "Ones first. Not enough? Break a ten. No tens? Break a hundred.", explain: `${a} − ${b} = ${a - b}.`, answer: a - b },
  },
];

/** add3, easy: no new ten or hundred (blocks). */
export const addNoneQuestion = () => addQ(drawAdd3("none"), "easy", true);
/** add3, medium: a new ten or a new hundred (no picture). */
export const addOneQuestion = () => addQ(drawAdd3("one"), "medium", false);
/** add3Both, hard: a new ten and a new hundred (no picture). */
export const addBothQuestion = () => addQ(drawAdd3("both"), "hard", false);
/** sub2, easy/medium: 2-digit take away, break a ten (blocks). */
export const sub2Question = () => {
  const [a, b] = drawSub2(true);
  return takeQ(a, b, "medium", true);
};
/** sub3, medium: break a ten or no break (no picture). */
export const sub3Question = () => {
  const [a, b] = drawSub3(pick(["breakTen", "noBreak"] as const));
  return takeQ(a, b, "medium", false);
};
/** sub3BreakHundred, hard (blocks). */
export const sub3BreakHundredQuestion = () => {
  const [a, b] = drawSub3("breakHundred");
  return takeQ(a, b, "hard", true);
};
/** sub3ZeroTens, hard (403 − 158; no picture). */
export const sub3ZeroTensQuestion = () => {
  const [a, b] = drawSub3("zeroTens");
  return takeQ(a, b, "hard", false);
};

/** sub2 / sub3: are there enough ones (tap, Yes/No half each). */
export const enoughOnesQuestion = (): TestQuestion[] => {
  const short = Math.random() < 0.5;
  const [a, b] = Math.random() < 0.5 ? drawSub2(short) : drawSub3(short ? "breakTen" : "noBreak");
  const p = takePlan(a, b);
  return [
    {
      visual: null,
      difficulty: "easy",
      step: choice(
        // Round 1 (E1-19 + E1-12): Place Value's frame, not "How many ones does 62 have?" (62 has 62 ones).
        {
          prompt: `${a} − ${b}. Are there enough ones to take away ${p.B.o}?`,
          // Round 2 (E2-11): Place Value's frame as a thought (nothing is written on a tap question).
          hint: a >= 100 ? `${a} = ☐ hundreds, ☐ tens and ☐ ones. Look at the ones.` : `${a} = ☐ tens and ☐ ones. Look at the ones.`,
          explain: `${a} = ${a >= 100 ? `${hundredsW(p.A.h)}, ` : ""}${tensW(p.A.t)} and ${onesW(p.A.o)}.`,
        },
        short ? "No" : "Yes",
        [short ? "Yes" : "No"]
      ),
    },
  ];
};

// Round 1 (C1-14): the unused tensAfterBreakQuestion was deleted.

/** estimate: two numbers close to hundreds; the estimate (typed). */
const drawAbout = () => {
  for (;;) {
    const a = clearNumber(101, 699);
    const b = clearNumber(101, 899);
    if (a + b > 999 || closeTo(a) + closeTo(b) > 1000 || a + b === closeTo(a) + closeTo(b)) continue;
    return [a, b];
  }
};
export const estimateQuestion = (): TestQuestion[] => {
  const [a, b] = drawAbout();
  const est = closeTo(a) + closeTo(b);
  return [
    {
      visual: null,
      difficulty: "medium",
      // Round 1 (E1-20): no hidden relative clause; the question comes last.
      step: {
        kind: "number",
        prompt: `${a} + ${b}. Each number is close to a hundred. Add those hundreds. About how much?`,
        hint: `Which hundred is ${a} close to?`,
        explain: `${a} is close to ${closeTo(a)}. ${b} is close to ${closeTo(b)}. About ${est}.`,
        answer: est,
      },
    },
  ];
};

/** estimate: does an answer make sense (tap; Yes / too big / too small, a third each). Round 1 (C1-01): the claim stays 100–999. */
export const makesSenseQuestion = (): TestQuestion[] => {
  const { a, b, verdict, said } = drawJudge();
  const est = closeTo(a) + closeTo(b);
  const label = { yes: "Yes", big: "No. It is too big.", small: "No. It is too small." };
  const name = pick(["Mia", "Sam", "Ana", "Ben"]);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        { prompt: `${name} adds ${a} + ${b}. ${name} gets ${said}. Does it make sense?`, hint: "About how much should it be?", explain: `About ${est}. ${a} + ${b} = ${a + b}.` },
        label[verdict],
        Object.values(label).filter((l) => l !== label[verdict])
      ),
    },
  ];
};

export const addSubtractWithin1000Test: Unit["test"] = {
  questions: [
    addNoneQuestion,
    sub2Question,
    enoughOnesQuestion,
    addOneQuestion,
    sub3Question,
    estimateQuestion,
    addBothQuestion,
    sub3BreakHundredQuestion,
    sub3ZeroTensQuestion,
    makesSenseQuestion,
  ],
  passScore: 9,
};

