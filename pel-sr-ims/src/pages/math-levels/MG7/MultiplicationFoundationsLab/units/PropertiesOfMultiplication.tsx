import { useMemo, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { ShowMe, Still, showMs, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import type { CustomStep, Problem, Step, VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { breakScene, threeScene, turnScene } from "../diagrams/mfScenes";
import { allRows, drawBreak, drawThree, drawTurn, easyCuts, skipList, tenPair } from "../mfLogic";
import { A, C, G, O, Pk } from "../mfWords";
import { ExploreWith, checkPic, planVisual, NAMES, YN, hold, num, pickStep, still, yesNo } from "../mfKit";
import { cutClaim, propertiesOfMultiplicationTest, sameTotalChoices } from "./PropertiesOfMultiplicationTest";

// ============================================================================
// Unit 3: Turn It and Break It Apart (3.OA.5). Rebuilt 2026-12-06 from the
// approved mockup with Mr. Lee's answers: third (3A); the title "Turn It and
// Break It Apart", no property names and no parentheses (7A); after "Turn it"
// the other order is right too ("That works. It is the same total.", 5A).
// The break-apart picture is MG6 Area's cut, as dots: green and pink parts,
// each keeps all the rows. Three numbers (Mr. Lee's U2 note): pick the pair
// that keeps × easy (3 × 2 × 5 = 3 × 10 or 6 × 5) and watch the sizes.
// Unit id kept (saved progress).
// Round 1 fixes (2026-12-06): no copy-only steps (C1-13: The same total is a
// pick, Turn it ends at the skip count, Check Q1 has no "So 5 × 7 = ☐");
// three numbers: the student picks which two first (C1-14); a wrong cut loses
// a green or a pink row, shown in the picture (C1-16); "two numbers", not
// "pair" (E1-05); about half the turn / cut draws are words only (C1-01).
// ============================================================================

// Watch numbers (never Check numbers): turn 4 rows of 8; break 3 rows of 8 after 5; 3 trays of 2 rows of 5.
const exTurn = turnScene(4, 8, { hard: true });
const exBreak = breakScene(3, 8, 5, { hard: true });
const exThree = threeScene(3, { watch: true });

const LOOK = {
  turn: { target: "u3-turn", label: "Explore: Turn it", say: "Look here. Turn it. Every dot stays." },
  same: { target: "u3-same", label: "Explore: Turn it", say: "Look here. The same total." },
  cut: { target: "u3-cut", label: "Explore: Break it apart", say: "Look here. Cut after 5." },
  parts: { target: "u3-parts", label: "Explore: Break it apart", say: "Look here. Each part keeps all the rows." },
  three: { target: "u3-three", label: "Explore: Three numbers", say: "Look here. Pick two easy numbers." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING: turn 5 rows of 7; Leo cuts 4 rows of 7 after 4; 7 rows of 6 cut after 5; 4 trays.
// ============================================================================

function TurnBreakCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => turnScene(5, 7, { hard: true }), []);
  const q2 = useMemo(() => breakScene(4, 7, 4, { named: true }), []);
  const q3 = useMemo(() => breakScene(7, 6, 5), []);
  const q4 = useMemo(() => threeScene(4, { watch: true }), []);
  // Round 3 (C3-01): 4 × 2 first is typed before the Yes/No, on its own picture (rows, then rows of 5).
  const q4b = useMemo(() => threeScene(4, { otherFirst: true }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="5 rows of 7. Turn it. Now it is 7 rows of ☐."
            answer={5}
            tone="b"
            picture={checkPic(q1.frames, { ask: q1.at.ask, from: q1.at.turn, to: q1.at.now }, { label: "An array of dots" })}
            nudge="Look at the turned picture. Count the dots in one row."
            why={{ 7: "7 is the rows now. How many in each row?", 35: "That is all the dots. How many in each row?" }}
            showText="Watch: turn it. Now it is 7 rows of 5."
            praise="Yes! 7 rows of 5."
            look={LOOK.turn}
            then={[
              {
                prompt: "Does turning it change the total?",
                options: YN,
                answer: "no",
                picture: checkPic(q1.frames, { ask: q1.at.now, from: q1.at.same, to: q1.at.same }),
                nudge: "Every dot is still there.",
                why: { yes: "No dot came or went. Look again." },
                showText: "Watch: the same dots. The same total.",
                praise: "Right! Every dot is still there.",
                look: LOOK.same,
              },
              {
                prompt: "Skip count by 5s. 7 × 5 = ☐",
                answer: 35,
                tone: "c",
                picture: checkPic(q1.frames, { ask: q1.at.same, from: q1.at.skip, to: q1.at.skip }),
                nudge: "Skip count by 5s, 7 times.",
                why: { 12: "That is 7 + 5. Skip count by 5s, 7 times.", 30: "That is 6 fives. Count one more 5." },
                showText: "Watch: 5, 10, 15, 20, 25, 30, 35. 5 × 7 = 7 × 5 = 35.",
                praise: "Yes! 35.",
                look: LOOK.turn,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Leo cuts 4 rows of 7 after 4. Does that work?"
            picture={(m) => checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.keep })(m)}
            showPicture={checkPic(q2.frames, { ask: q2.at.ask, from: q2.at.ask, to: q2.at.keep })("show")}
            options={YN}
            answer="yes"
            why={{ no: "Any cut works. Both parts keep all 4 rows." }}
            showText="Watch: a green part and a pink part. Both keep all 4 rows."
            praise="Yes! Any cut works. Both parts keep all 4 rows."
            look={LOOK.parts}
            then={[
              {
                prompt: (
                  <>
                    <G>Green</G>: 4 rows of 4 = ☐
                  </>
                ),
                answer: 16,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.keep, from: q2.at.green, to: q2.at.green }),
                nudge: "Skip count by 4s, 4 times.",
                why: { 8: "That is 4 + 4. Count 4 rows of 4.", 12: "That is 3 rows. Count all 4 rows." },
                showText: "Watch: 4, 8, 12, 16.",
                praise: "Yes! 16.",
                look: LOOK.parts,
              },
              {
                prompt: (
                  <>
                    <Pk>Pink</Pk>: 4 rows of 3 = ☐
                  </>
                ),
                answer: 12,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.green, from: q2.at.pink, to: q2.at.pink }),
                nudge: "Skip count by 3s, 4 times.",
                why: { 7: "That is 4 + 3. Count 4 rows of 3.", 9: "That is 3 rows. Count all 4 rows." },
                showText: "Watch: 3, 6, 9, 12.",
                praise: "Yes! 12.",
                look: LOOK.parts,
              },
              {
                prompt: (
                  <>
                    <G>16</G> + <Pk>12</Pk> = ☐
                  </>
                ),
                answer: 28,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.pink, from: q2.at.whole, to: q2.at.whole }),
                nudge: "Add the two parts.",
                why: { 18: "Add the tens too: 10 + 10.", 26: "16 + 12. Add the ones: 6 + 2 = 8." },
                showText: "Watch: 16 + 12 = 28. So 4 × 7 = 28.",
                praise: "Yes! 4 × 7 = 28.",
                look: LOOK.parts,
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
                7 rows of 6. Cut after 5. <G>Green</G>: 7 rows of 5 = ☐
              </>
            }
            answer={35}
            tone="c"
            picture={checkPic(q3.frames, { ask: q3.at.cut, from: q3.at.keep, to: q3.at.green }, { label: "An array of dots, cut in two parts" })}
            nudge="Skip count by 5s, 7 times."
            why={{ 12: "That is 7 + 5. Count 7 rows of 5.", 30: "That is 6 rows. Count all 7 rows." }}
            showText="Watch: 5, 10, 15, 20, 25, 30, 35."
            praise="Yes! 35."
            look={LOOK.cut}
            then={[
              {
                prompt: (
                  <>
                    <Pk>Pink</Pk>: 7 rows of 1 = ☐
                  </>
                ),
                answer: 7,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.green, from: q3.at.pink, to: q3.at.pink }),
                nudge: "Each row has 1 pink dot. Count the rows.",
                why: { 1: "Each row has 1. Count the rows.", 8: "That is 7 + 1. 7 rows of 1." },
                showText: "Watch: 7 rows of 1 is 7.",
                praise: "Yes! 7.",
                look: LOOK.parts,
              },
              {
                prompt: (
                  <>
                    <G>35</G> + <Pk>7</Pk> = ☐
                  </>
                ),
                answer: 42,
                tone: "c",
                picture: checkPic(q3.frames, { ask: q3.at.pink, from: q3.at.whole, to: q3.at.whole }),
                nudge: "35 + 5 = 40. Then 2 more.",
                why: { 41: "35 + 7. Count on 7 from 35.", 32: "Add the 7. Do not take away." },
                showText: "Watch: 35 + 7 = 42. So 7 × 6 = 42.",
                praise: "Yes! 7 × 6 = 42.",
                look: LOOK.parts,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="4 trays. Each tray has 2 rows of 5. 2 × 5 = ☐"
            answer={10}
            tone="b"
            picture={checkPic(q4.frames, { ask: q4.at.ask, from: q4.at.pair, to: q4.at.pair }, { label: "Trays of dots" })}
            nudge="2 rows of 5 in each tray."
            why={{ 7: "That is 2 + 5. 2 rows of 5.", 40: "That is all the trays. One tray first." }}
            showText="Watch: 2 × 5 = 10 in each tray."
            praise="Yes! 10 in each tray."
            look={LOOK.three}
            then={[
              {
                prompt: "4 × 10 = ☐",
                answer: 40,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.pair, from: q4.at.skip, to: q4.at.ten }),
                nudge: "Skip count by 10s, 4 times.",
                why: { 14: "That is 4 + 10. Skip count by 10s.", 410: "4 tens. Count by 10s, 4 times." },
                showText: "Watch: 10, 20, 30, 40.",
                praise: "Yes! 40.",
                look: LOOK.three,
              },
              {
                prompt: "Now do 4 × 2 first. 4 × 2 = ☐ rows",
                answer: 8,
                tone: "a",
                picture: checkPic(q4b.frames, { ask: q4b.at.ask, from: q4b.at.pair, to: q4b.at.pair }),
                nudge: "4 trays. 2 rows in each tray.",
                why: { 6: "That is 4 + 2. 4 groups of 2.", 10: "That is 2 × 5. Find 4 × 2." },
                showText: "Watch: 4 × 2 = 8 rows.",
                praise: "Yes! 8 rows.",
                look: LOOK.three,
              },
              {
                prompt: "8 rows of 5 = ☐",
                answer: 40,
                tone: "c",
                picture: checkPic(q4b.frames, { ask: q4b.at.pair, from: q4b.at.other, to: q4b.at.other }),
                nudge: "Skip count by 5s, 8 times.",
                why: { 13: "That is 8 + 5. Skip count by 5s.", 35: "That is 7 rows. Count all 8." },
                showText: "Watch: 5, 10, 15, 20, 25, 30, 35, 40.",
                praise: "Yes! 40.",
                look: LOOK.three,
              },
              {
                prompt: "Is that the same total as 4 × 10?",
                options: YN,
                answer: "yes",
                picture: checkPic(q4.frames, { ask: q4.at.ten, from: q4.at.other, to: q4.at.same }),
                nudge: "You can multiply any two numbers first. The total is the same.",
                why: { no: "Every dot is still there. 4 × 10 = 40 too." },
                showText: "Watch: 4 × 10 = 40. 8 rows of 5 is 40 too.",
                praise: "Yes! The same total either way.",
                look: LOOK.three,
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
      pairLabel="Turn it and break it apart"
      examples={[
        { id: "turn", label: "Turn it: 4 rows of 8", spot: LOOK.turn.target, lookFrom: exTurn.at.turn, frames: exTurn.frames, moreSpots: [{ spot: LOOK.same.target, lookFrom: exTurn.at.same }] },
        { id: "break", label: "Break it apart: 3 rows of 8", spot: LOOK.cut.target, lookFrom: exBreak.at.cut, frames: exBreak.frames, moreSpots: [{ spot: LOOK.parts.target, lookFrom: exBreak.at.keep }] },
        { id: "three", label: "Three numbers: 3 × 2 × 5", spot: LOOK.three.target, lookFrom: exThree.at.pair, frames: exThree.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  return <ExploreWith watch={<Watch />} check={(done) => <TurnBreakCheck onComplete={done} />} onIntroDone={onIntroDone} />;
}

// ============================================================================
// PRACTICE
// ============================================================================

export const TURN_BUCKETS = ["turnIt", "chooseCut", "checkCut", "threeNums", "sameTotal"] as const;
type TurnBucket = (typeof TURN_BUCKETS)[number];

function turnItProblem(): Problem {
  const [R, Cn] = drawTurn();
  const T = R * Cn;
  const { frames, at } = turnScene(R, Cn, { hard: true });
  // Round 1 (C1-13): ends at the skip count (the old "So R × C = ☐" repeated it).
  const steps: Step[] = [
    num(`Turn it. Now it is ${Cn} rows of ☐.`, R, { tone: "b", hint: "Turn it. Count the dots in one new row.", showMe: `Turn it: ${Cn} rows of ${R}.`, explain: `${Cn} rows of ${R}.`, diagnose: (v) => (v === Cn ? `${Cn} is the rows now. How many in each row?` : null) }),
    num(`Skip count by ${R}s. ${Cn} × ${R} = ☐`, T, { hint: `Count ${Cn} groups of ${R}.`, showMe: `${skipList(R, Cn)}.`, explain: `${Cn} × ${R} = ${R} × ${Cn} = ${T}. The same total.`, diagnose: (v) => (v === R + Cn ? `That adds. Skip count ${Cn} groups of ${R}.` : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.ask, from: at.turn, to: at.now },
    { ask: at.now, from: at.skip, to: at.same },
  ];
  hold(steps, frames, plan);
  return {
    title: "Turn it",
    bucket: "turnIt",
    story: (
      <>
        <A>{R}</A> rows of <O>{Cn}</O>. Skip counting by {Cn}s is hard. Turn it.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: "An array of dots" }),
    wrapUp: (
      <>
        {R} × {Cn} = {Cn} × {R} = <C>{T}</C>.
      </>
    ),
  };
}

/** Green, pink and whole steps for R rows of C cut after `cut`. */
function partSteps(R: number, Cn: number, cut: number): Step[] {
  const g = R * cut;
  const p = R * (Cn - cut);
  return [
    num(<><G>Green</G>: {R} rows of {cut} = ☐</>, g, { hint: `The green part keeps ${allRows(R)}. Skip count by ${cut}s.`, showMe: `${skipList(cut, R)}.`, explain: `${R} rows of ${cut} = ${g}.`, diagnose: (v) => (v === R + cut ? `That adds. ${R} rows of ${cut}.` : null) }),
    num(<><Pk>Pink</Pk>: {R} rows of {Cn - cut} = ☐</>, p, { hint: `The pink part keeps ${allRows(R)}. Skip count by ${Cn - cut}s.`, showMe: `${skipList(Cn - cut, R)}.`, explain: `${R} rows of ${Cn - cut} = ${p}.`, diagnose: (v) => (v === R + Cn - cut ? `That adds. ${R} rows of ${Cn - cut}.` : null) }),
    num(<><G>{g}</G> + <Pk>{p}</Pk> = ☐</>, g + p, { hint: "Add the two parts.", showMe: `${g} + ${p} = ${g + p}.`, explain: `${R} × ${Cn} = ${g} + ${p} = ${g + p}.`, diagnose: (v) => (v === g ? "That is only the green part. Add the pink." : v === p ? "That is only the pink part. Add the green." : null) }),
  ];
}

/** The cut buttons (chooseCut): every way to break C into two parts of 5 or less. */
function CutButtons({ Cn, onPick }: { Cn: number; onPick: (cut: number) => void }) {
  return (
    <div className="control-row" style={{ flexWrap: "wrap", gap: 10 }}>
      {easyCuts(Cn).map(([a, b]) => (
        <button key={a} type="button" className="btn" onClick={() => onPick(a)}>
          {a} and {b}
        </button>
      ))}
    </div>
  );
}

function chooseCutProblem(): Problem {
  const [R, Cn] = drawBreak();
  const T = R * Cn;
  const f5 = breakScene(R, Cn, 5, { hard: true });
  const fr = new Map<number, ReturnType<typeof breakScene>>([[5, f5]]);
  const fOf = (c: number) => {
    if (!fr.has(c)) fr.set(c, breakScene(R, Cn, c, { hard: true }));
    return fr.get(c)!;
  };
  let cut = 0;
  const cur = () => cut || 5;
  const pickCut: CustomStep = {
    kind: "custom",
    prompt: <>Break the {Cn} apart. Pick two parts you can skip count.</>,
    hint: "5 is easy to skip count. Try 5 and the rest.",
    showMe: `${Cn} is 5 and ${Cn - 5}. Cut after 5.`,
    showMeHoldMs: showMs(f5.frames, f5.at.ask, f5.at.cut),
    get explain() {
      return cut && cut !== 5 ? `That works. Next time, try 5 and ${Cn - 5}.` : `5 and ${Cn - 5}. Fives are easy to skip count.`;
    },
    get resultText() {
      return `${cur()} and ${Cn - cur()}`;
    },
    render: (onDone) => (
      <CutButtons
        Cn={Cn}
        onPick={(c) => {
          cut = c;
          onDone([String(c)]);
        }}
      />
    ),
  };
  const stepsOf = new Map<number, Step[]>();
  const steps = () => {
    const c = cur();
    if (!stepsOf.has(c)) {
      const f = fOf(c);
      const s = [pickCut, ...partSteps(R, Cn, c)];
      hold(s.slice(1), f.frames, [
        { ask: f.at.keep, from: f.at.keep, to: f.at.green },
        { ask: f.at.green, from: f.at.pink, to: f.at.pink },
        { ask: f.at.pink, from: f.at.whole, to: f.at.whole },
      ]);
      stepsOf.set(c, s);
    }
    return stepsOf.get(c)!;
  };
  const visOf = new Map<number, (done: number, help?: VisualHelp) => ReactNode>();
  // Round 1 (C1-01): about half the draws are words only, like the Test; help brings the picture.
  const words = Math.random() < 0.5;
  let helped = false;
  return {
    title: "Choose the parts",
    bucket: "chooseCut",
    story: (
      <>
        <A>{R}</A> rows of <O>{Cn}</O>. Break it apart.
      </>
    ),
    get steps() {
      return steps();
    },
    visual: (done: number, help?: VisualHelp) => {
      const c = cut || (done >= 1 ? 5 : 0);
      if (help && (help.wrong > 0 || help.hint || help.showMe)) helped = true;
      if (!c) {
        if (help?.showMe && help.step === 0) return <ShowMe key="s0" frames={f5.frames} from={f5.at.ask} to={f5.at.cut} />;
        if (words && !helped) return null;
        return <Still frames={f5.frames} k={f5.at.ask} label="An array of dots" />;
      }
      if (!visOf.has(c)) {
        const f = fOf(c);
        const plan: PicPlan[] = [
          { ask: f.at.cut, from: f.at.cut, to: f.at.cut },
          { ask: f.at.keep, from: f.at.keep, to: f.at.green },
          { ask: f.at.green, from: f.at.pink, to: f.at.pink },
          { ask: f.at.pink, from: f.at.whole, to: f.at.whole },
        ];
        visOf.set(c, planVisual(f.frames, plan, { words: words && !helped, label: "An array of dots, cut in two parts" }));
      }
      return visOf.get(c)!(done, help);
    },
    get wrapUp() {
      const c = cur();
      return (
        <>
          <G>{R * c}</G> + <Pk>{R * (Cn - c)}</Pk> = <C>{T}</C>. So {R} × {Cn} = <C>{T}</C>.
        </>
      );
    },
  };
}

function checkCutProblem(): Problem {
  const [R, Cn] = drawBreak();
  const cut = pick(easyCuts(Cn))[0];
  const ok = Math.random() < 0.5;
  const who = pick(NAMES);
  // A wrong break-apart loses a green row or a pink row (round 1, C1-16). Round 2 (C2-05):
  // the asked picture is the plain cut; the left-out row greys only on a miss (at.short), "keep" colors it back.
  const { claim, short } = cutClaim(R, Cn, cut, ok);
  const T = R * Cn;
  const { frames, at } = breakScene(R, Cn, cut, { named: true, short });
  const lost = short === "green" ? (R - 1) * cut + R * (Cn - cut) : short === "pink" ? R * cut + (R - 1) * (Cn - cut) : -1;
  const steps: Step[] = [
    yesNo(
      <>
        {who} breaks {R} rows of {Cn} into {claim}. Does that work?
      </>,
      ok,
      { hint: `Both parts must keep ${allRows(R)}.`, showMe: `Both parts keep ${allRows(R)}.`, explain: ok ? `Yes! Both parts keep ${allRows(R)}.` : `Right! The ${short} part needs ${allRows(R)}.` }
    ),
    num(`What is ${R} × ${Cn}?`, T, { hint: `Green: ${R} rows of ${cut}. Pink: ${R} rows of ${Cn - cut}. Add them.`, showMe: `${R * cut} + ${R * (Cn - cut)} = ${T}.`, explain: `${R} × ${Cn} = ${T}.`, diagnose: (v) => (v === lost ? `The ${short} part needs ${allRows(R)}.` : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.ask, from: at.short, to: at.keep, playOnMiss: true },
    { ask: at.keep, from: at.green, to: at.whole },
  ];
  hold(steps, frames, plan);
  return {
    title: "Does it work?",
    bucket: "checkCut",
    story: (
      <>
        <A>{R}</A> rows of <O>{Cn}</O>.
      </>
    ),
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: "An array of dots, cut in two parts" }),
    wrapUp: (
      <>
        <G>{R * cut}</G> + <Pk>{R * (Cn - cut)}</Pk> = <C>{T}</C>.
      </>
    ),
  };
}

/** Which two numbers first (threeNums): one button for each two of the three. */
function PairButtons({ n3, onPick }: { n3: [number, number, number]; onPick: (i: number, j: number) => void }) {
  const pairs: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 2],
  ];
  return (
    <div className="control-row" style={{ flexWrap: "wrap", gap: 10 }}>
      {pairs.map(([i, j]) => (
        <button key={`${i}${j}`} type="button" className="btn" onClick={() => onPick(i, j)}>
          {n3[i]} × {n3[j]}
        </button>
      ))}
    </div>
  );
}

type ThreePath = "ten" | "rows" | "fives";

/** Round 1 (C1-14): the student picks which two numbers first; any two work, 2 × 5 is easiest. */
function threeNumsProblem(): Problem {
  const n3 = drawThree();
  const [ti, tj] = tenPair(n3);
  const a = n3[3 - ti - tj];
  const T = a * 10;
  const sentence = n3.join(" × ");
  const scenes: Record<ThreePath, ReturnType<typeof threeScene>> = {
    ten: threeScene(a),
    rows: threeScene(a, { otherFirst: true }),
    fives: threeScene(a, { fivesFirst: true }),
  };
  let path: ThreePath | null = null;
  const cur = (): ThreePath => path ?? "ten";
  const pathOf = (i: number, j: number): ThreePath => {
    const prod = n3[i] * n3[j];
    return prod === 10 ? "ten" : n3[i] === 5 || n3[j] === 5 ? "fives" : "rows";
  };
  const pickPair: CustomStep = {
    kind: "custom",
    prompt: <>Which two numbers first?</>,
    hint: "Find 2 × 5 first. It makes a ten.",
    showMe: `2 × 5 = 10. Then ${a} × 10.`,
    showMeHoldMs: showMs(scenes.ten.frames, scenes.ten.at.ask, scenes.ten.at.pair),
    get explain() {
      return path && path !== "ten" ? "That works. Next time, try 2 × 5 first. It makes 10." : "2 × 5 = 10. Tens are easy.";
    },
    get resultText() {
      return path === "rows" ? `${a} × 2` : path === "fives" ? `${a} × 5` : "2 × 5";
    },
    render: (onDone) => (
      <PairButtons
        n3={n3}
        onPick={(i, j) => {
          path = pathOf(i, j);
          onDone([`${n3[i]} × ${n3[j]}`]);
        }}
      />
    ),
  };
  const pathSteps = (p: ThreePath): Step[] => {
    if (p === "rows")
      return [
        num(`${a} × 2 = ☐ rows`, 2 * a, { tone: "b", hint: `${a} trays. 2 rows in each tray.`, showMe: `${a} × 2 = ${2 * a} rows.`, explain: `${a} × 2 = ${2 * a} rows.`, diagnose: (v) => (v === a + 2 ? "That adds. Double it." : null) }),
        // Round 3 (C3-08): past 10 rows, start from 10 rows of 5 (the unit's break-apart idea).
        num(`${2 * a} rows of 5 = ☐`, T, {
          hint: 2 * a > 10 ? `10 rows of 5 is 50. Then ${2 * a - 10} more rows of 5.` : `Skip count by 5s, ${2 * a} times.`,
          showMe: 2 * a > 10 ? `10 rows of 5 is 50. ${2 * a - 10} more rows of 5 is ${5 * (2 * a - 10)}. 50 + ${5 * (2 * a - 10)} = ${T}.` : `${skipList(5, 2 * a)}.`, explain: `${sentence} = ${2 * a} × 5 = ${T}.`, diagnose: (v) => (v === 2 * a + 5 ? "That adds. Skip count by 5s." : null) }),
      ];
    if (p === "fives")
      return [
        num(`${a} × 5 = ☐`, 5 * a, { tone: "b", hint: `Skip count by 5s, ${a} times.`, showMe: `${skipList(5, a)}.`, explain: `${a} × 5 = ${5 * a}.`, diagnose: (v) => (v === a + 5 ? "That adds. Skip count by 5s." : null) }),
        num(`Times 2: double it. ${5 * a} + ${5 * a} = ☐`, T, { hint: `Double ${5 * a}.`, showMe: `${5 * a} + ${5 * a} = ${T}.`, explain: `${sentence} = ${T}.`, diagnose: (v) => (v === 5 * a + 2 ? "Times 2 doubles it." : null) }),
      ];
    return [
      num("2 × 5 = ☐", 10, { tone: "b", hint: "2 rows of 5 in each tray.", showMe: "2 × 5 = 10.", explain: "2 × 5 = 10.", diagnose: (v) => (v === 7 ? "That adds. 2 rows of 5." : null) }),
      num(`${a} × 10 = ☐`, T, { hint: "Skip count by 10s.", showMe: `${skipList(10, a)}.`, explain: `${sentence} = ${a} × 10 = ${T}.`, diagnose: (v) => (v === a + 10 ? "That adds. Skip count by 10s." : null) }),
    ];
  };
  const planOf = (p: ThreePath): PicPlan[] => {
    const at = scenes[p].at;
    return [
      { ask: at.ask, from: at.pair, to: at.pair },
      { ask: at.pair, from: at.skip, to: at.ten },
    ];
  };
  // Round 2 (C2-07): about a third of the draws name the pair, as the Test does ("Do a × 2 first."),
  // so every student practices the rows path.
  // Round 3 (C3-08): not for a = 2 ("2 × 2 × 5"); 5/12 of the other draws keeps it near a third.
  if (a !== 2 && Math.random() < 5 / 12) {
    const st = pathSteps("rows");
    const plan = planOf("rows");
    hold(st, scenes.rows.frames, plan);
    return {
      title: "Three numbers",
      bucket: "threeNums",
      story: (
        <>
          {sentence}. Do {a} × 2 first.
        </>
      ),
      steps: st,
      visual: planVisual(scenes.rows.frames, plan, { words: true, label: "Trays of dots" }),
      wrapUp: (
        <>
          {sentence} = <C>{T}</C>.
        </>
      ),
    };
  }
  const stepsOf = new Map<ThreePath, Step[]>();
  const steps = () => {
    const p = cur();
    if (!stepsOf.has(p)) {
      const st = pathSteps(p);
      hold(st, scenes[p].frames, planOf(p));
      stepsOf.set(p, [pickPair, ...st]);
    }
    return stepsOf.get(p)!;
  };
  const visOf = new Map<ThreePath, (done: number, help?: VisualHelp) => ReactNode>();
  return {
    title: "Three numbers",
    bucket: "threeNums",
    story: <>{sentence}. Multiply two numbers first.</>,
    get steps() {
      return steps();
    },
    visual: (done: number, help?: VisualHelp) => {
      if (!path) {
        if (help?.showMe && help.step === 0) return <ShowMe key="s0" frames={scenes.ten.frames} from={scenes.ten.at.ask} to={scenes.ten.at.pair} />;
        return null;
      }
      const p = path;
      if (!visOf.has(p)) {
        const at = scenes[p].at;
        visOf.set(p, planVisual(scenes[p].frames, [{ ask: at.ask, from: at.ask, to: at.ask }, ...planOf(p)], { words: true, label: "Trays of dots" }));
      }
      return visOf.get(p)!(done, help);
    },
    get wrapUp() {
      return (
        <>
          {sentence} = <C>{T}</C>.
        </>
      );
    },
  };
}

/** Round 1 (C1-13): pick the same total, then find it (nothing to copy). */
function sameTotalProblem(): Problem {
  const [R, Cn] = drawTurn();
  const T = R * Cn;
  const { frames, at } = turnScene(R, Cn);
  const c = sameTotalChoices(R, Cn);
  const choices = shuffle([c.right, ...c.wrong]);
  const steps: Step[] = [
    pickStep(`Which is the same total as ${R} × ${Cn}?`, choices, choices.indexOf(c.right), { hint: "Turn it. The same numbers, the other order.", showMe: `Turn ${R} rows of ${Cn}: ${Cn} rows of ${R}.`, explain: `${Cn} × ${R}. Turning it keeps the total.` }),
    num(`${Cn} × ${R} = ☐`, T, { hint: `Skip count by ${R}s, ${Cn} times.`, showMe: `${skipList(R, Cn)}.`, explain: `${Cn} × ${R} = ${R} × ${Cn} = ${T}.`, diagnose: (v) => (v === R + Cn ? `That adds. Skip count by ${R}s.` : null) }),
  ];
  const plan: PicPlan[] = [
    { ask: at.ask, from: at.turn, to: at.now, playOnMiss: true },
    { ask: at.now, from: at.same, to: at.same },
  ];
  hold(steps, frames, plan);
  return {
    title: "The same total",
    bucket: "sameTotal",
    story: <>Turn it. Find the same total.</>,
    steps,
    visual: planVisual(frames, plan, { words: true, label: "An array of dots" }),
    wrapUp: (
      <>
        {R} × {Cn} = {Cn} × {R} = <C>{T}</C>.
      </>
    ),
  };
}

export function turnMake(target?: string): Problem {
  const b = (target as TurnBucket) ?? pick(TURN_BUCKETS);
  if (b === "chooseCut") return chooseCutProblem();
  if (b === "checkCut") return checkCutProblem();
  if (b === "threeNums") return threeNumsProblem();
  if (b === "sameTotal") return sameTotalProblem();
  return turnItProblem();
}

function Preview() {
  return still(exBreak.frames, exBreak.at.whole, "3 rows of 8, cut into a green part and a pink part");
}

export const propertiesOfMultiplication: Unit = {
  id: "propertiesOfMultiplication",
  title: "Turn It and Break It Apart",
  goal: "Turn an array or break it apart to make × easier.",
  standard: "3.OA.5",
  keyIdea: (
    <>
      <p>Turn it: 4 rows of 8 is 8 rows of 4. Every dot stays. The same total.</p>
      <p>
        Break it apart: any cut works. Each part keeps all the rows. A cut after 5 is easy. Add the <G>green part</G> and the <Pk>pink part</Pk>.
      </p>
      <p>Three numbers: multiply two easy ones first.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Turn it", make: () => turnItProblem(), buckets: ["turnIt"] },
    { label: "Choose the parts", make: () => chooseCutProblem(), buckets: ["chooseCut"] },
    { label: "Does it work?", make: () => checkCutProblem(), buckets: ["checkCut"] },
    { label: "Three numbers", make: () => threeNumsProblem(), buckets: ["threeNums"] },
    { label: "The same total", make: () => sameTotalProblem(), buckets: ["sameTotal"] },
  ],
  requiredBuckets: [...TURN_BUCKETS],
  test: propertiesOfMultiplicationTest,
};

