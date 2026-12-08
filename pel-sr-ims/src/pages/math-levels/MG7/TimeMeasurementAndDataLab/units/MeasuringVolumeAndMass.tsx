import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { checkPic, planVisual, showMs, idStarts, Show, Still } from "../../../shared/anim/StepCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import { pictureChoice, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { B, C, BOTTLE, BUCKET, list, upto, plural, type Built } from "../diagrams/kit";
import { bucketFrames, dialFrames, unitsFrames, G500, KG20, KG50, type DialSpec } from "../diagrams/measureScenes";
import { YES_NO, HEAVY_20, HEAVY_50, LIGHT_THINGS, num, reading, readingIn, still, yn, type Thing } from "./common";
import { measuringVolumeAndMassTest } from "./MeasuringVolumeAndMassTest";

// ============================================================================
// Unit 3 · How Heavy? How Much Does It Hold? (mass and liquid volume, 3.MD.2), rebuilt
// 2026-12-06 (Claude's calls, Mr. Lee away). Whole units only (decision 3):
// skip count the labels, then count on the small marks. Grams for light
// things, kilograms for heavy things, liters for how much a container holds.
// Orange = the labels we count, violet = the reading.
// ============================================================================

const LOOK = {
  labels: { target: "u3-labels", label: "Watch: The bucket, count the labels", say: "Look here. Count by 2s up the side." },
  marks: { target: "u3-marks", label: "Watch: The bucket, count on the marks", say: "Look here. Then count on the small marks." },
  dial: { target: "u3-dial", label: "Watch: The scale", say: "Look here. Count by 5s on the labels, then on by 1s." },
  units: { target: "u3-units", label: "Watch: Grams, kilograms, liters", say: "Look here. Light things: grams. Heavy things: kilograms. How much it holds: liters." },
  // The Look here line never names the unit the Check asks for (round 2, C2-26).
  bottle: { target: "u3-bottle", label: "Watch: a bottle of water on a scale", say: "Look here. Watch the bottle go on the scale. What does a scale tell?" },
};

