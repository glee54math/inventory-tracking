import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { idStarts, ShowMe, Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, QuestionHead, TypeCheck } from "../../../shared/components/KCheck";
import { customStep, pointing, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ComparePick, checkPic, hold, planVisual, type Way } from "../../../MG7/MultiplyByOneDigitLab/mbKit";
import { boxFrames, matFrames, platesFrames } from "../diagrams/ddScenes";
import { BoxPic, BoxPicks, PartsText, YN, answerPair, anyForm, bestPicksText, boxLines, fullParts, lineSteps, linesBoard, newBoxStore, num, shareLines, yesNo, type BoxStore } from "../ddKit";
import { CHECKER, bestParts, drawU4, leePick, type U4Kind, qr } from "../ddLogic";
import { platesPlans } from "./ShareTensOnes";
import { matPlans } from "./ShareBigger";
import { groupsYouKnowTest } from "./GroupsYouKnowTest";

// ============================================================================
// Unit 4: Groups You Know (the box). Built 2026-12-11 from the approved plan
// (8A + note, 9A). Any pick of groups that fits is right and the box grows a
// part; only the biggest ten (or number) each time keeps the solve clean.
// Compare ways (box vs share lines) is a required Practice type. Watch
// numbers 156 ÷ 4.
// ============================================================================

export const UNIT_ID = "groupsYouKnow";

export const LOOK = {
  tryIt: { target: "u4-try", label: "Explore: 156 ÷ 4 on the box", say: "Look here. 4 × 30 fits. 4 × 40 is too many." },
  pick: { target: "u4-pick", label: "Explore: 156 ÷ 4 on the box", say: "Look here. Pick the biggest tens number that fits." },
  left: { target: "u4-left", label: "Explore: 156 ÷ 4 on the box", say: "Look here. Take away what the pick used." },
  sum: { target: "u4-sum", label: "Explore: 156 ÷ 4 on the box", say: "Look here. Add the parts on top." },
  small: { target: "u4-small", label: "Explore: small picks work too", say: "Look here. Small picks work. They make more parts." },
};

const exBox = boxFrames(156, 4, { tryIt: true });
const exSmall = boxFrames(156, 4, { parts: [10, 10, 10, 9], small: true });

/** The box picture with the student's parts (and the sum once added). */
const boxPicOf = (n: number, d: number, store: BoxStore, withSum: boolean) => {
  const parts = fullParts(n, d, store);
  return <BoxPic n={n} d={d} parts={parts} sumText={withSum ? `${parts.join(" + ")} = ${Math.floor(n / d)}` : undefined} />;
};

