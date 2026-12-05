import { StillFrame } from "../../../shared/anim/StepFrameKit";
import { pick, shuffle } from "../../../shared/lib/math";
import { TapBuildInput, tapBoardGrade, tapBoardParse, type TapBoardSpec } from "../../../shared/components/KCheck";
import { choice, customStep, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { barGraphFrames, catColors, cardsRow, linePlotFrames, picGraphFrames, type Cat } from "../diagrams/scenesData";
import { catDraw, plotDraw, plural } from "../logic";

// ---------- Unit 6 Test: Line Plots and Graphs ----------
// Self-contained (never imports the unit file). Plain words (no colors).

const THINGS = ["pencil", "crayon", "leaf", "shell"] as const;

const counts = (data: number[]) => {
  const c: Record<number, number> = {};
  data.forEach((x) => (c[x] = (c[x] || 0) + 1));
  return c;
};

let boardKey = 0;

/** What the student built, for the review list ("3: 1 X, 4: 2 X's"). */
const builtText = (spec: TapBoardSpec, names: string[]) => (inputs: string[]) =>
  tapBoardParse(inputs[0], spec.answer.length)
    // Round 3 MME3-09: a line plot says "4: 0 X's", not a bare "4: 0".
    .map((n, i) => (spec.kind === "plot" ? `${names[i]}: ${n} ${n === 1 ? "X" : "X's"}` : `${names[i]}: ${n}`))
    .join(", ");

/**
 * Make a line plot from the cards by tapping (round 1 MMC1-07, Mr. Lee:
 * tap-to-place). No feedback in the Test: "Done" hands the board in and the
 * engine grades it.
 */
export const buildLinePlotQuestion = (): TestQuestion[] => {
  const { lo, hi, data } = plotDraw();
  const thing = pick(THINGS);
  const labels = Array.from({ length: hi - lo + 1 }, (_, k) => lo + k);
  const answer = labels.map((x) => data.filter((y) => y === x).length);
  const spec: TapBoardSpec = { kind: "plot", labels, answer, max: Math.max(4, Math.max(...answer) + 1), axisTitle: `${thing} length (inches)` };
  const key = ++boardKey;
  return [
    {
      visual: <div aria-label={`Lengths of ${data.length} ${plural(thing)}`}>{cardsRow(data)}</div>,
      difficulty: "medium",
      step: {
        ...customStep(
          { prompt: `Each card is 1 ${thing}. Make a line plot of the cards. Then tap Done.`, hint: "", explain: labels.map((x, i) => `${answer[i]} above ${x}`).join(", ") + "." },
          // Round 2 MMC2-04: "Previous question" brings back the board the student built.
          (onDone, _w, _e, prev) => <TapBuildInput key={key} spec={spec} test start={prev?.[0]} onDone={onDone} />,
          // Round 2 MMC2-05: the review list's "Correct answer" is the counts.
          labels.map((x, i) => `${x}: ${answer[i]} ${answer[i] === 1 ? "X" : "X's"}`).join(", ")
        ),
        grade: tapBoardGrade(spec),
        inputText: builtText(spec, labels.map(String)),
      },
    },
  ];
};

/** Draw the bars from a picture graph by tapping (round 1 MMC1-07). */
export const drawBarsQuestion = (): TestQuestion[] => {
  const cats = catDraw(3) as Cat[];
  const f = picGraphFrames(cats, "1 vote");
  const spec: TapBoardSpec = { kind: "bars", labels: cats.map((c) => c.name), names: cats.map((c) => c.name), answer: cats.map((c) => c.n), colors: catColors(cats), max: 10 };
  const key = ++boardKey;
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.ask} label="A picture graph" />,
      difficulty: "medium",
      step: {
        ...customStep(
          { prompt: "Make a bar graph of the picture graph. Then tap Done.", hint: "", explain: cats.map((c) => `${c.name} ${c.n}`).join(", ") + "." },
          (onDone, _w, _e, prev) => <TapBuildInput key={key} spec={spec} test start={prev?.[0]} onDone={onDone} />,
          cats.map((c) => `${c.name} ${c.n}`).join(", ")
        ),
        grade: tapBoardGrade(spec),
        inputText: builtText(spec, cats.map((c) => c.name)),
      },
    },
  ];
};

