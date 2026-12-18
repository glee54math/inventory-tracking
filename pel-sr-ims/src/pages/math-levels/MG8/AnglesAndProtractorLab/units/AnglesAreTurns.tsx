import { useState } from "react";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { MathText } from "../../../shared/components/MathText";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { WatchCarousel, AngleScene, aN, checkPic, coin, deg, degWords, hold, num, pick, pickOne, planVisual, randInt, shuffled, still } from "../apKit";
import { ProtractorTool } from "../diagrams/ProtractorTool";
import { CL, CLOCK_NUM, clockFrames, fillFrames, handDir, pairFrames, turnFrames, type PairAngle } from "../diagrams/u1Scenes";
import { rayLengthPair, type RayLengthKind } from "../lib/angleFacts";
import { anglesAreTurnsTest } from "./AnglesAreTurnsTest";

// ============================================================================
// Unit 1: Angles Are Turns (4.MD.5a, 4.MD.5b). Rebuilt 2026-12-17 to the current
// rules from the look (_planning/reviews/MG8_AnglesAndProtractorLab/look-2026-12-11.md).
// Mr. Lee did not answer the mockup; every decision is its Recommended option
// (lead call): 1A Lines, Angles & Shape Classification comes first, so ray, angle,
// vertex, right / acute / obtuse are recalled in one Watch tab and get their degrees;
// 2A the MG7 minute hand opens the unit; 3A turns past 180° live in this unit only;
// 12A colors; 13A the unit name.
// Watch numbers: quarter, half, three-quarter, full; 50°; 40° / 130° / 180°; 60°.
// Check numbers: 90 (+ 1/360), 3/4 → 270, 40 vs 70 → 40, 125 → obtuse → 35.
// ============================================================================

export const UNIT_ID = "whatIsAnAngle";

export const LOOK = {
  turn: { target: "u1-turn", label: "Watch: a turn makes an angle", say: "Look here. Count the quarter turns." },
  rays: { target: "u1-rays", label: "Watch: a turn makes an angle", say: "Look here. Where the hand starts and stops are two rays." },
  // Round 2, C2-01: Check Q1 ("A quarter turn is ☐°") looks here. This step has no 90 in it.
  four: { target: "u1-four", label: "Watch: a turn makes an angle", say: "Look here. A full turn is cut into 4 equal quarter turns." },
  deg: { target: "u1-deg", label: "Watch: 360 tiny turns", say: "Look here. A full turn is cut into 360 tiny turns. Each one is 1 degree." },
  n: { target: "u1-n", label: "Watch: 360 tiny turns", say: "Look here. In this example, the ray turns through 50 one-degree angles. That angle is 50 degrees." },
  quarter: { target: "u1-quarter", label: "Watch: 360 tiny turns", say: "Look here. 4 quarter turns make a full turn of 360 degrees." },
  kinds: { target: "u1-kinds", label: "Watch: right, acute, obtuse", say: "Look here. In this example, compare the angle with a right angle, 90 degrees." },
  long: { target: "u1-long", label: "Watch: long rays, the same turn", say: "Look here. Longer rays do not make a bigger turn." },
};

// ---------------------------------------------------------------------------
// WATCH
// ---------------------------------------------------------------------------

/** A: the minute hand turns (2A). */
function turnExample() {
  const s = new AngleScene({ ...CL, clock: true, rays: [{ id: "hand", dir: 90, len: 54, tone: "c" }] });
  const start = s.snap("The minute hand starts at 12.");
  const rays = (p: number) => [
    { id: "start", dir: 90, len: 54, label: "ray" },
    { id: "hand", dir: handDir(p), len: 54, tone: "c" as const, label: "ray" },
  ];
  const quarter = s.snap("It turns to 3. That is a quarter turn.", { rays: [{ id: "start", dir: 90, len: 54 }, { id: "hand", dir: 0, len: 54, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: 90, r: 30 }] });
  const two = s.snap("Where it started and where it stopped are two rays.", { rays: rays(1) });
  s.snap("The rays meet at one point, the vertex. They make an angle.", { ringVertex: true });
  const half = s.snap("Turn on to 6. That is a half turn.", { ringVertex: false, rays: rays(2).map((r) => ({ ...r, label: undefined })), wedges: [{ id: "t", from: -90, sweep: 180, r: 30 }] });
  s.snap("On to 9. That is a three-quarter turn.", { rays: rays(3).map((r) => ({ ...r, label: undefined })), wedges: [{ id: "t", from: -180, sweep: 270, r: 30 }] });
  s.snap("Back to 12. That is a full turn.", { rays: rays(4).map((r) => ({ ...r, label: undefined })), wedges: [{ id: "t", from: -270, sweep: 360, r: 30 }] });
  // Round 2, C2-01: the 4 equal quarter turns, with no degrees named (Check Q1's Look here).
  const four = s.snap("A full turn is 360°. It is cut into 4 equal quarter turns.", { wedges: [0, 1, 2, 3].map((i) => ({ id: i ? `q${i}` : "t", from: handDir(i + 1), sweep: 90, r: 30 + (i % 2) * 8, tone: i % 2 ? ("a" as const) : ("c" as const) })) }, { speak: "A full turn is 360 degrees. It is cut into 4 equal quarter turns." });
  return { frames: s.frames, at: { start, quarter, two, half, four } };
}

