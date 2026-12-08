import { pick, randInt, shuffle } from "../../../shared/lib/math";
import type { Step, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { drawArray, drawEqual, yesNoSlots } from "../mfLogic";
import { NAMES, distinctQ } from "../mfKit";

// ---------- end-of-unit test: Word Problems (rebuilt 2026-12-06) ----------
// 10 word problems over every Practice bucket, words only (no picture, no
// colored words, no Key Idea). "Add or multiply?" asks the operation and then
// the answer (both parts must be right). No prompt twice (distinctQ).
// Imports no unit file. The story things live here so Practice and the Test match.
// Round 1 (2026-12-06): no keyword decides "Add or multiply?" (C1-10, lead's
// call): each side has stories with "more", with "each" and with neither, and
// the two Test slots are Add once and Multiply once in random order; the
// reversed order is a choice (C1-07); lengths ask "How many feet long are they
// in all?" (C1-12, E1-24).

// `prep`: the container's own preposition (round 2, E2-30: cookies go on a plate), used in every template and hint.
export const GROUP_THINGS = [
  { box: "bag", boxes: "bags", things: "marbles", prep: "in" },
  { box: "box", boxes: "boxes", things: "crayons", prep: "in" },
  { box: "plate", boxes: "plates", things: "cookies", prep: "on" },
  { box: "vase", boxes: "vases", things: "flowers", prep: "in" },
  { box: "jar", boxes: "jars", things: "buttons", prep: "in" },
  { box: "pack", boxes: "packs", things: "cards", prep: "in" },
];
export const ROW_THINGS = [
  { verb: "plants", things: "beans" },
  { verb: "sets up", things: "chairs" },
  { verb: "lines up", things: "cars" },
  { verb: "bakes", things: "muffins" },
];
export const LONG_THINGS = [
  { one: "ribbon", many: "ribbons", unit: "feet" },
  { one: "rope", many: "ropes", unit: "feet" },
  { one: "pencil", many: "pencils", unit: "inches" },
  { one: "board", many: "boards", unit: "feet" },
];

const n = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });
const ch = (prompt: string, right: string, wrong: string[], explain: string): Step => {
  const all = shuffle([right, ...wrong.filter((w, i, a) => w !== right && a.indexOf(w) === i)]);
  return { kind: "choice", prompt, choices: all, correct: all.indexOf(right), hint: "", explain };
};
const q = (difficulty: TestQuestion["difficulty"], step: Step, followUp?: Step): TestQuestion[] => [{ visual: null, difficulty, step, followUp }];

/** groupsStory, easy. */
export const groupsStoryQuestion = (): TestQuestion[] => {
  const [G, N] = drawEqual();
  const t = pick(GROUP_THINGS);
  return q("easy", n(`${pick(NAMES)} has ${G} ${t.boxes}. There are ${N} ${t.things} ${t.prep} each ${t.box}. How many ${t.things} in all?`, G * N, `${G} × ${N} = ${G * N}.`));
};

/** groupsStory, medium: which one fits. */
export const groupsPickQuestion = (): TestQuestion[] => {
  const [G, N] = drawEqual();
  const t = pick(GROUP_THINGS);
  return q("medium", ch(`${pick(NAMES)} has ${G} ${t.boxes} with ${N} ${t.things} ${t.prep} each. Which one fits?`, `${G} × ${N}`, [`${G} + ${N}`, `${N} × ${G}`], `${G} groups of ${N}: ${G} × ${N}.`));
};

/** arrayStory, medium. */
export const arrayStoryQuestion = (): TestQuestion[] => {
  const [R, C] = drawArray();
  const t = pick(ROW_THINGS);
  return q("medium", n(`${pick(NAMES)} ${t.verb} ${R} rows of ${t.things}. There are ${C} in each row. How many ${t.things} in all?`, R * C, `${R} × ${C} = ${R * C}.`));
};

/** arrayStory, hard: the row size comes first. */
export const rowSizeFirstQuestion = (): TestQuestion[] => {
  const [R, C] = drawArray();
  const t = pick(ROW_THINGS);
  return q("hard", n(`${pick(NAMES)} ${t.verb} ${t.things} in rows of ${C}. There are ${R} rows. How many ${t.things}?`, R * C, `${R} rows of ${C}: ${R} × ${C} = ${R * C}.`));
};

/** measureStory, medium: the length. */
export const measureQuestion = (): TestQuestion[] => {
  const [G, L] = drawEqual();
  const t = pick(LONG_THINGS);
  return q("medium", n(`Each ${t.one} is ${L} ${t.unit} long. ${pick(NAMES)} lays ${G} ${t.many} end to end. How many ${t.unit} long are they in all?`, G * L, `${G} × ${L} = ${G * L} ${t.unit}.`));
};

/** measureStory, hard: the unit. */
export const measureUnitQuestion = (): TestQuestion[] => {
  const [G, L] = drawEqual();
  const t = pick(LONG_THINGS);
  const T = G * L;
  return q("hard", ch(`Each ${t.one} is ${L} ${t.unit} long. ${pick(NAMES)} lays ${G} ${t.many} end to end. Skip count by ${L}s. What do you get?`, `${T} ${t.unit}`, [`${T} ${t.many}`, `${G + L} ${t.unit}`], `${G} × ${L} = ${T}. ${T} ${t.unit}.`));
};

