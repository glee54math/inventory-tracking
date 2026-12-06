import { useMemo, useState, type ReactNode } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { GeoPlay, GeoShow, geoPic, geoSteps, playMs, still } from "../../../shared/anim/GeoCheck";
import { pick } from "../../../shared/lib/math";
import { choice, type CustomStep, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { A, C, G, O, Pk, Rd, Tl, BLUE, GREEN, GREEN_SOFT, GRIDLINE, INK, ORANGE, PAPER, PINK, PINK_SOFT, runList, cornerOk } from "../diagrams/apKit";
import { cleanL, lFrames, lParts, ownSideL, stairsDraw, stairsFrames, type LSpec } from "../diagrams/scenes4";
import { LCutPick, type LCut } from "../diagrams/CutPick";
import { compositeRectilinearAreasTest } from "./CompositeRectilinearAreasTest";

// ============================================================================
// WATCH (approved mockup, Unit 4): Cut the L · A side with no number (pair),
// then the tabs A corner is missing and Stairs. Each part uses its OWN sides.
// Watch numbers 25, 6, 31, 30, 6, 36, 40, 9, 31, 18; Check answers 12, 8, 20,
// 4, 12, 42, 4, 24, 38, 24, 4, 20. Explore never opens on a Check shape.
// Round 1 (C1-16, C1-33): the Watch L's pink side is 2 (Check Q3 asks for 3),
// and Check Q3 is not the Unit 3 "joined" shape.
// Round 2 (C2-07): the Watch L is 5 rows of 5 + 2 rows of 3 = 31 (it was 20 + 6
// = 26), so Check Q1's Look here for the whole (20) never lands on a 20.
// Round 3 (C3-02, lead call: keep the Watch): Check Q2 is now 10 − 6 = 4 (the
// "A side with no number" Watch prints 5, 6, 2, 8 and 3, never 4) and Check Q3's
// pink part is 4 rows of 6 (the "Cut the L" own-side stop prints 5, 3, 2 and 25,
// and its counts 5, 10, 15, 20, 25 can still be fading out).
// ============================================================================

const LOOK = {
  cut: { target: "u4-cut", label: "Watch: Cut the L, the cut", say: "Look here. Cut the shape into 2 rectangles." },
  own: { target: "u4-own", label: "Watch: Cut the L, its own side", say: "Look here. Each part uses its own side." },
  add: { target: "u4-add", label: "Watch: Cut the L, add the parts", say: "Look here. Add the parts." },
  noNum: { target: "u4-nonum", label: "Watch: A side with no number", say: "Look here. Take the green top away from the whole bottom." },
  corner: { target: "u4-corner", label: "Watch: A corner is missing", say: "Look here. Watch the corner." },
  stairs: { target: "u4-stairs", label: "Watch: Stairs", say: "Look here. Each step is its own rectangle." },
};

function Watch() {
  const ex = useMemo(
    () => ({
      cutL: lFrames({ gw: 5, gh: 5, pw: 3, ph: 2 }),
      noNum: lFrames({ gw: 5, gh: 6, pw: 3, ph: 2 }, { missingWidth: true, maxW: 200 }),
      corner: lFrames({ gw: 5, gh: 5, pw: 3, ph: 2 }, { corner: true }),
      stairs: stairsFrames([4, 3, 2], 2),
    }),
    []
  );
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Cut the L and A side with no number"
      examples={[
        {
          id: "cutL",
          label: "Cut the L",
          frames: ex.cutL.frames.slice(0, ex.cutL.at.sum + 1),
          spot: LOOK.cut.target,
          lookFrom: ex.cutL.at.cut,
          moreSpots: [
            { spot: LOOK.own.target, lookFrom: ex.cutL.at.pinkSide },
            { spot: LOOK.add.target, lookFrom: ex.cutL.at.sum },
          ],
        },
        { id: "noNum", label: "A side with no number", frames: ex.noNum.frames.slice(0, ex.noNum.at.sum + 1), spot: LOOK.noNum.target, lookFrom: ex.noNum.at.bottom },
        { id: "corner", label: "A corner is missing", frames: ex.corner.frames.slice(0, 1).concat(ex.corner.frames.slice(ex.corner.at.fill, ex.corner.at.same + 1)), spot: LOOK.corner.target, lookFrom: 1 },
        { id: "stairs", label: "Stairs", frames: ex.stairs.frames, spot: LOOK.stairs.target, lookFrom: ex.stairs.at.cut },
      ]}
    />
  );
}

// ============================================================================
// CHECK FOR UNDERSTANDING (mockup table, Unit 4). Area only (decision 2).
// ============================================================================