function Watch() {
  const ex = useMemo(() => ({ a: bucketFrames(10, 2, 7), b: dialFrames(KG20, 17, { item: "🐶", mass: true }), c: unitsFrames() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="The bucket and the scale"
      examples={[
        { id: "a", label: "The bucket", frames: ex.a.frames, spot: LOOK.labels.target, lookFrom: ex.a.at.labels, moreSpots: [{ spot: LOOK.marks.target, lookFrom: ex.a.at.ones }] },
        { id: "b", label: "The scale", frames: ex.b.frames, spot: LOOK.dial.target, lookFrom: ex.b.at.labels },
        { id: "c", label: "Grams, kilograms, liters", frames: ex.c.frames, spot: LOOK.units.target, lookFrom: ex.c.at.g, moreSpots: [{ spot: LOOK.bottle.target, lookFrom: ex.c.at.kg }] },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions. 7 of 10 answers typed.
// ============================================================================

const UNITS3 = [
  { id: "grams", label: "grams" },
  { id: "kilograms", label: "kilograms" },
  { id: "liters", label: "liters" },
];
const ringAll = idStarts("lb", "dial", "mk", "water");

function MeasureCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => dialFrames(KG20, 13, { item: "🎒" }), []);
  const q2 = useMemo(() => bucketFrames(10, 2, 9, { more: 5 }), []);
  const q3 = useMemo(() => dialFrames(G500, 230, { item: "🍎" }), []);
  // Q4 asks the unit: its picture has no unit word on the dial (C2-26); the follow-up shows the full dial.
  const q4 = useMemo(() => dialFrames(KG20, 1, { item: BOTTLE, hideUnit: true }), []);
  const q4b = useMemo(() => dialFrames(KG20, 1, { item: BOTTLE }), []);
  const u = useMemo(() => unitsFrames(), []);
  // Q4's Show me: no "about 1 kilogram" tag, the follow-up asks it (round 3, E3-43).
  const uq4 = useMemo(() => unitsFrames(undefined, { kgTag: false }), []);
  const q4opts = useMemo(() => shuffle(UNITS3), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                Count by 5s on the labels. What <B>label</B> do you stop at before the needle?
              </>
            }
            answer={10}
            tone="b"
            picture={checkPic(q1.frames, { ask: q1.at.ask, from: q1.at.ask, to: q1.at.labels, ring: ringAll }, { label: "A scale with a backpack" })}
            nudge="Say the labels: 5, 10, 15. Which one did the needle pass last?"
            why={{ 15: "The needle is not at 15 yet.", 13: "First stop at the last label. Then count on." }}
            showText="5, 10. The needle is past 10, not at 15. Stop at 10."
            praise={
              <>
                Yes! Stop at <B>10</B>.
              </>
            }
            look={LOOK.dial}
            then={[
              {
                prompt: (
                  <>
                    Count on the small marks. How many <C>kilograms</C>?
                  </>
                ),
                answer: 13,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.labels, from: q1.at.labels, to: q1.at.read, ring: ringAll }, { label: "A scale with a backpack" }),
                nudge: "Start at 10. Count each small mark: 11, 12 …",
                why: { 15: "15 is the next label. Count the small marks from 10.", 3: "Start at 10, not at 0." },
                showText: "10, then 11, 12, 13. 13 kilograms.",
                praise: (
                  <>
                    Yes! <C>13 kilograms</C>.
                  </>
                ),
                look: LOOK.dial,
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
                How many <C>liters</C> of water are in the bucket?
              </>
            }
            answer={9}
            tone="c"
            picture={checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.read, ring: ringAll }, { label: "A bucket with water" })}
            nudge="Count by 2s up the side. Then count on the small mark."
            why={{ 8: "8 is the last label. Count on the small mark past it.", 10: "The water is not up to 10.", 5: "Count by 2s: each label is 2 more." }}
            showText="2, 4, 6, 8. Then 9. 9 liters."
            praise={
              <>
                Yes! <C>9 liters</C>.
              </>
            }
            look={LOOK.marks}
            then={[
              {
                prompt: "Is it more than 5 liters?",
                answer: "yes",
                options: YES_NO,
                picture: checkPic(q2.frames, { ask: q2.at.read, from: q2.at.ask, to: q2.at.read, ring: ringAll }, { label: "A bucket with water" }),
                nudge: "Find 5 on the side. Is the water above it?",
                why: { no: "9 is more than 5. The water is above 5." },
                showText: "The water is at 9. 9 is more than 5.",
                praise: "Yes! 9 is more than 5.",
                look: LOOK.labels,
              },
              {
                prompt: (
                  <>
                    How many <C>liters</C> more than 5?
                  </>
                ),
                answer: 4,
                tone: "c",
                // Find 5, then count on to the water (round 3, C3-44: was a still).
                picture: checkPic(q2.frames, { ask: q2.at.read, from: q2.at.read, to: q2.at.more, ring: ringAll }, { label: "A bucket with water" }),
                nudge: "Count on from 5 to 9.",
                why: { 14: "Take away: 9 − 5.", 9: "9 is all the water. How many more than 5?" },
                showText: "6, 7, 8, 9. 4 more liters.",
                praise: (
                  <>
                    Yes! <C>4 liters</C> more.
                  </>
                ),
                look: LOOK.labels,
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
                The labels go by 100s. What <B>label</B> do you stop at?
              </>
            }
            answer={200}
            tone="b"
            picture={checkPic(q3.frames, { ask: q3.at.ask, from: q3.at.ask, to: q3.at.labels, ring: ringAll }, { label: "A scale with an apple" })}
            nudge="Say the labels: 100, 200, 300. Which one did the needle pass last?"
            why={{ 300: "The needle is not at 300 yet.", 2: "Say the labels: 100, 200." }}
            showText="100, 200. The needle is past 200. Stop at 200."
            praise={
              <>
                Yes! Stop at <B>200</B>.
              </>
            }
            look={LOOK.dial}
            then={[
              {
                prompt: (
                  <>
                    The small marks go by 10s. How many <C>grams</C>?
                  </>
                ),
                answer: 230,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.labels, from: q3.at.labels, to: q3.at.read, ring: ringAll }, { label: "A scale with an apple" }),
                nudge: "Start at 200. Count by 10s: 210, 220 …",
                why: { 203: "The small marks go by 10s, not 1s.", 300: "300 is the next label. Count the small marks from 200." },
                showText: "200, then 210, 220, 230. 230 grams.",
                praise: (
                  <>
                    Yes! <C>230 grams</C>.
                  </>
                ),
                look: LOOK.dial,
              },
              {
                prompt: "Which unit tells how heavy a dog is?",
                answer: "kilograms",
                options: UNITS3,
                picture: checkPic(u.frames, { ask: u.at.l, from: u.at.g, to: u.at.l }, { label: "Grams, kilograms and liters" }),
                nudge: "A dog is heavy.",
                why: { grams: "Grams are for light things, like a paper clip.", liters: "Liters tell how much it holds, not how heavy something is." },
                showText: "A dog is heavy. Heavy things: kilograms.",
                praise: "Yes! Kilograms for a heavy dog.",
                look: LOOK.units,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="This bottle holds 1 liter of water. We put it on a scale. Which unit tells how heavy it is?"
            picture={<Still frames={q4.frames} k={q4.at.ask} label="A bottle of water on a scale" />}
            showPicture={<Show frames={uq4.frames} from={uq4.at.g} to={uq4.at.l} />}
            options={q4opts}
            answer="kilograms"
            why={{ liters: "Liters tell how much it holds. A scale tells how heavy it is.", grams: "A big bottle of water is heavy. Heavy things: kilograms." }}
            showText="A scale shows how heavy. Heavy things: kilograms."
            praise="Yes! A scale shows how heavy: kilograms."
            look={LOOK.bottle}
            then={[
              {
                prompt: (
                  <>
                    About how many <C>kilograms</C> is the bottle?
                  </>
                ),
                answer: 1,
                tone: "c",
                picture: checkPic(q4b.frames, { ask: q4b.at.ask, from: q4b.at.ask, to: q4b.at.read, ring: ringAll }, { label: "A bottle of water on a scale" }),
                nudge: "Find the needle. Count the small marks from 0.",
                why: { 5: "5 is the first label. The needle is not at 5 yet.", 0: "The needle is past 0. Count the small marks." },
                showText: "The needle is 1 small mark past 0. About 1 kilogram.",
                praise: (
                  <>
                    Yes! About <C>1 kilogram</C>.
                  </>
                ),
                look: LOOK.bottle,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <MeasureCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const MEASURE_BUCKETS = ["read-container", "read-scale-kg", "read-scale-g", "unit-choice", "more-than"] as const;
type Bucket = (typeof MEASURE_BUCKETS)[number];

/** Two steps: the last label, then count on. */
function readSteps(f: Built<"ask" | "labels" | "ones" | "read">, max: number, step: number, minor: number, value: number, unit: string): Step[] {
  const last = Math.floor(value / step) * step;
  const r = (value - last) / minor;
  return [
    num(last, {
      prompt: (
        <>
          Count by {step}s on the labels. What <B>label</B> do you stop at?
        </>
      ),
      hint: `Say the labels: ${list(upto(step, Math.min(3, max / step)))} … Stop at the last one before the ${unit === "liters" ? "water line" : "needle"}.`,
      showMe: last ? `${list(upto(step, last / step))}.` : "Start at 0.",
      showMeHoldMs: showMs(f.frames, f.at.ask, f.at.labels),
      explain: `Stop at ${last}.`,
      tone: "b",
      diagnose: (v) => (v === last + step ? "That label is past the reading. Stop at the one before." : v === last / step && step > 1 ? `Say the labels, ${step}s, not 1s.` : null),
    }),
    num(value, {
      prompt: (
        <>
          Count on by {minor}s. How many <C>{unit}</C>?
        </>
      ),
      hint: `Start at ${last}. Count each small mark: ${minor} more each time.`,
      showMe: r ? `${last}, then ${list(upto(minor, r, last))}.` : `Right on ${last}.`,
      showMeHoldMs: showMs(f.frames, f.at.labels, f.at.read),
      explain: `${value} ${unit}.`,
      tone: "c",
      diagnose: (v) => (v === last + step && v !== value ? "That is the next label. Count the small marks from the last one." : minor > 1 && v === last + r ? `The small marks go by ${minor}s, not 1s.` : null),
    }),
  ];
}

/** Read a bucket (by 2s to 10 or by 5s to 20). 3 in 10 are words first (as on the Test). */
function containerProblem(): Problem {
  const [max, step] = pick([
    [10, 2],
    [20, 5],
    [20, 2],
  ] as [number, number][]);
  const value = reading(max, step, 1);
  const words = Math.random() < 0.3;
  const last = Math.floor(value / step) * step;
  const f = bucketFrames(max, step, value);
  // A words draw asks only the reading: the words already give the last label (C1-09).
  const steps = readSteps(f, max, step, 1, value, "liters");
  return {
    title: "Read the bucket",
    bucket: "read-container",
    story: words ? (
      <>
        The labels on the bucket go by {step}s. The water is {value - last} small {plural(value - last, "mark", "marks")} above the {last} label. Each small mark is 1 liter.
      </>
    ) : (
      <>How many liters of water are in the bucket?</>
    ),
    visual: planVisual(
      f.frames,
      words
        ? [{ ask: f.at.ask, from: f.at.ask, to: f.at.read, ring: ringAll }]
        : [
            { ask: f.at.ask, from: f.at.ask, to: f.at.labels, ring: ringAll },
            { ask: f.at.labels, from: f.at.labels, to: f.at.read, ring: ringAll },
          ],
      { words, label: "A bucket with water" }
    ),
    steps: words ? [{ ...steps[1], prompt: <>How many <C>liters</C>?</>, hint: `Start at ${last}. Count on the small marks: 1 liter each.`, showMe: `${last}, then ${list(upto(1, value - last, last))}.`, showMeHoldMs: showMs(f.frames, f.at.ask, f.at.read) }] : steps,
    wrapUp: (
      <>
        <C>{value} liters</C>.
      </>
    ),
  };
}

/** The things that fit a scale (sensible sizes, C1-19). */
const thingsFor = (d: DialSpec): Thing[] => (d.unit === "grams" ? LIGHT_THINGS : d.max === 20 ? HEAVY_20 : HEAVY_50);

function dialProblem(d: DialSpec, bucket: Bucket): Problem {
  const [item, , lo, hi] = pick(thingsFor(d));
  const value = readingIn(lo, hi, d.step, d.minor);
  const f = dialFrames(d, value, { item });
  return {
    title: d.unit === "grams" ? "Read the scale: grams" : "Read the scale: kilograms",
    bucket,
    story: <>How heavy is it? Read the scale.</>,
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.labels, ring: ringAll },
        { ask: f.at.labels, from: f.at.labels, to: f.at.read, ring: ringAll },
      ],
      { label: `A scale in ${d.unit}` }
    ),
    steps: readSteps(f, d.max, d.step, d.minor, value, d.unit),
    wrapUp: (
      <>
        <C>{`${value} ${d.unit}`}</C>.
      </>
    ),
  };
}

type UnitKind = "light" | "heavy" | "holds" | "heavyWater" | "bigHolds";
/** Containers a bucket can measure: [picture, name, bucket max, label step, low, high]. */
const HOLDS: [string, string, number, number, number, number][] = [
  ["🍲", "big pot", 10, 2, 3, 9],
  ["🐟", "fish bowl", 10, 2, 3, 7],
  ["🚰", "sink", 20, 5, 11, 19],
];
/** Water or milk in a container, put on a scale (the plan's trap, C1-08): [picture, name, scale, low, high]. */
const HEAVY_WATER: [string, string, DialSpec, number, number][] = [
  [BUCKET, "a full bucket of water", KG20, 6, 14],
  ["🍲", "a big pot of soup", KG20, 6, 12],
  ["🐠", "a full fish tank", KG50, 21, 45],
];
/** Things too big to pour into a bucket: estimate (3.MD.2 "estimate", C1-19). */
const BIG_HOLDS: [string, string, string, string][] = [
  ["🛁", "a bathtub", "about 150 liters", "about 1 liter"],
  ["🐠", "a big fish tank", "about 40 liters", "about 1 liter"],
  ["🏊", "a small pool", "about 300 liters", "about 3 liters"],
];
const UNIT_OPTS = ["grams", "kilograms", "liters"];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/**
 * Pick the unit (3 choices), then read a scale or a bucket in that unit. A third of the draws are the
 * plan's trap (C1-08): how heavy a container of water is (kilograms, not liters), or how much a big
 * thing holds (liters, then an estimate). Words: "how heavy … is" / "how much … holds" (E1-20).
 */
function unitProblem(): Problem {
  const kind = pick<UnitKind>(["light", "light", "heavy", "heavy", "holds", "holds", "heavyWater", "heavyWater", "bigHolds"]);
  const unit = kind === "light" ? "grams" : kind === "holds" || kind === "bigHolds" ? "liters" : "kilograms";
  const holds = unit === "liters";
  let name: string;
  let reader: { f: Built<"ask" | "labels" | "ones" | "read">; value: number; hint: string; d?: DialSpec } | null = null;
  let estimate: [string, string] | null = null;
  let icon: string;
  if (kind === "light" || kind === "heavy") {
    const d = kind === "light" ? G500 : pick([KG20, KG50]);
    const [ic, nm, lo, hi] = pick(d.unit === "grams" ? LIGHT_THINGS : d.max === 20 ? HEAVY_20 : HEAVY_50);
    icon = ic;
    name = nm;
    const value = readingIn(lo, hi, d.step, d.minor);
    reader = { f: dialFrames(d, value, { item: icon }), value, hint: `Count by ${d.step}s on the labels, then count on by ${d.minor}s.`, d };
  } else if (kind === "heavyWater") {
    const [ic, nm, d, lo, hi] = pick(HEAVY_WATER);
    icon = ic;
    name = nm;
    const value = readingIn(lo, hi, d.step, d.minor);
    reader = { f: dialFrames(d, value, { item: icon }), value, hint: `Count by ${d.step}s on the labels, then count on by 1s.`, d };
  } else if (kind === "holds") {
    const [ic, nm, max, step, lo, hi] = pick(HOLDS);
    icon = ic;
    name = `the ${nm}`;
    const value = readingIn(lo, hi, step, 1);
    reader = { f: bucketFrames(max, step, value, { item: icon }), value, hint: `Count by ${step}s up the side, then count on by 1s.` };
  } else {
    const [ic, nm, big, small] = pick(BIG_HOLDS);
    icon = ic;
    name = nm;
    estimate = [big, small];
  }
  // Half the draws ask the pick with only the thing's picture, as the Test asks it with none; the
  // rule card comes after a miss and in the Show me (C2-34).
  const bare = Math.random() < 0.5;
  const u = unitsFrames(bare ? { icon, name } : undefined, estimate ? { big: { icon, name, about: estimate[0] } } : {});
  // The Show me starts on the ask picture (round 3, C3-43): the thing alone, then the card.
  const pickFrom = bare ? u.at.thing : u.at.g;
  const pickPlan = bare ? { ask: u.at.thing, hint: u.at.l, from: pickFrom, to: u.at.l } : { ask: u.at.l, from: pickFrom, to: u.at.l };
  const pickLabel = bare ? cap(name) : "Grams, kilograms and liters";
  const story =
    kind === "holds" ? (
      <>We pour a full {name.slice(4)} of water into the bucket. How much does {name} hold?</>
    ) : holds ? (
      <>How much does {name} hold?</>
    ) : (
      <>How heavy is {name}?</>
    );
  const pickStep: Step = {
    ...pictureChoice(
      {
        prompt: holds ? <>Which unit tells how much {name} holds?</> : <>Which unit tells how heavy {name} is?</>,
        hint: kind === "heavyWater" ? "It asks how heavy. A big bottle of water is about 1 kilogram." : holds ? "It asks how much it holds." : "It asks how heavy. Is it light or heavy?",
        explain: kind === "heavyWater" ? "How heavy: kilograms. Liters tell how much it holds, not how heavy." : holds ? "How much it holds: liters." : unit === "grams" ? "It is light: grams." : "It is heavy: kilograms.",
      },
      UNIT_OPTS.map((o) => [o, o] as [string, string]),
      UNIT_OPTS.indexOf(unit)
    ),
    showMe: "Light: grams. Heavy: kilograms. How much it holds: liters.",
    showMeHoldMs: showMs(u.frames, pickFrom, u.at.l),
  };
  if (estimate) {
    const opts = shuffle([estimate[0], estimate[1]]);
    return {
      title: "Which unit?",
      bucket: "unit-choice",
      story,
      visual: planVisual(u.frames, [
        pickPlan,
        // The bucket next to the big thing (round 3, C3-44: was a still).
        { ask: u.at.l, from: u.at.l, to: u.at.est },
      ], { label: pickLabel }),
      steps: [
        pickStep,
        {
          ...pictureChoice(
            { prompt: <>About how much does {name} hold?</>, hint: "A bucket holds 10 liters. Is it a lot more than a bucket?", explain: `${cap(name)} holds ${estimate[0]}.` },
            opts.map((o) => [o, o] as [string, string]),
            opts.indexOf(estimate[0])
          ),
          showMe: `A bucket holds 10 liters. ${cap(name)} holds much more: ${estimate[0]}.`,
          showMeHoldMs: showMs(u.frames, u.at.l, u.at.est),
        },
      ],
      wrapUp: (
        <>
          {cap(name)}: <C>{estimate[0]}</C>.
        </>
      ),
    };
  }
  const r = reader!;
  const readUnit = r.d ? r.d.unit : "liters";
  return {
    title: "Which unit?",
    bucket: "unit-choice",
    story,
    visual: planVisual(u.frames, [
      pickPlan,
      { frames: r.f.frames, ask: r.f.at.ask, from: r.f.at.ask, to: r.f.at.read, ring: ringAll },
    ], { label: pickLabel }),
    steps: [
      pickStep,
      num(r.value, {
        prompt: (
          <>
            Read it. How many <C>{readUnit}</C>?
          </>
        ),
        hint: r.hint,
        showMe: `${r.value} ${readUnit}.`,
        showMeHoldMs: showMs(r.f.frames, r.f.at.ask, r.f.at.read),
        explain: `${r.value} ${readUnit}.`,
        tone: "c",
      }),
    ],
    wrapUp: (
      <>
        {cap(name)}: <C>{r.value} {readUnit}</C>.
      </>
    ),
  };
}

/** "Is it more than N?" (Yes half the time), then the reading (the follow-up). */
function moreThanProblem(): Problem {
  const yes = Math.random() < 0.5;
  const kg = Math.random() < 0.5;
  const max = kg ? 20 : 10;
  const step = kg ? 5 : 2;
  let value = reading(max, step, 1);
  while (value < step) value = reading(max, step, 1);
  const last = Math.floor(value / step) * step;
  const N = yes ? last : Math.min(max, last + step);
  const f = kg ? dialFrames(KG20, value, { item: pick(HEAVY_20)[0] }) : bucketFrames(max, step, value);
  const unit = kg ? "kilograms" : "liters";
  return {
    title: "More than?",
    bucket: "more-than",
    story: kg ? <>How heavy is it?</> : <>How much water is in the bucket?</>,
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.read, ring: ringAll, playOnMiss: true },
        // Show me starts on the ask picture, so the labels light in front of the student (round 3, C3-43).
        { ask: f.at.ask, from: f.at.ask, to: f.at.read, ring: ringAll },
      ],
      { label: kg ? "A scale" : "A bucket with water" }
    ),
    steps: [
      {
        ...yn(yes, <>Is it more than {N} {unit}?</>, yes ? `Yes. It is past ${N}.` : kg ? `Right! The needle is not at ${N} yet.` : `Right! The water is not up to ${N}.`, `Find ${N}. Is the ${kg ? "needle" : "water"} past it?`),
        showMe: `It is at ${value}. ${value} is ${yes ? "more" : "less"} than ${N}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.read),
      },
      num(value, {
        prompt: (
          <>
            How many <C>{unit}</C>?
          </>
        ),
        hint: `Count by ${step}s on the labels, then count on by 1s.`,
        showMe: `${list(upto(step, last / step))}, then ${list(upto(1, value - last, last))}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.read),
        explain: `${value} ${unit}.`,
        tone: "c",
        diagnose: (v) => (v === last + step ? "That is the next label. Count the small marks." : null),
      }),
    ],
    wrapUp: (
      <>
        <C>
          {value} {unit}
        </C>{" "}
        is {yes ? "more" : "less"} than {N}.
      </>
    ),
  };
}

export function measureProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...MEASURE_BUCKETS]);
  if (bucket === "read-scale-kg") return dialProblem(pick([KG20, KG50]), "read-scale-kg");
  if (bucket === "read-scale-g") return dialProblem(G500, "read-scale-g");
  if (bucket === "unit-choice") return unitProblem();
  if (bucket === "more-than") return moreThanProblem();
  return containerProblem();
}

