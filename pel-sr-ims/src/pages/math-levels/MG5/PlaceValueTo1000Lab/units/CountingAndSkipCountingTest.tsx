import { pick, randInt } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { SkipLine } from "../diagrams/SkipLine";
import { buildSequence } from "../logic";

// ---------- end-of-unit test: Counting and Skip-Counting to 1000 ----------
// Rebuilt 2026-12-03. 10 questions over all 7 Practice buckets. Self-contained
// (no import from CountingAndSkipCounting.tsx). No colors: the number line is
// `plain`. Hints say where to look, never the answer.

const BY_WORD: Record<number, string> = { 1: "ones", 2: "twos", 5: "fives", 10: "tens", 100: "hundreds" };
/** "Count by 5s: 23, 28, 33, ☐" with the voice saying "fives". */
const countText = (step: number, shown: number[]) => (
  <>
    Count by <span data-tts-say={BY_WORD[step]}>{step}s</span>: {shown.join(", ")}, ☐
  </>
);
const line = (seq: number[], step: number) => <SkipLine seq={seq} known={seq.length - 1} step={step} plain />;
/** 199 → 200 written wrong as "1100". */
const glued = (hundred: number) => `${hundred / 100 - 1}100`;

/** count1, easy: by 1s across a hundred (typed). */
export const count1Question = (): TestQuestion[] => {
  const k = randInt(2, 9);
  const seq = buildSequence(k * 100 - 3, 1, 4);
  return [{ visual: line(seq, 1), difficulty: "easy", step: { kind: "number", prompt: countText(1, seq.slice(0, 3)), hint: "Count 1 more.", explain: `${seq[2]} + 1 = ${seq[3]}.`, answer: seq[3] } }];
};

/** skip2, medium: by 2s across a hundred (typed). */
export const skip2Question = (): TestQuestion[] => {
  const k = randInt(1, 9);
  const seq = buildSequence(k * 100 - 6, 2, 4);
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: countText(2, seq.slice(0, 3)), hint: "Count on 2.", explain: `${seq[2]} + 2 = ${seq[3]}.`, answer: seq[3] } }];
};

/** skip5, medium: by 5s across a hundred (typed). */
export const skip5Question = (): TestQuestion[] => {
  const k = randInt(1, 9);
  const seq = buildSequence(k * 100 - 15, 5, 4);
  return [{ visual: line(seq, 5), difficulty: "medium", step: { kind: "number", prompt: countText(5, seq.slice(0, 3)), hint: "Count on 5.", explain: `${seq[2]} + 5 = ${seq[3]}.`, answer: seq[3] } }];
};

/** skip10, medium: by 10s across a hundred (typed). */
export const skip10Question = (): TestQuestion[] => {
  const k = randInt(1, 9);
  const seq = buildSequence(k * 100 - 30, 10, 4);
  return [{ visual: null, difficulty: "medium", step: { kind: "number", prompt: countText(10, seq.slice(0, 3)), hint: "Count on 10.", explain: `${seq[2]} + 10 = ${seq[3]}.`, answer: seq[3] } }];
};

/** skip10, hard: the "1100" mistake and the by-1s mistake as choices. */
export const skip10ChoiceQuestion = (): TestQuestion[] => {
  const k = randInt(2, 9);
  const seq = buildSequence(k * 100 - 30, 10, 4);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice({ prompt: countText(10, seq.slice(0, 3)), hint: "Count on 10.", explain: `${seq[2]} + 10 = ${seq[3]}. 10 tens make a new hundred.` }, String(seq[3]), [glued(seq[3]), String(seq[2] + 1)]),
    },
  ];
};

/** skip100, easy: by 100s to 1000 (typed). */
export const skip100EndpointQuestion = (): TestQuestion[] => {
  const seq = [700, 800, 900, 1000];
  return [{ visual: null, difficulty: "easy", step: { kind: "number", prompt: countText(100, seq.slice(0, 3)), hint: "Count on 100.", explain: "10 hundreds make 1000.", answer: 1000 } }];
};

/** skip100, easy (Module Test): by 100s from a hundred, start 300–700, end ≤ 1000 (typed). Round 1 (C1-14): a retake is not the same question. */
export const skip100RandomQuestion = (): TestQuestion[] => {
  const seq = buildSequence(randInt(3, 7) * 100, 100, 4);
  const end = seq[3];
  return [{ visual: null, difficulty: "easy", step: { kind: "number", prompt: countText(100, seq.slice(0, 3)), hint: "Count on 100.", explain: end === 1000 ? "10 hundreds make 1000." : `${seq[2]} + 100 = ${end}.`, answer: end } }];
};

/** skip100, medium: by 100s from a number that is not a hundred (choice). */
export const skip100ChoiceQuestion = (): TestQuestion[] => {
  const start = randInt(1, 5) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
  const seq = buildSequence(start, 100, 4);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: countText(100, seq.slice(0, 3)), hint: "Count on 100.", explain: `${seq[2]} + 100 = ${seq[3]}.` }, String(seq[3]), [String(seq[2] + 10), String(seq[2] + 1)]),
    },
  ];
};

/** offsetStart, hard: by 5s from a number that does not end in 0 or 5 (typed). */
export const offset5Question = (): TestQuestion[] => {
  let start: number;
  do {
    start = randInt(102, 880);
  } while (start % 5 === 0);
  const seq = buildSequence(start, 5, 4);
  return [{ visual: line(seq, 5), difficulty: "hard", step: { kind: "number", prompt: countText(5, seq.slice(0, 3)), hint: "Count on 5.", explain: `${seq[2]} + 5 = ${seq[3]}.`, answer: seq[3] } }];
};

/** offsetStart, medium: by 10s from a number that does not end in 0 (choice). */
export const offset10ChoiceQuestion = (): TestQuestion[] => {
  let start: number;
  do {
    start = randInt(102, 860);
  } while (start % 10 < 2 || start % 10 > 8); // ones 2–8: the "round ten" and "+1" choices differ
  const seq = buildSequence(start, 10, 4);
  const round = Math.ceil(seq[2] / 10) * 10; // the "round" ten (the start forgotten)
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: countText(10, seq.slice(0, 3)), hint: "Count on 10.", explain: `${seq[2]} + 10 = ${seq[3]}.` }, String(seq[3]), [String(round), String(seq[2] + 1)]),
    },
  ];
};

/** checkCount, hard: is a count across a hundred right? (Yes/No, half each.) */
export const checkCountQuestion = (): TestQuestion[] => {
  const h = randInt(1, 8);
  const name = pick(["Sam", "Mia", "Ben", "Ana"]);
  const right = Math.random() < 0.5;
  const next = (h + 1) * 100;
  const shown = [h * 100 + 98, h * 100 + 99, right ? String(next) : glued(next)];
  return [
    {
      visual: null,
      difficulty: "hard",
      // Round 1 (E1-01): "1s" is spoken "ones".
      step: choice({
        prompt: (
          <>
            {name} counts by <span data-tts-say="ones">1s</span>: {shown.join(", ")}. Is {name} right?
          </>
        ),
        hint: `What comes after ${h * 100 + 99}?`,
        explain: `After ${h * 100 + 99} comes ${next}.`,
      }, right ? "Yes" : "No", [right ? "No" : "Yes"]),
    },
  ];
};

export const countingAndSkipCountingTest: Unit["test"] = {
  questions: [count1Question, skip2Question, skip5Question, skip10Question, skip100EndpointQuestion, offset5Question, skip10ChoiceQuestion, skip100ChoiceQuestion, offset10ChoiceQuestion, checkCountQuestion],
  passScore: 9,
};
