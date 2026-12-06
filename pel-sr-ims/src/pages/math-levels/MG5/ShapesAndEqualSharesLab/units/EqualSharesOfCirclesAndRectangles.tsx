import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, TypeCheck } from "../../../shared/components/KCheck";
import { Segmented } from "../../../shared/engine/controls";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, B, G, PAPER, GeoPlay, geoPic, geoSteps, playMs, still } from "../diagrams/ses";
import {
  NWord,
  SHARE_NAME,
  acrossAndCornerFrames,
  compareFrames,
  makeTwoWays,
  makeWhole,
  notThirdsFrames,
  sameSizeFrames,
  sharesFrames,
  thirdsFrames,
  twoWaysFrames,
  whichBiggerFrames,
  type Whole,
} from "../diagrams/scenes3";
import { equalSharesTest } from "./EqualSharesOfCirclesAndRectanglesTest";

// ============================================================================
// WATCH (approved mockup, Unit 3): Thirds of a circle · Same size, new shape
// (pair), then the tabs Not thirds and Which is bigger?. "Equal shares"
// (decision 2), "fourths" with one "We also say quarters." (decision 3), a
// small stacked 1 over 3 in the Thirds Watch only (decision 4), each share
// its own color (decision 5).
// ============================================================================

// Check numbers are kept off the Watch answers (Watch: a circle in 3 thirds;
// two squares in halves; 3 unequal parts; halves, thirds, fourths. Check: a
// circle in fourths; 3 unequal parts of another size; halves two ways;
// halves and thirds of a pizza).
// Look here lines never say the step's answer (round 1, SHC1-05 / SHC1-15 / SHE1-20 / SHE1-29).
const LOOK = {
  apart: { target: "u3-apart", label: "Watch: Thirds of a circle, the shares", say: "Look here. Pull the shares apart. Count them." },
  wholeCount: { target: "u3-apart", label: "Watch: Thirds of a circle, the shares", say: "Look here. Count the shares. They make the whole circle." },
  name: { target: "u3-name", label: "Watch: Thirds of a circle, the name", say: "Look here. Count the shares. Then name them." },
  ssCount: { target: "u3-ss-middle", label: "Watch: Same size, new shape, the parts", say: "Look here. Count the parts of one square." },
  sameSize: { target: "u3-samesize", label: "Watch: Same size, new shape", say: "Look here. Cut the blue triangle. Turn the small part. Lay it on the other blue part." },
  ntCount: { target: "u3-nt-count", label: "Watch: Not thirds, the parts", say: "Look here. Count each part once." },
  notThirds: { target: "u3-notthirds", label: "Watch: Not thirds", say: "Look here. Lay one part on the next one. Does it fit?" },
  bigger: { target: "u3-bigger", label: "Watch: Which is bigger?", say: "Look here. Lay a third on a half." },
};

