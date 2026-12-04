import { MixedScatter, PictureGraph, type GraphRow, type MixedItem } from "../diagrams";
import { randInt, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";

// ---------- end-of-unit test: Sort and Read Picture Graphs ----------
// Words (MG3 round 1, 2026-12-02): "picture graph", "row", "match up", "extras"
// (not chart / category / difference); short sentences; plain (no colors).
// Round 3 (2026-12-02): drawn with Practice's picture graph (C3-09); "how many
// more / fewer" and "in all" are typed like Practice, so no size rule ("tap the
// smallest / the biggest") can answer them (C3-05).
// 10 single-question generators, self-contained (not imported from
// OrganizingData.tsx). Exported individually so ModuleTest.tsx can draw a
// cumulative sample from this unit's own question shapes.

interface Theme {
  cats: { label: string; glyph: string }[];
}

const THEMES: Theme[] = [
  { cats: [{ label: "Apples", glyph: "🍎" }, { label: "Bananas", glyph: "🍌" }, { label: "Grapes", glyph: "🍇" }] },
  { cats: [{ label: "Cats", glyph: "🐱" }, { label: "Dogs", glyph: "🐶" }, { label: "Birds", glyph: "🐦" }] },
  { cats: [{ label: "Circles", glyph: "🔵" }, { label: "Squares", glyph: "🟧" }, { label: "Hearts", glyph: "❤️" }] },
];
/** A theme; `pick` fixes it (round 1, C1-07's rule: two calls of one generator in a sitting get different themes, so they never match). */
const randomTheme = (pick?: number) => THEMES[pick ?? randInt(0, THEMES.length - 1)];
// Singular names for "1 cat is extra" (round 1 E1-12; same list as Practice).
const ONE: Record<string, string> = { apples: "apple", bananas: "banana", grapes: "grape", cats: "cat", dogs: "dog", birds: "bird", circles: "circle", squares: "square", hearts: "heart" };
const nameFor = (label: string, n: number) => (n === 1 ? (ONE[label.toLowerCase()] ?? label.toLowerCase()) : label.toLowerCase());

/** Sorting raw, uncategorized items by type — the precursor skill before
 *  any chart exists. */
export const sortRawQuestion = (difficulty: "easy" | "medium", themeIdx?: number): TestQuestion[] => {
  const theme = randomTheme(themeIdx);
  const counts = [randInt(2, 5), randInt(2, 5), randInt(2, 5)];
  const askIdx = randInt(0, 2);
  const items: MixedItem[] = shuffle(theme.cats.flatMap((c, ci) => Array.from({ length: counts[ci] }, () => ({ glyph: c.glyph, tone: (["a", "b", "c"] as const)[ci] }))));
  const seed = counts[0] * 41 + counts[1] * 11 + counts[2] * 3 + theme.cats[0].glyph.codePointAt(0)!;
  const cat = theme.cats[askIdx];
  return [
    {
      visual: <MixedScatter items={items} seed={seed} />,
      difficulty,
      step: { kind: "number", prompt: `How many ${cat.glyph} ${cat.label.toLowerCase()}?`, hint: "Look for just that one kind.", explain: `There are ${counts[askIdx]} ${cat.label.toLowerCase()}.`, answer: counts[askIdx] },
    },
  ];
};

/** Reading one category's count directly off a 2-category chart. */
export const read2CatQuestion = (difficulty: "easy" | "medium", themeIdx?: number): TestQuestion[] => {
  const theme = randomTheme(themeIdx);
  const [catA, catB] = shuffle(theme.cats).slice(0, 2);
  const countA = randInt(2, 9);
  const countB = randInt(2, 9);
  const rows: GraphRow[] = [
    { label: catA.label, glyph: catA.glyph, count: countA, tone: "a" },
    { label: catB.label, glyph: catB.glyph, count: countB, tone: "b" },
  ];
  const askFirst = Math.random() < 0.5;
  const askCat = askFirst ? catA : catB;
  const askCount = askFirst ? countA : countB;
  return [
    {
      visual: <PictureGraph rows={rows} />,
      difficulty,
      step: { kind: "number", prompt: `How many ${askCat.label.toLowerCase()}?`, hint: `Find the ${askCat.label.toLowerCase()} row. Count its pictures.`, explain: `There are ${askCount} ${askCat.label.toLowerCase()}.`, answer: askCount },
    },
  ];
};

/** "How many more/fewer" on a 3-row picture graph, typed (round 3 C3-05). */
export const howManyMoreQuestion = (phrasing: "more" | "fewer", themeIdx?: number): TestQuestion[] => {
  const theme = randomTheme(themeIdx);
  let counts = [randInt(2, 9), randInt(2, 9), randInt(2, 9)];
  while (counts[0] === counts[1]) counts = [randInt(2, 9), randInt(2, 9), randInt(2, 9)];
  const rows: GraphRow[] = theme.cats.map((c, i) => ({ label: c.label, glyph: c.glyph, count: counts[i], tone: (["a", "b", "c"] as const)[i] }));
  const [bigIdx, smallIdx] = counts[0] > counts[1] ? [0, 1] : [1, 0];
  const diff = counts[bigIdx] - counts[smallIdx];
  const bigCat = theme.cats[bigIdx];
  const smallCat = theme.cats[smallIdx];
  const prompt =
    phrasing === "more"
      ? `How many more ${bigCat.label.toLowerCase()} than ${smallCat.label.toLowerCase()}?`
      : `How many fewer ${smallCat.label.toLowerCase()} than ${bigCat.label.toLowerCase()}?`;
  return [
    {
      visual: <PictureGraph rows={rows} />,
      difficulty: "hard",
      step: {
        kind: "number",
        prompt,
        hint: "Match them up. Count only the extras.",
        // Round 1 E1-12: name the row the extras are in.
        explain:
          phrasing === "more"
            ? `Match them up. ${diff} ${nameFor(bigCat.label, diff)} ${diff === 1 ? "is" : "are"} extra. ${diff} more ${nameFor(bigCat.label, diff)} than ${smallCat.label.toLowerCase()}.`
            : `Match them up. ${diff} ${nameFor(bigCat.label, diff)} ${diff === 1 ? "is" : "are"} extra. ${diff} fewer ${nameFor(smallCat.label, diff)} than ${bigCat.label.toLowerCase()}.`,
        answer: diff,
      },
    },
  ];
};

/** "In all" across the 3 rows of a picture graph, typed (round 3 C3-05). */
export const combinedTotalQuestion = (themeIdx?: number): TestQuestion[] => {
  const theme = randomTheme(themeIdx);
  let counts = [randInt(1, 6), randInt(1, 6), randInt(1, 6)];
  while (counts[0] === counts[1] && counts[1] === counts[2]) counts = [randInt(1, 6), randInt(1, 6), randInt(1, 6)];
  const rows: GraphRow[] = theme.cats.map((c, i) => ({ label: c.label, glyph: c.glyph, count: counts[i], tone: (["a", "b", "c"] as const)[i] }));
  const total = counts[0] + counts[1] + counts[2];
  return [
    {
      visual: <PictureGraph rows={rows} />,
      difficulty: "hard",
      step: {
        kind: "number",
        prompt: "How many in all?",
        hint: "Count the first row. Then count on.",
        explain: `${counts[0]} + ${counts[1]} + ${counts[2]} = ${total}.`,
        answer: total,
      },
    },
  ];
};

/** "Which row has the most / the fewest?" (round 1 C1-13, 2026-12-03): the
 *  asked row is the only one with the most (or fewest). */
export const mostFewestQuestion = (ask: "most" | "fewest"): TestQuestion[] => {
  const theme = randomTheme();
  const extremeOf = (c: number[]) => (ask === "most" ? Math.max(...c) : Math.min(...c));
  let counts = [randInt(2, 9), randInt(2, 9), randInt(2, 9)];
  while (counts.filter((c) => c === extremeOf(counts)).length !== 1) counts = [randInt(2, 9), randInt(2, 9), randInt(2, 9)];
  const pick = counts.indexOf(extremeOf(counts));
  const rows: GraphRow[] = theme.cats.map((c, i) => ({ label: c.label, glyph: c.glyph, count: counts[i], tone: (["a", "b", "c"] as const)[i] }));
  const label = (k: number) => `${theme.cats[k].glyph} ${theme.cats[k].label}`;
  return [
    {
      visual: <PictureGraph rows={rows} />,
      difficulty: "medium",
      step: choice(
        {
          prompt: `Which row has the ${ask}?`,
          hint: "Count each row.",
          explain: `${theme.cats.map((c, k) => `${c.label} ${counts[k]}`).join(". ")}. The ${theme.cats[pick].label.toLowerCase()} row has the ${ask}.`,
        },
        label(pick),
        [0, 1, 2].filter((k) => k !== pick).map(label)
      ),
    },
  ];
};

export const organizingDataTest: Unit["test"] = {
  questions: [
    // Repeated generators get different themes (0 apples, 1 pets, 2 shapes), so no question repeats.
    () => sortRawQuestion("easy", 0),
    () => sortRawQuestion("medium", 1),
    () => read2CatQuestion("easy", 2),
    () => read2CatQuestion("medium", 0),
    () => howManyMoreQuestion("more", 1),
    () => howManyMoreQuestion("fewer"),
    () => howManyMoreQuestion("more", 2),
    () => combinedTotalQuestion(0),
    () => combinedTotalQuestion(1),
    // Round 1 C1-13: "fewest" is in the Check and Practice, so it is on the Test too.
    () => mostFewestQuestion(Math.random() < 0.5 ? "most" : "fewest"),
  ],
  passScore: 9,
};
