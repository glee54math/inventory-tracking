import { useState, type ReactNode } from "react";
import { ShowMe, Still } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { fillIn } from "../../../shared/components/groupsSentence";
import { customStep, pointing, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ComparePick, type Way } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { WatchCarousel, CHECKER, YN, aN, checkPic, claimRight, coin, deg, hold, num, pick, pickOne, planVisual, randInt, shuffled, still, yesNo } from "../apKit";
import { ProtractorTool, isPlaced } from "../diagrams/ProtractorTool";
import { RAY, WATCH, baseOf, neitherGeom, geomFor, startFor, colorWord, measureFrames, neitherFrames, neitherPair, otherOf, otherScale, rayOf, raysOf, setupFor, wedgeOf, type Setup } from "../diagrams/u2Scenes";
import { measureWithAProtractorTest } from "./MeasureWithAProtractorTest";

// ============================================================================
// Unit 2: Measure with a Protractor (4.MD.6, measure). Rebuilt 2026-12-17 (look +
// mockup in _planning/reviews/MG8_AnglesAndProtractorLab/; every decision is its
// Recommended option, Mr. Lee did not answer: lead call). 4A the student moves and
// turns the protractor (snaps; handles only, the page still scrolls); 5A "Find the 0
// on the black ray. Count up from it"; 6A blue / orange numbers everywhere, one
// one-color Watch tab; 7A "Neither ray on 0" is a required Compare ways bucket.
// Watch numbers: 40 (right), 130 (left), 67 (one color), 30 → 110 (neither on 0).
// Check numbers: 60, 145, 75 (place it yourself), 110.
// ============================================================================

export const UNIT_ID = "measuringWithAProtractor";
const JO = CHECKER.u2;

export const LOOK = {
  place: { target: "u2-place", label: "Watch: measure a 40° angle", say: "Look here. Put the center mark on the vertex. Turn the straight edge onto the black ray." },
  zero: { target: "u2-zero", label: "Watch: measure a 40° angle", say: "Look here. Find the 0 on the black ray. Count up from it." },
  check: { target: "u2-check", label: "Watch: measure a 130° angle", say: "Look here. Check it against a right angle." },
  other: { target: "u2-other", label: "Watch: measure a 130° angle", say: "Look here. In this example, the 0 on the black ray is on the orange numbers." },
  ones: { target: "u2-ones", label: "Watch: between the marks", say: "Look here. Count the tens, then the small marks." },
  neither: { target: "u2-neither", label: "Watch: black ray not on 0", say: "Look here. In this example, turn the protractor, or read both numbers and subtract." },
};

// Watch pictures keep their 330 px size (round 1: the student's own protractors are drawn bigger).
const ex40 = measureFrames({ rot: 0, scale: "inner", m: 40 }, { zoom: WATCH });
const ex130 = measureFrames({ rot: 0, scale: "outer", m: 130 }, { place: false, other: true, zoom: WATCH });
const ex67 = measureFrames({ rot: 0, scale: "inner", m: 67 }, { one: true, place: false, zoom: WATCH });
const exN = neitherFrames(30, 110, WATCH);

function Watch() {
  return (
    <WatchCarousel
      label="Watch"
      layout="pair"
      pairLabel="Measure 40°, then 130°"
      examples={[
        { id: "m40", label: "Measure a 40° angle", spot: LOOK.place.target, lookFrom: ex40.at.slide, frames: ex40.frames, moreSpots: [{ spot: LOOK.zero.target, lookFrom: ex40.at.zero }] },
        { id: "m130", label: "Measure a 130° angle", spot: LOOK.other.target, lookFrom: ex130.at.zero, frames: ex130.frames, moreSpots: [{ spot: LOOK.check.target, lookFrom: ex130.at.check }] },
        { id: "m67", label: "Between the marks (one color)", spot: LOOK.ones.target, lookFrom: ex67.at.count, frames: ex67.frames },
        { id: "neither", label: "Black ray not on 0 (two ways)", spot: LOOK.neither.target, lookFrom: exN.at.turn, frames: exN.frames },
      ]}
    />
  );
}

