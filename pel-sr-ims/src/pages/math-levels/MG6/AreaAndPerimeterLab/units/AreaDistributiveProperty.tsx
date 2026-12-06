import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { GeoPlay, GeoShow, geoPic, geoSteps, playMs, still } from "../../../shared/anim/GeoCheck";
import { pick, randInt } from "../../../shared/lib/math";
import { choice, pointing, type CustomStep, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, C, G, O, Pk, BLUE, GREEN, GREEN_SOFT, INK, ORANGE, PAPER, PINK, PINK_SOFT, GRIDLINE, playOnMiss, runList, skipOk } from "../diagrams/apKit";
import { RectCutPick } from "../diagrams/CutPick";
import { splitFrames, twoCutsFrames } from "../diagrams/scenes3";
import { lFrames } from "../diagrams/scenes4";
import { sidesFrames } from "../diagrams/scenes2";
import { areaDistributivePropertyTest } from "./AreaDistributivePropertyTest";

// ============================================================================
// WATCH (approved mockup, Unit 3): Break the 7 apart · Another cut (pair),
// then the tab Two rectangles joined. Decision 3: the title says "Split a
// Rectangle to Find Area"; the word "distributive" never shows. Each part
// keeps all the rows; the parts add up to the whole. A cut after 5 makes the
// adding easy. Watch answers 30 + 12 = 42, 18 + 24 = 42, 10 + 12 = 22; Check
// answers 15, 9, 24, 4, 12, 30, 30, Yes, 30, No, 6, 21 (round 1, C1-12: Q2 is
// 4 rows of 8 so no top equals the 4 rows asked; 2026-12-05 rule page Q4: Q3's
// Yes / No gets a typed follow-up, the whole skip counted by 6s; Q4's Yes / No
// already goes on to typed steps).
// ============================================================================

const LOOK = {
  cut: { target: "u3-cut", label: "Watch: Break the 7 apart, the cut", say: "Look here. Cut the rectangle into two parts." },
  keep: { target: "u3-keep", label: "Watch: Break the 7 apart, both parts keep the rows", say: "Look here. Both parts keep all the rows." },
  add: { target: "u3-add", label: "Watch: Break the 7 apart, add the parts", say: "Look here. Add the parts to find the whole area." },
  other: { target: "u3-other", label: "Watch: Another cut", say: "Look here. Add the two parts for each cut." },
  joined: { target: "u3-joined", label: "Watch: Two rectangles joined", say: "Look here. Find each rectangle, then add." },
};

