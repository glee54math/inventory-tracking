import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { StillFrame, checkPic, idStarts, ofIds, planVisual, showMs } from "../../../shared/anim/StepFrameKit";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A } from "../diagrams/mmd";
import { guessFrames, lineUpFrames, notZeroFrames, thingFrames } from "../diagrams/scenesLength";
import { CUSTOMARY, METRIC, SMALL_THINGS, TOOL_THINGS, UNIT_THINGS, guessDraw, rulerDraw, sizeChoices, unitWord } from "../logic";
import { measuringEstimatingLengthTest } from "./MeasuringEstimatingLengthTest";

// ============================================================================
// WATCH (approved mockup, Unit 1): Line up at 0 · Not at 0 (pair), Guess, then measure (tab).
// Decision 7: "7 − 2 = 5" is written on the picture and in the step list.
// ============================================================================

const W = {
  lineUp: () => lineUpFrames(6, "pencil"),
  notZero: () => notZeroFrames(2, 7, "crayon"),
  // Round 1 MMC1-06: 4 paper clips (a bit long) cover the 5-inch marker: guess 4, measure 5.
  guess: () => guessFrames(5, "marker", "inches", true, 4),
};

// Check numbers are kept off the Watch answers (Watch: 6; 2, 7, 5; guess 4, measure 5; a bed 6 feet, 2 meters).
const LOOK = {
  lineUp: { target: "u1-lineup-end", label: "Watch: Line up at 0", say: "Look here. It starts at 0, so read the end." },
  start: { target: "u1-nz-start", label: "Watch: Not at 0, the start", say: "Look here. Find where the crayon starts." },
  end: { target: "u1-nz-end", label: "Watch: Not at 0, the end", say: "Look here. Find where the crayon ends." },
  count: { target: "u1-nz-count", label: "Watch: Not at 0, count the inches", say: "Look here. Count the inches from the start to the end." },
  guess: { target: "u1-guess", label: "Watch: Guess, then measure", say: "Look here. Count the paper clips." },
  measure: { target: "u1-guess-check", label: "Watch: Guess, then measure", say: "Look here. Line it up at 0. Read the end." },
  // Round 1 MME1-04m: the line no longer names the answer ("feet"); MMC1-11: the Watch's big thing is a bed now.
  big: { target: "u1-big", label: "Watch: Guess, then measure, the bed", say: "Look here. A bed is a big thing. How did we measure the bed?" },
};

