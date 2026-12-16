import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, Still } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck } from "../../../shared/components/KCheck";
import { pv, tensW } from "../../../shared/components/placeWords";
import type { BoardCellFn } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { matFrames, stackFrames } from "../diagrams/mbScenes";
import { BoxCheck, StackCheck, compareStackProblem, stackProblem } from "../checks";
import { CompareWays, StackBoard, YN, checkPic, type Way } from "../mbKit";
import { drawStack, faded, work, STAGE_A, STAGE_B, type StackKind } from "../mbLogic";
import { stackItTest } from "./StackItTest";

// ============================================================================
// Unit 3: Stack It (the column way). Built 2026-12-11 from the approved plan.
// Stage A (carry written) then Stage B (no carry written; opens when every
// Stage A kind is done; the shell locks it). All 7 kinds are required, so
// stars 4 and 5 need Stage B. Watch numbers 35 × 4, 345 × 6, 2316 × 4.
// ============================================================================

export const UNIT_ID = "stackIt";

export const LOOK = {
  parts: { target: "u3-parts", label: "Explore: Stack the parts", say: "Look here. Multiply each part. Then add." },
  short: { target: "u3-short", label: "Explore: The short way", say: "Look here. Multiply the ones first. Write one digit. Carry the rest." },
  circle: { target: "u3-circle", label: "Explore: The short way", say: "Look here. The small number is the tens we carried." },
  two: { target: "u3-two", label: "Explore: 345 × 6", say: "Look here. Add the carry after you multiply." },
  four: { target: "u3-four", label: "Explore: 2316 × 4", say: "Look here. Keep going, one place at a time." },
};

const exParts = stackFrames(35, 4, { parts: true });
const exShort = stackFrames(35, 4, { circle: true });
const exTwo = stackFrames(345, 6);
const exFour = stackFrames(2316, 4);

