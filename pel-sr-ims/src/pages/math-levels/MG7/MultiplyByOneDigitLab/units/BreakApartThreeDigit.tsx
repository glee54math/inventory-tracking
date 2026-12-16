import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { Still } from "../../../shared/anim/StepCheck";
import { CheckSequence } from "../../../shared/components/KCheck";
import { pv } from "../../../shared/components/placeWords";
import { pick } from "../../../shared/lib/math";
import type { Unit } from "../../../shared/units/types";
import { boxFrames, matFrames, partsOf } from "../diagrams/mbScenes";
import { BoxCheck, LinesMatCheck, boxProblem, compareLinesProblem, linesMatProblem } from "../checks";
import { CompareWays, type LineMeta, type Way } from "../mbKit";
import { drawThree, faded, type ThreeKind } from "../mbLogic";
import { breakApartThreeDigitTest } from "./BreakApartThreeDigitTest";

// ============================================================================
// Unit 2: Break Apart Bigger Numbers (3-digit × 1-digit). Built 2026-12-11
// from the approved plan. The written steps grow to hundreds (9 lines), the
// place mat follows them. Watch numbers 345 × 6 and 305 × 4 (never Check
// numbers). Compare ways: 126 × 4 with the box AND the written steps.
// ============================================================================

export const UNIT_ID = "breakApartThreeDigit";

export const LOOK = {
  ba: { target: "u2-ba", label: "Explore: 345 × 6", say: "Look here. Break 345 apart: hundreds, tens and ones." },
  ones: { target: "u2-ones", label: "Explore: 345 × 6", say: "Look here. Multiply the ones." },
  rewrite: { target: "u2-rewrite", label: "Explore: 345 × 6", say: "Look here. 10 ones make 1 ten. Carry the tens." },
  // Round 2 (E2 out-of-lane): the Rewrite-the-tens line has its own Look here.
  rewriteTens: { target: "u2-rewrite-tens", label: "Explore: 345 × 6", say: "Look here. 10 tens make 1 hundred. Carry the hundreds." },
  tens: { target: "u2-tens", label: "Explore: 345 × 6", say: "Look here. Multiply the tens, then add the carry." },
  hund: { target: "u2-hund", label: "Explore: 345 × 6", say: "Look here. Multiply the hundreds, then add the carry." },
  combine: { target: "u2-combine", label: "Explore: 345 × 6", say: "Look here. Combine the hundreds, tens and ones." },
  box: { target: "u2-box", label: "Explore: The box", say: "Look here. Multiply each part. Then add the parts." },
  // Round 2, C2-11: no product in the words (the Multiply line asks it).
  zero: { target: "u2-zero", label: "Explore: 305 × 4", say: "Look here. The tens part is empty: there are 0 tens." },
};

const exMat = matFrames(345, 6, { thousand: true });
const exBox = boxFrames(345, 6);
const exZero = boxFrames(305, 4);

const lookOf = (x: LineMeta) =>
  x.kind === "ba" ? LOOK.ba : x.kind === "combine" ? LOOK.combine : x.kind === "rewrite" ? (x.k === 0 ? LOOK.rewrite : LOOK.rewriteTens) : x.k === 0 ? LOOK.ones : x.k === 1 ? LOOK.tens : LOOK.hund;

// ============================================================================
// CHECK FOR UNDERSTANDING (plan): 213 × 3 (no carries), 362 × 5 (two carries),
// 407 × 6 (0 tens), 245 × 4 with the box.
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => <LinesMatCheck q={1} n={213} m={3} lookOf={lookOf} onComplete={done} />,
        (done) => <LinesMatCheck q={2} n={362} m={5} lookOf={lookOf} onComplete={done} />,
        // Round 1, C1-17: the 0-tens Multiply line points at the 0-tens Watch (305 × 4). Round 2, C2-11: the
        // Add-the-carry line points at "Multiply the tens, then add the carry".
        (done) => <LinesMatCheck q={3} n={407} m={6} lookOf={(x) => (x.k === 1 && x.kind === "mult" ? LOOK.zero : lookOf(x))} onComplete={done} />,
        (done) => <BoxCheck q={4} n={245} m={4} look={LOOK.box} onComplete={done} />,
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
      pairLabel="345 × 6: step by step, and the box"
      examples={[
        {
          id: "mat",
          label: "345 × 6, step by step",
          spot: LOOK.ba.target,
          lookFrom: exMat.at.ba,
          frames: exMat.frames,
          moreSpots: [
            { spot: LOOK.ones.target, lookFrom: exMat.at.mult[0] },
            { spot: LOOK.rewrite.target, lookFrom: exMat.at.rewrite[0] },
            { spot: LOOK.rewriteTens.target, lookFrom: exMat.at.rewrite[1] },
            { spot: LOOK.tens.target, lookFrom: exMat.at.mult[1] },
            { spot: LOOK.hund.target, lookFrom: exMat.at.mult[2] },
            { spot: LOOK.combine.target, lookFrom: exMat.at.combine },
          ],
        },
        { id: "box", label: "345 × 6 with the box", spot: LOOK.box.target, lookFrom: exBox.at.parts[0], frames: exBox.frames },
        { id: "zero", label: "305 × 4: 0 tens", spot: LOOK.zero.target, lookFrom: exZero.at.start, frames: exZero.frames },
      ]}
    />
  );
}

