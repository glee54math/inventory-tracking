import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { pick, shuffle } from "../../../shared/lib/math";
import { CHECKER, claimRight, distinctQ, tagQ } from "../mcKit";
import { HOLDERS, drawRem, nOf } from "../mcLogic";
import { answerWords, divideTestStep, remQuestions, remStory } from "../remStories";

// ---------- end-of-unit test: Remainders in Stories ----------
// 10 questions. No pictures, no colors, no hints; "every" plain (note u4);
// answer boxes only (6C). Round 1, C1-08: each question is tagged with its
// division (n ÷ d), so the same division is not asked twice in a sitting.

const n = (prompt: string, answer: number, explain: string) => ({ kind: "number" as const, prompt, answer, hint: "", explain });

type K = "full" | "needed" | "left";
const storyQ = (kind: K, d: TestQuestion["difficulty"], o: { none?: boolean; big?: boolean } = {}) => (): TestQuestion[] => {
  const { n: N, d: D, q, r } = drawRem({ none: o.none, big: o.big ?? Math.random() < 0.4 });
  const h = pick(HOLDERS);
  const Q = remQuestions(q, r, D, h)[kind];
  // Round 1, E1-31: the review line keeps its noun ("8 cartons are needed").
  return tagQ([{ visual: null, difficulty: d, step: n(`${remStory(N, D, h)} ${Q.text}`, Q.answer, `${N} ÷ ${D} = ${q}${r ? ` R ${r}` : ""}. ${answerWords(kind, Q.answer, h)}`) }], { n: N, m: D, answers: [Q.answer] });
};
export const neededQ = storyQ("needed", "medium");
export const fullQ = storyQ("full", "easy");
export const leftQ = storyQ("left", "medium");
export const noneLeftQ = storyQ("needed", "medium", { none: true });
export const neededBigQ = storyQ("needed", "hard", { big: true });

/** 5 and 6. A bare division (☐ R ☐, or one box when nothing is left over). */
export const bareRQ = (): TestQuestion[] => {
  const { n: N, d, q, r } = drawRem({ big: Math.random() < 0.5 });
  return tagQ([{ visual: null, difficulty: "medium", step: divideTestStep(N, d, q, r) }], { n: N, m: d, answers: [q] });
};
export const bareNoneQ = (): TestQuestion[] => {
  const { n: N, d, q } = drawRem({ none: true, big: Math.random() < 0.5 });
  return tagQ([{ visual: null, difficulty: "easy", step: divideTestStep(N, d, q, 0) }], { n: N, m: d, answers: [q] });
};

/**
 * 7. Ty's claim (right half the time in a sitting), then a question. Round 1,
 * C1-02: after a right claim it asks how many are left over (the claim did not
 * say it); after a wrong claim, how many we need. L1: "so every egg has a spot".
 */
export const claimQ = (): TestQuestion[] => {
  const { n: N, d, q, r } = drawRem({ apart: true });
  const h = pick(HOLDERS);
  const right = claimRight();
  const claim = right ? q + 1 : q;
  const Q = remQuestions(q, r, d, h);
  const follow = right ? Q.left : Q.needed;
  return tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        step: { kind: "choice", prompt: `${remStory(N, d, h)} ${CHECKER.u4} says we need ${nOf(claim, h.box, h.boxes)} so every ${h.one} has ${h.spot}. Is ${CHECKER.u4} right?`, choices: ["Yes", "No"], correct: right ? 0 : 1, hint: "", explain: right ? "Yes." : "No." },
        followUp: n(follow.text, follow.answer, `${N} ÷ ${d} = ${q} R ${r}. ${answerWords(right ? "left" : "needed", follow.answer, h)}`),
      },
    ],
    { n: N, m: d, answers: [follow.answer] }
  );
};

/** 8. Which question has this answer? Then another question. */
export const whichQQ = (): TestQuestion[] => {
  // Round 1, E1-10: the asked answer is never a number in the story.
  const { n: N, d, q, r } = drawRem({ apart: true });
  const h = pick(HOLDERS);
  const Q = remQuestions(q, r, d, h);
  const kinds: K[] = ["full", "needed", "left"];
  const target = pick(kinds);
  const other = pick(kinds.filter((k) => k !== target));
  const order = shuffle(kinds);
  return tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        step: { kind: "choice", prompt: `${remStory(N, d, h)} Which question has the answer ${Q[target].answer}?`, choices: order.map((k) => Q[k].text), correct: order.indexOf(target), hint: "", explain: `${Q[target].text} ${answerWords(target, Q[target].answer, h)}` },
        followUp: n(Q[other].text, Q[other].answer, `${N} ÷ ${d} = ${q} R ${r}. ${answerWords(other, Q[other].answer, h)}`),
      },
    ],
    { n: N, m: d, answers: [Q[target].answer, Q[other].answer] }
  );
};

/** 10. Full and needed (two blanks). */
export const fullAndNeededQ = (): TestQuestion[] => {
  const { n: N, d, q, r } = drawRem();
  const h = pick(HOLDERS);
  const Q = remQuestions(q, r, d, h);
  return tagQ(
    [
      {
        visual: null,
        difficulty: "medium",
        step: n(`${remStory(N, d, h)} ${Q.full.text}`, q, `${N} ÷ ${d} = ${q} R ${r}. ${answerWords("full", q, h)}`),
        followUp: n(Q.needed.text, q + 1, `${q} + 1 = ${q + 1}. ${answerWords("needed", q + 1, h)}`),
      },
    ],
    { n: N, m: d, answers: [q, q + 1] }
  );
};

export const remaindersTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([neededQ, fullQ, leftQ, noneLeftQ, bareRQ, bareNoneQ, claimQ, whichQQ, neededBigQ, fullAndNeededQ]),
  passScore: 9,
};
