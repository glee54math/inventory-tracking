import { useState } from "react";
import { StepCarousel, StepPlay } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import { pick } from "../../../shared/lib/math";
import { choice, pointing, type NumberStep, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { ShowPlay, StillFrame, aboutFrames, aboutPieces, addFrames, checkPic, inRows, ofKind, planVisual, showMs, takeFrames, wordFirst, type StepPlan } from "../diagrams/Moves";
import { Digits, DigitsSum, T3, TONE_H, pv } from "../diagrams/easColors";
import { closeTo, drawAdd3, drawJudge, drawSub2, drawSub3, hundredsW, nowThere, onesFactHint, onesFactWhy, onesW, placeSums, takePlan, tensW, type PlaceSums, type Sub3Kind, type TakePlan } from "../logic";
import { addSubtractWithin1000Test } from "./AddSubtractWithin1000Test";

// ============================================================================
// Unit 4: Adding and Subtracting Within 1000 (2.NBT.5, 2.NBT.7, CA 2.NBT.7.1).
// Rebuilt 2026-12-03 from the approved mockup. Mr. Lee's decisions: put each
// place together ("10 ones make a new ten", "10 tens make a new hundred");
// take away each place ("Break a ten into 10 ones", "Break a hundred into 10
// tens"); written work as place sums; the first subtraction is 2-digit
// (62 − 27); estimating says "close to" a hundred on a number line (never
// "round"), and the picture never shows the estimate before it is asked.
// ============================================================================

const EX_ADD = [256, 137];
const EX_TAKE: [number, number] = [352, 127];
const EX_ZERO: [number, number] = [305, 127];
const EX_NEWH = [275, 148];
const EX_ABOUT: [number, number] = [289, 412];
// Round 1 (C1-11b): an answer that is NOT close. 178 + 409 = 587, about 600; Ben gets 887.
// Round 2 (C2-12): Sam gets 287 (too small) in the same tab.
const EX_TOOBIG: [number, number] = [178, 409];

// The Watch examples' frames (a Check's "Look here" jumps to the step it names: 2026-12-04, answer 6A).
const exAdd = addFrames(EX_ADD);
const exTake = takeFrames(...EX_TAKE);
const exZero = takeFrames(...EX_ZERO);
const exAbout = aboutFrames(...EX_ABOUT);

const LOOK = {
  add: { target: "u4-add", label: "Explore: 256 + 137", say: "Look here. Put each place together. Hundreds, tens, ones." },
  addH: { target: "u4-add-h", label: "Explore: 256 + 137", say: "Look here. Put the hundreds together." },
  addT: { target: "u4-add-t", label: "Explore: 256 + 137", say: "Look here. Put the tens together." },
  addO: { target: "u4-add-o", label: "Explore: 256 + 137", say: "Look here. Put the ones together." },
  addEnd: { target: "u4-add-end", label: "Explore: 256 + 137", say: "Look here. 10 ones make a new ten." },
  take: { target: "u4-take", label: "Explore: 352 − 127", say: "Look here. Not enough ones. Break a ten." },
  takeBreak: { target: "u4-take-break", label: "Explore: 352 − 127", say: "Look here. Break a ten. 1 ten is 10 ones." },
  takeOnes: { target: "u4-take-ones", label: "Explore: 352 − 127", say: "Look here. Take away the ones." },
  takeTens: { target: "u4-take-tens", label: "Explore: 352 − 127", say: "Look here. Take away the tens." },
  takeEnd: { target: "u4-take-end", label: "Explore: 352 − 127", say: "Look here. What is left?" },
  noTens: { target: "u4-notens", label: "Explore: 305 − 127", say: "Look here. No tens. Break a hundred first." },
  noTensCount: { target: "u4-notens-count", label: "Explore: 305 − 127", say: "Look here. Count the sticks. Look at the empty spot." },
  noTensTens: { target: "u4-notens-tens", label: "Explore: 305 − 127", say: "Look here. 1 hundred is 10 tens." },
  noTensOnes: { target: "u4-notens-ones", label: "Explore: 305 − 127", say: "Look here. Break a ten. Take away the ones." },
  noTensTake: { target: "u4-notens-take", label: "Explore: 305 − 127", say: "Look here. Take away the tens." },
  noTensEnd: { target: "u4-notens-end", label: "Explore: 305 − 127", say: "Look here. What is left?" },
  newHundred: { target: "u4-newhundred", label: "Explore: 275 + 148", say: "Look here. 10 tens make a new hundred." },
  // Round 1 (E1-20): no hidden relative clause.
  about: { target: "u4-about", label: "Explore: about how much?", say: "Look here. Look at the dot. Which hundred is it close to?" },
  aboutSum: { target: "u4-about-sum", label: "Explore: about how much?", say: "Look here. Add the hundreds." },
  aboutEnd: { target: "u4-about-end", label: "Explore: about how much?", say: "Look here. Is the answer close?" },
  // Round 2 (E2-05): no hidden relative clause; say whose answer.
  tooBig: { target: "u4-toobig", label: "Explore: too big?", say: "Look here. About 600. Is Ben's answer close to 600?" },
};

/**
 * Round 1 (C1-06 + E1-14 + E1-06): the take-away mistake lines. The "flip"
 * (7 − 2 instead of 12 − 7) is named as the wrong fact, then the right one, in
 * operation order; no "flip" word. When the flip answer equals the
 * "forgot the broken ten" answer (62 − 27: both 45), the broken-ten line wins:
 * the student has already typed 12 − 7 = 5 right, so 45 means the tens.
 */
export function flipOf(a: number, b: number): number {
  const sa = String(a);
  const sb = String(b).padStart(sa.length, "0");
  return Number(
    sa
      .split("")
      .map((d, i) => Math.abs(Number(d) - Number(sb[i])))
      .join("")
  );
}
function takeWhy(p: TakePlan): Record<number, string> {
  const why: Record<number, string> = {};
  const flip = flipOf(p.a, p.b);
  if (flip !== p.diff && p.breakTen)
    why[flip] = p.zeroTens ? `Not ${p.B.o} − ${p.A.o}. Break a hundred, then a ten. Then do ${p.onesNow} − ${p.B.o}.` : `Not ${p.B.o} − ${p.A.o}. Break a ten. Then do ${p.onesNow} − ${p.B.o}.`;
  else if (flip !== p.diff && p.breakHundred) why[flip] = `In the tens: not ${p.B.t} − ${p.tensAfterOnes}. Break a hundred. Then do ${p.tensNow} − ${p.B.t}.`;
  // Round 2 (E2-03): "Now there is 1 hundred." / "Now there are no tens." (nowThere).
  if (p.breakHundred) why[p.diff + 100] = `You broke a hundred. ${nowThere(p.hundredsNow, "hundred", "hundreds")}`;
  if (p.breakTen)
    why[p.diff + 10] =
      p.breakHundred && !p.zeroTens ? "You broke a ten. Then you broke a hundred. Count the tens again." : `You broke a ten. ${nowThere(p.tensAfterOnes, "ten", "tens")}`;
  return why;
}

const placePrompt = (place: "h" | "t" | "o", vals: number[], op = "+") => {
  const word = place === "h" ? "hundreds" : place === "t" ? "tens" : "ones";
  const tone = place === "h" ? "h" : place === "t" ? "a" : "b";
  return (
    <>
      {op === "+" ? "Add" : "Take away"} the <T3 tone={tone}>{word}</T3>: <T3 tone={tone}>{vals.join(` ${op} `)}</T3> = ☐
    </>
  );
};

const YES_NO = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];
const SENSE = [
  { id: "yes", label: "Yes" },
  { id: "big", label: "No. It is too big." },
  { id: "small", label: "No. It is too small." },
];

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 4). Numbers (248 + 135, 62 − 27,
// 403 − 158, 312 + 489) are not the Explore examples.
// ============================================================================

function Within1000Check({ onComplete }: { onComplete?: () => void }) {
  const q1 = addFrames([248, 135]);
  const q2 = takeFrames(62, 27);
  const q2t = takeFrames(54, 18);
  const q3 = takeFrames(403, 158);
  const q4 = aboutFrames(312, 489);
  const s1 = placeSums([248, 135]);
  const aboutPic = (opts: Parameters<typeof aboutPieces>[2], ring?: (p: { id: string }) => boolean) => <StillFrame frames={q4.frames} k={0} pieces={aboutPieces(312, 489, opts)} ring={ring} label="Two number lines" />;
  /** "Not enough ones" pick, then break a ten, the ones, the answer (main question and twin). */
  const takeSteps = (f: typeof q2, a: number, b: number) => {
    const p = takePlan(a, b);
    return [
      {
        prompt: pv("Break a ten. How many ones are there now?"),
        answer: p.onesNow,
        tone: "b" as const,
        picture: checkPic(f.frames, f.at.onesShort!, f.at.tenBroken!, ofKind("stick")),
        nudge: pv(`1 ten is 10 ones. ${p.A.o} ones and 10 more.`),
        why: { [p.A.o]: "Break a ten first. Then count the ones.", [p.A.o + 1]: pv("A ten is 10 ones, not 1 one.") },
        showText: pv(`Watch: break a ten. 10 ones. Now ${onesW(p.onesNow)}.`),
        praise: pv(`Yes! ${onesW(p.onesNow)}.`),
        look: LOOK.takeBreak,
      },
      {
        prompt: (
          <>
            <T3 tone="b">
              {p.onesNow} − {p.B.o}
            </T3>{" "}
            = ☐
          </>
        ),
        answer: p.onesLeft,
        tone: "b" as const,
        picture: checkPic(f.frames, f.at.tenBroken!, f.at.ones, ofKind("cube")),
        // Round 1 (E1-16): the numbers in operation order.
        nudge: `Start at ${p.onesNow}. Take away ${p.B.o}.`,
        why: {},
        showText: pv(`Watch: take away ${onesW(p.B.o)}. ${onesW(p.onesLeft)} left.`),
        praise: `Yes! ${p.onesNow} − ${p.B.o} = ${p.onesLeft}.`,
        look: LOOK.takeOnes,
      },
      // Mr. Lee 2026-12-04 (redesign 4A): the tens get their own step before the total,
      // as in the Watch picture ("Tens: 50 − 20 = 30").
      {
        prompt: (
          <>
            <T3 tone="a">
              Tens: {p.tensNow * 10} − {p.B.t * 10}
            </T3>{" "}
            = ☐
          </>
        ),
        answer: p.tensLeft * 10,
        tone: "a" as const,
        picture: checkPic(f.frames, f.at.ones, f.at.tens, ofKind("stick")),
        nudge: pv(`${tensW(p.tensNow)}. Take away ${tensW(p.B.t)}.`),
        why: {
          [(p.tensNow + p.B.t) * 10]: "Take away. Do not add.",
          ...(p.A.t > p.B.t ? { [(p.A.t - p.B.t) * 10]: pv(`You broke a ten. ${nowThere(p.tensNow, "ten", "tens")}`) } : {}),
          [p.tensLeft]: pv(`${tensW(p.tensLeft)} is ${p.tensLeft * 10}.`),
        },
        showText: pv(`Watch: take away ${tensW(p.B.t)}. ${tensW(p.tensLeft)} left.`),
        praise: `Yes! ${p.tensNow * 10} − ${p.B.t * 10} = ${p.tensLeft * 10}.`,
        look: LOOK.takeTens,
      },
      {
        prompt: `${a} − ${b} = ☐`,
        answer: a - b,
        tone: "c" as const,
        picture: checkPic(f.frames, f.at.tens, f.at.end),
        nudge: pv(`What is left? ${tensW(p.tensLeft)} and ${onesW(p.onesLeft)}.`),
        why: takeWhy(p),
        showText: pv(`Watch: what is left? ${p.tensLeft * 10} + ${p.onesLeft} = ${a - b}.`),
        praise: `Yes! ${a} − ${b} = ${a - b}.`,
        look: LOOK.takeEnd,
      },
    ];
  };
  const q2steps = takeSteps(q2, 62, 27);
  const q2twinSteps = takeSteps(q2t, 54, 18);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                <DigitsSum nums={[248, 135]} />. {placePrompt("h", s1.hv)}
              </>
            }
            answer={300}
            tone={TONE_H}
            picture={checkPic(q1.frames, q1.at.start, q1.at.hundreds!, inRows("flat"))}
            nudge={pv("Count the big squares by 100s.")}
            why={{ 3: pv("That is 3 hundreds. What are 3 hundreds worth?") }}
            showText={pv("Watch: put the hundreds together. 3 hundreds is 300.")}
            praise="Yes! 200 + 100 = 300."
            look={LOOK.addH}
            then={[
              {
                prompt: placePrompt("t", s1.tv),
                answer: 70,
                tone: "a",
                picture: checkPic(q1.frames, q1.at.hundreds!, q1.at.tens, inRows("stick")),
                nudge: pv("Count the sticks by 10s."),
                why: { 7: pv("That is 7 tens. What are 7 tens worth?") },
                showText: pv("Watch: put the tens together. 7 tens is 70."),
                praise: "Yes! 40 + 30 = 70.",
                look: LOOK.addT,
              },
              {
                prompt: placePrompt("o", s1.ov),
                answer: 13,
                tone: "b",
                picture: checkPic(q1.frames, q1.at.tens, q1.at.ones, inRows("cube")),
                // Round 1 (C1-12): make a ten (MG2's words).
                nudge: onesFactHint(8, 5),
                why: { 12: onesFactWhy(8, 5), 14: onesFactWhy(8, 5) },
                showText: pv("Watch: put the ones together. 13 ones."),
                praise: "Yes! 8 + 5 = 13.",
                look: LOOK.addO,
              },
              {
                prompt: (
                  <>
                    <DigitsSum nums={[248, 135]} /> = ☐
                  </>
                ),
                answer: 383,
                tone: "c",
                picture: checkPic(q1.frames, q1.at.ones, q1.at.end, ofKind("cube")),
                nudge: pv("300 + 70 + 13. 10 ones make a new ten."),
                why: { 373: "Count the new ten too.", 3713: pv("You wrote 3, then 7, then 13. 10 ones make a new ten.") },
                showText: pv("Watch: 10 ones make a new ten. 3 hundreds, 8 tens, 3 ones. 383."),
                praise: "Yes! 248 + 135 = 383.",
                look: LOOK.addEnd,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={pv("62 − 27. Are there enough ones to take away 7?")}
            picture={(m) => <StillFrame frames={q2.frames} k={q2.at.start} ring={m === "wrong" ? ofKind("cube") : undefined} />}
            showPicture={<ShowPlay frames={q2.frames} from={q2.at.start} to={q2.at.onesShort!} />}
            options={YES_NO}
            answer="no"
            why={{ yes: pv("Count the cubes. Are there 7?") }}
            showText={pv("Watch: only 2 ones. Not enough to take away 7.")}
            // Round 1 (E1-03): the answer was No, so not "Yes!".
            praise={pv("Right! Only 2 ones. Not enough.")}
            look={LOOK.take}
            then={q2steps}
            // Same answer (No) as the question it replaces, with its own numbers.
            twin={{
              prompt: pv("54 − 18. Are there enough ones to take away 8?"),
              picture: <StillFrame frames={q2t.frames} k={q2t.at.start} ring={ofKind("cube")} />,
              showPicture: <ShowPlay frames={q2t.frames} from={q2t.at.start} to={q2t.at.onesShort!} />,
              options: YES_NO,
              answer: "no",
              why: { yes: pv("Count the cubes. Are there 8?") },
              showText: pv("Watch: only 4 ones. Not enough to take away 8."),
              praise: pv("Right! Only 4 ones. Not enough."),
              then: q2twinSteps,
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={pv("403 − 158. 403 = 4 hundreds, ☐ tens and 3 ones.")}
            answer={0}
            tone="a"
            // Round 1 (C1-07): the show-it stays on this step (the empty spot, ringed);
            // it no longer plays into "Break a hundred", the next step's answer.
            picture={(m: CheckMode) => <StillFrame frames={q3.frames} k={q3.at.start} ring={m === "wrong" || m === "show" ? ofKind("slot") : undefined} work={false} />}
            nudge={pv("Count the sticks. Look at the empty spot.")}
            why={{ 3: pv("3 is the ones. Look for sticks."), 4: pv("4 is the hundreds. Look for sticks."), 40: pv("Count the sticks. Are there any?") }}
            showText={pv("Watch: no sticks. 0 tens.")}
            // Round 1 (E1-17): "No tens to break" was the next step's answer.
            praise={pv("Yes! 0 tens.")}
            look={LOOK.noTensCount}
            then={[
              {
                // Round 2 (E2-02): one wording for every answer, "No" included.
                prompt: pv("Take away 8 ones. Do you need to break something first?"),
                answer: "hundred",
                options: [
                  { id: "ten", label: pv("Yes, a ten") },
                  { id: "hundred", label: pv("Yes, a hundred") },
                  { id: "nothing", label: "No" },
                ],
                // The show-it stops at "Break a hundred first" (the 10 tens are the next step's answer).
                picture: checkPic(q3.frames, q3.at.start, q3.at.onesShort! + 1, ofKind("slot")),
                nudge: pv("3 ones is not enough. Are there tens to break?"),
                why: { ten: pv("There are no tens to break."), nothing: pv("3 ones. You need 8. Not enough.") },
                showText: pv("Watch: no tens. Break a hundred into 10 tens."),
                praise: pv("Yes! No tens. Break a hundred first."),
                look: LOOK.noTens,
              },
              {
                prompt: pv("You broke a hundred. How many tens are there now?"),
                answer: 10,
                tone: "a",
                picture: (m: CheckMode) => <StillFrame frames={q3.frames} k={q3.at.zeroTensBroken!} ring={m === "wrong" ? ofKind("stick") : undefined} />,
                nudge: pv("Count the sticks."),
                // Round 1 (E1-17): the line for 1 no longer states the answer.
                why: { 1: pv("That is the hundred you broke. Count the sticks."), 9: pv("Count the sticks again.") },
                showText: pv("1 hundred is 10 tens."),
                praise: pv("Yes! 10 tens."),
                look: LOOK.noTensTens,
              },
              // Mr. Lee 2026-12-04 (redesign 4A): each place gets its step, as in the Watch picture.
              {
                prompt: (
                  <>
                    {pv("Break a ten. 13 ones. Take away the ones:")}{" "}
                    <T3 tone="b">Ones: 13 − 8</T3> = ☐
                  </>
                ),
                answer: 5,
                tone: "b",
                picture: checkPic(q3.frames, q3.at.zeroTensBroken!, q3.at.ones, ofKind("cube")),
                nudge: "Start at 13. Take away 8.",
                why: { 21: "Take away. Do not add." },
                showText: pv("Watch: break a ten. 13 ones. Take away 8 ones. 5 ones left."),
                praise: "Yes! 13 − 8 = 5.",
                look: LOOK.noTensOnes,
              },
              {
                prompt: (
                  <>
                    <T3 tone="a">Tens: 90 − 50</T3> = ☐
                  </>
                ),
                answer: 40,
                tone: "a",
                picture: checkPic(q3.frames, q3.at.ones, q3.at.tens, ofKind("stick")),
                nudge: pv("9 tens. Take away 5 tens."),
                why: { 50: pv("You broke a ten for the ones. Now there are 9 tens."), 140: "Take away. Do not add.", 4: pv("4 tens is 40.") },
                showText: pv("Watch: take away 5 tens. 4 tens left."),
                praise: "Yes! 90 − 50 = 40.",
                look: LOOK.noTensTake,
              },
              {
                prompt: "403 − 158 = ☐",
                answer: 245,
                tone: "c",
                picture: checkPic(q3.frames, q3.at.tens, q3.at.end),
                nudge: pv("Take away 1 hundred. Then 200 + 40 + 5."),
                why: { ...takeWhy(takePlan(403, 158)), 255: pv("You broke a ten. Now there are 9 tens. Take away 5 tens.") },
                showText: pv("Watch: take away 1 hundred. 2 hundreds left. 200 + 40 + 5 = 245."),
                praise: "Yes! 403 − 158 = 245.",
                look: LOOK.noTensEnd,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="Mia adds 312 + 489. She gets 801. 312 is close to 300. 489 is close to ☐."
            answer={500}
            tone="c"
            picture={(m) =>
              m === "show" ? <ShowPlay frames={q4.frames} from={q4.at.a} to={q4.at.b} /> : m === "done" ? aboutPic({ ringA: true, ringB: true }) : aboutPic({ ringA: true }, m === "wrong" ? (p) => p.id === "bd" : undefined)
            }
            nudge="Look at the dot. Which end is it closer to?"
            why={{ 400: "Look at the dot. Is it near 400 or 500?", 490: "Find a hundred, like 300." }}
            showText="Watch: 489 is close to 500."
            praise="Yes! 489 is close to 500."
            look={LOOK.about}
            then={[
              {
                prompt: "About how much? 300 + 500 = ☐",
                answer: 800,
                tone: "c",
                picture: (m) => (m === "show" ? <ShowPlay frames={q4.frames} from={q4.at.b} to={q4.at.sum} /> : aboutPic({ ringA: true, ringB: true })),
                nudge: "3 hundreds and 5 hundreds.",
                why: { 700: "Count the hundreds again. 3 and 5." },
                showText: "Watch: 300 + 500 = 800. About 800.",
                praise: "Yes! About 800.",
                look: LOOK.aboutSum,
              },
              {
                // Round 1 (E1-18): one tense ("gets", as in the question).
                prompt: "Mia gets 801. Does it make sense?",
                answer: "yes",
                options: SENSE,
                nudge: "Is 801 close to 800?",
                why: { big: "801 is close to 800. It is not too big.", small: "801 is close to 800. It is not too small." },
                showText: "801 is close to 800. It makes sense.",
                praise: "Yes! 801 is close to 800. It makes sense.",
                look: LOOK.aboutEnd,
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
  // Step by step (2026-12-04): every step stays listed; only one example plays at a time;
  // a Check's "Look here" jumps to the step it names (moreSpots).
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="256 + 137 and 352 − 127"
      examples={[
        {
          id: "add",
          label: "256 + 137",
          spot: LOOK.add.target,
          frames: exAdd.frames,
          moreSpots: [
            { spot: LOOK.addH.target, lookFrom: exAdd.at.hundreds },
            { spot: LOOK.addT.target, lookFrom: exAdd.at.tens },
            { spot: LOOK.addO.target, lookFrom: exAdd.at.ones },
            { spot: LOOK.addEnd.target, lookFrom: exAdd.at.ones + 1 },
          ],
        },
        {
          id: "take",
          label: "352 − 127",
          spot: LOOK.take.target,
          lookFrom: exTake.at.onesShort,
          frames: exTake.frames,
          moreSpots: [
            { spot: LOOK.takeBreak.target, lookFrom: exTake.at.onesShort! + 1 },
            { spot: LOOK.takeOnes.target, lookFrom: exTake.at.ones },
            { spot: LOOK.takeTens.target, lookFrom: exTake.at.tens },
            { spot: LOOK.takeEnd.target, lookFrom: exTake.at.end },
          ],
        },
        {
          id: "noTens",
          label: "305 − 127: no tens",
          spot: LOOK.noTens.target,
          lookFrom: exZero.at.onesShort! + 1,
          frames: exZero.frames,
          moreSpots: [
            { spot: LOOK.noTensCount.target, lookFrom: exZero.at.start },
            { spot: LOOK.noTensTens.target, lookFrom: exZero.at.zeroTensBroken },
            { spot: LOOK.noTensOnes.target, lookFrom: exZero.at.ones },
            { spot: LOOK.noTensTake.target, lookFrom: exZero.at.tens },
            { spot: LOOK.noTensEnd.target, lookFrom: exZero.at.end },
          ],
        },
        {
          id: "newHundred",
          label: "275 + 148: a new hundred",
          spot: LOOK.newHundred.target,
          frames: addFrames(EX_NEWH).frames,
        },
        {
          id: "about",
          label: "About how much?",
          spot: LOOK.about.target,
          frames: exAbout.frames,
          moreSpots: [
            { spot: LOOK.aboutSum.target, lookFrom: exAbout.at.sum },
            { spot: LOOK.aboutEnd.target, lookFrom: exAbout.at.end },
          ],
        },
        // Round 1 (C1-11b): an answer that is not close (Practice and the Test ask "too big / too small").
        // Round 2 (E2-05): Ben's answer is set up ("adds … gets"). (C2-12): Sam's 287, too small, too.
        {
          id: "tooBig",
          label: "Too big? Too small?",
          spot: LOOK.tooBig.target,
          lookFrom: 4,
          frames: aboutFrames(...EX_TOOBIG, { name: "Ben", said: 887, also: { name: "Sam", said: 287 } }).frames,
        },
      ]}
    />
  );
}

function TryIt() {
  // 275 + 148 makes a new ten and a new hundred; not a Check answer.
  const [op, setOp] = useState<"add" | "sub">("add");
  const [a, setA] = useState(275);
  const [b, setB] = useState(148);
  const [run, setRun] = useState(0);
  const bMax = op === "add" ? 999 - a : a - 10;
  const bNow = Math.min(b, bMax);
  const frames = op === "add" ? addFrames([a, bNow]).frames : takeFrames(a, bNow).frames;
  return (
    <div {...lookHereSpot("u4-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Pick add or take away and two numbers. Then tap Watch.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Add or take away"
          value={op}
          onChange={(v) => {
            setOp(v);
            // Linked controls stay in range: a smaller top pulls the second number down.
            // Round 1 (C1-15): take away starts at 120, so the first number moves up to it.
            const aNow = v === "sub" ? Math.max(a, 120) : Math.min(a, 989);
            setA(aNow);
            setB((old) => Math.min(old, v === "add" ? 999 - aNow : aNow - 10));
            setRun(0);
          }}
          // Round 1 (E1-21): no "+" / "−" (read "plus Add" / "minus Take away").
          options={[
            { id: "add", label: "Add" },
            { id: "sub", label: "Take away" },
          ]}
        />
      </div>
      <div className="control-row" data-readaloud-part>
        <Stepper
          label="First number"
          value={a}
          min={op === "add" ? 100 : 120}
          max={op === "add" ? 989 : 999}
          onChange={(v) => {
            setA(v);
            setB((old) => Math.min(old, op === "add" ? 999 - v : v - 10));
            setRun(0);
          }}
          tone="c"
        />
        <Stepper
          label="Second number"
          value={bNow}
          min={10}
          max={bMax}
          onChange={(v) => {
            setB(v);
            setRun(0);
          }}
          tone="c"
        />
        <button type="button" className="btn primary" onClick={() => setRun((r) => r + 1)}>
          ▶️ Watch
        </button>
      </div>
      <div style={{ maxWidth: 500 }}>{run ? <StepPlay key={run} frames={frames} /> : <StillFrame frames={frames} k={0} work={false} />}</div>
      {run > 0 && (
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>
          <Digits n={a} /> {op === "add" ? "+" : "−"} <Digits n={bNow} /> = {op === "add" ? a + bNow : a - bNow}.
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
      {(introActive || showCheck) && <Within1000Check onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const ADD3_BUCKETS = ["add3", "add3Both"] as const;
export const SUB_BUCKETS = ["sub2", "sub3", "sub3BreakHundred", "sub3ZeroTens"] as const;
export const ABOUT_BUCKETS = ["estimate"] as const;
export const WITHIN1000_BUCKETS = [...ADD3_BUCKETS, ...SUB_BUCKETS, ...ABOUT_BUCKETS];

function placeStep(place: "h" | "t" | "o", s: PlaceSums): NumberStep {
  const vals = place === "h" ? s.hv : place === "t" ? s.tv : s.ov;
  const sum = place === "h" ? s.hSum : place === "t" ? s.tSum : s.oSum;
  const tone = place === "h" ? TONE_H : place === "t" ? "a" : "b";
  const count = place === "h" ? sum / 100 : place === "t" ? sum / 10 : sum;
  const word = place === "h" ? "hundreds" : place === "t" ? "tens" : "ones";
  return {
    kind: "number",
    prompt: placePrompt(place, vals),
    // Round 1 (C1-12): the ones over 10 make a ten (MG2's words), not "count on".
    hint: place === "h" ? pv("Count the big squares by 100s.") : place === "t" ? pv("Count the sticks by 10s.") : onesFactHint(vals[0], vals[1]),
    showMe: pv(place === "h" ? `Put the hundreds together. ${hundredsW(count)} is ${sum}.` : place === "t" ? `Put the tens together. ${tensW(count)} is ${sum}.` : `Put the ones together. ${onesW(sum)}.`),
    explain: (
      <T3 tone={place === "h" ? "h" : place === "t" ? "a" : "b"}>
        {word[0].toUpperCase() + word.slice(1)}: {vals.join(" + ")} = {sum}.
      </T3>
    ),
    answer: sum,
    tone,
    diagnose: (v) => (place !== "o" && v === count ? `You typed ${count}. Count the ${word} by ${place === "h" ? "100s" : "10s"}.` : null),
  };
}

function add3Problem(bucket: (typeof ADD3_BUCKETS)[number]): Problem {
  const nums = drawAdd3(bucket === "add3Both" ? "both" : pick(["none", "one"] as const));
  const s = placeSums(nums);
  const { frames, at } = addFrames(nums);
  const plan: StepPlan[] = [
    { from: at.start, to: at.hundreds!, ring: inRows("flat") },
    { from: at.hundreds!, to: at.tens, ring: inRows("stick") },
    { from: at.tens, to: at.ones, ring: inRows("cube") },
    { from: at.ones, to: at.end, ring: s.oSum >= 10 ? ofKind("cube") : ofKind("stick") },
  ];
  const last = [s.hSum, s.tSum, s.oSum].filter((v) => v > 0);
  // Round 1 (E1-22): "Put 300, 70 and 8 together."
  const listAnd = `${last.slice(0, -1).join(", ")} and ${last[last.length - 1]}`;
  const total: NumberStep = {
    kind: "number",
    prompt: (
      <>
        So <DigitsSum nums={nums} /> = ?
      </>
    ),
    hint: s.newHundreds ? pv("10 ones make a new ten. 10 tens make a new hundred.") : s.newTens ? pv("10 ones make a new ten.") : `Put ${listAnd} together.`,
    showMe: `${last.join(" + ")} = ${s.total}.`,
    explain: `${last.join(" + ")} = ${s.total}.`,
    answer: s.total,
    tone: "c",
    diagnose: (v) => {
      if (s.newTens && v === s.total - 10) return "Count the new ten too.";
      if (s.newHundreds && v === s.total - 100) return "10 tens make a new hundred. Count it.";
      // Round 1 (E1-02): say what was written, not "side by side".
      if (v === Number(`${s.hSum / 100}${s.tSum / 10}${s.oSum}`) && s.oSum >= 10) return `You wrote ${s.hSum / 100}, then ${s.tSum / 10}, then ${s.oSum}. 10 ones make a new ten.`;
      return null;
    },
  };
  const steps = [placeStep("h", s), placeStep("t", s), placeStep("o", s), total];
  steps.forEach((st, i) => (st.showMeHoldMs = showMs(frames, plan[i].from, plan[i].to)));
  // Round 1 (C1-02): half the draws are words only at first, as in the Test; the blocks come in as help.
  const bare = Math.random() < 0.5;
  return {
    title: "Add within 1000",
    bucket,
    story: (
      <>
        Add: <DigitsSum nums={nums} />
      </>
    ),
    visual: bare ? wordFirst(planVisual(frames, plan), steps.length) : planVisual(frames, plan),
    steps,
    wrapUp: `${last.join(" + ")} = ${s.total}. So ${nums.join(" + ")} = ${s.total}.`,
  };
}

const enoughOnes = (bo: number, ao: number): Step =>
  choice(
    {
      prompt: pv(`Are there enough ones to take away ${bo}?`),
      hint: pv(`Count the cubes. Are there ${bo}?`),
      // Round 1 (E1-22): "No ones", not "Only 0 ones".
      showMe: ao >= bo ? pv(`${onesW(ao)}. Enough to take away ${bo}.`) : ao === 0 ? pv("No ones. Not enough.") : pv(`Only ${onesW(ao)}. Not enough.`),
      // Round 2 (C2-01): the Yes line no longer says the count (the next step asks it).
      explain: ao >= bo ? pv("Yes. There are enough ones.") : ao === 0 ? pv("No. There are no ones.") : pv(`No. Only ${onesW(ao)}.`),
    },
    ao >= bo ? "Yes" : "No",
    [ao >= bo ? "No" : "Yes"]
  );

/** Round 1 (C1-03): "Are there enough tens?" asked in sub3 too, so it is Yes or No by the numbers. */
const enoughTens = (p: TakePlan): Step => {
  const enough = !p.breakHundred;
  const have = p.tensAfterOnes;
  return choice(
    {
      prompt: pv(`Are there enough tens to take away ${tensW(p.B.t)}?`),
      hint: pv(`Count the sticks. Are there ${p.B.t}?`),
      showMe: enough ? pv(`${tensW(have)}. Enough to take away ${p.B.t}.`) : have === 0 ? pv("No tens. Not enough.") : pv(`Only ${tensW(have)}. Not enough.`),
      // Round 2 (C2-01): the Yes line no longer says the count (the next step asks it).
      explain: enough ? pv("Yes. There are enough tens.") : have === 0 ? pv("No. There are no tens.") : pv(`No. Only ${tensW(have)}.`),
    },
    enough ? "Yes" : "No",
    [enough ? "No" : "Yes"]
  );
};

/**
 * Round 1 (C1-03): the first break across the take-aways: a ten, none, or (no tens) a hundred.
 * Round 2 (E2-02): "Do you need to break something first?" (Yes, a ten / Yes, a hundred / No):
 * the old "What do you break first?" took for granted that something breaks.
 */
const BREAK = { ten: "Yes, a ten", hundred: "Yes, a hundred", none: "No" } as const;
const breakFirst = (p: TakePlan): Step => {
  const ans = p.zeroTens ? BREAK.hundred : p.breakTen ? BREAK.ten : BREAK.none;
  return choice(
    {
      prompt: pv(`Take away ${onesW(p.B.o)}. Do you need to break something first?`),
      hint: p.zeroTens ? pv("Not enough ones. Are there tens to break?") : pv(`Count the cubes. Are there ${p.B.o}?`),
      showMe: p.zeroTens
        ? pv("No tens. Break a hundred into 10 tens.")
        : p.breakTen
          ? pv(`${p.A.o === 0 ? "No ones" : `Only ${onesW(p.A.o)}`}. Not enough. Break a ten.`)
          : pv(`${onesW(p.A.o)}. That is enough. No need to break.`),
      explain: p.zeroTens ? pv("Yes. No tens. Break a hundred first.") : p.breakTen ? pv("Yes. Break a ten.") : pv("No. There are enough ones."),
    },
    ans,
    Object.values(BREAK).filter((x) => x !== ans)
  );
};

function finalTake(a: number, b: number): NumberStep {
  const p = takePlan(a, b);
  const why = takeWhy(p);
  return {
    kind: "number",
    prompt: `So ${a} − ${b} = ?`,
    hint: pv(p.B.h ? `Take away ${tensW(p.B.t)} and ${hundredsW(p.B.h)}.` : `Take away ${tensW(p.B.t)}.`),
    showMe: pv(`${[...(p.B.t ? [`Take away ${tensW(p.B.t)}.`] : []), ...(p.B.h ? [`Take away ${hundredsW(p.B.h)}.`] : [])].join(" ")} ${a - b}.`),
    explain: `${a} − ${b} = ${a - b}.`,
    answer: a - b,
    tone: "c",
    // Round 1 (C1-06 + E1-14): the flip is named as the wrong fact ("Not 7 − 2. Break a ten. Then do 12 − 7.").
    diagnose: (v) => why[v] ?? (v === a + b ? "Take away. Do not add." : null),
  };
}

/**
 * Round 1 (C1-03): sub3 mixes break a ten, no break and break a ten then a
 * hundred. "Tens short only" stays in its own bucket: there "a hundred" could
 * also be read as the first thing you break, and every wrong choice must be false.
 * Round 2 (C2-01): 1 : 3 : 3 (replaced in round 3).
 * Round 3 (C3-02): 1 : 1 : 1 : 1 with "ones fine, tens short" (breakHundred) added. The
 * prompt now names the ones ("Take away 4 ones. Do you need to break something first?"),
 * so its answer is No and "Yes, a hundred" is false. The two decisions no longer predict
 * each other: "break something first?" a ten 50 / No 50, "enough tens?" Yes 50 / No 50,
 * each pair a quarter. Break a ten only (the Explore case) is 1 in 4.
 */
const SUB3_KINDS: Sub3Kind[] = ["noBreak", "breakTen", "breakHundred", "both"];

function subProblem(bucket: (typeof SUB_BUCKETS)[number]): Problem {
  // Round 1 (C1-03): the two "break a hundred" buckets also draw problems where the answer
  // to their decision step is the other one: half of sub3BreakHundred has enough tens
  // (Yes), half of sub3ZeroTens has enough ones (then "Are there enough tens?" is No).
  const kind: Sub3Kind =
    bucket === "sub3"
      ? pick(SUB3_KINDS)
      : bucket === "sub3BreakHundred"
        ? pick(["breakHundred", "noBreak"] as const)
        : pick(["zeroTens", "zeroTensOnesOk"] as const);
  const [a, b] = bucket === "sub2" ? drawSub2(Math.random() < 0.5) : drawSub3(kind);
  const p = takePlan(a, b);
  const { frames, at } = takeFrames(a, b);
  const steps: (NumberStep | Step)[] = [];
  const plan: StepPlan[] = [];
  const onesNowStep = (prompt: string): NumberStep => ({
    kind: "number",
    prompt: pv(prompt),
    hint: pv(p.A.o === 0 ? "1 ten is 10 ones. There were no ones." : `1 ten is 10 ones. ${onesW(p.A.o)} and 10 more.`),
    showMe: pv(`Break a ten. 10 ones. Now ${onesW(p.onesNow)}.`),
    explain: pv(p.A.o === 0 ? `No ones, then ${onesW(p.onesNow)}.` : `${onesW(p.A.o)} and 10 more is ${onesW(p.onesNow)}.`),
    answer: p.onesNow,
    tone: "b",
    diagnose: (v) =>
      v === p.A.o + 1 ? "A ten is 10 ones, not 1 one." : v === p.A.o ? "Not enough ones. Break a ten first." : p.B.o > 0 && v === p.onesLeft ? "Do not take away yet. Count the ones." : null,
  });
  /**
   * Round 2 (C2-01): "How many ones are there now?" is asked in EVERY sub2 / sub3 draw
   * (after a break: 12; with enough ones: the same 8), so the number of steps never
   * tells the student whether a ten is broken. The student applies the decision.
   */
  // Round 3 (E3-01): the prompt names the step that just happened, so "now" has one reading
  // ("Break a ten. How many ones are there now?" / "No need to break. How many ones are there?").
  // Typing the take-away result gets "Do not take away yet. Count the ones."
  const onesNowAny: NumberStep = p.breakTen
    ? onesNowStep("Break a ten. How many ones are there now?")
    : {
        kind: "number",
        prompt: pv("No need to break. How many ones are there?"),
        hint: pv("There are enough ones. Count the cubes."),
        showMe: pv(`Enough ones. No need to break. ${onesW(p.A.o)}.`),
        explain: pv(`No need to break. Still ${onesW(p.A.o)}.`),
        answer: p.A.o,
        tone: "b",
        diagnose: (v) => (v === p.A.o + 10 ? "There are enough ones. No need to break a ten." : p.B.o > 0 && v === p.A.o - p.B.o ? "Do not take away yet. Count the ones." : null),
      };
  const onesTake: NumberStep = {
    kind: "number",
    prompt: (
      <>
        Take away the <T3 tone="b">ones</T3>:{" "}
        <T3 tone="b">
          {p.onesNow} − {p.B.o}
        </T3>{" "}
        = ?
      </>
    ),
    // Round 1 (E1-16): the numbers in operation order.
    hint: `Start at ${p.onesNow}. Take away ${p.B.o}.`,
    showMe: pv(`Take away ${onesW(p.B.o)}. ${onesW(p.onesLeft)} left.`),
    explain: <T3 tone="b">Ones: {p.onesNow} − {p.B.o} = {p.onesLeft}.</T3>,
    answer: p.onesLeft,
    tone: "b",
    diagnose: (v) => (v === p.B.o - p.A.o && v !== p.onesLeft && p.breakTen ? `Start with the ${p.onesNow} ones. Take away ${p.B.o}.` : null),
  };
  /** Round 2 (C2-01): "How many tens are there now?" in every sub3 / sub3BreakHundred draw, broken or not. */
  // Round 3 (E3-01): as the ones: "Break a hundred. How many tens are there now?" /
  // "You broke a ten for the ones. How many tens are there now?" / "No need to break. How many tens are there?"
  const tensTooSoon = (v: number, have: number) => (p.B.t > 0 && v === have - p.B.t ? "Do not take away yet. Count the sticks." : null);
  const tensNowAny: NumberStep = p.breakHundred
    ? {
        kind: "number",
        prompt: pv("Break a hundred. How many tens are there now?"),
        // Round 2 (E2-10): no "0 tens and 10 more".
        hint: pv(p.tensAfterOnes === 0 ? "Break a hundred. 1 hundred is 10 tens. There were no tens." : `Break a hundred. 1 hundred is 10 tens. ${tensW(p.tensAfterOnes)} and 10 more.`),
        showMe: pv(`Break a hundred. 10 tens. Now ${tensW(p.tensNow)}.`),
        explain: pv(p.tensAfterOnes === 0 ? `No tens, then ${tensW(p.tensNow)}.` : `${tensW(p.tensAfterOnes)} and 10 more is ${tensW(p.tensNow)}.`),
        answer: p.tensNow,
        tone: "a",
        diagnose: (v) => (v === p.tensAfterOnes + 1 ? "A hundred is 10 tens, not 1 ten." : v === p.tensAfterOnes ? "Not enough tens. Break a hundred first." : tensTooSoon(v, p.tensNow)),
      }
    : {
        kind: "number",
        prompt: pv(p.breakTen ? "You broke a ten for the ones. How many tens are there now?" : "No need to break. How many tens are there?"),
        hint: pv(p.breakTen ? "You broke a ten for the ones. Count the sticks." : "There are enough tens. Count the sticks."),
        showMe: pv(p.breakTen ? `You broke a ten. ${nowThere(p.tensAfterOnes, "ten", "tens")}` : `Enough tens. No need to break. ${tensW(p.tensAfterOnes)}.`),
        explain: pv(p.breakTen ? `${tensW(p.tensAfterOnes)}. Enough to take away ${p.B.t}.` : `No need to break. Still ${tensW(p.tensAfterOnes)}.`),
        answer: p.tensAfterOnes,
        tone: "a",
        diagnose: (v) =>
          v === p.tensAfterOnes + 10
            ? "There are enough tens. No need to break a hundred."
            : p.breakTen && v === p.A.t
              ? "You broke a ten for the ones. Count the sticks again."
              : tensTooSoon(v, p.tensAfterOnes),
      };
  /** Round 3: "Take away the tens" (sub3ZeroTens, enough-ones half). */
  const tensTake: NumberStep = {
    kind: "number",
    prompt: (
      <>
        Take away the <T3 tone="a">tens</T3>:{" "}
        <T3 tone="a">
          {p.tensNow} − {p.B.t}
        </T3>{" "}
        = ?
      </>
    ),
    hint: `Start at ${p.tensNow}. Take away ${p.B.t}.`,
    showMe: pv(`Take away ${tensW(p.B.t)}. ${tensW(p.tensLeft)} left.`),
    explain: <T3 tone="a">Tens: {p.tensNow} − {p.B.t} = {p.tensLeft}.</T3>,
    answer: p.tensLeft,
    tone: "a",
    diagnose: (v) => (v === p.tensNow + p.B.t ? "Take away. Do not add." : null),
  };
  // Round 2 (C2-01): every draw of a bucket has the same steps: sub2 4, sub3 6, sub3BreakHundred 4.
  // Round 3: sub3ZeroTens 6 (both halves gained a take-away step).
  if (bucket === "sub3ZeroTens") {
    // Round 1 (C1-03): the place frame asks a random place (not always the 0).
    const place = pick(["h", "t", "o"] as const);
    const box = "☐";
    steps.push({
      kind: "number",
      prompt: pv(
        `${a} = ${place === "h" ? `${box} hundreds` : hundredsW(p.A.h)}, ${place === "t" ? `${box} tens` : "0 tens"} and ${place === "o" ? `${box} ones` : onesW(p.A.o)}.`
      ),
      // Round 1 (E1-22): "empty spot", not "dashed".
      hint: place === "h" ? pv("Count the big squares.") : place === "t" ? pv("Count the sticks. Look at the empty spot.") : pv("Count the cubes."),
      showMe: place === "h" ? pv(`${hundredsW(p.A.h)}.`) : place === "t" ? pv("No sticks. 0 tens.") : pv(`${onesW(p.A.o)}.`),
      // Round 1 (E1-17): no "No tens to break" (the next step's answer).
      explain: place === "h" ? pv(`${hundredsW(p.A.h)}.`) : place === "t" ? pv("0 tens.") : pv(`${onesW(p.A.o)}.`),
      answer: place === "h" ? p.A.h : place === "t" ? 0 : p.A.o,
      tone: place === "h" ? TONE_H : place === "t" ? "a" : "b",
      diagnose: (v) =>
        place === "t"
          ? v === p.A.o
            ? "That is the ones. Look for sticks."
            : v === p.A.h
              ? "That is the hundreds. Look for sticks."
              : null
          : null,
    });
    plan.push({ from: at.start, to: at.start, ring: place === "h" ? ofKind("flat") : place === "t" ? ofKind("slot") : ofKind("cube") });
    if (p.zeroTens) {
      steps.push(breakFirst(p));
      // Show me stops at "No tens to break. Break a hundred." (the 10 tens are the next step's answer).
      plan.push({ from: at.start, to: at.onesShort! + 1, ring: ofKind("slot") });
      // Round 2 (C2-01): the tens after breaking the hundred (as in Check Q3), so both halves of the bucket have 5 steps.
      steps.push({
        kind: "number",
        prompt: pv("You broke a hundred. How many tens are there now?"),
        hint: pv("1 hundred is 10 tens. Count the sticks."),
        showMe: pv("Break a hundred. 1 hundred is 10 tens."),
        explain: pv("No tens, then 10 tens."),
        answer: 10,
        tone: "a",
        diagnose: (v) => (v === 1 ? "That is the hundred you broke. Count the sticks." : v === 9 ? "Count the sticks again." : null),
      });
      plan.push({ from: at.onesShort! + 1, to: at.zeroTensBroken!, ring: ofKind("flat") });
      steps.push(onesNowStep("Then break a ten. How many ones are there now?"));
      plan.push({ from: at.zeroTensBroken!, to: at.tenBroken!, ring: ofKind("stick") });
      // Round 3 (E3 out of lane): take away the ones before the total, as in the other take-aways.
      steps.push(onesTake);
      plan.push({ from: at.tenBroken!, to: at.ones, ring: ofKind("cube") });
      steps.push(finalTake(a, b));
      plan.push({ from: at.ones, to: at.end });
    } else {
      // Enough ones (405 − 132): take the ones, then "Are there enough tens?" (No: 0 tens).
      steps.push(onesTake);
      plan.push({ from: at.start, to: at.ones, ring: ofKind("cube") });
      steps.push(enoughTens(p));
      plan.push({ from: at.ones, to: at.tensShort!, ring: ofKind("slot") });
      steps.push(tensNowAny);
      plan.push({ from: at.tensShort!, to: at.hundredBroken!, ring: ofKind("flat") });
      // Round 3 (E3 out of lane): this half takes away the tens before the total, so both halves have 6 steps.
      steps.push(tensTake);
      plan.push({ from: at.hundredBroken!, to: at.tens, ring: ofKind("stick") });
      steps.push(finalTake(a, b));
      plan.push({ from: at.tens, to: at.end });
    }
  } else {
    // sub2: "Are there enough ones?" (Yes / No). sub3: "Do you need to break something first?" (a ten / No).
    // sub3 and sub3BreakHundred: "Are there enough tens?" (Yes / No).
    if (bucket === "sub2") {
      steps.push(enoughOnes(p.B.o, p.A.o));
      plan.push({ from: at.start, to: p.breakTen ? at.onesShort! : at.start, ring: ofKind("cube") });
    } else if (bucket === "sub3") {
      steps.push(breakFirst(p));
      plan.push({ from: at.start, to: p.breakTen ? at.onesShort! + 1 : at.start, ring: ofKind("cube") });
    }
    if (bucket !== "sub3BreakHundred") {
      steps.push(onesNowAny);
      plan.push(p.breakTen ? { from: at.onesShort!, to: at.tenBroken!, ring: ofKind("stick") } : { from: at.start, to: at.start, ring: ofKind("cube") });
    }
    steps.push(onesTake);
    plan.push({ from: p.breakTen ? at.tenBroken! : at.start, to: at.ones, ring: ofKind("cube") });
    if (bucket !== "sub2") {
      steps.push(enoughTens(p));
      plan.push({ from: at.ones, to: p.breakHundred ? at.tensShort! : at.ones, ring: ofKind("stick") });
      steps.push(tensNowAny);
      plan.push(p.breakHundred ? { from: at.tensShort!, to: at.hundredBroken!, ring: ofKind("flat") } : { from: at.ones, to: at.ones, ring: ofKind("stick") });
    }
    steps.push(finalTake(a, b));
    plan.push({ from: p.breakHundred ? at.hundredBroken! : at.ones, to: at.end, ring: ofKind("stick") });
  }
  steps.forEach((st, i) => (st.showMeHoldMs = showMs(frames, plan[i].from, plan[i].to)));
  // Round 1 (C1-02): half the draws are words only at first, as in the Test; the blocks come in as help.
  const bare = Math.random() < 0.5;
  return {
    // Round 1 (E1-21): no "(2-digit)" (read "2, digit").
    title: a < 100 ? "Take away within 100" : "Take away within 1000",
    // Round 2 (C2-04): a "break a hundred" draw that breaks nothing (the Yes half of its
    // "Are there enough tens?") earns the plain 3-digit bucket's credit, not this one's.
    bucket: bucket === "sub3BreakHundred" && !p.breakHundred ? "sub3" : bucket,
    story: (
      <>
        <Digits n={a} /> − <Digits n={b} />
      </>
    ),
    visual: bare ? wordFirst(planVisual(frames, plan), steps.length) : planVisual(frames, plan),
    steps,
    wrapUp: `${a} − ${b} = ${a - b}.`,
  };
}

const NAMES = ["Mia", "Sam", "Ana", "Ben", "Leo"] as const;

/** About how much: the hundreds each number is close to, the estimate, then judge someone's answer (Yes / too big / too small, decided first). */
function estimateProblem(): Problem {
  // Round 1 (C1-01 + E1-15): the claimed answer is decided first and stays 100–999.
  const { a, b, verdict, said } = drawJudge();
  const ca = closeTo(a);
  const cb = closeTo(b);
  const est = ca + cb;
  const sum = a + b;
  const name = pick(NAMES);
  const { frames } = aboutFrames(a, b);
  const pic = (ringA: boolean, ringB: boolean, ring?: (p: { id: string }) => boolean) => <StillFrame frames={frames} k={0} pieces={aboutPieces(a, b, { ringA, ringB })} ring={ring} label="Two number lines" />;
  const closeStep = (n: number, c: number): NumberStep => ({
    kind: "number",
    prompt: `Which hundred is ${n} close to?`,
    hint: "Look at the dot. Which end is it closer to?",
    showMe: `${n} is close to ${c}.`,
    explain: `${n} is close to ${c}.`,
    answer: c,
    tone: "c",
    // Round 3 (E3-05): name the two ends (as Check Q4), not "the other end".
    diagnose: (v) => (v === c - 100 || v === c + 100 ? `Look at the dot. Is it near ${Math.floor(n / 100) * 100} or ${Math.floor(n / 100) * 100 + 100}?` : v % 100 !== 0 ? "Type a hundred, like 300." : null),
  });
  const label = { yes: "Yes", big: "No. It is too big.", small: "No. It is too small." };
  // Round 1 (C1-02): half the draws have no number line at first, as in the Test.
  const bare = Math.random() < 0.5;
  let linesShown = false;
  const steps: (NumberStep | Step)[] = [
    closeStep(a, ca),
    closeStep(b, cb),
    {
      kind: "number",
      prompt: `About how much? ${ca} + ${cb} = ?`,
      hint: `Add the hundreds: ${ca / 100} and ${cb / 100}.`,
      showMe: `${ca} + ${cb} = ${est}. About ${est}.`,
      explain: `About ${est}.`,
      answer: est,
      tone: "c",
    },
    choice(
      {
        // Round 1 (E1-18): say who did what.
        prompt: `${name} adds ${a} + ${b} and gets ${said}. Does it make sense?`,
        hint: `Is ${said} close to ${est}?`,
        // Round 2 (E2-12): one tense ("gets").
        showMe: `About ${est}. ${name} gets ${said}.`,
        explain: verdict === "yes" ? `Yes. ${said} is close to ${est}.` : verdict === "big" ? `No. ${said} is too big. It is not close to ${est}.` : `No. ${said} is too small. It is not close to ${est}.`,
      },
      label[verdict],
      Object.values(label).filter((l) => l !== label[verdict])
    ),
  ];
  return {
    title: "About how much?",
    bucket: "estimate",
    story: (
      <>
        {a} + {b}. About how much?
      </>
    ),
    visual: (done, help) => {
      const i = help?.step ?? done;
      const point = pointing(help, i);
      // Round 2 (C2-03): once help brings the number lines in, they stay for the rest of the problem.
      if (point) linesShown = true;
      if (bare && !linesShown && done < steps.length) return null;
      // Round 1 (C1-08): a 1st miss or the hint rings the dot only; the 2nd miss or Show me lights the hundred.
      const strong = !!help && help.step === i && (help.wrong >= 2 || help.showMe);
      return pic(done > 0 || (i === 0 && strong), done > 1 || (i === 1 && strong), point && i < 2 ? (p) => p.id === (i === 0 ? "ad" : "bd") : undefined);
    },
    steps,
    wrapUp: `About ${est}. ${a} + ${b} = ${sum}.`,
  };
}

export function add3Make(targetBucket?: string): Problem {
  return add3Problem((targetBucket as (typeof ADD3_BUCKETS)[number]) ?? pick(ADD3_BUCKETS));
}
export function subMake(targetBucket?: string): Problem {
  return subProblem((targetBucket as (typeof SUB_BUCKETS)[number]) ?? pick(SUB_BUCKETS));
}
export function aboutMake(): Problem {
  return estimateProblem();
}

export const addSubtractWithin1000: Unit = {
  id: "addSubtractWithin1000",
  title: "Adding and Subtracting Within 1000",
  // Round 1 (E1-22): say what "about how much" is about.
  goal: "Add and take away numbers to 1000. Find about how much two numbers make.",
  standard: "2.NBT.5, 2.NBT.7, 2.NBT.7.1",
  keyIdea: (
    <>
      <p>{pv("Add: put each place together. 10 ones make a new ten. 10 tens make a new hundred.")}</p>
      {/* Round 1 (E1-22): you take away in a place, not the place itself. */}
      <p>{pv("Take away: ones first, then tens, then hundreds. Not enough ones? Break a ten into 10 ones. No tens? Break a hundred into 10 tens.")}</p>
      <p>About how much? 289 is close to 300. 412 is close to 400. About 700.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Add", make: add3Make, buckets: [...ADD3_BUCKETS], bucketNames: { add3: "Add", add3Both: "Add: new ten and new hundred" } },
    { label: "Take away", make: subMake, buckets: [...SUB_BUCKETS], bucketNames: { sub2: "Take away: two-digit", sub3: "Take away: three-digit", sub3BreakHundred: "Take away: break a hundred", sub3ZeroTens: "Take away: 0 tens" } },
    { label: "About how much?", make: aboutMake, buckets: [...ABOUT_BUCKETS] },
  ],
  requiredBuckets: [...WITHIN1000_BUCKETS],
  test: addSubtractWithin1000Test,
};

