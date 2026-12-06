import { useMemo, useRef, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { Stepper } from "../../../shared/engine/controls";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, customStep, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { numberPadProps, useEarlyLearner } from "../../../shared/engine/audience";
import { InlineNumberPad } from "../../../shared/components/NumberPad";
import { A, B, C, BLUE, ORANGE, INK, PAPER, GeoPlay, GeoShow, geoPic, geoSteps, playMs, still } from "../diagrams/ses";
import { gridFrames, howManyRowsFrames, middleCountsFrames, notSameSizeFrames, pileFrames, plusRow, rowsColumnsFrames, unevenCols } from "../diagrams/scenes2";
import { partitioningRectanglesTest } from "./PartitioningRectanglesTest";

// ============================================================================
// WATCH (approved mockup, Unit 2): Rows and columns · Not the same size
// (pair), then the tabs How many rows? and The middle counts (decision 7).
// Rows blue, columns orange, the total violet (decision 5). Rows are added
// one at a time, never counted by ones.
// ============================================================================

// Check numbers are kept off the Watch answers (Watch: 3 rows of 4 = 12;
// 2 rows of 4 = 8; 15 squares, 5 in a row: 3 rows; 4 rows of 5 = 20.
// Check: 3 rows of 3 = 9; 2 rows of 3 = 6; 4 rows of 4 = 16; 8 squares, 2 in a row: 4 rows).
const LOOK = {
  rows: { target: "u2-rows", label: "Watch: Rows and columns", say: "Look here. A row goes across. A column goes up and down." },
  row1: { target: "u2-row1", label: "Watch: Rows and columns, one row", say: "Look here. Count the squares in one row." },
  add: { target: "u2-add", label: "Watch: Rows and columns, add the rows", say: "Look here. Add the rows, one at a time." },
  lay: { target: "u2-lay", label: "Watch: Not the same size", say: "Look here. Lay one part on the next one. Does it fit?" },
  move: { target: "u2-move", label: "Watch: Not the same size, move the lines", say: "Look here. Move the lines so the parts are the same size." },
  howMany: { target: "u2-howmany", label: "Watch: How many rows?", say: "Look here. Make a row. Then another, until you use them all." },
  middle: { target: "u2-middle", label: "Watch: The middle counts", say: "Look here. The middle squares count too." },
};

function Watch() {
  const ex = useMemo(() => ({ rc: rowsColumnsFrames(), ns: notSameSizeFrames(), hm: howManyRowsFrames(15, 5), mc: middleCountsFrames(4, 5) }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Rows and columns and Not the same size"
      examples={[
        {
          id: "rowscols",
          label: "Rows and columns",
          frames: ex.rc.frames,
          spot: LOOK.rows.target,
          lookFrom: ex.rc.at.rows,
          moreSpots: [
            { spot: LOOK.row1.target, lookFrom: ex.rc.at.row1 },
            { spot: LOOK.add.target, lookFrom: ex.rc.at.row2 },
          ],
        },
        {
          id: "notsame",
          label: "Not the same size",
          frames: ex.ns.frames,
          spot: LOOK.lay.target,
          lookFrom: ex.ns.at.lay,
          moreSpots: [{ spot: LOOK.move.target, lookFrom: ex.ns.at.move }],
        },
        { id: "howmany", label: "How many rows?", frames: ex.hm.frames, spot: LOOK.howMany.target, lookFrom: ex.hm.at.row1 },
        { id: "middle", label: "The middle counts", frames: ex.mc.frames, spot: LOOK.middle.target, lookFrom: ex.mc.at.edge },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (approved list, numbers changed so none repeats a
// Watch answer): one question at a time; each finishes the problem.
// ============================================================================

const yesNo = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

function RowsCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => gridFrames(3, 3), []);
  const q2 = useMemo(() => gridFrames(2, 3, { uneven: [0.2, 0.47, 0.33] }), []);
  // Q2's twin (Mr. Lee 2026-12-04, SHC1-14): its answer is Yes or No at random, this lab only.
  const twinYes = useMemo(() => Math.random() < 0.5, []);
  // Round 3 (SHC3-03): the Yes twin is 2 rows of 5 (10), so its Look here line ("4 + 4 = 8") isn't its answer.
  const q2t = useMemo(() => (twinYes ? gridFrames(2, 5) : gridFrames(2, 4, { uneven: [0.17, 0.33, 0.22, 0.28] })), [twinYes]);
  const q3 = useMemo(() => gridFrames(4, 4), []);
  const q4 = useMemo(() => howManyRowsFrames(8, 2), []);
  const pile = useMemo(() => pileFrames(8), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many squares are in one <A>row</A>?
              </>
            }
            answer={3}
            tone="a"
            picture={geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.hintRow, from: q1.at.ask, to: q1.at.row }, "A rectangle cut into squares")}
            nudge="A row goes across. Count the top row."
            why={{ 9: "That is all the squares. Count just one row." }}
            showText="Watch: the top row. 1, 2, 3."
            praise={
              <>
                Yes! 3 squares in each <A>row</A>.
              </>
            }
            look={LOOK.row1}
            then={[
              {
                prompt: (
                  <>
                    Add the <A>rows</A>: 3 + 3 + 3. How many squares in all?
                  </>
                ),
                answer: 9,
                tone: "c",
                picture: geoPic(q1.frames, { ask: q1.at.row, hint: q1.at.hintAdd, from: q1.at.row, to: q1.at.add }, "The rectangle"),
                nudge: "Add one row at a time: 3, then 6, then …",
                why: { 6: "That is 2 rows. Add the 3rd row too.", 3: "That is one row. Add the rows." },
                showText: "3, 6, 9. 3 + 3 + 3 = 9.",
                praise: (
                  <>
                    Yes! 3 + 3 + 3 = <C>9</C>.
                  </>
                ),
                look: LOOK.add,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Are the parts all the same size?"
            picture={still(q2.frames, q2.at.ask, "A rectangle cut into 6 parts")}
            showPicture={<GeoShow frames={q2.frames} from={q2.at.ask} to={q2.at.lay} />}
            options={yesNo}
            answer="no"
            why={{ yes: "Lay one part on the next one. Look for a gap." }}
            showText="Lay one part on the next one. It does not fit. They are not the same size."
            praise="Right! They are not the same size."
            look={LOOK.lay}
            twin={
              twinYes
                ? {
                    prompt: "Are these parts all the same size?",
                    picture: still(q2t.frames, q2t.at.ask, "A rectangle cut into 10 parts"),
                    // Round 2 (SHE2-06): the show-it lays one square on the next one, and the words say what it shows.
                    showPicture: <GeoShow frames={q2t.frames} from={q2t.at.sameAsk} to={q2t.at.fits} />,
                    options: yesNo,
                    answer: "yes",
                    why: { no: "Lay one part on the next one. Look for a gap." },
                    showText: "Lay one part on the next one. It fits. Every part is the same size.",
                    praise: "Yes! They are all the same size.",
                    then: [
                      {
                        prompt: "How many squares in all?",
                        answer: 10,
                        tone: "c",
                        picture: geoPic(q2t.frames, { ask: q2t.at.row, from: q2t.at.row, to: q2t.at.add }, "The rectangle"),
                        nudge: "Add the rows: 5 + 5.",
                        why: { 5: "That is one row. Add the rows." },
                        showText: "5 + 5 = 10.",
                        praise: "Yes! 5 + 5 = 10.",
                        // Round 2 (SHC2-05): the twin's own follow-up points at Explore too.
                        look: LOOK.add,
                      },
                    ],
                  }
                : {
                    prompt: "Are these parts all the same size?",
                    picture: still(q2t.frames, q2t.at.ask, "A rectangle cut into 8 parts"),
                    showPicture: <GeoShow frames={q2t.frames} from={q2t.at.ask} to={q2t.at.lay} />,
                    options: yesNo,
                    answer: "no",
                    why: { yes: "Lay one part on the next one. Look for a gap." },
                    showText: "Lay one part on the next one. It does not fit. They are not the same size.",
                    praise: "Right! They are not the same size.",
                    then: [
                      {
                        prompt: (
                          <>
                            Now the <B>column</B> lines move. How many same-size squares?
                          </>
                        ),
                        answer: 8,
                        tone: "c",
                        picture: geoPic(q2t.frames, { ask: q2t.at.even, from: q2t.at.even, to: q2t.at.add }, "The rectangle, lines moved"),
                        nudge: "Add the rows: 4 + 4.",
                        why: { 4: "That is one row. Add the rows." },
                        showText: "2 rows of 4. 4 + 4 = 8.",
                        praise: (
                          <>
                            Yes! 4 + 4 = <C>8</C>.
                          </>
                        ),
                        look: LOOK.move,
                      },
                    ],
                  }
            }
            then={[
              {
                prompt: (
                  <>
                    Now the <B>column</B> lines move. How many same-size squares?
                  </>
                ),
                answer: 6,
                tone: "c",
                picture: geoPic(q2.frames, { ask: q2.at.even, from: q2.at.even, to: q2.at.add }, "The rectangle, lines moved"),
                nudge: "Add the rows: 3 + 3.",
                why: { 3: "That is one row. Add the rows.", 5: "Count each square once. Add the rows." },
                showText: "2 rows of 3. 3 + 3 = 6.",
                praise: (
                  <>
                    Yes! 3 + 3 = <C>6</C>.
                  </>
                ),
                look: LOOK.move,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="How many squares in all?"
            answer={16}
            tone="c"
            picture={geoPic(q3.frames, { ask: q3.at.ask, hint: q3.at.hintEdge, from: q3.at.ask, to: q3.at.add }, "A rectangle cut into 4 rows of 4")}
            nudge="Add the rows. The middle squares count too."
            why={{ 12: "That is only the edge. The middle squares count too.", 4: "That is one row. Add every row.", 8: "That is 2 rows. Add every row." }}
            showText="Add the rows: 4, 8, 12, 16. 4 + 4 + 4 + 4 = 16."
            praise={
              <>
                Yes! 4 + 4 + 4 + 4 = <C>16</C>.
              </>
            }
            look={LOOK.middle}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={
              <>
                8 squares. 2 in each <A>row</A>. How many <A>rows</A>?
              </>
            }
            answer={4}
            tone="a"
            picture={(m: CheckMode) => (m === "show" ? <GeoShow frames={q4.frames} from={q4.at.ask} to={q4.at.answer} /> : m === "done" ? still(q4.frames, q4.at.answer, "4 rows of 2") : m === "wrong" ? still(q4.frames, q4.at.row1, "One row of 2") : still(pile.frames, pile.at.ask, "8 squares"))}
            nudge="Make a row of 2. Then another, until you use all 8."
            why={{ 2: "2 squares are in each row. Make rows until you use all 8.", 16: "8 squares in all. Make rows of 2.", 8: "8 is all the squares. Make rows of 2." }}
            showText="2, 4, 6, 8. 4 rows of 2."
            praise={
              <>
                Yes! 4 <A>rows</A>. 2 + 2 + 2 + 2 = <C>8</C>.
              </>
            }
            look={LOOK.howMany}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

// ============================================================================
// EXPLORE: the Watch, then "Now you try" (decision 6: choose rows and
// columns, then add the rows).
// ============================================================================

/** A rectangle cut into rows (blue lines) and columns (orange lines); same-size squares. */
export function CutRect({ rows, cols, s = 44 }: { rows: number; cols: number; s?: number }) {
  const W = 5 * s + 40;
  const H = rows * s + 20;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`A rectangle cut into ${rows} rows and ${cols} columns`} style={{ width: "100%", maxWidth: 300, display: "block" }}>
      <rect x={20} y={10} width={cols * s} height={rows * s} style={{ fill: PAPER, stroke: INK, strokeWidth: 3 }} />
      {Array.from({ length: rows - 1 }, (_, r) => (
        <line key={`r${r}`} x1={20} x2={20 + cols * s} y1={10 + (r + 1) * s} y2={10 + (r + 1) * s} style={{ stroke: BLUE, strokeWidth: 4 }} />
      ))}
      {Array.from({ length: cols - 1 }, (_, c) => (
        <line key={`c${c}`} y1={10} y2={10 + rows * s} x1={20 + (c + 1) * s} x2={20 + (c + 1) * s} style={{ stroke: ORANGE, strokeWidth: 4 }} />
      ))}
    </svg>
  );
}

function NowTry() {
  const early = useEarlyLearner();
  const inputRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState(2);
  const [cols, setCols] = useState(3);
  const [val, setVal] = useState("");
  const [fb, setFb] = useState<{ ok: boolean; node: ReactNode } | null>(null);
  const change = (r: number, c: number) => {
    setRows(r);
    setCols(c);
    setVal("");
    setFb(null);
  };
  const check = () => {
    if (val === "") return;
    const ok = Number(val) === rows * cols;
    setFb({
      ok,
      node: ok ? (
        rows === 1 ? (
          <>
            Yes! 1 <A>row</A> of {cols}. <C>{cols}</C> {cols === 1 ? "square" : "squares"}.
          </>
        ) : (
          <>
            Yes! {plusRow(cols, rows)} = <C>{rows * cols}</C>.
          </>
        )
      ) : (
        <>
          Add the <A>rows</A>: {cols} in each <A>row</A>.
        </>
      ),
    });
    if (!ok) setVal("");
  };
  return (
    <div {...lookHereSpot("u2-try")} className="seas-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Cut the rectangle. Choose the <A>rows</A> and <B>columns</B>.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        {/* Round 2 (SHC2-09): at least 2 of each, so the rectangle is always cut. */}
        <Stepper label="Rows" value={rows} min={2} max={5} onChange={(r) => change(r, cols)} tone="a" />
        <Stepper label="Columns" value={cols} min={2} max={5} onChange={(c) => change(rows, c)} tone="b" />
      </div>
      <CutRect rows={rows} cols={cols} />
      <ReadAloud as="p" style={{ fontWeight: 700, margin: 0 }}>
        How many squares in all? Add the <A>rows</A>.
      </ReadAloud>
      <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
        <input
          ref={inputRef}
          className="answer qc"
          inputMode="numeric"
          {...numberPadProps(early, "inline")}
          autoComplete="off"
          aria-label="How many squares in all"
          value={val}
          maxLength={2}
          onChange={(e) => /^\d{0,2}$/.test(e.target.value) && setVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()}
        />
        {!early && (
          <button type="button" className="btn primary" disabled={val === ""} onClick={check}>
            Check
          </button>
        )}
      </div>
      {early && <InlineNumberPad inputRef={inputRef} />}
      {fb && (
        <ReadAloud as="p" className={`feedback ${fb.ok ? "good" : "bad"}`} style={{ margin: 0 }}>
          {fb.node}
        </ReadAloud>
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
      {(introActive || showCheck) && <RowsCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const ROWS_BUCKETS = ["cut", "addRows", "uneven", "reverse"] as const;
type Bucket = (typeof ROWS_BUCKETS)[number];

const runList = (c: number, r: number) => Array.from({ length: r }, (_, k) => c * (k + 1)).join(", ");
const edgeOf = (r: number, c: number) => (r <= 2 || c <= 2 ? r * c : 2 * c + 2 * (r - 2));

/** Wrong totals with a name: only the edge, one row, rows + columns. */
function totalWhy(r: number, c: number) {
  return (v: number): string | null => {
    if (r >= 3 && c >= 3 && v === edgeOf(r, c)) return "That is only the edge. The middle squares count too.";
    if (v === c && r > 1) return `That is one row. Add all ${r} rows.`;
    if (v === r + c && r + c !== r * c) return `Add the rows: ${plusRow(c, r)}.`;
    return null;
  };
}

/** The student cuts the rectangle (rows and columns steppers), then adds the rows. */
function CutWidget({ R, Cn, onDone, onWrong, onEdit }: { R: number; Cn: number; onDone: (i: string[]) => void; onWrong: (why: string) => void; onEdit: () => void }) {
  const [rows, setRows] = useState(1);
  const [cols, setCols] = useState(1);
  const [locked, setLocked] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div className="control-row" data-readaloud-part>
        <Stepper
          label="Rows"
          value={rows}
          min={1}
          max={5}
          tone="a"
          onChange={(v) => {
            if (locked) return;
            setRows(v);
            onEdit();
          }}
        />
        <Stepper
          label="Columns"
          value={cols}
          min={1}
          max={5}
          tone="b"
          onChange={(v) => {
            if (locked) return;
            setCols(v);
            onEdit();
          }}
        />
      </div>
      <CutRect rows={rows} cols={cols} s={36} />
      {!locked && (
        <div className="control-row">
          <button
            type="button"
            className="btn primary"
            onClick={() => {
              if (rows === R && cols === Cn) {
                setLocked(true);
                onDone([`${rows}x${cols}`]);
              } else if (rows === Cn && cols === R && R !== Cn) onWrong("Rows go across. Columns go up and down.");
              else if (rows !== R) onWrong(`Look at the rows. A row goes across. You need ${R}.`);
              else onWrong(`Look at the columns. A column goes up and down. You need ${Cn}.`);
            }}
          >
            Cut
          </button>
        </div>
      )}
    </div>
  );
}

function cutProblem(): Problem {
  const R = randInt(2, 4);
  const Cn = randInt(2, 5);
  const g = gridFrames(R, Cn);
  return {
    title: "Cut it",
    bucket: "cut",
    story: (
      <>
        Cut the rectangle into {R} <A>rows</A> and {Cn} <B>columns</B>.
      </>
    ),
    visual: (done: number, help?: VisualHelp) => {
      const i = help?.step ?? done;
      if (i === 0 && done === 0) return help?.showMe ? <GeoPlay frames={g.frames} from={g.at.ask} to={g.at.row} /> : null;
      if (help?.showMe && help.step === 1) return <GeoPlay frames={g.frames} from={g.at.row} to={g.at.add} />;
      if (done >= 2) return still(g.frames, g.at.add, "The rectangle");
      return still(g.frames, pointing(help, 1) ? g.at.hintAdd : g.at.row, "The rectangle");
    },
    steps: [
      customStep(
        {
          prompt: (
            <>
              Choose {R} <A>rows</A> and {Cn} <B>columns</B>. Then tap Cut.
            </>
          ),
          hint: "A row goes across. A column goes up and down.",
          showMe: `${R} rows across. ${Cn} columns up and down.`,
          showMeHoldMs: playMs(g.frames, g.at.ask, g.at.row),
          explain: `${R} rows and ${Cn} columns.`,
        },
        (onDone, onWrong, onEdit) => <CutWidget R={R} Cn={Cn} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
        `${R} rows, ${Cn} columns`
      ),
      {
        kind: "number",
        prompt: (
          <>
            Add the <A>rows</A>. How many squares in all?
          </>
        ),
        hint: `${Cn} in each row. Add one row at a time.`,
        showMe: `Add the rows: ${runList(Cn, R)}.`,
        showMeHoldMs: playMs(g.frames, g.at.row, g.at.add),
        explain: `${plusRow(Cn, R)} = ${R * Cn}.`,
        answer: R * Cn,
        tone: "c",
        diagnose: totalWhy(R, Cn),
      },
    ],
    wrapUp: (
      <>
        {R} <A>rows</A> of {Cn}: {plusRow(Cn, R)} = <C>{R * Cn}</C>.
      </>
    ),
  };
}

/**
 * One row (or, half the time, how many rows), then add the rows. Half the
 * draws are words first with no picture until help (as the Test asks); those
 * ask only the total, since the story gives the rows and the row size
 * (round 1, SHC1-08 / SHE1-18). Picture draws ask "How many rows?" half the
 * time (SHC1-13b, Test Q3).
 */
function addRowsProblem(): Problem {
  const R = randInt(2, 5);
  let Cn = randInt(R >= 3 ? 3 : 2, 5);
  const words = Math.random() < 0.5;
  const askRows = !words && Math.random() < 0.5;
  if (askRows && Cn === R) Cn = R === 5 ? 4 : R + 1;
  const g = gridFrames(R, Cn);
  const total = {
    kind: "number" as const,
    prompt: "How many squares in all?",
    hint: `Add the rows: ${Cn}, then ${2 * Cn}, …`,
    showMe: `Add the rows: ${runList(Cn, R)}.`,
    showMeHoldMs: playMs(g.frames, g.at.row, g.at.add),
    explain: `${plusRow(Cn, R)} = ${R * Cn}.`,
    answer: R * Cn,
    tone: "c" as const,
    diagnose: totalWhy(R, Cn),
  };
  const totalPlan = { frames: g.frames, plan: { ask: g.at.row, hint: R >= 3 && Cn >= 3 ? g.at.hintEdge : g.at.hintAdd, from: g.at.row, to: g.at.add }, label: "The rectangle" };
  if (words)
    return {
      title: "Add the rows",
      bucket: "addRows",
      story: (
        <>
          A rectangle has {R} <A>rows</A>. Each <A>row</A> has {Cn} squares.
        </>
      ),
      visual: geoSteps([{ ...totalPlan, plan: { ...totalPlan.plan, ask: g.at.ask }, wordFirst: true }]),
      steps: [{ ...total, prompt: "How many squares in all? Add the rows." }],
      wrapUp: (
        <>
          {plusRow(Cn, R)} = <C>{R * Cn}</C>.
        </>
      ),
    };
  return {
    title: "Add the rows",
    bucket: "addRows",
    story: <>A rectangle cut into same-size squares.</>,
    visual: geoSteps([
      askRows
        ? { frames: g.frames, plan: { ask: g.at.ask, hint: g.at.hintRows, from: g.at.rowsAsk, to: g.at.rowCount, done: g.at.ask }, label: "A rectangle cut into squares" }
        : { frames: g.frames, plan: { ask: g.at.ask, hint: g.at.hintRow, from: g.at.ask, to: g.at.row }, label: "A rectangle cut into squares" },
      totalPlan,
    ]),
    steps: [
      askRows
        ? {
            kind: "number",
            prompt: (
              <>
                How many <A>rows</A>?
              </>
            ),
            hint: "A row goes across. Count the rows.",
            showMe: `Count the rows: ${Array.from({ length: R }, (_, i) => i + 1).join(", ")}.`,
            showMeHoldMs: playMs(g.frames, g.at.rowsAsk, g.at.rowCount),
            explain: `${R} rows.`,
            answer: R,
            tone: "a",
            diagnose: (v) => (v === Cn ? "You counted the columns. A row goes across." : v === R * Cn ? "That is all the squares. Count the rows." : null),
          }
        : {
            kind: "number",
            prompt: (
              <>
                How many squares are in one <A>row</A>?
              </>
            ),
            hint: "A row goes across. Count the top row.",
            showMe: `The top row: ${Array.from({ length: Cn }, (_, i) => i + 1).join(", ")}.`,
            showMeHoldMs: playMs(g.frames, g.at.ask, g.at.row),
            explain: `${Cn} in each row.`,
            answer: Cn,
            tone: "a",
            diagnose: (v) => (v === R && R !== Cn ? "You counted the rows. Count the squares in one row." : v === R * Cn ? "That is all the squares. Count one row." : null),
          },
      total,
    ],
    wrapUp: (
      <>
        {plusRow(Cn, R)} = <C>{R * Cn}</C>.
      </>
    ),
  };
}

/** The last "Same size?" total, so the next one (and "Try one like it") has other numbers (round 1, SHC1-17). */
let lastUnevenTotal = 0;

/** Same-size squares or not (half Yes, half No), then how many same-size squares. */
function unevenProblem(): Problem {
  let R = randInt(2, 4);
  let Cn = randInt(3, 5);
  for (let t = 0; t < 20 && R * Cn === lastUnevenTotal; t++) {
    R = randInt(2, 4);
    Cn = randInt(3, 5);
  }
  lastUnevenTotal = R * Cn;
  const same = Math.random() < 0.5;
  const g = gridFrames(R, Cn, same ? {} : { uneven: unevenCols(Cn) });
  return {
    title: "Same size?",
    bucket: "uneven",
    // Round 1 (SHC1-03): no number in the story (step 2's answer was printed here).
    story: <>Look at the parts of this rectangle.</>,
    // Round 3 (SHC3-05): a Yes draw's solved picture is "It fits" (Show me can't be reached with 2 buttons).
    visual: geoSteps([
      { frames: g.frames, plan: same ? { ask: g.at.ask, from: g.at.sameAsk, to: g.at.fits, done: g.at.fits } : { ask: g.at.ask, from: g.at.ask, to: g.at.lay, done: g.at.lay }, label: "A rectangle cut into parts" },
      { frames: g.frames, plan: { ask: g.at.even, hint: g.at.hintAdd, from: same ? g.at.row : g.at.even, to: g.at.add }, label: "The rectangle" },
    ]),
    steps: [
      choice(
        {
          prompt: "Are the parts all the same size?",
          hint: "Lay one part on the next one. Look for a gap.",
          showMe: same ? "Lay one part on the next one. It fits." : "Lay one part on the next one. It does not fit.",
          showMeHoldMs: same ? playMs(g.frames, g.at.sameAsk, g.at.fits) : playMs(g.frames, g.at.ask, g.at.lay),
          explain: same ? "Yes. They are same-size squares." : "No. Some parts are bigger.",
        },
        same ? "Yes" : "No",
        [same ? "No" : "Yes"]
      ),
      {
        kind: "number",
        prompt: same ? (
          "How many squares in all?"
        ) : (
          <>
            Now the <B>column</B> lines move. How many same-size squares?
          </>
        ),
        hint: `Add the rows: ${Cn} in each row.`,
        showMe: `Add the rows: ${runList(Cn, R)}.`,
        showMeHoldMs: playMs(g.frames, same ? g.at.row : g.at.even, g.at.add),
        explain: `${plusRow(Cn, R)} = ${R * Cn}.`,
        answer: R * Cn,
        tone: "c",
        diagnose: totalWhy(R, Cn),
      },
    ],
    wrapUp: same ? (
      <>
        Same-size squares. {plusRow(Cn, R)} = <C>{R * Cn}</C>.
      </>
    ) : (
      <>
        Move the lines to make same-size squares. {plusRow(Cn, R)} = <C>{R * Cn}</C>.
      </>
    ),
  };
}

/** How many rows (from the total and the row size), then one more row. */
function reverseProblem(): Problem {
  const per = randInt(2, 5);
  // Round 1 (SHC1-12): the row size is never the answer.
  let R = randInt(2, 4);
  while (R === per) R = randInt(2, 4);
  const total = per * R;
  const h = howManyRowsFrames(total, per);
  const R2 = R + 1;
  const g = gridFrames(R2, per);
  return {
    title: "How many rows?",
    bucket: "reverse",
    story: (
      <>
        {total} squares. {per} in each <A>row</A>.
      </>
    ),
    visual: geoSteps([
      { frames: h.frames, plan: { ask: h.at.ask, hint: h.at.row1, from: h.at.ask, to: h.at.answer }, label: `${total} squares` },
      { frames: g.frames, plan: { ask: g.at.ask, hint: g.at.hintAdd, from: g.at.row, to: g.at.add }, label: `${R2} rows of ${per}` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>rows</A>?
          </>
        ),
        hint: `Make a row of ${per}. Then another, until you use all ${total}.`,
        showMe: `${runList(per, R)}. ${R} rows.`,
        showMeHoldMs: playMs(h.frames, h.at.ask, h.at.answer),
        explain: `${R} rows of ${per} make ${total}.`,
        answer: R,
        tone: "a",
        diagnose: (v) => (v === per ? `${per} squares are in each row. Make rows of ${per}.` : v === total ? `${total} is all the squares. Make rows of ${per}.` : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            Add one more <A>row</A> of {per}. How many squares now?
          </>
        ),
        hint: `${total} and ${per} more.`,
        showMe: `Add the rows: ${runList(per, R2)}.`,
        showMeHoldMs: playMs(g.frames, g.at.row, g.at.add),
        explain: `${total} + ${per} = ${total + per}.`,
        answer: R2 * per,
        tone: "c",
        diagnose: (v) => (v === total ? `That is before the new row. Add ${per} more.` : null),
      },
    ],
    wrapUp: (
      <>
        {R} <A>rows</A> of {per} make {total}. One more <A>row</A>: <C>{R2 * per}</C>.
      </>
    ),
  };
}

export function rowsProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...ROWS_BUCKETS]);
  if (bucket === "cut") return cutProblem();
  if (bucket === "uneven") return unevenProblem();
  if (bucket === "reverse") return reverseProblem();
  return addRowsProblem();
}

function Preview() {
  const f = useMemo(() => rowsColumnsFrames(), []);
  return still(f.frames, f.at.total, "3 rows of 4 squares");
}

export const partitioningRectangles: Unit = {
  id: "partitioningRectangles",
  title: "Rows and Columns of Squares",
  goal: "Cut a rectangle into rows and columns of same-size squares. Add the rows to find how many.",
  standard: "2.G.2",
  keyIdea: (
    <>
      <p>
        A <A>row</A> goes across. A <B>column</B> goes up and down. The squares must be the same size.
      </p>
      <p>
        Add the <A>rows</A>, one at a time. 3 rows of 4: 4 + 4 + 4 = <C>12</C>.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Cut it", make: () => cutProblem(), buckets: ["cut"] },
    { label: "Add the rows", make: () => addRowsProblem(), buckets: ["addRows"] },
    { label: "Same size?", make: () => unevenProblem(), buckets: ["uneven"] },
    { label: "How many rows?", make: () => reverseProblem(), buckets: ["reverse"] },
  ],
  requiredBuckets: [...ROWS_BUCKETS],
  test: partitioningRectanglesTest,
};
