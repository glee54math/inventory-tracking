import type { ChoiceStep, NumberStep, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { CLOCK_NUM, PairStill, TurnStill } from "../diagrams/u1Scenes";
import { rayLengthPair, type RayLengthKind } from "../lib/angleFacts";
import { aN, claimRight, distinctQ, pickOne, randInt, shuffled, tagQ } from "../apKit";

// Unit 1 Test: Angles Are Turns (rebuilt 2026-12-17). Self-contained: never imports
// AnglesAreTurns.tsx (that file imports this one). No hints shown on a Test; no colored
// words; Key Idea hidden by the shell. Every kind here is practiced (bucket in brackets).

type D = TestQuestion["difficulty"];
const degStep = (prompt: string, answer: number, explain: string): NumberStep => ({ kind: "number", prompt, answer, suffix: "°", hint: "", explain });
const numStep = (prompt: string, answer: number, explain: string): NumberStep => ({ kind: "number", prompt, answer, hint: "", explain });
const pickStep = (prompt: string, right: string, wrong: string[], explain: string): ChoiceStep => {
  const choices = shuffled([right, ...wrong]);
  return { kind: "choice", prompt, choices, correct: choices.indexOf(right), hint: "", explain };
};
const TURN = ["", "a quarter turn", "a half turn", "a three-quarter turn", "a full turn"];
const FRACS = ["1/4", "1/2", "3/4", "a full turn"];

/** Q1 [turns]: the picture of a benchmark turn: what part? then how many degrees. */
export const turnFractionQ = (difficulty: D = "easy") => (): TestQuestion[] => {
  const q = randInt(1, 3);
  const b = pickOne([0, 30, 90, 180, 270, 330]);
  return tagQ(
    [
      {
        visual: <TurnStill b={b} m={90 * q} />,
        difficulty,
        step: pickStep("What part of a full turn is this?", FRACS[q - 1], FRACS.filter((_, i) => i !== q - 1), `It is ${TURN[q]}.`),
        followUp: degStep("How many degrees is it? ☐°", 90 * q, q === 1 ? "A quarter turn is 90°." : `${Array(q).fill(90).join(" + ")} = ${90 * q}.`),
      },
    ],
    { n: q, m: 90, answers: [90 * q] }
  );
};

/** Q2 [turns, words]: degrees of a benchmark turn, words only. */
export const turnDegreesQ = (difficulty: D = "easy") => (): TestQuestion[] => {
  // C1-11: each turn a third of the time.
  const q = pickOne([1, 2, 3]);
  const why = q === 1 ? "A quarter turn is 90°." : `${q} quarter turns: ${90 * q}°.`;
  if (coin2()) {
    const s0 = randInt(0, 3);
    return tagQ([{ visual: null, difficulty, step: degStep(`The minute hand turns from ${CLOCK_NUM[s0]} to ${CLOCK_NUM[(s0 + q) % 4]}, the way a clock turns. How many degrees does it turn?`, 90 * q, why) }], { n: q, m: 90, answers: [90 * q] });
  }
  return tagQ([{ visual: null, difficulty, step: degStep(`How many degrees is ${TURN[q]}?`, 90 * q, why) }], { n: q, m: 90, answers: [90 * q] });
};
const coin2 = () => Math.random() < 0.5;

const RANGES = ["between 0° and 90°", "between 90° and 180°", "between 180° and 270°", "between 270° and 360°"];
const kOff = () => {
  let k = 0;
  do k = randInt(3, 15) * 5;
  while (k === 45);
  return k;
};

/** Q3 [between]: a picture of a turn between two benchmarks: which range? */
export const betweenPicQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const L = pickOne([0, 90, 180, 270]);
  const m = L + kOff();
  return tagQ([{ visual: <TurnStill b={0} m={m} />, difficulty, step: pickStep("Which is true about this angle?", RANGES[L / 90], RANGES.filter((_, i) => i !== L / 90), `It is ${RANGES[L / 90]}.`) }], { answers: [] });
};

/** Q4 [between, words]: k° more than a benchmark turn. */
export const betweenWordQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const L = pickOne([90, 180, 270]);
  const k = kOff();
  return tagQ([{ visual: null, difficulty, step: degStep(`The violet ray turns ${TURN[L / 90]} from the black ray. Then it turns ${k}° more. How many degrees is the angle? ☐°`, L + k, `${L} + ${k} = ${L + k}.`) }], { answers: [L + k] });
};

