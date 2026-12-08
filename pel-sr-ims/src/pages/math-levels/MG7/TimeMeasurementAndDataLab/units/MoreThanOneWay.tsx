import { useMemo, useRef, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck, type TypeStep } from "../../../shared/components/KCheck";
import { checkPic, planVisual, showMs, idStarts, Show, ShowMe, Still } from "../../../shared/anim/StepCheck";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { pick, shuffle } from "../../../shared/lib/math";
import { pointing, type CustomStep, type Problem, type RatioStep, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { A, B, C, hr12, tText } from "../diagrams/kit";
import { waysFrames, type WayKey } from "../diagrams/timeScenes";
import type { Built } from "../diagrams/kit";
import { YES_NO, hm, num, timeStep, yn } from "./common";
import { PAIR, WAY_NAME, anyBest, asNumbers, cueHint, cueLine, cueWay, drawFor, miaDraw, miaRight, miaWords, minutes, reasonsFor, wayFits, wayOf, type Way, type WayId } from "./waysLogic";
import { moreThanOneWayTest } from "./MoreThanOneWayTest";

// ============================================================================
// Unit 3 · More Than One Way (elapsed time, 3.MD.1). New 2026-12-07 from the
// approved mockup (_planning/reviews/MG7_TimeMeasurementAndDataLab/
// mockup-elapsed/; answers 1A 2A 3A 4A 6A, 5 → A, note on 7) and Mr. Lee's
// feedback the same day:
//   - Comparing ways: the student DOES both ways (typed steps, each on its own
//     time line, one moving at a time), then "Which way did you like?", then
//     "Why?" with reasons that are TRUE for the way picked (waysLogic.ts
//     reasonsFor). The reply names the fact and adds the "look at the minutes
//     first" cue gently. Nothing about liking a way is graded or earns a star.
//   - Mia's way: her claim is about her moves ("she added the two jumps"),
//     never a total, so the last step always needs work.
//   - Each quick way is drawn about equally often (decision 7 note).
// Blue = the times we know, orange = the jumps, violet = the answer.
// ============================================================================

const T = (h: number, m: number) => h * 60 + m;

const LOOK = {
  hour: { target: "u3-hour", label: "Watch: Get to the hour", say: "Look here. Get to the hour first." },
  hourRest: { target: "u3-hour-rest", label: "Watch: Get to the hour. Jump the rest.", say: "Look here. Then jump the rest." },
  past: { target: "u3-past", label: "Watch: Jump past, come back", say: "Look here. Jump 1 hour. The minutes stay the same." },
  pastBack: { target: "u3-past-back", label: "Watch: Jump past, come back", say: "Look here. Come back to the end time." },
  pastTotal: { target: "u3-past-total", label: "Watch: Jump past, come back", say: "Look here. Take away the back jump." },
  first: { target: "u3-first", label: "Watch: Jump 1 hour first", say: "Look here. Jump 1 hour first." },
  firstRest: { target: "u3-first-rest", label: "Watch: Jump 1 hour first", say: "Look here. Then jump the rest." },
  firstTotal: { target: "u3-first-total", label: "Watch: Jump 1 hour first", say: "Look here. Add the two jumps." },
  same: { target: "u3-same", label: "Watch: Same hour", say: "Look here. Both times are in the same hour." },
  samePast: { target: "u3-same-past", label: "Watch: Same hour, jump past", say: "Look here. Jump an easy number, like 30. Then come back." },
  samePastBack: { target: "u3-same-past-back", label: "Watch: Same hour, jump past", say: "Look here. Come back to the end time." },
  // Round 6 (C6-05): the "how many minutes" steps point at a spot about adding / taking away.
  hourTotal: { target: "u3-hour-total", label: "Watch: Get to the hour. Add the jumps.", say: "Look here. Add the two jumps." },
  samePastTotal: { target: "u3-same-past-total", label: "Watch: Same hour, jump past", say: "Look here. Take away the back jump." },
  // Round 6 (C6-09): Check q3 can be a "Tens, then ones" trip.
  sameTens: { target: "u3-same-tens", label: "Watch: Same hour", say: "Look here. Jump the tens first." },
  sameOnes: { target: "u3-same-ones", label: "Watch: Same hour", say: "Look here. Then jump the ones." },
  sameTotal: { target: "u3-same-total", label: "Watch: Same hour", say: "Look here. Add the two jumps." },
};

const lineRing = idStarts("j", "t");

// ============================================================================
// Explore: Watch (a pair of ways for one trip, then tabs) and "Compare ways".
// ============================================================================

const W_S = T(7, 41);
const W_E = T(8, 32);

/**
 * `onPairPlayed` (round 6, L6-02, lead's call): called once both sides of the
 * pair have played to the end, so the Compare box opens only after watching.
 */
function Watch({ onPairPlayed }: { onPairPlayed?: () => void }) {
  const ended = useRef(new Set<string>());
  const ex = useMemo(() => {
    // One cue wording on every screen (round 6, C6-04 / E6-07).
    const cuePair = "Look at the minutes first. 32 is a little less than 41.";
    return {
      a: waysFrames(wayOf("hour", W_S, W_E), { cue: cuePair }),
      b: waysFrames(wayOf("past", W_S, W_E), { cue: cuePair }),
      c: waysFrames(wayOf("hourFirst", T(8, 5), T(9, 55)), { cue: "Look at the minutes first. 55 is more than 5. Jump 1 hour first." }),
      d: waysFrames(wayOf("tensOnes", T(9, 23), T(9, 47)), { cue: "Look at the minutes first. Same hour: 23 to 47. Use only the minutes." }),
      e: waysFrames(wayOf("nicePast", T(9, 23), T(9, 51)), { cue: "Look at the minutes first. Same hour: 23 to 51. Jump 30, then come back a little." }),
      f: waysFrames(wayOf("past", T(2, 47), T(3, 40)), { kind: "end", cue: "53 minutes is a little less than 1 hour. Jump 1 hour. Then come back." }),
    };
  }, []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Two ways, one trip"
      onExampleEnd={(id) => {
        if (id !== "a" && id !== "b") return;
        ended.current.add(id);
        if (ended.current.has("a") && ended.current.has("b")) onPairPlayed?.();
      }}
      examples={[
        {
          id: "a",
          label: "Get to the hour",
          frames: ex.a.frames,
          spot: LOOK.hour.target,
          lookFrom: ex.a.at.j1,
          moreSpots: [
            { spot: LOOK.hourRest.target, lookFrom: ex.a.at.j2 },
            { spot: LOOK.hourTotal.target, lookFrom: ex.a.at.total },
          ],
        },
        {
          id: "b",
          label: "Jump past, come back",
          frames: ex.b.frames,
          spot: LOOK.past.target,
          lookFrom: ex.b.at.j1,
          moreSpots: [
            { spot: LOOK.pastBack.target, lookFrom: ex.b.at.j2 },
            { spot: LOOK.pastTotal.target, lookFrom: ex.b.at.total },
          ],
        },
        {
          id: "c",
          label: "Jump 1 hour first",
          frames: ex.c.frames,
          spot: LOOK.first.target,
          lookFrom: ex.c.at.j1,
          moreSpots: [
            { spot: LOOK.firstRest.target, lookFrom: ex.c.at.j2 },
            { spot: LOOK.firstTotal.target, lookFrom: ex.c.at.total },
          ],
        },
        {
          id: "d",
          label: "Same hour",
          frames: ex.d.frames,
          spot: LOOK.same.target,
          lookFrom: ex.d.at.cue,
          moreSpots: [
            { spot: LOOK.sameTens.target, lookFrom: ex.d.at.j1 },
            { spot: LOOK.sameOnes.target, lookFrom: ex.d.at.j2 },
            { spot: LOOK.sameTotal.target, lookFrom: ex.d.at.total },
          ],
        },
        {
          id: "e",
          label: "Same hour, jump past",
          frames: ex.e.frames,
          spot: LOOK.samePast.target,
          lookFrom: ex.e.at.j1,
          moreSpots: [
            { spot: LOOK.samePastBack.target, lookFrom: ex.e.at.j2 },
            { spot: LOOK.samePastTotal.target, lookFrom: ex.e.at.total },
          ],
        },
        { id: "f", label: "When does it end?", frames: ex.f.frames },
      ]}
    />
  );
}

/** The way's number sentence, e.g. "60 − 9" (after it is worked out). */
const sentenceOf = (w: Way) => `${w.a} ${w.back ? "−" : "+"} ${w.b}`;

/**
 * "Which way did you like for this one?" then "Why?" with only true reasons,
 * then the reply (the fact, and the cue said gently). No wrong answer, no star.
 * Used under the Watch pair and as the last Check item.
 */
function LikeWays({ ways, best, onDone, title, narrow }: { ways: [Way, Way]; best: WayId; onDone?: () => void; title?: ReactNode; narrow?: boolean }) {
  const [liked, setLiked] = useState<WayId | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  const w = liked ? ways.find((x) => x.id === liked)! : null;
  const reasons = w ? reasonsFor(w) : [];
  const chosen = reasons.find((r) => r.id === reason);
  const { s, e, total } = ways[0];
  return (
    // `narrow` (round 6, L6-02): under the Watch the box stays left of the bottom-right read-aloud bar at 820 px.
    <ReadAloud className="align-stack-wrap" style={{ display: "flex", flexDirection: "column", gap: 8, ...(narrow ? { maxWidth: 380 } : {}) }}>
      {title}
      <p style={{ margin: 0, fontWeight: 700 }}>
        Both ways give <C>{total} minutes</C>. Which way did you like for this one?
      </p>
      <div className="choices" role="group">
        {ways.map((x) => (
          <button key={x.id} type="button" className={`choice${liked === x.id ? " pressed" : ""}`} onClick={() => (setLiked(x.id), setReason(null))}>
            {WAY_NAME[x.id]}: {sentenceOf(x)}
          </button>
        ))}
      </div>
      {w && (
        <>
          <p style={{ margin: 0, fontWeight: 700 }}>Why did you like it here?</p>
          <div className="choices" role="group" style={{ flexDirection: "column", alignItems: "stretch" }}>
            {reasons.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`choice${reason === r.id ? " pressed" : ""}`}
                onClick={() => {
                  setReason(r.id);
                  onDone?.();
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
        </>
      )}
      {w && chosen && (
        <ReadAloud as="p" className="feedback good" role="alert">
          {chosen.reply} {cueLine(w.id, best, s, e, chosen.id === "same")}
        </ReadAloud>
      )}
    </ReadAloud>
  );
}

/** The "Which way did you like?" part's height before a way is picked (C7-04 / C8-02; measured; it is at most 380 px wide, so it is the same at any iPad width). */
const LIKE_H = 196;
/** The Watch's tallest height (C8-01: the pair with every step listed; measured at 820 px). */
const WATCH_H = 928;

/** Under the Watch pair: the same trip both ways (7:41 to 8:32). */
const COMPARE_TITLE = "Compare ways: 7:41 to 8:32";

/** The two finished pictures of the Watch pair (C8-02). */
function ComparePics() {
  const pics = useMemo(() => [waysFrames(wayOf("hour", W_S, W_E)), waysFrames(wayOf("past", W_S, W_E))], []);
  return (
    <div className="tmd-ways-pair">
      <WayPanel title={WAY_NAME.hour} pic={<Still frames={pics[0].frames} k={pics[0].at.total} label="Get to the hour, done" />} />
      <WayPanel title={WAY_NAME.past} pic={<Still frames={pics[1].frames} k={pics[1].at.total} label="Jump past, come back, done" />} />
    </div>
  );
}

function CompareWays() {
  const ways = useMemo(() => [wayOf("hour", W_S, W_E), wayOf("past", W_S, W_E)] as [Way, Way], []);
  // C8-02 (lead's call): the two finished pictures sit inside the box (as in Check item 2), because the
  // carousel has moved on to another trip by the time the box opens.
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 800 }}>
        {COMPARE_TITLE}
      </ReadAloud>
      <ComparePics />
      <LikeWays ways={ways} best="past" narrow />
    </div>
  );
}

