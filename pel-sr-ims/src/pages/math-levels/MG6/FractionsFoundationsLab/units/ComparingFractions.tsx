import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { GeoPlay, GeoShow, geoPic, playMs, still } from "../../../shared/anim/GeoCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import { pictureChoice, type ChoiceStep, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, B, C, cap, Fr, fw, many, nums, one, QM } from "../../../shared/anim/FractionKit";
import { moreThanFrames, samDraw, sameBottomFrames, sameTopFrames, sameWholeFrames, signOf, signWord, type Sign } from "../diagrams/scenes5";
import { ffSteps } from "../diagrams/practice";
import { comparingFractionsTest } from "./ComparingFractionsTest";

// ============================================================================
// Unit 5 · Comparing Fractions (3.NF.3d), built 2026-12-05 from the approved
// mockup. Watch pair: "Same bottom number" and "Same top number"; tab "Same
// whole?" (decision 11: its own tab and its own Practice kind, "Sam says…",
// Sam right about half the time). "Equal" folds into the sign pick (= right
// about 1 time in 3). The Key Idea states the method only.
// ============================================================================

const LOOK = {
  bottom: { target: "u5-bottom", label: "Watch: Same bottom number", say: "Look here. Same bottom number: count the parts." },
  top: { target: "u5-top", label: "Watch: Same top number", say: "Look here. Lay one part on the other." },
  whole: { target: "u5-whole", label: "Watch: Same whole?", say: "Look here. Make the wholes the same size first." },
};

