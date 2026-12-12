import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { pick, shuffle } from "../../../shared/lib/math";
import { CHECKER, NAMES, claimRight, distinctQ, specTestStep, tagQ } from "../mcKit";
import { drawAbout, drawBoxes, drawMultFirst, drawShareFirst, drawTakeShare, drawThree, ten } from "../mcLogic";
import { aboutStory, addFirstStory, boxStory, multFirstStory, threeStory } from "../msStories";

// ---------- end-of-unit test: Multistep Word Problems ----------
// 10 questions. No pictures, no colors, no hints. Written-steps questions show
// only the Equation and Answer lines (9A).

const n = (prompt: string, answer: number, explain: string) => ({ kind: "number" as const, prompt, answer, hint: "", explain });

/** 1, 2 and 10. × or ÷ first: the Equation and Answer lines. */
const linesQ = (o: { minus?: boolean; share?: boolean }, d: TestQuestion["difficulty"]) => (): TestQuestion[] => {
  const minus = o.minus ?? Math.random() < 0.5;
  let st;
  if (o.share) {
    const { T, k, c } = drawShareFirst(minus);
    st = multFirstStory({ kind: "share", T, k, c, minus, who: pick(NAMES) });
  } else {
    const { k, e, c } = drawMultFirst(minus);
    st = multFirstStory({ kind: "groups", k, e, c, minus, who: pick(NAMES) });
  }
  const specs = [st.lines[0], st.lines[st.lines.length - 1]];
  const ans = st.lines[st.lines.length - 1].toks[2] as number;
  return tagQ([{ visual: null, difficulty: d, step: specTestStep(specs, "t", `${st.text} Write the equation. Then write the answer.`, st.wrap) }], { answers: [ans] });
};
export const multLinesQ = linesQ({ minus: false }, "medium");
export const shareLinesQ = linesQ({ share: true }, "hard");
export const multMinusLinesQ = linesQ({ minus: true }, "medium");

/** 3 and 4. + or − first: the answer. */
export const boxesQ = (): TestQuestion[] => {
  const { k, a, b } = drawBoxes();
  const st = addFirstStory({ kind: "boxes", k, a, b, who: pick(NAMES) });
  const text = st.text.replace(" Call it n.", "");
  return tagQ([{ visual: null, difficulty: "medium", step: n(text, k * (a + b), st.wrap) }], { answers: [k * (a + b)] });
};
export const takeShareQ = (): TestQuestion[] => {
  const { T, c, k } = drawTakeShare();
  const st = addFirstStory({ kind: "takeShare", T, c, k, who: pick(NAMES) });
  const one = (T - c) / k;
  return tagQ([{ visual: null, difficulty: "medium", step: n(st.text.replace(" Call it s.", ""), one, st.wrap) }], { answers: [one] });
};

/** 5. Three steps. */
export const threeQ = (): TestQuestion[] => {
  const d = drawThree();
  const st = threeStory({ ...d, who: pick(NAMES) });
  const sum = d.k1 * d.e1 + d.k2 * d.e2;
  return tagQ([{ visual: null, difficulty: "hard", step: n(st.text.replace(" Call it n.", ""), sum, st.wrap) }], { answers: [sum] });
};

/**
 * 6 and 7. About right (right half the time in a sitting). Round 2, C2-03 +
 * E2-37: the estimate first, as in Practice, with no expression printed
 * ("Do not round the 4.", never "Keep the 4."); then the Yes / No. Round 3:
 * no "First, estimate." (E3-55); "Is $107 about right?" on the money story (E3-54).
 */
export const aboutQ = (): TestQuestion[] => {
  const right = claimRight();
  const d = drawAbout(right);
  const st = aboutStory(d, pick(NAMES));
  return tagQ(
    [
      {
        visual: null,
        difficulty: "hard",
        // Round 1, E1-03: name the numbers to round (never the 1-digit count).
        step: n(`${st.text} ${CHECKER.u3} says ${st.claimWords(d.claim)} Round ${d.e} and ${d.c} to the nearest ten. Do not round the ${d.k}. What is your estimate?`, d.est, `${d.k} × ${ten(d.e)} ${d.op} ${ten(d.c)} = ${d.est}.`),
        followUp: { kind: "choice", prompt: `Is ${st.amt(d.claim)} about right?`, choices: ["Yes", "No"], correct: right ? 0 : 1, hint: "", explain: right ? `Yes. ${d.claim} is close to ${d.est}.` : `No. ${d.claim} is far from ${d.est}.` },
      },
    ],
    { answers: [d.est] }
  );
};

/**
 * 9. Share first, the answer box only. Round 2, C2-12: Q9 is no longer a second
 * three-step story (the same generator as Q5).
 */
export const shareAnswerQ = (): TestQuestion[] => {
  const minus = Math.random() < 0.5;
  const { T, k, c } = drawShareFirst(minus);
  const st = multFirstStory({ kind: "share", T, k, c, minus, who: pick(NAMES) });
  const ans = st.lines[st.lines.length - 1].toks[2] as number;
  return tagQ([{ visual: null, difficulty: "hard", step: n(st.text.replace(" Call it n.", ""), ans, st.wrap.replace(/ n = \d+\.$/, "")) }], { answers: [ans] });
};

/** 8. Which equation, then the letter. */
export const whichEqQ = (): TestQuestion[] => {
  const minus = Math.random() < 0.5;
  const { k, e, c } = drawMultFirst(minus);
  const st = multFirstStory({ kind: "groups", k, e, c, minus, who: pick(NAMES) });
  const L = st.letter;
  const op = minus ? "−" : "+";
  const right = `${k} × ${e} ${op} ${c} = ${L}`;
  const all = shuffle([right, `${k} + ${e} ${op} ${c} = ${L}`, `${k} × ${e} ${minus ? "+" : "−"} ${c} = ${L}`]);
  const ans = minus ? k * e - c : k * e + c;
  return tagQ(
    [
      {
        visual: null,
        difficulty: "medium",
        step: { kind: "choice", prompt: `${st.text} Which equation fits?`, choices: all, correct: all.indexOf(right), hint: "", explain: `${right}.` },
        followUp: n(`${L} = ☐`, ans, st.wrap),
      },
    ],
    { answers: [ans] }
  );
};

/** A boxes story (any way). Round 1, C1-14: no longer in the Unit Test (Q3 asks a boxes story); Q9 is a second three-step story. */
export const compareQ = (): TestQuestion[] => {
  const { k, a, b } = drawBoxes();
  const st = boxStory({ k, a, b, who: pick(NAMES) });
  return tagQ([{ visual: null, difficulty: "medium", step: n(st.text, k * (a + b), `${k} × ${a + b} = ${k * (a + b)}. Or ${k * a} + ${k * b} = ${k * (a + b)}.`) }], { answers: [k * (a + b)] });
};

export const multistepTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([multLinesQ, shareLinesQ, boxesQ, takeShareQ, threeQ, aboutQ, aboutQ, whichEqQ, shareAnswerQ, multMinusLinesQ]),
  passScore: 9,
};
