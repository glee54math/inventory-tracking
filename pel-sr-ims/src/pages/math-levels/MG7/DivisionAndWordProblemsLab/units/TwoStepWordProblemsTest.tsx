import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ADD_VERBS, NAMES, TAKE_VERBS, THINGS, drawAbout, drawDivFirst, drawMultFirst, letterFor, yesNoSlots } from "../dwLogic";
import { distinctQ, tch, tn, twoLine, tyn, writeEq } from "../dwKit";

// ---------- end-of-unit test: Two-Step Word Problems (rebuilt 2026-12-06) ----------
// 10 questions over every Practice bucket (multFirst, divFirst, anotherStep,
// aboutRight). Words only, no Key Idea, no step-by-step help (8B: one
// equation for the whole story; the follow-up finishes the problem). Yes / No
// questions have a follow-up and count only when both parts are right; Yes
// is right in 1 or 2 of the 3 (yesNoSlots). No question twice (distinctQ).
// Imports no unit file.

// Mr. Lee 2026-12-08 (rule page B2): no question prints the computation it
// asks for; the two "one equation" questions have the student WRITE the
// equation (numbers typed, signs tapped, as in Practice: the unit's skill,
// 3.OA.8), then answer the story's question in a follow-up.
// Round 1: safe letters named in the story first (E1-03, E1-13), active
// stories (E1-04), varied verbs (C1-22), the estimate picked first
// (drawAbout, C1-21), "the nearest ten" for rounding (E1-01).
const story = () => {
  const th = pick(THINGS);
  const who = pick(NAMES);
  return { th, who, he: who.he, she: who.he.toLowerCase(), x: letterFor(th) };
};
const verbOf = (op: "−" | "+") => (op === "−" ? pick(TAKE_VERBS) : pick(ADD_VERBS));

/** multFirst, easy: step 1 only, then the whole story. */
export const groupsTotalQuestion = (): TestQuestion[] => {
  const { G, S, T, c, L } = drawMultFirst("+");
  const { th, who, he } = story();
  const verb = verbOf("+");
  return [
    {
      visual: null,
      difficulty: "easy",
      step: tn(`${who.name} has ${G} ${th.boxes} of ${S} ${th.many}. How many ${th.many} are ${th.prep} the ${th.boxes}?`, T, `${G} × ${S} = ${T}.`),
      followUp: tn(`Then ${he.toLowerCase()} ${verb} ${c} more. How many ${th.many} now?`, L, `${T} + ${c} = ${L}.`),
    },
  ];
};

/** multFirst: write one equation for the whole story (rule B2), then find the letter. */
export const equationQuestion = (): TestQuestion[] => {
  const op = pick(["−", "+"] as const);
  const { G, S, c, L } = drawMultFirst(op);
  const { th, who, he, x } = story();
  const verb = verbOf(op);
  const eq = `${G} × ${S} ${op} ${c} = ${x}`;
  const ask = op === "−" ? `How many ${th.many} are left?` : `How many ${th.many} does ${he.toLowerCase()} have now?`;
  // Round 3 (E3-36): the story, then "Call it n. Write…" on its own line.
  return [
    {
      visual: null,
      difficulty: "medium",
      step: writeEq(twoLine(`${who.name} has ${G} ${th.boxes} of ${S} ${th.many}. ${he} ${verb} ${c}${op === "+" ? " more" : ""}. ${ask}`, `Call it ${x}. Write one equation for the whole story.`), [G, S, c], ["×", op], x, { hint: "", explain: `${eq}.` }),
      followUp: tn(`${ask} ${x} = ☐`, L, `${G * S} ${op} ${c} = ${L}. ${x} = ${L}.`),
    },
  ];
};

/** multFirst, words: the letter. */
export const letterQuestion = (): TestQuestion[] => {
  const { G, S, c, L } = drawMultFirst("−");
  const { x } = story();
  return [{ visual: null, difficulty: "medium", step: tn(`${G} × ${S} − ${c} = ${x}. ${x} = ☐`, L, `${G * S} − ${c} = ${L}.`) }];
};

/** divFirst: share, then one box changes. */
export const shareThenQuestion = (): TestQuestion[] => {
  const op = pick(["−", "+"] as const);
  const { N, G, S, c, L } = drawDivFirst(op);
  const { th, who, she } = story();
  const into = th.prep === "on" ? "onto" : "into";
  const out = th.prep === "on" ? "off" : "out of";
  return [
    {
      visual: null,
      difficulty: "medium",
      step: tn(`${who.name} shares ${N} ${th.many} equally ${into} ${G} ${th.boxes}. How many ${th.prep} each ${th.box}?`, S, `${N} ÷ ${G} = ${S}.`),
      followUp: tn(op === "−" ? `Then ${she} takes ${c} ${out} 1 ${th.box}. How many are ${th.prep} that ${th.box} now?` : `Then ${she} puts ${c} more ${th.prep} 1 ${th.box}. How many are ${th.prep} that ${th.box} now?`, L, `${S} ${op} ${c} = ${L}.`),
    },
  ];
};