/** The stack someone wrote for 406 × 5 = 2000 (forgot the carried 3). */
function WrongStack() {
  const shown: Record<string, number> = { a0: 0, a1: 0, a2: 0, a3: 2 };
  const cell: BoardCellFn = (id) => (id in shown ? <span className="board-cell filled">{shown[id]}</span> : null);
  return (
    <div className="board-wrap" role="img" aria-label="406 times 5 stacked, with 2000 written as the answer">
      <StackBoard n={406} m={5} cell={cell} carry="none" />
    </div>
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (plan): 46 × 3 and 287 × 4 with the carry written,
// "Is 406 × 5 = 2000 right?", 1527 × 4 with no carry boxes.
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const z = matFrames(406, 5);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => <StackCheck q={1} n={46} m={3} carry="cells" prompt="Stack it. 46 × 3. Write the carry on top." look={LOOK.short} onComplete={done} />,
        (done) => <StackCheck q={2} n={287} m={4} carry="cells" prompt="Stack it. 287 × 4. Write each carry on top." look={LOOK.two} onComplete={done} />,
        (done) => (
          <PickCheck
            n={3}
            prompt="Is 406 × 5 = 2000 right?"
            picture={<WrongStack />}
            // Round 1, C1-04: the replay stops at the carry chip ("+3" under the ones); the tens are still empty (the next box asks them).
            showPicture={<Still frames={z.frames} k={z.at.rewrite[0]} label="406 × 5 on a place mat" />}
            options={YN}
            answer="no"
            why={{ yes: pv("Look at the ones: 6 × 5 = 30. Write 0. Carry the 3. Look at the tens. Is the 3 there?") }}
            showText={pv("Watch: 6 × 5 = 30. Write 0. Carry the 3. The answer left out the 3 we carried.")}
            praise="Right! The answer left out the 3 we carried."
            look={LOOK.two}
            then={[
              {
                prompt: pv("0 tens × 5 + the 3 we carried = ☐ tens"),
                answer: 3,
                tone: "a",
                picture: checkPic(z.frames, { ask: z.at.rewrite[0], from: z.at.mult[1], to: z.at.add[1], ring: idStarts("ch1", "md1") }),
                nudge: pv("0 tens × 5 is 0 tens. Then add the carry."),
                why: { 0: "Add the carry too.", 8: "0 × 5 is 0, not 5." },
                // Round 2, E2-36: each number keeps its place word.
                showText: pv("Watch: 0 tens × 5 = 0 tens. 0 tens + 3 tens = 3 tens."),
                praise: pv("Yes! 3 tens."),
                look: LOOK.two,
              },
              {
                prompt: "So 406 × 5 = ☐",
                answer: 2030,
                tone: "c",
                picture: checkPic(z.frames, { ask: z.at.add[1], from: z.at.combine, to: z.at.combine, ring: idStarts("mv") }),
                nudge: pv("4 hundreds × 5 = 20 hundreds. Then 3 tens and 0 ones."),
                why: { 2000: "That leaves out the 3 tens.", 230: "20 hundreds is 2000." },
                showText: pv("Watch: 20 hundreds + 3 tens + 0 ones = 2000 + 30 + 0 = 2030."),
                praise: "Yes! 406 × 5 = 2030.",
                look: LOOK.two,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => <StackCheck q={4} n={1527} m={4} carry="none" prompt="Stack it. 1527 × 4. Do not write the carries. Keep them in your head." look={LOOK.four} onComplete={done} />,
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
      pairLabel="35 × 4: the parts, and the short way"
      examples={[
        { id: "parts", label: "Stack the parts", spot: LOOK.parts.target, lookFrom: exParts.at.place[0], frames: exParts.frames },
        {
          id: "short",
          label: "The short way",
          spot: LOOK.short.target,
          lookFrom: exShort.at.place[0],
          frames: exShort.frames,
          moreSpots: exShort.at.circle !== undefined ? [{ spot: LOOK.circle.target, lookFrom: exShort.at.circle }] : [],
        },
        { id: "two", label: "345 × 6: two carries", spot: LOOK.two.target, lookFrom: exTwo.at.place[1], frames: exTwo.frames },
        { id: "four", label: "2316 × 4: four digits", spot: LOOK.four.target, lookFrom: exFour.at.place[0], frames: exFour.frames },
      ]}
    />
  );
}

/**
 * The two ways of Compare ways (Unit 3): break apart with the box, then stack
 * it. `written`: the stack writes its carries (the Explore preview); in
 * Practice the stack keeps the carries in your head (it opens with Stage B).
 * Round 1, C1-10: every reason marked true is true for these numbers.
 */
export function u3Ways(n: number, m: number, written: boolean): [Way, Way] {
  const tens = n - (n % 10);
  const c = work(n, m)[0].carryOut;
  return [
    {
      name: "Break apart",
      phrase: "the break-apart way",
      reasons: [
        { text: "The box shows what each part is worth.", ok: true },
        { text: `I add 2 parts: ${tens * m} and ${(n % 10) * m}.`, ok: true },
        { text: "I never have to multiply.", ok: false },
      ],
    },
    {
      name: "Stack it",
      phrase: "the stack way",
      reasons: [
        { text: "I write fewer numbers.", ok: true },
        // Round 2, E2-37.
        written ? { text: `The small ${c} is the ${tensW(c)} I carried.`, ok: true } : { text: "I keep the carry in my head.", ok: true },
        { text: "I never have to carry.", ok: false },
      ],
    },
  ];
}

/** Compare ways (9A + note): 47 × 6 broken apart AND stacked, then pick a way and a true reason. A preview: Practice has it as a required type (round 1, A1). */
function Compare() {
  const [box, stack] = u3Ways(47, 6, true);
  return (
    <CompareWays
      title="Compare ways: 47 × 6. Do it both ways."
      ways={[
        { ...box, solve: (done) => <BoxCheck q={1} n={47} m={6} prompt="47 × 6 with the box. 47 = 40 + 7." onComplete={done} /> },
        { ...stack, solve: (done) => <StackCheck q={2} n={47} m={6} carry="cells" prompt="47 × 6, stacked. Write the carry on top." look={LOOK.short} onComplete={done} /> },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [open, setOpen] = useState<"check" | "compare" | null>(null);
  const tab = (id: "check" | "compare", label: string) => (
    <button type="button" className="btn ghost" style={open === id ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setOpen((v) => (v === id ? null : id))}>
      {label}
    </button>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      {!introActive && (
        <div className="control-row">
          {tab("check", "Check for Understanding")}
          {tab("compare", "Compare ways")}
        </div>
      )}
      {(introActive || open === "check") && <Check onComplete={onIntroDone} />}
      {!introActive && open === "compare" && <Compare />}
    </div>
  );
}

// ============================================================================
// PRACTICE: Stage A (carry written) and Stage B (keep the carries in your head).
// ============================================================================

/**
 * Round 1, A1: Compare ways is a required type too, and it opens with Stage B
 * (Mr. Lee: "count it in the Stage B group"). 8 buckets: Stage A alone gives
 * ceil(5 × 8 / 16) = 3 stars; stars 4 and 5 need the Stage B group, whose
 * stack keeps the carries in your head.
 */
export const U3_BUCKETS = [...STAGE_A, ...STAGE_B, "compare"];
/** The problem types that open only after Stage A (the shell locks them; see the lab shell). */
export const STAGE_B_TYPES = [1, 2];

export const stackIt: Unit = {
  id: UNIT_ID,
  title: "Stack It",
  goal: "Stack the numbers. Multiply the ones first. Carry to the next place.",
  standard: "3.NBT.3, 4.NBT.5",
  keyIdea: (
    <>
      <p>Stack the numbers. Multiply the ones first.</p>
      <p>Write one digit. Carry the rest to the next place, small and on top. Add it after you multiply that place.</p>
    </>
  ),
  preview: () => <Still frames={exShort.frames} k={exShort.at.place[1]} label="A stacked multiplication" />,
  Explore,
  requiresIntro: true,
  problems: [
    {
      label: "Carry written",
      make: (b) => {
        const bucket = (b as StackKind) ?? STAGE_A[Math.floor(Math.random() * STAGE_A.length)];
        const [n, m] = drawStack(bucket);
        // 5A: each fact on the side first, until 3 clean problems in a row.
        return stackProblem(n, m, bucket, { stage: "A", side: !faded(UNIT_ID, bucket) });
      },
      buckets: [...STAGE_A], bucketNames: { aTwoDigit: "Two-digit number", aThreeDigit: "Three-digit number", aZeroMiddle: "A 0 in the middle", aFourDigit: "Four-digit number" },
    },
    {
      label: "Carry in your head",
      make: (b) => {
        const bucket = (b as StackKind) ?? STAGE_B[Math.floor(Math.random() * STAGE_B.length)];
        const [n, m] = drawStack(bucket);
        return stackProblem(n, m, bucket, { stage: "B", side: false });
      },
      buckets: [...STAGE_B], bucketNames: { bTwoDigit: "Two-digit number", bThreeDigit: "Three-digit number", bFourDigit: "Four-digit number" },
    },
    {
      label: "Compare ways",
      make: () => {
        const [n, m] = drawStack("bTwoDigit");
        return compareStackProblem(n, m, u3Ways(n, m, false));
      },
      buckets: ["compare"],
    },
  ],
  requiredBuckets: [...U3_BUCKETS],
  test: stackItTest,
};
