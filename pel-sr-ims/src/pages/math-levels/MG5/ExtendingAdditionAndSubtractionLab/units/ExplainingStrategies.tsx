import { useState, type ReactNode } from "react";
import { StepCarousel, StepPlay } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { Stepper } from "../../../shared/engine/controls";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, pointing, type NumberStep, type Problem, type Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { ShowPlay, StillFrame, addFrames, checkPic, inRows, ofKind, showMs, swapFrames, tradeFrames, wordFirst, type TradeKind } from "../diagrams/Moves";
import { T3, TONE_H, pv } from "../diagrams/easColors";
import { drawTwo, hundredsW, onesFactHint, onesFactWhy, onesW, placeSums, tensW, wentWrongChoices } from "../logic";
import { explainingStrategiesTest } from "./ExplainingStrategiesTest";

// ============================================================================
// Unit 5: Why It Works (2.NBT.9). Rebuilt 2026-12-03 from the approved mockup.
// Shown with blocks, not long words (Mr. Lee's decision 5): 13 ones = 1 ten
// and 3 ones (the same amount); Mia's 46 + 38 = 714 and the blocks that show
// 84; 26 + 48 = 48 + 26. Every Check question types the numbers first, then
// judges.
// ============================================================================

// The Mia example (a "Look here" jumps to "Mia writes 46 + 38 = 714. Is she right?").
const exMia = addFrames([46, 38], { mia: 714 });

const LOOK = {
  trade: { target: "u5-trade", label: "Explore: 13 ones", say: "Look here. 10 ones make a new ten. The same amount." },
  // Round 2 (E2-13): only 10 of the ones make the new ten.
  mia: { target: "u5-mia", label: "Explore: is 714 right?", say: "Look here. 10 of the ones make a new ten." },
  order: { target: "u5-order", label: "Explore: 26 + 48 = 48 + 26", say: "Look here. Swap them. The same total." },
};

const YES_NO = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 5)
// ============================================================================

function WhyCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = tradeFrames("onesToTen", 0, 2, 14);
  const q1t = tradeFrames("onesToTen", 0, 1, 12);
  const q2 = addFrames([57, 26], { mia: 713 });
  const q3 = swapFrames(35, 49);
  const q4a = addFrames([52, 37]);
  const q4b = addFrames([58, 37]);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="What number is it?"
            answer={34}
            tone="c"
            picture={(m: CheckMode) => <StillFrame frames={q1.frames} k={q1.at.start} work={m === "show" || m === "done"} ring={m === "wrong" ? ofKind("stick") : undefined} />}
            nudge={pv("2 tens is 20. Count on the ones.")}
            why={{ 214: pv("You wrote 2, then 14. 2 tens is 20. 20 + 14."), 16: pv("A stick is a ten. Count the sticks by 10s.") }}
            showText={pv("2 tens is 20. 14 ones. 20 + 14 = 34.")}
            praise={pv("Yes! 2 tens and 14 ones is 34.")}
            look={LOOK.trade}
            then={[
              {
                prompt: pv("10 ones make a new ten. Now: ☐ tens and 4 ones."),
                answer: 3,
                tone: "a",
                picture: checkPic(q1.frames, q1.at.start, q1.at.moved, ofKind("cube")),
                nudge: pv("2 tens and 1 new ten."),
                why: { 2: pv("Count the new ten too."), 4: pv("That is the ones. How many tens?") },
                showText: pv("Watch: 10 ones make a new ten. 3 tens."),
                praise: pv("Yes! 3 tens and 4 ones."),
                look: LOOK.trade,
              },
              {
                // Round 1 (E1-23): "amount", not "number" (the number of tens did change).
                prompt: "Did the amount change?",
                answer: "no",
                options: YES_NO,
                picture: checkPic(q1.frames, q1.at.moved, q1.at.end),
                nudge: pv("3 tens and 4 ones. What number is it?"),
                why: { yes: pv("3 tens and 4 ones is 34. Still 34.") },
                showText: pv("Watch: 3 tens and 4 ones is 34. Still 34. The same amount."),
                // Round 1 (E1-03): the answer was No.
                praise: "Right! Still 34. The same amount.",
                look: LOOK.trade,
                // Same answer (No), new numbers: 1 ten and 12 ones.
                twin: {
                  prompt: pv("1 ten and 12 ones. Make a new ten: 2 tens and 2 ones. Did the amount change?"),
                  answer: "no",
                  options: YES_NO,
                  picture: (m: CheckMode) => (m === "show" ? <ShowPlay frames={q1t.frames} from={q1t.at.start} to={q1t.at.end} /> : <StillFrame frames={q1t.frames} k={m === "done" ? q1t.at.end : q1t.at.moved} work={m === "done"} />),
                  why: { yes: pv("1 ten and 12 ones is 22. 2 tens and 2 ones is 22.") },
                  showText: pv("Watch: 22 and 22. The same amount."),
                  praise: "Right! Still 22. The same amount.",
                },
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
                Mia says 57 + 26 = 713. <T3 tone="b">Ones: 7 + 6</T3> = ☐
              </>
            }
            answer={13}
            tone="b"
            picture={checkPic(q2.frames, q2.at.tens, q2.at.ones, inRows("cube"))}
            // Round 1 (C1-12): make a ten (MG2's words).
            nudge={onesFactHint(7, 6)}
            why={{ 12: onesFactWhy(7, 6), 14: onesFactWhy(7, 6) }}
            showText={pv("Watch: put the ones together. 13 ones.")}
            praise="Yes! 7 + 6 = 13."
            look={LOOK.mia}
            then={[
              {
                prompt: pv("13 ones = 1 ten and ☐ ones."),
                answer: 3,
                tone: "b",
                picture: checkPic(q2.frames, q2.at.ones, q2.at.newTens, ofKind("cube")),
                nudge: pv("Take 10 ones to make a new ten. How many are left?"),
                why: { 13: pv("Make a new ten first. Then count the ones left."), 1: pv("1 is the new ten. How many ones are left?") },
                showText: pv("Watch: 10 ones make a new ten. 3 ones left."),
                praise: pv("Yes! 1 ten and 3 ones."),
                look: LOOK.mia,
              },
              {
                prompt: "57 + 26 = ☐",
                answer: 83,
                tone: "c",
                picture: checkPic(q2.frames, q2.at.newTens, q2.at.end),
                nudge: pv("70 and the new ten. Then 3 ones."),
                why: { 73: "Count the new ten too.", 713: pv("You wrote 7, then 13. Make a new ten.") },
                showText: "Watch: 8 tens and 3 ones. 83.",
                praise: "Yes! 57 + 26 = 83.",
                look: LOOK.mia,
              },
              {
                prompt: "Mia says 713. Is Mia right?",
                answer: "no",
                options: YES_NO,
                nudge: "You got 83. Is 713 the same?",
                why: { yes: "57 + 26 = 83. 713 is not 83." },
                showText: pv("57 + 26 = 83. Mia did not make a new ten."),
                praise: pv("Right! Mia did not make a new ten. It is 83."),
                look: LOOK.mia,
                // Same answer (No), new claim: forgot the new ten.
                twin: {
                  prompt: "Ben says 57 + 26 = 73. Is Ben right?",
                  answer: "no",
                  options: YES_NO,
                  why: { yes: "You got 83. 73 is not 83." },
                  showText: pv("57 + 26 = 83. Ben did not count the new ten."),
                  praise: pv("Right! Ben did not count the new ten."),
                },
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          // Round 1 (C1-10): "Same total?" comes before 49 + 35, so the 84 typed above is
          // not just copied into the next box: the student first says the swap keeps the total.
          <TypeCheck
            n={3}
            prompt="35 + 49 = ☐"
            answer={84}
            tone="c"
            picture={(m: CheckMode) => <StillFrame frames={q3.frames} k={q3.at.start} work={false} ring={m === "wrong" ? ofKind("cube") : undefined} />}
            nudge={pv("Tens: 30 + 40. Ones: 5 + 9. 10 ones make a new ten.")}
            why={{ 74: "Count the new ten too.", 714: pv("You wrote 7, then 14. Make a new ten.") }}
            showText={pv("Tens: 30 + 40 = 70. Ones: 5 + 9 = 14. 70 + 14 = 84.")}
            praise="Yes! 35 + 49 = 84."
            look={LOOK.order}
            then={[
              {
                prompt: "Do 35 + 49 and 49 + 35 have the same total?",
                answer: "yes",
                options: YES_NO,
                picture: checkPic(q3.frames, q3.at.start, q3.at.swapped + 1, ofKind("stick")),
                nudge: "Look at the blocks. Are they the same?",
                why: { no: "Swap them. The same sticks and cubes." },
                showText: "Watch: swap them. The same sticks and cubes. The same total.",
                praise: "Yes! The same total.",
                look: LOOK.order,
                // Same answer (Yes), new numbers.
                twin: {
                  prompt: "18 + 27 and 27 + 18. Do they have the same total?",
                  answer: "yes",
                  options: YES_NO,
                  why: { no: "Swap them. The same blocks. 45 and 45." },
                  showText: "18 + 27 = 45. 27 + 18 = 45. The same total.",
                  praise: "Yes! The same total.",
                },
              },
              {
                prompt: "49 + 35 = ☐",
                answer: 84,
                tone: "c",
                picture: checkPic(q3.frames, q3.at.swapped + 1, q3.at.end, ofKind("stick")),
                nudge: "The same total as 35 + 49.",
                why: { 74: "Count the new ten too." },
                showText: "Watch: swap them. The same blocks. 84.",
                praise: "Yes! 49 + 35 = 84.",
                look: LOOK.order,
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
                Sam adds the tens, then the ones. <T3 tone="a">50 + 30 = 80.</T3> <T3 tone="b">2 + 7 = 9.</T3> 52 + 37 = ☐
              </>
            }
            answer={89}
            tone="c"
            picture={checkPic(q4a.frames, q4a.at.start, q4a.at.end, ofKind("stick"))}
            nudge="80 + 9."
            why={{ 809: "You wrote 80, then 9. 80 + 9." }}
            showText="Watch: 80 + 9 = 89."
            praise="Yes! 52 + 37 = 89."
            look={LOOK.mia}
            then={[
              {
                prompt: (
                  <>
                    Sam's way for 58 + 37: <T3 tone="a">50 + 30 = 80.</T3> <T3 tone="b">8 + 7 = 15.</T3> 80 + 15 = ☐
                  </>
                ),
                answer: 95,
                tone: "c",
                picture: checkPic(q4b.frames, q4b.at.ones, q4b.at.end, ofKind("cube")),
                nudge: pv("15 ones is 1 ten and 5 ones. 80 and 1 more ten."),
                // Round 2 (E2-13): "15 ones is 1 ten and 5 ones" (only 10 make the ten).
                why: { 85: "Count the new ten too.", 815: pv("You wrote 80, then 15. 15 ones is 1 ten and 5 ones.") },
                showText: pv("Watch: 15 ones is 1 ten and 5 ones. 95."),
                praise: "Yes! 80 + 15 = 95.",
                look: LOOK.mia,
              },
              {
                // Round 1 (E1-25): about this example, not a "when" rule.
                prompt: "The ones made 15. Did Sam's way still work?",
                answer: "yes",
                options: YES_NO,
                nudge: "You used it on 58 + 37. Did you get the total?",
                why: { no: pv("It works. Make a new ten from the ones: 80 + 15 = 95.") },
                showText: pv("It works. 10 ones make a new ten."),
                praise: pv("Yes! It works. 10 ones make a new ten."),
                look: LOOK.mia,
                // Same answer (Yes), a new case.
                twin: {
                  prompt: "Can Sam add 16 + 21 + 32 his way too?",
                  answer: "yes",
                  options: YES_NO,
                  why: { no: "Add all the tens. Add all the ones. Put them together." },
                  showText: "It works. Tens: 10 + 20 + 30 = 60. Ones: 6 + 1 + 2 = 9. 69.",
                  praise: "Yes! It works with 3 numbers too.",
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
      pairLabel="13 ones and Mia's 714"
      examples={[
        {
          id: "trade",
          label: "13 ones = 1 ten, 3 ones",
          spot: LOOK.trade.target,
          frames: tradeFrames("onesToTen", 0, 0, 13).frames,
        },
        {
          id: "mia",
          label: "Is 714 right?",
          spot: LOOK.mia.target,
          // Round 1 (E1-27): say what Mia wrote.
          // Round 2 (E2-13): "14 ones is 1 ten and 4 ones".
          lookFrom: exMia.at.mia,
          frames: exMia.frames,
        },
        {
          id: "order",
          label: "26 + 48 = 48 + 26",
          spot: LOOK.order.target,
          frames: swapFrames(26, 48).frames,
        },
      ]}
    />
  );
}

function TryIt() {
  // 3 tens and 12 ones (42); not a Check answer.
  const [t, setT] = useState(3);
  const [o, setO] = useState(12);
  const [run, setRun] = useState(0);
  const { frames } = tradeFrames("onesToTen", 0, t, o);
  return (
    <div {...lookHereSpot("u5-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        {pv("Now you try. Pick the tens and the ones. Then make a new ten.")}
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper
          label="Tens"
          value={t}
          min={0}
          max={8}
          onChange={(v) => {
            setT(v);
            setRun(0);
          }}
          tone="a"
        />
        <Stepper
          label="Ones"
          value={o}
          min={10}
          max={19}
          onChange={(v) => {
            setO(v);
            setRun(0);
          }}
          tone="b"
        />
        <button type="button" className="btn primary" onClick={() => setRun((r) => r + 1)}>
          ▶️ Make a new ten
        </button>
      </div>
      <div style={{ maxWidth: 460 }}>{run ? <StepPlay key={run} frames={frames} /> : <StillFrame frames={frames} k={0} work={false} />}</div>
      {run > 0 && (
        <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>
          {pv(`${tensW(t)} and ${onesW(o)} = ${tensW(t + 1)} and ${onesW(o - 10)}. Still ${t * 10 + o}.`)}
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
      {(introActive || showCheck) && <WhyCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const WHY_BUCKETS = ["trade", "order", "critique"] as const;

const NAMES = [
  ["Mia", "she"],
  ["Sam", "he"],
  ["Ana", "she"],
  ["Ben", "he"],
  ["Leo", "he"],
] as const;

/** Yes/No judge, decided before the picture (half each across draws). */
const judge = (prompt: string, yes: boolean, hint: string, showMe: string, explain: ReactNode): Step => choice({ prompt, hint, showMe, explain }, yes ? "Yes" : "No", [yes ? "No" : "Yes"]);

/** trade: same amount, three moves (make a new ten / a new hundred / break a ten). */
function tradeProblem(): Problem {
  const kind: TradeKind = pick(["onesToTen", "onesToTen", "tensToHundred", "tenToOnes"]);
  // Round 2 (C2-06): hundreds up to 7, so a wrong trade's amount (+ 100) stays under 1000.
  const h = kind === "tensToHundred" ? randInt(1, 7) : 0;
  const t = kind === "onesToTen" ? randInt(1, 8) : kind === "tensToHundred" ? randInt(10, 19) : randInt(2, 9);
  // Round 2: 11–19 ones, so no "8 tens and 0 ones" after the new ten (E2-10's zero case).
  let o = kind === "onesToTen" ? randInt(11, 19) : randInt(1, 9);
  // Round 1: the hundreds-now answer (h + 1) is never the ones already on screen.
  while (kind === "tensToHundred" && o === h + 1) o = randInt(1, 9);
  const n = h * 100 + t * 10 + o;
  const { frames, at } = tradeFrames(kind, h, t, o);
  const parts = [...(h ? [hundredsW(h)] : []), tensW(t), onesW(o)].join(", ");
  const what: NumberStep = {
    kind: "number",
    // Round 2 (E2-14): the story above already says the parts.
    prompt: "What number is it?",
    hint: h ? pv(`${hundredsW(h)} is ${h * 100}. ${tensW(t)} is ${t * 10}.`) : pv(`${tensW(t)} is ${t * 10}. Count on the ones.`),
    showMe: `${[h * 100, t * 10, o].filter((v) => v > 0).join(" + ")} = ${n}.`,
    explain: `${[h * 100, t * 10, o].filter((v) => v > 0).join(" + ")} = ${n}.`,
    answer: n,
    tone: "c",
    // Round 1 (E1-02): say what was written, not "side by side".
    diagnose: (v) => (v === Number(`${h || ""}${t}${o}`) && v !== n ? `You wrote ${[...(h ? [h] : []), t].join(", then ")}, then ${o}. Add what they are worth.` : null),
  };
  // The parts after the move (for the judge).
  const after = kind === "onesToTen" ? { h, t: t + 1, o: o - 10 } : kind === "tensToHundred" ? { h: h + 1, t: t - 10, o } : { h, t: t - 1, o: o + 10 };
  const partWords = (x: { h: number; t: number; o: number }) => {
    const ps = [...(x.h ? [hundredsW(x.h)] : []), tensW(x.t), onesW(x.o)];
    return ps.length === 3 ? `${ps[0]}, ${ps[1]} and ${ps[2]}` : ps.join(" and ");
  };
  const afterWords = partWords(after);
  let move: NumberStep;
  if (kind === "onesToTen")
    move = {
      kind: "number",
      prompt: pv(`10 ones make a new ten. How many tens are there now?`),
      hint: pv(`${tensW(t)} and 1 new ten.`),
      showMe: pv(`10 ones make a new ten. ${tensW(t + 1)}.`),
      explain: pv(`${tensW(t + 1)} and ${onesW(o - 10)}.`),
      answer: t + 1,
      tone: "a",
      diagnose: (v) => (v === t ? "Count the new ten too." : null),
    };
  else if (kind === "tensToHundred")
    move = {
      kind: "number",
      prompt: pv(`10 tens make a new hundred. How many hundreds are there now?`),
      hint: pv(`${hundredsW(h)} and 1 new hundred.`),
      showMe: pv(`10 tens make a new hundred. ${hundredsW(h + 1)}.`),
      explain: pv(`${hundredsW(h + 1)}, ${tensW(t - 10)}, ${onesW(o)}.`),
      answer: h + 1,
      tone: TONE_H,
      diagnose: (v) => (v === h ? "Count the new hundred too." : null),
    };
  else
    move = {
      kind: "number",
      prompt: pv(`Break a ten into 10 ones. How many ones are there now?`),
      hint: pv(`${onesW(o)} and 10 more.`),
      showMe: pv(`1 ten is 10 ones. ${onesW(o + 10)}.`),
      explain: pv(`${tensW(t - 1)} and ${onesW(o + 10)}.`),
      answer: o + 10,
      tone: "b",
      diagnose: (v) => (v === o + 1 ? "A ten is 10 ones, not 1 one." : null),
    };
  // Round 1 (C1-03 + E1-23): the judge is decided by the blocks, not by the wording.
  // Round 2 (C2-06): half the draws ask "Did the amount change?" about SOMEONE's trade: an
  // honest trade (No) or a wrong one, Yes half the time (the new piece counted twice, or a ten
  // broken into 1 one). The other half ask "Is <the parts now> the same as X?" (Yes half the
  // time). So neither wording gives the answer away: each is Yes or No by the numbers.
  // Round 3 (C3-01 + E3-02): the "someone's trade" form is a claim to judge, worded as a claim
  // ("She writes 5 tens and 8 ones. Is she right?"), not a fact followed by "Did the amount
  // change?". A right claim is Yes, a wrong one No (half each), and a wrong claim's wrap-up
  // and Show me name the mistake before the picture plays the right trade ("Still 48.").
  const form = Math.random() < 0.5 ? "claim" : "same";
  const yesAns = Math.random() < 0.5;
  const [who, whoPron] = pick(NAMES);
  const He = whoPron === "she" ? "She" : "He";
  const verb = kind === "onesToTen" ? "makes a new ten" : kind === "tensToHundred" ? "makes a new hundred" : "breaks a ten";
  const wrongAfter = kind === "onesToTen" ? { h, t: t + 2, o: o - 10 } : kind === "tensToHundred" ? { h: h + 2, t: t - 10, o } : { h, t: t - 1, o: o + 1 };
  const valueOf = (x: { h: number; t: number; o: number }) => x.h * 100 + x.t * 10 + x.o;
  // In the claim form, Yes = the claim is right (the honest trade); No = a wrong trade.
  const claimRight = yesAns;
  const claimed = claimRight ? after : wrongAfter;
  const claimWords = partWords(claimed);
  const off = n + 10 <= 999 && (n - 10 < 10 || Math.random() < 0.5) ? n + 10 : n - 10;
  const shown = yesAns ? n : off;
  // Round 2 (E2-14): no "Count what it is worth now." (free relative, no clear "it").
  const countHint = after.h ? "Count the hundreds, tens and ones now. What number is it?" : "Count the tens and ones now. What number is it?";
  const keeps = kind === "onesToTen" ? "A new ten keeps the amount" : kind === "tensToHundred" ? "A new hundred keeps the amount" : "Breaking a ten keeps the amount";
  const same =
    form === "claim"
      ? judge(
          `${who} ${verb}. ${He} writes ${claimWords}. Is ${whoPron} right?`,
          claimRight,
          `What number is ${claimWords}? Is it still ${n}?`,
          claimRight ? `${claimWords} is ${n}. The same amount.` : `${claimWords} is ${valueOf(claimed)}, not ${n}. ${who} made a mistake. Look: ${afterWords}. Still ${n}.`,
          claimRight ? `Yes. Still ${n}.` : `No. ${claimWords} is ${valueOf(claimed)}, not ${n}.`
        )
      : judge(
          `Is ${afterWords} the same as ${shown}?`,
          yesAns,
          countHint,
          yesAns ? `${afterWords} is ${n}. The same.` : `${afterWords} is ${n}, not ${shown}.`,
          yesAns ? `Yes. Still ${n}.` : `No. It is ${n}, not ${shown}.`
        );
  const steps: (NumberStep | Step)[] = [what, move, same];
  const plan = [
    { from: at.start, to: at.start },
    { from: at.start, to: at.moved, ring: kind === "onesToTen" ? ofKind("cube") : kind === "tensToHundred" ? ofKind("stick") : ofKind("stick") },
    { from: at.moved, to: at.end },
  ];
  steps.forEach((st, i) => (st.showMeHoldMs = i === 0 ? 2500 : showMs(frames, plan[i].from, plan[i].to)));
  const visual: Problem["visual"] = (done, help) => {
    const i = help?.step ?? done;
    // Step 1 asks the number: the written work (which says it) stays hidden until it is typed or shown.
    if (i === 0 && done === 0) return <StillFrame frames={frames} k={at.start} work={!!help?.showMe} ring={pointing(help, 0) ? ofKind("stick") : undefined} />;
    if (help?.showMe && help.step === i && plan[i]) return <ShowPlay key={`s${i}`} frames={frames} from={plan[i].from} to={plan[i].to} />;
    if (done >= plan.length) return <StillFrame frames={frames} k={at.end} />;
    const cur = plan[Math.min(i, plan.length - 1)];
    return <StillFrame frames={frames} k={cur.from} ring={pointing(help, i) ? cur.ring : undefined} />;
  };
  // Round 1 (C1-02): half the draws are words only at first, as in the Test; the blocks come in as help.
  const bare = Math.random() < 0.5;
  return {
    // Round 2 (C2-06): a question, not a claim (someone's trade can now change the amount; as E1-24 "Same total?").
    title: "Same amount?",
    bucket: "trade",
    story: pv(`${parts}.`),
    visual: bare ? wordFirst(visual, steps.length) : visual,
    steps,
    // Round 3 (C3-01 + E3-02): a wrong claim's wrap-up says whose trade was wrong first.
    wrapUp: form === "claim" && !claimRight ? pv(`${who} made a mistake. ${keeps}: ${n}.`) : pv(`Still ${n}. The same amount.`),
  };
}

/**
 * order: type a + b, then "Do they have the same total?" (a swap, or a swap with one number
 * changed: half each), then type the second sum. Round 1 (C1-10): the same total is decided
 * BEFORE the second sum is typed (as in the Check), so the first total above is not just
 * copied into the next box: for a swap, using it is the idea; for a changed number, it is wrong.
 */
function orderProblem(): Problem {
  const [a, b] = drawTwo(Math.random() < 0.5);
  const swap = Math.random() < 0.5;
  let a2 = a;
  if (!swap) {
    do a2 = a + pick([-2, -1, 1, 2]);
    while (a2 + b > 99 || a2 < 10 || a2 % 10 === 0);
  }
  const s1 = a + b;
  const s2 = b + a2;
  const first = addFrames([a, b]);
  const second = addFrames([b, a2]);
  const sumStep = (x: number, y: number, other?: number): NumberStep => {
    const s = placeSums([x, y]);
    return {
      kind: "number",
      prompt: `${x} + ${y} = ?`,
      hint: pv(s.newTens ? "Add the tens. Add the ones. 10 ones make a new ten." : "Add the tens. Add the ones."),
      showMe: `Tens: ${s.tSum}. Ones: ${s.oSum}. ${s.tSum} + ${s.oSum} = ${s.total}.`,
      explain: `${x} + ${y} = ${s.total}.`,
      answer: s.total,
      tone: "c",
      diagnose: (v) => (s.newTens && v === s.total - 10 ? "Count the new ten too." : other !== undefined && v === other && v !== s.total ? `That is ${a} + ${b}. Here it is ${a2}, not ${a}.` : null),
    };
  };
  const steps: (NumberStep | Step)[] = [
    sumStep(a, b),
    judge(
      // Round 1 (E1-26): "they", not "it" (two sums).
      `${a} + ${b} and ${b} + ${a2}. Do they have the same total?`,
      swap,
      "Look at the numbers. Are they the same two numbers?",
      swap ? `The same two numbers, swapped. The same total.` : `${a2} is not ${a}. Not the same total.`,
      swap ? "Yes. Swap two numbers: the same total." : `No. ${a2} is not ${a}.`
    ),
    sumStep(b, a2, s1),
  ];
  steps.forEach((st, i) => (st.showMeHoldMs = i === 0 ? showMs(first.frames, 0, first.at.end) : i === 2 ? showMs(second.frames, 0, second.at.end) : 2500));
  const both = (secondDone: boolean) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <div style={{ flex: "1 1 200px" }}>
        <StillFrame frames={first.frames} k={first.at.end} />
      </div>
      <div style={{ flex: "1 1 200px" }}>
        <StillFrame frames={second.frames} k={secondDone ? second.at.end : 0} work={secondDone} />
      </div>
    </div>
  );
  const visual: Problem["visual"] = (done, help) => {
    const i = Math.min(help?.step ?? done, 2);
    if (help?.showMe && help.step === i && i !== 1) {
      const p = i === 0 ? first : second;
      return <ShowPlay key={`s${i}`} frames={p.frames} from={0} to={p.at.end} />;
    }
    if (done >= 3) return both(true);
    // The same total? Both rows of blocks, side by side (the second not added yet).
    if (i === 1) return both(false);
    const p = i === 0 ? first : second;
    return <StillFrame frames={p.frames} k={0} work={false} ring={pointing(help, i) ? inRows("cube") : undefined} />;
  };
  const bare = Math.random() < 0.5; // Round 1 (C1-02), as in trade.
  return {
    // Round 1 (E1-24): true for every draw (half are not a swap).
    title: "Same total?",
    bucket: "order",
    story: `${a} + ${b} and ${b} + ${a2}`,
    visual: bare ? wordFirst(visual, steps.length) : visual,
    steps,
    wrapUp: swap ? `${a} + ${b} = ${s1}. ${b} + ${a} = ${s2}. The same total.` : `${a} + ${b} = ${s1}. ${b} + ${a2} = ${s2}. Not the same.`,
  };
}

/**
 * critique: type the ones and the total first, then judge someone's answer (right half the
 * time; wrong = the ones written as they are (513) or no new ten (53)), then a 4th step.
 * Round 1 (C1-04) asked "What did Mia forget?" only when she was wrong.
 * Round 2 (C2-01): every draw has 4 steps, so the step count never answers "Is she right?".
 *   Right: "Mia made a new ten. 13 ones = 1 ten and ☐ ones." (typed; why her answer works).
 *   Wrong (E2-01 + C2-05): "What went wrong?" with choices checked against the numbers:
 *   "She wrote 13 for the ones." (513) / "Her answer is 10 too small." (53) / "She did not
 *   add the tens." (false for both: the tens are there).
 */
/** "13 ones is 1 ten and 3 ones." / "10 ones is 1 ten." */
const tenAndOnes = (oSum: number) => (oSum === 10 ? "10 ones is 1 ten." : `${onesW(oSum)} is 1 ten and ${onesW(oSum - 10)}.`);

function critiqueProblem(): Problem {
  const right = Math.random() < 0.5;
  // Round 3 (E3-04): a right claim's 4th step never asks "10 ones = 1 ten and ☐ ones" (0):
  // its ones make 11–19.
  let [a, b] = drawTwo(true);
  while (right && placeSums([a, b]).oSum === 10) [a, b] = drawTwo(true);
  const s = placeSums([a, b]);
  const [name, pron] = pick(NAMES);
  const mistake = pick(["glued", "noTen"] as const);
  const said = right ? s.total : mistake === "glued" ? Number(`${s.tSum / 10}${s.oSum}`) : s.total - 10;
  const { frames, at } = addFrames([a, b]);
  const plan = [
    { from: at.tens, to: at.ones, ring: inRows("cube") },
    { from: at.ones, to: at.end, ring: ofKind("cube") },
    { from: at.end, to: at.end },
    { from: at.end, to: at.end },
  ];
  const steps: (NumberStep | Step)[] = [
    {
      kind: "number",
      prompt: (
        <>
          <T3 tone="b">Ones: {s.ov.join(" + ")}</T3> = ?
        </>
      ),
      // Round 1 (C1-12): make a ten (MG2's words).
      hint: onesFactHint(s.ov[0], s.ov[1]),
      showMe: pv(`Put the ones together. ${onesW(s.oSum)}.`),
      explain: `${s.ov.join(" + ")} = ${s.oSum}.`,
      answer: s.oSum,
      tone: "b",
    },
    {
      kind: "number",
      prompt: `${a} + ${b} = ?`,
      hint: pv(tenAndOnes(s.oSum)),
      showMe: pv(`10 ones make a new ten. ${s.total}.`),
      explain: `${s.tSum} + ${s.oSum} = ${s.total}.`,
      answer: s.total,
      tone: "c",
      // Round 1 (E1-02): say what was written.
      diagnose: (v) => (v === s.total - 10 ? "Count the new ten too." : v === Number(`${s.tSum / 10}${s.oSum}`) ? `You wrote ${s.tSum / 10}, then ${s.oSum}. 10 ones make a new ten.` : null),
    },
    judge(
      // Round 2 (E2-12): one tense ("gets"), as in the Test.
      `${name} gets ${said}. Is ${pron} right?`,
      right,
      `You got ${s.total}.`,
      right ? `${a} + ${b} = ${s.total}. ${name} gets ${said}.` : `${a} + ${b} = ${s.total}. ${name} gets ${said}. Not the same.`,
      // Round 1 (C1-04): a wrong answer's line no longer names the mistake (the next step asks it).
      right ? `Yes. ${s.total}.` : `No. ${a} + ${b} = ${s.total}, not ${said}.`
    ),
  ];
  if (right) {
    const left = s.oSum - 10;
    steps.push({
      kind: "number",
      prompt: pv(`${name} made a new ten. ${onesW(s.oSum)} = 1 ten and ☐ ones.`),
      hint: pv("Take 10 ones to make a new ten. How many are left?"),
      showMe: pv(left ? `10 ones make a new ten. ${onesW(left)} left.` : "10 ones make a new ten. No ones left."),
      explain: pv(tenAndOnes(s.oSum)),
      answer: left,
      tone: "b",
      diagnose: (v) => (v === s.oSum ? "Make a new ten first. Then count the ones left." : v === 1 && left !== 1 ? "You typed 1. That is the new ten. How many ones are left?" : null),
    });
  } else {
    const W = wentWrongChoices(pron, s.oSum);
    const ans = W[mistake];
    steps.push(
      choice(
        {
          prompt: "What went wrong?",
          hint: mistake === "glued" ? `${name} wrote ${s.tSum / 10}, then ${s.oSum}.` : `You got ${s.total}. ${name} gets ${said}.`,
          // Round 2 (E2-13): "13 ones is 1 ten and 3 ones" (only 10 of them make the ten).
          showMe: mistake === "glued" ? pv(`${tenAndOnes(s.oSum)} ${name} did not make the new ten.`) : pv(`10 ones make a new ten. ${name} left it out. ${said} is 10 too small.`),
          explain: mistake === "glued" ? pv(`${tenAndOnes(s.oSum)} ${a} + ${b} = ${s.total}.`) : pv(`${name} left out the new ten. ${said} is 10 too small. ${a} + ${b} = ${s.total}.`),
        },
        ans,
        Object.values(W).filter((x) => x !== ans)
      )
    );
  }
  steps.forEach((st, i) => (st.showMeHoldMs = i < 2 ? showMs(frames, plan[i].from, plan[i].to) : 2500));
  const visual: Problem["visual"] = (done, help) => {
    const i = help?.step ?? done;
    if (help?.showMe && help.step === i && i < 2) return <ShowPlay key={`s${i}`} frames={frames} from={plan[i].from} to={plan[i].to} />;
    if (done >= 2) return <StillFrame frames={frames} k={at.end} />;
    const cur = plan[Math.min(i, 2)];
    return <StillFrame frames={frames} k={cur.from} ring={pointing(help, i) ? cur.ring : undefined} />;
  };
  const bare = Math.random() < 0.5; // Round 1 (C1-02), as in trade.
  return {
    title: "Is it right?",
    bucket: "critique",
    story: `${name} adds ${a} + ${b}.`,
    visual: bare ? wordFirst(visual, steps.length) : visual,
    steps,
    wrapUp: `${a} + ${b} = ${s.total}.`,
  };
}

export function whyMake(targetBucket?: string): Problem {
  const b = (targetBucket as (typeof WHY_BUCKETS)[number]) ?? pick(WHY_BUCKETS);
  return b === "trade" ? tradeProblem() : b === "order" ? orderProblem() : critiqueProblem();
}

export const explainingStrategies: Unit = {
  id: "explainingStrategies",
  title: "Why It Works",
  goal: "Show with blocks why adding works.",
  standard: "2.NBT.9",
  keyIdea: (
    <>
      <p>{pv("10 ones make a new ten. 13 ones is 1 ten and 3 ones. Still 13.")}</p>
      <p>{pv("Mia writes 46 + 38 = 714. 14 ones is 1 ten and 4 ones. 46 + 38 = 84.")}</p>
      <p>Swap two numbers: the same total. 26 + 48 = 48 + 26.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [{ label: "Why it works", make: whyMake, buckets: [...WHY_BUCKETS], bucketNames: { trade: "Make a new ten", order: "Change the order", critique: "Is it right?" } }],
  requiredBuckets: [...WHY_BUCKETS],
  test: explainingStrategiesTest,
};
