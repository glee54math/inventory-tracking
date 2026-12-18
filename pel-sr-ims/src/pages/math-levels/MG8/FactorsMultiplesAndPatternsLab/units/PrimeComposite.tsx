import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { fillIn } from "../../../shared/components/groupsSentence";
import type { CellsStep, Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { YN, checkPic, hold, num, planVisual, yesNo } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { Bl, Or, Vi, groupsFrames, listFrames, pairsArrays, sieveFrames, textFrames } from "../diagrams/fmScenes";
import { drawPrimeStop, listStep, primeStopVersions, stopReasons, type StopVersion } from "../listBoard";
import { TapSetCheck, benStopPrompt, divStep, linesStep, notFactorsText, registerLike, sieveStep, sieveVisual, sortLines, sortText, stopSteps, withLike, withWhy } from "../fmKit";
import { CHECKER, MENTAL, placeHint, COMPOSITES, LOOKS_PRIME, PRIMES, PRIMES_TO_20, coin, drawBenPrime, factorPairs, listLines, pick, primeKind, primeStopAt, shuffled, smallFactor } from "../lib/fmLogic";
import { nextOneTwo, primeCompositeTest } from "./PrimeCompositeTest";

// ============================================================================
// Unit 3: Prime or Composite (4.OA.4). Rebuilt 2026-12-13 from Mr. Lee's
// mockup answers: 9A (the prime check is the same list as Unit 2, from Try 1 (round 4, D1; round 5,
// C5-03: the board's start); was first line "Even and past 2?"), 10C (the sieve is a Practice type the
// student does), 11A (the tap-the-primes-to-20 re-check every 20 solves, and
// a sort of 6 numbers). Watch numbers: 7, 8, 1, 2, 51, the sieve to 50.
// Check numbers: 1, 29 (round 4: was 23), 39, the primes to 20.
// Round 1 (2026-12-13): one prime definition (Mr. Lee Q3: "A prime has just one factor pair: 1 and
// itself. They are different numbers."; "1 = 1 × 1. The numbers are the same, so 1 is not prime.");
// replays end on the decision (C1-03); the stop question (E1-02, C1-18); spread follow-ups (C1-18);
// sieve windows from 1 now and then; "not prime and not composite" (E1-15).
// ============================================================================

export const UNIT_ID = "primeComposite";

export const LOOK = {
  // Round 2, E2-11: Mr. Lee's whole definition (Q3), and a "found" line that names its numbers.
  seven: { target: "u3-78", label: "Explore: 7 and 8", say: "Look here. A prime has just one factor pair: 1 and itself. They are different numbers." },
  eight: { target: "u3-8", label: "Explore: 7 and 8", say: "Look here. More than one factor pair means composite." },
  one: { target: "u3-1", label: "Explore: 1 and 2", say: "Look here. Count the factors of 1." },
  two: { target: "u3-2", label: "Explore: 1 and 2", say: "Look here. 2 is the only even prime." },
  // Round 4 (D1 + item 13): the prime list is the Unit 2 list, and it stops the same way. Round 5
  // (C5-03): from Try 1, as the board.
  list: { target: "u3-list", label: "Explore: Is 51 prime?", say: "Look here. Try 1, 2, 3 and so on, in order. Find the other number each time." },
  stop: { target: "u3-stop", label: "Explore: Is 37 prime?", say: "Look here. 37 ÷ 7 = 5 R 2. 5 was already tried. We can stop. We found no factor besides 1." },
  found: { target: "u3-found", label: "Explore: Is 51 prime?", say: "Look here. 3 is a factor of 51. One factor besides 1 and 51 is enough. 51 is composite." },
  // E2-19: "not crossed out", as in Practice.
  sieve: { target: "u3-sieve", label: "Explore: the primes up to 50", say: "Look here. Cross out the multiples. The numbers that are not crossed out are prime." },
};

const ex7 = pairsArrays(7, [[1, 7]], { end: "7 has just one factor pair: 1 and 7. They are different numbers. 7 is prime." });
const ex8 = pairsArrays(8, [[1, 8], [2, 4]], { end: "8 has more than one factor pair. 8 is composite." });
const ex78 = { frames: [...ex7.frames, ...ex8.frames], seven: ex7.at.end, eight: ex7.frames.length + ex8.at.end };
const ex12 = textFrames("1 and 2 are special.", [
  { node: <>1 = 1 × 1. The numbers are <Vi>the same</Vi>, so 1 is not prime.</>, say: "1 equals 1 times 1. The numbers are the same, so 1 is not prime." },
  { node: <>1 is <b>not prime</b> and <b>not composite</b>. It is neither.</>, say: "1 is not prime and not composite. It is neither." },
  // Round 2, E2-16: printed and spoken alike.
  { node: <>2 = 1 × 2. The numbers are different. 2 has just one factor pair. 2 is <Bl>prime</Bl>.</>, say: "2 equals 1 times 2. The numbers are different. 2 has just one factor pair. 2 is prime." },
  { node: <>2 is the <Or>only even prime</Or>. Every other even number has 2 as a factor.</>, say: "2 is the only even prime. Every other even number has 2 as a factor." },
  // Round 3, C3-09: a starter line, so the first frame is not an empty picture.
], { lead: <span data-tts-say="1 equals 1 times what? 2 equals 1 times what?">1 = 1 × ?&nbsp;&nbsp;&nbsp;&nbsp;2 = 1 × ?</span> });
const ex51 = listFrames(51, "prime");
// Round 4, item 9: a prime list to its stop (the Unit 2 stop, replayed here). Round 5 (C5-03): then
// "Sometimes you already know a number is prime. Then you can stop after Try 1." (Mr. Lee 2026-12-17; round 6, E6-06).
const ex37 = listFrames(37, "prime", { knowTip: true });
const exList = { frames: [...ex51.frames, ...ex37.frames], found: ex51.at.count, stop: ex51.frames.length + ex37.at.lines[ex37.at.lines.length - 1] };
const exSieve = sieveFrames(50);

function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="7 and 8, then 1 and 2"
      examples={[
        { id: "78", label: "7 and 8", spot: LOOK.seven.target, lookFrom: ex78.seven, frames: ex78.frames, moreSpots: [{ spot: LOOK.eight.target, lookFrom: ex78.eight }] },
        { id: "12", label: "1 and 2", spot: LOOK.one.target, lookFrom: ex12.at.lines[0], frames: ex12.frames, moreSpots: [{ spot: LOOK.two.target, lookFrom: ex12.at.lines[2] }] },
        {
          id: "51",
          label: "Is 51 prime? Is 37 prime?",
          spot: LOOK.list.target,
          lookFrom: ex51.at.lines[0],
          frames: exList.frames,
          moreSpots: [
            { spot: LOOK.found.target, lookFrom: exList.found },
            { spot: LOOK.stop.target, lookFrom: exList.stop },
          ],
        },
        { id: "sieve", label: "The primes up to 50", spot: LOOK.sieve.target, lookFrom: exSieve.at.one, frames: exSieve.frames },
      ]}
    />
  );
}


