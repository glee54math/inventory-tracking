import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { many } from "../../../shared/anim/FractionKit";
import { lineFrames, makeMarksFrames } from "../diagrams/scenes2";
import { MakeMarks, TapMark } from "../../../shared/anim/FractionTools";
import { typedFrac, yesNo } from "./WhatAFractionIsTest";
import { distinctTest } from "./testKit";

// ---------- Unit 2 Test: Fractions on a Number Line (3.NF.2a/b) ----------
// Rebuilt 2026-12-05: typed stacked fractions; "how many spaces from 0"
// (never "tick number"); Yes / No "more than 1?" right half the time.
// Imports Unit 1's Test helpers (a Test file, not a unit file).
// Round 1 (2026-12-05): a "place the fraction" question (C1-03) in place of the
// 2nd "name the point"; no repeats in a sitting (C1-07).

/** Name the point (0 < n < d; n = 1 for the first point). */
export const namePointQuestion = (unit = false): TestQuestion[] => {
  const d = pick(unit ? [2, 3, 4, 6, 8] : [3, 4, 6, 8]);
  const n = unit ? 1 : 2 + Math.floor(Math.random() * (d - 2));
  const f = lineFrames(d, 1, n, { dotShown: true });
  return [{ visual: still(f.frames, f.at.ask, `A number line from 0 to 1 in ${many(d)}, with a point`), difficulty: unit ? "easy" : "medium", step: typedFrac(n, d, "What fraction is at the point?") }];
};

/** No picture: how many equal spaces from 0 to 1. */
export const spacesWordsQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  return [{ visual: null, difficulty: "easy", step: { kind: "number", prompt: `Mia cuts a number line from 0 to 1 into ${many(d)}. How many equal spaces are there from 0 to 1?`, hint: "", explain: `${d} spaces.`, answer: d } }];
};

/** How many hops from 0 to the point. */
export const hopsQuestion = (): TestQuestion[] => {
  const d = pick([4, 6, 8]);
  const n = 2 + Math.floor(Math.random() * (d - 2));
  const f = lineFrames(d, 1, n, { dotShown: true });
  return [{ visual: still(f.frames, f.at.ask, "A number line from 0 to 1, with a point"), difficulty: "medium", step: { kind: "number", prompt: "How many equal spaces from 0 to the point?", hint: "", explain: `${n} spaces.`, answer: n } }];
};

/** A line from 0 to 2: name a point past 1. */
export const pastOneQuestion = (): TestQuestion[] => {
  const d = pick([2, 3, 4]);
  const n = d + 1 + Math.floor(Math.random() * (d - 1));
  const f = lineFrames(d, 2, n, { dotShown: true });
  return [{ visual: still(f.frames, f.at.ask, "A number line from 0 to 2, with a point"), difficulty: "hard", step: typedFrac(n, d, "What fraction is at the point?") }];
};

/** "Is it more than 1?" `yes` decides the answer. */
export const moreThanOneQuestion = (yes: boolean): TestQuestion[] => {
  const d = pick([3, 4, 6]);
  const n = yes ? d + 1 + Math.floor(Math.random() * (d - 1)) : 1 + Math.floor(Math.random() * (d - 1));
  const f = lineFrames(d, 2, n, { dotShown: true });
  return [
    {
      visual: still(f.frames, f.at.ask, "A number line from 0 to 2, with a point"),
      difficulty: "medium",
      step: yesNo(yes, `The point is at ${n}/${d}. Is it more than 1?`, yes ? "Yes. It is past 1." : "No. It is before 1."),
      // Mr. Lee 2026-12-05 (rule page Q4): a follow-up that asks the fact deciding it, the same for Yes and No.
      followUp: { kind: "number", prompt: `How many ${many(d)} make 1?`, hint: "", explain: `${d} ${many(d)} make 1.`, answer: d },
    },
  ];
};

/** How many marks between 0 and 1 (a line already cut). */
export const marksBetweenQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  const f = makeMarksFrames(d);
  return [{ visual: still(f.frames, f.at.cut, "A number line from 0 to 1, cut into equal spaces"), difficulty: "hard", step: { kind: "number", prompt: "How many marks are between 0 and 1? Do not count 0 and 1.", hint: "", explain: `${d - 1} marks.`, answer: d - 1 } }];
};

/** Make the marks (graded on Done). */
export const makeMarksQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: {
        kind: "custom",
        prompt: `Make ${many(d)} from 0 to 1.`,
        hint: "",
        explain: `${d} equal spaces.`,
        resultText: `${d} spaces`,
        grade: (inputs) => Number(inputs[0]) === d,
        inputText: (inputs) => `${inputs[0] ?? 1} ${(inputs[0] ?? "1") === "1" ? "space" : "spaces"}`,
        render: (onDone) => <MakeMarks plain label="Done" onCheck={(s) => onDone([String(s)])} />,
      },
    },
  ];
};

/** Place a fraction: tap its mark on a line already cut (graded on Done; round 1 C1-03). */
export const placeQuestion = (): TestQuestion[] => {
  const d = pick([3, 4, 6, 8]);
  const n = 1 + Math.floor(Math.random() * (d - 1));
  return [
    {
      visual: null,
      difficulty: "medium",
      step: {
        kind: "custom",
        prompt: `Put ${n}/${d} on the line. Tap its mark.`,
        hint: "",
        explain: `${n}/${d} is ${n === 1 ? "1 space" : `${n} spaces`} from 0.`,
        resultText: `${n}/${d}`,
        grade: (inputs) => Number(inputs[0]) === n,
        inputText: (inputs) => (inputs[0] ? `the mark ${inputs[0]} ${inputs[0] === "1" ? "space" : "spaces"} from 0` : "no mark"),
        render: (onDone, _wrong, _edit, prev) => <TapMark d={d} plain label="Done" start={prev?.[0] ? Number(prev[0]) : undefined} onCheck={(k) => onDone([String(k)])} />,
      },
    },
  ];
};

export const fractionsOnANumberLineTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => namePointQuestion(true),
      () => spacesWordsQuestion(),
      () => namePointQuestion(),
      () => hopsQuestion(),
      () => placeQuestion(),
      () => makeMarksQuestion(),
      () => marksBetweenQuestion(),
      () => pastOneQuestion(),
      (s) => moreThanOneQuestion(s.yes(0)),
      (s) => moreThanOneQuestion(s.yes(1)),
    ],
    2
  ),
  passScore: 9,
};
