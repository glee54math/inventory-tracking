import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { countAlongMs } from "../../../shared/anim/countPace";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { Stepper } from "../../../shared/engine/controls";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, pointing, type Problem, type SentenceStep, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { Blocks3, PlaceValueChart } from "../diagrams";
import { PartsColored, ShowPlay, WordsColored, threeWaysFrames } from "../diagrams/MovingPictures";
import { BySkip, Digits, T3, TONE_H, hundredsW, onesW, pv, pvN, tensW } from "../diagrams/pvColors";
import { digitByDigit, digitsOf, expandedForm, numberWords, swapHundredsTens, swapTensOnes, valueFromDigits, wordFormZeroTrap } from "../logic";
import { readingWritingNumbersTest } from "./ReadingWritingNumbersTest";

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// Rebuilt 2026-12-03 from the approved mockup (one question at a time). The
// numbers (168, 506, 706/760, 542) are not the Explore examples (253, 403, 340).

// The Watch examples' frames (step by step since 2026-12-04): a Check step's "Look here" jumps to the Watch step that teaches it.
const ex253 = threeWaysFrames(253);
const ex403 = threeWaysFrames(403);
const ex340 = threeWaysFrames(340);
/** Watch steps (0-based, threeWaysFrames): the number, hundreds, tens, ones, expanded form, words. */
const AT = { hundreds: 1, tens: 2, ones: 3, parts: 4, words: 5 } as const;

const LOOK = {
  // 2026-12-04: one spot per Watch step; each line names the example it points to (rule 17).
  // Step round 1 (SE1-03, SE1-05, SC1-08): a line names its example and what to look at, and never
  // repeats the words of the step it jumps to (that step is read right after it).
  threeWays: { target: "u3-threeways", label: "Explore: 253 three ways", say: "Look here. 253 has 3 parts." },
  threeWaysH: { target: "u3-253-hundreds", label: "Explore: 253 three ways", say: "Look here. In 253, 2 hundreds are 200." },
  threeWaysT: { target: "u3-253-tens", label: "Explore: 253 three ways", say: "Look here. In 253, 5 tens are 50." },
  threeWaysO: { target: "u3-253-ones", label: "Explore: 253 three ways", say: "Look here. In 253, 3 ones are 3." },
  threeWaysWords: { target: "u3-253-words", label: "Explore: 253 three ways", say: "Look here. In 253, the words start with the hundreds." },
  noTens: { target: "u3-notens", label: "Explore: 403 has no tens", say: "Look here. 403 has 0 tens. The 0 is in the tens place." },
  noTensOnes: { target: "u3-403-ones", label: "Explore: 403 has no tens", say: "Look here. 403 has no tens. The parts are 400 and 3." },
  noTensWords: { target: "u3-403-words", label: "Explore: 403 has no tens", say: "Look here. 403 has no tens. We do not say a word for tens." },
  noOnes: { target: "u3-noones", label: "Explore: 340 has no ones", say: "Look here. 340 has no ones. We do not say a word for ones." },
  // Round 2 (C2-23): 403's "4 hundreds. 400." step, for "What is the first part?".
  hundredsPart: { target: "u3-403-hundreds", label: "Explore: 403, the hundreds part", say: "Look here. In 403, 4 hundreds are 400. That is the first part." },
};

/** 168 as blocks; the asked part's worth is written once found ("done") or ringed after a miss. */
const partsPic = (n: number, part: "h" | "t" | "o", known: ("h" | "t" | "o")[]) => (m: CheckMode) => {
  const { h, t, o } = digitsOf(n);
  const worth = m === "show" || m === "done" ? [...known, part] : known;
  return <Blocks3 key={m} h={h} t={t} o={o} ring={m === "wrong" ? part : undefined} count={m === "show" ? { part, along: true } : undefined} worth={worth} />;
};

/**
 * A number for "Which words say …?": the voice reads its digits one at a time
 * ("7, 0, 6"), so the right words are not given away by ear (round 1, E1-08).
 */
function SayDigits({ n }: { n: number }) {
  return (
    <span data-tts-say={digitByDigit(n)}>
      <Digits n={n} />
    </span>
  );
}

/** The words alone, big, while the student writes the number (no blocks that show it; round 1 lane item). */
function WordsPic({ n }: { n: number }) {
  return (
    <ReadAloud as="p" style={{ fontSize: 24, fontWeight: 900, margin: 0 }}>
      <WordsColored n={n} />
    </ReadAloud>
  );
}

