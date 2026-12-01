import { useState, type ReactNode } from "react";
import {
  EquationStrip,
  TenFrameGroup,
  ThreeGroups,
  KeepBreakFrames,
  GetToTenPlayer,
  JoinLoop,
  CountUpTo,
  CountOnPlayer,
  TakeAwayHelp,
  ThreeNumbersPicture,
  biggerFirst,
  countOnMs,
  countUpMs,
  takeAwayMs,
  threeMs,
  type JoinPart,
  type Quantity,
  type Tone,
} from "../diagrams";
import { C } from "../diagrams";
import { makeTenBreakdown, takeAwayHelp } from "../logic";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { fluencyFactsWithin20Test } from "./FluencyFactsWithin20Test";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { lookHereSpot, useLookHereRequest } from "../../../shared/lib/lookHere";

// ============================================================================
// SHARED LOGIC — the same function backs the Explore "add these first"
// picture and the Practice three-number problems, so they can't drift.
// ============================================================================

/** The two of three numbers that make 10 (0-based positions), or null. */
export function makeTenPair(nums: [number, number, number]): [number, number] | null {
  for (let i = 0; i < 3; i++) {
    for (let j = i + 1; j < 3; j++) {
      if (nums[i] + nums[j] === 10) return [i, j];
    }
  }
  return null;
}

/** "9, 10, 11" — the numbers you say counting from `from` to `to`. */
const countWords = (from: number, to: number) => {
  const dir = to > from ? 1 : -1;
  return Array.from({ length: Math.abs(to - from) }, (_, k) => from + (k + 1) * dir).join(", ");
};

/** A fact written big, with no dots: the picture before any help, so the fact is recalled, not counted. */
const Fact = ({ text }: { text: string }) => <div style={{ fontSize: "2.6rem", fontWeight: 800, letterSpacing: 1 }}>{text}</div>;

/**
 * a and b on their own ten-frames, in the order written. `byPosition`
 * (Within 10, u456 C1-08: the Explore's colors): the first green, the second
 * orange, the bigger marked "Start". Otherwise (past 10, the Explore's Keep /
 * Break apart colors): the bigger green, the smaller orange.
 */
function TwoFrames({ a, b, lightBig, byPosition }: { a: number; b: number; lightBig?: boolean; byPosition?: boolean }) {
  const big = Math.max(a, b);
  // Equal numbers: the first one plays "the bigger".
  const isBig = [a === big, b === big && a !== big];
  const frame = (n: number, k: number) => (
    <div style={{ width: 168, position: "relative" }}>
      {byPosition && isBig[k] && (
        <span style={{ position: "absolute", top: -14, left: 8, zIndex: 1, background: "var(--qa)", color: "#fff", fontWeight: 800, fontSize: 14, padding: "1px 10px", borderRadius: 999 }}>Start</span>
      )}
      <TenFrameGroup value={n} tone={byPosition ? (k === 0 ? "a" : "b") : isBig[k] ? "a" : "b"} highlightEmpty={isBig[k] && lightBig} />
      <p style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: 800, margin: "4px 0 0" }}>{n}</p>
    </div>
  );
  return (
    <div className="control-row" style={{ gap: 20, alignItems: "flex-start", paddingTop: byPosition ? 12 : 0 }}>
      {frame(a, 0)}
      {frame(b, 1)}
    </div>
  );
}

/** Past 10: the bigger number keeps its green (the Explore's Keep), the smaller is orange. */
const pastTenTones = (a: number, b: number): [Tone, Tone] => (a >= b ? ["a", "b"] : ["b", "a"]);

/** The three numbers' colors, by position: green, orange, blue (purple is the Total; C1-09). */
const THREE_TONES: Tone[] = ["a", "b", "d"];
const threeItems = (nums: number[]): Quantity[] => nums.map((n, k) => ({ id: "xyz"[k], n, tone: THREE_TONES[k] }));

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// K–1 design (shared/components/KCheck.tsx): one short question at a time,
// typed answers. Targets: adding three numbers (find two that make 10 first;
// any order gives the same total — 1.OA.2/1.OA.3), a within-10 fact typed
// (the fact shown big, dots only after a wrong try), making ten on a new
// fact, and taking away by adding (u456 C1-10). Each question gets a "Look
// here" pointer after its 2nd wrong try; "show it" (the Explore model,
// played once: C1-03) comes on the 3rd.

/** CFU "Look here" pointers: the Explore spot that teaches each question (shown after its 2nd miss). */
const LOOK = {
  pair: { target: "flu-pair", label: "Explore: three numbers, add two that make 10", say: "Look here. Find two numbers that make 10." },
  order: { target: "flu-order", label: "Explore: three numbers, any order", say: "Look here. Try a different order." },
  within: { target: "flu-within", label: "Explore: count on from the bigger number", say: "Look here. Count on from the bigger number." },
  makeTen: { target: "flu-make-ten", label: "Explore: make 10 first", say: "Look here. Make 10 first." },
  takeAdd: { target: "flu-take-add", label: "Explore: to take away, you can add", say: "Look here. Start at 8. Count on." },
  takeTen: { target: "flu-take-ten", label: "Explore: take away, get to 10 first", say: "Look here. Get to 10 first." },
};

