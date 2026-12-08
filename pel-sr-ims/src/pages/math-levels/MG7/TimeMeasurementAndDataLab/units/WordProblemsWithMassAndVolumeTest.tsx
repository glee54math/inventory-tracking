import { pick } from "../../../shared/lib/math";
import { pictureChoice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { takeFrames } from "../diagrams/storyScenes";
import { plural } from "../diagrams/kit";
import { COMPARE_PAIRS, compareAmounts, num, rnd, shareFact, still, yn } from "./common";
import { distinctTest } from "./testKit";

// ---------- Unit 4 Test: Stories About Mass and Liquid Volume (3.MD.2) ----------
// Rebuilt 2026-12-06; round 1 (C1-04, C1-05, C1-13). 10 questions, words
// first (one bar picture): put together, take away (with the bar), equal groups (one in
// groups of 2, 5 or 10, one in groups of 3 or 4), share (one with 2, 5 or 10
// jugs, one with 3 or 4), compare, what kind of story (4 kinds, varied words),
// "Can she add them?" (Yes in one slot, No in the other; the follow-up is the
// same kind of sum both times, so it gives nothing away).
// Round 2: every "What kind of story?" story ends with its question (C2-27);
// real sizes (E2-40: a big tub, a farm stand, a cart of books, the school party).

export const addQuestion = (): TestQuestion[] => {
  const a = rnd(12, 58);
  const b = rnd(11, 39);
  const prompt = pick([
    `A fish tank has ${a} liters of water. Lena pours in ${b} more liters. How many liters now?`,
    `A farm stand has ${a} kilograms of apples and ${b} kilograms of pears. How many kilograms is that in all?`,
  ]);
  return [{ visual: null, difficulty: "easy", step: num(a + b, { prompt, hint: "", explain: `${a} + ${b} = ${a + b}.` }) }];
};

const takePair = (): [number, number] => {
  for (;;) {
    const total = rnd(41, 95);
    const part = rnd(13, 38);
    if (part % 10 !== 0 && part < total - 5) return [total, part];
  }
};

export const takeQuestion = (picture: boolean): TestQuestion[] => {
  const [total, part] = takePair();
  const f = takeFrames(total, part, "kilograms", { icon: "📚" });
  return [
    {
      visual: picture ? still(f.frames, f.at.take, `A bar: ${total} kilograms, ${part} taken away`) : null,
      difficulty: "medium",
      step: num(total - part, { prompt: picture ? `A cart of books is ${total} kilograms. Omar takes out ${part} kilograms of books. How many kilograms are left?` : pick([`A big tub has ${total} liters of water. ${part} liters drain out. How many liters are left?`, `The school has ${total} liters of juice for a party. The children drink ${part} liters. How many liters are left?`]), hint: "", explain: `${total} − ${part} = ${total - part}.` }),
    },
  ];
};

/** Equal groups: `small` = groups of 3 or 4 (6–9 only up to 3 groups); else groups of 2, 5 or 10 (C1-13). */
export const groupsQuestion = (small = false): TestQuestion[] => {
  const [n, each] = small ? (Math.random() < 0.75 ? [rnd(2, 10), pick([3, 4])] : [rnd(2, 3), rnd(6, 9)]) : [rnd(2, 10), pick([2, 5, 10])];
  const kg = Math.random() < 0.5;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: num(n * each, { prompt: kg ? `Sam has ${n} bags of sand. Each bag is ${each} kilograms. How many kilograms is that in all?` : `Rosa fills ${n} jugs. She puts ${each} liters in every jug. How many liters is that?`, hint: "", explain: `${n} × ${each} = ${n * each}.` }),
    },
  ];
};

/** Share: count by the number of jugs (2, 5, 10 or 3, 4; C1-05, C1-13). */
export const shareQuestion = (small = false): TestQuestion[] => {
  const [n, each] = shareFact(small ? [3, 4] : [2, 5, 10]);
  return [{ visual: null, difficulty: "hard", step: num(each, { prompt: `Kai has ${n * each} liters of water. He pours the same amount into each of ${n} jugs. How many liters go in each jug?`, hint: "", explain: `${n} × ${each} = ${n * each}.` }) }];
};

