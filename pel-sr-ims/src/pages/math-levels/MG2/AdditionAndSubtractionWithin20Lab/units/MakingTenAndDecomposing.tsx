import { useRef, useState, type ReactNode } from "react";
import { TenFrameGroup, PartPartWhole, EquationStrip, KeepBreakFrames, GetToTenPlayer, SameTotalPlayer, PutTogetherPicture, keepBreakMs, getToTenMs, sameTotalMs, type BondPart, type MoveOne, type Run, type Tone } from "../diagrams";
import { makeTenBreakdown, subtractThroughTenBreakdown } from "../logic";
import { randInt } from "../../../shared/lib/math";
import { choice, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { makingTenAndDecomposingTest } from "./MakingTenAndDecomposingTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { lookHereSpot, useLookHereRequest } from "../../../shared/lib/lookHere";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { PlayStopButton, usePlayer } from "../../../shared/anim/player";
import { SpeakSteps } from "../../../shared/anim/voice";
import { seqTones } from "../../../shared/components/colorWords";

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// K–1 design (shared/components/KCheck.tsx): one short question at a time,
// ten-frame pictures, typed answers. Targets the plan's named misconceptions:
// (1) breaking apart the WRONG number (always the second one, instead of the
// SMALLER one — the bigger number is closer to 10, so keep it whole), and
// (2) making ten as one memorized answer instead of a way that works again —
// tested on a NEW fact (7 + 5). Each question gets a "Look here" pointer
// after its 2nd wrong try; "show it" comes on the 3rd. "Show it" moves (MG2
// U2/U3 moving help, 2026-11-28): the Explore's Keep / Break apart picture
// plays once (counters hop into the ten, "10!"), and "Get to 10 first" is
// acted out in one frame (GetToTenPlayer), then the after state stays.

/**
 * CFU "Look here" pointers: the Explore spot that teaches each question (shown after its 2nd miss).
 * 2026-12-03 Watch: mt-keep and mt-bond open the left Watch example (make 10 to add 7 + 4),
 * mt-sub the right one (get to 10 to take away 16 − 7); mt-any stays on "Now you try".
 */
const LOOK = {
  // Asks, doesn't tell: the answer buttons are plain "6" / "9".
  keep: { target: "mt-keep", label: "Explore: keep the bigger number whole", say: "Look here. Which number is closer to 10?" },
  bond: { target: "mt-bond", label: "Explore: fill the ten, then add the rest", say: "Look here. Fill the ten first." },
  any: { target: "mt-any", label: "Explore: try new numbers", say: "Look here. Fill the ten. Then add the rest." },
  sub: { target: "mt-sub", label: "Explore: get to 10 first", say: "Look here. Get to 10 first." },
};

/** Fixed width so the SVG bond keeps its size inside wrapping flex rows. */
function Bond({ whole, parts }: { whole: number | null; parts: [BondPart, BondPart] }) {
  return (
    <div style={{ width: 280, maxWidth: "100%" }}>
      <PartPartWhole whole={whole} parts={parts} />
    </div>
  );
}

/** A ten-frame with its number underneath — the picture first, the numeral as its name. */
function Frame({ value, tone, splitAt, tone2, highlightEmpty, crossFrom, label }: { value: number; tone: Tone; splitAt?: number; tone2?: Tone; highlightEmpty?: boolean; crossFrom?: number; label?: ReactNode }) {
  return (
    <div>
      <TenFrameGroup value={value} tone={tone} splitAt={splitAt} tone2={tone2} highlightEmpty={highlightEmpty} crossFrom={crossFrom} />
      <ReadAloud as="p" style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: 700, margin: "4px 0 0" }}>
        {label ?? value}
      </ReadAloud>
    </div>
  );
}

const Sign = ({ children }: { children: string }) => <span style={{ fontSize: "1.9rem", fontWeight: 700 }}>{children}</span>;

const Equations = ({ children }: { children: ReactNode }) => <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>{children}</div>;

const pictureRow = { gap: 24, alignItems: "center" } as const;

/** big + small on ten-frames, in the order written: the bigger number in tone a, the smaller in tone b. */
function AddPicture({ first, second, lightBig }: { first: number; second: number; lightBig?: boolean }) {
  const big = Math.max(first, second);
  const frame = (n: number) => (n === big ? <Frame value={n} tone="a" highlightEmpty={lightBig} /> : <Frame value={n} tone="b" />);
  return (
    <div className="control-row" style={pictureRow}>
      {frame(first)}
      <Sign>+</Sign>
      {frame(second)}
    </div>
  );
}

/**
 * The ten is made, moving (MG2 U2/U3 moving help, 2026-11-28): the Explore's
 * Keep / Break apart picture, played once ("once") or held at its end
 * ("end"). `total`: the equation above and the two steps below appear in
 * turn ("8 + 2 = 10", then "10 + 4 = 14"), as in Unit 5.
 */