function Watch() {
  const ex = useMemo(() => ({ bottom: sameBottomFrames(3, 5, 8), top: sameTopFrames(1, 3, 6), whole: sameWholeFrames(4, 2, 100) }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Same bottom number and Same top number"
      examples={[
        { id: "bottom", label: "Same bottom number", frames: ex.bottom.frames, spot: LOOK.bottom.target, lookFrom: ex.bottom.at.countA },
        { id: "top", label: "Same top number", frames: ex.top.frames, spot: LOOK.top.target, lookFrom: ex.top.at.lay },
        { id: "whole", label: "Same whole?", frames: ex.whole.frames, spot: LOOK.whole.target, lookFrom: ex.whole.at.stretch },
      ]}
    />
  );
}

// ============================================================================
// CHECK (approved list): 4 questions, 5 of 10 answers typed (no dropdowns).
// 2026-12-05 (Mr. Lee Q4): Q3's Yes / No is followed by a typed cover count.
// ============================================================================

const SIGN_OPTS = [
  { id: ">", label: <span className="ff-sign">&gt;</span> },
  { id: "=", label: <span className="ff-sign">=</span> },
  { id: "<", label: <span className="ff-sign">&lt;</span> },
];
const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

/** Check Q4's reasons (round 2 C2-14: every number past 6 gets "only 6 sixths"). */
const Q4_WHY: Record<number, string> = {
  0: "That is less. You need more than 2.",
  1: "That is less. You need more than 2.",
  2: "2 sixths = 2 sixths. Type a bigger top number.",
  ...Object.fromEntries(Array.from({ length: 93 }, (_, i) => [i + 7, "The bar has only 6 sixths. Type 6 or less."])),
};

function CompareCheck({ onComplete }: { onComplete?: () => void }) {
  // Round 1 C1-06: Q1's labels stay hidden until the sign step, so the counts are real.
  const q1 = useMemo(() => sameBottomFrames(4, 2, 6, { hideFr: true }), []);
  const q2 = useMemo(() => sameTopFrames(1, 4, 8), []);
  const q3 = useMemo(() => sameWholeFrames(6, 2, 76, { sam: "Sam says 1 sixth is bigger than 1 half." }), []);
  // Round 2 C2-08: Q4 is 2 sixths (off the Watch's 3 eighths and 5 eighths); its show-it shades more parts.
  const q4 = useMemo(() => moreThanFrames(2, 6), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many <A>sixths</A> are blue in the first bar?
              </>
            }
            answer={4}
            tone="a"
            picture={geoPic(q1.frames, { ask: q1.at.ask, from: q1.at.ask, to: q1.at.countA }, "Two bars in sixths")}
            nudge="Count the blue parts in the first bar."
            showText="Count: 1, 2, 3, 4. 4 sixths."
            praise="Yes! 4 sixths."
            look={LOOK.bottom}
            then={[
              {
                prompt: (
                  <>
                    How many <A>sixths</A> are blue in the second bar?
                  </>
                ),
                answer: 2,
                tone: "a",
                picture: geoPic(q1.frames, { ask: q1.at.countA, from: q1.at.countA, to: q1.at.countB }, "Two bars in sixths"),
                nudge: "Count the blue parts in the second bar.",
                showText: "Count: 1, 2. 2 sixths.",
                praise: "Yes! 2 sixths.",
                look: LOOK.bottom,
              },
              {
                prompt: (
                  <>
                    <Fr n={4} d={6} /> ☐ <Fr n={2} d={6} />. Which sign goes in the blank?
                  </>
                ),
                answer: ">",
                options: SIGN_OPTS,
                picture: geoPic(q1.frames, { ask: q1.at.countB, from: q1.at.countB, to: q1.at.sign }, "Two bars in sixths"),
                nudge: "The parts are the same size. More blue parts make a greater fraction.",
                why: { "<": "4 sixths is more than 2 sixths. The open side faces the greater fraction.", "=": "4 and 2 are not the same." },
                showText: "4 sixths is greater than 2 sixths.",
                praise: (
                  <>
                    Yes! <Fr n={4} d={6} /> &gt; <Fr n={2} d={6} />.
                  </>
                ),
                look: LOOK.bottom,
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
                How many <A>eighths</A> cover 1 fourth?
              </>
            }
            answer={2}
            tone="a"
            picture={geoPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.cover }, "A bar in fourths and a bar in eighths")}
            nudge="Look under 1 fourth. Count the eighths there."
            why={{ 1: "Look at the bar in eighths under 1 fourth. Count all the eighths there.", 4: "Count only the eighths under 1 fourth." }}
            showText="Draw a line down from the end of 1 fourth. 2 eighths cover it."
            praise="Yes! 2 eighths cover 1 fourth."
            look={LOOK.top}
            then={[
              {
                prompt: "Which is bigger?",
                answer: "fourth",
                options: [
                  { id: "fourth", label: <Fr n={1} d={4} /> },
                  { id: "eighth", label: <Fr n={1} d={8} /> },
                ],
                picture: geoPic(q2.frames, { ask: q2.at.cover, from: q2.at.cover, to: q2.at.lay }, "A bar in fourths and a bar in eighths"),
                nudge: "Lay 1 eighth on 1 fourth.",
                why: { eighth: "Lay 1 eighth on 1 fourth. It covers only part." },
                showText: "1 eighth covers only part of 1 fourth. More equal parts make smaller parts.",
                praise: "Yes! 1 fourth is bigger.",
                look: LOOK.top,
              },
              {
                prompt: (
                  <>
                    <Fr n={1} d={4} /> ☐ <Fr n={1} d={8} />. Which sign goes in the blank?
                  </>
                ),
                answer: ">",
                options: SIGN_OPTS,
                picture: geoPic(q2.frames, { ask: q2.at.lay, from: q2.at.lay, to: q2.at.sign }, "A bar in fourths and a bar in eighths"),
                nudge: "1 fourth is bigger. The open side faces the greater fraction.",
                why: { "<": "1 fourth is bigger. The open side faces the greater fraction.", "=": "They are not the same size." },
                showText: "1 fourth is greater than 1 eighth.",
                look: LOOK.top,
                praise: (
                  <>
                    Yes! <Fr n={1} d={4} /> &gt; <Fr n={1} d={8} />.
                  </>
                ),
              },
            ]}
            onComplete={done}
          />
        ),
        // Mr. Lee 2026-12-05 (rule page Q4): the Yes / No gets a typed follow-up, the cover count that decides it,
        // so Q3 is now 1 sixth vs 1 half (thirds and halves have no cover count). The bar in halves is small, so
        // 1 sixth looks bigger (Sam's trick).
        (done) => (
          <PickCheck
            n={3}
            prompt={
              <>
                Sam says <Fr n={1} d={6} /> is bigger than <Fr n={1} d={2} />. Is he right?
              </>
            }
            options={yesNo}
            answer="no"
            picture={() => still(q3.frames, q3.at.ask, "A big bar in sixths and a small bar in halves")}
            showPicture={<GeoShow frames={q3.frames} from={q3.at.ask} to={q3.at.stretch} />}
            why={{ yes: "The wholes are not the same size. Make them the same first." }}
            showText="Stretch the small bar to the same size. The blue half is bigger."
            praise="Right! Sam is wrong. Compare on the same whole."
            look={LOOK.whole}
            then={[
              {
                prompt: (
                  <>
                    On the same whole, how many <A>sixths</A> cover 1 half?
                  </>
                ),
                answer: 3,
                tone: "a",
                picture: geoPic(q3.frames, { ask: q3.at.stretch, from: q3.at.stretch, to: q3.at.cover }, "The two bars, the same whole"),
                nudge: "Draw a line down from the end of 1 half. Count the sixths under it.",
                why: { 6: "That is all the sixths. Count only the sixths under 1 half.", 1: "Count every sixth under 1 half." },
                showText: "Draw a line down from the end of 1 half. 3 sixths cover it.",
                praise: "Yes! 3 sixths cover 1 half.",
                look: LOOK.whole,
              },
              {
                prompt: (
                  <>
                    On the same whole: <Fr n={1} d={6} /> ☐ <Fr n={1} d={2} />. Which sign goes in the blank?
                  </>
                ),
                answer: "<",
                options: SIGN_OPTS,
                picture: geoPic(q3.frames, { ask: q3.at.cover, from: q3.at.cover, to: q3.at.sign }, "The two bars, the same whole"),
                nudge: "On the same whole, which part is bigger?",
                why: { ">": "On the same whole, 1 half is bigger. The open side faces it.", "=": "They are not the same size." },
                showText: "On the same whole, 1 sixth is less than 1 half.",
                look: LOOK.whole,
                praise: (
                  <>
                    Yes! <Fr n={1} d={6} /> &lt; <Fr n={1} d={2} />.
                  </>
                ),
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
                <Fr n={2} d={6} /> &lt; <Fr n="?" d={6} />. Type a top number to make it true.
              </>
            }
            answer={3}
            accept={(v) => typeof v === "number" && v > 2 && v <= 6}
            tone="a"
            picture={geoPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.more2 }, "A bar in sixths, 2 blue")}
            nudge="Same bottom number. You need more than 2 sixths."
            why={Q4_WHY}
            showText="Any top number more than 2 works: 3, 4, 5 or 6."
            praise="Yes! More blue sixths make a greater fraction."
            look={LOOK.bottom}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// EXPLORE: Watch, then "Now you try": lay one part on the other, then pick the sign.
// ============================================================================

// Round 1: off the Watch pair (C1-16); some pairs have a top number of 2 or 3 (C1-14).
const TRY_PAIRS: [number, number, number][] = [
  [1, 2, 8],
  [1, 4, 8],
  [1, 2, 6],
  [2, 3, 6],
  [1, 2, 4],
  [3, 4, 8],
  [2, 4, 8],
];

/** One "Now you try" draw: n / L ☐ n / R (the same top number). */
export interface TryDraw {
  n: number;
  L: number;
  R: number;
}

/**
 * "Now you try" draws (Mr. Lee 2026-12-05, rule page FF2 note: the result was
 * always ">"). The signs come from a shuffled bag of >, < and =, so each is the
 * answer 1 time in 3. "=" is the same fraction twice (lay 1 part on the other:
 * it fits), as Practice's "Same top number" does. A draw is never the same as
 * the one before it.
 */
export function tryDraws(): () => TryDraw {
  let bag: Sign[] = [];
  let prev: TryDraw | null = null;
  return () => {
    if (!bag.length) bag = shuffle<Sign>([">", "<", "="]);
    const sign = bag.pop()!;
    for (;;) {
      const [n, d1, d2] = pick(TRY_PAIRS);
      const d = pick([d1, d2]);
      const t: TryDraw = sign === "=" ? { n, L: d, R: d } : sign === ">" ? { n, L: d1, R: d2 } : { n, L: d2, R: d1 };
      if (!prev || t.n !== prev.n || t.L !== prev.L || t.R !== prev.R) {
        prev = t;
        return t;
      }
    }
  };
}

function NowTry() {
  const [next] = useState(tryDraws);
  const [t, setT] = useState<TryDraw>(() => next());
  const [laid, setLaid] = useState(false);
  const [picked, setPicked] = useState<Sign | null>(null);
  const { n, L, R } = t;
  const big = Math.min(L, R);
  const small = Math.max(L, R);
  // The bar with bigger parts is drawn first; the compare line follows the question's order.
  const f = useMemo(() => sameTopFrames(n, big, small, { flip: L !== big }), [n, big, small, L]);
  const right = signOf(R, L);
  const good =
    right === "="
      ? `Yes! The parts are the same size. ${cap(fw(n, L))} is equal to ${fw(n, R)}.`
      : `Yes! ${n === 1 ? "" : `Each ${one(big)} is bigger. `}${cap(fw(n, L))} ${signWord[right]} ${fw(n, R)}. More equal parts make smaller parts.`;
  const bad = right === "=" ? `Not yet. Lay 1 ${one(L)} on 1 ${one(R)}. Does it fit?` : `Not yet. Lay 1 ${one(small)} on 1 ${one(big)}. Which part is bigger?`;
  return (
    <div {...lookHereSpot("u5-try")} className="ff-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Lay one part on the other. Then pick the sign: <Fr n={n} d={L} /> ☐ <Fr n={n} d={R} />.
      </ReadAloud>
      <div style={{ maxWidth: 380 }}>{laid ? <GeoPlay key={`${n}-${L}-${R}`} frames={f.frames} from={f.at.ask} to={f.at.lay} /> : still(f.frames, f.at.ask, "Two bars, the same whole")}</div>
      <div className="control-row" style={{ gap: 8, flexWrap: "wrap" }}>
        <button type="button" className="btn ghost" disabled={laid} onClick={() => setLaid(true)}>
          Lay it on
        </button>
        {SIGN_OPTS.map((o) => (
          <button key={o.id} type="button" className="choice" aria-label={signWord[o.id as Sign]} aria-pressed={picked === o.id} onClick={() => setPicked(o.id as Sign)}>
            {o.label}
          </button>
        ))}
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            setT(next());
            setLaid(false);
            setPicked(null);
          }}
        >
          Two new fractions
        </button>
      </div>
      {picked && (
        <ReadAloud as="p" className={`feedback ${picked === right ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
          {picked === right ? good : bad}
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
      <NowTry />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <CompareCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const COMPARE_BUCKETS = ["same-denom", "same-num", "diff-whole"] as const;
type Bucket = (typeof COMPARE_BUCKETS)[number];

const SIGNS: Sign[] = [">", "=", "<"];

/** The sign pick: always > = < in that order. Asked "Which sign goes in the blank?" (round 1 E1-04: "?" was read "what number"; round 2 E2-40: the voice says "blank", so the words do too). */
export const signStep = (a: [number, number], b: [number, number], base: { hint: string; showMe: string; showMeHoldMs?: number; explain: string; prefix?: string }): ChoiceStep => {
  const s = signOf(a[0] * b[1], b[0] * a[1]);
  return {
    ...pictureChoice(
      {
        prompt: (
          <>
            {base.prefix ?? ""}
            <Fr n={a[0]} d={a[1]} /> ☐ <Fr n={b[0]} d={b[1]} />. Which sign goes in the blank?
          </>
        ),
        hint: base.hint,
        showMe: base.showMe,
        showMeHoldMs: base.showMeHoldMs,
        explain: base.explain,
      },
      SIGNS.map((g) => [g, <span key={g} className="ff-sign">{g}</span>] as [string, ReactNode]),
      SIGNS.indexOf(s)
    ),
  };
};

/**
 * Same bottom number (= about 1 time in 3).
 *   - Picture draws: the fractions stay hidden until the sign step (round 1
 *     C1-06), so the two counts come from the picture.
 *   - Words draws (about 3 in 10, no picture until help): the sign first, then
 *     "How many more sixths…?" (round 1 C1-06 / E1-05: no "on top", no "blue").
 */
function sameDenomProblem(): Problem {
  const d = pick([3, 4, 6, 8]);
  const equal = Math.random() < 0.34;
  const [a, b] = equal ? (() => {
    const v = 1 + Math.floor(Math.random() * (d - 1));
    return [v, v];
  })() : shuffle(Array.from({ length: d }, (_, i) => i + 1)).slice(0, 2);
  const words = Math.random() < 0.3;
  const f = sameBottomFrames(a, b, d, { hideFr: !words });
  const s = signOf(a, b);
  const sign = signStep([a, d], [b, d], {
    hint: words ? "Same bottom number: the parts are the same size. Compare the top numbers." : "The parts are the same size. More blue parts make a greater fraction.",
    showMe: `${cap(fw(a, d))} ${signWord[s]} ${fw(b, d)}.`,
    showMeHoldMs: playMs(f.frames, words ? f.at.ask : f.at.countB, f.at.sign),
    explain: `${cap(fw(a, d))} ${signWord[s]} ${fw(b, d)}.`,
  });
  const wrapUp = (
    <>
      <Fr n={a} d={d} /> {s} <Fr n={b} d={d} />. Same bottom number: count the parts.
    </>
  );
  if (words) {
    const g = Math.max(a, b);
    const l = Math.min(a, b);
    return {
      title: "Same bottom number",
      bucket: "same-denom",
      story: (
        <>
          Two bars, the same whole, in {many(d)}. Compare <Fr n={a} d={d} /> and <Fr n={b} d={d} />.
        </>
      ),
      visual: ffSteps([
        { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.sign }, label: `Two bars in ${many(d)}`, wordFirst: true },
        { frames: f.frames, plan: { ask: f.at.sign, from: f.at.ask, to: f.at.sign }, label: `Two bars in ${many(d)}`, wordFirst: true },
      ]),
      steps: [
        sign,
        {
          kind: "number",
          // Round 2 E2-46: one frame for every draw (0 when they are equal).
          prompt: (
            <>
              How many more <A>{many(d)}</A> are in <Fr n={g} d={d} /> than in <Fr n={l} d={d} />{QM}
            </>
          ),
          hint: "Look at the top numbers. How far apart are they?",
          showMe: equal ? `Both are ${fw(a, d)}. 0 more.` : `${cap(fw(g, d))} and ${fw(l, d)}: ${g} − ${l} = ${g - l}.`,
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.sign),
          explain: `${g - l} more.`,
          answer: g - l,
          tone: "a",
          diagnose: (v) => (v === g + l ? "That adds them. How many more?" : !equal && v === g ? `That is all of ${fw(g, d)}. How many more than ${fw(l, d)}?` : null),
        },
      ],
      wrapUp,
    };
  }
  return {
    title: "Same bottom number",
    bucket: "same-denom",
    story: <>Two bars, the same whole, in {many(d)}. Compare the blue parts.</>,
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.countA }, label: `Two bars in ${many(d)}` },
      { frames: f.frames, plan: { ask: f.at.countA, from: f.at.countA, to: f.at.countB }, label: `Two bars in ${many(d)}` },
      { frames: f.frames, plan: { ask: f.at.countB, from: f.at.countB, to: f.at.sign }, label: `Two bars in ${many(d)}` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d)}</A> are blue in the first bar?
          </>
        ),
        hint: "Count the blue parts in the first bar.",
        showMe: `Count: ${nums(a)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.countA),
        explain: `${cap(fw(a, d))}.`,
        answer: a,
        tone: "a",
      },
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d)}</A> are blue in the second bar?
          </>
        ),
        hint: "Count the blue parts in the second bar.",
        showMe: `Count: ${nums(b)}.`,
        showMeHoldMs: playMs(f.frames, f.at.countA, f.at.countB),
        explain: `${cap(fw(b, d))}.`,
        answer: b,
        tone: "a",
      },
      sign,
    ],
    wrapUp,
  };
}

