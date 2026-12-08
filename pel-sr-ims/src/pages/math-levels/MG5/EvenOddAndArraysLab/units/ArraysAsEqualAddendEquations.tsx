import { useState, type ReactNode } from "react";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { playMs, type Run } from "../../../shared/anim/timing";
import { Equation, type EqTerm } from "../../../shared/anim/Equation";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { CfuToggle } from "../../../shared/components/CfuQuestion";
import { Toned } from "../../../shared/components/colorWords";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import { choice, numberBlank, pictureChoice, pointing, sentence, type Problem, type SentenceStep, type Step, type VisualHelp } from "../../../shared/engine/types";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import type { Unit } from "../../../shared/units/types";
import { ARRAY_H, FramePlayer, MiniArray, Ns, arrayAddFrames, arrayFrame, buildFrames, countWord, frameWaits, type ArrayBy, type Frame } from "../../../shared/anim/DotFrames";
import { arraysAsEqualAddendEquationsTest } from "./ArraysAsEqualAddendEquationsTest";

/*
 * Unit 4: Arrays as Equal-Addend Equations (2.OA.4). Rebuilt 2026-12-03
 * (round-0 build, from the approved mockup): 4 rows of 3, the number sentence
 * grows 3 + 3 + 3 + 3 = 12 (rows blue) | the columns 4 + 4 + 4 = 12 (orange);
 * tab "Build it": 4 + 4 + 4 + 4 + 4 builds 5 rows of 4 (mockup: 5 + 5 + 5;
 * changed so it is not the Check's 3 rows of 5). This unit asks for EQUATIONS;
 * Unit 3 asks for totals (plan flag). The trap: the addend is how many are in
 * ONE row; how many addends is how many rows (easy to flip).
 */

const showing = (help: VisualHelp | undefined, step: number) => !!help && help.step === step && help.showMe;
const A = (t: ReactNode) => <Toned tone="a">{t}</Toned>;
const B = (t: ReactNode) => <Toned tone="b">{t}</Toned>;
const V = (t: ReactNode) => <Toned tone="c">{t}</Toned>;
const plus = (each: number, n: number) => Array(n).fill(each).join(" + ");

function Pic({ frames, run, label, say = true }: { frames: Frame[]; run: Run; label: string; say?: boolean }) {
  return <FramePlayer key={run} frames={frames} run={run} label={label} noSay={!say} height={ARRAY_H} />;
}
const Still = ({ frames, label }: { frames: Frame[]; label: string }) => <Pic frames={frames} run="end" label={label} say={false} />;

/** The number sentence with "?" boxes: addends known or not, total known or not. */
function boxesEq(each: number, n: number, tone: "a" | "b", addends: boolean, total?: number): ReactNode {
  const terms: EqTerm[] = [];
  for (let k = 0; k < n; k++) {
    if (k > 0) terms.push("+");
    terms.push({ n: each, tone, unknown: !addends, found: addends });
  }
  terms.push("=");
  terms.push({ n: total ?? 0, tone: "c", unknown: total === undefined, found: total !== undefined });
  return <Equation terms={terms} size={26} />;
}
/** An array still with a number sentence above it. */
const withEq = (frame: Frame[], eq: ReactNode): Frame[] => [{ ...frame[0], eq }];

// E1-33 / E2-43: the rows example ends "This is an equation. 3 + 3 + 3 + 3 = 12. It is a number sentence."
const ROWS_EQ = arrayAddFrames(4, 3, "row", "eq", { eqWord: true });
const COLS_EQ = arrayAddFrames(4, 3, "col", "eq");
const BUILD = buildFrames(4, 5);

