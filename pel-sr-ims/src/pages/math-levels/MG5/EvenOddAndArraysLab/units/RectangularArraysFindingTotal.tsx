import { useState, type ReactNode } from "react";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { playMs, type Run } from "../../../shared/anim/timing";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { CfuToggle } from "../../../shared/components/CfuQuestion";
import { Toned } from "../../../shared/components/colorWords";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import { choice, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { pick, randInt } from "../../../shared/lib/math";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import type { Unit } from "../../../shared/units/types";
import { ARRAY_H, FramePlayer, MiniArray, Ns, TWO_W, arrayAddFrames, arrayFrame, frameWaits, pictureB, turnFrames, twoArraysFrame, type ArrayBy, type Frame } from "../../../shared/anim/DotFrames";
import { rectangularArraysFindingTotalTest } from "./RectangularArraysFindingTotalTest";

/*
 * Unit 3: Arrays, Finding the Total (2.OA.4). Rebuilt 2026-12-03 (round-0
 * build, from the approved mockup): 3 rows of 4 added by rows (blue, "Skip
 * count by 4s: 4, 8, 12") | by columns (orange, 3, 6, 9, 12); tab "Turn it":
 * 3 rows of 4 turns into 4 rows of 3, then side by side: "Same total.
 * Different picture." (Mr. Lee 2026-12-03, decisions 3 and 4). This unit asks
 * for TOTALS (numbers); Unit 4 asks for EQUATIONS (plan flag).
 * Colors: rows blue, columns orange, the total violet; squares not added yet grey.
 */

const showing = (help: VisualHelp | undefined, step: number) => !!help && help.step === step && help.showMe;
const runOf = (m: CheckMode): Run => (m === "show" ? "once" : m === "done" ? "end" : "start");
const A = (t: ReactNode) => <Toned tone="a">{t}</Toned>;
const B = (t: ReactNode) => <Toned tone="b">{t}</Toned>;
const V = (t: ReactNode) => <Toned tone="c">{t}</Toned>;

function Pic({ frames, run, label, say = true, width }: { frames: Frame[]; run: Run; label: string; say?: boolean; width?: number }) {
  return <FramePlayer key={run} frames={frames} run={run} label={label} noSay={!say} width={width} height={ARRAY_H} />;
}
const Still = ({ frames, label, width }: { frames: Frame[]; label: string; width?: number }) => <Pic frames={frames} run="end" label={label} say={false} width={width} />;
const runLabels = (k: number, each: number) => Array.from({ length: k }, (_, j) => (j + 1) * each);

/**
 * The adding move for a row (or column) of `each` (round 1, C1-11): "Skip
 * count by 2s / 5s" only for 2s and 5s (grade-2 skip counts, spoken "twos",
 * "fives"); otherwise "Add 4 for each row: 4, then 4 more …". With `upTo`,
 * the whole count: "Add 4 for each row: 4, 8, 12."
 */
function addEach(each: number, by: ArrayBy, upTo?: number): ReactNode {
  const w = by === "row" ? A("row") : B("column");
  const seq = upTo ? `: ${runLabels(upTo, each).join(", ")}.` : null;
  if (each === 2 || each === 5)
    return (
      <>
        Skip count by <Ns n={each} />
        {seq ?? "."}
      </>
    );
  return (
    <>
      Add {each} for each {w}
      {seq ?? `: ${each}, then ${each} more …`}
    </>
  );
}

// E1-27: the rows example says the word "array".
const ROWS = arrayAddFrames(3, 4, "row", "total", { intro: true });
const COLS = arrayAddFrames(3, 4, "col", "total");
const TURN = turnFrames(3, 4);

const LOOK = {
  rows: { target: "u3-rows", label: "Explore: add the rows", say: "Look here. Add one row at a time." },
  cols: { target: "u3-cols", label: "Explore: add the columns", say: "Look here. A column goes up and down." },
  turn: { target: "u3-turn", label: "Explore: Turn it", say: "Look here. Count the rows. Then the total." },
};

// ============================================================================
// CHECK FOR UNDERSTANDING — 4 questions, one at a time (Check numbers are not
// on any Explore example: Explore uses 3 rows of 4; Q3 uses 2 rows of 5 and
// 5 rows of 2)
// ============================================================================

function ArrayTotalCheck({ onComplete }: { onComplete?: () => void }) {
  // Round 1 (C1-14): Check 1 is 4 rows of 2, so the rows example's "3 rows. 4 in each row." can't be copied in the flipped role.
  const q1 = arrayAddFrames(4, 2, "row", "total");
  const q4 = arrayAddFrames(3, 5, "col", "total");
  const lit45 = (k: number) => arrayFrame(4, 5, { lit: { by: "row", upTo: k }, labels: { by: "row", values: runLabels(k, 5) } });
  const lit45ask = (k: number) => arrayFrame(4, 5, { lit: { by: "row", upTo: k }, labels: { by: "row", values: runLabels(k - 1, 5) } });
  const step45 = (k: number) => (m: CheckMode) => <Still frames={m === "show" || m === "done" ? lit45(k) : lit45ask(k)} label={`4 rows of 5, ${k} rows lit`} />;
  const two = (bands: boolean) => twoArraysFrame(2, 5, 5, 2, { bands, tone: "a" });
  const twoPic = (bands: boolean) => <Still frames={two(bands)} label="Picture A is 2 rows of 5. Picture B is 5 rows of 2." width={TWO_W} />;
  const addA = arrayAddFrames(2, 5, "row", "total");
  const addB = arrayAddFrames(5, 2, "row", "total");
  const yesNo = [
    { id: "yes", label: "Yes" },
    { id: "no", label: "No" },
  ];
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        // 1. Read the array: in each row, rows, in all.
        (done) => (
          <TypeCheck
            n={1}
            prompt={<>How many squares in each {A("row")}?</>}
            answer={2}
            tone="a"
            picture={(m) => <Still frames={m === "ask" ? arrayFrame(4, 2) : arrayFrame(4, 2, { lit: { by: "row", upTo: 1 } })} label="4 rows of 2" />}
            nudge={<>A {A("row")} goes across. Count one {A("row")}.</>}
            why={{ 4: <>That is how many {A("rows")}. Count the squares in one {A("row")}.</>, 8: <>That is all of them. Count one {A("row")}.</> }}
            showText={<>Count one {A("row")}: 1, 2.</>}
            praise={<>Yes! 2 in each {A("row")}.</>}
            look={LOOK.rows}
            then={[
              {
                prompt: <>How many {A("rows")}?</>,
                answer: 4,
                tone: "a",
                picture: () => <Still frames={arrayFrame(4, 2, { band: "row" })} label="4 rows of 2, rows outlined" />,
                nudge: <>Count the {A("rows")}. Each one goes across.</>,
                why: { 2: <>That is one {A("row")}. Count the {A("rows")}.</> },
                showText: <>1, 2, 3, 4. 4 {A("rows")}.</>,
                praise: <>Yes! 4 {A("rows")}.</>,
              },
              {
                prompt: <>How many in all?</>,
                answer: 8,
                tone: "c",
                picture: (m) => <Pic frames={q1} run={runOf(m)} label="4 rows of 2 added" say={m === "show" || m === "done"} />,
                nudge: <>Add the {A("rows")}. {addEach(2, "row")}</>,
                why: { 7: "Count again. Add 2 for each row.", 6: <>Add one more {A("row")}.</>, 2: <>That is one {A("row")}. Add the other {A("rows")}.</> },
                showText: <>2, 4, 6, 8. {V(8)} in all.</>,
                praise: <>Yes! {V(8)} in all.</>,
              },
            ]}
            onComplete={done}
          />
        ),
        // 2. Add row by row (running total) up to the cap: 5, 10, 15, 20.
        (done) => (
          <TypeCheck
            n={2}
            prompt={<>Each {A("row")} has 5. How many in 2 {A("rows")}?</>}
            answer={10}
            tone="a"
            picture={step45(2)}
            nudge="Add 5 more to 5."
            why={{ 7: "Add 5 more. Count on from 5.", 2: <>That is how many {A("rows")}. How many squares?</>, 5: <>That is one {A("row")}. Add one more {A("row")}.</> }}
            showText={
              <>
                5, 10. Skip count by <Ns n={5} />.
              </>
            }
            praise={<>Yes! 2 {A("rows")} make 10.</>}
            look={LOOK.rows}
            then={[
              {
                prompt: <>How many in 3 {A("rows")}?</>,
                answer: 15,
                tone: "a",
                picture: step45(3),
                nudge: "Add 5 more to 10.",
                why: { 11: "Add 5, not 1.", 13: "Add 5 more. Count on from 10." },
                showText: "10, 15.",
                praise: <>Yes! 3 {A("rows")} make 15.</>,
              },
              {
                // Round 2 (E2-42): "all" only once, as the taught "in all".
                prompt: <>Add all 4 {A("rows")}. How many in all?</>,
                answer: 20,
                tone: "c",
                picture: step45(4),
                nudge: "Add 5 more to 15.",
                why: { 16: "Add 5, not 1.", 19: "Add 5 more. Count on from 15." },
                showText: <>15, 20. {V(20)} in all.</>,
                praise: <>Yes! {V(20)} in all.</>,
              },
            ]}
            onComplete={done}
          />
        ),
        // 3. 2 rows of 5 and 5 rows of 2: same total, different picture (Mr. Lee decision 4).
        // Round 1 (C1-06 / E1-29 / E1-31, decided while Mr. Lee was away): the student
        // finds BOTH totals, then two Yes/No questions (same total? look the same?).
        // "Picture A / picture B" so the voice never reads a lone "A" (E1-02).
        (done) => (
          <TypeCheck
            n={3}
            prompt={<>How many {A("rows")} are in picture A?</>}
            answer={2}
            tone="a"
            picture={(m) => twoPic(m !== "ask")}
            nudge={<>A {A("row")} goes across. Count the {A("rows")} in picture A.</>}
            why={{ 5: <>That is how many in one {A("row")}. Count the {A("rows")}.</>, 10: "That is all of them. Count the rows." }}
            showText={<>Picture A has 2 {A("rows")}.</>}
            praise={<>Yes! Picture A has 2 {A("rows")}.</>}
            look={LOOK.turn}
            then={[
              {
                prompt: <>How many {A("rows")} are in picture B?</>,
                answer: 5,
                tone: "a",
                picture: () => twoPic(true),
                nudge: <>Count the {A("rows")} in picture B, top to bottom.</>,
                why: { 2: <>That is how many in one {A("row")}. Count the {A("rows")}.</> },
                showText: <>Picture B has 5 {A("rows")}.</>,
                praise: <>Yes! Picture B has 5 {A("rows")}.</>,
              },
              {
                prompt: <>How many squares are in each {A("row")} of picture B?</>,
                answer: 2,
                tone: "a",
                nudge: <>Count one {A("row")} of picture B.</>,
                why: { 5: <>That is how many {A("rows")}. Count the squares in one {A("row")}.</> },
                showText: <>1, 2. 2 in each {A("row")}.</>,
                praise: <>Yes! 2 in each {A("row")}.</>,
              },
              {
                prompt: "How many squares are in picture A?",
                answer: 10,
                tone: "c",
                // Round 2 (C2-06): the show-it adds picture A's rows.
                picture: (m) => (m === "show" || m === "done" ? <Pic frames={addA} run={runOf(m)} label="Picture A: 2 rows of 5, rows added" say={m === "show"} /> : twoPic(true)),
                nudge: <>Add the {A("rows")} of picture A. {addEach(5, "row")}</>,
                why: { 7: "Count again. 5 and 5 more.", 2: <>That is how many {A("rows")}. How many squares?</>, 5: <>That is one {A("row")}. Add the other {A("row")}.</> },
                showText: <>5, 10. {V(10)} in all.</>,
                praise: <>Yes! Picture A has {V(10)}.</>,
              },
              {
                prompt: "How many squares are in picture B?",
                answer: 10,
                tone: "c",
                picture: (m) => (m === "show" || m === "done" ? <Pic frames={addB} run={runOf(m)} label="Picture B: 5 rows of 2, rows added" say={m === "show"} /> : twoPic(true)),
                nudge: <>Add the {A("rows")} of picture B. {addEach(2, "row")}</>,
                why: { 7: "Count again. Add 2 for each row.", 5: <>That is how many {A("rows")}. How many squares?</> },
                showText: <>2, 4, 6, 8, 10. {V(10)} in all.</>,
                praise: <>Yes! Picture B has {V(10)}.</>,
              },
              {
                prompt: "Do picture A and picture B have the same total?",
                answer: "yes",
                options: yesNo,
                picture: () => twoPic(true),
                nudge: "Look at both totals.",
                why: { no: "Look again at both totals." },
                showText: <>Both have {V(10)}. Same total.</>,
                praise: <>Yes! Same total: {V(10)}.</>,
                // C1-06 (round 1, done 2026-12-03 with the shared step twin): a wrong tap
                // swaps in a new picture B (3 rows of 3), so the answer flips to No.
                twin: {
                  prompt: "Look at the new picture B. Do picture A and picture B have the same total?",
                  answer: "no",
                  options: yesNo,
                  picture: () => <Still frames={twoArraysFrame(2, 5, 3, 3, { bands: true, tone: "a" })} label="Picture A is 2 rows of 5. Picture B is 3 rows of 3." width={TWO_W} />,
                  nudge: <>Add the {A("rows")} of picture B. {addEach(3, "row")}</>,
                  why: { yes: <>Add the {A("rows")} of picture B. {addEach(3, "row")}</> },
                  showText: <>Picture A has {V(10)}. Picture B has 3, 6, 9. Not the same total.</>,
                  praise: <>Right! {V(10)} and 9. Not the same total.</>,
                },
              },
              {
                prompt: "Are picture A and picture B the same picture?",
                answer: "no",
                options: yesNo,
                nudge: <>Look at the {A("rows")}.</>,
                why: { yes: <>Count the {A("rows")} in each picture.</> },
                showText: <>Picture A has 2 {A("rows")}. Picture B has 5 {A("rows")}. Different picture.</>,
                praise: "Right! Same total. Different picture.",
                // C1-06: the twin's picture B is also 2 rows of 5, so the answer flips to Yes.
                twin: {
                  prompt: "Look at the new picture B. Are picture A and picture B the same picture?",
                  answer: "yes",
                  options: yesNo,
                  picture: () => <Still frames={twoArraysFrame(2, 5, 2, 5, { bands: true, tone: "a" })} label="Picture A is 2 rows of 5. Picture B is 2 rows of 5." width={TWO_W} />,
                  nudge: <>Count the {A("rows")}. Count one {A("row")} in each picture.</>,
                  why: { no: <>Count the {A("rows")}. Count one {A("row")} in each picture.</> },
                  showText: <>Both have 2 {A("rows")} of 5. Same picture.</>,
                  praise: <>Yes! 2 {A("rows")} of 5 in both. Same picture.</>,
                },
              },
            ]}
            onComplete={done}
          />
        ),
        // 4. Which one is a column? Then add the columns.
        (done) => (
          <PickCheck
            n={4}
            prompt={<>Which one shows a {B("column")}? A, B or C?</>}
            picture={null}
            showPicture={<Pic frames={q4.slice(0, 2)} run="once" label="3 rows of 5, one column lit" say={false} />}
            options={[
              { id: "row", label: <Choice letter="A"><MiniArray rows={3} cols={5} lit={{ by: "row", index: 1 }} color="c" label="Picture A" /></Choice> },
              { id: "col", label: <Choice letter="B"><MiniArray rows={3} cols={5} lit={{ by: "col", index: 2 }} color="c" label="Picture B" /></Choice> },
              { id: "one", label: <Choice letter="C"><MiniArray rows={3} cols={5} lit={{ cell: [1, 2] }} color="c" label="Picture C" /></Choice> },
            ]}
            answer="col"
            why={{ row: <>That goes across. That is a {A("row")}.</>, one: <>That is one square. A {B("column")} goes up and down.</> }}
            showText={<>A {B("column")} goes up and down.</>}
            praise={<>Yes! A {B("column")} goes up and down.</>}
            look={LOOK.cols}
            then={[
              {
                prompt: <>How many squares in each {B("column")}?</>,
                answer: 3,
                tone: "b",
                picture: () => <Still frames={arrayFrame(3, 5, { lit: { by: "col", upTo: 1 } })} label="3 rows of 5, first column lit" />,
                nudge: <>Count one {B("column")}, top to bottom.</>,
                why: { 5: <>That is a {A("row")}. Count one {B("column")}.</> },
                showText: <>1, 2, 3. 3 in each {B("column")}.</>,
                praise: <>Yes! 3 in each {B("column")}.</>,
              },
              {
                prompt: <>Add the {B("columns")}. How many in all?</>,
                answer: 15,
                tone: "c",
                picture: (m) => <Pic frames={q4} run={runOf(m)} label="3 rows of 5 added by columns" say={m === "show" || m === "done"} />,
                nudge: addEach(3, "col"),
                why: { 5: <>That is how many {B("columns")}. How many squares?</>, 12: "Count again. 5 columns of 3." },
                showText: <>3, 6, 9, 12, 15. {V(15)} in all.</>,
                praise: <>Yes! {V(15)} in all.</>,
              },
            ]}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

/** A picture choice with its letter under it (the letter is what the voice reads). */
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

function WatchArrays() {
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
          say: (
            <>
              This is an array. 3 rows. 4 in each row. Add 4 for each row. Skip count by <Ns n={4} />: 4, 8, 12. 12 in all.
            </>
          ),
          render: (p) => <FramePlayer frames={ROWS} height={ARRAY_H} label="3 rows of 4, added row by row" {...p} />,
        },
        {
          id: "cols",
          label: "Add the columns",
          spot: LOOK.cols.target,
          say: "A column goes up and down. 4 columns. 3 in each column. 3, 6, 9, 12. 12 in all.",
          render: (p) => <FramePlayer frames={COLS} height={ARRAY_H} label="3 rows of 4, added column by column" {...p} />,
        },
        {
          id: "turn",
          label: "Turn it",
          spot: LOOK.turn.target,
          say: "3 rows of 4. Turn it. 4 rows of 3. 4 + 4 + 4 = 12. 3 + 3 + 3 + 3 = 12. Same total. Different picture.",
          render: (p) => <FramePlayer frames={TURN} height={ARRAY_H} label="3 rows of 4 turns into 4 rows of 3" {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // Round 2 (C2-04): 2 rows of 3, so the start is not Check 1's 4 rows of 2 turned.
  const [rows, setRows] = useState(2);
  const [cols, setCols] = useState(3);
  const [by, setBy] = useState<ArrayBy>("row");
  const frames = arrayAddFrames(rows, cols, by, "total");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchArrays />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try. Make an array. Tap Play.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        {/* Min 2 (round 1, C1-13 / E1-28): no "1 rows", no "skip count by 1s". */}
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
      {(introActive || showCheck) && <ArrayTotalCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE — 4 problem types, one per bucket (plan.md). The array is plain
// grey; rows (blue) / columns (orange) light up only as help.
// ============================================================================

const countList = (k: number) => Array.from({ length: k }, (_, j) => j + 1).join(", ");

function smallArrayProblem(): Problem {
  // [2, 4] in place of [2, 2] (round 1, C1-12): 2 + 2 = 2 rows of 2 let "rows + columns" pass.
  const [rows, cols] = pick([
    [2, 4],
    [2, 3],
    [3, 2],
    [3, 3],
  ]);
  const total = rows * cols;
  const play = arrayAddFrames(rows, cols, "row", "total");
  return {
    title: "How many in all?",
    bucket: "smallArray",
    story: "Look at the array.",
    visual: (done, help) => {
      if (showing(help, 2)) return <Pic frames={play} run="once" label={`${rows} rows of ${cols} added`} />;
      if (done >= 3) return <Still frames={play.slice(-1)} label={`${rows} rows of ${cols}`} />;
      if (pointing(help, 2)) return <Still frames={arrayFrame(rows, cols, { lit: { by: "row", upTo: rows - 1 }, labels: { by: "row", values: runLabels(rows - 1, cols) } })} label={`${rows} rows of ${cols}, some rows added`} />;
      if (pointing(help, 1) || done >= 2) return <Still frames={arrayFrame(rows, cols, { lit: { by: "row", upTo: 1 } })} label={`${rows} rows of ${cols}, one row lit`} />;
      if (pointing(help, 0) || done >= 1) return <Still frames={arrayFrame(rows, cols, { band: "row" })} label={`${rows} rows of ${cols}, rows outlined`} />;
      return <Still frames={arrayFrame(rows, cols)} label="an array of squares" />;
    },
    steps: [
      { kind: "number", prompt: <>How many {A("rows")}?</>, hint: <>A {A("row")} goes across. Count the {A("rows")}.</>, showMe: `Count the rows: ${countList(rows)}.`, explain: <>{rows} {A("rows")}.</>, answer: rows, tone: "a", diagnose: (v) => (v === cols && cols !== rows ? "That is how many in one row. Count the rows." : null) },
      { kind: "number", prompt: <>How many in each {A("row")}?</>, hint: <>Count the squares in one {A("row")}.</>, showMe: `Count one row: ${countList(cols)}.`, explain: <>{cols} in each {A("row")}.</>, answer: cols, tone: "a", diagnose: (v) => (v === rows && cols !== rows ? "That is how many rows. Count one row." : null) },
      {
        kind: "number",
        prompt: "How many in all?",
        hint: <>Add the {A("rows")}. {addEach(cols, "row")}</>,
        showMe: addEach(cols, "row", rows),
        showMeHoldMs: playMs(frameWaits(play)),
        explain: <>{V(total)} in all.</>,
        answer: total,
        tone: "c",
        diagnose: (v) => (v === rows + cols ? `That adds ${rows} and ${cols}. Add ${cols} for each row.` : null),
      },
    ],
    wrapUp: (
      <>
        {rows} {A("rows")} of {cols}. {V(total)} in all.
      </>
    ),
  };
}

/**
 * Bigger arrays, added row by row. About 1 time in 3 the array is given in
 * words, as on the Test (round 1, C1-02): "An array has 4 rows. Each row has
 * 5." The picture comes only as help (after a wrong try, or Show me).
 */
function largerArrayProblem(): Problem {
  const [rows, cols] = pick([
    [4, 5],
    [5, 4],
    [5, 5],
    [4, 4],
  ]);
  const total = rows * cols;
  const play = arrayAddFrames(rows, cols, "row", "total");
  const lit = (k: number, labels: number) => arrayFrame(rows, cols, { lit: { by: "row", upTo: k }, labels: { by: "row", values: runLabels(labels, cols) } });
  const twoStep = { kind: "number" as const, prompt: <>How many in 2 {A("rows")}?</>, hint: <>Add {cols} more to {cols}.</>, showMe: `${cols}, ${2 * cols}.`, explain: <>2 {A("rows")} make {2 * cols}.</>, answer: 2 * cols, tone: "a" as const, diagnose: (v: number) => (v === cols + 1 ? `Add ${cols}, not 1.` : null) };
  const allStep = {
    kind: "number" as const,
    prompt: <>Add all {rows} {A("rows")}. How many in all?</>,
    hint: <>Keep adding {cols} for each {A("row")}.</>,
    showMe: addEach(cols, "row", rows),
    showMeHoldMs: playMs(frameWaits(play)),
    explain: <>{V(total)} in all.</>,
    answer: total,
    tone: "c" as const,
    diagnose: (v: number) => (v === total - cols ? "Count the rows again. One row is missing." : v === total + cols ? "Count the rows again. That is one row too many." : null),
  };
  const wrapUp = (
    <>
      {rows} {A("rows")} of {cols}. {V(total)} in all.
    </>
  );
  if (Math.random() < 1 / 3)
    return {
      title: "Add row by row",
      bucket: "largerArray",
      story: (
        <>
          An array has {rows} {A("rows")}. Each {A("row")} has {cols}.
        </>
      ),
      visual: (done, help) => {
        if (showing(help, 1)) return <Pic frames={play} run="once" label={`${rows} rows of ${cols} added`} />;
        if (showing(help, 0)) return <Still frames={lit(2, 2)} label="2 rows added" />;
        if (done >= 2) return <Still frames={lit(rows, rows)} label={`${rows} rows of ${cols}, all added`} />;
        if (pointing(help, 1)) return <Still frames={lit(2, 2)} label="2 rows added" />;
        if (done >= 1) return null;
        if (pointing(help, 0)) return <Still frames={lit(2, 1)} label="2 rows lit" />;
        return null;
      },
      steps: [twoStep, allStep],
      wrapUp,
    };
  return {
    title: "Add row by row",
    bucket: "largerArray",
    story: "Add the rows to find how many in all.",
    visual: (done, help) => {
      if (showing(help, 2)) return <Pic frames={play} run="once" label={`${rows} rows of ${cols} added`} />;
      if (showing(help, 1)) return <Still frames={lit(2, 2)} label="2 rows added" />;
      if (done >= 3) return <Still frames={lit(rows, rows)} label={`${rows} rows of ${cols}, all added`} />;
      if (pointing(help, 2)) return <Still frames={lit(rows, rows - 1)} label="rows added, last one to add" />;
      if (done >= 2) return <Still frames={lit(2, 2)} label="2 rows added" />;
      if (pointing(help, 1)) return <Still frames={lit(2, 1)} label="2 rows lit" />;
      if (done >= 1 || pointing(help, 0)) return <Still frames={lit(1, done >= 1 ? 1 : 0)} label="one row lit" />;
      return <Still frames={arrayFrame(rows, cols)} label="an array of squares" />;
    },
    steps: [{ kind: "number", prompt: <>How many in each {A("row")}?</>, hint: <>Count the squares in one {A("row")}.</>, showMe: `Count one row: ${countList(cols)}.`, explain: <>{cols} in each {A("row")}.</>, answer: cols, tone: "a" }, twoStep, allStep],
    wrapUp,
  };
}

function rowsColsProblem(): Problem {
  const rows = randInt(2, 5);
  let cols = randInt(2, 5);
  while (cols === rows) cols = randInt(2, 5);
  const total = rows * cols;
  const play = arrayAddFrames(rows, cols, "col", "total");
  const playRows = arrayAddFrames(rows, cols, "row", "total");
  return {
    title: "Rows and columns",
    bucket: "rowsVsCols",
    story: "Look at the array.",
    visual: (done, help) => {
      if (showing(help, 3)) return <Pic frames={playRows} run="once" label={`${rows} rows of ${cols} added by rows`} />;
      if (done >= 4) return <Still frames={playRows.slice(-1)} label={`${rows} rows of ${cols}`} />;
      // Round 1 (C1-09): the last step adds the rows, banded blue.
      if (done >= 3 || pointing(help, 3)) return <Still frames={arrayFrame(rows, cols, { band: "row" })} label={`${rows} rows of ${cols}, rows outlined`} />;
      if (showing(help, 2)) return <Pic frames={play} run="once" label={`${rows} rows of ${cols} added by columns`} />;
      if (pointing(help, 1) || showing(help, 1) || done >= 2) return <Still frames={arrayFrame(rows, cols, { lit: { by: "col", upTo: 1 } })} label="one column lit" />;
      if (pointing(help, 0) || showing(help, 0) || done >= 1) return <Still frames={arrayFrame(rows, cols, { lit: { by: "row", upTo: 1 } })} label="one row lit" />;
      return <Still frames={arrayFrame(rows, cols)} label="an array of squares" />;
    },
    steps: [
      { kind: "number", prompt: <>How many in each {A("row")}?</>, hint: <>A {A("row")} goes across.</>, showMe: `Count one row: ${countList(cols)}.`, explain: <>{cols} in each {A("row")}.</>, answer: cols, tone: "a", diagnose: (v) => (v === rows ? "That is a column. A row goes across." : null) },
      { kind: "number", prompt: <>How many in each {B("column")}?</>, hint: <>A {B("column")} goes up and down.</>, showMe: `Count one column: ${countList(rows)}.`, explain: <>{rows} in each {B("column")}.</>, answer: rows, tone: "b", diagnose: (v) => (v === cols ? "That is a row. A column goes up and down." : null) },
      {
        kind: "number",
        prompt: <>Add the {B("columns")}. How many in all?</>,
        hint: addEach(rows, "col"),
        showMe: addEach(rows, "col", cols),
        showMeHoldMs: playMs(frameWaits(play)),
        explain: <>{V(total)} in all.</>,
        answer: total,
        tone: "c",
        diagnose: (v) => (v === rows + cols ? `That adds ${rows} and ${cols}. Add ${rows} for each column.` : null),
      },
      {
        kind: "number",
        prompt: <>Add the {A("rows")}. How many in all?</>,
        hint: addEach(cols, "row"),
        showMe: addEach(cols, "row", rows),
        showMeHoldMs: playMs(frameWaits(playRows)),
        explain: <>{V(total)} in all. The same total.</>,
        answer: total,
        tone: "c",
        diagnose: (v) => (v === rows + cols ? `That adds ${rows} and ${cols}. Add ${cols} for each row.` : null),
      },
    ],
    wrapUp: (
      <>
        Add the {A("rows")} or the {B("columns")}. Both make {V(total)}.
      </>
    ),
  };
}

/**
 * Picture A (r rows of c) and picture B. Round 1: "picture A / picture B" so
 * the voice never reads a lone "A" (E1-02, E1-30, E1-31); each total's Show
 * me adds the rows of the array asked (C1-03). Round 2 (C2-03): picture B is
 * picture A turned about half the time (same total, looks different), else a
 * different array (different total) or the same array again (same total,
 * looks the same), and the Test's two Yes/No questions are practiced here:
 * "same total?" and "look the same?". The words are the Test's.
 */
function turnedProblem(): Problem {
  const r = randInt(2, 5);
  let c = randInt(2, 5);
  while (c === r) c = randInt(2, 5);
  const b = pictureB(r, c);
  const totalA = r * c;
  const totalB = b.rows * b.cols;
  const sameTotal = totalA === totalB;
  const sameLook = b.kind === "same";
  // Round 3 (C3-04): a different picture B with A's number of rows; then look at one row.
  const byRow = b.kind === "different" && b.sameRows;
  const frames = (bands: boolean) => twoArraysFrame(r, c, b.rows, b.cols, { bands });
  const playA = arrayAddFrames(r, c, "row", "total");
  const playB = arrayAddFrames(b.rows, b.cols, "row", "total");
  const label = `Picture A is ${r} rows of ${c}. Picture B is ${b.rows} rows of ${b.cols}.`;
  const yes = (right: boolean): [string, string[]] => (right ? ["Yes", ["No"]] : ["No", ["Yes"]]);
  return {
    // Round 3 (E3-56): B is not always A turned, so the title names both pictures (the bucket label stays "Turn it").
    title: "Picture A and picture B",
    bucket: "orientationSwap",
    story: (
      <>
        Picture A is {r} {A("rows")} of {c}. Picture B is {b.rows} {A("rows")} of {b.cols}.
      </>
    ),
    visual: (_done, help) => {
      if (showing(help, 0)) return <Pic frames={playA} run="once" label={`Picture A: ${r} rows of ${c}, rows added`} />;
      if (showing(help, 1)) return <Pic frames={playB} run="once" label={`Picture B: ${b.rows} rows of ${b.cols}, rows added`} />;
      const bands = [0, 1, 2, 3].some((k) => pointing(help, k) || showing(help, k));
      return <Still frames={frames(bands)} label={label} width={TWO_W} />;
    },
    steps: [
      { kind: "number", prompt: "How many squares are in picture A?", hint: <>Add the {A("rows")} of picture A. {addEach(c, "row")}</>, showMe: addEach(c, "row", r), showMeHoldMs: playMs(frameWaits(playA)), explain: <>Picture A has {V(totalA)}.</>, answer: totalA, tone: "c" },
      {
        kind: "number",
        prompt: "How many squares are in picture B?",
        hint: <>Add the {A("rows")} of picture B. {addEach(b.cols, "row")}</>,
        showMe: addEach(b.cols, "row", b.rows),
        showMeHoldMs: playMs(frameWaits(playB)),
        // Round 3 (E3-52): never "The same total." here; step 3 asks it.
        explain: <>Picture B has {V(totalB)}.</>,
        answer: totalB,
        tone: "c",
      },
      choice(
        {
          prompt: "Do picture A and picture B have the same total?",
          hint: "Look at both totals.",
          showMe: sameTotal ? <>Both have {V(totalA)}.</> : <>Picture A has {totalA}. Picture B has {totalB}.</>,
          explain: sameTotal ? <>Yes. Both have {V(totalA)}.</> : <>No. {totalA} and {totalB} are not the same.</>,
        },
        ...yes(sameTotal)
      ),
      choice(
        {
          prompt: "Are picture A and picture B the same picture?",
          hint: byRow ? <>Count one {A("row")} in each picture.</> : <>Count the {A("rows")} in each picture.</>,
          showMe: sameLook ? (
            <>Both are {r} {A("rows")} of {c}.</>
          ) : byRow ? (
            <>
              Picture A has {c} in each {A("row")}. Picture B has {b.cols}.
            </>
          ) : (
            <>
              Picture A has {r} {A("rows")}. Picture B has {b.rows} {A("rows")}.
            </>
          ),
          explain: sameLook ? (
            <>Yes. Both are {r} {A("rows")} of {c}. The same picture.</>
          ) : b.kind === "turned" ? (
            <>No. Turn picture A. You get picture B. Different picture.</>
          ) : byRow ? (
            <>
              No. Picture A has {c} in each {A("row")}. Picture B has {b.cols}.
            </>
          ) : (
            <>
              No. Picture A has {r} {A("rows")}. Picture B has {b.rows} {A("rows")}.
            </>
          ),
        },
        ...yes(sameLook)
      ),
    ],
    wrapUp:
      b.kind === "turned" ? (
        <>
          {r} {A("rows")} of {c} and {c} {A("rows")} of {r}. Same total: {V(totalA)}. Different picture.
        </>
      ) : b.kind === "same" ? (
        <>
          Both are {r} {A("rows")} of {c}. Same total: {V(totalA)}. Same picture.
        </>
      ) : (
        <>
          Picture A has {V(totalA)}. Picture B has {V(totalB)}. Different totals.
        </>
      ),
  };
}

function Preview() {
  return <FramePlayer frames={arrayFrame(3, 4, { lit: { by: "row", upTo: 3 }, labels: { by: "row", values: [4, 8, 12] } })} run="end" height={ARRAY_H} label="3 rows of 4, added" noSay />;
}

export const rectangularArraysFindingTotal: Unit = {
  id: "rectangularArraysFindingTotal",
  title: "Arrays: How Many in All?",
  goal: "Find how many in an array. Add the rows or the columns.",
  standard: "2.OA.4",
  keyIdea: (
    <>
      <p>An array has rows and columns. A row goes across. A column goes up and down.</p>
      <p>Add the rows or add the columns. You get the same total.</p>
      <p>3 rows of 4 is 12. 4 rows of 3 is 12. Same total. Different picture.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Small arrays", make: smallArrayProblem, buckets: ["smallArray"] },
    { label: "Bigger arrays", make: largerArrayProblem, buckets: ["largerArray"] },
    { label: "Rows and columns", make: rowsColsProblem, buckets: ["rowsVsCols"] },
    { label: "Turn it", make: turnedProblem, buckets: ["orientationSwap"] },
  ],
  requiredBuckets: ["smallArray", "largerArray", "rowsVsCols", "orientationSwap"],
  test: rectangularArraysFindingTotalTest,
};
