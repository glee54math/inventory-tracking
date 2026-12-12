import { useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { Still, type PicPlan } from "../../../shared/anim/StepCheck";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { BoardCheck, LinesBoard, lineCells, type WrittenLine } from "../../../shared/components/StepLines";
import { pick, shuffle } from "../../../shared/lib/math";
import type { Problem, Step } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { threeQuestionsFrames, vansFrames, writeRFrames } from "../diagrams/mcScenes";
import { CHECKER, YN, checkPic, eqStep, hold, num, planVisual, yesNo } from "../mcKit";
import { HOLDERS, drawRem, nOf, type Holder } from "../mcLogic";
import { EVERY } from "../mcWords";
import { divideToks, remQuestions, remStory, rText } from "../remStories";
import { remaindersTest } from "./RemaindersInStoriesTest";

// ============================================================================
// Unit 4: Remainders in Stories (4.OA.3). Rebuilt 2026-12-12 (Mr. Lee 6C:
// the groups sentence in the Watch and Check; "R" and bigger numbers in
// Practice and Tests; note u4: "every" bold and underlined in Practice).
// Watch: 27 kids, 6 in each van (and 24 for none left over).
// ============================================================================

export const UNIT_ID = "remaindersInStories";

export const LOOK = {
  fill: { target: "u4-fill", label: "Explore: Fill the vans", say: "Look here. Fill one van at a time. Count the full vans." },
  left: { target: "u4-left", label: "Explore: Fill the vans", say: "Look here. The kids left over are the remainder." },
  three: { target: "u4-three", label: "Explore: Three questions", say: "Look here. The same numbers answer three questions. Read the question." },
  needed: { target: "u4-needed", label: "Explore: Three questions", say: "Look here. The kids left over need a van too. Add 1." },
  none: { target: "u4-none", label: "Explore: None left over", say: "Look here. Nothing is left over, so no extra van." },
  r: { target: "u4-r", label: "Explore: Write it with R", say: "Look here. 27 ÷ 6 = 4 R 3. We say 4 remainder 3." },
};

const KIDS = { one: "kid", many: "kids", box: "van", boxes: "vans" };
const exVans = vansFrames({ n: 27, d: 6, ...KIDS });
const exThree = threeQuestionsFrames(27, 6);
const exNone = vansFrames({ n: 24, d: 6, ...KIDS });
const exR = writeRFrames(27, 6, 24);

// ============================================================================
// CHECK FOR UNDERSTANDING (plan Unit 4)
// ============================================================================

function Check({ onComplete }: { onComplete?: () => void }) {
  const books = vansFrames({ n: 50, d: 8, one: "book", many: "books", box: "box", boxes: "boxes" });
  // Round 1, E1-23: the picture uses the story's own words.
  const teams = vansFrames({ n: 38, d: 5, one: "kid", many: "kids", box: "team", boxes: "teams", verb: "go", inEach: "on each team" });
  const boats = vansFrames({ n: 29, d: 4, one: "person", many: "people", box: "boat", boxes: "boats", verb: "fit", inEach: "in each boat" });
  // Round 1, C1-05b / E1-10: not the Watch's answers (4, 5, 3), and the asked number is not in the story.
  // Round 2, C2-09: not Q1's answers either (6, 7, 2): 44 cookies, bags of 5 → 8 full, 9 needed, 4 left over.
  // (Not 49 ÷ 5: its answer 10 would be a skip-count label on the bags, the drawRem rule.)
  const cookies = vansFrames({ n: 44, d: 5, one: "cookie", many: "cookies", box: "bag", boxes: "bags", verb: "go", inEach: "in each bag" });
  const lines: WrittenLine[] = [
    { label: "Groups.", bits: ["50 = ", { blank: { id: "g", answer: 6, tone: "a", digits: 2 } }, " groups of 8 + ", { blank: { id: "l", answer: 2, tone: "c", digits: 2 } }, " left over"] },
    {
      label: "Answer.",
      bits: [
        <>
          Boxes we need so {EVERY} book has a spot:{" "}
        </>,
        { blank: { id: "a", answer: 7, digits: 2 } },
      ],
    },
  ];
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <BoardCheck
            n={1}
            prompt="There are 50 books. Each box holds 8 books."
            board={(cell, view) => <LinesBoard lines={lines} cell={cell} now={view.finished ? 2 : view.step} />}
            steps={[
              {
                cells: lineCells(lines[0]),
                name: "Fill the boxes. Fill in this line.",
                hint: "Count by 8s: 8, 16, 24, and so on. How many 8s fit in 50? What is left?",
                show: "Watch: 6 boxes of 8 is 48. 2 books are left. 50 = 6 groups of 8 + 2 left over.",
                look: LOOK.fill,
                diagnose: (v) => (v[0] === 7 ? "7 groups of 8 is 56. That is more than 50." : v[1] !== null && v[1] >= 8 ? "8 or more left over makes one more full box." : null),
                praise: "Right! 6 full boxes and 2 left over.",
              },
              {
                cells: lineCells(lines[1]),
                name: "Read the question. Fill in this line.",
                hint: "The 2 books left over need a box too.",
                show: "Watch: 6 full boxes + 1 more box for the 2 left over = 7 boxes.",
                look: LOOK.needed,
                diagnose: (v) => (v[0] === 6 ? "The 2 left over need a box too." : v[0] === 2 ? "2 is the number of books left over. How many boxes?" : null),
                praise: "Yes! We need 7 boxes.",
              },
            ]}
            picture={(i, mode) => checkPic(books.frames, i === 0 ? { ask: books.at.start, from: books.at.fill1, to: books.at.sentence } : { ask: books.at.sentence, from: books.at.left, to: books.at.left }, { label: "50 books in boxes of 8" })(mode)}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="There are 38 kids. 5 kids go on each team. How many teams are full?"
            answer={7}
            tone="a"
            picture={checkPic(teams.frames, { ask: teams.at.start, from: teams.at.fill1, to: teams.at.full }, { label: "38 kids in teams of 5" })}
            nudge="Count by 5s: 5, 10, 15, and so on. How many full teams?"
            why={{ 8: "One team is not full. Count only the full teams.", 3: "This asks for full teams. Count by 5s." }}
            showText="Watch: 7 teams of 5 is 35. 7 teams are full."
            praise="Yes! 7 full teams."
            look={LOOK.fill}
            then={[
              {
                prompt: "How many kids are left over?",
                answer: 3,
                tone: "c",
                picture: checkPic(teams.frames, { ask: teams.at.full, from: teams.at.left, to: teams.at.remainder }, { label: "38 kids in teams of 5" }),
                nudge: "7 teams of 5 is 35. 38 − 35 = ?",
                why: { 7: "7 is the number of full teams. How many kids are left?", 2: "7 teams use 35 kids. How many of the 38 kids are left?" },
                showText: "Watch: 38 − 35 = 3. 3 kids are left over.",
                praise: "Yes! 3 kids are left over.",
                look: LOOK.left,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          // Round 1, C1-05c: the replay and the wrong-tap line stop before the 1 left over (the next box).
          <PickCheck
            n={3}
            prompt={
              <>
                There are 29 people. 4 people fit in each boat. {CHECKER.u4} says they need 7 boats so {EVERY} person has a seat. Is he right?
              </>
            }
            picture={checkPic(boats.frames, { ask: boats.at.start, from: boats.at.fill1, to: boats.at.full }, { label: "29 people in boats of 4" })}
            showPicture={checkPic(boats.frames, { ask: boats.at.start, from: boats.at.fill1, to: boats.at.full })("show")}
            options={YN}
            answer="no"
            why={{ yes: "7 boats are full. Does everyone have a seat?" }}
            showText="Watch: 7 boats of 4 is 28. Not everyone has a seat."
            praise="Right! 7 boats hold only 28 people."
            look={LOOK.needed}
            then={[
              {
                prompt: "29 = 7 groups of 4 + ☐ left over",
                answer: 1,
                tone: "c",
                picture: checkPic(boats.frames, { ask: boats.at.full, from: boats.at.left, to: boats.at.sentence }, { label: "29 people in boats of 4" }),
                nudge: "7 groups of 4 is 28. 29 − 28 = ?",
                why: { 7: "7 is the number of groups. How many are left over?" },
                showText: "Watch: 28 and 1 more make 29. 1 left over.",
                praise: "Yes! 1 left over.",
                look: LOOK.left,
              },
              {
                prompt: (
                  <>
                    How many boats do they need so {EVERY} person has a seat?
                  </>
                ),
                answer: 8,
                tone: "a",
                nudge: "The 1 person left over needs a seat too.",
                why: { 7: "1 person has no seat. Add 1 more boat.", 1: "1 is the number of people left over. How many boats?" },
                showText: "Watch: 7 full boats + 1 more = 8 boats.",
                praise: "Yes! They need 8 boats.",
                look: LOOK.needed,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          // Round 1, C1-05b: the replay ends before the cookies left over are counted; wrong picks name only the mix-up.
          <PickCheck
            n={4}
            prompt="There are 44 cookies. 5 cookies go in each bag. Which question has the answer 9?"
            picture={checkPic(cookies.frames, { ask: cookies.at.start, from: cookies.at.fill1, to: cookies.at.full }, { label: "44 cookies in bags of 5" })}
            showPicture={checkPic(cookies.frames, { ask: cookies.at.start, from: cookies.at.fill1, to: cookies.at.full })("show")}
            options={[
              {
                id: "need",
                label: (
                  <>
                    How many bags do we need so {EVERY} cookie has a spot?
                  </>
                ),
              },
              { id: "full", label: "How many bags are full?" },
              { id: "left", label: "How many cookies are left over?" },
            ]}
            answer="need"
            why={{ full: "That counts only the full bags. Is it 9?", left: "That counts cookies, not bags. Is it 9?" }}
            showText="Watch: 8 bags are full. The cookies left over need a bag too: 8 + 1 = 9."
            praise="Yes! We need 9 bags so every cookie has a spot."
            look={LOOK.three}
            then={[
              {
                prompt: "How many cookies are left over?",
                answer: 4,
                tone: "c",
                picture: checkPic(cookies.frames, { ask: cookies.at.full, from: cookies.at.left, to: cookies.at.left }, { label: "44 cookies in bags of 5" }),
                nudge: "8 bags of 5 is 40. 44 − 40 = ?",
                why: { 9: "9 is the number of bags we need. How many cookies are left?", 8: "8 is the number of full bags. How many cookies are left?", 5: "5 go in each bag. How many are left over?" },
                showText: "Watch: 44 − 40 = 4. 4 cookies are left over.",
                praise: "Yes! 4 cookies are left over.",
                look: LOOK.left,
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
      pairLabel="Fill the vans, and three questions"
      examples={[
        { id: "vans", label: "27 kids, 6 in each van", spot: LOOK.fill.target, lookFrom: exVans.at.fill1, frames: exVans.frames, moreSpots: [{ spot: LOOK.left.target, lookFrom: exVans.at.left }] },
        { id: "three", label: "Three questions", spot: LOOK.three.target, lookFrom: exThree.at.full, frames: exThree.frames, moreSpots: [{ spot: LOOK.needed.target, lookFrom: exThree.at.needed }] },
        { id: "none", label: "None left over", spot: LOOK.none.target, lookFrom: exNone.at.left, frames: exNone.frames },
        { id: "r", label: "Write it with R", spot: LOOK.r.target, lookFrom: exR.at.write, frames: exR.frames },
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
// PRACTICE (6 buckets; numbers to 278 ÷ 9)
// ============================================================================

export const U4_BUCKETS = ["fullGroups", "groupsNeeded", "leftOver", "noneLeft", "whichQuestion", "claim"] as const;

type Kind = "full" | "needed" | "left" | "fill";

/** Write the division, then divide (☐ R ☐; one box when nothing is left over). */
function divideSteps(n: number, d: number, q: number, r: number, h: Holder): Step[] {
  const write = eqStep([n, "÷", d], "w", {
    prompt: "Write the division.",
    hint: `Start with all the ${h.many}: ${n}. Divide by how many ${h.inEach}.`,
    showMe: `${n} ÷ ${d}.`,
    signs: "print",
    extra: (v) => (v[0] === d && v[1] === n ? `Start with all the ${h.many}: ${n} ÷ ${d}.` : null),
  });
  const toks = divideToks(n, d, q, r);
  const div = eqStep(toks, "d", {
    prompt: "Divide.",
    hint: `Think of a multiplication fact: what times ${d} is close to ${n}, and not over?${r > 0 ? " Then what is left?" : ""}`,
    showMe: r > 0 ? `${q} × ${d} = ${q * d}. ${n} − ${q * d} = ${r}. ${n} ÷ ${d} = ${q} R ${r}.` : `${q} × ${d} = ${n}. ${n} ÷ ${d} = ${q}.`,
    explain: rText(n, d, q, r),
    signs: "print",
    digits: 2,
    extra: (v) => (v[0] === q + 1 ? `${q + 1} × ${d} = ${(q + 1) * d}. That is more than ${n}.` : v[1] !== null && v[1] !== undefined && v[1] >= d ? `${v[1]} left over makes one more group of ${d}.` : null),
  });
  return [write, div];
}

function remPlan(f: ReturnType<typeof vansFrames>): PicPlan[] {
  const { at } = f;
  return [
    { ask: at.start, from: at.start, to: at.fill1 },
    { ask: at.fill1, from: at.fill, to: at.left },
    { ask: at.left, from: at.sentence, to: at.remainder },
  ];
}

function framesFor(n: number, d: number, h: Holder) {
  return vansFrames({ n, d, one: h.one, many: h.many, box: h.box, boxes: h.boxes, numbers: n > 99, verb: h.verb, inEach: h.inEach });
}

function questionStep(kind: Kind, n: number, d: number, q: number, r: number, h: Holder): Step {
  const Q = remQuestions(q, r, d, h, EVERY);
  const t = Q[kind];
  const hint: Record<Kind, string> = {
    full: `${n} ÷ ${d} = ${q}${r ? ` R ${r}` : ""}. Which number counts the full ${h.boxes}?`,
    // Round 2, E2-35: at 1 the noun is repeated ("The 1 child left over needs a table too"), never "It".
    needed: r ? `${q} full ${h.boxes} and ${nOf(r, h.one, h.many)} left over. ${r === 1 ? `The 1 ${h.one} left over needs` : "They need"} a ${h.box} too.` : `Nothing is left over. Do you need one more ${h.box}?`,
    left: `The remainder is what is left over.`,
    fill: `A full ${h.box} has ${d}. ${nOf(r, h.one, h.many)} ${r === 1 ? "is" : "are"} left over. How many more make ${d}?`,
  };
  const explain: Record<Kind, string> = {
    full: `${nOf(q, h.box, h.boxes)} ${q === 1 ? "is" : "are"} full.`,
    needed: r ? `We need ${q} + 1 = ${q + 1} ${h.boxes}.` : `We need ${nOf(q, h.box, h.boxes)}.`,
    left: `${nOf(r, h.one, h.many)} ${r === 1 ? "is" : "are"} left over.`,
    // Round 2, E2-34: right at 1 ("1 more egg").
    fill: `${d} − ${r} = ${d - r}. ${nOf(d - r, h.one, h.many)} more.`,
  };
  return num(t.node, t.answer, {
    hint: hint[kind],
    explain: explain[kind],
    tone: kind === "full" || kind === "needed" ? "a" : "c",
    diagnose: (v) => {
      if (kind === "needed" && v === q && r) return `${nOf(r, h.one, h.many)} still ${r === 1 ? "has" : "have"} no ${h.box}. Add 1 more.`;
      if (kind === "full" && v === q + 1) return `The ${r} left over ${r === 1 ? "does" : "do"} not fill a ${h.box}.`;
      if ((kind === "full" || kind === "needed") && v === r) return `${r} is the number of ${h.many} left over. How many ${h.boxes}?`;
      if (kind === "left" && v === q) return `${q} is the number of full ${h.boxes}. How many ${h.many} are left?`;
      if (kind === "fill" && v === r) return `${nOf(r, h.one, h.many)} ${r === 1 ? "is" : "are"} left over. How many more fill a ${h.box}?`;
      return null;
    },
  });
}

function storyProblem(kind: Kind, bucket: string, title: string, o: { none?: boolean } = {}): Problem {
  // (Mixed shows one title for every kind: round 1, C1-04, in the shell.)
  const { n, d, q, r } = drawRem({ none: o.none, big: Math.random() < 0.4 });
  const h = pick(HOLDERS);
  const f = framesFor(n, d, h);
  const steps: Step[] = [...divideSteps(n, d, q, r, h), questionStep(kind, n, d, q, r, h)];
  const plan = remPlan(f);
  hold(steps, f.frames, plan);
  const ans = remQuestions(q, r, d, h)[kind];
  return {
    title,
    bucket,
    story: remStory(n, d, h),
    steps,
    visual: planVisual(f.frames, plan, { words: true, label: `${n} ${h.many}, ${d} ${h.inEach}` }),
    wrapUp: wrapOf(kind, ans.answer, h, n, d, q, r),
  };
}

function wrapOf(kind: Kind, a: number, h: Holder, n: number, d: number, q: number, r: number): ReactNode {
  const words: Record<Kind, string> = {
    full: `${nOf(a, h.box, h.boxes)} ${a === 1 ? "is" : "are"} full.`,
    needed: `We need ${nOf(a, h.box, h.boxes)}.`,
    left: `${nOf(a, h.one, h.many)} ${a === 1 ? "is" : "are"} left over.`,
    fill: `${a} more ${a === 1 ? h.one : h.many} would fill one more ${h.box}.`,
  };
  return (
    <>
      {rText(n, d, q, r)}. {words[kind]}
    </>
  );
}

/** Which question has this answer? Then answer another question. */
function whichQuestionProblem(): Problem {
  const { n, d, q, r } = drawRem({ big: Math.random() < 0.3, apart: true });
  const h = pick(HOLDERS);
  const f = framesFor(n, d, h);
  const Q = remQuestions(q, r, d, h, EVERY);
  const kinds: Kind[] = ["full", "needed", "left"];
  const target = pick(kinds);
  const other = pick(kinds.filter((k) => k !== target));
  const order = shuffle(kinds);
  const pickQ: Step = {
    kind: "choice",
    prompt: `Which question has the answer ${Q[target].answer}?`,
    choices: order.map((k) => Q[k].text),
    // Note u4 / round 1, E1-22: "every" bold and underlined in Practice.
    display: order.map((k) => Q[k].node),
    correct: order.indexOf(target),
    hint: `${n} ÷ ${d} = ${q} R ${r}. Answer each question. Which one is ${Q[target].answer}?`,
    explain: `${Q[target].text} ${Q[target].answer}.`,
    // Round 1, C1-15: Show me names only this question's answer (not the next box's).
    // Round 2, E2-36: right at 1, and it ends with a statement (no quoted question).
    showMe:
      target === "full"
        ? `The full ${h.boxes}: ${q}. Pick the question about full ${h.boxes}.`
        : target === "needed"
          ? // Round 3, E3-52: the number sits next to its own noun ("24 full cups + 1 more = 25 cups."), as in Check Q3.
            `${r === 1 ? `The 1 ${h.one} left over needs` : `The ${h.many} left over need`} a ${h.box} too. ${nOf(q, `full ${h.box}`, `full ${h.boxes}`)} + 1 more = ${nOf(q + 1, h.box, h.boxes)}. Pick the question about ${h.boxes} we need.`
          : `The remainder is what is left over: ${r}. Pick the question about ${h.many} left over.`,
  };
  const steps: Step[] = [...divideSteps(n, d, q, r, h), pickQ, questionStep(other, n, d, q, r, h)];
  const plan = [...remPlan(f)];
  plan.splice(2, 0, { ask: f.at.left, from: f.at.sentence, to: f.at.remainder });
  hold(steps, f.frames, plan);
  return {
    title: "Which question?",
    bucket: "whichQuestion",
    story: remStory(n, d, h),
    steps,
    visual: planVisual(f.frames, plan, { words: true, label: `${n} ${h.many}, ${d} ${h.inEach}` }),
    wrapUp: (
      <>
        {rText(n, d, q, r)}. Full: {q}. Needed: {q + 1}. Left over: {r}. The question decides the answer.
      </>
    ),
  };
}

/**
 * Ty says … (half right): Yes / No, then a question. Round 1, C1-02: after a
 * right claim the question asks what the claim did not say (a "needed" claim
 * → how many are left over; a "full" claim → how many we need). After a wrong
 * claim it asks the claim's own question.
 */
function claimProblem(): Problem {
  const { n, d, q, r } = drawRem({ big: Math.random() < 0.3, apart: true });
  const h = pick(HOLDERS);
  const f = framesFor(n, d, h);
  const kind: Kind = Math.random() < 0.6 ? "needed" : "full";
  const right = Math.random() < 0.5;
  const Q = remQuestions(q, r, d, h, EVERY);
  const claim = right ? Q[kind].answer : kind === "needed" ? q : q + 1;
  const ask: Kind = right ? (kind === "needed" ? "left" : "needed") : kind;
  const ans = Q[ask].answer;
  const who = CHECKER.u4;
  const said =
    kind === "needed" ? (
      <>
        we need {nOf(claim, h.box, h.boxes)} so {EVERY} {h.one} has {h.spot}
      </>
    ) : (
      <>
        {nOf(claim, h.box, h.boxes)} {claim === 1 ? "is" : "are"} full
      </>
    );
  const leftWords = r === 1 ? `The ${h.one} left over needs a ${h.box} too` : `The ${h.many} left over need a ${h.box} too`;
  const steps: Step[] = [
    ...divideSteps(n, d, q, r, h),
    yesNo(`Is ${who} right?`, right, {
      hint: `${n} ÷ ${d} = ${q} R ${r}. Read what ${who} says again.`,
      explain: right ? `Yes! ${who} is right.` : `Right! ${who} is not right.`,
      showMe: kind === "needed" ? `${leftWords}, so ${who} is ${right ? "" : "not "}right.` : `${r === 1 ? `The ${h.one} left over does` : `The ${h.many} left over do`} not fill a ${h.box}, so ${who} is ${right ? "" : "not "}right.`,
    }),
    questionStep(ask, n, d, q, r, h),
  ];
  const plan = [...remPlan(f)];
  plan.splice(2, 0, { ask: f.at.left, from: f.at.sentence, to: f.at.remainder, playOnMiss: true });
  hold(steps, f.frames, plan);
  return {
    title: "Is it right?",
    bucket: "claim",
    story: (
      <>
        {remStory(n, d, h)} {who} says {said}.
      </>
    ),
    steps,
    visual: planVisual(f.frames, plan, { words: true, label: `${n} ${h.many}, ${d} ${h.inEach}` }),
    wrapUp: wrapOf(ask, ans, h, n, d, q, r),
  };
}

export const remaindersInStories: Unit = {
  id: UNIT_ID,
  title: "Remainders in Stories",
  goal: "Divide with some left over. The question decides the answer: full groups, groups needed, or how many are left over.",
  standard: "4.OA.3",
  keyIdea: (
    <>
      <p>27 kids, 6 in each van: 27 = 4 groups of 6 + 3 left over. The 3 left over is the remainder. We write 27 ÷ 6 = 4 <span data-tts-say="remainder">R</span> 3.</p>
      <p>Read the question. It may ask for the full groups, the groups we need, or how many are left over. The things left over need one more group.</p>
    </>
  ),
  preview: () => <Still frames={exVans.frames} k={exVans.at.left} label="Vans of 6 kids" />,
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Full groups", make: () => storyProblem("full", "fullGroups", "Full groups"), buckets: ["fullGroups"] },
    { label: "Groups needed", make: () => storyProblem("needed", "groupsNeeded", "Groups needed"), buckets: ["groupsNeeded"] },
    { label: "Left over", make: () => storyProblem(Math.random() < 0.5 ? "left" : "fill", "leftOver", "Left over"), buckets: ["leftOver"] },
    { label: "None left over", make: () => storyProblem("needed", "noneLeft", "None left over", { none: true }), buckets: ["noneLeft"] },
    { label: "Which question?", make: () => whichQuestionProblem(), buckets: ["whichQuestion"] },
    { label: "Is it right?", make: () => claimProblem(), buckets: ["claim"] },
  ],
  requiredBuckets: [...U4_BUCKETS],
  test: remaindersTest,
};

