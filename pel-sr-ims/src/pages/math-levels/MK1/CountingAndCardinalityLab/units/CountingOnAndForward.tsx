import { useCallback, useEffect, useId, useState } from "react";
import { BigDigit, CountOnFramePlayer, CounterGroup, CrossTenPlayer, TenGroups, TensPlayer, countAlongMs } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { WatchFirstGate } from "../../../shared/anim/watchFirst";
import { SpeakSteps } from "../../../shared/anim/voice";
import { CountOnCheck, PickCheck, Reveal } from "./KCheck";
import { randInt } from "../../../shared/lib/math";
import { choice, type Problem, type Step } from "../../../shared/engine/types";
import { QB, Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { countingOnAndForwardTest } from "./CountingOnAndForwardTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { sayText } from "../../../shared/tts/speechEngine";
import { countUp } from "./words";
import { numTones, type WordTone } from "../../../shared/components/colorWords";
import type { ExploreTarget } from "../../../shared/components/CfuPointers";

/**
 * CFU "Look here" pointers (MK1 anim review C1-01, Mr. Lee 2026-12-02): each
 * opens the matching Watch example, never one showing the question's answer
 * (the examples count 6 → 10, 57 → 61 and 60 → 100 by tens; the Check's
 * answers are 30, 21, 30, 50, 39–41). The ten-frame labels under full frames
 * print the decade chain (10, 20, 30 …), which the unit teaches; no caption or
 * Look-here line names 30 or 50 (MK1 anim review C2-12). Q4 (38 + 3, crosses
 * 40) points to "Start at 57", which crosses a ten (C2-02).
 */
const LOOK: Record<string, ExploreTarget> = {
  countOn: { target: "u1-count-on", label: "Explore: count on", say: "Look here. Start at the number. Count on." },
  newTen: { target: "u1-new-ten", label: "Explore: a new ten", say: "Look here. 59, then 60. A new ten!" },
  tens: { target: "u1-tens", label: "Explore: count by tens", say: "Look here. Count by tens. One more ten." },
};

/** Colors a problem's numbers like its picture (MK1 anim review C1-03): the start in the dots' color, the next number in the "?" box's color. */
const tint = (text: unknown, tones: Record<number, WordTone>) => (typeof text === "string" ? numTones(text, tones) : text);
const withNumColors = (p: Problem, tones: Record<number, WordTone>): Problem => ({
  ...p,
  story: tint(p.story, tones) as Problem["story"],
  wrapUp: tint(p.wrapUp, tones) as Problem["wrapUp"],
  steps: p.steps.map((st) => ({
    ...st,
    prompt: tint(st.prompt, tones),
    hint: tint(st.hint, tones),
    explain: tint(st.explain, tones),
    ...(st.showMe !== undefined ? { showMe: tint(st.showMe, tones) } : {}),
  })) as Problem["steps"],
});

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// Fixed, hand-picked questions (never randomized — a one-time comprehension
// check, not practice reps), same convention as every other gated unit in
// this app's labs (RealWorldNegatives.tsx, ComparingOrdering.tsx).

// Kindergarten-sized: one short question, a picture, a typed answer (3 of 4
// questions). Ideas checked: the count crosses into a new ten after 9 (29 ->
// 30, 49 -> 50), counting by ones vs by tens from the same number, and
// counting on three numbers across a ten.

function CountingCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  const [done, setDone] = useState({
    after29: false,
    onesTens: false,
    after49: false,
    countThree: false,
  });
  const [half, setHalf] = useState(false); // question 2 has two parts: ones, then tens
  const allDone = Object.values(done).every(Boolean);
  useEffect(() => {
    if (allDone) onComplete?.();
  }, [allDone, onComplete]);
  const mark = (key: keyof typeof done) => () => setDone((d) => (d[key] ? d : { ...d, [key]: true }));
  const onesDone = useCallback(() => setHalf(true), []);

  // "Watch first" like CheckSequence (this check is hand-built): greyed until the Explore
  // carousel has played once on a first visit; show-it captions here are never spoken.
  return (
    <WatchFirstGate>
      <SpeakSteps on={false}>
    <div className="align-drill">
      <ReadAloud as="p" className="intro-gate-title">
        Show what you know!
      </ReadAloud>
      {/* One question at a time: the next appears when this one is answered. */}
      <CountOnCheck n={1} prompt={numTones("What comes after 29?", { 29: "a" })} start={29} praise="30 starts a new ten!" look={LOOK.newTen} onComplete={mark("after29")} />
      {done.after29 && (
        <Reveal>
          <CountOnCheck n={2} prompt={numTones("Count by ONES. What comes after 20?", { 20: "a" })} start={20} look={LOOK.countOn} onComplete={onesDone} />
        </Reveal>
      )}
      {half && (
        <Reveal>
          <CountOnCheck
            n={2}
            prompt={numTones("Now count by TENS. What comes after 20?", { 20: "a" })}
            start={20}
            by={10}
            tone="c"
            praise="One more ten!"
            look={LOOK.tens}
            onComplete={mark("onesTens")}
          />
        </Reveal>
      )}
      {done.onesTens && (
        <Reveal>
          <PickCheck
            n={3}
            prompt={numTones("What comes after 49?", { 49: "a" })}
            picture={<TenGroups value={49} tone="a" labels target={50} targetTone="b" />}
            showPicture={<TenGroups value={50} tone="a" labels countAlong={[49, 50]} targetTone="b" />}
            showText="Watch and listen: 49, 50."
            options={["40", "50", "60"].map((d) => ({
              id: d,
              label: <BigDigit d={d} size={44} />,
            }))}
            answer="50"
            why={{
              "40": "40 comes before 49. Count on.",
              "60": "60 is too far. Count on just one.",
            }}
            praise="Yes! 50 starts a new ten!"
            look={LOOK.newTen}
            onComplete={mark("after49")}
          />
        </Reveal>
      )}
      {done.after49 && (
        <Reveal>
          <CountOnCheck n={4} prompt={numTones("Start at 38. Count on 3 more.", { 38: "a" })} start={38} count={3} look={LOOK.newTen} onComplete={mark("countThree")} />
        </Reveal>
      )}
    </div>
      </SpeakSteps>
    </WatchFirstGate>
  );
}

