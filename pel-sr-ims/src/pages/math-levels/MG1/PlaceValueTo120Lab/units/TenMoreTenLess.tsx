import { useState, type ReactNode } from "react";
import { BaseTenBlocks, HundredChart, TakeTensPlayer, TenMovePlayer, countAlongMs } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { randInt } from "../../../shared/lib/math";
import { pointing, type NumberStep, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { QA, QB, QC, Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { tenMoreTenLessTest } from "./TenMoreTenLessTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, TypeCheck, type CheckMode, type TypeStep } from "../../../shared/components/KCheck";
import { countTens, holdFor, tensW } from "./words";
import { pv, pvNums } from "../diagrams/colorWords";

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// K–1 design (shared/components/KCheck.tsx), review round 1: one question at
// a time over a few chart rows or sticks, every answer typed on the number
// pad. Targets: 10 more (down one row, ones stay), 10 less into one digit,
// and taking away tens with sticks (7 tens − 3 tens, then 70 − 30). Explore
// starts at 46, moving 2 tens (review C1-05), so it never shows these answers.
// Mr. Lee 2026-12-01: 7 tens − 3 tens goes on (right side) to 70 − 30 = 40,
// so "tens" words turn into numbers; a new check compares 94 and 114 with 104.

const LOOK = {
  // 2026-12-01 (Explore animations): each spot is one example of the Watch carousel,
  // which jumps to it and plays it once. 10 less got its own spot (was the 10 more chart).
  // Labels name the idea (anim review E1-06).
  column: { target: "u4-column", label: "Explore: 10 more, down one row", say: "Look here. 10 more: go down one row." },
  less: { target: "u4-less", label: "Explore: 10 less, up one row", say: "Look here. 10 less: go up one row." },
  tens: { target: "u4-tens", label: "Explore: take away tens", say: "Look here. Take away sticks. Count what is left." },
  // "7 tens is what number?" (anim review C1-08): the same example, but about what a stick is worth.
  tensValue: { target: "u4-tens", label: "Explore: each stick is 10", say: "Look here. Each stick is 10. 5 tens is 50." },
};

/** A few chart rows: the start lit; a wrong try draws the hop to a "?"; "show" marks the landing. */
const rowPicture = (min: number, max: number, start: number, end: number) => (m: CheckMode) => (
  <HundredChart
    min={min}
    max={max}
    marks={[{ n: start, tone: "a" }, ...(m === "show" || m === "done" ? [{ n: end, tone: "b" as const }] : [])]}
    hop={m === "wrong" || m === "show" ? { from: start, to: end } : undefined}
    ask={m === "wrong" ? end : undefined}
  />
);

/** 7 sticks; 3 crossed out once the student is shown (or has answered); "show" counts the sticks left. */
const takePicture = (tens: number, take: number, label: "count" | "value", alwaysTaken = false) => (m: CheckMode) => (
  <BaseTenBlocks
    key={m}
    tens={tens}
    ones={0}
    tenTone="a"
    takeTens={alwaysTaken || m === "show" || m === "done" ? take : 0}
    ring={m === "wrong" ? "tens" : undefined}
    labels={m === "show" ? { tens: label } : undefined}
    countAlong={m === "show"}
  />
);

/** One box of a number sentence: the number once found, else an empty box. */
function SentenceBox({ v }: { v?: number }) {
  return (
    <span
      style={{
        display: "inline-block",
        minWidth: 52,
        padding: "2px 8px",
        margin: "0 6px",
        textAlign: "center",
        border: v === undefined ? "3px dashed var(--line, #94a3b8)" : "3px solid transparent",
        borderRadius: 10,
      }}
    >
      {v ?? "\u00a0"}
    </span>
  );
}

/** 7 tens − 3 tens = 4 tens, and under it the number sentence filling in (☐ − ☐ = ☐). */
function TakeSentence({ a, b, c }: { a?: number; b?: number; c?: number }) {
  return (
    <div style={{ display: "grid", gap: 6, justifyItems: "center", fontWeight: 800 }}>
      <p style={{ margin: 0, fontSize: 20 }}>{pv("7 tens − 3 tens = 4 tens")}</p>
      <p style={{ margin: 0, fontSize: 28 }} aria-label={`${a ?? "box"} minus ${b ?? "box"} equals ${c ?? "box"}`}>
        <SentenceBox v={a} />−<SentenceBox v={b} />=<SentenceBox v={c} />
      </p>
    </div>
  );
}

/** A follow-up step's picture: the sentence (this step's box filled once it is answered) over some sticks. */
const sentencePicture =
  (known: { a?: number; b?: number; c?: number }, fill: "a" | "b" | "c", answer: number, blocks: (m: CheckMode) => ReactNode) => (m: CheckMode) => (
    <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
      <TakeSentence {...known} {...(m === "done" ? { [fill]: answer } : {})} />
      {blocks(m)}
    </div>
  );

/** Some sticks (not taken away); "show" counts them by tens. */
const tensPicture = (tens: number) => (m: CheckMode) => (
  <BaseTenBlocks key={m} tens={tens} ones={0} tenTone="a" ring={m === "wrong" ? "tens" : undefined} labels={m === "show" || m === "done" ? { tens: "value" } : undefined} countAlong={m === "show"} />
);

/** The merged check's follow-ups: 7 tens is 70, 3 tens is 30, so 70 − 30 = 40. */
const tensToNumbers: TypeStep[] = [
  {
    prompt: pv("7 tens is what number?"),
    answer: 70,
    tone: "a",
    picture: sentencePicture({}, "a", 70, tensPicture(7)),
    nudge: pv("Each stick is 10. Count by tens."),
    why: { 7: pv("7 sticks. Each stick is 10. Count by tens."), 17: pv("Count by tens: 10, 20, 30…") },
    showText: pv("Watch and listen: 10, 20, 30, 40, 50, 60, 70."),
    praise: pv("Yes! 7 tens is 70."),
    look: LOOK.tensValue,
  },
  {
    // No "Look here": the Explore spot shows 3 sticks = 30.
    prompt: pv("3 tens is what number?"),
    answer: 30,
    tone: "a",
    picture: sentencePicture({ a: 70 }, "b", 30, tensPicture(3)),
    nudge: pv("Each stick is 10. Count by tens."),
    why: { 3: pv("3 sticks. Each stick is 10. Count by tens."), 13: pv("Count by tens: 10, 20, 30.") },
    showText: pv("Watch and listen: 10, 20, 30."),
    praise: pv("Yes! 3 tens is 30."),
  },
  {
    prompt: "So 70 − 30 = ?",
    answer: 40,
    tone: "a",
    picture: sentencePicture({ a: 70, b: 30 }, "c", 40, takePicture(7, 3, "value", true)),
    // Check 4's hints (now this step).
    nudge: pv("Each stick is 10. Count the sticks left by tens."),
    why: { 4: pv("That is 4 tens. Each stick is 10. Count by tens."), 100: pv("Take away, don't add.") },
    showText: pv("Watch and listen: 10, 20, 30, 40."),
    praise: pv("Yes! 70 − 30 = 40."),
    look: LOOK.tens,
  },
];

/** A few chart rows with 104 lit and the other number lit; a wrong try or "show" draws the hop from 104. */
const compareTo104 = (other: number) => (m: CheckMode) => (
  <HundredChart
    min={81}
    max={120}
    marks={[
      { n: 104, tone: "a" },
      { n: other, tone: "b" },
    ]}
    hop={m === "wrong" || m === "show" ? { from: 104, to: other } : undefined}
  />
);

const MORE_LESS = [
  { id: "more", label: "more" },
  { id: "less", label: "less" },
];

/** The 114 half (right side) and the "more / less" words of the 94 / 104 check. */
const compareSteps: TypeStep[] = [
  {
    prompt: (
      <>
        94 is 10 <SentenceBox /> than 104. More or less?
      </>
    ),
    answer: "less",
    options: MORE_LESS,
    tone: "b",
    picture: compareTo104(94),
    nudge: "Is 94 up a row or down a row from 104?",
    why: { more: "94 is up one row. Up a row is less." },
    showText: "Watch: from 104, go up one row to 94. 94 is 10 less than 104.",
    praise: "Yes! 94 is 10 less than 104.",
  },
  {
    prompt: (
      <>
        114 is <SentenceBox /> more or less than 104. What number goes in the box?
      </>
    ),
    answer: 10,
    tone: "b",
    picture: compareTo104(114),
    nudge: "Find 104 and 114. How many rows apart?",
    why: {
      1: "Look at the rows. One row is 10.",
      4: "The ones are the same. Look at the tens.",
      110: "Not 110. 114 and 104 are one row apart.",
      114: "That is a number on the chart. How far apart are they?",
      104: "That is a number on the chart. How far apart are they?",
    },
    showText: "Watch: from 104, go down one row to 114. That is 10.",
    praise: "Yes! 114 and 104 are 10 apart.",
  },
  {
    prompt: (
      <>
        114 is 10 <SentenceBox /> than 104. More or less?
      </>
    ),
    answer: "more",
    options: MORE_LESS,
    tone: "b",
    nudge: "Is 114 up a row or down a row from 104?",
    why: { less: "114 is down one row. Down a row is more." },
    showText: "Watch: from 104, go down one row to 114. 114 is 10 more than 104.",
    praise: "Yes! 114 is 10 more than 104.",
  },
];

function TenMoreTenLessCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="What is 10 more than 47?"
            answer={57}
            picture={rowPicture(31, 70, 47, 57)}
            nudge="Find 47. Go down one row."
            why={{ 48: "That is 1 more. Go down one row.", 37: "That is 10 less. For 10 more, go down one row." }}
            showText="Watch: 47. Go down one row. The ones stay the same."
            praise="Yes! 10 more than 47 is 57."
            look={LOOK.column}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="What is 10 less than 12?"
            answer={2}
            picture={rowPicture(1, 30, 12, 2)}
            nudge="Find 12. Go up one row."
            // 22: row words, not "up/down" (Mr. Lee 2026-12-01: the number goes down but you go up a row).
            why={{ 11: "That is 1 less. Go up one row.", 22: "That is 10 more. For 10 less, go up one row." }}
            showText="Watch: 12. Go up one row. The ones stay the same."
            praise="Yes! 10 less than 12 is 2."
            look={LOOK.less}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={pv("7 tens. Take away 3 tens. How many tens are left?")}
            answer={4}
            tone="a"
            picture={takePicture(7, 3, "count")}
            nudge={pv("Take away 3 sticks. Count the rest.")}
            why={{ 10: pv("Take away, don't add."), 3: pv("Count the sticks that are left.") }}
            showText={pv("Watch and listen: 1, 2, 3, 4 sticks are left.")}
            praise={pv("Yes! 4 tens are left.")}
            look={LOOK.tens}
            // Mr. Lee 2026-12-01: merged with old check 4 (70 − 30); the tens become numbers on the right.
            then={tensToNumbers}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={
              <>
                94 is <SentenceBox /> more or less than 104. What number goes in the box?
              </>
            }
            answer={10}
            tone="b"
            picture={compareTo104(94)}
            nudge="Find 104 and 94. How many rows apart?"
            why={{
              1: "Look at the rows. One row is 10.",
              4: "The ones are the same. Look at the tens.",
              90: "Not 90. 94 and 104 are one row apart.",
              94: "That is a number on the chart. How far apart are they?",
              104: "That is a number on the chart. How far apart are they?",
            }}
            showText="Watch: from 104, go up one row to 94. That is 10."
            praise="Yes! 94 and 104 are 10 apart."
            // No "Look here" on any part (anim review C1-09, skipped): every Unit 4 Explore example
            // shows "10" and "more"/"less" in its number sentence, which are this check's answers.
            then={compareSteps}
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

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // 23, not the carousel's 46 (anim review C1-19).
  const [start, setStart] = useState(23);
  // A tens count plus a More/Less switch, so the voice never reads "-3" as "3" (review E1-31).
  const [tensMove, setTensMove] = useState(2);
  const [dir, setDir] = useState<"more" | "less">("more");
  const move = dir === "more" ? tensMove * 10 : -tensMove * 10;
  const result = start + move;
  // Buttons gray out instead of leaving 0-120 (review C1-24): the start's range
  // depends on the move, and the move's range on the start.
  const startMin = dir === "less" ? Math.max(1, tensMove * 10) : 1;
  const startMax = dir === "more" ? Math.min(120, 120 - tensMove * 10) : 120;
  const tensMax = Math.min(3, Math.floor((dir === "more" ? 120 - start : start) / 10));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Watch first (Mr. Lee 2026-12-01, Explore animations). 46 → 56 / 36, 34 + 20 and 50 − 20:
          not the CFU's numbers (47 → 57, 12 → 2, 7 tens − 3 tens, 94 / 114 vs 104).
          "Add tens" (anim review C1-02): two rows, one stick at a time. */}
      <ExploreCarousel
        label="Watch"
        // Side by side (Mr. Lee 2026-12-02): 10 more beside 10 less; add / take away tens tabs.
        layout="pair"
        pairLabel="10 more and 10 less"
        examples={[
          {
            id: "more",
            label: "10 more",
            spot: "u4-column",
            say: pv("10 more: go down one row. The ones stay the same."),
            render: (p) => <TenMovePlayer start={46} dir="more" {...p} />,
          },
          {
            id: "less",
            label: "10 less",
            spot: "u4-less",
            say: pv("10 less: go up one row. The ones stay the same."),
            render: (p) => <TenMovePlayer start={46} dir="less" {...p} />,
          },
          {
            id: "add",
            label: "Add tens",
            // The added tens are violet in the picture (anim review C1-11).
            say: pv("Add 2 tens: go down two rows. The ones stay the same. 34 + 20 = 54.", { tens: "c" }),
            render: (p) => <TenMovePlayer start={34} dir="more" tens={2} {...p} />,
          },
          {
            id: "take",
            label: "Take away tens",
            spot: "u4-tens",
            // The sticks taken away turn orange in the picture.
            say: pv("Take away sticks. Count what is left. 50 − 20 = 30.", { tens: "c", nums: { 50: "a", 20: "c", 30: "a" } }),
            render: (p) => <TakeTensPlayer tens={5} take={2} {...p} />,
          },
        ]}
      />
      <div className="control-row" data-readaloud-part>
        <Stepper label="Start at" value={start} min={startMin} max={startMax} step={1} onChange={setStart} tone="a" />
        <Segmented
          label="Ten more or ten less"
          value={dir}
          onChange={(d) => {
            const room = Math.floor((d === "more" ? 120 - start : start) / 10);
            setDir(d);
            if (tensMove > room) setTensMove(Math.max(0, room));
          }}
          options={[
            { id: "more", label: "More" },
            { id: "less", label: "Less" },
          ]}
        />
        <Stepper label="Tens" value={tensMove} min={0} max={tensMax} step={1} onChange={setTensMove} tone="c" />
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

      <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 24, margin: 0 }}>
        {/* C3-04: the moved tens violet like the hop arrow and the Tens stepper; start and result like the chart marks. */}
        <QA>{start}</QA> {dir === "more" ? "+" : "−"} <QC>{tensMove * 10}</QC> = <QB>{result}</QB>
      </ReadAloud>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <HundredChart
          marks={result >= 1 ? [{ n: start, tone: "a" }, { n: result, tone: "b" }] : [{ n: start, tone: "a" }]}
          hop={result >= 1 && result !== start ? { from: start, to: result } : undefined}
        />
        <ReadAloud as="p" className="muted small" style={{ margin: 0 }}>
          10 more: go down one row. 10 less: go up one row. The ones stay the same.
        </ReadAloud>
      </div>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <TenMoreTenLessCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "tenMoreNoRollover" | "tenLessCrossing" | "addMultipleOfTen" | "subtractMultipleOfTen";
