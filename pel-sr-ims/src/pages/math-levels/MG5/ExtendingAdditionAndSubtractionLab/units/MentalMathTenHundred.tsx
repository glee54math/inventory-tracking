import { useState } from "react";
import { StepCarousel, StepPlay } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { Stepper } from "../../../shared/engine/controls";
import { pick } from "../../../shared/lib/math";
import { choice, pointing, type NumberStep, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot, useLookHereRequest } from "../../../shared/lib/lookHere";
import { ShowPlay, StillFrame, ofIds, ofKind, shiftFrames, showMs, wordFirst } from "../diagrams/Moves";
import { Digits, T3, TONE_H, pv } from "../diagrams/easColors";
import { digitsOf, drawShift, hundredsAfter, hundredsW, nowThere, type ShiftKind } from "../logic";
import { mentalMathTenHundredTest } from "./MentalMathTenHundredTest";

// ============================================================================
// Unit 2: Add or Subtract 10 or 100 (2.NBT.8). Rebuilt 2026-12-03 from the
// approved mockup (Mr. Lee's decisions: was Unit 4, now Unit 2; unit id kept).
// One moving picture per idea: 1 more ten / 1 more hundred slides in; 10 tens
// push into a new hundred; with no tens, a hundred breaks into 10 tens.
// ============================================================================

type D = 10 | -10 | 100 | -100;
const sign = (d: number) => (d > 0 ? "+" : "−");
const eqText = (n: number, d: number) => `${n} ${sign(d)} ${Math.abs(d)}`;