/** divFirst, hard: share, then share again. Write one equation (rule B2), then find the letter. */
export const shareTwiceQuestion = (): TestQuestion[] => {
  const { N, G, S, c: F, L } = drawDivFirst("÷");
  const { th, who, x } = story();
  const into = th.prep === "on" ? "onto" : "into";
  return [
    {
      visual: null,
      difficulty: "hard",
      step: writeEq(twoLine(`${who.name} shares ${N} ${th.many} equally ${into} ${G} ${th.boxes}. Then ${F} friends share 1 ${th.box} equally. How many does each friend get? Call it ${x}.`, "Write one equation for the whole story."), [N, G, F], ["÷", "÷"], x, { hint: "", explain: `${N} ÷ ${G} ÷ ${F} = ${x}.` }),
      followUp: tn(`How many does each friend get? ${x} = ☐`, L, `${N} ÷ ${G} = ${S}. ${S} ÷ ${F} = ${L}.`),
    },
  ];
};

/** multFirst, hard: no help at all. */
export const wholeStoryQuestion = (): TestQuestion[] => {
  const { G, S, c, L } = drawMultFirst("−");
  const { th, who, he } = story();
  return [{ visual: null, difficulty: "hard", step: tn(`${who.name} has ${G} ${th.boxes} of ${S} ${th.many}. ${he} ${verbOf("−")} ${c}. How many ${th.many} are left?`, L, `${G} × ${S} − ${c} = ${L}.`) }];
};

/** aboutRight: the estimate. */
export const estimateQuestion = (): TestQuestion[] => {
  const d = drawAbout();
  return [{ visual: null, difficulty: "medium", step: tn(`${d.T} − ${d.c}. Use the nearest tens. About how much is it?`, d.E, `${d.R1} − ${d.R2} = ${d.E}.`), followUp: tn(`Now the real answer: ${d.T} − ${d.c} = ☐`, d.L, `${d.T} − ${d.c} = ${d.L}.`) }];
};

const slot = yesNoSlots(3);

const anotherStepQuestion = (i: number) => (): TestQuestion[] => {
  const two = slot(i);
  const op = pick(["−", "+"] as const);
  const { G, S, T, c, L } = drawMultFirst(op);
  const { th, who, he, x } = story();
  const verb = verbOf(op);
  const other = th.many === "pencils" ? "stickers" : "pencils";
  // E1-14: short, the question last. C1-22: the same verbs in one-step stories.
  const text = two ? `${he} ${verb} ${c}${op === "+" ? " more" : ""}.` : `${he} ${verb} ${c} ${other}.`;
  const ask = `How many ${th.many} ${two && op === "−" ? "are left" : `does ${he.toLowerCase()} have${two ? " now" : ""}`}?`;
  return [
    {
      visual: null,
      difficulty: "medium",
      // Rule B2: step 1 is named in words, not printed as "G × S = T"; the follow-up asks in words.
      step: tyn(twoLine(`${who.name} has ${G} ${th.boxes} of ${S} ${th.many}. ${text} ${ask}`, `Step 1: find the ${th.many} ${th.prep} the ${th.boxes}. Do you need another step?`), two, two ? `${text} ${op === "−" ? "Take them away." : "Add them."}` : `The ${other} are not ${th.many}.`),
      followUp: two ? tn(`${ask} ☐`, L, `${G} × ${S} = ${T}. ${T} ${op} ${c} = ${L}.`) : tch(`Call it ${x}. Which equation tells the whole story?`, `${G} × ${S} = ${x}`, [`${G} × ${S} − ${c} = ${x}`, `${G} × ${S} + ${c} = ${x}`], `${G} × ${S} = ${x}.`),
    },
  ];
};
/** anotherStep: Yes / No with a follow-up. */
export const anotherStepYesNoQuestion = anotherStepQuestion(0);
export const anotherStepYesNoQuestion2 = anotherStepQuestion(1);

/** aboutRight: judge someone's answer, Yes / No with a follow-up (the estimate, never printed: C1-02). */
export const aboutRightYesNoQuestion = (): TestQuestion[] => {
  const yes = slot(2);
  const { G, S, T, c, L, R1, R2, E } = drawAbout();
  const { th, who, he } = story();
  const claim = yes ? L : pick([T, T + c]);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: tyn(`${who.name} has ${G} ${th.boxes} of ${S} ${th.many}. ${he} gives away ${c}. ${he} says ${claim} are left. Is that about right?`, yes, `${R1} − ${R2} = ${E}. About ${E} are left.`),
      followUp: tn("About how many are left? Use the nearest tens.", E, `${R1} − ${R2} = ${E}.`),
    },
  ];
};

export const twoStepWordProblemsTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([anotherStepYesNoQuestion, groupsTotalQuestion, equationQuestion, letterQuestion, anotherStepYesNoQuestion2, shareThenQuestion, estimateQuestion, aboutRightYesNoQuestion, shareTwiceQuestion, wholeStoryQuestion]),
  passScore: 9,
};
