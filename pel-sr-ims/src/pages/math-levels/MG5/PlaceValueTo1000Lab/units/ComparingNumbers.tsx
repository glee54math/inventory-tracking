import { useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { QC, Stepper } from "../../../shared/engine/controls";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, pointing, type NumberStep, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { Blocks3, type Part } from "../diagrams";
import { PartsColored, ShowPlay, WordsColored, compareFrames, signsFrames } from "../diagrams/MovingPictures";
import { Digits, T3, TONE_H, hundredsW, onesW, pv, tensW } from "../diagrams/pvColors";
import { compareNumbers, digitsOf, expandedForm, numberWords, valueFromDigits } from "../logic";
import { comparingNumbersTest } from "./ComparingNumbersTest";

// ============================================================================
// Two numbers, one above the other (Check and Practice picture)
// ============================================================================

/**
 * Each number with its blocks beside it; `ring` outlines a place in both; `hideB` hides the second number until it is written.
 * `aLabel` writes the first number another way (its parts), so its digits are not on screen (round 2, C2-25).
 */
function TwoRows({ a, b, ring, hideB, aLabel }: { a: number; b: number; ring?: Part; hideB?: boolean; aLabel?: ReactNode }) {
  const row = (n: number, hidden?: boolean, label?: ReactNode) => {
    const { h, t, o } = digitsOf(n);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: label ? 20 : 26, fontWeight: 900, minWidth: 56 }}>{hidden ? "?" : (label ?? <Digits n={n} />)}</span>
        <div style={{ flex: "1 1 auto", minWidth: 0, maxWidth: 340, visibility: hidden ? "hidden" : undefined }}>
          <Blocks3 h={h} t={t} o={o} size="sm" ring={ring} showEmpty={!!ring} />
        </div>
      </div>
    );
  };
  // Round 3 (C3-03): 14 px between the numbers, so a wrapped 6th big square clearly belongs to its own number.
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {row(a, false, aLabel)}
      {row(b, hideB)}
    </div>
  );
}

const SIGN_LABEL: Record<string, ReactNode> = {
  ">": <span data-tts-say="is greater than">&gt;</span>,
  "=": <span data-tts-say="is equal to">=</span>,
  "<": <span data-tts-say="is less than">&lt;</span>,
};
const SIGN_OPTIONS = [">", "=", "<"].map((s) => ({ id: s, label: <span style={{ fontSize: 30, fontWeight: 900 }}>{SIGN_LABEL[s]}</span> }));
const SIGN_WORD = { ">": "is greater than", "<": "is less than", "=": "is equal to" } as const;

/**
 * A Practice sign pick whose buttons show > = < but are read "is greater than /
 * is equal to / is less than" (round 2, E2-36: one name for =; the shared voice
 * reads a bare "=" as "equals"). The choice text is the words; `display` is the sign.
 */
function signChoice(base: Parameters<typeof choice>[0], symbol: ">" | "<" | "="): Step {
  const step = choice(base, SIGN_WORD[symbol], [">", "=", "<"].filter((s) => s !== symbol).map((s) => SIGN_WORD[s as ">" | "<" | "="]));
  const bySign = Object.fromEntries(Object.entries(SIGN_WORD).map(([s, w]) => [w, s])) as Record<string, string>;
  return { ...step, display: step.choices.map((w) => <span style={{ fontSize: 30, fontWeight: 900 }}>{bySign[w]}</span>) };
}

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// Rebuilt 2026-12-03 from the approved mockup (one question at a time). The
// numbers (612/389, 299/301, 456/465, 421/412) are not the Explore examples
// (512/498, 347/372). Q1's two-button pick has a twin.

// The Watch examples' frames (step by step since 2026-12-04): a Check step's "Look here" jumps to the Watch step that teaches it.
// Step round 2 (SC2-01): the sign step also says which way it points ("The open side faces 512.").
const ex512 = compareFrames(512, 498, "498 has two nines. It is still less.", true, undefined, true);
const ex347 = compareFrames(347, 372, undefined, false, undefined, true);
const exSigns = signsFrames();
/** Watch steps (0-based): 512/498 and 347/372 from compareFrames, the sign steps from signsFrames. */
// Step round 1 (SE1-01): 347's step 3 is "3 hundreds. 3 hundreds. The same."; step 4 "Look at the tens. 4 tens. 7 tens."
const AT = { first: 1, hundreds: 2, trap: 4, tens: 3, sign: 4, faces: 1, read: 5 } as const;