const COVER_PAIRS: [number, number][] = [
  [2, 4],
  [2, 6],
  [2, 8],
  [3, 6],
  [4, 8],
];

/** Same top number: how many smaller parts cover 1 bigger part, then the sign (= about 1 time in 3). */
function sameNumProblem(): Problem {
  const equal = Math.random() < 0.34;
  const [p, q] = pick(COVER_PAIRS);
  const d1 = p;
  const d2 = equal ? p : q;
  const n = 1 + Math.floor(Math.random() * (d1 - 1 || 1));
  const words = Math.random() < 0.3;
  const flip = Math.random() < 0.5;
  // The compare line in the picture follows the question's order (round 1 C1-15).
  const f = sameTopFrames(n, d1, d2, { flip });
  const first: [number, number] = flip ? [n, d2] : [n, d1];
  const second: [number, number] = flip ? [n, d1] : [n, d2];
  const s = signOf(first[0] * second[1], second[0] * first[1]);
  return {
    title: "Same top number",
    bucket: "same-num",
    story: equal ? (
      <>
        Two bars, the same whole, both in {many(d1)}.
      </>
    ) : (
      <>
        Two bars, the same whole: one in {many(d1)}, one in {many(d2)}.
      </>
    ),
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.cover }, label: "Two bars, the same whole", wordFirst: words },
      { frames: f.frames, plan: { ask: f.at.cover, from: f.at.cover, to: f.at.sign }, label: "Two bars, the same whole", wordFirst: words },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>{many(d2)}</A> cover 1 {one(d1)}{QM}
          </>
        ),
        hint: equal ? "The parts are the same size." : `Lay ${many(d2)} on 1 ${one(d1)}. Count them.`,
        showMe: equal ? `1 ${one(d2)} covers 1 ${one(d1)}.` : `${d2 / d1} ${many(d2)} cover 1 ${one(d1)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.cover),
        explain: `${d2 / d1}.`,
        answer: d2 / d1,
        tone: "a",
        diagnose: (v) => (v === d2 ? `That is all the ${many(d2)}. Count only the ${many(d2)} under 1 ${one(d1)}.` : null),
      },
      signStep(first, second, {
        hint: equal ? "The same parts, the same count." : "More equal parts make smaller parts. The open side faces the greater fraction.",
        showMe: `${cap(fw(...first))} ${signWord[s]} ${fw(...second)}.`,
        showMeHoldMs: playMs(f.frames, f.at.cover, f.at.sign),
        explain: `${cap(fw(...first))} ${signWord[s]} ${fw(...second)}.`,
      }),
    ],
    wrapUp: (
      <>
        <Fr n={first[0]} d={first[1]} /> {s} <Fr n={second[0]} d={second[1]} />. {equal ? "Same parts, same count." : "Same top number: lay one part on the other."}
      </>
    ),
  };
}

const yn = (yes: boolean) => pictureChoice({ prompt: "", hint: "", explain: "" }, [["Yes", "Yes"], ["No", "No"]], yes ? 0 : 1);

/**
 * "Sam says…" (round 1 C1-05 / E1-01). Sam names the fractions, is right half
 * the time, and about 40% of the pictures have same-size wholes (`samDraw`).
 */
function samProblem(): Problem {
  const samRight = Math.random() < 0.5;
  const sd = samDraw(samRight);
  const { a, b } = sd;
  const firstTop = Math.random() < 0.5;
  const f = sameWholeFrames(sd.dTop, sd.dBot, sd.botW, { sam: sd.claim, flip: !firstTop });
  const first: [number, number] = firstTop ? [1, sd.dTop] : [1, sd.dBot];
  const second: [number, number] = firstTop ? [1, sd.dBot] : [1, sd.dTop];
  const s = signOf(first[0] * second[1], second[0] * first[1]);
  return {
    title: "Sam says…",
    bucket: "diff-whole",
    story: (
      <>
        {sd.kind === "same" ? "Two bars, the same size." : "A big bar and a small bar."} Sam says <Fr n={1} d={sd.named} /> is {sd.bigger ? "bigger" : "smaller"} than{" "}
        <Fr n={1} d={sd.other} />.
      </>
    ),
    // Mr. Lee 2026-12-05 (rule page Q4): "Is Sam right?" first, then the cover count that decides it (typed),
    // then the sign. The Test asks the same Yes / No with the same follow-up.
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.stretch }, label: sd.kind === "same" ? "Two bars, the same size" : "A big bar and a small bar", choice: true },
      // Round 2 C2-07 / round 3 C3-04: the cover count is asked on the same whole; Show me draws the cover.
      { frames: f.frames, plan: { ask: f.at.stretch, from: f.at.stretch, to: f.at.cover }, label: "The two bars, the same whole" },
      { frames: f.frames, plan: { ask: f.at.cover, from: f.at.cover, to: f.at.sign }, label: "The two bars, the same whole" },
    ]),
    steps: [
      {
        ...yn(samRight),
        prompt: "Is Sam right?",
        hint: `${sd.kind === "same" ? "The wholes are the same size." : "Make the wholes the same size."} Which part is bigger?`,
        showMe: `On the same whole, 1 ${one(a)} is bigger than 1 ${one(b)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.stretch),
        explain: samRight ? "Yes. On the same whole, Sam's words are true." : "No. On the same whole it is the other way.",
      },
      {
        kind: "number",
        prompt: (
          <>
            On the same whole, how many <A>{many(b)}</A> cover 1 {one(a)}{QM}
          </>
        ),
        // Round 2 (English note): the hint does not say which part is smaller.
        hint: `Draw a line down from the end of 1 ${one(a)}. Count the ${many(b)} under it.`,
        showMe: `${b / a} ${many(b)} cover 1 ${one(a)}.`,
        showMeHoldMs: playMs(f.frames, f.at.stretch, f.at.cover),
        explain: `${b / a} ${many(b)}.`,
        answer: b / a,
        tone: "a",
        diagnose: (v) => (v === b ? `That is all the ${many(b)}. Count only the ${many(b)} under 1 ${one(a)}.` : null),
      },
      signStep(first, second, {
        prefix: "On the same whole: ",
        hint: "More equal parts make smaller parts.",
        showMe: `${cap(fw(...first))} ${signWord[s]} ${fw(...second)}.`,
        showMeHoldMs: playMs(f.frames, f.at.cover, f.at.sign),
        explain: `${cap(fw(...first))} ${signWord[s]} ${fw(...second)}.`,
      }),
    ],
    wrapUp: (
      <>
        Sam is {samRight ? "right" : "not right"}. On the same whole, <Fr n={1} d={a} /> &gt; <Fr n={1} d={b} />.
      </>
    ),
  };
}

export function compareProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...COMPARE_BUCKETS]);
  if (bucket === "same-num") return sameNumProblem();
  if (bucket === "diff-whole") return samProblem();
  return sameDenomProblem();
}

function Preview() {
  const f = useMemo(() => sameTopFrames(1, 3, 6), []);
  return <div className="ff-preview">{still(f.frames, f.at.sign, "1 third is greater than 1 sixth")}</div>;
}

export const comparingFractions: Unit = {
  id: "comparingFractions",
  title: "Comparing Fractions",
  goal: "Compare two fractions of the same whole. Pick greater than, equal to or less than.",
  standard: "3.NF.3d",
  keyIdea: (
    <>
      <p>
        Same <B>bottom number</B>: count the parts.
      </p>
      <p>
        Same <A>top number</A>: lay one part on the other.
      </p>
      <p>
        Compare on the same <C>whole</C>.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Same bottom number", make: () => sameDenomProblem(), buckets: ["same-denom"] },
    { label: "Same top number", make: () => sameNumProblem(), buckets: ["same-num"] },
    { label: "Sam says…", make: () => samProblem(), buckets: ["diff-whole"] },
  ],
  requiredBuckets: [...COMPARE_BUCKETS],
  test: comparingFractionsTest,
};
