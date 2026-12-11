import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { CHECKER, claimRight, distinctQ, tagQ } from "../mbKit";
import { drawAbout, drawAboutPair, drawStory, roundIt, roundUnit } from "../mbLogic";
import { storyWords } from "../stories";

// ---------- end-of-unit test: Stories and Is It About Right? ----------
// 10 questions. Stories never print the computation. No pictures, no colors.

const story = (rows: boolean, d: TestQuestion["difficulty"]) => (): TestQuestion[] => {
  const [n, m] = drawStory();
  const { text, things } = storyWords(rows, n, m);
  return tagQ([{ visual: null, difficulty: d, step: { kind: "number", prompt: text, hint: "", explain: `${n} × ${m} = ${n * m}. ${n * m} ${things}.`, answer: n * m } }], { n, m });
};
export const groupsStoryQ = story(false, "medium");
export const groupsStoryEasyQ = story(false, "easy");
export const rowsStoryQ = story(true, "medium");
export const rowsStoryHardQ = story(true, "hard");

export const roundQ = (): TestQuestion[] => {
  // Round 2 (E2 out-of-lane): round to the nearest ten only, as the Watch shows.
  const [n] = drawAboutPair();
  const unit = roundUnit(n) === 10 ? "ten" : "hundred";
  return tagQ([{ visual: null, difficulty: "easy", step: { kind: "number", prompt: `Round ${n} to the nearest ${unit}.`, hint: "", explain: `${n} is about ${roundIt(n)}.`, answer: roundIt(n) } }], { answers: [roundIt(n)] });
};

export const aboutRightQ = (): TestQuestion[] => {
  // Round 1, C1-01: right half the time (drawn once per sitting).
  const right = claimRight();
  const { n, m, claim, est } = drawAbout(right);
  const unit = roundUnit(n) === 10 ? "ten" : "hundred";
  // Round 1, C1-02: a right claim asks the estimate (not the claim's own number); a wrong one asks n × m.
  const followUp = right
    ? { kind: "number" as const, prompt: `Round ${n} to the nearest ${unit}. Then multiply by ${m}. About how much is ${n} × ${m}?`, hint: "", explain: `${roundIt(n)} × ${m} = ${est}.`, answer: est }
    : { kind: "number" as const, prompt: `What is ${n} × ${m}?`, hint: "", explain: `${n} × ${m} = ${n * m}.`, answer: n * m };
  return tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        // Round 1, E1-24: the same "says" frame as Units 1–4.
        step: { kind: "choice", prompt: `${CHECKER.u5} says ${n} × ${m} = ${claim}. Is it about right?`, choices: ["Yes", "No"], correct: right ? 0 : 1, hint: "", explain: right ? "Yes." : "No." },
        followUp,
      },
    ],
    { n, m, answers: [followUp.answer] }
  );
};

export const estimateQ = (): TestQuestion[] => {
  const { n, m, est } = drawAbout(true);
  return tagQ([{ visual: null, difficulty: "medium", step: { kind: "number", prompt: `Round ${n} to the nearest ${roundUnit(n) === 10 ? "ten" : "hundred"}. Then multiply by ${m}. About how much is ${n} × ${m}?`, hint: "", explain: `${roundIt(n)} × ${m} = ${est}.`, answer: est } }], { n, m, answers: [est] });
};

export const storiesAboutRightTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([groupsStoryEasyQ, roundQ, groupsStoryQ, rowsStoryQ, estimateQ, aboutRightQ, groupsStoryQ, rowsStoryHardQ, aboutRightQ, rowsStoryQ]),
  passScore: 9,
};
