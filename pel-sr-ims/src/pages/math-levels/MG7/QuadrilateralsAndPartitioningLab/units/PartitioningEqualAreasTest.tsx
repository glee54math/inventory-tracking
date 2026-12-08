import { pick } from "../../../shared/lib/math";
import type { RatioStep, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { equalMap, offByOneStair, partSizes, relabel, stairMap, stripsMap, widthsMap, wholeSize, type PartMap } from "../diagrams/qp";
import { plainPartsFrames } from "../diagrams/scenes3";
import { CutGrid, cutsOk, parseCuts } from "../diagrams/tools";
import { distinctTest, keyed, yesNoStep } from "./testKit";

// ---------- Unit 3 Test: Equal Areas and Unit Fractions (3.G.2) ----------
// Round 1: no bare "this whole" (E1-20); look-alike No on the same sizes as
// the Yes (C1-06, C1-07); paired slots on different sizes (C1-11c).
// Rebuilt 2026-12-06 (decisions 8, 9, 10; "Other calls" in
// decisions-2026-12-06.md): fractions typed top first in two stacked boxes;
// every Yes / No has a follow-up; Yes / No slots half and half each sitting;
// one cutting question graded on Done (the cut tool in a plain Test mode: no
// counts, no reasons); one work-back question with no picture (Practice has
// the same no-picture draws); no × or ÷. Self-contained (never imports the
// unit file). Plain words.

const typedFrac = (n: number, d: number, prompt: string): RatioStep => ({ kind: "ratio", prompt, hint: "", explain: `${n}/${d}.`, answer: [n, d], stacked: true, tones: "none" });

const mapKey = (m: PartMap, blue?: number) => `${m.map((r) => r.join("")).join("|")}:${blue ?? ""}`;

const ODD: PartMap[] = [
  [
    [0, -1, -1],
    [0, 1, -1],
    [0, 1, 1],
  ],
  [
    [0, 0, -1, -1],
    [1, 1, -1, -1],
    [2, 2, 3, 3],
  ],
  [
    [0, -1],
    [0, -1],
    [1, 1],
  ],
  // Round 1 (C1-10c): an L in 3 parts.
  [
    [0, -1, -1, -1],
    [0, -1, -1, -1],
    [1, 1, 2, 2],
  ],
  // Round 2 (C2-08): more wholes in 3, 4 and 6 parts, so 1/2 is not half of this slot.
  [
    [0, -1],
    [0, -1],
    [1, 1],
    [2, 2],
  ],
  [
    [0, -1, -1],
    [0, -1, -1],
    [1, 2, 3],
    [1, 2, 3],
  ],
  [
    [0, 0, -1, -1],
    [1, 1, -1, -1],
    [2, 2, 3, 3],
    [4, 4, 5, 5],
  ],
];

/**
 * Round 1 (C1-11c): two slots of the same kind never share sizes or a
 * blue count for the same number of parts. `tall`
 * undefined: any size; false: 1 or 2 rows; true: 3 or 4 rows.
 */
type Tall = boolean | undefined;
const fits = (rows: number, tall: Tall) => tall === undefined || (tall ? rows >= 3 : rows <= 2);

// The two same-area slots never share a size or a blue count: 2 × 3 and 2 × 4 (3, 4; one off: 2, 3, 4, 5) vs 4 × 4 and 4 × 6 (8, 12; one off: 7, 9, 11, 13).
const STAIRS: [number, number][] = [
  [2, 4],
  [2, 3],
  [4, 4],
  [4, 6],
];
function equalOne(tall?: Tall): PartMap {
  if (Math.random() < 0.25) {
    const m = stairMap(...pick(STAIRS.filter(([r]) => fits(r, tall))));
    if (m) return relabel(m);
  }
  const [rows, cols, n] = pick(
    (
      [
        [2, 4, 4],
        [2, 6, 3],
        [1, 6, 3],
        [3, 4, 4],
        [2, 3, 3],
        [2, 8, 4],
        [3, 6, 6],
        [2, 6, 6],
        [2, 4, 2],
        [3, 6, 3],
        [4, 4, 2],
        [4, 6, 3],
      ] as [number, number, number][]
    ).filter(([r]) => fits(r, tall))
  );
  return relabel(equalMap(rows, cols, n));
}
function unevenOne(tall?: Tall): PartMap {
  const [rows, widths] = pick(
    (
      [
        [2, [1, 1, 2]],
        [2, [1, 1, 1, 3]],
        [1, [2, 2, 4]],
        [2, [1, 2]],
        [2, [1, 1, 1, 2]],
        [3, [1, 2]],
        [3, [1, 1, 2]],
        [3, [1, 3]],
        [3, [2, 1, 1]],
        [3, [1, 1, 3]],
      ] as [number, number[]][]
    ).filter(([r]) => fits(r, tall))
  );
  return relabel(widthsMap(rows, widths));
}
/** What a whole is called (round 1, E1-20: never a bare "this whole"). */
const shapeWord = (m: PartMap) => (m.flat().some((v) => v < 0) ? "shape" : m.length === m[0].length ? "square" : "rectangle");
const pic = (m: PartMap, blue: number | undefined, label: string) => {
  const f = plainPartsFrames(m, blue);
  return still(f.frames, f.at.ask, label);
};

/** How many equal parts. */
export const countPartsQuestion = (): TestQuestion[] => {
  const m = equalOne();
  const n = partSizes(m).length;
  return keyed([{ visual: pic(m, undefined, "A whole of squares in equal parts"), difficulty: "easy", step: { kind: "number", prompt: `How many equal parts does this ${shapeWord(m)} have?`, hint: "", explain: `${n} equal parts.`, answer: n } }], `count:${mapKey(m)}`);
};

/** The blue part's fraction of the area (equal parts; a whole that may not be a rectangle). */
export const writeFracQuestion = (odd = false): TestQuestion[] => {
  const m = odd ? relabel(pick(ODD)) : equalOne();
  const n = partSizes(m).length;
  const blue = Math.floor(Math.random() * n);
  // Round 1 (C1-11c): the two slots ask about different wholes, and say so.
  const prompt = odd ? "This shape is not a rectangle. What fraction of its area is the blue part?" : "What fraction of the area is the blue part?";
  return keyed([{ visual: pic(m, blue, "A whole of squares in equal parts, 1 blue"), difficulty: odd ? "medium" : "easy", step: typedFrac(1, n, prompt) }], `frac:${mapKey(m, blue)}`);
};

/** Is the blue part 1 / n? (follow-up: how many blue squares). */
export const judgeQuestion = (yes: boolean, tall?: Tall): TestQuestion[] => {
  const m = yes ? equalOne(tall) : unevenOne(tall);
  const sizes = partSizes(m);
  const n = sizes.length;
  // Round 1 (C1-10c): any part can be blue, except (for a No) a fair-share one.
  const total = wholeSize(m);
  const blue = pick(sizes.map((z, k) => (yes || z * n !== total ? k : -1)).filter((k) => k >= 0));
  const word = shapeWord(m);
  return keyed(
    [
      {
        visual: pic(m, blue, "A whole of squares in parts, 1 blue"),
        difficulty: yes ? "medium" : "hard",
        step: yesNoStep(yes, `This ${word} has ${n} parts. Is the blue part 1/${n} of the ${word}?`, yes ? "Yes. The parts are equal." : "No. The parts do not have the same area."),
        followUp: { kind: "number", prompt: "How many squares are in the blue part?", hint: "", explain: `${sizes[blue]} squares.`, answer: sizes[blue] },
      },
    ],
    `judge:${mapKey(m, blue)}`
  );
};

/**
 * Two parts, different shapes: the same area? (follow-up: how many squares in
 * the blue part). Round 1: the No is a stair one square off on the same sizes
 * as the Yes (C1-06), both parts in one piece (C1-07); the two slots use
 * different sizes (C1-11c).
 */
export const sameAreaQuestion = (yes: boolean, tall?: Tall): TestQuestion[] => {
  const size = pick(STAIRS.filter(([r]) => fits(r, tall)));
  let m: PartMap | null = yes ? stairMap(...size) : offByOneStair(...size);
  if (!m) m = stairMap(2, 4)!;
  const sizes = partSizes(m);
  const same = sizes[0] === sizes[1];
  return keyed(
    [
      {
        visual: pic(m, 0, "A whole cut into 2 parts, 1 blue"),
        difficulty: "medium",
        step: yesNoStep(same, "Do the 2 parts have the same area?", same ? "Yes." : "No."),
        followUp: { kind: "number", prompt: "How many squares are in the blue part?", hint: "", explain: `${sizes[0]} squares.`, answer: sizes[0] },
      },
    ],
    `same:${mapKey(m)}`
  );
};

/** Cut a rectangle into n equal parts (graded on Done). */
export const cutQuestion = (): TestQuestion[] => {
  const [rows, cols, n] = pick([
    [2, 4, 4],
    [3, 4, 3],
    [2, 6, 3],
    [3, 4, 4],
    [4, 4, 2],
    [2, 6, 2],
  ] as [number, number, number][]);
  return keyed(
    [
      {
        visual: null,
        difficulty: "hard",
        step: {
          kind: "custom",
          prompt: `Cut this rectangle into ${n} parts with the same area. Tap the lines. Then tap Done.`,
          hint: "",
          explain: `${n} parts with ${(rows * cols) / n} squares each.`,
          resultText: `${n} equal parts`,
          grade: (inputs) => cutsOk(rows, cols, n, parseCuts(inputs[0])).ok,
          inputText: (inputs) => (cutsOk(rows, cols, n, parseCuts(inputs[0])).ok ? `${n} equal parts` : "parts that are not equal"),
          render: (onDone, _w, _e, prev) => <CutGrid rows={rows} cols={cols} target={n} quiet start={prev?.[0]} label="Done" onCheck={(_ok, _why, text) => onDone([text])} />,
        },
      },
    ],
    `cut:${rows}x${cols}/${n}`
  );
};

/** Work back: the blue part is 1 / n; how many squares in the whole (picture of the part only). */
export const backQuestion = (): TestQuestion[] => {
  const p = pick([2, 3, 4]);
  const n = pick([2, 3, 4]);
  const m = stripsMap(p, n, n).map((r) => r.map((v) => (v === 0 ? 0 : -1)));
  return keyed(
    [{ visual: pic(m, 0, "A blue part of squares"), difficulty: "medium", step: { kind: "number", prompt: `This blue part is 1/${n} of a rectangle. How many squares are in the whole rectangle?`, hint: "", explain: `${n * p} squares.`, answer: n * p } }],
    `back:${p}/${n}`
  );
};

/** Work back with no picture. */
export const backWordsQuestion = (): TestQuestion[] => {
  const p = pick([2, 3, 4, 5]);
  const n = pick([2, 3]);
  return keyed(
    [{ visual: null, difficulty: "hard", step: { kind: "number", prompt: `A part has ${p} squares. It is 1/${n} of a shape. How many squares are in the whole shape?`, hint: "", explain: `${n * p} squares.`, answer: n * p } }],
    `backWords:${p}/${n}`
  );
};

export const partitioningTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => countPartsQuestion(),
      () => writeFracQuestion(),
      (s) => judgeQuestion(s.yes(0), false),
      (s) => sameAreaQuestion(s.yes(1), false),
      () => cutQuestion(),
      () => backQuestion(),
      () => backWordsQuestion(),
      () => writeFracQuestion(true),
      (s) => judgeQuestion(s.yes(2), true),
      (s) => sameAreaQuestion(s.yes(3), true),
    ],
    4
  ),
  passScore: 9,
};
