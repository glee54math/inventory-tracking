import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { fillIn } from "../../../shared/components/groupsSentence";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { YN, checkPic, claimRight, hold, num, planVisual, yesNo } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { arrayFrames, listFrames, middleFrames, multEachFrames, pairsArrays } from "../diagrams/fmScenes";
import { STOP_RULE, mayaPrompt, mayaStopPrompt, pickStep, rPair, registerLike, stopSteps, withLike } from "../fmKit";
import { FactorListCheck, STOP_VERSIONS, listStep, stopReasons, type StopVersion } from "../listBoard";
import { CHECKER, COUNT_KINDS, LIST_POOLS, MENTAL, isFactorPad, coin, drawFrom, factorCount, factorList, factorPairs, mayaN, pairCount, pick, placeHint, randInt, shuffled, type ListKind } from "../lib/fmLogic";
import { factorPairsTest } from "./FactorPairsTest";

// ============================================================================
// Unit 2: Factor Pairs (4.OA.4). Rebuilt 2026-12-13 from Mr. Lee's mockup
// answers: 4B (factor, factor pair, product taught with 3 rows of 4 and asked
// in the Check), 5A (arrays of squares up to 48, a labeled box past that, no
// rainbow), 6A + 7A (the list: 1, 2, 3, … in order, one line each, ✓ / ✗ /
// 🛑, the other half), 8A (the Test's whole list).
// Watch numbers: 12, 36, 24, 72. Check numbers: 18, 20, 40, 30.
// Round 1 (2026-12-13): the middle (6 rows of 6) explains the stop (C1-08); "the other factor"
// (Mr. Lee Q2); every list ends with all the factors (C1-20); near 100 half as often (Q1);
// some lists show the whole board so the student stops on their own (C1-07); "Factor or multiple?"
// varies its words and asks real work (C1-06, C1-28); decision-only explains (C1-02).
// Stop redesign (Mr. Lee 2026-12-16/17, stop-mockup + v2): the list is listBoard.tsx: only ✓ / ✗, the
// division shown, the student taps "I found them all ✋" (right from the last pair on), lines past the
// stop are never wrong, the All factors boxes grow. "Does Maya need to try 5?" checks the stop.
// ============================================================================

export const UNIT_ID = "factorPairs";

export const LOOK = {
  rect: { target: "u2-rect", label: "Explore: 3 rows of 4", say: "Look here. Equal rows show a factor pair." },
  words: { target: "u2-words", label: "Explore: 3 rows of 4", say: "Look here. Which numbers do we multiply? What do we get?" },
  list: { target: "u2-list", label: "Explore: the factor pairs of 36", say: "Look here. Try 1, 2, 3 and so on, in order. Write one line for each number." },
  // Round 4 (D1, Mr. Lee 2026-12-15): the stop is "the other number is one you already tried".
  stop: { target: "u2-stop", label: "Explore: why we stop (6 rows of 6)", say: "Look here. Find the other number. Stop when it is one you already tried." },
  count: { target: "u2-count", label: "Explore: the factor pairs of 36", say: "Look here. Count the check ✓ lines one by one. Each one is a factor pair." },
  each: { target: "u2-each", label: "Explore: 24 is a multiple of each factor", say: "Look here. A number is a multiple of each of its factors." },
  half: { target: "u2-half", label: "Explore: when to stop (72)", say: "Look here. 72 ÷ 9 = 8, and 8 was already tried. So we stop." },
};

// Watch A: 3 rows of 4 (the words), then every rectangle for 12.
const exArr = arrayFrames(3, 4, { teach: true });
const exRects = pairsArrays(12, [
  [1, 12],
  [2, 6],
  [3, 4],
]);
const exA = { frames: [...exArr.frames, ...exRects.frames], words: exArr.at.words![0], rects: exArr.frames.length + exRects.at.pair[0] };
// Round 4, item 6: the 36 list counts its pairs one by one before "36 has 5 factor pairs".
const ex36 = listFrames(36, "pairs", { all: true, countUp: true });
// C1-08 (round 4, D1): after the list, 6 rows of 6 show why the stop works (6 meets itself; the pairs turn around).
const mid36 = middleFrames(6);
const ex36All = { frames: [...ex36.frames, ...mid36.frames], stop: ex36.frames.length + mid36.at.start };
const ex24 = multEachFrames(24);
const ex72 = listFrames(72, "pairs");