/** B: 360 tiny turns (4.MD.5a, 5b). */
function degreeExample() {
  const S = { w: 250, h: 230, cx: 125, cy: 115, R: 90 };
  const a = { id: "a", dir: 0, len: 104 };
  const s = new AngleScene({ ...S, circle: 88, rays: [a] });
  s.snap("Cut a full turn into 360 tiny equal turns.", { tiny: true });
  // C1-20: the "1°" note sits 10 px farther out from the ray. E1-11: one name, "one-degree angle", taught here.
  const one = s.snap("Each tiny turn is 1 degree. We write 1°.", { rays: [a, { id: "b", dir: 1, len: 104, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: 1, r: 80 }], notes: [{ x: S.cx + 86, y: S.cy - 28, text: "1°", tone: "c", size: 18 }] }, { speak: "Each tiny turn is 1 degree. We write 1 degree." });
  s.snap("A 1° turn makes a one-degree angle.", {}, { speak: "A 1 degree turn makes a one-degree angle." });
  s.snap(<MathText>1° is 1/360 of a full turn.</MathText>, {}, { speak: "1 degree is one three-hundred-sixtieth of a full turn." });
  const n = s.snap("Turn through 50 one-degree angles. The angle is 50°.", { rays: [a, { id: "b", dir: 50, len: 104, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: 50, r: 40, label: "50°" }], notes: [] }, { speak: "Turn through 50 one-degree angles. The angle is 50 degrees." });
  const quarter = s.snap("90 one-degree angles make a quarter turn. A quarter turn is 90°.", { rays: [a, { id: "b", dir: 90, len: 104, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: 90, r: 40, label: "90°" }] }, { speak: "90 one-degree angles make a quarter turn. A quarter turn is 90 degrees." });
  s.snap("4 quarter turns make a full turn.", {
    rays: [a, { id: "b", dir: 360, len: 104, tone: "c" }],
    wedges: [0, 1, 2, 3].map((i) => ({ id: i ? `q${i}` : "t", from: 90 * i, sweep: 90, r: 40, tone: i % 2 ? ("a" as const) : ("c" as const), label: "90°" })),
  }, { work: "90 + 90 + 90 + 90 = 360" });
  return { frames: s.frames, at: { one, n, quarter } };
}

/** Tab: the angle kinds from the last lab, now with degrees (1A). */
function kindsExample() {
  const K = { w: 300, h: 190, cx: 150, cy: 165, R: 110 };
  const base = { id: "a", dir: 0, len: 125 };
  const s = new AngleScene({ ...K, rays: [base, { id: "b", dir: 90, len: 125, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: 90, square: true }], checker: 0 });
  s.snap("A right angle is a square corner. Now we can say its size: 90°.", {}, { speak: "A right angle is a square corner. Now we can say its size: 90 degrees." });
  const r90 = { id: "r90", dir: 90, len: 110, dash: true, faint: true };
  const acute = s.snap("An acute angle is less than 90°.", { checker: null, rays: [base, r90, { id: "b", dir: 40, len: 125, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: 40, label: "40°" }] }, { speak: "An acute angle is less than 90 degrees." });
  s.snap("An obtuse angle is more than 90° and less than 180°.", { rays: [base, r90, { id: "b", dir: 130, len: 125, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: 130, label: "130°" }] }, { speak: "An obtuse angle is more than 90 degrees and less than 180 degrees." });
  s.snap("A half turn makes a straight line. A straight angle is 180°.", { rays: [base, { id: "b", dir: 180, len: 125, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: 180, label: "180°" }] }, { speak: "A half turn makes a straight line. A straight angle is 180 degrees." });
  return { frames: s.frames, at: { acute } };
}

/** Tab: long rays, the same turn (the big mistake: judging by the tips). */
function longExample() {
  const L = { w: 300, h: 232, cx: 40, cy: 215 };
  const rays = (len: number) => [
    { id: "a", dir: 0, len },
    { id: "b", dir: 60, len, tone: "c" as const },
  ];
  const s = new AngleScene({ ...L, rays: rays(80), wedges: [{ id: "t", from: 0, sweep: 60, r: 30, label: "60°" }] });
  s.snap("This angle is 60°.", {}, { speak: "This angle is 60 degrees." });
  const longer = s.snap("Make the rays longer. The tips move far apart.", { rays: rays(220) });
  s.snap("The turn did not change. It is still 60°.", { wedges: [{ id: "t", from: 0, sweep: 60, r: 30, label: "60°", ring: true }] }, { speak: "The turn did not change. It is still 60 degrees." });
  s.snap("Short rays, the same turn. Ray length does not change an angle.", { rays: rays(55), wedges: [{ id: "t", from: 0, sweep: 60, r: 26, label: "60°" }] });
  return { frames: s.frames, at: { longer } };
}

const exTurn = turnExample();
const exDeg = degreeExample();
const exKinds = kindsExample();
const exLong = longExample();

function Watch() {
  return (
    <WatchCarousel
      label="Watch"
      layout="pair"
      pairLabel="A turn makes an angle, then 360 tiny turns"
      examples={[
        { id: "turn", label: "A turn makes an angle", spot: LOOK.turn.target, lookFrom: exTurn.at.quarter, frames: exTurn.frames, moreSpots: [{ spot: LOOK.rays.target, lookFrom: exTurn.at.two }, { spot: LOOK.four.target, lookFrom: exTurn.at.four }] },
        {
          id: "deg",
          label: "360 tiny turns",
          spot: LOOK.deg.target,
          lookFrom: exDeg.at.one,
          frames: exDeg.frames,
          moreSpots: [
            { spot: LOOK.n.target, lookFrom: exDeg.at.n },
            { spot: LOOK.quarter.target, lookFrom: exDeg.at.quarter },
          ],
        },
        { id: "kinds", label: "Right, acute, obtuse", spot: LOOK.kinds.target, lookFrom: exKinds.at.acute, frames: exKinds.frames },
        { id: "long", label: "Long rays, the same turn", spot: LOOK.long.target, lookFrom: exLong.at.longer, frames: exLong.frames },
      ]}
    />
  );
}