/** 9 + 7 with the ten made and the rest a "?" (Q4's total step asks for it). */
const nineSeven = (run: "once" | "end") => <KeepBreakFrames key={run} big={9} small={7} run={run} restHidden />;
/** The same, with the rest shown (once Q4's "how many are left" step is answered, or its show-it). */
const nineSevenShown = (run: "once" | "end") => <KeepBreakFrames key={`shown-${run}`} big={9} small={7} run={run} />;

function FluencyCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="4 + 8 + 2. Which two do you add first?"
            picture={<ThreeGroups nums={[4, 8, 2]} />}
            // Show it: 8 drops in, 2 counts on to "10!" (the 4 is left out: the step on the right asks for the total).
            showPicture={<CountOnPlayer a={8} b={2} run="once" tones={["b", "d"]} />}
            options={[
              { id: "4+8", label: "4 + 8" },
              { id: "8+2", label: "8 + 2" },
              { id: "4+2", label: "4 + 2" },
            ]}
            answer="8+2"
            why={{ "4+8": "Find two numbers that make 10.", "4+2": "Find two numbers that make 10." }}
            showText="Watch: 8 and 2 make 10."
            praise="Yes! 8 + 2 = 10."
            look={LOOK.pair}
            // Finish the problem (Mr. Lee 2026-12-01): the old check 2 is now this step, on the right.
            then={[
              {
                prompt: "8 + 2 = 10. Now add the 4. What is the total?",
                answer: 14,
                tone: "c",
                picture: (m) =>
                  m === "show" || m === "done" ? (
                    <ThreeNumbersPicture items={threeItems([4, 8, 2])} pair={[1, 2]} moved={false} run={m === "show" ? "once" : "end"} />
                  ) : (
                    <ThreeGroups nums={[4, 8, 2]} pair={[1, 2]} />
                  ),
                nudge: "You have 10. Add the 4.",
                why: { 10: "That is the ten. Add the 4 too.", 4: "Add the 4 to the 10." },
                showText: "Watch: 8 + 2 = 10. 10 + 4 = 14.",
                praise: "Yes! 10 + 4 = 14.",
                look: LOOK.pair,
              },
            ]}
            onComplete={done}
          />
        ),
        // Any order (Mr. Lee 2026-12-01): 4 + 8 on the left, then add the 2 on the right,
        // then "Is it the same total?" (14 both ways, on purpose).
        (done) => (
          <TypeCheck
            n={2}
            prompt="4 + 8 + 2. This time add 4 + 8 first. 4 + 8 = ?"
            answer={12}
            tone="c"
            picture={(m) =>
              m === "show" || m === "done" ? <CountOnPlayer a={4} b={8} run={m === "show" ? "once" : "end"} tones={["a", "b"]} /> : <ThreeGroups nums={[4, 8, 2]} pair={[0, 1]} />
            }
            nudge="Start at 8. Add 4."
            why={{ 10: "Add 4 + 8 this time. Not 8 + 2.", 14: "That is all three. Add just 4 + 8 first.", 4: "Add 4 + 8." }}
            showText="Watch: start at 8. Add 4. 4 + 8 = 12."
            praise="Yes! 4 + 8 = 12."
            look={LOOK.order}
            then={[
              {
                prompt: "Now add the 2. What is the total?",
                answer: 14,
                tone: "c",
                picture: (m) =>
                  m === "show" || m === "done" ? (
                    <ThreeNumbersPicture items={threeItems([4, 8, 2])} pair={[1, 2]} first={[0, 1]} moved={false} run={m === "show" ? "once" : "end"} />
                  ) : (
                    <ThreeGroups nums={[4, 8, 2]} pair={[0, 1]} />
                  ),
                nudge: "You have 12. Add the 2.",
                why: { 12: "That is 4 + 8. Now add the 2.", 2: "Add the 2 to the 12." },
                showText: "Watch: 4 + 8 = 12. 12 + 2 = 14.",
                praise: "Yes! 12 + 2 = 14.",
              },
              {
                // Reworded (Mr. Lee 2026-12-01): "8 + 2 first gave 14" was hard to read.
                // Round 3 (C3-07 + E3-18): the new total isn't said, so the student compares their own two answers.
                prompt: "Before, you added 8 + 2 first. You got 14. Is the total the same this time?",
                answer: "yes",
                options: [
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ],
                nudge: "Before, you got 14. Look at your total now.",
                why: { no: "Before, you got 14. Look at your total now." },
                showText: "Watch: 14 and 14. The total is the same.",
                praise: "Yes! The same total. The order does not change it.",
              },
            ]}
            onComplete={done}
          />
        ),
        // Pairs that make 10 (Mr. Lee 2026-12-01; was 6 + 3): still a fact to know by heart
        // (1.OA.6), and the one making ten leans on. 4 is no other answer on this screen.
        // Help: the empty boxes of a ten-frame (subitize), not counting on.
        (done) => (
          <TypeCheck
            n={3}
            prompt="6 + ☐ = 10. What number goes in the box?"
            answer={4}
            tone="c"
            picture={(m) =>
              m === "ask" ? (
                <Fact text="6 + ☐ = 10" />
              ) : m === "wrong" ? (
                <TenFrameGroup value={6} tone="a" highlightEmpty />
              ) : (
                <TenFrameGroup value={10} tone="a" splitAt={6} tone2="c" />
              )
            }
            nudge="Look at the ten-frame. How many boxes are empty?"
            why={{ 6: "6 is already there. How many more make 10?", 10: "10 is the total. How many more does 6 need?", 16: "Don't add 6 and 10. 6 and what make 10?" }}
            showText="Watch: 4 boxes are empty. 6 and 4 make 10."
            praise="Yes! 6 + 4 = 10."
            onComplete={done}
          />
        ),
        // Make 10 for real (Mr. Lee 2026-12-01): the left asks how 9 makes 10, the right the total.
        (done) => (
          <TypeCheck
            n={4}
            prompt="9 + 7. Make 10 first. 9 needs how many more to make 10?"
            answer={1}
            tone="b"
            picture={(m) => (m === "show" || m === "done" ? nineSeven(m === "show" ? "once" : "end") : <TwoFrames a={9} b={7} lightBig={m === "wrong"} />)}
            nudge="Count the empty boxes."
            why={{ 7: "Keep 9 whole. Count its empty boxes.", 10: "Count just the empty boxes.", 2: "Count the empty boxes again." }}
            showText="Watch: 1 box is empty. 1 from the 7 fills it."
            praise="Yes! 9 + 1 = 10."
            look={LOOK.makeTen}
            then={[
              // In-between step (Mr. Lee 2026-12-01): what is left of the 7, before the total.
              // The picture keeps the rest a "?" until this step is answered.
              {
                prompt: "You took 1 from the 7 to make 10. How many are left?",
                answer: 6,
                tone: "c",
                picture: (m) => (m === "show" || m === "done" ? nineSevenShown(m === "show" ? "once" : "end") : nineSeven("end")),
                nudge: "1 went to the 9. Count the rest of the 7.",
                why: { 7: "1 went to the 9. How many are left?", 8: "Take 1 away from 7.", 1: "1 went to the 9. Look at the rest of the 7.", 10: "10 is the full ten. Look at the rest of the 7." },
                showText: "Watch: 7 is 1 and 6. 6 are left.",
                praise: "Yes! 7 is 1 and 6.",
                // C3-08: the Explore make-ten picture (8 + 5 by default) shows "small = 1 part + rest", not 7 = 1 + 6.
                look: LOOK.makeTen,
              },
              {
                prompt: "So 9 + 7 = ?",
                answer: 16,
                tone: "c",
                picture: (m) => (m === "show" || m === "done" ? <CountOnPlayer a={9} b={7} makeTen run={m === "show" ? "once" : "end"} /> : nineSevenShown("end")),
                nudge: "You have 10. Add the rest of the 7.",
                why: { 6: "That is the rest. Add it to 10.", 10: "That is the ten. Add the 6 too.", 17: "Just 1 fills the ten. 6 are left." },
                showText: "Watch: 9 + 1 = 10. 10 + 6 = 16.",
                praise: "Yes! 9 + 7 = 16.",
                look: LOOK.makeTen,
              },
            ]}
            onComplete={done}
          />
        ),
        // 14 − 9 by getting to 10 first, not counting (Mr. Lee 2026-12-01): take 4 to get
        // to 10, then 5 more (10 − 5 = 5, a fact). Not the Explore's 13 − 6.
        (done) => (
          <TypeCheck
            n={5}
            prompt="14 − 9 = ?"
            answer={5}
            tone="b"
            picture={(m) =>
              m === "ask" ? (
                <Fact text="14 − 9" />
              ) : m === "wrong" ? (
                <div style={{ width: 168 }}>
                  <TenFrameGroup value={14} tone="c" splitAt={10} tone2="b" />
                  <p style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: 800, margin: "4px 0 0" }}>14</p>
                </div>
              ) : (
                <GetToTenPlayer start={14} take={9} restAtOnce run={m === "show" ? "once" : "end"} />
              )
            }
            nudge="Get to 10 first. 4 are past 10."
            why={{ 23: "Take away. Get to 10 first.", 4: "4 gets you to 10. Take away the rest of the 9.", 10: "That is 10. Take away the rest of the 9.", 9: "Take away 9. How many are left?" }}
            showText="Watch: take away 4. That is 10. 9 is 4 and 5. 10 − 5 = 5."
            praise="Yes! 14 − 9 = 5."
            look={LOOK.takeTen}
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

