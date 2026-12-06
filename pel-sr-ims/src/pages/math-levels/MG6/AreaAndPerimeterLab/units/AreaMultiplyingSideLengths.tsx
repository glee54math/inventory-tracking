import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { GeoShow, geoPic, geoSteps, playMs, still } from "../../../shared/anim/GeoCheck";
import { Stepper } from "../../../shared/engine/controls";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, C, O, BLUE, BLUE_SOFT, INK, ORANGE, PAPER, VIOLET, playOnMiss, runList, skipOk } from "../diagrams/apKit";
import { addSidesTrapFrames, missingSideFrames, moreColFrames, sidesFrames, tiledFrames } from "../diagrams/scenes2";
import { areaMultiplyingSideLengthsTest } from "./AreaMultiplyingSideLengthsTest";

// ============================================================================
// WATCH (approved mockup, Unit 2): Rows of squares · Find a missing side
// (pair), then the tab A rug: square feet. Skip count first, then × (Mr. Lee
// 2026-12-05, rule page Q2: "Students introduced to learn through skip
// counting without multiplication"): skip count the rows (7, 14, 21; each row
// lights up as it is counted), then name it once: "3 rows of 7. We write
// 3 × 7." A missing side: skip count until you reach the area (no ÷). Sizes
// keep skip counting easy (apKit `skipOk`: rows of 6–9 only up to 3 rows).
// Watch answers 21, 6 (24 ÷ 4 found by skip counting), 24; Check answers
// 5, 4, 20, 3, 28, 16 (round 1, C1-06: the missing-side Watch no longer ends on 3).
// ============================================================================

const LOOK = {
  top: { target: "u2-top", label: "Watch: Rows of squares, the top side", say: "Look here. The top side tells how many squares fit in a row." },
  side: { target: "u2-side", label: "Watch: Rows of squares, the side", say: "Look here. The side tells how many rows." },
  add: { target: "u2-add", label: "Watch: Rows of squares, skip count the rows", say: "Look here. Skip count the rows, one row at a time." },
  write: { target: "u2-write", label: "Watch: Rows of squares, we write ×", say: "Look here. 3 rows of 7. We write 3 times 7." },
  missing: { target: "u2-missing", label: "Watch: Find a missing side", say: "Look here. Skip count until you reach the area." },
  rug: { target: "u2-rug", label: "Watch: A rug, square feet", say: "Look here. Each square is 1 square foot." },
};