const LOOK = {
  rows: { target: "u4-rows", label: "Explore: the rows' equation", say: "Look here. Each row gives one addend." },
  cols: { target: "u4-cols", label: "Explore: the columns' equation", say: "Look here. Each column gives one addend." },
  build: { target: "u4-build", label: "Explore: Build it", say: "Look here. Each 4 is a row." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING — 4 questions, one at a time (Explore uses 4 rows
// of 3 and 5 rows of 4; the Check uses 3 rows of 5, 3 rows of 2, 4 rows of 2)
// ============================================================================

function ArrayEquationCheck({ onComplete }: { onComplete?: () => void }) {
  const rows35 = arrayAddFrames(3, 5, "row", "eq");
  const cols35 = arrayAddFrames(3, 5, "col", "eq");
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        // 1. Rows: 5 + 5 + 5 = 15.
        (done) => (
          <TypeCheck
            n={1}
            prompt={<>Add the {A("rows")}. Each box is one {A("row")}. What number goes in each box?</>}
            answer={5}
            tone="a"
            picture={(m) =>
              m === "show" ? <Pic frames={rows35.slice(0, -1)} run="once" label="3 rows of 5, rows added" /> : <Still frames={withEq(m === "done" ? arrayFrame(3, 5, { lit: { by: "row", upTo: 3 } }) : arrayFrame(3, 5), boxesEq(5, 3, "a", m === "done"))} label="3 rows of 5" />
            }
            nudge={<>Count the squares in one {A("row")}.</>}
            why={{ 3: <>That is how many {A("rows")}. How many in one {A("row")}?</>, 15: <>That is all of them. How many in one {A("row")}?</> }}
            showText={<>Each {A("row")} has 5. 5 + 5 + 5.</>}
            praise={<>Yes! Each {A("row")} gives a 5.</>}
            look={LOOK.rows}
            then={[
              {
                prompt: "5 + 5 + 5 = ☐. How many in all?",
                answer: 15,
                tone: "c",
                picture: (m) => <Still frames={withEq(arrayFrame(3, 5, { lit: { by: "row", upTo: 3 } }), boxesEq(5, 3, "a", true, m === "done" || m === "show" ? 15 : undefined))} label="3 rows of 5" />,
                nudge: (
                  <>
                    Skip count by <Ns n={5} />.
                  </>
                ),
                why: {
                  8: (
                    <>
                      Add all three <Ns n={5} />.
                    </>
                  ),
                  10: "Add one more 5.",
                },
                showText: <>5, 10, 15. {V(15)} in all.</>,
                praise: <>Yes! 5 + 5 + 5 = {V(15)}.</>,
              },
            ]}
            onComplete={done}
          />
        ),
        // 2. The same array by columns: 3 + 3 + 3 + 3 + 3 = 15; both sentences fit it (Yes).
        (done) => (
          <TypeCheck
            n={2}
            prompt={<>Now add the {B("columns")}. Each box is one {B("column")}. What number goes in each box?</>}
            answer={3}
            tone="b"
            picture={(m) =>
              m === "show" ? <Pic frames={cols35.slice(0, -1)} run="once" label="3 rows of 5, columns added" /> : <Still frames={withEq(m === "done" ? arrayFrame(3, 5, { lit: { by: "col", upTo: 5 } }) : arrayFrame(3, 5), boxesEq(3, 5, "b", m === "done", 15))} label="3 rows of 5" />
            }
            nudge={<>A {B("column")} goes up and down. Count one {B("column")}.</>}
            why={{ 5: <>That is a {A("row")}. How many in one {B("column")}?</>, 15: <>That is all of them. How many in one {B("column")}?</> }}
            showText={<>Each {B("column")} has 3.</>}
            praise={<>Yes! Each {B("column")} gives a 3.</>}
            look={LOOK.cols}
            then={[
              {
                prompt: (
                  <>
                    How many <Ns n={3} /> did you add?
                  </>
                ),
                answer: 5,
                tone: "b",
                nudge: <>Count the {B("columns")}.</>,
                why: { 3: <>Count the {B("columns")}, not the {A("rows")}.</> },
                showText: <>5 {B("columns")}. 5 threes.</>,
                praise: <>Yes! 3 + 3 + 3 + 3 + 3 = {V(15)}.</>,
              },
              {
                prompt: "Look at 5 + 5 + 5. Look at 3 + 3 + 3 + 3 + 3. Do both match this array?",
                answer: "yes",
                options: [
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ],
                nudge: "One adds the rows. One adds the columns.",
                why: { no: "One adds the rows. One adds the columns. Both make 15." },
                showText: <>The {A("rows")}: 5 + 5 + 5. The {B("columns")}: 3 + 3 + 3 + 3 + 3. Both make {V(15)}.</>,
                praise: "Yes! Rows or columns. Same array.",
              },
            ]}
            onComplete={done}
          />
        ),
        // 3. The flip: Lee writes the number of rows as the addend. Twin: 2 rows of 3, "2 + 2".
        (done) => (
          <PickCheck
            n={3}
            prompt={<>Lee adds the {A("rows")}. He writes 3 + 3 + 3. Is he right?</>}
            picture={<Still frames={arrayFrame(3, 2)} label="3 rows of 2" />}
            showPicture={<Pic frames={arrayAddFrames(3, 2, "row", "eq")} run="once" label="3 rows of 2, rows added" />}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="no"
            why={{ yes: <>Count the squares in one {A("row")}.</> }}
            showText={<>Each {A("row")} has 2. The {A("rows")} make 2 + 2 + 2.</>}
            praise={<>Right! A {A("row")} has 2, not 3.</>}
            look={LOOK.rows}
            twin={{
              prompt: (
                <>
                  Ana adds the {A("rows")}. She writes 2 + 2. Is she right?
                </>
              ),
              picture: <Still frames={arrayFrame(2, 3)} label="2 rows of 3" />,
              showPicture: <Pic frames={arrayAddFrames(2, 3, "row", "eq")} run="once" label="2 rows of 3, rows added" />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "no",
              why: { yes: <>Count the squares in one {A("row")}.</> },
              showText: <>Each {A("row")} has 3. The {A("rows")} make 3 + 3.</>,
              praise: <>Right! A {A("row")} has 3, not 2.</>,
              then: [
                {
                  prompt: <>How many in each {A("row")}?</>,
                  answer: 3,
                  tone: "a",
                  picture: () => <Still frames={arrayFrame(2, 3, { lit: { by: "row", upTo: 1 } })} label="2 rows of 3, one row lit" />,
                  nudge: <>Count one {A("row")}.</>,
                  why: { 2: <>That is how many {A("rows")}. Count one {A("row")}.</> },
                  showText: "1, 2, 3.",
                  praise: <>Yes! 3 in each {A("row")}.</>,
                },
                {
                  prompt: "So the rows make 3 + 3 = ☐.",
                  answer: 6,
                  tone: "c",
                  nudge: "Add 3 and 3.",
                  showText: <>3, 6. {V(6)} in all.</>,
                  praise: <>Yes! 3 + 3 = {V(6)}.</>,
                },
              ],
            }}
            then={[
              {
                prompt: <>How many in each {A("row")}?</>,
                answer: 2,
                tone: "a",
                picture: () => <Still frames={arrayFrame(3, 2, { lit: { by: "row", upTo: 1 } })} label="3 rows of 2, one row lit" />,
                nudge: <>Count one {A("row")}.</>,
                why: { 3: <>That is how many {A("rows")}. Count one {A("row")}.</> },
                showText: "1, 2.",
                praise: <>Yes! 2 in each {A("row")}.</>,
              },
              {
                prompt: "So the rows make 2 + 2 + 2 = ☐.",
                answer: 6,
                tone: "c",
                nudge: (
                  <>
                    Skip count by <Ns n={2} />.
                  </>
                ),
                why: {
                  9: (
                    <>
                      That is 3 + 3 + 3. Add the <Ns n={2} />.
                    </>
                  ),
                },
                showText: <>2, 4, 6. {V(6)} in all.</>,
                praise: <>Yes! 2 + 2 + 2 = {V(6)}.</>,
              },
            ]}
            onComplete={done}
          />
        ),
        // 4. From the sentence to the array.
        (done) => (
          <PickCheck
            n={4}
            prompt={<>Each {A("row")} has 2. Which array shows 2 + 2 + 2 + 2? A, B or C?</>}
            picture={null}
            showPicture={<Pic frames={buildFrames(2, 4)} run="once" label="2 + 2 + 2 + 2 builds 4 rows of 2" />}
            options={[
              { id: "flip", label: <Choice letter="A"><MiniArray rows={2} cols={4} label="Picture A" /></Choice> },
              { id: "right", label: <Choice letter="B"><MiniArray rows={4} cols={2} label="Picture B" /></Choice> },
              { id: "small", label: <Choice letter="C"><MiniArray rows={2} cols={2} label="Picture C" /></Choice> },
            ]}
            answer="right"
            why={{
              flip: <>Those {A("rows")} have 4. Each {A("row")} must have 2.</>,
              // Round 1 (C1-05): names the move, not the answer.
              small: (
                <>
                  Count the <Ns n={2} />. Each 2 is one {A("row")}.
                </>
              ),
            }}
            showText={<>Each 2 is a {A("row")}. 4 {A("rows")} of 2.</>}
            praise={<>Yes! 4 {A("rows")} of 2.</>}
            look={LOOK.build}
            then={[
              {
                prompt: "How many in all?",
                answer: 8,
                tone: "c",
                picture: (m) => <Still frames={withEq(arrayFrame(4, 2, { lit: { by: "row", upTo: 4 } }), boxesEq(2, 4, "a", true, m === "done" || m === "show" ? 8 : undefined))} label="4 rows of 2" />,
                nudge: (
                  <>
                    Skip count by <Ns n={2} />.
                  </>
                ),
                why: {
                  6: (
                    <>
                      Add all four <Ns n={2} />.
                    </>
                  ),
                  4: (
                    <>
                      That is how many <Ns n={2} />. Add them.
                    </>
                  ),
                },
                showText: <>2, 4, 6, 8. {V(8)} in all.</>,
                praise: <>Yes! 2 + 2 + 2 + 2 = {V(8)}.</>,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

function Choice({ letter, children }: { letter: string; children: ReactNode }) {
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4 }} data-tts-say={letter}>
      {children}
      <b>{letter}</b>
    </span>
  );
}

// ============================================================================
// EXPLORE
// ============================================================================

function WatchEquations() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Rows and columns"
      examples={[
        {
          id: "rows",
          label: "Add the rows",
          spot: LOOK.rows.target,
          lookFrom: 1,
          say: "4 rows. Each row has 3. Each row gives a 3. This is an equation. 3 + 3 + 3 + 3 = 12. It is a number sentence.",
          render: (p) => <FramePlayer frames={ROWS_EQ} height={ARRAY_H} label="4 rows of 3: 3 + 3 + 3 + 3 = 12" {...p} />,
        },
        {
          id: "cols",
          label: "Add the columns",
          spot: LOOK.cols.target,
          lookFrom: 1,
          say: "3 columns. Each column has 4. Each column gives a 4. 4 + 4 + 4 = 12.",
          render: (p) => <FramePlayer frames={COLS_EQ} height={ARRAY_H} label="3 columns of 4: 4 + 4 + 4 = 12" {...p} />,
        },
        {
          id: "build",
          label: "Build it",
          spot: LOOK.build.target,
          say: "4 + 4 + 4 + 4 + 4. Each 4 is a row. 5 rows of 4. 20 in all.",
          render: (p) => <FramePlayer frames={BUILD} height={ARRAY_H} label="4 + 4 + 4 + 4 + 4 builds 5 rows of 4" {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // 3 rows of 4: no Check answer.
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(4);
  const [by, setBy] = useState<ArrayBy>("row");
  const frames = arrayAddFrames(rows, cols, by, "eq");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchEquations />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try. Make an array. Tap Play.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        {/* Min 2 (round 1, C1-13 / E1-28): no "1 rows". */}
        <Stepper label="Rows" value={rows} min={2} max={5} step={1} onChange={setRows} tone="a" />
        <Stepper label="Columns" value={cols} min={2} max={5} step={1} onChange={setCols} tone="b" />
      </div>
      <div className="control-row" data-readaloud-part>
        <Segmented label="Add" value={by} onChange={setBy} options={[{ id: "row", label: "Add the rows" }, { id: "col", label: "Add the columns" }]} />
        {!introActive && <CfuToggle on={showCheck} onToggle={() => setShowCheck((v) => !v)} />}
      </div>
      <ExploreCarousel
        key={`${rows}x${cols}${by}`}
        autoplay={false}
        loop={false}
        examples={[{ id: `try${rows}x${cols}${by}`, label: "Try", render: (p) => <FramePlayer frames={frames} height={ARRAY_H} label={`${rows} rows of ${cols}`} {...p} /> }]}
      />
      {(introActive || showCheck) && <ArrayEquationCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE — 4 problem types, one per bucket (plan.md). Equations are typed
// into boxes (a SentenceStep with number blanks: the number pad opens).
// ============================================================================

/**
 * The adding move for rows of `each` (round 1, C1-11): "Skip count by 2s / 5s"
 * only for 2s and 5s (spoken "twos", "fives"); otherwise "Add 4 for each row:
 * 4, then 4 more …".
 */
function addEach(each: number): ReactNode {
  if (each === 2 || each === 5)
    return (
      <>
        Skip count by <Ns n={each} />.
      </>
    );
  return (
    <>
      Add {each} for each {A("row")}: {each}, then {each} more …
    </>
  );
}

/** "☐ + ☐ + … = ☐": n addends of `each`, then the total. */
function eqStep(each: number, n: number, base: { prompt: ReactNode; hint: ReactNode; showMe?: ReactNode; showMeHoldMs?: number; explain: ReactNode }, flipNote: string): SentenceStep {
  const total = each * n;
  const blanks = Array.from({ length: n }, () => numberBlank(each));
  const after = (k: number) => (k < n - 1 ? " + " : " = ");
  const s: SentenceStep =
    n >= 2
      ? sentence(base, "", blanks[0], after(0), blanks[1], after(1))
      : sentence(base, "", blanks[0], " = ", numberBlank(total), "");
  if (n >= 2) s.more = [...blanks.slice(2).map((b, j) => ({ blank: b, after: after(j + 2) })), { blank: numberBlank(total), after: "" }];
  s.diagnose = (v: string[]) => {
    const nums = v.map(Number);
    const adds = nums.slice(0, n);
    if (adds.every((x) => x === n) && n !== each) return flipNote;
    if (adds.every((x) => x === each) && nums[n] !== total) return `The addends are right. Add them again.`;
    return null;
  };
  return s;
}

function dims(): [number, number] {
  const r = randInt(2, 5);
  let c = randInt(2, 5);
  while (c === r) c = randInt(2, 5);
  return [r, c];
}

/**
 * Rows (by = "row") or columns (by = "col"): how many in each, how many rows
 * (columns), then the equation. Round 1 (C1-10): the count is typed BEFORE
 * the boxes appear, so the box count no longer gives it away. "Add the rows"
 * is given in words about 1 time in 3, as on the Test (C1-02): "An array has
 * 4 rows. Each row has 5." with the picture only as help.
 */
function byProblem(by: ArrayBy): Problem {
  const [rows, cols] = dims();
  const n = by === "row" ? rows : cols;
  const each = by === "row" ? cols : rows;
  const total = rows * cols;
  const T = by === "row" ? A : B;
  const word = by === "row" ? "row" : "column";
  const play = arrayAddFrames(rows, cols, by, "eq");
  const words = by === "row" && Math.random() < 1 / 3;
  const eachStep: Step = {
    kind: "number",
    prompt: <>How many in each {T(word)}?</>,
    hint: by === "row" ? <>A {A("row")} goes across. Count one.</> : <>A {B("column")} goes up and down. Count one.</>,
    showMe: `Count one ${word}: ${Array.from({ length: each }, (_, k) => k + 1).join(", ")}.`,
    explain: <>{each} in each {T(word)}.</>,
    answer: each,
    tone: by === "row" ? "a" : "b",
    diagnose: (v) => (v === n ? `That is how many ${word}s. Count one ${word}.` : null),
  };
  const countStep: Step = {
    kind: "number",
    prompt: (
      <>
        Each {T(word)} gives one addend. How many {T(`${word}s`)}?
      </>
    ),
    hint: <>Count the {T(`${word}s`)}. One addend for each {T(word)}.</>,
    showMe: (
      <>
        Count the {T(`${word}s`)}: {Array.from({ length: n }, (_, k) => k + 1).join(", ")}. {n} addends.
      </>
    ),
    explain: (
      <>
        {n} {T(`${word}s`)}. {n} addends.
      </>
    ),
    answer: n,
    tone: by === "row" ? "a" : "b",
    diagnose: (v) => (v === each ? `That is how many in one ${word}.` : null),
  };
  const eq = eqStep(
    each,
    n,
    {
      prompt: <>Write the equation. One addend for each {T(word)}.</>,
      hint: <>Each {T(word)} gives a {each}. Then add them.</>,
      showMe: <>{plus(each, n)} = {V(total)}.</>,
      showMeHoldMs: playMs(frameWaits(play)),
      explain: <>{plus(each, n)} = {V(total)}.</>,
    },
    `An addend is how many in one ${word}. Not how many ${word}s.`
  );
  const wrapUp = (
    <>
      {n} {T(`${word}s`)} of {each}: {plus(each, n)} = {V(total)}.
    </>
  );
  // Steps: [each, count, equation] with the picture; [count, equation] in words.
  const first = words ? -1 : 0;
  const cnt = first + 1;
  const eqAt = first + 2;
  return {
    title: by === "row" ? "Add the rows" : "Add the columns",
    bucket: by === "row" ? "addByRows" : "addByCols",
    story: words ? (
      <>
        An array has {rows} {A("rows")}. Each {A("row")} has {cols}. Write an equation. Add the {A("rows")}.
      </>
    ) : (
      <>
        Write an equation. Add the {T(`${word}s`)}.
      </>
    ),
    visual: (done, help) => {
      if (showing(help, eqAt)) return <Pic frames={play} run="once" label={`${rows} rows of ${cols}, ${word}s added`} />;
      if (done > eqAt) return <Still frames={play.slice(-1)} label={`${rows} rows of ${cols}`} />;
      if (pointing(help, eqAt)) return <Still frames={arrayFrame(rows, cols, { lit: { by, upTo: n }, labels: { by, values: Array(n).fill(each) } })} label={`each ${word} lit`} />;
      if (words && !pointing(help, cnt)) return null;
      if (pointing(help, cnt) || done > cnt) return <Still frames={arrayFrame(rows, cols, { band: by })} label={`${rows} rows of ${cols}, ${word}s outlined`} />;
      if (done >= 1 || pointing(help, 0) || showing(help, 0)) return <Still frames={arrayFrame(rows, cols, { lit: { by, upTo: 1 } })} label={`one ${word} lit`} />;
      return <Still frames={arrayFrame(rows, cols)} label="an array of squares" />;
    },
    steps: words ? [countStep, eq] : [eachStep, countStep, eq],
    wrapUp,
  };
}

/** From the equation to the array: how many rows, which array, how many in all. */
function reverseProblem(): Problem {
  const [rows, cols] = dims();
  const total = rows * cols;
  const third: [number, number] = rows < 5 ? [rows + 1, cols] : [rows - 1, cols];
  const opts = shuffle([
    { key: "right", r: rows, c: cols },
    { key: "flip", r: cols, c: rows },
    { key: "other", r: third[0], c: third[1] },
  ]);
  // Show me stops before "n rows of c. total in all." (round 1, C1-03): the last step asks the total.
  const play = buildFrames(cols, rows).slice(0, rows + 1);
  return {
    title: "Build the array",
    bucket: "reverseFromEquation",
    story: (
      <>
        Each {A("row")} has {cols}. The {A("rows")} make {plus(cols, rows)}.
      </>
    ),
    visual: (done, help) => {
      if (showing(help, 1) || showing(help, 0)) return <Pic frames={play} run="once" label={`${plus(cols, rows)} builds ${rows} rows of ${cols}`} />;
      if (done >= 2) return <Still frames={arrayFrame(rows, cols, { lit: { by: "row", upTo: rows } })} label={`${rows} rows of ${cols}`} />;
      return null;
    },
    steps: [
      {
        kind: "number",
        prompt: <>How many {A("rows")}?</>,
        hint: (
          <>
            Each {cols} is one {A("row")}. Count the <Ns n={cols} />.
          </>
        ),
        showMe: (
          <>
            Count the <Ns n={cols} />: {Array.from({ length: rows }, (_, k) => k + 1).join(", ")}. {rows} {A("rows")}.
          </>
        ),
        showMeHoldMs: playMs(frameWaits(play)),
        explain: <>{rows} {A("rows")}.</>,
        answer: rows,
        tone: "a",
        diagnose: (v) => (v === cols ? `${cols} is how many in each row. Count the ${countWord(cols)}.` : null),
      },
      pictureChoice(
        {
          prompt: "Which array is it?",
          hint: <>Find {rows} {A("rows")} with {cols} in each {A("row")}.</>,
          showMe: <>{rows} {A("rows")}. {cols} in each {A("row")}.</>,
          explain: <>{rows} {A("rows")} of {cols}.</>,
        },
        // The spoken / aria label is the letter only (round 1, E1-34): "3 rows of 4" would say the answer's words.
        opts.map((o, k) => {
          const letter = String.fromCharCode(65 + k);
          return [
            letter,
            <span key={k} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <MiniArray rows={o.r} cols={o.c} label={`Picture ${letter}`} />
              <b>{letter}</b>
            </span>,
          ] as [string, ReactNode];
        }),
        opts.findIndex((o) => o.key === "right")
      ),
      {
        kind: "number",
        prompt: "How many in all?",
        hint: addEach(cols),
        showMe: `${Array.from({ length: rows }, (_, k) => (k + 1) * cols).join(", ")}.`,
        explain: <>{plus(cols, rows)} = {V(total)}.</>,
        answer: total,
        tone: "c",
      },
    ],
    wrapUp: (
      <>
        {plus(cols, rows)} = {V(total)}. {rows} {A("rows")} of {cols}.
      </>
    ),
  };
}

/** "Lee adds the rows. He writes …" Right half the time; wrong = the number of rows used as the addend. */
function leeProblem(): Problem {
  const [rows, cols] = dims();
  const total = rows * cols;
  const right = Math.random() < 0.5;
  // The flip: rows repeated rows times, or the row size repeated "row size" times; never the columns' sentence (that is true for columns).
  const wrongEach = pick([rows, cols]);
  const wrongN = wrongEach;
  const shown = right ? plus(cols, rows) : plus(wrongEach, wrongN);
  const play = arrayAddFrames(rows, cols, "row", "eq");
  // Step 1's Show me stops before "= total" (round 1, C1-03): steps 2-3 ask each row and the total.
  const playRows = play.slice(0, -1);
  return {
    title: "Is Lee right?",
    bucket: "trueFalseFlip",
    story: (
      <>
        Lee adds the {A("rows")}. He writes {shown}.
      </>
    ),
    visual: (done, help) => {
      if (showing(help, 0)) return <Pic frames={playRows} run="once" label={`${rows} rows of ${cols}, one addend for each row`} />;
      if (showing(help, 2)) return <Pic frames={play} run="once" label={`${rows} rows of ${cols}, rows added`} />;
      if (done >= 3) return <Still frames={play.slice(-1)} label={`${rows} rows of ${cols}`} />;
      if (done >= 1 || pointing(help, 0) || pointing(help, 1)) return <Still frames={arrayFrame(rows, cols, { lit: { by: "row", upTo: 1 } })} label="one row lit" />;
      return <Still frames={arrayFrame(rows, cols)} label="an array of squares" />;
    },
    steps: [
      choice(
        {
          prompt: "Is he right?",
          hint: <>Count one {A("row")}. Count the {A("rows")}.</>,
          showMe: <>Each {A("row")} has {cols}. {rows} {A("rows")}: {plus(cols, rows)}.</>,
          showMeHoldMs: playMs(frameWaits(playRows)),
          // Round 3 (E3-54): no row size here; step 2 asks it.
          explain: right ? <>Yes. Each {A("row")} gives one addend.</> : <>No. One addend for each {A("row")}.</>,
        },
        right ? "Yes" : "No",
        [right ? "No" : "Yes"]
      ),
      { kind: "number", prompt: <>How many in each {A("row")}?</>, hint: <>Count one {A("row")}.</>, showMe: `Count one row: ${Array.from({ length: cols }, (_, k) => k + 1).join(", ")}.`, explain: <>{cols} in each {A("row")}.</>, answer: cols, tone: "a", diagnose: (v) => (v === rows ? "That is how many rows. Count one row." : null) },
      {
        kind: "number",
        prompt: `So ${plus(cols, rows)} = ☐. How many in all?`,
        hint: addEach(cols),
        showMe: `${Array.from({ length: rows }, (_, k) => (k + 1) * cols).join(", ")}.`,
        showMeHoldMs: playMs(frameWaits(play)),
        explain: <>{plus(cols, rows)} = {V(total)}.</>,
        answer: total,
        tone: "c",
      },
    ],
    wrapUp: (
      <>
        {rows} {A("rows")} of {cols}: {plus(cols, rows)} = {V(total)}.
      </>
    ),
  };
}

function Preview() {
  return <FramePlayer frames={ROWS_EQ.slice(-1)} run="end" height={ARRAY_H} label="4 rows of 3: 3 + 3 + 3 + 3 = 12" noSay />;
}

export const arraysAsEqualAddendEquations: Unit = {
  id: "arraysAsEqualAddendEquations",
  title: "Arrays and Equations",
  goal: "Write an equation for an array. 4 rows of 3: 3 + 3 + 3 + 3 = 12.",
  standard: "2.OA.4",
  keyIdea: (
    <>
      <p>An equation is a number sentence, like 3 + 3 + 3 + 3 = 12.</p>
      <p>Each row gives one addend. The addend is how many are in one row.</p>
      <p>4 rows of 3: 3 + 3 + 3 + 3 = 12. The columns: 4 + 4 + 4 = 12. Same array, same total.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Add the rows", make: () => byProblem("row"), buckets: ["addByRows"] },
    { label: "Add the columns", make: () => byProblem("col"), buckets: ["addByCols"] },
    { label: "Build the array", make: reverseProblem, buckets: ["reverseFromEquation"] },
    { label: "Is Lee right?", make: leeProblem, buckets: ["trueFalseFlip"] },
  ],
  requiredBuckets: ["addByRows", "addByCols", "reverseFromEquation", "trueFalseFlip"],
  test: arraysAsEqualAddendEquationsTest,
};