/** Now you try: turn the violet ray by its dot (a sandbox; it never asks a Check number). */
function NowYouTry() {
  const [dir, setDir] = useState(30);
  const m = Math.round(dir);
  return (
    <div className="ap-try" data-readaloud-part>
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 800 }}>
        Now you try: turn the violet ray by its big dot.
      </ReadAloud>
      <ProtractorTool w={260} h={240} cx={130} cy={120} R={88} circle={84} zoom={1.5} rays={[{ id: "a", dir: 0, len: 100 }]} wedges={[{ from: 0, sweep: m, r: 34 }]} draw={{ start: 30 }} onChange={(t) => setDir(t.dir)} label="Turn the violet ray" />
      <ReadAloud as="p" style={{ margin: 0 }} data-tts-say={`The turn is ${degWords(m)}. That is ${m === 1 ? "one three-hundred-sixtieth" : `${m} three-hundred-sixtieths`} of a full turn.${m > 0 && m < 360 ? " " + (m === 90 ? "A right angle." : m === 180 ? "A straight angle." : m < 90 ? "An acute angle." : m < 180 ? "An obtuse angle." : "More than a half turn.") : ""}`}>
        <MathText>{`The turn is ${m}°. That is ${m}/360 of a full turn.`}</MathText>
        {m > 0 && m < 360 && <> {m === 90 ? "A right angle." : m === 180 ? "A straight angle." : m < 90 ? "An acute angle." : m < 180 ? "An obtuse angle." : "More than a half turn."}</>}
      </ReadAloud>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CHECK FOR UNDERSTANDING
// ---------------------------------------------------------------------------

const QUARTER_CHOICES = [
  { id: "1/4", label: <MathText>1/4</MathText> },
  { id: "1/2", label: <MathText>1/2</MathText> },
  { id: "3/4", label: <MathText>3/4</MathText> },
];