function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="3 rows of 4, then the factor pairs of 36"
      examples={[
        { id: "rows", label: "3 rows of 4", spot: LOOK.rect.target, lookFrom: exArr.at.total, frames: exA.frames, moreSpots: [{ spot: LOOK.words.target, lookFrom: exA.words }] },
        {
          id: "list36",
          label: "The factor pairs of 36",
          spot: LOOK.list.target,
          lookFrom: ex36.at.lines[0],
          frames: ex36All.frames,
          moreSpots: [
            { spot: LOOK.stop.target, lookFrom: ex36All.stop },
            { spot: LOOK.count.target, lookFrom: ex36.at.countUp![0] },
          ],
        },
        { id: "each24", label: "24 is a multiple of each factor", spot: LOOK.each.target, lookFrom: ex24.at.lines[0], frames: ex24.frames },
        { id: "half72", label: "When to stop (72)", spot: LOOK.half.target, lookFrom: ex72.at.lines[ex72.at.lines.length - 1], frames: ex72.frames },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING
// ============================================================================

/** Unit 2 Check Q3 (round 5, C5-12): 40 after 5 × 8, try 7 (its stop line). The reasons in a fixed order (a Check draws nothing). */
const V40: StopVersion = { n: 40, found: [[1, 40], [2, 20], [4, 10], [5, 8]], next: 7, yes: false };
const CHECK_WHY_ORDER = [2, 0, 3, 1];

function Check({ onComplete }: { onComplete?: () => void }) {
  const a18 = arrayFrames(3, 6, { teach: true });
  const b18 = arrayFrames(2, 9);
  // Round 4, item 5 (rule D4): the pairs of 6, shown and counted, before a harder count.
  const p6 = pairsArrays(6, [
    [1, 6],
    [2, 3],
  ]);
  const f40 = listFrames(40, "pairs", { all: true });
  const a30 = arrayFrames(5, 6, { teach: true });
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            // Scratch paper (2026-12-15): a times fact and the words, so mental math (no pad).
            scratch={MENTAL("cfuWords")}
            prompt="18 squares in 3 equal rows. 3 rows of ☐"
            answer={6}
            tone="b"
            picture={checkPic(a18.frames, { ask: a18.at.start, from: a18.at.rows[0], to: a18.at.total, ring: idStarts("arr") }, { label: "18 squares in 3 rows" })}
            nudge="Share 18 into 3 equal rows. How many in each row?"
            why={{ 15: "3 × 5 = 15. That is not 18.", 9: "That would be 2 rows." }}
            showText="Watch: 3 rows of 6 make 18."
            praise="Yes! 3 × 6 = 18."
            look={LOOK.rect}
            then={[
              {
                prompt: "3 × 6 = 18. What is 18 called?",
                answer: "product",
                options: [
                  { id: "product", label: "the product" },
                  { id: "factor", label: "a factor" },
                ],
                picture: checkPic(a18.frames, { ask: a18.at.total, from: a18.at.words![1], to: a18.at.words![1] }),
                nudge: "Factors are the numbers we multiply. What is the answer called?",
                why: { factor: "3 and 6 are what we multiply. 18 is the answer." },
                showText: "Watch: 18 is the answer. It is the product.",
                praise: "Yes! 18 is the product.",
                look: LOOK.words,
              },
              {
                prompt: "What are 3 and 6?",
                answer: "factors",
                options: [
                  { id: "factors", label: "factors of 18" },
                  { id: "products", label: "products of 18" },
                ],
                picture: checkPic(a18.frames, { ask: a18.at.words![1], from: a18.at.words![0], to: a18.at.words![2] }),
                nudge: "3 and 6 are the numbers we multiply.",
                why: { products: "The product is 18, the answer. What do we call 3 and 6?" },
                showText: "Watch: 3 and 6 are factors of 18. They are a factor pair.",
                praise: "Yes! 3 and 6 are a factor pair of 18.",
                look: LOOK.words,
              },
              {
                // Round 4, item 5 (Mr. Lee): the word is the point: "factor pair" or "multiple".
                prompt: "2 × 9 = 18. 2 and 9 are a ☐ of 18.",
                answer: "pair",
                options: [
                  { id: "pair", label: "factor pair" },
                  { id: "multiple", label: "multiple" },
                ],
                picture: checkPic(b18.frames, { ask: b18.at.total, from: b18.at.rows[0], to: b18.at.total }),
                nudge: "2 and 9 are two numbers we multiply to get 18. What are two factors like that called?",
                why: { multiple: "A multiple is what skip counting lands on, like 18. 2 and 9 are the numbers we multiply." },
                showText: "Watch: 2 rows of 9 make 18. 2 and 9 are a factor pair of 18.",
                praise: "Yes! 2 and 9 are a factor pair of 18.",
                look: LOOK.words,
              },
              {
                // Round 4, item 5 (rule D4): an easy count with the pairs on screen.
                prompt: "6 = 1 × 6 and 6 = 2 × 3. 6 has ☐ factor pairs.",
                answer: 2,
                tone: "c",
                picture: checkPic(p6.frames, { ask: p6.at.pair[1], from: p6.at.pair[0], to: p6.at.end }),
                nudge: "Count the ways to make 6: 1 × 6 is one pair. 2 × 3 is another.",
                why: { 4: "4 is the number of factors: 1, 2, 3 and 6. Count the pairs.", 1: "Look again. 2 × 3 = 6 is a pair too.", 3: "Count again: 1 and 6, then 2 and 3." },
                showText: "Watch: 1 and 6 is 1 pair. 2 and 3 is 2 pairs. 6 has 2 factor pairs.",
                praise: "Yes! 6 has 2 factor pairs: 1 and 6, 2 and 3.",
                look: LOOK.count,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          // C1-20: the Check's list ends with every factor, smallest to biggest. Stop redesign: the new board.
          <FactorListCheck
            n={2}
            num={20}
            // Round 5, E5-07 + E5-06: the first board says how to fill a line, and frames the button's name.
            prompt="Find every factor pair of 20. Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. When you have every pair, tap the hand button: I found them all."
            looks={{ line: LOOK.list, stop: LOOK.stop, count: LOOK.count }}
            praise="Yes! 20 has 3 factor pairs: 1 × 20, 2 × 10 and 4 × 5."
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt={mayaPrompt(CHECKER.u2, 40, [
              [1, 40],
              [2, 20],
              [4, 10],
              [5, 8],
            ])}
            // Round 7, C7-03: the show-it stops at Try 6, so it never shows the later "Check it" answer (40 ÷ 7).
            showPicture={checkPic(f40.frames, { ask: f40.at.start, from: f40.at.lines[0], to: f40.at.lines[5] })("show")}
            options={YN}
            answer="yes"
            why={{ no: "Make the list. Try 1, 2, 3 and so on. Is there a pair she does not have?" }}
            showText={`Watch: 3 and 6 are not factors. ${CHECKER.u2} has every pair.`}
            praise={`Yes! ${CHECKER.u2} found every pair.`}
            look={LOOK.list}
            then={[
              // Round 6 (C6-01 option B, C6-03 + E6-07): the decision first, with what Maya tried; then
              // "Why?"; then the division as the check. 7 is 40's stop line, so No is true and "less than
              // 7" is a true reason. Nothing asked shows the Try 7 line (it holds the answers).
              {
                prompt: `${CHECKER.u2} tried 1 to 6. Does ${CHECKER.u2} need to try 7?`,
                answer: "no",
                options: YN,
                // Round 7, C7-03: help gives the reason by size, with no quotient (the "Check it" box asks it),
                // over the list to Try 6. E7-02: the wrong-tap line names the slip; the nudge asks.
                picture: checkPic(f40.frames, { ask: f40.at.lines[5], from: f40.at.lines[5], to: f40.at.lines[5] }),
                nudge: "Find 40 ÷ 7. Is the other number bigger than 7, or one Maya already tried?",
                why: { yes: "Yes means Maya is not done. Check the other number for 7 first." },
                showText: "Watch: 7 × 7 = 49. That is more than 40. So the other number for 7 is less than 7. Maya already tried that number.",
                praise: "Right! Maya does not need to try 7.",
                look: LOOK.half,
              },
              {
                prompt: "Why?",
                answer: "r0",
                options: CHECK_WHY_ORDER.map((k) => ({ id: `r${k}`, label: stopReasons(V40, CHECKER.u2)[k] })),
                picture: checkPic(f40.frames, { ask: f40.at.lines[5], from: f40.at.lines[5], to: f40.at.lines[5] }),
                nudge: "Find 40 ÷ 7. Is the other number bigger than 7, or less?",
                why: { r1: "Bigger means Maya is not done. Divide to check.", r2: "Maya can stop once the other number is less than the number tried.", r3: "The other number is 7 only when 7 × 7 = 40. Is it?" },
                showText: "Watch: 7 × 7 = 49. That is more than 40. So the other number for 7 is less than 7. Every pair from here is one Maya already has, turned around.",
                praise: "Yes! The other number for 7 is less than 7. Maya already has every pair.",
                look: LOOK.half,
              },
              {
                // Round 4 (D1): the other number for 7, typed. Round 6: now the check that shows the answer.
                prompt: "Check it: 40 ÷ 7 = ☐ R ☐",
                answer: "5 R 5",
                pair: " R ",
                tone: "c",
                picture: checkPic(f40.frames, { ask: f40.at.lines[5], from: f40.at.lines[6], to: f40.at.lines[6] }),
                nudge: "7 × 5 = 35. How many more to get to 40?",
                why: {
                  "6 R 2": "7 × 6 = 42. That is more than 40.",
                  "4 R 12": "The remainder must be less than 7. One more group of 7 still fits.",
                  "5 R 3": "7 × 5 = 35. Count on from 35 to 40.",
                  "5 R 7": "The remainder must be less than 7.",
                  "5 R 0": "7 × 5 = 35, not 40. Something is left over.",
                },
                showText: "Watch: 7 × 5 = 35. 5 more make 40. 40 ÷ 7 = 5 R 5.",
                praise: "Yes! 40 ÷ 7 = 5 R 5. 5 is less than 7, and Maya already tried 5.",
                look: LOOK.stop,
              },
              {
                prompt: "How many factors does 40 have?",
                answer: 8,
                tone: "c",
                picture: checkPic(f40.frames, { ask: f40.at.count, from: f40.at.all!, to: f40.at.all! }),
                nudge: "Each pair gives 2 factors. Count them: 1, 40, 2, 20, and so on.",
                why: { 4: "4 is the number of pairs. Each pair has 2 factors." },
                showText: "Watch: 1, 2, 4, 5, 8, 10, 20, 40. That is 8 factors.",
                praise: "Yes! 40 has 8 factors.",
                look: LOOK.count,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            scratch={MENTAL("cfuFactorOrMultiple")}
            prompt="5 × 6 = 30. Which is true?"
            picture={<Still frames={a30.frames} k={a30.at.total} label="5 rows of 6" />}
            showPicture={checkPic(a30.frames, { ask: a30.at.total, from: a30.at.rows[0], to: a30.at.total })("show")}
            // Round 2, C2-02: here the right sentence is the "multiple" one (Practice and the Test take
            // turns), and its wrong twin uses the same numbers the other way round.
            options={[
              { id: "multiple", label: "30 is a multiple of 6" },
              { id: "factor", label: "30 is a factor of 6" },
            ]}
            answer="multiple"
            why={{ factor: "30 is the product, the answer. Skip count by 6. Do you land on 30?" }}
            showText="Watch: 6, 12, 18, 24, 30. We land on 30."
            praise="Yes! 30 is a multiple of 6."
            look={LOOK.each}
            then={[
              {
                // E2-02: the next step asks about the other factor, a new fact.
                prompt: "5 is a ☐ of 30.",
                answer: "factor",
                options: [
                  { id: "multiple", label: "multiple" },
                  { id: "factor", label: "factor" },
                ],
                picture: checkPic(a30.frames, { ask: a30.at.total, from: a30.at.words![0], to: a30.at.words![0] }),
                nudge: "Is 5 one of the numbers we multiply to get 30?",
                why: { multiple: "5 is one of the numbers we multiply. 30 is the product." },
                showText: "Watch: 5 and 6 are factors of 30.",
                praise: "Yes! 5 is a factor of 30.",
                look: LOOK.words,
              },
              {
                // C1-06: real work, not a printed number. C2-13: the nudge fits the picture (skip count by 3).
                prompt: "30 is also a multiple of 3. 3 × ☐ = 30",
                answer: 10,
                tone: "b",
                picture: checkPic(a30.frames, { ask: a30.at.total, from: a30.at.rows[0], to: a30.at.total }),
                nudge: "Skip count by 3: 3, 6, 9 and so on, up to 30. How many 3s?",
                why: { 6: "3 × 6 = 18. That is not 30.", 5: "3 × 5 = 15. That is not 30.", 9: "3 × 9 = 27. Try one more." },
                showText: "Watch: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30. That is 10 threes.",
                praise: "Yes! 3 × 10 = 30.",
                look: LOOK.each,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <Check onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const U2_BUCKETS = ["list", "allFound", "words", "count"];
// Round 1, C1-09 (Mr. Lee Q1): near-100 lists come half as often (1 turn in 8, not 1 in 4).
const LIST_KINDS: ListKind[] = ["few", "many", "square", "near100", "few", "many", "square", "many"];
let listTurn = randInt(0, LIST_KINDS.length - 1);
/** The list kinds take turns: few pairs, many pairs, a square; near 100 one turn in 8. */
export const drawListN = () => pick(LIST_POOLS[LIST_KINDS[listTurn++ % LIST_KINDS.length]]);

/**
 * The whole list (6A): pairs, the count, then every factor (round 1, C1-20: always). Stop redesign
 * (Mr. Lee 2026-12-17): one board (listBoard.tsx) that gives its own help line by line; no picture.
 */
function listProblem(): Problem {
  const n = drawListN();
  // Round 5, E5-07 + E5-06.
  const st = listStep(n, "pairs", "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. When you have every pair, tap the hand button: I found them all.");
  return {
    title: "Factor pairs",
    bucket: "list",
    story: `Find every factor pair of ${n}. Try 1, 2, 3 and so on, one line at a time.`,
    steps: [st],
    visual: () => null,
    wrapUp: `${n}: ${factorPairs(n).map(([a, b]) => `${a} × ${b}`).join(", ")}. All factors: ${factorList(n).join(", ")}.`,
  };
}

/**
 * "Does Maya need to try 5?" (Mr. Lee 2026-12-16, stop-mockup Q5): the Test's stop question, practiced
 * (one draw in 3 of "Did Maya find them all?"). Round 6 (C6-01 option B): the decision, "Why?", then
 * the typed "Check it: 72 ÷ 6 = ☐" (fmKit `stopSteps`). The story says what she tried (E5-10). C6-06:
 * "Try one like it" after help draws another stop question (`withLike`).
 */
function stopProblem(): Problem {
  const v = pick(STOP_VERSIONS);
  const who = CHECKER.u2;
  const t = v.next;
  const q = v.n / t;
  const steps: Step[] = stopSteps(v, who, { kind: "pairs" });
  return withLike(
    {
      title: `Does ${who} need to try more?`,
      bucket: "allFound",
      story: mayaStopPrompt(who, v, false),
      steps,
      visual: () => null,
      // Round 6 (C6-04): the wrap-up says what the whole check shows.
      wrapUp: v.yes ? `${t} × ${q} is a new pair. ${who} needs to try ${t}.` : `${Math.floor(q)} is less than ${t}. ${who} has every pair of ${v.n}.`,
    },
    stopProblem,
    "u2Stop"
  );
}
// Round 7 (C7-06): a retry owed across a reload finds this maker by name.
registerLike("u2Stop", stopProblem);

/** Did Maya find them all? (Right about half the time; a wrong list misses one pair, never 1 and n.) */
function allFoundProblem(): Problem {
  if (coin(1 / 3)) return stopProblem();
  // Round 2, C2-08: 3-pair numbers too, the pool drawn first, so "How many factors?" is not 8 most of the time.
  const n = mayaN();
  const pairs = factorPairs(n);
  const right = coin();
  const missing = right ? null : pick(pairs.slice(1));
  const shown = pairs.filter((p) => p !== missing);
  const who = CHECKER.u2;
  const { frames, at } = listFrames(n, "pairs", { all: true });
  const steps: Step[] = [
    // Round 1, C1-02: the explain says only the decision; the follow-up's numbers stay in its own explain.
    yesNo(`Did ${who} find them all?`, right, {
      hint: `Make the list. Try 1, 2, 3 and so on, in order. ${STOP_RULE} Is any pair missing?`,
      explain: right ? `Yes! ${who} found every pair.` : "Right! One pair is missing.",
    }),
    right
      ? num(`How many factors does ${n} have?`, factorCount(n), {
          hint: "Each pair gives 2 factors. A pair like 6 and 6 uses the same number twice, so it gives just 1.",
          explain: `${factorList(n).join(", ")}. That is ${factorCount(n)} factors.`,
          diagnose: (v) => (v === pairs.length ? "That is the number of pairs. Count the factors." : null),
        })
      : fillIn("Find the missing pair.", [{ blank: missing![0] }, " × ", { blank: missing![1] }, ` = ${n}`], {
          hint: `Try ${missing![0] > 2 ? `the numbers from 2 to ${missing![0]}` : "each number in order"}. Which one is a factor, but not on the list?`,
          explain: `${missing![0]} × ${missing![1]} = ${n}.`,
          accept: (t) => t[0] === missing![1] && t[1] === missing![0],
        }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.lines[0], to: at.lines[at.lines.length - 1], playOnMiss: true },
    right ? { ask: at.count, from: at.all!, to: at.all! } : { ask: at.start, from: at.lines[0], to: at.lines[at.lines.length - 1] },
  ];
  hold(steps, frames, plan);
  // E1-23: her list on its own lines, so no sentence runs long.
  return { title: `Did ${who} find them all?`, bucket: "allFound", story: mayaPrompt(who, n, shown, false), steps, visual: planVisual(frames, plan, { words: coin(), label: `The list for ${n}` }), wrapUp: `${n}: ${pairs.map(([a, b]) => `${a} × ${b}`).join(", ")}.` };
}

/** The factors of n other than 1, a, b and n (round 1, C1-06: "n is also a multiple of c"). */
const otherFactors = (n: number, a: number, b: number) => factorList(n).filter((c) => c !== 1 && c !== n && c !== a && c !== b);

/**
 * "Which is true?" (round 2, C2-02): the right sentence says "factor" or "multiple" about equally
 * often. The pair is one of: b factor / b multiple of n; n multiple / n factor of b; the same word
 * both ways round ("n is a factor of b" / "b is a factor of n", and with "multiple"). Shared with the
 * Test (kept here, no import cycle: the Test has its own copy).
 */
export function whichTrue(n: number, b: number): { choices: string[]; correct: number; right: string; bigFirst: boolean } {
  const [right, wrong] = pick([
    [`${b} is a factor of ${n}`, `${b} is a multiple of ${n}`],
    [`${n} is a multiple of ${b}`, `${n} is a factor of ${b}`],
    [`${b} is a factor of ${n}`, `${n} is a factor of ${b}`],
    [`${n} is a multiple of ${b}`, `${b} is a multiple of ${n}`],
  ]);
  const choices = shuffled([right, wrong]);
  return { choices, correct: choices.indexOf(right), right, bigFirst: right.startsWith(`${n} is `) };
}

/**
 * The words (4B): factor, multiple, product. Round 1: step 2 asks either way round, buttons shuffled
 * (C1-06); step 3 is work the story does not print ("n is also a multiple of c. c × ☐ = n"). About a
 * third of the draws are the Test's plain "Is d a factor of n?" (C1-28), with no picture (as on the Test).
 * Round 2: step 1's right sentence varies (C2-02); step 2 asks about the OTHER factor, a (E2-02), so
 * step 1's chip never answers it (a ≠ b).
 */
function wordsProblem(): Problem {
  if (coin(1 / 3)) return isFactorProblem();
  let a = 0;
  let b = 0;
  let n = 0;
  do {
    a = randInt(3, 9);
    b = randInt(3, 9);
    n = a * b;
  } while (a === b || !otherFactors(n, a, b).length);
  const c = pick(otherFactors(n, a, b));
  const { frames, at } = arrayFrames(a, b, { teach: true });
  const wt = whichTrue(n, b);
  // Round 3 (English out-of-lane): step 2 asks the OTHER relation from step 1's right sentence ("9 is a
  // factor of 63" → "63 is a ☐ of 7"), so copying step 1's word order never answers it.
  const bigFirst = !wt.bigFirst;
  const words = shuffled(["factor", "multiple"]);
  const word = bigFirst ? "multiple" : "factor";
  const q = n / c;
  const steps: Step[] = [
    pickStep(`${a} × ${b} = ${n}. Which is true?`, wt.choices, wt.correct, { hint: "Factors are the numbers we multiply. Multiples are what skip counting lands on.", explain: "Yes! That one is true." }),
    pickStep(bigFirst ? `${n} is a ☐ of ${a}.` : `${a} is a ☐ of ${n}.`, words, words.indexOf(word), {
      hint: bigFirst ? `Skip count by ${a}. Do you land on ${n}?` : `Is ${a} one of the numbers we multiply to get ${n}?`,
      explain: bigFirst ? `${n} is a multiple of ${a}.` : `${a} is a factor of ${n}.`,
    }),
    num(`${n} is also a multiple of ${c}. ${c} × ☐ = ${n}`, q, {
      hint: q > 10 ? `How many groups of ${c} make ${n}? ${placeHint(n, c)}` : `Skip count by ${c} to ${n}. How many skips?`,
      explain: `${c} × ${q} = ${n}.`,
      diagnose: (v) => (v === a || v === b ? `${c} × ${v} = ${c * v}. That is not ${n}.` : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.total, from: at.words![0], to: at.words![0] },
    { ask: at.total, from: at.rows[0], to: at.total },
    { ask: at.total, from: at.rows[0], to: at.total },
  ];
  hold(steps, frames, plan);
  return { title: "Factor or multiple?", bucket: "words", story: `${a} rows of ${b} make ${n}.`, steps, visual: planVisual(frames, plan, { words: coin(), label: `${a} rows of ${b}` }), wrapUp: a === b ? `${a} and ${c} are factors of ${n}. ${n} is a multiple of each one.` : `${a}, ${b} and ${c} are factors of ${n}. ${n} is a multiple of each one.` };
}

/** "Is d a factor of n?" (C1-28: the Test's isFactorQ practiced): Yes about half; then the other factor, or what is left over. */
function isFactorProblem(): Problem {
  const yes = claimRight();
  const n = pick(LIST_POOLS.many);
  const fs = factorList(n).filter((v) => v > 2 && v < 10);
  const nots = [3, 4, 5, 6, 7, 8, 9].filter((v) => n % v !== 0);
  const d = yes || !nots.length ? pick(fs.length ? fs : [2]) : pick(nots);
  const isF = n % d === 0;
  const q = Math.floor(n / d);
  const share = q > 10 ? ` ${placeHint(n, d)}` : "";
  const steps: Step[] = [
    yesNo(`Is ${d} a factor of ${n}?`, isF, {
      hint: `Share ${n} into groups of ${d}.${share} Is anything left over?`,
      explain: isF ? "Yes! Nothing is left over." : "Right! Something is left over.",
    }),
    isF
      ? num(`${d} × ☐ = ${n}`, q, { hint: `How many groups of ${d} make ${n}?${share}`, explain: `${d} × ${q} = ${n}.` })
      : rPair(n, d, { hint: `How many full groups of ${d}?${share} What is left over?` }),
  ];
  // E2-15: no story (it only repeated the question).
  return { title: "Is it a factor?", bucket: "words", scratch: isFactorPad(n, d), story: "", steps, visual: () => null, wrapUp: isF ? `${d} × ${q} = ${n}. ${d} is a factor of ${n}.` : `${n} ÷ ${d} = ${q} R ${n % d}. ${d} is not a factor of ${n}.` };
}

/** How many factor pairs, then how many factors (no list on the screen; the list comes as help). */
function countProblem(): Problem {
  // Round 2, C2-08: the pool first (few, 3 pairs, many, many, square), so 2 pairs is not most draws.
  const n = drawFrom(COUNT_KINDS);
  const { frames, at } = listFrames(n, "pairs", { all: true });
  const pc = pairCount(n);
  const steps: Step[] = [
    num(`How many factor pairs does ${n} have?`, pc, {
      hint: `Make the list on paper. Try 1, 2, 3 and so on, in order. ${STOP_RULE}`,
      explain: `${factorPairs(n).map(([a, b]) => `${a} × ${b}`).join(", ")}. That is ${pc}.`,
      // Round 4, item 26: the common slips get their own line.
      diagnose: (v) => (v === factorCount(n) ? "That is the number of factors. Count the pairs." : v === pc + 1 ? "One pair too many. Is one pair written twice, like 4 × 9 and 9 × 4?" : v === pc - 1 ? "One pair is missing. Did you try every number up to the stop?" : null),
    }),
    num(`How many factors does ${n} have?`, factorCount(n), {
      hint: "Each pair gives 2 factors. A pair like 4 and 4 uses the same number twice, so it gives just 1.",
      explain: `${factorList(n).join(", ")}. That is ${factorCount(n)} factors.`,
      diagnose: (v) => (v === pc ? "That is the number of pairs. Count the factors." : v === 2 * pc && factorCount(n) !== v ? "One pair uses the same number twice. Count that number once." : null),
    }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.lines[0], to: at.count },
    { ask: at.count, from: at.all!, to: at.all! },
  ];
  hold(steps, frames, plan);
  return { title: "How many?", bucket: "count", story: `The factors of ${n}.`, steps, visual: planVisual(frames, plan, { words: true, label: `The list for ${n}` }), wrapUp: `${n} has ${pc} factor ${pc === 1 ? "pair" : "pairs"} and ${factorCount(n)} factors.` };
}

export const factorPairsUnit: Unit = {
  id: UNIT_ID,
  title: "Factor Pairs",
  goal: "Find every factor pair of a number up to 100. Try 1, 2, 3 and so on, in order. Know when you have them all.",
  standard: "4.OA.4",
  keyIdea: (
    <>
      <p>3 × 4 = 12. 3 and 4 are factors. They are a factor pair. 12 is the product.</p>
      <p>Try 1, 2, 3 in order. For each number, find the other number. When the other number is one you already tried, you have every pair.</p>
    </>
  ),
  preview: () => <Still frames={exArr.frames} k={exArr.at.total} label="3 rows of 4 squares" />,
  Explore,
  requiresIntro: true,
  // Scratch paper pilot (Mr. Lee 2026-12-15): Practice, the Check and the Test.
  scratch: true,
  problems: [
    { label: "Factor pairs", make: () => listProblem(), buckets: ["list"] },
    { label: `Did ${CHECKER.u2} find them all?`, make: () => allFoundProblem(), buckets: ["allFound"] },
    // Scratch paper: the words are mental math; its "Is d a factor of n?" draws set their own flag.
    { label: "Factor or multiple?", make: () => wordsProblem(), buckets: ["words"], scratch: MENTAL("words") },
    { label: "How many?", make: () => countProblem(), buckets: ["count"] },
  ],
  requiredBuckets: [...U2_BUCKETS],
  test: factorPairsTest,
};
