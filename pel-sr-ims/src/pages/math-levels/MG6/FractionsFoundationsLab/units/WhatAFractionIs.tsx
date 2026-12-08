import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { GeoShow, geoPic, playMs, still } from "../../../shared/anim/GeoCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import { pictureChoice, type Problem, type RatioStep } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, B, C, cap, DENOMS, Fr, fw, many, nums, one, QM } from "../../../shared/anim/FractionKit";
import { eighthsFrames, nameFrames, unequalFrames } from "../diagrams/scenes1";
import { Shade, shadeWhy } from "../../../shared/anim/FractionTools";
import { ffSteps } from "../diagrams/practice";
import { whatAFractionIsTest } from "./WhatAFractionIsTest";

// ============================================================================
// Unit 1 · What a Fraction Is (3.NF.1), built 2026-12-05 from the approved
// mockup (_planning/reviews/MG6_FractionsFoundationsLab/mockup/, look-2026-12-05.md).
// Colors (decision 3): blue = the parts we count and the top number; orange =
// the cuts, the equal parts and the bottom number; violet = the whole.
// "Equal parts" with one bridge line (decision 4). "Top / bottom number"
// first; numerator and denominator named once, in the "Show 5 eighths" tab
// (decision 5).
// Round 1 (2026-12-05): Look here says "top number first" like the boxes
// (E1-03); the Watch moves a blue part to the end (C1-23); "has equal parts"
// (E1-08); "shade them blue" and then "blue" only (E1-23); every Check step
// has a Look here (C1-25); the build hint shows no blue (C1-22); a reverse
// no-picture draw (C1-10); a wrong Yes / No tap plays the show-it (C1-04).
// ============================================================================

const LOOK = {
  parts: { target: "u1-parts", label: "Watch: Count the fourths, the equal parts", say: "Look here. Count the equal parts." },
  blue: { target: "u1-blue", label: "Watch: Count the fourths, the blue parts", say: "Look here. Count only the blue parts." },
  write: { target: "u1-write", label: "Watch: Count the fourths, the fraction", say: "Look here. The bottom number tells the equal parts. The top number tells the blue parts. Type the top number first." },
  white: { target: "u1-parts", label: "Watch: Count the fourths, the equal parts", say: "Look here. Count each part once. Then count only the white ones." },
  apart: { target: "u1-apart", label: "Watch: Count the fourths, a blue part moves", say: "Look here. A blue part moves to the end. Is it still the same fraction?" },
  notparts: { target: "u1-lay", label: "Watch: Not fourths", say: "Look here. Count each part once, big or small." },
  lay: { target: "u1-lay", label: "Watch: Not fourths", say: "Look here. Lay a real part on the blue part. Does it fit?" },
  bottom: { target: "u1-bottom", label: "Watch: Show 5 eighths, the bottom number", say: "Look here. What does the bottom number tell you?" },
};