type Mode = "within10" | "within20" | "three";
const MODES: { id: Mode; label: string }[] = [
  { id: "within10", label: "Within 10" },
  { id: "within20", label: "Past 10" },
  { id: "three", label: "Three numbers" },
];

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [mode, setMode] = useState<Mode>("within10");
  // Sections not opened yet glow, one at a time (Mr. Lee 2026-12-01: students should watch
  // Past 10 and Three numbers too). The shared try-me glow does it (data-try-sections, C3-09).
  const openMode = (m: Mode) => setMode(m);
  // Not the CFU's numbers (6 + 4, 9 + 7, 4 + 8 + 2, 14 − 9), so a "Look here" never shows a CFU answer.
  const [p, setP] = useState(3);
  const [q, setQ] = useState(5);
  const [big, setBig] = useState(8);
  const [small, setSmall] = useState(5);
  // Each number keeps its own color when the numbers move around (the third is blue: C1-09).
  const [items, setItems] = useState<Quantity[]>([
    { id: "x", n: 3, tone: "a" },
    { id: "y", n: 5, tone: "b" },
    { id: "z", n: 7, tone: "d" },
  ]);
  // Just moved around: the picture holds the total while the boxes slide.
  const [moved, setMoved] = useState(false);
  // A "Look here" to 12 − 8 starts its loop over, from "Start at 8" (C1-14).
  const [takeRun, setTakeRun] = useState(0);

  // A CFU "Look here" for a spot shown only in another mode switches to that mode first.
  useLookHereRequest((id) => {
    if (id === "flu-pair" || id === "flu-order") openMode("three");
    else if (id === "flu-within") openMode("within10");
    else if (id === "flu-make-ten") openMode("within20");
    else if (id === "flu-take-add" || id === "flu-take-ten") {
      openMode("within20");
      setTakeRun((r) => r + 1);
    }
  });

  const pqSmall = Math.min(p, q);
  const tenBreak = makeTenBreakdown(big, small);
  const nums = items.map((x) => x.n) as [number, number, number];
  const pair = makeTenPair(nums);
  const total = nums[0] + nums[1] + nums[2];
  const setNum = (i: number) => (v: number) => {
    setMoved(false);
    setItems((xs) => xs.map((x, k) => (k === i ? { ...x, n: v } : x)));
  };
  const others = (i: number) => total - nums[i];
  // Stepper has tones a, b, c; the blue fourth tone wraps it in .tone-d (MG2 stylesheet).
  const toned = (t: Tone, node: ReactNode) => (t === "d" ? <span className="tone-d" style={{ display: "contents" }}>{node}</span> : node);
  const stepTone = (t: Tone) => (t === "d" ? undefined : t);

  let body: ReactNode;
  if (mode === "within10") {
    const parts: JoinPart[] = [
      { n: p, tone: "a" },
      { n: q, tone: "b" },
    ];
    const order = biggerFirst(parts);
    body = (
      <>
        {/* Within 10: each number's range comes from the other, so the total is at most 10. */}
        <div className="control-row" data-readaloud-part>
          <Stepper label="First number" value={p} min={0} max={10 - q} step={1} onChange={setP} tone="a" />
          <Stepper label="Second number" value={q} min={0} max={10 - p} step={1} onChange={setQ} tone="b" />
        </div>
        {/* The spot holds the picture and its line (out-of-lane note, u456 round 1). */}
        <div {...lookHereSpot("flu-within")}>
          {/* On a loop: the bigger number drops in whole, the smaller counts on (5 … 6, 7, 8). */}
          <JoinLoop
            key={`${p}-${q}`}
            parts={parts}
            order={order}
            tags={parts.map((_, k) => (k === order[0] ? "Start" : "Count on"))}
            dashed={parts.map((_, k) => k !== order[0])}
            intro={
              <>
                Add <C tone="a">{p}</C> and <C tone="b">{q}</C>.
              </>
            }
            outro={
              pqSmall === 0 ? (
                <>
                  <C tone="a">{p}</C> + <C tone="b">{q}</C> = <C tone="c">{p + q}</C>. Adding 0 keeps the number the same.
                </>
              ) : (
                <>
                  <C tone="a">{p}</C> + <C tone="b">{q}</C> = <C tone="c">{p + q}</C>.
                </>
              )
            }
          />
          {/* Says what to do; the picture's caption finds the total (C1-06). Ties have no bigger number (E1-05). */}
          <ReadAloud as="p" className="muted small" data-look-here-key>
            {pqSmall === 0 ? "Add 0. The number stays the same." : p === q ? `Start at ${p}. Count on ${q}.` : "Start at the bigger number. Count on."}
          </ReadAloud>
        </div>
      </>
    );
  } else if (mode === "within20") {
    body = (
      <>
        {/* Past 10: the bigger number fills the ten. Ranges come from each other: total 11 to 18. */}
        <div className="control-row" data-readaloud-part>
          <Stepper label="Bigger number" value={big} min={Math.max(6, small + 1, 11 - small)} max={9} step={1} onChange={setBig} tone="a" />
          <Stepper label="Smaller number" value={small} min={11 - big} max={big - 1} step={1} onChange={setSmall} tone="b" />
        </div>
        <div {...lookHereSpot("flu-make-ten")}>
          {/* Keep / Break apart (Making Ten's picture) on a loop; the two steps and the total appear in turn. */}
          <KeepBreakFrames
            key={`${big}-${small}`}
            big={big}
            small={small}
            sum
            strips={[
              <EquationStrip key="ten" tokens={[{ value: big, tone: "a" }, "+", { value: tenBreak.addToA, tone: "b" }, "=", 10]} />,
              <EquationStrip key="rest" tokens={[10, "+", { value: tenBreak.remainder, tone: "c" }, "=", tenBreak.total]} />,
            ]}
          />
          <ReadAloud as="p" className="muted small" data-look-here-key>
            Past 10? Make 10 first. Then add the rest.
          </ReadAloud>
        </div>
        {/* Take away past 10 by getting to 10 first, not counting (Mr. Lee 2026-12-01; the CFU's 14 − 9 points here).
            13 − 6, so it shows neither the CFU's 4 nor its 5. */}
        <div {...lookHereSpot("flu-take-ten")}>
          <GetToTenPlayer key={takeRun} start={13} take={6} restAtOnce run="loop" />
          <ReadAloud as="p" className="muted small" data-look-here-key>
            Take away past 10? Get to 10 first. 13 − 3 = 10. Then 10 − 3 = 7.
          </ReadAloud>
        </div>
        <div {...lookHereSpot("flu-take-add")}>
          {/* On a loop: start at 8, count on to 12 with numbered counters 1, 2, 3, 4. */}
          <CountUpTo key={takeRun} total={12} part={8} />
          <ReadAloud as="p" className="muted small" data-look-here-key>
            To take away, you can add. 12 − 8. Start at 8. How many more make 12?
          </ReadAloud>
        </div>
      </>
    );
  } else {
    body = (
      <>
        {/* Each number's range comes from the other two, so the total is at most 20. */}
        <div className="control-row" data-readaloud-part>
          {toned(items[0].tone, <Stepper label="First" value={nums[0]} min={1} max={Math.min(9, 20 - others(0))} step={1} onChange={setNum(0)} tone={stepTone(items[0].tone)} />)}
          {toned(items[1].tone, <Stepper label="Second" value={nums[1]} min={1} max={Math.min(9, 20 - others(1))} step={1} onChange={setNum(1)} tone={stepTone(items[1].tone)} />)}
          {toned(items[2].tone, <Stepper label="Third" value={nums[2]} min={1} max={Math.min(9, 20 - others(2))} step={1} onChange={setNum(2)} tone={stepTone(items[2].tone)} />)}
        </div>
        <div {...lookHereSpot("flu-pair")}>
          {/* On a loop: the two that make 10 join first ("10!"), then the third counts on. */}
          <ThreeNumbersPicture items={items} pair={pair} moved={moved} />
          <ReadAloud as="p" className="muted small" data-look-here-key>
            Look for two numbers that make 10. Add them first.
          </ReadAloud>
          <ReadAloud as="p" className="muted small">
            {/* E2-04: name the number left over (it can be in the middle). */}
            {pair ? `${nums[pair[0]]} and ${nums[pair[1]]} make 10. Then add the ${nums[[0, 1, 2].find((k) => !pair.includes(k))!]}.` : "No two make 10. Add the first two. Then add the last one."}
          </ReadAloud>
        </div>
        <div {...lookHereSpot("flu-order")}>
          <div className="control-row" data-readaloud-part>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setMoved(true);
                setItems(([x, y, z]) => [z, x, y]);
              }}
            >
              🔀 Move the numbers around
            </button>
          </div>
          <ReadAloud as="p" className="muted small" data-look-here-key>
            Move the numbers around. The total stays the same.
          </ReadAloud>
        </div>
      </>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="control-row" data-readaloud-part data-try-sections>
        <Segmented label="Fact type" value={mode} onChange={openMode} options={MODES} />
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
      {body}
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <FluencyCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================
// Before any help the picture is the fact itself (no dots), so a fact is
// recalled, not counted. After a wrong try the given numbers appear on
// ten-frames (the bigger number's empty boxes lit past 10); "Show me" plays
// the Explore's model once (count on, make a ten, count up; C1-03).