function Watch() {
  const ex = useMemo(
    () => ({
      five: splitFrames(6, 7, 5, { hard: true }),
      three: splitFrames(6, 7, 3),
      joined: lFrames({ gw: 2, gh: 5, pw: 4, ph: 3 }, { ask: "Two rectangles make this shape. Find the area." }),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Break the 7 apart and Another cut"
      examples={[
        {
          id: "five",
          label: "Break the 7 apart",
          frames: ex.five.frames.slice(0, ex.five.at.whole + 1),
          spot: LOOK.cut.target,
          lookFrom: ex.five.at.cut,
          moreSpots: [
            { spot: LOOK.keep.target, lookFrom: ex.five.at.keep },
            { spot: LOOK.add.target, lookFrom: ex.five.at.sum },
          ],
        },
        { id: "three", label: "Another cut", frames: ex.three.frames.slice(0, ex.three.at.whole + 1), spot: LOOK.other.target, lookFrom: ex.three.at.cut },
        { id: "joined", label: "Two rectangles joined", frames: ex.joined.frames.slice(0, ex.joined.at.sum + 1), spot: LOOK.joined.target, lookFrom: ex.joined.at.green },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 3). Decision 11: the old
// "explain why" items are picture questions now.
// ============================================================================

const YES_NO = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

function SplitCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => splitFrames(3, 8, 5), []);
  const q2 = useMemo(() => splitFrames(4, 8, 5, { pinkUnknown: true }), []);
  const q3 = useMemo(() => twoCutsFrames(5, 6, 5, 3), []);
  const q3w = useMemo(() => sidesFrames(5, 6), []);
  const q4 = useMemo(() => splitFrames(3, 7, 5, { drawn: "short" }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                3 rows of 8, cut after 5. What is the area of the <G>green part</G>?
              </>
            }
            answer={15}
            tone="c"
            picture={geoPic(q1.frames, { ask: q1.at.cut, hint: q1.at.hintKeep, from: q1.at.keep, to: q1.at.green }, "3 rows of 8, cut after 5")}
            nudge="The green part is 3 rows of 5."
            why={{ 5: "That is one row. There are 3 rows.", 8: "5 + 3 adds the sides. Skip count by 5s." }}
            showText="Green: 3 rows of 5. Skip count by 5s: 5, 10, 15."
            praise={
              <>
                Yes! <G>3 rows of 5 = 15</G>.
              </>
            }
            look={LOOK.keep}
            then={[
              {
                prompt: (
                  <>
                    What is the area of the <Pk>pink part</Pk>?
                  </>
                ),
                answer: 9,
                tone: "c",
                picture: geoPic(q1.frames, { ask: q1.at.greenDone, hint: q1.at.hintKeep, from: q1.at.green, to: q1.at.pink }, "The rectangle, cut"),
                nudge: "The pink part keeps all 3 rows. 3 rows of 3.",
                why: { 3: "That is one row. Pink keeps all 3 rows.", 6: "That is 2 rows. Pink has 3 rows." },
                showText: "Pink: 3 rows of 3. Skip count by 3s: 3, 6, 9.",
                praise: (
                  <>
                    Yes! <Pk>3 rows of 3 = 9</Pk>.
                  </>
                ),
                look: LOOK.keep,
              },
              {
                prompt: (
                  <>
                    <G>15</G> + <Pk>9</Pk> = ☐. What is the whole <C>area</C>?
                  </>
                ),
                answer: 24,
                tone: "c",
                picture: geoPic(q1.frames, { ask: q1.at.pink, from: q1.at.pink, to: q1.at.sum }, "The rectangle, cut"),
                nudge: "Add the parts: 15 + 9.",
                why: { 23: "Count on from 15: 9 more.", 14: "Add 9, not take away." },
                showText: "15 + 9 = 24. 3 × 8 = 24.",
                praise: (
                  <>
                    Yes! <G>15</G> + <Pk>9</Pk> = <C>24</C> square units.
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
            prompt={
              <>
                How many <A>rows</A> does the <Pk>pink part</Pk> have?
              </>
            }
            answer={4}
            tone="a"
            picture={geoPic(q2.frames, { ask: q2.at.cut, hint: q2.at.hintKeep, from: q2.at.cut, to: q2.at.keep }, "4 rows of 8, cut after 5. The pink side is a question mark")}
            nudge="Both parts keep all the rows. Look at the left side."
            why={{ 8: "8 is the top. Look at the side.", 3: "3 is the pink top. Look at the side.", 5: "5 is the green top. Look at the side." }}
            showText="The left side is 4. Both parts keep all 4 rows."
            praise={
              <>
                Yes! The <Pk>pink part</Pk> has all <A>4</A> rows.
              </>
            }
            look={LOOK.keep}
            then={[
              {
                prompt: (
                  <>
                    <Pk>4 rows of 3</Pk>. What is the area of the <Pk>pink part</Pk>?
                  </>
                ),
                answer: 12,
                tone: "c",
                picture: geoPic(q2.frames, { ask: q2.at.keep, from: q2.at.green, to: q2.at.pink }, "The rectangle, cut"),
                nudge: "Skip count by 3s: 3, 6, …",
                why: { 6: "3 + 3 is 2 rows. Pink has 4 rows.", 9: "That is 3 rows. Count one more row.", 7: "4 + 3 adds the sides. Skip count the rows." },
                showText: "3, 6, 9, 12.",
                praise: (
                  <>
                    Yes! <Pk>4 rows of 3 = 12</Pk>.
                  </>
                ),
                look: LOOK.keep,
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
                Cut 1: <G>25</G> + <Pk>5</Pk> = ☐.
              </>
            }
            answer={30}
            tone="c"
            picture={geoPic(q3.frames, { ask: q3.at.ask, from: q3.at.ask, to: q3.at.one }, "5 rows of 6, cut two ways")}
            nudge="Add the parts: 25 + 5."
            why={{ 20: "Add 5, not take away." }}
            showText="25 + 5 = 30."
            praise={
              <>
                Yes! Cut 1 makes <C>30</C>.
              </>
            }
            look={LOOK.other}
            then={[
              {
                prompt: (
                  <>
                    Cut 2: <G>15</G> + <Pk>15</Pk> = ☐.
                  </>
                ),
                answer: 30,
                tone: "c",
                picture: geoPic(q3.frames, { ask: q3.at.one, from: q3.at.one, to: q3.at.two }, "5 rows of 6, cut two ways"),
                nudge: "Add the parts: 15 + 15.",
                why: { 25: "Count on from 15: 15 more." },
                showText: "15 + 15 = 30.",
                praise: (
                  <>
                    Yes! Cut 2 makes <C>30</C> too.
                  </>
                ),
                look: LOOK.other,
              },
              {
                prompt: "Do the two cuts make the same area?",
                answer: "yes",
                options: YES_NO,
                picture: geoPic(q3.frames, { ask: q3.at.two, from: q3.at.two, to: q3.at.same }, "5 rows of 6, cut two ways"),
                nudge: "Look at both totals.",
                why: { no: "Both totals are 30. Every square is still there." },
                showText: "Both make 30. The parts always add up to the whole.",
                praise: "Yes! The same area. The cut does not change it.",
                look: LOOK.other,
              },
              {
                // Rule page Q4 (2026-12-05, MG6+): every Yes / No gets a follow-up, typed.
                prompt: (
                  <>
                    The whole rectangle is <A>5</A> rows of <O>6</O>. Skip count by 6s: 6, 12, 18, 24, ☐.
                  </>
                ),
                answer: 30,
                tone: "c",
                picture: geoPic(q3w.frames, { ask: q3w.at.rows, hint: q3w.at.rows, from: q3w.at.add, to: q3w.at.add }, "The whole rectangle, 5 rows of 6"),
                nudge: "One more row: 6 more.",
                why: { 24: "That is 4 rows. Count the 5th row.", 11: "5 + 6 adds the sides. Skip count the rows.", 36: "That is 6 rows. There are 5 rows." },
                showText: "6, 12, 18, 24, 30. The whole is 30. Both cuts make 30.",
                praise: (
                  <>
                    Yes! <A>5</A> rows of <O>6</O> is <C>30</C>. Both cuts make the whole <C>area</C>.
                  </>
                ),
                look: LOOK.other,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={
              <>
                Leo cut 3 rows of 7 after 5. Is his <Pk>pink part</Pk> right?
              </>
            }
            picture={still(q4.frames, q4.at.ask, "Leo's cut: a rectangle cut after 5 into a green part and a pink part")}
            showPicture={<GeoShow frames={q4.frames} from={q4.at.ask} to={q4.at.leoFix} />}
            options={YES_NO}
            answer="no"
            why={{ yes: "Count the pink rows. The rectangle has 3 rows." }}
            showText="The pink part needs all 3 rows too."
            praise={
              <>
                Right! The <Pk>pink part</Pk> needs all <A>3</A> rows.
              </>
            }
            look={LOOK.keep}
            then={[
              {
                prompt: (
                  <>
                    Fix it. <Pk>3 rows of 2</Pk> = ☐.
                  </>
                ),
                answer: 6,
                tone: "c",
                picture: geoPic(q4.frames, { ask: q4.at.leoFix, from: q4.at.green, to: q4.at.pink }, "Leo's cut, fixed"),
                nudge: "Skip count by 2s: 2, 4, …",
                why: { 4: "That is 2 rows. Pink has 3 rows.", 5: "3 + 2 adds the sides. Skip count by 2s." },
                showText: "2, 4, 6.",
                praise: (
                  <>
                    Yes! <Pk>3 rows of 2 = 6</Pk>.
                  </>
                ),
                look: LOOK.keep,
              },
              {
                prompt: (
                  <>
                    <G>15</G> + <Pk>6</Pk> = ☐. What is the whole <C>area</C>?
                  </>
                ),
                answer: 21,
                tone: "c",
                picture: geoPic(q4.frames, { ask: q4.at.pink, from: q4.at.pink, to: q4.at.whole }, "Leo's cut, fixed"),
                nudge: "Add the parts: 15 + 6.",
                why: { 19: "That uses Leo's short pink part. Pink is 6.", 20: "Count on from 15: 6 more." },
                showText: "15 + 6 = 21. 3 × 7 = 21.",
                praise: (
                  <>
                    Yes! <C>21</C> square units.
                  </>
                ),
                look: LOOK.add,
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
// NOW YOU TRY (decision 9): tap a dashed line to cut 4 rows of 7, then find
// the green part, the pink part and the whole. Not a Check shape.
// ============================================================================

const TRY_R = 4;
const TRY_C = 7;

function NowTry() {
  const [cut, setCut] = useState(0);
  const [stage, setStage] = useState(0);
  const [val, setVal] = useState("");
  const [fb, setFb] = useState<{ ok: boolean; node: ReactNode } | null>(null);
  const s = 32;
  const x0 = 40;
  const y0 = 36;
  const gA = TRY_R * cut;
  const pA = TRY_R * (TRY_C - cut);
  const answers = [gA, pA, gA + pA];
  const pickCut = (c: number) => {
    setCut(c);
    setStage(0);
    setVal("");
    setFb(null);
  };
  const check = () => {
    if (val === "") return;
    const ok = Number(val) === answers[stage];
    if (ok) {
      const node =
        stage === 0 ? (
          <>
            Yes! <G>Green</G>: {TRY_R} rows of {cut} = <G>{gA}</G>.
          </>
        ) : stage === 1 ? (
          <>
            Yes! <Pk>Pink</Pk>: {TRY_R} rows of {TRY_C - cut} = <Pk>{pA}</Pk>.
          </>
        ) : (
          <>
            Yes! <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{gA + pA}</C>. Try another cut. It makes {gA + pA} too.
          </>
        );
      setFb({ ok: true, node });
      setStage(stage + 1);
    } else {
      const w = stage === 0 ? cut : TRY_C - cut;
      setFb({
        ok: false,
        node:
          stage < 2 ? (
            <>
              It keeps all <A>{TRY_R}</A> rows. Skip count by {w}s: {runList(w, 2)}, …
            </>
          ) : (
            <>
              Add the parts: <G>{gA}</G> + <Pk>{pA}</Pk>.
            </>
          ),
      });
    }
    setVal("");
  };
  const ask = [
    <>
      What is the area of the <G>green part</G>?
    </>,
    <>
      What is the area of the <Pk>pink part</Pk>?
    </>,
    <>
      What is the whole <C>area</C>?
    </>,
  ];
  return (
    <div {...lookHereSpot("u3-try")} className="aap-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Tap a dashed line to cut the rectangle.
      </ReadAloud>
      <svg viewBox={`0 0 ${x0 + TRY_C * s + 30} ${y0 + TRY_R * s + 20}`} role="img" aria-label={cut ? `4 rows of 7, cut after ${cut}` : "4 rows of 7, not cut yet"} style={{ width: "100%", maxWidth: 380, display: "block" }}>
        <text x={x0 + (TRY_C * s) / 2} y={22} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: ORANGE }}>
          {cut ? "" : TRY_C}
        </text>
        {cut > 0 && (
          <>
            <text x={x0 + (cut * s) / 2} y={22} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: GREEN }}>
              {cut}
            </text>
            <text x={x0 + cut * s + ((TRY_C - cut) * s) / 2} y={22} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: PINK }}>
              {TRY_C - cut}
            </text>
          </>
        )}
        <text x={22} y={y0 + (TRY_R * s) / 2 + 6} textAnchor="middle" style={{ fontSize: 17, fontWeight: 800, fill: BLUE }}>
          {TRY_R}
        </text>
        {Array.from({ length: TRY_R }, (_, r) =>
          Array.from({ length: TRY_C }, (_, c) => (
            <rect
              key={`${r}_${c}`}
              x={x0 + c * s}
              y={y0 + r * s}
              width={s}
              height={s}
              style={{ fill: !cut ? PAPER : c < cut ? GREEN_SOFT : PINK_SOFT, stroke: !cut ? GRIDLINE : c < cut ? GREEN : PINK, strokeWidth: 1.5 }}
            />
          ))
        )}
        <rect x={x0} y={y0} width={TRY_C * s} height={TRY_R * s} style={{ fill: "none", stroke: INK, strokeWidth: 3 }} />
        {Array.from({ length: TRY_C - 1 }, (_, i) => {
          const c = i + 1;
          const x = x0 + c * s;
          return (
            <g key={c} role="button" tabIndex={0} aria-label={`Cut after ${c}`} style={{ cursor: "pointer" }} onClick={() => pickCut(c)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pickCut(c)}>
              <rect x={x - 12} y={y0 - 10} width={24} height={TRY_R * s + 20} style={{ fill: "transparent" }} />
              <line x1={x} x2={x} y1={y0 - 8} y2={y0 + TRY_R * s + 8} style={{ stroke: INK, strokeWidth: c === cut ? 5 : 2.5, strokeDasharray: c === cut ? undefined : "6 5", opacity: c === cut ? 1 : 0.6 }} />
            </g>
          );
        })}
      </svg>
      {cut > 0 && stage < 3 && (
        <>
          <ReadAloud as="p" style={{ fontWeight: 700, margin: 0 }}>
            {ask[stage]}
          </ReadAloud>
          <div className="control-row" style={{ alignItems: "center", gap: 8 }}>
            <input
              className="answer qc"
              inputMode="numeric"
              autoComplete="off"
              aria-label="Your answer"
              value={val}
              maxLength={2}
              onChange={(e) => /^\d{0,2}$/.test(e.target.value) && setVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && check()}
            />
            <button type="button" className="btn primary" disabled={val === ""} onClick={check}>
              Check
            </button>
          </div>
        </>
      )}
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
      {(introActive || showCheck) && <SplitCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE: cut after 5 (split5), choose the cut (chooseCut, round 1 C1-14),
// the pink part's rows (rowsTall), is the cut right? (checkSplit, Yes / No
// half each), two cuts (twoCuts, typed). Sizes: up to 6 rows, 6 to 9 in a row
// (decision 1). Round 1 (C1-12/13, M3): a cut after 5 uses 7 to 9 in a row (a
// part 1 wide would make "R rows of 1" = the printed R), and no printed side
// equals the asked answer.
// ============================================================================

export const SPLIT_BUCKETS = ["split5", "chooseCut", "rowsTall", "checkSplit", "twoCuts"] as const;
type Bucket = (typeof SPLIT_BUCKETS)[number];

/** A part's area: named mistakes (one row, the sides added, one row short). */
function partWhy(R: number, w: number) {
  return (v: number): string | null => {
    if (v === w && R > 1) return `That is one row. The part keeps all ${R} rows.`;
    if (v === R + w && R + w !== R * w) return "That adds the sides. Skip count the rows.";
    if (v === R * w - w && R > 1) return `That is ${R - 1} rows. The part keeps all ${R} rows.`;
    return null;
  };
}

function split5Problem(): Problem {
  const R = randInt(2, 6);
  const Cn = randInt(7, 9);
  const cut = 5;
  const pw = Cn - cut;
  const f = splitFrames(R, Cn, cut);
  const words = Math.random() < 0.5;
  const gA = R * cut;
  const pA = R * pw;
  // Round 1 (C1-31): the picture draws also pick the number sentence that adds the parts (the Test's matchQuestion).
  const sentence = !words;
  const steps: Step[] = [
    {
      kind: "number",
      prompt: (
        <>
          <G>Green</G>: {R} rows of 5. What is the area of the <G>green part</G>?
        </>
      ),
      // Never print the answer: 2 rows of 5 would show "5, 10" (= 10).
      hint: `Skip count by 5s: ${R > 2 ? "5, 10, …" : "5, …"}`,
      showMe: `${runList(5, R)}.`,
      showMeHoldMs: playMs(f.frames, f.at.keep, f.at.green),
      explain: `${R} rows of 5 = ${gA}.`,
      answer: gA,
      tone: "c",
      diagnose: partWhy(R, 5),
    },
    {
      kind: "number",
      prompt: (
        <>
          What is the area of the <Pk>pink part</Pk>?
        </>
      ),
      hint: `The pink part keeps all ${R} rows. ${R} rows of ${pw}.`,
      showMe: `${R} rows of ${pw}: ${runList(pw, R)}.`,
      showMeHoldMs: playMs(f.frames, f.at.green, f.at.pink),
      explain: `${R} rows of ${pw} = ${pA}.`,
      answer: pA,
      tone: "c",
      diagnose: partWhy(R, pw),
    },
  ];
  if (sentence)
    steps.push(
      choice(
        {
          prompt: "Which number sentence adds the two parts?",
          hint: `Use the area of each part: ${gA} and ${pA}.`,
          showMe: `Green is ${gA}. Pink is ${pA}. ${gA} + ${pA}.`,
          explain: `${gA} + ${pA} adds the green part and the pink part.`,
        },
        `${gA} + ${pA}`,
        [`${gA} + ${pw}`, `5 + ${pw}`]
      )
    );
  steps.push({
    kind: "number",
    prompt: (
      <>
        <G>{gA}</G> + <Pk>{pA}</Pk> = ☐. What is the whole <C>area</C>?
      </>
    ),
    hint: "Add the two parts.",
    showMe: `${gA} + ${pA} = ${gA + pA}.`,
    showMeHoldMs: playMs(f.frames, f.at.pink, f.at.whole),
    explain: `${gA} + ${pA} = ${R * Cn}. ${R} × ${Cn} = ${R * Cn}.`,
    answer: R * Cn,
    tone: "c",
    suffix: "square units",
    diagnose: (v) => (v === gA ? "That is only the green part. Add the pink part." : v === pA ? "That is only the pink part. Add the green part." : null),
  });
  const pics = [
    { frames: f.frames, plan: { ask: f.at.cut, hint: f.at.hintKeep, from: f.at.keep, to: f.at.green }, label: `${R} rows of ${Cn}, cut after 5`, wordFirst: words },
    { frames: f.frames, plan: { ask: f.at.greenDone, hint: f.at.hintKeep, from: f.at.green, to: f.at.pink }, label: "The rectangle, cut" },
    ...(sentence ? [{ frames: f.frames, plan: { ask: f.at.pink, from: f.at.pink, to: f.at.pink }, label: "The rectangle, cut" }] : []),
    { frames: f.frames, plan: { ask: f.at.pink, from: f.at.pink, to: f.at.whole }, label: "The rectangle, cut" },
  ];
  return {
    title: "Cut after 5",
    bucket: "split5",
    story: words ? (
      <>
        A rectangle is <A>{R} rows</A> of <O>{Cn}</O>. Break the {Cn} into <G>5</G> and <Pk>{pw}</Pk>.
      </>
    ) : (
      <>
        <A>{R}</A> rows of <O>{Cn}</O>, cut after 5.
      </>
    ),
    visual: geoSteps(pics),
    steps,
    wrapUp: (
      <>
        <A>{R}</A> × <O>{Cn}</O> = <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{R * Cn}</C> square units.
      </>
    ),
  };
}

/**
 * Round 1 (C1-14 / M5, the plan's "choose where to cut"): the student taps a
 * dashed line; then both parts and the whole, from the student's own cut.
 * Round 2 (C2-08 + E2-33, lead call): ANY cut is right (the unit teaches that
 * every cut makes the same area). A cut that is not after 5 (or after Cn − 5)
 * gets one more line after the ✓: "That works. Next time, try rows of 5. They
 * are easy to add." (E3-45). Round 3 (C3-01): R is 2–6, so 6×7, 6×8 and 6×9
 * join the sizes and the cut-after-5 green answer stays at 30% or less.
 * The lines start after 2 (no part 1 wide: "R rows of 1" would be the printed
 * R), and R × Cn is drawn so that no cut makes an area equal to a printed
 * number. The steps for each cut are built when it is picked (MG2 Unit 7's way).
 * C2-01: once step 1 is past without a tap (Show me), the cut after 5 is used.
 * C2-03: before the tap the picture box shows the plain rectangle (the hint:
 * the top ringed and rows of 5 lit), never an empty box.
 */
const CUT_MIN = 2;
const cutClash = (R: number, Cn: number) => {
  for (let c = CUT_MIN; c <= Cn - CUT_MIN; c++) if ([R * c, R * (Cn - c)].some((a) => [R, Cn, c, Cn - c].includes(a))) return true;
  return false;
};

function chooseCutProblem(): Problem {
  let R = 0;
  let Cn = 0;
  do {
    R = randInt(2, 6);
    Cn = randInt(7, 9);
  } while (cutClash(R, Cn));
  const other = Cn - 5;
  const f5 = splitFrames(R, Cn, 5);
  const frames = new Map<number, ReturnType<typeof splitFrames>>([[5, f5]]);
  const fOf = (c: number) => {
    if (!frames.has(c)) frames.set(c, splitFrames(R, Cn, c));
    return frames.get(c)!;
  };
  let cut = 0;
  const cur = () => cut || 5;
  const easy = (c: number) => c === 5 || c === other;
  const pickStep: CustomStep = {
    kind: "custom",
    prompt: (
      <>
        Where do you cut? Tap a dashed line. Make the adding easy.
      </>
    ),
    hint: "Cut so one part has rows of 5.",
    showMe: `${Cn} is 5 and ${other}. Cut after 5.`,
    showMeHoldMs: playMs(f5.frames, f5.at.ask, f5.at.cut),
    get explain() {
      return cut && !easy(cut) ? "That works. Next time, try rows of 5. They are easy to add." : "Rows of 5 are easy to add.";
    },
    get resultText() {
      return `Cut after ${cur()}`;
    },
    render: (onDone) => (
      <RectCutPick
        R={R}
        Cn={Cn}
        min={CUT_MIN}
        onPick={(c) => {
          cut = c;
          onDone([String(c)]);
        }}
      />
    ),
  };
  const plan = (c: number): Step[] => {
    const gw = c;
    const pw = Cn - c;
    const f = fOf(c);
    const gA = R * gw;
    const pA = R * pw;
    return [
      pickStep,
      {
        kind: "number",
        prompt: (
          <>
            What is the area of the <G>green part</G>?
          </>
        ),
        hint: `The green part keeps all ${R} rows. ${R} rows of ${gw}.`,
        showMe: `${R} rows of ${gw}: ${runList(gw, R)}.`,
        showMeHoldMs: playMs(f.frames, f.at.keep, f.at.green),
        explain: `${R} rows of ${gw} = ${gA}.`,
        answer: gA,
        tone: "c",
        diagnose: partWhy(R, gw),
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the area of the <Pk>pink part</Pk>?
          </>
        ),
        hint: `The pink part keeps all ${R} rows. ${R} rows of ${pw}.`,
        showMe: `${R} rows of ${pw}: ${runList(pw, R)}.`,
        showMeHoldMs: playMs(f.frames, f.at.green, f.at.pink),
        explain: `${R} rows of ${pw} = ${pA}.`,
        answer: pA,
        tone: "c",
        diagnose: partWhy(R, pw),
      },
      {
        kind: "number",
        prompt: (
          <>
            <G>{gA}</G> + <Pk>{pA}</Pk> = ☐. What is the whole <C>area</C>?
          </>
        ),
        hint: "Add the two parts.",
        showMe: `${gA} + ${pA} = ${gA + pA}.`,
        showMeHoldMs: playMs(f.frames, f.at.pink, f.at.whole),
        explain: `${gA} + ${pA} = ${R * Cn}. ${R} × ${Cn} = ${R * Cn}.`,
        answer: R * Cn,
        tone: "c",
        suffix: "square units",
        diagnose: (v) => (v === gA ? "That is only the green part. Add the pink part." : v === pA ? "That is only the pink part. Add the green part." : null),
      },
    ];
  };
  const plans = new Map<number, Step[]>();
  const planOf = (c: number) => {
    if (!plans.has(c)) plans.set(c, plan(c));
    return plans.get(c)!;
  };
  const vis = new Map<number, (done: number, help?: VisualHelp) => ReactNode>();
  const visOf = (c: number) => {
    if (!vis.has(c)) {
      const f = fOf(c);
      vis.set(
        c,
        geoSteps([
          { frames: f.frames, plan: { ask: f.at.cut, from: f.at.ask, to: f.at.cut }, label: `${R} rows of ${Cn}, cut after ${c}` },
          { frames: f.frames, plan: { ask: f.at.cut, hint: f.at.hintKeep, from: f.at.keep, to: f.at.green }, label: `${R} rows of ${Cn}, cut after ${c}` },
          { frames: f.frames, plan: { ask: f.at.greenDone, hint: f.at.hintKeep, from: f.at.green, to: f.at.pink }, label: "The rectangle, cut" },
          { frames: f.frames, plan: { ask: f.at.pink, from: f.at.pink, to: f.at.whole }, label: "The rectangle, cut" },
        ])
      );
    }
    return vis.get(c)!;
  };
  return {
    title: "Choose the cut",
    bucket: "chooseCut",
    story: (
      <>
        A rectangle is <A>{R}</A> rows of <O>{Cn}</O>. Cut it into two parts.
      </>
    ),
    get steps() {
      return planOf(cur());
    },
    visual: (done: number, help?: VisualHelp) => {
      // C2-01: past step 1 with no tap (Show me), the steps and the picture use the cut after 5.
      const c = cut || (done >= 1 ? 5 : 0);
      if (!c) {
        // Step 1: the tap picture is the step itself. Above it: the plain rectangle (C2-03), or Show me's cut after 5.
        if (help?.showMe && help.step === 0) return <GeoPlay key="s0" frames={f5.frames} from={f5.at.ask} to={f5.at.cut} />;
        return still(f5.frames, pointing(help, 0) ? f5.at.hintFive : f5.at.plain, `${R} rows of ${Cn}, not cut yet`);
      }
      return visOf(c)(done, help);
    },
    get wrapUp() {
      const c = cur();
      return (
        <>
          <A>{R}</A> × <O>{Cn}</O> = <G>{R * c}</G> + <Pk>{R * (Cn - c)}</Pk> = <C>{R * Cn}</C> square units. A cut after {c === 5 ? other : 5} works too.
        </>
      );
    },
  };
}

function rowsTallProblem(): Problem {
  // Round 1 (C1-13): no top (green, pink or whole) equals the rows asked; no pink part 1 wide.
  let R = 0;
  let Cn = 0;
  let cut = 0;
  do {
    R = randInt(3, 6);
    Cn = randInt(6, 9);
    cut = Math.random() < 0.6 ? 5 : randInt(2, Cn - 2);
  } while (cut === R || Cn - cut === R || Cn === R || Cn - cut < 2 || R * (Cn - cut) === cut || R * (Cn - cut) === Cn || !skipOk(R, Cn - cut));
  const pw = Cn - cut;
  const f = splitFrames(R, Cn, cut, { pinkUnknown: true });
  const pA = R * pw;
  return {
    title: "How many rows?",
    bucket: "rowsTall",
    story: (
      <>
        We cut this rectangle after {cut}. The <Pk>pink part</Pk>'s side has a question mark.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.cut, hint: f.at.hintKeep, from: f.at.cut, to: f.at.keep }, label: `${R} rows of ${Cn}, cut after ${cut}. The pink side is a question mark` },
      { frames: f.frames, plan: { ask: f.at.keep, from: f.at.green, to: f.at.pink }, label: "The rectangle, cut" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>rows</A> does the <Pk>pink part</Pk> have?
          </>
        ),
        hint: "Both parts keep all the rows. Look at the left side.",
        showMe: `The left side is ${R}. Both parts have ${R} rows.`,
        showMeHoldMs: playMs(f.frames, f.at.cut, f.at.keep),
        explain: `${R} rows. A cut does not change the rows.`,
        answer: R,
        tone: "a",
        diagnose: (v) => (v === R ? null : v === Cn ? `${Cn} is the top. Look at the side.` : v === pw ? `${pw} is the pink top. Look at the side.` : v === cut ? `${cut} is the green top. Look at the side.` : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the area of the <Pk>pink part</Pk>?
          </>
        ),
        hint: `${R} rows of ${pw}. Skip count by ${pw}s.`,
        showMe: `${R} rows of ${pw}: ${runList(pw, R)}.`,
        showMeHoldMs: playMs(f.frames, f.at.green, f.at.pink),
        explain: `${R} rows of ${pw} = ${pA}.`,
        answer: pA,
        tone: "c",
        diagnose: partWhy(R, pw),
      },
    ],
    wrapUp: (
      <>
        The <Pk>pink part</Pk> keeps all <A>{R}</A> rows: <Pk>{R} rows of {pw} = {pA}</Pk>.
      </>
    ),
  };
}

function checkSplitProblem(): Problem {
  const R = randInt(3, 6);
  const Cn = randInt(7, 9);
  const cut = 5;
  const pw = Cn - cut;
  const right = Math.random() < 0.5;
  const name = pick(["Leo", "Ana", "Sam", "Mia"]);
  // Round 1 (E1-09): the drawn name is the caption's name.
  const f = splitFrames(R, Cn, cut, { drawn: right ? "right" : "short", name });
  const gA = R * cut;
  const pA = R * pw;
  return {
    title: "Is the cut right?",
    bucket: "checkSplit",
    story: (
      <>
        {name} cut {R} rows of {Cn} after 5.
      </>
    ),
    // Round 1 (C1-15 / M7, the two-button rule): a wrong tap keeps the question and plays the show-it.
    visual: playOnMiss(
      geoSteps([
        // C1-30: the label never says how many rows the pink part has.
        { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.leoFix }, label: `${name}'s cut: a rectangle cut after 5 into a green part and a pink part` },
        { frames: f.frames, plan: { ask: f.at.leoFix, from: f.at.green, to: f.at.whole }, label: "The cut, both parts with all the rows" },
      ]),
      0,
      f.frames,
      f.at.ask,
      f.at.leoFix
    ),
    steps: [
      choice(
        {
          prompt: (
            <>
              Is the <Pk>pink part</Pk> right? Does it have all {R} rows?
            </>
          ),
          hint: `Count the pink rows. The rectangle has ${R} rows.`,
          showMe: right ? `The pink part has all ${R} rows.` : `The pink part has only ${R - 1} rows. It needs ${R}.`,
          showMeHoldMs: playMs(f.frames, f.at.ask, f.at.leoFix),
          explain: right ? `Yes. All ${R} rows.` : `No. It needs all ${R} rows.`,
        },
        right ? "Yes" : "No",
        [right ? "No" : "Yes"]
      ),
      {
        kind: "number",
        prompt: (
          <>
            With all {R} rows, what is the whole <C>area</C>?
          </>
        ),
        hint: `Green: ${R} rows of 5. Pink: ${R} rows of ${pw}. Add the parts.`,
        showMe: `${gA} + ${pA} = ${R * Cn}.`,
        showMeHoldMs: playMs(f.frames, f.at.green, f.at.whole),
        explain: `${gA} + ${pA} = ${R * Cn}.`,
        answer: R * Cn,
        tone: "c",
        suffix: "square units",
        diagnose: (v) => (v === gA + pA - pw ? `That uses the short pink part. Pink has ${R} rows.` : v === gA ? "That is only the green part. Add the pink part." : null),
      },
    ],
    wrapUp: (
      <>
        <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{R * Cn}</C> square units.
      </>
    ),
  };
}

function twoCutsProblem(): Problem {
  const R = randInt(2, 5);
  const Cn = randInt(7, 9);
  const cutA = 5;
  // Cut 2 is not after 5, not its mirror (after Cn − 5), and not in the middle (its parts differ).
  const cuts = Array.from({ length: Cn - 3 }, (_, i) => i + 2).filter((c) => c !== cutA && c !== Cn - cutA && 2 * c !== Cn);
  let cutB = pick(cuts);
  // Round 1 (M3): the pink part's area is never a number in the story (R or Cn).
  // Rule page Q2: the pink part is easy to skip count (skipOk).
  const bad = (c: number) => [R, Cn].includes(R * (Cn - c)) || !skipOk(R, Cn - c);
  for (let i = 0; i < 50 && bad(cutB); i++) cutB = pick(cuts);
  if (bad(cutB)) return twoCutsProblem();
  const f = twoCutsFrames(R, Cn, cutA, cutB);
  const area = R * Cn;
  const pB = R * (Cn - cutB);
  return {
    title: "Two cuts",
    bucket: "twoCuts",
    story: (
      <>
        Here is one rectangle, {R} rows of {Cn}. We cut it two ways.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.ask, from: f.at.ask, to: f.at.one }, label: `${R} rows of ${Cn}, cut two ways` },
      { frames: f.frames, plan: { ask: f.at.one, from: f.at.one, to: f.at.two }, label: `${R} rows of ${Cn}, cut two ways` },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            Cut 1: <G>{R * cutA}</G> + <Pk>{R * (Cn - cutA)}</Pk> = ☐. What is the <C>area</C>?
          </>
        ),
        hint: "Add the two parts.",
        showMe: `${R * cutA} + ${R * (Cn - cutA)} = ${area}.`,
        showMeHoldMs: playMs(f.frames, f.at.ask, f.at.one),
        explain: `${R * cutA} + ${R * (Cn - cutA)} = ${area}.`,
        answer: area,
        tone: "c",
        suffix: "square units",
      },
      {
        kind: "number",
        prompt: (
          <>
            Cut 2: <G>{R * cutB}</G> + <Pk>☐</Pk> = {area}. What is the area of the <Pk>pink part</Pk>?
          </>
        ),
        hint: `The pink part is ${R} rows of ${Cn - cutB}.`,
        showMe: `${R} rows of ${Cn - cutB}: ${runList(Cn - cutB, R)}.`,
        showMeHoldMs: playMs(f.frames, f.at.one, f.at.two),
        explain: `${R} rows of ${Cn - cutB} = ${pB}. ${R * cutB} + ${pB} = ${area}.`,
        answer: pB,
        tone: "c",
        diagnose: (v) => (v === area ? "That is the whole. Find only the pink part." : partWhy(R, Cn - cutB)(v)),
      },
    ],
    wrapUp: (
      <>
        Both cuts make <C>{area}</C>. The parts always add up to the whole.
      </>
    ),
  };
}

export function splitProblemOf(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...SPLIT_BUCKETS]);
  if (bucket === "chooseCut") return chooseCutProblem();
  if (bucket === "rowsTall") return rowsTallProblem();
  if (bucket === "checkSplit") return checkSplitProblem();
  if (bucket === "twoCuts") return twoCutsProblem();
  return split5Problem();
}

function Preview() {
  const f = useMemo(() => splitFrames(6, 7, 5), []);
  return still(f.frames, f.at.sum, "6 rows of 7, cut into a green part and a pink part");
}

export const areaDistributiveProperty: Unit = {
  id: "areaDistributiveProperty",
  title: "Split a Rectangle to Find Area",
  goal: "Cut a rectangle into two parts. Find each part. Add the parts.",
  standard: "3.MD.7c",
  keyIdea: (
    <>
      <p>
        Cut a rectangle into two parts. Each part keeps all the <A>rows</A>.
      </p>
      <p>
        Find the <G>green part</G> and the <Pk>pink part</Pk>. Add them to find the whole <C>area</C>. A cut after 5 makes adding easy.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Cut after 5", make: () => split5Problem(), buckets: ["split5"] },
    { label: "Choose the cut", make: () => chooseCutProblem(), buckets: ["chooseCut"] },
    { label: "How many rows?", make: () => rowsTallProblem(), buckets: ["rowsTall"] },
    { label: "Is the cut right?", make: () => checkSplitProblem(), buckets: ["checkSplit"] },
    { label: "Two cuts", make: () => twoCutsProblem(), buckets: ["twoCuts"] },
  ],
  requiredBuckets: [...SPLIT_BUCKETS],
  test: areaDistributivePropertyTest,
};