function Watch() {
  const ex = useMemo(() => ({ th: thirdsFrames(), ss: sameSizeFrames(), nt: notThirdsFrames(), wb: whichBiggerFrames() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Thirds of a circle and Same size, new shape"
      examples={[
        {
          id: "thirds",
          label: "Thirds of a circle",
          frames: ex.th.frames,
          spot: LOOK.apart.target,
          lookFrom: ex.th.at.apart,
          moreSpots: [{ spot: LOOK.name.target, lookFrom: ex.th.at.thirds }],
        },
        {
          id: "samesize",
          label: "Same size, new shape",
          frames: ex.ss.frames,
          spot: LOOK.sameSize.target,
          lookFrom: ex.ss.at.turn,
          moreSpots: [{ spot: LOOK.ssCount.target, lookFrom: ex.ss.at.middle }],
        },
        {
          id: "notthirds",
          label: "Not thirds",
          frames: ex.nt.frames,
          spot: LOOK.notThirds.target,
          lookFrom: ex.nt.at.lay,
          moreSpots: [{ spot: LOOK.ntCount.target, lookFrom: ex.nt.at.ask }],
        },
        { id: "bigger", label: "Which is bigger?", frames: ex.wb.frames, spot: LOOK.bigger.target, lookFrom: ex.wb.at.lay },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (approved list): one question at a time; each
// finishes the problem (count, then name or compare).
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];
const SHARE_OPTIONS = [
  { id: "half", label: "a half" },
  { id: "third", label: "a third" },
  { id: "fourth", label: "a fourth" },
];

const Q1: Whole = { cut: "circle", n: 4, x: 45, y: 15, w: 170 };
const Q2: Whole = { cut: "stripesV", n: 3, fr: [0.18, 0.5, 0.32], x: 30, y: 40, w: 200, h: 120 };
// Q2's twin (Mr. Lee 2026-12-04, SHC1-14): Yes or No at random, this lab only.
const Q2_TWIN_YES: Whole = { cut: "stripesH", n: 3, x: 50, y: 15, w: 160, h: 170 };
const Q2_TWIN_NO: Whole = { cut: "stripesH", n: 3, fr: [0.22, 0.46, 0.32], x: 50, y: 15, w: 160, h: 170 };

function SharesCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => sharesFrames(Q1, { W: 260, H: 200, thing: "circle" }), []);
  const q2 = useMemo(() => sharesFrames(Q2, { W: 260, H: 200, word: "parts", thing: "rectangle" }), []);
  // Each Yes / No twin's answer is drawn once per visit (SHC1-14).
  const yes2 = useMemo(() => Math.random() < 0.5, []);
  const yes3 = useMemo(() => Math.random() < 0.5, []);
  const q2t = useMemo(() => sharesFrames(yes2 ? Q2_TWIN_YES : Q2_TWIN_NO, { W: 260, H: 200, word: "parts", thing: "rectangle" }), [yes2]);
  const q3 = useMemo(() => acrossAndCornerFrames(), []);
  const q3t = useMemo(() => {
    const L: Whole = yes3 ? { cut: "stripesH", n: 2, x: 20, y: 20, w: 120, h: 120 } : { cut: "stripesV", n: 2, x: 20, y: 20, w: 120, h: 120 };
    const R: Whole = yes3 ? { cut: "diag", n: 2, x: 190, y: 20, w: 120, h: 120 } : { cut: "stripesH", n: 2, fr: [0.3, 0.7], x: 190, y: 20, w: 120, h: 120 };
    return twoWaysFrames(L, R);
  }, [yes3]);
  const q4 = useMemo(() => compareFrames(2, 3, "circle"), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="This circle has equal shares. How many equal shares?"
            answer={4}
            tone="c"
            picture={geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.hintCount, from: q1.at.ask, to: q1.at.count }, "A circle cut into equal shares")}
            nudge="Count each share once."
            why={{ 3: "Count every share. Go around once.", 5: "Count each share only once." }}
            showText="Watch: 1, 2, 3, 4. 4 equal shares."
            praise="Yes! 4 equal shares."
            look={LOOK.apart}
            then={[
              {
                prompt: "What is each share?",
                answer: "fourth",
                options: SHARE_OPTIONS,
                picture: geoPic(q1.frames, { ask: q1.at.count, from: q1.at.count, to: q1.at.name }, "The circle in 4 equal shares"),
                nudge: "4 equal shares. What are they called?",
                why: { half: "A half is 1 of 2 equal shares. This circle has 4.", third: "A third is 1 of 3 equal shares. This circle has 4." },
                showText: "4 equal shares are fourths. Each share is a fourth.",
                praise: (
                  <>
                    Yes! Each share is <A>a fourth</A>.
                  </>
                ),
                look: LOOK.name,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="Look at this rectangle. How many parts?"
            answer={3}
            tone="c"
            picture={geoPic(q2.frames, { ask: q2.at.ask, hint: q2.at.hintCount, from: q2.at.ask, to: q2.at.count }, "A rectangle cut into parts")}
            nudge="Count each part once."
            why={{ 2: "Count every part.", 4: "Count each part only once." }}
            showText="Watch: 1, 2, 3. 3 parts."
            praise="Yes! 3 parts."
            look={LOOK.ntCount}
            then={[
              {
                prompt: "Are they thirds?",
                answer: "no",
                options: yesNo,
                picture: geoPic(q2.frames, { ask: q2.at.count, hint: q2.at.hintLay, from: q2.at.count, to: q2.at.name }, "The rectangle in 3 parts"),
                nudge: "Thirds are 3 equal shares. Lay one part on the next one.",
                why: {
                  yes: (
                    <>
                      Lay the <A>blue part</A> on the <B>orange part</B>. Look for a gap.
                    </>
                  ),
                },
                showText: "Lay the blue part on the orange part. It does not fit. They are not thirds.",
                praise: "Right! The parts are not the same size. They are not thirds.",
                look: LOOK.notThirds,
                twin: {
                  prompt: "This rectangle has 3 parts too. Are they thirds?",
                  answer: yes2 ? "yes" : "no",
                  options: yesNo,
                  picture: geoPic(q2t.frames, { ask: q2t.at.ask, hint: q2t.at.hintLay, from: q2t.at.ask, to: q2t.at.name }, "Another rectangle in 3 parts"),
                  nudge: "Lay one part on the next one. Look for a gap.",
                  why: yes2 ? { no: "Lay one part on the next one. Look for a gap." } : { yes: "Lay one part on the next one. Look for a gap." },
                  showText: yes2 ? "Lay the blue part on the orange part. It fits. 3 equal shares are thirds." : "Lay the blue part on the orange part. It does not fit. They are not thirds.",
                  praise: yes2 ? "Yes! 3 equal shares. They are thirds." : "Right! The parts are not the same size. They are not thirds.",
                },
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="Two squares, the same size. How many parts does each one have?"
            answer={2}
            tone="c"
            picture={geoPic(q3.frames, { ask: q3.at.ask, from: q3.at.ask, to: q3.at.count }, "Two squares, the same size, each cut into 2 parts")}
            nudge="Count the parts of one square."
            why={{ 4: "Count the parts of one square.", 1: "Count every part of one square." }}
            showText="Count the parts: 1, 2. Each square has 2 parts."
            praise="Yes! 2 parts each."
            look={LOOK.ssCount}
            then={[
              {
                prompt: (
                  <>
                    Are the two <A>blue parts</A> the same size?
                  </>
                ),
                answer: "yes",
                options: yesNo,
                picture: geoPic(q3.frames, { ask: q3.at.count, hint: q3.at.hint, from: q3.at.count, to: q3.at.layOn }, "The two squares"),
                // Round 2 (SHE2-05): which triangle, and what to lay it on (the Watch's words).
                nudge: (
                  <>
                    Cut the <A>blue triangle</A>. Turn the small part. Lay it on the other <A>blue part</A>.
                  </>
                ),
                why: {
                  no: (
                    <>
                      They look different. Cut the <A>blue triangle</A>. Turn the small part. Lay it on the other <A>blue part</A>.
                    </>
                  ),
                },
                showText: "Cut the blue triangle. Turn the small part. Lay it on the other blue part. It fits.",
                praise: "Yes! Same size. They are halves. Equal shares can have different shapes.",
                look: LOOK.sameSize,
                twin: yes3
                  ? {
                      prompt: "Are both squares cut into halves?",
                      answer: "yes",
                      options: yesNo,
                      picture: geoPic(q3t.frames, { ask: q3t.at.ask, hint: q3t.at.hint, from: q3t.at.ask, to: q3t.at.check }, "Two more squares"),
                      nudge: "Halves are 2 equal shares. Lay one part on the next one.",
                      why: { no: "Lay one part on the next one in each square. Look for a gap." },
                      showText: "Both squares have 2 equal shares. Both are halves.",
                      praise: "Yes! Both are halves. Equal shares can have different shapes.",
                    }
                  : {
                      prompt: "Are both squares cut into halves?",
                      answer: "no",
                      options: yesNo,
                      picture: geoPic(q3t.frames, { ask: q3t.at.ask, hint: q3t.at.hint, from: q3t.at.ask, to: q3t.at.check }, "Two more squares"),
                      nudge: "Halves are 2 equal shares. Lay one part on the next one.",
                      why: {
                        yes: (
                          <>
                            Look at the second square. Lay the <A>blue part</A> on the <B>orange part</B>.
                          </>
                        ),
                      },
                      showText: "In the second square, the parts do not fit. They are not halves.",
                      praise: "Right! The second square's parts are not the same size.",
                      // The opposite case of the step: point at "it does not fit" (SHC1-15).
                      look: LOOK.notThirds,
                    },
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="Two pizzas, the same size. How many thirds make the whole pizza?"
            answer={3}
            tone="c"
            picture={geoPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.countB }, "Two pizzas, the same size, one in halves, one in thirds")}
            nudge="Count the thirds."
            why={{ 2: "You counted the halves. Count the thirds.", 1: "A third is one share. Count them all." }}
            showText="Count the thirds: 1, 2, 3. 3 thirds make the whole."
            praise="Yes! 3 thirds make the whole pizza."
            look={LOOK.wholeCount}
            then={[
              {
                prompt: (
                  <>
                    Which is bigger: <A>a half</A> or <G>a third</G>?
                  </>
                ),
                answer: "half",
                options: [
                  { id: "half", label: "a half" },
                  { id: "third", label: "a third" },
                ],
                picture: geoPic(q4.frames, { ask: q4.at.countB, hint: q4.at.hint, from: q4.at.countB, to: q4.at.bigger }, "The two pizzas"),
                nudge: "Lay a third on a half.",
                why: { third: "Lay a third on a half. Which one covers more?" },
                showText: "Lay a third on a half. It covers only part. A half is bigger.",
                praise: (
                  <>
                    Yes! <A>A half</A> is bigger. More shares make smaller shares.
                  </>
                ),
                look: LOOK.bigger,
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
// EXPLORE: the Watch, then "Now you try" (decision 6: pick the cut that makes
// 3 equal shares, from 3 cuts).
// ============================================================================

type TryCut = { id: string; wh: Whole; kind: "thirds" | "notEqual" | "fourths" };

const TRY_CUTS: Record<"rect" | "circle", TryCut[]> = {
  rect: [
    { id: "r1", wh: { cut: "stripesV", n: 3, fr: [0.2, 0.3, 0.5], x: 30, y: 40, w: 200, h: 120 }, kind: "notEqual" },
    { id: "r2", wh: { cut: "stripesV", n: 3, x: 30, y: 40, w: 200, h: 120 }, kind: "thirds" },
    { id: "r3", wh: { cut: "stripesH", n: 4, x: 30, y: 40, w: 200, h: 120 }, kind: "fourths" },
  ],
  circle: [
    { id: "c1", wh: { cut: "circle", n: 4, x: 45, y: 15, w: 170 }, kind: "fourths" },
    { id: "c2", wh: { cut: "circle", n: 3, fr: [0.22, 0.5, 0.28], x: 45, y: 15, w: 170 }, kind: "notEqual" },
    { id: "c3", wh: { cut: "circle", n: 3, x: 45, y: 15, w: 170 }, kind: "thirds" },
  ],
};

function NowTry() {
  const [shape, setShape] = useState<"rect" | "circle">("rect");
  const [picked, setPicked] = useState<string | null>(null);
  const cuts = TRY_CUTS[shape];
  const plain = useMemo(() => cuts.map((c) => sharesFrames(c.wh, { W: 260, H: 200, oneColor: PAPER })), [cuts]);
  const chosen = cuts.find((c) => c.id === picked) ?? null;
  const play = useMemo(() => (chosen ? sharesFrames(chosen.wh, { W: 260, H: 200, word: chosen.kind === "notEqual" ? "parts" : "shares", thing: shape === "rect" ? "rectangle" : "circle" }) : null), [chosen, shape]);
  return (
    <div {...lookHereSpot("u3-try")} className="seas-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Which cut makes 3 equal shares?
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Shape"
          value={shape}
          onChange={(s) => {
            setShape(s);
            setPicked(null);
          }}
          options={[
            { id: "rect", label: "Rectangle" },
            { id: "circle", label: "Circle" },
          ]}
        />
      </div>
      <div className="seas-cut-options choices" role="group" aria-label="Three cuts">
        {cuts.map((c, i) => (
          <button key={c.id} type="button" className="choice choice-pic" aria-pressed={picked === c.id} aria-label={`Cut ${i + 1}`} onClick={() => setPicked(c.id)} >
            <div style={{ width: 130 }}>{still(plain[i].frames, 0, `Cut ${i + 1}`)}</div>
          </button>
        ))}
      </div>
      {chosen && play && (
        <>
          <div style={{ maxWidth: 300 }}>
            <GeoPlay key={chosen.id} frames={play.frames} from={play.at.ask} to={chosen.kind === "fourths" ? play.at.count : play.at.name} />
          </div>
          <ReadAloud as="p" className={`feedback ${chosen.kind === "thirds" ? "good" : "bad"}`} style={{ margin: 0 }}>
            {chosen.kind === "thirds" ? (
              <>
                Yes! 3 equal shares. Each share is <A>a third</A>.
              </>
            ) : chosen.kind === "fourths" ? (
              "That cut makes 4 equal shares. Find 3 equal shares."
            ) : (
              "3 parts, but not the same size. They are not thirds."
            )}
          </ReadAloud>
        </>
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
      {(introActive || showCheck) && <SharesCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const SHARES_BUCKETS = ["name", "unequal", "sameWhole", "compare"] as const;
type Bucket = (typeof SHARES_BUCKETS)[number];

const cap = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;
const nums = (n: number) => Array.from({ length: n }, (_, i) => i + 1).join(", ");
const ONE_OF = ["a half", "a third", "a fourth"];
const thingOf = (wh: Whole) => (wh.cut === "circle" ? "circle" : (wh.h ?? wh.w) === wh.w ? "square" : "rectangle");

/** Equal shares: count them, then name one share. */
function nameProblem(): Problem {
  const n = pick([2, 3, 4]);
  const wh = makeWhole(n, Math.random() < 0.4 ? "circle" : "rect", true);
  const thing = thingOf(wh);
  const f = sharesFrames(wh, { W: 260, H: 200, thing });
  const nm = SHARE_NAME[n];
  return {
    title: "Name the share",
    bucket: "name",
    story: <>This {thing} has equal shares.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hintCount, from: f.at.ask, to: f.at.count }, label: `A ${thing} cut into equal shares` },
      { frames: f.frames, plan: { ask: f.at.count, from: f.at.count, to: f.at.name }, label: `The ${thing}` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: "How many equal shares?",
        hint: "Count each share once.",
        showMe: `Count the shares: ${nums(n)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
        explain: `${n} equal shares.`,
        answer: n,
        tone: "c",
      },
      choice(
        {
          prompt: "What is each share?",
          hint: `${n} equal shares. What are they called?`,
          showMe: `${n} equal shares are ${nm.many}. Each share is ${nm.one}.`,
          showMeHoldMs: playMs(f.frames, f.at.count, f.at.name),
          explain: `${n} equal shares: each is ${nm.one}.`,
        },
        nm.one,
        ONE_OF.filter((o) => o !== nm.one)
      ),
    ],
    wrapUp: (
      <>
        {n} equal shares. Each share is <A>{nm.one}</A>. {n} {nm.many} make the whole {thing}.
      </>
    ),
  };
}

/** Parts that may or may not be equal (half Yes, half No): count, then "are they …?". */
function unequalProblem(): Problem {
  const n = pick([2, 3, 4]);
  const yes = Math.random() < 0.5;
  const wh = makeWhole(n, Math.random() < 0.4 ? "circle" : "rect", yes);
  const thing = thingOf(wh);
  const f = sharesFrames(wh, { W: 260, H: 200, word: "parts", thing });
  const nm = SHARE_NAME[n];
  return {
    title: "Equal or not?",
    bucket: "unequal",
    story: <>Look at the parts of this {thing}.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hintCount, from: f.at.ask, to: f.at.count }, label: `A ${thing} cut into parts` },
      { frames: f.frames, plan: { ask: f.at.count, hint: f.at.hintLay, from: f.at.count, to: f.at.name }, label: `The ${thing}` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: "How many parts?",
        hint: "Count each part once.",
        showMe: `Count the parts: ${nums(n)}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
        explain: `${n} parts.`,
        answer: n,
        tone: "c",
      },
      choice(
        {
          prompt: `Are they ${nm.many}?`,
          hint: `${cap(nm.many)} are ${n} equal shares. Lay one part on the next one.`,
          showMe: yes ? "Lay one part on the next one. It fits." : "Lay one part on the next one. It does not fit.",
          showMeHoldMs: playMs(f.frames, f.at.count, f.at.name),
          explain: yes ? `Yes. ${n} equal shares are ${nm.many}.` : `No. The parts are not the same size.`,
        },
        yes ? "Yes" : "No",
        [yes ? "No" : "Yes"]
      ),
    ],
    wrapUp: yes ? `${n} equal shares. They are ${nm.many}.` : `${n} parts, but not the same size. They are not ${nm.many}.`,
  };
}

/** Two same squares cut two ways (half Yes, half No): count, then "both …?". */
function sameWholeProblem(): Problem {
  const n = pick([2, 4] as const);
  const yes = Math.random() < 0.5;
  const [L, R] = makeTwoWays(n, yes);
  const f = twoWaysFrames(L, R);
  const nm = SHARE_NAME[n];
  return {
    title: "Same size, new shape",
    bucket: "sameWhole",
    story: <>Two squares. They are the same size.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.count }, label: "Two squares, the same size, cut two ways" },
      { frames: f.frames, plan: { ask: f.at.count, hint: f.at.hint, from: f.at.count, to: f.at.check }, label: "The two squares" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: "How many parts does each square have?",
        hint: "Count the parts of one square.",
        showMe: `Count: ${nums(n)}. ${n} parts each.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.count),
        explain: `${n} parts each.`,
        answer: n,
        tone: "c",
      },
      choice(
        {
          prompt: `Are both squares cut into ${nm.many}?`,
          hint: `${cap(nm.many)} are ${n} equal shares. The shapes can look different.`,
          showMe: yes ? "The parts look different, but they are the same size." : "In one square the parts are not the same size.",
          showMeHoldMs: playMs(f.frames, f.at.count, f.at.check),
          explain: yes ? `Yes. Both are ${nm.many}. Equal shares can have different shapes.` : `No. One square's parts are not equal shares.`,
        },
        yes ? "Yes" : "No",
        [yes ? "No" : "Yes"]
      ),
    ],
    wrapUp: yes ? `Both squares have ${n} equal shares. Equal shares can have different shapes.` : `One square's parts are not the same size. They are not ${nm.many}.`,
  };
}

/**
 * Two same wholes in a and b equal shares: how many b-shares make the whole,
 * then which share is bigger, or (round 1, SHC1-10) smaller, so "always pick
 * the half" no longer wins (half words first).
 */
function compareProblem(): Problem {
  const [a, b] = shuffle([2, 3, 4]).slice(0, 2);
  const shape = Math.random() < 0.5 ? "circle" : "rectangle";
  const words = Math.random() < 0.5;
  const smaller = Math.random() < 0.5;
  const f = compareFrames(a, b, shape, smaller ? "smaller" : "bigger");
  const big = Math.min(a, b);
  const small = Math.max(a, b);
  const right = smaller ? small : big;
  const other = smaller ? big : small;
  const word = smaller ? "smaller" : "bigger";
  // Round 2 (SHE2-04): each word keeps its own plural ("sandwiches", not "sandwichs").
  const t = shape === "circle" ? pick([{ one: "pizza", many: "pizzas" }, { one: "pie", many: "pies" }]) : pick([{ one: "cake", many: "cakes" }, { one: "sandwich", many: "sandwiches" }]);
  const thing = t.one;
  const many = (n: number) => <NWord n={n}>{SHARE_NAME[n].many}</NWord>;
  const one = (n: number) => <NWord n={n}>{SHARE_NAME[n].one}</NWord>;
  return {
    title: `Which is ${word}?`,
    bucket: "compare",
    story: (
      <>
        Two {t.many}, the same size. One is cut into {many(a)}. The other is cut into {many(b)}.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.countB }, label: `Two ${t.many}, the same size`, wordFirst: words },
      { frames: f.frames, plan: { ask: f.at.countB, hint: f.at.hint, from: f.at.countB, to: f.at.bigger }, label: `Two ${t.many}, the same size`, wordFirst: words },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many {many(b)} make the whole {thing}?
          </>
        ),
        hint: `${cap(SHARE_NAME[b].many)}: how many equal shares?`,
        showMe: `Count: ${nums(b)}. ${b} ${SHARE_NAME[b].many} make the whole.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.countB),
        explain: `${b} ${SHARE_NAME[b].many} make the whole.`,
        answer: b,
        tone: "c",
        diagnose: (v) => (v === a ? `You counted the ${SHARE_NAME[a].many}. Count the ${SHARE_NAME[b].many}.` : null),
      },
      choice(
        {
          prompt: (
            <>
              Which is {word}: {one(a)} or {one(b)}?
            </>
          ),
          hint: `Lay ${SHARE_NAME[b].one} on ${SHARE_NAME[a].one}. More shares make smaller shares.`,
          showMe: `${cap(SHARE_NAME[right].one)} is ${word}. More shares make smaller shares.`,
          showMeHoldMs: playMs(f.frames, f.at.countB, f.at.bigger),
          explain: `${cap(SHARE_NAME[right].one)} is ${word}.`,
        },
        SHARE_NAME[right].one,
        [SHARE_NAME[other].one]
      ),
    ],
    wrapUp: (
      <>
        <NWord n={right}>{cap(SHARE_NAME[right].one)}</NWord> is {word}. More shares make smaller shares.
      </>
    ),
  };
}

export function sharesProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...SHARES_BUCKETS]);
  if (bucket === "unequal") return unequalProblem();
  if (bucket === "sameWhole") return sameWholeProblem();
  if (bucket === "compare") return compareProblem();
  return nameProblem();
}

function Preview() {
  const f = useMemo(() => thirdsFrames(), []);
  return still(f.frames, f.at.thirds, "A circle in 3 thirds");
}

export const equalShares: Unit = {
  id: "equalShares",
  title: "Equal Shares: Halves, Thirds, Fourths",
  goal: "Cut circles and rectangles into equal shares. Name halves, thirds and fourths.",
  standard: "2.G.3",
  keyIdea: (
    <>
      <p>Equal shares are the same size. Lay one share on the next one: it fits.</p>
      <p>Count the equal shares to name them.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Name the share", make: () => nameProblem(), buckets: ["name"] },
    { label: "Equal or not?", make: () => unequalProblem(), buckets: ["unequal"] },
    { label: "Same size, new shape", make: () => sameWholeProblem(), buckets: ["sameWhole"] },
    { label: "Which is bigger?", make: () => compareProblem(), buckets: ["compare"] },
  ],
  requiredBuckets: [...SHARES_BUCKETS],
  test: equalSharesTest,
};