const BUCKETS: Bucket[] = ["tenMoreNoRollover", "tenLessCrossing", "addMultipleOfTen", "subtractMultipleOfTen"];

/** Where a step lands on the chart (a hop from `from` to `to`), or the sticks it counts. */
type Look = { hop: { from: number; to: number } } | { sticks: number };

/**
 * The chart marks only the start before help (review C1-22). A wrong try on a
 * hop step draws the hop with a "?" where it lands; "Show me" draws the hop to
 * the answer. A "how many tens" step shows its sticks as help (counted aloud
 * on "Show me"). A step's landing cell is colored only once it is done.
 */
const chartVisual = (n: number, looks: Look[]) => (done: number, help?: VisualHelp) => {
  const i = help?.step ?? done;
  const look = looks[i];
  const showing = !!help?.showMe && help.step === i;
  const point = pointing(help, i) && !showing;
  const landed = looks.slice(0, done).flatMap((l) => ("hop" in l ? [{ n: l.hop.to, tone: "b" as const }] : []));
  const hop = look && "hop" in look && (point || showing) ? look.hop : undefined;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <HundredChart marks={[{ n, tone: "a" }, ...landed.filter((m) => m.n !== n)]} hop={hop} ask={point && hop ? hop.to : undefined} />
      {look && "sticks" in look && (point || showing) && (
        <BaseTenBlocks key={showing ? "show" : "ring"} tens={look.sticks} ones={0} tenTone="a" ring={point ? "tens" : undefined} labels={showing ? { tens: "value" } : undefined} countAlong={showing} />
      )}
    </div>
  );
};

