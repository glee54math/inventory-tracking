import { useState, type ReactNode } from "react";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { countAlongMs } from "../../../shared/anim/countPace";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, pointing, type NumberStep, type Problem, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { Blocks3, SkipLine } from "../diagrams";
import { CrossOnePlayer, CrossTensPlayer, HopPlayer, HundredsPlayer } from "../diagrams/MovingPictures";
import { BySkip, Digits, pv } from "../diagrams/pvColors";
import { buildSequence } from "../logic";
import { countingAndSkipCountingTest } from "./CountingAndSkipCountingTest";

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// Rebuilt 2026-12-03 from the approved mockup: one question at a time (KCheck),
// every question has typed steps; Q2's Yes/No pick has a twin. The counts
// (397 → 401, 198 → 200, 470 → 510, by 5s from 23) are not the Explore
// examples (299 → 300, 280 → 310, by 5s from 47).

const LOOK = {
  crossOne: { target: "u2-crossone", label: "Explore: 299 to 300", say: "Look here. Watch 1 more make a new hundred." },
  crossTens: { target: "u2-crosstens", label: "Explore: count by 10s past 300", say: "Look here. 10 tens make a new hundred." },
  by5: { target: "u2-by5", label: "Explore: count by fives from 47", say: "Look here. Each hop adds 5." },
  // Round 2 (C2-28): the "1 more" frame of 299 → 300 (one cube comes in), for "What comes after 400?".
  oneMore: { target: "u2-onemore", label: "Explore: 1 more cube", say: "Look here. Watch 1 more cube come in." },
};

/** "Count by 5s: 23, 28, 33, ☐" — the voice says "fives" and "blank". */
const countPrompt = (step: number, shown: number[], blanks = 1): ReactNode => (
  <>
    Count by <BySkip n={step} />: {shown.join(", ")}, {Array.from({ length: blanks }, () => "☐").join(", ")}
  </>
);

/** A number line for the check: the hop to the next "?" drawn after a miss, the number written once found. */
const linePic = (seq: number[], known: number, step: number, landmarks?: number) => (m: CheckMode) =>
  m === "done" ? <SkipLine seq={seq} known={known + 1} step={step} landmarks={landmarks} /> : <SkipLine seq={seq} known={known} step={step} hopTo={m === "wrong" ? known : undefined} landmarks={landmarks} />;

