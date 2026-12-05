import { pick, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still, yesNoSlots } from "../diagrams/ses";
import { SHARE_NAME, compareFrames, makeTwoWays, makeWhole, sharesFrames, twoWaysFrames, type Whole } from "../diagrams/scenes3";

// ---------- Unit 3 Test: Equal Shares ----------
// Self-contained (never imports the unit file). Plain words (no colors in the
// question words; a picture's shares keep their fill so they can be seen).

const ONE_OF = ["a half", "a third", "a fourth"];
const thingOf = (wh: Whole) => (wh.cut === "circle" ? "circle" : (wh.h ?? wh.w) === wh.w ? "square" : "rectangle");
const cap = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

/** How many equal shares. */
export const countSharesQuestion = (): TestQuestion[] => {
  const n = pick([3, 4]);
  const wh = makeWhole(n, "circle", true);
  const f = sharesFrames(wh, { W: 260, H: 200 });
  return [{ visual: still(f.frames, f.at.ask, "A circle cut into equal shares"), difficulty: "easy", step: { kind: "number", prompt: "How many equal shares?", hint: "", explain: `${n} equal shares.`, answer: n } }];
};

/** Name one share. */
export const nameShareQuestion = (shape: "circle" | "rect"): TestQuestion[] => {
  const n = pick([2, 3, 4]);
  const wh = makeWhole(n, shape, true);
  const f = sharesFrames(wh, { W: 260, H: 200 });
  const one = SHARE_NAME[n].one;
  return [
    {
      visual: still(f.frames, f.at.ask, `A ${thingOf(wh)} cut into equal shares`),
      difficulty: "medium",
      step: choice({ prompt: "What is each share?", hint: "", explain: `${n} equal shares: each is ${one}.` }, one, ONE_OF.filter((o) => o !== one)),
    },
  ];
};

/** "Are they …?" Equal or not. `yes` decides the answer. */
export const equalOrNotQuestion = (yes: boolean): TestQuestion[] => {
  const n = pick([2, 3, 4]);
  const wh = makeWhole(n, Math.random() < 0.4 ? "circle" : "rect", yes);
  const f = sharesFrames(wh, { W: 260, H: 200, word: "parts" });
  const many = SHARE_NAME[n].many;
  return [
    {
      visual: still(f.frames, f.at.ask, `A ${thingOf(wh)} cut into ${n} parts`),
      difficulty: yes ? "medium" : "hard",
      step: choice({ prompt: `Are they ${many}?`, hint: "", explain: yes ? `Yes. ${n} equal shares.` : "No. The parts are not the same size." }, yes ? "Yes" : "No", [yes ? "No" : "Yes"]),
    },
  ];
};

/** No picture: how many of a share make the whole circle (round 1, SHE1-22: "a whole" was heard as "a hole"). */
export const makeWholeQuestion = (): TestQuestion[] => {
  const n = pick([2, 3, 4]);
  const many = SHARE_NAME[n].many;
  return [{ visual: null, difficulty: "easy", step: { kind: "number", prompt: `How many ${many} make the whole circle?`, hint: "", explain: `${n} ${many} make the whole circle.`, answer: n } }];
};

/** Two share sizes, and whether the question asks the bigger or (round 1, SHC1-10) the smaller one. */
function comparePair() {
  const [a, b] = shuffle([2, 3, 4]).slice(0, 2);
  const smaller = Math.random() < 0.5;
  const right = smaller ? Math.max(a, b) : Math.min(a, b);
  const other = smaller ? Math.min(a, b) : Math.max(a, b);
  return { a, b, word: smaller ? "smaller" : "bigger", right: SHARE_NAME[right].one, other: SHARE_NAME[other].one };
}

/** No picture: which share is bigger (or smaller). */
export const compareWordsQuestion = (): TestQuestion[] => {
  const c = comparePair();
  const thing = pick(["pizza", "pie", "cake"]);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        { prompt: `Two ${thing}s are the same size. Which is ${c.word}: ${SHARE_NAME[c.a].one} or ${SHARE_NAME[c.b].one}?`, hint: "", explain: `${cap(c.right)}. More shares make smaller shares.` },
        c.right,
        [c.other]
      ),
    },
  ];
};

/** With a picture: which share is bigger (or smaller). */
export const comparePictureQuestion = (): TestQuestion[] => {
  const c = comparePair();
  const f = compareFrames(c.a, c.b, Math.random() < 0.5 ? "circle" : "rectangle");
  return [
    {
      visual: still(f.frames, f.at.ask, `Two wholes, the same size, in ${SHARE_NAME[c.a].many} and ${SHARE_NAME[c.b].many}`),
      difficulty: "medium",
      step: choice({ prompt: `Which is ${c.word}: ${SHARE_NAME[c.a].one} or ${SHARE_NAME[c.b].one}?`, hint: "", explain: `${cap(c.right)} is ${c.word}.` }, c.right, [c.other]),
    },
  ];
};

/** Two same squares cut two ways: both halves (fourths)? `yes` decides the answer. */
export const twoWaysQuestion = (yes: boolean): TestQuestion[] => {
  const n = pick([2, 4] as const);
  const [L, R] = makeTwoWays(n, yes);
  const f = twoWaysFrames(L, R);
  const many = SHARE_NAME[n].many;
  return [
    {
      visual: still(f.frames, f.at.ask, "Two squares, the same size, cut two ways"),
      difficulty: "hard",
      step: choice({ prompt: `Are both squares cut into ${many}?`, hint: "", explain: yes ? `Yes. Equal shares can have different shapes.` : "No. One square's parts are not the same size." }, yes ? "Yes" : "No", [yes ? "No" : "Yes"]),
    },
  ];
};

// Which slot of each Yes / No pair is Yes is drawn again each sitting (round 1, SHC1-22).
const ynEqual = yesNoSlots(2);
const ynTwo = yesNoSlots(2);

export const equalSharesTest: Unit["test"] = {
  questions: [
    () => countSharesQuestion(),
    () => nameShareQuestion("rect"),
    () => nameShareQuestion("circle"),
    () => equalOrNotQuestion(ynEqual(0)),
    () => equalOrNotQuestion(ynEqual(1)),
    () => makeWholeQuestion(),
    () => compareWordsQuestion(),
    () => comparePictureQuestion(),
    () => twoWaysQuestion(ynTwo(0)),
    () => twoWaysQuestion(ynTwo(1)),
  ],
  passScore: 9,
};
