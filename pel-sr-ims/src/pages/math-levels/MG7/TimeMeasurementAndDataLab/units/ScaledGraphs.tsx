import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { BuildCheck, CheckSequence, PickCheck, TapBuildInput, TypeCheck, type TapBoardSpec } from "../../../shared/components/KCheck";
import { checkPic, planVisual, showMs, idStarts, Show, Still } from "../../../shared/anim/StepCheck";
import { pick, shuffle } from "../../../shared/lib/math";
import { customStep, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { B, C, Col, list, upto, plural } from "../diagrams/kit";
import { barGraphFrames, halfEndFrames, pictureGraphFrames, IcoWord, ROW_COLORS, type Ico, type Row } from "../diagrams/graphScenes";
import { YES_NO, num, still, yn } from "./common";
import { InSlot, ToolSlot, makeSlot } from "../../../shared/anim/FractionTools";
import { TOPICS, barRows, drawSpec, lenaClaim, pictureRows, rowTotal, topic, twoStepRows } from "./graphData";
import { scaledGraphsTest } from "./ScaledGraphsTest";

// ============================================================================
// Unit 5 · Picture Graphs and Bar Graphs (scaled graphs, 3.MD.3), rebuilt 2026-12-06
// (Claude's calls, Mr. Lee away). Read the key (or the side numbers) first:
// each picture or square stands for 2, 5 or 10 (decisions 7, 8). Skip count
// along the row. Students draw graphs on the shared tap board (decision 9),
// with the new `scale` so the numbers under the bars count by 2s, 5s or 10s.
// Each row keeps its own color; the counts are violet.
// ============================================================================

const LOOK = {
  key: { target: "u5-key", label: "Watch: Picture graph, the key", say: "Look here. Read the key first. Each apple stands for 5." },
  count: { target: "u5-count", label: "Watch: Picture graph, count by 5s", say: "Look here. Count by 5s along the row." },
  bar: { target: "u5-bar", label: "Watch: Bar graph, each square is 5", say: "Look here. Each square is 5, not 1." },
  more: { target: "u5-more", label: "Watch: How many more?", say: "Look here. Read both bars. The extra part is how many more." },
  halfBar: { target: "u5-halfbar", label: "Watch: How many more? A bar that stops halfway.", say: "Look here. The bar stops halfway between 30 and 40." },
  two: { target: "u5-two", label: "Watch: Two steps", say: "Look here. Put two bars together first. Then compare." },
  half: { target: "u5-half", label: "Watch: Half a picture", say: "Look here. Half a picture is half of 10." },
};

const APPLE: Ico = TOPICS[0].ico;
const MEDAL: Ico = TOPICS[2].ico;

const FRUIT: Row[] = [
  { name: "Apples", n: 4 },
  { name: "Pears", n: 2 },
  { name: "Grapes", n: 5 },
];
const BARS: Row[] = [
  { name: "Plums", n: 10 },
  { name: "Pears", n: 15 },
  { name: "Grapes", n: 25 },
];
const PETS: Row[] = [
  { name: "Cats", n: 10 },
  { name: "Dogs", n: 20 },
  { name: "Fish", n: 35 },
];
const SNACKS: Row[] = [
  { name: "Popcorn", n: 15 },
  { name: "Grapes", n: 10 },
  { name: "Yogurt", n: 30 },
];
const SPORT: Row[] = [
  { name: "Soccer", n: 3.5 },
  { name: "Tennis", n: 2 },
];

function Watch() {
  const ex = useMemo(
    () => ({
      a: pictureGraphFrames(FRUIT, APPLE, 5, "Fruit votes", 0),
      b: barGraphFrames(BARS, 5, "Fruit votes", 1, { squares: true }),
      c: barGraphFrames(PETS, 10, "Pet votes", 2, { cmp: 1 }),
      e: barGraphFrames(SNACKS, 5, "Snack votes", 0, { cmp: 1, two: 2 }),
      d: pictureGraphFrames(SPORT, MEDAL, 10, "Sport votes", 0),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Picture graph and Bar graph"
      examples={[
        { id: "a", label: "Picture graph", frames: ex.a.frames, spot: LOOK.key.target, lookFrom: ex.a.at.key, moreSpots: [{ spot: LOOK.count.target, lookFrom: ex.a.at.count }] },
        { id: "b", label: "Bar graph", frames: ex.b.frames, spot: LOOK.bar.target, lookFrom: ex.b.at.axis },
        { id: "c", label: "How many more?", frames: ex.c.frames, spot: LOOK.more.target, lookFrom: ex.c.at.cmp, moreSpots: [{ spot: LOOK.halfBar.target, lookFrom: ex.c.at.read }] },
        { id: "e", label: "Two steps", frames: ex.e.frames, spot: LOOK.two.target, lookFrom: ex.e.at.sum },
        { id: "d", label: "Half a picture", frames: ex.d.frames, spot: LOOK.half.target, lookFrom: ex.d.at.count },
      ]}
    />
  );
}

// ============================================================================
// CHECK: 4 questions. 8 of 11 answers typed (and one graph drawn).
// ============================================================================

const ringGraph = idStarts("n", "bar", "ax", "key", "p");

const Q1_ROWS: Row[] = [
  { name: "Apples", n: 6 },
  { name: "Grapes", n: 3 },
  { name: "Pears", n: 4 },
];
const Q2_ROWS: Row[] = [
  { name: "Dogs", n: 25 },
  { name: "Cats", n: 40 },
  { name: "Fish", n: 10 },
];
const Q4_ROWS: Row[] = [
  { name: "Dogs", n: 15 },
  { name: "Cats", n: 20 },
  { name: "Fish", n: 45 },
];

function GraphCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => pictureGraphFrames(Q1_ROWS, APPLE, 5, "Fruit votes", 0), []);
  const q1b = useMemo(() => pictureGraphFrames(Q1_ROWS, APPLE, 5, "Fruit votes", 1), []);
  const q2 = useMemo(() => barGraphFrames(Q2_ROWS, 5, "Pet votes", 0, { squares: true }), []);
  const q2c = useMemo(() => barGraphFrames(Q2_ROWS, 5, "Pet votes", 0, { cmp: 1 }), []);
  const q3h = useMemo(() => pictureGraphFrames([{ name: "Hockey", n: 3.5 }], MEDAL, 10, "Sport votes", 0), []);
  // Part 2 is asked over 3 whole medals and a "?" spot, not the finished row (round 3, C3-41).
  const q3e = useMemo(() => halfEndFrames("Hockey", 3, 35, MEDAL, 10, "Sport votes"), []);
  const q4 = useMemo(() => barGraphFrames(Q4_ROWS, 10, "Pet votes", 0, { cmp: 1, two: 2 }), []);
  const soccer: TapBoardSpec = { kind: "bars", labels: [<Col key="s" c={ROW_COLORS[0]}>Soccer</Col>], names: ["Soccer"], answer: [3], icons: ["🏅"], max: 6 };
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many votes for <Col c={ROW_COLORS[0]}>Apples</Col>?
              </>
            }
            answer={30}
            tone="c"
            picture={checkPic(q1.frames, { ask: q1.at.ask, from: q1.at.ask, to: q1.at.total, ring: ringGraph }, { label: "A picture graph of fruit votes" })}
            nudge="Read the key. Each apple is 5. Count by 5s."
            why={{ 6: "Each apple is 5 votes, not 1. Count by 5s.", 11: "Count by 5s: one number for each apple." }}
            showText="Each apple is 5. 5, 10, 15, 20, 25, 30. 30 votes."
            praise={
              <>
                Yes! <C>30</C> votes.
              </>
            }
            look={LOOK.key}
            then={[
              {
                prompt: (
                  <>
                    How many votes for <Col c={ROW_COLORS[1]}>Grapes</Col>?
                  </>
                ),
                answer: 15,
                tone: "c",
                picture: checkPic(q1b.frames, { ask: q1b.at.key, from: q1b.at.key, to: q1b.at.total, ring: ringGraph }, { label: "A picture graph of fruit votes" }),
                nudge: "Count by 5s along the Grapes row.",
                why: { 3: "Each apple is 5. Count by 5s.", 8: "Count by 5s: one number for each apple." },
                showText: "5, 10, 15. 15 votes.",
                praise: (
                  <>
                    Yes! <C>15</C>.
                  </>
                ),
                look: LOOK.count,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={
              <>
                Lena counted 5 squares for <Col c={ROW_COLORS[0]}>Dogs</Col>. She says Dogs got 5 votes. Is she right?
              </>
            }
            picture={<Still frames={q2.frames} k={q2.at.ask} label="A bar graph of pet votes" />}
            showPicture={<Show frames={q2.frames} from={q2.at.ask} to={q2.at.value} />}
            options={YES_NO}
            answer="no"
            why={{ yes: "Each square is 5, not 1. Count by 5s." }}
            showText="Each square is 5. 5 squares: 5, 10, 15, 20, 25."
            praise="Right! Each square is 5, not 1."
            look={LOOK.bar}
            then={[
              {
                prompt: (
                  <>
                    How many votes for <Col c={ROW_COLORS[0]}>Dogs</Col>?
                  </>
                ),
                answer: 25,
                tone: "c",
                picture: checkPic(q2.frames, { ask: q2.at.axis, from: q2.at.axis, to: q2.at.value, ring: ringGraph }, { label: "A bar graph of pet votes" }),
                nudge: "Count by 5s to the end of the bar.",
                why: { 5: "That counts squares. Each square is 5.", 30: "The bar ends at 25. Count again." },
                showText: "5, 10, 15, 20, 25. 25 votes.",
                praise: (
                  <>
                    Yes! <C>25</C>.
                  </>
                ),
                look: LOOK.bar,
              },
              {
                prompt: (
                  <>
                    How many more votes for <Col c={ROW_COLORS[1]}>Cats</Col> than <Col c={ROW_COLORS[0]}>Dogs</Col>?
                  </>
                ),
                answer: 15,
                tone: "c",
                picture: checkPic(q2c.frames, { ask: q2c.at.value, from: q2c.at.value, to: q2c.at.more, ring: ringGraph }, { label: "A bar graph of pet votes" }),
                nudge: "Read Cats. Line it up with Dogs. How much longer is it?",
                why: { 65: "Look at the 2 bars. The longer one goes past the shorter one. That extra part is how many more.", 3: "Each square is 5. Count by 5s.", 40: "40 is Cats. Take away Dogs: 40 − 25." },
                showText: "Cats 40. Dogs 25. 40 − 25 = 15.",
                praise: (
                  <>
                    Yes! 40 − 25 = <C>15</C> more.
                  </>
                ),
                look: LOOK.more,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <BuildCheck
            n={3}
            prompt={
              <>
                Each medal <span aria-hidden>🏅</span> = <B>10</B> votes. <Col c={ROW_COLORS[0]}>Soccer</Col> got 30 votes. Tap medals to make the row.
              </>
            }
            spec={soccer}
            nudge="Count by 10s as you tap: 10, 20, 30."
            why={(v) => (v[0] === 30 ? "Each medal is 10. 30 is 3 medals." : null)}
            showText="10, 20, 30: 3 medals."
            praise={
              <>
                Yes! 3 medals: 10, 20, <C>30</C>.
              </>
            }
            look={LOOK.key}
            then={[
              {
                prompt: "Hockey got 35 votes. Does its row end with a whole medal or half a medal?",
                answer: "half",
                options: [
                  { id: "whole", label: "A whole medal 🏅" },
                  { id: "half", label: "Half a medal 🏅" },
                ],
                picture: checkPic(q3e.frames, { ask: q3e.at.ask, from: q3e.at.ask, to: q3e.at.half, ring: ringGraph }, { label: "A picture graph row" }),
                nudge: "10, 20, 30. 35 is 5 more. Is 5 a whole 10?",
                why: { whole: "35 is 3 tens and 5 more. 5 is half of 10." },
                showText: "10, 20, 30. 35 is past 30, but not up to 40. Half a medal.",
                praise: "Yes! Half a medal.",
                look: LOOK.half,
              },
              {
                prompt: (
                  <>
                    How many votes is half a medal?
                  </>
                ),
                answer: 5,
                tone: "c",
                // Asked over the row with its half medal and no count labels; the show-it counts to "+5" (C3-41).
                picture: checkPic(q3h.frames, { ask: q3h.at.key, from: q3h.at.key, to: q3h.at.count, ring: ringGraph }, { label: "A picture graph row" }),
                nudge: "Half of 10.",
                why: { 10: "That is a whole medal. Half of 10?" },
                showText: "Half of 10 is 5.",
                praise: (
                  <>
                    Yes! Half a medal is <C>5</C>.
                  </>
                ),
                look: LOOK.half,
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
                How many votes for <Col c={ROW_COLORS[0]}>Dogs</Col> and <Col c={ROW_COLORS[1]}>Cats</Col> together?
              </>
            }
            answer={35}
            tone="c"
            picture={checkPic(q4.frames, { ask: q4.at.ask, from: q4.at.ask, to: q4.at.sum, ring: ringGraph }, { label: "A bar graph of pet votes" })}
            nudge="Read Dogs. Read Cats. Put them together."
            why={{ 3: "Each square is 10. Count by 10s.", 20: "20 is Cats. Add Dogs too.", 15: "15 is Dogs. Add Cats too." }}
            showText="Dogs 15. Cats 20. 15 + 20 = 35."
            praise={
              <>
                Yes! 15 + 20 = <C>35</C>.
              </>
            }
            look={LOOK.two}
            then={[
              {
                prompt: (
                  <>
                    The <Col c={ROW_COLORS[2]}>Fish</Col> bar stops halfway between two numbers. How many votes for Fish?
                  </>
                ),
                answer: 45,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.sum, from: q4.at.sum, to: q4.at.two, ring: ringGraph }, { label: "A bar graph of pet votes" }),
                nudge: "Count by 10s to 40. Halfway to 50 is 5 more.",
                why: { 40: "The bar goes past 40. Halfway to 50.", 50: "The bar stops before 50. Halfway.", 5: "Each square is 10. Count by 10s." },
                showText: "10, 20, 30, 40. Halfway to 50 is 45.",
                praise: (
                  <>
                    Yes! <C>45</C>.
                  </>
                ),
                look: LOOK.halfBar,
              },
              {
                prompt: (
                  <>
                    How many more votes for <Col c={ROW_COLORS[2]}>Fish</Col> than for Dogs and Cats together?
                  </>
                ),
                answer: 10,
                tone: "c",
                picture: checkPic(q4.frames, { ask: q4.at.two, from: q4.at.two, to: q4.at.more, ring: ringGraph }, { label: "A bar graph of pet votes" }),
                nudge: "Fish is 45. Dogs and Cats together are 35. 45 − 35.",
                why: { 80: "Look at 45 and 35. The extra part is how many more. 45 − 35.", 30: "Use Dogs and Cats together: 35.", 25: "Use Dogs and Cats together: 35." },
                showText: "45 − 35 = 10. 10 more votes.",
                praise: (
                  <>
                    Yes! 45 − 35 = <C>10</C> more.
                  </>
                ),
                look: LOOK.two,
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
      {(introActive || showCheck) && <GraphCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const GRAPH_BUCKETS = ["read-picture", "read-bar", "compare", "draw"] as const;
type Bucket = (typeof GRAPH_BUCKETS)[number];

/** Read a picture graph: the key, then a row. 3 in 10 are words first (as on the Test); they ask only the total (C1-09). */
function readPictureProblem(): Problem {
  const key = pick([2, 5, 10]);
  const t = topic();
  const ico = t.ico;
  let rows = pictureRows(key, t.names);
  // Never a one-picture row: its votes would be the key again, step 1's answer (round 3, C3-47).
  while (rows.every((r) => r.n === 1)) rows = pictureRows(key, t.names);
  const ok = rows.map((r, i) => i).filter((i) => rows[i].n !== 1);
  const who = pick(ok);
  const words = Math.random() < 0.3;
  const total = rowTotal(rows[who], key);
  const f = pictureGraphFrames(rows, ico, key, t.what, who);
  const whole = Math.floor(rows[who].n);
  const half = rows[who].n > whole;
  const totalStep = num(total, {
    prompt: (
      <>
        How many votes for <Col c={ROW_COLORS[who]}>{rows[who].name}</Col>?
      </>
    ),
    hint: half ? `Count by ${key}s: one number for each ${ico.one}. Half a picture is ${key / 2}.` : `Count by ${key}s along the row: one number for each ${ico.one}.`,
    showMe: `${list(upto(key, whole))}${half ? `, and ${key / 2} more` : ""}: ${total}.`,
    showMeHoldMs: showMs(f.frames, words ? f.at.ask : f.at.key, f.at.total),
    explain: `${total} votes.`,
    tone: "c",
    diagnose: (v) => (v === whole || v === rows[who].n ? `Each ${ico.one} is ${key}, not 1. Count by ${key}s.` : v === whole + key ? `Count by ${key}s: one number for each ${ico.one}.` : null),
  });
  return {
    title: "Read a picture graph",
    bucket: "read-picture",
    story: words ? (
      <>
        On a picture graph, each <IcoWord ico={ico} /> stands for {key} votes. The <Col c={ROW_COLORS[who]}>{rows[who].name}</Col> row has {whole} {plural(whole, ico.one, ico.many)}
        {half ? " and half a picture" : ""}.
      </>
    ) : (
      <>Read the picture graph.</>
    ),
    visual: planVisual(
      f.frames,
      words
        ? [{ ask: f.at.ask, from: f.at.ask, to: f.at.total, ring: ringGraph }]
        : [
            { ask: f.at.ask, from: f.at.ask, to: f.at.key, ring: idStarts("key") },
            { ask: f.at.key, from: f.at.key, to: f.at.total, ring: ringGraph },
          ],
      { words, label: "A picture graph" }
    ),
    steps: words
      ? [totalStep]
      : [
          num(key, {
            prompt: (
              <>
                Read the key. How many <B>votes</B> does each <IcoWord ico={ico} /> stand for?
              </>
            ),
            hint: "The key is under the graph.",
            showMe: `Each ${ico.one} = ${key} votes.`,
            showMeHoldMs: showMs(f.frames, f.at.ask, f.at.key),
            explain: `Each ${ico.one} is ${key} votes.`,
            tone: "b",
          }),
          totalStep,
        ],
    wrapUp: (
      <>
        {rows[who].name}: <C>{total}</C> votes.
      </>
    ),
  };
}

function readBarProblem(): Problem {
  const yes = Math.random() < 0.5;
  const { scale, rows, who, v, said, squaresSaid, what } = lenaClaim(yes);
  const sq = Math.floor(v / scale);
  const f = barGraphFrames(rows, scale, what, who, { squares: true });
  const name = <Col c={ROW_COLORS[who]}>{rows[who].name}</Col>;
  return {
    title: "Read a bar graph",
    bucket: "read-bar",
    story: (
      <>
        Lena reads the {name} bar. She says {rows[who].name} got {said} {plural(said, "vote", "votes")}.
      </>
    ),
    visual: planVisual(
      f.frames,
      [
        // The replay starts on the ask picture, so "each square is …" lights in front of the student (round 3, C3-43).
        { ask: f.at.ask, from: f.at.ask, to: f.at.value, ring: ringGraph, playOnMiss: true },
        { ask: f.at.axis, from: f.at.axis, to: f.at.value, ring: ringGraph },
      ],
      { label: "A bar graph" }
    ),
    steps: [
      {
        ...yn(yes, <>Is Lena right?</>, yes ? `Yes. ${v} votes.` : squaresSaid ? `Right! She counted squares. Each square is ${scale}.` : `Right! She read the wrong line. Count by ${scale}s to the end of the bar.`, `Each square is ${scale}. Count by ${scale}s to the end of the bar.`),
        showMe: `Count by ${scale}s to the end of the bar: ${v}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.value),
      },
      yes
        ? num(sq, {
            prompt: (
              <>
                How many whole squares does the {name} bar have?
              </>
            ),
            hint: "Count the squares, not the numbers.",
            showMe: `${list(upto(1, sq))}: ${sq} whole ${plural(sq, "square", "squares")}.`,
            showMeHoldMs: showMs(f.frames, f.at.ask, f.at.axis),
            explain: `${sq} whole ${plural(sq, "square", "squares")}. Each is ${scale}.`,
            tone: "b",
            diagnose: (x) => (x === v ? `${v} is the number of votes. Count the squares.` : null),
          })
        : num(v, {
            prompt: (
              <>
                How many votes for {name}?
              </>
            ),
            hint: `Count by ${scale}s to the end of the bar.`,
            showMe: `${list(upto(scale, sq))}${v % scale ? `, then halfway: ${v}` : ""}.`,
            showMeHoldMs: showMs(f.frames, f.at.axis, f.at.value),
            explain: `${v} votes.`,
            tone: "c",
            diagnose: (x) => (x === sq && scale > 1 ? `That counts squares. Each square is ${scale}.` : x === said ? `That is what Lena said. Count by ${scale}s to the end of the bar.` : null),
          }),
    ],
    wrapUp: (
      <>
        {rows[who].name}: <C>{v}</C>.
      </>
    ),
  };
}

/** The two bars or rows to compare, the bigger first (no ties). */
function comparePair(bars: boolean, key: number): { rows: Row[]; i: number; j: number; val: (r: Row) => number; what: string; ico: Ico } {
  const t = topic();
  const rows = bars ? barRows(key, t.names) : pictureRows(key, t.names);
  const val = (r: Row) => (bars ? r.n : rowTotal(r, key));
  let [i, j] = shuffle([0, 1, 2]).slice(0, 2);
  if (val(rows[i]) < val(rows[j])) [i, j] = [j, i];
  if (val(rows[i]) === val(rows[j])) rows[i] = { ...rows[i], n: rows[i].n + (bars ? key : 1) };
  return { rows, i, j, val, what: t.what, ico: t.ico };
}

const extraLine = (bars: boolean) => (bars ? "Look at the 2 bars. The longer one goes past the shorter one. That extra part is how many more." : "Look at the 2 rows. The longer row goes past the shorter one. That extra part is how many more.");

function twoStepProblem(): Problem {
  const { scale, rows, a, b, c, what } = twoStepRows();
  const A = rows[a].n;
  const B = rows[b].n;
  const Cn = rows[c].n;
  const f = barGraphFrames(rows, scale, what, a, { cmp: b, two: c });
  const nm = (k: number) => <Col c={ROW_COLORS[k]}>{rows[k].name}</Col>;
  return {
    title: "How many more?",
    bucket: "compare",
    story: (
      <>
        How many more votes for {nm(a)} and {nm(b)} together than for {nm(c)}?
      </>
    ),
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: f.at.sum, ring: ringGraph },
        { ask: f.at.sum, from: f.at.sum, to: f.at.two, ring: ringGraph },
        { ask: f.at.two, from: f.at.two, to: f.at.more, ring: ringGraph },
      ],
      { label: "A bar graph" }
    ),
    steps: [
      num(A + B, {
        prompt: (
          <>
            How many votes for {nm(a)} and {nm(b)} together?
          </>
        ),
        hint: `Read both bars. Count by ${scale}s. Then add them.`,
        showMe: `${rows[a].name} ${A}. ${rows[b].name} ${B}. ${A} + ${B} = ${A + B}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.sum),
        explain: `${A} + ${B} = ${A + B}.`,
        tone: "c",
        diagnose: (v) => (v === A || v === B ? "That is one bar. Put both bars together." : null),
      }),
      num(Cn, {
        prompt: (
          <>
            How many votes for {nm(c)}?
          </>
        ),
        hint: `Count by ${scale}s to the end of the bar.`,
        showMe: `${rows[c].name}: ${Cn}.`,
        showMeHoldMs: showMs(f.frames, f.at.sum, f.at.two),
        explain: `${Cn}.`,
        tone: "c",
        diagnose: (v) => (v === Cn / scale ? `That counts squares. Each square is ${scale}.` : null),
      }),
      num(A + B - Cn, {
        prompt: (
          <>
            How many <C>more</C> for the two together?
          </>
        ),
        hint: `${A + B} − ${Cn}.`,
        showMe: `${A + B} − ${Cn} = ${A + B - Cn}.`,
        showMeHoldMs: showMs(f.frames, f.at.two, f.at.more),
        explain: `${A + B - Cn} more.`,
        tone: "c",
        diagnose: (v) => (v === A + B + Cn ? extraLine(true) : v === A - Cn || v === Cn - A || v === Cn - B || v === B - Cn ? `Put ${rows[a].name} and ${rows[b].name} together first: ${A + B}.` : null),
      }),
    ],
    wrapUp: (
      <>
        {A} + {B} = {A + B}. {A + B} − {Cn} = <C>{A + B - Cn}</C> more.
      </>
    ),
  };
}

/** How many more / how many fewer (one step), or two steps (C1-03). Picture graph or bar graph. */
function compareProblem(): Problem {
  const form = pick(["more", "fewer", "two"] as const);
  if (form === "two") return twoStepProblem();
  const fewer = form === "fewer";
  const bars = Math.random() < 0.5;
  const key = pick([2, 5, 10]);
  const { rows, i, j, val, what, ico } = comparePair(bars, key);
  const a = val(rows[i]);
  const b = val(rows[j]);
  const f = bars ? barGraphFrames(rows, key, what, i, { cmp: j, fewer }) : pictureGraphFrames(rows, ico, key, what, i, { cmp: j, fewer });
  const at = f.at as Record<string, number>;
  const first = bars ? at.read : at.count;
  const nm = (k: number) => <Col c={ROW_COLORS[k]}>{rows[k].name}</Col>;
  return {
    title: fewer ? "How many fewer?" : "How many more?",
    bucket: "compare",
    story: fewer ? (
      <>
        How many fewer votes for {nm(j)} than {nm(i)}?
      </>
    ) : (
      <>
        How many more votes for {nm(i)} than {nm(j)}?
      </>
    ),
    visual: planVisual(
      f.frames,
      [
        { ask: f.at.ask, from: f.at.ask, to: bars ? at.value : at.total, ring: ringGraph },
        { ask: bars ? at.value : at.total, from: bars ? at.value : at.total, to: at.cmp, ring: ringGraph },
        { ask: at.cmp, from: at.cmp, to: at.more, ring: ringGraph },
      ],
      { label: bars ? "A bar graph" : "A picture graph" }
    ),
    steps: [
      num(a, {
        prompt: (
          <>
            How many votes for {nm(i)}?
          </>
        ),
        hint: bars ? `Each square is ${key}. Count by ${key}s.` : `Each ${ico.one} is ${key}. Count by ${key}s.`,
        showMe: `${a}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, bars ? at.value : at.total),
        explain: `${a}.`,
        tone: "c",
      }),
      num(b, {
        prompt: (
          <>
            How many votes for {nm(j)}?
          </>
        ),
        hint: `Count by ${key}s.`,
        showMe: `${b}.`,
        showMeHoldMs: showMs(f.frames, first, at.cmp),
        explain: `${b}.`,
        tone: "c",
      }),
      num(a - b, {
        prompt: (
          <>
            How many <C>{fewer ? "fewer" : "more"}</C>?
          </>
        ),
        hint: `${a} − ${b}.`,
        showMe: `${a} − ${b} = ${a - b}.`,
        showMeHoldMs: showMs(f.frames, at.cmp, at.more),
        explain: `${a - b} ${fewer ? "fewer" : "more"}.`,
        tone: "c",
        diagnose: (v) => (v === a + b ? extraLine(bars) : null),
      }),
    ],
    wrapUp: (
      <>
        {a} − {b} = <C>{a - b}</C> {fewer ? "fewer" : "more"}.
      </>
    ),
  };
}

/** The data as a small table (the story of a "draw" problem). */
function DataTable({ rows, values }: { rows: Row[]; values: number[] }): ReactNode {
  return (
    <table className="tmd-table" style={{ borderCollapse: "collapse", marginTop: 6, alignSelf: "flex-start" }}>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.name}>
            <td style={{ padding: "2px 10px", fontWeight: 800 }}>
              <Col c={ROW_COLORS[i]}>{r.name}</Col>
            </td>
            <td style={{ padding: "2px 10px", fontWeight: 800 }}>{values[i]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * Draw the graph on the tap board (whole pictures only; reading halves stays in the read buckets:
 * lead's call C1-21 option B, Mr. Lee away). After the board step (or its Show me) the finished
 * graph is shown, so Show me is a picture, not only words.
 */
function drawProblem(): Problem {
  const d = drawSpec();
  const { spec, rows, values, key, bars, ico, what } = d;
  const target = 1 + Math.floor(Math.random() * 2);
  const slot = makeSlot();
  const done = bars ? barGraphFrames(rows.map((r, i) => ({ name: r.name, n: values[i] })), key, what, 0) : pictureGraphFrames(rows, ico, key, what, 0);
  const unitWord = (n: number) => (bars ? plural(n, "square", "squares") : plural(n, ico.one, ico.many));
  return {
    title: "Draw the graph",
    bucket: "draw",
    story: (
      <>
        {bars ? (
          <>Finish the bar graph. Each square is {key}.</>
        ) : (
          <>
            Finish the picture graph. Each <IcoWord ico={ico} /> = {key} votes.
          </>
        )}{" "}
        The first row is done. Use the votes in the table.
      </>
    ),
    visual: (stepsDone) => (
      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
        <DataTable rows={rows} values={values} />
        {stepsDone === 0 ? <ToolSlot key="tap" slot={slot} /> : still(done.frames, done.at.ask, bars ? "The finished bar graph" : "The finished picture graph")}
      </div>
    ),
    steps: [
      customStep(
        {
          prompt: <>{bars ? "Tap to make the other bars." : "Tap to make the other rows."}</>,
          hint: bars ? `Count by ${key}s as you tap. Stop at the number in the table.` : `Count by ${key}s as you tap ${ico.many}.`,
          showMe: rows.map((r, i) => `${r.name}: ${values[i]} is ${r.n} ${unitWord(r.n)}`).join(". ") + ".",
          explain: "The graph matches the table.",
        },
        (onDone, onWrong, onEdit) => (
          <InSlot slot={slot}>
            <TapBuildInput spec={spec} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />
          </InSlot>
        ),
        "graph made"
      ),
      num(rows[target].n, {
        prompt: (
          <>
            How many {bars ? "squares" : ico.many} did you tap for <Col c={ROW_COLORS[target]}>{rows[target].name}</Col>?
          </>
        ),
        hint: `Count by ${key}s to ${values[target]}. How many numbers did you say?`,
        showMe: `${list(upto(key, rows[target].n))}: ${rows[target].n} ${unitWord(rows[target].n)}.`,
        explain: `${rows[target].n} ${unitWord(rows[target].n)} for ${values[target]}.`,
        tone: "b",
        diagnose: (v) => (v === values[target] ? `${values[target]} is the number of votes. Each ${bars ? "square" : ico.one} is ${key}: how many did you tap?` : null),
      }),
    ],
    wrapUp: (
      <>
        Each {bars ? "square" : ico.one} is {key}. The graph matches the table.
      </>
    ),
  };
}

export function graphProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...GRAPH_BUCKETS]);
  if (bucket === "read-bar") return readBarProblem();
  if (bucket === "compare") return compareProblem();
  if (bucket === "draw") return drawProblem();
  return readPictureProblem();
}

function Preview() {
  const f = useMemo(() => pictureGraphFrames(FRUIT, APPLE, 5, "Fruit votes", 0), []);
  return <div className="tmd-preview">{still(f.frames, f.at.total, "A picture graph of fruit votes")}</div>;
}

export const scaledGraphs: Unit = {
  id: "scaledGraphs",
  title: "Picture Graphs and Bar Graphs",
  goal: "Read and draw graphs where each picture or square stands for 2, 5 or 10.",
  standard: "3.MD.3",
  keyIdea: (
    <>
      <p>
        Read the key first. Each picture or square stands for <B>2, 5 or 10</B>, not 1.
      </p>
      <p>Skip count along the row. To find how many more or fewer, read both rows. The extra part is the difference.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Read a picture graph", make: () => readPictureProblem(), buckets: ["read-picture"] },
    { label: "Read a bar graph", make: () => readBarProblem(), buckets: ["read-bar"] },
    { label: "How many more?", make: () => compareProblem(), buckets: ["compare"] },
    { label: "Draw the graph", make: () => drawProblem(), buckets: ["draw"] },
  ],
  requiredBuckets: [...GRAPH_BUCKETS],
  test: scaledGraphsTest,
};