type Bucket = "factsWithin10" | "factsWithin20" | "threeAddendSum";
const BUCKETS: Bucket[] = ["factsWithin10", "factsWithin20", "threeAddendSum"];

/** Show me on step `i`. */
const showing = (help: VisualHelp | undefined, i: number) => !!help?.showMe && help.step === i;

/** Step 2 of an addition fact: a related fact from the same three numbers (sum − b, or ☐ + a = sum). */
function relatedAddStep(a: number, b: number) {
  const sum = a + b;
  return Math.random() < 0.5
    ? { kind: "number" as const, prompt: `${sum} − ${b} = ?`, hint: `${a} + ${b} = ${sum}. Use the same numbers.`, showMe: `${a} + ${b} = ${sum}, so ${sum} − ${b} = ${a}.`, showMeHoldMs: 2500, explain: `${sum} − ${b} = ${a}.`, answer: a }
    : { kind: "number" as const, prompt: `☐ + ${a} = ${sum}. What number goes in the box?`, hint: `${a} + ${b} = ${sum}. Use the same numbers.`, showMe: `${a} + ${b} = ${sum}. Turn it around: ${b} + ${a} = ${sum}.`, showMeHoldMs: 2500, explain: `${b} + ${a} = ${sum}.`, answer: b };
}

