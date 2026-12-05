import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { ShowPlay, StillFrame, checkPic, ofIds, planVisual, showMs, wordFirst } from "../../../shared/anim/StepFrameKit";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Segmented } from "../../../shared/engine/controls";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, B, C } from "../diagrams/mmd";
import { longerFrames, twoUnitsFrames, unitsTrapFrames, type TrapSide } from "../diagrams/scenesLength";
import { INCH_CM, SMALL_THINGS, aOrAn, unitWord } from "../logic";
import { comparingUnitsLengthDifferencesTest } from "./ComparingUnitsLengthDifferencesTest";

// ============================================================================
// WATCH (approved mockup, Unit 2): Same pencil, two units · How much longer? (pair), Look at the units (tab).
// ============================================================================

const W = {
  two: () => twoUnitsFrames(6),
  // Round 1 MMC1-25: 9 − 6 = 3 (no Check answer on screen). MMC1-12: other names than the Check's Ana and Leo.
  longer: () => longerFrames(9, 6),
  trap: () => unitsTrapFrames({ who: "Mia", n: 12, unit: "centimeters" }, { who: "Sam", n: 7, unit: "inches" }, true),
};

const LOOK = {
  inches: { target: "u2-two-in", label: "Watch: Same pencil, two units", say: "Look here. Read the end on the inch ruler." },
  cm: { target: "u2-two-cm", label: "Watch: Same pencil, the centimeter ruler", say: "Look here. Read the end on the centimeter ruler." },
  smaller: { target: "u2-two-units", label: "Watch: 1 inch and 1 centimeter", say: "Look here. Look at 1 inch and 1 centimeter." },
  ends: { target: "u2-longer-ends", label: "Watch: How much longer?", say: "Look here. Find where each one ends." },
  count: { target: "u2-longer-count", label: "Watch: How much longer?, count on", say: "Look here. Start at the end of the shorter one. Count on." },
  units: { target: "u2-trap", label: "Watch: Look at the units", say: "Look here. Look at the units, not just the numbers." },
};