// ============================================================================
// CHECK FOR UNDERSTANDING (Q4 alone is the re-check every 20 solves, 11A)
// ============================================================================

/** Check Q4 and the re-check: tap every prime up to 20, then how many there are. */
export function PrimesTo20({ n, onComplete }: { n: number; onComplete?: () => void }) {
  return (
    <TapSetCheck
      n={n}
      prompt="Tap every prime from 1 to 20."
      nums={Array.from({ length: 20 }, (_, i) => i + 1)}
      answer={[...PRIMES_TO_20]}
      hint="A prime has just one factor pair: 1 and itself. They are different numbers. 1 is not prime."
      show="Watch: 2, 3, 5, 7, 11, 13, 17, 19 are the primes."
      praise="Yes! You found every prime up to 20."
      look={LOOK.sieve}
      then={(done) => (
        <TypeCheck
          n={n + 1}
          prompt="How many primes are there from 1 to 20?"
          scratch={MENTAL("primesTo20")}
          answer={8}
          tone="c"
          picture={() => null}
          nudge="Count the numbers you tapped."
          why={{ 9: "1 is not prime. Do not count it.", 7: "Count again: 2, 3, 5, 7, 11, 13, 17, 19." }}
          showText="Watch: 2, 3, 5, 7, 11, 13, 17, 19. That is 8."
          praise="Yes! 8 primes up to 20."
          look={LOOK.sieve}
          onComplete={done}
        />
      )}
      onComplete={onComplete}
    />
  );
}

/** Unit 3 Check Q2 (round 5, C5-04; round 6 order): 29 after Try 5, "Do we need to try 6?" (its stop line). The reasons in a fixed order. */
const V29: StopVersion = { n: 29, found: [[1, 29]], next: 6, yes: false };
const CHECK_WHY_ORDER = [3, 1, 0, 2];

