import { useMemo, useState } from "react";
import { useTtsState } from "../../../shared/tts/ttsContext";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { countAlongMs } from "../../../shared/anim/countPace";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { QA, QB, Stepper } from "../../../shared/engine/controls";
import { randInt, pick } from "../../../shared/lib/math";
import { choice, pointing, type NumberStep, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { Blocks3, PlaceValueChart, type Part } from "../diagrams";
import { MiniChart, PartsColored, buildFrames, tenTensFrames } from "../diagrams/MovingPictures";
import { Digits, QH, T3, TONE_H, hundredsW, isAre, onesW, pv, tensW, type PvTone } from "../diagrams/pvColors";
import { digitsOf, placeFrame, regroupBreakdown, valueFromDigits } from "../logic";
import { hundredsTensOnesTest } from "./HundredsTensOnesTest";

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// Rebuilt 2026-12-03 from the approved mockup (one question at a time, KCheck):
// 4 questions, every one with a typed step; "Look here" on the 2nd miss, the
// picture shows it on the 3rd. None of the numbers (461, 758, 607, 14 tens) is an
// Explore example (342, 304, 10 tens). Q2 was 735 until 2026-12-04 (Units 1-2 step player
// round 1, U12C1-02): its "3" shared a digit with 342 / 304, so the Look-here landed under
// "The 3 is worth 300.", the trap answer. 758 shares no digit with 342 or 304.

// The Watch plays step by step since 2026-12-04 (Mr. Lee: the old carousel moved both pictures at
// once). Every Check step's "Look here" jumps to the Watch step that teaches it, pauses there and
// reads it. Each line names the example and what to look at, and never repeats the words of the
// step it jumps to (that step is read right after it; MG5 Place Value step round 1, SE1-03 / SE1-05).

/** Watch steps (0-based, MovingPictures buildFrames): Build 342 and Build 304. */
const BUILD = { hundreds: 1, tens: 2, ones: 3, number: 4, worthH: 5, worthT: 6 } as const;
/** Watch steps (0-based, tenTensFrames): "10 tens.", the count by 10s, the push, "10 tens make 1 hundred.". */
const TENS = { count: 1, push: 2, make: 3 } as const;

const LOOK = {
  // Round 1 of the step player (U12E1-01 / U12C1-06): "How many …?" counts pieces, so the line names the pieces, not their worth.
  build: { target: "u1-build", label: "Explore: build 342, the hundreds", say: "Look here. 342 has 3 big squares." },
  buildT: { target: "u1-342-tens", label: "Explore: build 342, the tens", say: "Look here. 342 has 4 sticks." },
  buildO: { target: "u1-342-ones", label: "Explore: build 342, the ones", say: "Look here. 342 has 2 cubes." },
  buildN: { target: "u1-342-number", label: "Explore: build 342, the number", say: "Look here. In 342, write the hundreds, then the tens, then the ones." },
  zero: { target: "u1-zero", label: "Explore: build 304", say: "Look here. 304 has no sticks. Watch the tens place." },
  zeroN: { target: "u1-304-number", label: "Explore: build 304, the number", say: "Look here. In 304, the 0 is in the tens place." },
  tenTens: { target: "u1-tentens", label: "Explore: 10 tens make 100", say: "Look here. 10 sticks. Each stick is 10." },
  // Round 1 of the step player (U12E1-03): no "It takes … to …".
  tenTensPush: { target: "u1-tentens-push", label: "Explore: 10 tens make 100", say: "Look here. All 10 sticks move to make 1 hundred." },
  tenTensMake: { target: "u1-tentens-make", label: "Explore: 10 tens make 100", say: "Look here. 10 sticks become 1 big square." },
  // Round 2 (C2-21): straight to the worth steps of Build 342, not the counting first.
  worthT: { target: "u1-worth-t", label: "Explore: the 4 in 342 is worth 40", say: "Look here. In 342, the 4 is in the tens place." },
  worthH: { target: "u1-worth-h", label: "Explore: the 3 in 342 is worth 300", say: "Look here. In 342, the 3 is in the hundreds place." },
};

/** The blocks under a question: plain to start, the asked part ringed after a miss, counted on "show". */
const blocksPic =
  (h: number, t: number, o: number, part: Part | "all") =>
  (m: CheckMode) => (
    <Blocks3
      key={m}
      h={h}
      t={t}
      o={o}
      showEmpty={m !== "ask" && part !== "all"}
      ring={m === "wrong" && part !== "all" ? part : undefined}
      count={m === "show" ? { part, along: true } : m === "done" ? { part } : undefined}
    />
  );

/** 14 sticks: the row of 10 ringed (help), with "100" beside it once shown. */
const fourteenPic = (step: "make" | "hundreds" | "left") => (m: CheckMode) => {
  if (step === "left")
    return <Blocks3 key={m} h={0} t={14} o={0} ring="tenRows" rowValue violetTens={m === "ask" ? 0 : 10} count={m === "show" || m === "done" ? { part: "t" } : undefined} />;
  return (
    <Blocks3
      key={m}
      h={0}
      t={14}
      o={0}
      ring={m === "ask" && step === "make" ? undefined : "tenRows"}
      rowValue={m === "show" || m === "done" || step === "hundreds"}
      count={m === "show" && step === "make" ? { part: "t", along: true } : undefined}
    />
  );
};

function HundredsTensOnesCheck({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={pv("How many hundreds?")}
            answer={4}
            tone={TONE_H}
            picture={blocksPic(4, 6, 1, "h")}
            nudge={pv("A big square is 1 hundred. Count the big squares.")}
            why={{ 6: pv("Count the big squares, not the sticks."), 1: pv("Count the big squares, not the cubes."), 400: pv("400 is what they are worth. How many big squares?"), 10: pv("A big square is 10 tens. How many big squares?") }}
            showText={pv("Watch: 1, 2, 3, 4 big squares. 4 hundreds.")}
            praise={pv("Yes! 4 hundreds.")}
            look={LOOK.build}
            then={[
              {
                prompt: pv("How many tens?"),
                answer: 6,
                tone: "a",
                picture: blocksPic(4, 6, 1, "t"),
                nudge: pv("A stick is 1 ten. Count the sticks."),
                why: { 4: pv("Count the sticks, not the big squares."), 1: pv("Count the sticks, not the cubes."), 60: pv("60 is what they are worth. How many sticks?") },
                showText: pv("Watch: 1, 2, 3, 4, 5, 6 sticks. 6 tens."),
                praise: pv("Yes! 6 tens."),
                look: LOOK.buildT,
              },
              {
                prompt: pv("How many ones?"),
                answer: 1,
                tone: "b",
                picture: blocksPic(4, 6, 1, "o"),
                nudge: pv("A small cube is 1 one. Count the cubes."),
                why: { 6: pv("Count the cubes, not the sticks."), 4: pv("Count the cubes, not the big squares.") },
                showText: pv("Watch: 1 cube. 1 one."),
                praise: pv("Yes! 1 one."),
                look: LOOK.buildO,
              },
              {
                prompt: "What number is it?",
                answer: 461,
                tone: "c",
                picture: blocksPic(4, 6, 1, "all"),
                nudge: pv("Write the hundreds, then the tens, then the ones."),
                why: { 416: pv("The tens come before the ones."), 164: pv("Write the hundreds first."), 11: pv("Each big square is 100. Each stick is 10.") },
                showText: pv("Watch: 4 hundreds, 6 tens, 1 one. 461."),
                praise: pv("Yes! 4 hundreds, 6 tens and 1 one is 461."),
                look: LOOK.buildN,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={
              <>
                In <Digits n={758} />, what is the <T3 tone="a">5</T3> worth?
              </>
            }
            picture={(m) => <PlaceValueChart value={758} ringPlace={m === "wrong" ? "tens" : undefined} />}
            showPicture={
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ flex: "0 1 230px" }}>
                  <PlaceValueChart value={758} ringPlace="tens" showValues={["tens"]} />
                </div>
                <div style={{ flex: "0 1 120px" }}>
                  <Blocks3 h={0} t={5} o={0} count={{ part: "t", along: true }} />
                </div>
              </div>
            }
            options={[
              { id: "5", label: "5" },
              { id: "50", label: "50" },
              { id: "500", label: "500" },
            ]}
            answer="50"
            why={{ "5": pv("The 5 is in the tens place. Each ten is 10.", { nums: { 5: "a", 50: "a" } }), "500": pv("The 5 is not in the hundreds place. Look at its place.", { nums: { 5: "a", 50: "a" } }) }}
            showText={pv("The 5 is in the tens place. 5 tens are 50.", { nums: { 5: "a", 50: "a" } })}
            praise={pv("Yes! 5 tens are 50.", { nums: { 50: "a" } })}
            look={LOOK.worthT}
            then={[
              {
                prompt: (
                  <>
                    What is the <T3 tone="h">7</T3> worth?
                  </>
                ),
                answer: 700,
                tone: TONE_H,
                picture: (m) => <PlaceValueChart value={758} ringPlace={m === "wrong" || m === "show" ? "hundreds" : undefined} showValues={m === "show" || m === "done" ? ["hundreds", "tens"] : ["tens"]} />,
                nudge: pv("Look at the 7. It is in the hundreds place.", { nums: { 7: "h" } }),
                why: { 7: pv("The 7 is in the hundreds place. Each hundred is 100.", { nums: { 7: "h" } }), 70: pv("The 7 is not in the tens place. Look at its place.", { nums: { 7: "h" } }) },
                showText: pv("7 hundreds are 700.", { nums: { 7: "h", 700: "h" } }),
                praise: (
                  <>
                    Yes! <Digits n={758} /> = <PartsColored n={758} />.
                  </>
                ),
                look: LOOK.worthH,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={pv("How many tens?")}
            answer={0}
            tone="a"
            picture={blocksPic(6, 0, 7, "t")}
            nudge={pv("A stick is 1 ten. Look for sticks.")}
            why={{ 7: pv("Those are cubes. Look for sticks."), 6: pv("Those are big squares. Look for sticks.") }}
            showText={pv("There are no sticks. That is 0 tens.", { nums: { 0: "a" } })}
            praise={pv("Yes! No sticks. 0 tens.", { nums: { 0: "a" } })}
            look={LOOK.zero}
            then={[
              {
                prompt: "What number is it?",
                answer: 607,
                tone: "c",
                picture: (m) => <Blocks3 key={m} h={6} t={0} o={7} showEmpty count={m === "show" ? { part: "all", along: true } : m === "done" ? { part: "all" } : undefined} />,
                nudge: pv("Write the hundreds, then 0 tens, then the ones."),
                why: { 67: pv("No tens. Write 0 in the tens place."), 670: pv("The cubes are ones. Write them last."), 13: pv("Each big square is 100.") },
                showText: pv("6 hundreds, 0 tens, 7 ones. 607.", { nums: { 0: "a" } }),
                praise: pv("Yes! 607. The 0 shows there are no tens.", { nums: { 0: "a" } }),
                look: LOOK.zeroN,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={pv("What number do 10 tens make?")}
            answer={100}
            tone={TONE_H}
            picture={fourteenPic("make")}
            nudge={pv("Count the top row of sticks by tens: 10, 20, 30.")}
            why={{ 10: pv("That is how many tens. What number do they make?"), 1: pv("10 tens make 1 big square. What number is that?") }}
            showText={pv("10 sticks in the top row. 10 tens make 100.", { nums: { 100: "h" } })}
            praise={pv("Yes! 10 tens make 100.", { nums: { 100: "h" } })}
            look={LOOK.tenTens}
            then={[
              {
                prompt: pv("14 tens. How many hundreds can you make?"),
                answer: 1,
                tone: TONE_H,
                picture: fourteenPic("hundreds"),
                nudge: pv("10 tens make 1 hundred. Find the rows of 10 sticks."),
                why: { 14: pv("10 tens make 1 hundred. Find the rows of 10 sticks."), 10: pv("10 tens make 1 hundred. How many rows of 10?"), 4: pv("Look at the full row of 10 sticks.") },
                showText: pv("1 row of 10 sticks. 1 hundred."),
                praise: pv("Yes! 1 hundred."),
                look: LOOK.tenTensMake,
              },
              {
                prompt: pv("10 tens made the hundred. How many tens are left?"),
                answer: 4,
                tone: "a",
                picture: fourteenPic("left"),
                nudge: pv("Count the sticks that are not in the row of 10."),
                why: { 14: pv("10 of the tens made the hundred. Count the rest."), 10: pv("Count the sticks that are not in the row of 10.") },
                showText: pv("14 tens. 10 made the hundred. 4 tens are left."),
                praise: pv("Yes! 4 tens are left."),
                look: LOOK.tenTensPush,
              },
              {
                prompt: "What number is it?",
                answer: 140,
                tone: "c",
                picture: (m) => <Blocks3 key={m} h={1} t={4} o={0} showEmpty count={m === "show" ? { part: "all", along: true } : m === "done" ? { part: "all" } : undefined} />,
                nudge: pv("1 hundred and 4 tens. Then 0 ones."),
                why: { 14: pv("14 tens are more than 100."), 104: pv("The 4 tens go in the tens place. Then 0 ones."), 41: pv("Write the hundreds first.") },
                showText: pv("1 hundred, 4 tens, 0 ones. 140.", { nums: { 0: "b" } }),
                praise: pv("Yes! 14 tens are 140."),
                look: LOOK.buildN,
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
 * Moving pictures (approved mockup): Build 342 beside Build 304; a tab for 10 tens → 1 hundred.
 * Step by step since 2026-12-04 (StepCarousel): each place is one step whose blocks come in as the
 * voice counts them; the place chart under the picture fills place by place. One example plays at
 * a time; a Check's "Look here" jumps to the step it names.
 */
function Watch() {
  // Built when the Watch opens (not at load), so the count inside a step follows the read-aloud speed;
  // rebuilt when the student changes the speed (round 1 of the step player, U12C1-10).
  const speed = useTtsState().speed;
  const ex = useMemo(() => ({ b342: buildFrames(3, 4, 2), b304: buildFrames(3, 0, 4), tens: tenTensFrames(), speed }), [speed]);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="342 and 304"
      examples={[
        {
          id: "342",
          label: "Build 342",
          frames: ex.b342,
          showLine: true,
          spot: LOOK.build.target,
          lookFrom: BUILD.hundreds,
          moreSpots: [
            { spot: LOOK.buildT.target, lookFrom: BUILD.tens },
            { spot: LOOK.buildO.target, lookFrom: BUILD.ones },
            { spot: LOOK.buildN.target, lookFrom: BUILD.number },
            { spot: LOOK.worthH.target, lookFrom: BUILD.worthH },
            { spot: LOOK.worthT.target, lookFrom: BUILD.worthT },
          ],
        },
        {
          id: "304",
          label: "Build 304",
          frames: ex.b304,
          showLine: true,
          spot: LOOK.zero.target,
          lookFrom: BUILD.tens,
          moreSpots: [{ spot: LOOK.zeroN.target, lookFrom: BUILD.number }],
        },
        {
          id: "tentens",
          label: "10 tens make 100",
          frames: ex.tens,
          spot: LOOK.tenTens.target,
          lookFrom: TENS.count,
          moreSpots: [
            { spot: LOOK.tenTensPush.target, lookFrom: TENS.push },
            { spot: LOOK.tenTensMake.target, lookFrom: TENS.make },
          ],
        },
      ]}
    />
  );
}

/** "The digit 4 is in the tens place. It is worth 40." (a 0: "The digit 0 is in the tens place. There are no tens."). */
function WorthLine({ h, t, o, part }: { h: number; t: number; o: number; part: Part }) {
  const d = part === "h" ? h : part === "t" ? t : o;
  const tone = partTone[part];
  const worth = d * (part === "h" ? 100 : part === "t" ? 10 : 1);
  return (
    <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
      The digit <T3 tone={tone}>{d}</T3> is in {pv(`the ${placeOf[part]} place.`)}{" "}
      {d === 0 ? (
        pv(`There are no ${placeOf[part]}.`)
      ) : (
        <>
          It is worth <T3 tone={tone}>{worth}</T3>.
        </>
      )}
    </ReadAloud>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // 215: not a Check or Explore number.
  const [h, setH] = useState(2);
  const [t, setT] = useState(1);
  const [o, setO] = useState(5);
  // Round 2 (C2-26): one worth line, for the digit the student changed last (tens to start).
  const [last, setLast] = useState<Part>("t");
  const n = valueFromDigits(h, t, o);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <div {...lookHereSpot("u1-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
          Now you try. Build a number.
        </ReadAloud>
        {/* Round 2 (C2-26): the block key moved above the steppers, so only 3 lines sit under the picture. */}
        <ReadAloud as="p" className="muted small" style={{ margin: 0 }}>
          {pv("A big square is 1 hundred. A stick is 1 ten. A cube is 1 one.")}
        </ReadAloud>
        <div className="control-row" data-readaloud-part>
          <Stepper label={<T3 tone="h">Hundreds</T3>} value={h} min={1} max={9} onChange={(v) => (setH(v), setLast("h"))} tone={TONE_H} />
          <Stepper label="Tens" value={t} min={0} max={9} onChange={(v) => (setT(v), setLast("t"))} tone="a" />
          <Stepper label="Ones" value={o} min={0} max={9} onChange={(v) => (setO(v), setLast("o"))} tone="b" />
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
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 300px", minWidth: 0 }}>
            <Blocks3 h={h} t={t} o={o} showEmpty />
          </div>
          <MiniChart h={h} t={t} o={o} />
        </div>
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 20, margin: 0 }}>
          <Digits n={n} /> is {pv(`${hundredsW(h)}, ${tensW(t)} and ${onesW(o)}.`)}
        </ReadAloud>
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 20, margin: 0 }}>
          <Digits n={n} /> = <PartsColored n={n} />
        </ReadAloud>
        {/* Round 1 (E1-23, E1-04) + round 2 (C2-26, E2-33): "digit" and "worth" for the digit just changed, with its place named. */}
        <WorthLine h={h} t={t} o={o} part={last} />
      </div>
      {(introActive || showCheck) && <HundredsTensOnesCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const HTO_BUCKETS = ["plain", "zeroTens", "zeroOnes", "multipleOf100", "digitWorth", "regroup"] as const;
export type HtoBucket = (typeof HTO_BUCKETS)[number];

const nonzero = () => randInt(1, 9);
const countList = (n: number) => Array.from({ length: n }, (_, k) => k + 1).join(", ");

/** What each counting step asks about ("all" = the whole number). */
type Ask = Part | "all";

/**
 * The blocks: plain before help (no numbers, a label can be the answer). A
 * wrong try or the hint rings the part the step asks about (a 0 part gets its
 * dashed empty spot); Show me counts it, about 1 second per piece.
 */
const blocksVisual = (h: number, t: number, o: number, asks: Ask[]) => (done: number, help?: VisualHelp) => {
  const i = help?.step ?? done;
  const ask = asks[Math.min(i, asks.length - 1)];
  const showing = !!help?.showMe && help.step === i;
  const point = pointing(help, i) && !showing;
  return (
    <Blocks3
      key={showing ? `show${i}` : `p${i}`}
      h={h}
      t={t}
      o={o}
      showEmpty={(point || showing) && ask !== "all"}
      ring={point && ask !== "all" ? ask : undefined}
      count={showing ? { part: ask, along: true } : undefined}
    />
  );
};

const pieces = { h: "big squares", t: "sticks", o: "cubes" } as const;
const placeOf = { h: "hundreds", t: "tens", o: "ones" } as const;
const partTone: Record<Part, PvTone> = { h: "h", t: "a", o: "b" };
const partW = (p: Part, k: number) => (p === "h" ? hundredsW(k) : p === "t" ? tensW(k) : onesW(k));

/** "How many tens?" for part `p` with `k` pieces (0 allowed: "Are there any sticks?"). */
function countStep(p: Part, k: number): NumberStep {
  const unit = p === "h" ? 100 : p === "t" ? 10 : 1;
  const one = p === "h" ? "A big square is 1 hundred." : p === "t" ? "A stick is 1 ten." : "A cube is 1 one.";
  return {
    kind: "number",
    prompt: pv(`How many ${placeOf[p]}?`),
    hint: pv(k === 0 ? `${one} Are there any ${pieces[p]}?` : `${one} Count the ${pieces[p]}.`),
    showMe: pv(k === 0 ? `There are no ${pieces[p]}. That is 0 ${placeOf[p]}.` : `Count the ${pieces[p]}: ${countList(k)}. That is ${partW(p, k)}.`, { nums: { 0: partTone[p] } }),
    showMeHoldMs: countAlongMs(Math.max(1, k)),
    explain: pv(`${partW(p, k)}.`, { nums: { 0: partTone[p] } }),
    answer: k,
    tone: p === "h" ? TONE_H : p === "t" ? "a" : "b",
    diagnose: (v) => (k > 0 && v === k * unit && unit > 1 ? `${v} is what they are worth. How many ${pieces[p]}?` : null),
  };
}

/** "What number is it?" with the common mistakes named. */
function numberStep(h: number, t: number, o: number): NumberStep {
  const n = valueFromDigits(h, t, o);
  return {
    kind: "number",
    prompt: "What number is it?",
    hint: pv(t === 0 ? "Write the hundreds, then 0 tens, then the ones." : o === 0 ? "Write the hundreds, then the tens, then 0 ones." : "Write the hundreds, then the tens, then the ones.", { nums: { 0: t === 0 ? "a" : "b" } }),
    showMe: pv(`${hundredsW(h)}, ${tensW(t)}, ${onesW(o)}. ${n}.`, { nums: { 0: "plain" } }),
    showMeHoldMs: countAlongMs(h + t + o),
    explain: (
      <>
        <Digits n={n} /> is {pv(`${hundredsW(h)}, ${tensW(t)} and ${onesW(o)}.`)}
      </>
    ),
    answer: n,
    tone: "c",
    diagnose: (v) => {
      if (t === 0 && o > 0 && v === h * 10 + o) return "No tens. Write 0 in the tens place.";
      if (o === 0 && t > 0 && v === h * 10 + t) return "No ones. Write 0 in the ones place.";
      if (t !== o && v === valueFromDigits(h, o, t)) return "The tens come before the ones.";
      if (v === h + t + o) return "Each big square is 100. Each stick is 10.";
      return null;
    },
  };
}

/**
 * Round 2 (C2-22): the place frame the Tests use, "607 = 6 hundreds, ☐ tens
 * and 7 ones." (logic.ts placeFrame), as a Practice step.
 */
function frameStep(n: number, blank: Part): NumberStep {
  const { h, t, o } = digitsOf(n);
  const k = blank === "h" ? h : blank === "t" ? t : o;
  const place = placeOf[blank];
  const tone = partTone[blank];
  const rest = placeFrame(n, blank).slice(`${n} = `.length);
  return {
    kind: "number",
    prompt: (
      <>
        <Digits n={n} /> = {pv(rest)}
      </>
    ),
    hint: pv(`Look at the ${place} place.`),
    showMe: pv(`The ${place} place has a ${k}. ${partW(blank, k)}.`, { nums: { [k]: tone } }),
    showMeHoldMs: countAlongMs(Math.max(1, k)),
    // Only this place: the frame problem's next step asks a digit's worth, so the whole number in parts would give it away.
    explain: pv(`${partW(blank, k)}.`, { nums: { 0: tone } }),
    answer: k,
    tone: blank === "h" ? TONE_H : blank === "t" ? "a" : "b",
    diagnose: (v) => {
      const unit = blank === "h" ? 100 : blank === "t" ? 10 : 1;
      // Round 3 (E3-44): name the place; there is no picture for "they" to point at.
      if (k > 0 && unit > 1 && v === k * unit) return `${v} is what the ${place} are worth. How many ${place}?`;
      if (blank !== "h" && v === h && h !== k) return `${h} is in the hundreds place. Look at the ${place} place.`;
      if (blank !== "t" && v === t && t !== k) return `${t} is in the tens place. Look at the ${place} place.`;
      if (blank !== "o" && v === o && o !== k) return `${o} is in the ones place. Look at the ${place} place.`;
      return null;
    },
  };
}

// Round 3 (C3-01): the blocks version no longer ends with the place frame (its
// answer was on the line above, and it repeated step 1); frameProblem practices it.
function blocksProblem(bucket: HtoBucket, h: number, t: number, o: number, asks: Part[]): Problem {
  const n = valueFromDigits(h, t, o);
  const steps: Step[] = [...asks.map((p) => countStep(p, p === "h" ? h : p === "t" ? t : o)), numberStep(h, t, o)];
  return {
    title: "Hundreds, tens and ones",
    bucket,
    story: pv("Count the big squares, sticks and cubes."),
    visual: blocksVisual(h, t, o, [...asks, "all"]),
    steps,
    wrapUp: (
      <>
        <Digits n={n} /> = <PartsColored n={n} />.
      </>
    ),
  };
}

/** "In 342, what is the 4 worth?" (tap), then the other digit (typed). Digits all different, none 0. */
function digitWorthProblem(): Problem {
  let h: number, t: number, o: number;
  do {
    h = nonzero();
    t = nonzero();
    o = nonzero();
  } while (h === t || t === o || h === o);
  const n = valueFromDigits(h, t, o);
  const first: "h" | "t" = pick(["h", "t"] as const);
  const second: "h" | "t" = first === "h" ? "t" : "h";
  const digit = (p: "h" | "t") => (p === "h" ? h : t);
  const worth = (p: "h" | "t") => digit(p) * (p === "h" ? 100 : 10);
  const place = { h: "hundreds", t: "tens" } as const;
  const placeName = (p: "h" | "t") => pv(`the ${place[p]} place`);
  const ask = (p: "h" | "t") => (
    <>
      In <Digits n={n} />, what is the <T3 tone={partTone[p]}>{digit(p)}</T3> worth?
    </>
  );
  return {
    title: "What is the digit worth?",
    bucket: "digitWorth",
    story: (
      <>
        Look at <Digits n={n} />.
      </>
    ),
    visual: (done, help) => {
      const i = help?.step ?? done;
      const p = i === 0 ? first : second;
      const showing = !!help?.showMe && help.step === i;
      const shown: ("hundreds" | "tens")[] = [];
      if (done > 0 || (showing && i === 0)) shown.push(place[first]);
      if (done > 1 || (showing && i === 1)) shown.push(place[second]);
      return <PlaceValueChart value={n} ringPlace={pointing(help, i) && i < 2 ? place[p] : undefined} showValues={shown} />;
    },
    steps: [
      choice(
        {
          prompt: ask(first),
          hint: (
            <>
              Find the {digit(first)}. It is in {placeName(first)}.
            </>
          ),
          showMe: pv(first === "h" ? `${hundredsW(h)} ${isAre(h)} ${h * 100}.` : `${tensW(t)} ${isAre(t)} ${t * 10}.`, { nums: { [worth(first)]: partTone[first] } }),
          explain: pv(`The ${digit(first)} is in the ${place[first]} place.`, { nums: { [worth(first)]: partTone[first] } }),
        },
        String(worth(first)),
        // The digit alone (face value), or the wrong place.
        first === "h" ? [String(h), String(h * 10)] : [String(t), String(t * 100)]
      ),
      {
        kind: "number",
        prompt: ask(second),
        hint: (
          <>
            Find the {digit(second)}. It is in {placeName(second)}.
          </>
        ),
        showMe: pv(second === "h" ? `${hundredsW(h)} ${isAre(h)} ${h * 100}.` : `${tensW(t)} ${isAre(t)} ${t * 10}.`, { nums: { [worth(second)]: partTone[second] } }),
        explain: (
          <>
            <Digits n={n} /> = <PartsColored n={n} />.
          </>
        ),
        answer: worth(second),
        tone: second === "h" ? TONE_H : "a",
        diagnose: (v) => (v === digit(second) ? `Look at its place. The ${digit(second)} is in the ${place[second]} place.` : null),
      },
    ],
    wrapUp: (
      <>
        <Digits n={n} /> = <PartsColored n={n} />.
      </>
    ),
  };
}

/** "17 tens": how many hundreds, how many tens left, what number. */
function regroupProblem(): Problem {
  const T = randInt(11, 29);
  const { hundreds: H, leftoverTens: L, value } = regroupBreakdown(T);
  return {
    title: "Tens make hundreds",
    bucket: "regroup",
    story: pv(`Here are ${T} tens.`),
    visual: (done, help) => {
      const i = help?.step ?? done;
      const showing = !!help?.showMe && help.step === i;
      const point = pointing(help, i);
      if (i >= 2 || done >= 2) {
        const sh = !!help?.showMe && help.step === 2;
        return <Blocks3 key={sh ? "s2" : "p2"} h={H} t={L} o={0} showEmpty={point || sh} count={sh ? { part: "all", along: true } : undefined} />;
      }
      if (i === 1)
        return <Blocks3 key={showing ? "s1" : "p1"} h={0} t={T} o={0} ring="tenRows" rowValue violetTens={point || showing ? H * 10 : 0} />;
      return <Blocks3 key={showing ? "s0" : "p0"} h={0} t={T} o={0} ring={point || showing ? "tenRows" : undefined} rowValue={showing} />;
    },
    steps: [
      {
        kind: "number",
        prompt: pv(`${T} tens. How many hundreds can you make?`),
        hint: pv("10 tens make 1 hundred. Look at the rows of 10 sticks."),
        showMe: pv(`${H} row${H === 1 ? "" : "s"} of 10 sticks. ${hundredsW(H)}.`),
        explain: pv(L === 0 ? `10 tens make 1 hundred. ${T} tens make ${hundredsW(H)}.` : `10 tens make 1 hundred. ${T} tens make ${hundredsW(H)} and some more.`),
        answer: H,
        tone: TONE_H,
        diagnose: (v) => (v === T ? "You counted the sticks. 10 tens make 1 hundred." : v === H * 10 ? "10 tens make 1 hundred. How many rows of 10?" : null),
      },
      {
        kind: "number",
        prompt: pv(`${H * 10} tens made ${H === 1 ? "the hundred" : "the hundreds"}. How many tens are left?`),
        hint: pv("Count the sticks that are not in a row of 10."),
        showMe: pv(L === 0 ? `Every stick is in a row of 10. 0 tens are left.` : `${T} tens. ${H * 10} made ${H === 1 ? "the hundred" : "the hundreds"}. ${tensW(L)} ${isAre(L)} left.`, { nums: { 0: "a" } }),
        explain: pv(`${tensW(L)} ${L === 1 ? "is" : "are"} left.`, { nums: { 0: "a" } }),
        answer: L,
        tone: "a",
        diagnose: (v) => (v === T ? `${H * 10} of the tens made ${H === 1 ? "the hundred" : "the hundreds"}. Count the rest.` : null),
      },
      {
        kind: "number",
        prompt: "What number is it?",
        hint: pv(L === 0 ? `${hundredsW(H)}, 0 tens and 0 ones.` : `${hundredsW(H)} and ${tensW(L)}. Then 0 ones.`, { nums: { 0: "plain" } }),
        showMe: pv(`${hundredsW(H)}, ${tensW(L)}, 0 ones. ${value}.`, { nums: { 0: "plain" } }),
        explain: pv(`${T} tens = ${value}.`),
        answer: value,
        tone: "c",
        diagnose: (v) => (v === T ? `You counted the sticks. ${T} tens are more than 100.` : v === H * 100 + L && L > 0 ? "The tens go in the tens place. Then 0 ones." : null),
      },
    ],
    wrapUp: pv(`${T} tens = ${hundredsW(H)} and ${tensW(L)} = ${value}.`),
  };
}

/**
 * Round 2 (C2-22) + round 3 (C3-02, E3-40): the place frame with no picture, as
 * in the Tests. One frame per problem, on the zero place (a second frame of the
 * same number would print its answer), then "What is the 6 worth?" (typed) for
 * the hundreds or tens digit. A miss (or the hint) brings in the picture with
 * that place ringed; Show me counts it / shows its worth.
 */
function frameProblem(bucket: HtoBucket, h: number, t: number, o: number, zero: Part, worthOf: "h" | "t"): Problem {
  const n = valueFromDigits(h, t, o);
  const d = worthOf === "h" ? h : t;
  const unit = worthOf === "h" ? 100 : 10;
  const place = placeOf[worthOf];
  const other = worthOf === "h" ? "tens" : "hundreds";
  const otherUnit = worthOf === "h" ? 10 : 100;
  const showWorth = pv(`${partW(worthOf, d)} ${isAre(d)} ${d * unit}.`, { nums: { [d * unit]: partTone[worthOf] } });
  const worthStep: NumberStep = {
    kind: "number",
    prompt: (
      <>
        In <Digits n={n} />, what is the <T3 tone={partTone[worthOf]}>{d}</T3> worth?
      </>
    ),
    hint: (
      <>
        Find the {d}. It is in {pv(`the ${place} place.`)}
      </>
    ),
    showMe: showWorth,
    explain: showWorth,
    answer: d * unit,
    tone: worthOf === "h" ? TONE_H : "a",
    diagnose: (v) =>
      v === d
        ? `The ${d} is in the ${place} place. Each ${worthOf === "h" ? "hundred" : "ten"} is ${unit}.`
        : v === d * otherUnit
          ? `The ${d} is not in the ${other} place. Look at its place.`
          : null,
  };
  return {
    title: "Hundreds, tens and ones",
    bucket,
    story: (
      <>
        Look at <Digits n={n} />.
      </>
    ),
    visual: (done, help) => {
      const i = help?.step ?? done;
      const showing = !!help?.showMe && help.step === i;
      const point = pointing(help, i) && !showing;
      if (!point && !showing) return null;
      if (i >= 1) return <PlaceValueChart value={n} ringPlace={place} showValues={showing ? [place] : false} />;
      return <Blocks3 key={showing ? "show0" : "p0"} h={h} t={t} o={o} showEmpty ring={point ? zero : undefined} count={showing ? { part: zero, along: true } : undefined} />;
    },
    steps: [frameStep(n, zero), worthStep],
    wrapUp: (
      <>
        <Digits n={n} /> = <PartsColored n={n} />.
      </>
    ),
  };
}

export function hundredsTensOnesProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as HtoBucket) ?? pick(HTO_BUCKETS);
  if (bucket === "digitWorth") return digitWorthProblem();
  if (bucket === "regroup") return regroupProblem();
  if (bucket === "multipleOf100") return blocksProblem(bucket, nonzero(), 0, 0, ["h", "t"]);
  // Round 2 (C2-22): half the time the zero buckets are the place frame with no picture; else the blocks.
  // Round 3 (C3-02): the frame version asks a digit's worth next, so its two digits differ ("In 606, the 6" is unclear).
  if (bucket === "zeroTens") {
    const [h, o] = [nonzero(), nonzero()];
    if (Math.random() < 0.5) return blocksProblem(bucket, h, 0, o, ["t", "o"]);
    let o2 = nonzero();
    while (o2 === h) o2 = nonzero();
    return frameProblem(bucket, h, 0, o2, "t", "h");
  }
  if (bucket === "zeroOnes") {
    const [h, t] = [nonzero(), nonzero()];
    if (Math.random() < 0.5) return blocksProblem(bucket, h, t, 0, ["t", "o"]);
    let t2 = nonzero();
    while (t2 === h) t2 = nonzero();
    return frameProblem(bucket, h, t2, 0, "o", pick(["h", "t"] as const));
  }
  return blocksProblem("plain", nonzero(), nonzero(), nonzero(), ["h", "t", "o"]);
}

export const hundredsTensOnes: Unit = {
  id: "hundredsTensOnes",
  title: "Hundreds, Tens, and Ones",
  goal: "Find the hundreds, tens and ones in a number. Build numbers up to 999.",
  standard: "2.NBT.1",
  keyIdea: (
    <>
      <p>{pv("A big square is 1 hundred. A stick is 1 ten. A cube is 1 one.")}</p>
      <p>
        <Digits n={342} /> has 3 digits: <QH>3</QH>, <QA>4</QA> and <QB>2</QB>.
      </p>
      <p>
        {pv("10 tens make 1 hundred.")} The place of a digit tells its worth. In <Digits n={342} />, the <T3 tone="a">4</T3> is worth <T3 tone="a">40</T3>.
      </p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [{ label: "Hundreds, Tens, Ones", make: hundredsTensOnesProblem, buckets: [...HTO_BUCKETS], bucketNames: { plain: "Hundreds, tens and ones", zeroTens: "0 tens", zeroOnes: "0 ones", multipleOf100: "Only hundreds", digitWorth: "What is the digit worth?", regroup: "Tens make hundreds" } }],
  requiredBuckets: [...HTO_BUCKETS],
  test: hundredsTensOnesTest,
};