function factsWithin10Problem(): Problem {
  if (Math.random() < 0.6) {
    let a = 0;
    let b = 0;
    do {
      a = randInt(1, 9);
      b = randInt(1, 9);
    } while (a + b > 10);
    const sum = a + b;
    const big = Math.max(a, b);
    return {
      title: "Fast facts",
      bucket: "factsWithin10",
      story: `What is ${a} + ${b}?`,
      // Colors by position, like Explore (C1-08): first green, second orange; the bigger starts.
      // Show me: the bigger drops in, the smaller counts on, played once (C1-03).
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 0) || done >= 1 ? (
          <CountOnPlayer a={a} b={b} run={showing(help, 0) ? "once" : "end"} />
        ) : pointing(help, 0) ? (
          <TwoFrames a={a} b={b} byPosition />
        ) : (
          <Fact text={`${a} + ${b}`} />
        ),
      steps: [
        {
          kind: "number",
          prompt: `${a} + ${b} = ?`,
          hint: "Count on from the bigger number.",
          showMe: `Start at ${big}. Count on ${sum - big}: ${countWords(big, sum)}.`,
          showMeHoldMs: countOnMs(a, b),
          explain: `${a} + ${b} = ${sum}.`,
          answer: sum,
        },
        relatedAddStep(a, b),
      ],
      wrapUp: `${a} + ${b} = ${sum}.`,
    };
  }
  const total = randInt(2, 10);
  const sub = randInt(0, total);
  const result = total - sub;
  // C1-02: count back only 1–3; to take away more, start at the number taken away and count on.
  const take = takeAwayHelp(total, sub);
  return {
    title: "Fast facts",
    bucket: "factsWithin10",
    story: `What is ${total} − ${sub}?`,
    // After a wrong try: where to start. Show me plays it once; done: the after state.
    visual: (done: number, help?: VisualHelp) =>
      showing(help, 0) || done >= 1 ? (
        <TakeAwayHelp a={total} b={sub} run={showing(help, 0) ? "once" : "end"} />
      ) : pointing(help, 0) ? (
        <TakeAwayHelp a={total} b={sub} run="start" />
      ) : (
        <Fact text={`${total} − ${sub}`} />
      ),
    steps: [
      {
        kind: "number",
        prompt: `${total} − ${sub} = ?`,
        hint: take.hint,
        showMe: take.showMe,
        showMeHoldMs: takeAwayMs(total, sub),
        explain: `${total} − ${sub} = ${result}.`,
        answer: result,
      },
      {
        kind: "number",
        prompt: `${result} + ☐ = ${total}. What number goes in the box?`,
        hint: `${total} − ${sub} = ${result}. Use the same numbers.`,
        showMe: `${total} − ${sub} = ${result}, so ${result} + ${sub} = ${total}.`,
        showMeHoldMs: 2500,
        explain: `${result} + ${sub} = ${total}.`,
        answer: sub,
      },
    ],
    wrapUp: `${total} − ${sub} = ${result}.`,
  };
}