/** "What is 10 more/less than n?" — typed, colored like the landing cell. */
const hopStep = (n: number, by: number): NumberStep => {
  const result = n + by;
  const rows = Math.abs(by) / 10;
  const way = by > 0 ? "down" : "up";
  const passed = Array.from({ length: rows }, (_, k) => n + Math.sign(by) * 10 * (k + 1)).join(", ");
  return {
    kind: "number",
    prompt: Math.abs(by) === 10 ? `What is 10 ${by > 0 ? "more" : "less"} than ${n}?` : `${n} ${by > 0 ? "+" : "−"} ${Math.abs(by)} = ?`,
    hint: `Find ${n}. Go ${way} ${rows === 1 ? "one row" : `${rows} rows`}. The ones stay the same.`,
    showMe: `Start at ${n}. Go ${way} ${rows === 1 ? "one row" : `${rows} rows`}: ${passed}.`,
    showMeHoldMs: holdFor(rows + 1),
    explain: `${n} ${by > 0 ? "+" : "−"} ${Math.abs(by)} = ${result}.`,
    answer: result,
    tone: "b",
    diagnose: (v) => (v === n + Math.sign(by) * (rows) ? "That moved by ones. Move by rows." : null),
  };
};

/** "How many tens are in 30?" (review E1-24 wording). */
const tensInStep = (amount: number): NumberStep => {
  const t = amount / 10;
  return {
    kind: "number",
    prompt: pv(`How many tens are in ${amount}?`),
    // Review C2-38 / E2-45: the hint names this amount, not a fixed "10, 20, 30".
    hint: pv(`Count by tens to ${amount}.`),
    showMe: pv(`Count by tens: ${countTens(t)}. That is ${tensW(t)}.`),
    showMeHoldMs: countAlongMs(t),
    explain: pv(`${amount} is ${tensW(t)}.`),
    answer: t,
    tone: "a",
  };
};

function tenMoreLessProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "tenMoreNoRollover") {
    // 10 more, then 10 less of the same number, both typed (review C1-07).
    const n = randInt(11, 88);
    return {
      title: "10 more",
      bucket,
      story: `Start at ${n}.`,
      visual: chartVisual(n, [{ hop: { from: n, to: n + 10 } }, { hop: { from: n, to: n - 10 } }]),
      steps: [hopStep(n, 10), hopStep(n, -10)],
      // C3-04: colored like the chart (start blue, landings orange); "tens"/"ones" plain here.
      wrapUp: pvNums(`${n - 10}, ${n}, ${n + 10}. Only the tens changed.`, { [n]: "a", [n - 10]: "b", [n + 10]: "b" }),
    };
  }

  if (bucket === "tenLessCrossing") {
    // 10 less from 11-99, half the time from 11-23 (into one digit, or just
    // above it) — review C1-23. Then 10 more, typed (C1-07).
    const n = Math.random() < 0.5 ? randInt(11, 23) : randInt(24, 99);
    return {
      title: "10 less",
      bucket,
      story: `Start at ${n}.`,
      visual: chartVisual(n, [{ hop: { from: n, to: n - 10 } }, { hop: { from: n, to: n + 10 } }]),
      steps: [hopStep(n, -10), hopStep(n, 10)],
      // Past 100 (e.g. 98 → 108) "only the tens changed" isn't true, so say
      // what is: the ones stayed the same (round 3, U4 wrap-up).
      wrapUp: pvNums(`${n - 10}, ${n}, ${n + 10}. ${n + 10 >= 100 ? "The ones stayed the same." : "Only the tens changed."}`, { [n]: "a", [n - 10]: "b", [n + 10]: "b" }),
    };
  }

  if (bucket === "addMultipleOfTen") {
    const n = randInt(10, 79);
    const addTens = randInt(1, Math.min(2, Math.floor((99 - n) / 10)) || 1);
    const add = addTens * 10;
    const result = n + add;
    return {
      title: "Add tens",
      bucket,
      story: `What is ${n} + ${add}?`,
      visual: chartVisual(n, [{ sticks: addTens }, { hop: { from: n, to: result } }]),
      steps: [tensInStep(add), hopStep(n, add)],
      wrapUp: pv(`${n} + ${add} = ${result}. Adding ${add} is ${tensW(addTens)} more.`),
    };
  }

  // subtractMultipleOfTen — including both the exact-ten landing (e.g.
  // 70 − 30 = 40) and the mid-row case (e.g. 45 − 20 = 25, tens change but
  // ones stay — the case that actually tests not counting by ones).
  const subTens = randInt(1, 7); // sub = 10-70
  const sub = subTens * 10;
  const extraTens = randInt(1, 9 - subTens); // keeps the result's tens digit 1-8
  const midDecade = Math.random() < 0.5;
  const ones = midDecade ? randInt(1, 9) : 0;
  const finalN = (subTens + extraTens) * 10 + ones;
  const finalResult = finalN - sub;
  return {
    title: "Take away tens",
    bucket,
    story: `What is ${finalN} − ${sub}?`,
    visual: chartVisual(finalN, [{ sticks: subTens }, { hop: { from: finalN, to: finalResult } }]),
    steps: [tensInStep(sub), hopStep(finalN, -sub)],
    wrapUp: pv(`${finalN} − ${sub} = ${finalResult}. Taking away ${sub} is ${tensW(subTens)} less.`),
  };
}

export const tenMoreTenLess: Unit = {
  id: "tenMoreTenLess",
  title: "Ten More, Ten Less, and Adding Tens",
  goal: "Find 10 more and 10 less. Add and take away tens.",
  standard: "1.NBT.4–6",
  keyIdea: (
    <>
      <p>{pv("10 more or 10 less: only the tens change. The ones stay the same.")}</p>
      <p>{pv("Adding 20 is 2 tens more.")}</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // Reasoned through via place value each time, not a memorized fact.
  problems: [{ label: "Moving by Tens", make: tenMoreLessProblem, buckets: BUCKETS, bucketNames: { tenMoreNoRollover: "10 more", tenLessCrossing: "10 less", addMultipleOfTen: "Add tens", subtractMultipleOfTen: "Take away tens" } }],
  requiredBuckets: BUCKETS,
  test: tenMoreTenLessTest,
};