/** Read a line plot: how many at one length, or how many more. */
export const readLinePlotQuestion = (more: boolean): TestQuestion[] => {
  let d = plotDraw();
  // Round 2 MMC2-11: a tallest stack's count never equals its own length (the length trap).
  const trap = (cc: Record<number, number>) => {
    const top = Math.max(...Object.values(cc));
    return Object.keys(cc).some((x) => cc[+x] === top && cc[+x] === +x);
  };
  // Round 3 MMC3-08: "how many more" is never one of the two lengths it names.
  let c: Record<number, number>;
  let big: number;
  let small: number;
  for (;;) {
    while (new Set(Object.values(counts(d.data))).size < 2 || trap(counts(d.data))) d = plotDraw();
    c = counts(d.data);
    const vals = Object.keys(c).map(Number);
    big = shuffle(vals).sort((x, y) => c[y] - c[x])[0];
    small = pick(vals.filter((x) => c[x] < c[big]));
    const diff = c[big] - c[small];
    if (diff !== big && diff !== small) break;
    d = plotDraw();
  }
  const thing = pick(THINGS);
  const f = linePlotFrames(d.data, d.lo, d.hi, { thing, plotted: true });
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.ask} label="A line plot" />,
      difficulty: more ? "hard" : "easy",
      step: more
        ? { kind: "number", prompt: `How many more X's are above ${big} than above ${small}?`, hint: "", explain: `${c[big]} − ${c[small]} = ${c[big] - c[small]}.`, answer: c[big] - c[small] }
        : { kind: "number", prompt: `How many ${plural(thing)} are ${big} inches long?`, hint: "", explain: `${c[big]} above ${big}.`, answer: c[big] },
    },
  ];
};

/** Picture graph: how many in one row, or which has the most. */
export const pictureGraphQuestion = (most: boolean): TestQuestion[] => {
  const cats = catDraw(3) as Cat[];
  const r = pick([0, 1, 2]);
  const top = cats.reduce((m, c, i) => (c.n > cats[m].n ? i : m), 0);
  const f = picGraphFrames(cats, "1 vote");
  return [
    {
      visual: <StillFrame frames={f.frames} k={f.at.ask} label="A picture graph" />,
      difficulty: "easy",
      step: most
        ? choice({ prompt: "Which has the most votes?", hint: "", explain: `${cats[top].name}: ${cats[top].n}. That is the most.` }, cats[top].name, cats.filter((_, i) => i !== top).map((c) => c.name))
        : { kind: "number", prompt: `How many votes for ${cats[r].name}?`, hint: "", explain: `${cats[r].n}.`, answer: cats[r].n },
    },
  ];
};

/** A color set's rows are votes ("votes for Red"); other rows are things ("apples"). Round 1 MME1-24. */
const isColor = (c: Cat) => ["Red", "Blue", "Green", "Yellow"].includes(c.name);
const what = (c: Cat) => (isColor(c) ? `votes for ${c.name}` : c.name.toLowerCase());
const other = (c: Cat) => (isColor(c) ? c.name : c.name.toLowerCase());

/** Bar graph: read one bar, put two together, or how many more. */
export const barGraphQuestion = (kind: "read" | "inAll" | "more"): TestQuestion[] => {
  const cats = catDraw(4) as Cat[];
  const f = barGraphFrames(cats);
  const pic = <StillFrame frames={f.frames} k={f.at.ask} label="A bar graph" />;
  if (kind === "read") {
    const r = pick([0, 1, 2, 3]);
    return [{ visual: pic, difficulty: "easy", step: { kind: "number", prompt: `How many ${what(cats[r])}?`, hint: "", explain: `${cats[r].n}.`, answer: cats[r].n } }];
  }
  const [p, q] = shuffle([0, 1, 2, 3])
    .slice(0, 2)
    .sort((x, y) => cats[y].n - cats[x].n);
  if (kind === "inAll") {
    return [
      {
        visual: pic,
        difficulty: "medium",
        step: { kind: "number", prompt: `${cats[p].name} and ${other(cats[q])}: how many in all?`, hint: "", explain: `${cats[p].n} + ${cats[q].n} = ${cats[p].n + cats[q].n}.`, answer: cats[p].n + cats[q].n },
      },
    ];
  }
  return [
    {
      visual: pic,
      difficulty: "hard",
      step: { kind: "number", prompt: `How many more ${what(cats[p])} than ${other(cats[q])}?`, hint: "", explain: `${cats[p].n} − ${cats[q].n} = ${cats[p].n - cats[q].n}.`, answer: cats[p].n - cats[q].n },
    },
  ];
};

export const linePlotsAndGraphsTest: Unit["test"] = {
  questions: [
    () => buildLinePlotQuestion(),
    () => readLinePlotQuestion(false),
    () => readLinePlotQuestion(true),
    () => pictureGraphQuestion(false),
    () => pictureGraphQuestion(true),
    () => barGraphQuestion("read"),
    () => barGraphQuestion("inAll"),
    // Round 1 MMC1-07: draw a bar graph (replaces the 2nd "in all").
    () => drawBarsQuestion(),
    () => barGraphQuestion("more"),
    () => barGraphQuestion("more"),
  ],
  passScore: 9,
};
