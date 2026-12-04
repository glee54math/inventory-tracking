import { SpeakSteps } from "../../../shared/anim/voice";
import { useWatchFirstSource } from "../../../shared/anim/watchFirst";
import { useEffect, useId, useState } from "react";
import { AddNinePicture, FillTenPlayer, WayIcon, fillTenMs, fillTenParts, type AddNums, type Milestone, type PointAt, type Way } from "../diagrams";
import { PlayStopButton, usePlayer } from "../../../shared/anim/player";
import { reducedMotion } from "../../../shared/anim/timing";
import { randInt } from "../../../shared/lib/math";
import { pointing, type CustomStep, type NumberStep, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { addingTwoDigitOneDigitTest } from "./AddingTwoDigitOneDigitTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { getState, sayText } from "../../../shared/tts/speechEngine";
import { CheckSequence, TypeCheck, type CheckMode } from "../../../shared/components/KCheck";
import { lookHereSpot, useLookHereRequest } from "../../../shared/lib/lookHere";
import { onesW, tensW } from "./placeValueWords";

// ============================================================================
// Unit 7 "Adding Ones to a Number" (38 + 5), u7 review round 1 (2026-11-29).
// User decision: show BOTH ways on ONE picture (sticks + the ones in a ten
// frame) and ONE equation, "38 + 5 = ?":
//   - Fill the ten (Unit 2's make-ten, one ten higher): keep 38 whole, 38
//     needs 2 to make 40, 5 is 2 and 3, 38 + 2 = 40, 40 + 3 = 43.
//   - Ones first (Unit 5's fact, solved the Unit 2 way): 8 needs 2 to make
//     10, so 13 ones; 10 of them make a new ten; 4 tens and 3 ones, 43.
// Filling the frame and "10 of them make a new ten" are the same event on
// screen: the full frame slides into a new stick (diagrams/BaseTenBlocks.tsx,
// FillTenPlayer). Nothing counts the added cubes one at a time any more.
// The numbers line is said one way everywhere: "10 or more ones" (C1-08).
// ============================================================================

const WAY_NAME: Record<Way, string> = { fill: "Fill the ten", ones: "Ones first" };
const expr = (n: AddNums) => (n.smallFirst ? `${n.add} + ${n.big}` : `${n.big} + ${n.add}`);

/** The Explore line under the picture for these numbers (C1-08: one cutoff phrase). */
function onesLine(n: AddNums): string {
  const { ones, sum, newTen } = fillTenParts(n);
  if (newTen) return `${ones} and ${n.add} make ${sum} ones. 10 of them make a new ten.`;
  return ones > 0 ? `${ones} and ${n.add} make ${sum} ones. No new ten this time.` : `${onesW(n.add)}. No new ten this time.`;
}

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// K–1 design (shared/components/KCheck.tsx): one question at a time, all
// typed on the number pad, over the same sticks-and-frame picture. At least
// one item per way (C1-01), a land-on-a-ten item (C1-09) and a smaller-first
// item (C1-04). None of these numbers is in the Explore carousel (34 + 5,
// 36 + 4, 38 + 5, 5 + 38) or its default "Your numbers" (25 + 9), and no
// answer below is a number the tab its "Look here" opens shows.
//   1. 52 + 4 = 56     (no new ten)          → tab 34 + 5
//   2. 24 + 9: 24 needs 6 to make 30         → tab 38 + 5, Fill the ten
//      then (on the right): 9 is 6 and 3; so 24 + 9 = 33
//   3. 47 + 5: 7 ones and 5 ones = 12 ones   → tab 38 + 5, Ones first
//      then (on the right): 5 tens now; so 47 + 5 = 52
// Questions that ask one part of a problem finish the problem (user request
// 2026-11-30): the rest follows as typed steps beside the picture (TypeCheck `then`).
//   4. 53 + 7 = 60     (lands on a ten)      → tab 36 + 4
//   5. 4 + 58 = 62     (smaller number first; 52 = forgot the new ten) → tab 5 + 38

// E1-02: the lines name the picture, not a button.
const LOOK = {
  noNew: { target: "u7-nonew", label: "Explore: 34 + 5, no new ten", say: "Look here. Watch the ones." },
  fill: { target: "u7-fill", label: "Explore: fill the ten", say: "Look here. Watch the ten fill." },
  ones: { target: "u7-ones", label: "Explore: ones first", say: "Look here. Add the ones first." },
  land: { target: "u7-land", label: "Explore: 36 + 4 makes 40", say: "Look here. Watch the ten fill." },
  swap: { target: "u7-swap", label: "Explore: start with the bigger number", say: "Look here. Start with the bigger number." },
};

/** A CFU picture: the problem as given ("ask"), a ring after a wrong try, the way played once ("show"), its end ("done"). */
const cfuPicture =
  (n: AddNums, way: Way, to: Milestone, point: PointAt | undefined) =>
  (m: CheckMode) =>
    m === "show" ? (
      <FillTenPlayer key="show" nums={n} way={way} to={to} run="once" />
    ) : m === "done" ? (
      <FillTenPlayer key="done" nums={n} way={way} to={to} run="end" />
    ) : (
      <FillTenPlayer key={m} nums={n} way={way} to={n.smallFirst ? "swap" : "start"} run="end" pointAt={m === "wrong" ? point : undefined} quiet />
    );

/** A follow-up step's picture: held at `from`, played `from` → `to` for "show it", held at `to` once answered. */
const cfuNext =
  (n: AddNums, way: Way, from: Milestone, to: Milestone, point: PointAt | undefined) =>
  (m: CheckMode) =>
    m === "show" ? (
      <FillTenPlayer key="show" nums={n} way={way} from={from} to={to} run="once" />
    ) : m === "done" ? (
      <FillTenPlayer key="done" nums={n} way={way} to={to} run="end" />
    ) : (
      <FillTenPlayer key={m} nums={n} way={way} to={from} run="end" pointAt={m === "wrong" ? point : undefined} />
    );

function AddingCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="52 + 4 = ?"
            answer={56}
            picture={cfuPicture({ big: 52, add: 4 }, "ones", "end", "ones")}
            nudge="Add 4 to the ones."
            why={{ 92: "Add 4 to the ones, not the tens.", 6: "Keep the 5 tens too." }}
            showText="Watch: 2 and 4 make 6 ones. No new ten this time."
            praise="Yes! 52 + 4 = 56."
            look={LOOK.noNew}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="24 + 9. How many more does 24 need to make 30?"
            answer={6}
            tone="b"
            picture={cfuPicture({ big: 24, add: 9 }, "fill", "gap", "gap")}
            nudge="Count the empty boxes."
            why={{ 4: "24 has 4 ones. Count the empty boxes.", 9: "Count the empty boxes." }}
            showText="Watch: 24 needs 6 more to make 30."
            praise="Yes! 24 + 6 = 30."
            look={LOOK.fill}
            then={[
              {
                prompt: "9 is 6 and how many more?",
                answer: 3,
                tone: "c",
                picture: cfuNext({ big: 24, add: 9 }, "fill", "gap", "filled", "break"),
                nudge: "6 of the 9 fill the ten. Count the rest.",
                why: { 6: "6 fill the ten. Count the rest.", 9: "Count just the rest." },
                showText: "Watch: 9 is 6 and 3. 24 + 6 = 30.",
                praise: "Yes! 9 is 6 and 3.",
              },
              {
                prompt: "So 24 + 9 = ?",
                answer: 33,
                tone: "a",
                picture: cfuNext({ big: 24, add: 9 }, "fill", "filled", "end", "break"),
                nudge: "You have 30. Add the rest.",
                why: { 30: "That is 30. Add the rest too.", 39: "You added all 9 to 30. Add just the rest.", 23: "Don't forget the new ten." },
                showText: "Watch: 30 and 3 more is 33.",
                praise: "Yes! 24 + 9 = 33.",
                look: LOOK.fill,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="47 + 5. 7 ones and 5 ones. How many ones?"
            answer={12}
            tone="b"
            picture={cfuPicture({ big: 47, add: 5 }, "ones", "onesAll", "ones")}
            nudge="7 needs 3 more to make 10."
            why={{ 2: "Count all the ones.", 52: "Count just the ones." }}
            showText="Watch: 7 needs 3 more to make 10. 2 more. 12 ones."
            praise="Yes! 7 + 5 = 12 ones. 47 + 5 = 40 + 12."
            look={LOOK.ones}
            then={[
              {
                prompt: "12 is 10 and 2. The 10 make a new ten. How many tens now?",
                answer: 5,
                tone: "a",
                picture: cfuNext({ big: 47, add: 5 }, "ones", "onesAll", "newTen", "sticks"),
                nudge: "Add the new ten to the 4 tens.",
                why: { 4: "Don't forget the new ten.", 12: "Count the sticks." },
                showText: "Watch: 10 ones make a new stick. 4 tens and 1 more ten is 5 tens.",
                praise: "Yes! 40 + 10 = 50. Now 50 + 2.",
              },
              {
                prompt: "So 47 + 5 = ?",
                answer: 52,
                tone: "a",
                picture: cfuNext({ big: 47, add: 5 }, "ones", "newTen", "end", "sticks"),
                nudge: "5 tens is 50. Add the ones.",
                why: { 42: "Don't forget the new ten.", 412: "10 ones make a new ten.", 50: "That is 50. Add the 2 ones too." },
                showText: "Watch: 5 tens is 50. 50 and 2 is 52.",
                praise: "Yes! 47 + 5 = 52.",
                look: LOOK.ones,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="53 + 7 = ?"
            answer={60}
            picture={cfuPicture({ big: 53, add: 7 }, "fill", "end", "gap")}
            nudge="Fill the ten. Count the empty boxes."
            why={{ 50: "Don't forget the new ten.", 510: "10 ones make a new ten." }}
            showText="Watch: 53 needs 7 more to make 60. A full ten is a new ten."
            praise="Yes! 53 + 7 = 60."
            look={LOOK.land}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={5}
            prompt="4 + 58 = ?"
            answer={62}
            picture={cfuPicture({ big: 58, add: 4, smallFirst: true }, "fill", "end", "gap")}
            nudge="Start with the bigger number. Keep it whole."
            why={{ 52: "Don't forget the new ten.", 98: "Add 4 to the ones, not the tens.", 512: "10 ones make a new ten." }}
            showText="Watch: start with 58. 2 of the 4 fill the ten. 60. 2 more is 62."
            praise="Yes! 4 + 58 = 62."
            look={LOOK.swap}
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
// An autoplay ▶️ Play / ⏹️ Stop carousel (C1-06): each problem plays "Fill the
// ten", then "Ones first", then the next problem. The same moving picture as
// the CFU show-its (rule 11). "Your numbers" plays the student's own.

const PROBLEMS: AddNums[] = [
  { big: 34, add: 5 }, // no new ten
  { big: 36, add: 4 }, // lands on 40
  { big: 38, add: 5 }, // a new ten
  { big: 38, add: 5, smallFirst: true }, // 5 + 38: swap first
];
const OWN = PROBLEMS.length;

// Side by side (Mr. Lee's side-by-side rule 2026-12-02; Unit 7 retrofit by Claude while he was away,
// pending his OK): the two ways for the same problem sit next to each other, "Fill the ten" on
// the left, "Ones first" on the right (his earlier "show both ways on one picture" decision).
// Both move at once, each with its own Play / Stop; only the voice takes turns: the left talks,
// then the right starts over and talks. Then the next problem. The problem tabs stay.
// A "Look here" plays its side once with the voice; the other side waits at its start picture.
const spotFor = (prob: number, way: Way): string | undefined =>
  prob === 0 ? (way === "ones" ? "u7-nonew" : undefined) : prob === 1 ? (way === "fill" ? "u7-land" : undefined) : prob === 2 ? (way === "fill" ? "u7-fill" : "u7-ones") : prob === 3 ? (way === "fill" ? "u7-swap" : undefined) : undefined;
const WAY_LINE: Record<Way, string> = {
  fill: "Keep the bigger number whole. Fill its ten if you can. Then add the rest.",
  ones: "Add the ones first. 10 ones make a new ten.",
};
const SIDES: Way[] = ["fill", "ones"];
/**
 * When the two ways make the same moves, one picture (Mr. Lee 2026-12-03: 34 + 5 and 36 + 4
 * showed no difference). No new ten: just add the ones ("Ones first"). Landing on a ten: the
 * ones fill the ten ("Fill the ten"). Only a problem that makes a new ten with ones left over
 * gets the two ways side by side. Same for "Your numbers".
 */
const onlyWay = (n: AddNums): Way | null => {
  const { newTen, rest } = fillTenParts(n);
  return !newTen ? "ones" : rest === 0 ? "fill" : null;
};
const sideOf = (w: Way): 0 | 1 => (w === "fill" ? 0 : 1);

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [prob, setProb] = useState(0);
  // Autoplay (K–5 rule 9). One shared Play / Stop engine per side (shared/anim/player).
  const L = usePlayer({ autoplay: true });
  const R = usePlayer({ autoplay: true });
  const players = [L, R];
  // Whose captions are spoken (0 = left "Fill the ten", 1 = right "Ones first", null = nobody).
  // The first problem may be a one-picture problem (34 + 5: Ones first talks).
  const [turn, setTurn] = useState<0 | 1 | null>(() => { const o = onlyWay(PROBLEMS[0]); return o ? sideOf(o) : 0; });
  const [lookWaiting, setLookWaiting] = useState<0 | 1 | null>(null);
  // "Your numbers": not a CFU number or answer (25 + 9 = 34).
  const [start, setStart] = useState(25);
  const [add, setAdd] = useState(9);
  const nums: AddNums = prob === OWN ? { big: start, add } : PROBLEMS[prob];
  const only = onlyWay(nums);
  const shownSides: Way[] = only ? [only] : SIDES;

  /** Both sides start over on problem `p` (`n`: its numbers); the left talks first. One way only: just that side. */
  const startPair = (p: number, n: AddNums = p === OWN ? { big: start, add } : PROBLEMS[p]) => {
    setProb(p);
    setLookWaiting(null);
    const o = onlyWay(n);
    const sides: (0 | 1)[] = o ? [sideOf(o)] : [0, 1];
    if (o) players[sideOf(o) === 0 ? 1 : 0].stop();
    setTurn(sides[0]);
    for (const s of sides) {
      if (reducedMotion()) players[s].playOnce();
      else players[s].play();
    }
  };

  // A CFU "Look here" opens the problem, plays the side that teaches it once with the voice,
  // and holds its end. The other side waits at its start picture (retrofit review C1-04).
  useLookHereRequest((id) => {
    const target: [number, Way] | null =
      id === "u7-nonew" ? [0, "ones"] : id === "u7-land" ? [1, "fill"] : id === "u7-fill" ? [2, "fill"] : id === "u7-ones" ? [2, "ones"] : id === "u7-swap" ? [3, "fill"] : null;
    if (!target) return;
    const side: 0 | 1 = target[1] === "fill" ? 0 : 1;
    setProb(target[0]);
    setTurn(side);
    players[side].playOnceAfterScroll();
    const other = players[side === 0 ? 1 : 0];
    other.stop();
    other.bump();
    // A one-picture problem has no other side to wake up afterwards.
    setLookWaiting(onlyWay(PROBLEMS[target[0]]) ? null : side === 0 ? 1 : 0);
  });

  // "Watch first" (2026-12-01): the left's first pass (or any voiced pass) opens the Check.
  const watched = useWatchFirstSource();
  const onSideFinished = (side: 0 | 1) => {
    const me = players[side];
    if (side === 0 || me.lookOnce || turn === side) watched();
    if (me.lookOnce) {
      me.stop();
      if (lookWaiting !== null && lookWaiting !== side) {
        // The Look-here side is done: the waiting side starts moving again, quietly.
        const waiting = players[lookWaiting];
        setLookWaiting(null);
        if (turn === side) setTurn(null);
        if (!reducedMotion()) waiting.play();
        return;
      }
      if (side === 0 && turn === 0) {
        // Reduced motion (a tab played both once): the right's turn to talk.
        setTurn(1);
        R.playOnce();
        return;
      }
      if (turn === side) setTurn(null);
      return;
    }
    if (reducedMotion()) me.stop();
    else me.bump();
    if (turn === 0 && side === 0 && !only) {
      // The left's captions are done: the right's turn, started over so voice and motion line up.
      setTurn(1);
      if (L.speak) R.play();
      else if (R.playing) R.bump();
      return;
    }
    // The last side to talk on this problem (the only picture, or the right).
    if (turn === side && side === (only ? sideOf(only) : 1)) {
      // Both ways heard for this problem: the next problem (yours: hold).
      if (prob === OWN) {
        setTurn(null);
        L.stop();
        R.stop();
        return;
      }
      const next = (prob + 1) % PROBLEMS.length;
      startPair(next);
      // Back to the first problem: one full pass heard, keep moving quietly (spoken captions).
      if (next === 0) {
        L.hush();
        R.hush();
        setTurn(null);
      }
      return;
    }
    if (turn === side) setTurn(null);
  };
  /** A side's own Play / Stop: Play starts that side over and gives it the voice. */
  const toggleSide = (side: 0 | 1) => {
    const me = players[side];
    setLookWaiting(null);
    if (me.playing) {
      // Pause holds the picture where it is (Mr. Lee 2026-12-04, all labs).
      me.pause();
      if (turn === side) setTurn(null);
    } else {
      setTurn(side);
      if (reducedMotion()) me.playOnce();
      else me.play();
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="control-row" data-readaloud-part>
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

      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Problem"
          value={String(prob)}
          onChange={(id) => startPair(Number(id))}
          options={[...PROBLEMS.map((p, k) => ({ id: String(k), label: expr(p) })), { id: String(OWN), label: "Your numbers" }]}
        />
      </div>
      {/* The two ways, side by side (they stack on a narrow screen). The talking side is outlined. */}
      <div data-anim-pair="" style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start" }}>
        {shownSides.map((w) => {
          const side = sideOf(w);
          const me = players[side];
          const talking = turn === side && me.speak;
          const spot = spotFor(prob, w);
          return (
            <div
              key={`${w}-${spot ?? "none"}`}
              ref={me.rootRef}
              {...(spot ? lookHereSpot(spot) : {})}
              style={{
                flex: "1 1 300px",
                minWidth: 0,
                padding: 8,
                borderRadius: 14,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                border: `2px solid ${talking ? "rgba(124, 58, 237, 0.45)" : "transparent"}`,
                transition: "border-color .3s ease",
              }}
            >
              <div className="control-row" style={{ alignItems: "center" }} data-readaloud-part>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800 }}>
                  <WayIcon way={w} />
                  {WAY_NAME[w]}
                </span>
                <PlayStopButton playing={me.playing} onClick={() => toggleSide(side)} />
              </div>
              <SpeakSteps on={talking}>
                <FillTenPlayer
                  key={`${prob}-${w}-${me.run}-${nums.big}-${nums.add}`}
                  nums={nums}
                  way={w}
                  playing={me.playing}
                  onFinished={() => onSideFinished(side)}
                />
              </SpeakSteps>
              {nums.smallFirst && (
                <ReadAloud as="p" className="muted small" data-look-here-key>
                  Start with the bigger number: {nums.big}.
                </ReadAloud>
              )}
              <ReadAloud as="p" className="muted small" data-look-here-key>
                {only ? (only === "ones" ? "No ten to fill. Both ways are the same here: add the ones." : "The ones fill the ten. Both ways are the same here.") : WAY_LINE[w]}
              </ReadAloud>
            </div>
          );
        })}
      </div>
      <ReadAloud as="p" className="muted small">
        {onesLine(nums)}
      </ReadAloud>

      {/* The student's own numbers (the "Your numbers" tab). Each range comes from the other: the total stays at most 99. */}
      <div className="control-row" data-readaloud-part>
        <Stepper
          label="Start with"
          value={start}
          min={10}
          max={Math.min(89, 99 - add)}
          step={1}
          onChange={(v) => {
            setStart(v);
            startPair(OWN, { big: v, add });
          }}
          tone="a"
        />
        <Stepper
          label="Add"
          value={add}
          min={1}
          max={Math.min(9, 99 - start)}
          step={1}
          onChange={(v) => {
            setAdd(v);
            startPair(OWN, { big: start, add: v });
          }}
          tone="b"
        />
      </div>
      <ReadAloud as="p" className="muted small">
        Challenge: adding 9? Add 10. Take 1 back.
      </ReadAloud>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <AddingCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================
// Every problem is titled "Add ones" (C1-03) and starts with an ungraded pick,
// "Pick a way" (user decision 1): no wrong answer, no hint button, no star
// effect. The steps, hints, Look here and Show me then follow the chosen way.
// The first real step makes the student decide whether a new ten forms:
// Fill the ten asks "How many more does 34 need to make 40?" (6, so 5 can't
// fill it); Ones first asks "4 ones and 5 ones. How many ones?". "10 ones made
// a new ten" / "No new ten this time" is said only in the wrap-up.
// Bucket ids "noRegroup" / "regroup" are kept from before the fix, so stars
// already earned in them still count; "landOnTen" (C1-09) and "smallFirst"
// (C1-04) are new.

type Bucket = "noRegroup" | "regroup" | "landOnTen" | "smallFirst";
const BUCKETS: Bucket[] = ["noRegroup", "regroup", "landOnTen", "smallFirst"];

/** Numbers for a bucket; every total stays at most 98. */
function drawAddNums(bucket: Bucket): AddNums {
  const tens = randInt(1, 8);
  if (bucket === "noRegroup") {
    const ones = randInt(1, 8);
    return { big: tens * 10 + ones, add: randInt(1, 9 - ones) };
  }
  if (bucket === "landOnTen") {
    const ones = randInt(1, 9);
    return { big: tens * 10 + ones, add: 10 - ones };
  }
  // A new ten with some left over: the ones make 11 or more (45 + 9 and 47 + 6 both come up).
  const ones = randInt(2, 9);
  return { big: tens * 10 + ones, add: randInt(11 - ones, 9), smallFirst: bucket === "smallFirst" };
}

const PICK_SAY = "Pick a way: Fill the ten, or Ones first.";

/** The two way buttons. If no way is picked for a while, the prompt is said again (nothing is picked for the student). */
function WayPick({ onPick }: { onPick: (w: Way) => void }) {
  const id = useId();
  useEffect(() => {
    let times = 0;
    const iv = window.setInterval(() => {
      if (times >= 3) return window.clearInterval(iv);
      times += 1;
      const st = getState();
      if (st.autoRead && st.playingId === null) sayText(id, PICK_SAY);
    }, 8000);
    return () => window.clearInterval(iv);
  }, [id]);
  return (
    <div className="choices" role="group">
      {(["fill", "ones"] as Way[]).map((w) => (
        <button key={w} type="button" className="choice choice-pic" aria-label={WAY_NAME[w]} data-tts-say={WAY_NAME[w]} onClick={() => onPick(w)}>
          <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <WayIcon way={w} />
            <span>{WAY_NAME[w]}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

interface PlanStep {
  step: Step;
  /** The picture's milestone once this step is done. */
  to: Milestone;
  /** What the picture rings after a wrong try. */
  point?: PointAt;
}

const boxes = (k: number) => (k === 1 ? "1 box is" : `${k} boxes are`);

/** The steps after the pick (and after "keep whole" for smaller-first), for one way. */
function wayStepsFor(n: AddNums, way: Way, from: Milestone): PlanStep[] {
  const { tens, ones, sum, newTen, gap, take, rest, tenUp, total } = fillTenParts(n);
  const out: PlanStep[] = [];
  let at = from;
  const add = (step: NumberStep, to: Milestone, point?: PointAt) => {
    // A named mistake never matches the right answer (e.g. 35 + 4: the ones and the gap are both 5).
    const named = step.diagnose;
    const diagnose = named && ((v: number) => (v === step.answer ? null : named(v)));
    out.push({ step: { ...step, diagnose, showMeHoldMs: fillTenMs(n, way, at, to) }, to, point });
    at = to;
  };
  const totalPrompt = `So ${expr(n)} = ?`;
  const totalExplain = `${expr(n)} = ${total}.`;
  /** Named wrong totals (the classic mistakes). */
  const totalDiagnose = (v: number): string | null => {
    if (v === (tens + n.add) * 10 + ones) return `Add ${n.add} to the ones, not the tens.`;
    // u7 round 2 (E2-04): no new ten, typed the next ten.
    if (!newTen) return v === sum ? `Keep the ${tensW(tens)} too.` : v === tenUp ? (way === "fill" ? "The ten is not full. The tens stay the same." : "No new ten this time. The tens stay the same.") : null;
    if (v === tens * 10 + (sum - 10)) return "Don't forget the new ten.";
    if (v === tens * 100 + sum) return "10 ones make a new ten.";
    if (way === "fill" && rest > 0 && v === tenUp) return `That is ${tenUp}. Add the rest too.`;
    if (way === "fill" && rest > 0 && v === tenUp + n.add) return `You added all ${n.add} to ${tenUp}. Add just the rest.`;
    return null;
  };

  if (way === "fill") {
    add(
      {
        kind: "number",
        prompt: `How many more does ${n.big} need to make ${tenUp}?`,
        hint: "Count the empty boxes.",
        showMe: `${n.big} has ${onesW(ones)}. ${boxes(gap)} empty. ${n.big} needs ${gap} more.`,
        // u7 round 2: the done line never states the total before the last step
        // (C2-01: landing on a ten, the next ten IS the total), and says when the
        // number added can't fill the ten (E2-04).
        explain: !newTen ? `${n.big} needs ${gap} more. ${n.add} is not enough.` : rest === 0 ? `${n.big} needs ${gap} more.` : `${n.big} + ${gap} = ${tenUp}.`,
        answer: gap,
        tone: "b",
        // E2-08: name the student's own number, not "the ones".
        diagnose: (v) => (v === ones ? `${n.big} has ${onesW(ones)}. Count the empty boxes.` : v === n.add ? "Count the empty boxes." : null),
      },
      "gap",
      "gap",
    );
    if (newTen) {
      // C2-01 / E2-02: landing on a ten (rest 0), ask what is left, not "how many more".
      // u7 round 3 (C3-01 / E3-01): adding 1 gets its own hint, since the prompt now says "The 1 goes in".
      const allGoIn = n.add === 1 ? `${n.big} needs 1. Look at the empty box.` : `${n.big} needs ${gap}. Do all ${n.add} go in?`;
      add(
        rest > 0
          ? {
              kind: "number",
              prompt: `${n.add} is ${take} and how many more?`,
              hint: `${take} of the ${n.add} ${take === 1 ? "fills" : "fill"} the ten. Count the rest.`,
              showMe: `${n.add} is ${take} and ${rest}. ${take} ${take === 1 ? "fills" : "fill"} the ten. ${rest} ${rest === 1 ? "is" : "are"} the rest.`,
              explain: `${n.add} is ${take} and ${rest}.`,
              answer: rest,
              tone: "c",
              diagnose: (v) => (v === take ? `${take} ${take === 1 ? "fills" : "fill"} the ten. Count the rest.` : v === n.add ? "Count just the rest." : null),
            }
          : {
              kind: "number",
              // u7 round 3 (C3-01 / E3-01): say the move first; the picture has not shown it yet.
              prompt: n.add === 1 ? "The 1 goes in the ten. How many are left?" : `The ${n.add} go in the ten. How many are left?`,
              hint: allGoIn,
              showMe: `The ${n.add} ${n.add === 1 ? "fills" : "fill"} the ten. 0 are left.`,
              explain: "0 are left.",
              answer: 0,
              tone: "c",
              diagnose: (v) => (v === n.add ? allGoIn : null),
            },
        "filled",
        "break",
      );
      add(
        {
          kind: "number",
          prompt: totalPrompt,
          hint: rest > 0 ? `You have ${tenUp}. Add the rest.` : "A full ten is a new ten.",
          showMe: rest > 0 ? `A full ten is a new ten. ${tenUp} and ${rest} more is ${total}.` : `A full ten is a new ten. ${tensW(tens + 1)} and 0 ones is ${total}.`,
          explain: rest > 0 ? `${tenUp} + ${rest} = ${total}.` : totalExplain,
          answer: total,
          diagnose: totalDiagnose,
        },
        "end",
        rest > 0 ? "break" : "ones",
      );
    } else {
      add(
        {
          kind: "number",
          prompt: totalPrompt,
          hint: "The tens stay the same.",
          showMe: `${n.add === 1 ? "The 1 goes in" : `The ${n.add} go in`}. The ten is not full. ${expr(n)} = ${total}.`,
          explain: totalExplain,
          answer: total,
          diagnose: totalDiagnose,
        },
        "end",
        "ones",
      );
    }
    return out;
  }

  // Ones first.
  add(
    {
      kind: "number",
      // User request 2026-11-30: say each move in numbers too (26 + 8 = 20 + 6 + 8 = 20 + 14 …).
      prompt: `${n.big} is ${tens * 10} and ${ones}. ${onesW(ones)} and ${onesW(n.add)}. How many ones?`,
      hint: newTen ? `${ones} needs ${take} more to make 10.` : "Put the ones together.",
      showMe: !newTen ? `${ones} and ${n.add} make ${sum} ones. No new ten this time.` : rest > 0 ? `${ones} needs ${take} more to make 10. ${rest} more. ${sum} ones.` : `${ones} needs ${take} more to make 10. 10 ones.`,
      explain: `${ones} + ${n.add} = ${sum}. So ${expr(n)} = ${tens * 10} + ${sum}.`,
      answer: sum,
      tone: "b",
      diagnose: (v) => (v === n.add || (newTen && v === sum - 10) ? "Count all the ones." : null),
    },
    "onesAll",
    "ones",
  );
  if (newTen) {
    add(
      {
        kind: "number",
        prompt: rest > 0 ? `${sum} is 10 and ${rest}. The 10 make a new ten. How many tens now?` : "10 of the ones make a new ten. How many tens now?",
        hint: `Add the new ten to the ${tensW(tens)}.`,
        showMe: `10 ones make a new stick. ${tensW(tens)} and 1 more ten is ${tensW(tens + 1)}.`,
        // Landing on a ten, "= 40 + 0" would show the total before the last step.
        explain: rest > 0 ? `${tens * 10} + 10 = ${tenUp}. So it is ${tenUp} + ${rest}.` : `${tens} + 1 = ${tens + 1}.`,
        answer: tens + 1,
        tone: "a",
        diagnose: (v) => (v === tens ? "Don't forget the new ten." : v === sum ? "Count the sticks." : null),
      },
      "newTen",
      "sticks",
    );
  }
  const T = newTen ? tens + 1 : tens;
  const left = newTen ? sum - 10 : sum;
  add(
    {
      kind: "number",
      prompt: totalPrompt,
      // C1-07: counting by tens is the 1st-miss hint only; Show me uses tens and ones.
      hint: newTen ? "Count the sticks by tens." : "The tens stay the same.",
      // C2-05 / E2-05: landing on a ten says it the Fill the ten way.
      showMe: left > 0 ? `${tensW(T)} is ${T * 10}. ${T * 10} and ${left} is ${total}.` : `${tensW(T)} and 0 ones is ${total}.`,
      explain: left > 0 ? `${T * 10} + ${left} = ${total}.` : totalExplain,
      answer: total,
      diagnose: totalDiagnose,
    },
    "end",
    "sticks",
  );
  return out;
}

function addingProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];
  const n = drawAddNums(bucket);
  const { newTen, total } = fillTenParts(n);
  const first: Milestone = n.smallFirst ? "swap" : "start";
  // The way the student picks. The steps are built for both ways up front (the
  // same number of steps each), and `steps` reads the pick.
  let way: Way | null = null;
  const pick: CustomStep = {
    kind: "custom",
    noHint: true,
    prompt: PICK_SAY,
    hint: "Both ways work.",
    explain: "Both ways work.",
    get resultText() {
      return WAY_NAME[way ?? "fill"];
    },
    render: (onDone) => (
      <WayPick
        onPick={(w) => {
          way = w;
          onDone();
        }}
      />
    ),
  };
  const plan = (w: Way) => {
    const steps: Step[] = [pick];
    const stops: Milestone[] = [first, first];
    const points: (PointAt | undefined)[] = [undefined];
    if (n.smallFirst) {
      steps.push({
        kind: "number",
        prompt: w === "fill" ? `${expr(n)}. Which number do you keep whole?` : `${expr(n)}. Which number do you start with?`,
        hint: w === "fill" ? "Keep the bigger number whole." : "Start with the bigger number.",
        // u7 round 3 (E3-04): the Fill the ten path says "keep whole", like its prompt.
        showMe: w === "fill" ? `Keep the bigger number whole: ${n.big}.` : `Start with the bigger number: ${n.big}.`,
        showMeHoldMs: fillTenMs(n, w, "swap", "start"),
        explain: w === "fill" ? `Keep ${n.big} whole. It is bigger.` : `Start with ${n.big}. It is bigger.`,
        answer: n.big,
        tone: "a",
        diagnose: (v) => (v === n.add ? (w === "fill" ? "Keep the bigger number whole." : "Start with the bigger number.") : null),
      });
      stops.push("start");
      points.push(undefined);
    }
    for (const s of wayStepsFor(n, w, "start")) {
      steps.push(s.step);
      stops.push(s.to);
      points.push(s.point);
    }
    return { steps, stops, points };
  };
  const plans = { fill: plan("fill"), ones: plan("ones") };
  const cur = () => plans[way ?? "fill"];

  return {
    title: "Add ones",
    bucket,
    story: `What is ${expr(n)}?`,
    get steps() {
      return cur().steps;
    },
    visual: (done: number, help?: VisualHelp) => {
      const w = way ?? "fill";
      const { stops, points } = cur();
      const i = help?.step ?? done;
      // Show me: this step's part of the way, played once.
      if (help?.showMe && help.step === i) return <FillTenPlayer key={`show-${w}-${i}`} nums={n} way={w} from={stops[i]} to={stops[i + 1]} run="once" />;
      // Before help: what the problem gives (and the finished steps). After a wrong try: ring what to look at.
      const point = pointing(help, i) ? points[i] : undefined;
      const at = stops[Math.min(done, stops.length - 1)];
      return <FillTenPlayer key={`at-${w}-${done}-${point ?? ""}`} nums={n} way={w} to={at} run="end" pointAt={point} quiet={way === null} />;
    },
    wrapUp: `${expr(n)} = ${total}. ${newTen ? "10 ones made a new ten." : "No new ten this time."}`,
  };
}

// ============================================================================
// CHALLENGE (optional, user decision 2, 2026-11-29): "Adding 9? Add 10. Take
// 1 back." Not in Mixed, requiredBuckets, the Unit Test or the Module Test,
// so it never counts toward stars; a student picks it by hand (like Unit 4's).
// ============================================================================

const CHALLENGE_BUCKET = "challengeAddNine";

function addNineChallenge(): Problem {
  // The ones start at 1 or more, so taking 1 back never breaks a ten; 89 + 10 = 99 at most.
  const big = randInt(1, 8) * 10 + randInt(1, 9);
  const up = big + 10;
  const ans = big + 9;
  const showing = (help: VisualHelp | undefined, i: number) => !!help?.showMe && help.step === i;
  return {
    title: "Challenge",
    bucket: CHALLENGE_BUCKET,
    story: `What is ${big} + 9? Adding 9? Add 10. Take 1 back.`,
    visual: (done: number, help?: VisualHelp) =>
      showing(help, 0) ? (
        <AddNinePicture key="s0" big={big} stage={1} pop />
      ) : showing(help, 1) ? (
        <AddNinePicture key="s1" big={big} stage={2} pop />
      ) : (
        <AddNinePicture big={big} stage={Math.min(2, done) as 0 | 1 | 2} pointAt={pointing(help, 0) ? "ten" : pointing(help, 1) ? "top" : undefined} />
      ),
    steps: [
      {
        kind: "number",
        prompt: `${big} + 10 = ?`,
        hint: "Add 1 ten. The ones stay the same.",
        showMe: `1 more ten. ${big} + 10 = ${up}.`,
        showMeHoldMs: 1800,
        explain: `${big} + 10 = ${up}.`,
        answer: up,
        tone: "b",
        diagnose: (v) => (v === big + 1 ? "Add 1 ten, not 1 one." : null),
      },
      {
        kind: "number",
        prompt: `Take 1 back. ${up} − 1 = ?`,
        hint: "Take 1 cube off the new ten.",
        showMe: `${up} take away 1 is ${ans}. So ${big} + 9 = ${ans}.`,
        showMeHoldMs: 1800,
        explain: `${big} + 9 = ${ans}.`,
        answer: ans,
        diagnose: (v) => (v === up + 1 ? "Take 1 back. Don't add 1." : null),
      },
    ],
    wrapUp: `${big} + 9 = ${ans}. Add 10. Take 1 back.`,
  };
}

export const addingTwoDigitOneDigit: Unit = {
  id: "addingTwoDigitOneDigit",
  title: "Adding Ones to a Number",
  goal: "Add ones to a number like 38.",
  standard: "1.NBT.4",
  keyIdea: (
    <>
      <p>Keep the bigger number whole. Fill its ten if you can. Then add the rest.</p>
      <p>Or add the ones first. 10 ones make a new ten.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Adding Ones", make: addingProblem, buckets: BUCKETS },
    // Optional: not in Mixed, and its bucket is not in requiredBuckets (no stars).
    { label: "Challenge: adding 9", make: addNineChallenge, buckets: [CHALLENGE_BUCKET], optional: true },
  ],
  requiredBuckets: BUCKETS,
  test: addingTwoDigitOneDigitTest,
};
