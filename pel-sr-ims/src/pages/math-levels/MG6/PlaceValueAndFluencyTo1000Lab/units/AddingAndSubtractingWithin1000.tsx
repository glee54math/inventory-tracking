import { useState, type CSSProperties, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { BLUE, GREEN, ORANGE, VIOLET } from "../../../shared/anim/placeColors";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick } from "../../../shared/lib/math";
import { choice, type ChoiceStep, type NumberStep, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { Digits, DigitsSum, T3, pv } from "../../../shared/components/placeWords";
import { Show, Still, checkPic, planVisual, showMs, type PicPlan, type Piece } from "../../../shared/anim/StepCheck";
import { addFrames, matRing, takeBackFrames, takeFrames } from "../diagrams/blocks";
import { addPlan, drawAdd, drawAna, drawTake, flipOf, hundredsW, leftW, oneMore, onesW, placesW, takePlan, tensW, thereAre, type AddKind, type TakeKind } from "../logic";
import { addSubWithin1000Test } from "./AddingAndSubtractingWithin1000Test";

// ============================================================================
// Unit 3: Adding and Subtracting Within 1000 (3.NBT.2). Rebuilt 2026-12-05 from
// the approved mockup: blocks on a hundreds / tens / ones mat and the written
// column growing beside them (decision 4). Words from MG2 / MG5: "make a new
// ten / hundred", "break a ten / a hundred" (decision 5; never carry, borrow,
// regroup). Check by adding: add back the part you took away.
// ============================================================================

// Watch numbers (never Check numbers): 367 + 258, 503 − 168, 524 − 251 then 273 + 251; Now you try 248 + 175.
// 503 − 168 has no tens (break a hundred first); 524 − 251 has enough ones but not enough TENS (break a
// hundred), then adds back (round 1, C1-08). Its numbers and answers (273, 7, 3) are not Check answers.
const exAdd = addFrames(367, 258);
const exTake = takeFrames(503, 168);
const exBack = takeBackFrames(524, 251);

const LOOK = {
  addOnes: { target: "u3-add", label: "Explore: Add 367 + 258", say: "Look here. Start with the ones." },
  addTens: { target: "u3-add-tens", label: "Explore: Add 367 + 258", say: "Look here. Add the tens. Count the new ten too." },
  addEnd: { target: "u3-add-end", label: "Explore: Add 367 + 258", say: "Look here. 10 tens make a new hundred." },
  takeStart: { target: "u3-take", label: "Explore: Take away 503 − 168", say: "Look here. Not enough ones." },
  takeNoTens: { target: "u3-take-notens", label: "Explore: Take away 503 − 168", say: "Look here. No tens. Break a hundred first." },
  takeBreak: { target: "u3-take-break", label: "Explore: Take away 503 − 168", say: "Look here. Break a ten." },
  takeOnes: { target: "u3-take-ones", label: "Explore: Take away 503 − 168", say: "Look here. Take away the ones." },
  takeTens: { target: "u3-take-tens", label: "Explore: Take away 503 − 168", say: "Look here. Take away the tens." },
  takeEnd: { target: "u3-take-end", label: "Explore: Take away 503 − 168", say: "Look here. What is left?" },
  tensShort: { target: "u3-back-tens", label: "Explore: Take away and check", say: "Look here. Not enough tens. Break a hundred." },
  back: { target: "u3-back", label: "Explore: Take away and check", say: "Look here. Add back the part you took away." },
};

const YES_NO = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

const colRing = (k: "h" | "t" | "o") => matRing.column(k);
const either = (...fs: ((p: Piece) => boolean)[]) => (p: Piece) => fs.some((f) => f(p));

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 3): 476 + 185, 600 − 247,
// 702 − 156 (Ana), 538 − 172.
// ============================================================================