/** "400, 80 and 24". */
const andList = (xs: number[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}` : String(xs[0]));

/**
 * The two ways of Compare ways (Unit 2): the box, then the written steps.
 * Every reason marked true is true for these numbers (the draw always carries).
 */
export function u2Ways(n: number, m: number): [Way, Way] {
  const vals = partsOf(n)
    .filter((p) => p.d !== 0)
    .map((p) => p.v * m);
  return [
    {
      name: "The box",
      phrase: "the box way",
      reasons: [
        { text: "The box shows what each part is worth.", ok: true },
        // Round 1, E1-08: no "whole parts" (the voice says "hole").
        { text: `I add ${vals.length} parts: ${andList(vals)}.`, ok: true },
        { text: "I never have to multiply.", ok: false },
      ],
    },
    {
      name: "Written steps",
      phrase: "the written steps",
      reasons: [
        { text: "Each line tells me what to do next.", ok: true },
        { text: "I carry to the next place.", ok: true },
        { text: "I never have to carry.", ok: false },
      ],
    },
  ];
}

/** Compare ways (9A + note): 126 × 4 with the box AND with the written steps, then pick a way and a true reason. A preview: Practice has it as a required type (round 1, A1). */
function Compare() {
  const [box, lines] = u2Ways(126, 4);
  return (
    <CompareWays
      title="Compare ways: 126 × 4. Do it both ways."
      ways={[
        { ...box, solve: (done) => <BoxCheck q={1} n={126} m={4} prompt="126 × 4 with the box." look={LOOK.box} onComplete={done} /> },
        { ...lines, solve: (done) => <LinesMatCheck q={2} n={126} m={4} prompt="126 × 4 with the written steps." lookOf={lookOf} onComplete={done} /> },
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
// PRACTICE
// ============================================================================

// Round 1, A1 (Mr. Lee 2026-12-11): Compare ways is a required Practice type (6 buckets: the 5th star needs all 6).
export const U2_BUCKETS = ["noCarry3", "twoCarries", "over1000", "zeroTens", "box", "compare"] as const;
const LINE_BUCKETS = ["noCarry3", "twoCarries", "over1000", "zeroTens"] as const;

export const breakApartThreeDigit: Unit = {
  id: UNIT_ID,
  title: "Break Apart Bigger Numbers",
  goal: "Multiply a 3-digit number by a 1-digit number.",
  standard: "3.NBT.3, 4.NBT.5",
  keyIdea: (
    <>
      <p>{pv("Break the number into hundreds, tens and ones.")}</p>
      <p>{pv("Multiply the ones, then the tens, then the hundreds. Carry to the next place when you can. Then combine.")}</p>
    </>
  ),
  preview: () => <Still frames={exMat.frames} k={exMat.at.rewrite[1]} label="A place mat" />,
  Explore,
  requiresIntro: true,
  problems: [
    {
      label: "Written steps",
      make: (b) => {
        const bucket = (b as ThreeKind) ?? pick(LINE_BUCKETS);
        const [n, m] = drawThree(bucket);
        // Fading (11A): after 3 clean problems in a row, each Multiply + Add the carry is one line.
        return linesMatProblem(n, m, bucket, faded(UNIT_ID, bucket));
      },
      buckets: [...LINE_BUCKETS], bucketNames: { noCarry3: "No carrying", twoCarries: "Two carries", over1000: "Answer over 1000", zeroTens: "0 tens" },
    },
    {
      label: "The box",
      make: () => {
        const [n, m] = drawThree("box");
        return boxProblem(n, m, "box");
      },
      buckets: ["box"],
    },
    {
      label: "Compare ways",
      make: () => {
        const [n, m] = drawThree("compare");
        return compareLinesProblem(n, m, u2Ways(n, m));
      },
      buckets: ["compare"],
    },
  ],
  requiredBuckets: [...U2_BUCKETS],
  test: breakApartThreeDigitTest,
};