const LOOK = {
  // 2026-12-04: each Look here names the step it jumps to. Step round 1 (SE1-03, SE1-05): each line
  // names its example and what to look at, and never repeats the words of the step it jumps to
  // (that step is read right after it).
  hundreds: { target: "u4-hundreds", label: "Explore: 512 and 498", say: "Look here. Count the big squares in 512 and 498." },
  trap: { target: "u4-trap", label: "Explore: 512 and 498", say: "Look here. 498 has only 4 hundreds." },
  // Round 2 (C2-24): Now you try writes the first number in words.
  words: { target: "u4-words", label: "Explore: Now you try, the number in words", say: "Look here. See how we say and write the first number." },
  tens: { target: "u4-tens", label: "Explore: 347 and 372", say: "Look here. 347 and 372 have the same hundreds." },
  tensCount: { target: "u4-tens-count", label: "Explore: 347 and 372", say: "Look here. 347 and 372 have the same hundreds. Count the sticks." },
  tensSign: { target: "u4-tens-sign", label: "Explore: 347 and 372", say: "Look here. 347 has 4 tens. 372 has 7 tens." },
  signs: { target: "u4-signs", label: "Explore: which way it points", say: "Look here. Find the open side in 512 and 498." },
  signsRead: { target: "u4-signs-read", label: "Explore: which way it points", say: "Look here. Start with 347." },
};

const rowsPic = (a: number, b: number, part: Part) => (m: CheckMode) => <TwoRows a={a} b={b} ring={m === "wrong" || m === "show" ? part : undefined} />;