/**
 * The space the Compare box will take (C7-04, C8-02): the same title and pictures, unseen (they scale
 * with the page width, so the height always matches), plus the "Which way?" part's measured height.
 * The quiet "Watch both ways to compare." note covers it. Nothing here is in a read-aloud block.
 */
function CompareWait() {
  return (
    <div style={{ position: "relative" }}>
      <div aria-hidden="true" data-tts-skip style={{ visibility: "hidden", display: "flex", flexDirection: "column", gap: 8 }}>
        <p style={{ margin: 0, fontWeight: 800 }}>{COMPARE_TITLE}</p>
        <ComparePics />
        <div style={{ height: LIKE_H }} />
      </div>
      <div className="tmd-compare-wait" style={{ position: "absolute", inset: 0 }}>
        <p className="small" style={{ margin: 0, fontWeight: 700 }}>
          Watch both ways to compare.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// CHECK: 5 items (question 1 done both ways, then which you liked and why).
// 14 of 16 graded answers typed; the like / why picks have no wrong answer.
// Round 6: way 1's total stays hidden while way 2's total is asked (L6-01);
// the Yes / No show-its end before the follow-up's number (C6-01); q3 is a
// "jump past" or a "Tens, then ones" trip on each visit (C6-09); Mia's words
// never say "came back" (C6-03).
// ============================================================================

/** Check q3: Lena paints, same hour. Either "jump an easy 30 past, come back" or "tens, then ones". */
function q3Steps(tens: boolean, f: Built<WayKey>, lbl: (s: string) => { label: string }): TypeStep[] {
  if (tens)
    return [
      {
        prompt: (
          <>
            Jump the tens first: 20 minutes from <A>4:16</A>. What time is it?
          </>
        ),
        answer: "4:36",
        time: true,
        picture: checkPic(f.frames, { ask: f.at.same, from: f.at.same, to: f.at.j1, ring: lineRing }, lbl("The time line")),
        nudge: "Add 20 to the minutes: 16 + 20.",
        why: { "4:39": "4:39 is the end time. Jump 20 from 4:16.", "5:16": "That is 1 hour. Jump 20 minutes." },
        showText: "16 + 20 = 36. It is 4:36.",
        praise: (
          <>
            Yes! <A>4:36</A>.
          </>
        ),
        look: LOOK.sameTens,
      },
      {
        prompt: (
          <>
            Now jump from 4:36 to <A>4:39</A>. How many <B>minutes</B>?
          </>
        ),
        answer: 3,
        tone: "b",
        picture: checkPic(f.frames, { ask: f.at.j1, from: f.at.j1, to: f.at.j2, ring: lineRing }, lbl("The time line")),
        nudge: "36 + ☐ = 39.",
        why: { 39: "39 is in 4:39, the end time. Jump from 4:36.", 20: "20 is the first jump. Now jump from 4:36 to 4:39." },
        showText: "36 to 39: 3 minutes.",
        praise: (
          <>
            Yes! <B>3 minutes</B>.
          </>
        ),
        look: LOOK.sameOnes,
      },
      {
        prompt: (
          <>
            How many <C>minutes</C> does Lena paint?
          </>
        ),
        answer: 23,
        tone: "c",
        picture: checkPic(f.frames, { ask: f.at.j2, from: f.at.j2, to: f.at.total, ring: lineRing }, lbl("The time line")),
        nudge: "Add the two jumps: 20 + 3.",
        why: { 3: "That is one jump. Add the 20 too.", 20: "That is one jump. Add the 3 too.", 39: "39 is in 4:39, the end time. It is not how long." },
        showText: "20 + 3 = 23 minutes.",
        praise: (
          <>
            Yes! <C>23 minutes</C>.
          </>
        ),
        look: LOOK.sameTotal,
      },
    ];
  return [
    {
      prompt: (
        <>
          30 ends in 0. It is an easy number. Jump 30 from <A>4:16</A>. What time is it?
        </>
      ),
      answer: "4:46",
      time: true,
      picture: checkPic(f.frames, { ask: f.at.same, from: f.at.same, to: f.at.j1, ring: lineRing }, lbl("The time line")),
      nudge: "Add 30 to the minutes: 16 + 30.",
      why: { "4:44": "4:44 is the end time. Jump 30 from 4:16.", "5:16": "That is 1 hour. Jump 30 minutes." },
      showText: "16 + 30 = 46. It is 4:46.",
      praise: (
        <>
          Yes! <A>4:46</A>. That is past 4:44.
        </>
      ),
      look: LOOK.samePast,
    },
    {
      prompt: (
        <>
          4:46 is past 4:44. How many <B>minutes</B> back?
        </>
      ),
      answer: 2,
      tone: "b",
      picture: checkPic(f.frames, { ask: f.at.j1, from: f.at.j1, to: f.at.j2, ring: lineRing }, lbl("The time line")),
      nudge: "From 46 back to 44.",
      why: { 44: "44 is in 4:44, the end time. How far back from 46?", 90: "Come back from 46 to 44." },
      showText: "46 back to 44: 2 minutes.",
      praise: (
        <>
          Yes! Back <B>2 minutes</B>.
        </>
      ),
      look: LOOK.samePastBack,
    },
    {
      prompt: (
        <>
          How many <C>minutes</C> does Lena paint?
        </>
      ),
      answer: 28,
      tone: "c",
      picture: checkPic(f.frames, { ask: f.at.j2, from: f.at.j2, to: f.at.total, ring: lineRing }, lbl("The time line")),
      nudge: "Jump 30, then back 2: 30 − 2.",
      why: { 32: "That adds the back jump. Take it away: 30 − 2.", 72: "4:44 is before 5:00. Use only the minutes.", 30: "That is the jump of 30. Now take away the 2.", 2: "That is the back jump. Take it away from 30." },
      showText: "30 − 2 = 28 minutes.",
      praise: (
        <>
          Yes! <C>28 minutes</C>.
        </>
      ),
      look: LOOK.samePastTotal,
    },
  ];
}

function MoreWaysCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => {
    const s = T(4, 38);
    const e = T(5, 30);
    const p = wayOf("past", s, e);
    const h = wayOf("hour", s, e);
    return { p, h, fp: waysFrames(p), fh: waysFrames(h) };
  }, []);
  const q2 = useMemo(() => waysFrames(wayOf("hourFirst", T(6, 12), T(7, 48))), []);
  // C6-09: a "Tens, then ones" trip (4:16 → 4:39) on about half the visits, else "jump past" (4:16 → 4:44).
  const q3 = useMemo(() => {
    const tens = Math.random() < 0.5;
    const e = tens ? T(4, 39) : T(4, 44);
    return { tens, e, f: waysFrames(wayOf(tens ? "tensOnes" : "nicePast", T(4, 16), e), { decide: "same" }) };
  }, []);
  const q4 = useMemo(() => waysFrames(wayOf("past", T(5, 46), T(6, 35)), { decide: "dir" }), []);
  const fp = q1.fp;
  const fh = q1.fh;
  const lbl = (s: string) => ({ label: s });
  const q3End = tText(q3.e);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                Omar reads from <A>4:38</A> to <A>5:30</A>. Find how long, two ways.{" "}
                <br />
                Way 1: Jump past, come back. Jump 1 hour from <A>4:38</A>. What time is it?
              </>
            }
            answer="5:38"
            time
            picture={checkPic(fp.frames, { ask: fp.at.ask, from: fp.at.ask, to: fp.at.j1, ring: lineRing }, lbl("A time line from 4:38 to 5:30"))}
            nudge="1 hour later, the minutes stay the same."
            why={{ "5:30": "5:30 is the end time. Jump 1 hour from 4:38.", "6:38": "That is 2 hours. Jump 1 hour.", "4:98": "An hour is 60 minutes, not 100." }}
            showText="4:38 and 1 hour is 5:38."
            praise={
              <>
                Yes! 1 hour later it is <A>5:38</A>.
              </>
            }
            look={LOOK.past}
            then={[
              {
                prompt: (
                  <>
                    5:38 is past 5:30. How many <B>minutes</B> back to 5:30?
                  </>
                ),
                answer: 8,
                tone: "b",
                picture: checkPic(fp.frames, { ask: fp.at.j1, from: fp.at.j1, to: fp.at.j2, ring: lineRing }, lbl("The time line, way 1")),
                nudge: "From 38 back to 30.",
                why: { 68: "Come back from 38 to 30.", 30: "30 is in 5:30, the end time. How far back from 38?" },
                showText: "38 back to 30: 8 minutes.",
                praise: (
                  <>
                    Yes! Back <B>8 minutes</B>.
                  </>
                ),
                look: LOOK.pastBack,
              },
              {
                prompt: (
                  <>
                    How many <C>minutes</C> does Omar read?
                  </>
                ),
                answer: 52,
                tone: "c",
                picture: checkPic(fp.frames, { ask: fp.at.j2, from: fp.at.j2, to: fp.at.total, ring: lineRing }, lbl("The time line, way 1")),
                nudge: "1 hour, then back 8: 60 − 8.",
                why: { 68: "That adds the back jump. Take it away: 60 − 8.", 60: "That is the 1 hour jump. Now take away the 8.", 92: "An hour is 60 minutes, not 100.", 8: "That is the back jump. Take it away from 60." },
                showText: "60 − 8 = 52 minutes.",
                praise: (
                  <>
                    Yes! <C>52 minutes</C>.
                  </>
                ),
                look: LOOK.pastTotal,
                // L6-01 (lead's call): hidden ("✓") until way 2's total (step 5) is answered.
                hideDoneUntil: 5,
              },
              {
                prompt: (
                  <>
                    Way 2: Get to the hour. How many <B>minutes</B> from 4:38 to 5:00?
                  </>
                ),
                answer: 22,
                tone: "b",
                picture: checkPic(fh.frames, { ask: fh.at.ask, from: fh.at.ask, to: fh.at.j1, ring: lineRing }, lbl("A time line for way 2")),
                nudge: "An hour is 60 minutes. 38 + ☐ = 60.",
                why: { 62: "From 38 to 60, not to 100.", 38: "38 is where Omar starts. 38 + ☐ = 60." },
                showText: "38 + 22 = 60. 22 minutes to 5:00.",
                praise: (
                  <>
                    Yes! <B>22 minutes</B> to 5:00.
                  </>
                ),
                look: LOOK.hour,
              },
              {
                prompt: (
                  <>
                    Now jump from 5:00 to <A>5:30</A>. How many <B>minutes</B>?
                  </>
                ),
                answer: 30,
                tone: "b",
                picture: checkPic(fh.frames, { ask: fh.at.j1, from: fh.at.j1, to: fh.at.j2, ring: lineRing }, lbl("The time line, way 2")),
                nudge: "How many minutes past 5:00 is 5:30?",
                why: { 22: "22 is the first jump. Now jump from 5:00 to 5:30." },
                showText: "5:00 to 5:30: 30 minutes.",
                praise: (
                  <>
                    Yes! <B>30 minutes</B>.
                  </>
                ),
                look: LOOK.hourRest,
              },
              {
                prompt: (
                  <>
                    How many <C>minutes</C> is it this way?
                  </>
                ),
                answer: 52,
                tone: "c",
                picture: checkPic(fh.frames, { ask: fh.at.j2, from: fh.at.j2, to: fh.at.total, ring: lineRing }, lbl("The time line, way 2")),
                nudge: "Add the two jumps: 22 + 30.",
                why: { 92: "An hour is 60 minutes, not 100.", 30: "That is one jump. Add both.", 22: "That is one jump. Add both." },
                showText: "22 + 30 = 52 minutes.",
                praise: (
                  <>
                    Yes! <C>52 minutes</C>. Same answer both ways!
                  </>
                ),
                look: LOOK.hourTotal,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="tmd-ways-pair">
              <WayPanel title={`Way 1: ${WAY_NAME.past}`} pic={<Still frames={fp.frames} k={fp.at.total} label="Way 1, done" />} />
              <WayPanel title={`Way 2: ${WAY_NAME.hour}`} pic={<Still frames={fh.frames} k={fh.at.total} label="Way 2, done" />} />
            </div>
            <LikeWays ways={[q1.p, q1.h]} best="past" onDone={done} title={<p style={{ margin: 0, fontWeight: 800 }}>Omar: 4:38 to 5:30</p>} />
          </div>
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={
              <>
                A game is from <A>6:12</A> to <A>7:48</A>.{" "}
                <br />
                48 is more than 12. Jump 1 hour first. What time is it then?
              </>
            }
            answer="7:12"
            time
            picture={checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.j1, ring: lineRing }, lbl("A time line from 6:12 to 7:48"))}
            nudge="1 hour later, the minutes stay 12."
            why={{ "7:48": "7:48 is the end time. Jump 1 hour from 6:12.", "6:72": "An hour is 60 minutes. After 6:59 comes 7:00." }}
            showText="6:12 and 1 hour is 7:12."
            praise={
              <>
                Yes! <A>7:12</A>.
              </>
            }
            look={LOOK.first}
            then={[
              {
                prompt: (
                  <>
                    Now jump from 7:12 to <A>7:48</A>. How many <B>minutes</B>?
                  </>
                ),
                answer: 36,
                tone: "b",
                picture: checkPic(q2.frames, { ask: q2.at.j1, from: q2.at.j1, to: q2.at.j2, ring: lineRing }, lbl("The time line")),
                nudge: "12 + ☐ = 48.",
                why: { 48: "48 is in 7:48, the end time. Jump from 12 to 48.", 60: "Jump from 7:12, not to the hour." },
                showText: "12 + 36 = 48. 36 minutes.",
                praise: (
                  <>
                    Yes! <B>36 minutes</B>.
                  </>
                ),
                look: LOOK.firstRest,
              },
              {
                prompt: (
                  <>
                    How many <C>minutes</C> long is the game?
                  </>
                ),
                answer: 96,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.j2, from: q2.at.j2, to: q2.at.total, ring: lineRing }, lbl("The time line")),
                nudge: "1 hour is 60 minutes. Add the two jumps: 60 + 36.",
                why: { 136: "An hour is 60 minutes, not 100.", 36: "That is one jump. Add the 1 hour too.", 37: "1 hour is 60 minutes, not 1." },
                showText: "60 + 36 = 96 minutes.",
                praise: (
                  <>
                    Yes! <C>96 minutes</C>.
                  </>
                ),
                look: LOOK.firstTotal,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt={
              <>
                Lena paints from <A>4:16</A> to <A>{q3End}</A>. Are both times in the same hour?
              </>
            }
            picture={<Still frames={q3.f.frames} k={q3.f.at.ask} label={`A time line from 4:16 to ${q3End}`} />}
            // C6-01: the show-it (also played after a right tap) ends on "Both are after 4:00 and before 5:00", before any jump.
            showPicture={<Show frames={q3.f.frames} from={q3.f.at.ask} to={q3.f.at.same} />}
            options={YES_NO}
            answer="yes"
            why={{ no: `Look at the hour: 4:16 and ${q3End} are both after 4:00 and before 5:00.` }}
            showText={`4:16 and ${q3End} are both after 4:00 and before 5:00. No hour to get to.`}
            praise="Yes! Both are after 4:00 and before 5:00. No hour to get to."
            look={LOOK.same}
            then={q3Steps(q3.tens, q3.f, lbl)}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={
              <>
                A bus ride is from <A>5:46</A> to <A>6:35</A>. To find how long, Mia jumped 1 hour to 6:46, then to 6:35. She added her two jumps. Is Mia right?
              </>
            }
            picture={<Still frames={q4.frames} k={q4.at.ask} label="A time line from 5:46 to 6:35" />}
            // C6-01: the show-it ends on the "− ?" frame; the 11 shows only in the follow-up's own show-it.
            showPicture={<Show frames={q4.frames} from={q4.at.ask} to={q4.at.dir} />}
            options={YES_NO}
            answer="no"
            why={{ yes: "Look: 6:46 is past 6:35. Mia came back. Coming back takes away." }}
            showText="6:46 is past 6:35, so Mia came back. Coming back takes away, so she can't add the back jump."
            praise="Right! 6:46 is past 6:35, so she came back. She must take the back jump away."
            look={LOOK.pastTotal}
            then={[
              {
                prompt: (
                  <>
                    How many <B>minutes</B> did Mia come back?
                  </>
                ),
                answer: 11,
                tone: "b",
                picture: checkPic(q4.frames, { ask: q4.at.dir, from: q4.at.dir, to: q4.at.j2, ring: lineRing }, lbl("Mia's time line")),
                nudge: "From 46 back to 35.",
                why: { 35: "35 is in 6:35, the end time. How far back from 46?", 81: "Come back from 46 to 35." },
                showText: "46 back to 35: 11 minutes.",
                praise: (
                  <>
                    Yes! Back <B>11 minutes</B>.
                  </>
                ),
                look: LOOK.pastBack,
              },
              {
                prompt: (
                  <>
                    How many <C>minutes</C> is the bus ride?
                  </>
                ),
                answer: 49,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.j2, from: q4.at.j2, to: q4.at.total, ring: lineRing }, lbl("Mia's time line")),
                nudge: "1 hour, then back 11: 60 − 11.",
                why: { 71: "That adds the back jump. Take it away: 60 − 11.", 60: "That is the 1 hour jump. Now take away the 11.", 89: "An hour is 60 minutes, not 100.", 11: "That is the back jump. Take it away from 60." },
                showText: "60 − 11 = 49 minutes.",
                praise: (
                  <>
                    Yes! <C>49 minutes</C>.
                  </>
                ),
                look: LOOK.pastTotal,
              },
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
  // L6-02 (lead's call): the Compare box opens only after both sides of the pair have played.
  const [pairPlayed, setPairPlayed] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* C8-01 (lead's call): the Watch holds its tallest height (measured), so the Check below never slides while it plays. */}
      <div data-watch-hold style={{ minHeight: WATCH_H }}>
        <Watch onPairPlayed={() => setPairPlayed(true)} />
      </div>
      {/* C7-04 (lead's call): the box's space is held from the start, so the Check below never jumps down when it opens. */}
      {/* C8-02: the placeholder holds the same title and pictures (unseen), so it is the box's height at any width. */}
      <div data-compare-slot>{pairPlayed ? <CompareWays /> : <CompareWait />}</div>
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <MoreWaysCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const MORE_WAYS_BUCKETS = ["two-ways", "any-way", "mia", "end-past"] as const;
type Bucket = (typeof MORE_WAYS_BUCKETS)[number];

const NAMES = ["Lena", "Ben", "Omar", "Rosa", "Sam", "Kai", "Ava", "Noor"];
/** What they do: [today, to …]. */
const DOING: [string, string][] = [
  ["reads", "read"],
  ["plays soccer", "play soccer"],
  ["paints", "paint"],
  ["swims", "swim"],
  ["bakes bread", "bake bread"],
  ["builds a fort", "build a fort"],
];

const label = (s: number, e: number) => `A time line from ${tText(s)} to ${tText(e)}`;

/** One way's picture with its name over it. */
function WayPanel({ title, pic }: { title: string; pic: ReactNode }) {
  return (
    <div className="tmd-way-panel">
      <p className="small" style={{ margin: "0 0 2px", fontWeight: 800 }}>
        {title}
      </p>
      {pic}
    </div>
  );
}

/** A jump that lands on a time ("Jump 1 hour from 7:41. What time is it?"), typed hour : minutes. */
function landStep(t: number, base: { prompt: ReactNode; hint: ReactNode; showMe: ReactNode; showMeHoldMs: number; explain: ReactNode }, from: number, end: number): RatioStep {
  const [h, m] = hm(t);
  const [eh, em] = hm(end);
  const [fh, fm] = hm(from);
  return {
    ...timeStep(h, m, base),
    diagnose: (x, y) => {
      if (x === eh && y === em) return `${tText(end)} is the end time. Jump from ${tText(from)}.`;
      if (x === m && y === h && x !== y) return "The hour goes first. Then the minutes.";
      if (y === fm + (t - from) && y >= 60) return "An hour is 60 minutes. After 59 minutes, the hour goes up 1.";
      if (y === m && x === fh && h !== fh) return `You jumped past ${hr12(fh + 1)}:00. The hour is ${h} now.`;
      if (y === m && x !== h) return `The minutes are right. Check the hour: ${t - from === 60 ? "1 hour" : minutes(t - from)} after ${tText(from)}.`;
      if (x === h && y !== m) return "The hour is right. Check the minutes.";
      return null;
    },
  };
}

/**
 * The three typed steps of one way (the jump, the second jump, the minutes).
 * `hideUntil` (round 6, L6-01): way 1's minutes step stays "✓" (no number) until
 * the problem reaches that step index (after way 2's minutes are answered).
 */
function wayStepsFor(w: Way, f: Built<WayKey>, second: boolean, hideUntil?: number): Step[] {
  const sm = w.s % 60;
  const em = w.e % 60;
  const mm = w.mid % 60;
  const lead = second ? "Now the other way. " : "";
  const steps: Step[] = [];
  // Step 1: the first jump.
  if (w.id === "hour")
    steps.push(
      num(w.a, {
        prompt: (
          <>
            {lead}Jump from <A>{tText(w.s)}</A> to {tText(w.mid)}. How many <B>minutes</B>?
          </>
        ),
        hint: `An hour is 60 minutes. ${sm} + ☐ = 60.`,
        showMe: `${sm} + ${w.a} = 60. ${tText(w.s)} to ${tText(w.mid)}: ${w.a} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.j1),
        explain: `${w.a} minutes to ${tText(w.mid)}.`,
        tone: "b",
        diagnose: (v) => (v === sm ? `${sm} is where you start. ${sm} + ☐ = 60.` : v === 100 - sm ? `From ${sm} to 60, not to 100.` : v === w.total ? `That is the whole time. Jump only to ${tText(w.mid)}.` : null),
      })
    );
  else
    steps.push(
      landStep(
        w.mid,
        {
          prompt:
            w.a === 60 ? (
              <>
                {lead}Jump 1 hour from <A>{tText(w.s)}</A>. What time is it?
              </>
            ) : (
              <>
                {lead}Jump {w.a} minutes from <A>{tText(w.s)}</A>. What time is it?
              </>
            ),
          hint: w.a === 60 ? `1 hour later, the minutes stay ${sm}. The hour goes up 1.` : `Same hour. Add ${w.a} to the minutes: ${sm} + ${w.a}.`,
          showMe: w.a === 60 ? `${tText(w.s)} and 1 hour is ${tText(w.mid)}.` : `${sm} + ${w.a} = ${mm}. It is ${tText(w.mid)}.`,
          showMeHoldMs: showMs(f.frames, f.at.ask, f.at.j1),
          explain: `It is ${tText(w.mid)}.`,
        },
        w.s,
        w.e
      )
    );
  // Step 2: the second jump (on to the end, or back to it).
  steps.push(
    num(w.b, {
      prompt: w.back ? (
        <>
          {tText(w.mid)} is past <A>{tText(w.e)}</A>. How many <B>minutes</B> back?
        </>
      ) : (
        <>
          Now jump from {tText(w.mid)} to <A>{tText(w.e)}</A>. How many <B>minutes</B>?
        </>
      ),
      hint: w.back ? `From ${mm} back to ${em}.` : w.id === "hour" ? `How many minutes past ${tText(w.mid)} is ${tText(w.e)}?` : `${mm} + ☐ = ${em}.`,
      showMe: w.back ? `${mm} back to ${em}: ${minutes(w.b)}.` : `${tText(w.mid)} to ${tText(w.e)}: ${minutes(w.b)}.`,
      showMeHoldMs: showMs(f.frames, f.at.j1, f.at.j2),
      explain: w.back ? `Back ${minutes(w.b)}.` : `${minutes(w.b)}.`,
      tone: "b",
      diagnose: (v) =>
        w.back && v === em
          ? `${em} is in ${tText(w.e)}, the end time. How far back from ${mm}?`
          : w.back && v === mm + em
          ? `Come back from ${mm} to ${em}.`
          : !w.back && v === em && em !== w.b
          ? `${em} is in ${tText(w.e)}, the end time. Jump from ${tText(w.mid)}.`
          : v === w.a && w.a !== w.b
          ? w.back
            ? `${w.a} is the first jump. Now come back from ${tText(w.mid)} to ${tText(w.e)}.`
            : `${w.a} is the first jump. Now jump from ${tText(w.mid)} to ${tText(w.e)}.`
          : null,
    })
  );
  // Step 3: the minutes (words only before a miss; the hint shows the sum, decision 5 A).
  const op = w.back ? "−" : "+";
  const slip = asNumbers(w.s, w.e);
  steps.push(
    num(w.total, {
      prompt: second ? (
        <>
          How many <C>minutes</C> is it this way?
        </>
      ) : (
        <>
          How many <C>minutes</C> is it?
        </>
      ),
      hint: w.back ? `${w.a === 60 ? "1 hour" : `Jump ${w.a}`}, then back ${w.b}. Take the back jump away: ${w.a} − ${w.b}.` : `Add the two jumps: ${w.a} + ${w.b}.`,
      showMe: `${w.a} ${op} ${w.b} = ${w.total} minutes.`,
      showMeHoldMs: showMs(f.frames, f.at.j2, f.at.total),
      explain: second ? `${w.a} ${op} ${w.b} = ${w.total}. Same answer both ways!` : `${w.a} ${op} ${w.b} = ${w.total} minutes.`,
      tone: "c",
      diagnose: (v) =>
        v === slip && slip !== w.total
          ? "An hour is 60 minutes, not 100."
          : w.back && v === w.a + w.b
          ? `That adds the back jump. Take it away: ${w.a} − ${w.b}.`
          : v === w.a
          ? w.back
            ? `That is the first jump. Now take away the ${w.b}.`
            : `That is one jump. Add the ${w.b} too.`
          : v === w.b
          ? w.back
            ? `That is the back jump. Take it away from ${w.a}.`
            : `That is one jump. Add the ${w.a} too.`
          : null,
      ...(hideUntil !== undefined ? { hideDoneUntil: hideUntil } : {}),
    })
  );
  return steps;
}

/** The planned frames for a way's three typed steps (asked at, Show me from → to). */
const wayPlan = (f: Built<WayKey>) => [
  { ask: f.at.ask, from: f.at.ask, to: f.at.j1, ring: lineRing },
  { ask: f.at.j1, from: f.at.j1, to: f.at.j2, ring: lineRing },
  { ask: f.at.j2, from: f.at.j2, to: f.at.total, ring: lineRing },
];

/**
 * One side of the two-ways picture at step i (local to the side): still, ringed after a miss, Show me plays only this step.
 * `hideTotal` (round 6, L6-01): a finished way stops at its last jump (no number sentence) until way 2's total is answered.
 */
function sidePic(f: Built<WayKey>, local: number, help: VisualHelp | undefined, global: number, label: string, hideTotal = false): ReactNode {
  const plan = wayPlan(f);
  if (local < 0) return <Still frames={f.frames} k={f.at.ask} label={label} />;
  if (local >= plan.length) return <Still frames={f.frames} k={hideTotal ? f.at.j2 : f.at.total} label={label} />;
  const s = plan[local];
  if (help?.showMe && help.step === global) return <ShowMe key={`show-${global}`} frames={f.frames} from={s.from} to={s.to} />;
  return <Still frames={f.frames} k={s.ask} ring={pointing(help, global) ? s.ring : undefined} label={label} />;
}

/** Ungraded tap buttons for a custom step (no wrong answer, no hint button, no star effect). */
function TapPick({ options, onPick }: { options: { id: string; label: string }[]; onPick: (id: string) => void }) {
  const [on, setOn] = useState<string | null>(null);
  return (
    <div className="choices" role="group" style={options.length > 2 ? { flexDirection: "column", alignItems: "stretch" } : undefined}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          className={`choice${on === o.id ? " pressed" : ""}`}
          disabled={on !== null}
          onClick={() => {
            setOn(o.id);
            onPick(o.id);
          }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Two ways (Mr. Lee 2026-12-07): pick a way to start (ungraded), do it (3
 * typed steps), do the other way (3 typed steps), then "Which way did you
 * like?" and "Why?" (ungraded; reasons true for the way liked). Each way has
 * its own time line; only the one being worked moves.
 */
export function twoWaysProblem(bestIn?: WayId): Problem {
  const best = bestIn ?? anyBest();
  const other = PAIR[best];
  const { s, e } = drawFor(best, undefined, undefined, true);
  const ways: Record<string, Way> = { [best]: wayOf(best, s, e), [other]: wayOf(other, s, e) };
  const frames: Record<string, Built<WayKey>> = { [best]: waysFrames(ways[best]), [other]: waysFrames(ways[other]) };
  const order = shuffle([best, other]);
  const who = pick(NAMES);
  const [does] = pick(DOING);
  let first: WayId | null = null;
  let liked: WayId | null = null;
  let reason: string | null = null;
  const firstWay = () => first ?? order[0];
  const secondWay = () => (firstWay() === best ? other : best);
  const startStep: CustomStep = {
    kind: "custom",
    noHint: true,
    prompt: "Pick a way to start. You will do both ways.",
    hint: "Both ways work.",
    explain: "Both ways work.",
    get resultText() {
      return WAY_NAME[firstWay()];
    },
    render: (onDone) => (
      <TapPick
        options={order.map((id) => ({ id, label: WAY_NAME[id] }))}
        onPick={(id) => {
          first = id as WayId;
          onDone();
        }}
      />
    ),
  };
  const likeStep: CustomStep = {
    kind: "custom",
    noHint: true,
    prompt: `Both ways give the same answer. Which way did you like for this one?`,
    hint: "Both ways are right.",
    explain: "Both ways are right.",
    get resultText() {
      return liked ? `${WAY_NAME[liked]}: ${sentenceOf(ways[liked])}` : "";
    },
    render: (onDone) => (
      <TapPick
        options={order.map((id) => ({ id, label: `${WAY_NAME[id]}: ${sentenceOf(ways[id])}` }))}
        onPick={(id) => {
          liked = id as WayId;
          onDone();
        }}
      />
    ),
  };
  const whyStep: CustomStep = {
    kind: "custom",
    noHint: true,
    get prompt() {
      return "Why did you like it here?";
    },
    hint: "Any reason here is true.",
    get explain() {
      const w = ways[liked ?? best];
      const r = reasonsFor(w).find((x) => x.id === reason);
      return r ? `${r.reply} ${cueLine(w.id, best, s, e, r.id === "same")}` : "";
    },
    get resultText() {
      const r = reasonsFor(ways[liked ?? best]).find((x) => x.id === reason);
      return r?.label ?? "";
    },
    render: (onDone) => (
      <TapPick
        options={reasonsFor(ways[liked ?? best]).map((r) => ({ id: r.id, label: r.label }))}
        onPick={(id) => {
          reason = id;
          onDone();
        }}
      />
    ),
  };
  // Steps: 0 start, 1–3 way 1, 4–6 way 2, 7 like, 8 why. Way 1's total (step 3) stays hidden until step 7 (L6-01).
  const WAY2_DONE = 7;
  const plans: Record<string, Step[]> = {};
  for (const f of [best, other]) {
    const sec = f === best ? other : best;
    plans[f] = [startStep, ...wayStepsFor(ways[f], frames[f], false, WAY2_DONE), ...wayStepsFor(ways[sec], frames[sec], true), likeStep, whyStep];
  }
  return {
    title: "Two ways",
    bucket: "two-ways",
    story: (
      <>
        {who} {does} from <A>{tText(s)}</A> to <A>{tText(e)}</A>. Find how long, two ways. How many minutes is that?
      </>
    ),
    get steps() {
      return plans[firstWay()];
    },
    visual: (done: number, help?: VisualHelp) => {
      const i = help?.step ?? done;
      const f1 = firstWay();
      const f2 = secondWay();
      const left = sidePic(frames[f1], i - 1, help, i, label(s, e), i < WAY2_DONE);
      const right = sidePic(frames[f2], i - 4, help, i, label(s, e));
      return (
        <div className="tmd-ways-pair">
          <WayPanel title={`Way 1: ${WAY_NAME[f1]}`} pic={left} />
          <WayPanel title={`Way 2: ${WAY_NAME[f2]}`} pic={right} />
        </div>
      );
    },
    wrapUp: (
      <>
        Both ways: <C>{e - s} minutes</C>. Look at the minutes first to pick a quick way.
      </>
    ),
  };
}

/**
 * Any way: "How many minutes?" with one typed answer, any way the student
 * likes (as on the Test). Half the draws are words only (the Test has no
 * picture); the picture comes in as help after a miss and shows the cue's
 * way. Then "Which way did you use?" (ungraded) and the cue.
 */
export function anyWayProblem(bestIn?: WayId): Problem {
  const best = bestIn ?? anyBest();
  const { s, e } = drawFor(best);
  const cw = cueWay(s, e);
  const w = wayOf(cw, s, e);
  const f = waysFrames(w);
  const who = pick(NAMES);
  const [does] = pick(DOING);
  const op = w.back ? "−" : "+";
  const slip = asNumbers(s, e);
  const options = [best, PAIR[best]].filter((id, k, a) => a.indexOf(id) === k && wayFits(id, s, e));
  let used: string | null = null;
  const useStep: CustomStep = {
    kind: "custom",
    noHint: true,
    prompt: "Which way did you use?",
    hint: "Any way that works is right.",
    get explain() {
      if (!used) return "";
      // C6-10 / E6-05: after "Another way", the cue's way "is quick here too" (never "worked well").
      if (used === "other") return `Good! Any way that gives ${e - s} minutes is right. ${cueLine("other", best, s, e)}`;
      return `Good! ${cueLine(used as WayId, best, s, e)}`;
    },
    get resultText() {
      return used === "other" ? "Another way" : used ? WAY_NAME[used as WayId] : "";
    },
    render: (onDone) => (
      <TapPick
        options={[...options.map((id) => ({ id, label: WAY_NAME[id] })), { id: "other", label: "Another way" }]}
        onPick={(id) => {
          used = id;
          onDone();
        }}
      />
    ),
  };
  return {
    title: "How long? Any way",
    bucket: "any-way",
    story: (
      <>
        {who} {does} from <A>{tText(s)}</A> to <A>{tText(e)}</A>.
      </>
    ),
    visual: planVisual(f.frames, [{ ask: f.at.ask, from: f.at.ask, to: f.at.total, ring: lineRing }, { ask: f.at.total, from: f.at.total, to: f.at.total }], {
      words: Math.random() < 0.5,
      label: label(s, e),
    }),
    steps: [
      num(e - s, {
        prompt: (
          <>
            How many <C>minutes</C> is that? Use any way.
          </>
        ),
        hint: `${cueHint(s, e)} ${w.back ? `${w.a === 60 ? "1 hour" : `Jump ${w.a}`}, then back ${w.b}.` : `Add the two jumps: ${w.a} + ${w.b}.`}`,
        showMe: `${WAY_NAME[cw]}: ${w.a} ${op} ${w.b} = ${w.total} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.total),
        explain: `${e - s} minutes.`,
        tone: "c",
        diagnose: (v) => (v === slip && slip !== e - s ? "An hour is 60 minutes, not 100." : v === (e % 60) && v !== e - s ? `${v} is in ${tText(e)}, the end time. It is not how long.` : null),
      }),
      useStep,
    ],
    wrapUp: (
      <>
        From <A>{tText(s)}</A> to <A>{tText(e)}</A>: <C>{e - s} minutes</C>.
      </>
    ),
  };
}

/**
 * Mia's way: Is Mia right? → her second jump → the minutes. Round 6: her words
 * never decide the answer (C6-03, `miaDraw` / `miaWords` in waysLogic.ts); the
 * wrong-tap replay ends on the "− ?" / "+ ?" frame, before step 2's number (C6-02).
 */
export function miaProblem(yesIn?: boolean): Problem {
  const yes = yesIn ?? Math.random() < 0.5;
  const { w, add } = miaDraw(yes);
  const f = waysFrames(w, { decide: "dir" });
  const { s, e } = w;
  const op = w.back ? "−" : "+";
  const why = yes
    ? w.back
      ? `Yes! ${tText(w.mid)} is past ${tText(e)}, so she came back. Taking away is right.`
      : "Yes! She jumped forward twice, so she must add."
    : w.back
    ? `Right! ${tText(w.mid)} is past ${tText(e)}, so she came back. She must take the back jump away.`
    : `Right! ${tText(e)} is after ${tText(w.mid)}. Both jumps go forward, so she must add.`;
  return {
    title: "Mia's way",
    bucket: "mia",
    story: (
      <>
        A trip is from <A>{tText(s)}</A> to <A>{tText(e)}</A>. {miaWords(w, add)}
      </>
    ),
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.dir, ring: lineRing, playOnMiss: true },
        { ask: f.at.dir, from: f.at.dir, to: f.at.j2, ring: lineRing },
        { ask: f.at.j2, from: f.at.j2, to: f.at.total, ring: lineRing },
      ],
      { words: Math.random() < 0.5, label: label(s, e) }
    ),
    steps: [
      {
        ...yn(yes, <>Is Mia right?</>, why, "Did Mia jump forward both times, or did she come back?"),
        showMe: w.back ? "She came back. Coming back takes away." : "Both jumps go forward. Adding is right.",
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.dir),
      },
      num(w.b, {
        prompt: w.back ? (
          <>
            How many <B>minutes</B> did Mia come back?
          </>
        ) : (
          <>
            How many <B>minutes</B> is her second jump?
          </>
        ),
        hint: w.back ? `From ${w.mid % 60} back to ${e % 60}.` : `How many minutes past ${tText(w.mid)} is ${tText(e)}?`,
        showMe: w.back ? `${w.mid % 60} back to ${e % 60}: ${minutes(w.b)}.` : `${tText(w.mid)} to ${tText(e)}: ${minutes(w.b)}.`,
        showMeHoldMs: showMs(f.frames, f.at.dir, f.at.j2),
        explain: w.back ? `Back ${minutes(w.b)}.` : `${minutes(w.b)}.`,
        tone: "b",
        diagnose: (v) =>
          v === e % 60 && v !== w.b ? (w.back ? `${v} is in ${tText(e)}, the end time. How far back from ${w.mid % 60}?` : `${v} is in ${tText(e)}, the end time. Jump from ${tText(w.mid)}.`) : null,
      }),
      num(w.total, {
        prompt: (
          <>
            How many <C>minutes</C> is the trip?
          </>
        ),
        hint: w.back ? `Take the back jump away: ${w.a} − ${w.b}.` : `Add the two jumps: ${w.a} + ${w.b}.`,
        showMe: `${w.a} ${op} ${w.b} = ${w.total} minutes.`,
        showMeHoldMs: showMs(f.frames, f.at.j2, f.at.total),
        explain: `${w.a} ${op} ${w.b} = ${w.total} minutes.`,
        tone: "c",
        diagnose: (v) =>
          w.back && v === w.a + w.b
            ? `That adds the back jump. Take it away: ${w.a} − ${w.b}.`
            : v === asNumbers(s, e) && v !== w.total
            ? "An hour is 60 minutes, not 100."
            : v === w.a
            ? w.back
              ? `That is the first jump. Now take away the ${w.b}.`
              : `That is the first jump. Now add the ${w.b}.`
            : null,
      }),
    ],
    wrapUp: (
      <>
        <B>{w.a}</B> {op} <B>{w.b}</B> = <C>{w.total} minutes</C>. {miaRight(w, add) ? "Mia is right." : "Mia is wrong."} {w.back ? "Coming back takes away." : "Forward jumps add."}
      </>
    ),
  };
}

