import { type ReactNode } from "react";
import { useSteps } from "../../../shared/anim/timing";
import { StepSay } from "../../../shared/anim/voice";
import { Toned } from "../../../shared/components/colorWords";
import { beat, useTween, type PlayProps } from "../../../shared/anim/MeasurePlayers";
import { BalanceScale, tiltFor, type ScaleObject } from "./BalanceScale";

/*
 * MK3 Explore moving pictures (Mr. Lee 2026-12-02: the approved mockup,
 * _planning/reviews/AllLabs_ExploreAnimations/mockups/mk3-mk4/, built into the
 * lab). Each is one example of an ExploreCarousel (shared/anim, layout="pair"):
 * it takes `playing` / `keepEnd` / `onFinished` (and `startAt`) and moves
 * before → action → after about one item a second (the read-aloud pace).
 * Captions are spoken (StepSay); a count says only the newest number.
 *
 *   - ScaleDropPlayer (Unit 1): a thing and some blocks float over the pans,
 *     drop on, and the beam tips slowly: "The hammer goes down. The hammer is
 *     heavier." (or "The feather goes up. The feather is lighter.").
 *   - RodsPlayer (Unit 2): two rods start in different places (the shorter one
 *     sticks out further), slide together, the extra blocks are ringed and
 *     counted one at a time, then the longer rod is ringed: "This rod goes
 *     past. It is longer." A rod stays one unbroken row (no gap after 5): a
 *     gap would change its length.
 *   - ScaleAddPlayer (Unit 2): a flat scale; blocks are added to one side one
 *     at a time and the beam tips a little more each time.
 *   - SortPlayer (Unit 3): "Watch me sort." Each thing flies into its group,
 *     each group is counted, then which has more. Groups sit in rows of 5.
 */

// ---------------------------------------------------------------------------
// Unit 1: ScaleDropPlayer
// ---------------------------------------------------------------------------

/** A thing (left pan) and some blocks (right pan) drop on; the beam tips toward the heavy side. */
export function ScaleDropPlayer({ thing, blocks, heavy, playing, keepEnd, onFinished, startAt }: PlayProps & { thing: ScaleObject; blocks: number; heavy: boolean }) {
  // 0: both float over the pans.  1: "Put them on." (drop)  2: the beam tips.  3: the word.
  const i = useSteps({ count: 4, waitOf: (k) => (k === 0 ? beat(1.8) : k === 1 ? beat(1.6) : k === 2 ? beat(2) : beat(2.6)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const dropped = !before && i >= 1;
  const tipped = !before && i >= 2;
  const lift = useTween(dropped ? 0 : 56, 700);
  const tilt = useTween(tipped ? (heavy ? 12 : -12) : 0, 1100);
  const name = thing.name;
  const T = (t: ReactNode) => <Toned tone="c">{t}</Toned>;
  const say: ReactNode =
    before || i === 0 ? (
      <>
        A {T(name)} and some <Toned tone="b">blocks</Toned>.
      </>
    ) : i === 1 ? (
      "Put them on."
    ) : i === 2 ? (
      <>
        The {T(name)} goes {heavy ? "down" : "up"}.
      </>
    ) : (
      <>
        The {T(name)} is {heavy ? "heavier" : "lighter"}.
      </>
    );
  return (
    <div data-tts-skip>
      <div style={{ maxWidth: 320 }}>
        <BalanceScale left={0} right={blocks} leftObject={thing} leftLabel={name} rightLabel="blocks" tilt={tilt} lift={{ left: lift, right: lift }} point={i >= 3 ? "left" : undefined} />
      </div>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 2: ScaleAddPlayer
// ---------------------------------------------------------------------------

/** A flat scale; blocks are added to the orange side one at a time and it tips a little more each time. */
export function ScaleAddPlayer({ start, add, playing, keepEnd, onFinished, startAt }: PlayProps & { start: number; add: number }) {
  // 0: flat.  1..add: one more orange block.  add+1: "goes down"  add+2: "is heavier".
  const count = add + 3;
  const i = useSteps({ count, waitOf: (k) => (k === 0 ? beat(2.4) : k <= add ? beat(1.6) : k === add + 1 ? beat(1.8) : beat(2.6)), playing, onFinished, keepEnd, reduceJump: true, startAt });
  const before = i < 0;
  const added = before ? 0 : Math.min(add, Math.max(0, i));
  const right = start + added;
  const tilt = useTween(tiltFor(start - right), 900);
  const blue = (t: ReactNode) => <Toned tone="c">{t}</Toned>;
  const orange = (t: ReactNode) => <Toned tone="b">{t}</Toned>;
  const say: ReactNode =
    before || i === 0 ? (
      <>
        {blue(`${start} blue blocks`)}. {orange(`${start} orange blocks`)}. The scale is flat.
      </>
    ) : i <= add ? (
      i === 1 ? <>Add 1 {orange("orange block")}.</> : "Add 1 more."
    ) : i === add + 1 ? (
      // No side name at the end (MK3 anim C1-01): a Look-here must not voice a CFU choice.
      "This side goes down."
    ) : (
      "It is heavier."
    );
  return (
    <div data-tts-skip>
      <div style={{ maxWidth: 320 }}>
        <BalanceScale left={start} right={right} leftLabel="Blue" rightLabel="Orange" tilt={tilt} point={i >= add + 1 ? "right" : undefined} />
      </div>
      <StepSay style={{ marginTop: 6 }}>{say}</StepSay>
    </div>
  );
}


// RodsPlayer and SortPlayer moved to shared/anim/MeasurePlayers.tsx (2026-12-02, Step 8).
export { RodsPlayer, SortPlayer, type SortThing, type SortGroup, type PlayProps } from "../../../shared/anim/MeasurePlayers";
