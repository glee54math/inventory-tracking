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
  const lengths = shuffle([randInt(3, 5), randInt(6, 8), randInt(9, 11)]);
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

/** The misaligned-start trap: the shortest object's far edge sticks out
 *  past the longest object's far edge. Drawn with the same block rods as
 *  Practice and the Check (round 2 C2-06, decided while Mr. Lee was away: the
 *  Test keeps a pick, no "how many blocks longer?" question). Plain, no colors. */
export const misalignedOrderQuestion = (ask: "shortest" | "longest"): TestQuestion[] => {
  const objs = pickThree();
  const shortLen = randInt(3, 4);
  const longLen = randInt(7, 9);
  const midLen = randInt(5, 6);
  const [longObj, midObj, shortObj] = objs;
  const shortStart = longLen + randInt(1, 2) - shortLen;
  const midStart = randInt(0, 2);
  const rows = shuffle([
    { obj: longObj, blocks: longLen, start: 0 },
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
          explain: `The ${targetName} is ${ask}. Look at where it starts.`,
        },
        target,
        others
      ),
    },
  ];
};

/** Indirect/transitive comparison — A and B are never shown together. */
export const indirectComparisonQuestion = (counterToGlance: boolean): TestQuestion[] => {
  const objs = pickThree();
  const [a, c, b] = objs;
  const aLen = randInt(9, 12);
  const cLen = randInt(5, 8);
  const bLen = randInt(2, 4);
  const aLabel = `${a.glyph} ${a.name}`;
  const cLabel = `${c.glyph} ${c.name}`;
  const bLabel = `${b.glyph} ${b.name}`;
  const [an, bn, cn] = [a.name.toLowerCase(), b.name.toLowerCase(), c.name.toLowerCase()];
  // Round 3 C3-06: half the time ask about the short one, so "longer" is not always the answer.
  const askShort = randInt(0, 1) === 1;
  const [pn, qn] = askShort ? [bn, an] : [an, bn];
  const word = askShort ? "shorter" : "longer";
  const row1Max = Math.max(aLen, cLen);
  const row2Max = Math.max(cLen, bLen);
  const targetPx = 190;
  const row1UnitPx = counterToGlance ? targetPx / row1Max : 20;
  const row2UnitPx = counterToGlance ? targetPx / row2Max : 20;
  const row1: LengthItem[] = [
    { id: a.name, label: aLabel, length: aLen, tone: "a" },
    { id: c.name, label: cLabel, length: cLen, tone: "c" },
  ];
  const row2: LengthItem[] = [
    { id: c.name, label: cLabel, length: cLen, tone: "c" },
    { id: b.name, label: bLabel, length: bLen, tone: "b" },
  ];
  return [
    {
      visual: (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <LengthBars items={row1} unitPx={row1UnitPx} />
          <LengthBars items={row2} unitPx={row2UnitPx} />
        </div>
      ),
      difficulty: counterToGlance ? "hard" : "medium",
      step: choice(
        {
          prompt: `The ${an} is longer than the ${cn}. The ${cn} is longer than the ${bn}. Is the ${pn} longer or shorter than the ${qn}?`,
          hint: `Use the ${cn}. Compare each one to the ${cn}.`,
          explain: `The ${an} is longer than the ${cn}. The ${cn} is longer than the ${bn}. So the ${pn} is ${word} than the ${qn}.`,
        },
        `The ${pn} is ${word}`,
        [`The ${pn} is ${askShort ? "longer" : "shorter"}`, "We can't tell"]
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
    () => misalignedOrderQuestion("shortest"),
    () => indirectComparisonQuestion(false),
    () => indirectComparisonQuestion(true),
    () => indirectComparisonQuestion(true),
  ],
  passScore: 9,
};