const LOOK = {
  plus10: { target: "u2-plus10", label: "Explore: 463 + 10", say: "Look here. Add 1 ten. Only the tens change." },
  plus100: { target: "u2-plus100", label: "Explore: 463 + 100", say: "Look here. Add 1 hundred. Only the hundreds change." },
  cross: { target: "u2-cross", label: "Explore: 395 + 10", say: "Look here. 10 tens make a new hundred." },
  noTens: { target: "u2-notens", label: "Explore: 402 − 10", say: "Look here. No tens. Break a hundred." },
  minus100: { target: "u2-try", label: "Now you try: 100 less", say: "Look here. Take away 1 hundred. Only the hundreds change." },
  thousand: { target: "u2-thousand", label: "Explore: 900 + 100", say: "Look here. 10 hundreds make 1000." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 2). One question at a time.
// Numbers (527, 290, 300, 604, 486) are not the Explore examples (463, 395, 402)
// or the Now you try start (528).
// ============================================================================

/** The blocks for n ± d at each Check mode: the start; a ring after a miss; the move on "show"; the end once right. */
function shiftPic(n: number, d: D, ringOn: "new" | "sticks" | "flats" = "sticks") {
  const { frames, at } = shiftFrames(n, d);
  const ring = ringOn === "new" ? ofIds(["nt", "nh"]) : ringOn === "flats" ? ofKind("flat") : ofKind("stick");
  return (m: CheckMode) =>
    m === "show" ? (
      <ShowPlay frames={frames} from={at.start} to={at.end} />
    ) : m === "done" ? (
      <StillFrame frames={frames} k={at.end} />
    ) : (
      <StillFrame frames={frames} k={ringOn === "new" && m === "wrong" ? at.moved : at.start} ring={m === "wrong" ? ring : undefined} work={false} />
    );
}

const PLACE_OPTIONS = [
  { id: "hundreds", label: <T3 tone="h">hundreds</T3> },
  { id: "tens", label: <T3 tone="a">tens</T3> },
  { id: "ones", label: <T3 tone="b">ones</T3> },
];
const YES_NO = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

function TenHundredCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = shiftFrames(527, 10);
  const q4 = shiftFrames(486, 100);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt={
              <>
                <Digits n={527} /> + 10. Which place changes?
              </>
            }
            picture={(m) => <StillFrame frames={q1.frames} k={m === "wrong" ? q1.at.moved : q1.at.start} ring={m === "wrong" ? ofIds(["nt"]) : undefined} work={false} />}
            showPicture={<ShowPlay frames={q1.frames} from={q1.at.start} to={q1.at.moved} />}
            options={PLACE_OPTIONS}
            answer="tens"
            why={{ hundreds: "10 is not 100. Watch what comes in.", ones: "Watch what comes in. Is it a cube?" }}
            showText={pv("Watch: 1 more ten comes in. Only the tens change.")}
            praise={pv("Yes! 1 more ten. The tens change.")}
            look={LOOK.plus10}
            then={[
              {
                prompt: "527 + 10 = ☐",
                answer: 537,
                tone: "c",
                picture: shiftPic(527, 10, "new"),
                nudge: pv("Add 1 ten. The tens go up by 1."),
                why: { 627: "That adds 1 hundred. Add 1 ten.", 528: "That adds 1 one. Add 1 ten.", 517: "Add. Do not take away." },
                showText: pv("Watch: 527 and 1 more ten. 3 tens. 537."),
                praise: "Yes! 527 + 10 = 537.",
                look: LOOK.plus10,
              },
              {
                prompt: "527 + 100 = ☐",
                answer: 627,
                tone: "c",
                picture: shiftPic(527, 100, "new"),
                nudge: pv("Add 1 hundred. Only the hundreds change."),
                why: { 537: "That adds 1 ten. Add 1 hundred.", 528: "That adds 1 one. Add 1 hundred.", 427: "Add. Do not take away." },
                showText: pv("Watch: 527 and 1 more hundred. 6 hundreds. 627."),
                praise: "Yes! 527 + 100 = 627.",
                look: LOOK.plus100,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="290 + 10 = ☐"
            answer={300}
            tone="c"
            picture={shiftPic(290, 10, "sticks")}
            nudge={pv("290 has 9 tens. 1 more ten makes 10 tens.")}
            why={{ 2100: "That is not how we write it. 10 tens make a new hundred.", 291: "That adds 1 one. Add 1 ten.", 390: "That adds 1 hundred. Add 1 ten.", 280: "Add. Do not take away." }}
            showText={pv("Watch: 10 tens make a new hundred. 300.")}
            praise="Yes! 290 + 10 = 300."
            look={LOOK.cross}
            then={[
              // Round 1 (C1-10): not "300 − 10" (its answer, 290, was the line above).
              {
                prompt: "500 − 10 = ☐",
                answer: 490,
                tone: "c",
                picture: shiftPic(500, -10, "flats"),
                nudge: pv("500 has no tens. Break a hundred into 10 tens."),
                why: { 400: "That takes away 1 hundred. Take away 1 ten.", 499: "That takes away 1 one. Take away 1 ten.", 510: "Take away. Do not add.", 590: "You broke a hundred. Now there are 4 hundreds." },
                showText: pv("Watch: break a hundred into 10 tens. Take away 1 ten. 490."),
                praise: "Yes! 500 − 10 = 490.",
                look: LOOK.noTens,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="604 − 10 = ☐"
            answer={594}
            tone="c"
            picture={shiftPic(604, -10, "flats")}
            nudge={pv("604 has no tens. Break a hundred into 10 tens.")}
            why={{ 694: "You broke a hundred. Now there are 5 hundreds.", 504: "That takes away 1 hundred. Take away 1 ten.", 603: "That takes away 1 one. Take away 1 ten.", 614: "Take away. Do not add." }}
            showText={pv("Watch: no tens. Break a hundred. Take away 1 ten. 594.")}
            praise="Yes! 604 − 10 = 594."
            look={LOOK.noTens}
            then={[
              {
                prompt: "604 − 100 = ☐",
                answer: 504,
                tone: "c",
                picture: shiftPic(604, -100, "flats"),
                nudge: pv("Take away 1 hundred. Only the hundreds change."),
                why: { 594: "That takes away 1 ten. Take away 1 hundred.", 603: "That takes away 1 one. Take away 1 hundred.", 704: "Take away. Do not add." },
                showText: pv("Watch: take away 1 big square. 5 hundreds. 504."),
                praise: "Yes! 604 − 100 = 504.",
                look: LOOK.minus100,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="Sam says 486 + 100 = 496. 486 + 100 = ☐"
            answer={586}
            tone="c"
            picture={shiftPic(486, 100, "new")}
            nudge={pv("Add 1 hundred. Only the hundreds change.")}
            why={{ 496: "That is Sam's answer. It adds 1 ten. Add 1 hundred.", 487: "That adds 1 one. Add 1 hundred.", 386: "Add. Do not take away." }}
            showText={pv("Watch: 486 and 1 more hundred. 5 hundreds. 586.")}
            praise="Yes! 486 + 100 = 586."
            look={LOOK.plus100}
            then={[
              {
                prompt: "Sam said 496. Is Sam right?",
                answer: "no",
                options: YES_NO,
                picture: (m) => (m === "show" ? <ShowPlay frames={q4.frames} from={q4.at.start} to={q4.at.end} /> : <StillFrame frames={q4.frames} k={q4.at.end} />),
                nudge: "You found 586. Did Sam say 586?",
                why: { yes: "Sam said 496. You found 586." },
                showText: "486 + 100 = 586. Sam added 1 ten, not 1 hundred.",
                praise: "Good! Sam made a mistake.",
                look: LOOK.plus100,
                // Same answer (No) as the question it replaces, so tapping "Yes" again can't pass.
                twin: {
                  prompt: "Ben says 486 + 10 = 586. Is Ben right?",
                  answer: "no",
                  options: YES_NO,
                  // Round 1 (E1-07): not "How many tens?" (it can mean 48).
                  nudge: pv("486 + 10 adds 1 ten. Look at the tens."),
                  why: { yes: "586 is 1 hundred more. 486 + 10 = 496." },
                  showText: "486 + 10 = 496. Ben added 1 hundred, not 1 ten.",
                  praise: "Good! Ben made a mistake.",
                },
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
      pairLabel="463 + 10 and 463 + 100"
      examples={[
        {
          id: "plus10",
          label: "463 + 10",
          spot: LOOK.plus10.target,
          frames: shiftFrames(463, 10).frames,
        },
        {
          id: "plus100",
          label: "463 + 100",
          spot: LOOK.plus100.target,
          frames: shiftFrames(463, 100).frames,
        },
        {
          id: "cross",
          label: "395 + 10",
          spot: LOOK.cross.target,
          lookFrom: 2,
          frames: shiftFrames(395, 10).frames,
        },
        {
          id: "noTens",
          label: "402 − 10",
          spot: LOOK.noTens.target,
          lookFrom: 1,
          frames: shiftFrames(402, -10).frames,
        },
        // Round 1 (C1-11a): the 1000 edge (Practice "edge" and the Test ask it).
        {
          id: "thousand",
          label: "900 + 100",
          spot: LOOK.thousand.target,
          frames: shiftFrames(900, 100).frames,
        },
      ]}
    />
  );
}

const PRESETS = [528, 195, 703, 900] as const;
const MOVES: D[] = [10, -10, 100, -100];

function TryIt() {
  // 528 is not a Check answer; every button works on first load.
  const [n, setN] = useState(528);
  const [move, setMove] = useState<{ from: number; d: D; run: number } | null>(null);
  // Look here for "604 − 100" (no Explore example takes away 100): show 752 − 100, not the Check's numbers.
  useLookHereRequest((id) => {
    if (id === LOOK.minus100.target) {
      setN(652);
      setMove((m) => ({ from: 752, d: -100, run: (m?.run ?? 0) + 1 }));
    }
  });
  const shown = move ? shiftFrames(move.from, move.d) : shiftFrames(n, n >= 1000 ? -10 : 10);
  const note = (from: number, d: D) => {
    const to = from + d;
    if (to === 1000) return "10 hundreds make 1000.";
    if (Math.floor(to / 100) !== Math.floor(from / 100) && Math.abs(d) === 10) return d > 0 ? "10 tens make a new hundred." : "No tens. Break a hundred into 10 tens.";
    return Math.abs(d) === 10 ? "Only the tens change." : "Only the hundreds change.";
  };
  return (
    <div {...lookHereSpot(LOOK.minus100.target)} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Pick a number. Then add or take away 10 or 100.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper
          label="Number"
          value={n}
          min={0}
          max={1000}
          onChange={(v) => {
            setN(v);
            setMove(null);
          }}
          tone="c"
        />
        {PRESETS.map((v) => (
          <button
            key={v}
            type="button"
            className="btn ghost try-btn"
            onClick={() => {
              setN(v);
              setMove(null);
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="control-row" data-readaloud-part>
        {MOVES.map((d) => (
          <button
            key={d}
            type="button"
            className="btn ghost try-btn"
            // Round 1 (C1-11a): up to 1000 (900 + 100, 990 + 10); + 10 / + 100 stop there.
            disabled={n + d < 0 || n + d > 1000}
            onClick={() => {
              setMove((m) => ({ from: n, d, run: (m?.run ?? 0) + 1 }));
              setN(n + d);
            }}
          >
            {sign(d)} {Math.abs(d)}
          </button>
        ))}
      </div>
      <div style={{ maxWidth: 460 }}>
        {move ? <StepPlay key={move.run} frames={shown.frames} /> : <StillFrame frames={shown.frames} k={0} work={false} />}
      </div>
      {move && (
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 20, margin: 0 }}>
          {eqText(move.from, move.d)} = {move.from + move.d}. {pv(note(move.from, move.d))}
        </ReadAloud>
      )}
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <TryIt />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <TenHundredCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const SHIFT_BUCKETS = ["plus10", "plus10Cross", "minus10", "minus10Cross", "plus100", "minus100", "edge", "claim"] as const;
export type ShiftBucket = (typeof SHIFT_BUCKETS)[number];

const NAMES = [
  ["Sam", "he"],
  ["Mia", "she"],
  ["Ben", "he"],
  ["Ana", "she"],
  ["Leo", "he"],
] as const;

/**
 * Round 1 (C1-09): the piece a take-away moves: the last stick for − 10, or the
 * hundred that breaks (no tens) / goes (− 100). Ringed on the BEFORE picture.
 */
const goingId = (n: number, d: D): string | null => {
  if (d > 0) return null;
  const A = digitsOf(n);
  return d === -10 && A.t > 0 ? `at${A.t - 1}` : `ah${A.h - 1}`;
};

type Ring = (p: { id: string; k: string }) => boolean;
/**
 * One step's picture plan. Round 2 (C2-08): `weak` is what the hint or a 1st miss shows
 * (before the bundle: "10 tens", or the 9 big squares ringed); the 2nd miss or Show me
 * moves on to `to` (the new hundred made), as the estimate does.
 */
type ShiftPlan = { from: number; to: number; ring?: Ring; weak?: { k: number; ring: Ring } };

/** The blocks by step: the start; after a miss the moved piece is ringed; Show me plays the step; done shows where the step reached. */
function shiftVisual(n: number, d: D, plan: ShiftPlan[], endAt: number) {
  const { frames } = shiftFrames(n, d);
  const going = goingId(n, d);
  return (done: number, help?: VisualHelp) => {
    const i = help?.step ?? done;
    if (help?.showMe && help.step === i && plan[i]) return <ShowPlay key={`s${i}`} frames={frames} from={plan[i].from} to={plan[i].to} />;
    if (done >= plan.length) return <StillFrame frames={frames} k={endAt} />;
    const step = plan[i];
    const k = done > 0 ? plan[done - 1].to : 0;
    const helpNow = pointing(help, i);
    // Take away: stay on the before picture and ring the piece that will go (nothing jumps ahead).
    if (helpNow && going && i === 0) return <StillFrame frames={frames} k={0} ring={(p) => p.id === going} work={false} />;
    const strong = !!help && (help.wrong >= 2 || help.showMe);
    if (helpNow && step.weak && !strong) return <StillFrame frames={frames} k={step.weak.k} ring={step.weak.ring} work={false} />;
    return <StillFrame frames={frames} k={helpNow && step.ring ? step.to : k} ring={helpNow ? step.ring : undefined} work={done > 0} />;
  };
}

const placeWord = (d: number) => (Math.abs(d) === 10 ? "tens" : "hundreds");

function finalStep(n: number, d: D, prompt: string): NumberStep {
  const m = n + d;
  const crossed = Math.floor(m / 100) !== Math.floor(n / 100) && Math.abs(d) === 10;
  const { frames, at } = shiftFrames(n, d);
  return {
    kind: "number",
    prompt,
    hint: crossed ? (d > 0 ? pv("10 tens make a new hundred.") : pv("No tens. Break a hundred into 10 tens.")) : pv(`${d > 0 ? "Add" : "Take away"} 1 ${Math.abs(d) === 10 ? "ten" : "hundred"}. Only the ${placeWord(d)} change.`),
    showMe: pv(`${eqText(n, d)}. ${crossed ? (d > 0 ? "10 tens make a new hundred." : "Break a hundred into 10 tens.") : `Only the ${placeWord(d)} change.`} ${m}.`),
    showMeHoldMs: showMs(frames, crossed ? at.regrouped : at.start, at.end),
    explain: `${eqText(n, d)} = ${m}.`,
    answer: m,
    tone: "c",
    diagnose: (v) => {
      if (d === 10 && crossed && v === Number(`${Math.floor(n / 100)}${digitsOf(n).t + 1}${digitsOf(n).o}`)) return "That is not how we write it. 10 tens make a new hundred.";
      if (Math.abs(d) === 10 && v === n + Math.sign(d) * 100) return `That ${d > 0 ? "adds" : "takes away"} 1 hundred. ${d > 0 ? "Add" : "Take away"} 1 ten.`;
      if (Math.abs(d) === 100 && v === n + Math.sign(d) * 10) return `That ${d > 0 ? "adds" : "takes away"} 1 ten. ${d > 0 ? "Add" : "Take away"} 1 hundred.`;
      if (v === n - d) return d > 0 ? "Add. Do not take away." : "Take away. Do not add.";
      // Round 1 (E1-07): say what to do, too.
      if (v === n + Math.sign(d)) return `That ${d > 0 ? "adds" : "takes away"} 1 one. ${d > 0 ? "Add" : "Take away"} 1 ${Math.abs(d) === 10 ? "ten" : "hundred"}.`;
      // Round 1 (E1-06): say the count, not "1 less hundred".
      // Round 2 (E2-03): "Now there is 1 hundred." (nowThere).
      if (d === -10 && crossed && v === n - 10 + 100) return `You broke a hundred. ${nowThere(Math.floor(n / 100) - 1, "hundred", "hundreds")}`;
      return null;
    },
  };
}

function hundredsStep(n: number, d: D): NumberStep {
  const { frames, at } = shiftFrames(n, d);
  const h = hundredsAfter(n, d);
  const before = Math.floor(n / 100);
  return {
    kind: "number",
    prompt: pv(`${eqText(n, d)}. How many hundreds are there now?`),
    hint:
      d === 10
        ? pv(`${n} has 9 tens. 1 more ten makes 10 tens. 10 tens make a new hundred.`)
        : d === -10
          ? pv(`${n} has no tens. Break a hundred into 10 tens.`)
          : d === 100
            ? pv("Add 1 big square. Count the big squares.")
            : pv("Take away 1 big square. Count the big squares."),
    // Round 2 (E2-10): "1 hundred, then no hundreds."
    showMe: pv(d === 10 ? `10 tens make a new hundred. ${hundredsW(h)}.` : d === -10 ? `Break a hundred. ${hundredsW(h)} ${h === 1 ? "is" : "are"} left.` : `${hundredsW(before)}, then ${h ? hundredsW(h) : "no hundreds"}.`),
    showMeHoldMs: showMs(frames, at.start, at.regrouped),
    explain: pv(h ? `${hundredsW(h)}.` : "No hundreds."),
    answer: h,
    tone: TONE_H,
    diagnose: (v) => (v === before ? (d > 0 ? "Look again. Is there a new hundred?" : "Look again. Is a hundred gone?") : null),
  };
}

function placeChoice(n: number, d: D): Step {
  return choice(
    {
      prompt: pv(`${eqText(n, d)}. Which place changes?`),
      hint: Math.abs(d) === 10 ? pv("10 is 1 ten. Which pieces get 1 more or 1 less?") : pv("100 is 1 hundred. Which pieces get 1 more or 1 less?"),
      // Round 1 (E1-07): this problem's direction only.
      showMe: pv(`1 ${Math.abs(d) === 10 ? "ten" : "hundred"} ${d > 0 ? "comes in" : "goes away"}. The ${placeWord(d)} change.`),
      explain: pv(`The ${placeWord(d)} change.`),
    },
    placeWord(d),
    ["hundreds", "tens", "ones"].filter((w) => w !== placeWord(d))
  );
}

function shiftProblem(kind: Exclude<ShiftBucket, "claim">): Problem {
  // Round 2 (C2-09): Practice's edge bucket also draws 1000 − 10 (wideEdge).
  const { n, d } = drawShift(kind as ShiftKind, true);
  const m = n + d;
  const { at } = shiftFrames(n, d);
  const twoStepCross = kind === "plus10Cross" || kind === "minus10Cross" || kind === "edge";
  // Round 1 (C1-02): half the draws are words only at first, as in the Test; the blocks come in as help.
  const bare = Math.random() < 0.5;
  const look = (v: Problem["visual"]) => (bare ? wordFirst(v, 2) : v);
  if (twoStepCross) {
    return {
      title: "Add or take away 10 or 100",
      bucket: kind,
      story: (
        <>
          {n < 1000 ? <Digits n={n} /> : n} {sign(d)} {Math.abs(d)}
        </>
      ),
      visual: look(
        shiftVisual(
          n,
          d,
          [
            {
              from: at.start,
              to: at.regrouped,
              ring: (p) => p.k === "flat" || p.id === "nt" || p.id === "nh" || p.id === "nf",
              // Round 2 (C2-08): + 10 across a hundred: the hint / 1st miss shows "10 tens" (the new ten
              // ringed), not the new hundred already made; 900 + 100: the 9 big squares, ringed.
              weak: d === 10 ? { k: at.moved, ring: (p) => p.id === "nt" } : d === 100 ? { k: at.start, ring: (p) => p.k === "flat" } : undefined,
            },
            { from: at.regrouped, to: at.end },
          ],
          at.end
        )
      ),
      steps: [hundredsStep(n, d), finalStep(n, d, `So ${eqText(n, d)} = ?`)],
      wrapUp: pv(`${eqText(n, d)} = ${m}.`),
    };
  }
  return {
    title: "Add or take away 10 or 100",
    bucket: kind,
    story: (
      <>
        <Digits n={n} /> {sign(d)} {Math.abs(d)}
      </>
    ),
    visual: look(
      shiftVisual(
        n,
        d,
        [
          { from: at.start, to: at.moved, ring: (p) => p.id === "nt" || p.id === "nh" },
          { from: at.start, to: at.end },
        ],
        at.end
      )
    ),
    steps: [placeChoice(n, d), finalStep(n, d, `So ${eqText(n, d)} = ?`)],
    wrapUp: pv(`${eqText(n, d)} = ${m}. Only the ${placeWord(d)} change.`),
  };
}

/** "Is Sam right?" Type the answer first; then judge what Sam got. Right half the time (decided first). */
function claimProblem(): Problem {
  const [name, pron] = pick(NAMES);
  const kind = pick(["plus10", "minus10", "plus100", "minus100", "plus10Cross", "minus10Cross"] as const);
  const { n, d } = drawShift(kind);
  const m = n + d;
  const right = Math.random() < 0.5;
  // A wrong answer is a real mistake: the other place (±10 ↔ ±100). Round 1: not "10 tens written
  // as 10" any more (192 + 10 → "1102", a number past 1000; the typed step still names that mistake).
  const other = n + Math.sign(d) * (Math.abs(d) === 10 ? 100 : 10);
  const said = right ? m : other >= 0 && other <= 1000 ? other : n - d;
  const { frames, at } = shiftFrames(n, d);
  const going = goingId(n, d);
  // Round 1 (C1-02): words only at first half the time (the Test's claim has no picture).
  const bare = Math.random() < 0.5;
  const visual: Problem["visual"] = (done, help) => {
    if (help?.showMe && help.step === 0) return <ShowPlay key="s0" frames={frames} from={at.start} to={at.end} />;
    if (done > 0) return <StillFrame frames={frames} k={at.end} />;
    // Round 1 (C1-09): a take-away rings the piece that will go, on the before picture.
    if (going) return <StillFrame frames={frames} k={at.start} ring={pointing(help, 0) ? (p) => p.id === going : undefined} work={false} />;
    return <StillFrame frames={frames} k={pointing(help, 0) ? at.moved : at.start} ring={pointing(help, 0) ? (p) => p.id === "nt" || p.id === "nh" : undefined} work={false} />;
  };
  return {
    title: "Is it right?",
    bucket: "claim",
    // Round 1 (E1-05): no idiom ("in his head").
    story: (
      <>
        {name} finds <Digits n={n} /> {sign(d)} {Math.abs(d)}.
      </>
    ),
    visual: bare ? wordFirst(visual, 2) : visual,
    steps: [
      finalStep(n, d, `${eqText(n, d)} = ?`),
      choice(
        {
          // Round 2 (E2-12): one tense ("gets").
          prompt: `${name} gets ${said}. Is ${pron} right?`,
          hint: `You found ${m}. Did ${name} get ${m}?`,
          showMe: `${eqText(n, d)} = ${m}. ${name} gets ${said}.`,
          explain: right ? `Yes. ${name} is right.` : `No. ${name} made a mistake.`,
        },
        right ? "Yes" : "No",
        [right ? "No" : "Yes"]
      ),
    ],
    wrapUp: right ? `${name} is right: ${eqText(n, d)} = ${m}.` : `${eqText(n, d)} = ${m}, not ${said}.`,
  };
}

export function tenHundredProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as ShiftBucket) ?? pick(SHIFT_BUCKETS);
  if (bucket === "claim") return claimProblem();
  return shiftProblem(bucket);
}

export const mentalMathTenHundred: Unit = {
  id: "mentalMathTenHundred",
  title: "Add or Subtract 10 or 100",
  goal: "Find 10 more, 10 less, 100 more or 100 less.",
  standard: "2.NBT.8",
  keyIdea: (
    <>
      {/* Round 1 (E1-07): no "that place". */}
      <p>{pv("Add 10: 1 more ten. Only the tens change. Add 100: 1 more hundred. Only the hundreds change.")}</p>
      <p>{pv("395 + 10: 10 tens make a new hundred. 405. 402 − 10: no tens. Break a hundred into 10 tens. 392.")}</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // Round 1 (E1-01): Practice says "take away"; the unit title waits for Mr. Lee.
  problems: [{ label: "Add or take away 10 or 100", make: tenHundredProblem, buckets: [...SHIFT_BUCKETS], bucketNames: { plus10: "Add 10", plus10Cross: "Add 10: a new hundred", minus10: "Take away 10", minus10Cross: "Take away 10: break a hundred", plus100: "Add 100", minus100: "Take away 100", edge: "Near 1000", claim: "Is it close?" } }],
  requiredBuckets: [...SHIFT_BUCKETS],
  test: mentalMathTenHundredTest,
};
