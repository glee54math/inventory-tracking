import { useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, ofIds, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { BoardCheck } from "../../../shared/components/StepLines";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { checkPic, hold, planVisual } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { bagsFrames, checkRowsFrames, jumpsFrames, type JumpsAt, type BagsAt } from "../diagrams/ddScenes";
import { YN, ansText, anyForm, factLines, lineShow, lineSteps, linesBoard, num, storyPair, yesNo, type AnsForm, type DLineMeta } from "../ddKit";
import { CHECKER, NAMES, THINGS, drawU1, faded, fillOf, pick, plural, type U1Kind, type Thing, qr } from "../ddLogic";
import { leftOverTest } from "./LeftOverTest";

// ============================================================================
// Unit 1: Left Over. Built 2026-12-11 from the approved plan
// (_planning/Grade-4/OneDigitDivisionLab/plan.md; mockup v2, 16A, 4B, 5C, 12A).
// Under 100, divide by 2–9, the answer is one × fact. "Remainder" and "R" are
// taught in the first Watch. Watch numbers 14 ÷ 4 and 47 ÷ 6.
// ============================================================================

export const UNIT_ID = "leftOver";

export const LOOK = {
  deal: { target: "u1-deal", label: "Explore: 14 stickers into 4 bags", say: "Look here. One round uses 4." },
  // Round 1, C1-02: Look-here lines name the idea, never a number a Check asks.
  left: { target: "u1-left", label: "Explore: 14 stickers into 4 bags", say: "Look here. What is left is not enough for every bag." },
  // Round 2, C2-10: Mia's left over IS enough for every bag, so her question gets its own line (same spot).
  miaLeft: { target: "u1-left", label: "Explore: 14 stickers into 4 bags", say: "Look here. What is left over must be less than the number of bags." },
  name: { target: "u1-name", label: "Explore: the remainder", say: "Look here. The number left over is called the remainder." },
  fact: { target: "u1-fact", label: "Explore: 47 ÷ 6 on a number line", say: "Look here. Use the biggest fact that fits." },
  tooMany: { target: "u1-toomany", label: "Explore: 47 ÷ 6 on a number line", say: "Look here. 6 × 8 is too many." },
  jleft: { target: "u1-jleft", label: "Explore: 47 ÷ 6 on a number line", say: "Look here. Take away what the fact used." },
  answer: { target: "u1-answer", label: "Explore: 47 ÷ 6 on a number line", say: "Look here. The fact tells how many in each group." },
  check: { target: "u1-check", label: "Explore: 47 ÷ 6 on a number line", say: "Look here. Multiply, then add the remainder." },
};

/** A Watch sticker (the Watch's own words). */
const STICKERS: Thing = { one: "sticker", many: "stickers", box: "bag", boxes: "bags", prep: "in" };
const exBags = bagsFrames(14, 4, { teach: true });
const exJumps = jumpsFrames(47, 6, { teach: true });
/** Round 1, C1-06: a "how many groups" story in the Watch ("Put 6 in each bag. How many bags?"). */
const exGroups = jumpsFrames(47, 6, { groups: STICKERS });

/**
 * The number-line frame for each written line. Round 1, C1-04: a miss changes the picture: Step 1
 * shows a smaller fact that fits; Step 2 rings the tick of q × d and n.
 */
function jumpsPlans(at: JumpsAt, meta: DLineMeta[], n: number, d: number): PicPlan[] {
  const q = Math.floor(n / d);
  return meta.map((x) =>
    x.kind === "fact"
      ? { ask: at.start, hint: at.small, from: at.small, to: at.fits, ring: idStarts("j") }
      : x.kind === "left"
        ? { ask: at.fits, from: at.tooMany, to: at.left, ring: ofIds([`tl${q}`, `tk${q}`, "ln", "tn"]) }
        : x.kind === "answer"
          ? { ask: at.left, from: at.answer, to: at.answer, ring: idStarts("leftL") }
          : { ask: at.answer, from: at.check, to: at.check, ring: idStarts("cap") }
  );
}
const lookOf = (x: DLineMeta) => (x.kind === "fact" ? LOOK.fact : x.kind === "left" ? LOOK.jleft : x.kind === "answer" ? LOOK.answer : LOOK.check);

/** A Check question: the written lines of n ÷ d, line by line, with the number line above. */
function LinesCheck({ n, d, q, form, onComplete }: { n: number; d: number; q: number; form: AnsForm; onComplete?: () => void }) {
  const { lines, meta } = factLines(n, d, { form });
  const { frames, at } = jumpsFrames(n, d);
  const plans = jumpsPlans(at, meta, n, d);
  const steps = lineSteps(lines, meta);
  return (
    <BoardCheck
      n={q}
      prompt={`${n} ÷ ${d}. Fill in the written steps, one line at a time.`}
      board={linesBoard(lines)}
      steps={steps.map((s, i) => ({ cells: s.cells, hint: meta[i].hint, show: lineShow(lines[i]), look: lookOf(meta[i]), diagnose: meta[i].diagnose }))}
      picture={(i, mode) => checkPic(frames, plans[i], { label: `${n} on a number line, jumps of ${d}` })(mode)}
      onComplete={onComplete}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (plan; round 1, L1): 23 apples into 5 bags (with
// "remainder"), 29 ÷ 4 lines (R), Mia says 30 ÷ 4 = 6 with 6 left over, 45 ÷ 5
// lines (0 left). Q1's answers (4 R 3) differ from the 14 ÷ 4 Watch (3 R 2).
// ============================================================================

const APPLES: Thing = { one: "apple", many: "apples", box: "bag", boxes: "bags", prep: "in" };

function Check({ onComplete }: { onComplete?: () => void }) {
  // `teach`: the remainder's name shows only in the show-it / done frame of part 3 (round 1, C1-01).
  const ap = bagsFrames(23, 5, { thing: APPLES, teach: true });
  const mia = bagsFrames(30, 4);
  const last = ap.at.rounds.length - 1;
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="23 apples. Share them equally into 5 bags. How many apples go in each bag?"
            answer={4}
            tone="b"
            picture={checkPic(ap.frames, { ask: ap.at.start, from: ap.at.rounds[0], to: ap.at.rounds[last], ring: idStarts("bag") }, { label: "23 apples and 5 bags" })}
            nudge="Give 1 to each bag. One round uses 5. How many rounds fit?"
            why={{ 5: "5 rounds use 25. That is more than 23.", 3: "3 rounds use 15. Another round fits.", 18: "Share, do not take away." }}
            showText="Watch: 4 rounds use 20. Each bag gets 4."
            praise="Yes! 4 in each bag."
            look={LOOK.deal}
            then={[
              {
                prompt: "How many apples are left over?",
                answer: 3,
                tone: "c",
                picture: checkPic(ap.frames, { ask: ap.at.rounds[last], from: ap.at.left, to: ap.at.left, ring: idStarts("d") }),
                nudge: "4 rounds used 20. Take 20 away from 23.",
                why: { 20: "20 are in the bags. How many are not?", 43: "Take away. Do not add." },
                showText: "Watch: 23 − 20 = 3. 3 are left over.",
                praise: "Yes! 3 are left over.",
                look: LOOK.left,
              },
              {
                prompt: "What do we call the 3 left over?",
                answer: "rem",
                options: [
                  { id: "rem", label: "the remainder" },
                  { id: "each", label: "the number in each bag" },
                ],
                // Asked over the apples with no label; "the remainder" shows only in the show-it and once done.
                picture: checkPic(ap.frames, { ask: ap.at.left, from: ap.at.name!, to: ap.at.name! }, { label: "23 apples in 5 bags, 3 left over" }),
                nudge: "The number in each bag is 4. What is the name for the number left over?",
                why: { each: "The number in each bag is 4. The 3 is left over." },
                showText: "Watch: the number left over is called the remainder.",
                praise: "Yes! The remainder is 3.",
                look: LOOK.name,
              },
              {
                prompt: "Check by multiplying: 5 × 4 + 3 = ☐",
                answer: 23,
                tone: "c",
                picture: checkPic(ap.frames, { ask: ap.at.answer, from: ap.at.check, to: ap.at.check, ring: idStarts("bag") }),
                nudge: "5 × 4 first. Then add the 3 left over.",
                why: { 20: "Add the 3 left over too.", 12: "Multiply 5 × 4. Do not add." },
                showText: "Watch: 5 × 4 = 20. 20 + 3 = 23.",
                praise: "Yes! We get back to 23.",
                look: LOOK.check,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => <LinesCheck q={2} n={29} d={4} form="R" onComplete={done} />,
        (done) => (
          <PickCheck
            n={3}
            prompt="Mia says 30 ÷ 4 = 6 with 6 left over. Is Mia right?"
            picture={<Still frames={mia.frames} k={mia.at.start} label="30 stickers and 4 bags" />}
            // Round 1, C1-07 / C1-15: it plays, and ends with 6 still in the pile (before the follow-ups' answers).
            showPicture={checkPic(mia.frames, { ask: mia.at.rounds[3], from: mia.at.rounds[4], to: mia.at.rounds[5] })("show")}
            options={YN}
            answer="no"
            why={{ yes: "Look at what is left over: 6. Is 6 less than 4?" }}
            showText="Watch: 6 left over is more than 4. Every bag can get 1 more."
            praise="Right! 6 left over is too many. Every bag can get 1 more."
            look={LOOK.miaLeft}
            then={[
              {
                prompt: "Give each bag 1 more. 6 − 4 = ☐ left over",
                answer: 2,
                tone: "c",
                picture: checkPic(mia.frames, { ask: mia.at.rounds[5], from: mia.at.rounds[6], to: mia.at.left, ring: idStarts("d") }),
                nudge: "One more round uses 4. Take 4 from the 6.",
                why: { 10: "Take away. Do not add.", 6: "Give each bag 1 more first." },
                showText: "Watch: 6 − 4 = 2.",
                praise: "Yes! 2 left over.",
                look: LOOK.miaLeft,
              },
              {
                prompt: "30 ÷ 4 = ☐ with 2 left over",
                answer: 7,
                picture: checkPic(mia.frames, { ask: mia.at.left, from: mia.at.answer, to: mia.at.answer, ring: idStarts("bag") }),
                nudge: "Mia had 6 in each bag. Each bag got 1 more.",
                why: { 6: "That is Mia's answer. Each bag got 1 more.", 8: "Only 1 more round fits." },
                showText: "Watch: 6 + 1 = 7. 30 ÷ 4 = 7 with 2 left over.",
                praise: "Yes! 30 ÷ 4 = 7 R 2.",
                look: LOOK.answer,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => <LinesCheck q={4} n={45} d={5} form="words" onComplete={done} />,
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
      pairLabel="Stickers in bags, then a number line"
      examples={[
        {
          id: "bags",
          label: "14 stickers into 4 bags",
          spot: LOOK.deal.target,
          lookFrom: exBags.at.rounds[0],
          frames: exBags.frames,
          moreSpots: [
            { spot: LOOK.left.target, lookFrom: exBags.at.left },
            { spot: LOOK.name.target, lookFrom: exBags.at.name },
          ],
        },
        {
          id: "jumps",
          label: "47 ÷ 6 on a number line",
          spot: LOOK.fact.target,
          lookFrom: exJumps.at.fits,
          frames: exJumps.frames,
          moreSpots: [
            { spot: LOOK.tooMany.target, lookFrom: exJumps.at.tooMany },
            { spot: LOOK.jleft.target, lookFrom: exJumps.at.left },
            { spot: LOOK.answer.target, lookFrom: exJumps.at.answer },
            { spot: LOOK.check.target, lookFrom: exJumps.at.check },
          ],
        },
        // Round 1, C1-06: a tab for "how many groups" (a different idea from the pair).
        { id: "groups", label: "Put 6 in each bag. How many bags?", frames: exGroups.frames },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <Check onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const U1_BUCKETS: U1Kind[] = ["lines", "story", "tooMany", "findStart"];

function linesProblem(): Problem {
  const [n, d] = drawU1();
  const form = anyForm();
  // Fading (10A): after 3 clean problems in a row, the Check-by-multiplying line drops.
  const { lines, meta } = factLines(n, d, { form, fade: faded(UNIT_ID, "lines") });
  const { frames, at } = jumpsFrames(n, d);
  const steps: Step[] = lineSteps(lines, meta);
  const plan = jumpsPlans(at, meta, n, d);
  hold(steps, frames, plan);
  return {
    title: "Written steps",
    bucket: "lines",
    story: `${n} ÷ ${d}. Fill in the written steps, one line at a time.`,
    steps,
    board: linesBoard(lines),
    // About half the draws start with no picture (the Tests have none).
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${n} on a number line, jumps of ${d}` }),
    wrapUp: `${n} ÷ ${d} = ${qr(Math.floor(n / d), n % d)}.`,
  };
}

function storyProblem(): Problem {
  const [n, d] = drawU1();
  const q = Math.floor(n / d);
  const r = n % d;
  const th = pick(THINGS);
  const who = pick(NAMES);
  const each = Math.random() < 0.5;
  const bags = bagsFrames(n, d, { thing: th });
  // Round 1, C1-06 / E1-04: a "how many groups" story's number line says "each jump is one bag of 6".
  const jumps = jumpsFrames(n, d, { groups: th });
  // Round 3, C3-01: the check steps are asked over the rows picture (as in Units 2–3), never over the
  // bags' "18 used" counter or the number line's 18 tick. A "how many groups" story's rows are its q groups.
  const rows = checkRowsFrames(n, d, { groupsFirst: !each });
  // Round 4 (Mr. Lee 2026-12-12): with nothing left over the story doesn't ask about a left over (no 0 blank).
  const story = each
    ? `${who} has ${n} ${th.many}. ${who} shares them equally ${th.prep === "on" ? "onto" : "into"} ${d} ${th.boxes}. How many ${th.many} go ${th.prep} each ${th.box}?${r ? " How many are left over?" : ""}`
    : `${who} has ${n} ${th.many}. ${who} puts ${d} ${th.prep} each ${th.box}. How many ${th.boxes} can ${who} ${fillOf(th)[0]}?${r ? ` How many ${th.many} are left over?` : ""}`;
  const leftWords = `${plural(r, th.one, th.many)} left over`;
  /** ", 2 stickers left over" or ". Nothing is left over" (never "0 left over" as the answer). */
  const leftEnd = r ? `, ${leftWords}` : ". Nothing is left over";
  const filled = fillOf(th)[1];
  // Round 2, L11: in a "how many groups" story the groups come first ("7 × 6": 7 bags of 6).
  const fact = each ? `${d} × ${q}` : `${q} × ${d}`;
  const steps: Step[] = [
    // Round 1, E1-08 / L6: two labeled boxes in words, never R ("☐ bags filled. ☐ stickers left over.").
    storyPair(th, each ? "each" : "groups", q, r, {
      // No printed computation in a story: it comes in the hint.
      hint: `Find ${n} ÷ ${d}. Use the biggest times fact for ${d} that fits ${n}.`,
      explain: each ? `${ansText(n, d, "words")}. ${plural(q, th.one, th.many)} ${th.prep} each ${th.box}${leftEnd}.` : `${ansText(n, d, "words")}. ${plural(q, th.box, th.boxes)} ${filled}${leftEnd}.`,
    }),
    // Round 2, C2-06: the multiply box comes first, then add the remainder.
    // Round 3, E3-01: with nothing left over there is no add step.
    num(`Check by multiplying: ${fact} = ☐`, d * q, {
      hint: each ? `${plural(d, th.box, th.boxes)} of ${q}. Use the times fact ${fact}.` : `${plural(q, th.box, th.boxes)} of ${d}. Use the times fact ${fact}.`,
      explain: r ? `${fact} = ${d * q}.` : `${fact} = ${d * q}. Nothing is left over. We get back to ${n}.`,
      diagnose: (v) => (v === d + q ? "Multiply. Do not add." : null),
    }),
    ...(r
      ? [
          num(`Add the ${r} left over: ${d * q} + ${r} = ☐`, n, {
            hint: `Add the ${r} left over.`,
            explain: `${d * q} + ${r} = ${n}. We get back to ${n}.`,
            diagnose: (v) => (v === d * q ? "Add the remainder too." : null),
          }),
        ]
      : []),
  ];
  const checks: PicPlan[] = [
    { ask: rows.at.rows, from: rows.at.tens, to: r ? rows.at.sum : rows.at.same, ring: idStarts("o"), frames: rows.frames },
    ...(r ? [{ ask: rows.at.sum, from: rows.at.sum, to: rows.at.same, ring: idStarts("sum"), frames: rows.frames }] : []),
  ];
  const plan: PicPlan[] = each
    ? [{ ask: bags.at.start, from: bags.at.rounds[0], to: bags.at.answer, ring: idStarts("bag"), frames: bags.frames }, ...checks]
    : [{ ask: jumps.at.start, from: jumps.at.fits, to: jumps.at.answer, ring: idStarts("j"), frames: jumps.frames }, ...checks];
  hold(steps, each ? bags.frames : jumps.frames, plan);
  return {
    title: "Story",
    bucket: "story",
    story,
    steps,
    visual: planVisual(each ? bags.frames : jumps.frames, plan, { words: Math.random() < 0.5, label: each ? `${n} ${th.many} and ${d} ${th.boxes}` : `${n} on a number line, jumps of ${d}` }),
    // Round 1, E1-09: "1 pencil left over".
    wrapUp: each ? `${plural(q, th.one, th.many)} ${th.prep} each ${th.box}${leftEnd}.` : `${plural(q, th.box, th.boxes)} ${fillOf(th)[1]}${leftEnd}.`,
  };
}

/** Mia's claim (right half the time; 3 steps either way). A wrong claim keeps a left over that is too big. */
function claimProblem(): Problem {
  const [n, d] = drawU1();
  const q = Math.floor(n / d);
  const r = n % d;
  const right = Math.random() < 0.5;
  const form = anyForm();
  const who = CHECKER.u1;
  const cq = right ? q : q - 1;
  const cr = right ? r : r + d;
  // Round 4: a right claim with nothing left over is just "28 ÷ 4 = 7" (never "R 0" / "with 0 left over").
  const claim = form === "R" || cr === 0 ? `${n} ÷ ${d} = ${qr(cq, cr)}` : `${n} ÷ ${d} = ${cq} with ${cr} left over`;
  const { frames, at } = bagsFrames(n, d);
  const last = at.rounds.length - 1;
  const steps: Step[] = [
    yesNo(`${who} says ${claim}. Is ${who} right?`, right, {
      // Round 4: a right claim with nothing left over has no R ("28 ÷ 4 = 7"), so the hint only checks.
      hint: cr ? `Look at what is left over: ${cr}. Is it less than ${d}? Then check by multiplying.` : `Check by multiplying: ${d} × ${cq}. Do you get back to ${n}?`,
      // Round 3, E3-01: no "+ 0" at 0 left over.
      explain: right ? (cr ? `Yes! ${cr} is less than ${d}, and ${d} × ${cq} + ${cr} = ${n}.` : `Yes! ${d} × ${cq} = ${n}. Nothing is left over.`) : `Right! ${cr} left over is too many. Every bag can get 1 more.`,
      showMe: right ? (cr ? `${cr} is less than ${d}. ${d} × ${cq} + ${cr} = ${n}.` : `${d} × ${cq} = ${n}. Nothing is left over.`) : `${cr} is not less than ${d}. Another round fits.`,
    }),
    ...(right
      ? [
          num(`Check by multiplying: ${d} × ${q} = ☐`, d * q, { hint: `Use the times fact ${d} × ${q}.`, explain: r ? `${d} × ${q} = ${d * q}.` : `${d} × ${q} = ${d * q}. Nothing is left over. We get back to ${n}. ${who} is right.`, diagnose: (v) => (v === d + q ? "Multiply. Do not add." : null) }),
          ...(r ? [num(`${d * q} + ${r} = ☐`, n, { hint: "Add the remainder.", explain: `${d * q} + ${r} = ${n}. ${who} is right.` })] : []),
        ]
      : [
          // Round 1, E1-30: the picture is bags, so "bag".
          // Round 4: when the extra round uses them all ("4 − 4"), the answer has no left over to print.
          num(`Give each bag 1 more. ${cr} − ${d} = ☐${r ? " left over" : ""}`, r, { hint: `One more round uses ${d}.`, explain: r ? `${cr} − ${d} = ${r}.` : `${cr} − ${d} = 0. Nothing is left over.`, diagnose: (v) => (v === cr + d ? "Take away. Do not add." : null) }),
          num(r ? `${n} ÷ ${d} = ☐ with ${r} left over` : `${n} ÷ ${d} = ☐`, q, { hint: `${who} had ${cq} in each bag. Each bag got 1 more.`, explain: `${cq} + 1 = ${q}. ${n} ÷ ${d} = ${qr(q, r)}.`, diagnose: (v) => (v === cq ? `That is ${who}'s number. Each bag got 1 more.` : null) }),
        ]),
  ];
  // Round 1, C1-09: a wrong tap's replay stops before the follow-up's number (a right claim: one round).
  // Round 2, C2-02: a wrong claim's replay is the Check's pattern: it plays Mia's rounds and stops with
  // her cr still in the pile (ringed), never the last round (which shows both follow-ups' answers).
  const mia = at.rounds[Math.max(0, last - 1)];
  const pile = ofIds(Array.from({ length: cr }, (_, i) => `d${i}`));
  const plan: PicPlan[] = right
    ? [
        { ask: at.start, from: at.rounds[0], to: at.rounds[0], ring: idStarts("bag"), playOnMiss: true },
        { ask: at.start, from: at.rounds[0], to: r ? at.rounds[last] : at.check, ring: idStarts("bag") },
        ...(r ? [{ ask: at.rounds[last], from: at.check, to: at.check }] : []),
      ]
    : [
        { ask: at.start, from: mia, to: mia, ring: pile, playOnMiss: true },
        { ask: mia, from: at.rounds[last], to: at.left, ring: pile },
        { ask: at.left, from: at.answer, to: at.answer, ring: idStarts("bag") },
      ];
  hold(steps, frames, plan);
  return {
    title: "Is it right?",
    bucket: "tooMany",
    story: `${who} found ${n} ÷ ${d}.`,
    steps,
    visual: planVisual(frames, plan, { label: `${n} things in ${d} bags` }),
    wrapUp: `${n} ÷ ${d} = ${qr(q, r)}.`,
  };
}

/**
 * Find the start (round 1, C1-05 / E1-05 / E1-10): the picture writes ☐ for the number until it is
 * typed, and no sum is printed. About half the draws ask it in one typed step (× then + in the hint
 * and Show me); the other half in two: how many are in the groups, then the blank.
 */
function findStartProblem(): Problem {
  const [n, d] = drawU1(true);
  const q = Math.floor(n / d);
  const r = n % d;
  const form = anyForm();
  const { frames, at } = bagsFrames(n, d, { hideTotal: true });
  const one = Math.random() < 0.5;
  const last = at.rounds.length - 1;
  // Round 2, E2-08: the blank is in the story, so the prompt has no second ☐. E2-03: the picture is bags.
  const blank = num("What number goes in the blank?", n, {
    hint: one ? `Multiply ${d} × ${q}. Then add the ${r} left over.` : `${d * q} are in the bags. Add the ${r} left over.`,
    explain: `${d} × ${q} + ${r} = ${n}. ${n} goes in the blank.`,
    showMe: `${d} × ${q} = ${d * q}. ${d * q} + ${r} = ${n}.`,
    diagnose: (v) => (v === d * q ? "Add the remainder too." : v === d * q - r ? "Add the remainder. Do not take it away." : null),
  });
  const steps: Step[] = one
    ? [blank]
    : [
        num(`How many are in the ${d} bags? ☐`, d * q, { hint: `${d} bags of ${q}. Use the times fact ${d} × ${q}.`, explain: `${d} × ${q} = ${d * q}.`, diagnose: (v) => (v === d + q ? "Multiply. Do not add." : null) }),
        blank,
      ];
  // Round 2, C2-01: the ask picture has no "used" counter (bagsFrames hideTotal); a miss rings one bag
  // ("7 in each bag"), never a product.
  const plan: PicPlan[] = one
    ? [{ ask: at.answer, from: at.rounds[0], to: at.check, ring: ofIds(["bag0"]) }]
    : [
        { ask: at.answer, from: at.rounds[0], to: at.rounds[last], ring: ofIds(["bag0"]) },
        { ask: at.answer, from: at.check, to: at.check, ring: idStarts("d") },
      ];
  hold(steps, frames, plan);
  return {
    title: "Find the start",
    bucket: "findStart",
    story: form === "R" ? `☐ ÷ ${d} = ${qr(q, r)}.` : `☐ ÷ ${d} = ${q} with ${r} left over.`,
    steps,
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `${d} bags of ${q}, ${r} left over` }),
    wrapUp: `${n} ÷ ${d} = ${qr(q, r)}.`,
  };
}

export const leftOver: Unit = {
  id: UNIT_ID,
  title: "Left Over",
  goal: "Share equally. Find how many in each group and how many are left over.",
  standard: "4.NBT.6",
  keyIdea: (
    <>
      <p>Use the biggest times fact that fits. Take it away. What is left is the remainder.</p>
      <p>The remainder is always less than the number you divide by. Write the remainder with R.</p>
    </>
  ),
  preview: () => <Still frames={exBags.frames} k={exBags.at.left} label="Stickers in bags, 2 left over" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Written steps", make: () => linesProblem(), buckets: ["lines"] },
    { label: "Stories", make: () => storyProblem(), buckets: ["story"] },
    { label: "Is it right?", make: () => claimProblem(), buckets: ["tooMany"] },
    { label: "Find the start", make: () => findStartProblem(), buckets: ["findStart"] },
  ],
  requiredBuckets: [...U1_BUCKETS],
  test: leftOverTest,
};

export type { BagsAt };
