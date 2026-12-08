import { pick } from "../../../shared/lib/math";
import { fractionStep, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { TapBuildInput, tapBoardGrade, tapBoardParse } from "../../../shared/components/KCheck";
import { inchWord, lenText, plural } from "../diagrams/kit";
import { measureFrames, plotFrames, plotPlan, plotSpec } from "../diagrams/rulerScenes";
import { anyLength, num, rnd, still, yn } from "./common";
import { distinctTest } from "./testKit";

// ---------- Unit 6 Test: Measure to a Fourth Inch, Then Make a Line Plot (3.MD.4) ----------
// Rebuilt 2026-12-06; round 1 (2026-12-06): 10 questions. Measure on the
// ruler (one slot ends 1 or 3 fourths past, the other on the middle mark),
// measure from words, make a line plot on the tap board (whole-number
// labels, like every Test plot), read a plot (how many at a fourth length,
// how many at a whole length, how many more, in all), and "Is the crayon
// w 1/2 inches long?" with no length printed (Yes in one slot, No in the
// other; the follow-up asks the length). Plot counts are chosen so no answer
// is over 40% (C1-07). Lengths in prompts are written "2 3/4"; the shell
// draws them stacked.

const length = (q: number, prompt: string) =>
  fractionStep({ prompt, hint: "", explain: `${lenText(q)} inches.` }, q, 4, { mixed: true });

/** A crayon on the ruler. `rs`: the fourths past the whole inch it can end on. */
export const measureQuestion = (rs: number[] = [1, 2, 3]): TestQuestion[] => {
  const q = 4 * rnd(1, 4) + pick(rs);
  const f = measureFrames(q);
  return [{ visual: still(f.frames, f.at.line, "A crayon on a ruler"), difficulty: "medium", step: length(q, "How long is the crayon? Type the whole inches, then the fourths.") }];
};

export const measureWordsQuestion = (): TestQuestion[] => {
  const q = anyLength();
  const w = Math.floor(q / 4);
  const r = q % 4;
  return [{ visual: null, difficulty: "hard", step: length(q, `A crayon starts at 0. The crayon goes past ${w}. It ends ${r} ${plural(r, "fourth", "fourths")} past ${w}. How long is the crayon?`) }];
};

/** Make a line plot (graded on Done). Whole-number labels only, like the Test's other plots. */
export const makePlotQuestion = (): TestQuestion[] => {
  const from = pick([4, 8]);
  const to = from + 6;
  const { data } = plotPlan(from, to, { lo: 2, hi: 3, others: [3, 3] });
  const spec = plotSpec(data, from, to, true);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: {
        kind: "custom",
        prompt: `Make a line plot of these crayon lengths. They are in inches: ${data.map(lenText).join(", ")}.`,
        hint: "",
        explain: "1 X above each length.",
        resultText: `${data.length} X's`,
        grade: tapBoardGrade(spec),
        inputText: (inputs) => {
          const v = tapBoardParse(inputs[0], spec.answer.length);
          return `${v.reduce((a, b) => a + b, 0)} X's`;
        },
        render: (onDone, _w, _e, prev) => <TapBuildInput spec={spec} test thing="crayons" start={prev?.[0]} onDone={onDone} />,
      },
    },
  ];
};

const plotPick = (o: Parameters<typeof plotPlan>[2]) => {
  const from = pick([4, 8]);
  const to = from + 8;
  const p = plotPlan(from, to, o);
  const f = plotFrames(p.data, from, to, { wholeOnly: true, quick: true });
  return { ...p, count: (q: number) => p.data.filter((d) => d === q).length, visual: still(f.frames, f.at.xs, "A line plot of crayon lengths") };
};

/** How many at one length. `whole`: a whole-inch length (true) or a fourth mark (false). */
export const countQuestion = (whole = false): TestQuestion[] => {
  const p = plotPick({ lo: 2, hi: 5, whole, others: [2, 4] });
  const c = p.count(p.who);
  return [{ visual: p.visual, difficulty: "medium", step: num(c, { prompt: `How many crayons are ${lenText(p.who)} ${inchWord(p.who)} long?`, hint: "", explain: `${c}.` }) }];
};

export const moreQuestion = (): TestQuestion[] => {
  const p = plotPick({ cmp: true, others: [2, 4] });
  const [a, b] = [p.count(p.who), p.count(p.cmp)];
  return [{ visual: p.visual, difficulty: "hard", step: num(a - b, { prompt: `How many more crayons are ${lenText(p.who)} ${inchWord(p.who)} long than ${lenText(p.cmp)} ${inchWord(p.cmp)} long?`, hint: "", explain: `${a} − ${b} = ${a - b}.` }) }];
};

export const allQuestion = (): TestQuestion[] => {
  const p = plotPick({ lo: 1, hi: 3, others: [3, 4] });
  return [{ visual: p.visual, difficulty: "easy", step: num(p.data.length, { prompt: "How many crayons in all?", hint: "", explain: `${p.data.length} X's.` }) }];
};

/** A crayon on the ruler, no length printed: "Is the crayon w 1/2 inches long?" (`yes` decides), then the length (C1-02). */
export const halfQuestion = (yes: boolean): TestQuestion[] => {
  const w = rnd(1, 4);
  const r = yes ? 2 : pick([1, 3]);
  const q = 4 * w + r;
  const f = measureFrames(q);
  return [
    {
      visual: still(f.frames, f.at.line, "A crayon on a ruler"),
      difficulty: "medium",
      step: yn(yes, `Is the crayon ${w} 1/2 inches long?`, yes ? "Yes. It ends on the middle mark. 2 fourths is 1 half." : `No. It ends ${r} ${plural(r, "fourth", "fourths")} past ${w}. 1 half is 2 fourths.`),
      // The bottom number is printed (4): a Yes is typed 2 2/4, not copied from the claim (C1-02).
      followUp: fractionStep({ prompt: "How long is the crayon? Type the whole inches, then how many fourths.", hint: "", explain: `${lenText(q)} inches.` }, q, 4, { mixed: true, den: 4 }),
    },
  ];
};

export const linePlotsWithFractionalDataTest: Unit["test"] = {
  questions: distinctTest(
    [
      () => measureQuestion([1, 3]),
      () => countQuestion(false),
      () => measureWordsQuestion(),
      (s) => halfQuestion(s.yes(0)),
      () => makePlotQuestion(),
      () => moreQuestion(),
      () => measureQuestion([2]),
      (s) => halfQuestion(s.yes(1)),
      () => allQuestion(),
      () => countQuestion(true),
    ],
    2
  ),
  passScore: 9,
};
