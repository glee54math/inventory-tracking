import { useState } from "react";
import { Still } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { fillIn } from "../../../shared/components/groupsSentence";
import { customStep, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ComparePick, type Way } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { WatchCarousel, CHECKER, YN, storyThing, checkPic, claimRight, coin, deg, hold, pickOne, planVisual, randInt, samSlip, shuffled, yesNo } from "../apKit";
import { PartsStill, addFrames, doorFrames, missingFrames, overlapFrames, threeFrames } from "../diagrams/u4Scenes";
import { addAndFindAnglesTest } from "./AddAndFindAnglesTest";

// ============================================================================
// Unit 4: Add Angles and Find Missing Angles (4.MD.7). Rebuilt 2026-12-17; every
// decision is its Recommended option (Mr. Lee did not answer the mockup: lead call).
// Parts blue / orange, the whole violet (12A); the unknown is n and the student types
// the equation "☐ + n = ☐" (10A); "find the missing part" is a required Compare ways
// bucket: subtract or count up (8A); overlap is one Watch step only (11A).
// Watch numbers: 30 + 45 = 75; 120 = 50 + n (n = 70); hidden 90 = 35 + n; hidden
// 180 = 130 + n; a door 25 then 40. Check numbers: 35 + 45; 150 = 60 + n; Sam (110, 45);
// right angle with 28.
// ============================================================================

export const UNIT_ID = "angleAddition";
const SAM = CHECKER.u4;

export const LOOK = {
  add: { target: "u4-add", label: "Watch: parts add up", say: "Look here. In this example, add the two parts to get the whole." },
  missing: { target: "u4-missing", label: "Watch: a missing part", say: "Look here. In this example, write part + n = whole. Then count up or subtract." },
  hidden: { target: "u4-hidden", label: "Watch: hidden wholes", say: "Look here. A square corner is 90°. A straight line is 180°." },
  story: { target: "u4-story", label: "Watch: a story", say: "Look here. In this example, the door opens 25 degrees, then 40 degrees more." },
};

const exAdd = addFrames(0, 30, 45);
const exMiss = missingFrames(0, 120, 50);
const exH90 = missingFrames(0, 90, 35, { hidden: true });
const exH180 = missingFrames(0, 180, 130, { hidden: true });
const exDoor = doorFrames();
const exOver = overlapFrames();

function Watch() {
  return (
    <WatchCarousel
      label="Watch"
      layout="pair"
      pairLabel="Parts add up, then a missing part"
      examples={[
        { id: "add", label: "Parts add up to the whole", spot: LOOK.add.target, lookFrom: exAdd.at.add, frames: exAdd.frames },
        { id: "miss", label: "A missing part, n", spot: LOOK.missing.target, lookFrom: exMiss.at.eq, frames: exMiss.frames },
        { id: "h90", label: "Hidden wholes: 90°", spot: LOOK.hidden.target, lookFrom: exH90.at.hidden, frames: exH90.frames },
        { id: "h180", label: "Hidden wholes: 180°", frames: exH180.frames },
        { id: "door", label: "A story", spot: LOOK.story.target, lookFrom: exDoor.at.one, frames: exDoor.frames },
        { id: "over", label: "Overlap", frames: exOver.frames },
      ]}
    />
  );
}

// ---------------------------------------------------------------------------
// CHECK FOR UNDERSTANDING
// ---------------------------------------------------------------------------