function Check({ onComplete }: { onComplete?: () => void }) {
  // Round 4, item 9: Mr. Lee's own example, 29 (it was 23).
  const f29 = listFrames(29, "prime");
  const g39 = groupsFrames(39, 3);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            // Scratch paper (2026-12-15): a fact about 1, so mental math (no pad).
            scratch={MENTAL("cfuOne")}
            prompt="Is 1 prime, composite, or neither?"
            showPicture={checkPic(ex12.frames, { ask: ex12.at.start, from: ex12.at.lines[0], to: ex12.at.lines[1] })("show")}
            options={[
              { id: "prime", label: "prime" },
              { id: "composite", label: "composite" },
              { id: "neither", label: "neither" },
            ]}
            answer="neither"
            why={{ prime: "A prime has just one factor pair: 1 and itself. They are different numbers. Is that true for 1 × 1?", composite: "A composite has more than one factor pair. Does 1?" }}
            showText="Watch: 1 = 1 × 1. The numbers are the same, so 1 is not prime. 1 is not composite."
            praise="Yes! 1 is not prime and not composite. It is neither."
            look={LOOK.one}
            then={[
              {
                prompt: "How many factors does 1 have?",
                answer: 1,
                tone: "c",
                picture: checkPic(ex12.frames, { ask: ex12.at.start, from: ex12.at.lines[0], to: ex12.at.lines[0] }),
                nudge: "1 = 1 × 1. List the different factors.",
                why: { 2: "1 × 1 is the same factor twice. Count it once." },
                showText: "Watch: 1 = 1 × 1. The only factor of 1 is 1.",
                praise: "Yes! 1 has just one factor.",
                look: LOOK.one,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          // Round 5, C5-04: the list from Try 1 (as the board); the stop is asked the Unit 2 way
          // ("Do we need to try 6?" + "Why?"), never "At 6 we stop". f29.at.lines[d - 1] is Try d.
          <PickCheck
            n={2}
            prompt="Is 29 prime?"
            picture={<Still frames={f29.frames} k={f29.at.start} label="The list for 29" />}
            // Round 7, C7-03: the show-it stops at Try 5, so it never shows the later "Check it" answer (29 ÷ 6).
            showPicture={checkPic(f29.frames, { ask: f29.at.start, from: f29.at.lines[0], to: f29.at.lines[4] })("show")}
            options={YN}
            answer="yes"
            why={{ no: "Try 1, 2, 3 and so on. Is any of them a factor of 29, besides 1?" }}
            showText="Watch: 1 × 29 = 29. 2, 3, 4 and 5 are not factors. We can stop at 6. 29 is prime."
            praise="Yes! 29 is prime."
            look={LOOK.list}
            then={[
              {
                // C1-24: a step checks the work. Round 4 (own-test check 10): both boxes are blanks.
                prompt: "Is 3 a factor of 29? 29 ÷ 3 = ☐ R ☐",
                answer: "9 R 2",
                pair: " R ",
                tone: "c",
                picture: checkPic(f29.frames, { ask: f29.at.lines[1], from: f29.at.lines[2], to: f29.at.lines[2] }),
                nudge: "How many groups of 3 fit in 29? What is left over?",
                why: { "9 R 1": "3 × 9 = 27. 29 − 27 is more than 1.", "10 R 0": "3 × 10 = 30. That is more than 29.", "8 R 5": "The remainder must be less than 3. One more group of 3 still fits.", "9 R 3": "The remainder must be less than 3." },
                showText: "Watch: 3 × 9 = 27. 2 more make 29. 29 ÷ 3 = 9 R 2.",
                praise: "Yes! 2 is left over. 3 is not a factor of 29.",
                look: LOOK.list,
              },
              // Round 6 (C6-01 option B, E6-02): the decision first ("Do we need to try 6?"), then "Why?",
              // then the division as the check. Nothing asked shows the Try 6 line (it holds the answers).
              {
                // Round 7: E7-05 ("1 to 5", as everywhere); C7-03 (help gives the reason by size, no quotient,
                // over the list to Try 5); E7-02 (the wrong-tap line names the slip; the nudge asks).
                prompt: "We tried 1 to 5. Do we need to try 6?",
                answer: "no",
                options: YN,
                picture: checkPic(f29.frames, { ask: f29.at.lines[4], from: f29.at.lines[4], to: f29.at.lines[4] }),
                nudge: "Find 29 ÷ 6. Is the other number bigger than 6, or one we already tried?",
                why: { yes: "Yes means we are not done. Check the other number for 6 first." },
                showText: "Watch: 6 × 6 = 36. That is more than 29. So the other number for 6 is less than 6. We already tried that number.",
                praise: "Right! We do not need to try 6.",
                look: LOOK.stop,
              },
              {
                prompt: "Why?",
                answer: "r0",
                options: CHECK_WHY_ORDER.map((k) => ({ id: `r${k}`, label: stopReasons(V29, "We")[k] })),
                picture: checkPic(f29.frames, { ask: f29.at.lines[4], from: f29.at.lines[4], to: f29.at.lines[4] }),
                nudge: "Find 29 ÷ 6. Is the other number bigger than 6, or less?",
                why: { r1: "Bigger means we are not done. Divide to check.", r2: "We can stop once the other number is less than the number tried.", r3: "The other number is 6 only when 6 × 6 = 29. Is it?" },
                showText: "Watch: 6 × 6 = 36. That is more than 29. So the other number for 6 is less than 6. We can stop.",
                praise: "Yes! The other number for 6 is less than 6. We can stop.",
                look: LOOK.stop,
              },
              {
                // Round 4, item 9 (D1, Mr. Lee's words): the other number at 6, typed. Round 6: the check.
                prompt: "Check it: 29 ÷ 6 = ☐ R ☐",
                answer: "4 R 5",
                pair: " R ",
                tone: "c",
                picture: checkPic(f29.frames, { ask: f29.at.lines[4], from: f29.at.lines[5], to: f29.at.count }),
                nudge: "6 × 4 = 24. How many more to get to 29?",
                why: { "5 R 1": "6 × 5 = 30. That is more than 29.", "3 R 11": "The remainder must be less than 6. One more group of 6 still fits.", "4 R 3": "6 × 4 = 24. Count on from 24 to 29.", "4 R 6": "The remainder must be less than 6." },
                showText: "Watch: 6 × 4 = 24. 5 more make 29. 29 ÷ 6 = 4 R 5.",
                praise: "Yes! 29 ÷ 6 = 4 R 5. 4 is less than 6. 1 × 29 is the only factor pair. 29 is prime.",
                look: LOOK.stop,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt={`${CHECKER.u3} says 39 is prime. Is ${CHECKER.u3} right?`}
            picture={<Still frames={g39.frames} k={g39.at.start} label="Groups of 3" />}
            showPicture={checkPic(g39.frames, { ask: g39.at.start, from: g39.at.ten, to: g39.at.decide })("show")}
            options={YN}
            answer="no"
            // Round 5, C5-06: the board's start.
            why={{ yes: "Try 1, 2, 3 in order. For 3, start with 10 groups of 3. Is anything left over?" }}
            showText="Watch: 10 groups of 3 is 30. The rest is groups of 3 too. Nothing is left over."
            praise="Right! 39 is composite."
            look={LOOK.found}
            then={[
              {
                prompt: "39 = 10 groups of 3 + ☐ groups of 3",
                answer: 3,
                tone: "c",
                picture: checkPic(g39.frames, { ask: g39.at.decide, from: g39.at.more, to: g39.at.more, ring: idStarts("bar") }),
                nudge: "10 groups of 3 is 30. 39 − 30 = 9. How many 3s make 9?",
                why: { 9: "9 is the part past 30. How many groups of 3 is 9?" },
                showText: "Watch: 39 − 30 = 9. 9 = 3 groups of 3.",
                praise: "Yes! 3 more groups.",
                look: LOOK.found,
              },
              {
                prompt: "39 = 3 × ☐",
                answer: 13,
                tone: "c",
                picture: checkPic(g39.frames, { ask: g39.at.more, from: g39.at.sentence, to: g39.at.verdict }),
                nudge: "Add the groups: 10 + 3.",
                why: { 3: "Add the 10 groups too.", 12: "Count the groups again: 10 + 3." },
                showText: "Watch: 13 groups of 3. 39 = 3 × 13.",
                praise: `Yes! 39 = 3 × 13. ${CHECKER.u3} is not right.`,
                look: LOOK.found,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => <PrimesTo20 n={4} onComplete={done} />,
      ]}
    />
  );
}

/** The re-check every 20 solves (11A): the primes up to 20 only. */
export function RefreshCheck({ onComplete }: { onComplete?: () => void }) {
  return <CheckSequence onComplete={onComplete} items={[(done) => <PrimesTo20 n={1} onComplete={done} />]} />;
}

function Explore({ onIntroDone, refresh }: { onIntroDone?: () => void; refresh?: boolean }) {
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
      {introActive && refresh && (
        <p className="intro-gate-title" data-readaloud-part>
          You solved 20 problems. Can you still find the primes up to 20?
        </p>
      )}
      {introActive && refresh ? <RefreshCheck onComplete={onIntroDone} /> : (introActive || showCheck) && <Check onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const U3_BUCKETS = ["pc", "looksPrime", "oneTwo", "sort", "sieve"];

const qrText = (n: number, d: number) => `${n} ÷ ${d} = ${Math.floor(n / d)}${n % d ? ` R ${n % d}` : ""}`;

/** "n = f × ☐": a line for each common slip (round 5, C5-10). */
const otherFactorWhy = (n: number, f: number) => (v: number) => {
  // Each line names the slip; the hint (said next) asks the question, so it is not said twice.
  // Round 6, E6-03: "the blank" (grade 4), and no passive "you were given".
  if (v === f) return `${f} is already in the problem. The blank is the number of groups of ${f}.`;
  if (v === n - f || v === n + f) return `${v} is ${n} ${v < n ? "−" : "+"} ${f}. The blank is the number of groups of ${f}.`;
  if (v > 0 && f * v !== n) return `${f} × ${v} = ${f * v}. That is ${f * v > n ? "more" : "less"} than ${n}.`;
  return null;
};

/**
 * Practice's stop questions (round 6, E6-01 + C6-01): No = a prime at its stop line; Yes = an odd
 * composite at an odd try up to its first factor besides 1 (round 7, C7-01). The same pools as the Test.
 */
const PC_STOPS = primeStopVersions(PRIMES.filter((v) => v > 10), COMPOSITES.filter((v) => v > 30));

/**
 * "Ben is checking if 53 is prime. He tried 1 to 7. So far, the only pair is 1 × 53." (round 6, C6-01
 * option B, the Test's words): "Does Ben need to try 8?", "Why?", then "Check it: 53 ÷ 8 = ☐ R ☐". Its
 * own maker (C6-06), so "Try one like it" after help draws another stop question. About half Yes.
 */
function pcStopProblem(): Problem {
  // Round 7 (C7-01): the try alone or its parity gives the answer at most about 62% (drawPrimeStop).
  const v = drawPrimeStop(PC_STOPS, coin());
  const { n, next: t } = v;
  const who = CHECKER.u3;
  const q = Math.floor(n / t);
  const { frames, at } = listFrames(n, "prime");
  // The list starts at Try 1, so at.lines[d - 1] is Try d. Every step is asked over the tries so far
  // (never the Try t line, which holds the answers); help plays the Try t line.
  const li = (d: number) => at.lines[d - 1];
  const steps: Step[] = stopSteps(v, who, { kind: "prime" });
  const plan: PicPlan[] = [
    { ask: li(t - 1), from: li(t), to: li(t), playOnMiss: true },
    { ask: li(t - 1), from: li(t), to: li(t) },
    { ask: li(t - 1), from: li(t), to: li(t) },
  ];
  hold(steps, frames, plan);
  return withLike(
    {
      title: "Prime or composite?",
      bucket: "pc",
      story: benStopPrompt(who, v, false),
      steps,
      visual: planVisual(frames, plan, { words: true, label: `The list for ${n}` }),
      // Round 6 (C6-04 + E6-10): the wrap-up says what the whole check shows, never "try 5 to show it".
      // Round 7 (C7-01 option A): a Yes try that is not a factor says only that Ben keeps going.
      wrapUp: v.yes
        ? n % t === 0
          ? `${n} ÷ ${t} = ${q}. ${t} × ${q} is a new pair, so ${n} is composite.`
          : `${n} ÷ ${t} = ${q} R ${n % t}. ${q} is bigger than ${t}, so ${who} must keep going.`
        : `${q} is less than ${t}. ${who} can stop. 1 × ${n} is the only pair, so ${n} is prime.`,
    },
    pcStopProblem,
    "u3Stop"
  );
}
// Round 7 (C7-06): a retry owed across a reload finds this maker by name.
registerLike("u3Stop", pcStopProblem);

/**
 * Prime or composite (about half prime). Half the draws make the whole list. A quarter ask "Is n
 * prime?" with no picture (as on the Test), then the prime's last try ("2 to 7 are not factors of 53.
 * Find the other number for 8.") or the composite's other factor. A quarter are the stop question
 * (`pcStopProblem`, round 6).
 */
function pcProblem(): Problem {
  if (coin()) {
    // Stop redesign (Mr. Lee 2026-12-17): the prime list is the Unit 2 board, from Try 1 (listBoard.tsx).
    // A prime may be called with "I found them all ✋" any time after Try 1; a composite ends on its
    // first factor. "So is n prime or composite?" is asked on the board, so the list stays in sight.
    // Round 6, E6-05: the Factor Pairs set-up ("Try 1, 2, 3 and so on, one line at a time."), and
    // "Then" answers the question just asked.
    const n = pick(coin() ? PRIMES.filter((v) => v > 10) : COMPOSITES.filter((v) => v > 10));
    // Round 7, C7-05 (Mr. Lee 2026-12-17: "incentivize students recognizing prime whenever possible"):
    // the step invites the early ✋ after Try 1 (the board already accepts it for a prime).
    const steps: Step[] = [listStep(n, "prime", `Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. Is 1 × ${n} the only pair? Then tap the hand button: I found them all. If you know ${n} is prime, you can tap it after Try 1.`)];
    return { title: "Prime or composite?", bucket: "pc", story: `Is ${n} prime? Try 1, 2, 3 and so on, one line at a time.`, steps, visual: () => null, wrapUp: `${n} is ${primeKind(n)}.` };
  }
  if (coin()) return pcStopProblem();
  const prime = coin();
  const n = pick(prime ? PRIMES.filter((v) => v > 10) : COMPOSITES.filter((v) => v > 10));
  const kind = primeKind(n);
  // Round 2, C2-12: a wrong tap replays the list up to the decision, before the line that holds the
  // follow-up's answer. The list starts at Try 1 (round 5), so at.lines[d - 1] is Try d.
  const { frames, at } = listFrames(n, "prime", { decide: true });
  const li = (d: number) => at.lines[d - 1];
  const f = smallFactor(n);
  // Round 7, C7-04: a wrong tap gets one line for its side (no follow-up answer in it).
  const first = withWhy(
    yesNo(`Is ${n} prime?`, prime, { hint: `Try 1, 2, 3 and so on. Find the other number each time. A factor besides 1 and ${n} means composite.`, explain: prime ? `Yes! ${n} is prime.` : `Right! ${f} is a factor.` }),
    prime ? { 1: `${n} has just one factor pair: 1 × ${n}. That means prime.` } : { 0: `${f} is a factor of ${n}. So ${n} has a pair besides 1 × ${n}.` }
  );
  if (prime) {
    // Round 6 (C6-02 + E6-08): the prime's last try, as on the Test. Round 7 (C7-05 + E7-01): the lead
    // states the math fact ("2 to 6 are not factors of 47."), never "You tried", which a student who
    // spotted the prime did not do.
    const s = primeStopAt(n);
    const steps: Step[] = [first, divStep(n, s, `${notFactorsText(s, n)} Find the other number for ${s}.`, `How many groups of ${s} fit in ${n}? What is left over?`)];
    const plan: PicPlan[] = [
      { ask: at.start, from: at.lines[0], to: at.decide!, playOnMiss: true },
      { ask: li(s - 1), from: li(s), to: li(s) },
    ];
    hold(steps, frames, plan);
    // Round 7, E7-04: no story line, so the story and the step ("Is 13 prime?") never ask two questions.
    return { title: "Prime or composite?", bucket: "pc", story: "", steps, visual: planVisual(frames, plan, { words: true, label: `The list for ${n}` }), wrapUp: `${n} is prime. 1 × ${n} is the only factor pair.` };
  }
  const steps: Step[] = [
    first,
    num(`${n} = ${f} × ☐`, n / f, { hint: `How many groups of ${f} make ${n}?${n / f > 10 ? ` ${placeHint(n, f)}` : ""}`, explain: `${n} = ${f} × ${n / f}.`, diagnose: otherFactorWhy(n, f) }),
  ];
  // C1-03: the follow-up is asked over the empty list; the list plays only as help.
  const plan: PicPlan[] = [
    { ask: at.start, from: at.lines[0], to: at.decide!, playOnMiss: true },
    { ask: at.start, from: at.lines[0], to: at.lines[at.lines.length - 1] },
  ];
  hold(steps, frames, plan);
  return { title: "Prime or composite?", bucket: "pc", story: "", steps, visual: planVisual(frames, plan, { words: true, label: `The list for ${n}` }), wrapUp: `${n} is ${kind}.` };
}

/**
 * Ben says a number is prime (right about half the time): odd composites that look prime, big primes.
 * Round 4, item 13 (D1, Mr. Lee's walk-through): the list is always in the picture (from Try 1 since
 * round 5, C5-05). The steps are the last two tries, one at a time: "59 ÷ 7 = ☐ R ☐", "Try 8. Is 8 a
 * factor of 59?", "7 is less than 8. Was 7 already tried?" (or, for a composite, "n = f × ☐"), then
 * "So is Ben right?".
 */
function looksPrimeProblem(): Problem {
  const right = coin();
  // C1-18: the right claims spread their stop number.
  const n = right ? drawBenPrime() : pick(LOOKS_PRIME.filter((v) => v > 20));
  const who = CHECKER.u3;
  const { lines } = listLines(n, "prime");
  const e = lines[lines.length - 1].d; // the stop (prime) or the first factor (composite)
  const a = e - 1;
  const qa = Math.floor(n / a);
  const ra = n % a;
  const q = Math.floor(n / e);
  const { frames, at } = listFrames(n, "prime");
  // Round 5, C5-05: the list starts at Try 1, so at.lines[d - 1] is Try d.
  const li = (d: number) => at.lines[d - 1];
  const shownTo = (d: number) => (d < 1 ? at.start : li(d));
  const steps: Step[] = [
    fillIn(`Try ${a}. ${n} ÷ ${a} = ☐ R ☐`, [`${n} ÷ ${a} = `, { blank: qa }, " R ", { blank: ra }], {
      hint: `How many groups of ${a} fit in ${n}? What is left over?${qa > 10 ? ` ${a} × 10 = ${a * 10}.` : ""}`,
      explain: `${a} × ${qa} = ${a * qa}. ${n} − ${a * qa} = ${ra}. ${n} ÷ ${a} = ${qa} R ${ra}.`,
      diagnose: (t) => {
        const [x, y] = t;
        if (x === null || y === null) return null;
        if (x * a + y === n && y >= a) return `The remainder must be less than ${a}. One more group of ${a} still fits.`;
        if (x * a > n) return `${a} × ${x} = ${a * x}. That is more than ${n}.`;
        if (x === qa && y !== ra) return `${a} × ${qa} = ${a * qa}. Count on from ${a * qa} to ${n}.`;
        return null;
      },
    }),
    // Round 4, item 26: each wrong tap gets its own message (no answer in it).
    right
      ? withWhy(yesNo(`Try ${e}. Is ${e} a factor of ${n}?`, false, { hint: `Find ${n} ÷ ${e}. Is anything left over?`, explain: `Right! ${qrText(n, e)}. ${e} is not a factor.` }), { 0: `A factor leaves nothing over. Find ${n} ÷ ${e}. Is anything left over?` })
      : withWhy(yesNo(`Try ${e}. Is ${e} a factor of ${n}?`, true, { hint: `Find ${n} ÷ ${e}. Is anything left over?`, explain: `Yes! ${n} ÷ ${e} = ${q}. Nothing is left over.` }), { 1: `Find ${n} ÷ ${e}. If nothing is left over, ${e} is a factor.` }),
    right
      ? withWhy(yesNo(`${n} ÷ ${e} = ${q} R ${n % e}. ${q} is less than ${e}. Was ${q} already tried?`, true, { hint: `Look at the list. Is there a Try ${q} line?`, explain: `Yes! ${q} was already tried. ${who} can stop.` }), { 1: `Look at the list: Try 1, Try 2, and on to Try ${a}. Is ${q} there?` })
      : num(`${n} = ${e} × ☐`, q, { hint: `How many groups of ${e} make ${n}?${q > 10 ? ` ${placeHint(n, e)}` : ""}`, explain: `${n} = ${e} × ${q}.`, diagnose: otherFactorWhy(n, e) }),
    withWhy(yesNo(`${who} says ${n} is prime. So is ${who} right?`, right, {
      hint: right ? `Did we find a factor besides 1 and ${n}?` : `${e} is a factor of ${n}. A factor besides 1 and ${n} means composite.`,
      explain: right ? `Yes! 1 × ${n} is the only factor pair. ${n} is prime.` : `Right! ${n} = ${e} × ${q}. ${n} is composite.`,
    }), right ? { 1: `We found no factor besides 1 and ${n}. 1 × ${n} is the only factor pair.` } : { 0: `${e} is a factor of ${n}. A prime has no factor besides 1 and itself.` }),
  ];
  // Each step is asked over the list so far (never the line that holds its answer); help plays that line.
  const plan: PicPlan[] = [
    { ask: shownTo(a - 1), from: li(a), to: li(a) },
    { ask: li(a), from: li(e), to: li(e) },
    { ask: li(a), from: li(e), to: li(e) },
    { ask: li(e), from: at.count, to: at.count },
  ];
  hold(steps, frames, plan);
  return { title: `Is ${who} right?`, bucket: "looksPrime", story: `${who} says ${n} is prime. Is ${who} right?`, steps, visual: planVisual(frames, plan, { words: false, label: `Is ${n} prime?` }), wrapUp: right ? `${n} is prime.` : `${n} = ${e} × ${q}. ${n} is composite.` };
}

function oneTwoProblem(): Problem {
  const c = nextOneTwo();
  const who = CHECKER.u3;
  // Round 2, E2-13: each claim has its own hint; the story fits every claim.
  const steps: Step[] = [yesNo(`${who} says ${c.claim}. Is ${who} right?`, c.right, { hint: c.hint, explain: c.right ? "Yes!" : "Right! That is not true." }), c.follow()];
  const plan: PicPlan[] = [
    // Round 3, C3-07: a wrong tap replays only up to the claim's reason (`upTo`), never the follow-up's answer.
    { ask: ex12.at.start, from: ex12.at.lines[0], to: ex12.at.lines[c.upTo], playOnMiss: true },
    // C2-09: the follow-up is asked over a frame that does not print "2 is the only even prime"
    // (that frame stays for Show me).
    { ask: ex12.at.lines[1], from: ex12.at.lines[0], to: ex12.at.lines[3] },
  ];
  hold(steps, ex12.frames, plan);
  return { title: "1 and 2", bucket: "oneTwo", story: `${who} talks about primes.`, steps, visual: planVisual(ex12.frames, plan, { words: coin(), label: "1 and 2" }), wrapUp: "1 is not prime and not composite. 2 is the only even prime." };
}

const withSortLabel = (nums: number[], kinds: string[], st: CellsStep): CellsStep => ({ ...st, answerLabel: sortText(nums, kinds.map((k) => ["prime", "composite", "neither"].indexOf(k))) });

/** Sort 6 numbers (11A): P prime, C composite, N neither (1 now and then). Then a factor pair of one composite. */
function sortProblem(): Problem {
  const nums = shuffled([...shuffled(PRIMES.filter((v) => v < 60)).slice(0, 2), ...shuffled(COMPOSITES.filter((v) => v < 60 && v % 2 === 1)).slice(0, 2), ...shuffled(COMPOSITES.filter((v) => v < 60 && v % 2 === 0)).slice(0, 1), coin() ? 1 : pick(PRIMES.filter((v) => v > 60))]);
  const kinds = nums.map(primeKind);
  const comp = nums.filter((v, i) => kinds[i] === "composite" && v % 2 === 1)[0] ?? nums.find((v) => primeKind(v) === "composite")!;
  const steps: Step[] = [
    // Round 3 (C3-03 follow-on): the answer chip names each number ("17: P, prime."), not "P · C · N".
    withSortLabel(nums, kinds, linesStep("Sort the numbers. Tap P for prime, C for composite, N for neither.", sortLines(nums, kinds), {
      // Round 5, C5-06: the board's start and words.
      hint: "2 is the only even prime. For an odd number, try 1, 2, 3 and so on. A factor besides 1 and the number means composite. 1 is not prime and not composite.",
      explain: nums.map((v, i) => `${v} ${kinds[i]}`).join(", "),
      diagnose: (vals) => {
        const k = vals.findIndex((v, i) => v !== null && v !== ["prime", "composite", "neither"].indexOf(kinds[i]));
        return k < 0 ? null : `Look at ${nums[k]} again.`;
      },
    })),
    fillIn(`${comp} is composite. Write a factor pair of ${comp} that is not 1 and ${comp}.`, [`${comp} = `, { blank: smallFactor(comp) }, " × ", { blank: comp / smallFactor(comp) }], {
      hint: `Try 1, 2, 3 and so on. Which one besides 1 has nothing left over?`,
      explain: `${comp} = ${smallFactor(comp)} × ${comp / smallFactor(comp)}.`,
      accept: (t) => t[0] !== null && t[1] !== null && t[0] > 1 && t[1] > 1 && t[0] * t[1] === comp,
    }),
  ];
  return { title: "Sort", bucket: "sort", story: "Is each number prime, composite, or neither?", steps, visual: () => null, wrapUp: `${comp} = ${factorPairs(comp).filter(([a]) => a > 1).map(([a, b]) => `${a} × ${b}`).join(" or ")}.` };
}

/**
 * The sieve (10C): cross out the multiples of 2, 3, 5 and 7 in 20 numbers, then count what is left.
 * Round 1 (English §5 out-of-lane): about 1 window in 4 starts at 1, so the student crosses out 1
 * and keeps 2, 3, 5 and 7 themselves.
 */
function sieveProblem(): Problem {
  const lo = coin(0.25) ? 1 : 10 * pick([1, 2, 3, 4, 5, 6, 7, 8]) + 1;
  const hi = lo + 19;
  const steps: Step[] = [];
  let gone: number[] = [];
  for (const p of lo === 1 ? [1, 2, 3, 5, 7] : [2, 3, 5, 7]) {
    steps.push(sieveStep(lo, hi, p, gone));
    gone = [...gone, ...Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((v) => (p === 1 ? v === 1 : v % p === 0 && v !== p))];
  }
  const left = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((v) => !gone.includes(v));
  // E1-17: the question last.
  steps.push(
    num(`The numbers that are not crossed out are the primes. How many are there from ${lo} to ${hi}?`, left.length, {
      hint: "Count the numbers that are not crossed out. Point to each one.",
      explain: `${left.join(", ")}. That is ${left.length}.`,
      diagnose: (v) =>
        v === hi - lo + 1 - left.length
          ? "That is how many are crossed out. Count the ones that are not."
          : v === hi - lo + 1
            ? `There are ${hi - lo + 1} numbers on the chart. Count only the ones that are not crossed out.`
            : Math.abs(v - left.length) <= 2
              ? "Close. Count again. Point to each number that is not crossed out."
              : null,
    })
  );
  // Round 4, items 10–12: the chart stays in the picture column for the whole problem, with every
  // cross-out so far; a miss rings the first multiple (or, on the count, the numbers left).
  return { title: "Sieve", bucket: "sieve", story: `Find the primes from ${lo} to ${hi}.`, steps, visual: sieveVisual(lo, hi, lo === 1 ? [1, 2, 3, 5, 7] : [2, 3, 5, 7]), wrapUp: `The primes from ${lo} to ${hi}: ${left.join(", ")}.` };
}

export const primeCompositeUnit: Unit = {
  id: UNIT_ID,
  title: "Prime or Composite",
  goal: "Tell if a number up to 100 is prime or composite. Know 1 and 2.",
  standard: "4.OA.4",
  keyIdea: (
    <>
      <p>A prime has just one factor pair: 1 and itself. They are different numbers. A composite has more than one factor pair.</p>
      <p>1 = 1 × 1. The numbers are the same, so 1 is not prime. 1 is not composite either.</p>
      {/* Round 5, C5-03: the board's method (start at Try 1); no "No factor before the stop". */}
      {/* Round 6: C6-05 (the stop, in the board's words) + E6-14 ("the same way as"). */}
      <p>To check a number, try 1, 2, 3 and so on, the same way as for factor pairs. Find the other number each time. A factor besides 1 and the number means composite. You can stop when the other number is less than the number you tried. When 1 × the number is the only pair, it is prime.</p>
    </>
  ),
  preview: () => <Still frames={exSieve.frames} k={exSieve.at.left} label="The primes up to 50" />,
  Explore,
  requiresIntro: true,
  // 11A: every 20 solves, the re-check (the primes up to 20 only) comes back.
  reintroEverySolved: 20,
  // Scratch paper pilot (Mr. Lee 2026-12-15): Practice, the Check and the Test.
  scratch: true,
  problems: [
    { label: "Prime or composite?", make: () => pcProblem(), buckets: ["pc"] },
    { label: `Is ${CHECKER.u3} right?`, make: () => looksPrimeProblem(), buckets: ["looksPrime"] },
    { label: "1 and 2", make: () => oneTwoProblem(), buckets: ["oneTwo"], scratch: MENTAL("oneTwo") },
    { label: "Sort", make: () => sortProblem(), buckets: ["sort"] },
    { label: "Sieve", make: () => sieveProblem(), buckets: ["sieve"] },
  ],
  requiredBuckets: [...U3_BUCKETS],
  test: primeCompositeTest,
};

/** For the shell: the Explore with the re-check in place of the Check. */
export const PrimeRefreshExplore = ({ onIntroDone }: { onIntroDone?: () => void }) => <Explore onIntroDone={onIntroDone} refresh />;
