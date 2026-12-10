import { pick } from "../../../shared/lib/math";
import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { groupScene, shareScene } from "../diagrams/dwScenes";
import { NAMES, ROW_THINGS, THINGS, drawRows, drawShare, yesNoSlots } from "../dwLogic";
import { distinctQ, still, tch, tn, twoLine, tyn } from "../dwKit";

// ---------- end-of-unit test: What Division Means (rebuilt 2026-12-06) ----------
// 10 questions over every Practice bucket. Plain words (no colored words, no
// Key Idea). Pictures are still, at the "asked" step: the pile and the empty
// bags (nothing counted for the student). Yes / No questions have a follow-up
// and count only when both parts are right; Yes is right in 1 of the 2
// (yesNoSlots). No question twice (distinctQ). Imports no unit file.

const into = (prep: "in" | "on") => (prep === "on" ? "onto" : "into");

/** A share draw with the total in [lo, hi]. */
function shareIn(lo: number, hi: number): [number, number, number] {
  for (;;) {
    const d = drawShare();
    if (d[0] >= lo && d[0] <= hi) return d;
  }
}

/** shareEach, easy: the picture (pile and empty bags). */
export const sharePicQuestion = (): TestQuestion[] => {
  const [N, G, S] = shareIn(8, 24);
  const th = pick(THINGS);
  const f = shareScene(N, G, { thing: th });
  return [{ visual: still(f.frames, f.at.start, `${N} ${th.many} and ${G} ${th.boxes}`), difficulty: "easy", step: tn(`Share the ${N} ${th.many} equally ${into(th.prep)} ${G} ${th.boxes}. How many go ${th.prep} each ${th.box}?`, S, `${N} ÷ ${G} = ${S}.`) }];
};

/** groupsCount, easy: the picture (the pile). */
export const groupsPicQuestion = (): TestQuestion[] => {
  const [N, G, S] = shareIn(8, 24);
  const th = pick(THINGS);
  const f = groupScene(N, S, { thing: th });
  return [{ visual: still(f.frames, f.at.start, `${N} ${th.many}`), difficulty: "easy", step: tn(`${N} ${th.many}. Put ${S} ${th.prep} each ${th.box}. How many ${th.boxes}?`, G, `${N} ÷ ${S} = ${G}.`) }];
};

/** shareEach, words only. `hard`: totals 24 to 40. */
export const shareWordsQuestion =
  (hard = false) =>
  (): TestQuestion[] => {
    const [N, G, S] = hard ? shareIn(24, 40) : shareIn(8, 23);
    const th = pick(THINGS);
    return [{ visual: null, difficulty: hard ? "hard" : "medium", step: tn(`${N} ${th.many}. Share them equally ${into(th.prep)} ${G} ${th.boxes}. How many go ${th.prep} each ${th.box}?`, S, `${N} ÷ ${G} = ${S}.`) }];
  };

/** groupsCount, words only. */
export const groupsWordsQuestion = (): TestQuestion[] => {
  const [N, G, S] = drawShare();
  const th = pick(THINGS);
  return [{ visual: null, difficulty: "medium", step: tn(`${N} ${th.many}. Put ${S} ${th.prep} each ${th.box}. How many ${th.boxes}?`, G, `${N} ÷ ${S} = ${G}.`) }];
};

/** arrayRows, words only: how many rows, or (round 1, C1-08) how many in each row, half each. */
export const rowsQuestion = (): TestQuestion[] => {
  const [N, R, C] = drawRows();
  const noun = pick(ROW_THINGS);
  if (Math.random() < 0.5) return [{ visual: null, difficulty: "medium", step: tn(`${N} ${noun} in ${R} equal rows. How many in each row?`, C, `${N} ÷ ${R} = ${C}.`) }];
  return [{ visual: null, difficulty: "medium", step: tn(`${N} ${noun}. ${C} in each row. How many rows?`, R, `${N} ÷ ${C} = ${R}.`) }];
};