/** The words, then the same number in the place columns (Check 4's show-it: words → digits). */
function WordsInChart({ n }: { n: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <WordsPic n={n} />
      <PlaceValueChart value={n} />
    </div>
  );
}

function ReadingWritingCheck({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={pv("The blocks show a number. What are the hundreds worth?")}
            answer={100}
            tone={TONE_H}
            picture={partsPic(168, "h", [])}
            nudge={pv("1 big square is 1 hundred.")}
            why={{ 1: pv("There is 1 big square. What is 1 hundred worth?") }}
            showText={pv("1 hundred is 100.", { nums: { 100: "h" } })}
            praise={pv("Yes! 1 hundred is 100.", { nums: { 100: "h" } })}
            look={LOOK.threeWaysH}
            then={[
              {
                prompt: pv("What are the tens worth?"),
                answer: 60,
                tone: "a",
                picture: partsPic(168, "t", ["h"]),
                nudge: pv("Count the sticks by tens: 10, 20, 30 …"),
                why: { 6: pv("There are 6 sticks. Count them by tens."), 600: pv("Sticks are tens, not hundreds.") },
                showText: pv("Watch: 10, 20, 30, 40, 50, 60. 6 tens are 60.", { nums: { 60: "a" } }),
                praise: pv("Yes! 6 tens are 60.", { nums: { 60: "a" } }),
                look: LOOK.threeWaysT,
              },
              {
                prompt: pv("What are the ones worth?"),
                answer: 8,
                tone: "b",
                picture: partsPic(168, "o", ["h", "t"]),
                nudge: pv("Count the cubes."),
                why: {
                  80: (
                    <>
                      {pv("Cubes are ones.")} Count them by <BySkip n={1} />.
                    </>
                  ),
                },
                showText: pv("Watch: 8 cubes. 8 ones are 8.", { nums: { 8: "b" } }),
                praise: pv("Yes! 8 ones are 8.", { nums: { 8: "b" } }),
                look: LOOK.threeWaysO,
              },
              {
                prompt: (
                  <>
                    {pvN("100 + 60 + 8", 168)} = ☐
                  </>
                ),
                answer: 168,
                tone: "c",
                picture: (m) => <Blocks3 key={m} h={1} t={6} o={8} worth={["h", "t", "o"]} count={m === "show" ? { part: "all", along: true } : undefined} />,
                nudge: pv("Write the hundreds, then the tens, then the ones."),
                why: { 1608: "Write 1 digit for each place.", 186: pv("The tens come before the ones."), 15: "Add what the parts are worth." },
                showText: pv("100 and 60 and 8 is 168."),
                praise: (
                  <>
                    Yes! <PartsColored n={168} /> = <Digits n={168} />.
                  </>
                ),
                look: LOOK.threeWays,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={
              <>
                Write <Digits n={506} /> in parts. What is the first part?
              </>
            }
            answer={500}
            tone={TONE_H}
            picture={(m) => <PlaceValueChart value={506} ringPlace={m === "wrong" ? "hundreds" : undefined} showValues={m === "show" || m === "done" ? ["hundreds"] : false} />}
            nudge={pv("The 5 is in the hundreds place. What are 5 hundreds worth?")}
            why={{ 5: pv("The 5 is in the hundreds place. What is it worth?"), 50: pv("The 5 is not in the tens place.") }}
            showText={pv("5 hundreds are 500.", { nums: { 500: "h" } })}
            praise={pv("Yes! 5 hundreds are 500.", { nums: { 500: "h" } })}
            look={LOOK.hundredsPart}
            then={[
              {
                prompt: (
                  <>
                    <Digits n={506} /> = <T3 tone="h">500</T3> + ☐
                  </>
                ),
                answer: 6,
                tone: "b",
                picture: (m) => <PlaceValueChart value={506} ringPlace={m === "wrong" ? "ones" : undefined} showValues={m === "show" || m === "done" ? ["hundreds", "ones"] : ["hundreds"]} />,
                nudge: pv("No tens. What are the ones worth?"),
                why: { 60: pv("The 6 is in the ones place."), 0: pv("Write what the ones are worth.") },
                showText: pv("500 and 6 is 506. No tens, so nothing to add for the tens.", { nums: { 500: "h", 6: "b" } }),
                praise: pv("Yes! 506 = 500 + 6.", { nums: { 500: "h", 6: "b" } }),
                look: LOOK.noTensOnes,
              },
              {
                // Round 1 (C1-01): the 2.NBT.1 frame, not "How many tens are in 506?".
                prompt: (
                  <>
                    <Digits n={506} /> = {pv("5 hundreds, ☐ tens and 6 ones.")}
                  </>
                ),
                answer: 0,
                tone: "a",
                picture: (m) => <PlaceValueChart value={506} ringPlace={m === "wrong" || m === "show" ? "tens" : undefined} showValues={["hundreds", "ones"]} />,
                nudge: pv("Look at the tens place."),
                why: { 6: pv("The 6 is in the ones place. Look at the tens place."), 5: pv("The 5 is in the hundreds place. Look at the tens place.") },
                showText: pv("The tens place has a 0. 0 tens.", { nums: { 0: "a" } }),
                praise: pv("Yes! 0 tens. The 0 shows there are no tens.", { nums: { 0: "a" } }),
                look: LOOK.noTens,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt={
              <>
                Which words say <SayDigits n={706} />?
              </>
            }
            picture={<PlaceValueChart value={706} />}
            showPicture={<ShowPlay frames={threeWaysFrames(706)} />}
            options={[
              { id: "a", label: "seven hundred six" },
              { id: "b", label: "seven hundred sixty" },
            ]}
            answer="a"
            why={{ b: pv("Sixty is 6 tens. 706 has 0 tens.", { nums: { 0: "a" } }) }}
            showText={pv("No tens. We say: seven hundred six.")}
            praise={
              <>
                Yes! <WordsColored n={706} />.
              </>
            }
            look={LOOK.noTensWords}
            twin={{
              prompt: (
                <>
                  Which words say <SayDigits n={805} />?
                </>
              ),
              picture: <PlaceValueChart value={805} />,
              showPicture: <ShowPlay frames={threeWaysFrames(805)} />,
              options: [
                { id: "a", label: "eight hundred fifty" },
                { id: "b", label: "eight hundred five" },
              ],
              answer: "b",
              why: { a: pv("Fifty is 5 tens. 805 has 0 tens.", { nums: { 0: "a" } }) },
              showText: pv("No tens. We say: eight hundred five."),
              praise: (
                <>
                  Yes! <WordsColored n={805} />.
                </>
              ),
              then: [
                {
                  prompt: 'Write "eight hundred fifty" as a number.',
                  answer: 850,
                  tone: "c",
                  picture: (m) => (m === "show" || m === "done" ? <PlaceValueChart value={850} showValues /> : <WordsPic n={850} />),
                  nudge: pv("Eight hundred is 8 hundreds. Fifty is 5 tens. No ones."),
                  why: { 805: pv("Fifty is 5 tens, not 5 ones."), 85: pv("Write a 0 for the ones.") },
                  showText: pv("8 hundreds, 5 tens, 0 ones. 850.", { nums: { 0: "b" } }),
                  praise: pv("Yes! 850.", { nums: {} }),
                  look: LOOK.noOnes,
                },
              ],
            }}
            then={[
              {
                prompt: 'Write "seven hundred sixty" as a number.',
                answer: 760,
                tone: "c",
                picture: (m) => (m === "show" || m === "done" ? <PlaceValueChart value={760} showValues /> : <WordsPic n={760} />),
                nudge: pv("Seven hundred is 7 hundreds. Sixty is 6 tens. No ones."),
                why: { 706: pv("Sixty is 6 tens, not 6 ones."), 76: pv("Write a 0 for the ones.") },
                showText: pv("7 hundreds, 6 tens, 0 ones. 760.", { nums: { 0: "b" } }),
                praise: (
                  <>
                    Yes! <WordsColored n={760} /> is <Digits n={760} />.
                  </>
                ),
                look: LOOK.noOnes,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt='Write "five hundred forty-two" as a number.'
            answer={542}
            tone="c"
            // Step round 1 (SC1-02): the show-it puts the words into the place columns and writes no
            // part's worth: the 542 picture wrote "542 = 500 + 40 + 2", the next step's answer (40).
            picture={(m) => (m === "show" ? <WordsInChart n={542} /> : m === "done" ? <PlaceValueChart value={542} /> : <WordsPic n={542} />)}
            nudge={pv("Five hundred is 5 hundreds. Forty is 4 tens. Two is 2 ones.")}
            why={{ 50042: "Write 1 digit for each place.", 524: pv("Forty is 4 tens. The tens come before the ones."), 5042: "Write 1 digit for each place." }}
            showText={pv("5 hundreds, 4 tens, 2 ones. 542.")}
            praise={
              <>
                Yes! <WordsColored n={542} /> is <Digits n={542} />.
              </>
            }
            look={LOOK.threeWaysWords}
            then={[
              {
                prompt: (
                  <>
                    <Digits n={542} /> = <T3 tone="h">500</T3> + ☐ + <T3 tone="b">2</T3>
                  </>
                ),
                answer: 40,
                tone: "a",
                picture: (m) => <PlaceValueChart value={542} ringPlace={m === "wrong" ? "tens" : undefined} showValues={m === "show" || m === "done" ? true : ["hundreds", "ones"]} />,
                nudge: pv("The 4 is in the tens place. What are 4 tens worth?"),
                why: { 4: pv("The 4 is in the tens place. What is it worth?"), 400: pv("The 4 is not in the hundreds place.") },
                showText: pv("4 tens are 40.", { nums: { 40: "a" } }),
                praise: (
                  <>
                    Yes! <Digits n={542} /> = <PartsColored n={542} />.
                  </>
                ),
                look: LOOK.threeWaysT,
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
 * Moving pictures (approved mockup): 253 three ways beside 403 (no tens); a tab for 340 (no ones).
 * Step by step since 2026-12-04 (StepCarousel): the expanded form grows in the work lines, then
 * the words; one example plays at a time; a Check's "Look here" jumps to the step it names.
 */
function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="253 and 403"
      examples={[
        {
          id: "253",
          label: "253 three ways",
          spot: LOOK.threeWays.target,
          lookFrom: AT.parts,
          frames: ex253,
          moreSpots: [
            { spot: LOOK.threeWaysH.target, lookFrom: AT.hundreds },
            { spot: LOOK.threeWaysT.target, lookFrom: AT.tens },
            { spot: LOOK.threeWaysO.target, lookFrom: AT.ones },
            { spot: LOOK.threeWaysWords.target, lookFrom: AT.words },
          ],
        },
        {
          id: "403",
          label: "403: no tens",
          spot: LOOK.noTens.target,
          lookFrom: AT.tens,
          frames: ex403,
          moreSpots: [
            { spot: LOOK.hundredsPart.target, lookFrom: AT.hundreds },
            { spot: LOOK.noTensOnes.target, lookFrom: AT.ones },
            { spot: LOOK.noTensWords.target, lookFrom: AT.words },
          ],
        },
        {
          id: "340",
          label: "340: no ones",
          spot: LOOK.noOnes.target,
          lookFrom: AT.words,
          frames: ex340,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // 279: not a Check or Explore number.
  const [h, setH] = useState(2);
  const [t, setT] = useState(7);
  const [o, setO] = useState(9);
  const n = valueFromDigits(h, t, o);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <div {...lookHereSpot("u3-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
          Now you try. Make a number. See it 3 ways.
        </ReadAloud>
        <div className="control-row" data-readaloud-part>
          <Stepper label={<T3 tone="h">Hundreds</T3>} value={h} min={1} max={9} onChange={setH} tone={TONE_H} />
          <Stepper label="Tens" value={t} min={0} max={9} onChange={setT} tone="a" />
          <Stepper label="Ones" value={o} min={0} max={9} onChange={setO} tone="b" />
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
        <div style={{ maxWidth: 260 }}>
          <PlaceValueChart value={n} showValues />
        </div>
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 20, margin: 0 }}>
          Number: <Digits n={n} />
        </ReadAloud>
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 20, margin: 0 }}>
          Parts: <PartsColored n={n} />
        </ReadAloud>
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 20, margin: 0 }}>
          Words: <WordsColored n={n} />
        </ReadAloud>
        {(t === 0 || o === 0) && (
          <ReadAloud as="p" className="muted small" style={{ margin: 0 }}>
            {pv(t === 0 && o === 0 ? "No tens and no ones. Nothing to add. No words for them." : t === 0 ? "No tens. Nothing to add. No word for the tens." : "No ones. Nothing to add. No word for the ones.")}
          </ReadAloud>
        )}
      </div>
      {(introActive || showCheck) && <ReadingWritingCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const FORMS_BUCKETS = ["numToWord", "wordToNum", "numToExpanded", "expandedToNum", "zeroPlace"] as const;
export type FormsBucket = (typeof FORMS_BUCKETS)[number];

/** 3 different digits, none 0 (so the swapped-digit wrong answers really differ). */
function distinctDigits(): number {
  const h = randInt(1, 9);
  let t = randInt(1, 9);
  while (t === h) t = randInt(1, 9);
  let o = randInt(1, 9);
  while (o === h || o === t) o = randInt(1, 9);
  return valueFromDigits(h, t, o);
}

/** One empty place: tens (403) or ones (340). The other digit is 2–9, so no teen words. */
function oneZero(): number {
  const h = randInt(1, 9);
  const d = randInt(2, 9);
  return Math.random() < 0.5 ? valueFromDigits(h, 0, d) : valueFromDigits(h, d, 0);
}

/**
 * "342 = ☐ + ☐ + ☐" (number blanks only; 2 blanks when a place is 0).
 * `quiet`: a "Which words say …?" step comes next, so the voice must not say
 * the number's name (round 2, C2-19). Round 3 (E3-39): it says "this number"
 * (the story has just said it digit by digit), not "Write 4, 7, 1 in parts."
 */
function partsSentence(n: number, quiet = false): SentenceStep {
  const N = quiet ? (
    <span data-tts-say="this number">
      <Digits n={n} />
    </span>
  ) : (
    <Digits n={n} />
  );
  const { h, t, o } = digitsOf(n);
  const terms = [h * 100, t * 10, o].filter((v) => v > 0);
  // Round 1 (E1-18): the hint fits a number with an empty place.
  const hint = t === 0 ? "Write the hundreds part, then the ones part. No tens, so no tens part." : o === 0 ? "Write the hundreds part, then the tens part. No ones, so no ones part." : "Write each part: the hundreds, then the tens, then the ones.";
  const base = {
    prompt: <>Write {N} in parts.</>,
    hint: pv(hint),
    showMe: (
      <>
        {N} = {pvN(terms.join(" + "), n)}
      </>
    ),
    explain: (
      <>
        {N} = <PartsColored n={n} />.
      </>
    ),
  };
  const blank = (v: number) => ({ kind: "number" as const, answer: v });
  if (terms.length === 3)
    return { ...base, kind: "sentence", parts: [`${n} = `, " + ", " + "], blanks: [blank(terms[0]), blank(terms[1])], more: [{ blank: blank(terms[2]), after: "" }] };
  return { ...base, kind: "sentence", parts: [`${n} = `, " + ", ""], blanks: [blank(terms[0]), blank(terms[1])] };
}

/** "Which words say 342?" — the swapped-digit words, or for a 0 place the "zero" mistake. */
function wordsChoice(n: number): Step {
  const { t, o } = digitsOf(n);
  const trap = wordFormZeroTrap(n);
  const distractors = trap ? [trap, numberWords(t === 0 ? valueFromDigits(digitsOf(n).h, o, 0) : valueFromDigits(digitsOf(n).h, 0, t))] : [numberWords(swapTensOnes(n)), numberWords(swapHundredsTens(n))];
  return choice(
    {
      prompt: (
        <>
          Which words say <SayDigits n={n} />?
        </>
      ),
      hint: pv(t === 0 ? "No tens. We do not say a word for the tens." : o === 0 ? "No ones. We do not say a word for the ones." : "Say the hundreds first. Then say the tens and ones."),
      showMe: (
        <>
          We say <WordsColored n={n} />.
        </>
      ),
      explain: (
        <>
          <Digits n={n} /> is <WordsColored n={n} />.
        </>
      ),
    },
    numberWords(n),
    distractors.filter((d) => d !== numberWords(n))
  );
}

/** Type the number for words or parts. */
function typeNumberStep(n: number, from: "words" | "parts", partsText?: string): Step {
  const { h, t, o } = digitsOf(n);
  const hint =
    from === "words"
      ? pv(t === 0 ? "Write the hundreds. No tens, so write 0. Then the ones." : o === 0 ? "Write the hundreds, then the tens. No ones, so write 0." : "Write the hundreds, then the tens, then the ones.", { nums: { 0: t === 0 ? "a" : "b" } })
      : pv(t === 0 ? "Put each part in its place. No tens, so write 0 in the tens place." : o === 0 ? "Put each part in its place. No ones, so write 0 in the ones place." : "Put each part in its place: hundreds, tens, ones.", { nums: { 0: t === 0 ? "a" : "b" } });
  return {
    kind: "number",
    prompt: from === "words" ? <>Write &quot;{numberWords(n)}&quot; as a number.</> : <>{pvN(`${partsText} = `, n)}☐</>,
    hint,
    showMe: pv(`${hundredsW(h)}, ${tensW(t)}, ${onesW(o)}. ${n}.`, { nums: { 0: "plain" } }),
    showMeHoldMs: countAlongMs(3),
    explain: (
      <>
        <Digits n={n} /> = <PartsColored n={n} />.
      </>
    ),
    answer: n,
    tone: "c",
    diagnose: (v) => {
      if (t === 0 && v === h * 10 + o) return "No tens. Write 0 in the tens place.";
      if (o === 0 && v === h * 10 + t) return "No ones. Write 0 in the ones place.";
      if (v === h * 100 + t + o * 10 && t !== o && t > 0) return "The tens come before the ones.";
      const terms = [h * 100, t * 10, o].filter((x) => x > 0);
      if (String(v) === terms.join("")) return "Write 1 digit for each place.";
      return null;
    },
  };
}

/** The chart: hidden while the student is writing the number (it would show it), else digits with worth after help. */
function chartVisual(n: number, hideUntil: number) {
  return (done: number, help?: VisualHelp) => {
    const i = help?.step ?? done;
    if (done < hideUntil && !(help?.showMe && help.step < hideUntil)) return null;
    const showing = !!help?.showMe && help.step === i;
    const { t, o } = digitsOf(n);
    const zero = t === 0 ? "tens" : o === 0 ? "ones" : undefined;
    return <PlaceValueChart key={showing ? `s${i}` : "p"} value={n} ringPlace={pointing(help, i) ? zero : undefined} showValues={showing || done > i} />;
  };
}

export function readingWritingProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as FormsBucket) ?? pick(FORMS_BUCKETS);
  const n = bucket === "zeroPlace" ? oneZero() : distinctDigits();
  const wrap = (
    <>
      <Digits n={n} /> = <PartsColored n={n} /> = <WordsColored n={n} />.
    </>
  );
  const base = { title: "One number, three ways", bucket, wrapUp: wrap };

  if (bucket === "numToWord")
    // Round 2 (C2-19): the story says the digits one at a time ("Look at 4, 0, 3."), so the words aren't given by ear before "Which words say …?".
    return { ...base, story: <>Look at <SayDigits n={n} />.</>, visual: chartVisual(n, 0), steps: [wordsChoice(n), partsSentence(n)] };
  if (bucket === "numToExpanded")
    return { ...base, story: <>Look at <SayDigits n={n} />.</>, visual: chartVisual(n, 0), steps: [partsSentence(n, true), wordsChoice(n)] };
  if (bucket === "wordToNum")
    return { ...base, story: <>Read the words: &quot;{numberWords(n)}&quot;.</>, visual: chartVisual(n, 1), steps: [typeNumberStep(n, "words"), partsSentence(n)] };
  if (bucket === "expandedToNum") {
    // A third of the time the parts are out of order (2 + 300 + 40): put each part in its place.
    const terms = [Math.floor(n / 100) * 100, (Math.floor(n / 10) % 10) * 10, n % 10];
    const text = Math.random() < 0.34 ? shuffle(terms).join(" + ") : expandedForm(n);
    return { ...base, story: "Put the parts together.", visual: chartVisual(n, 1), steps: [typeNumberStep(n, "parts", text), wordsChoice(n)] };
  }
  // zeroPlace: words with the "zero" mistake, then parts with nothing for the empty place.
  return { ...base, story: <>Look at <SayDigits n={n} />. One place has a 0.</>, visual: chartVisual(n, 0), steps: [wordsChoice(n), partsSentence(n)] };
}

export const readingWritingNumbers: Unit = {
  id: "readingWritingNumbers",
  title: "Reading and Writing Numbers Three Ways",
  goal: "Write a number with digits, in words and in parts.",
  standard: "2.NBT.3",
  keyIdea: (
    <>
      <p>
        You can write a number 3 ways: <Digits n={253} />, <WordsColored n={253} />, <PartsColored n={253} />.
      </p>
      <p>
        {/* Step round 2 (SE2-01 / SC2-03): the same words as the Watch's step 5. */}
        Expanded form shows the parts: <Digits n={253} /> = <PartsColored n={253} />.
      </p>
      <p>
        {pv("A 0 means no tens or no ones. We do not say a word for it. Nothing to add.")} <Digits n={403} /> = <PartsColored n={403} />.
      </p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [{ label: "Number, Words, Parts", make: readingWritingProblem, buckets: [...FORMS_BUCKETS], bucketNames: { numToWord: "Number to words", wordToNum: "Words to number", numToExpanded: "Number to parts", expandedToNum: "Parts to number", zeroPlace: "A number with a 0" } }],
  requiredBuckets: [...FORMS_BUCKETS],
  test: readingWritingNumbersTest,
};