function Watch() {
  const ex = useMemo(() => ({ lu: W.lineUp(), nz: W.notZero(), gs: W.guess() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Line up at 0 and Not at 0"
      examples={[
        { id: "lineup", label: "Line up at 0", frames: ex.lu.frames, spot: LOOK.lineUp.target, lookFrom: ex.lu.at.end },
        {
          id: "notzero",
          label: "Not at 0",
          frames: ex.nz.frames,
          spot: LOOK.start.target,
          lookFrom: ex.nz.at.start,
          moreSpots: [
            { spot: LOOK.end.target, lookFrom: ex.nz.at.end },
            { spot: LOOK.count.target, lookFrom: ex.nz.at.count },
          ],
        },
        {
          id: "guess",
          label: "Guess, then measure",
          frames: ex.gs.frames,
          spot: LOOK.guess.target,
          lookFrom: ex.gs.at.guess,
          moreSpots: [
            { spot: LOOK.measure.target, lookFrom: ex.gs.at.measure },
            { spot: LOOK.big.target, lookFrom: ex.gs.at.big },
          ],
        },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (approved list, decision 12): one question at a time.
// ============================================================================

function LengthCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => lineUpFrames(8, "marker"), []);
  const q2 = useMemo(() => notZeroFrames(5, 9, "crayon"), []);
  // Round 1 MMC1-06: 6 paper clips (a bit long) cover the 7-inch spoon: the guess (6) is not the measure (7).
  const q3 = useMemo(() => guessFrames(7, "spoon", "inches", false, 6), []);
  const door = useMemo(() => thingFrames("🚪", "a door"), []);
  const doorShow = useMemo(() => thingFrames("🚪", "a door: about 7 feet tall"), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many <A>inches</A> long is the <A>marker</A>?
              </>
            }
            answer={8}
            tone="a"
            picture={checkPic(q1.frames, q1.at.line, q1.at.len, ofIds(["m0"]))}
            nudge="It starts at 0. Find where it ends."
            why={{ 9: "Look at the end of the marker, not past it.", 7: "Look at the end mark. Count again." }}
            showText="Watch: count the inches. It ends at 8. 8 inches."
            praise="Yes! It starts at 0, so 8 inches."
            look={LOOK.lineUp}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={
              <>
                Where does the <A>crayon</A> start?
              </>
            }
            answer={5}
            tone="a"
            picture={checkPic(q2.frames, q2.at.start, q2.at.start, ofIds(["m0", "o"]))}
            nudge="Find where the crayon starts."
            why={{ 0: "This crayon does not start at 0. Find where it starts." }}
            showText="Watch: it starts at 5."
            praise="Yes! It starts at 5."
            look={LOOK.start}
            then={[
              {
                prompt: "Where does it end?",
                answer: 9,
                tone: "a",
                picture: checkPic(q2.frames, q2.at.end, q2.at.end, ofIds(["m1"])),
                nudge: "Find where the crayon ends.",
                showText: "It ends at 9.",
                praise: "Yes! It ends at 9.",
                look: LOOK.end,
              },
              {
                prompt: (
                  <>
                    How many <A>inches</A> long is it?
                  </>
                ),
                answer: 4,
                tone: "c",
                picture: checkPic(q2.frames, q2.at.end, q2.at.len, ofIds(["o"])),
                nudge: "Count the inches from 5 to 9.",
                why: { 9: "It ends at 9. It does not start at 0. Count the inches.", 5: "That is where it starts. Count the inches." },
                showText: "Count: 1, 2, 3, 4. 9 − 5 = 4.",
                praise: (
                  <>
                    Yes! 9 − 5 = <A>4</A>. It is 4 inches long.
                  </>
                ),
                look: LOOK.count,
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
                A paper clip is about 1 inch. About how many <A>inches</A> long is the <A>spoon</A>?
              </>
            }
            answer={6}
            tone="a"
            picture={checkPic(q3.frames, q3.at.guess, q3.at.guess, idStarts("k"))}
            nudge="Count the paper clips."
            showText="Count the paper clips: 6. About 6 inches."
            praise="Yes! About 6 inches."
            look={LOOK.guess}
            then={[
              {
                prompt: (
                  <>
                    Now measure. How many <A>inches</A> long is it?
                  </>
                ),
                answer: 7,
                tone: "a",
                picture: checkPic(q3.frames, q3.at.measure, q3.at.check),
                nudge: "It starts at 0. Read the end.",
                why: { 6: "6 was the guess. Now read the ruler." },
                showText: "It ends at 7. 7 inches.",
                praise: "Yes! 7 inches. The guess of 6 was close.",
                look: LOOK.measure,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="About how tall is a door?"
            picture={<StillFrame frames={door} k={0} label="A door" />}
            showPicture={<StillFrame frames={doorShow} k={0} label="A door, about 7 feet tall" />}
            options={[
              { id: "in", label: "about 7 inches" },
              { id: "ft", label: "about 7 feet" },
              { id: "cm", label: "about 7 centimeters" },
            ]}
            answer="ft"
            why={{ in: "7 inches is about as long as a pencil. A door is much bigger.", cm: "7 centimeters is smaller than your hand. A door is much bigger." }}
            showText="A door is a big thing. It is about 7 feet tall."
            praise="Yes! Use feet or meters for big things."
            look={LOOK.big}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// EXPLORE: the Watch, then "Now you try" (decision 11: kept, grade-2 words).
// ============================================================================

function NowTry() {
  const [unit, setUnit] = useState<"inches" | "centimeters">("inches");
  const [len, setLen] = useState(4);
  const [start, setStart] = useState(3);
  const max = unit === "inches" ? 10 : 15;
  const s = Math.min(start, max - len);
  const frames = useMemo(() => notZeroFrames(s, s + len, "ribbon", unit), [s, len, unit]);
  return (
    <div {...lookHereSpot("u1-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Move the ribbon. Does its length change?
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Ruler"
          value={unit}
          onChange={(u) => {
            setUnit(u);
            setLen((l) => Math.min(l, u === "inches" ? 9 : 14));
          }}
          options={[
            { id: "inches", label: "Inches" },
            { id: "centimeters", label: "Centimeters" },
          ]}
        />
        <Stepper label="Start at" value={s} min={0} max={max - len} onChange={setStart} tone="a" />
        <Stepper label="Length" value={len} min={1} max={max - s} onChange={setLen} tone="c" />
      </div>
      <div style={{ maxWidth: 420 }}>
        <StillFrame frames={frames.frames} k={frames.at.len} label="A ribbon on a ruler" />
      </div>
      <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>
        Start: {s}. End: {s + len}. {s + len} − {s} = <A>{len}</A>. The ribbon is <A>{unitWord(len, unit)}</A> long.
      </ReadAloud>
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <NowTry />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <LengthCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const LENGTH_BUCKETS = ["zeroAligned", "brokenRuler", "estimateCustomary", "estimateMetric", "chooseUnit"] as const;
type Bucket = (typeof LENGTH_BUCKETS)[number];

function zeroProblem(): Problem {
  const unit = pick(["inches", "centimeters"] as const);
  const name = pick(SMALL_THINGS);
  const { len } = rulerDraw(unit, false);
  const f = lineUpFrames(len, name, unit);
  // Round 1 MMC1-21: a 2nd step. The same thing slides to start at s2: where does it end now?
  const max = unit === "inches" ? 10 : 15;
  const s2 = randInt(1, max - len);
  const g = notZeroFrames(s2, s2 + len, name, unit);
  const first = planVisual(f.frames, [{ from: f.at.line, to: f.at.len, ring: ofIds(["o"]) }]);
  const second = planVisual(g.frames, [
    { from: g.at.start, to: g.at.start },
    { from: g.at.start, to: g.at.end, ring: ofIds(["o"]) },
  ]);
  return {
    title: "Read the ruler",
    bucket: "zeroAligned",
    story: <>The {name} starts at 0.</>,
    visual: (done, help) => ((help?.step ?? done) === 0 ? first(done, help) : second(done, help)),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{unit}</A> long is the {name}?
          </>
        ),
        hint: "It starts at 0. Find where it ends.",
        showMe: `It starts at 0. It ends at ${len}. ${unitWord(len, unit)}.`,
        showMeHoldMs: showMs(f.frames, f.at.line, f.at.len),
        explain: `It ends at ${len}. ${unitWord(len, unit)}.`,
        answer: len,
        tone: "a",
        suffix: unit,
      },
      {
        kind: "number",
        prompt: `Slide it to start at ${s2}. Where does it end now?`,
        hint: `It is still ${unitWord(len, unit)} long. Find where it ends.`,
        showMe: `It starts at ${s2}. It ends at ${s2 + len}.`,
        showMeHoldMs: showMs(g.frames, g.at.start, g.at.end),
        explain: `${s2} + ${len} = ${s2 + len}.`,
        answer: s2 + len,
        tone: "a",
        diagnose: (v) => (v === len ? `It is ${unitWord(len, unit)} long. Where does it end now?` : null),
      },
    ],
    wrapUp: `The ${name} is ${unitWord(len, unit)} long, at 0 or at ${s2}.`,
  };
}

function brokenProblem(): Problem {
  const unit = pick(["inches", "centimeters"] as const);
  const name = pick(SMALL_THINGS);
  const { len, s, e } = rulerDraw(unit, true);
  const f = notZeroFrames(s, e, name, unit);
  return {
    title: "Read the ruler",
    bucket: "brokenRuler",
    story: <>This {name} does not start at 0.</>,
    visual: planVisual(f.frames, [
      { from: f.at.start, to: f.at.start, ring: ofIds(["m0"]) },
      { from: f.at.end, to: f.at.end, ring: ofIds(["m1"]) },
      { from: f.at.end, to: f.at.len, ring: ofIds(["o"]) },
    ]),
    steps: [
      { kind: "number", prompt: `Where does the ${name} start?`, hint: `Find where the ${name} starts.`, showMe: `It starts at ${s}.`, explain: `Start: ${s}.`, answer: s, tone: "a", diagnose: (v) => (v === 0 ? "It does not start at 0. Find where it starts." : null) },
      { kind: "number", prompt: "Where does it end?", hint: `Find where the ${name} ends.`, showMe: `It ends at ${e}.`, explain: `End: ${e}.`, answer: e, tone: "a" },
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{unit}</A> long is it?
          </>
        ),
        hint: `Count the ${unit} from ${s} to ${e}.`,
        showMe: `Count: ${Array.from({ length: len }, (_, i) => i + 1).join(", ")}. ${e} − ${s} = ${len}.`,
        showMeHoldMs: showMs(f.frames, f.at.end, f.at.len),
        explain: `${e} − ${s} = ${len}.`,
        answer: len,
        tone: "c",
        suffix: unit,
        diagnose: (v) => (v === e ? `${e} is where it ends. It starts at ${s}. Count the ${unit}.` : v === s && s !== e - s ? `That is where it starts. Count the ${unit} to the end.` : null),
      },
    ],
    wrapUp: (
      <>
        {e} − {s} = <A>{len}</A>. The {name} is {unitWord(len, unit)} long.
      </>
    ),
  };
}

/** Paper clips (inches) or cubes (centimeters) end to end, then a size, unit or tool question with no picture. */
function estimateProblem(bucket: Bucket): Problem {
  const metric = bucket === "estimateMetric" || (bucket === "chooseUnit" && Math.random() < 0.5);
  const unit = metric ? "centimeters" : "inches";
  // Round 1 MMC1-06: the pieces are about 1 unit; the guess is how many fit (1 off from the real length).
  const { len, clips } = guessDraw(metric ? randInt(5, 12) : randInt(4, 8));
  const name = pick(SMALL_THINGS);
  const f = guessFrames(len, name, unit, false, clips);
  const piece = metric ? "cubes" : "paper clips";
  const first = {
    kind: "number" as const,
    prompt: (
      <>
        A {metric ? "cube is about 1 centimeter" : "paper clip is about 1 inch"}. About how many <A>{unit}</A> long is the {name}?
      </>
    ),
    hint: `Count the ${piece}.`,
    showMe: `Count the ${piece}: ${clips}. About ${unitWord(clips, unit)}.`,
    explain: `About ${unitWord(clips, unit)}.`,
    answer: clips,
    tone: "a" as const,
  };
  let second;
  let wrap;
  if (bucket === "chooseUnit" && Math.random() < 0.34) {
    // Round 1 MMC1-18 (2.MD.1 "select tools"): a ruler for small things, a measuring tape for big things.
    const big = Math.random() < 0.5;
    const thing = pick(TOOL_THINGS.filter((t) => t.big === big));
    second = choice(
      {
        prompt: `${thing.glyph} You want to measure ${thing.name}. A ruler or a measuring tape?`,
        hint: "Is it small or big? Is it longer than a ruler?",
        explain: big ? `${cap(thing.name)} is longer than a ruler. Use a measuring tape.` : `${cap(thing.name)} fits on a ruler. Use a ruler.`,
      },
      big ? "a measuring tape" : "a ruler",
      [big ? "a ruler" : "a measuring tape"]
    );
    wrap = "A ruler for small things. A measuring tape for big things.";
  } else if (bucket === "chooseUnit") {
    const big = Math.random() < 0.5;
    const thing = pick(UNIT_THINGS.filter((t) => t.big === big));
    const [smallU, bigU] = metric ? ["centimeters", "meters"] : ["inches", "feet"];
    const right = big ? bigU : smallU;
    // Round 1 MME1-12: no "unit" before Unit 2 teaches it, and no "fits best".
    second = choice(
      {
        prompt: `${thing.glyph} You want to measure ${thing.name}. ${cap(smallU)} or ${bigU}?`,
        hint: `Is ${thing.name} small or big?`,
        explain: big ? `${cap(thing.name)} is big. Use ${bigU}.` : `${cap(thing.name)} is small. Use ${smallU}.`,
      },
      right,
      [big ? smallU : bigU]
    );
    wrap = `Small things: ${smallU}. Big things: ${bigU}.`;
  } else {
    const it = pick(metric ? METRIC : CUSTOMARY);
    const c = sizeChoices(it);
    second = choice(
      {
        prompt: `${it.glyph} About how ${it.verb ?? "long"} is ${it.name}?`,
        hint: `Think about how big ${it.name} really is.`,
        explain: `${cap(it.name)} is ${c.right}.`,
      },
      c.right,
      c.wrong
    );
    wrap = `${cap(it.name)} is ${c.right}.`;
  }
  return {
    title: "Guess the length",
    bucket,
    story: <>Guess before you measure.</>,
    visual: (done, help) => {
      if (done >= 1 && !(help?.step === 0)) return <StillFrame frames={f.frames} k={f.at.guess} label={cap(piece)} />;
      return planVisual(f.frames, [{ from: f.at.guess, to: f.at.guess, ring: idStarts("k") }])(done, help);
    },
    steps: [first, second],
    wrapUp: wrap,
  };
}

const cap = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

export function lengthProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...LENGTH_BUCKETS]);
  if (bucket === "zeroAligned") return zeroProblem();
  if (bucket === "brokenRuler") return brokenProblem();
  return estimateProblem(bucket);
}

export const measuringEstimatingLength: Unit = {
  id: "measuringEstimatingLength",
  title: "Measure and Estimate Length",
  goal: "Measure with a ruler. A thing may not start at 0. Guess a length before you measure.",
  standard: "2.MD.1, 2.MD.3",
  keyIdea: (
    <>
      <p>Line it up at 0. Read the end. Not at 0? Count the inches from the start to the end.</p>
      <p>Small things: inches or centimeters. Big things: feet or meters.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Read the ruler", make: (b) => (b === "brokenRuler" ? brokenProblem() : zeroProblem()), buckets: ["zeroAligned", "brokenRuler"], bucketNames: { zeroAligned: "Starts at 0", brokenRuler: "Does not start at 0" } },
    { label: "Guess the length", make: (b) => estimateProblem((b as Bucket) ?? pick(["estimateCustomary", "estimateMetric", "chooseUnit"] as Bucket[])), buckets: ["estimateCustomary", "estimateMetric", "chooseUnit"], bucketNames: { estimateCustomary: "Inches and feet", estimateMetric: "Centimeters and meters", chooseUnit: "Pick the unit" } },
  ],
  requiredBuckets: [...LENGTH_BUCKETS],
  test: measuringEstimatingLengthTest,
};
