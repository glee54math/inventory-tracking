import { useEffect, useState } from "react";
import { BigDigit, CompareGroupsPlayer, TenGroups, TwoGroups, countAlongMs, countStepMs, LEAD_IN_MS, type Arrangement } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { randInt } from "../../../shared/lib/math";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { choice, pointing, type ChoiceStep, type Problem } from "../../../shared/engine/types";
import { countShowMe, countUp } from "./words";
import { GROUP_WORDS, colorGroups } from "./groupWords";
import { QA, QB, Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { comparingGroupsAndNumeralsTest } from "./ComparingGroupsAndNumeralsTest";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "./KCheck";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import type { ExploreTarget } from "../../../shared/components/CfuPointers";

/**
 * CFU "Look here" pointers (MK1 anim review C1-01, Mr. Lee 2026-12-02). The
 * Watch examples are 7 and 5, 3 and 6, 5 and 5; the try-it starts at 5 and 3.
 * None is a Check answer (the same, 4, Group B, 9, 9, 10, Group B).
 */
// Round 2 (MK1 anim review C2-07, E2-15, E2-16): no answer label ("The same"), no
// "partner" / "each", statements not questions, and the picture cue (short / long row)
// instead of a group letter the child might copy.
const LOOK: Record<string, ExploreTarget> = {
  same: { target: "u4-same", label: "Explore: line them up, look for extras", say: "Look here. Line them up. Look for extras." },
  groups: { target: "u4-groups", label: "Explore: count one group", say: "Look here. Count the dots in one group." },
  fewer: { target: "u4-fewer", label: "Explore: the short row has fewer", say: "Look here. The short row has fewer." },
  numbers: { target: "u4-numbers", label: "Explore: just the numbers", say: "Look here. Count up. The later number is bigger." },
  more: { target: "u4-more", label: "Explore: the long row has more", say: "Look here. The long row has more." },
};

const bigDigit = (d: number | string) => <BigDigit d={d} />;

/** Show a choice's numerals as big digits in the buttons. */

/** Run a practice problem's words through colorGroups (choice buttons too). */
const withGroupColors = (p: Problem): Problem => ({
  ...p,
  story: colorGroups(p.story),
  wrapUp: colorGroups(p.wrapUp),
  steps: p.steps.map((s) => {
    const words = { ...s, prompt: colorGroups(s.prompt), hint: colorGroups(s.hint), explain: colorGroups(s.explain), showMe: colorGroups(s.showMe) };
    if (s.kind === "choice" && !s.display && s.choices.some((c) => GROUP_WORDS.test(c))) return { ...words, kind: "choice" as const, display: s.choices.map((c, i) => <span key={i}>{colorGroups(c)}</span>) }; // one span, so the words stay together in the button
    return words;
  }) as Problem["steps"],
});

const withBigDigits = (step: ChoiceStep): ChoiceStep => ({ ...step, display: step.choices.map((c) => <BigDigit key={c} d={c} size={48} />) });

/** Two rows, LEFT-ALIGNED with a fixed gap, so matching pairs really do line
 *  up column-by-column — the "extra," unmatched counters past the shorter
 *  row's length render with a dashed outline instead of a solid fill, as the
 *  direct visual tell for "this one ran out first." Local to this unit
 *  (nothing else in the lab needs fixed-gap left-aligned rows — CounterGroup's
 *  own arrangements all center/space relative to count, which is exactly
 *  wrong for a side-by-side matching comparison). */
/** `countExtras`: "Show me" for "how many more?" — the dotted circles fill in
 *  and get numbered 1, 2, 3... one at a time, at the read-aloud pace. */
function MatchingRows({ countA, countB, countExtras }: { countA: number; countB: number; countExtras?: boolean }) {
  const [counted, setCounted] = useState(0);
  const extras = Math.abs(countA - countB);
  useEffect(() => {
    setCounted(0);
    if (!countExtras) return;
    const perMs = countStepMs();
    let iv: number | undefined;
    const lead = window.setTimeout(() => {
      setCounted(1);
      iv = window.setInterval(() => setCounted((k) => (k >= extras ? k : k + 1)), perMs);
    }, LEAD_IN_MS);
    return () => {
      window.clearTimeout(lead);
      window.clearInterval(iv);
    };
  }, [countExtras, extras]);
  const GAP = 30;
  const R = 13;
  const PAD = 20;
  const n = Math.max(countA, countB, 1);
  // Chunk by 5 (Mr. Lee 2026-12-01): a wider gap after every 5th counter.
  const CH = 10;
  const cx = (i: number) => PAD + R + i * GAP + Math.floor(i / 5) * CH;
  const width = PAD * 2 + GAP * (n - 1) + 2 * R + Math.floor((n - 1) / 5) * CH;
  const rowY = [34, 86];
  const colors = [palette.a, palette.b];
  const counts = [countA, countB];
  return (
    <svg viewBox={`0 0 ${width} 110`} role="img" aria-label={`Two rows lined up: ${countA} and ${countB}`} style={{ display: "block", width: "100%", maxWidth: width, height: "auto", fontFamily: diagramFont }}>
      {counts.map((count, row) => (
        <g key={row}>
          <text x={PAD} y={rowY[row] - R - 6} fontSize={12} fontWeight={700} fill={colors[row]}>
            {row === 0 ? "Group A" : "Group B"}
          </text>
          {Array.from({ length: count }, (_, i) => {
            const matched = i < Math.min(countA, countB);
            const k = i - Math.min(countA, countB) + 1; // 1, 2, 3... along the dotted circles
            const lit = !matched && countExtras && k <= counted;
            return (
              <g key={i}>
                <circle
                  cx={cx(i)}
                  cy={rowY[row]}
                  r={R}
                  fill={matched ? colors[row] : lit ? (row === 0 ? palette.aSoft : palette.bSoft) : "none"}
                  stroke={matched ? palette.paper : colors[row]}
                  strokeWidth={matched ? 2 : 3}
                  strokeDasharray={matched || lit ? undefined : "4 3"}
                />
                {lit && (
                  <text x={cx(i)} y={rowY[row]} textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight={800} fill={colors[row]}>
                    {k}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================

// Kindergarten-sized, one question at a time (see KCheck.tsx). Ideas
// checked: spreading out doesn't make more; MORE / FEWER; comparing two
// numerals with no counters; a close comparison (9 vs 10) by counting.

const groupBtn = (text: string) => ({ id: text, label: <span>{colorGroups(text)}</span> });

function ComparingCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  const close = (m: CheckMode, along?: "A" | "B") => (
    <TwoGroups a={9} b={10} arrA="scatter" arrB="scatter" seedA={91} seedB={103} countAlong={m === "show" ? along : undefined} />
  );
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt={colorGroups("Which group has MORE?")}
            picture={<TwoGroups a={6} b={6} arrA="array" arrB="scatter" seedA={6} seedB={606} names={["Grid", "Scattered"]} />}
            showPicture={<TwoGroups a={6} b={6} arrA="array" arrB="scatter" seedA={6} seedB={606} names={["Grid", "Scattered"]} countAlong="both" />}
            showText={colorGroups("Watch and listen. Both groups have 6.")}
            options={[groupBtn("Grid group"), groupBtn("Scattered group"), { id: "same", label: "The same" }]}
            answer="same"
            why={{ "Grid group": "Lined up does not mean more. Count each group.", "Scattered group": "Spread out does not mean more. Count each group." }}
            praise="Yes! Both have 6. Spreading out does not make more."
            look={LOOK.same}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={colorGroups("How many in Group B?")}
            answer={4}
            tone="b"
            picture={(m) => <TwoGroups a={7} b={4} arrA="line" arrB="line" seedA={7} seedB={4} countAlong={m === "show" ? "B" : undefined} />}
            nudge={colorGroups("Not yet. Count the dots in Group B.")}
            showText={`Watch and listen: ${countUp(1, 4)}.`}
            praise={colorGroups("Yes! Group B has 4.")}
            look={LOOK.groups}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={colorGroups("Which group has FEWER?")}
            picture={<TwoGroups a={7} b={4} arrA="line" arrB="line" seedA={7} seedB={4} />}
            // Lined up like the Watch picture and Practice (MK1 anim review C1-14, E1-11).
            showPicture={<MatchingRows countA={7} countB={4} />}
            showText={colorGroups("Look. Group B runs out first.")}
            options={[groupBtn("Group A"), groupBtn("Group B")]}
            answer="Group B"
            // Heard only at the twin swap (MK1 anim review E3-25 + C3-03): true for both pictures.
            why={{ "Group A": "Not yet. Find the group with fewer." }}
            praise={colorGroups("Yes! Group B has FEWER.")}
            look={LOOK.fewer}
            // Twin (Mr. Lee 2026-12-02, MK1 anim review C2-04b): after the 1st wrong tap, new
            // numbers (3 and 8, no Check answer), so the 2nd miss can bring "Look here".
            twin={{
              prompt: colorGroups("Which group has FEWER?"),
              picture: <TwoGroups a={3} b={8} arrA="line" arrB="line" seedA={3} seedB={8} />,
              showPicture: <MatchingRows countA={3} countB={8} />,
              showText: colorGroups("Look. Group A runs out first."),
              options: [groupBtn("Group A"), groupBtn("Group B")],
              answer: "Group A",
              why: { "Group B": colorGroups("Group B has 8. That is more. Find the group with fewer.") },
              praise: colorGroups("Yes! Group A has FEWER."),
              // Its own pointer (C3-02 + E3-26): "7 and 5", where the short row is Group B, so
              // copying the example's group letter doesn't give this twin's answer.
              look: { target: LOOK.more.target, label: "Explore: the short row has fewer", say: "Look here. The short row has fewer." },
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Which number is bigger?"
            showPicture={
              <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "flex-end" }}>
                <TenGroups value={6} tone="a" labels />
                <TenGroups value={9} tone="b" labels />
              </div>
            }
            showText="Look at the dots. 9 has more dots than 6."
            options={["6", "9"].map((d) => ({ id: d, label: <BigDigit d={d} size={44} /> }))}
            answer="9"
            why={{ "6": "Not yet. Count up. Later is bigger." }}
            praise="Yes! 9 is bigger than 6."
            look={LOOK.numbers}
            // Twin (C2-04b): 8 and 5, no Check answer.
            twin={{
              prompt: "Which number is bigger?",
              showPicture: (
                <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "flex-end" }}>
                  <TenGroups value={8} tone="a" labels />
                  <TenGroups value={5} tone="b" labels />
                </div>
              ),
              showText: "Look at the dots. 8 has more dots than 5.",
              options: ["8", "5"].map((d) => ({ id: d, label: <BigDigit d={d} size={44} /> })),
              answer: "8",
              why: { "5": "Count up: 5, 6, 7, 8. 8 comes later. Later is bigger." },
              praise: "Yes! 8 is bigger than 5.",
            }}
            onComplete={done}
          />
        ),
        // Check 4 as one question (Mr. Lee 2026-12-02): "How many in Group A?" on the left,
        // "How many in Group B?" on the right, then "Which group has MORE?" in the middle
        // between them (KCheck step place "middle"; it stacks last on a narrow screen).
        // The pick is a follow-up step now, so it has no twin; both counts are on screen by then.
        (done) => (
          <TypeCheck
            n={4}
            prompt={colorGroups("How many in Group A?")}
            answer={9}
            tone="a"
            picture={(m) => close(m, "A")}
            nudge={colorGroups("Not yet. Count the dots in Group A.")}
            showText={`Watch and listen: ${countUp(1, 9)}.`}
            praise={colorGroups("Yes! Group A has 9.")}
            look={LOOK.groups}
            then={[
              {
                prompt: colorGroups("How many in Group B?"),
                answer: 10,
                tone: "b",
                picture: (m) => close(m, "B"),
                nudge: colorGroups("Not yet. Count the dots in Group B."),
                showText: `Watch and listen: ${countUp(1, 10)}.`,
                praise: colorGroups("Yes! Group B has 10."),
                look: LOOK.groups,
              },
              {
                prompt: colorGroups("Which group has MORE?"),
                answer: "Group B",
                options: [groupBtn("Group A"), groupBtn("Group B")],
                place: "middle",
                // Both counts are known now, so the picture shows them.
                picture: () => <TwoGroups a={9} b={10} arrA="scatter" arrB="scatter" seedA={91} seedB={103} showCounts />,
                nudge: colorGroups("Not yet. Group A has 9. Group B has 10. Count on: 9, 10."),
                why: { "Group A": colorGroups("Not yet. 9, then 10. 10 comes later. 10 is more.") },
                showText: colorGroups("Group A has 9. Group B has 10. Count on: 9, 10. 10 is more."),
                praise: "Yes! 10 is more than 9. They are close, so we count.",
                // The question's help counts on, so its pointer is "Just the numbers" (C2-08).
                look: LOOK.numbers,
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

/** Where each group starts, scattered, before it lines up (inside the stage). */
const SCATTER_A: [number, number][] = [[6, 6], [96, 30], [30, 92], [150, 96], [176, 4], [70, 50], [210, 60]];
const SCATTER_B: [number, number][] = [[262, 10], [340, 50], [280, 92], [356, 6], [214, 92], [330, 96]];

/**
 * The moving picture (Mr. Lee 2026-12-02, approved mockup): two scattered
 * groups line up in two rows, pair off one by one, the extras are ringed and
 * counted, then "Group A has more." and "7 > 5". The mockup said "blue" and
 * "orange"; the unit says "Group A" / "Group B" everywhere else, so the
 * picture does too. Not the Check's numbers (4, 9, 10). Review C1-09: one
 * example has Group B bigger (FEWER is said), and one is the same.
 */
function WatchCarousel() {
  // Side by side (Mr. Lee 2026-12-02): "7 and 5" (Group A has more) and "3 and 6" (Group A has
  // FEWER) next to each other; "5 and 5" (the same) is a tab (a different idea).
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="More and fewer"
      examples={[
        {
          id: "seven-five",
          label: "7 and 5",
          spot: LOOK.more.target,
          lookFrom: 6, // "Look at the extras."
          say: colorGroups("Line them up. Look at the extras. Group A has more. 7 is more than 5."),
          render: (p) => <CompareGroupsPlayer a={7} b={5} scatterA={SCATTER_A} scatterB={SCATTER_B} {...p} />,
        },
        // Group B has more, and FEWER is said (MK1 anim review C1-09).
        {
          id: "three-six",
          label: "3 and 6",
          spot: LOOK.fewer.target,
          lookFrom: 8, // the counted extras, then "Group B has more." "Group A has FEWER." within ~5 s (C2-06)
          say: colorGroups("Line them up. Look at the extras. Group B has more. Group A has FEWER. 6 is more than 3."),
          render: (p) => <CompareGroupsPlayer a={3} b={6} scatterA={SCATTER_A} scatterB={SCATTER_B} {...p} />,
        },
        {
          id: "five-five",
          label: "5 and 5",
          spot: LOOK.same.target,
          lookFrom: 3,
          say: colorGroups("Line them up. No extras. They are the same."),
          render: (p) => <CompareGroupsPlayer a={5} b={5} scatterA={SCATTER_A} scatterB={SCATTER_B} {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // 5 and 3, not 6 and 4 (4 is a Check answer; MK1 anim review C1-01).
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);
  const [arrA, setArrA] = useState<Arrangement>("array");
  const [arrB, setArrB] = useState<Arrangement>("scatter");

  const symbol = a === b ? "=" : a > b ? ">" : "<";
  // How the sign is said in K: "is more than" / "is less than" / "is the same as" (MK1 anim review E1-06).
  const signWords = a === b ? "is the same as" : a > b ? "is more than" : "is less than";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCarousel />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper label="Group A" value={a} min={0} max={10} step={1} onChange={setA} tone="a" />
        <Segmented label="A's look" value={arrA} onChange={setArrA} options={[{ id: "line", label: "Line" }, { id: "array", label: "Grid" }, { id: "scatter", label: "Scattered" }]} />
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
      <div className="control-row" data-readaloud-part>
        <Stepper label="Group B" value={b} min={0} max={10} step={1} onChange={setB} tone="b" />
        <Segmented label="B's look" value={arrB} onChange={setArrB} options={[{ id: "line", label: "Line" }, { id: "array", label: "Grid" }, { id: "scatter", label: "Scattered" }]} />
      </div>

      {/* Each group in its own labeled box, so "Group A" and "Group B" point at something. */}
      <div {...lookHereSpot(LOOK.groups.target)} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <TwoGroups a={a} b={b} arrA={arrA} arrB={arrB} seedA={a * 9 + 1} seedB={b * 9 + 2} />
        {/* K English (MK1 anim review E1-07): short sentences, no "amount" / "comparison". */}
        <ReadAloud as="p" className="muted small">
          <QA>Group A</QA> has <QA>{a}</QA>. <QB>Group B</QB> has <QB>{b}</QB>.{" "}
          {a === b ? (
            <>They are the same.</>
          ) : (
            <>
              <QA>Group A</QA> has <b>{a > b ? "more" : "fewer"}</b>.
            </>
          )}{" "}
          {/* E2-18: the dots can't be dragged; the student picks a new look. */}
          Pick a new look. Still {a} and {b}.
        </ReadAloud>
      </div>

      <ReadAloud className="align-stack-wrap" {...lookHereSpot(LOOK.numbers.target)}>
        <p>
          <b>Just the numbers.</b>
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {bigDigit(a)}
          {/* Screen reader and voice say the same words (E2-17). */}
          <span style={{ fontSize: 40, fontWeight: 800 }} data-tts-say={signWords} role="img" aria-label={signWords}>
            {symbol}
          </span>
          {bigDigit(b)}
        </div>
        <p className="muted small">
          {/* The sign row already says "5 is more than 3"; this line says only what is new (E2-17). */}
          Like {a} dot{a === 1 ? "" : "s"} and {b} dot{b === 1 ? "" : "s"}.
        </p>
      </ReadAloud>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <ComparingCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "matching" | "countCompare" | "diffMagnitude" | "equalTrap" | "numeralCompare";
const BUCKETS: Bucket[] = ["matching", "countCompare", "diffMagnitude", "equalTrap", "numeralCompare"];

const randDistinctPair = (min: number, max: number): [number, number] => {
  const a = randInt(min, max);
  let b = randInt(min, max);
  while (b === a) b = randInt(min, max);
  return [a, b];
};

function comparingProblem(targetBucket?: string): Problem {
  return withGroupColors(buildComparingProblem(targetBucket));
}

function buildComparingProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "matching") {
    const [a, b] = randDistinctPair(1, 10);
    const more = Math.max(a, b);
    const fewer = Math.min(a, b);
    // Group A / Group B, like the Watch picture (MK1 anim review C1-10).
    const moreRow = a > b ? "Group A" : "Group B";
    const fewerRow = a > b ? "Group B" : "Group A";
    return {
      title: "Line them up",
      bucket,
      story: "Look at the two rows.",
      // Step 2's "Show me" counts the dotted circles along.
      visual: (_done, help) => <MatchingRows countA={a} countB={b} countExtras={!!help?.showMe && help.step === 1} />,
      steps: [
        choice(
          { prompt: "Which group has MORE?", hint: "Find the dotted circles.", showMe: `${moreRow} has dotted circles. ${moreRow} has more.`, explain: `${moreRow} has more. Look at the dotted circles.` },
          moreRow,
          [fewerRow]
        ),
        {
          kind: "number",
          // K wording (Mr. Lee 2026-12-02, MK1 anim review E2-14): count the extras, no "than", no − / =.
          prompt: "Count the dotted circles. How many?",
          hint: "Start at the first dotted circle.",
          showMeHoldMs: countAlongMs(more - fewer),
          showMe: `Count the dotted circles: ${countUp(1, more - fewer)}. That is ${more - fewer} extra${more - fewer === 1 ? "" : "s"}.`,
          explain: `${moreRow} has ${more - fewer} extra${more - fewer === 1 ? "" : "s"}.`,
          answer: more - fewer,
        },
      ],
      wrapUp: `${moreRow} has ${more - fewer} extra${more - fewer === 1 ? "" : "s"}.`,
    };
  }

  if (bucket === "countCompare") {
    const [a, b] = randDistinctPair(1, 10);
    const more = a > b ? "Group A" : "Group B";
    const fewer = a > b ? "Group B" : "Group A";
    const askMore = Math.random() < 0.5;
    return {
      title: "Count and compare",
      bucket,
      story: "Count each group. Then compare.",
      // Show me on a count step counts that group aloud. Once both are
      // counted, each group's number shows under it.
      visual: (done, help) => (
        <TwoGroups
          a={a}
          b={b}
          seedA={a * 5 + 11}
          seedB={b * 5 + 13}
          countAlong={help?.showMe && help.step === 0 ? "A" : help?.showMe && help.step === 1 ? "B" : undefined}
          // Not while "Show me" is still counting group B.
          showCounts={done >= 2 && !(help?.showMe && help.step === 1)}
        />
      ),
      steps: [
        { kind: "number", showMeHoldMs: countAlongMs(a), prompt: "How many are in group A?", hint: "Touch each counter in group A as you count it.", showMe: countShowMe(a), explain: `Group A has ${a}.`, answer: a },
        { kind: "number", showMeHoldMs: countAlongMs(b), prompt: "How many are in group B?", hint: "Touch each counter in group B as you count it.", showMe: countShowMe(b), explain: `Group B has ${b}.`, answer: b },
        choice(
          askMore
            ? { prompt: "Which group has MORE?", hint: "Look at the two numbers. Which one comes later when you count?", showMe: `${Math.max(a, b)} comes after ${Math.min(a, b)} when you count. So ${more} has more.`, explain: `Group A has ${a}. Group B has ${b}. ${more} has more.` }
            : { prompt: "Which group has FEWER?", hint: "Look at the two numbers. Which one comes first when you count?", showMe: `${Math.min(a, b)} comes before ${Math.max(a, b)} when you count. So ${fewer} has fewer.`, explain: `Group A has ${a}. Group B has ${b}. ${fewer} has fewer.` },
          askMore ? more : fewer,
          [askMore ? fewer : more]
        ),
      ],
      wrapUp: `Group A has ${a}. Group B has ${b}. ${more} has more.`,
    };
  }

  if (bucket === "diffMagnitude") {
    const close = Math.random() < 0.55;
    let a: number, b: number;
    if (close) {
      a = randInt(1, 9);
      b = Math.random() < 0.5 ? a + 1 : a - 1;
      if (b < 0) b = a + 1;
    } else {
      const base = randInt(1, 7);
      a = base;
      b = base + randInt(3, 6);
      if (Math.random() < 0.5) [a, b] = [b, a];
    }
    a = Math.max(0, Math.min(10, a));
    b = Math.max(0, Math.min(10, b));
    if (a === b) b = a === 10 ? a - 1 : a + 1; // guard against the rare clamp collision
    const more = Math.max(a, b);
    const fewer = Math.min(a, b);
    const diff = more - fewer;
    return {
      title: "Which has more?",
      bucket,
      story: `Group A has ${a}. Group B has ${b}.`,
      // Step 2's "Show me": cross out one from each group at a time, then
      // count what's left in the bigger group (no subtracting needed).
      visual: (_done, help) => (
        <TwoGroups a={a} b={b} arrA="line" arrB="line" seedA={a * 3 + 1} seedB={b * 3 + 2} cancelOut={!!help?.showMe && help.step === 1} />
      ),
      steps: [
        { kind: "number", prompt: "What is the bigger of the two counts?", hint: "Which number comes later when you count?", showMe: `${more} comes after ${fewer} when you count. So ${more} is bigger.`, explain: `The bigger count is ${more}.`, answer: more },
        {
          kind: "number",
          showMeHoldMs: countAlongMs(more + 1), // pairs + a pause + the leftovers
          prompt: "How many more is that than the smaller count?",
          hint: "Cross out one from each group until one group runs out. Count the ones left.",
          showMe: `Cross out one from each group: ${countUp(1, fewer)}. Now count the ones left: ${countUp(1, diff)}. That is ${diff} more.`,
          explain: `${more} is ${diff} more than ${fewer}.`,
          answer: diff,
        },
      ],
      wrapUp: diff === 1 ? `${more} and ${fewer} are close — just 1 apart.` : `${more} is clearly more than ${fewer} — a difference of ${diff}.`,
    };
  }

  if (bucket === "equalTrap") {
    const n = randInt(3, 10);
    return {
      // Don't say they're equal: deciding that by counting is the question.
      title: "Grid or spread out?",
      bucket,
      story: "One group is in neat rows. The other is spread out. Count both groups to compare them.",
      visual: (_done, help) => (
        // Step 1's "Show me" counts both groups side by side, so they reach the same number together.
        <TwoGroups
          a={n}
          b={n}
          arrA="array"
          arrB="scatter"
          seedA={n * 2 + 1}
          seedB={n * 2 + 200}
          names={["Grid", "Scattered"]}
          countAlong={help?.showMe && help.step === 0 ? "both" : help?.showMe && help.step === 1 ? "A" : undefined}
        />
      ),
      steps: [
        choice(
          {
            prompt: "Which group has more — the grid group, the scattered group, or are they the same?",
            hint: "Spreading counters out doesn't add any. Count both groups to be sure.",
            showMe: `Count each group. Both have ${n}. So they are the same.`,
            showMeHoldMs: countAlongMs(n),
            explain: `Both groups have ${n}. Spreading them out only changes how much space they take up, not how many there are.`,
          },
          "They're the same",
          ["Grid group", "Scattered group"]
        ),
        { kind: "number", showMeHoldMs: countAlongMs(n), prompt: "Count one of the groups. How many are in it?", hint: "Touch each counter in one group as you count it.", showMe: countShowMe(n), explain: `Each group has ${n}.`, answer: n },
      ],
      wrapUp: `Both groups have ${n}, even though one looks more spread out.`,
    };
  }

  // numeralCompare
  const [a, b] = randDistinctPair(1, 10);
  const bigger = Math.max(a, b);
  const smaller = Math.min(a, b);
  const askBigger = Math.random() < 0.5;
  const picked = askBigger ? bigger : smaller;
  const other = askBigger ? smaller : bigger;
  return {
    title: "Compare the numbers",
    bucket,
    story: `Compare ${a} and ${b}. No counters this time, just the numbers.`,
    // Stuck: show each number as dots in a ten-frame, to see which is more.
    visual: (_done, help) =>
      pointing(help, 0) || pointing(help, 1) ? (
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>
          {[a, b].map((n, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              {bigDigit(n)}
              <TenGroups value={n} tone={i === 0 ? "a" : "b"} />
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          {bigDigit(a)}
          {bigDigit(b)}
        </div>
      ),
    steps: [
      withBigDigits(
        choice(
          {
            prompt: `Which number is ${askBigger ? "BIGGER" : "SMALLER"}?`,
            hint: "Look at the dots under each number. Which has more dots?",
            showMe: `${smaller} comes before ${bigger} when you count. So ${bigger} is bigger, and ${smaller} is smaller.`,
            explain: `${bigger} is bigger than ${smaller}.`,
          },
          String(picked),
          [String(other)]
        )
      ),
      {
        kind: "number",
        prompt: `Now type the ${askBigger ? "SMALLER" : "BIGGER"} number.`,
        hint: "It's the other number.",
        showMe: `The other number is ${other}.`,
        explain: `${smaller} is smaller than ${bigger}.`,
        answer: other,
      },
    ],
    wrapUp: `${bigger} is bigger than ${smaller}.`,
  };
}

export const comparingGroupsAndNumerals: Unit = {
  id: "comparingGroupsAndNumerals",
  title: "Comparing Groups and Numerals",
  goal: "Tell whether one group has more, fewer, or the same amount as another group, and tell which written number is bigger.",
  standard: "K.CC.6, K.CC.7",
  keyIdea: (
    <>
      <p>"More than" means a bigger amount, "fewer than" means a smaller amount, and "the same as" means equal amounts — found by actually counting, never by how much space a group takes up.</p>
      <p>Comparing written numerals (like 6 and 9) is the exact same idea as comparing groups of objects — the numeral just stands in for the count.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // Comparison is a reasoning skill applied fresh every time — nothing fixed
  // to memorize, so no reintroEverySolved (unlike Units 1 and 2).
  problems: [{ label: "Comparing", make: comparingProblem, buckets: BUCKETS, bucketNames: { matching: "Match them up", countCompare: "Count and compare", diffMagnitude: "Big or small?", equalTrap: "The same?", numeralCompare: "Compare numbers" } }],
  requiredBuckets: BUCKETS,
  test: comparingGroupsAndNumeralsTest,
};