// ============================================================================
// EXPLORE
// ============================================================================

/**
 * The moving picture (Mr. Lee 2026-12-02, approved mockup): a ten-frame with
 * the start in blue; "Start at 6. Count on." Orange dots fill the empty boxes
 * (7, 8, 9, 10), then "10! Every box is full." Not the Check's numbers (30,
 * 21, 50, 41). The Check counts on too ("Start at 38. Count on 3 more.").
 * Review C1-02 (Mr. Lee 2026-12-02): plus "Start at 57" (a new ten at 60, then
 * 61) and "Count by tens" (60 → 100), so every idea the Check asks is shown.
 */
function WatchCarousel() {
  // Side by side (Mr. Lee 2026-12-02): "Start at 6" and "Start at 57" (a new ten) next to each
  // other; "Count by tens" is a tab (a different idea). "Start at 3" is gone: it repeated "Start at 6".
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Count on"
      examples={[
        { id: "six", label: "Start at 6", spot: LOOK.countOn.target, say: "Start at 6. Count on: 7, 8, 9, 10. Every box is full.", render: (p) => <CountOnFramePlayer start={6} {...p} /> },
        {
          id: "new-ten",
          label: "Start at 57",
          spot: LOOK.newTen.target,
          lookFrom: 2,
          say: "Start at 57. Count on: 58, 59, 60. A new ten! 61.",
          render: (p) => <CrossTenPlayer start={57} {...p} />,
        },
        { id: "tens", label: "Count by tens", spot: LOOK.tens.target, say: "Start at 60. Count by tens: 70, 80, 90, 100.", render: (p) => <TensPlayer start={60} end={100} {...p} /> },
      ]}
    />
  );
}

