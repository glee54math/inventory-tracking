import { useState } from "react";
import { TenFrame, holdFor, useCountAlong } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { FillFramePlayer } from "../../../shared/anim/PartsPlayers";
import { randInt } from "../../../shared/lib/math";
import { choice, pointing, type Problem } from "../../../shared/engine/types";
import { Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { makingTenTest } from "./MakingTenTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { HeldControls, useCheckRound } from "./ExploreParts";
import { countList } from "./words";
import { Toned, seqTones } from "../../../shared/components/colorWords";

/** Color-matched words (Mr. Lee 2026-12-01): the start number in its dots' color (a), the partner in the added dots' color (b). Not in the Test. */
/**
 * Counting on to 10 ends on "10", so 10 is the likeliest wrong answer: Practice names it
 * with the Check's own words (MK2 anim review C2-01).
 */
const countOnMiss = (start: number) => (v: number) => (v === 10 ? "Stop at 10. How many numbers did you say?" : v === start ? `${start} is the start. Count on to 10.` : null);

const ab = (text: string, a: number, b?: number) => seqTones(text, b === undefined ? [[a, "a"]] : [[a, "a"], [b, "b"]]);

/**
 * Count on to 10 (Mr. Lee 2026-12-01, MK2 anim review: this unit counts on,
 * in Explore, the Check, Practice and the Key Idea): "Start at 6. Count on:
 * 7, 8, 9, 10. That is 4 more." The count ends by saying the answer, so the
 * last number heard is the one asked for. The start is in its dots' color,
 * the answer in the added dots' color; the counted numbers stay plain.
 */
const countOnLine = (lead: string, start: number, partner: number) => (
  <>
    {lead}start at <Toned tone="a">{start}</Toned>. Count on: {countList(start + 1, 10)}. That is <Toned tone="b">{partner}</Toned> more.
  </>
);

// ============================================================================
// CHECK FOR UNDERSTANDING: gates Practice, and comes back every 20 solves
// ============================================================================
// Kindergarten-sized, one question at a time (shared/components/KCheck.tsx).
// Ideas checked: what makes 10 fills the empty boxes (found by counting on to
// 10); a pair must really fill every box. A re-check uses the second fixed
// set of numbers.

const LOOK = {
  fill: { target: "u4-fill", label: "Explore: count on to 10", say: "Look here. Count on to 10." },
  full: { target: "u4-full", label: "Explore: every box", say: "Look here. 10 fills every box." },
};

/** The boxes fill in one per second, counted on from the start: the start's last dot shows its number, then 7, 8 … 10. */
function FillAlong({ start, active = true }: { start: number; active?: boolean }) {
  const partner = 10 - start;
  const shown = useCountAlong(active, partner);
  return <TenFrame filled={start} tone="a" fillB={shown} fillBTone="b" numberFrom={start} numberCount={shown} numberBase={start} markStart />;
}

const partnerQuestion = (n: number, start: number, done: () => void) => (
  <TypeCheck
    key={`${n}-${start}`}
    n={n}
    prompt={ab(`${start} and how many make 10?`, start)}
    answer={10 - start}
    tone="b"
    picture={(m) => (m === "show" ? <FillAlong start={start} /> : <TenFrame filled={start} tone="a" fillB={m === "done" ? 10 - start : 0} fillBTone="b" ringEmpty={m === "wrong"} />)}
    nudge={ab(`Start at ${start}. Count on to 10.`, start)}
    why={{ 10: "Stop at 10. How many numbers did you say?", [start]: ab(`${start} is the start. Count on to 10.`, start) }}
    showText={countOnLine("Watch: ", start, 10 - start)}
    praise={ab(`Yes! ${start} and ${10 - start} make 10.`, start, 10 - start)}
    look={LOOK.fill}
    onComplete={done}
  />
);

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

// The Yes/No pair is false in the first set and true in the second, so a
// returning student can't tap the same answer from memory.
// Starts are never 5, 2 or 8 (the Explore pair shows 5 + 5 and 8 + 2; Mr. Lee 2026-12-03 changed
// the right example to "? + 2 = 10"), so no Check answer is on screen. No start of 1 or 2 (a long
// count on from a tiny start is not a strategy to model).
const SETS = [
  { firsts: [6, 7, 3], pair: [5, 4], twin: [6, 3] },
  { firsts: [3, 9, 4], pair: [7, 3], twin: [9, 1] },
] as const;

/** The show-it line, praise and answer for "Do x and y make 10?". */
const pairLines = (x: number, y: number) =>
  x + y === 10
    ? { answer: "yes", showText: ab(`Look: every box is full. ${x} and ${y} make 10.`, x, y), praise: ab(`Yes! Every box is full. ${x} and ${y} make 10.`, x, y) }
    : { answer: "no", showText: ab(`Look: one box is still empty. ${x} and ${y} make ${x + y}.`, x, y), praise: ab(`Right! One box is empty. ${x} and ${y} make ${x + y}.`, x, y) };

function MakingTenCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  const { round, finish } = useCheckRound("makingTen", onComplete);
  const set = SETS[round];
  const [p, q] = set.pair;
  const [tp, tq] = set.twin;
  const main = pairLines(p, q);
  const other = pairLines(tp, tq);
  const wrongPick = main.answer === "no" ? "yes" : "no";
  return (
    <CheckSequence
      onComplete={finish}
      items={[
        (done) => partnerQuestion(1, set.firsts[0], done),
        (done) => partnerQuestion(2, set.firsts[1], done),
        (done) => partnerQuestion(3, set.firsts[2], done),
        (done) => (
          <PickCheck
            n={4}
            prompt={ab(`Do ${p} and ${q} make 10?`, p, q)}
            picture={<TenFrame filled={p} tone="a" fillB={q} fillBTone="b" />}
            showPicture={<TenFrame filled={p} tone="a" fillB={q} fillBTone="b" ringEmpty />}
            showText={main.showText}
            options={yesNo}
            answer={main.answer}
            why={{ [wrongPick]: "Look again. Is every box full?" }}
            praise={main.praise}
            look={LOOK.full}
            twin={{
              prompt: ab(`Do ${tp} and ${tq} make 10?`, tp, tq),
              picture: <TenFrame filled={tp} tone="a" fillB={tq} fillBTone="b" />,
              showPicture: <TenFrame filled={tp} tone="a" fillB={tq} fillBTone="b" ringEmpty />,
              options: yesNo,
              answer: other.answer,
              why: { [wrongPick]: "Look again. Is every box full?" },
              showText: other.showText,
              praise: other.praise,
            }}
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
 * Watch it happen (Mr. Lee 2026-12-01, Explore animation plan Step 3):
 * counters fly from a pile into the empty boxes, one a second, counted on
 * ("Start at 5. Count on: 6, 7 … 10"), then "That is 5 more. 5 and 5 make 10." Numbers 5, 5 and
 * 2, 8: not a Check start (6, 7, 3 / 3, 9, 4) or answer (4, 3, 7 / 7, 1, 6), so "Look here" never
 * shows a Check answer.
 */
function WatchCarousel() {
  return (
    <ExploreCarousel
      label="Start at"
      // Side by side: 5 + ? = 10 beside ? + 2 = 10 (Mr. Lee 2026-12-03, replacing "Start at 1"):
      // start at the number you know, wherever it is written; never model starting at 1.
      layout="pair"
      examples={[
        { id: "5", label: "5", spot: "u4-fill", say: ab("5 and 5 make 10.", 5, 5), render: (p) => <FillFramePlayer start={5} {...p} /> },
        {
          id: "q2",
          label: "? + 2",
          say: (
            <>
              Start at the number you know. <Toned tone="b">8</Toned> and <Toned tone="a">2</Toned> make 10.
            </>
          ),
          render: (p) => <FillFramePlayer start={2} unknownFirst {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // Not 1 (Mr. Lee 2026-12-03: don't model starting at 1); 5 is already shown above, so no Check start.
  const [n, setN] = useState(5);
  const [revealed, setRevealed] = useState(false);
  const partner = 10 - n;
  const filledB = revealed ? partner : 0;
  const showing = filledB === partner;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCarousel />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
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

      <HeldControls held={false}>
        <Stepper
          label="Number"
          value={n}
          min={1}
          max={9}
          step={1}
          onChange={(v) => {
            setN(v);
            setRevealed(false);
          }}
          tone="a"
        />
      </HeldControls>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
        <TenFrame filled={n} tone="a" fillB={filledB} fillBTone="b" />
        <button
          className="btn primary"
          style={{ width: "fit-content" }}
          onClick={() => {
            setRevealed(!showing);
          }}
        >
          {showing ? "Hide" : "Show me"}
        </button>
        <ReadAloud as="p" className="feedback good" style={{ minHeight: 24, margin: 0 }}>
          <span data-look-here-key>{showing ? ab(`${n} and ${partner} make 10.`, n, partner) : ab(`Start at ${n}. Count on to 10. How many more?`, n)}</span>
        </ReadAloud>
      </div>
      <ReadAloud as="p" {...lookHereSpot("u4-full")}>
        <span data-look-here-key>10 fills every box.</span>
      </ReadAloud>
      {/* The Check waits on a first visit until the carousel's first example has played ("Watch first", shared). */}
      {(introActive || showCheck) && <MakingTenCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "smallComplement" | "nearTenComplement" | "middleComplement" | "verifyPair";
const BUCKETS: Bucket[] = ["smallComplement", "nearTenComplement", "middleComplement", "verifyPair"];

function makingTenProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "smallComplement" || bucket === "nearTenComplement" || bucket === "middleComplement") {
    // Small starts 1–5 (Mr. Lee 2026-12-03; was 1–3), so a long count on from 1 comes up less often.
    const n = bucket === "smallComplement" ? randInt(1, 5) :bucket === "nearTenComplement" ? randInt(7, 9) : randInt(4, 6);
    const partner = 10 - n;
    // The pick asks about a new number, so it can't repeat the answer just typed.
    let m = randInt(1, 9);
    while (m === n || m === partner) m = randInt(1, 9);
    const mPartner = 10 - m;
    const wrong = mPartner === 1 ? 2 : mPartner === 9 ? 8 : Math.random() < 0.5 ? mPartner - 1 : mPartner + 1;
    return {
      title: "Make 10",
      bucket,
      story: "Look at the boxes.",
      visual: (done, help) => {
        if (help?.showMe && help.step === 0) return <FillAlong key="show" start={n} />;
        if (help?.showMe && help.step === 1) return <FillAlong key="show-new" start={m} />;
        if (done >= 2) return <TenFrame filled={m} tone="a" fillB={mPartner} />;
        if (done === 1) return <TenFrame filled={m} tone="a" ringEmpty={pointing(help, 1)} />;
        return <TenFrame filled={n} tone="a" ringEmpty={pointing(help, 0)} />;
      },
      steps: [
        {
          kind: "number",
          tone: "b",
          prompt: ab(`${n} and how many make 10?`, n),
          hint: ab(`Start at ${n}. Count on to 10.`, n),
          diagnose: countOnMiss(n),
          showMe: countOnLine("Watch: ", n, partner),
          showMeHoldMs: holdFor(partner),
          explain: ab(`${n} and ${partner} make 10.`, n, partner),
          answer: partner,
        },
        choice(
          { prompt: ab(`Now ${m}. Which one makes 10?`, m), hint: ab(`Start at ${m}. Count on to 10.`, m), showMe: ab(`${m} and ${mPartner} fill every box.`, m, mPartner), showMeHoldMs: holdFor(mPartner), explain: ab(`${m} + ${mPartner} = 10.`, m, mPartner) },
          `${m} + ${mPartner} = 10`,
          [`${m} + ${wrong} = 10`] // misconception: off by one when counting the empty boxes
        ),
      ],
      wrapUp: seqTones(`${n} and ${partner} make 10. ${m} and ${mPartner} make 10.`, [[n, "a"], [partner, "b"], [m, "a"], [mPartner, "b"]]),
    };
  }

  // verifyPair: Yes or No, decided first so each is right about half the time.
  const p = randInt(1, 9);
  const actual = 10 - p;
  const isTrue = Math.random() < 0.5;
  const shown = isTrue ? actual : actual > 1 && Math.random() < 0.5 ? actual - 1 : actual + 1;
  // The typed step uses a new number, so it can't be copied from the question.
  let m = randInt(1, 9);
  while (m === p || m === shown) m = randInt(1, 9);
  const mPartner = 10 - m;
  return {
    title: "Do they make 10?",
    bucket,
    story: ab(`${p} and ${shown}.`, p, shown),
    visual: (done, help) => {
      const at = help?.showMe ? help.step : done;
      if (at === 0) {
        if (help?.showMe) return <TenFrame filled={p} tone="a" fillB={Math.min(shown, actual)} overflow={Math.max(0, shown - actual)} ringEmpty={shown < actual} />;
        return <TenFrame filled={p} tone="a" ringEmpty={pointing(help, 0)} />;
      }
      if (help?.showMe && help.step === 1) return <FillAlong key="show" start={m} />;
      if (done >= 2) return <TenFrame filled={m} tone="a" fillB={mPartner} />;
      return <TenFrame filled={m} tone="a" ringEmpty={pointing(help, 1)} />;
    },
    steps: [
      choice(
        {
          prompt: ab(`Do ${p} and ${shown} make 10?`, p, shown),
          hint: (
            <>
              Start at <Toned tone="a">{p}</Toned>. Count on to 10. Is it <Toned tone="b">{shown}</Toned> more?
            </>
          ),
          showMe: isTrue ? ab(`${p} and ${shown} fill every box.`, p, shown) : shown < actual ? "One box is still empty." : "One dot does not fit.",
          explain: ab(`${p} and ${shown} make ${p + shown}.`, p, shown),
        },
        isTrue ? "Yes" : "No",
        [isTrue ? "No" : "Yes"]
      ),
      {
        kind: "number",
        tone: "b",
        prompt: seqTones(`Now ${m}. ${m} and how many make 10?`, [[m, "a"]]),
        hint: ab(`Start at ${m}. Count on to 10.`, m),
        diagnose: countOnMiss(m),
        showMe: countOnLine("Watch: ", m, mPartner),
        showMeHoldMs: holdFor(mPartner),
        explain: ab(`${m} and ${mPartner} make 10.`, m, mPartner),
        answer: mPartner,
      },
    ],
    wrapUp: ab(`${m} and ${mPartner} make 10.`, m, mPartner),
  };
}

export const makingTen: Unit = {
  id: "makingTen",
  title: "Make 10",
  goal: "Find what makes 10.",
  standard: "K.OA.4",
  // A real example, not a rule with a hidden question (MK2 anim E2-15).
  keyIdea: (
    <p>
      Start at <Toned tone="a">5</Toned>. Count on to 10: 6, 7, 8, 9, 10. <Toned tone="a">5</Toned> and <Toned tone="b">5</Toned> make 10. That is{" "}
      <Toned tone="b">5</Toned> more.
    </p>
  ),
  Explore,
  requiresIntro: true,
  // The pairs that make 10 are a small fixed set to know by heart, so the
  // Check comes back now and then (with its second set of numbers).
  reintroEverySolved: 20,
  problems: [{ label: "Make 10", make: makingTenProblem, buckets: BUCKETS, bucketNames: { smallComplement: "Start small", nearTenComplement: "Close to 10", middleComplement: "In the middle", verifyPair: "Yes or no?" } }],
  requiredBuckets: BUCKETS,
  test: makingTenTest,
};