function Within1000Check({ onComplete }: { onComplete?: () => void }) {
  const q1 = addFrames(476, 185);
  const q2 = takeFrames(600, 247);
  const q3 = takeFrames(702, 156);
  const q3b = addFrames(654, 156);
  const q4 = takeFrames(538, 172);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                <DigitsSum nums={[476, 185]} />. <T3 tone="b">Ones: 6 + 5</T3> = ☐
              </>
            }
            answer={11}
            tone="b"
            picture={checkPic(q1.frames, { ask: q1.at.start, from: q1.at.start, to: q1.at.ones, ring: matRing.ones }, { label: "Blocks for 476 + 185" })}
            nudge="Make a ten: 6 + 4 = 10. Then 1 more."
            why={{ 1: "6 + 5 is more than 10. Type all the ones.", 12: "Start at 6. Count on 5." }}
            showText={pv("Watch: put the ones together. 11 ones.")}
            praise="Yes! 6 + 5 = 11."
            look={LOOK.addOnes}
            then={[
              {
                prompt: (
                  <>
                    {pv("11 ones is 1 ten and 1 one.")} <T3 tone="a">Tens: 7 + 8 + 1</T3> = ☐ tens
                  </>
                ),
                answer: 16,
                tone: "a",
                picture: checkPic(q1.frames, { ask: q1.at.newTen!, from: q1.at.newTen!, to: q1.at.tens, ring: matRing.tens }),
                nudge: pv("Add the tens: 7 + 8 = 15. Then the new ten."),
                why: { 15: "Count the new ten too.", 6: "7 + 8 + 1 is more than 10. Type all the tens." },
                showText: pv("Watch: 7 tens, 8 tens and the new ten. 16 tens."),
                praise: "Yes! 7 + 8 + 1 = 16 tens.",
                look: LOOK.addTens,
              },
              {
                prompt: (
                  <>
                    <DigitsSum nums={[476, 185]} /> = ☐
                  </>
                ),
                answer: 661,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.tens, from: q1.at.tens, to: q1.at.end, ring: either(matRing.tens, matRing.hundreds) }),
                nudge: pv("16 tens is 1 hundred and 6 tens. Hundreds: 4 + 1 + 1."),
                why: { 561: "10 tens make a new hundred. Count it.", 5161: pv("You wrote 5, then 16, then 1. 10 tens make a new hundred."), 651: "Count the new ten." },
                showText: pv("Watch: 10 tens make a new hundred. 6 hundreds, 6 tens, 1 one. 661."),
                praise: "Yes! 476 + 185 = 661.",
                look: LOOK.addEnd,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={
              <>
                <DigitsSum nums={[600, 247]} op="−" />. {pv("Ones: 0 − 7. Do you need to break something first?")}
              </>
            }
            picture={(m) => <Still frames={q2.frames} k={q2.at.start} ring={m === "wrong" ? matRing.ones : undefined} label="Blocks for 600 − 247" />}
            showPicture={<Show frames={q2.frames} from={q2.at.start} to={q2.at.notEnough!} />}
            options={YES_NO}
            answer="yes"
            why={{ no: pv("There are no ones. You cannot take away 7.") }}
            showText={pv("Watch: there are no ones. Not enough to take away 7.")}
            praise={pv("Yes! No ones. Not enough.")}
            look={LOOK.takeStart}
            then={[
              {
                prompt: pv("There are no tens. What do you break?"),
                answer: "hundred",
                options: [
                  { id: "ten", label: "A ten" },
                  { id: "hundred", label: "A hundred" },
                ],
                picture: checkPic(q2.frames, { ask: q2.at.notEnough!, from: q2.at.notEnough!, to: q2.at.noTens!, ring: either(matRing.tens, matRing.hundreds) }),
                nudge: pv("Look at the tens. Are there any tens to break?"),
                why: { ten: pv("There are no tens to break. Break a hundred first.") },
                showText: pv("Watch: no tens. Break a hundred first."),
                praise: pv("Yes! Break a hundred into 10 tens."),
                look: LOOK.takeNoTens,
              },
              {
                prompt: pv("Break a hundred, then a ten. 600 = 5 hundreds, ☐ tens and 10 ones."),
                answer: 9,
                tone: "a",
                picture: checkPic(q2.frames, { ask: q2.at.noTens!, from: q2.at.noTens!, to: q2.at.breakT!, ring: matRing.tens }),
                nudge: pv("1 hundred is 10 tens. Then 1 ten breaks into 10 ones."),
                why: { 10: pv("Break 1 of the 10 tens into ones. How many tens are left?"), 0: pv("Break a hundred: that makes 10 tens.") },
                showText: pv("Watch: 10 tens. Break 1 ten into 10 ones. 9 tens left."),
                praise: pv("Yes! 5 hundreds, 9 tens and 10 ones."),
                look: LOOK.takeBreak,
              },
              {
                prompt: (
                  <>
                    <DigitsSum nums={[600, 247]} op="−" /> = ☐
                  </>
                ),
                answer: 353,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.breakT!, from: q2.at.breakT!, to: q2.at.end, ring: either(matRing.ones, matRing.tens) }),
                nudge: pv("Ones: 10 − 7. Tens: 9 − 4. Hundreds: 5 − 2."),
                why: { 447: pv("Not 7 − 0. Break a hundred, then a ten."), 453: "You broke a hundred. There are 5 hundreds now.", 363: "You broke a ten. There are 9 tens now." },
                showText: pv("Watch: take away 7 ones, 4 tens and 2 hundreds. 353 is left."),
                praise: "Yes! 600 − 247 = 353.",
                look: LOOK.takeEnd,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="702 − 156 = ☐"
            answer={546}
            tone="c"
            picture={checkPic(q3.frames, { ask: q3.at.start, from: q3.at.start, to: q3.at.end, ring: matRing.ones }, { words: true, label: "Blocks for 702 − 156" })}
            nudge="Ones first: 2 − 6. Not enough. No tens: break a hundred first."
            why={{ 654: pv("Not 6 − 2. Break a hundred, then a ten. Then do 12 − 6."), 646: "You broke a hundred. There are 6 hundreds now.", 556: "You broke a ten. There are 9 tens now." }}
            showText={pv("Watch: break a hundred, then a ten. 702 − 156 = 546.")}
            praise="Yes! 702 − 156 = 546."
            look={LOOK.takeNoTens}
            then={[
              // Round 1 (C1-09): check ANA's number by adding (654 + 156 = 810), so the sum is not
              // already on screen and shows why she is wrong. Then "Is she right?".
              {
                prompt: (
                  <>
                    {/* Rule B2 (Mr. Lee 2026-12-08): asked in words; the nudge after a miss names 654 + 156. */}
                    Ana did 702 − 156. She wrote 654. Check her answer: add back the part she took away. What do you get?
                  </>
                ),
                answer: 810,
                tone: "c",
                picture: checkPic(q3b.frames, { frames: q3b.frames, ask: q3b.at.start, from: q3b.at.start, to: q3b.at.end, ring: matRing.ones }, { words: true, caption: "Check by adding: 654 + 156", label: "Blocks for 654 + 156" }),
                nudge: (
                  <>
                    Add back: <DigitsSum nums={[654, 156]} />. {pv("Ones: 4 + 6 = 10. 10 ones make a new ten.")}
                  </>
                ),
                why: { 800: "Count the new ten.", 710: "Count the new hundred.", 702: "Add 654 + 156. Do not copy the start number." },
                showText: pv("Watch: add back the part Ana took away. 654 + 156 = 810."),
                praise: "Yes! 654 + 156 = 810.",
                look: LOOK.back,
              },
              {
                prompt: "Adding back gives 810. Ana started with 702. Is Ana right?",
                answer: "no",
                options: YES_NO,
                picture: checkPic(q3.frames, { ask: q3.at.end, from: q3.at.notEnough!, to: q3.at.breakT!, ring: matRing.ones }, { words: true }),
                nudge: "Adding back must give 702 again. Did it?",
                why: { yes: pv("810 is not 702. Ana did 6 − 2 in the ones. Not enough ones: break first.") },
                showText: pv("Watch: 2 ones. Not enough to take away 6. Ana did 6 − 2."),
                // Q6: the right answer is No, so "Right!", not "Yes!".
                praise: "Right! Ana made a mistake. She did 6 − 2.",
                look: LOOK.takeStart,
              },
              // Q4 (Mr. Lee 2026-12-05): every Yes / No has a follow-up, mostly typed. The ones the right way.
              {
                prompt: (
                  <>
                    {pv("Break first. Then do the ones.")} <T3 tone="b">Ones: 12 − 6</T3> = ☐
                  </>
                ),
                answer: 6,
                tone: "b",
                picture: checkPic(q3.frames, { ask: q3.at.breakT!, from: q3.at.breakT!, to: q3.at.ones, ring: matRing.ones }, { words: true }),
                nudge: "Start at 12. Take away 6.",
                why: { 4: "That is 6 − 2, Ana's way. Do 12 − 6.", 18: "Take away. Do not add." },
                showText: pv("Watch: 12 ones. Take away 6 ones. 6 ones are left."),
                praise: "Yes! 12 − 6 = 6.",
                look: LOOK.takeNoTens,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={
              <>
                <DigitsSum nums={[538, 172]} op="−" />. {pv("Ones: 8 − 2. Do you need to break something?")}
              </>
            }
            picture={(m) => <Still frames={q4.frames} k={q4.at.start} ring={m === "wrong" ? matRing.ones : undefined} label="Blocks for 538 − 172" />}
            showPicture={<Show frames={q4.frames} from={q4.at.start} to={q4.at.notEnough!} />}
            options={YES_NO}
            answer="no"
            why={{ yes: pv("There are 8 ones. You can take away 2.") }}
            showText={pv("Watch: 8 ones. That is enough to take away 2.")}
            praise={pv("Right! 8 ones is enough. No need to break.")}
            look={LOOK.takeStart}
            then={[
              // Q4 follow-up (typed): take away the ones.
              {
                prompt: (
                  <>
                    <T3 tone="b">Ones: 8 − 2</T3> = ☐
                  </>
                ),
                answer: 6,
                tone: "b",
                picture: checkPic(q4.frames, { ask: q4.at.notEnough!, from: q4.at.notEnough!, to: q4.at.ones, ring: matRing.ones }),
                nudge: "Start at 8. Take away 2.",
                why: { 10: "Take away. Do not add." },
                showText: pv("Watch: 8 ones. Take away 2 ones. 6 ones are left."),
                praise: "Yes! 8 − 2 = 6.",
                look: LOOK.takeStart,
              },
              {
                prompt: (
                  <>
                    {pv("Tens: 3 − 7. Not enough. Break a hundred.")} <T3 tone="a">Tens: 13 − 7</T3> = ☐
                  </>
                ),
                answer: 6,
                tone: "a",
                picture: checkPic(q4.frames, { ask: q4.at.ones, from: q4.at.ones, to: q4.at.tens, ring: matRing.tens }),
                nudge: "Start at 13. Take away 7.",
                why: { 4: pv("Not 7 − 3. Break a hundred: 13 tens. Then 13 − 7.") },
                showText: pv("Watch: break a hundred. 13 tens. Take away 7 tens. 6 tens left."),
                praise: "Yes! 13 − 7 = 6.",
                look: LOOK.tensShort,
              },
              {
                prompt: (
                  <>
                    <DigitsSum nums={[538, 172]} op="−" /> = ☐
                  </>
                ),
                answer: 366,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.tens, from: q4.at.tens, to: q4.at.end, ring: matRing.hundreds }),
                nudge: pv("You broke a hundred. 4 hundreds − 1 hundred."),
                why: { 466: "You broke a hundred. There are 4 hundreds now.", 446: pv("Not 7 − 3. Break a hundred.") },
                showText: pv("Watch: 3 hundreds, 6 tens and 6 ones are left. 366."),
                praise: "Yes! 538 − 172 = 366.",
                look: LOOK.takeEnd,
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
      pairLabel="Add 367 + 258 and Take away 503 − 168"
      examples={[
        {
          id: "add",
          label: "Add: 367 + 258",
          spot: LOOK.addOnes.target,
          lookFrom: exAdd.at.ones,
          frames: exAdd.frames,
          moreSpots: [
            { spot: LOOK.addTens.target, lookFrom: exAdd.at.tens },
            { spot: LOOK.addEnd.target, lookFrom: exAdd.at.hRing },
          ],
        },
        {
          id: "take",
          label: "Take away: 503 − 168",
          spot: LOOK.takeStart.target,
          lookFrom: exTake.at.notEnough,
          frames: exTake.frames,
          moreSpots: [
            { spot: LOOK.takeNoTens.target, lookFrom: exTake.at.noTens },
            { spot: LOOK.takeBreak.target, lookFrom: (exTake.at.breakT ?? 1) - 1 },
            { spot: LOOK.takeOnes.target, lookFrom: exTake.at.ones },
            { spot: LOOK.takeTens.target, lookFrom: exTake.at.tens },
            { spot: LOOK.takeEnd.target, lookFrom: exTake.at.end },
          ],
        },
        {
          id: "back",
          label: "Take away and check: 524 − 251",
          spot: LOOK.tensShort.target,
          lookFrom: exBack.at.take.tensShort ?? exBack.at.take.ones,
          frames: exBack.frames,
          moreSpots: [{ spot: LOOK.back.target, lookFrom: exBack.at.back.start }],
        },
      ]}
    />
  );
}

// ---------- Now you try (decision 11): tap 10 ones, then 10 tens, in 248 + 175 ----------

const TRY_A = 248;
const TRY_B = 175;

const tapBox = (on: boolean, c: string, w: number, h: number): CSSProperties => ({
  width: w,
  height: h,
  padding: 0,
  borderRadius: 3,
  border: on ? `3px solid ${VIOLET}` : "1px solid rgba(0,0,0,.25)",
  background: on ? VIOLET : c,
  cursor: "pointer",
  touchAction: "manipulation",
});

function TryIt() {
  const p = addPlan(TRY_A, TRY_B);
  // stage 0: tap 10 ones; 1: tap 10 tens; 2: done.
  const [stage, setStage] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const onesLeft = stage === 0 ? p.onesSum : p.onesSum - 10;
  const tensNow = stage === 0 ? p.A.t + p.B.t : p.tensSum;
  const tensLeft = stage < 2 ? tensNow : p.tensSum - 10;
  const hundNow = stage < 2 ? p.A.h + p.B.h : p.hundSum;
  const tap = (i: number) => {
    const next = picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i];
    if (next.length >= 10) {
      setPicked([]);
      setStage((s) => s + 1);
    } else setPicked(next);
  };
  const say: ReactNode =
    stage === 0
      ? pv(`${TRY_A} + ${TRY_B}. Ones: ${p.A.o} + ${p.B.o} = ${p.onesSum}. Tap 10 ones to make a new ten. ${picked.length} of 10.`)
      : stage === 1
        ? pv(`10 ones make a new ten. Tens: ${p.A.t} + ${p.B.t} + 1 = ${p.tensSum}. Tap 10 tens to make a new hundred. ${picked.length} of 10.`)
        : pv(`10 tens make a new hundred. ${hundredsW(p.hundSum)}, ${tensW(p.tensSum - 10)}, ${onesW(p.onesSum - 10)}.`);
  return (
    <div {...lookHereSpot("u3-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Make the new ten and the new hundred.
      </ReadAloud>
      <ReadAloud as="p" style={{ margin: 0, fontSize: 18 }} key={`${stage}-${picked.length === 0}`}>
        {say}
      </ReadAloud>
      <div style={{ display: "flex", gap: 22, alignItems: "flex-start", flexWrap: "wrap" }} data-tts-skip>
        <div aria-label={`${hundNow} hundreds`} style={{ display: "flex", gap: 4, flexWrap: "wrap", maxWidth: 140 }}>
          {Array.from({ length: hundNow }, (_, i) => (
            <span key={i} style={{ width: 40, height: 40, borderRadius: 3, background: stage === 2 && i === hundNow - 1 ? VIOLET : GREEN, border: "1px solid rgba(0,0,0,.25)" }} />
          ))}
        </div>
        {/* Round 1 (C1-10): a gap after 5 tens; the ones in stacks of 5, as on the mat. */}
        <div aria-label={`${tensLeft} tens`} style={{ display: "grid", gridTemplateColumns: "repeat(5, 12px) 6px repeat(5, 12px)", gap: 4 }}>
          {Array.from({ length: tensLeft }, (_, i) => {
            const isNew = stage >= 1 && i === tensLeft - 1 && stage === 1;
            return stage === 1 ? (
              <button key={i} type="button" aria-label={`Ten ${i + 1}`} aria-pressed={picked.includes(i)} onClick={() => tap(i)} style={{ ...tapBox(picked.includes(i), isNew ? VIOLET : BLUE, 12, 44), gridColumn: (i % 10) + (i % 10 >= 5 ? 2 : 1) }} />
            ) : (
              <span key={i} style={{ width: 12, height: 44, borderRadius: 2, background: BLUE, border: "1px solid rgba(0,0,0,.25)", gridColumn: (i % 10) + (i % 10 >= 5 ? 2 : 1) }} />
            );
          })}
        </div>
        <div aria-label={`${onesLeft} ones`} style={{ display: "grid", gridTemplateRows: "repeat(5, 26px)", gridAutoFlow: "column", gap: 6 }}>
          {Array.from({ length: onesLeft }, (_, i) =>
            stage === 0 ? (
              <button key={i} type="button" aria-label={`One ${i + 1}`} aria-pressed={picked.includes(i)} onClick={() => tap(i)} style={tapBox(picked.includes(i), ORANGE, 26, 26)} />
            ) : (
              <span key={i} style={{ width: 26, height: 26, borderRadius: 3, background: ORANGE, border: "1px solid rgba(0,0,0,.25)" }} />
            )
          )}
        </div>
      </div>
      {stage === 2 && (
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 20, margin: 0 }}>
          So <Digits n={TRY_A} /> + <Digits n={TRY_B} /> = <Digits n={TRY_A + TRY_B} />.
        </ReadAloud>
      )}
      {(stage > 0 || picked.length > 0) && (
        <div className="control-row">
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setStage(0);
              setPicked([]);
            }}
          >
            Start over
          </button>
        </div>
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

export const ADD_BUCKETS = ["addNoRegroup", "addSingleRegroup", "addDoubleRegroup"] as const;
export const SUB_BUCKETS = ["subNoRegroup", "subSingleBorrow", "subDoubleBorrow"] as const;
export const ADDSUB_BUCKETS = [...ADD_BUCKETS, ...SUB_BUCKETS, "checkAdd"] as const;
type AddBucket = (typeof ADD_BUCKETS)[number];
type SubBucket = (typeof SUB_BUCKETS)[number];

const yesNo = (base: Parameters<typeof choice>[0], yes: boolean): Step => choice(base, yes ? "Yes" : "No", [yes ? "No" : "Yes"]);

const hold = (steps: Step[], frames: Parameters<typeof showMs>[0], plan: PicPlan[]) =>
  steps.forEach((st, i) => {
    if (plan[i]) st.showMeHoldMs = showMs(plan[i].frames ?? frames, plan[i].from, plan[i].to);
  });

/** "Start at 8. Count on 5." or (over 10) "Make a ten: 8 + 2 = 10. Then 3 more." (MG2 words). */
function onesHint(x: number, y: number): string {
  const big = Math.max(x, y);
  const small = Math.min(x, y);
  // Round 1 (E1-14): never "Count on 0".
  // Round 2 (E2-31): the rule only; "9 + 0 = 9" would be the answer on the first tap.
  if (small === 0) return "Adding 0 keeps the same number.";
  if (big + small > 10 && big < 10) return `Make a ten: ${big} + ${10 - big} = 10. Then ${small - (10 - big)} more.`;
  return `Start at ${big}. Count on ${small}.`;
}

function addSteps(a: number, b: number): Step[] {
  const p = addPlan(a, b);
  const ones: NumberStep = {
    kind: "number",
    prompt: <T3 tone="b">{`Ones: ${p.A.o} + ${p.B.o} = ?`}</T3>,
    hint: onesHint(p.A.o, p.B.o),
    showMe: pv(`Put the ones together. ${onesW(p.onesSum)}.`),
    explain: <T3 tone="b">{`Ones: ${p.A.o} + ${p.B.o} = ${p.onesSum}.`}</T3>,
    answer: p.onesSum,
    tone: "b",
  };
  const newTen = yesNo(
    {
      prompt: pv(`${onesW(p.onesSum)}. Do you make a new ten?`),
      hint: pv("10 ones make a new ten. Are there 10 ones or more?"),
      showMe: p.newTen ? pv(oneMore(p.onesSum, onesW, "ones", "ten")) : pv(`Only ${onesW(p.onesSum)}. Less than 10.`),
      // The explain does not give the follow-up's answer (Q4).
      explain: p.newTen ? pv("Yes. 10 ones make a new ten.") : pv("No. There are less than 10 ones."),
    },
    p.newTen
  );
  // Q4 (Mr. Lee 2026-12-05): a typed follow-up right after the Yes / No.
  const left1 = p.onesSum - 10;
  const onesFollow: NumberStep = p.newTen
    ? {
        kind: "number",
        prompt: pv(`${p.onesSum} ones = 1 ten and ☐ ${left1 === 1 ? "one" : "ones"}`),
        hint: pv("10 of the ones make the new ten. How many ones are left?"),
        showMe: pv(oneMore(p.onesSum, onesW, "ones", "ten")),
        explain: pv(oneMore(p.onesSum, onesW, "ones", "ten")),
        answer: left1,
        tone: "b",
        diagnose: (v) => (v === p.onesSum ? "10 of the ones make the new ten. How many are left?" : null),
      }
    : {
        kind: "number",
        prompt: pv("No new ten. How many ones are in the answer?"),
        hint: pv("All the ones stay in the ones place."),
        showMe: pv(`${onesW(p.onesSum)} stay in the ones place.`),
        explain: pv(`${onesW(p.onesSum)} in the answer.`),
        answer: p.onesSum,
        tone: "b",
      };
  const tensLine = `Tens: ${p.A.t} + ${p.B.t}${p.newTen ? " + 1" : ""}`;
  const tens: NumberStep = {
    kind: "number",
    prompt: (
      <>
        <T3 tone="a">{tensLine}</T3> = ☐ {p.tensSum === 1 ? "ten" : "tens"}
      </>
    ),
    hint: p.newTen ? pv(`${onesHint(p.A.t, p.B.t)} Then add the new ten.`) : onesHint(p.A.t, p.B.t),
    showMe: pv(`Put the tens together. ${p.tensSum ? `${tensW(p.tensSum)}.` : "There are no tens."}`),
    explain: <T3 tone="a">{`${tensLine} = ${p.tensSum}.`}</T3>,
    answer: p.tensSum,
    tone: "a",
    diagnose: (v) => (p.newTen && v === p.A.t + p.B.t ? "Count the new ten too." : null),
  };
  const newHundred = yesNo(
    {
      prompt: pv(`${tensW(p.tensSum)}. Do you make a new hundred?`),
      hint: pv("10 tens make a new hundred. Are there 10 tens or more?"),
      showMe: p.newHundred ? pv(oneMore(p.tensSum, tensW, "tens", "hundred")) : pv(`Only ${tensW(p.tensSum)}. Less than 10.`),
      explain: p.newHundred ? pv("Yes. 10 tens make a new hundred.") : pv("No. There are less than 10 tens."),
    },
    p.newHundred
  );
  const left10 = p.tensSum - 10;
  const tensFollow: NumberStep = p.newHundred
    ? {
        kind: "number",
        prompt: pv(`${p.tensSum} tens = 1 hundred and ☐ ${left10 === 1 ? "ten" : "tens"}`),
        hint: pv("10 of the tens make the new hundred. How many tens are left?"),
        showMe: pv(oneMore(p.tensSum, tensW, "tens", "hundred")),
        explain: pv(oneMore(p.tensSum, tensW, "tens", "hundred")),
        answer: left10,
        tone: "a",
        diagnose: (v) => (v === p.tensSum ? "10 of the tens make the new hundred. How many are left?" : null),
      }
    : {
        kind: "number",
        prompt: pv("No new hundred. How many tens are in the answer?"),
        hint: pv("All the tens stay in the tens place."),
        showMe: pv(p.tensSum ? `${tensW(p.tensSum)} ${p.tensSum === 1 ? "stays" : "stay"} in the tens place.` : "There are no tens."),
        explain: pv(p.tensSum ? `${tensW(p.tensSum)} in the answer.` : "No tens in the answer."),
        answer: p.tensSum,
        tone: "a",
      };
  const flat = Number(`${p.A.h + p.B.h}${p.A.t + p.B.t}${p.A.o + p.B.o}`);
  const total: NumberStep = {
    kind: "number",
    prompt: (
      <>
        So <DigitsSum nums={[a, b]} /> = ?
      </>
    ),
    hint: pv(`Hundreds: ${p.A.h} + ${p.B.h}${p.newHundred ? " + 1" : ""}. Then write the tens and the ones.`),
    showMe: pv(`${placesW(p.hundSum, p.tensSum % 10, p.onesSum % 10)}. ${p.total}.`),
    explain: `${a} + ${b} = ${p.total}.`,
    answer: p.total,
    tone: "c",
    diagnose: (v) => {
      if (p.newTen && v === p.total - 10) return "Count the new ten too.";
      if (p.newHundred && v === p.total - 100) return "10 tens make a new hundred. Count it.";
      if (v === flat && (p.newTen || p.newHundred)) return "You wrote each place as it was. Make the new ten or hundred first.";
      if (v === a - b) return "Add. Do not take away.";
      return null;
    },
  };
  return [ones, newTen, onesFollow, tens, newHundred, tensFollow, total];
}

function addProblem(bucket: AddBucket): Problem {
  const kind: AddKind = bucket === "addNoRegroup" ? "none" : bucket === "addDoubleRegroup" ? "both" : pick(["ten", "hundred"] as const);
  const [a, b] = drawAdd(kind);
  const { frames, at } = addFrames(a, b);
  const all = addSteps(a, b);
  const fullPlan: PicPlan[] = [
    { ask: at.start, from: at.start, to: at.ones, ring: matRing.ones },
    // Round 2 (C2-03): the Yes / No steps play their show-it on a wrong tap, then ask the same question again.
    { ask: at.ones, from: at.ones, to: at.newTen ?? at.ones, ring: matRing.ones, playOnMiss: true },
    // Q4 follow-up: asked on the "new ten" picture (or the ones, with no new ten).
    { ask: at.newTen ?? at.ones, from: at.newTen ?? at.ones, to: at.newTen ?? at.ones, ring: matRing.ones },
    { ask: at.newTen ?? at.ones, from: at.newTen ?? at.ones, to: at.tens, ring: matRing.tens },
    { ask: at.tens, from: at.tens, to: at.newHundred ?? at.tens, ring: matRing.tens, playOnMiss: true },
    { ask: at.newHundred ?? at.tens, from: at.newHundred ?? at.tens, to: at.newHundred ?? at.tens, ring: matRing.tens },
    { ask: at.newHundred ?? at.tens, from: at.newHundred ?? at.tens, to: at.end, ring: either(matRing.hundreds, colRing("h")) },
  ];
  // The "new ten? new hundred?" Yes / No steps (and their follow-ups) only where the answer is in
  // doubt (one of the two is Yes): with none or both, they would always be No or always Yes.
  const keep = kind === "ten" || kind === "hundred" ? [0, 1, 2, 3, 4, 5, 6] : [0, 3, 6];
  const steps = keep.map((i) => all[i]);
  const plan = keep.map((i, j) => (j > 0 && keep[j - 1] !== i - 1 ? { ...fullPlan[i], from: fullPlan[keep[j - 1]].to, ask: fullPlan[keep[j - 1]].to } : fullPlan[i]));
  hold(steps, frames, plan);
  return {
    title: "Add within 1000",
    bucket,
    story: (
      <>
        Add: <DigitsSum nums={[a, b]} />
      </>
    ),
    steps,
    // Half the draws are words only at first, as on the Test; the blocks come in as help.
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `Blocks for ${a} + ${b}` }),
    wrapUp: `${a} + ${b} = ${a + b}.`,
  };
}

const BREAK = { none: "No", ten: "Yes, a ten", hundred: "Yes, a hundred" } as const;

/** Round 2 (E2-30): the "smaller digit from the bigger one" slip names the place that is short. */
function flipWhy(a: number, b: number): string {
  const short = takePlan(a, b).breakTen ? "Not enough ones? Break a ten first." : "Not enough tens? Break a hundred first.";
  return `Do not take the smaller digit from the bigger one. ${short}`;
}

function takeSteps(a: number, b: number): Step[] {
  const p = takePlan(a, b);
  const opts = [BREAK.none, BREAK.ten, BREAK.hundred];
  const first: ChoiceStep = {
    kind: "choice",
    prompt: pv(`${a} − ${b}. Take away ${onesW(p.B.o)}. Do you need to break something first?`),
    hint: p.zeroTens ? pv("Not enough ones. Are there tens to break?") : pv(`Count the ones in ${a}. Can you take away ${onesW(p.B.o)}?`),
    showMe: p.zeroTens ? pv("Not enough ones. No tens. Break a hundred first.") : p.breakTen ? pv(`${p.A.o === 0 ? "No ones" : `Only ${onesW(p.A.o)}`}. Not enough. Break a ten.`) : pv(`${onesW(p.A.o)}. That is enough.`),
    explain: p.zeroTens ? pv("Yes. No tens. Break a hundred, then a ten.") : p.breakTen ? pv("Yes. Break a ten.") : pv("No. There are enough ones."),
    choices: opts,
    correct: opts.indexOf(BREAK[p.first]),
  };
  const ones: NumberStep = {
    kind: "number",
    prompt: <T3 tone="b">{`Ones: ${p.onesNow} − ${p.B.o} = ?`}</T3>,
    hint: `Start at ${p.onesNow}. Take away ${p.B.o}.`,
    showMe: pv(`Take away ${onesW(p.B.o)}. ${leftW(p.onesLeft, onesW, "ones")}`),
    explain: <T3 tone="b">{`Ones: ${p.onesNow} − ${p.B.o} = ${p.onesLeft}.`}</T3>,
    answer: p.onesLeft,
    tone: "b",
    diagnose: (v) => (p.breakTen && v === p.B.o - p.A.o ? `Not ${p.B.o} − ${p.A.o}. You broke a ten: ${p.onesNow} − ${p.B.o}.` : null),
  };
  const breakH = yesNo(
    {
      prompt: (
        <>
          <T3 tone="a">{`Tens: ${p.tensAfterOnes} − ${p.B.t}`}</T3>. {pv("Do you need to break a hundred?")}
        </>
      ),
      hint: p.B.t === 0 ? pv("There are no tens to take away.") : pv(`${thereAre(p.tensAfterOnes, "ten", "tens")} Can you take away ${tensW(p.B.t)}?`),
      showMe: p.breakHundred ? pv(`${p.tensAfterOnes === 0 ? "No tens" : `Only ${tensW(p.tensAfterOnes)}`}. Not enough. Break a hundred.`) : p.tensAfterOnes === 0 ? pv("No tens to take away. You do not need to break.") : pv(`${tensW(p.tensAfterOnes)}. That is enough.`),
      // The explain does not give the follow-up's answer (Q4).
      explain: p.breakHundred ? pv("Yes. Break a hundred into 10 tens.") : pv("No. There are enough tens."),
    },
    p.breakHundred
  );
  // Q4 (Mr. Lee 2026-12-05): a typed follow-up right after the Yes / No.
  const tensNowStep: NumberStep = {
    kind: "number",
    prompt: p.breakHundred ? pv("You break a hundred into 10 tens. How many tens are there now?") : pv("You do not break a hundred. How many tens are there now?"),
    hint: p.breakHundred
      ? pv(`${thereAre(p.tensAfterOnes, "ten", "tens")} Add the 10 new tens.`)
      : p.first === "none"
        ? pv(`Look at the tens digit of ${a}.`)
        : p.first === "ten"
          ? pv("You broke 1 ten into ones. How many tens are left?")
          : pv("You broke a hundred into 10 tens. Then 1 ten into ones. How many tens are left?"),
    showMe: p.breakHundred ? pv(`${p.tensAfterOnes} + 10 = ${p.tensNow}. ${tensW(p.tensNow)}.`) : pv(`${thereAre(p.tensNow, "ten", "tens")}`),
    explain: pv(`${thereAre(p.tensNow, "ten", "tens")}`),
    answer: p.tensNow,
    tone: "a",
    diagnose: (v) => (p.breakHundred && v === p.tensAfterOnes ? "Count the 10 new tens too." : p.breakHundred && v === 10 ? "Count the tens that were there too." : null),
  };
  const tens: NumberStep = {
    kind: "number",
    prompt: <T3 tone="a">{`Tens: ${p.tensNow} − ${p.B.t} = ?`}</T3>,
    hint: p.B.t === 0 ? "Taking away 0 keeps the same number." : `Start at ${p.tensNow}. Take away ${p.B.t}.`,
    showMe: p.B.t === 0 ? pv(`No tens to take away. ${p.tensNow ? `${tensW(p.tensNow)} ${p.tensNow === 1 ? "stays" : "stay"}.` : "No tens are left."}`) : pv(`Take away ${tensW(p.B.t)}. ${leftW(p.tensLeft, tensW, "tens")}`),
    explain: <T3 tone="a">{`Tens: ${p.tensNow} − ${p.B.t} = ${p.tensLeft}.`}</T3>,
    answer: p.tensLeft,
    tone: "a",
    diagnose: (v) => (p.breakHundred && v === p.B.t - p.tensAfterOnes ? `Not ${p.B.t} − ${p.tensAfterOnes}. You broke a hundred: ${p.tensNow} − ${p.B.t}.` : null),
  };
  const flip = flipOf(a, b);
  const total: NumberStep = {
    kind: "number",
    prompt: `So ${a} − ${b} = ?`,
    hint: pv(`Hundreds: ${p.hundNow} − ${p.B.h}. Then write the tens and the ones that are left.`),
    showMe: pv(`${placesW(p.hundLeft, p.tensLeft, p.onesLeft)}. ${p.diff}.`),
    explain: `${a} − ${b} = ${p.diff}.`,
    answer: p.diff,
    tone: "c",
    diagnose: (v) => {
      if (v === flip && flip !== p.diff) return flipWhy(a, b);
      if (v === a + b) return "Take away. Do not add.";
      if ((p.zeroTens || p.breakHundred) && v === p.diff + 100) return "You broke a hundred. Take 1 from the hundreds.";
      return null;
    },
  };
  return [first, ones, breakH, tensNowStep, tens, total];
}

function takeProblem(bucket: SubBucket): Problem {
  const kind: TakeKind = bucket === "subNoRegroup" ? "none" : bucket === "subSingleBorrow" ? pick(["ten", "hundred"] as const) : pick(["both", "zeroTens"] as const);
  const [a, b] = drawTake(kind);
  const { frames, at } = takeFrames(a, b);
  const all = takeSteps(a, b);
  const afterOnesBreak = at.breakT ?? at.notEnough ?? at.start;
  const fullPlan: PicPlan[] = [
    { ask: at.start, from: at.start, to: afterOnesBreak, ring: matRing.ones },
    { ask: afterOnesBreak, from: afterOnesBreak, to: at.ones, ring: matRing.ones },
    { ask: at.ones, from: at.ones, to: at.breakH2 ?? at.ones, ring: matRing.tens, playOnMiss: true },
    // Q4 follow-up: how many tens now (asked on the picture after the break, if any).
    { ask: at.breakH2 ?? at.ones, from: at.breakH2 ?? at.ones, to: at.breakH2 ?? at.ones, ring: matRing.tens },
    { ask: at.breakH2 ?? at.ones, from: at.breakH2 ?? at.ones, to: at.tens, ring: matRing.tens },
    { ask: at.tens, from: at.tens, to: at.end, ring: either(matRing.hundreds, colRing("h")) },
  ];
  // No break at all: the two "break?" questions would always be No, so they are left out here
  // (the other two buckets ask them, Yes or No about half each).
  const keep = kind === "none" ? [1, 4, 5] : [0, 1, 2, 3, 4, 5];
  const steps = keep.map((i) => all[i]);
  const plan = keep.map((i, j) => (j === 0 && i > 0 ? { ...fullPlan[i], ask: at.start, from: at.start } : j > 0 && keep[j - 1] !== i - 1 ? { ...fullPlan[i], from: fullPlan[keep[j - 1]].to, ask: fullPlan[keep[j - 1]].to } : fullPlan[i]));
  hold(steps, frames, plan);
  return {
    title: "Take away within 1000",
    bucket,
    story: (
      <>
        Take away: <DigitsSum nums={[a, b]} op="−" />
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `Blocks for ${a} − ${b}` }),
    wrapUp: `${a} − ${b} = ${a - b}.`,
  };
}

/**
 * Ana's answer: check ANA's number by adding it back (round 1, C1-09: the sum is never already
 * printed; when she is wrong it shows why), judge Ana (right half the time), then find the
 * difference yourself: the typed follow-up to "Is Ana right?" (Q4, Mr. Lee 2026-12-05; it was the
 * first step before). Words only at first, as on the Test.
 */
function anaProblem(): Problem {
  const d = drawAna();
  const diff = d.a - d.b;
  const back = d.said + d.b;
  const t = takeFrames(d.a, d.b);
  const add = addFrames(d.said, d.b);
  const steps: Step[] = [
    {
      kind: "number",
      prompt: (
        <>
          Ana wrote {d.said}. Check her answer: add back the part she took away. What do you get?
        </>
      ),
      // Rule B2 (Mr. Lee 2026-12-08): the prompt asks in words; the hint names the sum.
      hint: (
        <>
          Add back the part she took away: <DigitsSum nums={[d.said, d.b]} />. Ones first.
        </>
      ),
      showMe: `${d.said} + ${d.b} = ${back}.`,
      explain: `${d.said} + ${d.b} = ${back}.`,
      answer: back,
      tone: "c",
      diagnose: (v) => (!d.right && v === d.a ? "Add Ana's number. Do not copy the start number." : null),
    },
    yesNo(
      {
        prompt: `Adding back gives ${back}. Ana started with ${d.a}. Is Ana right?`,
        hint: `Adding back must give ${d.a} again. Did it?`,
        showMe: d.right ? `Yes. Adding back gives ${d.a} again.` : `No. Adding back gives ${back}, not ${d.a}. Ana took the smaller digit from the bigger one.`,
        // The explain does not give the follow-up's answer (Q4).
        explain: d.right ? `Yes. Adding back gives ${d.a} again.` : `No. Adding back gives ${back}, not ${d.a}.`,
      },
      d.right
    ),
    {
      kind: "number",
      prompt: d.right ? `Ana is right. Find it yourself too: ${d.a} − ${d.b} = ?` : `Ana made a mistake. Find the right answer: ${d.a} − ${d.b} = ?`,
      hint: "Ones first. Not enough? Break a ten. No tens? Break a hundred.",
      showMe: `${d.a} − ${d.b} = ${diff}.`,
      explain: `${d.a} − ${d.b} = ${diff}.`,
      answer: diff,
      tone: "c",
      diagnose: (v) => (v === flipOf(d.a, d.b) && v !== diff ? flipWhy(d.a, d.b) : null),
    },
  ];
  const plan: PicPlan[] = [
    { frames: add.frames, ask: add.at.start, from: add.at.start, to: add.at.end, ring: matRing.ones },
    { frames: add.frames, ask: add.at.end, from: add.at.hund, to: add.at.end, ring: either(colRing("h"), colRing("t"), colRing("o")), playOnMiss: true },
    { ask: t.at.start, from: t.at.start, to: t.at.end, ring: matRing.ones },
  ];
  hold(steps, t.frames, plan);
  return {
    title: "Is Ana right?",
    bucket: "checkAdd",
    story: `Ana finds ${d.a} − ${d.b}. Check Ana's answer. Then find it yourself.`,
    steps,
    visual: planVisual(t.frames, plan, { words: true, label: `Blocks for ${d.a} − ${d.b}` }),
    wrapUp: d.right ? `${d.a} − ${d.b} = ${diff}. ${diff} + ${d.b} = ${d.a}. Ana is right.` : `${d.a} − ${d.b} = ${diff}. ${d.said} + ${d.b} = ${back}, not ${d.a}. Ana made a mistake.`,
  };
}

export function addMake(targetBucket?: string): Problem {
  return addProblem((targetBucket as AddBucket) ?? pick(ADD_BUCKETS));
}
export function takeMake(targetBucket?: string): Problem {
  return takeProblem((targetBucket as SubBucket) ?? pick(SUB_BUCKETS));
}
export function anaMake(): Problem {
  return anaProblem();
}

export const addSubWithin1000: Unit = {
  id: "addSubWithin1000",
  title: "Adding and Subtracting Within 1000",
  goal: "Add and take away numbers within 1000, one place at a time.",
  standard: "3.NBT.2",
  keyIdea: (
    <>
      <p>{pv("Add: ones first, then tens, then hundreds. 10 ones make a new ten. 10 tens make a new hundred.")}</p>
      <p>{pv("Take away: ones first. Not enough ones? Break a ten. No tens? Break a hundred first.")}</p>
      <p>{pv("Not enough tens? Break a hundred.")}</p>
      <p>Check a take-away by adding back the part you took away.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Add", make: addMake, buckets: [...ADD_BUCKETS], bucketNames: { addNoRegroup: "No regrouping", addSingleRegroup: "Regroup once", addDoubleRegroup: "Regroup twice" } },
    { label: "Take away", make: takeMake, buckets: [...SUB_BUCKETS], bucketNames: { subNoRegroup: "No regrouping", subSingleBorrow: "Regroup once", subDoubleBorrow: "Regroup twice" } },
    { label: "Is Ana right?", make: anaMake, buckets: ["checkAdd"] },
  ],
  requiredBuckets: [...ADDSUB_BUCKETS],
  test: addSubWithin1000Test,
};
