import type { ReactNode } from "react";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import type { Step, TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { arrayScene, groupsScene, unequalScene } from "../diagrams/mfScenes";
import { Still } from "../../../shared/anim/StepCheck";
import { drawArray, drawEqual, skipOk, yesNoSlots } from "../mfLogic";
import { distinctQ, still } from "../mfKit";

// ---------- end-of-unit test: What × Means (rebuilt 2026-12-06) ----------
// 10 questions over every Practice bucket. Plain words (no colored words, no
// Key Idea); the pictures are the skill, so most questions show one, at its
// still "asked" step (no counts printed). Yes / No questions have a typed
// follow-up and count only when both parts are right; Yes is right in 1 of
// the 2 (yesNoSlots). No prompt twice (distinct). Imports no unit file.
// Round 1 (2026-12-06): the pictures are asked with no numbers under the bags
// (C1-06); every pick offers the reversed order N × G (C1-07), and one slot
// may show two bag pictures; no factor pair twice in a sitting (C1-08); the
// screen-reader labels are neutral (C1-05); "How many groups?" (E1-08).

const n = (prompt: string, answer: number, explain: string): Step => ({ kind: "number", prompt, answer, hint: "", explain });
const yn = (prompt: string, yes: boolean, explain: string): Step => ({ kind: "choice", prompt, choices: ["Yes", "No"], correct: yes ? 0 : 1, hint: "", explain });
const ch = (prompt: string, right: string, wrong: string[], explain: string): Step => {
  const all = shuffle([right, ...wrong.filter((w, i, a) => w !== right && a.indexOf(w) === i)]);
  return { kind: "choice", prompt, choices: all, correct: all.indexOf(right), hint: "", explain };
};

/** A still of G bags of N with no numbers under them (the Tests' asked picture). */
const bagsPic = (G: number, N: number) => {
  const f = groupsScene(G, N, { full: true });
  return still(f.frames, f.at.bags, "Bags of dots", `bags ${G}×${N}`);
};

/**
 * Two bag pictures side by side, A: G bags of N and B: N bags of G (or the
 * other way round): "Which picture is G × N?" (round 1, C1-07: the plan's
 * "3 groups of 4 vs 4 groups of 3"). Practice uses it too. `withLabels`: the
 * in-each numbers show (Practice); the Test shows none.
 */
/**
 * `mark` (round 3, C3-05; Practice help only): ring the G-bags picture and put
 * `mark` under its name (the two-button show-it after a wrong tap).
 */
export function twoBagsPics(G: number, N: number, aFirst: boolean, withLabels = false, mark?: ReactNode) {
  const one = groupsScene(G, N, { full: true });
  const two = groupsScene(N, G, { full: true });
  const [A, B] = aFirst ? [one, two] : [two, one];
  const k = (f: typeof one) => (withLabels ? f.at.fill : f.at.bags);
  const box = (name: string, f: typeof one) => {
    const ringed = !!mark && f === one;
    return (
      <div
        style={{
          flex: "1 1 220px",
          minWidth: 0,
          ...(ringed ? { outline: "4px solid var(--qc)", outlineOffset: 4, borderRadius: 12 } : {}),
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 18 }}>Picture {name}</div>
        {ringed && <div style={{ fontWeight: 700 }}>{mark}</div>}
        <Still frames={f.frames} k={k(f)} label={`Picture ${name}: bags of dots`} />
      </div>
    );
  };
  return (
    <TwoPics id={`two ${G}×${N} ${aFirst ? "A" : "B"}`}>
      {box("A", A)}
      {box("B", B)}
    </TwoPics>
  );
}
function TwoPics({ children }: { id: string; children: ReactNode }) {
  return <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "flex-start" }}>{children}</div>;
}

/** G bags of N where N bags of G is also fair to draw and skip count (both pictures). */
export function drawBothWays(): [number, number] {
  for (;;) {
    const [G, N] = drawEqual({ bags: true });
    if (N <= 8 && skipOk(N, G)) return [G, N];
  }
}

/** groupsTotal, easy: bags, how many in all. */
export const groupsTotalQuestion = (): TestQuestion[] => {
  const [G, N] = drawEqual({ bags: true });
  return [{ visual: bagsPic(G, N), difficulty: "easy", step: n("How many dots in all?", G * N, `${G} × ${N} = ${G * N}.`) }];
};

/** groupsTotal, medium: the groups number. */
export const groupsWriteQuestion = (): TestQuestion[] => {
  const [G, N] = drawEqual({ bags: true });
  return [{ visual: bagsPic(G, N), difficulty: "medium", step: n(`We write this as ☐ × ${N}. How many groups?`, G, `${G} groups of ${N} is ${G} × ${N}.`) }];
};