/** Compare: how much heavier / how many more liters (C1-04). */
export const compareQuestion = (): TestQuestion[] => {
  const p = pick(COMPARE_PAIRS);
  const [big, small] = compareAmounts(p);
  const B = p.big[0].replace(/^the /, "The ");
  const Sm = p.small[0].replace(/^the /, "The ");
  const prompt = p.mass
    ? pick([`${B} is ${big} kilograms. ${Sm} is ${small} kilograms. How much heavier is ${p.big[0]}?`, `${B} is ${big} kilograms. ${Sm} is ${small} kilograms. How much lighter is ${p.small[0]}?`])
    : `${B} holds ${big} liters. ${Sm} holds ${small} liters. How many more liters does ${p.big[0]} hold than ${p.small[0]}?`;
  return [{ visual: null, difficulty: "hard", step: num(big - small, { prompt, hint: "", explain: `${big} − ${small} = ${big - small}.` }) }];
};

const KIND_OPTS = ["Put together", "Take away", "Equal groups", "Compare"];

/** What kind of story? Each kind is said in more than one way; "more" is in Put together and Compare (C1-04). */
export const kindQuestion = (): TestQuestion[] => {
  const kind = rnd(0, 3);
  const prompt = pick(
    [
      [`A tank has ${rnd(20, 50)} liters. Ben pours in ${rnd(11, 30)} more liters. How many liters now?`, `A farm stand has ${rnd(12, 40)} kilograms of apples and ${rnd(11, 30)} kilograms of pears. How many kilograms in all?`],
      [`A tank has ${rnd(40, 90)} liters. ${rnd(11, 30)} liters drain out. How many liters are left?`, `The school has ${rnd(40, 90)} liters of juice for a party. The children drink ${rnd(11, 30)} liters. How many liters are left?`],
      [`Jada has ${rnd(3, 6)} bags. Each bag is ${pick([2, 5, 10])} kilograms. How many kilograms in all?`, `Rosa fills ${rnd(3, 6)} jugs. She puts ${pick([2, 5, 10])} liters in every jug. How many liters is that?`],
      [`The dog is ${rnd(31, 45)} kilograms. The cat is ${rnd(4, 8)} kilograms. How many more kilograms is the dog than the cat?`, `A fish tank holds ${rnd(40, 90)} liters. A bucket holds ${rnd(5, 10)} liters. How much less does the bucket hold?`],
    ][kind]
  );
  // The story and its own question on one line, the kind question on its own line, so the thing asked
  // is clearly the kind (round 3, English out-of-lane note).
  const ask = (
    <>
      <span style={{ display: "block", marginBottom: 8 }}>{prompt}</span>
      <b>What kind of story is it?</b>
    </>
  );
  return [{ visual: null, difficulty: "easy", step: pictureChoice({ prompt: ask, hint: "", explain: `${KIND_OPTS[kind]}.` }, KIND_OPTS.map((o) => [o, o] as [string, string]), kind) }];
};

/** "Can she add them?" (`yes` decides: both grams, or grams and liters), then a same-unit sum. */
export const sameUnitsQuestion = (yes: boolean): TestQuestion[] => {
  const a = 100 * rnd(1, 5);
  const b = yes ? 100 * rnd(1, 4) : rnd(1, 4);
  const more = yes ? 100 * rnd(1, 3) : rnd(1, 5);
  // The sum is never the flour amount printed in part 1 (round 2, C2-37).
  if (b + more === a) return sameUnitsQuestion(yes);
  const second = yes ? `${b} grams of rice` : `${b} ${plural(b, "liter", "liters")} of milk`;
  // "1 more liter of milk", not "1 more liters" (round 2, E2-33).
  const gets = yes ? `${more} more grams of rice` : `${more} more ${plural(more, "liter", "liters")} of milk`;
  const unit = yes ? "grams of rice" : "liters of milk";
  return [
    {
      visual: null,
      difficulty: "hard",
      step: yn(yes, `Jada has ${a} grams of flour and ${second}. Can she add ${a} and ${b}?`, yes ? "Yes. Both are grams." : "No. Grams and liters are different units."),
      followUp: num(b + more, { prompt: `She gets ${gets}. How many ${unit} now?`, hint: "", explain: `${b} + ${more} = ${b + more}.` }),
    },
  ];
};

export const wordProblemsWithMassAndVolumeTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => addQuestion(),
      () => kindQuestion(),
      () => compareQuestion(),
      () => groupsQuestion(false),
      (s) => sameUnitsQuestion(s.yes(0)),
      () => shareQuestion(false),
      () => takeQuestion(true),
      () => groupsQuestion(true),
      (s) => sameUnitsQuestion(s.yes(1)),
      () => shareQuestion(true),
    ],
    2
  ),
  passScore: 9,
};