function Check({ onComplete }: { onComplete?: () => void }) {
  const q1 = clockFrames(1);
  const one = degreeTiny();
  const q2 = clockFrames(3);
  // C1-20: Angle B's rays 45 long so its turn shows; A's tips stay farther apart (the trap).
  const A: PairAngle = { base: 20, m: 40, len: 80 };
  const B: PairAngle = { base: 200, m: 70, len: 45 };
  const pr = pairFrames(A, B);
  const grow = growFrames(40);
  const t125 = tFrames(125);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="A full turn is 360°. A quarter turn is ☐°."
            answer={90}
            tone="c"
            picture={checkPic(q1.frames, { ask: q1.at.turned, from: q1.at.turned, to: q1.at.degs, hint: q1.at.counted })}
            nudge="A quarter turn is 1 of 4 equal turns. Share 360 into 4 equal parts."
            why={{ 360: "360° is the full turn. A quarter turn is 1 of 4 equal parts.", 4: "4 quarter turns make a full turn. How many degrees is each one?", 25: "25 is a quarter of 100. A full turn is 360°, not 100°." }}
            showText="Watch: 360 ÷ 4 = 90. A quarter turn is 90°."
            praise="Yes! A quarter turn is 90°."
            look={LOOK.four}
            then={[
              {
                prompt: "1° is one tiny turn. What part of a full turn is 1°?",
                answer: "1/360",
                options: shuffled([
                  { id: "1/360", label: <MathText>1/360</MathText> },
                  { id: "1/100", label: <MathText>1/100</MathText> },
                  { id: "1/90", label: <MathText>1/90</MathText> },
                ]),
                picture: checkPic(one.frames, { ask: one.at.cut, from: one.at.cut, to: one.at.one }),
                nudge: "A full turn is cut into 360 tiny equal turns. 1° is one of them.",
                why: { "1/100": "A full turn is not 100 tiny turns. It is 360.", "1/90": "90 tiny turns make a quarter turn, not a full turn." },
                showText: "Watch: 360 tiny turns make a full turn. 1° is 1 of the 360.",
                praise: <MathText>Yes! 1° is 1/360 of a full turn.</MathText>,
                look: LOOK.deg,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="The minute hand turns from 12 to 9. What part of a full turn is that?"
            picture={(m) => still(q2.frames, m === "wrong" ? q2.at.counted : q2.at.turned, "The minute hand turns from 12 to 9")}
            showPicture={checkPic(q2.frames, { ask: q2.at.turned, from: q2.at.turned, to: q2.at.counted })("show")}
            options={QUARTER_CHOICES}
            answer="3/4"
            why={{ "1/4": "From 12 to 3 is a quarter turn. The hand went on to 9. Count the quarter turns.", "1/2": "From 12 to 6 is a half turn. The hand went on to 9." }}
            showText="Watch: 12 to 3, 3 to 6, 6 to 9. That is 3 quarter turns."
            praise={<MathText>Yes! 12 to 9 is 3/4 of a full turn.</MathText>}
            look={LOOK.turn}
            then={[
              {
                prompt: "How many degrees did the hand turn? ☐°",
                answer: 270,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.counted, from: q2.at.counted, to: q2.at.degs }),
                nudge: "Each quarter turn is 90°. Add the 3 quarter turns.",
                why: { 90: "90° is one quarter turn. The hand turned 3 of them.", 180: "180° is a half turn. The hand turned one more quarter.", 360: "360° is a full turn. The hand stopped at 9." },
                showText: "Watch: 90 + 90 + 90 = 270.",
                praise: "Yes! 90 + 90 + 90 = 270. The hand turned 270°.",
                look: LOOK.quarter,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Which angle has more turn?"
            picture={(m) => still(pr.frames, m === "wrong" ? pr.at.ring : pr.at.ask, "Angle A and Angle B")}
            showPicture={checkPic(pr.frames, { ask: pr.at.ask, from: pr.at.ring, to: pr.at.labeled })("show")}
            options={[
              { id: "A", label: "Angle A" },
              { id: "B", label: "Angle B" },
              { id: "same", label: "They are the same" },
            ]}
            answer="B"
            why={{ A: "Angle A has longer rays, so its tips are far apart. Look at the turn between the rays.", same: "Look at the turns, not the rays. Is one turn wider?" }}
            showText="Watch: make the rays the same length. Angle B has more turn."
            praise="Yes! Angle B has more turn. Its rays are just shorter."
            look={LOOK.long}
            then={[
              {
                prompt: "Angle A is 40°. Make its rays twice as long. Now Angle A is ☐°.",
                answer: 40,
                tone: "c",
                picture: checkPic(grow.frames, { ask: grow.at.ask, from: grow.at.ask, to: grow.at.done }),
                nudge: "Longer rays do not turn more. Did the turn change?",
                why: { 80: "The rays are twice as long, but the turn is the same. 40° does not double.", 20: "Longer rays do not make the angle smaller." },
                showText: "Watch: the rays grow. The turn stays 40°.",
                praise: "Yes! It is still 40°. Ray length does not change an angle.",
                look: LOOK.long,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="An angle is made of 125 one-degree angles. How many degrees is it? ☐°"
            answer={125}
            tone="c"
            picture={checkPic(t125.frames, { ask: t125.at.ask, from: t125.at.ask, to: t125.at.turned }, { words: true })}
            nudge="Each one-degree angle is 1°. How many of them are there?"
            why={{ 1: "Each one-degree angle is 1°. There are 125 of them.", 360: "360° is a full turn. This angle is made of 125 one-degree angles." }}
            showText="Watch: 125 one-degree angles make 125°."
            praise="Yes! 125 one-degree angles make 125°."
            look={LOOK.n}
            then={[
              {
                prompt: "Is a 125° angle acute or obtuse?",
                answer: "obtuse",
                options: [
                  { id: "acute", label: "acute" },
                  { id: "obtuse", label: "obtuse" },
                ],
                picture: checkPic(t125.frames, { ask: t125.at.turned, from: t125.at.turned, to: t125.at.right }),
                nudge: "Compare it with a right angle, 90°. Is 125° more or less?",
                why: { acute: "An acute angle is less than 90°. 125° is more than 90°." },
                showText: "Watch: 125° goes past the right angle. It is obtuse.",
                praise: "Yes! 125° is more than 90°, so it is obtuse.",
                look: LOOK.kinds,
              },
              {
                prompt: "125° is ☐° more than a right angle.",
                answer: 35,
                tone: "b",
                picture: checkPic(t125.frames, { ask: t125.at.right, from: t125.at.right, to: t125.at.extra }),
                nudge: "A right angle is 90°. How far is it from 90 to 125?",
                why: { 55: "55 is 180 − 125. Compare with a right angle, 90°.", 125: "Take away the right angle, 90°.", 45: "Count on from 90: 100, 110, 120, then 5 more." },
                showText: "Watch: 125 − 90 = 35.",
                praise: "Yes! 125 − 90 = 35. It is 35° more than a right angle.",
                look: LOOK.kinds,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

/** The 1° picture for Check 1's follow-up. */
function degreeTiny() {
  const S = { w: 250, h: 230, cx: 125, cy: 115, R: 90 };
  const a = { id: "a", dir: 0, len: 104 };
  const s = new AngleScene({ ...S, circle: 88, tiny: true, rays: [a] });
  const cut = s.snap("A full turn is cut into 360 tiny equal turns.");
  const one = s.snap("Each tiny turn is 1°.", { rays: [a, { id: "b", dir: 1, len: 104, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: 1, r: 80 }], notes: [{ x: S.cx + 86, y: S.cy - 28, text: "1°", tone: "c", size: 18 }] }, { speak: "Each tiny turn is 1 degree." });
  return { frames: s.frames, at: { cut, one } };
}

/** Angle A's rays grow twice as long (Check 3's follow-up). */
function growFrames(m: number) {
  const S = { w: 260, h: 200, cx: 40, cy: 175 };
  const rays = (len: number) => [
    { id: "a", dir: 10, len },
    { id: "b", dir: 10 + m, len, tone: "c" as const },
  ];
  const s = new AngleScene({ ...S, rays: rays(90), wedges: [{ id: "t", from: 10, sweep: m, r: 30, label: `${m}°` }] });
  const ask = s.snap(`Angle A is ${m}°.`, {}, { speak: `Angle A is ${m} degrees.` });
  const done = s.snap(`The rays grow twice as long. The turn is still ${m}°.`, { rays: rays(180), wedges: [{ id: "t", from: 10, sweep: m, r: 30, label: `${m}°`, ring: true }] }, { speak: `The rays grow twice as long. The turn is still ${m} degrees.` });
  return { frames: s.frames, at: { ask, done } };
}

/**
 * An m° turn, then the right angle, then how far it is from the right angle (Check 4,
 * Practice "In between", round 1: also acute, for the Test's "How far is m° from a right angle?").
 */
function tFrames(m: number) {
  const S = { w: 280, h: 180, cx: 150, cy: 160 };
  const a = { id: "a", dir: 0, len: 125 };
  const s = new AngleScene({ ...S, rays: [a, { id: "b", dir: 0, len: 125, tone: "c" }] });
  const ask = s.snap("The violet ray starts on the black ray.");
  const turned = s.snap(`The violet ray turns through ${m} one-degree angles: ${m}°.`, { rays: [a, { id: "b", dir: m, len: 125, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: m, r: 30, label: `${m}°` }] }, { speak: `The violet ray turns through ${m} one-degree angles: ${m} degrees.` });
  const r90 = { id: "r90", dir: 90, len: 110, dash: true };
  const right = s.snap("The dashed ray makes a right angle, 90°.", { rays: [a, r90, { id: "b", dir: m, len: 125, tone: "c" }], wedges: [{ id: "q", from: 0, sweep: 90, square: true }, { id: "t", from: 0, sweep: m, r: 48, label: `${m}°` }] }, { speak: "The dashed ray makes a right angle, 90 degrees." });
  const d = Math.abs(m - 90);
  const extra =
    m > 90
      ? s.snap(`${m} − 90 = ${d}. It is ${d}° past the right angle.`, { wedges: [{ id: "q", from: 0, sweep: 90, square: true }, { id: "t", from: 90, sweep: d, r: 48, tone: "b", label: `${d}°` }] }, { speak: `${m} minus 90 is ${d}. It is ${d} degrees past the right angle.` })
      : s.snap(`90 − ${m} = ${d}. It is ${d}° less than a right angle.`, { wedges: [{ id: "t", from: 0, sweep: m, r: 30, label: `${m}°` }, { id: "x", from: m, sweep: d, r: 48, tone: "b", label: `${d}°` }] }, { speak: `90 minus ${m} is ${d}. It is ${d} degrees less than a right angle.` });
  return { frames: s.frames, at: { ask, turned, right, extra } };
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <NowYouTry />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <Check onComplete={onIntroDone} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// PRACTICE
// ---------------------------------------------------------------------------

export const U1_BUCKETS = ["turns", "between", "rayLength", "oneDegree"];
const FRACS = ["1/4", "1/2", "3/4", "a full turn"];
const TURN_NAME = ["", "a quarter turn", "a half turn", "a three-quarter turn", "a full turn"];

/** Benchmark turns: what part of a full turn, how many degrees, how many more to a full turn. Half the draws are words only (as on the Test). */
function turnsProblem(): Problem {
  const q = pickOne([1, 2, 3, 1, 2, 3, 4]);
  const m = 90 * q;
  const b = pickOne([0, 0, 30, 60, 90, 180, 270, 330]);
  const words = coin();
  const f = turnFrames(b, m);
  const steps: Step[] = [];
  // E1-09: the question is built from the same story (a clock story asks about the minute hand; never names the turn).
  const clock = words && q < 4 && coin();
  const s0 = randInt(0, 3);
  const degStep = deg(clock ? "How many degrees did the minute hand turn?" : words ? "How many degrees is it?" : "How many degrees is this turn?", m, {
    hint: "A full turn is 360°. Each quarter turn is 90°. Count the quarter turns.",
    explain: q === 1 ? "A quarter turn is 90°." : `${Array(q).fill(90).join(" + ")} = ${m}.`,
    // Round 3, C3-03: 90 on a bigger turn (one quarter counted) and the clock's minutes get their own lines.
    diagnose: (v) =>
      v === 360 && q < 4
        ? "360° is a full turn. This turn is only part of one."
        : v === 90 && q >= 2
          ? "That is one quarter turn. This turn is more. Count all the quarter turns."
          : v === 90 * (4 - q)
            ? "That is the rest of the turn. Count the quarter turns it made."
            : v === 25 * q
              ? "A full turn is 360°, not 100°."
              : clock && v === 15 * q
                ? `That is ${v} minutes. How many degrees did the hand turn?`
                : null,
  });
  let story = "";
  if (words) {
    if (clock) {
      // C1-01: a 270° clock turn is not "the short way".
      story = `The minute hand turns from ${CLOCK_NUM[s0]} to ${CLOCK_NUM[(s0 + q) % 4]}, the way a clock turns.`;
    } else story = `An angle is ${TURN_NAME[q]}.`;
    steps.push(degStep);
  } else {
    const fr = FRACS[q - 1];
    steps.push(
      pick("What part of a full turn is this?", FRACS, FRACS.indexOf(fr), {
        hint: "Find the dashed quarter lines. Count the quarter turns.",
        explain: q === 4 ? "Yes! It goes all the way around." : `Yes! It is ${q} quarter ${q === 1 ? "turn" : "turns"}.`,
        why: Object.fromEntries(FRACS.map((x, i) => [i, `Count the quarter turns again. ${x === "a full turn" ? "A full turn goes all the way around." : ""}`.trim()]).filter(([i]) => i !== FRACS.indexOf(fr))),
      }),
      degStep
    );
  }
  steps.push(
    q === 4
      ? num("How many quarter turns make a full turn?", 4, { hint: "Each quarter turn is 90°. How many 90s make 360?", explain: "90 + 90 + 90 + 90 = 360. 4 quarter turns." })
      : deg("How many more degrees make a full turn?", 360 - m, {
          hint: `A full turn is 360°. Count on from ${m} to 360.`,
          explain: `${m} + ${360 - m} = 360.`,
          diagnose: (v) => (v === m ? "That is the turn it already made. How much is left?" : v === 360 ? "360° is the whole full turn. Some of it is done." : null),
        })
  );
  // Round 2, C2-06: a clock story's hint and Show me use the clock (from the story's number, clockwise).
  if (clock) {
    const c = clockFrames(q, { start: s0 });
    const cPlan = [
      { ask: c.at.turned, from: c.at.turned, to: c.at.degs, hint: c.at.counted },
      { ask: c.at.restAsk, from: c.at.restAsk, to: c.at.restDone },
    ];
    hold(steps, c.frames, cPlan);
    return { title: "Turns", bucket: "turns", story, steps, visual: planVisual(c.frames, cPlan, { words, label: "The minute hand turns" }), wrapUp: `${cap1(TURN_NAME[q])} is ${m}°.` };
  }
  const pDeg = { ask: f.at.counted, from: f.at.counted, to: f.at.labeled, hint: f.at.counted };
  const plan = words
    ? [pDeg, { ask: f.at.restAsk, from: f.at.restAsk, to: f.at.restDone }]
    : [{ ask: f.at.ask, from: f.at.ask, to: f.at.counted, hint: f.at.counted }, pDeg, { ask: f.at.restAsk, from: f.at.restAsk, to: f.at.restDone }];
  hold(steps, f.frames, plan);
  return { title: "Turns", bucket: "turns", story, steps, visual: planVisual(f.frames, plan, { words, label: "A turn" }), wrapUp: `${cap1(TURN_NAME[q])} is ${m}°.` };
}

const cap1 = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

const RANGES = ["between 0° and 90°", "between 90° and 180°", "between 180° and 270°", "between 270° and 360°"];

const kOff = () => {
  let k = 0;
  do k = randInt(3, 15) * 5;
  while (k === 45);
  return k;
};

/**
 * A turn between two benchmarks (3A: up to 360° in this unit only). Round 1 (C1-09, E1-10,
 * E1 note): three ways, each with real work and no answer printed in its question:
 * - picture (1/2): which range, then the angle's size (or, from the black ray, how far to a right angle);
 *   below 180° half of them ask acute or obtuse first, from the picture (round 3, C3-04);
 * - story (1/4): a benchmark turn, then k° more (90 / 180 / 270 only), the range, the rest of a full turn;
 * - kind (1/4): acute or obtuse, then how far from a right angle (as on the Test, Q10).
 */
function betweenProblem(): Problem {
  const mode = pickOne(["pic", "pic", "story", "kind"] as const);
  if (mode === "kind") return kindProblem();
  const L = mode === "pic" ? pickOne([0, 90, 0, 90, 180, 270]) : pickOne([90, 180, 270]);
  const k = kOff();
  const m = L + k;
  const words = mode === "story";
  const f = turnFrames(0, m);
  const r = L / 90;
  // Round 2, C2-02 / E2-35: on the picture way the range line never says the angle's size (the next box asks it).
  // C2-04: every wrong range has its own reason (a far pick: the student saw only the small gap).
  const range = pick("Which is true about this angle?", RANGES, r, {
    hint: "Find the quarter lines: 90°, 180°, 270°. Which two does the violet ray sit between?",
    explain: words ? `Yes! ${m}° is ${RANGES[r]}.` : `Yes! The violet ray is ${RANGES[r]}.`,
    why: Object.fromEntries(
      [0, 1, 2, 3]
        .filter((i) => i !== r)
        .map((i) => [
          i,
          words
            ? i < r
              ? `${m}° is more than ${(i + 1) * 90}°.`
              : `${m}° is less than ${i * 90}°.`
            : i === r - 1
              ? "Count the quarter turns again."
              : i < r
                ? "The violet ray turned much farther. Look at the whole shaded turn, not the small gap."
                : i === r + 1
                  ? "The ray has not turned that far."
                  : "The violet ray did not turn that far. Count the quarter turns.",
        ])
    ),
  });
  const toFull = deg("How many more degrees make a full turn?", 360 - m, { hint: `A full turn is 360°. Count on from ${m}.`, explain: `${m} + ${360 - m} = 360.`, diagnose: (v) => (v === m ? "That is the turn so far. How much is left?" : null) });
  const steps: Step[] = [];
  let story = "";
  let plan;
  let frames = f.frames;
  if (words) {
    story = `The violet ray turns ${TURN_NAME[L / 90]} from the black ray. Then it turns ${k}° more.`;
    steps.push(
      deg("How many degrees is the angle?", m, {
        hint: `${cap1(TURN_NAME[L / 90])} is ${L}°. Add ${k} more.`,
        explain: `${L} + ${k} = ${m}.`,
        diagnose: (v) => (v === k + 100 * (L / 90) ? "A quarter turn is 90°, not 100°." : v === k ? `Add the ${L}° it turned first.` : null),
      }),
      range,
      toFull
    );
    plan = [
      { ask: f.at.counted, from: f.at.counted, to: f.at.labeled, hint: f.at.counted },
      { ask: f.at.labeled, from: f.at.ask, to: f.at.counted },
      { ask: f.at.restAsk, from: f.at.restAsk, to: f.at.restDone },
    ];
  } else {
    story = "The violet ray turned from the black ray.";
    const pRange = { ask: f.at.ask, from: f.at.ask, to: f.at.counted, hint: f.at.counted };
    // Round 3, C3-04: below 180°, half the draws ask acute or obtuse FIRST, from the picture alone (no
    // number in it: on the 90° path the next box asks the size), so the range picked before can't decide
    // it; the other half ask no kind (the "kind" draws ask it on their own).
    const kindFirst = L < 180 && coin();
    if (kindFirst)
      steps.push(
        pick("Is this angle acute or obtuse?", ["acute", "obtuse"], L === 0 ? 0 : 1, {
          hint: "Compare it with a right angle, a square corner.",
          explain: L === 0 ? "Yes! It is less than a right angle." : "Yes, you are correct! It is more than a right angle.",
          why: L === 0 ? { 1: "An obtuse angle is more than a right angle. This one is less." } : { 0: "An acute angle is less than a right angle. This one is more." },
        })
      );
    steps.push(range);
    const pKind = { ask: f.at.ask, from: f.at.ask, to: f.at.counted, hint: f.at.counted, frames: f.frames };
    if (L === 0) {
      // C1-09: the size is in the question (the picture shows no number).
      const t = tFrames(m);
      frames = t.frames;
      steps.push(
        deg(`This angle is ${m}°. How many more degrees would make a right angle?`, 90 - m, {
          hint: `A right angle is 90°. Count on from ${m} to 90.`,
          explain: `${m} + ${90 - m} = 90.`,
          diagnose: (v) => (v === m ? "That is the angle. How far is it to 90°?" : v === 180 - m ? "That would make a straight angle, 180°. Compare with 90°." : Math.abs(v - (90 - m)) === 10 ? "Close. Check the tens." : null),
        })
      );
      plan = [...(kindFirst ? [pKind] : []), { ...pRange, frames: f.frames }, { ask: t.at.turned, from: t.at.turned, to: t.at.extra, hint: t.at.right, frames: t.frames }];
    } else {
      steps.push(deg(`It turns ${k}° past the ${L}° line. How many degrees is the angle?`, m, { hint: `${L} + ${k}.`, explain: `${L} + ${k} = ${m}.`, diagnose: (v) => (v === k ? `Add the ${L}° it turned before that.` : Math.abs(v - m) === 10 ? "Close. Check the tens." : null) }));
      const pDeg = { ask: f.at.counted, from: f.at.counted, to: f.at.labeled };
      if (m < 180) plan = [...(kindFirst ? [pKind] : []), pRange, pDeg];
      else {
        steps.push(toFull);
        plan = [pRange, pDeg, { ask: f.at.restAsk, from: f.at.restAsk, to: f.at.restDone }];
      }
    }
  }
  hold(steps, frames, plan);
  return { title: "In between", bucket: "between", story, steps, visual: planVisual(f.frames, plan, { words, label: "A turn" }), wrapUp: `The angle is ${m}°.` };
}

/** "In between", words: acute or obtuse, then how far from a right angle (as on the Test, Q10). Each kind half the time. */
function kindProblem(): Problem {
  const acute = coin();
  let m = 0;
  do m = acute ? randInt(15, 85) : randInt(95, 175);
  while (Math.abs(m - 90) < 5 || m === 45); // 45 would print its own answer
  const d = Math.abs(m - 90);
  const t = tFrames(m);
  const steps: Step[] = [
    pick(`Is ${aN(m)} ${m}° angle acute or obtuse?`, ["acute", "obtuse"], acute ? 0 : 1, {
      hint: "Compare it with a right angle, 90°.",
      explain: acute ? `Yes! ${m}° is less than 90°.` : `Yes, you are correct! ${m}° is more than 90°.`,
      why: acute ? { 1: `An obtuse angle is more than 90°. ${m}° is less.` } : { 0: `An acute angle is less than 90°. ${m}° is more.` },
    }),
    deg(`How far is ${m}° from a right angle?`, d, {
      hint: "A right angle is 90°. Take the smaller number away from the bigger one.",
      explain: `${Math.max(m, 90)} − ${Math.min(m, 90)} = ${d}.`,
      diagnose: (v) => (v === m ? "That is the angle. How far is it from 90°?" : v === 180 - m ? "That is how far it is from a straight angle, 180°. Compare with 90°." : Math.abs(v - d) === 10 ? "Close. Check the tens." : null),
    }),
  ];
  const plan = [
    { ask: t.at.turned, from: t.at.turned, to: t.at.right, hint: t.at.right },
    { ask: t.at.right, from: t.at.right, to: t.at.extra },
  ];
  hold(steps, t.frames, plan);
  return { title: "In between", bucket: "between", story: "", steps, visual: planVisual(t.frames, plan, { words: true, label: `${AN1(m)} ${m}° angle` }), wrapUp: `${m}° is ${d}° ${acute ? "less than" : "more than"} a right angle.` };
}
const AN1 = (m: number) => (aN(m) === "an" ? "An" : "A");

/** Ray length (the trap: judging by how far apart the tips are). Every pair is drawn turned on the page. */
function rayLengthProblem(): Problem {
  const kind = pickOne<RayLengthKind>(["trap", "trap", "same", "control"]);
  const p = rayLengthPair(kind);
  const bA = randInt(0, 7) * 15;
  const bB = randInt(8, 20) * 15;
  const A: PairAngle = { base: bA, m: p.A.m, len: p.A.len * 0.62 };
  const B: PairAngle = { base: bB, m: p.B.m, len: p.B.len * 0.62 };
  const f = pairFrames(A, B);
  const ids = ["Angle A", "Angle B", "They are the same"];
  const right = p.bigger === "A" ? 0 : p.bigger === "B" ? 1 : 2;
  const longName = `Angle ${p.longer}`;
  const diff = Math.abs(p.A.m - p.B.m);
  const k = pickOne([2, 3]);
  const steps: Step[] = [
    pick("Which angle has more turn?", ids, right, {
      hint: "Look at the turn between the rays. Do not look at how far apart the tips are.",
      explain: right === 2 ? "Yes, you are correct! The turns are the same." : `Yes! ${ids[right]} has more turn.`,
      why: Object.fromEntries([0, 1, 2].filter((i) => i !== right).map((i) => [i, i < 2 && ids[i] === longName ? `${longName} has longer rays, so its tips are far apart. Look at the turn.` : "Look at the turns, not the rays. Make the rays the same length in your head."])),
    }),
    deg(`Angle A is ${p.A.m}°. Angle B is ${p.B.m}°. How many more degrees is the bigger angle? (Type 0 if they are the same.)`, diff, {
      hint: "Take the smaller angle away from the bigger one.",
      explain: diff ? `${Math.max(p.A.m, p.B.m)} − ${Math.min(p.A.m, p.B.m)} = ${diff}.` : "They are the same size. The answer is 0.",
      diagnose: (v) => (v === p.A.m + p.B.m ? "You added them. Take the smaller angle away from the bigger one." : null),
    }),
    deg(`The rays of Angle A get ${k} times as long. Now Angle A is ☐°.`, p.A.m, {
      hint: "Longer rays do not turn more. Did the turn change?",
      explain: `It is still ${p.A.m}°. Ray length does not change an angle.`,
      diagnose: (v) => (v === p.A.m * k ? `The rays are ${k} times as long, but the turn is the same.` : null),
    }),
  ];
  const plan = [
    { ask: f.at.ask, from: f.at.ring, to: f.at.labeled, hint: f.at.ring },
    { ask: f.at.labeled, from: f.at.labeled, to: f.at.labeled },
    { ask: f.at.labeled, from: f.at.labeled, to: f.at.labeled },
  ];
  hold(steps, f.frames, plan);
  return { title: "Ray length", bucket: "rayLength", story: "Two angles. Their rays are not the same length.", steps, visual: planVisual(f.frames, plan, { label: "Angle A and Angle B" }), wrapUp: "Ray length does not change an angle. Only the turn does." };
}

/** Fill a turn (one-degree angles): how many k° angles fill a quarter / half / three-quarter turn, then a full turn. */
function oneDegreeProblem(): Problem {
  const k = pickOne([1, 5, 10, 15, 20, 30, 45, 60]);
  const t1 = pickOne(([90, 180, 270] as const).filter((t) => t % k === 0));
  const words = coin();
  const f1 = fillFrames(k, t1);
  const f2 = fillFrames(k, 360);
  const name1 = TURN_NAME[t1 / 90];
  const steps: Step[] = [
    num(`How many ${k}° angles fill ${name1}?`, t1 / k, {
      hint: `${cap1(name1)} is ${t1}°. How many ${k}s make ${t1}?`,
      explain: k === 1 ? `${t1} one-degree angles fill ${name1}.` : `${t1} ÷ ${k} = ${t1 / k}.`,
      diagnose: (v) => (k > 1 && v === t1 ? `${cap1(name1)} is ${t1}°. Each angle is ${k}°.` : v === 360 / k ? "That fills a full turn. Fill just " + name1 + "." : null),
    }),
    num(`How many ${k}° angles fill a full turn?`, 360 / k, {
      hint: `A full turn is 360°. ${t1 === 180 ? "It is 2 half turns" : "It is 4 quarter turns"}.`,
      explain: k === 1 ? "360 one-degree angles fill a full turn." : `360 ÷ ${k} = ${360 / k}.`,
      diagnose: (v) => (k > 1 && v === 360 ? `A full turn is 360°. Each angle is ${k}°.` : v === t1 / k ? "That fills only part of the turn. Fill all of it." : null),
    }),
  ];
  const plan = [
    { ask: f1.at.ask, from: f1.at.ask, to: f1.at.count, frames: f1.frames },
    { ask: f2.at.ask, from: f2.at.ask, to: f2.at.count, frames: f2.frames },
  ];
  hold(steps, f1.frames, plan);
  return { title: "Fill a turn", bucket: "oneDegree", story: words ? `An angle is ${k}°.` : `This angle is ${k}°.`, steps, visual: planVisual(f1.frames, plan, { words, label: `${AN1(k)} ${k}° angle` }), wrapUp: `${360 / k} angles of ${k}° fill a full turn of 360°.` };
}

export const anglesAreTurns: Unit = {
  id: UNIT_ID,
  title: "Angles Are Turns",
  goal: "An angle is a turn. Measure it in degrees. A full turn is 360°.",
  standard: "4.MD.5a, 4.MD.5b",
  keyIdea: (
    <>
      <p>An angle is a turn between two rays that meet at a vertex.</p>
      <p>A full turn is 360 tiny turns. Each one makes a one-degree angle, 1°. Longer rays do not make a bigger turn.</p>
    </>
  ),
  preview: () => still(exTurn.frames, exTurn.at.quarter, "The minute hand turns a quarter turn"),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Turns", make: () => turnsProblem(), buckets: ["turns"] },
    { label: "In between", make: () => betweenProblem(), buckets: ["between"] },
    { label: "Ray length", make: () => rayLengthProblem(), buckets: ["rayLength"] },
    { label: "Fill a turn", make: () => oneDegreeProblem(), buckets: ["oneDegree"] },
  ],
  requiredBuckets: [...U1_BUCKETS],
  test: anglesAreTurnsTest,
};