/**
 * An "Add or multiply?" story (round 1, C1-10): no keyword decides it. Each
 * side has a "more" story, an "each" story and one with neither. Practice and
 * the Test draw from here. `kind` "more" / "each" / "plain".
 */
export interface AddMultStory {
  mult: boolean;
  /** Multiply: G groups of N. Add: a and b. */
  x: number;
  y: number;
  total: number;
  story: string;
  ask: string;
  kind: "more" | "each" | "plain";
  who: string;
  things: string;
  box: string;
  boxes: string;
  prep: string;
}
export function addMultStory(mult: boolean): AddMultStory {
  const [who, who2] = shuffle(NAMES).slice(0, 2);
  const t = pick(GROUP_THINGS);
  const kind = pick(["more", "each", "plain"] as const);
  const base = { mult, who, kind, things: t.things, box: t.box, boxes: t.boxes, prep: t.prep };
  if (mult) {
    const [G, N] = drawEqual({ notEach: [10] });
    const story =
      kind === "each"
        ? `${who} has ${G} ${t.boxes}. Each ${t.box} has ${N} ${t.things}.`
        : kind === "plain"
          ? `${who} has ${G} ${t.boxes} with ${N} ${t.things} ${t.prep} every ${t.box}.`
          : `${who} gets ${G} more ${t.boxes}. Every new ${t.box} holds ${N} ${t.things}.`;
    const ask = kind === "more" ? `How many ${t.things} are ${t.prep} the new ${t.boxes}?` : `How many ${t.things} does ${who} have?`;
    return { ...base, x: G, y: N, total: G * N, story, ask };
  }
  const a = randInt(3, 9);
  let b = randInt(2, 9);
  if (b === a) b = a === 9 ? 8 : a + 1;
  const story =
    kind === "more"
      ? `${who} has ${a} ${t.things}. ${who} gets ${b} more.`
      : kind === "plain"
        ? // Round 2 (C2-10): a number of containers is not always Multiply ("Ana has 2 boxes. One has 4…").
          Math.random() < 0.5
          ? `${who} has 2 ${t.boxes}. One has ${a} ${t.things}. The other has ${b}.`
          : `${who} has ${a} ${t.things} ${t.prep} one ${t.box} and ${b} ${t.prep} another ${t.box}.`
        : `${who} and ${who2} each bring ${t.things}. ${who} brings ${a}. ${who2} brings ${b}.`;
  const ask = kind === "more" ? `How many ${t.things} does ${who} have now?` : `How many ${t.things} in all?`;
  return { ...base, x: a, y: b, total: a + b, story, ask };
}

const amSlot = yesNoSlots(2);
const addOrMult = (i: number) => (): TestQuestion[] => {
  const st = addMultStory(amSlot(i));
  return st.mult
    ? q("medium", ch(`${st.story} Add or multiply?`, "Multiply", ["Add"], `Equal groups: multiply. ${st.x} × ${st.y}.`), n(st.ask, st.total, `${st.x} × ${st.y} = ${st.total}.`))
    : q("medium", ch(`${st.story} Add or multiply?`, "Add", ["Multiply"], `Two groups that are not the same size. Add: ${st.x} + ${st.y}.`), n(st.ask, st.total, `${st.x} + ${st.y} = ${st.total}.`));
};
/** addOrMultiply, medium: two slots, Add in one and Multiply in the other, in random order (C1-10). Slot 0 is asked first. */
export const addStoryQuestion = addOrMult(0);
export const multStoryQuestion = addOrMult(1);

/** sizeFirst, hard. */
export const sizeFirstQuestion = (): TestQuestion[] => {
  const [G, N] = drawEqual();
  const t = pick(GROUP_THINGS);
  const who = pick(NAMES);
  return q("hard", n(`Each ${t.box} holds ${N} ${t.things}. ${who} has ${G} ${t.boxes}. How many ${t.things}?`, G * N, `${G} groups of ${N}: ${G} × ${N} = ${G * N}.`));
};

/** timesAsMany, hard. */
export const timesAsManyQuestion = (): TestQuestion[] => {
  let k = 0;
  let s = 0;
  do {
    [k, s] = drawEqual({ maxTotal: 40 });
  } while (k > 5);
  const [p1, p2] = shuffle(NAMES).slice(0, 2);
  const thing = pick(["stickers", "cards", "stamps", "beads"]);
  return q("hard", n(`${p1} has ${s} ${thing}. ${p2} has ${k} times as many. How many ${thing} does ${p2} have?`, k * s, `${k} groups of ${s}: ${k} × ${s} = ${k * s}.`));
};

export const multiplicationWordProblemsTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([groupsStoryQuestion, addStoryQuestion, arrayStoryQuestion, measureQuestion, groupsPickQuestion, multStoryQuestion, sizeFirstQuestion, measureUnitQuestion, rowSizeFirstQuestion, timesAsManyQuestion]),
  passScore: 9,
};
