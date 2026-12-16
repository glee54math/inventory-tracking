import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { fillIn } from "../../../shared/components/groupsSentence";
import type { CellsStep, Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { YN, checkPic, hold, num, planVisual, yesNo } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { Bl, Or, Vi, groupsFrames, listFrames, pairsArrays, sieveFrames, textFrames } from "../diagrams/fmScenes";
import { TapSetCheck, buildList, linesStep, pickStep, sieveStep, sieveVisual, sortLines, sortText, withWhy } from "../fmKit";
import { CHECKER, MENTAL, placeHint, primeStopAt, COMPOSITES, LOOKS_PRIME, PRIMES, PRIMES_TO_20, coin, drawBenPrime, factorPairs, listLines, pick, primeKind, shuffled, smallFactor } from "../lib/fmLogic";
import { nextOneTwo, primeCompositeTest } from "./PrimeCompositeTest";

// ============================================================================
// Unit 3: Prime or Composite (4.OA.4). Rebuilt 2026-12-13 from Mr. Lee's
// mockup answers: 9A (the prime check is the same list as Unit 2, from 2 (round 4, D1); was
// first line "Even and past 2?"), 10C (the sieve is a Practice type the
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
  // Round 4 (D1 + item 13): the prime list is the Unit 2 list from 2, and it stops the same way.
  list: { target: "u3-list", label: "Explore: Is 51 prime?", say: "Look here. Try 2, 3, 4 and so on, in order. Find the other number each time." },
  stop: { target: "u3-stop", label: "Explore: Is 37 prime?", say: "Look here. 37 ÷ 7 = 5 R 2, and 5 was already tried. So we stop. 37 is prime." },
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
// Round 4, item 9: a prime list to its stop (the Unit 2 stop, replayed here).
const ex37 = listFrames(37, "prime");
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
          <PickCheck
            n={2}
            prompt="Is 29 prime?"
            picture={<Still frames={f29.frames} k={f29.at.start} label="The list for 29" />}
            showPicture={checkPic(f29.frames, { ask: f29.at.start, from: f29.at.lines[0], to: f29.at.count })("show")}
            options={YN}
            answer="yes"
            why={{ no: "Try 2, 3, 4 and so on. Is any of them a factor of 29 before the stop?" }}
            showText="Watch: 2, 3, 4 and 5 are not factors. At 6 we stop. 29 is prime."
            praise="Yes! 29 is prime."
            look={LOOK.list}
            then={[
              {
                // C1-24: a step checks the work. Round 4 (own-test check 10): both boxes are blanks.
                prompt: "Is 3 a factor of 29? 29 ÷ 3 = ☐ R ☐",
                answer: "9 R 2",
                pair: " R ",
                tone: "c",
                picture: checkPic(f29.frames, { ask: f29.at.lines[0], from: f29.at.lines[1], to: f29.at.lines[1] }),
                nudge: "How many groups of 3 fit in 29? What is left over?",
                why: { "9 R 1": "3 × 9 = 27. 29 − 27 is more than 1.", "10 R 0": "3 × 10 = 30. That is more than 29.", "8 R 5": "The remainder must be less than 3. One more group of 3 still fits.", "9 R 3": "The remainder must be less than 3." },
                showText: "Watch: 3 × 9 = 27. 2 more make 29. 29 ÷ 3 = 9 R 2.",
                praise: "Yes! 2 is left over. 3 is not a factor of 29.",
                look: LOOK.list,
              },
              {
                // Round 4, item 9 (D1, Mr. Lee's words): find the other number at 6.
                prompt: "We tried 2, 3, 4 and 5. Now try 6. 29 ÷ 6 = ☐ R ☐",
                answer: "4 R 5",
                pair: " R ",
                tone: "c",
                picture: checkPic(f29.frames, { ask: f29.at.lines[3], from: f29.at.lines[4], to: f29.at.lines[4] }),
                nudge: "6 × 4 = 24. How many more to get to 29?",
                why: { "5 R 1": "6 × 5 = 30. That is more than 29.", "3 R 11": "The remainder must be less than 6. One more group of 6 still fits.", "4 R 3": "6 × 4 = 24. Count on from 24 to 29.", "4 R 6": "The remainder must be less than 6." },
                showText: "Watch: 6 × 4 = 24. 5 more make 29. 29 ÷ 6 = 4 R 5.",
                praise: "Yes! 29 ÷ 6 = 4 R 5. The other number is 4.",
                look: LOOK.stop,
              },
              {
                prompt: "Is 4 a number we already tried?",
                answer: "yes",
                options: YN,
                picture: checkPic(f29.frames, { ask: f29.at.lines[3], from: f29.at.lines[4], to: f29.at.lines[4] }),
                nudge: "We tried 2, 3, 4 and 5. Is 4 one of them?",
                why: { no: "Look at the list. The Try 4 line is there." },
                showText: "Watch: the Try 4 line is on the list. 4 was already tried, so we stop. 29 is prime.",
                praise: "Yes! 4 was already tried. So we stop. 29 is prime.",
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
            why={{ yes: "Try 2, then 3. For 3, start with 10 groups of 3. Is anything left over?" }}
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

/** Round 1, E1-02 (+ C1-18): the stop question has one answer. Round 4 (D1): Mr. Lee's stop. */
const stopPrompt = (n: number) => `To check ${n}, try 2, 3, 4 and so on. Stop when the other number is one you already tried. Which number do you stop at? ☐`;
const qrText = (n: number, d: number) => `${n} ÷ ${d} = ${Math.floor(n / d)}${n % d ? ` R ${n % d}` : ""}`;
const stopHint = (n: number) => {
  const s = primeStopAt(n);
  return `${qrText(n, s - 1)}. ${Math.floor(n / (s - 1))} was not tried yet. Try the next number. Find the other number.`;
};
const stopExplain = (n: number) => {
  const s = primeStopAt(n);
  return `${qrText(n, s)}. ${Math.floor(n / s)} was already tried. So we stop at ${s}.`;
};
const stopDiagnose = (n: number) => (v: number) => {
  const s = primeStopAt(n);
  if (v === s) return null;
  if (v > 1 && v < s) return `${qrText(n, v)}. ${Math.floor(n / v)} was not tried yet. Go on.`;
  if (v > s && v < n) return `Stop sooner. ${qrText(n, s)}, and ${Math.floor(n / s)} was already tried.`;
  return null;
};

/** Prime or composite (about half prime). Half the draws make the whole list; half ask Yes / No with no picture (as on the Test). */
function pcProblem(): Problem {
  const prime = coin();
  const n = pick(prime ? PRIMES.filter((v) => v > 10) : COMPOSITES.filter((v) => v > 10));
  const kind = primeKind(n);
  if (coin()) {
    const { frames, at } = listFrames(n, "prime");
    const build = buildList(n, "prime");
    const steps: Step[] = [
      ...build.steps.map((s) => s.step),
      pickStep(`So is ${n} prime or composite?`, ["prime", "composite"], kind === "prime" ? 0 : 1, {
        hint: `A factor besides 1 and ${n} means composite. No factor before the stop means prime.`,
        explain: kind === "prime" ? `${n} is prime. Its only factor pair is 1 and ${n}.` : `${n} is composite.`,
      }),
    ];
    const plan: PicPlan[] = [...build.steps.map((s) => ({ ask: s.line ? at.lines[s.line - 1] : at.start, from: at.lines[s.line], to: at.lines[s.line] })), { ask: at.lines[at.lines.length - 1], from: at.count, to: at.count }];
    hold(steps, frames, plan);
    return { title: "Prime or composite?", bucket: "pc", story: `Is ${n} prime? Make the list, one line at a time.`, steps, board: build.board(0), visual: planVisual(frames, plan, { words: true, label: `The list for ${n}` }), wrapUp: `${n} is ${kind}.` };
  }
  // Round 2, C2-12: a wrong tap replays the list up to the decision, before the line that holds the
  // follow-up's answer (the other factor, or the stop number).
  const { frames, at } = listFrames(n, "prime", { decide: true });
  const f = smallFactor(n);
  const steps: Step[] = [
    yesNo(`Is ${n} prime?`, prime, { hint: `Try 2, 3, 4 and so on. Find the other number each time. Stop when the other number is one you already tried.`, explain: prime ? "Yes! No factor before the stop." : `Right! ${f} is a factor.` }),
    // C1-18: after a prime Yes, the stop number (it changes with n), not "1 factor pair" every time.
    prime
      ? num(stopPrompt(n), primeStopAt(n), { hint: stopHint(n), explain: stopExplain(n), diagnose: stopDiagnose(n) })
      : num(`${n} = ${f} × ☐`, n / f, { hint: `How many groups of ${f} make ${n}?${n / f > 10 ? ` ${placeHint(n, f)}` : ""}`, explain: `${n} = ${f} × ${n / f}.` }),
  ];
  // C1-03: the follow-up is asked over the empty list; the list plays only as help.
  const plan: PicPlan[] = [
    { ask: at.start, from: at.lines[0], to: at.decide!, playOnMiss: true },
    { ask: at.start, from: at.lines[0], to: at.lines[at.lines.length - 1] },
  ];
  hold(steps, frames, plan);
  return { title: "Prime or composite?", bucket: "pc", story: `Is ${n} prime or composite?`, steps, visual: planVisual(frames, plan, { words: true, label: `The list for ${n}` }), wrapUp: `${n} is ${kind}.` };
}

/**
 * Ben says a number is prime (right about half the time): odd composites that look prime, big primes.
 * Round 4, item 13 (D1, Mr. Lee's walk-through): the list from 2 is always in the picture. The steps
 * are the last two tries, one at a time: "59 ÷ 7 = ☐ R ☐", "Try 8. Is 8 a factor of 59?", "59 ÷ 8 is
 * about 7. Was 7 already tried?" (or, for a composite, "n = f × ☐"), then "So is Ben right?".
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
  const li = (d: number) => at.lines[d - 2];
  const shownTo = (d: number) => (d < 2 ? at.start : li(d));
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
      ? withWhy(yesNo(`${n} ÷ ${e} is about ${q}. Was ${q} already tried?`, true, { hint: `Look at the list. Is there a Try ${q} line?`, explain: `Yes! ${q} was already tried. So we stop.` }), { 1: `Look at the list: Try 2, Try 3, and on to Try ${a}. Is ${q} there?` })
      : num(`${n} = ${e} × ☐`, q, { hint: `How many groups of ${e} make ${n}?${q > 10 ? ` ${placeHint(n, e)}` : ""}`, explain: `${n} = ${e} × ${q}.` }),
    withWhy(yesNo(`${who} says ${n} is prime. So is ${who} right?`, right, {
      hint: right ? "No factor before the stop means prime. Did we find a factor?" : `${e} is a factor of ${n}. A factor besides 1 and ${n} means composite.`,
      explain: right ? `Yes! No factor before the stop. ${n} is prime.` : `Right! ${n} = ${e} × ${q}. ${n} is composite.`,
    }), right ? { 1: "We stopped, and we found no factor besides 1 and the number." } : { 0: `${e} is a factor of ${n}. A prime has no factor besides 1 and itself.` }),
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
      hint: "2 is the only even prime. For an odd number, try 3, 4, 5 and so on. Is anything left over? 1 is not prime and not composite.",
      explain: nums.map((v, i) => `${v} ${kinds[i]}`).join(", "),
      diagnose: (vals) => {
        const k = vals.findIndex((v, i) => v !== null && v !== ["prime", "composite", "neither"].indexOf(kinds[i]));
        return k < 0 ? null : `Look at ${nums[k]} again.`;
      },
    })),
    fillIn(`${comp} is composite. Write a factor pair of ${comp} that is not 1 and ${comp}.`, [`${comp} = `, { blank: smallFactor(comp) }, " × ", { blank: comp / smallFactor(comp) }], {
      hint: `Try 2, 3, 4 and so on. Which one has nothing left over?`,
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
      <p>To check a number, try 2, 3, 4 and so on, in order. Find the other number each time. Stop when the other number is one you already tried. No factor before the stop means prime.</p>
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