function Check({ onComplete }: { onComplete?: () => void }) {
  const f1 = addFrames(0, 35, 45);
  const f2 = missingFrames(0, 150, 60);
  const f3 = missingFrames(0, 110, 45);
  const f4 = missingFrames(0, 90, 28, { hidden: true });
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="The blue part is 35°. The orange part is 45°. What is the whole angle? ☐°"
            answer={80}
            tone="c"
            picture={checkPic(f1.frames, { ask: f1.at.two, from: f1.at.two, to: f1.at.add })}
            nudge="The parts sit side by side. Add them."
            why={{ 10: "You subtracted. The whole is both parts together." }}
            showText="Watch: 35 + 45 = 80."
            praise="Yes! 35 + 45 = 80. The whole is 80°."
            look={LOOK.add}
            then={[
              {
                prompt: "How many more degrees would make a right angle? ☐°",
                answer: 10,
                tone: "c",
                nudge: "A right angle is 90°. How far is 80 from 90?",
                why: { 170: "You added. Count up from 80 to 90." },
                showText: "Watch: 80 + 10 = 90.",
                praise: "Yes! 80 + 10 = 90.",
                look: LOOK.hidden,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            // Round 2, E2-43: the story, then the step on its own line.
            prompt={
              <>
                The whole angle is 150°. One part is 60°. The other part is n.
                <span style={{ display: "block" }}>Write the equation. ☐ + n = ☐</span>
              </>
            }
            answer="60 + n = 150"
            pair=" + n = "
            picture={checkPic(f2.frames, { ask: f2.at.ask, from: f2.at.ask, to: f2.at.eq })}
            nudge="Part + n = whole. Which number is the whole?"
            why={{ "150 + n = 60": "Switch them. The whole goes after the = sign.", "90 + n = 150": "That number is the part you are looking for. The first box is the part you know, the one with a number on it." }}
            showText="Watch: 60 + n = 150."
            praise="Yes! 60 + n = 150."
            look={LOOK.missing}
            then={[
              {
                prompt: "Find n. ☐°",
                answer: 90,
                tone: "b",
                picture: checkPic(f2.frames, { ask: f2.at.eq, from: f2.at.eq, to: f2.at.sub }),
                nudge: "Count up from 60 to 150, or take 60 away from 150.",
                why: { 210: "You added the whole and the part. n is a part, so it is less than 150." },
                showText: "Watch: 150 − 60 = 90.",
                praise: "Yes! n = 90°. 60 + 90 = 150.",
                look: LOOK.missing,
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
                The whole is 110°. One part is 45°. The other part is n.
                <span style={{ display: "block" }}>
                  {SAM} adds the numbers he sees. He says n = 155. Do you agree with {SAM}?
                </span>
              </>
            }
            picture={() => <PartsStill parts={[45, 65]} labels={["45°", "n"]} whole="110°" label="The whole 110°, one part 45°, the other part n" />}
            showPicture={checkPic(f3.frames, { ask: f3.at.ask, from: f3.at.ask, to: f3.at.eq })("show")}
            options={YN}
            answer="no"
            why={{ yes: "n is a part of 110°. Can a part be bigger than the whole?" }}
            showText="Watch: 45 + n = 110. n is a part, so it is less than 110."
            praise={`Yes, you are correct! ${SAM} added. A part is less than the whole.`}
            look={LOOK.missing}
            then={[
              {
                prompt: "What is n? ☐°",
                answer: 65,
                tone: "b",
                picture: checkPic(f3.frames, { ask: f3.at.eq, from: f3.at.eq, to: f3.at.sub }),
                nudge: "45 + n = 110. Count up from 45, or subtract.",
                why: { 155: `That is what ${SAM} did. Take 45 away from 110.` },
                showText: "Watch: 110 − 45 = 65.",
                praise: "Yes! n = 65°. 45 + 65 = 110.",
                look: LOOK.missing,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={
              <>
                This is a right angle. One part is 28°. The other part is n.
                <span style={{ display: "block" }}>Write the equation. ☐ + n = ☐</span>
              </>
            }
            answer="28 + n = 90"
            pair=" + n = "
            picture={checkPic(f4.frames, { ask: f4.at.ask, from: f4.at.hidden, to: f4.at.eq })}
            nudge="Part + n = whole. The whole is a right angle."
            why={{ "28 + n = 180": "This is a square corner, not a straight line.", "90 + n = 28": "Switch them. The whole goes after the = sign.", "62 + n = 90": "That number is the part you are looking for. The first box is the part you know, the one with a number on it." }}
            showText="Watch: the whole is 90°. 28 + n = 90."
            praise="Yes! 28 + n = 90."
            look={LOOK.hidden}
            then={[
              {
                prompt: "What is n? ☐°",
                answer: 62,
                tone: "b",
                picture: checkPic(f4.frames, { ask: f4.at.eq, from: f4.at.eq, to: f4.at.sub }),
                nudge: "Count up from 28 to 90, or take 28 away from 90.",
                why: { 152: "180 is a straight angle. This is a square corner: 90°.", 118: "You added. n is a part of 90." },
                showText: "Watch: 90 − 28 = 62.",
                praise: "Yes! n = 62°. 28 + 62 = 90.",
                look: LOOK.hidden,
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
      {(introActive || showCheck) && <Check onComplete={onIntroDone} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// PRACTICE
// ---------------------------------------------------------------------------

export const U4_BUCKETS = ["whole", "missingCompare", "missing", "three", "story"];

const part = (lo = 12, hi = 85) => randInt(lo, hi);

/** The equation part + n = whole, typed (10A). */
const eqStep = (k: number, w: number) =>
  fillIn("Write the equation.", [{ blank: k }, " + n = ", { blank: w }], {
    hint: "Part + n = whole. The whole goes after the = sign.",
    explain: `${k} + n = ${w}.`,
    // Round 2, E2-36: the reason names neither this box's answer nor n.
    diagnose: (v) => (v[0] === w && v[1] === k ? "Switch them. The whole goes after the = sign." : v[0] === w - k && v[1] === w ? "That number is the part you are looking for. The first box is the part you know, the one with a number on it." : v[1] === w + k || v[1] === w - k ? "The second box is the whole." : null),
  });
const nStep = (k: number, w: number) =>
  deg("n = ☐°", w - k, {
    hint: `Count up from ${k} to ${w}, or take ${k} away from ${w}.`,
    explain: `${w} − ${k} = ${w - k}.`,
    tone: "b",
    // Round 2, C2-04: a tens slip gets its own line.
    diagnose: (v) => (v === w + k ? "You added. n is a part, so it is less than the whole." : v === k ? "That is the part you know. n is the other part." : Math.abs(v - (w - k)) === 10 ? "Count the tens again." : null),
  });

/** Parts → the whole, then the equation. Half the draws words only. */
function wholeProblem(): Problem {
  let a = 0;
  let b = 0;
  do {
    a = part();
    b = part();
  } while (a + b > 170 || a === b);
  const w = a + b;
  const words = coin();
  const f = addFrames(pickOne([0, 0, 20]), a, b);
  const steps: Step[] = [
    deg(words ? "What is the whole angle? ☐°" : "The parts sit side by side. What is the whole angle? ☐°", w, { hint: "Add the parts.", explain: `${a} + ${b} = ${w}.`, diagnose: (v) => (v === Math.abs(a - b) ? "You subtracted. The whole is both parts together." : Math.abs(v - w) === 10 ? "Add the tens again." : null) }),
    fillIn("Write the equation.", [{ blank: a }, " + ", { blank: b }, " = ", { blank: w }], {
      hint: "Part + part = whole.",
      explain: `${a} + ${b} = ${w}.`,
      accept: (v) => v[2] === w && ((v[0] === a && v[1] === b) || (v[0] === b && v[1] === a)),
      // Round 2, C2-04.
      diagnose: (v) => (v[0] === w || v[1] === w ? "The whole goes after the = sign. The parts go before it." : v[2] !== null && v[2] !== w ? "The last box is the whole: both parts added." : null),
    }),
  ];
  const plan = [
    { ask: f.at.two, from: f.at.two, to: f.at.add },
    { ask: f.at.add, from: f.at.add, to: f.at.add },
  ];
  return {
    title: "Add the parts",
    bucket: "whole",
    story: words ? `Two angles sit side by side. One is ${a}°. The other is ${b}°.` : "",
    steps,
    visual: words ? () => null : planVisual(f.frames, plan, { label: "Two angles side by side" }),
    wrapUp: `The whole is ${w}°.`,
  };
}

/** Compare ways (8A): the missing part by subtracting, and by counting up. Then pick a way and a true reason. */
function missingCompareProblem(): Problem {
  let w = 0;
  let k = 0;
  do {
    w = randInt(5, 17) * 10;
    k = randInt(12, w - 12);
  } while (k % 10 === 0 || Math.ceil(k / 10) * 10 >= w);
  const n = w - k;
  const t = Math.ceil(k / 10) * 10;
  const f = missingFrames(0, w, k);
  const ways: [Way, Way] = [
    {
      name: "Subtract",
      phrase: "subtracting",
      reasons: shuffled([
        { text: "It is one subtraction.", ok: true },
        { text: "It is one equation.", ok: true },
        { text: "It jumps to a ten first.", ok: false },
        { text: "It adds two jumps.", ok: false },
      ]),
    },
    {
      name: "Count up",
      phrase: "counting up",
      reasons: shuffled([
        { text: "It jumps to a ten first, so the numbers are easy.", ok: true },
        { text: "It adds two jumps.", ok: true },
        { text: "It is one subtraction.", ok: false },
        { text: "It takes the part away from the whole.", ok: false },
      ]),
    },
  ];
  const way1 = fillIn("Way 1: subtract.", [{ blank: w }, " − ", { blank: k }, " = ", { blank: n }], {
    hint: `Take the part, ${k}, away from the whole, ${w}.`,
    explain: `${w} − ${k} = ${n}.`,
    diagnose: (v) => (v[0] === k && v[1] === w ? "Start with the whole, the bigger number." : null),
  });
  way1.hideDoneUntil = 2;
  const way2 = fillIn(`Way 2: count up from ${k} to ${t}, then to ${w}.`, [{ blank: t - k }, " + ", { blank: w - t }, " = ", { blank: n }], {
    hint: `From ${k} to ${t} is a small jump. From ${t} to ${w}, count by tens.`,
    explain: `${t - k} + ${w - t} = ${n}.`,
    // Round 2, C2-04: the jumps, not the numbers you land on.
    diagnose: (v) => (v[0] === t || v[1] === w ? `Write the size of each jump, not the number you land on.` : v[0] !== null && v[0] !== t - k && v[0] < 10 ? `Count again from ${k} to ${t}.` : v[1] !== null && Math.abs(v[1] - (w - t)) === 10 ? "Count the tens again." : null),
  });
  const pickWay = customStep({ prompt: "Compare the two ways.", hint: "", explain: "Both ways give the same n." }, (onDone) => <ComparePick ways={ways} onDone={() => onDone()} />, "You picked a way.");
  pickWay.noHint = true;
  const steps: Step[] = [way1, way2, pickWay];
  const plan = [
    { ask: f.at.eq, from: f.at.eq, to: f.at.sub },
    { ask: f.at.eq, from: f.at.eq, to: f.at.count },
    { ask: f.at.sub, from: f.at.sub, to: f.at.sub },
  ];
  return {
    title: "Compare ways",
    bucket: "missingCompare",
    story: `The whole angle is ${w}°. One part is ${k}°. The other part is n. Find n both ways.`,
    steps,
    visual: planVisual(f.frames, plan, { label: "A whole angle with one part missing" }),
    wrapUp: `Both ways: n = ${n}°.`,
  };
}

/**
 * A missing part: a labeled whole, a right angle or a straight angle. A third of the draws: "Sam
 * says n = …". Round 1 (C1-07): when Sam is right, the next box asks the equation (never his n
 * again); his wrong n is one of three real slips (added, a tens slip, the part copied).
 */
function missingProblem(): Problem {
  const kind = pickOne(["labeled", "right", "straight"] as const);
  const w = kind === "right" ? 90 : kind === "straight" ? 180 : randInt(6, 17) * 10 + pickOne([0, 5]);
  const k = randInt(12, w - 12);
  const n = w - k;
  const f = missingFrames(pickOne([0, 0, 15]), w, k, { hidden: kind !== "labeled" });
  const claim = coin(1 / 3);
  let steps: Step[];
  const pEq = { ask: f.at.ask, from: f.at.hidden, to: f.at.eq };
  const pN = { ask: f.at.eq, from: f.at.eq, to: f.at.sub };
  let plan = [pEq, pN];
  if (claim) {
    const right = claimRight();
    const sl = samSlip(k, w);
    const x = right ? n : sl.x;
    // Round 2, C2-09: a right Sam gets no numbers (the next box asks for them).
    const why = right ? `Yes! ${SAM} is right.` : sl.slip === "added" ? `Yes, you are correct! ${SAM} added. A part is less than the whole.` : sl.slip === "tens" ? `Yes, you are correct! ${k} + ${x} = ${k + x}, not ${w}.` : `Yes, you are correct! ${SAM} copied the part you know. n is the other part.`;
    steps = [yesNo(`${SAM} says n = ${x}°. Do you agree with ${SAM}?`, right, { hint: `Add ${k} and ${SAM}'s n. Do you get the whole?`, explain: why }), right ? eqStep(k, w) : nStep(k, w)];
    plan = [pEq, right ? pEq : pN];
  } else steps = [eqStep(k, w), nStep(k, w)];
  return {
    title: claim ? `Do you agree with ${SAM}?` : kind === "labeled" ? "Find the missing part" : kind === "right" ? "A right angle, split" : "A straight angle, split",
    bucket: "missing",
    story: kind === "right" ? "This is a right angle. One part is missing: n." : kind === "straight" ? "This is a straight angle. One part is missing: n." : "",
    steps,
    visual: planVisual(f.frames, plan, { label: "An angle with a missing part" }),
    wrapUp: `${k} + ${n} = ${w}. n = ${n}°.`,
  };
}

/** Three parts: the whole; or the whole and two parts → the third. Round 1, C1-22: Show me plays three-parts steps. */
function threeProblem(): Problem {
  let a = 0;
  let b = 0;
  let c = 0;
  do {
    a = part(10, 60);
    b = part(10, 60);
    c = part(10, 60);
  } while (a + b + c > 175);
  const w = a + b + c;
  const findWhole = coin();
  const straight = !findWhole && coin(1 / 3);
  const W = straight ? 180 : w;
  const C = straight ? 180 - a - b : c;
  const f = threeFrames(0, [a, b, C], findWhole, W);
  const steps: Step[] = findWhole
    ? [
        deg("What is the whole angle? ☐°", w, { hint: "Add all three parts.", explain: `${a} + ${b} + ${c} = ${w}.`, diagnose: (v) => (v === a + b || v === b + c || v === a + c ? "Add all three parts." : Math.abs(v - w) === 10 ? "Add the tens again." : null) }),
        deg("How many more degrees would make a straight angle? ☐°", 180 - w, { hint: "A straight angle is 180°.", explain: `180 − ${w} = ${180 - w}.`, diagnose: (v) => (v === w ? "That is the whole angle. How far is it to 180°?" : v === 180 + w ? "You added. Take the whole away from 180." : Math.abs(v - (180 - w)) === 10 ? "Count the tens again." : null) }),
      ]
    : [
        // Round 2, C2-04: the common wrong answers get their own lines.
        deg("The two parts you know make ☐°.", a + b, { hint: "Add the two parts you know.", explain: `${a} + ${b} = ${a + b}.`, diagnose: (v) => (v === Math.abs(a - b) ? "You subtracted. Add the two parts you know." : v === a + b + C || v === W ? "Add only the two parts with numbers on them." : null) }),
        deg("n = ☐°", C, {
          hint: `The whole is ${W}°. Take away ${a + b}.`,
          explain: `${W} − ${a + b} = ${C}.`,
          tone: "b",
          diagnose: (v) => (v === W - a || v === W - b ? "Take away both parts you know, not just one." : v === W + a + b ? "You added. n is a part, so it is less than the whole." : v === a + b ? "That is the two parts you know. n is the third part." : Math.abs(v - C) === 10 ? "Count the tens again." : null),
        }),
      ];
  const plan = [
    { ask: f.at.ask, from: f.at.ask, to: f.at.first },
    { ask: f.at.first, from: f.at.first, to: f.at.second },
  ];
  hold(steps, f.frames, plan);
  return {
    title: findWhole ? "Three parts" : "Three parts, one missing",
    bucket: "three",
    story: straight ? "This is a straight angle." : "",
    steps,
    visual: planVisual(f.frames, plan, { label: "An angle in three parts" }),
    wrapUp: findWhole ? `The whole is ${w}°.` : `n = ${C}°.`,
  };
}

/** A story (a door, a sprinkler, a spinner arrow). Half the draws have no picture. Round 1, E1-28: stored verb forms, past tense, in time order. */
function storyProblem(): Problem {
  const add = coin();
  const pic = coin();
  const a = part(15, 80);
  let b = part(15, 80);
  if (a === b) b += 5;
  // Round 2, E2-38: a door only when it opens 110° or less in all.
  const thing = storyThing(a + b);
  let steps: Step[];
  let story: string;
  let visual: Problem["visual"];
  if (add) {
    story = `${thing.name} ${thing.verb} ${a}°. Then it ${thing.verb} ${b}° more. How many degrees did it ${thing.base} in all? Call it n.`;
    steps = [
      fillIn("Write the equation.", [{ blank: a }, " + ", { blank: b }, " = n"], {
        hint: "The two turns add up to the whole turn.",
        explain: `${a} + ${b} = n.`,
        accept: (v) => (v[0] === a && v[1] === b) || (v[0] === b && v[1] === a),
        // Round 2, C2-04.
        diagnose: (v) => (v[0] === a + b || v[1] === a + b ? "n is the whole turn. Write the two turns before the = sign." : null),
      }),
      deg("n = ☐°", a + b, { hint: `Add ${a} and ${b}.`, explain: `${a} + ${b} = ${a + b}.`, tone: "c", diagnose: (v) => (v === Math.abs(a - b) ? "You subtracted. Add the two turns." : Math.abs(v - (a + b)) === 10 ? "Add the tens again." : null) }),
    ];
    visual = pic ? () => <PartsStill parts={[a, b]} labels={[`${a}°`, `${b}°`]} whole="n" label="Two turns side by side" /> : () => null;
  } else {
    const w = a + b;
    story = `${thing.name} ${thing.verb} ${w}° in two ${thing.parts}. The first ${thing.part} is ${a}°. How many degrees is the second ${thing.part}? Call it n.`;
    steps = [eqStep(a, w), nStep(a, w)];
    visual = pic ? () => <PartsStill parts={[a, b]} labels={[`${a}°`, "n"]} whole={`${w}°`} label="A turn in two parts" /> : () => null;
  }
  return { title: "A story", bucket: "story", story, steps, visual, wrapUp: add ? `n = ${a + b}°.` : `n = ${b}°.` };
}

export const addAndFindAngles: Unit = {
  id: UNIT_ID,
  title: "Add Angles and Find Missing Angles",
  goal: "Add angle parts. Find a missing part with an equation.",
  standard: "4.MD.7",
  keyIdea: (
    <>
      <p>Parts that sit side by side add up to the whole: part + part = whole.</p>
      <p>For a missing part, write part + n = whole. Then count up or subtract. A square corner is 90°. A straight line is 180°.</p>
    </>
  ),
  preview: () => <Still frames={exAdd.frames} k={exAdd.at.add} label="Two angle parts adding to a whole" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Add the parts", make: () => wholeProblem(), buckets: ["whole"] },
    { label: "Compare ways", make: () => missingCompareProblem(), buckets: ["missingCompare"] },
    { label: "Find n", make: () => missingProblem(), buckets: ["missing"] },
    { label: "Three parts", make: () => threeProblem(), buckets: ["three"] },
    { label: "Stories", make: () => storyProblem(), buckets: ["story"] },
  ],
  requiredBuckets: [...U4_BUCKETS],
  test: addAndFindAnglesTest,
};
