import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { StillFrame, checkPic, idStarts, ofIds, planVisual, showMs } from "../../../shared/anim/StepFrameKit";
import { BuildCheck, CheckSequence, TapBuildInput, TypeCheck, tapBoardGrade, type TapBoardSpec } from "../../../shared/components/KCheck";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, customStep, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, C } from "../diagrams/mmd";
import { barGraphFrames, catColor, catColors, cardsRow, linePlotFrames, picGraphFrames, picToBarFrames, type Cat } from "../diagrams/scenesData";
import { catDraw, plotDraw, plural } from "../logic";
import { linePlotsAndGraphsTest } from "./LinePlotsAndGraphsTest";

// ============================================================================
// WATCH (approved mockup, Unit 6): Make a line plot · Picture graph to bar graph (pair),
// How many more? In all? (tab). Decision 10: one count-by-2 bar graph, Practice only.
// ============================================================================

const PETS: Cat[] = [
  { name: "Cats", icon: "🐱", n: 6 },
  { name: "Dogs", icon: "🐶", n: 4 },
  { name: "Fish", icon: "🐟", n: 3 },
  { name: "Birds", icon: "🐦", n: 5 },
];

const W = {
  // Round 1 MMC1-19: the line plot ends with a "how many more" step.
  plot: () => linePlotFrames([5, 6, 6, 7, 6, 8, 5], 4, 9, { focus: 6, compare: [6, 5] }),
  picToBar: () => picToBarFrames(PETS),
  moreAll: () => barGraphFrames(PETS, { more: [0, 2], inAll: [0, 1] }),
};

const LOOK = {
  place: { target: "u6-place", label: "Watch: Make a line plot", say: "Look here. Each one gets 1 X above its length." },
  stack: { target: "u6-stack", label: "Watch: Make a line plot, count the X's", say: "Look here. Count the X's above one number." },
  read: { target: "u6-read", label: "Watch: Picture graph to bar graph", say: "Look here. Read the end of each bar." },
  bars: { target: "u6-bars", label: "Watch: Picture graph to bar graph, make the bars", say: "Look here. Each bar is as long as its row of pictures." },
  rows: { target: "u6-rows", label: "Watch: Picture graph to bar graph, the rows", say: "Look here. Count the pictures in each row." },
  plotMore: { target: "u6-plot-more", label: "Watch: Make a line plot, how many more", say: "Look here. Start at the shorter stack. Count on to the top of the taller one." },
  more: { target: "u6-more", label: "Watch: How many more?", say: "Look here. Start at the shorter bar. Count on." },
  all: { target: "u6-all", label: "Watch: In all?", say: "Look here. Put the bars end to end." },
};

