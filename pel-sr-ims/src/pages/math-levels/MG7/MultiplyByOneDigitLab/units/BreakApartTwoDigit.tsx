import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { BoardCheck } from "../../../shared/components/StepLines";
import { pv, onesW, tensW, T3 } from "../../../shared/components/placeWords";
import { pick } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { blocksFrames, boxFrames, rectFrames, type BlocksAt } from "../diagrams/mbScenes";
import { checkPic, hold, lineShow, lineSteps, linesBoard, num, planVisual, writtenLines, yesNo, YN, CHECKER, type LineMeta } from "../mbKit";
import { boxProblem } from "../checks";
import { digitsOf, drawTwo, faded, wrongAnswers, type TwoKind } from "../mbLogic";
import { breakApartTwoDigitTest } from "./BreakApartTwoDigitTest";

// ============================================================================
// Unit 1: Break Apart Tens and Ones (2-digit × 1-digit). Built 2026-12-11 from
// the approved plan (_planning/Grade-3/MultiplyByOneDigitLab/plan.md). The
// written steps (Mr. Lee's rule for grades 3–5): every line on screen from
// the start, every number typed, ones first, Check checks the line being
// filled. Watch numbers 35 × 4 (never a Check number).
// ============================================================================

export const UNIT_ID = "breakApartTwoDigit";

export const LOOK = {
  add: { target: "u1-add", label: "Explore: 35 + 35 + 35 + 35", say: "Look here. 4 groups of 35 is 35 × 4." },
  ba: { target: "u1-ba", label: "Explore: Break apart", say: "Look here. 35 is 3 tens and 5 ones." },
  ones: { target: "u1-ones", label: "Explore: Step 1", say: "Look here. Multiply the ones." },
  rewrite: { target: "u1-rewrite", label: "Explore: Step 2", say: "Look here. 10 ones make 1 ten. That ten is the carry." },
  tens: { target: "u1-tens", label: "Explore: Step 3", say: "Look here. Multiply the tens." },
  carry: { target: "u1-carry", label: "Explore: Step 4", say: "Look here. Add the carry to the tens." },
  combine: { target: "u1-combine", label: "Explore: Step 5", say: "Look here. Combine the tens and the ones." },
  box: { target: "u1-box", label: "Explore: The box", say: "Look here. Cut after the tens. Multiply each part." },
};

const exBlocks = blocksFrames(35, 4, { intro: true });
const exRect = rectFrames(35, 4);

/** The blocks frame for each written line (from, to), and what a miss rings. */
function blocksPlans(at: BlocksAt, meta: LineMeta[]): PicPlan[] {
  const out: PicPlan[] = [];
  let prev = at.start;
  meta.forEach((x) => {
    let from = at.combine;
    let to = at.combine;
    let ring = idStarts("cv", "t");
    if (x.kind === "ba") [from, to, ring] = [at.ba, at.ba, idStarts("t0_", "o0_")];
    else if (x.kind === "mult" && x.k === 0) [from, to, ring] = [at.ones, at.ones, idStarts("o")];
    else if (x.kind === "rewrite") [from, to, ring] = [at.rewrite, at.rewrite, idStarts("o")];
    else if (x.kind === "mult") [from, to, ring] = [at.tens, at.tens, idStarts("t")];
    else if (x.kind === "add") [from, to, ring] = [at.add, at.add, idStarts("cv")];
    else if (x.kind === "joined") [from, to, ring] = [at.tens, at.add, idStarts("t", "cv")];
    out.push({ ask: prev, from, to, ring });
    prev = to;
  });
  return out;
}

/** A Look here for each line kind. */
const lookOf = (x: LineMeta) => (x.kind === "ba" ? LOOK.ba : x.kind === "mult" && x.k === 0 ? LOOK.ones : x.kind === "rewrite" ? LOOK.rewrite : x.kind === "mult" ? LOOK.tens : x.kind === "combine" ? LOOK.combine : LOOK.carry);