function Watch() {
  const ex = useMemo(
    () => ({
      four: nameFrames(4, [0, 1, 2], { watch: true, bridge: true, apart: true }),
      not: unequalFrames(4, false, { watch: true }),
      eight: eighthsFrames(),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Count the fourths and Not fourths"
      examples={[
        {
          id: "fourths",
          label: "Count the fourths",
          frames: ex.four.frames,
          spot: LOOK.parts.target,
          lookFrom: ex.four.at.parts,
          moreSpots: [
            { spot: LOOK.blue.target, lookFrom: ex.four.at.blue },
            { spot: LOOK.write.target, lookFrom: ex.four.at.bottom },
            { spot: LOOK.apart.target, lookFrom: ex.four.at.end },
          ],
        },
        { id: "notfourths", label: "Not fourths", frames: ex.not.frames, spot: LOOK.lay.target, lookFrom: ex.not.at.lay },
        { id: "eighths", label: "Show 5 eighths", frames: ex.eight.frames, spot: LOOK.bottom.target, lookFrom: ex.eight.at.bottom },
      ]}
    />
  );
}

// ============================================================================
// CHECK (approved list, look-2026-12-05.md): 4 questions, one at a time; 9 of
// 12 answers typed (2 typed Yes / No follow-ups added 2026-12-05, Mr. Lee Q4); fractions typed top first in two stacked boxes
// (decision 14). Numbers kept off the Watch numbers (decision 13).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

function FractionCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => nameFrames(6, [0, 1, 2, 3]), []);
  const q2 = useMemo(() => unequalFrames(3, false), []);
  const q3 = useMemo(() => nameFrames(8, [0, 1], { pie: true, showFr: true, white: true }), []);
  const q4 = useMemo(() => nameFrames(4, [0, 2], { end: "The blue parts are apart. It is still 2 fourths." }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="This bar has equal parts. How many equal parts are there?"
            answer={6}
            tone="b"
            picture={geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.hint, from: q1.at.ask, to: q1.at.parts }, "A bar cut into equal parts")}
            nudge="Count each part once."
            why={{ 4: "4 parts are blue. Count all the parts." }}
            showText="Count the parts: 1, 2, 3, 4, 5, 6. 6 equal parts."
            praise={
              <>
                Yes! <B>6 equal parts</B>. Each part is 1 sixth.
              </>
            }
            look={LOOK.parts}
            then={[
              {
                prompt: (
                  <>
                    How many parts are <A>blue</A>{QM}
                  </>
                ),
                answer: 4,
                tone: "a",
                picture: geoPic(q1.frames, { ask: q1.at.each, from: q1.at.each, to: q1.at.blue }, "The bar in 6 equal parts"),
                nudge: "Count only the blue parts.",
                why: { 6: "That is all the parts. Count only the blue ones." },
                showText: "Count the blue parts: 1, 2, 3, 4.",
                praise: (
                  <>
                    Yes! <A>4 blue parts</A>.
                  </>
                ),
                look: LOOK.blue,
              },
              {
                prompt: "Write the fraction that is blue. Top number first.",
                answer: "4/6",
                frac: true,
                picture: geoPic(q1.frames, { ask: q1.at.blue, from: q1.at.blue, to: q1.at.write }, "The bar, 4 parts blue"),
                nudge: "The bottom number tells the equal parts. The top number tells the blue parts.",
                why: { "6/4": "You switched the numbers. The bottom number tells the equal parts." },
                showText: "6 equal parts: the bottom number is 6. 4 are blue: the top number is 4.",
                praise: (
                  <>
                    Yes! <Fr n={4} d={6} /> is blue.
                  </>
                ),
                look: LOOK.write,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="Look at this bar. How many parts?"
            answer={3}
            tone="c"
            picture={geoPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.count }, "A bar cut into parts")}
            nudge="Count each part once."
            showText="Count the parts: 1, 2, 3. 3 parts."
            praise="Yes! 3 parts."
            look={LOOK.notparts}
            then={[
              {
                prompt: "Is the blue part 1 third?",
                answer: "no",
                options: yesNo,
                picture: geoPic(q2.frames, { ask: q2.at.count, from: q2.at.count, to: q2.at.name }, "The bar in 3 parts"),
                nudge: "Lay a real third on the blue part. Does it fit?",
                why: { yes: "Lay a real third on the blue part. Look for a gap." },
                showText: "Lay a real third on the blue part. It does not fit. The parts are not equal.",
                // Mr. Lee 2026-12-05 (Q6): a right "No" is praised with "Right!", never "Yes!".
                praise: "Right! The parts are not equal. The blue part is not 1 third.",
                look: LOOK.lay,
              },
              {
                // Mr. Lee 2026-12-05 (Q4): the follow-up asks the fact that decides it.
                prompt: "1 third is 1 of how many equal parts?",
                answer: 3,
                tone: "b",
                picture: geoPic(q2.frames, { ask: q2.at.name, from: q2.at.lay, to: q2.at.lay }, "The bar in 3 parts"),
                nudge: "Cut 1 whole into thirds. How many equal parts?",
                why: { 1: "That is 1 part. How many equal parts make the whole?" },
                showText: "1 third is 1 of 3 equal parts. These 3 parts are not equal.",
                praise: "Yes! 1 third is 1 of 3 equal parts.",
                look: LOOK.lay,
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
                <Fr n={2} d={8} /> of this circle is blue. What does the 8 tell you?
              </>
            }
            options={[
              { id: "parts", label: "how many equal parts make the whole circle" },
              { id: "blue", label: "how many parts are blue" },
              { id: "white", label: "how many parts are white" },
            ]}
            answer="parts"
            picture={(m) => still(q3.frames, m === "wrong" ? q3.at.hint : q3.at.ask, "A circle in equal parts, 2 blue")}
            showPicture={<GeoShow frames={q3.frames} from={q3.at.ask} to={q3.at.parts} />}
            why={{ blue: "The top number tells the blue parts. Count all the parts.", white: "Count all the parts, blue and white." }}
            showText="Count all the parts: 8. The bottom number tells how many equal parts make the whole circle."
            praise={
              <>
                Yes! The bottom number tells the <B>equal parts</B>: 8 eighths make the whole circle.
              </>
            }
            look={LOOK.bottom}
            then={[
              {
                prompt: "How many eighths are white?",
                answer: 6,
                tone: "c",
                picture: geoPic(q3.frames, { ask: q3.at.blue, from: q3.at.blue, to: q3.at.white }, "The circle in 8 equal parts"),
                nudge: "Count the white parts only.",
                why: { 2: "2 eighths are blue. Count the white ones.", 8: "That is all the parts. Count the white ones." },
                showText: "Count the white parts: 1, 2, 3, 4, 5, 6. 6 eighths.",
                praise: "Yes! 6 eighths are white.",
                look: LOOK.white,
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
                How many fourths are <A>blue</A>{QM}
              </>
            }
            answer={2}
            tone="a"
            picture={geoPic(q4.frames, { ask: q4.at.ask, from: q4.at.parts, to: q4.at.blue }, "A bar in 4 equal parts, 2 blue")}
            nudge="Count only the blue parts. They can be apart."
            why={{ 4: "That is all the parts. Count only the blue ones.", 1: "Count every blue part. One is at the end." }}
            showText="Count the blue parts: 1, 2. 2 fourths."
            praise="Yes! 2 fourths are blue."
            look={LOOK.blue}
            then={[
              {
                prompt: "Write the fraction that is blue. Top number first.",
                answer: "2/4",
                frac: true,
                picture: geoPic(q4.frames, { ask: q4.at.blue, from: q4.at.blue, to: q4.at.write }, "The bar, 2 parts blue"),
                nudge: "Bottom: the equal parts. Top: the blue parts.",
                why: { "4/2": "You switched the numbers. The bottom number tells the equal parts." },
                showText: "4 equal parts: the bottom number is 4. 2 are blue: the top number is 2.",
                praise: (
                  <>
                    Yes! <Fr n={2} d={4} />.
                  </>
                ),
                look: LOOK.write,
              },
              {
                prompt: "The blue parts are apart. Is it still 2 fourths?",
                answer: "yes",
                options: yesNo,
                picture: geoPic(q4.frames, { ask: q4.at.write, from: q4.at.write, to: q4.at.end }, "The bar, 2 parts blue"),
                nudge: "Count the blue parts. Is each one 1 fourth?",
                why: { no: "Each blue part is 1 fourth. 2 of them make 2 fourths, apart or not." },
                showText: "Each blue part is 1 fourth. The parts are apart. It is still 2 fourths.",
                praise: "Yes! It is still 2 fourths. The parts can be anywhere.",
                look: LOOK.apart,
              },
              {
                // Mr. Lee 2026-12-05 (Q4): the follow-up asks the fact that decides it.
                prompt: "Each blue part is 1 of how many equal parts?",
                answer: 4,
                tone: "b",
                picture: geoPic(q4.frames, { ask: q4.at.end, hint: q4.at.hint, from: q4.at.parts, to: q4.at.each }, "The bar, 2 parts blue"),
                nudge: "Count all the parts, blue and white.",
                why: { 2: "2 parts are blue. Count all the parts.", 1: "Count all the parts, blue and white." },
                showText: "Count the parts: 1, 2, 3, 4. Each blue part is 1 of 4 equal parts.",
                praise: "Yes! Each blue part is 1 fourth.",
                look: LOOK.parts,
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
// EXPLORE: the Watch, then "Now you try" (decision 7): pick the equal parts and
// shade 2 thirds. A wrong try says what to fix.
// ============================================================================

function NowTry() {
  const [fb, setFb] = useState<{ good: boolean; text: string } | null>(null);
  const [key, setKey] = useState(0);
  return (
    <div {...lookHereSpot("u1-try")} className="ff-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Show <Fr n={2} d={3} />. Pick the equal parts. Tap parts to shade them blue.
      </ReadAloud>
      <Shade
        key={key}
        ds={[...DENOMS]}
        onCheck={(d, n) => {
          const why = shadeWhy(2, 3, d, n);
          setFb(why ? { good: false, text: why } : { good: true, text: "Yes! 3 equal parts, 2 blue. That is 2 thirds." });
        }}
      />
      {fb && (
        <ReadAloud as="p" className={`feedback ${fb.good ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
          {fb.text}
        </ReadAloud>
      )}
      {fb?.good && (
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            setKey((k) => k + 1);
            setFb(null);
          }}
        >
          Start over
        </button>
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
      {(introActive || showCheck) && <FractionCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE. Every kind has a typed step; fractions are typed in stacked boxes;
// Yes / No answers are drawn half and half; "a parts of size 1 / b" (3.NF.1)
// has its own draws, some with no picture until help.
// ============================================================================

export const FRACTION_BUCKETS = ["unit", "nonunit", "build", "trap"] as const;
type Bucket = (typeof FRACTION_BUCKETS)[number];

const switched = (n: number, d: number) => (a: number, b: number) => (a === d && b === n ? "You switched the numbers. The bottom number tells the equal parts." : null);

const fracStep = (n: number, d: number, base: Omit<RatioStep, "kind" | "answer" | "stacked" | "tones">, thing = "bar"): RatioStep => ({
  ...base,
  kind: "ratio",
  answer: [n, d],
  stacked: true,
  tones: ["a", "b"],
  equivalentHint: `That is the same amount, but this ${thing} has ${d} equal parts. Use ${d} for the bottom number.`,
  diagnose: base.diagnose ?? switched(n, d),
});

/** Name 1 part: count the equal parts, then write 1 / d. */
function unitProblem(): Problem {
  const d = pick([...DENOMS]);
  const isPie = Math.random() < 0.4;
  const i = Math.floor(Math.random() * d);
  const f = nameFrames(d, [i], { pie: isPie });
  const thing = isPie ? "circle" : "bar";
  return {
    title: "Name 1 part",
    bucket: "unit",
    story: <>This {thing} has equal parts. 1 part is blue.</>,
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hint, from: f.at.ask, to: f.at.parts }, label: `A ${thing} in equal parts` },
      { frames: f.frames, plan: { ask: f.at.parts, from: f.at.parts, to: f.at.write }, label: `The ${thing}, 1 part blue` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <B>equal parts</B>{QM}
          </>
        ),
        hint: "Count every part once, blue and white.",
        showMe: `Count the parts: ${nums(d)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.parts),
        explain: `${d} equal parts.`,
        answer: d,
        tone: "b",
        diagnose: (v) => (v === 1 ? "1 part is blue. Count all the parts." : v === d - 1 ? "Count the blue part too." : null),
      },
      fracStep(1, d, {
        prompt: "Write the blue part as a fraction. Top number first.",
        hint: "The bottom number tells the equal parts. The top number tells the blue parts.",
        showMe: `${d} equal parts: bottom ${d}. 1 is blue: top 1.`,
        showMeHoldMs: playMs(f.frames, f.at.parts, f.at.write),
        explain: `1 ${one(d)}.`,
      }, thing),
    ],
    wrapUp: (
      <>
        The blue part is <Fr n={1} d={d} />: 1 of {d} equal parts.
      </>
    ),
  };
}

const PEOPLE = ["Ana", "Ben", "Kim", "Luis", "Maya", "Sam"];
// Round 1 (E1-18, Claude's call): "garden" → "paper strip", "board" → "cracker".
const THINGS = ["bar", "ribbon", "paper strip", "sandwich", "cracker"];

/** (n, d) with 2 ≤ n ≤ d − 1, d in 3, 4, 6, 8 (round 2 C2-03: "2 blue" and "1 left" were 48%). */
const nonunitPair = (): [number, number] => {
  // d is 3, 4, 6 or 8 at 15%, 20%, 30%, 35%, then n is even from 2 to d − 1:
  // no bottom number above 35% and no top number (or "how many left") above
  // about 38% (round 2 C2-03; a flat pair list put d = 8 at 46%).
  const u = Math.random();
  const d = u < 0.15 ? 3 : u < 0.35 ? 4 : u < 0.65 ? 6 : 8;
  return [2 + Math.floor(Math.random() * (d - 2)), d];
};

/** More than 1 part: count the blue parts, then write n / d. Some draws are "n parts of size 1 / d" in words only. */
function nonunitProblem(): Problem {
  const [n, d] = nonunitPair();
  const words = Math.random() < 0.35;
  const apart = !words && Math.random() < 0.3;
  const blue = apart ? shuffle(Array.from({ length: d }, (_, i) => i)).slice(0, n).sort((a, b) => a - b) : Array.from({ length: n }, (_, i) => i);
  const f = nameFrames(d, blue);
  if (words && Math.random() < 0.5) {
    // Round 1 C1-10: the reverse, as the Test asks it ("Each part is 1/6. How many parts make 4/6?").
    const who = pick(PEOPLE);
    const thing = pick(THINGS);
    return {
      title: "Parts of the same size",
      bucket: "nonunit",
      story: (
        <>
          {who} cuts a {thing} into equal parts. Each part is <Fr n={1} d={d} /> of the {thing}. {who} takes <Fr n={n} d={d} /> of the {thing}.
        </>
      ),
      visual: ffSteps([
        { frames: f.frames, plan: { ask: f.at.ask, from: f.at.blue, to: f.at.write }, label: `A ${thing} in equal parts`, wordFirst: true },
        { frames: f.frames, plan: { ask: f.at.blue, from: f.at.blue, to: f.at.white }, label: `Parts of the ${thing}`, wordFirst: true },
      ]),
      steps: [
        {
          kind: "number",
          prompt: `How many parts does ${who} take?`,
          hint: (
            <>
              The top number counts the parts {who} takes. Each part is <Fr n={1} d={d} />.
            </>
          ),
          showMe: `${cap(fw(n, d))} is ${n} parts. Each part is 1 ${one(d)}.`,
          showMeHoldMs: playMs(f.frames, f.at.blue, f.at.write),
          explain: `${n} parts.`,
          answer: n,
          tone: "a",
          diagnose: (v) => (v === d ? `That is all the parts of the ${thing}. How many does ${who} take?` : v === 1 ? "Look at the top number. It counts the parts." : null),
        },
        {
          kind: "number",
          prompt: `How many parts are left?`,
          hint: `${d} parts make the whole ${thing}. ${who} takes ${n}.`,
          showMe: `${d} parts in all. Take away ${n}. Count what is left: ${nums(d - n)}.`,
          showMeHoldMs: playMs(f.frames, f.at.blue, f.at.white),
          explain: `${d - n} ${d - n === 1 ? "part is" : "parts are"} left.`,
          answer: d - n,
          tone: "c",
          diagnose: (v) => (v === n ? `${who} takes ${n}. How many are left?` : v === d ? `That is all the parts. ${who} takes some.` : null),
        },
      ],
      wrapUp: (
        <>
          {n} parts. Each part is <Fr n={1} d={d} />. That makes <Fr n={n} d={d} />.
        </>
      ),
    };
  }
  if (words) {
    const who = pick(PEOPLE);
    const thing = pick(THINGS);
    return {
      title: "Parts of the same size",
      bucket: "nonunit",
      story: (
        <>
          {who} cuts a {thing} into equal parts. Each part is <Fr n={1} d={d} /> of the {thing}. {who} takes <A>{n} parts</A>.
        </>
      ),
      visual: ffSteps([
        { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.parts }, label: `A ${thing} in equal parts`, wordFirst: true },
        { frames: f.frames, plan: { ask: f.at.blue, from: f.at.blue, to: f.at.write }, label: `Parts of the ${thing}`, wordFirst: true },
      ]),
      steps: [
        {
          kind: "number",
          prompt: (
            <>
              How many <B>equal parts</B> make the whole {thing}{QM}
            </>
          ),
          hint: (
            <>
              Each part is <Fr n={1} d={d} />. The bottom number tells how many equal parts.
            </>
          ),
          showMe: `Each part is 1 ${one(d)}. ${d} ${many(d)} make the whole ${thing}.`,
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.parts),
          explain: `${d} equal parts.`,
          answer: d,
          tone: "b",
          diagnose: (v) => (v === n ? `${who} takes ${n} parts. How many parts make the whole ${thing}?` : v === 1 ? "1 is the top number. Look at the bottom number." : null),
        },
        fracStep(
          n,
          d,
          {
            prompt: `What fraction of the ${thing} does ${who} take? Top number first.`,
            hint: `Each part is 1 ${one(d)}. The top number counts the parts ${who} takes.`,
            showMe: `${n} parts. Each part is 1 ${one(d)}. That makes ${fw(n, d)}.`,
            showMeHoldMs: playMs(f.frames, f.at.blue, f.at.write),
            explain: `${cap(fw(n, d))}.`,
          },
          thing
        ),
      ],
      wrapUp: (
        <>
          {n} parts. Each part is <Fr n={1} d={d} />. That makes <Fr n={n} d={d} />.
        </>
      ),
    };
  }
  return {
    title: "Count the parts",
    bucket: "nonunit",
    story: <>This bar has {d} equal parts.</>,
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.each, to: f.at.blue }, label: `A bar in ${d} equal parts` },
      { frames: f.frames, plan: { ask: f.at.blue, from: f.at.blue, to: f.at.end }, label: `The bar, ${n} parts blue` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many parts are <A>blue</A>{QM}
          </>
        ),
        hint: apart ? "Count only the blue parts. Some are apart." : "Count only the blue parts.",
        showMe: `Count the blue parts: ${nums(n)}.`,
        showMeHoldMs: playMs(f.frames, f.at.each, f.at.blue),
        explain: `${n} blue parts.`,
        answer: n,
        tone: "a",
        diagnose: (v) => (v === d ? "That is all the parts. Count only the blue ones." : v === d - n ? "That counts the white parts. Count the blue ones." : null),
      },
      fracStep(n, d, {
        prompt: (
          <>
            Each blue part is <Fr n={1} d={d} />. Write the fraction that is blue. Top number first.
          </>
        ),
        hint: `The bottom number tells the equal parts: ${d}.`,
        showMe: `${d} equal parts: bottom ${d}. ${n} are blue: top ${n}.`,
        showMeHoldMs: playMs(f.frames, f.at.blue, f.at.end),
        explain: `${cap(fw(n, d))}.`,
      }),
    ],
    wrapUp: (
      <>
        {n} parts. Each part is <Fr n={1} d={d} />. That makes <Fr n={n} d={d} />.
      </>
    ),
  };
}

/** Show n / d: pick the equal parts, shade n of them (the student shades), then count the white parts. */
function buildProblem(): Problem {
  const d = pick([3, 4, 6, 8]);
  const n = 1 + Math.floor(Math.random() * (d - 1));
  const f = nameFrames(d, Array.from({ length: n }, (_, i) => i), { white: true, fill: true });
  return {
    title: "Show the fraction",
    bucket: "build",
    story: (
      <>
        Show <Fr n={n} d={d} /> on the bar.
      </>
    ),
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.each, from: f.at.parts, to: f.at.blue }, label: `A bar in ${d} equal parts`, wordFirst: true },
      { frames: f.frames, plan: { ask: f.at.blue, from: f.at.blue, to: f.at.white }, label: `The bar, ${n} ${n === 1 ? "part" : "parts"} blue` },
    ]),
    steps: [
      {
        kind: "custom",
        prompt: (
          <>
            Pick <B>{d} equal parts</B>. Then shade <A>{n}</A> blue.
          </>
        ),
        hint: `The bottom number ${d} tells the equal parts. The top number ${n} tells how many to shade blue.`,
        showMe: `Make ${d} equal parts. Shade ${n} of them blue.`,
        showMeHoldMs: playMs(f.frames, f.at.parts, f.at.blue),
        explain: `${d} equal parts, ${n} blue.`,
        resultText: `${n}/${d}`,
        render: (onDone, onWrong) => (
          <Shade
            ds={[...DENOMS]}
            onCheck={(gd, gn) => {
              const why = shadeWhy(n, d, gd, gn);
              if (why) onWrong(why);
              else onDone();
            }}
          />
        ),
      },
      {
        kind: "number",
        prompt: "How many parts are white?",
        hint: `${d} parts in all. ${n} ${n === 1 ? "is" : "are"} blue.`,
        showMe: `Count the white parts: ${nums(d - n)}.`,
        showMeHoldMs: playMs(f.frames, f.at.blue, f.at.white),
        explain: `${d - n} ${d - n === 1 ? "part is" : "parts are"} white.`,
        answer: d - n,
        tone: "c",
        diagnose: (v) => (v === n ? "That counts the blue parts. Count the white ones." : null),
      },
    ],
    wrapUp: (
      <>
        <Fr n={n} d={d} /> is blue. <Fr n={d - n} d={d} /> is white.
      </>
    ),
  };
}