function Watch() {
  const ex = useMemo(() => ({ p: W.plot(), pb: W.picToBar(), m: W.moreAll() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Make a line plot and Picture graph to bar graph"
      examples={[
        { id: "plot", label: "Make a line plot", frames: ex.p.frames, spot: LOOK.place.target, lookFrom: ex.p.at.place, moreSpots: [{ spot: LOOK.stack.target, lookFrom: ex.p.at.focus }, { spot: LOOK.plotMore.target, lookFrom: ex.p.at.compare }] },
        { id: "pictobar", label: "Picture graph to bar graph", frames: ex.pb.frames, spot: LOOK.read.target, lookFrom: ex.pb.at.read, moreSpots: [{ spot: LOOK.rows.target, lookFrom: ex.pb.at.ask }, { spot: LOOK.bars.target, lookFrom: ex.pb.at.bars }] },
        { id: "moreall", label: "How many more? In all?", frames: ex.m.frames, spot: LOOK.more.target, lookFrom: ex.m.at.moreLook, moreSpots: [{ spot: LOOK.all.target, lookFrom: ex.m.at.allJoin }] },
      ]}
    />
  );
}

// ============================================================================
// CHECK (approved list, decision 12)
// ============================================================================

// Round 2 MMC2-01: a color word wears its own color (catColor), other names their row's color.
const name = (c: Cat, r: number, lower = false) => <span style={{ color: catColor(c, r), fontWeight: 800 }}>{lower ? c.name.toLowerCase() : c.name}</span>;

function GraphCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => linePlotFrames([4, 5, 5, 6, 5, 7], 3, 8, { focus: 5, compare: [5, 6], plotted: true }), []);
  // Round 1 MMC1-07 (Mr. Lee: tap-to-place): Q2 makes the line plot by tapping.
  const plot: TapBoardSpec = useMemo(() => ({ kind: "plot", labels: [2, 3, 4, 5, 6], answer: [0, 1, 2, 1, 0], max: 4, axisTitle: "card length (inches)" }), []);
  const fruit: Cat[] = useMemo(
    () => [
      { name: "Apples", icon: "🍎", n: 7 },
      { name: "Bananas", icon: "🍌", n: 4 },
      { name: "Grapes", icon: "🍇", n: 5 },
      { name: "Pears", icon: "🍐", n: 2 },
    ],
    []
  );
  const fruitPic = useMemo(() => picGraphFrames(fruit, "1 vote"), [fruit]);
  // Q3 draws the last two bars from the picture graph (Apples and Bananas are drawn).
  const bars: TapBoardSpec = useMemo(
    () => ({
      kind: "bars",
      labels: fruit.map((c, r) => name(c, r)),
      names: fruit.map((c) => c.name),
      answer: fruit.map((c) => c.n),
      fixed: [true, true, false, false],
      colors: catColors(fruit),
      max: 9,
    }),
    [fruit]
  );
  const pets: Cat[] = useMemo(
    () => [
      { name: "Cats", icon: "🐱", n: 6 },
      { name: "Dogs", icon: "🐶", n: 3 },
    ],
    []
  );
  const q4 = useMemo(() => picGraphFrames(pets), [pets]);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many <A>X's</A> are above 5?
              </>
            }
            answer={3}
            tone="a"
            picture={checkPic(q1.frames, q1.at.ask, q1.at.focus, ofIds(["bx"]))}
            nudge="Find 5 on the line. Count the X's above it."
            why={{ 5: "5 is the number on the line. Count the X's above it." }}
            showText="3 X's above 5. 3 pencils are 5 inches long."
            praise="Yes! 3 X's."
            look={LOOK.stack}
            then={[
              {
                prompt: "How many pencils in all?",
                answer: 6,
                tone: "c",
                picture: checkPic(q1.frames, q1.at.focus, q1.at.all),
                nudge: "Each X is 1 pencil. Count every X.",
                why: { 7: "7 is the biggest number. Count the X's." },
                showText: "6 X's. 6 pencils.",
                praise: "Yes! 6 pencils.",
                look: LOOK.place,
              },
              {
                prompt: (
                  <>
                    How many more <A>X's</A> are above 5 than above 6?
                  </>
                ),
                answer: 2,
                tone: "c",
                picture: checkPic(q1.frames, q1.at.all, q1.at.compare, ofIds(["cx"])),
                nudge: "Count the X's above 5. Count the X's above 6. Start at the smaller and count on.",
                why: { 4: "Do not add. How many more?", 1: "1 is above 6. Count on from it." },
                showText: "3 above 5. 1 above 6. Start at 1: 2, 3. That is 2 more.",
                praise: (
                  <>
                    Yes! 3 − 1 = <C>2</C>.
                  </>
                ),
                look: LOOK.plotMore,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <BuildCheck
            n={2}
            prompt={
              <>
                Make a line plot. Each card gets 1 <A>X</A> above its number. Tap above a number to put an <A>X</A>.
              </>
            }
            picture={cardsRow([3, 4, 4, 5])}
            spec={plot}
            thing="cards"
            nudge="Each card gets 1 X. Tap above its number. Tap an X to take it away."
            showText="Tap on the light X's: 1 X for each card."
            praise="Yes! 1 X for each card."
            look={LOOK.place}
            then={[
              {
                prompt: (
                  <>
                    How many <A>X's</A> are above 4?
                  </>
                ),
                answer: 2,
                tone: "a",
                nudge: "Find 4 on the line. Count the X's above it.",
                why: { 1: "Look at every card. Find each card that says 4.", 4: "4 is the number. How many X's are above it?" },
                showText: "Two cards say 4. 2 X's above 4.",
                praise: "Yes! 2 X's above 4.",
                look: LOOK.stack,
              },
              {
                prompt: "How many X's in all?",
                answer: 4,
                tone: "c",
                nudge: "Count every X. 1 X for each card.",
                showText: "4 cards, 4 X's.",
                praise: "Yes! 4 X's, 1 for each card.",
                look: LOOK.place,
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
                Make the bar graph. Count the pictures. Draw the {name(fruit[2], 2)} bar and the {name(fruit[3], 3)} bar.
              </>
            }
            picture={<StillFrame frames={fruitPic.frames} k={fruitPic.at.ask} label="A picture graph of fruit votes" />}
            spec={bars}
            nudge="Count the pictures in the row. Tap the box with that number."
            showText="Tap to match the light bars: Grapes 5, Pears 2."
            praise="Yes! The bars match the pictures."
            look={LOOK.bars}
            then={[
              {
                prompt: <>How many votes for {name(fruit[0], 0, true)}?</>,
                answer: 7,
                tone: "a",
                nudge: "Read the number at the end of the bar.",
                why: { 6: "Read the number under the end of the bar." },
                showText: "The apple bar ends at 7.",
                praise: "Yes! 7 votes.",
                look: LOOK.read,
              },
              {
                prompt: (
                  <>
                    How many more {name(fruit[0], 0, true)} than {name(fruit[1], 1, true)}?
                  </>
                ),
                answer: 3,
                tone: "c",
                nudge: "Look past the end of the banana bar. Start at the banana number and count on.",
                why: { 11: "Do not add. How many more?", 4: "4 is the bananas. Count on from 4 to the end of the apple bar." },
                showText: "Start at 4: 5, 6, 7. 3 more.",
                praise: (
                  <>
                    Yes! 7 − 4 = <C>3</C>.
                  </>
                ),
                look: LOOK.more,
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
                {name(pets[0], 0)} and {name(pets[1], 1, true)}: how many in all?
              </>
            }
            answer={9}
            tone="c"
            picture={checkPic(q4.frames, q4.at.ask, q4.at.count)}
            nudge="Count the cats. Then count on the dogs."
            why={{ 3: "Put the two rows together. Count them all.", 2: "Count the pictures, not the rows." }}
            showText="6 cats. Then 7, 8, 9. 9 in all."
            praise={
              <>
                Yes! 6 + 3 = <C>9</C>.
              </>
            }
            look={LOOK.all}
            then={[
              {
                prompt: "Which has more?",
                answer: "cats",
                options: [
                  { id: "cats", label: name(pets[0], 0) },
                  { id: "dogs", label: name(pets[1], 1) },
                ],
                nudge: "The longer row has more.",
                why: { dogs: "Count each row again. Which row is longer?" },
                showText: "The cats row has 6. That is more.",
                praise: "Yes! The cats row has more.",
                look: LOOK.rows,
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

function NowTry() {
  const [view, setView] = useState<"plot" | "bar">("bar");
  const [ns, setNs] = useState([5, 3, 6]);
  const cats: Cat[] = [
    { name: "Red", icon: "🟥", n: ns[0] },
    { name: "Blue", icon: "🟦", n: ns[1] },
    { name: "Green", icon: "🟩", n: ns[2] },
  ];
  const bar = useMemo(() => barGraphFrames(cats), [ns[0], ns[1], ns[2]]); // eslint-disable-line react-hooks/exhaustive-deps
  const pic = useMemo(() => picGraphFrames(cats, "1 vote"), [ns[0], ns[1], ns[2]]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = (i: number) => (v: number) => setNs((a) => a.map((x, j) => (j === i ? v : x)));
  return (
    <div {...lookHereSpot("u6-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Change the votes. Watch the graph change.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Graph"
          value={view}
          onChange={setView}
          options={[
            { id: "bar", label: "Bar graph" },
            { id: "plot", label: "Picture graph" },
          ]}
        />
        {cats.map((c, i) => (
          <Stepper key={c.name} label={name(c, i)} value={ns[i]} min={0} max={9} onChange={set(i)} />
        ))}
      </div>
      <div style={{ maxWidth: 440 }}>
        {view === "bar" ? <StillFrame frames={bar.frames} k={bar.at.read} label="A bar graph" /> : <StillFrame frames={pic.frames} k={pic.at.ask} label="A picture graph" />}
      </div>
      <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>
        <>
          {cats.map((c, i) => (
            <span key={c.name}>
              {name(c, i)} {c.n}.{" "}
            </span>
          ))}
          <C>{`${ns[0] + ns[1] + ns[2]} ${ns[0] + ns[1] + ns[2] === 1 ? "vote" : "votes"} in all.`}</C>
        </>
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
      {(introActive || showCheck) && <GraphCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const GRAPH_BUCKETS = ["buildLinePlot", "readLinePlot", "pictureGraph", "barGraph", "drawGraph", "combine", "compare"] as const;
type Bucket = (typeof GRAPH_BUCKETS)[number];

const THINGS = ["pencil", "crayon", "leaf", "shell"] as const;

/** A value that is in the data. */
const someValue = (data: number[]) => pick(data);

/** A color set's rows are votes ("votes for Red"); other rows are things ("apples"). Round 1 MME1-24. */
const COLOR_NAMES = ["Red", "Blue", "Green", "Yellow"];
const isColor = (c: Cat) => COLOR_NAMES.includes(c.name);
const what = (c: Cat, r: number) => (isColor(c) ? <>votes for {name(c, r)}</> : name(c, r, true));

let boardKey = 0;

function buildLinePlotProblem(): Problem {
  const { lo, hi, data } = plotDraw();
  const v = someValue(data);
  const thing = pick(THINGS);
  const n = data.filter((x) => x === v).length;
  const f = linePlotFrames(data, lo, hi, { focus: v, thing });
  const labels = Array.from({ length: hi - lo + 1 }, (_, k) => lo + k);
  const counts = labels.map((x) => data.filter((y) => y === x).length);
  // Round 1 MMC1-07 (Mr. Lee: tap-to-place): the student makes the line plot.
  const spec: TapBoardSpec = { kind: "plot", labels, answer: counts, max: Math.max(4, Math.max(...counts) + 1), axisTitle: `${thing} length (inches)` };
  const key = ++boardKey;
  return {
    title: "Make a line plot",
    bucket: "buildLinePlot",
    story: (
      <>
        Each {thing} gets 1 <A>X</A> above its length.
      </>
    ),
    // Round 2 MMC2-02: while the student builds, the picture is only the cards (one number
    // line on screen: the tap board). Show me still plays the plot filling in.
    visual: (() => {
      const plan = planVisual(f.frames, [
        { from: f.at.ask, to: f.at.place, ring: idStarts("cd") },
        { from: f.at.place, to: f.at.focus },
        { from: f.at.focus, to: f.at.all },
      ]);
      return (done: number, help?: Parameters<typeof plan>[1]) => (done === 0 && !(help?.showMe && help.step === 0) ? cardsRow(data) : plan(done, help));
    })(),
    steps: [
      {
        ...customStep(
          {
            prompt: "Make the line plot. Tap above a number to put an X. Tap an X to take it away.",
            hint: "Take one card. Find its number on the line. Put 1 X above it. Do that for every card.",
            showMe: `Each card gets 1 X above its number: ${data.join(", ")}.`,
            showMeHoldMs: showMs(f.frames, f.at.ask, f.at.place),
            explain: `1 X for each ${thing}.`,
          },
          (onDone, onWrong, onEdit, prev) => <TapBuildInput key={key} spec={spec} thing="cards" start={prev?.[0]} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
          "Line plot made"
        ),
        grade: tapBoardGrade(spec),
      },
      {
        kind: "number",
        prompt: (
          <>
            How many <A>X's</A> are above {v}?
          </>
        ),
        hint: `Find ${v} on the line. Count the X's above it.`,
        showMe: `${n} ${n === 1 ? "card says" : "cards say"} ${v} inches. ${n} ${n === 1 ? "X" : "X's"} above ${v}.`,
        showMeHoldMs: showMs(f.frames, f.at.place, f.at.focus),
        explain: `${n}.`,
        answer: n,
        tone: "a",
        diagnose: (x) => (x === v && v !== n ? `${v} is the number on the line. Count the X's above it.` : null),
      },
      {
        kind: "number",
        prompt: "How many X's in all?",
        // Round 2 MMC2-03: the cards are X's now.
        hint: `Count every X. 1 X for each ${thing}.`,
        showMe: `${data.length} ${plural(thing)}, ${data.length} X's.`,
        showMeHoldMs: showMs(f.frames, f.at.focus, f.at.all),
        explain: `${data.length}.`,
        answer: data.length,
        tone: "c",
      },
    ],
    wrapUp: `${data.length} ${plural(thing)}, ${data.length} X's. Each X is 1 ${thing}.`,
  };
}

function readLinePlotProblem(): Problem {
  let d = plotDraw();
  const counts = (dd: typeof d) => {
    const c: Record<number, number> = {};
    dd.data.forEach((x) => (c[x] = (c[x] || 0) + 1));
    return c;
  };
  // Two different stack heights to compare.
  // Round 2 MMC2-11: the tallest stack's count is never its own length (typing the
  // length, the trap Check Q1 teaches, must not be right).
  const tallest = (dd: typeof d) => {
    const cc = counts(dd);
    const top = Math.max(...Object.values(cc));
    return Object.keys(cc).map(Number).filter((x) => cc[x] === top);
  };
  // Round 3 MMC3-08: "how many more" is never one of the two lengths it names (typing a label
  // must not be right).
  let c: Record<number, number>;
  let big: number;
  let small: number;
  for (;;) {
    while (new Set(Object.values(counts(d))).size < 2 || tallest(d).some((x) => counts(d)[x] === x)) d = plotDraw();
    c = counts(d);
    const vals = Object.keys(c).map(Number);
    big = shuffle(vals).sort((x, y) => c[y] - c[x])[0];
    small = pick(vals.filter((x) => c[x] < c[big]));
    const diff = c[big] - c[small];
    if (diff !== big && diff !== small) break;
    d = plotDraw();
  }
  const { lo, hi, data } = d;
  const thing = pick(THINGS);
  const f = linePlotFrames(data, lo, hi, { focus: big, compare: [big, small], thing, plotted: true });
  return {
    title: "Read the line plot",
    bucket: "readLinePlot",
    story: <>Each X is 1 {thing}.</>,
    visual: planVisual(f.frames, [
      { from: f.at.ask, to: f.at.focus, ring: ofIds(["bx"]) },
      { from: f.at.all, to: f.at.compare, ring: ofIds(["cx"]) },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many {plural(thing)} are {big} inches long?
          </>
        ),
        hint: `Find ${big} on the line. Count the X's above it.`,
        showMe: `${c[big]} ${c[big] === 1 ? "X" : "X's"} above ${big}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.focus),
        explain: `${c[big]}.`,
        answer: c[big],
        tone: "a",
        diagnose: (x) => (x === big && big !== c[big] ? `${big} is the length. Count the X's above it.` : null),
      },
      {
        kind: "number",
        // Round 1 MME1-09: the taught "X's above" words, as on the Test.
        prompt: (
          <>
            How many more <A>X's</A> are above {big} than above {small}?
          </>
        ),
        hint: `Count the X's above ${small}. Start there and count on to the top of the ${big} stack.`,
        showMe: `${c[big]} − ${c[small]} = ${c[big] - c[small]}.`,
        showMeHoldMs: showMs(f.frames, f.at.all, f.at.compare),
        explain: `${c[big]} − ${c[small]} = ${c[big] - c[small]}.`,
        answer: c[big] - c[small],
        tone: "c",
        diagnose: (x) => (x === c[big] + c[small] ? "Do not add. How many more?" : null),
      },
    ],
    wrapUp: (
      <>
        {c[big]} − {c[small]} = <C>{c[big] - c[small]}</C>.
      </>
    ),
  };
}

const drawCats = (k: number) => catDraw(k) as Cat[];

function pictureGraphProblem(): Problem {
  const cats = drawCats(3);
  const r = pick([0, 1, 2]);
  const f = picGraphFrames(cats, "1 vote");
  const most = cats.reduce((m, c, i) => (c.n > cats[m].n ? i : m), 0);
  const askMost = Math.random() < 0.4;
  const total = cats.reduce((s, c) => s + c.n, 0);
  const plan = [
    { from: f.at.ask, to: f.at.count, ring: askMost ? undefined : idStarts(`i${r}_`) },
    { from: f.at.count, to: f.at.count, ring: askMost ? idStarts(`i${most}_`) : undefined },
  ];
  return {
    title: "Read the picture graph",
    bucket: "pictureGraph",
    story: <>Each picture is 1 vote.</>,
    visual: planVisual(f.frames, plan),
    // Round 1 MMC1-09 / MMC1-21: "most" is followed by a typed count; a row count by "in all".
    steps: askMost
      ? [
          choice({ prompt: "Which has the most votes?", hint: "Find the longest row.", explain: `${cats[most].name}: ${cats[most].n}. That is the most.` }, cats[most].name, cats.filter((_, i) => i !== most).map((c) => c.name)),
          {
            kind: "number",
            prompt: <>How many votes for {name(cats[most], most)}?</>,
            hint: `Count the pictures in the ${cats[most].name} row.`,
            showMe: `${cats[most].name}: ${cats[most].n}.`,
            explain: `${cats[most].n}.`,
            answer: cats[most].n,
            tone: "a",
          },
        ]
      : [
          {
            kind: "number",
            prompt: <>How many votes for {name(cats[r], r)}?</>,
            hint: `Count the pictures in the ${cats[r].name} row.`,
            showMe: `${cats[r].name}: ${cats[r].n}.`,
            showMeHoldMs: showMs(f.frames, f.at.ask, f.at.count),
            explain: `${cats[r].n}.`,
            answer: cats[r].n,
            tone: "a",
          },
          {
            kind: "number",
            prompt: "How many votes in all?",
            hint: "Count every picture. Start with the first row and count on.",
            showMe: `${cats.map((c) => c.n).join(" + ")} = ${total}.`,
            explain: `${cats.map((c) => c.n).join(" + ")} = ${total}.`,
            answer: total,
            tone: "c",
            diagnose: (x) => (x === 3 ? "3 is how many rows. Count the pictures." : null),
          },
        ],
    wrapUp: cats.map((c) => `${c.name} ${c.n}.`).join(" "),
  };
}

function barGraphProblem(): Problem {
  const cats = drawCats(4);
  const r = pick([0, 1, 2, 3]);
  const f = barGraphFrames(cats);
  // Round 1 MMC1-21: then compare with the shortest bar (or the longest, when r is the shortest).
  const order = [0, 1, 2, 3].sort((x, y) => cats[x].n - cats[y].n);
  const [p, q] = r === order[0] ? [order[3], r] : [r, order[0]];
  const d = cats[p].n - cats[q].n;
  return {
    title: "Read the bar graph",
    bucket: "barGraph",
    story: <>Read the end of each bar.</>,
    visual: planVisual(f.frames, [
      { from: f.at.ask, to: f.at.read, ring: ofIds([`bar${r}`]) },
      { from: f.at.read, to: f.at.read, ring: ofIds([`bar${p}`, `bar${q}`]) },
    ]),
    steps: [
      {
        kind: "number",
        prompt: <>How many {what(cats[r], r)}?</>,
        hint: "Find where the bar ends. Read the number under it.",
        showMe: `The bar ends at ${cats[r].n}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.read),
        explain: `${cats[r].n}.`,
        answer: cats[r].n,
        tone: "a",
      },
      {
        kind: "number",
        prompt: (
          <>
            How many more {what(cats[p], p)} than {isColor(cats[q]) ? name(cats[q], q) : name(cats[q], q, true)}?
          </>
        ),
        hint: `Start at the end of the ${cats[q].name} bar. Count on to the end of the ${cats[p].name} bar.`,
        showMe: `${cats[p].n} − ${cats[q].n} = ${d}.`,
        explain: `${cats[p].n} − ${cats[q].n} = ${d}.`,
        answer: d,
        tone: "c",
        diagnose: (x) => (x === cats[p].n + cats[q].n ? "Do not add. How many more?" : null),
      },
    ],
    wrapUp: cats.map((c) => `${c.name} ${c.n}.`).join(" "),
  };
}

/**
 * Draw a graph (round 1 MMC1-07, Mr. Lee: tap-to-place). Half the time a
 * picture graph is turned into a bar graph; half the time a bar graph into
 * picture rows. Then a typed "how many more".
 */
function drawGraphProblem(): Problem {
  const cats = drawCats(3);
  const toBars = Math.random() < 0.5;
  const pic = picGraphFrames(cats, "1 vote");
  const bar = barGraphFrames(cats);
  const spec: TapBoardSpec = {
    kind: "bars",
    labels: cats.map((c, r) => name(c, r)),
    names: cats.map((c) => c.name),
    answer: cats.map((c) => c.n),
    colors: catColors(cats),
    icons: toBars ? undefined : cats.map((c) => c.icon),
    max: 10,
  };
  const order = [0, 1, 2].sort((x, y) => cats[y].n - cats[x].n);
  const [p, q] = [order[0], order[2]];
  const d = cats[p].n - cats[q].n;
  const key = ++boardKey;
  return {
    title: toBars ? "Draw the bar graph" : "Draw the picture graph",
    bucket: "drawGraph",
    story: toBars ? <>Make a bar graph of the picture graph.</> : <>Make a picture graph of the bar graph. Each picture is 1 vote.</>,
    visual: toBars ? () => <StillFrame frames={pic.frames} k={pic.at.ask} label="A picture graph" /> : () => <StillFrame frames={bar.frames} k={bar.at.ask} label="A bar graph" />,
    steps: [
      {
        ...customStep(
          {
            prompt: toBars ? "Tap a box to make each bar. Make it as long as its row." : "Tap a box to fill each row. Use the number at the end of its bar.",
            // Round 2 MMC2-14: picture rows have no numbers to tap.
            hint: toBars ? "Count the pictures in a row. Tap the box with that number." : "Read the end of a bar. Fill that many boxes in its row.",
            showMe: cats.map((c) => `${c.name}: ${c.n}.`).join(" "),
            explain: toBars ? "Each bar is as long as its row." : "Each row has as many pictures as its bar.",
          },
          (onDone, onWrong, onEdit, prev) => <TapBuildInput key={key} spec={spec} start={prev?.[0]} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
          toBars ? "Bar graph made" : "Picture graph made"
        ),
        grade: tapBoardGrade(spec),
      },
      {
        kind: "number",
        prompt: (
          <>
            How many more votes for {name(cats[p], p)} than {name(cats[q], q)}?
          </>
        ),
        hint: `Start at the ${cats[q].name} number. Count on to the ${cats[p].name} number.`,
        showMe: `${cats[p].n} − ${cats[q].n} = ${d}.`,
        explain: `${cats[p].n} − ${cats[q].n} = ${d}.`,
        answer: d,
        tone: "c",
        diagnose: (x) => (x === cats[p].n + cats[q].n ? "Do not add. How many more?" : null),
      },
    ],
    wrapUp: cats.map((c) => `${c.name} ${c.n}.`).join(" "),
  };
}

function combineProblem(): Problem {
  const cats = drawCats(4);
  const [p, q] = shuffle([0, 1, 2, 3]).slice(0, 2);
  const f = barGraphFrames(cats, { inAll: [p, q] });
  const t = cats[p].n + cats[q].n;
  const more = cats[p].n > cats[q].n ? p : q;
  const less = more === p ? q : p;
  return {
    title: "In all",
    bucket: "combine",
    story: <>Use the bar graph.</>,
    visual: planVisual(f.frames, [
      { from: f.at.allAsk, to: f.at.all, ring: ofIds([`bar${p}`, `bar${q}`]) },
      { from: f.at.all, to: f.at.all, ring: ofIds([`bar${p}`, `bar${q}`]) },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            {name(cats[p], p)} and {isColor(cats[q]) ? name(cats[q], q) : name(cats[q], q, true)}: how many in all?
          </>
        ),
        hint: `${cats[p].n} and ${cats[q].n}. Start at ${cats[p].n} and count on.`,
        showMe: `Put the bars end to end. ${cats[p].n} + ${cats[q].n} = ${t}.`,
        showMeHoldMs: showMs(f.frames, f.at.allAsk, f.at.all),
        explain: `${cats[p].n} + ${cats[q].n} = ${t}.`,
        answer: t,
        tone: "c",
        diagnose: (x) => (x === Math.abs(cats[p].n - cats[q].n) ? "Put the two bars end to end. Count them all." : null),
      },
      // Round 1 MMC1-21: a 2nd step on the same two bars.
      choice(
        { prompt: "Which of the two has more?", hint: "The longer bar has more.", explain: `${cats[more].name}: ${cats[more].n}. ${cats[less].name}: ${cats[less].n}.` },
        cats[more].name,
        [cats[less].name]
      ),
    ],
    wrapUp: (
      <>
        {cats[p].n} + {cats[q].n} = <C>{t}</C>.
      </>
    ),
  };
}

function compareProblem(by: 1 | 2 = 1): Problem {
  let cats = drawCats(4);
  if (by === 2) cats = cats.map((c) => ({ ...c, n: c.n * 2 }));
  const order = [0, 1, 2, 3].sort((x, y) => cats[y].n - cats[x].n);
  const [p, q] = Math.random() < 0.5 ? [order[0], order[2]] : [order[1], order[3]];
  const f = barGraphFrames(cats, { more: [p, q], by });
  const d = cats[p].n - cats[q].n;
  return {
    title: by === 2 ? "Count by 2s (challenge)" : "How many more?",
    bucket: by === 2 ? "byTwos" : "compare",
    story: by === 2 ? <>This bar graph counts by 2s.</> : <>Use the bar graph.</>,
    visual: planVisual(f.frames, [
      { from: f.at.ask, to: f.at.read, ring: ofIds([`bar${p}`, `bar${q}`]) },
      { from: f.at.moreAsk, to: f.at.more, ring: ofIds(["ex"]) },
    ]),
    steps: [
      {
        kind: "number",
        prompt: <>How many {what(cats[q], q)}?</>,
        hint: by === 2 ? "The numbers count by 2s. Read the number under the end of the bar." : "Read the number under the end of the bar.",
        showMe: `The bar ends at ${cats[q].n}.`,
        showMeHoldMs: showMs(f.frames, f.at.ask, f.at.read),
        explain: `${cats[q].n}.`,
        answer: cats[q].n,
        tone: "b",
        diagnose: by === 2 ? (x) => (x === cats[q].n / 2 ? "This graph counts by 2s. Read the number at the end." : null) : undefined,
      },
      {
        kind: "number",
        prompt: (
          <>
            How many more {what(cats[p], p)} than {isColor(cats[q]) ? name(cats[q], q) : name(cats[q], q, true)}?
          </>
        ),
        hint: `${cats[p].n} and ${cats[q].n}. Start at ${cats[q].n} and count on${by === 2 ? " by 2s" : ""}.`,
        showMe: `${cats[p].n} − ${cats[q].n} = ${d}.`,
        showMeHoldMs: showMs(f.frames, f.at.moreAsk, f.at.more),
        explain: `${cats[p].n} − ${cats[q].n} = ${d}.`,
        answer: d,
        tone: "c",
        diagnose: (x) => (x === cats[p].n + cats[q].n ? "Do not add. How many more?" : by === 2 && x === d / 2 ? "The numbers count by 2s. Count on by 2s." : null),
      },
    ],
    wrapUp: (
      <>
        {cats[p].n} − {cats[q].n} = <C>{d}</C>.
      </>
    ),
  };
}

export function graphProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...GRAPH_BUCKETS]);
  if (bucket === "buildLinePlot") return buildLinePlotProblem();
  if (bucket === "readLinePlot") return readLinePlotProblem();
  if (bucket === "pictureGraph") return pictureGraphProblem();
  if (bucket === "barGraph") return barGraphProblem();
  if (bucket === "drawGraph") return drawGraphProblem();
  if (bucket === "combine") return combineProblem();
  return compareProblem();
}

export const linePlotsAndGraphs: Unit = {
  id: "linePlotsAndGraphs",
  title: "Line Plots and Graphs",
  goal: "Make and read line plots. Draw and read picture graphs and bar graphs. Find how many more and how many in all.",
  standard: "2.MD.9, 2.MD.10",
  keyIdea: (
    <>
      <p>A line plot gets 1 X for each thing you measure.</p>
      <p>Read the end of a bar. How many more? Start at the shorter bar and count on.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Make a line plot", make: buildLinePlotProblem, buckets: ["buildLinePlot"] },
    { label: "Read the line plot", make: readLinePlotProblem, buckets: ["readLinePlot"] },
    { label: "Read the picture graph", make: pictureGraphProblem, buckets: ["pictureGraph"] },
    { label: "Read the bar graph", make: barGraphProblem, buckets: ["barGraph"] },
    { label: "Draw a graph", make: drawGraphProblem, buckets: ["drawGraph"] },
    { label: "In all", make: combineProblem, buckets: ["combine"] },
    { label: "How many more?", make: () => compareProblem(), buckets: ["compare"] },
    { label: "Count by 2s (challenge)", make: () => compareProblem(2), buckets: ["byTwos"], optional: true },
  ],
  requiredBuckets: [...GRAPH_BUCKETS],
  test: linePlotsAndGraphsTest,
};