function Preview() {
  const f = useMemo(() => bucketFrames(10, 2, 7), []);
  return <div className="tmd-preview">{still(f.frames, f.at.read, "A bucket with 7 liters of water")}</div>;
}

export const measuringVolumeAndMass: Unit = {
  id: "measuringVolumeAndMass",
  title: "How Heavy? How Much Does It Hold?",
  goal: "Read a bucket in liters and a scale in grams or kilograms. Pick the right unit.",
  standard: "3.MD.2",
  keyIdea: (
    <>
      <p>
        Count by the <B>labels</B> to the last one you passed. Then count on the small marks.
      </p>
      <p>Light things: grams. Heavy things: kilograms. How much a container holds: liters.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Read the bucket", make: () => containerProblem(), buckets: ["read-container"] },
    { label: "Read the scale: kilograms", make: () => dialProblem(pick([KG20, KG50]), "read-scale-kg"), buckets: ["read-scale-kg"] },
    { label: "Read the scale: grams", make: () => dialProblem(G500, "read-scale-g"), buckets: ["read-scale-g"] },
    { label: "Which unit?", make: () => unitProblem(), buckets: ["unit-choice"] },
    { label: "More than?", make: () => moreThanProblem(), buckets: ["more-than"] },
  ],
  requiredBuckets: [...MEASURE_BUCKETS],
  test: measuringVolumeAndMassTest,
};
