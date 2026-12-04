import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { StillFrame, addFrames } from "../diagrams/Moves";
import { drawFindTen, drawMany, drawTwo, onesW, placeSums, tensW } from "../logic";

// ---------- end-of-unit test: Adding Two-Digit Numbers ----------
// Rebuilt 2026-12-03. 10 questions over all 6 Practice buckets (two, twoNewTen,
// three, four, manyOnes, findTen). Self-contained (no import from
// AddingFourTwoDigitNumbers.tsx). No color words; grey blocks (`plain`).

/** The numbers as grey blocks in rows (what the question gives). */
const rows = (nums: number[]) => <StillFrame frames={addFrames(nums, { plain: true, F: nums.length === 4 ? 26 : 30 }).frames} k={0} work={false} plain />;

const sumQ = (nums: number[], difficulty: TestQuestion["difficulty"], picture: boolean): TestQuestion[] => {
  const s = placeSums(nums);
  return [
    {
      visual: picture ? rows(nums) : null,
      difficulty,
      step: {
        kind: "number",
        prompt: `${nums.join(" + ")} = ?`,
        hint: "Add the tens. Add the ones.",
        explain: `Tens: ${s.tSum}. Ones: ${s.oSum}. ${s.tSum} + ${s.oSum} = ${s.total}.`,
        answer: s.total,
      },
    },
  ];
};

/** two, easy: 2-digit + 2-digit, no new ten (blocks). */
export const twoQuestion = () => sumQ(drawTwo(false), "easy", true);
/** twoNewTen, medium: 2-digit + 2-digit with a new ten (no picture). */
export const twoNewTenQuestion = () => sumQ(drawTwo(true), "medium", false);
/** three, medium: 3 numbers, the ones make 10–19 (blocks). */
export const threeQuestion = () => sumQ(drawMany(3, "teen"), "medium", true);
/** four, medium: 4 numbers, ones under 20 (no picture). */
export const fourQuestion = () => sumQ(drawMany(4, pick(["under", "teen"] as const)), "medium", false);
/** manyOnes, hard: 3 numbers, the ones make 20 or more (no picture). */
export const manyOnesQuestion = () => sumQ(drawMany(3, "many"), "hard", false);
/** manyOnes, hard: 4 numbers, the ones make 20 or more (blocks). */
export const fourManyOnesQuestion = () => sumQ(drawMany(4, "many"), "hard", true);

/** The ones of 3 numbers (typed). */
export const onesSumQuestion = (): TestQuestion[] => {
  const nums = drawMany(3, pick(["teen", "many"] as const));
  const s = placeSums(nums);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: { kind: "number", prompt: `${nums.join(" + ")}. Add the ones. How many ones?`, hint: "Look at the ones of each number.", explain: `${s.ov.join(" + ")} = ${s.oSum} ones.`, answer: s.oSum },
    },
  ];
};

/** manyOnes: how many new tens 20–39 ones make (typed). */
export const newTensQuestion = (): TestQuestion[] => {
  // Round 1: never 22 or 33 ("22 ones make ☐ new tens and 2 ones" prints the answer).
  let ones = randInt(21, 39);
  while (ones === 22 || ones === 33) ones = randInt(21, 39);
  return [
    {
      visual: null,
      difficulty: "medium",
      // Round 1: the Practice/Check frame (C1-14) and "1 one", not "1 ones" (E1-12).
      step: {
        kind: "number",
        // Round 2 (E2-10): no "and 0 ones" (30 ones).
        prompt: ones % 10 ? `${ones} ones make ☐ new tens and ${onesW(ones % 10)}.` : `${ones} ones make ☐ new tens.`,
        hint: "10 ones make a new ten.",
        explain: ones % 10 ? `${ones} ones = ${tensW(Math.floor(ones / 10))} and ${onesW(ones % 10)}.` : `${ones} ones = ${tensW(Math.floor(ones / 10))}.`,
        answer: Math.floor(ones / 10),
      },
    },
  ];
};

/** findTen, medium: which ones make 10 (tap). */
export const findTenQuestion = (): TestQuestion[] => {
  const { nums, pair } = drawFindTen();
  const ov = nums.map((n) => n % 10);
  const [i, j] = pair;
  const right = `${ov[i]} and ${ov[j]}`;
  const seen = new Set([[ov[i], ov[j]].sort().join("-")]);
  const wrongs: string[] = [];
  for (const [x, y] of shuffle([
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
  ])) {
    const key = [ov[x], ov[y]].sort().join("-");
    if (seen.has(key) || ov[x] + ov[y] === 10) continue;
    seen.add(key);
    wrongs.push(`${ov[x]} and ${ov[y]}`);
    if (wrongs.length === 2) break;
  }
  return [
    {
      visual: null,
      difficulty: "medium",
      // Distractors: other pairs of ones (none makes 10).
      // Round 1 (E1-09): "ones" is never a pronoun.
      step: choice({ prompt: `${nums.join(" + ")}. Look at the ones. Which two make 10?`, hint: "Look at the ones. Add two at a time.", explain: `${ov[i]} + ${ov[j]} = 10.` }, right, wrongs),
    },
  ];
};

/**
 * manyOnes, hard: the total, tap. Distractors are real mistakes: only 1 new ten made
 * (total − 10); the new tens left out; one new ten too many (total + 10); the ones written
 * as they are (5 tens, then 23 → 523). Round 2 (C2-07): one of three sets, a third each, so
 * the right answer is the biggest, the middle or the smallest choice by the draw.
 */
export const totalChoiceQuestion = (): TestQuestion[] => {
  const nums = drawMany(3, "many");
  const s = placeSums(nums);
  const oneTen = s.total - 10; // made only 1 new ten from 20+ ones
  const noTens = s.tSum + (s.oSum % 10); // forgot the new tens
  const tooMany = s.total + 10; // one new ten too many
  const glued = Number(`${s.tSum / 10}${s.oSum}`); // the ones written as they are
  const wrongs = pick([
    [oneTen, noTens],
    [oneTen, tooMany],
    [tooMany, glued],
  ]);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice({ prompt: `${nums.join(" + ")} = ?`, hint: "How many new tens do the ones make?", explain: `${s.tSum} + ${s.oSum} = ${s.total}.` }, String(s.total), wrongs.map(String)),
    },
  ];
};

export const addingFourTwoDigitNumbersTest: Unit["test"] = {
  questions: [
    twoQuestion,
    twoNewTenQuestion,
    threeQuestion,
    fourQuestion,
    onesSumQuestion,
    newTensQuestion,
    manyOnesQuestion,
    findTenQuestion,
    fourManyOnesQuestion,
    totalChoiceQuestion,
  ],
  passScore: 9,
};