/** A start, and a length a little less than an hour (48–58 minutes): the end time by jumping 1 hour and coming back. */
export function endPastDraw(): { s: number; e: number; len: number } {
  const nice = Math.random() < 0.25;
  for (;;) {
    const h = 1 + Math.floor(Math.random() * 12);
    const sm = nice ? 5 * (1 + Math.floor(Math.random() * 11)) : 1 + Math.floor(Math.random() * 58);
    if (!nice && sm % 5 === 0) continue;
    // Round 6 (C6-12): nice draws come back 5 or 10 (5 was the answer in 32% of draws).
    const back = nice ? pick([5, 10]) : 2 + Math.floor(Math.random() * 11);
    const len = 60 - back;
    const s = h * 60 + sm;
    const e = s + len;
    // The way must really come back over the hour line: the end is in the next hour (sm > back).
    if (wayFits("past", s, e)) return { s, e, len };
  }
}

/** When does it end? Jump 1 hour, then come back (the trip is a little less than an hour). */
export function endPastProblem(): Problem {
  const { s, e, len } = endPastDraw();
  const w = wayOf("past", s, e);
  const f = waysFrames(w, { kind: "end" });
  const who = pick(NAMES);
  const [does, base] = pick(DOING);
  const [eh, em] = hm(e);
  return {
    title: "When does it end?",
    bucket: "end-past",
    story: (
      <>
        {who} starts to {base} at <A>{tText(s)}</A>. {who} {does} for <B>{len} minutes</B>.
      </>
    ),
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.j1, ring: lineRing },
        { ask: f.at.j1, from: f.at.j1, to: f.at.j2, ring: lineRing },
        { ask: f.at.j2, from: f.at.j2, to: f.at.total, ring: lineRing },
      ],
      { words: Math.random() < 0.5, label: `A time line that starts at ${tText(s)}` }
    ),
    steps: [
      landStep(
        w.mid,
        {
          prompt: (
            <>
              {len} minutes is a little less than 1 hour. Jump 1 hour from <A>{tText(s)}</A>. What time is it?
            </>
          ),
          hint: `1 hour later, the minutes stay ${s % 60}. The hour goes up 1.`,
          showMe: `${tText(s)} and 1 hour is ${tText(w.mid)}.`,
          showMeHoldMs: showMs(f.frames, f.at.ask, f.at.j1),
          explain: `It is ${tText(w.mid)}.`,
        },
        s,
        w.mid
      ),
      num(w.b, {
        prompt: (
          <>
            How many <B>minutes</B> back from {tText(w.mid)}?
          </>
        ),
        hint: `${len} + ☐ = 60.`,
        showMe: `${len} + ${w.b} = 60. Come back ${minutes(w.b)}.`,
        showMeHoldMs: showMs(f.frames, f.at.j1, f.at.j2),
        explain: `Come back ${minutes(w.b)}.`,
        tone: "b",
        diagnose: (v) => (v === len ? `${len} is how long. How far is ${len} from 60?` : v === 100 - len ? `From ${len} to 60, not to 100.` : null),
      }),
      {
        ...timeStep(eh, em, {
          prompt: `When is ${who} done? Hour first, then minutes.`,
          hint: `${tText(w.mid)}, back ${w.b} minutes.`,
          showMe: `${tText(w.mid)} back ${w.b} minutes is ${tText(e)}.`,
          showMeHoldMs: showMs(f.frames, f.at.j2, f.at.total),
          explain: `${who} is done at ${tText(e)}.`,
        }),
        diagnose: (x: number, y: number) => {
          const [mh, mmin] = hm(w.mid);
          if (x === mh && y === mmin) return `That is 1 hour later. Now come back ${w.b} minutes.`;
          if (y === em && x !== eh) return `The minutes are right. Check the hour.`;
          if (x === eh && y === mmin + w.b) return `Come back ${minutes(w.b)} from ${tText(w.mid)}.`;
          return null;
        },
      },
    ],
    wrapUp: (
      <>
        <A>{tText(s)}</A>, 1 hour to {tText(w.mid)}, back <B>{w.b} minutes</B>: <C>{tText(e)}</C>.
      </>
    ),
  };
}