const yn = (yes: boolean) => pictureChoice({ prompt: "", hint: "", explain: "" }, [["Yes", "Yes"], ["No", "No"]], yes ? 0 : 1);

/** Equal or not (half and half): count the parts, then "Is the blue part 1 …?". */
function trapProblem(): Problem {
  const d = pick([2, 3, 4, 6]);
  const equal = Math.random() < 0.5;
  const f = unequalFrames(d, equal, { variant: Math.floor(Math.random() * 2) });
  const nm = one(d);
  return {
    title: "Equal parts?",
    bucket: "trap",
    story: <>Look at the parts of this bar.</>,
    visual: ffSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.count }, label: `A bar in ${d} parts` },
      { frames: f.frames, plan: { ask: f.at.count, from: f.at.count, to: f.at.name }, label: `A bar in ${d} parts`, choice: true },
      { frames: f.frames, plan: { ask: f.at.name, from: f.at.count, to: f.at.lay }, label: `A bar in ${d} parts` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: "How many parts?",
        hint: "Count each part once.",
        showMe: `Count the parts: ${nums(d)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
        explain: `${d} parts.`,
        answer: d,
        tone: "c",
      },
      {
        ...yn(equal),
        prompt: `Is the blue part 1 ${nm}?`,
        hint: "Are the parts equal? Lay one part on the next one.",
        showMe: equal ? `Lay 1 ${nm} on the blue part. It fits.` : `Lay 1 ${nm} on the blue part. It does not fit.`,
        showMeHoldMs: playMs(f.frames, f.at.count, f.at.name),
        explain: equal ? `Yes. The parts are equal. The blue part is 1 ${nm}.` : `No. The parts are not equal.`,
      },
      {
        // Mr. Lee 2026-12-05 (rule page Q4): the follow-up asks the fact that decides it.
        kind: "number",
        prompt: `1 ${nm} is 1 of how many equal parts?`,
        hint: `Cut 1 whole into ${many(d)}. How many equal parts?`,
        showMe: `1 ${nm} is 1 of ${d} equal parts.`,
        showMeHoldMs: playMs(f.frames, f.at.count, f.at.lay),
        explain: `${d} equal parts.`,
        answer: d,
        tone: "b",
        diagnose: (v) => (v === 1 ? "That is 1 part. How many equal parts make the whole?" : null),
      },
    ],
    wrapUp: equal ? (
      <>
        The parts are equal. The blue part is <Fr n={1} d={d} />.
      </>
    ) : (
      `The parts are not equal. The blue part is not 1 ${nm}.`
    ),
  };
}

export function fractionProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...FRACTION_BUCKETS]);
  if (bucket === "nonunit") return nonunitProblem();
  if (bucket === "build") return buildProblem();
  if (bucket === "trap") return trapProblem();
  return unitProblem();
}

function Preview() {
  const f = useMemo(() => nameFrames(4, [0, 1, 2], { showFr: true }), []);
  return <div className="ff-preview">{still(f.frames, f.at.write, "A bar in 4 equal parts, 3 blue")}</div>;
}

export const whatAFractionIs: Unit = {
  id: "whatAFractionIs",
  title: "What a Fraction Is",
  goal: "Cut 1 whole bar into equal parts. Count the parts. Write the fraction, like 3 fourths.",
  standard: "3.NF.1",
  keyIdea: (
    <>
      <p>
        A fraction counts <B>equal parts</B> of 1 <C>whole</C>.
      </p>
      <p>
        The <B>bottom number</B> tells the equal parts in 1 whole. The <A>top number</A> tells the parts we count.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Name 1 part", make: () => unitProblem(), buckets: ["unit"] },
    { label: "Count the parts", make: () => nonunitProblem(), buckets: ["nonunit"] },
    { label: "Show the fraction", make: () => buildProblem(), buckets: ["build"] },
    { label: "Equal parts?", make: () => trapProblem(), buckets: ["trap"] },
  ],
  requiredBuckets: [...FRACTION_BUCKETS],
  test: whatAFractionIsTest,
};