/** A Check question: the written steps of n × m, line by line, with the blocks above. */
function LinesCheck({ n, m, q, onComplete }: { n: number; m: number; q: number; onComplete?: () => void }) {
  const { lines, meta } = writtenLines(n, m);
  const { frames, at } = blocksFrames(n, m);
  const plans = blocksPlans(at, meta);
  const steps = lineSteps(n, m, lines, meta);
  return (
    <BoardCheck
      n={q}
      prompt={`${n} × ${m}. Fill in the written steps, one line at a time.`}
      board={linesBoard(lines)}
      // Round 3, E3-40: no step name in the tools (the line's row shows it, and the voice reads it there once).
      steps={steps.map((s, i) => ({ cells: s.cells, hint: meta[i].hint, show: lineShow(lines[i]), look: lookOf(meta[i]), diagnose: meta[i].diagnose }))}
      picture={(i, mode) => checkPic(frames, plans[i], { label: `${m} rows of ${n}` })(mode)}
      onComplete={onComplete}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (plan): 23 × 3 (no carry), 47 × 3, 38 × 5 with the
// box, Ali says 26 × 4 = 84.
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const b38 = boxFrames(38, 5, { blankOnes: true });
  const ali = blocksFrames(26, 4);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => <LinesCheck q={1} n={23} m={3} onComplete={done} />,
        (done) => <LinesCheck q={2} n={47} m={3} onComplete={done} />,
        (done) => (
          <TypeCheck
            n={3}
            prompt={pv("38 × 5 with the box. Break 38 apart. 38 × 5 = 30 × 5 + ☐ × 5")}
            answer={8}
            tone="b"
            // Round 1, C1-06: no "30 and 8" in the words. Round 2, C2-12: the box is on screen from the start, with "?" for the ones part (its 8 comes in after a miss).
            picture={(mode) =>
              mode === "ask" ? <Still frames={b38.frames} k={b38.at.blank!} label="A box: 30 and ? on top, 5 on the side" /> : checkPic(b38.frames, { ask: b38.at.blank!, from: b38.at.start, to: b38.at.start, ring: idStarts("bt") }, { label: "A box: 30 and 8 on top, 5 on the side" })(mode)
            }
            nudge="38 = 30 + ☐. What is the other part?"
            why={{ 3: "That is the tens digit. 38 = 30 + what?", 38: "Break 38 into 30 and the ones." }}
            showText="Watch: 38 = 30 + 8."
            praise="Yes! 38 = 30 + 8."
            look={LOOK.box}
            then={[
              {
                prompt: "30 × 5 = 150. The 8 part: 8 × 5 = ☐",
                answer: 40,
                tone: "b",
                picture: checkPic(b38.frames, { ask: b38.at.parts[0], from: b38.at.parts[1], to: b38.at.parts[1], ring: idStarts("bp1") }),
                nudge: "Multiply the small part: 8 × 5.",
                why: { 13: "Multiply. Do not add.", 400: "8 × 5, not 80 × 5." },
                showText: "Watch: 8 × 5 = 40.",
                praise: "Yes! 8 × 5 = 40.",
                look: LOOK.box,
              },
              {
                prompt: "Add the parts: 150 + 40 = ☐",
                answer: 190,
                tone: "c",
                picture: checkPic(b38.frames, { ask: b38.at.parts[1], from: b38.at.sum, to: b38.at.sum, ring: idStarts("bv") }),
                nudge: "Add 150 and 40.",
                why: { 1540: "Add the parts. Do not write them side by side.", 180: "150 + 40. Count on 4 tens from 150." },
                showText: "Watch: 150 + 40 = 190. So 38 × 5 = 190.",
                praise: "Yes! 38 × 5 = 190.",
                look: LOOK.box,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Ali says 26 × 4 = 84. Is Ali right?"
            picture={<Still frames={ali.frames} k={ali.at.start} label="4 rows of 26" />}
            showPicture={<Still frames={ali.frames} k={ali.at.rewrite} label="4 rows of 26" />}
            options={YN}
            answer="no"
            why={{ yes: pv("Look at the ones: 6 ones × 4 = 24 ones. That is 2 tens + 4 ones. Ali left out the 2 tens.") }}
            showText={pv("Watch: 6 ones × 4 = 24 ones = 2 tens + 4 ones. Ali forgot the carry.")}
            // Round 2, M3 / E2-30: the praise names the mistake, not the carry's number.
            praise="Right! Ali forgot to add the carry."
            look={LOOK.rewrite}
            then={[
              {
                // Round 1, C1-16: the student multiplies the tens and adds the carry (not only 8 + 2).
                // Round 2, C2-14: the carried 2 tens are violet (the 26's 2 tens stay blue).
                prompt: (
                  <>
                    {pv("6 ones × 4 = 24 ones = 2 tens + 4 ones. Now 2 tens × 4 + ")}
                    <T3 tone="c">2 tens</T3> = ☐ tens
                  </>
                ),
                answer: 10,
                tone: "a",
                picture: checkPic(ali.frames, { ask: ali.at.tens, from: ali.at.add, to: ali.at.add, ring: idStarts("cv") }),
                nudge: pv("2 tens × 4 = 8 tens. Then add the carry: 2 more tens."),
                why: { 8: "Add the carry too.", 82: "Add the tens: 8 + 2.", 6: "Multiply first. 2 tens × 4. Then add." },
                showText: pv("Watch: 8 tens + 2 tens = 10 tens."),
                praise: pv("Yes! 10 tens."),
                look: LOOK.carry,
              },
              {
                prompt: "So 26 × 4 = ☐",
                answer: 104,
                tone: "c",
                picture: checkPic(ali.frames, { ask: ali.at.add, from: ali.at.combine, to: ali.at.combine, ring: idStarts("cv", "o") }),
                nudge: pv("10 tens + 4 ones. 10 tens is 100."),
                why: { 84: "That is Ali's answer. Add the carry.", 14: pv("10 tens is 100, not 10."), 1004: "10 tens is 100. 100 + 4." },
                showText: pv("Watch: 10 tens + 4 ones = 100 + 4 = 104."),
                praise: "Yes! 26 × 4 = 104.",
                look: LOOK.combine,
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
      pairLabel="35 × 4: blocks, then a box"
      examples={[
        {
          id: "blocks",
          label: "35 × 4 with blocks",
          spot: LOOK.add.target,
          lookFrom: exBlocks.at.adds,
          frames: exBlocks.frames,
          moreSpots: [
            { spot: LOOK.ba.target, lookFrom: exBlocks.at.ba },
            { spot: LOOK.ones.target, lookFrom: exBlocks.at.ones },
            { spot: LOOK.rewrite.target, lookFrom: exBlocks.at.rewrite },
            { spot: LOOK.tens.target, lookFrom: exBlocks.at.tens },
            { spot: LOOK.carry.target, lookFrom: exBlocks.at.add },
            { spot: LOOK.combine.target, lookFrom: exBlocks.at.combine },
          ],
        },
        { id: "rect", label: "The rows make a rectangle", spot: LOOK.box.target, lookFrom: exRect.at.cut, frames: exRect.frames },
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

// ============================================================================
// PRACTICE
// ============================================================================

export const U1_BUCKETS = ["noCarry", "carry", "over100", "box", "mistake"] as const;
const LINE_BUCKETS = ["noCarry", "carry", "over100"] as const;

function linesProblem(bucket: TwoKind): Problem {
  const [n, m] = drawTwo(bucket);
  // Fading (11A): after 3 clean problems in a row, Multiply the tens + Add the carry are one line.
  const joined = faded(UNIT_ID, bucket);
  const { lines, meta } = writtenLines(n, m, { joined });
  const { frames, at } = blocksFrames(n, m);
  const steps: Step[] = lineSteps(n, m, lines, meta);
  const plan = blocksPlans(at, meta);
  hold(steps, frames, plan);
  return {
    title: "Written steps",
    bucket,
    story: `${n} × ${m}. Fill in the written steps, one line at a time.`,
    steps,
    board: linesBoard(lines),
    visual: planVisual(frames, plan, { label: `${m} rows of ${n}` }),
    wrapUp: `${n} × ${m} = ${n * m}.`,
  };
}

function mistakeProblem(): Problem {
  const [n, m] = drawTwo("mistake");
  const [o, t] = digitsOf(n);
  const P0 = o * m;
  const c = Math.floor(P0 / 10);
  const cW = c === 1 ? "ten" : "tens";
  // Round 1, C1-01: the claim is right half the time.
  const right = Math.random() < 0.5;
  const forgot = wrongAnswers(n, m)[0];
  const claim = right ? n * m : forgot;
  // Round 1, E1-10: the checker in Unit 1 is always Ali.
  const who = CHECKER.u1;
  // Round 3, C3-02: an extra "6 ones × 4." frame, so the Yes/No replay ends before the next box's answer.
  const { frames, at } = blocksFrames(n, m, { askOnes: true });
  // Round 2, M2 (C2-02): a right claim and a wrong claim have the same number of steps (4), so the
  // step meter can't tell Yes from No. Both: Yes / No, the ones, the carry. Then a wrong claim asks
  // n × m; a right claim asks the tens (× m, before the carry), which the claim doesn't print
  // (C2-05: "tens × m + the carry" was the claim with its ones digit dropped).
  // M3 (C2-01): no explain or show-it says a number the next box asks.
  const steps: Step[] = [
    yesNo(`${who} says ${n} × ${m} = ${claim}. Is ${who} right?`, right, {
      hint: pv(`Check the ones first: ${onesW(o)} × ${m}. Is there a carry? Did ${who} add it?`),
      explain: right ? `Yes! ${n} × ${m} = ${claim}.` : `Right! ${who} forgot to add the carry.`,
      showMe: pv(`Check the ones: ${onesW(o)} × ${m}. That makes a carry. ${right ? `${who} added it.` : `${who} did not add it.`}`),
    }),
    num(pv(`Multiply the ones: ${onesW(o)} × ${m} = ☐ ones`), P0, {
      hint: `Use the times fact ${o} × ${m}.`,
      explain: pv(`${onesW(o)} × ${m} = ${onesW(P0)}.`),
      tone: "b",
      diagnose: (v) => (v === o + m ? "Multiply. Do not add." : null),
    }),
    num(pv(`${onesW(P0)}. Carry ☐ ${cW}`), c, {
      hint: pv(`10 ones make 1 ten. How many tens can you make from ${onesW(P0)}?`),
      explain: pv(`${onesW(P0)} = ${tensW(c)} + ${onesW(P0 % 10)}. Carry ${tensW(c)}.`),
      tone: "a",
      // Round 2, E2-31 / E2-26: "what is left in the ones"; "Carry only the ten" when it is 1.
      diagnose: (v) => (v === P0 % 10 && v !== c ? "That is what is left in the ones. How many tens?" : v === P0 ? `Rewrite it as tens and ones. Carry only the ${cW}.` : null),
    }),
    right
      ? num(pv(`Multiply the tens: ${tensW(t)} × ${m} = ☐ tens`), t * m, {
          hint: `Use the times fact ${t} × ${m}.`,
          explain: pv(`${tensW(t)} × ${m} = ${tensW(t * m)}. Add the carry: ${tensW(t * m + c)}. ${who} is right.`),
          tone: "a",
          diagnose: (v) => (v === t * m + c ? "Just multiply here. The carry comes next." : v === t + m ? "Multiply. Do not add." : null),
        })
      : num(`So ${n} × ${m} = ☐`, n * m, {
          hint: pv(`Multiply the tens: ${tensW(t)} × ${m}. Add the carry. Then combine with the ones.`),
          explain: `${n} × ${m} = ${n * m}.`,
          diagnose: (v) => (v === forgot ? `That is ${who}'s answer. Add the carry.` : null),
        }),
  ];
  const plan: PicPlan[] = [
    { ask: at.start, from: at.onesAsk!, to: at.onesAsk!, ring: idStarts("o"), playOnMiss: true },
    { ask: at.start, from: at.ones, to: at.ones, ring: idStarts("o") },
    { ask: at.ones, from: at.rewrite, to: at.rewrite, ring: idStarts("o") },
    right ? { ask: at.rewrite, from: at.tens, to: at.tens, ring: idStarts("t") } : { ask: at.rewrite, from: at.tens, to: at.combine, ring: idStarts("t", "cv") },
  ];
  hold(steps, frames, plan);
  return {
    title: "Is it right?",
    bucket: "mistake",
    // Round 1, E1-11: no "found" (a lost thing).
    story: `${who} worked out ${n} × ${m}.`,
    steps,
    visual: planVisual(frames, plan, { label: `${m} rows of ${n}` }),
    wrapUp: `${n} × ${m} = ${n * m}.`,
  };
}

export const breakApartTwoDigit: Unit = {
  id: UNIT_ID,
  title: "Break Apart Tens and Ones",
  goal: "Multiply a 2-digit number by a 1-digit number. Break it into tens and ones.",
  standard: "3.NBT.3, 4.NBT.5",
  keyIdea: (
    <>
      <p>{pv("Break the number into tens and ones. Multiply the ones, then the tens.")}</p>
      <p>{pv("10 ones make 1 ten. Carry it to the tens. Then combine the tens and ones.")}</p>
    </>
  ),
  preview: () => <Still frames={exBlocks.frames} k={exBlocks.at.rewrite} label="Rows of tens and ones" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Written steps", make: (b) => linesProblem((b as TwoKind) ?? pick(LINE_BUCKETS)), buckets: [...LINE_BUCKETS], bucketNames: { noCarry: "No carrying", carry: "Carry", over100: "Answer over 100" } },
    { label: "The box", make: () => { const [n, m] = drawTwo("box"); return boxProblem(n, m, "box"); }, buckets: ["box"] },
    { label: "Is it right?", make: () => mistakeProblem(), buckets: ["mistake"] },
  ],
  requiredBuckets: [...U1_BUCKETS],
  test: breakApartTwoDigitTest,
};

