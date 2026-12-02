import type { ReactNode } from "react";
import { countStepMs } from "../../../shared/anim/countPace";
import { Equation, TONE, ensureStyle } from "../../../shared/anim/Equation";
import { TenBadge } from "../../../shared/anim/Frames";
import { list, nums, useSteps } from "../../../shared/anim/timing";
import { StepSay } from "../../../shared/anim/voice";
import { palette } from "../../../shared/lib/palette";
import { TenFrame } from "./TenFrame";

/*
 * MK2 Teen Numbers: Explore moving picture (Mr. Lee 2026-12-01, "Step 3" of
 * the Explore animation plan, _planning/reviews/AllLabs_ExploreAnimations/).
 * One example of an ExploreCarousel (shared/anim): it takes `playing` /
 * `keepEnd` / `onFinished` and moves before → action → after about one item
 * a second (the read-aloud pace).
 *
 * Built on the unit's own two ten-frames (Mr. Lee 2026-12-01, anim review
 * C1-01: the same picture as the unit's Check, Practice and Test; no sticks
 * in MK2, MG1 introduces them), the ten in the first color, the ones in the
 * second:
 *   1. "Let's make 17. Count the ones." Dots fill the first frame, 1 … 10.
 *   2. "10!" pops: "10 ones fill the frame. That is one ten."
 *   3. The ones fill the second frame, counted on: "Start at 10. Count on:
 *      11, 12 … 17."
 *   4. The digits: "1" in the ten's color, then "7" in the ones' color:
 *      "One ten and 7 ones."
 *   5. "10 + 7 = 17".
 */

export interface PlayerProps {
  playing: boolean;
  keepEnd: boolean;
  onFinished: () => void;
}

const A = ({ children }: { children: ReactNode }) => <span style={{ color: TONE.a }}>{children}</span>;
const B = ({ children }: { children: ReactNode }) => <span style={{ color: TONE.b }}>{children}</span>;

/** A teen number built on two ten-frames: 10 ones fill the first (one ten), then the ones, counted on. */
/** The step where the first frame is full ("That is one ten."): a Look-here play starts here (C1-10). */
export const TEEN_FULL_STEP = 10;

export function TeenBuildPlayer({ ones, playing, keepEnd, onFinished, startAt }: PlayerProps & { ones: number; startAt?: number }) {
  ensureStyle();
  const n = 10 + ones;
  const onesWord = ones === 1 ? "one" : "ones";
  // Steps: 0–9 count the first frame · 10 one ten · 11…10+ones count on · digits · equation.
  const TEN = TEEN_FULL_STEP;
  const DIGITS = 11 + ones;
  const EQ = DIGITS + 1;
  const count = EQ + 1;
  const wait = (k: number) => (k === TEN ? countStepMs() * 2.4 : k >= DIGITS ? countStepMs() * 2.4 : countStepMs());
  const i = useSteps({ count, waitOf: wait, playing, onFinished, keepEnd, reduceJump: true, startAt });

  const counting = i >= 0 && i < TEN;
  const tenFilled = i < 0 ? 0 : counting ? i + 1 : 10;
  const onesNow = i <= TEN ? 0 : Math.min(ones, i - TEN);
  const onCount = i > TEN && i < DIGITS;

  let say: ReactNode;
  // A Look-here play (startAt) skips the count, so it doesn't promise one (MK2 anim review C3-04).
  if (i < 0) say = startAt !== undefined ? <>Let's make {n}.</> : <>Let's make {n}. Count the ones.</>;
  // The first frame's dots are the ten's color, so their count is too (MK2 anim C2-07).
  else if (counting) say = <A>{`${i + 1}`}</A>;
  else if (i === TEN)
    say = (
      <>
        10 ones fill every box. That is <A>one ten</A>.
      </>
    );
  else if (onCount)
    // Shown as a growing list; the kit speaks "Start at 10. Count on. 11." then each new number (E1-03).
    say = (
      <>
        Start at <A>10</A>. Count on: <B>{list(nums(10, onesNow))}</B>
      </>
    );
  else if (i === DIGITS)
    // The big number is drawn now, so the caption doesn't say it again (E1-09).
    say = (
      <>
        <A>One ten</A> and{" "}
        <B>
          {ones} {onesWord}
        </B>
        .
      </>
    );
  else
    say = (
      <>
        <A>10</A> + <B>{ones}</B> = {n}.
      </>
    );

  return (
    <div data-tts-skip>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 14, flexWrap: "wrap", paddingTop: 18 }}>
        {/* The ten: numbered 1 … 10 as it fills; "10!" pops when it is full. */}
        <div style={{ flex: "1 1 200px", maxWidth: 238, position: "relative" }}>
          {i >= TEN && <TenBadge tone="a" />}
          <TenFrame filled={tenFilled} tone="a" numberCount={counting ? tenFilled : i >= TEN ? 10 : 0} popLast={counting} />
        </div>
        {/* The ones: counted on from 10 (11, 12 …). */}
        <div style={{ flex: "1 1 200px", maxWidth: 238 }}>
          <TenFrame filled={onesNow} tone="b" numberCount={onesNow} numberBase={10} popLast={onCount} />
        </div>
      </div>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
      <div style={{ minHeight: 120, display: "flex", flexDirection: "column", gap: 8 }}>
        {i >= DIGITS && (
          // The ten is written first: "1" in the ten's color, then the ones.
          <div className="atf-pop" role="img" aria-label={`${n}: one ten, ${ones} ${onesWord}`} style={{ display: "flex", alignItems: "baseline", gap: 2, fontSize: 64, fontWeight: 900, lineHeight: 1 }}>
            <span style={{ color: TONE.a }}>1</span>
            <span style={{ color: TONE.b }}>{ones}</span>
            <span style={{ fontSize: 22, fontWeight: 700, color: palette.muted, marginLeft: 12 }}>
              <A>one ten</A>,{" "}
              <B>
                {ones} {onesWord}
              </B>
            </span>
          </div>
        )}
        {i >= EQ && <Equation terms={[{ n: 10, tone: "a" }, "+", { n: ones, tone: "b" }, "=", { n, tone: "c", found: true }]} />}
      </div>
    </div>
  );
}