/** "23. That is 2 tens and 3 more." (8 words or fewer). */
function countLine(n: number): string {
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  if (tens === 0) return `${n}.`;
  const t = `${tens} ten${tens === 1 ? "" : "s"}`;
  return ones === 0 ? `${n}. That is ${t}.` : `${n}. That is ${t} and ${ones} more.`;
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [mode, setMode] = useState<"ones" | "tens">("ones");
  const [current, setCurrent] = useState(1);
  const [trail, setTrail] = useState<number[]>([1]);
  const [start, setStart] = useState(1);

  const step = mode === "tens" ? 10 : 1;
  const voiceId = useId();
  const sayNext = () => {
    const next = current + step; // the button grays out instead of jumping past 100
    // The button's job is to say the number, so it speaks even if auto-read is off.
    sayText(voiceId, String(next));
    setCurrent(next);
    setTrail((t) => [...t.slice(-4), next]);
  };
  const resetTo = (n: number) => {
    setStart(n);
    setCurrent(n);
    setTrail([n]);
  };
  const crossedDecade = trail.length > 1 && Math.floor(trail[trail.length - 1] / 10) !== Math.floor(trail[trail.length - 2] / 10);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCarousel />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Count by"
          value={mode}
          onChange={(m) => {
            setMode(m);
            resetTo(m === "tens" ? 0 : 1);
          }}
          options={[
            { id: "ones", label: "Ones" },
            { id: "tens", label: "Tens" },
          ]}
        />
        <Stepper label="Start at" value={start} min={0} max={95} step={1} onChange={resetTo} tone="a" />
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

      <div className="control-row" style={{ alignItems: "center" }} data-readaloud-part>
        <button className="btn primary" onClick={sayNext} disabled={current + step > 100}>
          Say the next number
        </button>
        <span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {trail.map((n, i) => (
            <span
              key={i}
              style={{
                fontWeight: 800,
                fontSize: 18,
                padding: "4px 10px",
                borderRadius: 999,
                background: i === trail.length - 1 && crossedDecade ? "var(--good-soft)" : "var(--grid)",
                color: i === trail.length - 1 && crossedDecade ? "var(--good)" : "var(--ink)",
              }}
            >
              {n}
            </span>
          ))}
        </span>
      </div>

      <TenGroups value={current} tone="a" labels />
      <ReadAloud as="p" className="muted small">
        {/* K English (MK1 anim review E1-08): short sentences, no "bundle". */}
        {/* E3-28: what to tap before the first tap, in every mode; after that the count line, plus
            "A new ten!" only when the count just crossed a ten. The 59 → 60 example lives in Watch. */}
        {trail.length === 1 ? `Start at ${start}. Tap Say the next number.` : `${countLine(current)}${crossedDecade ? " A new ten!" : ""}`}
      </ReadAloud>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <CountingCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "onesShort" | "onesLong" | "tens" | "forwardCross";
const BUCKETS: Bucket[] = ["onesShort", "onesLong", "tens", "forwardCross"];

function countingProblem(targetBucket?: string): Problem {
  const { problem, tones } = buildCountingProblem(targetBucket);
  return withNumColors(problem, tones);
}

/** Wraps a built problem with the colors of its numbers. */
const colored = (problem: Problem, tones: Record<number, WordTone>) => ({ problem, tones });

function buildCountingProblem(targetBucket?: string): { problem: Problem; tones: Record<number, WordTone> } {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "onesShort") {
    const n = randInt(3, 19); // at least 2 dots to start: "there are 2"
    const before = n - 1;
    const after = n + 1;
    return colored({
      title: "What comes next?",
      bucket,
      story: `Count the dots: there are ${before}. What number comes right after ${before} when you keep counting?`,
      // One more dot appears after each answered step, so step 2 ("after n?")
      // shows n dots. Step 1's "Show me" counts the dots up to the new one.
      visual: (done, help) => {
        if (help?.showMe && help.step === 0) return <CounterGroup count={n} arrangement="line" tone="a" seed={before} countAlong />;
        return <CounterGroup count={before + Math.min(done, 2)} arrangement="line" tone="a" seed={before} />;
      },
      steps: [
        {
          kind: "number",
          showMeHoldMs: countAlongMs(n),
          prompt: `What number comes right after ${before}?`,
          hint: "Count the dots. Then say the next number.",
          showMe: `Count the dots: ${countUp(1, before)}. The next number is ${n}.`,
          explain: `${before} + 1 = ${n}.`,
          answer: n,
        },
        {
          kind: "number",
          prompt: `Now what number comes right after ${n}?`,
          hint: "Keep going. Say the next number.",
          showMe: `Say ${n}. The next number is ${after}.`,
          explain: `${n} + 1 = ${after}.`,
          answer: after,
        },
      ],
      wrapUp: `Counting forward from ${before}: ${before}, ${n}, ${after}.`,
    }, { [before]: "a" });
  }

  if (bucket === "onesLong") {
    const n = randInt(21, 99);
    const before = n - 1;
    const after = n + 1;
    return colored({
      title: "Keep counting",
      bucket,
      story: `There are ${before} counters, all bundled into groups of ten. What comes right after ${before}?`,
      // The picture moves with the student: step 1 shows `before`, step 2
      // shows `n`. The "?" box is where the next dot goes, colored to match
      // the answer box.
      // Once solved (no `help` = finished, not a "Show me" preview), count
      // along before, n, after on the dots in a loop; the wrap-up buttons wait
      // for one full pass (wrapUpHoldMs).
      // "Show me" stays on the step being asked: it counts from that step's
      // number onto the "?" dot (e.g. 93, 94), not ahead to the next step.
      visual: (done, help) => {
        if (help?.showMe)
          return <TenGroups value={before + help.step + 1} tone="a" labels countAlong={[before + help.step, before + help.step + 1]} targetTone="b" />;
        if (done >= 2 && !help) return <TenGroups value={after} tone="a" labels countAlong={[before, n, after]} targetTone="b" />;
        const shown = before + Math.min(done, 2);
        return <TenGroups value={shown} tone="a" labels target={done < 2 ? shown + 1 : undefined} targetTone="b" />;
      },
      wrapUpHoldMs: 3000,
      steps: [
        {
          kind: "number",
          tone: "b",
          showMeHoldMs: 2000,
          prompt: `What number comes right after ${before}?`,
          hint: "Find the box with the question mark. That's one more dot. Say the next number.",
          showMe: `Say ${before}. The next number is ${n}.`,
          explain: `${before} + 1 = ${n}.`,
          answer: n,
        },
        {
          kind: "number",
          tone: "b",
          showMeHoldMs: 2000,
          prompt: `What number comes right after ${n}?`,
          hint: "Find the box with the question mark again. One more dot, one more number.",
          showMe: `Say ${n}. The next number is ${after}.`,
          explain: `${n} + 1 = ${after}.`,
          answer: after,
        },
      ],
      wrapUp: `${before}, ${n}, ${after}.`,
    }, { [before]: "a", [n]: "b", [after]: "b" });
  }

  if (bucket === "tens") {
    const t = randInt(0, 9);
    const prevVal = t * 10;
    const nextVal = (t + 1) * 10;
    return colored({
      title: "Counting by tens",
      bucket,
      story: `Count by tens: 10, 20, 30, and so on. If you've just said ${prevVal}, what comes next?`,
      // Step 1 shows prevVal; once the jump is made, show nextVal so step 2
      // ("how many groups of ten is nextVal?") has the right bundles to count.
      // During step 1's "Show me", the new group of ten blinks 3 times (and
      // "Got it" waits for it — showMeHoldMs) so the +10 jump is visible.
      visual: (done, help) => (
        <TenGroups
          value={done === 0 ? prevVal : nextVal}
          tone="b"
          labels
          blinkFrame={help?.showMe && help.step === 0 ? t : undefined}
          // Step 2's "Show me": count the groups one per second (showMeHoldMs below).
          countGroups={help?.showMe && help.step === 1}
          targetTone="c"
        />
      ),
      steps: [
        {
          kind: "number",
          showMeHoldMs: 3000,
          prompt: `Counting by tens, what comes right after ${prevVal}?`,
          hint: "Each jump adds one whole group of ten.",
          showMe: `Watch the new ten fill up. ${prevVal}, then one more ten makes ${nextVal}.`,
          explain: `${prevVal} + 10 = ${nextVal}.`,
          answer: nextVal,
        },
        {
          kind: "number",
          showMeHoldMs: (t + 1) * 1000,
          prompt: `How many groups of ten is ${nextVal}?`,
          hint: "Each full frame is ten. Count the frames, not the dots.",
          showMe: `Count the full frames: ${countUp(1, t + 1)}. That is ${t + 1} ten${t + 1 === 1 ? "" : "s"}.`,
          explain: `${nextVal} is ${t + 1} group${t + 1 === 1 ? "" : "s"} of ten.`,
          answer: t + 1,
        },
      ],
      wrapUp: `Counting by tens: ${prevVal}, ${nextVal}.`,
    }, { [prevVal]: "b", [nextVal]: "c" });
  }

  // forwardCross — the real difficulty bucket: starting mid-decade and
  // crossing the boundary. Biased (not guaranteed) toward a genuine crossing
  // so the hard case is reliably reached, without making every problem the
  // same shape.
  const crossing = Math.random() < 0.65;
  let startNum: number;
  if (crossing) {
    const d = randInt(1, 9); // decades 10s..90s, so the top edge (99 -> 100) is reachable too
    startNum = d * 10 + 9;
  } else {
    do {
      startNum = randInt(2, 97);
    } while (startNum % 10 === 9);
  }
  const next = startNum + 1;
  const steps: Step[] = [
    {
      kind: "number",
      tone: "b",
      showMeHoldMs: 2000,
      prompt: `What number comes right after ${startNum}?`,
      hint: "Find the box with the question mark. Say the next number.",
      showMe: `Say ${startNum}. The next number is ${next}.`,
      explain: `${startNum} + 1 = ${next}.`,
      answer: next,
    },
  ];
  if (crossing) {
    const prevDecadeLabel = `the ${Math.floor(startNum / 10) * 10}s`;
    const nextDecadeLabel = next === 100 ? "100" : `the ${Math.floor(next / 10) * 10}s`;
    steps.push(
      choice(
        {
          prompt: `${startNum} to ${next}: which ten did you just start?`,
          hint: "A number ending in 9 is the LAST number of its ten. The next number starts a new ten.",
          showMe:
            next === 100
              ? `${startNum} ends in 9. It is the last one. Next comes 100.`
              : `${startNum} ends in 9. It is the last one. ${next} starts ${nextDecadeLabel}.`,
          explain: `${next} starts ${nextDecadeLabel}, right after finishing ${prevDecadeLabel}.`,
        },
        nextDecadeLabel,
        [prevDecadeLabel],
      ),
    );
  }
  const lessStep = steps.length;
  steps.push({
    kind: "number",
    tone: "b",
    showMeHoldMs: 2000,
    prompt: (
      <>
        What number is{" "}
        <span
          style={{
            background: "var(--qb-soft)",
            borderRadius: 6,
            padding: "0 4px",
          }}
        >
          <QB>one less than</QB>
        </span>{" "}
        {`${next}?`}
      </>
    ),
    hint: "One less means take one dot away. Look at the dot with the X. Count back one.",
    showMe: `Say ${next}. Count back one: ${startNum}.`,
    explain: `One less than ${next} is ${startNum}.`,
    answer: startNum,
  });

  return colored({
    title: "Counting forward",
    bucket,
    story: `Start counting at ${startNum}. What comes next?`,
    // First step: show startNum with the next dot's box marked. After that,
    // show the new count.
    // Step 1: the next dot's box is marked "?". The "one less" step: the last
    // dot gets a blinking X. Once done, the picture is back to startNum.
    // "Show me" shows the step being asked, not the next one: count on
    // (startNum, next), the new ten for the "which ten" choice, and count
    // back (next, startNum) for "one less".
    visual: (done, help) => {
      if (help?.showMe) {
        if (help.step === 0) return <TenGroups value={next} tone="c" labels countAlong={[startNum, next]} targetTone="b" />;
        if (help.step === lessStep) return <TenGroups value={next} tone="c" labels countAlong={[next, startNum]} targetTone="b" />;
        return <TenGroups value={next} tone="c" labels />;
      }
      if (done === 0) return <TenGroups value={startNum} tone="c" labels target={next} targetTone="b" />;
      if (done === lessStep) return <TenGroups value={next} tone="c" labels remove={next} targetTone="b" />;
      if (done > lessStep) return <TenGroups value={startNum} tone="c" labels />;
      return <TenGroups value={next} tone="c" labels />;
    },
    steps,
    wrapUp: crossing ? `${startNum}, ${next} — crossing right into a brand new ten!` : `${startNum}, ${next}.`,
  }, { [startNum]: "c", [next]: "b" });
}

export const countingOnAndForward: Unit = {
  id: "countingOnAndForward",
  title: "Counting On and Counting Forward",
  goal: "Count out loud in order, starting from 1 or from any number someone gives you.",
  standard: "K.CC.1, K.CC.2",
  keyIdea: (
    <>
      <p>Counting means saying numbers in order, each one exactly one more than the last — you can start at 1, or start anywhere someone tells you.</p>
      <p>Every group of ten numbers (the 20s, the 30s...) has exactly ten in it, so after a number ending in 9 always comes a fresh ten, ending in 0.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // The count sequence (including decade words) is a long-term memorized
  // fact, not something re-derived by reasoning each time — periodically
  // re-check it rather than trusting a single early pass forever.
  reintroEverySolved: 20,
  problems: [{ label: "Counting Forward", make: countingProblem, buckets: BUCKETS, bucketNames: { onesShort: "Count a little", onesLong: "Count a lot", tens: "Count by tens", forwardCross: "Count to a new ten" } }],
  requiredBuckets: BUCKETS,
  test: countingOnAndForwardTest,
};