function Watch() {
  const ex = useMemo(() => ({ sd: sidesFrames(3, 7), ms: missingSideFrames(24, 4), rg: sidesFrames(4, 6, { unit: "feet", rug: true, teachLW: true, ask: "A rug is 6 feet long and 4 feet wide. How much floor does it cover?" }) }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Rows of squares and A missing side"
      examples={[
        {
          id: "rows",
          label: "Rows of squares",
          frames: ex.sd.frames.slice(0, ex.sd.at.area + 1),
          spot: LOOK.top.target,
          lookFrom: ex.sd.at.topRow,
          moreSpots: [
            { spot: LOOK.side.target, lookFrom: ex.sd.at.rows },
            { spot: LOOK.add.target, lookFrom: ex.sd.at.add },
            { spot: LOOK.write.target, lookFrom: ex.sd.at.write },
          ],
        },
        { id: "missing", label: "Find a missing side", frames: ex.ms.frames, spot: LOOK.missing.target, lookFrom: ex.ms.at.row1 },
        { id: "rug", label: "A rug: square feet", frames: ex.rg.frames.slice(0, ex.rg.at.area + 1), spot: LOOK.rug.target, lookFrom: ex.rg.at.one },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 2)
// ============================================================================

function SidesCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => sidesFrames(4, 5, { ask: "How many squares fit in one row?" }), []);
  const q2 = useMemo(() => missingSideFrames(15, 5), []);
  const q3 = useMemo(() => addSidesTrapFrames(4, 7), []);
  const q3s = useMemo(() => sidesFrames(4, 7), []);
  const q4 = useMemo(() => sidesFrames(2, 8, { unit: "feet", rug: true, ask: "A rug is 8 feet long and 2 feet wide." }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                How many squares fit in one <A>row</A>?
              </>
            }
            answer={5}
            tone="b"
            picture={geoPic(q1.frames, { ask: q1.at.ask, hint: q1.at.hintTop, from: q1.at.ask, to: q1.at.topRow }, "A rectangle 5 units long and 4 units wide")}
            nudge="Look at the top side."
            why={{ 4: "4 is the side. Look at the top.", 20: "That is all of them. Just one row." }}
            showText="The top side is 5. So 5 squares fit in each row."
            praise={
              <>
                Yes! <O>5</O> squares in each <A>row</A>.
              </>
            }
            look={LOOK.top}
            then={[
              {
                prompt: (
                  <>
                    How many <A>rows</A>?
                  </>
                ),
                answer: 4,
                tone: "a",
                picture: geoPic(q1.frames, { ask: q1.at.topRow, hint: q1.at.hintSide, from: q1.at.topRow, to: q1.at.rows }, "The rectangle"),
                nudge: "Look at the side.",
                why: { 5: "5 is the top. Look at the side." },
                showText: "The side is 4. So there are 4 rows.",
                praise: (
                  <>
                    Yes! <A>4</A> rows.
                  </>
                ),
                look: LOOK.side,
              },
              {
                prompt: (
                  <>
                    Skip count the <A>rows</A> by 5s: 5, 10, 15, ☐.
                  </>
                ),
                answer: 20,
                tone: "c",
                picture: geoPic(q1.frames, { ask: q1.at.rows, from: q1.at.add, to: q1.at.area }, "The rectangle"),
                nudge: "One more row: 5 more.",
                why: { 9: "9 is 4 + 5, the sides. Skip count the rows.", 15: "That is 3 rows. Count the 4th row.", 25: "That is 5 rows. There are 4 rows." },
                showText: "5, 10, 15, 20. 4 rows of 5. We write 4 × 5 = 20.",
                praise: (
                  <>
                    Yes! <A>4</A> rows of <O>5</O> is <C>20</C>. We write 4 × 5 = <C>20</C>.
                  </>
                ),
                look: LOOK.add,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="The area is 15 square units. The top is 5. How long is the side?"
            answer={3}
            tone="a"
            picture={geoPic(q2.frames, { ask: q2.at.ask, hint: q2.at.row1, from: q2.at.ask, to: q2.at.answer }, "A rectangle: area 15, top 5, side unknown")}
            nudge="Skip count by 5s until you reach 15."
            why={{ 10: "10 is 15 − 5. Skip count by 5s until you reach 15.", 5: "5 is the top. How many rows of 5 make 15?", 15: "15 is the area. How many rows of 5 make 15?" }}
            showText="5, 10, 15. That is 3 rows. The side is 3."
            praise={
              <>
                Yes! <A>3</A> rows of 5 make 15. The side is <A>3</A>.
              </>
            }
            look={LOOK.missing}
            then={[
              {
                prompt: "Which number sentence matches?",
                answer: "m",
                options: [
                  { id: "m", label: "3 × 5 = 15" },
                  { id: "p", label: "15 + 5 = 20" },
                  { id: "s", label: "3 + 5 = 8" },
                ],
                picture: geoPic(q2.frames, { ask: q2.at.answer, from: q2.at.answer, to: q2.at.write }, "The rectangle, 3 rows of 5"),
                nudge: "3 rows of 5.",
                why: { p: "The area is 15, not 20.", s: "3 + 5 adds the sides. It is 3 rows of 5." },
                showText: "3 rows of 5. 3 × 5 = 15.",
                praise: "Yes! 3 × 5 = 15.",
                look: LOOK.write,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="This rectangle is 7 units long and 4 units wide. How do we find the area?"
            picture={still(q3s.frames, q3s.at.ask, "A rectangle 7 units long and 4 units wide")}
            showPicture={<GeoShow frames={q3.frames} from={q3.at.ask} to={q3.at.fill} />}
            options={[
              { id: "sides", label: "Add the sides: 4 + 7" },
              { id: "rows", label: "Skip count the rows by 7s" },
            ]}
            answer="rows"
            why={{ sides: "Squares must cover the whole inside." }}
            showText="4 + 7 = 11 squares. They leave gaps. Skip count the rows by 7s to cover it."
            praise={
              <>
                Yes! Skip count the <A>rows</A>.
              </>
            }
            look={LOOK.add}
            then={[
              {
                prompt: (
                  <>
                    Skip count the <A>rows</A> by 7s: 7, 14, 21, ☐.
                  </>
                ),
                answer: 28,
                tone: "c",
                picture: geoPic(q3.frames, { ask: q3.at.ask, from: q3.at.trap, to: q3.at.fill, done: q3.at.fill }, "The rectangle"),
                nudge: "One more row: 7 more.",
                why: { 11: "11 is 4 + 7, the sides. Skip count the rows.", 21: "That is 3 rows. Count the 4th row.", 35: "That is 5 rows. There are 4 rows." },
                showText: "7, 14, 21, 28. 4 rows of 7. We write 4 × 7 = 28.",
                praise: (
                  <>
                    Yes! <C>28</C> square units. We write 4 × 7 = 28.
                  </>
                ),
                look: LOOK.add,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="A rug is 8 feet long and 2 feet wide. How much space does it cover?"
            answer={16}
            tone="c"
            picture={geoPic(q4.frames, { ask: q4.at.ask, hint: q4.at.one, from: q4.at.one, to: q4.at.add }, "A rug 8 feet long and 2 feet wide")}
            nudge="Each square is 1 foot on each side. Skip count the rows by 8s."
            why={{ 10: "10 is 8 + 2, the sides. Skip count the rows.", 8: "That is one row. There are 2 rows." }}
            showText="8, 16. 2 rows of 8. We write 2 × 8 = 16."
            praise={
              <>
                Yes! 8, 16. We write 2 × 8 = <C>16</C>.
              </>
            }
            look={LOOK.rug}
            then={[
              {
                prompt: "How much floor does the rug cover? Pick the right words.",
                answer: "sq",
                options: [
                  { id: "ft", label: "16 feet" },
                  { id: "sq", label: "16 square feet" },
                ],
                picture: geoPic(q4.frames, { ask: q4.at.add, from: q4.at.add, to: q4.at.area }, "The rug"),
                nudge: "Area counts squares.",
                why: { ft: "Feet tell a length. Area counts squares: square feet." },
                showText: "Each square is 1 square foot. The rug covers 16 square feet.",
                praise: "Yes! 16 square feet. Area counts squares.",
                look: LOOK.rug,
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
// NOW YOU TRY (decision 9): set the sides, then skip count the rows (rule
// page Q2); × is named after a right answer. Starts at 2 rows of 6 (12), not
// a Check answer. Each row's count shows beside it once the area is right.
// ============================================================================

function NowTry() {
  const [R, setR] = useState(2);
  const [Cn, setC] = useState(6);
  const [val, setVal] = useState("");
  const [fb, setFb] = useState<{ ok: boolean; node: ReactNode } | null>(null);
  const s = 28;
  const W = Cn * s + 110;
  const H = R * s + 50;
  const change = (r: number, c: number) => {
    setR(r);
    setC(c);
    setVal("");
    setFb(null);
  };
  const check = () => {
    if (val === "") return;
    const ok = Number(val) === R * Cn;
    setFb({
      ok,
      node: ok ? (
        <>
          Yes! {runList(Cn, R)}. <A>{R}</A> rows of <O>{Cn}</O>. We write {R} × {Cn} = <C>{R * Cn}</C>.
        </>
      ) : (
        <>
          Skip count the <A>rows</A> by <O>{Cn}</O>s: {runList(Cn, Math.min(2, R - 1))}, …
        </>
      ),
    });
    if (!ok) setVal("");
  };
  return (
    <div {...lookHereSpot("u2-try")} className="aap-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Choose the <A>rows</A> and the squares in a <O>row</O>.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper label="Rows" value={R} min={2} max={6} onChange={(v) => change(v, Cn)} tone="a" />
        <Stepper label="In a row" value={Cn} min={2} max={10} onChange={(v) => change(R, v)} tone="b" />
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${R} rows of ${Cn} squares`} style={{ width: "100%", maxWidth: 380, display: "block" }}>
        <text x={40 + (Cn * s) / 2} y={22} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: ORANGE }}>
          {Cn}
        </text>
        <text x={26} y={34 + (R * s) / 2 + 6} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: BLUE }}>
          {R}
        </text>
        <rect x={40} y={34} width={Cn * s} height={R * s} style={{ fill: PAPER }} />
        {Array.from({ length: R }, (_, r) =>
          Array.from({ length: Cn }, (_, c) => <rect key={`${r}_${c}`} x={40 + c * s} y={34 + r * s} width={s} height={s} style={{ fill: BLUE_SOFT, stroke: BLUE, strokeWidth: 1.5 }} />)
        )}
        {Cn > 5 && <line x1={40 + 5 * s} x2={40 + 5 * s} y1={34} y2={34 + R * s} style={{ stroke: "var(--aap-five, #1e3a8a)", strokeWidth: 3.5 }} />}
        <rect x={40} y={34} width={Cn * s} height={R * s} style={{ fill: "none", stroke: INK, strokeWidth: 3 }} />
        {fb?.ok &&
          Array.from({ length: R }, (_, r) => (
            <text key={`n${r}`} x={40 + Cn * s + 30} y={34 + r * s + s / 2 + 7} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: VIOLET }}>
              {Cn * (r + 1)}
            </text>
          ))}
      </svg>
      <ReadAloud as="p" style={{ fontWeight: 700, margin: 0 }}>
        <A>{R}</A> rows of <O>{Cn}</O>. Skip count the rows by {Cn}s. What is the <C>area</C>?
      </ReadAloud>
      <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
        <input
          className="answer qc"
          inputMode="numeric"
          autoComplete="off"
          aria-label="The area"
          value={val}
          maxLength={2}
          onChange={(e) => /^\d{0,2}$/.test(e.target.value) && setVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()}
        />
        <button type="button" className="btn primary" disabled={val === ""} onClick={check}>
          Check
        </button>
      </div>
      {fb && (
        <ReadAloud as="p" className={`feedback ${fb.ok ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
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
      {(introActive || showCheck) && <SidesCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE: the sides tell the rows (sides), a missing side (missing), a
// story with units and "feet or square feet" (story), the × sentence that
// matches (write). "Adding the sides" is named wherever it can happen.
// ============================================================================

export const SIDES_BUCKETS = ["sides", "missing", "story", "write"] as const;
type Bucket = (typeof SIDES_BUCKETS)[number];

/** The named wrong areas: the two sides added, one row. */
function areaWhy(R: number, Cn: number) {
  return (v: number): string | null => {
    if (v === R + Cn && R + Cn !== R * Cn) return "That adds the sides. Squares cover the inside. Skip count the rows.";
    if (v === Cn && R > 1) return `That is one row. There are ${R} rows.`;
    if (v === R * Cn - Cn && R > 1) return `That is ${R - 1} rows. Count one more row.`;
    return null;
  };
}

/**
 * R rows of Cn; the top (long, across) is longer than the side (wide): Cn > R
 * (round 1, E1-03). Skip counting stays easy (rule page Q2, `skipOk`), so 5 or
 * 6 rows come only as rows of 10, and 4 rows as rows of 5 or 10.
 */
const size = (ok: (R: number, Cn: number) => boolean = () => true): [number, number] => {
  for (;;) {
    const R = randInt(2, 6);
    const Cn = randInt(R + 1, 10);
    if (skipOk(R, Cn) && ok(R, Cn)) return [R, Cn];
  }
};
/** The counts before the last one ("5, 10, …"), so a hint never shows the answer. */
const lead = (per: number, R: number) => `${runList(per, Math.max(1, Math.min(2, R - 1)))}, …`;

function sidesProblem(): Problem {
  const wordsFirst = Math.random() < 0.5;
  // The words draw also asks "1 unit longer": that new row length is skip counted too.
  const [R, Cn] = size((r, c) => !wordsFirst || (c < 10 && skipOk(r, c + 1)));
  const f = sidesFrames(R, Cn);
  if (wordsFirst) {
    // Words first: no picture until help (the Test asks this with no picture).
    // Round 1 (C1-10): "1 unit longer" has its own picture (as help) and a Show me.
    const m = moreColFrames(R, Cn);
    return {
      title: "Side lengths",
      bucket: "sides",
      story: (
        <>
          A rectangle is <O>{Cn} units</O> long and <A>{R} units</A> wide.
        </>
      ),
      visual: geoSteps([
        { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.topRow, from: f.at.topRow, to: f.at.area }, label: "The rectangle", wordFirst: true },
        { frames: m.frames, plan: { ask: m.at.ask, hint: m.at.old, from: m.at.old, to: m.at.area }, label: "The rectangle, 1 unit longer", wordFirst: true },
      ]),
      steps: [
        {
          kind: "number",
          prompt: (
            <>
              What is its <C>area</C>?
            </>
          ),
          hint: `${Cn} squares fit in each row. There are ${R} rows. Skip count by ${Cn}s.`,
          showMe: `${R} rows of ${Cn}. Skip count by ${Cn}s: ${runList(Cn, R)}.`,
          showMeHoldMs: playMs(f.frames, f.at.topRow, f.at.area),
          explain: `${runList(Cn, R)}. We write ${R} × ${Cn} = ${R * Cn} square units.`,
          answer: R * Cn,
          tone: "c",
          suffix: "square units",
          diagnose: areaWhy(R, Cn),
        },
        {
          kind: "number",
          prompt: (
            <>
              Now it is 1 unit longer: {Cn + 1} units. What is the <C>area</C> now?
            </>
          ),
          hint: `Each of the ${R} rows gets 1 more square.`,
          showMe: `${R} rows of ${Cn + 1}. Skip count by ${Cn + 1}s: ${runList(Cn + 1, R)}. That is ${R * Cn} + ${R}.`,
          showMeHoldMs: playMs(m.frames, m.at.old, m.at.area),
          explain: `${R} × ${Cn + 1} = ${R * (Cn + 1)}. That is ${R} more.`,
          answer: R * (Cn + 1),
          tone: "c",
          suffix: "square units",
          diagnose: (v) => (v === R * Cn + 1 ? `Each row gets 1 more. There are ${R} rows.` : null),
        },
      ],
      wrapUp: (
        <>
          {R} × {Cn} = <C>{R * Cn}</C>. {R} × {Cn + 1} = <C>{R * (Cn + 1)}</C>.
        </>
      ),
    };
  }
  return {
    title: "Side lengths",
    bucket: "sides",
    story: <>The sides of this rectangle are marked.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.hintTop, from: f.at.ask, to: f.at.topRow }, label: "A rectangle with its sides marked" },
      { frames: f.frames, plan: { ask: f.at.topRow, hint: f.at.hintSide, from: f.at.topRow, to: f.at.rows }, label: "The rectangle" },
      { frames: f.frames, plan: { ask: f.at.rows, from: f.at.add, to: f.at.area }, label: "The rectangle" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many squares fit in each <A>row</A>?
          </>
        ),
        hint: "Look at the top side.",
        showMe: `The top side is ${Cn}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.topRow),
        explain: `${Cn} in each row.`,
        answer: Cn,
        tone: "b",
        diagnose: (v) => (v === R ? "That is the side. Look at the top." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            How many <A>rows</A>?
          </>
        ),
        hint: "Look at the side.",
        showMe: `The side is ${R}. ${R} rows.`,
        showMeHoldMs: playMs(f.frames, f.at.topRow, f.at.rows),
        explain: `${R} rows.`,
        answer: R,
        tone: "a",
        diagnose: (v) => (v === Cn ? "That is the top. Look at the side." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            Skip count the <A>rows</A> by {Cn}s. What is the <C>area</C>?
          </>
        ),
        hint: `Skip count by ${Cn}s, one row at a time: ${lead(Cn, R)}`,
        showMe: `Skip count by ${Cn}s: ${runList(Cn, R)}.`,
        showMeHoldMs: playMs(f.frames, f.at.add, f.at.area),
        explain: `${runList(Cn, R)}. ${R} rows of ${Cn}. We write ${R} × ${Cn} = ${R * Cn} square units.`,
        answer: R * Cn,
        tone: "c",
        suffix: "square units",
        diagnose: areaWhy(R, Cn),
      },
    ],
    wrapUp: (
      <>
        <A>{R}</A> rows of <O>{Cn}</O>: {R} × {Cn} = <C>{R * Cn}</C> square units.
      </>
    ),
  };
}

/** The sentence choices for R rows of Cn: the right one, the sides added, and wrong numbers. */
function sentenceChoices(R: number, Cn: number, area: number): { right: string; wrong: string[] } {
  const right = `${R} × ${Cn} = ${area}`;
  // Round 1 (C1-28): both wrong ones use the picture's numbers too: the sides added; one row too many.
  const wrong = [`${R} + ${Cn} = ${R + Cn}`, `${R + 1} × ${Cn} = ${area}`];
  return { right, wrong };
}

function missingProblem(): Problem {
  let R = 0;
  let Cn = 0;
  do {
    R = randInt(2, 6);
    Cn = randInt(3, R >= 5 ? 7 : 9);
    if (Cn === R) Cn += 1;
  } while (!skipOk(R, Cn));
  const area = R * Cn;
  const f = missingSideFrames(area, Cn);
  const words = Math.random() < 0.5;
  const { right, wrong } = sentenceChoices(R, Cn, area);
  return {
    title: "A missing side",
    bucket: "missing",
    story: words ? (
      <>
        A rectangle has an <C>area</C> of {area} square units. Its top side is <O>{Cn} units</O>.
      </>
    ) : (
      <>The area and the top side are marked.</>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.row1, from: f.at.ask, to: f.at.answer }, label: "A rectangle with a missing side", wordFirst: words },
      { frames: f.frames, plan: { ask: f.at.answer, from: f.at.answer, to: f.at.write }, label: "The rectangle" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: "How long is the other side?",
        hint: `Skip count by ${Cn}s until you reach ${area}.`,
        showMe: `${runList(Cn, R)}. That is ${R} rows.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.answer),
        explain: `${R} rows of ${Cn} make ${area}. The side is ${R}.`,
        answer: R,
        tone: "a",
        suffix: "units",
        diagnose: (v) => (v === Cn ? `${Cn} is the top. How many rows of ${Cn} make ${area}?` : v === area - Cn ? `That takes away one row. How many rows of ${Cn} make ${area}?` : v === area ? `${area} is the area. Count the rows.` : null),
      },
      choice(
        {
          prompt: "Which number sentence matches?",
          hint: `${R} rows of ${Cn}.`,
          showMe: `${R} rows of ${Cn}. ${right}.`,
          showMeHoldMs: playMs(f.frames, f.at.answer, f.at.write),
          explain: `${right}.`,
        },
        right,
        wrong
      ),
    ],
    wrapUp: (
      <>
        <A>{R}</A> × <O>{Cn}</O> = <C>{area}</C>. The side is {R} units.
      </>
    ),
  };
}

const STORIES = [
  { thing: "A rug", unit: "feet" },
  { thing: "A garden", unit: "meters" },
  { thing: "A poster", unit: "feet" },
  { thing: "A play mat", unit: "meters" },
  { thing: "A sticker sheet", unit: "centimeters" },
];

/**
 * A story with units, then "N feet" or "N square feet" (round 1):
 *   - C1-08 / M2: no prompt, show-it or finished step says the unit with the
 *     answer before the unit pick ("How much space does it cover?").
 *   - E1-08: the length pick no longer copies "7 feet" from the story: the
 *     story gives the area and one side; the student finds the other side.
 *   - C1-09 / M4: half the draws are words only (picture only as help), as the
 *     Test asks them.
 */
function storyProblem(): Problem {
  const [R, Cn] = size();
  const st = pick(STORIES);
  const one = st.unit === "feet" ? "foot" : st.unit.replace(/s$/, "");
  const askSide = Math.random() < 0.5;
  const words = Math.random() < 0.5;
  const area = R * Cn;
  const pickStep = (prompt: string, right: string, wrong: string, hint: string, explain: string) => {
    const opts = [`${R} ${st.unit}`, `${R} square ${st.unit}`].includes(right) ? [`${R} ${st.unit}`, `${R} square ${st.unit}`] : [`${area} ${st.unit}`, `${area} square ${st.unit}`];
    return { ...choice({ prompt, hint, explain }, right, [wrong]), choices: opts, correct: opts.indexOf(right) };
  };
  if (askSide) {
    const f = missingSideFrames(area, Cn, { unit: st.unit, bare: true });
    return {
      title: "Square units",
      bucket: "story",
      story: (
        <>
          {st.thing} covers <C>{area}</C> square {st.unit}. One side is <O>
            {Cn} {st.unit}
          </O>
          .
        </>
      ),
      visual: playOnMiss(
        geoSteps([
          { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.row1, from: f.at.ask, to: f.at.answer }, label: `${st.thing}: area ${area}, one side ${Cn}, the other side unknown`, wordFirst: words },
          { frames: f.frames, plan: { ask: f.at.answer, from: f.at.answer, to: f.at.len }, label: st.thing, wordFirst: words },
        ]),
        1,
        f.frames,
        f.at.answer,
        f.at.len
      ),
      steps: [
        {
          kind: "number",
          prompt: "How long is the other side?",
          hint: `Skip count by ${Cn}s until you reach ${area}.`,
          showMe: `${runList(Cn, R)}. That is ${R} rows.`,
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.answer),
          explain: `${R} rows of ${Cn} make ${area}. The other side is ${R}.`,
          answer: R,
          tone: "a",
          diagnose: (v) => (v === Cn ? `${Cn} is the side you know. How many rows of ${Cn} make ${area}?` : v === area ? `${area} is the area. How many rows of ${Cn} make ${area}?` : null),
        },
        pickStep("How long is the other side? Pick the right words.", `${R} ${st.unit}`, `${R} square ${st.unit}`, "A side is a length.", `${R} ${st.unit}. A side is a length.`),
      ],
      wrapUp: (
        <>
          The other side is {R} {st.unit}. {R} × {Cn} = <C>{area}</C>.
        </>
      ),
    };
  }
  const f = sidesFrames(R, Cn, { unit: st.unit, rug: st.thing === "A rug", ask: `${st.thing} is ${Cn} ${st.unit} long and ${R} ${st.unit} wide.` });
  return {
    title: "Square units",
    bucket: "story",
    story: (
      <>
        {st.thing} is <O>
          {Cn} {st.unit}
        </O>{" "}
        long and <A>
          {R} {st.unit}
        </A>{" "}
        wide.
      </>
    ),
    visual: playOnMiss(
      geoSteps([
        { frames: f.frames, plan: { ask: f.at.ask, hint: f.at.one, from: f.at.one, to: f.at.add }, label: `${st.thing}, ${Cn} ${st.unit} long and ${R} ${st.unit} wide`, wordFirst: words },
        { frames: f.frames, plan: { ask: f.at.add, from: f.at.add, to: f.at.area }, label: st.thing, wordFirst: words },
      ]),
      1,
      f.frames,
      f.at.add,
      f.at.area
    ),
    steps: [
      {
        kind: "number",
        prompt: "How much space does it cover?",
        hint: `Each square is 1 ${one} on each side. Skip count the rows by ${Cn}s.`,
        showMe: `${R} rows of ${Cn}: ${runList(Cn, R)}.`,
        showMeHoldMs: playMs(f.frames, f.at.one, f.at.add),
        explain: `${runList(Cn, R)}. We write ${R} × ${Cn} = ${area}.`,
        answer: area,
        tone: "c",
        diagnose: areaWhy(R, Cn),
      },
      pickStep("How much space does it cover? Pick the right words.", `${area} square ${st.unit}`, `${area} ${st.unit}`, "Area counts squares.", `${area} square ${st.unit}. Area counts squares.`),
    ],
    wrapUp: (
      <>
        A side is {Cn} {st.unit} long. The area is <C>{area}</C> square {st.unit}.
      </>
    ),
  };
}

function writeProblem(): Problem {
  // Rule page Q2: skip count first, then write it with ×. Easy skip counts (skipOk).
  let R = 0;
  let Cn = 0;
  do {
    R = randInt(2, 5);
    Cn = randInt(3, 8);
    if (Cn === R) Cn += 1;
  } while (!skipOk(R, Cn));
  const area = R * Cn;
  const t = tiledFrames(R, Cn);
  const f = sidesFrames(R, Cn);
  const right = `${R} × ${Cn}`;
  // Wrong: the sides added; the right numbers in the wrong job; one row too many.
  const wrong = shuffle([`${R} + ${Cn}`, `${Cn} × ${Cn}`, Cn === R + 1 ? `${R} × ${Cn + 1}` : `${R + 1} × ${Cn}`]);
  return {
    title: "Write it with ×",
    bucket: "write",
    story: <>Squares cover this rectangle.</>,
    visual: geoSteps([
      { frames: t.frames, plan: { ask: t.at.ask, from: t.at.ask, to: t.at.ask }, label: "A rectangle covered by squares" },
      { frames: f.frames, plan: { ask: f.at.rows, from: f.at.add, to: f.at.add }, label: "The rectangle" },
      { frames: f.frames, plan: { ask: f.at.add, hint: f.at.add, from: f.at.add, to: f.at.write, done: f.at.area }, label: "The rectangle" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>rows</A>?
          </>
        ),
        hint: "A row goes across. Count the rows.",
        explain: `${R} rows of ${Cn}.`,
        answer: R,
        tone: "a",
        diagnose: (v) => (v === Cn ? "That is the squares in a row. Count the rows." : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            Skip count the <A>rows</A> by {Cn}s. What is the <C>area</C>?
          </>
        ),
        hint: `Skip count by ${Cn}s, one row at a time: ${lead(Cn, R)}`,
        showMe: `Skip count by ${Cn}s: ${runList(Cn, R)}.`,
        showMeHoldMs: playMs(f.frames, f.at.add, f.at.add),
        explain: `${runList(Cn, R)}. The area is ${area} square units.`,
        answer: area,
        tone: "c",
        suffix: "square units",
        diagnose: areaWhy(R, Cn),
      },
      choice(
        {
          prompt: (
            <>
              <A>{R}</A> rows of {Cn}. How do we write it with ×?
            </>
          ),
          hint: `${R} rows of ${Cn}. Rows first.`,
          showMe: `${R} rows of ${Cn}. We write ${right}.`,
          showMeHoldMs: playMs(f.frames, f.at.add, f.at.write),
          explain: `${R} rows of ${Cn}: ${right} = ${area}.`,
        },
        right,
        wrong
      ),
    ],
    wrapUp: (
      <>
        {runList(Cn, R)}. {right} = <C>{area}</C> square units.
      </>
    ),
  };
}

export function sidesProblemOf(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...SIDES_BUCKETS]);
  if (bucket === "missing") return missingProblem();
  if (bucket === "story") return storyProblem();
  if (bucket === "write") return writeProblem();
  return sidesProblem();
}

function Preview() {
  const f = useMemo(() => sidesFrames(3, 7), []);
  return still(f.frames, f.at.area, "3 rows of 7 squares");
}

export const areaMultiplyingSideLengths: Unit = {
  id: "areaMultiplyingSideLengths",
  title: "Area = Rows × Squares in a Row",
  goal: "Use the side lengths to find the area. Find a missing side.",
  standard: "3.MD.7a, 3.MD.7b",
  keyIdea: (
    <>
      <p>
        The top side tells how many squares fit in a <A>row</A>. The other side tells how many <A>rows</A>.
      </p>
      <p>
        Skip count the <A>rows</A>, one row at a time. Count by the squares in a row. Then write it with ×. Rows go first: <A>rows</A> × squares in a <A>row</A>. Area is in square units.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  reintroEverySolved: 20,
  problems: [
    { label: "Side lengths", make: () => sidesProblem(), buckets: ["sides"] },
    { label: "A missing side", make: () => missingProblem(), buckets: ["missing"] },
    { label: "Square units", make: () => storyProblem(), buckets: ["story"] },
    { label: "Write it with ×", make: () => writeProblem(), buckets: ["write"] },
  ],
  requiredBuckets: [...SIDES_BUCKETS],
  test: areaMultiplyingSideLengthsTest,
};