/** Now you try: place the protractor yourself (a sandbox: it says when it is on). */
function NowYouTry() {
  const s: Setup = { rot: 20, scale: "inner", m: 50 };
  const [on, setOn] = useState(false);
  return (
    <div className="ap-try" data-readaloud-part>
      <p style={{ margin: 0, fontWeight: 800 }}>Now you try: put the protractor on this angle.</p>
      <ProtractorTool {...geomFor(s, true)} rays={raysOf(s)} wedges={[wedgeOf(s)]} start={startFor(s, -1, -30)} onChange={(t) => setOn(isPlaced(t, [baseOf(s), rayOf(s)]))} label="Put the protractor on the angle" />
      <p className="small" style={{ margin: 0 }} role="status">
        {on ? "It is on! The center mark is on the vertex and the straight edge is on a ray. Now find the 0 on that ray." : "Slide the center mark onto the vertex. Then turn the straight edge onto a ray."}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CHECK FOR UNDERSTANDING
// ---------------------------------------------------------------------------

/**
 * Round 2, C2-04: reasons for the common reading slips on a Check reading (keyed by the typed
 * number): a tens slip (± 10) and a small-mark slip (within 9 of the angle). They name the ten to
 * count past, never the answer.
 */
function slipWhy(m: number, extra: Record<number, string> = {}): Record<number, string> {
  const t = Math.floor(m / 10) * 10;
  const out: Record<number, string> = {};
  for (let v = m - 9; v <= m + 9; v++) if (v !== m && v > 0) out[v] = m % 10 ? `Count the small marks again past ${t}. Each one is 1°.` : "Count the small marks again. Each one is 1°.";
  out[m - 10] = "Count the tens again.";
  out[m + 10] = "Count the tens again.";
  return { ...out, ...extra };
}

const NUMBER_CHOICES = [
  { id: "inner", label: "the blue numbers" },
  { id: "outer", label: "the orange numbers" },
];

function Check({ onComplete }: { onComplete?: () => void }) {
  const s60: Setup = { rot: 0, scale: "inner", m: 60 };
  const f60 = measureFrames(s60, { place: false });
  const s145: Setup = { rot: 0, scale: "outer", m: 145 };
  const f145 = measureFrames(s145, { place: false, other: true, vs90: true });
  const s75: Setup = { rot: 15, scale: "inner", m: 75 };
  const st75 = startFor(s75, 1);
  const f75 = measureFrames(s75, { from: st75 });
  const s110: Setup = { rot: 0, scale: "outer", m: 110 };
  const f110 = measureFrames(s110, { place: false, other: true });
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="Which numbers have their 0 on the black ray?"
            picture={(m) => still(f60.frames, m === "wrong" ? f60.at.zero : f60.at.angle, "A protractor on an angle")}
            showPicture={checkPic(f60.frames, { ask: f60.at.angle, from: f60.at.angle, to: f60.at.zero })("show")}
            options={NUMBER_CHOICES}
            answer="inner"
            why={{ outer: "Look at the end of the black ray. Which 0 sits there?" }}
            showText="Watch: the black ray goes through the blue 0."
            praise="Yes! The blue 0 is on the black ray."
            look={LOOK.zero}
            then={[
              {
                prompt: "What is the angle? ☐°",
                answer: 60,
                tone: "c",
                picture: checkPic(f60.frames, { ask: f60.at.zero, from: f60.at.zero, to: f60.at.read }),
                nudge: "Count up on the blue numbers from 0: 10, 20, 30, and on to the violet ray.",
                why: slipWhy(60, { 120: "120 is on the orange numbers. They start at the other end. Count from the blue 0." }),
                showText: "Watch: 10, 20, 30, 40, 50, 60. The angle is 60°.",
                praise: "Yes! The angle is 60°.",
                look: LOOK.zero,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Is this angle smaller or bigger than a right angle?"
            picture={(m) => still(f145.frames, m === "wrong" ? f145.at.vs90 : f145.at.angle, "A protractor on an angle")}
            showPicture={checkPic(f145.frames, { ask: f145.at.angle, from: f145.at.angle, to: f145.at.vs90 })("show")}
            options={[
              { id: "smaller", label: "smaller" },
              { id: "bigger", label: "bigger" },
            ]}
            answer="bigger"
            why={{ smaller: "A right angle is a square corner. Does the violet ray go past it?" }}
            showText="Watch: the violet ray goes past the right angle. It is bigger."
            praise="Yes! It is bigger than a right angle."
            look={LOOK.check}
            then={[
              {
                prompt: "What is the angle? ☐°",
                answer: 145,
                tone: "c",
                picture: checkPic(f145.frames, { ask: f145.at.angle, from: f145.at.zero, to: f145.at.read }),
                nudge: "The 0 on the black ray is on the orange numbers. Count up on them: 10, 20, and on.",
                why: slipWhy(145, { 35: "35 is on the blue numbers. They start at the other end. The angle is bigger than a right angle." }),
                showText: "Watch: count up on the orange numbers to 140, then 5 small marks: 145.",
                praise: "Yes! The angle is 145°. It is bigger than 90°, so it makes sense.",
                look: LOOK.other,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="Put the protractor on the angle. Then measure it. ☐°"
            answer={75}
            tone="c"
            picture={(m) =>
              m === "show" ? (
                checkPic(f75.frames, { ask: f75.at.angle, from: f75.at.angle, to: f75.at.read })("show")
              ) : m === "done" ? (
                <Still frames={f75.frames} k={f75.at.read} label="The protractor on the angle" />
              ) : (
                <ProtractorTool key="tool" {...geomFor(s75, true)} rays={raysOf(s75)} wedges={[wedgeOf(s75)]} start={st75} />
              )
            }
            nudge="Slide the center mark onto the vertex. Turn the straight edge onto the black ray. Find the 0 there and count up."
            why={slipWhy(75, { 105: "105 is on the orange numbers. Find the 0 on the black ray and count from it.", 90: "Is the violet ray on the right angle? Count again." })}
            showText="Watch: center on the vertex, edge on the black ray, then count from the blue 0: 75."
            praise="Yes! The angle is 75°."
            look={LOOK.place}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={`${JO} says: "Always read the blue numbers." Do you agree with ${JO}?`}
            showPicture={checkPic(f110.frames, { ask: f110.at.angle, from: f110.at.angle, to: f110.at.zero })("show")}
            options={YN}
            answer="no"
            why={{ yes: "Think of an angle with its black ray on the left. Is the 0 on that ray blue?" }}
            showText="Watch: here the 0 on the black ray is orange. Read the numbers whose 0 is on the black ray."
            praise="Yes, you are correct! The blue numbers do not always work. Read the numbers whose 0 is on the black ray."
            look={LOOK.other}
            then={[
              {
                prompt: "Measure this angle. ☐°",
                answer: 110,
                tone: "c",
                picture: checkPic(f110.frames, { ask: f110.at.angle, from: f110.at.zero, to: f110.at.read }),
                nudge: "Find the 0 on the black ray. Which numbers is it on? Count up on those.",
                why: slipWhy(110, { 70: `70 is on the blue numbers. That is what ${JO} would read. Count from the 0 on the black ray.` }),
                showText: "Watch: the 0 on the black ray is orange. Count up: 110.",
                praise: "Yes! The angle is 110°. It is more than a right angle, so it makes sense.",
                look: LOOK.other,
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
      <NowYouTry />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && (
        // Round 2, C2-03: the lab CSS draws this Check's protractors at the Practice size.
        <div className="ap-check-big">
          <Check onComplete={onIntroDone} />
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// PRACTICE
// ---------------------------------------------------------------------------

export const U2_BUCKETS = ["placed", "between", "placeIt", "compare"];

/** A labeled ten other than 90 (10 … 170). */
const labeledTen = () => {
  let m = 0;
  do m = randInt(1, 17) * 10;
  while (m === 90);
  return m;
};
/** Not a ten (between the marks), not 85-95. */
const offTen = () => {
  let m = 0;
  do m = randInt(5, 175);
  while (m % 10 === 0 || Math.abs(m - 90) < 6 || m === 45); // 45: "How far is 45° from a right angle?" would print its answer
  return m;
};

const readStep = (s: Setup, prompt = "What is the angle? ☐°") =>
  deg(prompt, s.m, {
    hint: `Find the 0 on the black ray. It is on the ${colorWord(s.scale)} numbers. Count up from it.`,
    explain: `The ${colorWord(s.scale)} numbers start at the black ray. The angle is ${s.m}°.`,
    diagnose: (v) => (v === otherOf(s) ? `${v} is on the ${colorWord(otherScale(s.scale))} numbers. They start at the other end. Count from the 0 on the black ray.` : Math.abs(v - s.m) === 10 ? "Count the tens again." : Math.abs(v - s.m) < 10 ? "Count the small marks again. Each one is 1°." : null),
  });

/** The protractor is on: which numbers, read it, acute or obtuse. A third of the draws: measure, then "Jo says…". */
function placedProblem(): Problem {
  const s = setupFor(labeledTen(), { slant: coin(1 / 3) });
  const f = measureFrames(s, { place: false, other: true });
  const claim = coin(1 / 3);
  let steps: Step[];
  let plan;
  if (claim) {
    const right = claimRight();
    const x = right ? s.m : otherOf(s);
    const readWord = right ? colorWord(s.scale) : colorWord(otherScale(s.scale));
    const order = shuffled(["blue", "orange"]);
    // Round 2, C2-13 / E2-46: no line before "Which numbers did Jo read?" names the color.
    const first = readStep(s);
    first.explain = `The angle is ${s.m}°.`;
    steps = [
      first,
      yesNo(`${JO} says the angle is ${x}°. Do you agree with ${JO}?`, right, { hint: "Compare with your answer.", explain: right ? `Yes! ${JO} read the numbers whose 0 is on the black ray.` : `Yes, you are correct! ${JO}'s number is not the angle.` }),
      pick(`Which numbers did ${JO} read?`, order.map((c) => `the ${c} numbers`), order.indexOf(readWord), {
        hint: `Find ${x} where the violet ray crosses. Is it blue or orange?`,
        explain: right ? `${JO} read the ${readWord} numbers. Their 0 is on the black ray.` : `${JO} read the ${readWord} numbers. They start at the other end.`,
      }),
    ];
    plan = [
      { ask: f.at.angle, from: f.at.zero, to: f.at.read, hint: f.at.zero },
      { ask: f.at.read, from: f.at.read, to: f.at.other },
      { ask: f.at.read, from: f.at.read, to: f.at.other },
    ];
  } else {
    const order = shuffled(["inner", "outer"] as const);
    steps = [
      pick("Which numbers have their 0 on the black ray?", order.map((c) => `the ${colorWord(c)} numbers`), order.indexOf(s.scale), {
        hint: "Look at the end of the black ray on the straight edge. Which 0 is there?",
        explain: `Yes! The ${colorWord(s.scale)} 0 is on the black ray.`,
      }),
      readStep(s),
      pick(`Is ${aN(s.m)} ${s.m}° angle acute or obtuse?`, ["acute", "obtuse"], s.m < 90 ? 0 : 1, {
        hint: "Compare it with a right angle, 90°.",
        explain: s.m < 90 ? `Yes! ${s.m}° is less than 90°.` : `Yes, you are correct! ${s.m}° is more than 90°.`,
      }),
    ];
    plan = [
      { ask: f.at.angle, from: f.at.angle, to: f.at.zero, hint: f.at.zero },
      { ask: f.at.zero, from: f.at.zero, to: f.at.read },
      { ask: f.at.read, from: f.at.read, to: f.at.check },
    ];
  }
  hold(steps, f.frames, plan);
  return { title: claim ? `Do you agree with ${JO}?` : "Read the protractor", bucket: "placed", story: claim ? "" : "The protractor is on the angle.", steps, visual: planVisual(f.frames, plan, { label: "A protractor on an angle" }), wrapUp: `The angle is ${s.m}°.` };
}

/** Between the marks: read to the whole degree, then how far from a right angle. */
function betweenProblem(): Problem {
  const s = setupFor(offTen(), { slant: coin(1 / 3) });
  const f = measureFrames(s, { place: false });
  const d = Math.abs(s.m - 90);
  const steps: Step[] = [
    readStep(s),
    deg(`How far is ${s.m}° from a right angle? ☐°`, d, { hint: `A right angle is 90°. Take the smaller number away from the bigger one: ${s.m} and 90.`, explain: `${Math.max(s.m, 90)} − ${Math.min(s.m, 90)} = ${d}.`, diagnose: (v) => (v === 180 - s.m ? "That is how far it is from a straight angle, 180°. Compare with 90°." : v === s.m ? "That is the angle. How far is it from 90°?" : Math.abs(v - d) === 10 ? "Close. Check the tens." : null) }),
  ];
  const plan = [
    { ask: f.at.angle, from: f.at.zero, to: f.at.read, hint: f.at.zero },
    { ask: f.at.read, from: f.at.read, to: f.at.check },
  ];
  hold(steps, f.frames, plan);
  return { title: "Between the marks", bucket: "between", story: "The protractor is on the angle.", steps, visual: planVisual(f.frames, plan, { label: "A protractor on an angle" }), wrapUp: `The angle is ${s.m}°.` };
}

/** The tool picture for a "place it yourself" step: the iPad protractor, then a still once it is done. */
function toolVisual(s: Setup, frames: ReturnType<typeof measureFrames>, start: { rot: number; dx: number; dy: number }) {
  return (done: number, help?: VisualHelp): ReactNode => {
    if (help?.showMe && help.step === 0) return <ShowMe frames={frames.frames} from={frames.at.angle} to={frames.at.read} />;
    if (done >= 1) return <Still frames={frames.frames} k={frames.at.read} label="The protractor on the angle" />;
    return (
      <div>
        <ProtractorTool key="tool" {...geomFor(s, true)} rays={raysOf(s)} wedges={[wedgeOf(s)]} start={start} />
        {pointing(help, 0) && <p className="small" style={{ margin: "4px 0 0", color: "var(--qc-text)" }}>Center on the vertex. Straight edge on the black ray.</p>}
      </div>
    );
  };
}

/** Place it yourself (4A): move and turn the protractor, read the angle, then the other numbers there. */
function placeItProblem(): Problem {
  const s = setupFor(coin() ? labeledTen() : offTen(), { slant: coin(2 / 3) });
  const start = startFor(s, pickOne([-1, 1]), pickOne([-30, -20, 20, 30]));
  const f = measureFrames(s, { other: true, from: start });
  const steps: Step[] = [
    readStep(s, "Put the protractor on the angle. Then measure it. ☐°"),
    num(`The ${colorWord(otherScale(s.scale))} numbers show ☐ at the violet ray.`, otherOf(s), {
      hint: `Find the violet ray. Read the ${colorWord(otherScale(s.scale))} number there.`,
      explain: `${otherOf(s)}. Those numbers do not start at the black ray, so ${otherOf(s)} is not the angle.`,
      diagnose: (v) => (v === s.m ? "That is the angle. Read the number in the other color at the violet ray." : Math.abs(v - otherOf(s)) === 10 ? "Count the tens again." : null),
    }),
  ];
  steps[0].showMeHoldMs = 9000;
  return { title: "Place it yourself", bucket: "placeIt", story: "", steps, visual: toolVisual(s, f, start), wrapUp: `The angle is ${s.m}°. The ${otherOf(s)} on the other numbers is not the angle.` };
}

/** Compare ways (7A): neither ray on 0. Way 1 turn the protractor; way 2 read both and subtract; then pick a way and a true reason. */
function compareProblem(): Problem {
  const tens = coin();
  let a = 0;
  let b = 0;
  do {
    [a, b] = neitherPair();
  } while (tens ? a % 10 !== 0 || b % 10 !== 0 : a % 10 === 0 && b % 10 === 0);
  const m = b - a;
  const f = neitherFrames(a, b);
  const ways: [Way, Way] = [
    {
      name: "Turn the protractor",
      phrase: "turning the protractor",
      reasons: shuffled([
        { text: "It reads just one number.", ok: true },
        { text: "It counts up from 0.", ok: true },
        { text: "It leaves the protractor still.", ok: false },
        { text: "It subtracts two numbers.", ok: false },
      ]),
    },
    {
      name: "Read both and subtract",
      phrase: "reading both numbers",
      reasons: shuffled([
        { text: "It leaves the protractor still.", ok: true },
        ...(tens ? [{ text: "Both rays are on tens, so it is easy to subtract.", ok: true }] : []),
        { text: "It reads just one number.", ok: false },
        { text: "It turns the protractor.", ok: false },
      ]),
    },
  ];
  const way1 = deg("Way 1: turn the protractor so a 0 sits on the black ray. What is the angle? ☐°", m, {
    hint: "Turn the protractor by the round handle until its straight edge is on the black ray. Count up from that 0.",
    explain: `The angle is ${m}°.`,
    diagnose: (v) => (v === b ? `${b} is where the violet ray crosses now. The 0 is not on the black ray yet.` : null),
  });
  way1.hideDoneUntil = 3;
  const pickWay = customStep({ prompt: "Compare the two ways.", hint: "", explain: "Both ways give the same angle." }, (onDone) => <ComparePick ways={ways} onDone={() => onDone()} />, "You picked a way.");
  pickWay.noHint = true;
  const steps: Step[] = [
    way1,
    fillIn("Way 2: leave the protractor still. Read the blue numbers.", ["Black ray: ", { blank: a }, ". Violet ray: ", { blank: b }, "."], {
      hint: "Find where each ray crosses the blue numbers. Count the small marks past the ten.",
      explain: `The black ray is at ${a}. The violet ray is at ${b}.`,
      // Round 2, C2-04: the common slips get their own lines (not the shared fill-in line).
      diagnose: (v) =>
        v[0] === b && v[1] === a
          ? "Switch them. The first box is the black ray."
          : v[0] === 180 - a || v[1] === 180 - b
            ? "Read the blue numbers."
            : (v[0] !== null && Math.abs(v[0] - a) === 10) || (v[1] !== null && Math.abs(v[1] - b) === 10)
              ? "Count the tens again."
              : (v[0] !== null && v[0] !== a && Math.abs(v[0] - a) < 10) || (v[1] !== null && v[1] !== b && Math.abs(v[1] - b) < 10)
                ? "Count the small marks again. Each one is 1°."
                : null,
    }),
    deg("Subtract. What is the angle? ☐°", m, { hint: `${b} − ${a}.`, explain: `${b} − ${a} = ${m}.`, diagnose: (v) => (v === a + b ? "You added them. Take the smaller number away." : Math.abs(v - m) === 10 ? "Subtract again. Check the tens." : null) }),
    pickWay,
  ];
  steps[0].showMeHoldMs = 6000;
  const plan2 = planVisual(f.frames, [
    { ask: f.at.ask, from: f.at.turn, to: f.at.way1 },
    { ask: f.at.back, from: f.at.back, to: f.at.readB, hint: f.at.readA },
    { ask: f.at.readB, from: f.at.readB, to: f.at.sub },
    { ask: f.at.sub, from: f.at.sub, to: f.at.sub },
  ]);
  return {
    title: "Compare ways",
    bucket: "compare",
    story: "The black ray is not on a 0. Do it both ways. Way 1: turn the protractor. Way 2: read both numbers and subtract.",
    steps,
    visual: (done, help) => {
      if (done === 0 && !(help?.showMe && help.step === 0))
        return <ProtractorTool key="tool" {...neitherGeom(a, b)} rays={[{ id: "a", dir: a, len: RAY }, { id: "b", dir: b, len: RAY, tone: "c" }]} wedges={[{ from: a, sweep: m, r: 30 }]} start={{ rot: 0, dx: 0, dy: 0 }} />;
      return plan2(done, help);
    },
    wrapUp: `Both ways give ${m}°.`,
  };
}

export const measureWithAProtractor: Unit = {
  id: UNIT_ID,
  title: "Measure with a Protractor",
  goal: "Put a protractor on an angle. Read it in whole degrees.",
  standard: "4.MD.6",
  keyIdea: (
    <>
      <p>Put the center mark on the vertex. Put the straight edge on the black ray.</p>
      <p>Find the 0 on the black ray. Count up from it: tens first, then the small marks. Check it against a right angle.</p>
    </>
  ),
  preview: () => <Still frames={ex40.frames} k={ex40.at.read} label="A protractor measuring 40°" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Read the protractor", make: () => placedProblem(), buckets: ["placed"] },
    { label: "Between the marks", make: () => betweenProblem(), buckets: ["between"] },
    { label: "Place it yourself", make: () => placeItProblem(), buckets: ["placeIt"] },
    { label: "Compare ways", make: () => compareProblem(), buckets: ["compare"] },
  ],
  requiredBuckets: [...U2_BUCKETS],
  test: measureWithAProtractorTest,
};

