import type { ChoiceStep, NumberStep, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { CHECKER, aN, claimRight, distinctQ, pickOne, randInt, tagQ } from "../apKit";
import { colorWord, setupFor, type Setup } from "../diagrams/u2Scenes";
import { DotsStill, DrawInput, dotsFor, drawGrade, drawText } from "../diagrams/u3Scenes";
import type { Scale } from "../diagrams/angleGeometry";

// Unit 3 Test: Draw an Angle (rebuilt 2026-12-17). Self-contained (never imports
// DrawAnAngle.tsx). 3 of 10 are draw-its (decision 9A, lead call), exact whole degree,
// handed in with "Done". No hints; Key Idea hidden. Practice bucket in brackets.

type D = TestQuestion["difficulty"];
const MIA = CHECKER.u3;
const degStep = (prompt: string, answer: number, explain: string, suffix = "°"): NumberStep => ({ kind: "number", prompt, answer, suffix: suffix || undefined, hint: "", explain });
const numStep = (prompt: string, answer: number, explain: string): NumberStep => ({ kind: "number", prompt, answer, hint: "", explain });

const target = (tens: boolean) => {
  let m = 0;
  do m = tens ? randInt(1, 17) * 10 : randInt(12, 168);
  while (m === 90 || (!tens && m % 10 === 0));
  return m;
};

const drawQ = (s: Setup, mode: "placed" | "place", difficulty: D): TestQuestion[] =>
  tagQ(
    [
      {
        visual: null,
        difficulty,
        step: {
          kind: "custom",
          // E1-23: the steps in the order you do them.
          prompt: `Draw ${aN(s.m)} ${s.m}° angle. ${mode === "place" ? "First put the protractor on. Then turn" : "Turn"} the violet ray by its big dot. Then tap Done.`,
          hint: "",
          explain: `${aN(s.m) === "an" ? "An" : "A"} ${s.m}° angle.`,
          resultText: `${aN(s.m)} ${s.m}° angle`,
          grade: drawGrade(s),
          inputText: drawText(s),
          render: (onDone, _w, _e, prev) => <DrawInput s={s} mode={mode} test prev={prev?.[0]} onDone={onDone} />,
        },
      },
    ],
    { n: s.m, m: 0, answers: [] }
  );

/** Q1/Q2 [exact]: the protractor is on; draw it (a ten / to the degree). */
export const drawExactQ = (scale: Scale, tens: boolean, difficulty: D = "medium") => (): TestQuestion[] => drawQ(setupFor(target(tens), { scale }), "placed", difficulty);
/** Q3 [slanted]: place the protractor yourself on a slanted ray, then draw. */
export const drawSlantedQ = (difficulty: D = "hard") => (): TestQuestion[] => drawQ(setupFor(target(false), { slant: true }), "place", difficulty);

/** Q4/Q5/Q10 [pickDot]: which dot makes the angle? (Q5 also: the other numbers there.) */
export const pickDotQ = (o: { obtuse?: boolean; slant?: boolean; follow?: boolean } = {}, difficulty: D = "medium") => (): TestQuestion[] => {
  let m = 0;
  do m = target(Math.random() < 0.5);
  while (o.obtuse !== undefined && (m > 90) !== o.obtuse);
  const s = setupFor(m, { slant: o.slant });
  const { dots, right } = dotsFor(s);
  const letters = dots.map((d) => d.label);
  const step: ChoiceStep = { kind: "choice", prompt: `Which dot makes ${aN(m)} ${m}° angle with the black ray?`, choices: letters, correct: letters.indexOf(right), hint: "", explain: `Dot ${right}. Count up from the 0 on the black ray.` };
  const other = colorWord(s.scale === "inner" ? "outer" : "inner");
  return tagQ([{ visual: <DotsStill s={s} dots={dots} />, difficulty, step, followUp: o.follow ? degStep(`What do the ${other} numbers show at dot ${right}? ☐`, 180 - m, `${180 - m}.`, "") : undefined }], { n: m, m: 0, answers: o.follow ? [180 - m] : [] });
};

/**
 * Q6 [pickDot, Mia]: Mia drew to a dot. Do you agree? (about half each). Round 1, C1-07: right →
 * the other color's number at her dot; wrong → the angle her dot makes (as Practice does).
 */
export const miaQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const s = setupFor(target(Math.random() < 0.5));
  const { dots, right } = dotsFor(s);
  const want = s.scale === "inner" ? s.m : 180 - s.m;
  const isRight = claimRight();
  const trap = dots.find((d) => d.local === 180 - want)?.label;
  const x = isRight ? right : (trap ?? pickOne(dots.map((d) => d.label).filter((l) => l !== right)));
  const xd = dots.find((d) => d.label === x)!;
  const drawn = s.scale === "inner" ? xd.local : 180 - xd.local;
  const oc = colorWord(s.scale === "inner" ? "outer" : "inner");
  const followUp = isRight ? degStep(`What do the ${oc} numbers show at dot ${x}? ☐`, 180 - s.m, `${180 - s.m}. That is not the angle.`, "") : degStep(`Dot ${x} makes an angle with the black ray. How many degrees is it? ☐°`, drawn, `${drawn}°.`);
  return tagQ(
    [
      {
        visual: <DotsStill s={s} dots={dots} />,
        difficulty,
        step: { kind: "choice", prompt: `${MIA} wants ${aN(s.m)} ${s.m}° angle. She draws her ray to dot ${x}. Do you agree with ${MIA}?`, choices: ["Yes", "No"], correct: isRight ? 0 : 1, hint: "", explain: isRight ? `Yes. Dot ${x} is at ${s.m}.` : `No. Dot ${right} is at ${s.m}.` },
        followUp,
      },
    ],
    { n: s.m, m: 0, answers: [isRight ? 180 - s.m : drawn] }
  );
};