export function moreWaysProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...MORE_WAYS_BUCKETS]);
  if (bucket === "any-way") return anyWayProblem();
  if (bucket === "mia") return miaProblem();
  if (bucket === "end-past") return endPastProblem();
  return twoWaysProblem();
}

function Preview(): ReactNode {
  const f = useMemo(() => waysFrames(wayOf("past", W_S, W_E)), []);
  return <div className="tmd-preview">{<Still frames={f.frames} k={f.at.total} label="Jump 1 hour past 7:41, then come back to 8:32" />}</div>;
}

export const moreThanOneWay: Unit = {
  id: "elapsedMoreThanOneWay",
  title: "More Than One Way",
  goal: "Find how long in more than one way. Look at the minutes first.",
  standard: "3.MD.1",
  keyIdea: (
    <>
      {/* Round 8 (E8-03): one line per case, the cue words unchanged. */}
      <p>Look at the minutes first.</p>
      <p>Same hour? Use only the minutes. Add tens, then ones, or jump past and come back.</p>
      <p>End minutes more than start minutes? Jump 1 hour first.</p>
      <p>End minutes a little less? Jump 1 hour, then come back.</p>
      <p>End minutes a lot less? Get to the hour.</p>
      <p>A jump back takes away. Every way that works gives the same answer.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Two ways", make: () => twoWaysProblem(), buckets: ["two-ways"] },
    { label: "How long? Any way", make: () => anyWayProblem(), buckets: ["any-way"] },
    { label: "Mia's way", make: () => miaProblem(), buckets: ["mia"] },
    { label: "When does it end?", make: () => endPastProblem(), buckets: ["end-past"] },
  ],
  requiredBuckets: [...MORE_WAYS_BUCKETS],
  test: moreThanOneWayTest,
};