function ShapesCheck({ onComplete }: { onComplete?: () => void }) {
  const q1 = useMemo(() => lFrames({ gw: 3, gh: 4, pw: 4, ph: 2 }), []);
  const q2 = useMemo(() => lFrames({ gw: 6, gh: 5, pw: 4, ph: 3 }, { missingWidth: true, maxW: 200 }), []);
  const q3 = useMemo(() => lFrames({ gw: 2, gh: 7, pw: 6, ph: 4 }), []);
  const q4 = useMemo(() => lFrames({ gw: 4, gh: 4, pw: 2, ph: 2 }, { corner: true }), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                We cut the shape. What is the area of the <G>green part</G>?
              </>
            }
            answer={12}
            tone="c"
            picture={geoPic(q1.frames, { ask: q1.at.cut, from: q1.at.cut, to: q1.at.green }, "A shape cut into a green part and a pink part, with side numbers 3, 4, 4 and 2")}
            nudge="The green part is 4 rows of 3."
            why={{ 7: "3 + 4 adds the sides. Skip count the rows.", 3: "That is one row. Green has 4 rows." }}
            showText="Green: 4 rows of 3. 3, 6, 9, 12."
            praise={
              <>
                Yes! <G>4 rows of 3 = 12</G>.
              </>
            }
            look={LOOK.cut}
            then={[
              {
                prompt: (
                  <>
                    What is the area of the <Pk>pink part</Pk>?
                  </>
                ),
                answer: 8,
                tone: "c",
                picture: geoPic(q1.frames, { ask: q1.at.greenDone, hint: q1.at.hintPinkSide, from: q1.at.pinkSide, to: q1.at.pink }, "The shape, cut"),
                nudge: "Pink uses its own side: 2 rows of 4.",
                why: { 16: "That uses the green side, 4. Pink has its own side: 2.", 6: "4 + 2 adds the sides. Skip count the rows." },
                showText: "Pink: 2 rows of 4. 4, 8.",
                praise: (
                  <>
                    Yes! <Pk>2 rows of 4 = 8</Pk>.
                  </>
                ),
                look: LOOK.own,
              },
              {
                prompt: (
                  <>
                    <G>12</G> + <Pk>8</Pk> = ☐. What is the whole <C>area</C>?
                  </>
                ),
                answer: 20,
                tone: "c",
                picture: geoPic(q1.frames, { ask: q1.at.pink, from: q1.at.pink, to: q1.at.sum }, "The shape, cut"),
                nudge: "Add the parts.",
                why: { 19: "Count on from 12: 8 more." },
                showText: "12 + 8 = 20.",
                praise: (
                  <>
                    Yes! <C>20</C> square units.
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
                The <Pk>pink part</Pk>'s top has no number. How long is the <Pk>pink part</Pk>'s top?
              </>
            }
            answer={4}
            tone="b"
            picture={geoPic(q2.frames, { ask: q2.at.cut, hint: q2.at.bottom, from: q2.at.bottom, to: q2.at.width }, "A shape: the whole bottom is 10, the green top is 6, the pink top is a question mark")}
            nudge="The whole bottom is 10. Take away the green top, 6."
            why={{ 10: "10 is the whole bottom. Take away the green top.", 6: "6 is the green top. Take it away from 10.", 16: "Take away, do not add: 10 − 6." }}
            showText="10 − 6 = 4. The pink part's top is 4."
            praise={
              <>
                Yes! 10 − 6 = <O>4</O>.
              </>
            }
            look={LOOK.noNum}
            then={[
              {
                prompt: (
                  <>
                    <Pk>3 rows of 4</Pk> = ☐.
                  </>
                ),
                answer: 12,
                tone: "c",
                picture: geoPic(q2.frames, { ask: q2.at.width, from: q2.at.green, to: q2.at.pink }, "The shape, cut"),
                nudge: "Skip count by 4s: 4, …",
                why: { 7: "3 + 4 adds the sides. Skip count the rows.", 4: "That is one row. Pink has 3 rows." },
                showText: "4, 8, 12.",
                praise: (
                  <>
                    Yes! <Pk>3 rows of 4 = 12</Pk>.
                  </>
                ),
                look: LOOK.own,
              },
              {
                prompt: (
                  <>
                    <G>30</G> + <Pk>12</Pk> = ☐. What is the whole <C>area</C>?
                  </>
                ),
                answer: 42,
                tone: "c",
                picture: geoPic(q2.frames, { ask: q2.at.pink, from: q2.at.pink, to: q2.at.sum }, "The shape, cut"),
                nudge: "Add the parts: 30 + 12.",
                why: { 18: "Add 12, not take away." },
                showText: "30 + 12 = 42.",
                praise: (
                  <>
                    Yes! <C>42</C> square units.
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
            n={3}
            prompt={
              <>
                How many <A>rows</A> does the <Pk>pink part</Pk> have?
              </>
            }
            answer={4}
            tone="a"
            picture={geoPic(q3.frames, { ask: q3.at.cut, hint: q3.at.hintPinkSide, from: q3.at.cut, to: q3.at.pinkSide }, "A shape cut into a green part and a pink part, with side numbers 2, 7, 6 and 4")}
            nudge="Look at the pink part's own side."
            why={{ 7: "7 is the green side. Pink has its own side.", 6: "6 is the pink top. Look at its side." }}
            showText="The pink part's own side is 4. 4 rows."
            praise={
              <>
                Yes! The <Pk>pink part</Pk> has <A>4</A> rows.
              </>
            }
            look={LOOK.own}
            then={[
              {
                prompt: (
                  <>
                    <Pk>4 rows of 6</Pk> = ☐.
                  </>
                ),
                answer: 24,
                tone: "c",
                picture: geoPic(q3.frames, { ask: q3.at.pinkSide, from: q3.at.green, to: q3.at.pink }, "The shape, cut"),
                nudge: "Skip count by 6s: 6, 12, …",
                why: { 42: "That uses 7 rows. Pink has 4 rows.", 10: "4 + 6 adds the sides. Skip count the rows.", 6: "That is one row. Pink has 4 rows." },
                showText: "6, 12, 18, 24.",
                praise: (
                  <>
                    Yes! <Pk>4 rows of 6 = 24</Pk>.
                  </>
                ),
                look: LOOK.own,
              },
              {
                prompt: (
                  <>
                    <G>Green</G> is 7 rows of 2 = <G>14</G>. <G>14</G> + <Pk>24</Pk> = ☐.
                  </>
                ),
                answer: 38,
                tone: "c",
                picture: geoPic(q3.frames, { ask: q3.at.pink, from: q3.at.pink, to: q3.at.sum }, "The shape, cut"),
                nudge: "Add the parts: 14 + 24.",
                why: { 10: "Add the parts, not take away." },
                showText: "14 + 24 = 38.",
                praise: (
                  <>
                    Yes! <C>38</C> square units.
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
            n={4}
            prompt="This shape is 4 rows of 6 with a corner missing. We fill in the corner. Do we add the corner or take it away?"
            picture={still(q4.frames, q4.at.fill, "A shape: 4 rows of 6 with a corner of 2 rows of 2 missing, the corner filled in")}
            showPicture={<GeoShow frames={q4.frames} from={q4.at.fill} to={q4.at.slash} />}
            options={[
              { id: "add", label: "Add the corner" },
              { id: "take", label: "Take the corner away" },
            ]}
            answer="take"
            why={{ add: "The corner is not part of the shape." }}
            showText="The corner is not part of the shape. Take it away."
            praise={
              <>
                Yes! Take the corner <Rd>away</Rd>.
              </>
            }
            look={LOOK.corner}
            then={[
              {
                prompt: (
                  <>
                    The big rectangle: 4 rows of 6 = ☐.
                  </>
                ),
                answer: 24,
                tone: "a",
                picture: geoPic(q4.frames, { ask: q4.at.fill, from: q4.at.fill, to: q4.at.big }, "The big rectangle"),
                nudge: "Skip count by 6s: 6, 12, …",
                why: { 10: "4 + 6 adds the sides. Skip count the rows.", 18: "That is 3 rows. There are 4 rows." },
                showText: "6, 12, 18, 24.",
                praise: (
                  <>
                    Yes! <A>24</A>.
                  </>
                ),
                look: LOOK.corner,
              },
              {
                prompt: (
                  <>
                    The <Rd>corner</Rd>: 2 rows of 2 = ☐.
                  </>
                ),
                answer: 4,
                tone: "c",
                picture: geoPic(q4.frames, { ask: q4.at.big, from: q4.at.big, to: q4.at.slash }, "The corner"),
                nudge: "2 rows of 2. Skip count by 2s: 2, …",
                why: { 2: "That is one row. The corner has 2 rows." },
                showText: "2, 4.",
                praise: (
                  <>
                    Yes! The corner is <Rd>4</Rd>.
                  </>
                ),
                look: LOOK.corner,
              },
              {
                prompt: (
                  <>
                    <A>24</A> − <Rd>4</Rd> = ☐. What is the <C>area</C> of the shape?
                  </>
                ),
                answer: 20,
                tone: "c",
                picture: geoPic(q4.frames, { ask: q4.at.slash, from: q4.at.slash, to: q4.at.same }, "The shape"),
                nudge: "Take the corner away: 24 − 4.",
                why: { 28: "That adds the corner. Take it away.", 24: "That is the big rectangle. Take the corner away." },
                showText: "24 − 4 = 20.",
                praise: (
                  <>
                    Yes! <C>20</C> square units.
                  </>
                ),
                look: LOOK.corner,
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
// NOW YOU TRY (decision 9): tap one of 2 cut lines on an L (3 wide 5 tall
// + 4 wide 2 tall = 23), find both parts and the whole; then try the other cut.
// ============================================================================

const TRY: LSpec = { gw: 3, gh: 5, pw: 4, ph: 2 };

function NowTry() {
  const [cut, setCut] = useState<"" | "down" | "across">("");
  const [stage, setStage] = useState(0);
  const [val, setVal] = useState("");
  const [fb, setFb] = useState<{ ok: boolean; node: ReactNode } | null>(null);
  // Round 2 (E2-38): the cuts finished so far, so the wrap-up knows when both are done.
  const [finished, setFinished] = useState<string[]>([]);
  const { gw, gh, pw, ph } = TRY;
  const Wc = gw + pw;
  const s = 30;
  const x0 = 40;
  const y0 = 30;
  const yP = y0 + (gh - ph) * s;
  // "down": green gw × gh (left), pink pw × ph. "across": green gw × (gh − ph) (top), pink Wc × ph (bottom).
  const parts = cut === "across" ? { g: [gh - ph, gw], p: [ph, Wc] } : { g: [gh, gw], p: [ph, pw] };
  const gA = parts.g[0] * parts.g[1];
  const pA = parts.p[0] * parts.p[1];
  const answers = [gA, pA, gA + pA];
  const pickCut = (c: "down" | "across") => {
    setCut(c);
    setStage(0);
    setVal("");
    setFb(null);
  };
  const inGreen = (r: number, c: number) => (cut === "across" ? r < gh - ph : c < gw);
  const cells: [number, number][] = [];
  for (let r = 0; r < gh; r++) for (let c = 0; c < (r < gh - ph ? gw : Wc); c++) cells.push([r, c]);
  const check = () => {
    if (val === "") return;
    const ok = Number(val) === answers[stage];
    if (ok) {
      const both = stage === 2 && finished.concat(cut).filter((c, i, a) => c && a.indexOf(c) === i).length === 2;
      if (stage === 2 && cut && !finished.includes(cut)) setFinished([...finished, cut]);
      setFb({
        ok: true,
        node:
          stage === 0 ? (
            <>
              Yes! <G>{parts.g[0]} rows of {parts.g[1]} = {gA}</G>.
            </>
          ) : stage === 1 ? (
            <>
              Yes! <Pk>{parts.p[0]} rows of {parts.p[1]} = {pA}</Pk>.
            </>
          ) : both ? (
            <>
              Yes! <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{gA + pA}</C>. Both cuts make <C>{gA + pA}</C>.
            </>
          ) : (
            <>
              Yes! <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{gA + pA}</C>. Now try the other cut.
            </>
          ),
      });
      setStage(stage + 1);
    } else {
      const [r, w] = stage === 0 ? parts.g : parts.p;
      setFb({
        ok: false,
        node:
          stage < 2 ? (
            <>
              Use its own sides: {r} rows of {w}. {runList(w, Math.min(2, r))}, …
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
  const cutLine = (id: "down" | "across", a: [number, number], b: [number, number], hit: { x: number; y: number; w: number; h: number }) => (
    <g role="button" tabIndex={0} aria-label={id === "down" ? "Cut down" : "Cut across"} style={{ cursor: "pointer" }} onClick={() => pickCut(id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pickCut(id)}>
      <rect x={hit.x} y={hit.y} width={hit.w} height={hit.h} style={{ fill: "transparent" }} />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: INK, strokeWidth: cut === id ? 5 : 3, strokeDasharray: cut === id ? undefined : "7 5", opacity: cut === id ? 1 : 0.7 }} />
    </g>
  );
  return (
    <div {...lookHereSpot("u4-try")} className="aap-try">
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Tap a dashed line to cut the shape into 2 rectangles.
      </ReadAloud>
      <svg viewBox={`0 0 ${x0 + Wc * s + 30} ${y0 + gh * s + 34}`} role="img" aria-label={cut ? `The shape, cut ${cut}` : "An L-shaped figure, not cut yet"} style={{ width: "100%", maxWidth: 380, display: "block" }}>
        {cells.map(([r, c]) => (
          <rect
            key={`${r}_${c}`}
            x={x0 + c * s}
            y={y0 + r * s}
            width={s}
            height={s}
            style={{ fill: !cut ? PAPER : inGreen(r, c) ? GREEN_SOFT : PINK_SOFT, stroke: !cut ? GRIDLINE : inGreen(r, c) ? GREEN : PINK, strokeWidth: 1.5 }}
          />
        ))}
        <polygon
          points={`${x0},${y0} ${x0 + gw * s},${y0} ${x0 + gw * s},${yP} ${x0 + Wc * s},${yP} ${x0 + Wc * s},${y0 + gh * s} ${x0},${y0 + gh * s}`}
          style={{ fill: "none", stroke: INK, strokeWidth: 3 }}
        />
        <text x={x0 + (gw * s) / 2} y={y0 - 10} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: ORANGE }}>
          {gw}
        </text>
        <text x={x0 - 16} y={y0 + (gh * s) / 2 + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: BLUE }}>
          {gh}
        </text>
        <text x={x0 + Wc * s + 16} y={yP + (ph * s) / 2 + 6} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: BLUE }}>
          {ph}
        </text>
        <text x={x0 + (Wc * s) / 2} y={y0 + gh * s + 24} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: ORANGE }}>
          {Wc}
        </text>
        {cutLine("down", [x0 + gw * s, yP], [x0 + gw * s, y0 + gh * s], { x: x0 + gw * s - 12, y: yP, w: 24, h: ph * s })}
        {cutLine("across", [x0, yP], [x0 + gw * s, yP], { x: x0, y: yP - 12, w: gw * s, h: 24 })}
      </svg>
      {cut && stage < 3 && (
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
      {(introActive || showCheck) && <ShapesCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE: cut the L and add (cutL: half words-first; the picture half picks
// its own cut, round 1 C1-18), its own side (ownSide), a side with no number
// (noNumber), a corner is missing (corner, typed; the number-sentence step
// changes its words every time), stairs (3 rectangles, round 1 C1-19).
// Round 1 (M3, C1-17): no number on the picture equals an asked answer.
// ============================================================================

export const SHAPE_BUCKETS = ["cutL", "ownSide", "noNumber", "corner", "stairs"] as const;
type Bucket = (typeof SHAPE_BUCKETS)[number];

function partWhy(rows: number, w: number, otherRows?: number, otherMsg?: string) {
  return (v: number): string | null => {
    if (otherRows !== undefined && v === otherRows * w && otherRows !== rows) return otherMsg ?? `That uses the other part's side. This part has its own side: ${rows}.`;
    if (v === rows + w && rows + w !== rows * w) return "That adds the sides. Skip count the rows.";
    if (v === w && rows > 1) return `That is one row. There are ${rows} rows.`;
    return null;
  };
}

/** The three areas (green, pink, whole) for a cut. */
const lAnswers = (l: LSpec, across = false) => {
  const { g, p } = lParts(l, across);
  return [g[0] * g[1], p[0] * p[1], g[0] * g[1] + p[0] * p[1]];
};
const sides = (l: LSpec) => [l.gw, l.gh, l.pw, l.ph];

/** Green, pink, whole for one cut of an L (`f` is that cut's frames). */
function partSteps(l: LSpec, across: boolean): Step[] {
  const { g, p } = lParts(l, across);
  const [gR, gW] = g;
  const [pR, pW] = p;
  const gA = gR * gW;
  const pA = pR * pW;
  const f = lFrames(l, { across });
  return [
    {
      kind: "number",
      prompt: (
        <>
          What is the area of the <G>green part</G>?
        </>
      ),
      hint: across ? `Green uses its own side: ${gR} rows of ${gW}.` : `Green: ${gR} rows of ${gW}.`,
      showMe: `${gR} rows of ${gW}: ${runList(gW, gR)}.`,
      showMeHoldMs: playMs(f.frames, f.at.cut, f.at.green),
      explain: `${gR} rows of ${gW} = ${gA}.`,
      answer: gA,
      tone: "c",
      // Round 2 (E2-36): across, the side the student used is the whole left side.
      diagnose: partWhy(gR, gW, across ? l.gh : undefined, `That uses the whole left side. Green has its own side: ${gR}.`),
    },
    {
      kind: "number",
      prompt: (
        <>
          What is the area of the <Pk>pink part</Pk>?
        </>
      ),
      hint: `Pink uses its own side: ${pR} rows of ${pW}.`,
      showMe: `${pR} rows of ${pW}: ${runList(pW, pR)}.`,
      showMeHoldMs: playMs(f.frames, f.at.pinkSide, f.at.pink),
      explain: `${pR} rows of ${pW} = ${pA}.`,
      answer: pA,
      tone: "c",
      diagnose: partWhy(pR, pW, l.gh, across ? `That uses the whole left side. Pink has its own side: ${pR}.` : undefined),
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
      showMeHoldMs: playMs(f.frames, f.at.pink, f.at.sum),
      explain: `${gA} + ${pA} = ${gA + pA}.`,
      answer: gA + pA,
      tone: "c",
      suffix: "square units",
      diagnose: (v) => (v === gA ? "That is only the green part. Add the pink part." : v === pA ? "That is only the pink part. Add the green part." : null),
    },
  ];
}

// Round 3 (C3-03): a Cut and add L never has two parts with the same area (the
// pink answer would repeat the green one just typed), as ownSideL already does.
const sameParts = (x: LSpec, across = false) => {
  const [gA, pA] = lAnswers(x, across);
  return gA === pA;
};

function cutLProblem(): Problem {
  const words = Math.random() < 0.5;
  if (words) {
    let l = cleanL((x) => lAnswers(x), { shown: sides });
    for (let i = 0; i < 200 && sameParts(l); i++) l = cleanL((x) => lAnswers(x), { shown: sides });
    const f = lFrames(l);
    const [gA, pA] = lAnswers(l);
    return {
      title: "Cut and add",
      bucket: "cutL",
      story: (
        <>
          A shape is made of two rectangles: <G>
            {l.gh} rows of {l.gw}
          </G>{" "}
          and <Pk>
            {l.ph} rows of {l.pw}
          </Pk>
          .
        </>
      ),
      visual: geoSteps([
        { frames: f.frames, plan: { ask: f.at.cut, from: f.at.cut, to: f.at.green }, label: "A shape cut into a green part and a pink part", wordFirst: true },
        { frames: f.frames, plan: { ask: f.at.greenDone, hint: f.at.hintPinkSide, from: f.at.pinkSide, to: f.at.pink }, label: "The shape, cut" },
        { frames: f.frames, plan: { ask: f.at.pink, from: f.at.pink, to: f.at.sum }, label: "The shape, cut" },
      ]),
      steps: partSteps(l, false),
      wrapUp: (
        <>
          <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{gA + pA}</C> square units.
        </>
      ),
    };
  }
  // Round 1 (C1-18 / M6): the student picks the cut (either way is right), then
  // the parts they made; afterward the other cut plays once (show both ways).
  const pickL = () => cleanL((x) => [...lAnswers(x), ...lAnswers(x, true)], { shown: (x) => [...sides(x), x.gh - x.ph, x.gw + x.pw] });
  let l = pickL();
  for (let i = 0; i < 200 && (sameParts(l) || sameParts(l, true)); i++) l = pickL();
  const fD = lFrames(l);
  const fA = lFrames(l, { across: true });
  let cut: LCut | "" = "";
  const cur = (): LCut => cut || "down";
  const pickStep: CustomStep = {
    kind: "custom",
    noHint: true,
    prompt: "Cut the shape into 2 rectangles. Tap a dashed line.",
    hint: "Either cut works.",
    // Round 2 (C2-10): say where the parts' sides come from. Round 3 (E3-47): "the green part", as the next prompt says.
    get explain() {
      return cur() === "across" ? `Cut across: the green part is ${l.gh} − ${l.ph} rows.` : "Cut down: each part keeps its own side.";
    },
    get resultText() {
      return cur() === "across" ? "Cut across" : "Cut down";
    },
    render: (onDone) => (
      <LCutPick
        l={l}
        onPick={(c) => {
          cut = c;
          onDone([c]);
        }}
      />
    ),
  };
  const plans: Record<LCut, Step[]> = { down: [pickStep, ...partSteps(l, false)], across: [pickStep, ...partSteps(l, true)] };
  const pics = (f: ReturnType<typeof lFrames>) =>
    geoSteps([
      { frames: f.frames, plan: { ask: f.at.cut, from: f.at.ask, to: f.at.cut }, label: "The shape, cut" },
      { frames: f.frames, plan: { ask: f.at.cut, from: f.at.cut, to: f.at.green }, label: "The shape, cut into a green part and a pink part" },
      { frames: f.frames, plan: { ask: f.at.greenDone, hint: f.at.hintPinkSide, from: f.at.pinkSide, to: f.at.pink }, label: "The shape, cut" },
      { frames: f.frames, plan: { ask: f.at.pink, from: f.at.pink, to: f.at.sum }, label: "The shape, cut" },
    ]);
  const vis: Record<LCut, (done: number, help?: VisualHelp) => ReactNode> = { down: pics(fD), across: pics(fA) };
  // Round 2 (C2-09): the replay of the other cut names the parts by place ("the left part"), not green / pink.
  const replay: Record<LCut, () => ReturnType<typeof lFrames>> = {
    down: () => lFrames(l, { place: true }),
    across: () => lFrames(l, { across: true, place: true }),
  };
  let replayFrames: ReturnType<typeof lFrames> | null = null;
  const sentence = (c: LCut) => {
    const [gA, pA, all] = lAnswers(l, c === "across");
    return `${gA} + ${pA} = ${all}`;
  };
  return {
    title: "Cut and add",
    bucket: "cutL",
    story: <>This shape is not a rectangle. Find its area.</>,
    get steps() {
      return plans[cur()];
    },
    visual: (done: number, help?: VisualHelp) => {
      const c: LCut | "" = cut || (done >= 1 ? "down" : "");
      // Step 1: the tap picture is the step itself; above it, the plain shape (C2-03: never an empty box).
      if (!c) return still(fD.frames, fD.at.ask, "A shape that is not a rectangle, not cut yet");
      // Done: the other cut plays once (both ways make the same area), its parts named by place.
      if (done >= 4) {
        replayFrames ??= replay[c === "down" ? "across" : "down"]();
        const o = replayFrames;
        return <GeoPlay key="other" frames={o.frames} from={o.at.cut} to={o.at.sum} />;
      }
      return vis[c](done, help);
    },
    get wrapUp() {
      const c = cur();
      const o: LCut = c === "down" ? "across" : "down";
      return (
        <>
          You cut {c}: {sentence(c)}. Cut {o}: {sentence(o)}. Both ways make <C>{lAnswers(l)[2]}</C> square units.
        </>
      );
    },
  };
}

function ownSideProblem(): Problem {
  // Round 1 (C1-17): the pink top and the green top never equal the pink rows asked;
  // the pink area is never the green area the story gives. Round 2 (C2-05): the
  // pink rows are spread evenly over 2–5 (ownSideL).
  const l = ownSideL();
  const { gw, gh, pw, ph } = l;
  const f = lFrames(l);
  const gA = gw * gh;
  const pA = pw * ph;
  return {
    title: "Its own side",
    bucket: "ownSide",
    story: (
      <>
        We cut this shape. <G>Green</G> is {gh} rows of {gw} = <G>{gA}</G>.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.cut, hint: f.at.hintPinkSide, from: f.at.green, to: f.at.pinkSide }, label: "A shape cut into a green part and a pink part" },
      { frames: f.frames, plan: { ask: f.at.pinkSide, from: f.at.pinkSide, to: f.at.pink }, label: "The shape, cut" },
      { frames: f.frames, plan: { ask: f.at.pink, from: f.at.pink, to: f.at.sum }, label: "The shape, cut" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <A>rows</A> does the <Pk>pink part</Pk> have?
          </>
        ),
        hint: "Look at the pink part's own side.",
        showMe: `The pink part's own side is ${ph}.`,
        showMeHoldMs: playMs(f.frames, f.at.green, f.at.pinkSide),
        explain: `${ph} rows.`,
        answer: ph,
        tone: "a",
        diagnose: (v) => (v === ph ? null : v === gh ? `${gh} is the green side. Pink has its own side.` : v === pw ? `${pw} is the pink top. Look at its side.` : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the area of the <Pk>pink part</Pk>?
          </>
        ),
        hint: `${ph} rows of ${pw}.`,
        showMe: `${ph} rows of ${pw}: ${runList(pw, ph)}.`,
        showMeHoldMs: playMs(f.frames, f.at.pinkSide, f.at.pink),
        explain: `${ph} rows of ${pw} = ${pA}.`,
        answer: pA,
        tone: "c",
        diagnose: partWhy(ph, pw, gh),
      },
      {
        kind: "number",
        prompt: (
          <>
            What is the whole <C>area</C>?
          </>
        ),
        hint: `Add the parts: ${gA} + ${pA}.`,
        showMe: `${gA} + ${pA} = ${gA + pA}.`,
        showMeHoldMs: playMs(f.frames, f.at.pink, f.at.sum),
        explain: `${gA} + ${pA} = ${gA + pA}.`,
        answer: gA + pA,
        tone: "c",
        suffix: "square units",
        diagnose: (v) => (v === gA ? "That is only the green part. Add the pink part." : v === pA ? "That is only the pink part. Add the green part." : null),
      },
    ],
    wrapUp: (
      <>
        <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{gA + pA}</C> square units.
      </>
    ),
  };
}

function noNumberProblem(): Problem {
  // Round 1 (C1-17): the pink top (asked) never equals a printed side; no area equals one either.
  const l = cleanL((x) => [x.pw, ...lAnswers(x).slice(1)], { shown: (x) => [x.gw, x.gh, x.ph, x.gw + x.pw] });
  const { gw, gh, pw, ph } = l;
  const Wc = gw + pw;
  const f = lFrames(l, { missingWidth: true, maxW: 200 });
  const gA = gw * gh;
  const pA = pw * ph;
  return {
    title: "A side with no number",
    bucket: "noNumber",
    story: (
      <>
        The whole bottom is <O>{Wc}</O>. The <Pk>pink part</Pk>'s top has no number.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.cut, hint: f.at.bottom, from: f.at.bottom, to: f.at.width }, label: `A shape. Bottom ${Wc}. Green top ${gw}. Pink top unknown.` },
      { frames: f.frames, plan: { ask: f.at.width, from: f.at.pinkSide, to: f.at.pink }, label: "The shape, cut" },
      { frames: f.frames, plan: { ask: f.at.pink, from: f.at.pink, to: f.at.sum }, label: "The shape, cut" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How long is the <Pk>pink part</Pk>'s top?
          </>
        ),
        hint: `The whole bottom is ${Wc}. Take away the green top, ${gw}.`,
        showMe: `${Wc} − ${gw} = ${pw}.`,
        showMeHoldMs: playMs(f.frames, f.at.bottom, f.at.width),
        explain: `${Wc} − ${gw} = ${pw}.`,
        answer: pw,
        tone: "b",
        diagnose: (v) => (v === pw ? null : v === Wc ? `${Wc} is the whole bottom. Take away the green top.` : v === gw ? `${gw} is the green top. Take it away from ${Wc}.` : v === Wc + gw ? `Take away. Do not add: ${Wc} − ${gw}.` : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            <Pk>Pink</Pk>: {ph} rows of {pw}. What is the area of the <Pk>pink part</Pk>?
          </>
        ),
        hint: `Skip count by ${pw}s.`,
        showMe: `Skip count by ${pw}s: ${runList(pw, ph)}.`,
        showMeHoldMs: playMs(f.frames, f.at.pinkSide, f.at.pink),
        explain: `${ph} rows of ${pw} = ${pA}.`,
        answer: pA,
        tone: "c",
        diagnose: (v) => (v === ph * Wc ? `That uses the whole bottom. The pink part's top is ${pw}.` : partWhy(ph, pw, gh)(v)),
      },
      {
        kind: "number",
        prompt: (
          <>
            <G>Green</G> is {gh} rows of {gw} = <G>{gA}</G>. What is the whole <C>area</C>?
          </>
        ),
        hint: `Add the parts: ${gA} + ${pA}.`,
        showMe: `${gA} + ${pA} = ${gA + pA}.`,
        showMeHoldMs: playMs(f.frames, f.at.pink, f.at.sum),
        explain: `${gA} + ${pA} = ${gA + pA}.`,
        answer: gA + pA,
        tone: "c",
        suffix: "square units",
        diagnose: (v) => (v === gA ? "That is only the green part. Add the pink part." : v === pA ? "That is only the pink part. Add the green part." : null),
      },
    ],
    wrapUp: (
      <>
        <G>{gA}</G> + <Pk>{pA}</Pk> = <C>{gA + pA}</C> square units.
      </>
    ),
  };
}

/** Number-sentence choices for "big − corner" (the words change every draw). */
export function cornerSentences(big: number, corner: number, other: number[]): { right: string; wrong: string[] } {
  const right = `${big} − ${corner}`;
  const wrong: string[] = [`${big} + ${corner}`];
  for (const o of other) {
    const w = `${big} − ${o}`;
    if (o !== corner && o > 0 && o < big && !wrong.includes(w)) {
      wrong.push(w);
      break;
    }
  }
  if (wrong.length < 2) wrong.push(`${corner} + ${corner}`);
  return { right, wrong };
}

function cornerProblem(): Problem {
  const cornerAnswers = (x: LSpec) => {
    const W = x.gw + x.pw;
    const b = x.gh * W;
    const c = x.pw * (x.gh - x.ph);
    return [b, c, b - c];
  };
  // Rule page Q2: the big rectangle (gh rows of gw + pw) is skip counted, so it stays easy (cornerOk: rows of up to 6).
  const l = cleanL(cornerAnswers, { corner: true, shown: (x) => [...sides(x), x.gw + x.pw], ok: (x) => cornerOk(x.gh, x.gw + x.pw) });
  const { gw, gh, pw, ph } = l;
  const Wc = gw + pw;
  const ch = gh - ph;
  const big = gh * Wc;
  const cA = pw * ch;
  const f = lFrames(l, { corner: true });
  const askSentence = Math.random() < 0.5;
  const { right, wrong } = cornerSentences(big, cA, [pw * ph, ch, pw]);
  return {
    title: "A corner is missing",
    bucket: "corner",
    // Round 1 (C1-16, E1-04 / M6, M11): the story names no "by", no "cut off", and does not say add or take away.
    story: (
      <>
        This shape is {gh} rows of {Wc} with a corner missing. We fill in the corner.
      </>
    ),
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.fill, from: f.at.fill, to: f.at.big }, label: `A shape: ${gh} rows of ${Wc} with a corner missing, the corner filled in` },
      { frames: f.frames, plan: { ask: f.at.big, from: f.at.big, to: f.at.slash }, label: "The corner" },
      { frames: f.frames, plan: { ask: f.at.slash, from: f.at.slash, to: f.at.minus }, label: "The shape" },
    ]),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            The big rectangle: {gh} rows of {Wc} = ☐.
          </>
        ),
        hint: `Skip count by ${Wc}s.`,
        showMe: `Skip count by ${Wc}s: ${runList(Wc, gh)}.`,
        showMeHoldMs: playMs(f.frames, f.at.fill, f.at.big),
        explain: `${gh} rows of ${Wc} = ${big}.`,
        answer: big,
        tone: "a",
        diagnose: partWhy(gh, Wc),
      },
      {
        kind: "number",
        prompt: (
          <>
            The <Rd>corner</Rd>: {ch} rows of {pw} = ☐.
          </>
        ),
        hint: `The corner is ${ch} rows of ${pw}.`,
        showMe: `Skip count by ${pw}s: ${runList(pw, ch)}.`,
        showMeHoldMs: playMs(f.frames, f.at.big, f.at.slash),
        explain: `${ch} rows of ${pw} = ${cA}.`,
        answer: cA,
        tone: "c",
        diagnose: partWhy(ch, pw),
      },
      askSentence
        ? choice(
            {
              prompt: "Which number sentence finds the area of the shape?",
              hint: "Is the corner part of the shape?",
              showMe: `The corner is not part of the shape. ${big} − ${cA} = ${big - cA}.`,
              showMeHoldMs: playMs(f.frames, f.at.slash, f.at.minus),
              explain: `${right} = ${big - cA}.`,
            },
            right,
            wrong
          )
        : {
            kind: "number",
            prompt: (
              <>
                The big rectangle is <A>{big}</A>. The corner is <Rd>{cA}</Rd>. What is the <C>area</C> of the shape?
              </>
            ),
            hint: "Is the corner part of the shape?",
            showMe: `The corner is not part of the shape. ${big} − ${cA} = ${big - cA}.`,
            showMeHoldMs: playMs(f.frames, f.at.slash, f.at.minus),
            explain: `${big} − ${cA} = ${big - cA}.`,
            answer: big - cA,
            tone: "c",
            suffix: "square units",
            diagnose: (v) => (v === big + cA ? "That adds the corner. The corner is not part of the shape." : v === big ? "That is the big rectangle. The corner is not part of the shape." : null),
          },
    ],
    wrapUp: (
      <>
        <A>{big}</A> − <Rd>{cA}</Rd> = <C>{big - cA}</C> square units.
      </>
    ),
  };
}

/** Round 1 (C1-19): stairs, 3 rectangles side by side; no area equals a printed number. */
function stairsProblem(): Problem {
  // Round 2 (C2-06): 2–4 wide, the tallest 5–7 rows, the shortest 2–4 rows (stairsDraw).
  const { hs, w } = stairsDraw();
  const f = stairsFrames(hs, w);
  const [a1, a2, a3] = hs.map((h) => h * w);
  const tot = a1 + a2 + a3;
  const part = (h: number, name: ReactNode, from: number, to: number): Step => ({
    kind: "number",
    prompt: <>What is the area of {name}?</>,
    hint: `${h} rows of ${w}. Skip count by ${w}s.`,
    showMe: `${h} rows of ${w}: ${runList(w, h)}.`,
    showMeHoldMs: playMs(f.frames, from, to),
    explain: `${h} rows of ${w} = ${h * w}.`,
    answer: h * w,
    tone: "c",
    diagnose: partWhy(h, w),
  });
  return {
    title: "Stairs",
    bucket: "stairs",
    story: <>This shape looks like stairs. We cut it into 3 rectangles.</>,
    visual: geoSteps([
      { frames: f.frames, plan: { ask: f.at.cut, from: f.at.cut, to: f.at.one }, label: `Stairs cut into 3 rectangles, each ${w} across` },
      { frames: f.frames, plan: { ask: f.at.one, from: f.at.one, to: f.at.two }, label: "The stairs, cut" },
      { frames: f.frames, plan: { ask: f.at.two, from: f.at.two, to: f.at.three }, label: "The stairs, cut" },
      { frames: f.frames, plan: { ask: f.at.three, from: f.at.three, to: f.at.sum }, label: "The stairs, cut" },
    ]),
    steps: [
      part(hs[0], <>the <G>green part</G></>, f.at.cut, f.at.one),
      part(hs[1], <>the <Pk>pink part</Pk></>, f.at.one, f.at.two),
      part(hs[2], <><Tl>the part on the right</Tl></>, f.at.two, f.at.three),
      {
        kind: "number",
        prompt: (
          <>
            <G>{a1}</G> + <Pk>{a2}</Pk> + <Tl>{a3}</Tl> = ☐. What is the whole <C>area</C>?
          </>
        ),
        hint: "Add the three parts.",
        showMe: `${a1} + ${a2} + ${a3} = ${tot}.`,
        showMeHoldMs: playMs(f.frames, f.at.three, f.at.sum),
        explain: `${a1} + ${a2} + ${a3} = ${tot}.`,
        answer: tot,
        tone: "c",
        suffix: "square units",
        diagnose: (v) => (v === a1 + a2 ? "Add the part on the right too." : null),
      },
    ],
    wrapUp: (
      <>
        <G>{a1}</G> + <Pk>{a2}</Pk> + <Tl>{a3}</Tl> = <C>{tot}</C> square units.
      </>
    ),
  };
}

export function shapeProblemOf(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...SHAPE_BUCKETS]);
  if (bucket === "ownSide") return ownSideProblem();
  if (bucket === "noNumber") return noNumberProblem();
  if (bucket === "corner") return cornerProblem();
  if (bucket === "stairs") return stairsProblem();
  return cutLProblem();
}

function Preview() {
  const f = useMemo(() => lFrames({ gw: 4, gh: 5, pw: 3, ph: 2 }), []);
  return still(f.frames, f.at.sum, "An L-shaped figure cut into a green part and a pink part");
}

export const compositeRectilinearAreas: Unit = {
  id: "compositeRectilinearAreas",
  title: "Area of Shapes Made of Rectangles",
  goal: "Cut a shape into rectangles. Find each part and add. Or fill in a corner and take it away.",
  standard: "3.MD.7d",
  keyIdea: (
    <>
      <p>
        Cut the shape into rectangles. Each part uses its <A>own sides</A>.
      </p>
      <p>
        Find each part, then add: <G>green</G> + <Pk>pink</Pk> = <C>area</C>. Or fill in the missing corner and take it <Rd>away</Rd>.
      </p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Cut and add", make: () => cutLProblem(), buckets: ["cutL"] },
    { label: "Its own side", make: () => ownSideProblem(), buckets: ["ownSide"] },
    { label: "A side with no number", make: () => noNumberProblem(), buckets: ["noNumber"] },
    { label: "A corner is missing", make: () => cornerProblem(), buckets: ["corner"] },
    { label: "Stairs", make: () => stairsProblem(), buckets: ["stairs"] },
  ],
  requiredBuckets: [...SHAPE_BUCKETS],
  test: compositeRectilinearAreasTest,
};