function Watch() {
  const ex = useMemo(() => ({ two: W.two(), lg: W.longer(), trap: W.trap() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Two units and How much longer?"
      examples={[
        {
          id: "two",
          label: "Same pencil, two units",
          frames: ex.two.frames,
          spot: LOOK.inches.target,
          lookFrom: ex.two.at.inches,
          moreSpots: [
            { spot: LOOK.cm.target, lookFrom: ex.two.at.cm },
            { spot: LOOK.smaller.target, lookFrom: ex.two.at.units },
          ],
        },
        { id: "longer", label: "How much longer?", frames: ex.lg.frames, spot: LOOK.ends.target, lookFrom: ex.lg.at.ends, moreSpots: [{ spot: LOOK.count.target, lookFrom: ex.lg.at.count }] },
        { id: "trap", label: "Look at the units", frames: ex.trap.frames, spot: LOOK.units.target, lookFrom: ex.trap.at.units },
      ]}
    />
  );
}

// ============================================================================
// CHECK
// ============================================================================

function UnitsCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => twoUnitsFrames(4, "ribbon"), []);
  const q2 = useMemo(() => longerFrames(10, 2), []);
  const q3 = useMemo(() => longerFrames(14, 9, "blue strip", "orange strip", "centimeters"), []);
  const q4 = useMemo(() => unitsTrapFrames({ who: "Ana", n: 9, unit: "inches" }, { who: "Leo", n: 4, unit: "feet" }), []);
  const q4t = useMemo(() => unitsTrapFrames({ who: "Ana", n: 9, unit: "feet" }, { who: "Leo", n: 4, unit: "inches" }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many <A>inches</A> long is the ribbon?
              </>
            }
            answer={4}
            tone="a"
            picture={checkPic(q1.frames, q1.at.ask, q1.at.inches, ofIds(["o"]))}
            nudge="It starts at 0. Read the end on the inch ruler."
            showText="It ends at 4. 4 inches."
            praise="Yes! 4 inches."
            look={LOOK.inches}
            then={[
              {
                prompt: (
                  <>
                    About how many <B>centimeters</B> long is it?
                  </>
                ),
                answer: 10,
                tone: "b",
                picture: checkPic(q1.frames, q1.at.cmRuler, q1.at.cm, ofIds(["r2"])),
                nudge: "Read the end on the centimeter ruler.",
                why: { 4: "4 is the inches. Read the centimeter ruler." },
                showText: "It ends near 10. About 10 centimeters.",
                praise: "Yes! About 10 centimeters.",
                look: LOOK.cm,
              },
              {
                prompt: "Which unit is smaller?",
                answer: "cm",
                options: [
                  { id: "in", label: <A>inch</A> },
                  { id: "cm", label: <B>centimeter</B> },
                ],
                picture: checkPic(q1.frames, q1.at.cm, q1.at.units),
                nudge: "Smaller units? You need more of them.",
                showText: "1 centimeter is smaller than 1 inch.",
                praise: "Yes! A centimeter is smaller. So you need more of them.",
                look: LOOK.smaller,
                twin: {
                  prompt: "Which unit is bigger?",
                  answer: "in",
                  options: [
                    { id: "in", label: <A>inch</A> },
                    { id: "cm", label: <B>centimeter</B> },
                  ],
                  showText: "1 inch is bigger than 1 centimeter.",
                  praise: "Yes! An inch is bigger. So you need fewer of them.",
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
                Where does the <B>crayon</B> end?
              </>
            }
            answer={2}
            tone="b"
            picture={checkPic(q2.frames, q2.at.ask, q2.at.ends, ofIds(["ob"]))}
            nudge="Find where the crayon ends."
            showText="It ends at 2."
            praise="Yes! 2."
            look={LOOK.ends}
            then={[
              {
                prompt: (
                  <>
                    Where does the <A>pencil</A> end?
                  </>
                ),
                answer: 10,
                tone: "a",
                picture: checkPic(q2.frames, q2.at.ends, q2.at.ends, ofIds(["oa"])),
                nudge: "Find where the pencil ends.",
                showText: "It ends at 10.",
                praise: "Yes! 10.",
                look: LOOK.ends,
              },
              {
                prompt: (
                  <>
                    How many <C>inches</C> longer is the <A>pencil</A>?
                  </>
                ),
                answer: 8,
                tone: "c",
                picture: checkPic(q2.frames, q2.at.ends, q2.at.diff, ofIds(["oa"])),
                nudge: "Start at 2. Count on to 10.",
                why: { 10: "10 is how long the pencil is. How much longer?", 12: "Do not add. Count on from 2 to 10." },
                showText: "Start at 2: 3, 4, 5, 6, 7, 8, 9, 10. That is 8.",
                praise: (
                  <>
                    Yes! 10 − 2 = <C>8</C>.
                  </>
                ),
                look: LOOK.count,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={
              <>
                How much shorter is the <B>orange strip</B> than the <A>blue strip</A>?
              </>
            }
            answer={5}
            tone="c"
            picture={checkPic(q3.frames, q3.at.ends, q3.at.diff, ofIds(["ex"]))}
            nudge="Find both ends. Start at the end of the shorter one and count on."
            why={{ 9: "9 is the orange strip. How much shorter?", 14: "14 is the blue strip. How much shorter?", 23: "Do not add. Count on from 9 to 14." }}
            showText="Start at 9: 10, 11, 12, 13, 14. That is 5."
            praise="Yes! 5 centimeters shorter."
            look={LOOK.count}
            then={[
              {
                prompt: "Which number sentence shows it?",
                answer: "sub",
                options: [
                  { id: "add", label: "14 + 9 = 23" },
                  { id: "sub", label: "14 − 9 = 5" },
                  { id: "back", label: "9 − 5 = 4" },
                ],
                nudge: "Start with the longer one. Take away the shorter one.",
                showText: "14 − 9 = 5.",
                praise: "Yes! 14 − 9 = 5.",
                look: LOOK.count,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={
              <>
                <B>Ana's</B> stick is 9 inches. <A>Leo's</A> stick is 4 feet. Whose is longer?
              </>
            }
            picture={<StillFrame frames={q4.frames} k={q4.at.units} />}
            showPicture={<ShowPlay frames={q4.frames} from={q4.at.units} to={q4.at.rule} />}
            options={[
              { id: "ana", label: <B>Ana's</B> },
              { id: "leo", label: <A>Leo's</A> },
            ]}
            answer="leo"
            why={{ ana: "9 is a bigger number, but look at the units. 1 foot is 12 inches." }}
            showText="4 feet is much longer than 9 inches. Check the units first."
            praise="Yes! Feet are bigger units. Leo's stick is longer."
            look={LOOK.units}
            twin={{
              prompt: (
                <>
                  <B>Ana's</B> stick is 9 feet. <A>Leo's</A> stick is 4 inches. Whose is longer?
                </>
              ),
              picture: <StillFrame frames={q4t.frames} k={q4t.at.units} />,
              showPicture: <ShowPlay frames={q4t.frames} from={q4t.at.units} to={q4t.at.rule} />,
              options: [
                { id: "ana", label: <B>Ana's</B> },
                { id: "leo", label: <A>Leo's</A> },
              ],
              answer: "ana",
              why: { leo: "Look at the units. Feet are much bigger than inches." },
              showText: "9 feet is much longer than 4 inches.",
              praise: "Yes! Ana's stick is longer. Always check the units.",
            }}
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

function NowTry() {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const pair = INCH_CM[2];
  const f = useMemo(() => twoUnitsFrames(pair[0], "ribbon"), [pair]);
  return (
    <div {...lookHereSpot("u2-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Switch the ruler. What happens to the number?
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Ruler"
          value={unit}
          onChange={setUnit}
          options={[
            { id: "in", label: "Inches" },
            { id: "cm", label: "Centimeters" },
          ]}
        />
      </div>
      <div style={{ maxWidth: 420 }}>
        <StillFrame frames={f.frames} k={unit === "in" ? f.at.inches : f.at.cm} label="A ribbon on a ruler" />
      </div>
      <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>
        {unit === "in" ? (
          <>
            The ribbon is <A>{unitWord(pair[0], "inches")}</A> long. Inches are bigger units.
          </>
        ) : (
          <>
            The ribbon is about <B>{`${pair[1]} centimeters`}</B> long. Centimeters are smaller, so you need more.
          </>
        )}
      </ReadAloud>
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
      {(introActive || showCheck) && <UnitsCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const UNITS_BUCKETS = ["twoUnits", "difference", "unitsTrap"] as const;
type Bucket = (typeof UNITS_BUCKETS)[number];

function twoUnitsProblem(): Problem {
  const [inch, cm] = pick(INCH_CM);
  const name = pick(SMALL_THINGS);
  const f = twoUnitsFrames(inch, name);
  const askSmaller = Math.random() < 0.5;
  return {
    title: "Two units",
    bucket: "twoUnits",
    story: <>Measure the same {name} two ways.</>,
    visual: planVisual(f.frames, [
      { from: f.at.ask, to: f.at.inches, ring: ofIds(["o"]) },
      { from: f.at.cmRuler, to: f.at.cm, ring: ofIds(["r2"]) },
      { from: f.at.cm, to: f.at.units },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>inches</A> long is the {name}?
          </>
        ),
        hint: "It starts at 0. Read the end on the inch ruler.",
        showMe: `It ends at ${inch}. ${inch} inches.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.inches),
        explain: `${inch} inches.`,
        answer: inch,
        tone: "a",
      },
      {
        kind: "number",
        prompt: (
          <>
            About how many <B>centimeters</B> long is it?
          </>
        ),
        hint: "Read the end on the centimeter ruler.",
        showMe: `It ends near ${cm}. About ${cm} centimeters.`,
        showMeHoldMs: showMs(f.frames, f.at.cmRuler, f.at.cm),
        explain: `About ${cm} centimeters.`,
        answer: cm,
        tone: "b",
        diagnose: (v) => (v === inch ? `${inch} is the inches. Read the centimeter ruler.` : null),
      },
      choice(
        {
          prompt: askSmaller ? "Which unit is smaller?" : "Which unit is bigger?",
          hint: "Look at 1 inch and 1 centimeter.",
          explain: askSmaller ? "A centimeter is smaller. You need more of them." : "An inch is bigger. You need fewer of them.",
        },
        askSmaller ? "centimeter" : "inch",
        [askSmaller ? "inch" : "centimeter"]
      ),
    ],
    wrapUp: (
      <>
        <A>{`${inch} inches`}</A> is about <B>{`${cm} centimeters`}</B>. Smaller units? You need more of them.
      </>
    ),
  };
}

function differenceProblem(): Problem {
  const unit = pick(["inches", "centimeters"] as const);
  const max = unit === "inches" ? 10 : 15;
  let b = randInt(2, max - 3);
  let a = randInt(b + 2, max);
  // Round 2 MMC2-11: never twice as long (typing the shorter length would be right too).
  while (a === 2 * b) {
    b = randInt(2, max - 3);
    a = randInt(b + 2, max);
  }
  const longer = Math.random() < 0.5;
  const [na, nb] = pick([
    ["pencil", "crayon"],
    ["rope", "string"],
    ["blue strip", "orange strip"],
  ] as const);
  const f = longerFrames(a, b, na, nb, unit);
  const words = Math.random() < 0.5;
  const ask = longer ? (
    <>
      How many <C>{unit}</C> longer is the <A>{na}</A>?
    </>
  ) : (
    <>
      How many <C>{unit}</C> shorter is the <B>{nb}</B>?
    </>
  );
  const diffStep = {
    kind: "number" as const,
    prompt: ask,
    hint: `Start at ${b}. Count on to ${a}.`,
    showMe: `Start at ${b}: ${Array.from({ length: a - b }, (_, i) => b + i + 1).join(", ")}. That is ${a - b}.`,
    showMeHoldMs: showMs(f.frames, f.at.extra, f.at.diff),
    explain: `${a} − ${b} = ${a - b}.`,
    answer: a - b,
    tone: "c" as const,
    suffix: unit,
    diagnose: (v: number) => (v === a - b ? null : v === a ? `${a} is the ${na}. How much ${longer ? "longer" : "shorter"}?` : v === b ? `${b} is the ${nb}. Count on to ${a}.` : v === a + b ? "Do not add. Count on from the shorter one." : null),
  };
  if (words) {
    // No picture (as on the Test); the picture comes in as help. Round 1 MME1-08: the
    // question comes first. MMC1-03: the right number sentence is a minus OR an add-on one.
    const addOn = Math.random() < 0.5;
    const right = addOn ? `${b} + ☐ = ${a}` : `${a} − ${b} = ☐`;
    return {
      title: "How much longer?",
      bucket: "difference",
      story: (
        <>
          The <A>{na}</A> is {a} {unit} long. The <B>{nb}</B> is {b} {unit} long. {longer ? <>How much longer is the {na}?</> : <>How much shorter is the {nb}?</>}
        </>
      ),
      visual: wordFirst(planVisual(f.frames, [{ from: f.at.ends, to: f.at.ends }, { from: f.at.extra, to: f.at.diff, ring: ofIds(["ex"]) }]), 2),
      steps: [
        choice(
          { prompt: "Which number sentence finds it?", hint: "Start with the longer one. Take away the shorter one. Or count on from the shorter one.", explain: `${a} − ${b} = ☐ and ${b} + ☐ = ${a} both find it.` },
          right,
          // Adds the two lengths (the common slip); takes the longer from the shorter.
          [`${a} + ${b} = ☐`, `${b} − ${a} = ☐`]
        ),
        {
          ...diffStep,
          prompt: <>{right}</>,
          hint: addOn ? `Start at ${b}. Count on to ${a}.` : `Start at ${a}. Take away ${b}. Or count on from ${b} to ${a}.`,
          // Round 3 MME3-07: the explain and wrap-up keep the sentence the student solved.
          explain: addOn ? `${b} + ${a - b} = ${a}.` : diffStep.explain,
        },
      ],
      wrapUp: (
        <>
          {addOn ? (
            <>
              {b} + <C>{a - b}</C> = {a}.
            </>
          ) : (
            <>
              {a} − {b} = <C>{a - b}</C>.
            </>
          )}{" "}
          The {longer ? <>{na} is {a - b} {unit} longer</> : <>{nb} is {a - b} {unit} shorter</>}.
        </>
      ),
    };
  }
  return {
    title: "How much longer?",
    bucket: "difference",
    story: (
      <>
        {aOrAn(na) === "an" ? "An" : "A"} <A>{na}</A> and {aOrAn(nb)} <B>{nb}</B> start at 0.
      </>
    ),
    visual: planVisual(f.frames, [
      { from: f.at.ask, to: f.at.ends, ring: ofIds(["ob"]) },
      { from: f.at.ends, to: f.at.ends, ring: ofIds(["oa"]) },
      { from: f.at.extra, to: f.at.diff, ring: ofIds(["ex"]) },
    ]),
    steps: [
      { kind: "number", prompt: <>Where does the <B>{nb}</B> end?</>, hint: `Find where the ${nb} ends.`, showMe: `It ends at ${b}.`, explain: `${b}.`, answer: b, tone: "b" },
      { kind: "number", prompt: <>Where does the <A>{na}</A> end?</>, hint: `Find where the ${na} ends.`, showMe: `It ends at ${a}.`, explain: `${a}.`, answer: a, tone: "a" },
      diffStep,
    ],
    wrapUp: (
      <>
        {a} − {b} = <C>{a - b}</C>.
      </>
    ),
  };
}

const NAMES = [
  ["Ana", "Leo"],
  ["Mia", "Sam"],
  ["Zoe", "Ben"],
] as const;

type TrapKind = "trap" | "plain" | "smallWins";

/**
 * Two lengths in different units (round 1 MMC1-02):
 *   - trap: the bigger number is on the smaller unit, and the bigger unit wins (9 inches vs 3 feet).
 *   - plain (feet only): the bigger unit and the bigger number (4 feet vs 3 inches). Round 3
 *     MMC3-09: never metric, so no "3 meters vs 1 centimeter" stick.
 *   - smallWins: the SMALLER unit wins; use the unit fact (20 inches vs 1 foot, 150 centimeters vs 1 meter).
 * Round 3 MMC3-03 (Mr. Lee, 2026-12-04: "1 foot / 1 meter only"): the typed step only ever asks
 * "How many inches are in 1 foot?" / "How many centimeters are in 1 meter?", as the Watch teaches.
 * No multi-foot conversion: when the smaller unit wins, the bigger side is 1 foot or 1 meter; in a
 * trap, the smaller-unit side is under 1 foot (1 meter), so 1 foot alone already beats it.
 * Either side can win, and step 2 asks "longer" or "shorter". (The Test has its own copy.)
 */
function trapDraw(feet = Math.random() < 0.5, kind: TrapKind = pick(feet ? (["trap", "plain", "smallWins"] as const) : (["trap", "smallWins"] as const))) {
  const [smallU, bigU] = feet ? (["inches", "feet"] as const) : (["centimeters", "meters"] as const);
  let bigN: number;
  let smallN: number;
  if (kind === "smallWins") {
    bigN = 1;
    // Round 3 MMC3-08: + 11, so step 3's answer (1–11) is never 12, step 1's answer.
    smallN = feet ? randInt(13, 23) : 10 * randInt(11, 19);
  } else if (kind === "trap") {
    bigN = randInt(1, 4);
    smallN = feet ? randInt(bigN + 2, 11) : 10 * randInt(2, 9);
  } else {
    bigN = randInt(3, 4);
    smallN = randInt(2, bigN - 1);
  }
  const bigWins = kind !== "smallWins";
  return { smallU, bigU, bigN, smallN, bigWins, kind };
}

const cap = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

function trapProblem(): Problem {
  const feet = Math.random() < 0.5;
  const d = trapDraw(feet);
  const [p1, p2] = pick(NAMES);
  const bigLeft = Math.random() < 0.5;
  // Round 3 MMC3-03: vary the question by asking "longer" or "shorter".
  const shorter = Math.random() < 0.5;
  const l: TrapSide = bigLeft ? { who: p1, n: d.bigN, unit: d.bigU } : { who: p1, n: d.smallN, unit: d.smallU };
  const r: TrapSide = bigLeft ? { who: p2, n: d.smallN, unit: d.smallU } : { who: p2, n: d.bigN, unit: d.bigU };
  const winner = bigLeft === d.bigWins ? p1 : p2;
  const loser = winner === p1 ? p2 : p1;
  const bigT = unitWord(d.bigN, d.bigU);
  const smallT = unitWord(d.smallN, d.smallU);
  const per = feet ? 12 : 100;
  const oneBig = feet ? "1 foot" : "1 meter";
  const perT = unitWord(per, d.smallU);
  const smallWho = bigLeft ? p2 : p1;
  const bigWho = bigLeft ? p1 : p2;
  const [longT, shortT] = d.bigWins ? [bigT, smallT] : [smallT, bigT];
  const verdict = shorter ? `${cap(shortT)} is shorter than ${longT}.` : `${cap(longT)} is longer than ${shortT}.`;
  // Round 3 MME3-06: name each stick, in story order. 1 foot (1 meter) is the only conversion.
  const inSmall = (s: TrapSide) => (s.unit === d.bigU ? (s.n === 1 ? perT : null) : unitWord(s.n, d.smallU));
  const lS = inSmall(l);
  const rS = inSmall(r);
  const explain = lS && rS ? `${l.who}: ${lS}. ${r.who}: ${rS}. ${verdict}` : `${oneBig} is ${perT}. ${verdict}`;
  const f = unitsTrapFrames(l, r);
  return {
    title: "Look at the units",
    bucket: "unitsTrap",
    story: (
      <>
        <B>{`${l.who}'s`}</B> stick is {unitWord(l.n, l.unit)}. <A>{`${r.who}'s`}</A> stick is {unitWord(r.n, r.unit)}.
      </>
    ),
    // Words first, as on the Test; the picture comes in as help.
    // The lined-up bars (who is longer) come only with step 2's Show me.
    visual: wordFirst(planVisual(f.frames, [{ from: f.at.units, to: f.at.units }, { from: f.at.units, to: f.at.rule }, { from: f.at.rule, to: f.at.rule }]), d.bigWins ? 2 : 3),
    // Round 2 MMC2-10 / round 3 MMC3-03: the typed step comes first and asks only the unit
    // fact the Watch teaches (12 or 100); then compare (longer or shorter). When the smaller
    // unit wins, finish with how much longer or shorter (1–11 inches, 10–90 centimeters).
    steps: [
      {
        kind: "number",
        prompt: `How many ${d.smallU} are in ${oneBig}?`,
        hint: feet ? "Think of a 1-foot ruler. Count its inches." : "Think of a meter stick. Count its centimeters by 10s.",
        showMe: `${oneBig} is ${perT}.`,
        explain: `${oneBig} = ${perT}.`,
        answer: per,
        tone: "c",
        suffix: d.smallU,
        diagnose: (v) => (v === 1 ? `1 is the ${feet ? "foot" : "meter"}. How many ${d.smallU}?` : v === d.smallN && d.smallN !== per ? `${d.smallN} is ${smallWho}'s stick. How many ${d.smallU} are in ${oneBig}?` : null),
      },
      choice(
        { prompt: shorter ? "Whose stick is shorter?" : "Whose stick is longer?", hint: "Look at the units, not just the numbers. Which unit is bigger?", explain },
        shorter ? `${loser}'s` : `${winner}'s`,
        [shorter ? `${winner}'s` : `${loser}'s`]
      ),
      ...(d.bigWins
        ? []
        : [
            {
              kind: "number" as const,
              prompt: shorter ? <>How many {d.smallU} shorter is {`${bigWho}'s`} stick?</> : <>How many {d.smallU} longer is {`${smallWho}'s`} stick?</>,
              hint: `Start at ${per}. Count on to ${d.smallN}${feet ? "" : " by 10s"}.`,
              showMe: `${d.smallN} − ${per} = ${d.smallN - per}.`,
              explain: `${d.smallN} − ${per} = ${d.smallN - per}.`,
              answer: d.smallN - per,
              tone: "c" as const,
              suffix: d.smallU,
              diagnose: (v: number) =>
                v === d.smallN ? `${d.smallN} is the whole stick. How much ${shorter ? "shorter" : "longer"}?` : v === d.smallN + per ? `Do not add. How much ${shorter ? "shorter" : "longer"}?` : null,
            },
          ]),
    ],
    // Round 3 MME3-06: no "So"; when the smaller unit wins, say how much too.
    wrapUp: d.bigWins
      ? `${verdict} Check the units first.`
      : `${verdict} It is ${unitWord(d.smallN - per, d.smallU)} ${shorter ? "shorter" : "longer"}. Check the units first.`,
  };
}

export function unitsProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...UNITS_BUCKETS]);
  if (bucket === "twoUnits") return twoUnitsProblem();
  if (bucket === "difference") return differenceProblem();
  return trapProblem();
}

export const comparingUnitsLengthDifferences: Unit = {
  id: "comparingUnitsLengthDifferences",
  title: "Two Units, and How Much Longer",
  goal: "Measure one thing with two units. Find how much longer one thing is than another.",
  standard: "2.MD.2, 2.MD.4",
  keyIdea: (
    <>
      <p>A smaller unit gives a bigger number. 6 inches is about 15 centimeters.</p>
      <p>To find how much longer, line them up at 0. Start at the end of the shorter one and count on.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Two units", make: twoUnitsProblem, buckets: ["twoUnits"] },
    { label: "How much longer?", make: differenceProblem, buckets: ["difference"] },
    { label: "Look at the units", make: trapProblem, buckets: ["unitsTrap"] },
  ],
  requiredBuckets: [...UNITS_BUCKETS],
  test: comparingUnitsLengthDifferencesTest,
};