/** Q5 [rayLength]: which angle has more turn? then how far apart. Each answer about a third of the time. */
export const rayPairQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const kind = pickOne<RayLengthKind>(["trap", "same", "control"]);
  const p = rayLengthPair(kind);
  const A = { base: randInt(0, 7) * 15, m: p.A.m, len: p.A.len * 0.62 };
  const B = { base: randInt(8, 20) * 15, m: p.B.m, len: p.B.len * 0.62 };
  const ids = ["Angle A", "Angle B", "They are the same"];
  const right = p.bigger === "A" ? 0 : p.bigger === "B" ? 1 : 2;
  const step: ChoiceStep = { kind: "choice", prompt: "Which angle has more turn?", choices: ids, correct: right, hint: "", explain: right === 2 ? "The turns are the same." : `${ids[right]} has more turn.` };
  const diff = Math.abs(p.A.m - p.B.m);
  return tagQ([{ visual: <PairStill A={A} B={B} />, difficulty, step, followUp: degStep(`Angle A is ${p.A.m}°. Angle B is ${p.B.m}°. How many more degrees is the bigger angle? (Type 0 if they are the same.)`, diff, diff ? `${Math.max(p.A.m, p.B.m)} − ${Math.min(p.A.m, p.B.m)} = ${diff}.` : "They are the same: 0°.") }], { answers: [diff] });
};

/** Q6 [rayLength]: the rays get longer: the measure? (Distractor in mind: k × m.) */
export const rayGrowQ = (difficulty: D = "easy") => (): TestQuestion[] => {
  const m = randInt(5, 30) * 5;
  const k = pickOne([2, 3]);
  return tagQ([{ visual: null, difficulty, step: degStep(`An angle is ${m}°. Its rays get ${k} times as long. Now the angle is ☐°.`, m, `It is still ${m}°. Ray length does not change an angle.`) }], { answers: [m] });
};

/** Q7 [oneDegree, words]: how many k° angles fill a turn (k = 1 half the time). */
export const fillQ = (difficulty: D = "medium", oneDeg = false) => (): TestQuestion[] => {
  const k = oneDeg ? 1 : pickOne([5, 10, 15, 20, 30, 45, 60]);
  // C1-11: 1° angles fill a quarter, half, three-quarter or full turn.
  const t = oneDeg ? pickOne([90, 180, 270, 360]) : 90 % k === 0 && coin2() ? 90 : pickOne([180, 360]);
  return tagQ([{ visual: null, difficulty, step: numStep(`How many ${k}° angles fill ${TURN[t / 90]}?`, t / k, k === 1 ? `${t} one-degree angles fill ${TURN[t / 90]}.` : `${t} ÷ ${k} = ${t / k}.`) }], { answers: [t / k] });
};

/** Q9 [turns step 3 / between step 3]: how many more degrees make a full turn? */
export const toFullQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  // C1-10: no 90 / 180 / 270 (they print other questions' answers).
  const m = pickOne([200, 225, 250, 300, 315, 330]);
  return tagQ([{ visual: null, difficulty, step: degStep(`An angle is ${m}°. How many more degrees make a full turn?`, 360 - m, `360 − ${m} = ${360 - m}.`) }], { answers: [360 - m] });
};

/** Q10 [between step 3]: acute or obtuse (about half each), then how far from a right angle. */
export const kindQ = (difficulty: D = "medium") => (): TestQuestion[] => {
  const acute = claimRight();
  let m = 0;
  do m = acute ? randInt(15, 85) : randInt(95, 175);
  while (Math.abs(m - 90) < 5 || m === 45); // 45 would print its own answer
  return tagQ(
    [
      {
        visual: null,
        difficulty,
        step: { kind: "choice", prompt: `Is ${aN(m)} ${m}° angle acute or obtuse?`, choices: ["acute", "obtuse"], correct: acute ? 0 : 1, hint: "", explain: acute ? `${m}° is less than 90°.` : `${m}° is more than 90°.` },
        followUp: degStep(`How far is ${m}° from a right angle? ☐°`, Math.abs(m - 90), `A right angle is 90°. ${Math.max(m, 90)} − ${Math.min(m, 90)} = ${Math.abs(m - 90)}.`),
      },
    ],
    { answers: [Math.abs(m - 90)] }
  );
};

export const anglesAreTurnsTest: Unit["test"] = {
  // C1-10: no answer printed in another question (tags + distinctQ redraw).
  questions: distinctQ([turnFractionQ(), turnDegreesQ(), betweenPicQ(), betweenWordQ(), rayPairQ(), rayGrowQ(), fillQ("medium", true), fillQ("hard"), toFullQ(), kindQ()]),
  passScore: 9,
};