function factsWithin20Problem(): Problem {
  if (Math.random() < 0.6) {
    let a = 0;
    let b = 0;
    do {
      a = randInt(2, 9);
      b = randInt(2, 9);
    } while (a + b <= 10 || a + b > 20);
    const sum = a + b;
    const big = Math.max(a, b);
    const { addToA: gap, remainder } = makeTenBreakdown(big, sum - big);
    return {
      title: "Fast facts",
      bucket: "factsWithin20",
      story: `What is ${a} + ${b}?`,
      // The bigger number always fills the ten, whichever is written first. Show me makes the ten, played once.
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 0) || done >= 1 ? (
          <CountOnPlayer a={a} b={b} makeTen tones={pastTenTones(a, b)} run={showing(help, 0) ? "once" : "end"} />
        ) : pointing(help, 0) ? (
          <TwoFrames a={a} b={b} lightBig />
        ) : (
          <Fact text={`${a} + ${b}`} />
        ),
      steps: [
        {
          kind: "number",
          prompt: `${a} + ${b} = ?`,
          hint: "Fill the ten first.",
          showMe: `${big} and ${gap} make 10. ${remainder} more is ${sum}.`,
          showMeHoldMs: countOnMs(a, b, true),
          explain: `${big} + ${gap} = 10. 10 + ${remainder} = ${sum}.`,
          answer: sum,
        },
        relatedAddStep(a, b),
      ],
      wrapUp: `${a} + ${b} = ${sum}.`,
    };
  }
  // Subtraction past 10 by adding (1.OA.4), only on facts that cross 10
  // (C2-06): the ones in the start are fewer than the number taken away
  // (12 − 8, 15 − 7), so the answer is 9 or less and Show me counts at most 9.
  // C2-01: and the number taken away is at least the answer (12 − 8, 13 − 9),
  // so counting on is the shorter count (never 11 − 3 → count on 8).
  let start = 0;
  let sub = 0;
  do {
    start = randInt(11, 18);
    sub = randInt(2, 9);
  } while (sub <= start % 10 || sub < start - sub);
  const result = start - sub;
  return {
    title: "Fast facts",
    bucket: "factsWithin20",
    story: `What is ${start} − ${sub}?`,
    // Explore's colors (C1-08): the number you start at is green, the counted-on part orange.
    // Stuck on the adding step: the number you start at with its empty boxes lit, beside
    // the ones past 10 (count both; no numeral is printed). Show me: count up, played once.
    visual: (done: number, help?: VisualHelp) =>
      showing(help, 0) || done >= 1 ? (
        <CountUpTo total={start} part={sub} form="add" run={showing(help, 0) ? "once" : "end"} />
      ) : pointing(help, 0) ? (
        <div className="control-row" style={{ gap: 20, alignItems: "flex-start" }}>
          <TenFrameGroup value={sub} tone="a" highlightEmpty />
          <TenFrameGroup value={start - 10} tone="b" />
        </div>
      ) : (
        <Fact text={`${start} − ${sub}`} />
      ),
    steps: [
      {
        kind: "number",
        prompt: `Add to take away. ${sub} + ☐ = ${start}. What number goes in the box?`,
        hint: `Start at ${sub}. Count on to ${start}.`,
        showMe: `Start at ${sub}. Count on to ${start}: ${countWords(sub, start)}. That is ${result}.`,
        showMeHoldMs: countUpMs(start, sub),
        explain: `${sub} + ${result} = ${start}.`,
        answer: result,
        tone: "b",
      },
      {
        kind: "number",
        prompt: `So ${start} − ${sub} = ?`,
        hint: "Use the number you just found.",
        showMe: `${sub} + ${result} = ${start}, so ${start} − ${sub} = ${result}.`,
        showMeHoldMs: 2500,
        explain: `${sub} + ${result} = ${start}, so ${start} − ${sub} = ${result}.`,
        answer: result,
      },
    ],
    wrapUp: `${start} − ${sub} = ${result}.`,
  };
}