function CountingCheck({ onComplete }: { onComplete?: () => void }) {
  const by5 = [23, 28, 33, 38, 43];
  const by10 = [470, 480, 490, 500, 510];
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={countPrompt(1, [397, 398, 399])}
            answer={400}
            tone="c"
            picture={(m) => (m === "show" ? <CrossOnePlayer h={3} /> : m === "done" ? <Blocks3 h={4} t={0} o={0} showEmpty /> : <Blocks3 h={3} t={9} o={9} ring={m === "wrong" ? "o" : undefined} />)}
            nudge={pv("399 and 1 more. 10 ones make a ten. 10 tens make a hundred.")}
            why={{ 3100: "That is not how we write it. 10 tens make a new hundred.", 390: "Count up, not down.", 300: "Count up. 399 and 1 more." }}
            showText={pv("Watch: 399 and 1 more. 10 ones make a ten. 10 tens make a hundred. 400!")}
            praise="Yes! After 399 comes 400."
            look={LOOK.crossOne}
            then={[
              {
                prompt: "What comes after 400?",
                answer: 401,
                tone: "c",
                picture: (m) => <Blocks3 key={m} h={4} t={0} o={m === "show" || m === "done" ? 1 : 0} showEmpty count={m === "show" ? { part: "all", along: true } : undefined} />,
                nudge: "Count 1 more.",
                why: { 410: <>Count by <BySkip n={1} />. 1 more than 400.</>, 500: <>Count by <BySkip n={1} />. 1 more than 400.</> },
                showText: pv("400 and 1 more cube. 401."),
                praise: "Yes! 397, 398, 399, 400, 401.",
                look: LOOK.oneMore,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Sam counts 198, 199, 1100. Is he right?"
            picture={<SkipLine seq={[198, 199, 200]} known={2} step={1} />}
            showPicture={<CrossOnePlayer h={1} />}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="no"
            why={{ yes: "199 and 1 more is not 1100. 1100 is much bigger." }}
            showText={pv("Watch: 199 and 1 more. 10 tens make a new hundred. 200, not 1100.")}
            praise="Good! Sam made a mistake."
            look={LOOK.crossOne}
            twin={{
              prompt: "Mia counts 298, 299, 2100. Is she right?",
              picture: <SkipLine seq={[298, 299, 300]} known={2} step={1} />,
              showPicture: <CrossOnePlayer h={2} />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "no",
              why: { yes: "299 and 1 more is not 2100. 2100 is much bigger." },
              showText: pv("Watch: 299 and 1 more. 10 tens make a new hundred. 300, not 2100."),
              praise: "Good! Mia made a mistake.",
              then: [
                {
                  prompt: "What comes after 299?",
                  answer: 300,
                  tone: "c",
                  picture: (m) => (m === "show" ? <CrossOnePlayer h={2} /> : <SkipLine seq={[298, 299, 300]} known={m === "done" ? 3 : 2} step={1} hopTo={m === "wrong" ? 2 : undefined} />),
                  nudge: "299 and 1 more makes a new hundred.",
                  why: { 2100: "That is Mia's mistake. 10 tens make a new hundred.", 210: "299 and 1 more makes a new hundred." },
                  showText: "Watch: 299 and 1 more. 300.",
                  praise: "Yes! 298, 299, 300.",
                  look: LOOK.crossOne,
                },
              ],
            }}
            then={[
              {
                prompt: "What comes after 199?",
                answer: 200,
                tone: "c",
                picture: (m) => (m === "show" ? <CrossOnePlayer h={1} /> : <SkipLine seq={[198, 199, 200]} known={m === "done" ? 3 : 2} step={1} hopTo={m === "wrong" ? 2 : undefined} />),
                nudge: "199 and 1 more makes a new hundred.",
                why: { 1100: "That is Sam's mistake. 10 tens make a new hundred.", 110: "199 and 1 more makes a new hundred." },
                showText: "Watch: 199 and 1 more. 200.",
                praise: "Yes! 198, 199, 200.",
                look: LOOK.crossOne,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={countPrompt(10, by10.slice(0, 3))}
            answer={500}
            tone="c"
            picture={(m) => (m === "show" ? <CrossTensPlayer h={4} t0={7} after={0} /> : linePic(by10, 3, 10)(m))}
            nudge={pv("490 and 1 more ten. 10 tens make a new hundred.")}
            why={{ 4100: "That is not how we write it. 10 tens make a new hundred.", 491: <>Count by 10s, not by <BySkip n={1} />.</>, 410: "Count by 10s. 490 and 10 more." }}
            showText={pv("Watch: 470, 480, 490. 10 tens make a new hundred. 500.")}
            praise="Yes! 490 and 10 more is 500."
            look={LOOK.crossTens}
            then={[
              {
                prompt: countPrompt(10, by10.slice(0, 4)),
                answer: 510,
                tone: "c",
                picture: (m) => (m === "show" ? <CrossTensPlayer h={4} t0={7} after={1} /> : linePic(by10, 4, 10)(m)),
                nudge: pv("500 and 1 more ten."),
                why: { 501: <>Count by 10s, not by <BySkip n={1} />.</>, 600: <>Count by 10s, not by <BySkip n={100} />.</> },
                showText: "Watch: 500 and 10 more. 510.",
                praise: "Yes! 470, 480, 490, 500, 510.",
                look: LOOK.crossTens,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={countPrompt(5, by5.slice(0, 3))}
            answer={38}
            tone="c"
            picture={(m) => (m === "show" ? <HopPlayer seq={by5.slice(0, 4)} step={5} known={3} /> : linePic(by5, 3, 5, 5)(m))}
            nudge="Start at 33. Count on 5. 34, 35 …"
            why={{ 35: "This count starts at 23, not 0. Add 5 to 33.", 34: <>Count by <BySkip n={5} />, not by <BySkip n={1} />.</>, 43: "That is 2 hops. Make 1 hop of 5." }}
            showText="Watch: 33 and 5 more. 38."
            praise="Yes! 33 and 5 more is 38."
            look={LOOK.by5}
            then={[
              {
                prompt: countPrompt(5, by5.slice(0, 4)),
                answer: 43,
                tone: "c",
                picture: (m) => (m === "show" ? <HopPlayer seq={by5} step={5} known={4} /> : linePic(by5, 4, 5, 5)(m)),
                nudge: "Start at 38. Count on 5. 39, 40 …",
                why: { 40: "This count starts at 23, not 0. Add 5 to 38.", 39: <>Count by <BySkip n={5} />, not by <BySkip n={1} />.</> },
                showText: "Watch: 38 and 5 more. 43.",
                praise: "Yes! 23, 28, 33, 38, 43.",
                look: LOOK.by5,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// EXPLORE
// ============================================================================

/** Moving pictures (approved mockup): 299 → 300 beside 280 → 310; tabs for by 100s to 1000 and by 5s from 47. */
function Watch() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Cross a hundred"
      examples={[
        {
          id: "crossOne",
          label: "299 to 300",
          spot: LOOK.crossOne.target,
          moreSpots: [{ spot: LOOK.oneMore.target, lookFrom: 1 }],
          say: pv("299 and 1 more is 300. 10 ones make a ten. 10 tens make a hundred."),
          render: (p) => <CrossOnePlayer h={2} {...p} />,
        },
        {
          id: "crossTens",
          label: "By 10s to 310",
          spot: LOOK.crossTens.target,
          lookFrom: 3,
          say: pv("280, 290, 300, 310. 10 tens make a new hundred."),
          render: (p) => <CrossTensPlayer h={2} t0={8} after={1} {...p} />,
        },
        {
          id: "hundreds",
          label: "By hundreds to 1000",
          spot: "u2-hundreds",
          say: pv("600, 700, 800, 900, 1000. 10 hundreds make 1000."),
          render: (p) => <HundredsPlayer {...p} />,
        },
        {
          id: "by5",
          label: "By fives from 47",
          spot: LOOK.by5.target,
          lookFrom: 1,
          say: (
            <>
              Count by <BySkip n={5} /> from 47: 47, 52, 57, 62, 67. Each hop adds 5.
            </>
          ),
          render: (p) => <HopPlayer seq={[47, 52, 57, 62, 67]} step={5} known={1} endCap="You can start at any number. Add 5 each hop." {...p} />,
        },
      ]}
    />
  );
}

const SKIP_OPTIONS = [
  { id: "1", label: "1s" },
  { id: "2", label: "2s" },
  { id: "5", label: "5s" },
  { id: "10", label: "10s" },
  { id: "100", label: "100s" },
] as const;
type SkipId = (typeof SKIP_OPTIONS)[number]["id"];
/** Far-apart starts for Now you try (round 1, C1-15); none is a Check or Explore count. */
const START_PRESETS = [47, 195, 290, 594] as const;

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // By 2s from 594 (crosses 600; not a Check or Explore count).
  const [skipId, setSkipId] = useState<SkipId>("2");
  const skip = Number(skipId);
  const maxStart = 1000 - 4 * skip;
  const [startRaw, setStart] = useState(594);
  const start = Math.min(startRaw, maxStart);
  const seq = buildSequence(start, skip, 5);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <div {...lookHereSpot("u2-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
          Now you try. Pick how to count and where to start.
        </ReadAloud>
        <div className="control-row" data-readaloud-part>
          {/* Round 1 (E1-01): the voice says "ones, twos, fives" (the shared picker takes text labels only). */}
          <div data-tts-say="Count by ones, twos, fives, tens or hundreds." style={{ display: "contents" }}>
            <Segmented label="Count by" value={skipId} onChange={setSkipId} options={[...SKIP_OPTIONS]} />
          </div>
          {/* Round 1 (C1-15): the stepper moves by the count-by amount; preset starts jump far. */}
          <Stepper label="Start at" value={start} min={0} max={maxStart} step={skip} onChange={setStart} tone="c" />
          {START_PRESETS.map((v) => (
            <button key={v} type="button" className="btn ghost try-btn" disabled={v > maxStart} onClick={() => setStart(v)}>
              Start at {v}
            </button>
          ))}
          {!introActive && (
            <button
              type="button"
              className="btn ghost"
              style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined}
              onClick={() => setShowCheck((v) => !v)}
            >
              Check for Understanding
            </button>
          )}
        </div>
        <SkipLine seq={seq} known={seq.length} step={skip} />
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 20, margin: 0 }}>
          Count by <BySkip n={skip} />: {seq.join(", ")}.
        </ReadAloud>
        {seq.some((v, i) => i > 0 && Math.floor(v / 100) > Math.floor(seq[i - 1] / 100)) && (
          <ReadAloud as="p" className="muted small" style={{ margin: 0 }}>
            {pv(skip === 100 ? "You passed a new hundred. One more big square." : "You passed a new hundred. 10 tens make a new hundred.")}
          </ReadAloud>
        )}
      </div>
      {(introActive || showCheck) && <CountingCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const COUNT_BUCKETS = ["count1", "skip2", "skip5", "skip10", "skip100", "offsetStart", "checkCount"] as const;
export type CountBucket = (typeof COUNT_BUCKETS)[number];

/** A {start, step} that lands in the bucket: counts 1–10 cross a hundred on one of the 3 asked numbers. */
function pickStartStep(bucket: Exclude<CountBucket, "checkCount">): { start: number; step: number } {
  if (bucket === "count1") return { start: randInt(1, 9) * 100 - randInt(2, 4), step: 1 };
  if (bucket === "skip2") return { start: randInt(1, 9) * 100 - 2 * randInt(2, 4), step: 2 };
  if (bucket === "skip5") return { start: randInt(1, 9) * 100 - 5 * randInt(2, 4), step: 5 };
  if (bucket === "skip10") return { start: randInt(1, 9) * 100 - 10 * randInt(2, 4), step: 10 };
  // By 100s up to 1000 (the one 4-digit number in this lab).
  if (bucket === "skip100") return { start: randInt(1, 6) * 100, step: 100 };
  // offsetStart: by 5s, 10s or 100s from a number that is not a multiple of the step (47, 52, 57 …).
  // Round 1 (C1-07): by 100s from 347 is in the Test, so it is practiced here (start 101–599, end ≤ 999).
  const step = pick([5, 10, 100] as const);
  let start: number;
  do {
    start = step === 100 ? randInt(101, 599) : randInt(101, 880);
  } while (start % step === 0);
  return { start, step };
}

/** How 10 tens become a new hundred, wrongly written: 199 → "1100". */
const glued = (hundredAfter: number) => Number(`${hundredAfter / 100 - 1}100`);

/** The next-number step: Show me plays the crossing when the answer is a new hundred by 1s or 10s. */
function nextStep(seq: number[], k: number, step: number): NumberStep {
  const prev = seq[k - 1];
  const ans = seq[k];
  const crosses = Math.floor(ans / 100) > Math.floor(prev / 100);
  return {
    kind: "number",
    // Round 2 (E2-28): "What comes after 200?" means 201 in plain English, so a skip count names its step.
    prompt:
      k === 2 ? (
        step === 1 ? (
          <>What comes after {prev}?</>
        ) : (
          <>
            Count by <BySkip n={step} />. What comes after {prev}?
          </>
        )
      ) : (
        <>Then what comes next?</>
      ),
    // Round 1 (C1-07, E1-15): by 100s every step passes a hundred, so say what changes instead.
    hint:
      step === 1
        ? `Count 1 more than ${prev}.`
        : step === 100
          ? ans === 1000
            ? pv("Count on 100 from 900. 10 hundreds make 1000.")
            : pv(`Count on 100 from ${prev}. Only the hundreds change.`)
          : crosses
            ? pv(`Count on ${step} from ${prev}. You pass a new hundred.`)
            : `Count on ${step} from ${prev}.`,
    showMe: crosses && (step === 1 || step === 10) ? pv(`${prev} and ${step} more. 10 tens make a new hundred. ${ans}.`) : `${prev} and ${step} more is ${ans}.`,
    showMeHoldMs: crosses && (step === 1 || step === 10) ? countAlongMs(7) : countAlongMs(2),
    explain: `${prev} + ${step} = ${ans}.`,
    answer: ans,
    tone: "c",
    diagnose: (v) => {
      if (ans % 100 === 0 && ans >= 200 && ans < 1000 && v === glued(ans)) return "That is not how we write it. 10 tens make a new hundred.";
      if (step > 1 && v === prev + 1) return `Count on ${step}, not 1.`;
      if (step === 100 && v === prev + 10) return "Count on 100, not 10.";
      if (v === prev) return "Move forward to the next number.";
      if (v < prev) return "Count up, not down.";
      return null;
    },
  };
}

/** The line: the 2 given numbers, then the found ones; help hops to the next "?". Crossing Show me plays the blocks. */
function countVisual(seq: number[], step: number, first: number) {
  return (done: number, help?: VisualHelp) => {
    const i = help?.step ?? done;
    const k = first + i; // index in seq being asked
    const showing = !!help?.showMe && help.step === i;
    const prev = seq[k - 1];
    const ans = seq[k];
    const crosses = ans !== undefined && Math.floor(ans / 100) > Math.floor(prev / 100) && ans < 1000;
    if (showing && crosses && step === 1 && prev % 100 === 99) return <CrossOnePlayer key={`s${i}`} h={Math.floor(prev / 100)} />;
    if (showing && crosses && step === 10 && prev % 100 === 90) return <CrossTensPlayer key={`s${i}`} h={Math.floor(prev / 100)} t0={9} after={0} />;
    const reveal = showing ? [k] : [];
    return <SkipLine seq={seq} known={first + done} step={step} hopTo={pointing(help, i) || showing ? k : undefined} reveal={reveal} landmarks={step === 5 && seq[0] % 5 !== 0 ? 5 : undefined} />;
  };
}

function countProblem(bucket: Exclude<CountBucket, "checkCount">): Problem {
  const { start, step } = pickStartStep(bucket);
  const seq = buildSequence(start, step, 5);
  return {
    title: "Counting to 1000",
    bucket,
    story: countPrompt(step, seq.slice(0, 2), 3),
    visual: countVisual(seq, step, 2),
    steps: [nextStep(seq, 2, step), nextStep(seq, 3, step), nextStep(seq, 4, step)],
    wrapUp: (
      <>
        Count by <BySkip n={step} />: {seq.join(", ")}.
      </>
    ),
  };
}

const NAMES = [
  ["Sam", "he"],
  ["Mia", "she"],
  ["Ben", "he"],
  ["Ana", "she"],
  ["Leo", "he"],
] as const;

/**
 * Someone's count across a hundred: right half the time, else "199, 1100".
 * Round 2 (C2-20, E2-28): the story shows only the first two numbers; the
 * student types the crossing first ("Count by 10s. What comes after 190?"),
 * then judges what the person said (Yes/No). Nothing prints the typed answer
 * before it is asked.
 */
function checkCountProblem(): Problem {
  const [name, pron] = pick(NAMES);
  const step = pick([1, 10] as const);
  const h = randInt(1, 8);
  const seq = step === 1 ? [h * 100 + 98, h * 100 + 99, (h + 1) * 100] : [h * 100 + 80, h * 100 + 90, (h + 1) * 100];
  const right = Math.random() < 0.5;
  const said = right ? seq[2] : glued(seq[2]);
  const by = <BySkip n={step} />;
  return {
    title: "Is the count right?",
    bucket: "checkCount",
    story: (
      <>
        {name} counts by {by}: {seq[0]}, {seq[1]}, …
      </>
    ),
    visual: (done, help) => {
      const showing = !!help?.showMe;
      if (showing && help?.step === 0) return step === 1 ? <CrossOnePlayer key="s" h={h} /> : <CrossTensPlayer key="s" h={h} t0={9} after={0} />;
      const i = help?.step ?? done;
      return <SkipLine seq={seq} known={done > 0 ? 3 : 2} step={step} hopTo={pointing(help, i) && i === 0 ? 2 : undefined} />;
    },
    steps: [
      {
        kind: "number",
        prompt:
          step === 1 ? (
            <>What comes after {seq[1]}?</>
          ) : (
            <>
              Count by {by}. What comes after {seq[1]}?
            </>
          ),
        hint: pv(`${seq[1]} and ${step} more. 10 tens make a new hundred.`),
        showMe: pv(`${seq[1]} and ${step} more. 10 tens make a new hundred. ${seq[2]}.`),
        showMeHoldMs: countAlongMs(7),
        explain: `${seq[1]} + ${step} = ${seq[2]}.`,
        answer: seq[2],
        tone: "c",
        diagnose: (v) => {
          if (v === glued(seq[2])) return "That is not how we write it. 10 tens make a new hundred.";
          if (step === 10 && v === seq[1] + 1) return "Count on 10, not 1.";
          if (v === seq[1]) return "Move forward to the next number.";
          if (v < seq[1]) return "Count up, not down.";
          return null;
        },
      },
      choice(
        {
          prompt: (
            <>
              {name} said {said}. Is {pron} right?
            </>
          ),
          hint: `You found ${seq[2]}. Did ${name} say ${seq[2]}?`,
          // Round 3 (E3-41): by 10s, "after 190" would be 191, so say "and 10 more".
          showMe: `${step === 1 ? `After ${seq[1]} comes ${seq[2]}.` : `${seq[1]} and 10 more is ${seq[2]}.`} ${name} said ${said}.`,
          explain: right ? `Yes. ${name} is right.` : `No. ${name} made a mistake.`,
        },
        right ? "Yes" : "No",
        [right ? "No" : "Yes"]
      ),
    ],
    wrapUp: right ? `${name} is right: ${seq.join(", ")}.` : `${name} should count ${seq.join(", ")}. Not ${said}.`,
  };
}

export function countingProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as CountBucket) ?? pick(COUNT_BUCKETS);
  if (bucket === "checkCount") return checkCountProblem();
  return countProblem(bucket);
}

export const countingAndSkipCounting: Unit = {
  id: "countingAndSkipCounting",
  title: "Counting and Skip-Counting to 1000",
  // Spoken through the shell's GOAL_SAY ("by ones … twos, fives"; round 1 E1-01).
  goal: "Count to 1000 by 1s. Count by 2s, 5s, 10s and 100s.",
  standard: "2.NBT.2",
  keyIdea: (
    <>
      <p>
        {pv("After 299 comes 300. 10 ones make a ten. 10 tens make a new hundred.")} We write <Digits n={300} />, not 2100.
      </p>
      <p>
        You can skip-count from any number. Count by <BySkip n={5} /> from 47: 47, 52, 57, 62.
      </p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // Skip-counting should become automatic: the Check comes back every 20 solved problems.
  reintroEverySolved: 20,
  problems: [{ label: "Counting and Skip-Counting", make: countingProblem, buckets: [...COUNT_BUCKETS] }],
  requiredBuckets: [...COUNT_BUCKETS],
  test: countingAndSkipCountingTest,
};