function ComparingCheck({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt={pv("Which number has more hundreds?")}
            picture={(m) => <TwoRows a={612} b={389} ring={m === "wrong" ? "h" : undefined} />}
            showPicture={<ShowPlay frames={compareFrames(612, 389)} to={AT.first} />}
            options={[
              { id: "612", label: <Digits n={612} /> },
              { id: "389", label: <Digits n={389} /> },
            ]}
            answer="612"
            why={{ "389": pv("389 has an 8 and a 9, but only 3 hundreds. Count the big squares.") }}
            showText={pv("Look at the hundreds first. 6 hundreds. 3 hundreds. 612 has more hundreds.")}
            praise={pv("Yes! 6 hundreds are more than 3 hundreds.")}
            look={LOOK.hundreds}
            twin={{
              prompt: pv("Which number has more hundreds?"),
              picture: <TwoRows a={285} b={704} />,
              showPicture: <ShowPlay frames={compareFrames(285, 704)} to={AT.first} />,
              options: [
                { id: "285", label: <Digits n={285} /> },
                { id: "704", label: <Digits n={704} /> },
              ],
              answer: "704",
              why: { "285": pv("285 has an 8 and a 5, but only 2 hundreds. Count the big squares.") },
              showText: pv("Look at the hundreds first. 2 hundreds. 7 hundreds. 704 has more hundreds."),
              praise: pv("Yes! 7 hundreds are more than 2 hundreds."),
              then: [
                {
                  prompt: (
                    <>
                      <Digits n={285} /> ☐ <Digits n={704} />
                    </>
                  ),
                  answer: "<",
                  options: SIGN_OPTIONS,
                  picture: rowsPic(285, 704, "h"),
                  nudge: "The open side faces the greater number.",
                  why: { ">": "The open side faces 285. Is 285 greater?", "=": "They are not the same." },
                  showText: "704 is greater. The open side faces 704: 285 < 704.",
                  praise: "Yes! 285 is less than 704.",
                  look: LOOK.signs,
                },
              ],
            }}
            then={[
              {
                prompt: (
                  <>
                    <Digits n={612} /> ☐ <Digits n={389} />
                  </>
                ),
                answer: ">",
                options: SIGN_OPTIONS,
                picture: rowsPic(612, 389, "h"),
                nudge: "The open side faces the greater number.",
                why: { "<": "The open side faces 389. Is 389 greater?", "=": "They are not the same." },
                showText: "612 is greater. The open side faces 612: 612 > 389.",
                praise: "Yes! 612 is greater than 389.",
                look: LOOK.signs,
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
                Mia says <Digits n={299} /> is greater than <Digits n={301} />. {pv("Count the big squares next to 299. How many hundreds?")}
              </>
            }
            answer={2}
            tone={TONE_H}
            picture={rowsPic(299, 301, "h")}
            nudge={pv("A big square is 1 hundred. Count the big squares.")}
            why={{ 9: pv("The nines are tens and ones. Count the big squares."), 3: pv("That is 301. Look at 299.") }}
            showText={pv("299 has 2 big squares. 2 hundreds.")}
            praise={pv("Yes! 2 hundreds.")}
            look={LOOK.hundreds}
            then={[
              {
                prompt: pv("Count the big squares next to 301. How many hundreds?"),
                answer: 3,
                tone: TONE_H,
                picture: rowsPic(299, 301, "h"),
                nudge: pv("A big square is 1 hundred. Count the big squares."),
                why: { 1: pv("That is the ones. Count the big squares."), 2: pv("That is 299. Look at 301.") },
                showText: pv("301 has 3 big squares. 3 hundreds."),
                praise: pv("Yes! 3 hundreds."),
                look: LOOK.hundreds,
              },
              {
                prompt: "Is Mia right?",
                answer: "no",
                options: [
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ],
                picture: (m) => (m === "show" ? <ShowPlay frames={compareFrames(299, 301, "299 has two nines. It is still less.")} from={AT.hundreds} /> : rowsPic(299, 301, "h")(m)),
                nudge: pv("3 hundreds are more than 2 hundreds."),
                why: { yes: pv("Look at the hundreds first. 301 has more hundreds.") },
                showText: "299 has two nines. It is still less.",
                praise: "Good! Mia made a mistake. 299 is less than 301.",
                look: LOOK.trap,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={
              <>
                Compare <Digits n={456} /> and <Digits n={465} />. {pv("The hundreds are the same. Count the sticks next to 456. How many tens?")}
              </>
            }
            answer={5}
            tone="a"
            picture={rowsPic(456, 465, "t")}
            nudge={pv("A stick is 1 ten. Count the sticks.")}
            why={{ 6: pv("In 456, the 6 is in the ones place. Count the sticks."), 4: pv("The 4 is in the hundreds place. Count the sticks.") }}
            showText={pv("456 has 5 sticks. 5 tens.")}
            praise={pv("Yes! 5 tens.")}
            look={LOOK.tensCount}
            then={[
              {
                prompt: pv("Count the sticks next to 465. How many tens?"),
                answer: 6,
                tone: "a",
                picture: rowsPic(456, 465, "t"),
                nudge: pv("A stick is 1 ten. Count the sticks."),
                why: { 5: pv("In 465, the 5 is in the ones place. Count the sticks.") },
                showText: pv("465 has 6 sticks. 6 tens."),
                praise: pv("Yes! 6 tens."),
                look: LOOK.tensCount,
              },
              {
                prompt: (
                  <>
                    <Digits n={456} /> ☐ <Digits n={465} />
                  </>
                ),
                answer: "<",
                options: SIGN_OPTIONS,
                picture: (m) => (m === "show" ? <ShowPlay frames={compareFrames(456, 465)} from={AT.tens} /> : rowsPic(456, 465, "t")(m)),
                nudge: pv("5 tens are less than 6 tens. The open side faces the greater number."),
                why: { ">": pv("456 has more ones, but look at the tens first."), "=": "They are not the same." },
                showText: pv("5 tens. 6 tens. 456 is less than 465."),
                praise: "Yes! 456 is less than 465.",
                look: LOOK.tensSign,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt='Write "four hundred twenty-one" as a number.'
            answer={421}
            tone="c"
            picture={(m) => (m === "done" || m === "show" ? <TwoRows a={421} b={412} /> : <ReadAloud as="p" style={{ fontSize: 24, fontWeight: 900, margin: 0 }}><WordsColored n={421} /></ReadAloud>)}
            nudge={pv("Four hundred is 4 hundreds. Twenty is 2 tens. One is 1 one.")}
            why={{ 412: pv("Twenty is 2 tens. Write the tens before the ones."), 40021: "Write 1 digit for each place." }}
            showText={pv("4 hundreds, 2 tens, 1 one. 421.")}
            praise={
              <>
                Yes! <WordsColored n={421} /> is <Digits n={421} />.
              </>
            }
            look={LOOK.words}
            then={[
              {
                prompt: (
                  <>
                    <Digits n={421} /> ☐ <Digits n={412} />
                  </>
                ),
                answer: ">",
                options: SIGN_OPTIONS,
                picture: (m) => (m === "show" ? <ShowPlay frames={compareFrames(421, 412, undefined, false, "The open side faces 421.")} from={AT.tens} /> : <TwoRows a={421} b={412} ring={m === "wrong" ? "t" : undefined} />),
                nudge: pv("The hundreds are the same. Look at the tens."),
                why: { "<": pv("412 has more ones, but look at the tens first."), "=": "They are not the same." },
                // Round 2 (E2-27): the praise stays on screen and is read, so it must not say "Read it"'s answer.
                showText: pv("2 tens. 1 ten. 421 has more tens. The open side faces 421."),
                praise: "Yes! The open side faces 421.",
                look: LOOK.tens,
              },
              {
                prompt: (
                  <>
                    Read it: <Digits n={421} /> is ___ <Digits n={412} />.
                  </>
                ),
                answer: "greater",
                options: [
                  { id: "greater", label: "greater than" },
                  { id: "less", label: "less than" },
                ],
                picture: (m) => (m === "show" ? <ShowPlay frames={exSigns} /> : <ReadAloud as="p" style={{ fontSize: 34, fontWeight: 900, margin: 0 }}>421 <QC><span data-tts-say="this sign">&gt;</span></QC> 412</ReadAloud>),
                nudge: "Read from left to right. The open side faces 421.",
                why: { less: "The open side faces 421. 421 is the greater number." },
                showText: "421 is greater than 412.",
                praise: "Yes! 421 is greater than 412.",
                look: LOOK.signsRead,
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
 * Moving pictures (approved mockup): 512 & 498 beside 347 & 372; a tab for which way the sign points.
 * Step by step since 2026-12-04 (StepCarousel): every step stays listed with its work line; one
 * example plays at a time; a Check's "Look here" jumps to the step it names.
 */
function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Hundreds first, then tens"
      examples={[
        {
          id: "512",
          label: "512 and 498",
          spot: LOOK.hundreds.target,
          lookFrom: AT.hundreds,
          // Round 2 (E2-35) / step round 1 (SE1-02): "Greater means bigger." right where *greater* is first said (the hundreds step).
          frames: ex512,
          moreSpots: [{ spot: LOOK.trap.target, lookFrom: AT.trap }],
        },
        {
          id: "347",
          label: "347 and 372",
          spot: LOOK.tens.target,
          // Step round 1: Q4's "421 ☐ 412" lands on "Look at the tens." (steps 1-3, the same hundreds, stay listed above it).
          lookFrom: AT.tens,
          frames: ex347,
          moreSpots: [
            { spot: LOOK.tensCount.target, lookFrom: AT.tens },
            { spot: LOOK.tensSign.target, lookFrom: AT.sign },
          ],
        },
        {
          id: "signs",
          label: "Which way it points",
          spot: LOOK.signs.target,
          lookFrom: AT.faces,
          frames: exSigns,
          moreSpots: [{ spot: LOOK.signsRead.target, lookFrom: AT.read }],
        },
      ]}
    />
  );
}

function NumberSteppers({ label, h, t, o, set }: { label: string; h: number; t: number; o: number; set: (h: number, t: number, o: number) => void }) {
  return (
    <div className="control-row" data-readaloud-part style={{ alignItems: "center" }}>
      <span style={{ fontWeight: 800, minWidth: 72 }}>{label}</span>
      <Stepper label={<T3 tone="h">Hundreds</T3>} value={h} min={1} max={9} onChange={(v) => set(v, t, o)} tone={TONE_H} />
      <Stepper label="Tens" value={t} min={0} max={9} onChange={(v) => set(h, v, o)} tone="a" />
      <Stepper label="Ones" value={o} min={0} max={9} onChange={(v) => set(h, t, v)} tone="b" />
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // 635 and 628: not Check or Explore numbers; hundreds the same, so the tens decide.
  const [A, setA] = useState({ h: 6, t: 3, o: 5 });
  const [B, setB] = useState({ h: 6, t: 2, o: 8 });
  const [tapped, setTapped] = useState<string | null>(null);
  const a = valueFromDigits(A.h, A.t, A.o);
  const b = valueFromDigits(B.h, B.t, B.o);
  const { symbol, decidingPlace } = compareNumbers(a, b);
  const look = decidingPlace === "hundreds" ? "Look at the hundreds first." : decidingPlace === "tens" ? "The hundreds are the same. Look at the tens." : decidingPlace === "ones" ? "The hundreds and tens are the same. Look at the ones." : "Every place is the same.";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <div {...lookHereSpot("u4-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
          Now you try. Make two numbers. Then tap a sign to put between them.
        </ReadAloud>
        <NumberSteppers label="First" {...A} set={(h, t, o) => (setA({ h, t, o }), setTapped(null))} />
        <NumberSteppers label="Second" {...B} set={(h, t, o) => (setB({ h, t, o }), setTapped(null))} />
        {!introActive && (
          <div>
            <button
              type="button"
              className="btn ghost"
              style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined}
              onClick={() => setShowCheck((v) => !v)}
            >
              Check for Understanding
            </button>
          </div>
        )}
        <TwoRows a={a} b={b} ring={tapped && tapped !== symbol ? (decidingPlace === "hundreds" ? "h" : decidingPlace === "tens" ? "t" : decidingPlace === "ones" ? "o" : undefined) : undefined} />
        {/* Round 2 (C2-24): the first number in words, for Check Q4's "Write … as a number". */}
        <div {...lookHereSpot(LOOK.words.target)}>
          <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }} data-look-here-key>
            We say <WordsColored n={a} />. We write <Digits n={a} />.
          </ReadAloud>
        </div>
        <div className="control-row" style={{ alignItems: "center" }}>
          <span style={{ fontSize: 28, fontWeight: 900 }}>
            <Digits n={a} />
          </span>
          {[">", "=", "<"].map((s) => (
            <button key={s} type="button" className={`choice${tapped === s ? " tried" : ""}`} style={{ fontSize: 28, minWidth: 64 }} onClick={() => setTapped(s)}>
              {SIGN_LABEL[s]}
            </button>
          ))}
          <span style={{ fontSize: 28, fontWeight: 900 }}>
            <Digits n={b} />
          </span>
        </div>
        {tapped && (
          <ReadAloud as="p" className={`feedback ${tapped === symbol ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
            {tapped === symbol ? (
              <>
                Yes! <Digits n={a} /> {SIGN_WORD[symbol]} <Digits n={b} />.
              </>
            ) : (
              <>Look again. {pv(look)}</>
            )}
          </ReadAloud>
        )}
      </div>
      {(introActive || showCheck) && <ComparingCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const COMPARE_BUCKETS = ["diffHundreds", "diffTens", "diffOnes", "equal", "formCompare", "claim"] as const;
export type CompareBucket = (typeof COMPARE_BUCKETS)[number];

const d19 = () => randInt(1, 9);
const d09 = () => randInt(0, 9);

/** Hundreds differ; the number with fewer hundreds gets the bigger tens and ones (398 vs 412: "big digits" trap). */
function pairDiffHundreds(): [number, number] {
  const hi = randInt(2, 9);
  const lo = randInt(1, hi - 1);
  const small = valueFromDigits(lo, randInt(6, 9), randInt(5, 9));
  const big = valueFromDigits(hi, randInt(0, 4), randInt(0, 4));
  return Math.random() < 0.5 ? [big, small] : [small, big];
}
/** Same hundreds, tens differ; the smaller tens gets the bigger ones. */
function pairDiffTens(): [number, number] {
  const h = d19();
  const t1 = randInt(0, 8);
  const t2 = randInt(t1 + 1, 9);
  const small = valueFromDigits(h, t1, randInt(5, 9));
  const big = valueFromDigits(h, t2, randInt(0, 4));
  return Math.random() < 0.5 ? [big, small] : [small, big];
}
/** Same hundreds and tens, ones differ. */
function pairDiffOnes(): [number, number] {
  const h = d19();
  const t = d09();
  const o1 = randInt(0, 8);
  const o2 = randInt(o1 + 1, 9);
  const p: [number, number] = [valueFromDigits(h, t, o1), valueFromDigits(h, t, o2)];
  return Math.random() < 0.5 ? p : [p[1], p[0]];
}

const placeKey = { hundreds: "h", tens: "t", ones: "o" } as const;

/**
 * "Count the sticks next to 456. How many tens?" (round 1, C1-01: count the
 * blocks, not "How many tens are in 456?"; round 2, E2-31: no spoken brackets).
 * C1-10: the number in the prompt is plain, so its colored digit can't be
 * matched to the colored place word.
 */
function placeCountStep(n: number, p: Part, sameNote?: string): NumberStep {
  const { h, t, o } = digitsOf(n);
  const k = p === "h" ? h : p === "t" ? t : o;
  const word = p === "h" ? "hundreds" : p === "t" ? "tens" : "ones";
  const piece = p === "h" ? "big squares" : p === "t" ? "sticks" : "cubes";
  const one = p === "h" ? "A big square is 1 hundred." : p === "t" ? "A stick is 1 ten." : "A cube is 1 one.";
  return {
    kind: "number",
    prompt: (
      <>
        {sameNote ? pv(sameNote) : null} {pv(`Count the ${piece} next to`)} {n}. {pv(`How many ${word}?`)}
      </>
    ),
    hint: pv(`${one} Count the ${piece}.`),
    showMe: pv(`${n} has ${p === "h" ? hundredsW(k) : p === "t" ? tensW(k) : onesW(k)}.`, { nums: { 0: p === "h" ? "h" : p === "t" ? "a" : "b" } }),
    explain: pv(`${p === "h" ? hundredsW(k) : p === "t" ? tensW(k) : onesW(k)}.`, { nums: { 0: p === "t" ? "a" : "b" } }),
    answer: k,
    tone: p === "h" ? TONE_H : p === "t" ? "a" : "b",
    diagnose: (v) => {
      if (p !== "h" && v === h && h !== k) return `The ${h} is in the hundreds place. Count the ${piece}.`;
      if (p !== "o" && v === o && o !== k) return `The ${o} is in the ones place. Count the ${piece}.`;
      if (p !== "t" && v === t && t !== k) return `The ${t} is in the tens place. Count the ${piece}.`;
      return null;
    },
  };
}

/** "456 ☐ 465": tap >, = or <. */
function signStep(a: number, b: number, why: string, aShown?: ReactNode): Step {
  const { symbol } = compareNumbers(a, b);
  return signChoice(
    {
      prompt: (
        <>
          {aShown ?? <Digits n={a} />} ☐ <Digits n={b} />
        </>
      ),
      hint: symbol === "=" ? "Are they the same number?" : pv(`${why} The open side faces the greater number.`),
      showMe: `${a} ${SIGN_WORD[symbol]} ${b}.`,
      explain: pv(`${why} ${a} ${SIGN_WORD[symbol]} ${b}.`),
    },
    symbol
  );
}

/** The two rows: help rings the place being asked (or the deciding place for the sign). */
function rowsVisual(a: number, b: number, asks: (Part | undefined)[], hideBUntil = -1, aLabel?: ReactNode) {
  return (done: number, help?: VisualHelp) => {
    const i = help?.step ?? done;
    const part = asks[Math.min(i, asks.length - 1)];
    const showing = !!help?.showMe && help.step === i;
    const hideB = done <= hideBUntil && !(showing && i === hideBUntil);
    return <TwoRows a={a} b={b} ring={(pointing(help, i) || showing) && part ? part : undefined} hideB={hideB} aLabel={aLabel} />;
  };
}

function placeProblem(bucket: "diffHundreds" | "diffTens" | "diffOnes"): Problem {
  const [a, b] = bucket === "diffHundreds" ? pairDiffHundreds() : bucket === "diffTens" ? pairDiffTens() : pairDiffOnes();
  const place = bucket === "diffHundreds" ? "hundreds" : bucket === "diffTens" ? "tens" : "ones";
  const p = placeKey[place];
  const same = bucket === "diffTens" ? "The hundreds are the same." : bucket === "diffOnes" ? "The hundreds and tens are the same." : undefined;
  const A = digitsOf(a);
  const B = digitsOf(b);
  const ka = A[p];
  const kb = B[p];
  const w = (k: number) => (p === "h" ? hundredsW(k) : p === "t" ? tensW(k) : onesW(k));
  const why = `${w(ka)}. ${w(kb)}.`;
  return {
    title: "Compare two numbers",
    bucket,
    story: (
      <>
        Compare <Digits n={a} /> and <Digits n={b} />.
      </>
    ),
    visual: rowsVisual(a, b, [p, p, p]),
    steps: [placeCountStep(a, p, same), placeCountStep(b, p), signStep(a, b, why)],
    wrapUp: (
      <>
        <Digits n={a} /> {SIGN_WORD[compareNumbers(a, b).symbol]} <Digits n={b} />.
      </>
    ),
  };
}

/** The second number in words or in parts; type it, then tap the sign. `equal` makes it the same number. */
function formProblem(bucket: "equal" | "formCompare"): Problem {
  // Round 1 (C1-08): formCompare uses a real pair, so the tens or ones can decide too.
  // The pair makers already put either number first, so either one is the one in words or parts.
  // Round 2 (C2-25): in `equal` the first number is in parts (never a hundred like 500, which would print
  // the answer) and the second in words, so no digits of the typed answer are on screen.
  let a = valueFromDigits(d19(), d09(), d09());
  while (bucket === "equal" && a % 100 === 0) a = valueFromDigits(d19(), d09(), d09());
  let b = a;
  if (bucket === "formCompare") [a, b] = pick([pairDiffHundreds, pairDiffTens, pairDiffOnes])();
  // A hundred like 500 in parts would print the answer ("Write 500 as a number."), so it is always in words.
  const asWords = bucket === "equal" || b % 100 === 0 || Math.random() < 0.5;
  const shown = asWords ? `"${numberWords(b)}"` : expandedForm(b);
  const { symbol, decidingPlace } = compareNumbers(a, b);
  const B = digitsOf(b);
  const why = decidingPlace === "equal" ? "Every place is the same." : decidingPlace === "hundreds" ? "Look at the hundreds first." : decidingPlace === "tens" ? "The hundreds are the same. Look at the tens." : "The hundreds and tens are the same. Look at the ones.";
  const aParts = bucket === "equal" ? <PartsColored n={a} /> : undefined;
  return {
    title: "Compare two numbers",
    bucket,
    story: (
      <>
        Compare {aParts ?? <Digits n={a} />} and {asWords ? <>&quot;{numberWords(b)}&quot;</> : pv(expandedForm(b), { nums: { [B.h * 100]: "h", [B.t * 10]: "a", [B.o]: "b" } })}.
      </>
    ),
    visual: rowsVisual(a, b, [undefined, decidingPlace === "equal" ? undefined : placeKey[decidingPlace]], 0, aParts),
    steps: [
      {
        kind: "number",
        prompt: <>Write {shown} as a number.</>,
        hint: pv(B.t === 0 ? "Write the hundreds. No tens, so write 0. Then the ones." : B.o === 0 ? "Write the hundreds, then the tens. No ones, so write 0." : "Write the hundreds, then the tens, then the ones.", { nums: { 0: B.t === 0 ? "a" : "b" } }),
        showMe: (
          <>
            <PartsColored n={b} /> = <Digits n={b} />.
          </>
        ),
        explain: (
          <>
            {shown} is <Digits n={b} />.
          </>
        ),
        answer: b,
        tone: "c",
        diagnose: (v) => (B.t === 0 && v === B.h * 10 + B.o ? "No tens. Write 0 in the tens place." : B.o === 0 && v === B.h * 10 + B.t ? "No ones. Write 0 in the ones place." : null),
      },
      signStep(a, b, why, aParts),
    ],
    wrapUp: (
      <>
        <Digits n={a} /> {SIGN_WORD[symbol]} <Digits n={b} />.
      </>
    ),
  };
}

const NAMES = ["Sam", "Mia", "Ben", "Ana", "Leo"] as const;

/** "Mia says 398 is greater than 412." Right half the time; a wrong claim uses the big-digits trap. */
function claimProblem(): Problem {
  const name = pick(NAMES);
  const [x, y] = pick([pairDiffHundreds, pairDiffTens])();
  const right = Math.random() < 0.5;
  const big = Math.max(x, y);
  const small = Math.min(x, y);
  const saysGreater = Math.random() < 0.5;
  // Claim "first is greater than second" (or "less than"); right or wrong as drawn.
  const [first, second] = saysGreater === right ? [big, small] : [small, big];
  const word = saysGreater ? "greater than" : "less than";
  const { decidingPlace } = compareNumbers(first, second);
  const p = decidingPlace === "hundreds" ? "h" : "t";
  const why = decidingPlace === "hundreds" ? "Look at the hundreds first." : "The hundreds are the same. Look at the tens.";
  const count = (n: number) => (p === "h" ? hundredsW(digitsOf(n).h) : tensW(digitsOf(n).t));
  const counts = `${first} has ${count(first)}. ${second} has ${count(second)}.`;
  return {
    title: "Is it right?",
    bucket: "claim",
    story: (
      <>
        {name} says <Digits n={first} /> is {word} <Digits n={second} />.
      </>
    ),
    visual: rowsVisual(first, second, [p, p, p, p]),
    // Round 1 (C1-03): count the deciding place in both numbers first (typed), then Yes/No, then the sign.
    steps: [
      placeCountStep(first, p, decidingPlace === "tens" ? "The hundreds are the same." : undefined),
      placeCountStep(second, p),
      choice(
        {
          prompt: `Is ${name} right?`,
          hint: pv(why),
          // Round 2 (E2-32): the place counts and the verdict only; the sign step after it says the comparison.
          showMe: pv(`${counts} ${right ? `${name} is right.` : `${name} made a mistake.`}`),
          explain: pv(`${right ? "Yes" : "No"}. ${counts}`),
        },
        right ? "Yes" : "No",
        [right ? "No" : "Yes"]
      ),
      signStep(first, second, why),
    ],
    wrapUp: (
      <>
        <Digits n={first} /> {SIGN_WORD[compareNumbers(first, second).symbol]} <Digits n={second} />.
      </>
    ),
  };
}

export function comparingProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as CompareBucket) ?? pick(COMPARE_BUCKETS);
  if (bucket === "equal" || bucket === "formCompare") return formProblem(bucket);
  if (bucket === "claim") return claimProblem();
  return placeProblem(bucket);
}

export const comparingNumbers: Unit = {
  id: "comparingNumbers",
  title: "Comparing Three-Digit Numbers",
  goal: "Which number is greater? Show it with a sign.",
  standard: "2.NBT.4",
  keyIdea: (
    <>
      <p>{pv("Look at the hundreds first. Same hundreds? Look at the tens. Then the ones.")}</p>
      <p>
        The open side of the sign faces the greater number: <Digits n={512} /> &gt; <Digits n={498} />. Greater means bigger. 498 has two nines. It is still less.
      </p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [{ label: "Compare Numbers", make: comparingProblem, buckets: [...COMPARE_BUCKETS], bucketNames: { diffHundreds: "The hundreds decide", diffTens: "The tens decide", diffOnes: "The ones decide", equal: "The same number", formCompare: "Compare two ways of writing", claim: "Is it right?" } }],
  requiredBuckets: [...COMPARE_BUCKETS],
  test: comparingNumbersTest,
};
