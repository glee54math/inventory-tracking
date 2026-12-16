import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { TONE_H } from "../../../shared/anim/placeColors";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import type { Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { pv } from "../../../shared/components/placeWords";
import { Show, Still, checkPic, ofIds } from "../../../shared/anim/StepCheck";
import { roundFrames } from "../diagrams/roundLine";
import { drawJayTen, drawTen } from "../logic";
import { jayProblem, roundProblem } from "./roundPractice";
import { roundingNearestTenTest } from "./RoundingToNearestTenTest";

// ============================================================================
// Unit 1: Rounding to the Nearest Ten (3.NBT.1). Rebuilt 2026-12-05 from the
// approved mockup (_planning/reviews/MG6_PlaceValueAndFluencyTo1000Lab/):
// a number line with every tick labeled, the two tens as "?" boxes that fill
// in, the middle, which side of it, the two distances, and the dot sliding to
// the answer. In the middle, we round up.
// ============================================================================

// Watch numbers (never Check numbers): 63, 85, 196. The first rounds DOWN (63 → 60), so the
// Watch shows both ways (round 1, C1-01); 85 and 196 round up.
const ex63 = roundFrames(63, 10);
const ex85 = roundFrames(85, 10);
const ex196 = roundFrames(196, 10, { digits: true });

const LOOK = {
  between: { target: "u1-closer", label: "Explore: Which ten is closer?", say: "Look here. Find the two tens." },
  decide: { target: "u1-closer-arcs", label: "Explore: Which ten is closer?", say: "Look here. Which ten is closer?" },
  middle: { target: "u1-middle", label: "Explore: Right in the middle", say: "Look here. Same distance. In the middle, we round up." },
  middleSlide: { target: "u1-middle-slide", label: "Explore: Right in the middle", say: "Look here. 85 rounds up to 90." },
  across: { target: "u1-across", label: "Explore: Across a hundred", say: "Look here. Find the two tens." },
  acrossSlide: { target: "u1-across-slide", label: "Explore: Across a hundred", say: "Look here. Which ten is closer?" },
  // Round 2 (C2-01): Check Q4 (468, and "Is Jay right?") opens a round-UP example (196), where changing
  // the ones digit to 0 is wrong. The 63 example rounds down, so it would show Jay's way working.
  pastUp: { target: "u1-across-slide", label: "Explore: Across a hundred", say: "Look here. Past the middle: round up." },
  acrossDigits: { target: "u1-across-digits", label: "Explore: Across a hundred", say: "Look here. Look at the hundreds digit." },
};

const YES_NO = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 1): 34, 75, 298, 468.
// ============================================================================

function RoundTenCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = roundFrames(34, 10, { check: true });
  const q2 = roundFrames(75, 10, { check: true });
  const q3 = roundFrames(298, 10, { check: true, digits: true });
  const q4 = roundFrames(468, 10, { check: true });
  const ends = (lo: number, hi: number) => ofIds([`e${lo}`, `e${hi}`]);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={pv("34 is between 30 and ☐.", { nums: { 30: "a" } })}
            answer={40}
            tone="a"
            picture={checkPic(q1.frames, { ask: q1.at.find, from: q1.at.find, to: q1.at.between, ring: ends(30, 40) }, { label: "Number line from 30 to 40" })}
            nudge={pv("Count by tens: 30, then the next ten.")}
            why={{ 35: "35 is the middle. Find the next ten.", 3: pv("Write the ten as a number: 3 tens is 30. What comes next?"), 4: "You typed the tens. Type the whole number." }}
            showText={pv("Watch: 34 is between 30 and 40.", { nums: { 30: "a", 40: "a" } })}
            praise={pv("Yes! 34 is between 30 and 40.", { nums: { 30: "a", 40: "a" } })}
            look={LOOK.between}
            then={[
              {
                prompt: "Round 34 to the nearest ten.",
                answer: 30,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.between, from: q1.at.between, to: q1.at.slide, ring: ofIds(["d", "e30", "e40"]) }),
                nudge: "The middle is 35. Is 34 before or past the middle?",
                why: { 40: "34 is before the middle. 40 is farther away.", 35: "35 is the middle. Round to a tens number." },
                showText: pv("Watch: 34 is 4 away from 30 and 6 away from 40. 34 rounds to 30.", { nums: { 30: "c" } }),
                praise: "Yes! 34 rounds to 30.",
                look: LOOK.decide,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Which is closer to 75: 70 or 80? Or are they the same distance?"
            picture={(m) => <Still frames={q2.frames} k={q2.at.between} ring={m === "wrong" ? ofIds(["d", "t75"]) : undefined} label="Number line from 70 to 80" />}
            showPicture={<Show frames={q2.frames} from={q2.at.between} to={q2.at.decide} />}
            options={[
              { id: "70", label: "70" },
              { id: "80", label: "80" },
              { id: "same", label: "Same distance" },
            ]}
            answer="same"
            why={{ 70: "Count from 70 to 75. Then count from 75 to 80.", 80: "Count from 70 to 75. Then count from 75 to 80." }}
            showText={pv("Watch: 75 is 5 away from 70 and 5 away from 80. Same distance.", { nums: { 5: "b" } })}
            praise="Yes! 75 is in the middle."
            look={LOOK.middle}
            then={[
              {
                prompt: "Round 75 to the nearest ten.",
                answer: 80,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.decide, from: q2.at.decide, to: q2.at.slide, ring: ofIds(["d"]) }),
                nudge: "In the middle, we round up.",
                why: { 70: "In the middle, we round up, not down." },
                showText: pv("Watch: in the middle, we round up. 75 rounds to 80.", { nums: { 80: "c" } }),
                praise: "Yes! 75 rounds up to 80.",
                look: LOOK.middleSlide,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={pv("298 is between 290 and ☐.", { nums: { 290: "a" } })}
            answer={300}
            tone="a"
            picture={checkPic(q3.frames, { ask: q3.at.find, from: q3.at.find, to: q3.at.between, ring: ends(290, 300) }, { label: "Number line from 290 to 300" })}
            nudge="Count by tens: 290, then the next ten."
            why={{ 2100: "Count by tens: 290, then the next ten. It has 3 digits.", 299: "299 is not a tens number. Count by tens.", 295: "295 is the middle. Find the next ten." }}
            showText={pv("Watch: 298 is between 290 and 300.", { nums: { 290: "a", 300: "a" } })}
            praise={pv("Yes! 298 is between 290 and 300.", { nums: { 290: "a", 300: "a" } })}
            look={LOOK.across}
            then={[
              {
                prompt: "Round 298 to the nearest ten.",
                answer: 300,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.between, from: q3.at.between, to: q3.at.slide, ring: ofIds(["d", "e290", "e300"]) }),
                nudge: "The middle is 295. 298 is past the middle.",
                why: { 290: "298 is past the middle. Round up.", 2100: "Count by tens: 290, then the next ten. It has 3 digits.", 200: "That is too far. Round to the nearest ten." },
                showText: pv("Watch: 298 is 2 away from 300. 298 rounds to 300.", { nums: { 300: "c" } }),
                praise: "Yes! 298 rounds to 300.",
                look: LOOK.acrossSlide,
              },
              {
                prompt: pv("298 rounds to 300. Did the hundreds digit change?"),
                answer: "yes",
                options: YES_NO,
                picture: checkPic(q3.frames, { ask: q3.at.slide, from: q3.at.slide, to: q3.at.digits!, ring: ofIds(["d"]) }),
                nudge: pv("Look at the hundreds digit of 298. Then of 300."),
                why: { no: pv("298 has 2 hundreds. 300 has 3 hundreds.") },
                showText: pv("Watch: the hundreds digit changed from 2 to 3.", { nums: { 2: "h", 3: "h" } }),
                // The praise does not name the new digit: the follow-up asks it (Q4).
                praise: pv("Yes! The hundreds digit changed."),
                look: LOOK.acrossDigits,
              },
              // Q4 (Mr. Lee 2026-12-05): every Yes / No has a follow-up, mostly typed.
              {
                prompt: pv("What is the hundreds digit of 300?"),
                answer: 3,
                tone: TONE_H,
                picture: checkPic(q3.frames, { ask: q3.at.digitsLook!, from: q3.at.digitsLook!, to: q3.at.digits!, ring: ofIds(["dg"]) }),
                nudge: pv("The hundreds digit is the first digit of 300."),
                why: { 300: "Type only the hundreds digit.", 2: pv("2 is the hundreds digit of 298. Look at 300.") },
                showText: pv("Watch: 300 has 3 hundreds. The hundreds digit is 3.", { nums: { 3: "h" } }),
                praise: pv("Yes! The hundreds digit of 300 is 3.", { nums: { 3: "h" } }),
                look: LOOK.acrossDigits,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="Round 468 to the nearest ten."
            answer={470}
            tone="c"
            picture={checkPic(q4.frames, { ask: q4.at.find, from: q4.at.find, to: q4.at.slide, ring: ofIds(["d", "e460", "e470"]) }, { words: true, label: "Number line from 460 to 470" })}
            nudge="468 is between 460 and 470. The middle is 465."
            why={{ 460: "468 is past the middle. Round up.", 500: "That is the nearest hundred. Round to the nearest ten.", 465: "465 is the middle. Round to a tens number." }}
            showText={pv("Watch: 468 is past the middle. 468 rounds to 470.", { nums: { 470: "c" } })}
            praise="Yes! 468 rounds to 470."
            look={LOOK.pastUp}
            then={[
              {
                prompt: "Jay wrote 460. He changed the 8 to a 0. Is he right?",
                answer: "no",
                options: YES_NO,
                picture: checkPic(q4.frames, { ask: q4.at.slide, from: q4.at.side, to: q4.at.slide, ring: ofIds(["d", "m"]) }, { words: true }),
                nudge: "You found 470. Is that the same as 460?",
                why: { yes: "468 is past the middle. It rounds up to 470." },
                showText: "Watch: 468 is past the middle. It rounds up to 470, not 460.",
                // Q6: the right answer is No, so the praise starts "Right!", never "Yes!".
                praise: "Right! Jay made a mistake. 468 rounds to 470.",
                look: LOOK.pastUp,
              },
              // Q4 follow-up (typed): how close 470 is.
              {
                prompt: "468 is ☐ away from 470.",
                answer: 2,
                tone: "b",
                picture: checkPic(q4.frames, { ask: q4.at.side, from: q4.at.side, to: q4.at.arcs, ring: ofIds(["d", "e460", "e470"]) }, { words: true }),
                nudge: "Count up from 468 to 470.",
                why: { 8: "8 is how far 468 is from 460. Look at 470.", 470: "Type how far apart they are." },
                showText: "Watch: 468 is 2 away from 470 and 8 away from 460.",
                praise: "Yes! 468 is 2 away from 470. It is closer to 470.",
                look: LOOK.pastUp,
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
      pairLabel="Which ten is closer? and Right in the middle"
      examples={[
        {
          id: "closer",
          label: "Which ten is closer? (63)",
          spot: LOOK.between.target,
          lookFrom: ex63.at.between,
          frames: ex63.frames,
          moreSpots: [{ spot: LOOK.decide.target, lookFrom: ex63.at.arcs }],
        },
        {
          id: "middle",
          label: "Right in the middle (85)",
          spot: LOOK.middle.target,
          lookFrom: ex85.at.arcs,
          frames: ex85.frames,
          moreSpots: [{ spot: LOOK.middleSlide.target, lookFrom: ex85.at.slide }],
        },
        {
          id: "across",
          label: "Across a hundred (196)",
          spot: LOOK.across.target,
          lookFrom: ex196.at.between,
          frames: ex196.frames,
          moreSpots: [
            { spot: LOOK.acrossSlide.target, lookFrom: ex196.at.arcs },
            { spot: LOOK.acrossDigits.target, lookFrom: ex196.at.digitsLook! },
          ],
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
      {(introActive || showCheck) && <RoundTenCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const ROUND_BUCKETS = ["clear", "midpoint", "boundary", "threeDigit"] as const;
export const TEN_BUCKETS = [...ROUND_BUCKETS, "shortcut"] as const;
type RoundBucket = (typeof ROUND_BUCKETS)[number];

export function roundTenMake(targetBucket?: string): Problem {
  const bucket = (targetBucket as RoundBucket) ?? pick(ROUND_BUCKETS);
  // The last ten of a hundred also asks "Did the hundreds digit change?" (Yes or No, half each).
  // A 2-digit boundary number (96 → 100) has no hundreds digit, so it skips that question.
  const n = drawTen(bucket);
  return roundProblem(n, 10, bucket, { digits: bucket === "boundary" && n >= 100 });
}

export function jayTenMake(): Problem {
  return jayProblem(drawJayTen(), 10, "shortcut");
}

export const roundingNearestTen: Unit = {
  id: "roundingNearestTen",
  title: "Rounding to the Nearest Ten",
  goal: "Round a number to the nearest ten.",
  standard: "3.NBT.1",
  keyIdea: (
    <>
      <p>{pv("Which two tens is the number between? Find the middle.")}</p>
      <p>Before the middle: round down. Past the middle: round up. In the middle: round up.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Round to the nearest ten", make: roundTenMake, buckets: [...ROUND_BUCKETS], bucketNames: { clear: "Clearly closer", midpoint: "Right in the middle", boundary: "Near a hundred", threeDigit: "Three-digit number" } },
    { label: "Is Jay right?", make: jayTenMake, buckets: ["shortcut"] },
  ],
  requiredBuckets: [...TEN_BUCKETS],
  test: roundingNearestTenTest,
};