/** arrayTotal, medium. */
export const arrayTotalQuestion = (): TestQuestion[] => {
  const [R, C] = drawArray();
  const f = arrayScene(R, C);
  return [{ visual: still(f.frames, f.at.ask, "An array of dots", `array ${R}×${C}`), difficulty: "medium", step: n(`${R} × ${C} = ☐`, R * C, `${R} rows of ${C} = ${R * C}.`) }];
};

/** arrayTotal, hard: the missing number of rows. */
export const arrayMissingQuestion = (): TestQuestion[] => {
  const [R, C] = drawArray();
  const f = arrayScene(R, C);
  return [{ visual: still(f.frames, f.at.ask, "An array of dots", `array ${R}×${C}`), difficulty: "hard", step: n(`☐ × ${C} = ${R * C}`, R, `${R} rows of ${C}. ${R} × ${C} = ${R * C}.`) }];
};

const slot = yesNoSlots(2);
const equalQuestion = (i: number) => (): TestQuestion[] => {
  const equal = slot(i);
  const G = randInt(3, 4);
  const N = pick([3, 4, 5]);
  const counts = Array.from({ length: G }, () => N);
  if (!equal) counts[randInt(0, G - 1)] = N + (Math.random() < 0.5 ? -1 : 1);
  const T = counts.reduce((a, b) => a + b, 0);
  const f = unequalScene(counts);
  return [
    {
      visual: still(f.frames, f.at.ask, "Bags of dots", `counts ${counts.join(",")}`),
      difficulty: "medium",
      step: yn("Are these equal groups?", equal, equal ? `Yes. Every bag has ${N}.` : "No. The bags do not match."),
      followUp: n("How many dots are in the bags?", T, `${counts.join(" + ")} = ${T}.`),
    },
  ];
};
/** equalOrNot, medium (two of them; Yes right in one). */
export const equalOrNotQuestion = equalQuestion(0);
export const equalOrNotQuestion2 = equalQuestion(1);

/** fromEquation, easy: words only. Round 1 (C1-07): a pick between the two orders (was "☐ groups of N", which printed the answer). */
export const meansGroupsQuestion = (): TestQuestion[] => {
  const [G, N] = drawEqual();
  return [{ visual: null, difficulty: "easy", step: ch(`What does ${G} × ${N} mean?`, `${G} groups of ${N}`, [`${N} groups of ${G}`, `${G} + ${N}`], `${G} × ${N} means ${G} groups of ${N}.`) }];
};

/** fromEquation, medium: which means G groups of N (the reversed order is a choice, C1-07). */
export const whichMeansQuestion = (): TestQuestion[] => {
  const [G, N] = drawEqual();
  return [{ visual: null, difficulty: "medium", step: ch(`Which one means ${G} groups of ${N}?`, `${G} × ${N}`, [`${G} + ${N}`, `${N} × ${G}`, `${G} × ${G}`], `${G} groups of ${N} is ${G} × ${N}.`) }];
};

/** groupsTotal, hard: words only. */
export const bagsWordsQuestion = (): TestQuestion[] => {
  const [G, N] = drawEqual();
  return [{ visual: null, difficulty: "hard", step: n(`${G} bags. ${N} in each bag. How many in all?`, G * N, `${G} × ${N} = ${G * N}.`) }];
};

/**
 * pickPicture, medium: the picture's × sentence (N × G is a choice, C1-07), or
 * in half the sittings two bag pictures: "Which picture is G × N?", then the
 * total (the same for both pictures, so part 2 gives nothing away).
 */
export const pickPictureQuestion = (): TestQuestion[] => {
  if (Math.random() < 0.5) {
    const [G, N] = drawBothWays();
    const aFirst = Math.random() < 0.5;
    return [
      {
        visual: twoBagsPics(G, N, aFirst),
        difficulty: "medium",
        step: ch(`Which picture is ${G} × ${N}?`, aFirst ? "Picture A" : "Picture B", [aFirst ? "Picture B" : "Picture A"], `${G} × ${N} is ${G} groups of ${N}: ${G} bags.`),
        followUp: n(`${G} × ${N} = ☐`, G * N, `${G} × ${N} = ${G * N}.`),
      },
    ];
  }
  const [G, N] = drawEqual({ bags: true });
  return [{ visual: bagsPic(G, N), difficulty: "medium", step: ch("Which one means this picture?", `${G} × ${N}`, [`${G} + ${N}`, `${N} × ${G}`], `${G} groups of ${N} is ${G} × ${N}.`) }];
};

export const whatMultiplicationMeansTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([groupsTotalQuestion, meansGroupsQuestion, equalOrNotQuestion, arrayTotalQuestion, pickPictureQuestion, groupsWriteQuestion, equalOrNotQuestion2, whichMeansQuestion, arrayMissingQuestion, bagsWordsQuestion], { pairs: true }),
  passScore: 9,
};
