import { useState, type ReactNode } from "react";
import { BigDigit, CounterGroup, NumeralPlayer, OneChangePlayer, TenGroups, countAlongMs } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { randInt, pick, shuffle } from "../../../shared/lib/math";
import { choice, customStep, pictureChoice, pointing, type Problem } from "../../../shared/engine/types";
import { WordNumeralMatch } from "./WordNumeralMatch";
import { counters, countShowMe, countUp, thereAre } from "./words";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "./KCheck";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { writingAndMatchingNumeralsTest } from "./WritingAndMatchingNumeralsTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot, useLookHereRequest } from "../../../shared/lib/lookHere";
import type { ExploreTarget } from "../../../shared/components/CfuPointers";

/**
 * CFU "Look here" pointers (MK1 anim review C1-01, Mr. Lee 2026-12-02). The
 * Watch examples count 7, 14 and 4 → 3, not the Check's 5, 6, 8, 9. The
 * look-alike pointers open their own pair and say its tell (C2-03); "one
 * fewer" opens a moving example, no student work first (C2-04).
 */
const LOOK: Record<string, ExploreTarget> = {
  write: { target: "u2-write", label: "Explore: count, then write the number", say: "Look here. Count them. The last number tells how many." },
  lookAlike69: { target: "u2-look-alike", label: "Explore: 6 and 9 look alike", say: "Look here. Look where the circle is." },
  lookAlike25: { target: "u2-look-alike-25", label: "Explore: 2 and 5 look alike", say: "Look here. A 5 has a flat line on top." },
  lookAlike17: { target: "u2-look-alike-17", label: "Explore: 1 and 7 look alike", say: "Look here. A 7 has a line across the top." },
  fewer: { target: "u2-fewer", label: "Explore: one fewer", say: "Look here. One goes away. Count again." },
};

// Number words 0-20 — stand in for a "spoken/heard" number, since this app
// has no audio. Index === the numeral itself.
export const NUMBER_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
] as const;

const bigDigit = (d: string, mirrored = false) => <BigDigit d={d} mirrored={mirrored} />;

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================

// Kindergarten-sized, one question at a time (see KCheck.tsx). Ideas
// checked: a numeral tells how many; telling 6 from 9 and 2 from 5; counting
// a scattered group into a numeral, then one fewer.

const cfuCount = (n: number, arrangement: "line" | "array" | "scatter", tone: "a" | "b" | "c", seed: number) => (m: CheckMode) => (
  <CounterGroup count={n} arrangement={arrangement} tone={tone} seed={seed} tapToCount={m === "ask" || m === "wrong"} countAlong={m === "show"} />
);

function NumeralCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="How many? Type the numeral."
            answer={5}
            tone="a"
            picture={cfuCount(5, "line", "a", 5)}
            nudge="Not yet. Tap each one as you count."
            showText={`Watch and listen: ${countUp(1, 5)}.`}
            praise="Yes! 5 counters. We write 5."
            look={LOOK.write}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Count the dots. Tap the numeral."
            picture={cfuCount(6, "array", "b", 6)("ask")}
            showPicture={cfuCount(6, "array", "b", 6)("show")}
            showText={`Watch and listen: ${countUp(1, 6)}. Now find 6.`}
            options={["9", "6"].map((d) => ({ id: d, label: <BigDigit d={d} size={44} /> }))}
            answer="6"
            // Heard only at the twin swap (MK1 anim review E3-25): true for both pictures.
            why={{ "9": "Not yet. Look at the shapes." }}
            praise="Yes! That is 6."
            look={LOOK.lookAlike69}
            // Twin (Mr. Lee 2026-12-02, MK1 anim review C2-04b): after the 1st wrong tap, a new
            // look-alike pair, so the 2nd miss can bring "Look here". Swapped with Q3's twin
            // (C3-01): the answer 2 sits on the left, where the wrong tap was, and the swap
            // line doesn't name it. 2 is no Check answer.
            twin={{
              prompt: "Count the dots. Tap the numeral.",
              picture: cfuCount(2, "line", "b", 22)("ask"),
              showPicture: cfuCount(2, "line", "b", 22)("show"),
              showText: `Watch and listen: ${countUp(1, 2)}. Now find 2.`,
              options: ["2", "5"].map((d) => ({ id: d, label: <BigDigit d={d} size={44} /> })),
              answer: "2",
              why: { "5": "That is 5. A 5 has a flat line on top." },
              praise: "Yes! That is 2.",
              look: LOOK.lookAlike25,
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Count the dots. Tap the numeral."
            picture={cfuCount(5, "scatter", "c", 55)("ask")}
            showPicture={cfuCount(5, "scatter", "c", 55)("show")}
            showText={`Watch and listen: ${countUp(1, 5)}. Now find 5.`}
            options={["5", "2"].map((d) => ({ id: d, label: <BigDigit d={d} size={44} /> }))}
            answer="5"
            // Heard only at the twin swap (E3-25): no "That is 2." over a twin whose answer was 2.
            why={{ "2": "Not yet. A 5 has a flat line on top." }}
            praise="Yes! That is 5."
            look={LOOK.lookAlike25}
            // Twin (C2-04b; swapped with Q2's twin, C3-01): 7 dots, 1 / 7. The answer 7 sits on
            // the right, where the wrong tap was. 7 is no Check answer.
            twin={{
              prompt: "Count the dots. Tap the numeral.",
              picture: cfuCount(7, "line", "c", 7)("ask"),
              showPicture: cfuCount(7, "line", "c", 7)("show"),
              showText: `Watch and listen: ${countUp(1, 7)}. Now find 7.`,
              options: ["1", "7"].map((d) => ({ id: d, label: <BigDigit d={d} size={44} /> })),
              answer: "7",
              why: { "1": "That is 1. A 7 has a line across the top." },
              praise: "Yes! That is 7.",
              look: LOOK.lookAlike17,
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="How many? Type the numeral."
            answer={9}
            tone="c"
            picture={cfuCount(9, "scatter", "c", 9)}
            nudge="Not yet. Tap each one as you count."
            why={{ 6: "That is 6. Count again. Tap each one." }}
            showText={`Watch and listen: ${countUp(1, 9)}.`}
            praise="Yes! 9."
            look={LOOK.write}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={
              <>
                Now one <b>FEWER</b>. How many?
              </>
            }
            answer={8}
            tone="b"
            picture={(m) => <CounterGroup count={9} arrangement="scatter" tone="c" seed={9} oneFewer={{ tone: "b", faded: m === "show" || m === "done" }} />}
            nudge="The one with the X goes away. Count the ones left."
            showText="Watch: the one with the X goes away. 8 are left."
            praise="Yes! One fewer than 9 is 8."
            look={LOOK.fewer}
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

/** Each pair with its tell, always shown (MK1 anim review C2-03): the words the Check's hints use. */
const LOOKALIKE_PAIRS: Record<string, { digits: [string, string]; isFlip: boolean; note: string; tell: string }> = {
  "6-9": { digits: ["6", "9"], isFlip: true, note: "Upside down, 6 looks like 9.", tell: "A 6 has its circle at the bottom. A 9 has its circle at the top." },
  "2-5": { digits: ["2", "5"], isFlip: false, note: "Upside down, 2 is not 5.", tell: "A 5 has a flat line on top." },
  "1-7": { digits: ["1", "7"], isFlip: false, note: "Upside down, 1 is not 7.", tell: "A 7 has a line across the top." },
};

const Word = (n: number) => NUMBER_WORDS[n].charAt(0).toUpperCase() + NUMBER_WORDS[n].slice(1);

/**
 * The moving picture (Mr. Lee 2026-12-02, approved mockup): count the
 * counters (rows of 5), then the numeral writes itself stroke by stroke, then
 * its word. A teen number writes "1" in the ten's color (blue, the first 10
 * counters), then the ones digit (orange). Not the Check's answers (5, 6, 8, 9).
 */
function WatchCarousel() {
  // Side by side (Mr. Lee 2026-12-02): 7 and 14 (a teen number: "1" for the ten, then the
  // ones) next to each other; "One fewer" is a tab (a different idea).
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="7 and 14"
      examples={[
        {
          id: "seven",
          label: "7",
          spot: LOOK.write.target,
          // The unit's key sentence, in the order the picture plays (MK1 anim review E1-02).
          say: "Count them. 7. Then write the number: 7.",
          render: (p) => <NumeralPlayer n={7} word={Word(7)} {...p} />,
        },
        {
          id: "fourteen",
          label: "14",
          say: "Count them. Write 1 for the ten. Then 4. 14.",
          render: (p) => <NumeralPlayer n={14} word={Word(14)} {...p} />,
        },
        {
          // One fewer, moving (MK1 anim review C2-04): 4 → 3, not the Check's 9 → 8.
          id: "fewer",
          label: "One fewer",
          spot: LOOK.fewer.target,
          say: "4 dots. One goes away. Count again. 3 are left.",
          render: (p) => <OneChangePlayer n={4} change="fewer" {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [value, setValue] = useState(7);
  const [arrangement, setArrangement] = useState<"line" | "array" | "scatter">("line");
  const [pairKey, setPairKey] = useState<"6-9" | "2-5" | "1-7">("6-9");
  const [flipped, setFlipped] = useState(false);
  const pair = LOOKALIKE_PAIRS[pairKey];
  // A look-alike pointer opens its own pair (MK1 anim review C2-03).
  useLookHereRequest((id) => {
    if (id === LOOK.lookAlike69.target) setPairKey("6-9");
    else if (id === LOOK.lookAlike25.target) setPairKey("2-5");
    else if (id === LOOK.lookAlike17.target) setPairKey("1-7");
    else return;
    setFlipped(false);
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCarousel />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper label="Number" value={value} min={0} max={20} step={1} onChange={setValue} tone="a" />
        <Segmented label="Arrangement" value={arrangement} onChange={setArrangement} options={[{ id: "line", label: "Line" }, { id: "array", label: "Grid" }, { id: "scatter", label: "Scattered" }]} />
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

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <CounterGroup count={value} arrangement={arrangement} tone="a" seed={value * 7 + 3} />
          {bigDigit(String(value))}
        </div>
        {/* K English (MK1 anim review E1-08): no "numeral" / "symbol"; 8 words or fewer. */}
        <ReadAloud as="p" className="muted small">
          {value} counter{value === 1 ? "" : "s"}. We write {value}. We say {NUMBER_WORDS[value]}.
        </ReadAloud>
        <ReadAloud as="p" className="muted small">
          {/* Spoken "the take-away button", not "minus" (MK1 never teaches minus; E2-19). */}
          Tap <span data-tts-say="the take-away button">−</span> for one fewer. Count again.
        </ReadAloud>
      </div>

      <div {...lookHereSpot(LOOK.lookAlike25.target)}>
      <div {...lookHereSpot(LOOK.lookAlike17.target)}>
      <ReadAloud className="align-stack-wrap" {...lookHereSpot(LOOK.lookAlike69.target)}>
        <p>
          <b>Look-alikes.</b> Some numbers look alike.
        </p>
        <Segmented label="Pair" value={pairKey} onChange={(k) => { setPairKey(k); setFlipped(false); }} options={[{ id: "6-9", label: "6 & 9" }, { id: "2-5", label: "2 & 5" }, { id: "1-7", label: "1 & 7" }]} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <BigDigit d={pair.digits[0]} upsideDown={flipped} />
          <BigDigit d={pair.digits[1]} />
          <button className="btn ghost" onClick={() => setFlipped((f) => !f)}>
            {flipped ? "Turn it back" : `Turn the ${pair.digits[0]} upside down`}
          </button>
        </div>
        <p className="muted small" style={{ margin: 0 }}>{pair.tell}</p>
        {flipped && <p className="muted small">{pair.note}</p>}
      </ReadAloud>
      </div>
      </div>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <NumeralCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "writeFromWord" | "writeFromPicture" | "recognizeLookalike" | "reversedPairs" | "matchWords";
const BUCKETS: Bucket[] = ["writeFromWord", "writeFromPicture", "recognizeLookalike", "reversedPairs", "matchWords"];

const LOOKALIKE_SETS: [string, string][] = [["6", "9"], ["1", "7"], ["2", "5"]];
// Digits that visibly change shape when mirrored left-right — used by the
// reversedPairs bucket. 0, 1, and 8 are excluded: they look the same (or
// close enough) mirrored, so they wouldn't make a meaningful question.
const MIRROR_SENSITIVE_DIGITS = ["2", "3", "4", "5", "6", "7", "9"];

/** "a 1", "an 8", "an 11" — for spoken digit names. */
const aDigit = (d: number) => (d === 8 || d === 11 || d === 18 ? `an ${d}` : `a ${d}`);

/** Show me for writing a number word as a numeral. */
const writeWordShowMe = (n: number) => {
  if (n < 10) return `"${NUMBER_WORDS[n]}" is written ${n}.`;
  if (n === 10) return `"Ten" is one ten. We write a 1, then a 0: 10.`;
  return `"${NUMBER_WORDS[n]}" is ten and ${n - 10} more. We write a 1, then ${aDigit(n - 10)}: ${n}.`;
};

/** Number strip 1–9, the way it hangs in a classroom, with one numeral boxed. */
const NumberStrip = ({ highlight }: { highlight: string }) => (
  <div aria-label={`Number strip. Look at the ${highlight}.`} role="img" style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
    {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
      <span key={d} style={{ padding: "2px 8px", borderRadius: 8, border: d === highlight ? "3px solid var(--qb)" : "1px solid var(--line)", background: d === highlight ? "var(--qb-soft)" : undefined }}>
        <BigDigit d={d} size={32} />
      </span>
    ))}
  </div>
);

/** Each word with its dots in ten-frames (and, during "Show me", its numeral). */
const WordDots = ({ items, showNumerals }: { items: { n: number; word: string }[]; showNumerals: boolean }) => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14, width: "100%" }}>
    {items.map((it) => (
      <div key={it.n} style={{ display: "grid", gap: 4, justifyItems: "center" }}>
        <span style={{ fontSize: 22, fontWeight: 800 }}>
          {it.word}
          {showNumerals && <span style={{ color: "var(--qb-text)" }}> = {it.n}</span>}
        </span>
        <TenGroups value={it.n} tone="a" />
      </div>
    ))}
  </div>
);

function numeralProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "matchWords") {
    // Several word-numeral pairs per problem, so random draws still cover
    // many words: three from 0-10 (the ones K students meet most) + one teen.
    const small = shuffle(Array.from({ length: 11 }, (_, i) => i)).slice(0, 3);
    const teen = randInt(11, 20);
    const items = shuffle([...small, teen]).map((n) => ({ n, word: NUMBER_WORDS[n] as string }));
    const numeralOrder = shuffle(items.map((it) => it.n));
    const resultText = items.map((it) => `${it.word} = ${it.n}`).join(", ");
    return {
      title: "Match the words",
      bucket,
      story: "Match each number word to its numeral.",
      // Just the words at first. Stuck (or "Show me"): each word gets its
      // dots to count; "Show me" and the finished problem add the numeral too.
      visual: (done, help) =>
        done >= 1 || pointing(help, 0) ? (
          <WordDots items={items} showNumerals={done >= 1 || !!help?.showMe} />
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px", justifyContent: "center", fontSize: 34, fontWeight: 800 }}>
            {items.map((it) => (
              <span key={it.n}>{it.word}</span>
            ))}
          </div>
        ),
      steps: [
        customStep(
          {
            prompt: "Drag each word to its numeral.",
            hint: "Tap a word to hear it. Count the dots under it in the picture, then find that numeral.",
            showMe: "Look at the picture: each word, its dots, and its numeral.",
            explain: resultText + ".",
          },
          (onDone, onWrong) => <WordNumeralMatch items={items} numeralOrder={numeralOrder} onDone={onDone} onWrong={onWrong} />,
          resultText
        ),
      ],
      wrapUp: `${resultText}.`,
    };
  }

  if (bucket === "writeFromWord") {
    const n = randInt(0, 19); // leaves room for the "one more" follow-up to stay in 0-20
    const word = NUMBER_WORDS[n];
    return {
      title: "Write the numeral",
      bucket,
      story: `Write the numeral for the number word "${word}".`,
      // The picture shows what the question gives: the word. When the student
      // is stuck, it shows that many dots in ten-frames to count.
      visual: (done, help) => {
        // No count labels until "Show me": the student counts the dots, not copies a number.
        if (done === 0) return pointing(help, 0) ? <TenGroups value={n} tone="a" labels={!!help?.showMe} /> : <span style={{ fontSize: 44, fontWeight: 800 }}>"{word}"</span>;
        return <TenGroups value={n} tone="a" labels target={pointing(help, 1) || done >= 2 ? n + 1 : undefined} targetTone="b" />;
      },
      steps: [
        { kind: "number", prompt: `What numeral is "${word}"?`, hint: "Count the dots in the picture. Type that number.", showMe: writeWordShowMe(n), explain: `"${word}" is written as the numeral ${n}.`, answer: n },
        { kind: "number", tone: "b", prompt: `What numeral is one MORE than ${n}?`, hint: "Look at the box with the question mark. That is one more dot.", showMe: `Say ${n}. Now say the next number: ${n + 1}.`, explain: `One more than ${n} is ${n + 1}.`, answer: n + 1 },
      ],
      wrapUp: `"${word}" is written ${n}, and one more is ${n + 1}.`,
    };
  }

  if (bucket === "writeFromPicture") {
    const n = randInt(0, 20);
    // Scattered only up to 10 (K.CC.5); bigger groups are lined up.
    const arrangement = n <= 10 ? pick(["line", "array", "scatter"] as const) : pick(["line", "array"] as const);
    const neighbor = n > 0 ? n - 1 : 1;
    const fewer = n > 0;
    return {
      title: "How many? Write it.",
      bucket,
      story: "Count the counters. Then write the numeral for how many there are.",
      // Step 1: tap to count. Step 2: a blinking X on the counter that goes
      // away (or a "?" spot for one more, when there are none), shown done
      // during "Show me" and once answered.
      // ("Show me" draws with its step done, so step 1's "Show me" must not
      // show step 2's X yet: only count along.)
      visual: (done, help) => {
        const onStep2 = done >= 1 && !(help?.showMe && help.step === 0);
        return (
          <CounterGroup
            count={n}
            arrangement={arrangement}
            tone="b"
            seed={n * 13 + 5}
            countAlong={!!help?.showMe && help.step === 0}
            tapToCount={done === 0}
            oneFewer={fewer && onStep2 ? { tone: "a", faded: done >= 2 } : undefined}
            oneMore={!fewer && onStep2 ? { tone: "a", filled: done >= 2 } : undefined}
          />
        );
      },
      steps: [
        { kind: "number", showMeHoldMs: countAlongMs(n), prompt: "How many counters are there? Write the numeral.", hint: "Touch each counter as you count it. Count each one once.", showMe: countShowMe(n), explain: `${thereAre(n)} The numeral is ${n}.`, answer: n },
        {
          kind: "number",
          tone: "a", // matches the X / "?" in the picture
          showMeHoldMs: 2000,
          prompt: `Now write the numeral for one ${fewer ? "FEWER" : "MORE"} than that.`,
          hint: fewer ? "The counter with the X goes away. Count the ones left." : "Look at the circle with the question mark. That is one more.",
          showMe: fewer ? `Say ${n}. Count back one: ${neighbor}.` : `Say ${n}. Count forward one: ${neighbor}.`,
          explain: `One ${fewer ? "fewer" : "more"} than ${n} is ${neighbor}.`,
          answer: neighbor,
        },
      ],
      wrapUp: `${thereAre(n)} We write ${n}.`,
    };
  }

  if (bucket === "recognizeLookalike") {
    const [a, b] = pick(LOOKALIKE_SETS);
    const showA = Math.random() < 0.5;
    const target = showA ? a : b;
    const other = showA ? b : a;
    const n = Number(target);
    // One step on purpose: typing the count first made this choice just
    // "find the key you pressed". Counting straight into the pick makes the
    // student tell the look-alikes apart themselves.
    const match = choice(
      {
        prompt: "Count the counters. Which numeral tells how many there are?",
        hint: "Touch each counter as you count it. Then look closely at both numerals.",
        showMe: `${countShowMe(n)} ${n} looks like this: ${target}.`,
        explain: `${thereAre(n)} We write ${target}, not ${other}.`,
      },
      target,
      [other]
    );
    match.showMeHoldMs = countAlongMs(n);
    match.display = match.choices.map((c) => <BigDigit key={c} d={c} size={48} />);
    return {
      title: "Which numeral matches?",
      bucket,
      story: "Count the counters. Then find the numeral that matches.",
      visual: (_done, help) => <CounterGroup count={n} arrangement="scatter" tone="c" seed={n * 17 + 9} countAlong={!!help?.showMe && help.step === 0} />,
      steps: [match],
      wrapUp: `${counters(n)} is written as the numeral ${target}.`,
    };
  }

  // reversedPairs: the two numerals ARE the buttons (no "left/right" words).
  const digit = pick(MIRROR_SENSITIVE_DIGITS);
  const n = Number(digit);
  const opts = shuffle([
    { right: true, pic: <BigDigit d={digit} size={56} /> },
    { right: false, pic: <BigDigit d={digit} size={56} mirrored /> },
  ]);
  const names = ["the first one", "the second one"];
  return {
    title: "Which one is written the right way?",
    bucket,
    // Don't name the digit here: step 1 asks the student to count it.
    story: "Count the counters. Then find the numeral that is written the right way.",
    // Stuck on the choice: a number strip shows how the numeral should look.
    visual: (done, help) =>
      done >= 1 && pointing(help, 1) ? <NumberStrip highlight={digit} /> : <CounterGroup count={n} arrangement="array" tone="a" seed={n * 29 + 1} countAlong={!!help?.showMe && help.step === 0} />,
    steps: [
      { kind: "number", showMeHoldMs: countAlongMs(n), prompt: "How many counters are there? Type the number.", hint: "Touch each counter as you count it. Count each one once.", showMe: countShowMe(n), explain: thereAre(n), answer: n },
      pictureChoice(
        {
          prompt: `Tap the ${digit} that is written the right way.`,
          hint: `Look at the ${digit} on the number strip. Find the one that looks the same.`,
          showMe: `The right way looks just like the ${digit} on the number strip. The other one is backwards.`,
          explain: `The other one is a backwards ${digit}.`,
        },
        opts.map((o, i): [string, ReactNode] => [names[i], o.pic]),
        opts.findIndex((o) => o.right)
      ),
    ],
    wrapUp: `You found the ${digit} written the right way.`,
  };
}

export const writingAndMatchingNumerals: Unit = {
  id: "writingAndMatchingNumerals",
  title: "Writing and Matching Numerals",
  goal: "Write the numeral for a number you hear or count, and match a count of objects to its numeral, from 0 to 20.",
  standard: "K.CC.3",
  keyIdea: (
    <>
      <p>A numeral is the written symbol for a number — "7" is the numeral, "seven" is the word, and seven counters is the actual amount.</p>
      <p>Some numerals look alike. Turn 6 upside down and it looks like 9. Others, like 2 and 5, just look a little alike.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // Numeral shapes (0-20) are a fixed visual fact, not something re-derived
  // by reasoning — a reversal that was corrected once can silently resurface
  // after a long gap, so this periodically re-checks.
  reintroEverySolved: 20,
  problems: [{ label: "Numerals", make: numeralProblem, buckets: BUCKETS, bucketNames: { writeFromWord: "Write the number you hear", writeFromPicture: "Write how many", recognizeLookalike: "Look-alike numbers", reversedPairs: "Which way is right?", matchWords: "Match the word" } }],
  requiredBuckets: BUCKETS,
  test: writingAndMatchingNumeralsTest,
};