function MakeTenPlay({ big, small, run, total, restHidden }: { big: number; small: number; run: Run; total?: boolean; restHidden?: boolean }) {
  const { addToA, remainder, total: sum } = makeTenBreakdown(big, small);
  return (
    <KeepBreakFrames
      key={`${big}-${small}-${run}`}
      big={big}
      small={small}
      run={run}
      sum={total}
      restHidden={restHidden}
      strips={
        total
          ? [
              <EquationStrip key="ten" tokens={[{ value: big, tone: "a" }, "+", { value: addToA, tone: "b" }, "=", 10]} />,
              <EquationStrip key="rest" tokens={[10, "+", { value: remainder, tone: "c" }, "=", sum]} />,
            ]
          : undefined
      }
    />
  );
}

/** CFU "show it" plays once; once answered, the after state stays. */
const showRun = (m: CheckMode): Run => (m === "show" ? "once" : "end");

function MakeTenCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        // The core trap: the bigger number is written SECOND, so "always break
        // apart the second number" is wrong here. 9 is drawn in the bigger
        // number's color (tone a), as in Explore. Typed, not a two-button
        // pick: one wrong tap would leave only the answer (C2-01).
        (done) => (
          <TypeCheck
            n={1}
            prompt="6 + 9. Which number do you break apart?"
            answer={6}
            tone="b"
            // Finish the problem (Mr. Lee 2026-11-30): show it no longer plays the make-ten
            // (it gave away "1 more"); the steps on the right do that, then the total.
            picture={(m) => <AddPicture first={6} second={9} lightBig={m === "wrong" || m === "show"} />}
            nudge="Not yet. Keep the bigger number whole."
            why={{ 9: "Not yet. Keep the bigger number whole." }}
            showText="Watch: 9 is closer to 10. Keep 9 whole. Break apart the 6."
            praise="Yes! Keep 9 whole. Break apart 6."
            look={LOOK.keep}
            then={[
              {
                prompt: "9 needs how many more to make 10?",
                answer: 1,
                tone: "b",
                picture: (m) => (m === "show" || m === "done" ? <MakeTenPlay big={9} small={6} run={showRun(m)} /> : <AddPicture first={6} second={9} lightBig={m === "wrong"} />),
                nudge: "Count the empty boxes.",
                why: { 6: "Keep 9 whole. Count its empty boxes.", 9: "Count the empty boxes.", 10: "Count just the empty boxes." },
                showText: "Watch: 1 box is empty. 1 from the 6 fills it.",
                praise: "Yes! 9 and 1 make 10.",
              },
              {
                prompt: "So 6 + 9 = ?",
                answer: 15,
                tone: "c",
                picture: (m) =>
                  m === "show" || m === "done" ? (
                    <MakeTenPlay big={9} small={6} run={showRun(m)} total />
                  ) : (
                    <div className="control-row" style={pictureRow}>
                      <Frame value={9} tone="a" highlightEmpty={m === "wrong"} />
                      <Sign>+</Sign>
                      <Frame value={6} tone="b" splitAt={1} tone2="c" />
                      <Bond whole={6} parts={[{ value: 1, tone: "b" }, { value: 5, tone: "c" }]} />
                    </div>
                  ),
                nudge: "Fill the ten first. Then add the rest.",
                why: { 5: "That is the rest. Add it to 10.", 10: "That is the ten. Add the rest too.", 14: "9 and 1 make 10. Then 5 more." },
                showText: "Watch: 9 and 1 make 10. 5 more is 15.",
                praise: "Yes! 6 + 9 = 15.",
                look: LOOK.bond,
              },
            ]}
            onComplete={done}
          />
        ),
        // Finish the problem (Mr. Lee 2026-12-01): the old checks 2 and 3 are one question now,
        // with the missing middle step "6 is 2 and how many more?" on the right.
        // The 4 stays a "?" (bond and break-apart frame) until that step asks for it.
        (done) => (
          <TypeCheck
            n={2}
            prompt="8 + 6. How many more does 8 need to make 10?"
            answer={2}
            tone="b"
            picture={(m) => (m === "show" || m === "done" ? <MakeTenPlay big={8} small={6} run={showRun(m)} restHidden /> : <AddPicture first={8} second={6} lightBig={m === "wrong"} />)}
            nudge="Count the empty boxes."
            why={{ 6: "Keep 8 whole. Count its empty boxes." }}
            showText="Watch: 2 boxes are empty. 2 from the 6 fill them."
            praise="Yes! 8 and 2 make 10."
            look={LOOK.bond}
            then={[
              {
                prompt: "6 is 2 and how many more?",
                answer: 4,
                tone: "c",
                picture: (m) =>
                  m === "show" || m === "done" ? (
                    <div className="control-row" style={pictureRow}>
                      <Frame value={6} tone="b" splitAt={2} tone2="c" />
                      <Bond whole={6} parts={[{ value: 2, tone: "b" }, { value: 4, tone: "c" }]} />
                    </div>
                  ) : (
                    <div className="control-row" style={pictureRow}>
                      <Frame value={6} tone="b" splitAt={2} tone2="c" />
                      <Bond whole={6} parts={[{ value: 2, tone: "b" }, { value: null, tone: "c" }]} />
                    </div>
                  ),
                nudge: "2 fill the ten. Count the rest.",
                why: { 6: "Count just the rest.", 2: "2 fill the ten. How many are left?", 8: "Count just the rest of the 6." },
                showText: "Watch: 6 is 2 and 4.",
                praise: "Yes! 6 is 2 and 4.",
              },
              {
                prompt: "So 8 + 6 = ?",
                answer: 14,
                tone: "c",
                picture: (m) =>
                  m === "show" || m === "done" ? (
                    <MakeTenPlay big={8} small={6} run={showRun(m)} total />
                  ) : (
                    <div className="control-row" style={pictureRow}>
                      <Frame value={8} tone="a" highlightEmpty={m === "wrong"} />
                      <Sign>+</Sign>
                      <Frame value={6} tone="b" splitAt={2} tone2="c" />
                      <Bond whole={6} parts={[{ value: 2, tone: "b" }, { value: 4, tone: "c" }]} />
                    </div>
                  ),
                nudge: "Fill the ten first. Then add the rest.",
                why: { 4: "That is the rest. Add it to 10.", 10: "That is the ten. Add the rest too." },
                showText: "Watch: 8 and 2 make 10. 4 more is 14.",
                praise: "Yes! 8 + 6 = 14.",
                look: LOOK.bond,
              },
            ]}
            onComplete={done}
          />
        ),
        // A NEW fact: making ten works again, not one memorized answer.
        (done) => (
          <TypeCheck
            n={3}
            prompt="7 + 5. Make 10. What is the total?"
            answer={12}
            tone="c"
            picture={(m) => (m === "show" || m === "done" ? <MakeTenPlay big={7} small={5} run={showRun(m)} total /> : <AddPicture first={7} second={5} lightBig={m === "wrong"} />)}
            nudge="Keep 7 whole. Fill the ten first."
            why={{ 2: "That is the rest. Add it to 10.", 10: "That is the ten. Add the rest too." }}
            showText="Watch: 3 from the 5 fill the ten. 2 more is 12."
            praise="Yes! Making ten works again."
            look={LOOK.any}
            onComplete={done}
          />
        ),
        // The same idea for taking away: get to 10 first.
        // Finish the problem (Mr. Lee 2026-12-01): the old checks 5 and 6 are one question;
        // the two middle steps (5 is 3 and 2; take 2 more) come on the right, then the total.
        (done) => (
          <TypeCheck
            n={4}
            prompt="13 − 5. Get to 10 first. How many do you take away first?"
            answer={3}
            tone="b"
            picture={(m) =>
              m === "ask" ? <Frame value={13} tone="c" /> : m === "wrong" ? <Frame value={13} tone="c" splitAt={10} tone2="b" /> : <GetToTenPlayer start={13} take={5} toTen run={showRun(m)} />
            }
            nudge="How many are past 10?"
            why={{ 5: "Take away just enough to get to 10." }}
            showText="Watch: 3 are past 10. Take those 3 away."
            praise="Yes! 13 − 3 = 10."
            look={LOOK.sub}
            then={[
              {
                prompt: "3 and how many more make 5?",
                answer: 2,
                tone: "a",
                picture: (m) => (
                  <div className="control-row" style={pictureRow}>
                    <Frame value={13} tone="c" splitAt={10} tone2="b" crossFrom={10} />
                    <Bond whole={5} parts={[{ value: 3, tone: "b" }, { value: m === "show" || m === "done" ? 2 : null, tone: "a" }]} />
                  </div>
                ),
                nudge: "Take away 5 in all. 3 are done.",
                why: { 3: "3 are done. How many more make 5?", 5: "5 is the whole. Find the other part.", 8: "Find the part. 3 and what make 5?" },
                showText: "Watch: 3 and 2 make 5.",
                praise: "Yes! 3 and 2 make 5.",
                // Watch round 1 C1-05: the Watch's 16 − 7 (right) shows 16, 6, 10, 1, 9, never 2 or 8.
                look: LOOK.sub,
              },
              {
                prompt: "You took away 3. How many more do you take away?",
                answer: 2,
                tone: "a",
                picture: (m) => (
                  <div className="control-row" style={pictureRow}>
                    <Frame value={13} tone="c" splitAt={10} tone2="b" crossFrom={m === "show" || m === "done" ? 8 : 10} />
                    <Bond whole={5} parts={[{ value: 3, tone: "b" }, { value: 2, tone: "a" }]} />
                  </div>
                ),
                nudge: "Look at the bond. 5 is 3 and 2.",
                why: { 3: "You took those 3 already.", 5: "3 are gone already. Take the rest of the 5.", 10: "That is what is left. How many more go away?" },
                showText: "Watch: take away 2 more from the ten.",
                praise: "Yes! Take away 2 more.",
                look: LOOK.sub,
              },
              {
                prompt: "So 13 − 5 = ?",
                answer: 8,
                tone: "c",
                picture: (m) =>
                  m === "show" || m === "done" ? (
                    <GetToTenPlayer start={13} take={5} run={showRun(m)} />
                  ) : (
                    <div className="control-row" style={pictureRow}>
                      <Frame value={13} tone="c" splitAt={10} tone2="b" crossFrom={8} />
                      <Bond whole={5} parts={[{ value: 3, tone: "b" }, { value: 2, tone: "a" }]} />
                    </div>
                  ),
                nudge: "You got to 10. Then take away 2.",
                why: { 10: "Take away the 2 too.", 18: "Take away. Don't add.", 2: "2 go away. How many are left?" },
                showText: "Watch: take away 3 to get to 10. Then take away 2 more.",
                praise: "Yes! 13 − 5 = 8.",
                look: LOOK.sub,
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

/**
 * Watch (MG2 Explore Watch plan, Mr. Lee 2026-12-03): two examples side by side,
 * both moving, voices take turns (left first), and a 3rd tab for a different idea.
 *   - Left: make 10 to add, written 4 + 7 (Watch round 1 C1-02, Mr. Lee 2026-12-03): the boxes
 *     start in written order and swap ("Keep the bigger number whole: 7"), so the kept number
 *     comes SECOND, as in Check Q1 (6 + 9). 7 needs 3; 4 is 3 and 1; 11. Spoken step captions
 *     (C1-01). Look heres mt-keep (Q1 "which do you break apart?", answer 6) and mt-bond
 *     (Q1 total 15, Q2 2 and 14).
 *   - Right: get to 10 to take away 16 − 7 (take 6, then 1; 9). Look here mt-sub (Q4 and its
 *     three follow-ups: 3, 2, 2, 8).
 *   - Tab "Same total": 6 + 7 → 5 + 8 → 4 + 9, the total stays 13 (no Look here). Same way as
 *     Now you try's "➡️ Move one over" (E1-05). It plays once after the pair (shared carousel, C1-03).
 * None shows its Look-here question's answer (6, 15, 2, 14 · 3, 2, 8). Say lines give the
 * strategy, not the result: the picture finds it (C1-15).
 */
function WatchCarousel() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Add and take away"
      examples={[
        {
          id: "add",
          label: "Make 10 to add",
          spot: "mt-keep",
          moreSpots: [{ spot: "mt-bond" }],
          // E1-02: says why 7 is kept (the mt-keep question). C1-15: no total here; the picture finds it.
          // E2-04: same words as the spoken caption ("Break apart 4.").
          say: seqTones("4 + 7. 7 is closer to 10. Keep 7 whole. Break apart 4.", [
            [4, "b"],
            [7, "a"],
            [7, "a"],
            [10, "plain"],
            [7, "a"],
            [4, "b"],
          ]),
          render: (p) => (
            <>
              <SideTitle>Make 10 to add</SideTitle>
              <KeepBreakFrames
                big={7}
                small={4}
                smallFirst
                captions
                sum
                strips={[
                  <EquationStrip key="ten" tokens={[{ value: 7, tone: "a" }, "+", { value: 3, tone: "b" }, "=", 10]} />,
                  <EquationStrip key="rest" tokens={[10, "+", { value: 1, tone: "c" }, "=", 11]} />,
                ]}
                {...p}
              />
            </>
          ),
        },
        {
          id: "sub",
          label: "Get to 10 to take away",
          spot: "mt-sub",
          // C1-15: the strategy only; the picture's last caption gives 16 − 7 = 9.
          say: seqTones("16 − 7. Take away 6 to get to 10. Then take away 1 more.", [
            [16, "c"],
            [7, "b"],
            [6, "b"],
            [10, "plain"],
            [1, "a"],
          ]),
          render: (p) => (
            <>
              <SideTitle>Get to 10 to take away</SideTitle>
              <GetToTenPlayer start={16} take={7} {...p} />
            </>
          ),
        },
        {
          id: "same",
          label: "Same total",
          // E1-05: the same way as Now you try's "➡️ Move one over" (green gives one to orange).
          say: seqTones("Move one over. Then one more. 6 + 7 = 4 + 9. The total stays 13.", [
            [6, "a"],
            [7, "b"],
            [4, "a"],
            [9, "b"],
            [13, "c"],
          ]),
          render: (p) => <SameTotalPlayer a1={6} b1={7} a3={4} {...p} />,
        },
      ]}
    />
  );
}

/** A Watch side's name above its picture (E1-09: the Look-here labels use these words). */
const SideTitle = ({ children }: { children: ReactNode }) => <p style={{ margin: "0 0 4px", fontWeight: 800 }}>{children}</p>;

/**
 * "Now you try" picture (Mr. Lee decision 1, 2026-12-03): no loop. A number
 * change plays it once, quietly (captions on screen, not spoken), and holds
 * the end; ▶️ Play replays it with the voice.
 */
function useNowPlay() {
  const p = usePlayer();
  // The run whose play has finished: the bond's rest and the two strips show only then (C1-06).
  const [doneRun, setDoneRun] = useState(-1);
  return {
    p,
    quiet: () => {
      p.play();
      p.hush();
    },
    done: doneRun === p.run,
    props: {
      playing: p.playing,
      keepEnd: true,
      onFinished: () => {
        setDoneRun(p.run);
        p.stop();
      },
    },
  };
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [mode, setMode] = useState<"add" | "subtract" | "same">("add");
  // Not the Watch's 7 + 4 / 16 − 7. 9 + 4 never shows mt-any's answer (Q3: 12).
  const [a, setA] = useState(9);
  const [b, setB] = useState(4);
  const [start, setStart] = useState(14);
  const [sub, setSub] = useState(6);
  // "Same total": two bonds with the same whole (not the CFU's 8 + 6 or 7 + 5),
  // starting where "Move one over" works both ways.
  const [s1, setS1] = useState(6);
  const [s2, setS2] = useState(5);
  const [moved, setMoved] = useState(0);
  // "Move one over / back" plays one counter hopping between the parts; the Total stays (all6 C1-06).
  const [move, setMove] = useState<MoveOne | null>(null);
  const moveSeq = useRef(0);
  const now = useNowPlay();
  const moveOne = (dir: 1 | -1) => {
    now.p.stop();
    moveSeq.current += 1;
    setMove({ id: moveSeq.current, fromGreen: s1 - moved, fromOrange: s2 + moved });
    setMoved((m) => m + dir);
  };
  /** A number (or the mode) changed: play the new picture once, quietly. */
  const change = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    now.quiet();
  };

  const addBreak = makeTenBreakdown(a, b);
  const subBreak = subtractThroughTenBreakdown(start, sub);
  const sameTotal = s1 + s2;
  // mt-any (Q3 "7 + 5. Make 10. What is the total?") stays here, on "Try new numbers":
  // switch to adding and play once with the voice. Numbers that make 12 go back to 9 + 4,
  // so the Look here never shows Q3's answer. The other ids open the Watch above.
  useLookHereRequest((id) => {
    if (id !== "mt-any") return;
    setMode("add");
    if (a + b === 12) {
      setA(9);
      setB(4);
    }
    now.p.playOnceAfterScroll();
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCarousel />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Show"
          value={mode}
          onChange={change(setMode)}
          options={[
            { id: "add", label: "Making ten" },
            { id: "subtract", label: "Get to 10 first" },
            { id: "same", label: "Same total" },
          ]}
        />
        {!introActive && (
          <button
            type="button"
            className="btn ghost"
            style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined}
            onClick={() => setShowCheck((v) => !v)}
          >
            Check for Understanding
          </button>
        )}
      </div>

      <div ref={now.p.rootRef} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {mode === "add" && (
          <>
            <div {...lookHereSpot("mt-any")}>
              {/* Every pair here makes a ten: the total is 11 or more, so the
                  smaller number always has some left after filling the ten.
                  Each stepper's range comes from the other, so nothing is
                  ever rounded into range. */}
              <div className="control-row" data-readaloud-part>
                <Stepper label="Bigger number" value={a} min={Math.max(6, b + 1, 11 - b)} max={9} step={1} onChange={change(setA)} tone="a" />
                <Stepper label="Smaller number" value={b} min={11 - a} max={a - 1} step={1} onChange={change(setB)} tone="b" />
              </div>
              <ReadAloud as="p" className="muted small" data-look-here-key>
                Try new numbers. Making ten works every time.
              </ReadAloud>
            </div>
            <div>
              {/* Keep box (solid, big frame) vs Break box (dashed, small frame); the moving part hops into the ten once. */}
              {/* The equation above, "?" until the ten is made (all6 C1-11). Spoken step captions on ▶️ Play (C1-01). */}
              <SpeakSteps on={now.p.speak}>
                <KeepBreakFrames key={`${a}-${b}-${now.p.run}`} big={a} small={b} sum captions {...now.props} />
              </SpeakSteps>
              <ReadAloud as="p" className="muted small">
                Keep the bigger number whole. It is closer to 10. Break apart the smaller number.
              </ReadAloud>
            </div>
            <div>
              {/* C1-06: the bond's parts are "?" and the two steps wait until the picture has made the ten. */}
              <div className="control-row" style={{ gap: 32, alignItems: "center" }} data-readaloud-part>
                <Bond
                  whole={b}
                  parts={[
                    { value: now.done ? addBreak.addToA : null, tone: "b" },
                    { value: now.done ? addBreak.remainder : null, tone: "c" },
                  ]}
                />
                {now.done && (
                  <Equations>
                    <EquationStrip tokens={[{ value: a, tone: "a" }, "+", { value: addBreak.addToA, tone: "b" }, "=", addBreak.ten]} />
                    <EquationStrip tokens={[addBreak.ten, "+", { value: addBreak.remainder, tone: "c" }, "=", addBreak.total]} />
                  </Equations>
                )}
              </div>
              <ReadAloud as="p" className="muted small">
                This is a number bond. The top is the total. The two circles are its parts.
              </ReadAloud>
              <ReadAloud as="p" className="muted small">
                Fill the ten first. Then add the rest.
              </ReadAloud>
            </div>
          </>
        )}
        {mode === "subtract" && (
          <>
            {/* Every pair here goes past 10: take away more than the ones past 10. */}
            <div className="control-row" data-readaloud-part>
              <Stepper label="Start" value={start} min={11} max={Math.min(19, 9 + sub)} step={1} onChange={change(setStart)} tone="c" />
              <Stepper label="Take away" value={sub} min={(start % 10) + 1} max={9} step={1} onChange={change(setSub)} tone="b" />
            </div>
            <div>
              <SpeakSteps on={now.p.speak}>
                <GetToTenPlayer key={`${start}-${sub}-${now.p.run}`} start={start} take={sub} {...now.props} />
              </SpeakSteps>
              <div className="control-row" style={{ gap: 32, alignItems: "center" }} data-readaloud-part>
                <Bond
                  whole={sub}
                  parts={[
                    { value: now.done ? subBreak.toTen : null, tone: "b" },
                    { value: now.done ? subBreak.remainder : null, tone: "a" },
                  ]}
                />
                {now.done && (
                  <Equations>
                    <EquationStrip tokens={[{ value: start, tone: "c" }, "−", { value: subBreak.toTen, tone: "b" }, "=", subBreak.ten]} />
                    <EquationStrip tokens={[subBreak.ten, "−", { value: subBreak.remainder, tone: "a" }, "=", subBreak.total]} />
                  </Equations>
                )}
              </div>
              <ReadAloud as="p" className="muted small">
                Take away to get to 10 first. Then take away the rest.
              </ReadAloud>
            </div>
          </>
        )}
        {mode === "same" && (
          <>
            <div className="control-row" data-readaloud-part>
              <Stepper
                label="First number"
                value={s1}
                min={1}
                max={Math.min(9, 18 - s2)}
                step={1}
                onChange={(v) => {
                  setS1(v);
                  setMoved(0);
                  setMove(null);
                  now.quiet();
                }}
                tone="a"
              />
              <Stepper
                label="Second number"
                value={s2}
                min={1}
                max={Math.min(9, 18 - s1)}
                step={1}
                onChange={(v) => {
                  setS2(v);
                  setMoved(0);
                  setMove(null);
                  now.quiet();
                }}
                tone="b"
              />
            </div>
            {/* Part + Part = Total, joining once; a move plays one counter hopping over, then the join plays once, quietly. */}
            <SpeakSteps on={now.p.speak}>
              <PutTogetherPicture
                key={now.p.run}
                green={s1 - moved}
                orange={s2 + moved}
                move={move}
                onMoveDone={() => {
                  setMove(null);
                  now.quiet();
                }}
                {...now.props}
              />
            </SpeakSteps>
            <div className="control-row" style={{ gap: 32, alignItems: "center" }} data-readaloud-part>
              <Bond
                whole={sameTotal}
                parts={[
                  { value: s1, tone: "a" },
                  { value: s2, tone: "b" },
                ]}
              />
              <Bond
                whole={sameTotal}
                parts={[
                  { value: s1 - moved, tone: "a" },
                  { value: s2 + moved, tone: "b" },
                ]}
              />
            </div>
            <div className="control-row" data-readaloud-part>
              {/* Gray out at the edges instead of rounding: a part stays 1 to 9. */}
              <button type="button" className="btn primary" disabled={s1 - moved <= 1 || s2 + moved >= 9} onClick={() => moveOne(1)}>
                ➡️ Move one over
              </button>
              <button type="button" className="btn ghost" disabled={s2 + moved <= 1 || s1 - moved >= 9} onClick={() => moveOne(-1)}>
                ⬅️ Move one back
              </button>
            </div>
            <EquationStrip tokens={[{ value: s1, tone: "a" }, "+", { value: s2, tone: "b" }, "=", { value: s1 - moved, tone: "a" }, "+", { value: s2 + moved, tone: "b" }]} />
            <ReadAloud as="p" className="muted small">
              Move one over. The total stays the same.
            </ReadAloud>
          </>
        )}
        <div className="control-row" data-readaloud-part>
          <PlayStopButton
            playing={now.p.playing}
            onClick={() => {
              if (now.p.playing) now.p.pause();
              else {
                setMove(null);
                now.p.play();
              }
            }}
          />
        </div>
      </div>
      {/* Below the picture, so students explore first, then check. The Check waits on a first visit
          until the left Watch example has played ("Watch first", shared). */}
      {(introActive || showCheck) && <MakeTenCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "makeTenNearTen" | "makeTenLargerGap" | "subtractBridge" | "equivalentSum";
const BUCKETS: Bucket[] = ["makeTenNearTen", "makeTenLargerGap", "subtractBridge", "equivalentSum"];

/** Show me on this step: the moving picture plays once (MG2 U2/U3 moving help). */
const showing = (help: VisualHelp | undefined, i: number) => !!help?.showMe && help.step === i;

/**
 * big + small (big > small, total past 10), written in either order (the
 * smaller number first half the time — the CFU's trap). Step 1 asks which
 * number to break apart; the ten is always filled by the bigger number.
 */
function makeTenAdditionProblem(big: number, small: number, bucket: Bucket): Problem {
  const { gap, remainder, total } = makeTenBreakdown(big, small);
  const smallFirst = Math.random() < 0.5;
  const [x, y] = smallFirst ? [small, big] : [big, small];
  const frame = (n: number, lightBig: boolean, split: boolean) =>
    n === big ? <Frame value={big} tone="a" highlightEmpty={lightBig} /> : <Frame value={small} tone="b" splitAt={split ? gap : undefined} tone2="c" />;
  return {
    title: "Making ten",
    bucket,
    story: `Find ${x} + ${y}. Make 10.`,
    visual: (done: number, help?: VisualHelp) => {
      // Step 3's "Show me" (and the finished picture): the ten is MADE, then the rest is added.
      if (showing(help, 2) || done >= 3) return <MakeTenPlay big={big} small={small} run={showing(help, 2) ? "once" : "end"} total />;
      // Step 2's "Show me": the empty boxes fill from the smaller number.
      if (showing(help, 1)) return <MakeTenPlay big={big} small={small} run="once" />;
      // After the gap is found: the smaller number split into "fills the ten" + "the rest".
      const split = done >= 2;
      return (
        <div className="control-row" style={pictureRow} data-readaloud-part>
          {/* Help ladder: light up the bigger number's empty boxes. */}
          {frame(x, pointing(help, 0) || pointing(help, 1) || pointing(help, 2), split)}
          <Sign>+</Sign>
          {frame(y, pointing(help, 0) || pointing(help, 1) || pointing(help, 2), split)}
          {split && (
            <Bond
              whole={small}
              parts={[
                { value: gap, tone: "b" },
                { value: remainder, tone: "c" },
              ]}
            />
          )}
        </div>
      );
    },
    steps: [
      choice(
        { prompt: `${x} + ${y}. Which number do you break apart?`, hint: "Keep the bigger number whole. It is closer to 10.", explain: `Break apart ${small}. Keep ${big} whole.` },
        String(small),
        [String(big)] // misconception: breaking apart the number written second
      ),
      {
        kind: "number",
        prompt: `How many more does ${big} need to make 10?`,
        hint: "Count the empty boxes.",
        showMe: `${big} fills ${big} boxes. ${gap} ${gap === 1 ? "box is" : "boxes are"} empty. ${gap} from the ${small} ${gap === 1 ? "fills it" : "fill them"}.`,
        showMeHoldMs: keepBreakMs(big),
        explain: `${big} + ${gap} = 10.`,
        answer: gap,
        tone: "b",
      },
      {
        kind: "number",
        prompt: `So ${x} + ${y} = ?`,
        hint: "Fill the ten first. Then add the rest.",
        showMe: `${big} and ${gap} make 10. ${remainder} more is ${total}.`,
        showMeHoldMs: keepBreakMs(big, true),
        explain: `${big} + ${gap} = 10. 10 + ${remainder} = ${total}.`,
        answer: total,
      },
    ],
    wrapUp: `${x} + ${y} = ${total}. ${big} + ${gap} = 10, then 10 + ${remainder} = ${total}.`,
  };
}

/** "9, 8, 7": the numbers you say counting back from `from` to `to`. */
const countDown = (from: number, to: number) => Array.from({ length: from - to }, (_, k) => from - k - 1).join(", ");

function subtractBridgeProblem(): Problem {
  let start = 0;
  let sub = 0;
  do {
    start = randInt(11, 18);
    sub = randInt(2, 9);
  } while (start % 10 >= sub || start - sub < 0);
  const { toTen, remainder, ten, total } = subtractThroughTenBreakdown(start, sub);
  return {
    title: "Get to 10 first",
    bucket: "subtractBridge",
    story: `Find ${start} − ${sub}. Get to 10 first.`,
    visual: (done: number, help?: VisualHelp) =>
      // Show me, moving: step 1 gets to 10 first; step 3 plays it all (and the finished picture holds it).
      showing(help, 0) ? (
        <GetToTenPlayer start={start} take={sub} toTen run="once" />
      ) : showing(help, 2) || done >= 3 ? (
        <GetToTenPlayer start={start} take={sub} run={showing(help, 2) ? "once" : "end"} />
      ) : (
        <div className="control-row" style={pictureRow} data-readaloud-part>
          {/* Help ladder: color the ones past 10 when the student is stuck on step 1.
            Taking away, shown: once the jump down to 10 is found (or shown),
            the ones past 10 are crossed out; step 3's "Show me" and the
            finished picture cross out the rest too, so what's left is the answer. */}
          <Frame value={start} tone="c" splitAt={done >= 1 || pointing(help, 0) ? ten : undefined} tone2="b" crossFrom={done >= 3 ? total : done >= 1 ? ten : undefined} />
          <Bond
            whole={sub}
            parts={[
              { value: done >= 1 ? toTen : null, tone: "b" },
              { value: done >= 2 ? remainder : null, tone: "a" },
            ]}
          />
        </div>
      ),
    steps: [
      {
        kind: "number",
        prompt: `How many do you take away to get to 10?`,
        hint: `How many are past 10 in ${start}?`,
        showMe: `${start} is 10 and ${toTen} more. Take away ${toTen} to get to 10.`,
        showMeHoldMs: getToTenMs(start, sub, true),
        explain: `${start} − ${toTen} = ${ten}.`,
        answer: toTen,
        tone: "b",
      },
      { kind: "number", prompt: `${toTen} and how many more make ${sub}?`, hint: `${sub} − ${toTen} = ?`, explain: `${sub} − ${toTen} = ${remainder}. Take away ${remainder} more.`, answer: remainder },
      {
        kind: "number",
        prompt: `${ten} − ${remainder} = ?`,
        hint: "Start at 10. Take away the rest.",
        showMe: `Take away ${toTen} to get to 10. Then take away ${remainder} more: ${countDown(10, total)}.`,
        showMeHoldMs: getToTenMs(start, sub),
        explain: `${ten} − ${remainder} = ${total}, so ${start} − ${sub} = ${total}.`,
        answer: total,
      },
    ],
    wrapUp: `${start} − ${sub} = ${total}. ${start} − ${toTen} = 10, then 10 − ${remainder} = ${total}.`,
  };
}

function equivalentSumProblem(): Problem {
  let a1 = 0;
  let b1 = 0;
  let k = 0;
  let a2 = 0;
  let b2 = 0;
  // Step 3 uses a different first number again, so its answer can't be copied.
  const thirdsFor = (t: number) => Array.from({ length: 9 }, (_, i) => i + 1).filter((n) => n !== a1 && n !== a2 && t - n >= 1 && t - n <= 9);
  do {
    a1 = randInt(2, 8);
    b1 = randInt(2, 9);
    k = [-3, -2, -1, 1, 2, 3][randInt(0, 5)];
    a2 = a1 + k;
    b2 = a1 + b1 - a2;
    // b1 differs from a1 and a2, so "What happens to {b1}?" can only mean one number.
  } while (a2 < 1 || a2 > 9 || b2 < 1 || b2 > 9 || a1 + b1 > 18 || b1 === a1 || b1 === a2 || thirdsFor(a1 + b1).length === 0);
  const total = a1 + b1;
  const thirds = thirdsFor(total);
  const a3 = thirds[randInt(0, thirds.length - 1)];
  const b3 = total - a3;
  const absK = Math.abs(k);
  const bigger = k > 0;
  return {
    title: "Same total",
    bucket: "equivalentSum",
    story: `${a1} + ${b1} = ${a2} + ☐`,
    // Two bonds, same whole: the parts change, the whole doesn't.
    visual: (done: number, help?: VisualHelp) => (
      <div className="control-row" style={pictureRow} data-readaloud-part>
        <Bond
          whole={total}
          parts={[
            { value: a1, tone: "a" },
            { value: b1, tone: "b" },
          ]}
        />
        <Bond
          whole={total}
          parts={[
            { value: a2, tone: "a" },
            { value: done >= 2 ? b2 : null, tone: "b" },
          ]}
        />
        {/* Step 3's Show me: "Move one over" played on the bond, from a1 + b1 to a3 + b3. */}
        {showing(help, 2) ? (
          <SameTotalPlayer a1={a1} b1={b1} a3={a3} run="once" />
        ) : (
          done >= 2 && (
            <Bond
              whole={total}
              parts={[
                { value: a3, tone: "a" },
                { value: done >= 3 ? b3 : null, tone: "b" },
              ]}
            />
          )
        )}
      </div>
    ),
    steps: [
      choice(
        {
          prompt: `${a1} got ${absK} ${bigger ? "bigger" : "smaller"}. It is ${a2} now. What happens to ${b1}?`,
          hint: "Move one over. The total stays the same.",
          explain: `The total stays the same. ${b1} gets ${bigger ? "smaller" : "bigger"} by ${absK}.`,
        },
        `It gets ${bigger ? "smaller" : "bigger"} by ${absK}`,
        [`It gets ${bigger ? "bigger" : "smaller"} by ${absK}`, "It stays the same"]
      ),
      { kind: "number", prompt: `${a1} + ${b1} = ${a2} + ☐. What number goes in the box?`, hint: `Make ${b1} ${bigger ? "smaller" : "bigger"} by ${absK}.`, explain: `${a2} + ${b2} = ${total}, the same as ${a1} + ${b1}.`, answer: b2 },
      {
        kind: "number",
        prompt: `Now ${a3} + ☐ = ${total}. What number goes in the box?`,
        hint: "Move one over. The total stays the same.",
        showMe: `${a1} + ${b1} = ${total}. Move ${Math.abs(a3 - a1)} ${a3 > a1 ? "back" : "over"}: ${a3} + ${b3} = ${total}.`,
        showMeHoldMs: sameTotalMs(a1, a3),
        explain: `${a3} + ${b3} = ${total}.`,
        answer: b3,
      },
    ],
    wrapUp: `${a1} + ${b1} = ${a2} + ${b2} = ${a3} + ${b3}. The total stays ${total}.`,
  };
}

function makeTenProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "makeTenNearTen") {
    const big = randInt(8, 9);
    const gap = 10 - big;
    // gap + 1: a real leftover. big − 1: always break apart the SMALLER number.
    const small = randInt(gap + 1, big - 1);
    return makeTenAdditionProblem(big, small, bucket);
  }

  if (bucket === "makeTenLargerGap") {
    const big = randInt(6, 7);
    const gap = 10 - big;
    const small = randInt(gap + 1, big - 1); // smaller than big: break apart the smaller number
    return makeTenAdditionProblem(big, small, bucket);
  }

  if (bucket === "subtractBridge") return subtractBridgeProblem();

  return equivalentSumProblem();
}

export const makingTenAndDecomposing: Unit = {
  id: "makingTenAndDecomposing",
  title: "Making Ten",
  goal: "Make 10 to add and take away.",
  standard: "1.OA.6",
  keyIdea: (
    <>
      <p>Keep the bigger number whole. Break apart the smaller number. Fill the ten first. Then add the rest.</p>
      <p>To take away, get to 10 first.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // A reasoning strategy to be re-derived each time, not a fact to memorize.
  problems: [{ label: "Making Ten", make: makeTenProblem, buckets: BUCKETS, bucketNames: { makeTenNearTen: "Make ten: close to 10", makeTenLargerGap: "Make ten: farther from 10", subtractBridge: "Get to 10 first", equivalentSum: "Same total" } }],
  requiredBuckets: BUCKETS,
  test: makingTenAndDecomposingTest,
};
