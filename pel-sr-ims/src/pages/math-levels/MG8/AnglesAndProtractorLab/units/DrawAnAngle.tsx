import { useState, type ReactNode } from "react";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { ShowMe, Still, showMs } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { customStep, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { WatchCarousel, CHECKER, aN, checkPic, claimRight, coin, deg, hold, kindOf, num, pick, pickOne, randInt, yesNo } from "../apKit";
import { drawWhy, drawnMeasure } from "../diagrams/ProtractorTool";
import { WATCH, baseOf, colorWord, setupFor, type Setup } from "../diagrams/u2Scenes";
import { DotsStill, DrawCheck, DrawTool, drawStart, ThreeAngles, benchFrames, countFrames, dotsFor, drawFrames } from "../diagrams/u3Scenes";
import { drawAnAngleTest } from "./DrawAnAngleTest";

// ============================================================================
// Unit 3: Draw an Angle (4.MD.6, sketch). Rebuilt 2026-12-17; every decision is its
// Recommended option (Mr. Lee did not answer the mockup: lead call). The student
// turns a violet ray by its big dot or the ±1° buttons (4A); early problems have the
// protractor on, later ones start it off to the side; 90° and 180° by eye with a
// grid. Exact whole degrees (9A). Watch numbers: 65, 120 (slanted). Check: 35, 150
// (pick a dot), 100 (slanted, place it yourself), which one is 90°.
// ============================================================================

export const UNIT_ID = "sketchingAngles";
const MIA = CHECKER.u3;

export const LOOK = {
  place: { target: "u3-place", label: "Watch: draw a 65° angle", say: "Look here. Put the protractor on the black ray." },
  count: { target: "u3-count", label: "Watch: draw a 65° angle", say: "Look here. Count up from the 0 on the black ray. Make a dot." },
  slant: { target: "u3-slant", label: "Watch: draw a 120° angle", say: "Look here. The black ray is slanted. The 0 on it is orange." },
  other: { target: "u3-other", label: "Watch: draw a 65° angle", say: "Look here. In this example, the orange number at the dot is 115. Those numbers start at the other end, so 115 is not the angle." },
  eye: { target: "u3-eye", label: "Watch: 90° and 180° by eye", say: "Look here. A right angle is a square corner. A straight angle is a straight line." },
  // Round 2, C2-05: each Check follow-up opens a step that teaches it (and never says its answer).
  right: { target: "u3-right", label: "Watch: draw a 65° angle", say: "Look here. In this example, the dashed ray makes a right angle. Compare the angle with it." },
  obtuse: { target: "u3-obtuse", label: "Watch: draw a 120° angle", say: "Look here. In this example, the angle goes past the right angle." },
  straight: { target: "u3-straight", label: "Watch: 90° by eye", say: "Look here. Put 2 right angles side by side." },
  full: { target: "u3-full", label: "Watch: 90° by eye", say: "Look here. Count the right angles that go all the way around." },
};

const s65: Setup = { rot: 0, scale: "inner", m: 65 };
// Watch pictures keep their 330 px size (round 1: the student's own tools are drawn bigger).
const ex65 = drawFrames(s65, { zoom: WATCH });
const s120: Setup = { rot: -20, scale: "outer", m: 120 };
const ex120 = drawFrames(s120, { zoom: WATCH });
const ex90 = benchFrames(0, 90, WATCH, true);
// The Check's show-it plays the right angle only (no room kept for the full-turn steps).
const ex90c = benchFrames(0, 90, WATCH);
const ex180 = benchFrames(0, 180, WATCH);

function Watch() {
  return (
    <WatchCarousel
      label="Watch"
      layout="pair"
      pairLabel="Draw 65°, then 120°"
      examples={[
        {
          id: "d65",
          label: "Draw a 65° angle",
          spot: LOOK.place.target,
          lookFrom: ex65.at.on,
          frames: ex65.frames,
          moreSpots: [
            { spot: LOOK.count.target, lookFrom: ex65.at.count },
            { spot: LOOK.other.target, lookFrom: ex65.at.other },
            { spot: LOOK.right.target, lookFrom: ex65.at.check },
          ],
        },
        { id: "d120", label: "Draw a 120° angle", spot: LOOK.slant.target, lookFrom: ex120.at.zero, frames: ex120.frames, moreSpots: [{ spot: LOOK.obtuse.target, lookFrom: ex120.at.check }] },
        {
          id: "e90",
          label: "90° by eye",
          spot: LOOK.eye.target,
          lookFrom: ex90.at.turn,
          frames: ex90.frames,
          moreSpots: [
            { spot: LOOK.straight.target, lookFrom: ex90.at.two },
            { spot: LOOK.full.target, lookFrom: ex90.at.full },
          ],
        },
        { id: "e180", label: "180° by eye", frames: ex180.frames },
      ]}
    />
  );
}

/** Now you try: turn the violet ray; it tells the angle you made. */
function NowYouTry() {
  const s: Setup = { rot: 0, scale: "inner", m: 50 };
  const [dir, setDir] = useState(140);
  const m = drawnMeasure(baseOf(s), dir);
  const k = kindOf(m);
  return (
    <div className="ap-try" data-readaloud-part>
      <p style={{ margin: 0, fontWeight: 800 }}>Now you try: turn the violet ray by its big dot.</p>
      <DrawTool s={s} mode="placed" start={140} onChange={setDir} />
      <p className="small" style={{ margin: 0 }} role="status">
        Your angle is {m}°. {m === 0 ? "" : k === "right" ? "A right angle." : k === "straight" ? "A straight angle." : `It is ${k}.`}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CHECK FOR UNDERSTANDING
// ---------------------------------------------------------------------------

function Check({ onComplete }: { onComplete?: () => void }) {
  const s35: Setup = { rot: 0, scale: "inner", m: 35 };
  const f35 = drawFrames(s35, { place: false });
  const s150: Setup = { rot: 0, scale: "inner", m: 150 };
  const f150 = drawFrames(s150, { place: false, dotLabel: "D" });
  const dots150 = [
    { local: 30, label: "A" },
    { local: 120, label: "B" },
    { local: 140, label: "C" },
    { local: 150, label: "D" },
  ];
  const s100: Setup = { rot: 25, scale: "outer", m: 100 };
  const f100 = drawFrames(s100);
  const [step1, setStep1] = useState(false);
  const [step3, setStep3] = useState(false);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <DrawCheck n={1} s={s35} mode="placed" frames={f35.frames} from={f35.at.zero} to={f35.at.check} look={LOOK.count} praise="Yes! That is a 35° angle." showText="Watch: find the blue 0 on the black ray, count up to 35, then turn the ray there." onComplete={() => setStep1(true)} />
            {step1 && (
              <TypeCheck
                n={2}
                prompt="How many more degrees would make it a right angle? ☐°"
                answer={55}
                tone="c"
                picture={(m) => (m === "show" ? checkPic(f35.frames, { ask: f35.at.check, from: f35.at.check, to: f35.at.check })("show") : <Still frames={f35.frames} k={f35.at.check} label="A 35° angle" />)}
                nudge="A right angle is 90°. How far is 35 from 90?"
                why={{ 125: "You added. Count up from 35 to 90.", 145: "That is how far it is from a straight angle, 180°. A right angle is 90°.", 35: "That is the angle. How far is it from 35 to 90?", 45: "Count up by tens again from 35.", 65: "Count up by tens again from 35." }}
                showText="Watch: 90 − 35 = 55."
                praise="Yes! 35 + 55 = 90."
                look={LOOK.right}
                onComplete={done}
              />
            )}
          </div>
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Which dot makes a 150° angle with the black ray?"
            picture={(m) => <DotsStill s={s150} dots={dots150} zero={m === "wrong"} />}
            showPicture={checkPic(f150.frames, { ask: f150.at.zero, from: f150.at.zero, to: f150.at.dot })("show")}
            options={dots150.map((d) => ({ id: d.label, label: d.label }))}
            answer="D"
            why={{ A: "Dot A is at 150 on the orange numbers. Their 0 is on the other side. Find the 0 on the black ray first.", B: "Count up again from the blue 0.", C: "Count up again: 140, then 10 small marks more." }}
            showText="Watch: the 0 on the black ray is blue. Count up to 150: dot D."
            praise="Yes! Dot D is at 150 on the blue numbers."
            look={LOOK.count}
            then={[
              {
                prompt: "What do the orange numbers show at dot D? ☐",
                answer: 30,
                picture: checkPic(f150.frames, { ask: f150.at.dot, from: f150.at.dot, to: f150.at.other }),
                nudge: "Find dot D. Read the orange number next to it.",
                why: { 150: "150 is the blue number. Read the orange one.", 40: "Count the orange numbers again from their 0.", 20: "Count the orange numbers again from their 0." },
                showText: "Watch: at dot D, the orange numbers show 30. That is why you count from the 0 on the black ray.",
                praise: "Yes! 30. A 30° angle is acute. 150° is obtuse.",
                look: LOOK.other,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <DrawCheck n={4} s={s100} mode="place" frames={f100.frames} from={f100.at.ask} to={f100.at.check} look={LOOK.slant} praise="Yes! That is a 100° angle." showText="Watch: put the protractor on, find the orange 0 on the black ray, count up to 100." onComplete={() => setStep3(true)} />
            {step3 && (
              <PickCheck
                n={5}
                prompt="Is a 100° angle acute or obtuse?"
                picture={<Still frames={f100.frames} k={f100.at.check} label="A 100° angle" />}
                showPicture={checkPic(f100.frames, { ask: f100.at.check, from: f100.at.ray, to: f100.at.check })("show")}
                options={[
                  { id: "acute", label: "acute" },
                  { id: "obtuse", label: "obtuse" },
                ]}
                answer="obtuse"
                why={{ acute: "Compare with a right angle, 90°. Is 100 more or less?" }}
                showText="100° is more than 90°. It is obtuse."
                praise="Yes, you are correct! It is more than 90°."
                look={LOOK.obtuse}
                onComplete={done}
              />
            )}
          </div>
        ),
        (done) => (
          <PickCheck
            n={6}
            prompt="Which angle is 90°?"
            picture={() => <ThreeAngles ms={[80, 90, 100]} />}
            showPicture={checkPic(ex90c.frames, { ask: ex90c.at.ask, from: ex90c.at.turn, to: ex90c.at.done })("show")}
            options={[
              { id: "A", label: "A" },
              { id: "B", label: "B" },
              { id: "C", label: "C" },
            ]}
            answer="B"
            why={{ A: "Angle A is less than a square corner.", C: "Angle C is more than a square corner." }}
            showText="Watch: a 90° angle is a square corner."
            praise="Yes! Angle B is a square corner."
            look={LOOK.eye}
            then={[
              // Round 2, E2-42: the reason for 2 names no later answer.
              { prompt: "How many 90° angles make a full turn? ☐", answer: 4, nudge: "A full turn is 360°. Count by 90s to 360.", why: { 2: "2 right angles go only halfway around. Keep counting by 90s to 360.", 3: "3 right angles leave a gap. Keep counting by 90s to 360." }, showText: "Watch: 90, 180, 270, 360. That is 4.", praise: "Yes! 4 right angles make a full turn.", look: LOOK.full },
              { prompt: "A straight angle is ☐°.", answer: 180, tone: "c", nudge: "A straight angle is 2 right angles.", why: { 360: "360° is a full turn. A straight angle is half of that.", 90: "90° is a right angle. A straight angle is 2 right angles." }, showText: "Watch: 90 + 90 = 180.", praise: "Yes! A straight angle is 180°.", look: LOOK.straight },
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
        // Round 2, C2-03: the lab CSS draws this Check's protractor pictures at the Practice size.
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

export const U3_BUCKETS = ["benchmark", "exact", "slanted", "pickDot"];

const target = () => {
  let m = 0;
  do m = coin() ? randInt(1, 17) * 10 : randInt(12, 168);
  while (m === 90 || m === 180);
  return m;
};

/**
 * The draw step (a custom step). The tool sits in the picture box (the problem's
 * visual, like MG7's set-the-clock tool); the step holds the Check button. Both read
 * one shared box, so the tool keeps its place through hints and "Show me".
 */
function drawStep(s: Setup, mode: "placed" | "place" | "eye", frames: { frames: Frame[]; from: number; to: number }) {
  const box: { dir: number; edit?: () => void } = { dir: drawStart(s) };
  const step = customStep(
    {
      // E1-23: the steps in the order you do them; E1-03: "an 80° angle".
      prompt:
        mode === "eye"
          ? `Make ${aN(s.m)} ${s.m}° angle by eye. Turn the violet ray by its big dot. Then tap Check.`
          : `Draw ${aN(s.m)} ${s.m}° angle. ${mode === "place" ? "First put the protractor on. Then turn" : "Turn"} the violet ray by its big dot. Then tap Check.`,
      hint:
        mode === "eye"
          ? s.m === 90
            ? "A right angle is a square corner. Use the grid lines."
            : "A straight angle is a straight line. Turn the violet ray to point the other way from the black ray."
          : `${mode === "place" ? "Put the center mark on the vertex and the straight edge on the black ray. " : ""}Find the 0 on the black ray. It is on the ${colorWord(s.scale)} numbers. Count up to ${s.m}.`,
      showMe: mode === "eye" ? (s.m === 90 ? "Watch: turn the violet ray until it makes a square corner." : "Watch: turn the violet ray until it makes a straight line.") : `Count up from the 0 on the black ray to ${s.m}. Turn the ray there.`,
      showMeHoldMs: showMs(frames.frames, frames.from, frames.to),
      explain: `That is ${aN(s.m)} ${s.m}° angle.`,
    },
    (onDone, onWrong, onEdit) => {
      box.edit = onEdit;
      return (
        <div className="control-row">
          <button
            type="button"
            className="btn primary"
            onClick={() => {
              const w = drawWhy(baseOf(s), box.dir, s.m, mode === "eye");
              if (w) onWrong(w);
              else onDone([String(box.dir)]);
            }}
          >
            Check
          </button>
        </div>
      );
    },
    `${aN(s.m)} ${s.m}° angle`
  );
  const visual = (done: number, help?: VisualHelp): ReactNode => {
    if (help?.showMe && help.step === 0) return <ShowMe frames={frames.frames} from={frames.from} to={frames.to} />;
    if (done === 0)
      return (
        <DrawTool
          key="tool"
          s={s}
          mode={mode}
          start={box.dir}
          onChange={(d) => (box.dir = d)}
          onEnd={() => box.edit?.()}
        />
      );
    return <Still frames={frames.frames} k={frames.to} label="The angle" />;
  };
  return { step, visual };
}

/**
 * Right and straight angles. Round 1 (C1-08, C1-15): two draws in three are a by-eye drawing on a
 * flat black ray (the grid lines match it); one in three is words only (the Test's no-picture
 * items) from pools with changing numbers, and its Yes / No is Yes about half the time.
 */
function benchmarkProblem(): Problem {
  if (coin(1 / 3)) {
    const kind = pickOne(["toStraight", "rights", "isRight"] as const);
    let steps: Step[];
    if (kind === "toStraight") {
      const m = target();
      steps = [
        deg(`An angle is ${m}°. How many more degrees would make a straight angle? ☐°`, 180 - m, { hint: `A straight angle is 180°. 180 − ${m}.`, explain: `180 − ${m} = ${180 - m}.`, diagnose: (v) => (v === 90 - m ? "That would make a right angle. A straight angle is 180°." : v === m ? "That is the angle. How far is it to 180°?" : Math.abs(v - (180 - m)) === 10 ? "Close. Check the tens." : null) }),
        pick(`Is ${aN(m)} ${m}° angle acute or obtuse?`, ["acute", "obtuse"], m < 90 ? 0 : 1, { hint: "Compare it with 90°.", explain: m < 90 ? `Yes! ${m}° is less than 90°.` : `Yes, you are correct! ${m}° is more than 90°.` }),
      ];
    } else if (kind === "rights") {
      // Round 2, C2-08: no step-1 line prints the follow-up's answer (t = 180 never asks "how many more to a full turn").
      const t = pickOne([180, 270, 360] as const);
      steps = [
        num(`How many right angles make ${t}°? ☐`, t / 90, { hint: "A right angle is 90°. Count by 90s.", explain: `${t}° is ${t / 90} right angles.` }),
        t === 360
          ? num("How many straight angles make a full turn? ☐", 2, { hint: "A straight angle is 180°. How many 180s make 360?", explain: "180 + 180 = 360. That is 2." })
          : t === 180
            ? num("How many right angles make a full turn? ☐", 4, { hint: "A full turn is 360°. Count by 90s.", explain: "90, 180, 270, 360. That is 4." })
            : deg(`How many more degrees make a full turn? ☐°`, 360 - t, { hint: "A full turn is 360°.", explain: `360 − ${t} = ${360 - t}.`, diagnose: (v) => (v === t ? `That is the ${t}° you have. How much is left?` : null) }),
      ];
    } else {
      const yes = claimRight();
      let k = 90;
      if (!yes)
        do k = randInt(12, 24) * 5;
        while (k === 90);
      // Round 2, E2-41: no "these" (there is no picture); C2-08: the follow-up changes.
      const yf = pickOne([
        { q: "How many right angles make a straight angle? ☐", a: 2, hint: "A straight angle is 180°. Count by 90s.", explain: "90 + 90 = 180. That is 2." },
        { q: "How many right angles make a full turn? ☐", a: 4, hint: "A full turn is 360°. Count by 90s.", explain: "90, 180, 270, 360. That is 4." },
        { q: "How many right angles make 270°? ☐", a: 3, hint: "Count by 90s to 270.", explain: "90, 180, 270. That is 3." },
      ]);
      steps = [
        yesNo(`Is ${aN(k)} ${k}° angle a right angle?`, yes, { hint: "A right angle is exactly 90°.", explain: yes ? "Yes! A right angle is 90°." : `Yes, you are correct! ${k}° is not 90°.` }),
        yes
          ? num(yf.q, yf.a, { hint: yf.hint, explain: yf.explain })
          : deg(`How far is ${k}° from 90°? ☐°`, Math.abs(k - 90), { hint: `Take the smaller number away from the bigger one: ${k} and 90.`, explain: `${Math.max(k, 90)} − ${Math.min(k, 90)} = ${Math.abs(k - 90)}.`, diagnose: (v) => (v === k ? "That is the angle. How far is it from 90°?" : Math.abs(v - Math.abs(k - 90)) === 10 ? "Close. Check the tens." : null) }),
      ];
    }
    return { title: "Right and straight angles", bucket: "benchmark", story: "", steps, visual: () => null, wrapUp: "A right angle is 90°. A straight angle is 180°." };
  }
  const want = pickOne([90, 180] as const);
  const base = pickOne([0, 180]);
  const s: Setup = { rot: base, scale: "inner", m: want };
  const f = benchFrames(base, want);
  const d = drawStep(s, "eye", { frames: f.frames, from: f.at.ask, to: f.at.done });
  // Round 2, C2-08: the follow-up changes, so "square corner → 4, straight → 2" is not a pattern.
  // Round 3, C3-05: each follow-up's Show me draws the small angles side by side, numbered and counted
  // (countFrames); E3-48: every "How many" hint asks "how many", never a sum.
  const tens = (ans: number) => (v: number) => (Math.abs(v - ans) === 10 ? "Close. Check the tens." : null);
  const follows: { step: Step; unit: number; total: number; rest?: boolean }[] =
    want === 90
      ? [
          { step: num("How many angles like this make a full turn? ☐", 4, { hint: "A full turn is 360°. Count by 90s.", explain: "90, 180, 270, 360. That is 4." }), unit: 90, total: 360 },
          { step: num("How many angles like this make a straight angle? ☐", 2, { hint: "A straight angle is 180°. Count by 90s.", explain: "90 + 90 = 180. That is 2." }), unit: 90, total: 180 },
          { step: num("How many angles like this make 270°? ☐", 3, { hint: "Count by 90s to 270.", explain: "90, 180, 270. That is 3." }), unit: 90, total: 270 },
          {
            step: deg("How many more degrees would make a full turn? ☐°", 270, { hint: "A full turn is 360°. Count on from 90.", explain: "360 − 90 = 270.", diagnose: (v) => (v === 90 ? "That is the angle you made. How much is left?" : v === 180 ? "That would make a straight angle. Go on to a full turn." : tens(270)(v)) }),
            unit: 90,
            total: 360,
            rest: true,
          },
          { step: num("How many 15° angles fill this angle? ☐", 6, { hint: "Count by 15s to 90.", explain: "90 ÷ 15 = 6." }), unit: 15, total: 90 },
        ]
      : [
          { step: num("How many right angles make this angle? ☐", 2, { hint: "A right angle is 90°. How many 90s make 180?", explain: "90 + 90 = 180. That is 2." }), unit: 90, total: 180 },
          { step: num("How many 60° angles fill this angle? ☐", 3, { hint: "Count by 60s to 180.", explain: "60, 120, 180. That is 3." }), unit: 60, total: 180 },
          { step: num("How many 45° angles fill this angle? ☐", 4, { hint: "Count by 45s to 180.", explain: "45, 90, 135, 180. That is 4." }), unit: 45, total: 180 },
          { step: num("How many 30° angles fill this angle? ☐", 6, { hint: "Count by 30s to 180.", explain: "180 ÷ 30 = 6." }), unit: 30, total: 180 },
        ];
  const fo = pickOne(follows);
  const follow = fo.step;
  const cf = countFrames(base, want, fo.unit, fo.total, { rest: fo.rest });
  follow.showMeHoldMs = showMs(cf.frames, cf.at.ask, cf.at.done);
  const steps: Step[] = [d.step, follow];
  const visual = (done: number, help?: VisualHelp): ReactNode => (help?.showMe && help.step === 1 ? <ShowMe frames={cf.frames} from={cf.at.ask} to={cf.at.done} /> : d.visual(done, help));
  return { title: want === 90 ? "A right angle by eye" : "A straight angle by eye", bucket: "benchmark", story: "No protractor this time.", steps, visual, wrapUp: `A ${want === 90 ? "right" : "straight"} angle is ${want}°.` };
}

/** The protractor is on: draw the angle, then how far to a right or a straight angle. */
function exactProblem(): Problem {
  const s = setupFor(target());
  const f = drawFrames(s, { place: false });
  const toStraight = s.m === 45 || coin(); // 45: "How far is 45° from a right angle?" would print its answer
  const d = drawStep(s, "placed", { frames: f.frames, from: f.at.zero, to: f.at.check });
  const steps: Step[] = [
    d.step,
    // Round 2, C2-04: the common wrong answers get their own lines.
    toStraight
      ? deg("How many more degrees would make a straight angle? ☐°", 180 - s.m, {
          hint: `A straight angle is 180°. 180 − ${s.m}.`,
          explain: `180 − ${s.m} = ${180 - s.m}.`,
          diagnose: (v) => (s.m < 90 && v === 90 - s.m ? "That makes a right angle. A straight angle is 180°." : v === s.m ? "That is the angle. How far is it to 180°?" : v === 180 + s.m ? `You added. Take ${s.m} away from 180.` : Math.abs(v - (180 - s.m)) === 10 ? "Count the tens again." : null),
        })
      : deg(`How far is ${s.m}° from a right angle? ☐°`, Math.abs(90 - s.m), {
          hint: `A right angle is 90°. Take the smaller number away from the bigger one: ${s.m} and 90.`,
          explain: `${Math.max(90, s.m)} − ${Math.min(90, s.m)} = ${Math.abs(90 - s.m)}.`,
          diagnose: (v) => (v === Math.abs(180 - s.m) ? "That is how far it is from a straight angle, 180°. Compare with 90°." : v === s.m ? "That is the angle. How far is it from 90°?" : v === 90 + s.m ? "You added. Take the smaller number away." : Math.abs(v - Math.abs(90 - s.m)) === 10 ? "Count the tens again." : null),
        }),
  ];
  return { title: "Draw it", bucket: "exact", story: "The protractor is on the black ray.", steps, visual: d.visual, wrapUp: `You drew ${aN(s.m)} ${s.m}° angle.` };
}

/** Place it yourself on a slanted ray, then acute or obtuse. */
function slantedProblem(): Problem {
  const s = setupFor(target(), { slant: true });
  const f = drawFrames(s);
  const d = drawStep(s, "place", { frames: f.frames, from: f.at.ask, to: f.at.check });
  const steps: Step[] = [
    d.step,
    pick(`Is ${aN(s.m)} ${s.m}° angle acute or obtuse?`, ["acute", "obtuse"], s.m < 90 ? 0 : 1, { hint: "Compare it with a right angle, 90°.", explain: s.m < 90 ? `Yes! ${s.m}° is less than 90°.` : `Yes, you are correct! ${s.m}° is more than 90°.` }),
  ];
  return {
    title: "Place it yourself",
    bucket: "slanted",
    story: "The black ray is slanted.",
    steps,
    visual: d.visual,
    wrapUp: `You drew ${aN(s.m)} ${s.m}° angle.`,
  };
}

/**
 * Which dot makes the angle? then the other numbers there. A third of the draws: "Mia draws to
 * dot X. Do you agree with Mia?" Round 1 (C1-07): when Mia is right, the next box asks the other
 * color's number at her dot (never the number her claim printed); when she is wrong, the angle her
 * dot makes. C1-17: Show me for "the other numbers" plays the `other` step.
 */
function pickDotProblem(): Problem {
  const s = setupFor(target(), { slant: coin(1 / 3) });
  const f = drawFrames(s, { place: false });
  const { dots, right } = dotsFor(s);
  const letters = dots.map((d) => d.label);
  const want = s.scale === "inner" ? s.m : 180 - s.m;
  const claim = coin(1 / 3);
  const oc = colorWord(s.scale === "inner" ? "outer" : "inner");
  const otherStep = (dot: string) =>
    num(`What do the ${oc} numbers show at dot ${dot}? ☐`, 180 - s.m, {
      hint: `Find dot ${dot}. Read the number in the other color next to it.`,
      explain: `${180 - s.m}. Those numbers start at the other end, so ${180 - s.m} is not the angle.`,
      diagnose: (v) => (v === s.m ? "That is the angle. Read the number in the other color." : Math.abs(v - (180 - s.m)) === 10 ? "Count the tens again." : null),
    });
  let steps: Step[];
  let asked = right;
  let show2 = { frames: f.frames, from: f.at.dot, to: f.at.other };
  if (claim) {
    const isRight = claimRight();
    const trapLetter = dots.find((d) => d.local === 180 - want)?.label;
    const x = isRight ? right : (trapLetter ?? pickOne(letters.filter((l) => l !== right)));
    asked = x;
    const xd = dots.find((d) => d.label === x)!;
    const drawn = s.scale === "inner" ? xd.local : 180 - xd.local;
    steps = [
      yesNo(`${MIA} wants ${aN(s.m)} ${s.m}° angle. She draws her ray to dot ${x}. Do you agree with ${MIA}?`, isRight, {
        hint: `Find the 0 on the black ray. Count up to ${s.m}. Which dot is there?`,
        explain: isRight ? `Yes! Dot ${x} is at ${s.m}.` : `Yes, you are correct! Dot ${right} is at ${s.m}, not dot ${x}.`,
      }),
    ];
    if (isRight) steps.push(otherStep(x));
    else {
      const fx = drawFrames({ ...s, m: drawn }, { place: false });
      show2 = { frames: fx.frames, from: fx.at.zero, to: fx.at.dot };
      steps.push(
        // Round 2, E2-37: "Dot A makes an angle" (the voice read "does dot A make" as "dot uh make").
        deg(`Dot ${x} makes an angle with the black ray. How many degrees is it? ☐°`, drawn, {
          hint: `Count up from the 0 on the black ray to dot ${x}.`,
          explain: `Dot ${x} makes ${aN(drawn)} ${drawn}° angle.`,
          diagnose: (v) => (v === 180 - drawn ? "That is on the other numbers. Count from the 0 on the black ray." : Math.abs(v - drawn) === 10 ? "Count the tens again." : null),
        })
      );
    }
  } else {
    steps = [
      pick(`Which dot makes ${aN(s.m)} ${s.m}° angle with the black ray?`, letters, letters.indexOf(right), { hint: `Find the 0 on the black ray. It is on the ${colorWord(s.scale)} numbers. Count up to ${s.m}.`, explain: `Dot ${right} is at ${s.m}.` }),
      otherStep(right),
    ];
  }
  hold(steps, f.frames, [
    { ask: f.at.zero, from: f.at.zero, to: f.at.dot },
    { ask: show2.from, from: show2.from, to: show2.to, frames: show2.frames },
  ]);
  return {
    title: claim ? `Do you agree with ${MIA}?` : "Pick the dot",
    bucket: "pickDot",
    story: "",
    steps,
    visual: (done, help) => {
      if (help?.showMe) return help.step === 1 ? <ShowMe frames={show2.frames} from={show2.from} to={show2.to} /> : <ShowMe frames={f.frames} from={f.at.zero} to={f.at.dot} />;
      return <DotsStill s={s} dots={dots} ring={done >= 1 ? asked : undefined} />;
    },
    wrapUp: `Dot ${right} makes ${aN(s.m)} ${s.m}° angle.`,
  };
}

export const drawAnAngle: Unit = {
  id: UNIT_ID,
  title: "Draw an Angle",
  goal: "Draw an angle of a given size with a protractor.",
  standard: "4.MD.6",
  keyIdea: (
    <>
      <p>Put the protractor on the black ray. Find the 0 on that ray. Count up and make a dot. Draw a ray through the dot.</p>
      <p>A right angle is a square corner, 90°. A straight angle is a straight line, 180°.</p>
    </>
  ),
  preview: () => <Still frames={ex65.frames} k={ex65.at.check} label="A 65° angle drawn with a protractor" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Right and straight", make: () => benchmarkProblem(), buckets: ["benchmark"] },
    { label: "Draw it", make: () => exactProblem(), buckets: ["exact"] },
    { label: "Place it yourself", make: () => slantedProblem(), buckets: ["slanted"] },
    { label: "Pick the dot", make: () => pickDotProblem(), buckets: ["pickDot"] },
  ],
  requiredBuckets: [...U3_BUCKETS],
  test: drawAnAngleTest,
};

