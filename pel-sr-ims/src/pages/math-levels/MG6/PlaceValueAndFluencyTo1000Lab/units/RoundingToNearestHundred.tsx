import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { TONE_H } from "../../../shared/anim/placeColors";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { pv } from "../../../shared/components/placeWords";
import { Show, Still, checkPic, ofIds } from "../../../shared/anim/StepCheck";
import { roundFrames, twoWayFrames } from "../diagrams/roundLine";
import { drawHundred, drawJayHundred } from "../logic";
import { jayProblem, roundProblem, twoWayProblem } from "./roundPractice";
import { roundingNearestHundredTest } from "./RoundingToNearestHundredTest";

// ============================================================================
// Unit 2: Rounding to the Nearest Hundred (3.NBT.1). Rebuilt 2026-12-05 from
// the approved mockup: the same steps as Unit 1 on a line from one hundred to
// the next (ticks every 10, each labeled). Round once (345 is not 350 first).
// In the middle, we round up (950 → 1000). Ten or hundred: read which is asked.
// ============================================================================

// Watch numbers (never Check numbers): 270, 345, 950, 562.
const ex270 = roundFrames(270, 100);
const ex345 = roundFrames(345, 100, { slideMore: " Do not round to 350 first." });
const ex950 = roundFrames(950, 100);
const ex562 = twoWayFrames(562);

const LOOK = {
  between: { target: "u2-closer", label: "Explore: Which hundred is closer?", say: "Look here. Find the two hundreds." },
  decide: { target: "u2-closer-arcs", label: "Explore: Which hundred is closer?", say: "Look here. Which hundred is closer?" },
  justBefore: { target: "u2-just-before", label: "Explore: Just before the middle", say: "Look here. 345 is just before the middle." },
  justBeforeSlide: { target: "u2-just-before-slide", label: "Explore: Just before the middle", say: "Look here. 345 rounds to 300." },
  mid: { target: "u2-mid", label: "Explore: In the middle", say: "Look here. Find the two hundreds." },
  midSlide: { target: "u2-mid-slide", label: "Explore: In the middle", say: "Look here. In the middle, we round up." },
  two: { target: "u2-two", label: "Explore: Ten or hundred?", say: "Look here. To the nearest ten." },
  twoHundred: { target: "u2-two-hundred", label: "Explore: Ten or hundred?", say: "Look here. To the nearest hundred." },
};

const YES_NO = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 2): 630, 446, 960, 385.
// ============================================================================

function RoundHundredCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = roundFrames(630, 100, { check: true });
  const q2 = roundFrames(446, 100, { check: true });
  const q3 = roundFrames(960, 100, { check: true });
  const q4 = twoWayFrames(385);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={pv("630 is between 600 and ☐.", { nums: { 600: "h" } })}
            answer={700}
            tone={TONE_H}
            picture={checkPic(q1.frames, { ask: q1.at.find, from: q1.at.find, to: q1.at.between, ring: ofIds(["e600", "e700"]) }, { label: "Number line from 600 to 700" })}
            nudge="Count by hundreds: 600, then the next hundred."
            why={{ 640: "640 is a tens number. Count by hundreds.", 650: "650 is the middle. Find the next hundred.", 7: "You typed the hundreds. Type the whole number." }}
            showText={pv("Watch: 630 is between 600 and 700.", { nums: { 600: "h", 700: "h" } })}
            praise={pv("Yes! 630 is between 600 and 700.", { nums: { 600: "h", 700: "h" } })}
            look={LOOK.between}
            then={[
              {
                prompt: "Round 630 to the nearest hundred.",
                answer: 600,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.between, from: q1.at.between, to: q1.at.slide, ring: ofIds(["d", "e600", "e700"]) }),
                nudge: "The middle is 650. Is 630 before or past the middle?",
                why: { 700: "630 is before the middle. 700 is farther away.", 630: "Round to the nearest hundred. Which hundred is closer?", 650: "650 is the middle. Which hundred is closer?" },
                showText: pv("Watch: 630 is 30 away from 600 and 70 away from 700. 630 rounds to 600.", { nums: { 30: "a", 70: "a", 600: "c" } }),
                praise: "Yes! 630 rounds to 600.",
                look: LOOK.decide,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="The middle of 400 and 500 is 450. Is 446 past the middle?"
            picture={(m) => <Still frames={q2.frames} k={q2.at.middle} ring={m === "wrong" ? ofIds(["d", "m"]) : undefined} label="Number line from 400 to 500" />}
            showPicture={<Show frames={q2.frames} from={q2.at.middle} to={q2.at.side} />}
            options={YES_NO}
            answer="no"
            why={{ yes: "446 is less than 450." }}
            showText="Watch: 446 is just before the middle. It is not past it."
            // Q6: the right answer is No, so "Right!", not "Yes!". Its follow-up (Q4) is the typed rounding next.
            praise="Right! 446 is just before the middle."
            look={LOOK.justBefore}
            then={[
              {
                prompt: "Round 446 to the nearest hundred.",
                answer: 400,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.side, from: q2.at.side, to: q2.at.slide, ring: ofIds(["d"]) }),
                nudge: "446 is before the middle. Round down.",
                why: { 500: "Round once. Look at 446, not 450.", 450: "450 is the middle. Which hundred is closer?", 440: "440 is the nearest ten. Round to the nearest hundred." },
                showText: pv("Watch: 446 rounds to 400. Round once.", { nums: { 400: "c" } }),
                praise: "Yes! 446 rounds to 400.",
                look: LOOK.justBeforeSlide,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={pv("960 is between 900 and ☐.", { nums: { 900: "h" } })}
            answer={1000}
            tone={TONE_H}
            picture={checkPic(q3.frames, { ask: q3.at.find, from: q3.at.find, to: q3.at.between, ring: ofIds(["e900", "e1000"]) }, { label: "Number line from 900 to 1000" })}
            nudge="Count by hundreds: 900, then the next hundred."
            why={{ 950: "950 is the middle. Find the next hundred.", 970: "970 is a tens number. Count by hundreds.", 10: "You typed the hundreds. Type the whole number." }}
            showText={pv("Watch: 960 is between 900 and 1000.", { nums: { 900: "h", 1000: "h" } })}
            praise={pv("Yes! After 900 comes 1000.", { nums: { 900: "h", 1000: "h" } })}
            look={LOOK.between}
            then={[
              {
                prompt: "Round 960 to the nearest hundred.",
                answer: 1000,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.between, from: q3.at.between, to: q3.at.slide, ring: ofIds(["d", "e900", "e1000"]) }),
                nudge: "The middle is 950. 960 is past the middle.",
                why: { 900: "960 is past the middle. Round up.", 970: "970 is the nearest ten. Round to the nearest hundred." },
                showText: pv("Watch: 960 is past the middle. 960 rounds to 1000.", { nums: { 1000: "c" } }),
                praise: "Yes! 960 rounds to 1000.",
                look: LOOK.decide,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="Round 385 to the nearest ten."
            answer={390}
            tone="c"
            picture={checkPic(q4.frames, { ask: q4.at.find, from: q4.at.find, to: q4.at.ten.slide, ring: ofIds(["pd", "pe380", "pe390"]) }, { words: true, label: "Two number lines" })}
            nudge="385 is between 380 and 390. It is right in the middle."
            why={{ 400: "400 is the nearest hundred. Round to the nearest ten.", 380: "In the middle, we round up." }}
            showText={pv("Watch: 385 is in the middle of 380 and 390. We round up: 390.", { nums: { 390: "c" } })}
            praise="Yes! 385 rounds to 390."
            look={LOOK.two}
            then={[
              {
                prompt: "Round 385 to the nearest hundred.",
                answer: 400,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.ten.slide, from: q4.at.ten.slide, to: q4.at.hundred.slide, ring: ofIds(["qd", "qe300", "qe400"]) }, { words: true }),
                nudge: "385 is between 300 and 400. The middle is 350.",
                why: { 390: "390 is the nearest ten. Now round to the nearest hundred.", 300: "385 is past the middle. Round up." },
                showText: pv("Watch: 385 is past 350. 385 rounds to 400.", { nums: { 400: "c" } }),
                praise: "Yes! 385 rounds to 400. Same number, two answers.",
                look: LOOK.twoHundred,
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

function Watch() {
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Which hundred is closer? and Just before the middle"
      examples={[
        {
          id: "closer",
          label: "Which hundred is closer? (270)",
          spot: LOOK.between.target,
          lookFrom: ex270.at.between,
          frames: ex270.frames,
          moreSpots: [{ spot: LOOK.decide.target, lookFrom: ex270.at.arcs }],
        },
        {
          id: "justBefore",
          label: "Just before the middle (345)",
          spot: LOOK.justBefore.target,
          lookFrom: ex345.at.side,
          frames: ex345.frames,
          moreSpots: [{ spot: LOOK.justBeforeSlide.target, lookFrom: ex345.at.slide }],
        },
        {
          id: "mid",
          label: "In the middle (950)",
          spot: LOOK.mid.target,
          lookFrom: ex950.at.between,
          frames: ex950.frames,
          moreSpots: [{ spot: LOOK.midSlide.target, lookFrom: ex950.at.decide }],
        },
        {
          id: "two",
          label: "Ten or hundred? (562)",
          spot: LOOK.two.target,
          lookFrom: ex562.at.ten.between,
          frames: ex562.frames,
          moreSpots: [{ spot: LOOK.twoHundred.target, lookFrom: ex562.at.hundred.between }],
        },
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
      {(introActive || showCheck) && <RoundHundredCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

const LINE_BUCKETS = ["clear", "midpoint", "boundary"] as const;
export const HUNDRED_BUCKETS = [...LINE_BUCKETS, "mixedDiscrimination", "shortcut"] as const;
type LineBucket = (typeof LINE_BUCKETS)[number];

export function roundHundredMake(targetBucket?: string): Problem {
  const bucket = (targetBucket as LineBucket) ?? pick(LINE_BUCKETS);
  // The 900s: always between 900 and 1000, middle 950, so only the side and the rounding are asked (C1-05).
  return roundProblem(drawHundred(bucket), 100, bucket, { sideOnly: bucket === "boundary" });
}

export function twoWayMake(): Problem {
  return twoWayProblem(drawHundred("mixed"), "mixedDiscrimination");
}

export function jayHundredMake(): Problem {
  return jayProblem(drawJayHundred(), 100, "shortcut");
}

export const roundingNearestHundred: Unit = {
  id: "roundingNearestHundred",
  title: "Rounding to the Nearest Hundred",
  goal: "Round a number to the nearest hundred.",
  standard: "3.NBT.1",
  keyIdea: (
    <>
      <p>{pv("Which two hundreds is the number between? The middle ends in 50.")}</p>
      <p>Before the middle: round down. Past the middle or in the middle: round up. Look at the number. Round it only once.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Round to the nearest hundred", make: roundHundredMake, buckets: [...LINE_BUCKETS], bucketNames: { clear: "Clearly closer", midpoint: "Right in the middle", boundary: "Near a thousand" } },
    { label: "Ten or hundred?", make: twoWayMake, buckets: ["mixedDiscrimination"] },
    { label: "Is Jay right?", make: jayHundredMake, buckets: ["shortcut"] },
  ],
  requiredBuckets: [...HUNDRED_BUCKETS],
  test: roundingNearestHundredTest,
};
