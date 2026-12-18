import type { ChoiceStep, NumberStep, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { CHECKER, claimRight, distinctQ, pickOne, randInt, tagQ } from "../apKit";
import type { ToolState } from "../diagrams/ProtractorTool";
import { ProtractorTool } from "../diagrams/ProtractorTool";
import { MeasureStill, NeitherStill, geomFor, startFor, colorWord, neitherPair, otherOf, otherScale, raysOf, setupFor, wedgeOf, type Setup } from "../diagrams/u2Scenes";
import type { Scale } from "../diagrams/angleGeometry";

// Unit 2 Test: Measure with a Protractor (rebuilt 2026-12-17). Self-contained (never
// imports MeasureWithAProtractor.tsx). Blue / orange numbers stay on Tests (6A). No
// hints; the Key Idea is hidden by the shell. Practice bucket of each kind in brackets.

type D = TestQuestion["difficulty"];
const JO = CHECKER.u2;
const degStep = (prompt: string, answer: number, explain: string): NumberStep => ({ kind: "number", prompt, answer, suffix: "°", hint: "", explain });
const numStep = (prompt: string, answer: number, explain: string): NumberStep => ({ kind: "number", prompt, answer, hint: "", explain });
/** Tag a question by its reading (round 1, C1-12: one reading is never asked twice in a sitting). */
const tagRead = (qs: TestQuestion[], m: number) => tagQ(qs, { n: m, m: 0, answers: [m] });
const readStep = (s: Setup, prompt = "What is the angle? ☐°"): NumberStep =>
  degStep(prompt, s.m, `The 0 on the black ray is on the ${colorWord(s.scale)} numbers. Count up from it: ${s.m}°.`);

const labeledTen = () => {
  let m = 0;
  do m = randInt(1, 17) * 10;
  while (m === 90);
  return m;
};
const offTen = (lo = 5, hi = 175) => {
  let m = 0;
  do m = randInt(lo, hi);
  while (m % 10 === 0 || Math.abs(m - 90) < 6);
  return m;
};

/** Q1/Q2 [placed]: the protractor is on; read a labeled ten (right or left black ray). */
export const placedQ = (scale: Scale, difficulty: D = "easy") => (): TestQuestion[] => {
  const s = setupFor(labeledTen(), { scale, slant: Math.random() < 0.3 });
  return tagRead([{ visual: <MeasureStill s={s} />, difficulty, step: readStep(s) }], s.m);
};

/** Q3/Q4 [between]: between the marks (the second one obtuse, black ray on the left). */
export const betweenQ = (scale: Scale, obtuse = false, difficulty: D = "medium") => (): TestQuestion[] => {
  const s = setupFor(obtuse ? offTen(96, 175) : offTen(), { scale, slant: Math.random() < 0.3 });
  return tagRead([{ visual: <MeasureStill s={s} />, difficulty, step: readStep(s) }], s.m);
};

/** Q5 [placed]: which numbers have their 0 on the black ray? then read it. */
export const whichNumbersQ = (difficulty: D = "easy") => (): TestQuestion[] => {
  const s = setupFor(labeledTen(), { scale: claimRight() ? "inner" : "outer" });
  const choices = ["the blue numbers", "the orange numbers"];
  const step: ChoiceStep = { kind: "choice", prompt: "Which numbers have their 0 on the black ray?", choices, correct: s.scale === "inner" ? 0 : 1, hint: "", explain: `The ${colorWord(s.scale)} 0 is on the black ray.` };
  return tagRead([{ visual: <MeasureStill s={s} />, difficulty, step, followUp: readStep(s) }], s.m);
};

/** Q6 [placed, Jo]: read the angle first (round 1, C1-07), then Jo's reading: do you agree? (about half each). */
export const joClaimQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const s = setupFor(pickOne([labeledTen(), offTen()]));
  const right = claimRight();
  const x = right ? s.m : otherOf(s);
  const claim: ChoiceStep = { kind: "choice", prompt: `${JO} says this angle is ${x}°. Do you agree with ${JO}?`, choices: ["Yes", "No"], correct: right ? 0 : 1, hint: "", explain: right ? `Yes. It is ${s.m}°.` : `No. ${x} is on the ${colorWord(otherScale(s.scale))} numbers. They start at the other end.` };
  return tagRead([{ visual: <MeasureStill s={s} />, difficulty, step: readStep(s), followUp: claim }], s.m);
};

/** Q7 [placeIt]: put the protractor on the angle yourself, then measure. */
export const placeItQ = (difficulty: D = "hard") => (): TestQuestion[] => {
  const s = setupFor(pickOne([labeledTen(), offTen()]), { slant: Math.random() < 0.6 });
  const start = startFor(s, pickOne([-1, 1]), pickOne([-30, -20, 20, 30]));
  // C1-14: the protractor keeps its place when the student goes to Previous and back.
  const memo: { st?: ToolState } = {};
  return tagRead(
    [
      {
        visual: <ProtractorTool {...geomFor(s, true)} rays={raysOf(s)} wedges={[wedgeOf(s)]} start={start} memo={memo} label="An angle and a protractor to move" />,
        difficulty,
        step: readStep(s, "Put the protractor on the angle. Then measure it. ☐°"),
      },
    ],
    s.m
  );
};

/** Q8 [compare]: the black ray is not on 0. */
export const neitherQ = (difficulty: D = "hard") => (): TestQuestion[] => {
  const [a, b] = neitherPair();
  return tagRead([{ visual: <NeitherStill a={a} b={b} />, difficulty, step: degStep("The black ray is not on a 0. What is the angle? ☐°", b - a, `${b} − ${a} = ${b - a}. Or turn the protractor and count from 0.`) }], b - a);
};

/** Q9 [placed step 3 / between step 2]: acute or obtuse (about half each), then the angle. */
export const kindPicQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const acute = claimRight();
  const s = setupFor(acute ? randInt(10, 80) : randInt(100, 170));
  return tagRead(
    [
      {
        visual: <MeasureStill s={s} />,
        difficulty,
        step: { kind: "choice", prompt: "Is this angle acute or obtuse?", choices: ["acute", "obtuse"], correct: acute ? 0 : 1, hint: "", explain: acute ? "It is less than a right angle." : "It is more than a right angle." },
        followUp: readStep(s),
      },
    ],
    s.m
  );
};

/** Q10 [placeIt step 2]: the other numbers at the violet ray. */
export const otherNumberQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const s = setupFor(pickOne([labeledTen(), offTen()]));
  const o = otherScale(s.scale);
  // E1-21: no ° box (that number is not the angle).
  return tagQ([{ visual: <MeasureStill s={s} />, difficulty, step: numStep(`What do the ${colorWord(o)} numbers show at the violet ray? ☐`, otherOf(s), `The ${colorWord(o)} numbers show ${otherOf(s)}. The angle is ${s.m}°.`) }], { n: s.m, m: 0, answers: [otherOf(s)] });
};

export const measureWithAProtractorTest: Unit["test"] = {
  // C1-10 / C1-12: tagged by reading; distinctQ redraws a repeat or an answer printed elsewhere.
  questions: distinctQ([placedQ("inner"), placedQ("outer"), betweenQ("inner"), betweenQ("outer", true), whichNumbersQ(), joClaimQ(), placeItQ(), neitherQ(), kindPicQ(), otherNumberQ()]),
  passScore: 9,
};