/** A Check question: picks on the box, then add the parts (and the remainder). */
function BoxPicksCheck({ q, n, d, onComplete }: { q: number; n: number; d: number; onComplete?: () => void }) {
  const store = useMemo(newBoxStore, []);
  const [picked, setPicked] = useState(false);
  const quo = Math.floor(n / d);
  const r = n % d;
  return (
    <div className="align-stack-wrap" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <QuestionHead n={q}>{`${n} ÷ ${d} with the box. Use facts you know to take away groups of ${d}. Stop when less than ${d} is left.`}</QuestionHead>
      <BoxPicks n={n} d={d} store={store} selfHelp={{ look: LOOK.pick }} onDone={() => setPicked(true)} />
      {picked && (
        <TypeCheck
          n={q}
          prompt={
            <>
              Add the parts on top: <PartsText n={n} d={d} store={store} /> = ☐
            </>
          }
          answer={quo}
          tone="c"
          picture={(mode) => boxPicOf(n, d, store, mode === "done" || mode === "show")}
          nudge="Add the numbers on top of the box."
          why={{}}
          showText={`Watch: ${fullParts(n, d, store).join(" + ")} = ${quo}.`}
          praise={`Yes! ${n} ÷ ${d} = ${quo}${r ? ` R ${r}` : ""}.`}
          look={LOOK.sum}
          then={
            r
              ? [
                  {
                    prompt: `${n} ÷ ${d} = ${quo} R ☐`,
                    answer: r,
                    tone: "c",
                    picture: () => boxPicOf(n, d, store, true),
                    nudge: `What is left in the box is less than ${d}. That is the remainder.`,
                    why: { [quo]: "That is the number in each group. What is left over?" },
                    showText: `Watch: ${r} is left. ${n} ÷ ${d} = ${qr(quo, r)}.`,
                    praise: `Yes! ${n} ÷ ${d} = ${qr(quo, r)}.`,
                    look: LOOK.left,
                  },
                ]
              : []
          }
          onComplete={onComplete}
        />
      )}
    </div>
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (plan; round 1, L3): 168 ÷ 7 (its first pick, 20,
// is not the Watch's 30), 174 ÷ 6, Lee picks 4 × 30 = 120 for 136 ÷ 4 (does
// it fit?), 159 ÷ 7.
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const lee = boxFrames(136, 4, { parts: [30, 4] });
  const who = CHECKER.u4;
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => <BoxPicksCheck q={1} n={168} d={7} onComplete={done} />,
        (done) => <BoxPicksCheck q={2} n={174} d={6} onComplete={done} />,
        (done) => (
          <PickCheck
            n={3}
            // Round 2, E2-04: say what it fits in (the same words as Practice and the Test).
            prompt={`136 ÷ 4. ${who} picks 4 × 30 = 120. Does 120 fit in 136?`}
            picture={<Still frames={lee.frames} k={lee.at.start} label="A box 4 tall with 136 inside" />}
            showPicture={checkPic(lee.frames, { ask: lee.at.start, from: lee.at.start, to: lee.at.part[0] })("show")}
            options={YN}
            answer="yes"
            why={{ no: "Is 120 more than 136?" }}
            showText="Watch: 120 is less than 136. It fits."
            praise="Yes! 120 fits in 136."
            look={LOOK.pick}
            then={[
              {
                prompt: "What is left? 136 − 120 = ☐",
                answer: 16,
                tone: "c",
                picture: checkPic(lee.frames, { ask: lee.at.part[0], from: lee.at.left[0], to: lee.at.left[0], ring: idStarts("lft") }),
                nudge: "Take 120 away from 136.",
                why: { 256: "Take away. Do not add.", 26: "136 − 100 = 36. Then take 20 more." },
                showText: "Watch: 136 − 120 = 16.",
                praise: "Yes! 16 left.",
                look: LOOK.left,
              },
              {
                prompt: "The next part is 4 × 4 = 16. So 136 ÷ 4 = ☐.",
                answer: 34,
                tone: "c",
                picture: checkPic(lee.frames, { ask: lee.at.left[0], from: lee.at.part[1], to: lee.at.sum, ring: idStarts("bt") }),
                nudge: "Add the parts on top: 30 and 4.",
                why: { 30: "Add the 4 part too.", 70: "30 + 4, not 30 + 40." },
                showText: "Watch: 30 + 4 = 34.",
                praise: "Yes! 136 ÷ 4 = 34.",
                look: LOOK.sum,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => <BoxPicksCheck q={4} n={159} d={7} onComplete={done} />,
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
      pairLabel="156 ÷ 4 on the box, then small picks"
      examples={[
        {
          id: "box",
          label: "156 ÷ 4 on the box",
          spot: LOOK.tryIt.target,
          lookFrom: exBox.at.tryIt,
          frames: exBox.frames,
          moreSpots: [
            { spot: LOOK.pick.target, lookFrom: exBox.at.part[0] },
            { spot: LOOK.left.target, lookFrom: exBox.at.left[0] },
            { spot: LOOK.sum.target, lookFrom: exBox.at.sum },
          ],
        },
        { id: "small", label: "Small picks work too", spot: LOOK.small.target, lookFrom: exSmall.at.part[0], frames: exSmall.frames },
      ]}
    />
  );
}

/** Compare ways preview (the Practice type draws new numbers). */
function Compare() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-compare" data-readaloud-part>
      <p style={{ fontWeight: 800, margin: 0 }}>Compare ways: 132 ÷ 4 with the box and by sharing each place.</p>
      <Still frames={boxFrames(132, 4).frames} k={boxFrames(132, 4).at.sum} label="132 ÷ 4 on the box: 30 + 3 = 33" />
      <Still frames={matFrames(132, 4).frames} k={matFrames(132, 4).at.combine} label="132 ÷ 4 on a place mat: 33 in each group" />
      {!open ? (
        <button type="button" className="btn ghost" onClick={() => setOpen(true)}>
          Pick a way
        </button>
      ) : (
        <ComparePick ways={WAYS} />
      )}
    </div>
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

export const U4_BUCKETS: U4Kind[] = ["box", "boxLeft", "fits", "compare"];

const WAYS: [Way, Way] = [
  {
    name: "The box",
    phrase: "the box way",
    reasons: [
      { text: "I can use times facts I know.", ok: true },
      { text: "I can pick any groups that fit.", ok: true },
      { text: "I never have to subtract.", ok: false },
    ],
  },
  {
    name: "Share by place",
    phrase: "sharing by place",
    reasons: [
      { text: "Each place shares on its own.", ok: true },
      { text: "I use small facts I know.", ok: true },
      { text: "I never have to subtract.", ok: false },
    ],
  },
];

/**
 * The box way as steps: the picks (one custom step; each right pick asks what is left), add the parts,
 * the answer. `hideParts` (Compare ways; round 1, C1-18): the add step says only "Add the parts on
 * top." and the parts are in the box picture, which is hidden while way 2 is worked.
 */
function boxSteps(n: number, d: number, store: BoxStore, hideParts = false): Step[] {
  const q = Math.floor(n / d);
  const r = n % d;
  const picks = customStep(
    {
      // Round 2, E2-05: the picks' own line asks for the groups ("Pick some groups of 4."), so this says it once.
      prompt: `Use facts you know. Stop when less than ${d} is left.`,
      // Round 1, E1-22 / L5: "the biggest tens number" (a ten is one stick).
      hint: q >= 10 ? `Try tens: ${d} × 10 = ${d * 10}, ${d} × 20 = ${d * 20}. Which is the biggest that fits in ${n}?` : `Use a times fact for ${d}.`,
      explain: `${bestPicksText(n, d)}.`,
      showMe: `The biggest picks: ${bestPicksText(n, d)}.`,
    },
    (onDone, onWrong, onEdit) => <BoxPicks n={n} d={d} store={store} onDone={(p) => onDone([p.join(",")])} onMiss={onWrong} onNotBest={onWrong} onEdit={onEdit} />,
    bestPicksText(n, d)
  );
  const sumPrompt: ReactNode = hideParts ? (
    "Add the parts on top. ☐"
  ) : (
    <>
      Add the parts on top: <PartsText n={n} d={d} store={store} /> = ☐
    </>
  );
  return [
    picks,
    num(sumPrompt, q, {
      hint: "Add the numbers on top of the box.",
      explain: (
        <>
          <PartsText n={n} d={d} store={store} /> = {q}.
        </>
      ),
      diagnose: (v) => (v === n ? `${n} is inside the box. Add the numbers on top.` : null),
    }),
    answerPair(`${n} ÷ ${d} = `, q, r, anyForm(), { hint: `The top is ${q}. What is left in the box is the remainder.`, explain: `${n} ÷ ${d} = ${qr(q, r)}.` }),
  ];
}

/** The picture for the box steps: a Show me plays the biggest picks; after the picks, the student's box. */
function boxVisual(n: number, d: number, store: BoxStore) {
  const bf = boxFrames(n, d, { tryIt: true });
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = Math.min(help?.step ?? done, 3);
    if (i === 0) {
      if (help?.showMe && help.step === 0) return <ShowMe frames={bf.frames} from={bf.at.tryIt!} to={bf.at.left[bf.at.left.length - 1]} />;
      if (pointing(help, 0)) return <Still frames={bf.frames} k={bf.at.start} label={`A box ${d} tall with ${n} inside`} />;
      return null;
    }
    return boxPicOf(n, d, store, i >= 2);
  };
}

/** The box as written lines (the Test's form; round 1, C1-16), about half of the box draws. */
function boxLinesProblem(bucket: "box" | "boxLeft", n: number, d: number): Problem {
  const { lines, meta } = boxLines(n, d, anyForm());
  const { frames, at } = boxFrames(n, d, { tryIt: true });
  const steps: Step[] = lineSteps(lines, meta);
  const plan: PicPlan[] = [
    { ask: at.start, from: at.tryIt!, to: at.part[0], ring: idStarts("lft") },
    { ask: at.part[0], from: at.left[0], to: at.left[0], ring: idStarts("lft") },
    { ask: at.left[0], from: at.part[1], to: at.part[1], ring: idStarts("lft") },
    { ask: at.left[1], from: at.sum, to: at.sum, ring: idStarts("bt") },
    { ask: at.sum, from: at.sum, to: at.sum },
  ];
  hold(steps, frames, plan);
  return {
    title: "The box",
    bucket,
    story: `${n} ÷ ${d} with the box. Use the biggest tens number that fits. Fill in the lines.`,
    steps,
    board: linesBoard(lines),
    visual: planVisual(frames, plan, { words: Math.random() < 0.5, label: `A box ${d} tall with ${n} inside` }),
    wrapUp: `${n} ÷ ${d} = ${qr(Math.floor(n / d), n % d)}.`,
  };
}

function boxProblem(bucket: "box" | "boxLeft"): Problem {
  const [n, d] = drawU4(bucket);
  // Round 1, C1-16: about half the draws are the Test's line form.
  if (Math.random() < 0.5) return boxLinesProblem(bucket, n, d);
  const store = newBoxStore();
  const steps = boxSteps(n, d, store);
  return {
    title: "The box",
    bucket,
    story: `${n} ÷ ${d} with the box. A box ${d} tall has ${n} inside. How long is the top?`,
    steps,
    visual: boxVisual(n, d, store),
    wrapUp: `${n} ÷ ${d} = ${qr(Math.floor(n / d), n % d)}.`,
  };
}

/**
 * Does it fit? (round 1, C1-17 / L4: the Test's "Lee's pick" kind). Lee's pick fits about half the
 * time. Round 2, C2-05: a pick that fits is the biggest tens number about 2 times in 3, else a smaller
 * one; a pick that is too many is 10 or 20 over (ddLogic `leePick`), so the follow-up is never a fixed
 * step from Lee's number. Fits: what is left? Too many: the biggest tens number that fits. Then the
 * answer. A wrong tap on a "No" plays "4 × 40 = 160 is too many." (the `over` frame).
 */
function fitsProblem(): Problem {
  const fits = Math.random() < 0.5;
  // Round 3, C3-04: redraw when "What is left?" would be Lee's own pick (n − d × p = p).
  let n: number, d: number, p: number;
  do {
    [n, d] = drawU4("fits");
    p = leePick(n, d, fits);
  } while (n - d * p === p);
  const [t] = bestParts(n, d);
  const q = Math.floor(n / d);
  const r = n % d;
  const who = CHECKER.u4;
  // A smaller pick that fits: the box shows Lee's part, then the biggest picks for the rest.
  const { frames, at } = fits ? boxFrames(n, d, { parts: [p, ...bestParts(n - d * p, d)] }) : boxFrames(n, d, { tryIt: true, over: p });
  const L = n - d * p;
  const steps: Step[] = [
    // Round 2, E2-04: "Does 120 fit in 156?" (Practice, Check and Test say it the same way).
    // Round 4 (Mr. Lee Q1): "Lee picks 4 × 30 = 120." (no group count).
    yesNo(`${who} picks ${d} × ${p} = ${d * p}. Does ${d * p} fit in ${n}?`, fits, {
      hint: `Is ${d * p} more than ${n}?`,
      explain: fits ? `Yes! ${d * p} is less than ${n}. It fits.` : `Right! ${d * p} is more than ${n}. It does not fit.`,
      showMe: fits ? `${d * p} is less than ${n}. It fits.` : `${d * p} is more than ${n}. That is too many.`,
    }),
    fits
      ? num(`What is left? ${n} − ${d * p} = ☐`, L, { hint: `Take ${d * p} away from ${n}.`, explain: `${n} − ${d * p} = ${L}.`, diagnose: (v) => (v === n + d * p ? "Take away. Do not add." : null) })
      : num(`Pick the biggest tens number that fits: ${d} × ☐`, t, {
          hint: `${d} × ${p} is too many. Try a smaller tens number.`,
          explain: `${d} × ${t} = ${d * t} fits.`,
          diagnose: (v) =>
            v % 10 !== 0 ? "Pick a tens number, like 10, 20 or 30." : d * v > n ? `${d} × ${v} = ${d * v}. That is more than ${n}.` : d * (v + 10) <= n ? `There is room for more groups of ${d}. Try a bigger tens number.` : null,
        }),
    answerPair(`${n} ÷ ${d} = `, q, r, anyForm(), {
      hint: fits
        ? L >= 10 * d
          ? `Keep picking groups of ${d} from ${L} until less than ${d} is left. Then add the parts on top.`
          : `Pick the rest: the biggest times fact for ${d} that fits ${L}. Then add the parts on top.`
        : `${d} × ${t} = ${d * t}. Take it away, pick the rest, then add the parts on top.`,
      explain: `${fits ? [p, ...bestParts(L, d)].map((x) => `${d} × ${x} = ${d * x}`).join(", then ") : bestPicksText(n, d)}. ${n} ÷ ${d} = ${qr(q, r)}.`,
    }),
  ];
  // Round 1, C1-09: a wrong tap's replay never shows the next box's number. Round 2, C2-05: the "No"
  // has a replay too (start → "4 × 40 = 160 is too many."), on a wrong tap and on Show me.
  const last = at.part.length - 1;
  const plan: PicPlan[] = fits
    ? [
        { ask: at.start, from: at.start, to: at.part[0], ring: idStarts("lft"), playOnMiss: true },
        { ask: at.part[0], from: at.left[0], to: at.left[0], ring: idStarts("lft") },
        { ask: at.left[0], from: at.part[Math.min(1, last)], to: at.sum, ring: idStarts("bt") },
      ]
    : [
        { ask: at.start, from: at.over!, to: at.over!, ring: idStarts("lft"), playOnMiss: true },
        { ask: at.over!, from: at.tryIt!, to: at.part[0], ring: idStarts("lft") },
        { ask: at.part[0], from: at.part[Math.min(1, last)], to: at.sum, ring: idStarts("bt") },
      ];
  hold(steps, frames, plan);
  return {
    title: "Does it fit?",
    bucket: "fits",
    story: `${n} ÷ ${d} with the box.`,
    steps,
    visual: planVisual(frames, plan, { label: `A box ${d} tall with ${n} inside` }),
    wrapUp: `${n} ÷ ${d} = ${qr(q, r)}.`,
  };
}

/**
 * Compare ways (9A, a required type): the box, then the share lines, then pick a way and a true
 * reason (a custom step, never graded). Way 1's answers stay hidden ("✓") until the pick.
 */
function compareProblem(): Problem {
  const [n, d] = drawU4("compare");
  const store = newBoxStore();
  const box = boxSteps(n, d, store, true);
  const B = box.length;
  const { lines, meta } = shareLines(n, d, { form: "words" });
  const lsteps = lineSteps(lines, meta).map((s) => ({ ...s, cells: s.cells.map((c) => ({ ...c, id: `w${c.id}` })) }));
  const S = lsteps.length;
  const pickStep = customStep({ prompt: "Compare the two ways.", hint: "", explain: "Both ways give the same answer." }, (onDone) => <ComparePick ways={WAYS} onDone={() => onDone()} />, "You picked a way.");
  pickStep.noHint = true;
  box.forEach((s) => (s.hideDoneUntil = B + S));
  const steps: Step[] = [...box, ...lsteps, pickStep];
  const two = n < 100;
  const pf = two ? platesFrames(n, d) : null;
  const mf = two ? null : matFrames(n, d);
  const lplan: PicPlan[] = pf ? platesPlans(pf.at, meta).map((p) => ({ ...p, frames: pf.frames })) : matPlans(mf!.at, meta).map((p) => ({ ...p, frames: mf!.frames }));
  const frames = (pf ?? mf)!.frames;
  const dummy: PicPlan = { ask: 0, from: 0, to: 0 };
  const plan: PicPlan[] = [dummy, dummy, dummy, ...lplan, lplan[lplan.length - 1]];
  hold(steps, frames, plan);
  const lv = planVisual(frames, plan, { words: true, label: two ? `${n} in blocks, ${d} plates` : `${n} on a place mat with ${d} groups` });
  const bv = boxVisual(n, d, store);
  const board = linesBoard(lines, "Way 2: share by place", B);
  return {
    title: "Compare ways",
    bucket: "compare",
    story: `${n} ÷ ${d}. Do it both ways. Way 1: the box. Way 2: share by place.`,
    steps,
    board: (cell, view) => board((id) => cell(`w${id}`), view),
    visual: (done, help) => ((help?.step ?? done) < B ? bv(done, help) : lv(done, help)),
    wrapUp: `${n} ÷ ${d} = ${qr(Math.floor(n / d), n % d)}. Both ways give ${Math.floor(n / d)}.`,
  };
}

export const groupsYouKnow: Unit = {
  id: UNIT_ID,
  title: "Groups You Know",
  goal: "Use the box. Pick groups you know until less than one group is left.",
  standard: "4.NBT.6",
  keyIdea: (
    <>
      <p>Pick groups you know, like 4 × 10. Each pick is a part of the box. Take it away and pick again.</p>
      <p>Stop when less than one group is left. Add the parts on top. A big tens number, like 30, is fastest.</p>
    </>
  ),
  preview: () => <Still frames={exBox.frames} k={exBox.at.sum} label="A box with two parts" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "The box", make: (b) => boxProblem(((b as U4Kind) ?? (Math.random() < 0.5 ? "box" : "boxLeft")) as "box" | "boxLeft"), buckets: ["box", "boxLeft"], bucketNames: { box: "Fill the box", boxLeft: "Fill the box: some left over" } },
    { label: "Does it fit?", make: () => fitsProblem(), buckets: ["fits"] },
    { label: "Compare ways", make: () => compareProblem(), buckets: ["compare"] },
  ],
  requiredBuckets: [...U4_BUCKETS],
  test: groupsYouKnowTest,
};

export { bestParts };