/**
 * shareEach step 1: which equation tells the story (the student decides the operation), then the
 * answer. Round 4 (C4-07, option A; E4-55 a): the same question as Practice ("Which equation tells
 * the story?", asked before the answer), so the Test asks what Practice practices. Wrong: the
 * numbers the other way round (G ÷ N), or the wrong sign (N × G or N − G). Active voice (E1-04).
 */
export const whichTellsQuestion = (): TestQuestion[] => {
  const [N, G, S] = drawShare();
  const th = pick(THINGS);
  const who = pick(NAMES);
  return [
    {
      visual: null,
      difficulty: "medium",
      step: tch(twoLine(`${who.name} shares ${N} ${th.many} equally ${into(th.prep)} ${G} ${th.boxes}.`, "Which equation tells the story?"), `${N} ÷ ${G} = ☐`, [`${G} ÷ ${N} = ☐`, pick([`${N} × ${G} = ☐`, `${N} − ${G} = ☐`])], `${N} shared ${into(th.prep)} ${G} ${th.boxes}: ${N} ÷ ${G} = ☐.`),
      followUp: tn(`How many ${th.many} go ${th.prep} each ${th.box}?`, S, `${N} ÷ ${G} = ${S}.`),
    },
  ];
};

const slot = yesNoSlots(2);
const meaningQuestion = (i: number) => (): TestQuestion[] => {
  const yes = slot(i);
  const [N, G, S] = drawShare();
  const th = pick(THINGS);
  return [
    {
      visual: null,
      difficulty: "medium",
      // Round 1 (C1-03): the answer is never printed before the follow-up types it.
      step: tyn(`${N} ${th.many}. Put ${S} ${th.prep} each ${th.box}. ${N} ÷ ${S} = ☐. Is the blank the number of ${yes ? th.boxes : `${th.many} ${th.prep} each ${th.box}`}?`, yes, `The blank is the number of ${th.boxes}.`),
      followUp: tn(`${N} ÷ ${S} = ☐`, G, `${N} ÷ ${S} = ${G}. ${G} ${th.boxes}.`),
    },
  ];
};
/** groupsCount step 2 (what the answer counts), Yes / No with a follow-up; Yes right in one of the two. */
export const meaningYesNoQuestion = meaningQuestion(0);
export const meaningYesNoQuestion2 = meaningQuestion(1);

/** twoMeanings: the same equation, two meanings. */
export const twoMeaningsQuestion = (): TestQuestion[] => {
  const [N, G, S] = drawShare();
  const th = pick(THINGS);
  const askA = Math.random() < 0.5;
  const inEach = `the ${th.many} ${th.prep} each ${th.box}`;
  const boxes = `the ${th.boxes}`;
  return [
    {
      visual: null,
      difficulty: "hard",
      // Wrong: the other story's meaning (the two meanings mixed up).
      // Round 1 (E1-14): 3 short sentences, the question last; Story B names its total.
      step: tch(
        `Story A: share ${N} ${th.many} ${into(th.prep)} ${G} ${th.boxes}. Story B: put ${N} ${th.many} ${th.prep} ${th.boxes}, ${G} ${th.prep} each ${th.box}. In Story ${askA ? "A" : "B"}, what does the answer count?`,
        askA ? inEach : boxes,
        [askA ? boxes : inEach],
        askA ? `In Story A, ${S} counts ${inEach}.` : `In Story B, ${S} counts ${boxes}.`
      ),
    },
  ];
};

export const whatDivisionMeansTest: NonNullable<Unit["test"]> = {
  // Round 5 (C5-06): the hard share (totals 24–40, few facts) is drawn first and still asked last.
  questions: distinctQ([sharePicQuestion, groupsPicQuestion, meaningYesNoQuestion, shareWordsQuestion(), groupsWordsQuestion, rowsQuestion, meaningYesNoQuestion2, whichTellsQuestion, twoMeaningsQuestion, shareWordsQuestion(true)], { drawFirst: [9] }),
  passScore: 9,
};
