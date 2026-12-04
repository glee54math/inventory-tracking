import { LengthBars, type LengthItem } from "../diagrams";
import { LengthBars as BlockRods, type LengthBarSpec } from "../../../shared/anim/LengthBars";
import { randInt, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Compare Lengths ----------
// Words (MG3 round 1, 2026-12-02): short grade-1 sentences, no capital-letter
// stress words, no ">" between names (the voice reads it "is greater than");
// plain (no colors).
// 10 single-question generators, self-contained (not imported from
// ComparingOrderingLength.tsx) the same way every other *Test.tsx file in
// this app is independent of its unit's Explore/Practice source. Exported
// individually so MeasurementTimeAndDataLab's ModuleTest.tsx can draw a
// cumulative sample from this unit's own question shapes.

const OBJECTS = [
  { name: "Pencil", glyph: "✏️" },
  { name: "Crayon", glyph: "🖍️" },
  { name: "Marker", glyph: "🖊️" },
  { name: "Ribbon", glyph: "🎀" },
  { name: "Carrot", glyph: "🥕" },
  { name: "Toothbrush", glyph: "🪥" },
  { name: "Key", glyph: "🔑" },
  { name: "Feather", glyph: "🪶" },
] as const;

const pickThree = () => shuffle(OBJECTS).slice(0, 3);

/** Aligned ordering: pick the shortest or the longest from three objects
 *  lined up at the same start. */
export const alignedOrderQuestion = (ask: "shortest" | "longest", difficulty: "easy" | "medium"): TestQuestion[] => {
  const objs = pickThree();
  // Round 1 C1-07's rule (2026-12-03): "easy" and "medium" draw from separate lengths (medium: closer
  // lengths), so two calls for the same thing can't make the same picture.
  const lengths = shuffle(difficulty === "easy" ? [randInt(3, 4), randInt(6, 8), randInt(10, 11)] : [randInt(5, 6), randInt(7, 8), randInt(9, 10)]);
  const items: LengthItem[] = objs.map((o, i) => ({ id: o.name, label: `${o.glyph} ${o.name}`, length: lengths[i], tone: (["a", "b", "c"] as const)[i] }));
  const sorted = [...items].sort((x, y) => x.length - y.length);
  const target = ask === "shortest" ? sorted[0] : sorted[2];
  const others = items.filter((it) => it.id !== target.id).map((it) => it.label);
  return [
    {
      visual: <LengthBars items={items} />,
      difficulty,
      step: choice(
        { prompt: `Which one is ${ask}?`, hint: "They all start at the same line. Look at the ends.", explain: `The ${target.id.toLowerCase()} is ${ask}.` },
        target.label,
        others
      ),
    },
  ];
};

/** Where the three rods start (round 1 C1-03, 2026-12-03; the same rule as
 *  Practice, duplicated here because a Test file never imports its unit). The
 *  rod whose end sticks out furthest is the shortest 30%, the middle 20%, the
 *  longest 50% of the time; one of the others starts at the line. Returns
 *  [short, mid, long] starts. */
function lateStarts(shortLen: number, midLen: number, longLen: number): [number, number, number] {
  const lens = [shortLen, midLen, longLen];
  const r = Math.random();
  const far = r < 0.3 ? 0 : r < 0.5 ? 1 : 2;
  const rest = [0, 1, 2].filter((k) => k !== far);
  // Round 2 C2-24: "the one that ends first is shortest" must not be a rule. When the
  // shortest isn't the far rod, now and then it starts late enough to end past the rod
  // at the line (30% / 30%: ends-first right about 49%, latest-start about 59%, by script).
  const atLine = far !== 0 && Math.random() < 0.3 ? rest.find((k) => k !== 0)! : rest[randInt(0, 1)];
  const third = rest.find((k) => k !== atLine)!;
  const starts = [0, 0, 0];
  starts[third] = third === 0 && Math.random() < 0.3 ? lens[atLine] - shortLen + randInt(1, 2) : randInt(0, 2);
  const otherEnd = Math.max(lens[atLine], starts[third] + lens[third]);
  starts[far] = Math.max(1, otherEnd - lens[far] + randInt(1, 2));
  return starts as [number, number, number];
}

/** Different starts: pick the shortest or the longest. Which rod sticks out
 *  varies (C1-03), so "the one that sticks out" is sometimes the trap and
 *  sometimes right. Drawn with the same block rods as Practice and the Check
 *  (round 2 C2-06: the Test keeps a pick). Plain, no colors. */
export const misalignedOrderQuestion = (ask: "shortest" | "longest"): TestQuestion[] => {
  const objs = pickThree();
  const shortLen = randInt(3, 4);
  const longLen = randInt(7, 9);
  const midLen = randInt(5, 6);
  const [longObj, midObj, shortObj] = objs;
  const [shortStart, midStart, longStart] = lateStarts(shortLen, midLen, longLen);
  const rows = shuffle([
    { obj: longObj, blocks: longLen, start: longStart },
    { obj: midObj, blocks: midLen, start: midStart },
    { obj: shortObj, blocks: shortLen, start: shortStart },
  ]);
  const bars: LengthBarSpec[] = rows.map((r, i) => ({ blocks: r.blocks, tone: (["a", "b", "c"] as const)[i], label: `${r.obj.glyph} ${r.obj.name}`, startOffset: r.start }));
  const longLabel = `${longObj.glyph} ${longObj.name}`;
  const shortLabel = `${shortObj.glyph} ${shortObj.name}`;
  const midLabel = `${midObj.glyph} ${midObj.name}`;
  const target = ask === "shortest" ? shortLabel : longLabel;
  const targetName = (ask === "shortest" ? shortObj : longObj).name.toLowerCase();
  const others = [longLabel, midLabel, shortLabel].filter((l) => l !== target);
  return [
    {
      visual: <BlockRods bars={bars} max={longLen} />,
      difficulty: "hard",
      step: choice(
        {
          prompt: `They start in different places. Which one is ${ask}?`,
          hint: "Look at where each one starts. Count the blocks.",
          // Round 1 E1-03: the Key Idea's words.
          explain: `The ${targetName} is ${ask}. Line up the starts. Then look at the ends.`,
        },
        target,
        others
      ),
    },
  ];
};

/**
 * Compare with a third thing (round 1 C1-04, Mr. Lee 2026-12-03): no
 * picture, words only (read aloud), with name buttons, like Check Q4. `pool`
 * picks the longest thing from its own pair of objects, so two or three calls
 * in one sitting never ask the same question (C1-07's rule).
 */
const LONG_POOLS = [
  ["Pencil", "Ribbon"],
  ["Carrot", "Toothbrush"],
  ["Marker", "Feather"],
] as const;
export const indirectComparisonQuestion = (pool: 0 | 1 | 2): TestQuestion[] => {
  const aName = LONG_POOLS[pool][randInt(0, 1)];
  const a = OBJECTS.find((o) => o.name === aName)!;
  // Round 2 E2-18 (Mr. Lee): with no picture, the key may be the shortest thing but is
  // never said to be longer than something else, so it is never the middle thing.
  let [c, b] = shuffle(OBJECTS.filter((o) => o.name !== aName)).slice(0, 2);
  if (c.name === "Key") [c, b] = [b, c];
  const [an, bn, cn] = [a.name.toLowerCase(), b.name.toLowerCase(), c.name.toLowerCase()];
  // Round 3 C3-06: half the time ask which is shorter, so the longest isn't always the answer.
  const askShort = randInt(0, 1) === 1;
  const word = askShort ? "shorter" : "longer";
  const [x, y] = randInt(0, 1) === 1 ? [an, bn] : [bn, an];
  const right = askShort ? b : a;
  const wrong = askShort ? a : b;
  return [
    {
      visual: null,
      difficulty: "hard",
      step: choice(
        {
          prompt: `The ${an} is longer than the ${cn}. The ${cn} is longer than the ${bn}. Which is ${word}, the ${x} or the ${y}?`,
          hint: `Use the ${cn}. Compare each one to the ${cn}.`,
          explain: `The ${an} is longer than the ${cn}. The ${cn} is longer than the ${bn}. So the ${right.name.toLowerCase()} is ${word}.`,
        },
        `${right.glyph} ${right.name}`,
        [`${wrong.glyph} ${wrong.name}`]
      ),
    },
  ];
};

export const comparingOrderingLengthTest: Unit["test"] = {
  questions: [
    () => alignedOrderQuestion("shortest", "easy"),
    () => alignedOrderQuestion("longest", "easy"),
    () => alignedOrderQuestion("shortest", "medium"),
    () => alignedOrderQuestion("longest", "medium"),
    () => misalignedOrderQuestion("shortest"),
    () => misalignedOrderQuestion("longest"),
    // Round 2 C2-24: the third one asks either, so the Test is balanced.
    () => misalignedOrderQuestion(Math.random() < 0.5 ? "shortest" : "longest"),
    () => indirectComparisonQuestion(0),
    () => indirectComparisonQuestion(1),
    () => indirectComparisonQuestion(2),
  ],
  passScore: 9,
};