const STORY_PEOPLE = ["Mia", "Leo", "Ana", "Sam", "Ivy", "Max"];
const STORY_ITEMS = [
  { verb: "picks", item: "apples", one: "apple" },
  { verb: "finds", item: "shells", one: "shell" },
  { verb: "has", item: "beads", one: "bead" },
];

/** Three numbers to add: as a bare sum, or (half the time) a short story (1.OA.2). */
function threeAddendProblem(): Problem {
  const hasTen = Math.random() < 0.6;
  let nums: [number, number, number];
  if (hasTen) {
    // One pair makes 10; all three numbers are different, so exactly one
    // pair makes 10 and no pair is listed twice (3 + 7 vs 7 + 3).
    let x = 0;
    let z = 0;
    do {
      x = randInt(1, 9);
      z = randInt(1, 9);
    } while (x === 5 || z === x || z === 10 - x);
    // The pair is never the first two (user rule 2026-11-28): adding left to
    // right must not happen to be the make-10 move, or a student learns "add
    // the first two" instead of "find the two that make 10".
    do {
      nums = shuffle([x, 10 - x, z]) as [number, number, number];
    } while (nums[0] + nums[1] === 10);
  } else {
    do {
      nums = [randInt(1, 9), randInt(1, 9), randInt(1, 9)];
    } while (nums[0] + nums[1] + nums[2] > 20 || makeTenPair(nums) !== null);
  }
  const [n0, n1, n2] = nums;
  const total = n0 + n1 + n2;
  const pair = makeTenPair(nums);
  const asStory = Math.random() < 0.5;
  const people = shuffle(STORY_PEOPLE).slice(0, 3);
  const thing = pick(STORY_ITEMS);
  const story = asStory
    ? `${people[0]} ${thing.verb} ${n0} ${n0 === 1 ? thing.one : thing.item}. ${people[1]} ${thing.verb} ${n1}. ${people[2]} ${thing.verb} ${n2}. How many ${thing.item} in all?`
    : `Find ${n0} + ${n1} + ${n2}.`;
  // With a pair: 0 = which two, 1 = why (they make 10), 2 = the total.
  const totalIdx = pair ? 2 : 0;
  const totalStep = {
    kind: "number" as const,
    prompt: `${n0} + ${n1} + ${n2} = ?`,
    hint: pair ? "Add the two that make 10. Then add the other one." : "Add two numbers first. Then add the last one.",
    showMe: pair
      ? `${nums[pair[0]]} + ${nums[pair[1]]} = 10. 10 + ${total - 10} = ${total}.`
      : `${n0} + ${n1} = ${n0 + n1}. ${n0 + n1} + ${n2} = ${total}.`,
    showMeHoldMs: threeMs(nums, pair ?? [0, 1], !!pair),
    explain: `${n0} + ${n1} + ${n2} = ${total}.`,
    answer: total,
  };
  const labels = [
    [0, 1],
    [0, 2],
    [1, 2],
  ].map(([i, j]) => `${nums[i]} + ${nums[j]}`);
  return {
    title: "Three numbers",
    bucket: "threeAddendSum",
    story,
    // The three numbers as given; the pair to add first lights up once found (or when stuck).
    // Show me on the total: the Explore's join, played once (C1-03).
    visual: (done: number, help?: VisualHelp) =>
      showing(help, totalIdx) || done > totalIdx ? (
        <ThreeNumbersPicture items={threeItems(nums)} pair={pair} moved={false} run={showing(help, totalIdx) ? "once" : "end"} />
      ) : (
        <ThreeGroups nums={nums} pair={pair && (done >= 1 || pointing(help, 0)) ? pair : !pair && pointing(help, 0) ? [0, 1] : null} />
      ),
    steps: pair
      ? [
          choice(
            // The explain stays on screen above the next step, so it doesn't say the 10 that step asks for (all6 E1-26).
            { prompt: `${n0} + ${n1} + ${n2}. Which two do you add first?`, hint: "Find two numbers that make 10.", explain: `Yes! Add ${nums[pair[0]]} + ${nums[pair[1]]} first.` },
            `${nums[pair[0]]} + ${nums[pair[1]]}`,
            labels.filter((l) => l !== `${nums[pair[0]]} + ${nums[pair[1]]}`)
          ),
          // Why those two (user request 2026-11-28): the reason is that they make 10. Typed, not a
          // pick between sentences (K–1: no choice between sentences).
          {
            kind: "number" as const,
            prompt: `Why add ${nums[pair[0]]} + ${nums[pair[1]]} first? ${nums[pair[0]]} and ${nums[pair[1]]} make ☐.`,
            hint: `Count the ${nums[pair[0]]} and the ${nums[pair[1]]} together.`,
            showMe: `${nums[pair[0]]} + ${nums[pair[1]]} = 10. ${nums[pair[0]]} and ${nums[pair[1]]} make 10.`,
            explain: `${nums[pair[0]]} and ${nums[pair[1]]} make 10. That is why you add them first.`,
            answer: 10,
          },
          totalStep,
        ]
      : // No two make 10: no "which first" pick (any two is right), just the total.
        [totalStep],
    wrapUp: pair ? `${n0} + ${n1} + ${n2} = ${total}. You made 10 first.` : `${n0} + ${n1} + ${n2} = ${total}.`,
  };
}

function fluencyProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];
  if (bucket === "factsWithin10") return factsWithin10Problem();
  if (bucket === "factsWithin20") return factsWithin20Problem();
  return threeAddendProblem();
}

export const fluencyFactsWithin20: Unit = {
  id: "fluencyFactsWithin20",
  title: "Fast Facts to 20",
  goal: "Know your facts to 20 fast.",
  standard: "1.OA.2, 1.OA.3, 1.OA.4, 1.OA.6",
  keyIdea: (
    <>
      <p>Try to know these facts fast.</p>
      <p>Adding three numbers? Add two that make 10 first.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // 1.OA.6 names fluency as a long-term target — periodically re-check it
  // instead of trusting one early pass forever (unlike Unit 6's reasoning-
  // based buckets, which stay one-time-only).
  reintroEverySolved: 20,
  problems: [{ label: "Fast Facts", make: fluencyProblem, buckets: BUCKETS }],
  requiredBuckets: BUCKETS,
  test: fluencyFactsWithin20Test,
};
