import { useState, type ReactNode } from "react";
import { CountOnBackPlayer, COB, cobAt, cobLastHop, countOnBackMs, cobEndMs, type Run } from "../diagrams";
import { randInt } from "../../../shared/lib/math";
import { choice, numberBlank, pointing, type Problem, type SentenceStep, type VisualHelp } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { countingOnAndBackTest } from "./CountingOnAndBackTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { PlayStopButton, usePlayer } from "../../../shared/anim/player";
import { SpeakSteps } from "../../../shared/anim/voice";
import { seqTones } from "../../../shared/components/colorWords";

/*
 * Unit 1 pictures (MG2 all6 round 1, curriculum §4a): one moving model
 * everywhere — CountOnBackPlayer (diagrams/CountAnimations). Explore's Watch
 * plays it side by side (count on | count back); "Now you try" plays it once;
 * CFU show-it and Practice Show me play it once (faster, SHOW_SPEED); the
 * finished picture holds its after state; Test pictures show the ask beat only.
 * Count back takes away 2–5 only (user decision 2026-11-28).
 */

type Action = "add" | "take";

/** The player at one beat or playing, keyed so a new run starts from its first beat. */
function Pic({ a, b, action, run = "start", at, through, compact = true }: { a: number; b: number; action: Action; run?: Run; at?: number; through?: number; compact?: boolean }) {
  return <CountOnBackPlayer key={`${a}-${b}-${action}-${run}-${at ?? ""}-${through ?? ""}`} a={a} b={b} action={action} run={run} at={at} through={through} compact={compact} />;
}

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// K–1 design (shared/components/KCheck.tsx): one short question at a time,
// the count-on / count-back picture, typed answers on the number pad. Targets
// both named misconceptions: (1) re-counting from 1 instead of starting from
// the number you have (and from the bigger one), and (2) off-by-one in count
// back. Each question has a "Look here" pointer after its 2nd wrong try;
// "show it" (the picture played once) comes on the 3rd.

/**
 * CFU "Look here" pointers: the Explore spot that teaches each question (shown after its 2nd miss).
 * All five open a Watch example (2026-12-03): cob-keep / cob-count / cob-bigger the left one
 * (count on 4 + 9), cob-back / cob-back-rule the right one (count back 11 − 5).
 */
const LOOK = {
  start: { target: "cob-keep", label: "Explore: don't start at 1", say: "Look here. Don't go back to 1. Start at a number you have." },
  many: { target: "cob-count", label: "Explore: count on", say: "Look here. Count on one at a time." },
  bigger: { target: "cob-bigger", label: "Explore: start at the bigger number", say: "Look here. Start at the bigger number." },
  back: { target: "cob-back", label: "Explore: count back", say: "Look here. Count back one at a time." },
  rule: { target: "cob-back-rule", label: "Explore: how many times to count back", say: "Look here. One hop for each one you take away." },
};

/**
 * A CFU picture by mode: the ask beat (boxes as written, no frog); after a
 * wrong try the frog takes one hop (`wrongAt`, or still the ask beat when
 * the question asks where to start); "show" plays once; "done" holds the end.
 */
const cfuPicture = (a: number, b: number, action: Action, opts: { wrongAt?: number; through?: number } = {}) => (m: CheckMode) =>
  m === "show" ? (
    <Pic a={a} b={b} action={action} run="once" through={opts.through} />
  ) : m === "done" ? (
    <Pic a={a} b={b} action={action} run="end" through={opts.through} />
  ) : (
    <Pic a={a} b={b} action={action} at={m === "wrong" && opts.wrongAt !== undefined ? opts.wrongAt : COB.ask} />
  );

/** A follow-up step's picture (Mr. Lee 2026-11-30, finish the problem): held at `from`, one hop after a miss, played once on "show", held at the end once answered. */
const stepPicture = (a: number, b: number, action: Action, from: number) => (m: CheckMode) =>
  m === "show" ? <Pic a={a} b={b} action={action} run="once" /> : m === "done" ? <Pic a={a} b={b} action={action} run="end" /> : <Pic a={a} b={b} action={action} at={m === "wrong" ? COB.hop1 : from} />;

function CountingCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="8 + 3. Count on. Where do you start?"
            answer={8}
            tone="a"
            // Show it: only the "Start at 8" beat (the frog lands on 8). A wrong try keeps the ask picture (the start is the answer).
            picture={cfuPicture(8, 3, "add", { through: COB.start })}
            nudge="Don't start at 1. Count on."
            why={{ 1: "Don't start at 1. Count on.", 3: "Which number is bigger?" }}
            showText="Watch: start at the 8. Then count on."
            praise="Yes! Start at 8."
            look={LOOK.start}
            // Finish the problem (Mr. Lee 2026-12-01): the old check 2 ("Count on 3 from 8") is now this step, on the right.
            then={[
              {
                prompt: "Now count on 3. Where do you land?",
                answer: 11,
                tone: "c",
                picture: stepPicture(8, 3, "add", COB.start),
                nudge: "Say one number for each hop. Say 3 numbers.",
                why: { 10: "Don't count the 8. Count on from it.", 12: "Say just 3 numbers." },
                showText: "Watch and listen: 9, 10, 11.",
                praise: "Yes! 8 + 3 = 11.",
                look: LOOK.many,
              },
            ]}
            onComplete={done}
          />
        ),
        // Typed, not a two-button pick: one wrong tap on "3" would leave only the answer (C2-01).
        // 3 + 7, not 3 + 8: Q1 (still on screen) already answered 8 (C3-05). The small number comes first (the trap).
        (done) => (
          <TypeCheck
            n={2}
            prompt="3 + 7. Where do you start?"
            answer={7}
            // Orange: the 7 is orange (written second) in the ask picture. Green would match the 3 (all6 follow-up).
            tone="b"
            // Show it: only the swap (7 becomes the Start). The hops wait for the next step (finish the problem, 2026-11-30).
            picture={cfuPicture(3, 7, "add", { through: COB.start })}
            nudge="Which number is bigger?"
            why={{ 3: "Which number is bigger?", 1: "Don't start at 1. Start at a number you have." }}
            showText="Watch: start at 7. It is bigger."
            praise="Yes! Start at 7. It is bigger."
            look={LOOK.bigger}
            then={[
              {
                prompt: "Now count on 3. Where do you land?",
                answer: 10,
                tone: "c",
                picture: stepPicture(3, 7, "add", COB.start),
                nudge: "Say one number for each hop. Say 3 numbers.",
                why: { 9: "Don't count the 7. Count on from it.", 11: "Say just 3 numbers." },
                showText: "Watch and listen: 8, 9, 10.",
                praise: "Yes! 3 + 7 = 10.",
                look: LOOK.many,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="12 − 3. Count back 3 from 12. Where do you land?"
            answer={9}
            tone="c"
            picture={cfuPicture(12, 3, "take", { wrongAt: COB.hop1 })}
            nudge="Count back one at a time. Say 3 numbers."
            why={{ 10: "Don't say 12. Count back from it.", 8: "Say just 3 numbers.", 15: "Count back, not on." }}
            showText="Watch and listen: 11, 10, 9."
            praise="Yes! 11, 10, 9."
            look={LOOK.back}
            onComplete={done}
          />
        ),
        // Finish the problem (Mr. Lee 2026-11-30): typed now (was 3 / 4 / 5 buttons), then where you land.
        // 16 − 4 (was 13 − 4): lands on 12, so it doesn't repeat Q4's 9 on the same screen.
        // Show it stays at the start: the hops (and the landing) wait for the next step.
        (done) => (
          <TypeCheck
            n={4}
            prompt="16 − 4. How many times do you count back?"
            answer={4}
            tone="b"
            picture={cfuPicture(16, 4, "take", { through: COB.start })}
            nudge="Hop back once for each one you take away."
            why={{ 3: "Hop back once for each one you take away.", 5: "Don't count the 16. Hop back from it.", 12: "That is where you land. How many hops?", 16: "How many do you take away?" }}
            showText="Watch: start at 16. Take away 4. That is 4 hops back."
            praise="Yes! Take away 4. Count back 4 times."
            look={LOOK.rule}
            then={[
              {
                prompt: "Count back 4 from 16. Where do you land?",
                answer: 12,
                tone: "c",
                picture: stepPicture(16, 4, "take", COB.start),
                nudge: "Count back one at a time. Say 4 numbers.",
                why: { 13: "Don't say 16. Count back from it.", 11: "Say just 4 numbers.", 20: "Count back, not on." },
                showText: "Watch and listen: 15, 14, 13, 12.",
                praise: "Yes! 16 − 4 = 12.",
                look: LOOK.back,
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

/**
 * Watch (MG2 Explore Watch plan, Mr. Lee 2026-12-03): two examples side by side,
 * both moving, voices take turns (left first). Left: count on 4 + 9 (the boxes
 * swap: start at 9; 10, 11, 12, 13). Right: count back 11 − 5 (10, 9, 8, 7, 6).
 * Look heres: cob-bigger (from the ask beat, so the swap shows), cob-keep and
 * cob-count (from the Start beat) on the left; cob-back and cob-back-rule (from
 * the Start beat) on the right. Neither example ends on a Check answer
 * (8, 11, 7, 10, 9, 4, 12): the left ends on 13 after 4 hops, the right on 6
 * after 5 hops. (The counts pass 10 and 11, and 9, on the way: kept, Mr. Lee 2026-12-03,
 * E1-07 / C1-13.) Watch round 1: say lines give the strategy, not the counts or the end
 * number (C1-15); the step captions say the numbers. Side names on screen (E1-09).
 */
function WatchCarousel() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      examples={[
        {
          id: "on",
          label: "Count on",
          spot: "cob-bigger",
          moreSpots: [
            { spot: "cob-keep", lookFrom: COB.start },
            { spot: "cob-count", lookFrom: COB.start },
          ],
          say: seqTones("4 + 9. Start at the bigger number, 9. Count on 4.", [
            [4, "b"],
            [9, "a"],
            [9, "a"],
            [4, "b"],
          ]),
          render: (p) => (
            <>
              <SideTitle>Count on</SideTitle>
              <CountOnBackPlayer a={4} b={9} action="add" {...p} />
            </>
          ),
        },
        {
          id: "back",
          label: "Count back",
          spot: "cob-back",
          lookFrom: COB.start,
          moreSpots: [{ spot: "cob-back-rule", lookFrom: COB.start }],
          say: seqTones("11 − 5. Start at 11. Count back 5.", [
            [11, "a"],
            [5, "b"],
            [11, "a"],
            [5, "b"],
          ]),
          render: (p) => (
            <>
              <SideTitle>Count back</SideTitle>
              <CountOnBackPlayer a={11} b={5} action="take" {...p} />
            </>
          ),
        },
      ]}
    />
  );
}

/** A Watch side's name above its picture (E1-09: the Look-here labels use these words). */
const SideTitle = ({ children }: { children: ReactNode }) => <p style={{ margin: "0 0 4px", fontWeight: 800 }}>{children}</p>;

/**
 * "Now you try" picture (Mr. Lee decision 1, 2026-12-03): no loop. A number
 * change plays it once, quietly (captions on screen, not spoken), and holds
 * the end; ▶️ Play replays it with the voice.
 */
function useNowPlay() {
  const p = usePlayer();
  return {
    p,
    quiet: () => {
      p.play();
      p.hush();
    },
    props: { playing: p.playing, keepEnd: true, onFinished: () => p.stop() },
  };
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [mode, setMode] = useState<"on" | "back">("on");
  // 6 + 3 and 11 − 4: count back crosses 10, and every control works on first load. They end on 9
  // (Q3's answer) and 7 (Q2's), but no Look here opens Now you try and they show only after a tap
  // (C1-18; 11 − 5, the only other choice, is the Watch's own example).
  const [onA, setOnA] = useState(6);
  const [onB, setOnB] = useState(3);
  const [backA, setBackA] = useState(11);
  const [backB, setBackB] = useState(4);
  // "🐸 One hop": the student drives (hops done so far); null = the picture plays on its own.
  const [manual, setManual] = useState<number | null>(null);
  const now = useNowPlay();

  const add = mode === "on";
  const action: Action = add ? "add" : "take";
  const a = add ? onA : backA;
  const b = add ? onB : backB;
  const big = add ? Math.max(a, b) : a;
  const n = add ? Math.min(a, b) : b;
  const at = manual ?? 0;
  const pos = add ? big + at : a - at;
  // Swap: the other order must still fit the steppers (count on 1–10).
  const canSwap = add && onA !== onB && onA >= 1 && onA <= 10;

  /** Numbers (or the mode) changed: play the new picture once, quietly. */
  const fresh = () => {
    setManual(null);
    now.quiet();
  };

  const line = add ? "Start at the bigger number. Count on one at a time." : "Start at the number you have. Count back one at a time.";
  // From the state, not a list of numbers said (builder: counts come from real values).
  const hopLine =
    manual !== null && manual > 0
      ? `You hopped ${manual} ${manual === 1 ? "time" : "times"}. Now you are on ${pos}.${add ? ` You did not go back to 1. You kept counting from ${big}.` : ""}`
      : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCarousel />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Show"
          value={mode}
          onChange={(m) => {
            setMode(m);
            fresh();
          }}
          options={[
            { id: "on", label: "➕ Count on" },
            { id: "back", label: "➖ Count back" },
          ]}
        />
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

      {/* Each stepper's range comes from the other, so nothing is ever rounded into range. */}
      <div className="control-row" data-readaloud-part>
        {add ? (
          <>
            <Stepper
              label="First number"
              value={onA}
              min={0}
              max={20 - onB}
              step={1}
              onChange={(v) => {
                setOnA(v);
                fresh();
              }}
              tone="a"
            />
            <Stepper
              label="Second number"
              value={onB}
              min={1}
              max={Math.min(10, 20 - onA)}
              step={1}
              onChange={(v) => {
                setOnB(v);
                fresh();
              }}
              tone="b"
            />
            <button
              type="button"
              className="btn ghost"
              disabled={!canSwap}
              onClick={() => {
                setOnA(onB);
                setOnB(onA);
                fresh();
              }}
            >
              🔄 Swap
            </button>
          </>
        ) : (
          <>
            <Stepper
              label="Start"
              value={backA}
              min={Math.max(1, backB)}
              max={20}
              step={1}
              onChange={(v) => {
                setBackA(v);
                fresh();
              }}
              tone="a"
            />
            <Stepper
              label="Take away"
              value={backB}
              min={1}
              max={Math.min(5, backA)}
              step={1}
              onChange={(v) => {
                setBackB(v);
                fresh();
              }}
              tone="b"
            />
          </>
        )}
      </div>

      <div ref={now.p.rootRef} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <SpeakSteps on={now.p.speak}>
          {/* `at` (One hop) wins over play mode. Keyed by run: each play starts from the before picture. */}
          <CountOnBackPlayer
            key={`${mode}-${a}-${b}-${now.p.run}`}
            a={a}
            b={b}
            action={action}
            at={manual !== null ? cobAt(a, b, action, manual) : undefined}
            {...now.props}
          />
        </SpeakSteps>
        <ReadAloud as="p" className="muted small" style={{ margin: 0 }}>
          {hopLine ?? line}
        </ReadAloud>
        <div className="control-row" style={{ alignItems: "center" }} data-readaloud-part>
          <PlayStopButton
            playing={now.p.playing && manual === null}
            onClick={() => {
              if (now.p.playing && manual === null) now.p.pause();
              else {
                setManual(null);
                now.p.play();
              }
            }}
          />
          {/* Grays out once every hop is done (the End shows). */}
          <button
            type="button"
            className="btn ghost"
            disabled={n === 0 || (manual !== null && manual >= n)}
            onClick={() => {
              now.p.stop();
              setManual((m) => (m ?? 0) + 1);
            }}
          >
            🐸 One hop
          </button>
        </div>
      </div>
      {/* Below the picture, so students explore first, then check. The Check waits on a first visit
          until the left Watch example has played ("Watch first", shared). */}
      {(introActive || showCheck) && <CountingCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

/** "9, 10, 11" — the numbers you say counting from `from` to `to`. */
const countWords = (from: number, to: number) => {
  const dir = to > from ? 1 : -1;
  return Array.from({ length: Math.abs(to - from) }, (_, k) => from + (k + 1) * dir).join(", ");
};

/** Show me on step i: the picture plays once. */
const showing = (help: VisualHelp | undefined, i: number) => !!help?.showMe && help.step === i;

/**
 * "Say the numbers: ☐, ☐, ☐" — one typed box per number said while counting
 * back from `start` to `end` (2 or more boxes). Typing exactly that many,
 * starting one below the start, is the off-by-one check.
 */
function sayNumbersStep(base: Omit<SentenceStep, "kind" | "parts" | "blanks" | "more">, start: number, end: number): SentenceStep {
  const nums = Array.from({ length: Math.abs(end - start) }, (_, k) => start + (k + 1) * Math.sign(end - start));
  const blanks = nums.map((n) => numberBlank(n));
  return {
    ...base,
    kind: "sentence",
    parts: ["", ", ", nums.length > 2 ? ", " : ""],
    blanks: [blanks[0], blanks[1]],
    more: blanks.slice(2).map((b, k) => ({ blank: b, after: k + 3 < nums.length ? ", " : "" })),
  };
}

type Bucket = "countOnLarger" | "countOnSmallFirst" | "countBackSmall" | "countBackCross";
const BUCKETS: Bucket[] = ["countOnLarger", "countOnSmallFirst", "countBackSmall", "countBackCross"];

/**
 * A count-on problem, x + y as written (the bigger number first or second).
 * Picture: the ask beat (colored as written) until step 1 is answered or
 * missed; then the bigger number is the Start. Step 2's help: the frog takes
 * one hop; Show me plays one hop / the whole count.
 */
function countOnProblem(bucket: Bucket, x: number, y: number): Problem {
  const big = Math.max(x, y);
  const small = Math.min(x, y);
  const total = x + y;
  const smallFirst = x < y;
  return {
    title: "Counting on",
    bucket,
    story: `Find ${x} + ${y} by counting on.`,
    visual: (done, help) => {
      if (showing(help, 2)) return <Pic a={x} b={y} action="add" run="once" />;
      if (showing(help, 1)) return <Pic a={x} b={y} action="add" run="once" through={COB.hop1} />;
      if (done >= 3) return <Pic a={x} b={y} action="add" run="end" />;
      if (done >= 2 || pointing(help, 1) || pointing(help, 2)) return <Pic a={x} b={y} action="add" at={COB.hop1} />;
      // Step 1 answered, or a wrong tap on it (a two-button step must teach on its first miss): the bigger number becomes the Start.
      if (done >= 1 || (help?.step === 0 && help.wrong > 0)) return <Pic a={x} b={y} action="add" at={COB.start} />;
      return <Pic a={x} b={y} action="add" at={COB.ask} />;
    },
    steps: [
      choice(
        { prompt: `${x} + ${y}. Which number do you start at?`, hint: "Start at the bigger number.", explain: smallFirst ? `Start at ${big}. It is bigger. You count less.` : `Start at ${big}. It is bigger.` },
        String(big),
        [String(small)]
      ),
      {
        kind: "number",
        prompt: `Count on from ${big}. What do you say first?`,
        hint: smallFirst ? "One more than the bigger number." : "One more than the start.",
        showMe: `One hop from ${big}. One more than ${big} is ${big + 1}.`,
        showMeHoldMs: countOnBackMs(x, y, "add", COB.hop1),
        explain: `${big} + 1 = ${big + 1}.`,
        answer: big + 1,
      },
      {
        kind: "number",
        prompt: `Count on ${small} from ${big}. Where do you land?`,
        hint: `Say ${small} ${small === 1 ? "number" : "numbers"} after ${big}.`,
        showMe: `Start at ${big}. Count on ${small}: ${countWords(big, total)}.`,
        showMeHoldMs: countOnBackMs(x, y, "add"),
        explain: `${big} + ${small} = ${total}.`,
        answer: total,
      },
    ],
    wrapUp: smallFirst ? `${x} + ${y} = ${total}. Starting at ${big} was faster.` : `${x} + ${y} = ${total}, by counting on ${small} from ${x}.`,
  };
}

/** A count-back problem: say each number counting back, then write the answer. */
function countBackProblem(bucket: Bucket, start: number, sub: number, title: string, story: string, wrapUp: string): Problem {
  const result = start - sub;
  return {
    title,
    bucket,
    story,
    visual: (done, help) => {
      if (showing(help, 0)) return <Pic a={start} b={sub} action="take" run="once" />;
      if (showing(help, 1) || done >= 2) return <Pic a={start} b={sub} action="take" run="end" />;
      // After the numbers are said, every hop stays drawn (the End shows only once step 2 is done).
      if (done >= 1 || pointing(help, 1)) return <Pic a={start} b={sub} action="take" at={cobLastHop(start, sub, "take")} />;
      if (pointing(help, 0)) return <Pic a={start} b={sub} action="take" at={COB.hop1} />;
      return <Pic a={start} b={sub} action="take" at={COB.start} />;
    },
    steps: [
      sayNumbersStep(
        {
          prompt: `Count back ${sub} from ${start}. Say the numbers.`,
          hint: `Count back one at a time. Don't say ${start}.`,
          showMe: `Start at ${start}. Count back ${sub}: ${countWords(start, result)}.`,
          showMeHoldMs: countOnBackMs(start, sub, "take"),
          explain: `${countWords(start, result)}. That is ${sub} numbers.`,
        },
        start,
        result
      ),
      {
        kind: "number",
        prompt: `So ${start} − ${sub} = ?`,
        hint: "Where did you land?",
        showMe: `You said ${countWords(start, result)}. You landed on ${result}.`,
        showMeHoldMs: cobEndMs,
        explain: `${start} − ${sub} = ${result}.`,
        answer: result,
      },
    ],
    wrapUp,
  };
}

function countingProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "countOnLarger" || bucket === "countOnSmallFirst") {
    // countOnLarger: the bigger number written FIRST (still start from it, not from 1).
    // countOnSmallFirst: the SMALLER number first — does the student start at the first number written?
    // Never equal numbers (6 + 6 asked "6 or 6?").
    let big = 0;
    let small = 0;
    do {
      big = randInt(5, 17);
      small = randInt(1, 9);
    } while (big + small > 20 || small >= big);
    return bucket === "countOnLarger" ? countOnProblem(bucket, big, small) : countOnProblem(bucket, small, big);
  }

  if (bucket === "countBackSmall") {
    // Count back WITHOUT crossing into a different "ten" — isolates the
    // mechanics from the extra decade-crossing difficulty of the other bucket.
    // At least 2 numbers to say, so the "say the numbers" boxes check the count.
    let start = 0;
    let sub = 0;
    do {
      start = randInt(4, 20);
      sub = randInt(2, 4);
    } while (start - sub < 0 || Math.floor(start / 10) !== Math.floor((start - sub) / 10));
    return countBackProblem(bucket, start, sub, "Counting back", `Find ${start} − ${sub} by counting back.`, `${start} − ${sub} = ${start - sub}, by counting back ${sub} from ${start}.`);
  }

  // countBackCross — the hard bucket: from the teens to below 10 (13 − 4 = 9).
  // Take away 2–5 only (all6 C1-04, user decision): counting back more is the slow way.
  // Start 11–14: 15 − 5 is already 10.
  let start = 0;
  let sub = 0;
  do {
    start = randInt(11, 14);
    sub = randInt(2, 5);
  } while (start - sub >= 10);
  return countBackProblem(bucket, start, sub, "Counting back", `Find ${start} − ${sub} by counting back. You will go below 10.`, `${start} − ${sub} = ${start - sub}. You went below 10.`);
}

export const countingOnAndBack: Unit = {
  id: "countingOnAndBack",
  title: "Counting On and Counting Back",
  goal: "Count on to add. Count back to take away.",
  standard: "1.OA.5",
  keyIdea: (
    <>
      <p>Start at the bigger number. Then count on.</p>
      <p>To take away 3, count back 3.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // No reintroEverySolved — this is a strategy to be reasoned through each
  // time, not a fact to memorize (contrast Unit 5's fluency buckets).
  problems: [{ label: "Counting On and Back", make: countingProblem, buckets: BUCKETS, bucketNames: { countOnLarger: "Count on: bigger number first", countOnSmallFirst: "Count on: smaller number first", countBackSmall: "Count back", countBackCross: "Count back past 10" } }],
  requiredBuckets: BUCKETS,
  test: countingOnAndBackTest,
};