/**
 * Q7/Q8 [benchmark, words]: right and straight angle facts (round 1, C1-08 / C1-11: changing numbers).
 * Set 0: how many right angles make 180° / 270° / 360°. Set 1: "Is a k° angle a right angle?"
 * (Yes about half the time), then how many make a straight angle, or how far k° is from 90°.
 */
export const benchWordsQ = (set: 0 | 1, difficulty: D = "easy") => (): TestQuestion[] => {
  if (set === 0) {
    const t = pickOne([180, 270, 360]);
    return tagQ([{ visual: null, difficulty, step: numStep(`How many right angles make ${t}°?`, t / 90, `${Array(t / 90).fill(90).join(" + ")} = ${t}.`) }], { answers: [t / 90] });
  }
  const yes = claimRight();
  let k = 90;
  if (!yes)
    do k = randInt(12, 24) * 5;
    while (k === 90);
  const step: ChoiceStep = { kind: "choice", prompt: `Is ${aN(k)} ${k}° angle a right angle?`, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain: yes ? "Yes. A right angle is 90°." : `No. A right angle is 90°, not ${k}°.` };
  // Round 2, E2-41: no "these" (there is no picture).
  const followUp = yes ? numStep("How many right angles make a straight angle?", 2, "90 + 90 = 180.") : degStep(`How far is ${k}° from 90°? ☐°`, Math.abs(k - 90), `${Math.max(k, 90)} − ${Math.min(k, 90)} = ${Math.abs(k - 90)}.`);
  return tagQ([{ visual: null, difficulty, step, followUp }], { answers: [yes ? 2 : Math.abs(k - 90)] });
};

/** Q9 [benchmark words / exact step 2]: how many more degrees make a straight angle? */
export const toStraightQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const m = target(false);
  return tagQ([{ visual: null, difficulty, step: degStep(`An angle is ${m}°. How many more degrees would make a straight angle? ☐°`, 180 - m, `180 − ${m} = ${180 - m}.`) }], { answers: [180 - m] });
};

export const drawAnAngleTest: Unit["test"] = {
  // C1-10: tagged; distinctQ redraws a repeat or an answer printed elsewhere.
  questions: distinctQ([drawExactQ("inner", true, "easy"), drawExactQ("outer", false), drawSlantedQ(), pickDotQ({ obtuse: false }), pickDotQ({ obtuse: true, follow: true }), miaQ(), benchWordsQ(0), benchWordsQ(1), toStraightQ(), pickDotQ({ slant: true }, "hard")]),
  passScore: 9,
};
