import { SpeakSteps } from "../../../shared/anim/voice";
import { useRef, useState, type ReactNode } from "react";
import { EquationStrip, TenFrameGroup, TwoSides, CountOnPlayer, CountUpTo, TakeAwayHelp, countOnMs, countUpMs, takeAwayMs, useFlip, type Run, type Tone } from "../diagrams";
import { takeAwayHelp, takeAwayWay } from "../logic";
import { randInt } from "../../../shared/lib/math";
import { choice, pointing, type Problem, type Step, type VisualHelp } from "../../../shared/engine/types";
import { Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { equalSignAndEquationsTest } from "./EqualSignAndEquationsTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { PlayStopButton, usePlayer } from "../../../shared/anim/player";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { seqTones } from "../../../shared/components/colorWords";

// ============================================================================
// PICTURES
// ============================================================================

/**
 * One number as a ten-frame with its numeral under it. `label={false}` hides
 * the numeral: a help picture can show an amount to count but never prints
 * the answer before it is found.
 */
function Num({ n, tone, splitAt, tone2, crossFrom, label = true, small = false, xs = false }: { n: number; tone: Tone; splitAt?: number; tone2?: Tone; crossFrom?: number; label?: boolean; small?: boolean; xs?: boolean }) {
  return (
    <div style={{ width: xs ? 92 : small ? 112 : 168 }}>
      <TenFrameGroup value={n} tone={tone} splitAt={splitAt} tone2={tone2} crossFrom={crossFrom} />
      <p style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: 800, margin: "4px 0 0", minHeight: "1.9rem" }}>{label ? n : ""}</p>
    </div>
  );
}

/**
 * The box (☐) in a picture: a dashed "?" box the size of a ten frame, with a
 * "?" under it like a number's label, so "6 + ☐" is drawn as 6 + ☐, not as a
 * lone 6 (user request 2026-11-28, Unit 6 CFU Q3).
 */
function BoxSlot({ xs = false }: { xs?: boolean }) {
  const grey = "#8a7a5a";
  return (
    <div style={{ width: xs ? 56 : 80 }} role="img" aria-label="the box">
      <div style={{ height: xs ? 40 : 60, border: `3px dashed ${grey}`, borderRadius: 10, background: "#fffdf7", display: "grid", placeItems: "center", fontSize: xs ? 24 : 32, fontWeight: 900, color: grey }}>?</div>
      <p style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: 800, margin: "4px 0 0", minHeight: "1.9rem", color: grey }}>☐</p>
    </div>
  );
}

const Sign = ({ children }: { children: string }) => <span style={{ fontSize: "1.9rem", fontWeight: 800, alignSelf: "center" }}>{children}</span>;

/**
 * A row of pictures and signs, e.g. [5, "=", 2, "+", 3]. `nowrap` keeps an
 * equation on one line: a CFU picture with 3 numbers uses `<Num small>` and
 * `nowrap`, so on an iPad the last number never drops under the first (C3-03).
 */
const Row = ({ children, nowrap = false }: { children: ReactNode; nowrap?: boolean }) => (
  <div className="control-row" style={{ gap: 12, alignItems: "flex-start", flexWrap: nowrap ? "nowrap" : "wrap" }}>
    {children}
  </div>
);

/** A pick button's picture: two small ten-frames with "=" between them, and the equation under them. The frames shrink on a narrow screen (C2-07). */
function MiniEq({ left, right }: { left: number; right: number }) {
  return (
    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, width: "100%" }}>
      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", maxWidth: 216 }} aria-hidden>
        <span style={{ flex: "1 1 0", minWidth: 0, maxWidth: 96 }}>
          <TenFrameGroup value={left} tone="a" />
        </span>
        <span style={{ fontSize: 24, fontWeight: 800 }}>=</span>
        <span style={{ flex: "1 1 0", minWidth: 0, maxWidth: 96 }}>
          <TenFrameGroup value={right} tone="b" />
        </span>
      </span>
      <span style={{ fontSize: 26, fontWeight: 800 }} data-tts-say={`${left} is the same as ${right}`}>
        {left} = {right}
      </span>
    </span>
  );
}

/** "Is this true?" with the equation spoken as "the same as" (E1-29). */
const isItTrue = (eq: string) => <span data-tts-say={`Is ${eq.replace(" = ", " the same as ").replace(/\+/g, "plus").replace(/−/g, "minus")}?`}>{`${eq}. Is it true?`}</span>;

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// K–1 design (shared/components/KCheck.tsx): one short question at a time,
// a picture, big Yes/No buttons for "is it true?" (1.OA.7 itself), typed
// boxes for missing numbers. Targets the plan's named misconceptions:
// reading "=" as "the answer comes next" (so 5 = 2 + 3 looks backwards),
// an equation that needs no adding (8 = 8), and a missing number that is
// not last (8 + ☐ = 11, ☐ = 6 + 5). Each question gets a "Look here"
// pointer after its 2nd wrong try; "show it" (the Explore picture, played
// once: u456 C1-03) comes on the 3rd.

/** CFU "Look here" pointers: the Explore spot that teaches each question (shown after its 2nd miss). */
const LOOK = {
  // Watch round 1 (C1-04): eq-balance moved to the "No adding needed" tab (9 = 9), a "same" case.
  balance: { target: "eq-balance", label: "Explore: = means the same as", say: "Look here. Both sides are the same." },
  eitherSide: { target: "eq-either-side", label: "Explore: the total can be on either side", say: "Look here. The total can come first." },
  // Watch round 1 (C1-04): eq-scale opens 6 + 3 = 5 + 3, a "not the same" case (Q2 is false).
  scale: { target: "eq-scale", label: "Explore: add up each side", say: "Look here. Add up each side." },
  missing: { target: "eq-missing", label: "Explore: a box can hide a number", say: "Look here. Make both sides the same." },
  // C1-15: the "9 = 9" picture (no adding needed). Not 8 = 8, Q4's own question.
  // C2-06: the line doesn't name Q4's "Yes" answer.
  same: { target: "eq-same", label: "Explore: no adding needed", say: "Look here. Look at both sides." },
};

const YES_NO = [
  { id: "yes", label: "Yes, true" },
  { id: "no", label: "No, false" },
];

function EqualSignCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        // = means "the same as", checked with three pictures (C2-01: no
        // two-button "what does = mean?" pick). The true one is in the middle.
        (done) => (
          <PickCheck
            n={1}
            prompt="Which one is the same on both sides?"
            showPicture={<TwoSides a={6} b={0} c={6} d={0} box={false} hideZero run="once" compact />}
            options={[
              { id: "6=9", label: <MiniEq left={6} right={9} /> },
              { id: "6=6", label: <MiniEq left={6} right={6} /> },
              { id: "6=3", label: <MiniEq left={6} right={3} /> },
            ]}
            answer="6=6"
            why={{ "6=9": "Count both sides. Are they the same?", "6=3": "Count both sides. Are they the same?" }}
            showText="Watch: 6 on one side. 6 on the other side. They are the same."
            praise="Yes! = means the same as."
            look={LOOK.balance}
            onComplete={done}
          />
        ),
        // False (C2-01: the Yes/No answers are not all "Yes"). A wrong pick
        // brings a twin with new numbers, so the 2nd miss can show "Look here!".
        (done) => (
          <PickCheck
            n={2}
            prompt={isItTrue("6 = 2 + 3")}
            picture={
              <Row nowrap>
                <Num n={6} tone="a" small />
                <Sign>=</Sign>
                <Num n={2} tone="b" small />
                <Sign>+</Sign>
                <Num n={3} tone="b" small />
              </Row>
            }
            showPicture={<TwoSides a={6} b={0} c={2} d={3} box={false} hideZero run="once" compact />}
            options={YES_NO}
            answer="no"
            // Only heard just before the twin comes, so it doesn't ask a second question (E3-54).
            why={{ yes: "Add up each side. Try this one." }}
            showText="Watch: the first side is 6. 2 and 3 make 5. 5 is not 6."
            praise="Right! 2 + 3 is 5, not 6."
            // The spot that teaches a false sentence: add up each side (C3-04).
            look={LOOK.scale}
            // The twin is false too, so tapping "Yes" again never passes (C3-04).
            twin={{
              prompt: isItTrue("7 = 4 + 2"),
              picture: (
                <Row nowrap>
                  <Num n={7} tone="a" small />
                  <Sign>=</Sign>
                  <Num n={4} tone="b" small />
                  <Sign>+</Sign>
                  <Num n={2} tone="b" small />
                </Row>
              ),
              showPicture: <TwoSides a={7} b={0} c={4} d={2} box={false} hideZero run="once" compact />,
              options: YES_NO,
              answer: "no",
              why: { yes: "Add up each side. Are they the same?" },
              showText: "Watch: the first side is 7. 4 and 2 make 6. 6 is not 7.",
              praise: "Right! 4 + 2 is 6, not 7.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="7 + 1 = 6 + ☐. What number goes in the box?"
            answer={2}
            tone="c"
            picture={(m) =>
              m === "show" || m === "done" ? (
                <TwoSides a={7} b={1} c={6} d={2} box run={m === "show" ? "once" : "end"} compact />
              ) : (
                <Row nowrap>
                  <Num n={7} tone="a" xs />
                  <Sign>+</Sign>
                  <Num n={1} tone="a" xs />
                  <Sign>=</Sign>
                  <Num n={6} tone="b" xs />
                  <Sign>+</Sign>
                  <BoxSlot xs />
                </Row>
              )
            }
            nudge="Add up the first side. Make the other side match."
            why={{ 8: "The first side is 8. What goes with 6 to make 8?", 14: "Make both sides the same." }}
            showText="Watch: 7 + 1 is 8. 6 and 2 more make 8."
            praise="Yes! 7 + 1 = 6 + 2. Both are 8."
            // C1-11: a box question opens the box example (7 + 2 = 4 + ☐; its count 1 … 5 passes 2,
            // the same accepted pass-through as Q5).
            look={LOOK.missing}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={isItTrue("8 = 8")}
            picture={
              <Row>
                <Num n={8} tone="a" />
                <Sign>=</Sign>
                <Num n={8} tone="b" />
              </Row>
            }
            showPicture={<TwoSides a={8} b={0} c={8} d={0} box={false} hideZero run="once" compact />}
            options={YES_NO}
            answer="yes"
            why={{ no: "Look at both sides." }}
            showText="Watch: 8 on one side. 8 on the other side."
            praise="Yes! 8 is the same as 8."
            look={LOOK.same}
            twin={{
              prompt: isItTrue("7 = 7"),
              picture: (
                <Row>
                  <Num n={7} tone="a" />
                  <Sign>=</Sign>
                  <Num n={7} tone="b" />
                </Row>
              ),
              showPicture: <TwoSides a={7} b={0} c={7} d={0} box={false} hideZero run="once" compact />,
              options: YES_NO,
              answer: "yes",
              why: { no: "Look at both sides." },
              showText: "Watch: 7 on one side. 7 on the other side.",
              praise: "Yes! 7 is the same as 7.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={5}
            prompt="8 + ☐ = 11. What number goes in the box?"
            answer={3}
            tone="b"
            picture={(m) => (m === "show" || m === "done" ? <CountUpTo total={11} part={8} form="add" run={m === "show" ? "once" : "end"} /> : <Num n={8} tone="a" />)}
            // Make-10 hint, not counting (Mr. Lee 2026-12-01). Doesn't say the 3.
            nudge="8 needs how many to make 10? Then 1 more makes 11."
            why={{ 19: "Don't add 8 and 11.", 11: "11 is the total. What goes with 8?", 2: "8 + 2 = 10. You need 1 more to make 11.", 1: "8 + 1 is 9. Make 10 first." }}
            showText="Watch and listen: 9, 10, 11. That is 3."
            praise="Yes! 8 + 3 = 11."
            look={LOOK.missing}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={6}
            prompt="☐ = 6 + 5. What number goes in the box?"
            answer={11}
            tone="c"
            picture={(m) =>
              m === "show" || m === "done" ? (
                <CountOnPlayer a={6} b={5} makeTen totalFirst run={m === "show" ? "once" : "end"} />
              ) : (
                <Row>
                  <Num n={6} tone="a" />
                  <Sign>+</Sign>
                  <Num n={5} tone="b" />
                </Row>
              )
            }
            nudge="The box can come first. Add 6 + 5."
            why={{ 1: "Add. Don't take away." }}
            showText="Watch: 6 and 4 make 10. 1 more is 11."
            praise="Yes! 11 = 6 + 5."
            look={LOOK.eitherSide}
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


// Watch (MG2 Watch plan, Mr. Lee 2026-12-03): "Same on both sides?" beside "What goes in the
// box?", and a tab "No adding needed". What each Look here opens never shows its question's answer:
//   eq-scale             → left, 6 + 3 = 5 + 3 (Watch round 1, C1-04, Mr. Lee 2026-12-03): FALSE.
//                          9 and 8: the frames match spot for spot until one is left over, "Not the
//                          same." (Q2 "6 = 2 + 3" is false too, a different sentence.) 9 and 8 are
//                          no Unit 6 answer; 3 is Q5's answer, but only as a given number (the
//                          2026-11-26 shared-number exception).
//   eq-missing           → right, 7 + 2 = 4 + ☐: count 1 … 5, 5 in the box (Q3 asks 2, Q5 asks 3:
//                          passed in the count, kept, Mr. Lee 2026-12-03).
//   eq-same, eq-balance  → the "No adding needed" tab, 9 = 9 (Q4 asks about 8 = 8; Q1 picks 6 = 6;
//                          the lines don't say "yes"). It plays once after the pair (C1-03).
// Say lines ask; the pictures give the result (C1-15).
//   eq-either-side       → Now you try, Flip (Q6 asks 11; its default 6 + 3 = 9).

/** A side's name above its picture. */
const SideTitle = ({ children }: { children: ReactNode }) => <p style={{ margin: "0 0 4px", fontWeight: 800 }}>{children}</p>;

function EqualWatch() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Add up each side"
      examples={[
        {
          id: "same",
          label: "Same on both sides?",
          spot: "eq-scale",
          // Colors as in the picture: the first side green, the other side orange.
          // E2-03: asked with "the same as", never a false "=" sentence (the voice reads "=" as "equals").
          say: seqTones("Is 6 + 3 the same as 5 + 3? Add up each side.", [
            [6, "a"],
            [3, "a"],
            [5, "b"],
            [3, "b"],
          ]),
          render: (p) => (
            <>
              <SideTitle>Same on both sides?</SideTitle>
              <TwoSides a={6} b={3} c={5} d={3} box={false} compact={p.compact} fit={p.compact} playing={p.playing} keepEnd={p.keepEnd} onFinished={p.onFinished} startAt={p.startAt} />
            </>
          ),
        },
        {
          id: "box",
          label: "What goes in the box?",
          spot: "eq-missing",
          // C1-15: asks; the picture finds the 5 (purple in the picture).
          say: seqTones("7 + 2 is 9. 4 and how many more make 9?", [
            [7, "a"],
            [2, "a"],
            [4, "b"],
          ]),
          render: (p) => (
            <>
              <SideTitle>What goes in the box?</SideTitle>
              <TwoSides a={7} b={2} c={4} d={5} box compact={p.compact} fit={p.compact} playing={p.playing} keepEnd={p.keepEnd} onFinished={p.onFinished} startAt={p.startAt} />
            </>
          ),
        },
        {
          id: "no-add",
          label: "No adding needed",
          spot: "eq-same",
          moreSpots: [{ spot: "eq-balance" }],
          say: seqTones("= means the same as. No adding needed. 9 is the same as 9.", [
            [9, "a"],
            [9, "b"],
          ]),
          // "9 = 9": one full frame a side, no join (C2-03); only the sign acts.
          render: (p) => <TwoSides a={9} b={0} c={9} d={0} box={false} hideZero playing={p.playing} keepEnd={p.keepEnd} onFinished={p.onFinished} startAt={p.startAt} />,
        },
      ]}
    />
  );
}

/** C1-15: two ready-made sentences that need no adding to judge. */
type Preset = "same" | "swap" | null;

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // 6 + 3 = 5 + 4: no CFU numbers, and neither the total (9) nor what "Find
  // it" reveals (4) is a CFU answer (2, 3, 11), so a "Look here" never shows
  // one (C2-03b; 5 + 6 = 7 + 4 was suggested, but its total 11 is Q6's answer).
  const [first, setFirst] = useState(6);
  const [second, setSecond] = useState(3);
  const [third, setThird] = useState(5);
  const [fourth, setFourth] = useState(4);
  const [flipped, setFlipped] = useState(false);
  // Box mode: the fourth number is hidden in a box; "Find it" counts on from the third until both sides match.
  const [boxMode, setBoxMode] = useState(false);
  const [found, setFound] = useState(false);
  // Mr. Lee decision 1 (2026-12-03): no loop. A change plays the picture once, quietly (captions on
  // screen, not spoken), and holds the end; ▶️ Play (or ▶️ Find it) plays it with the voice.
  // In box mode a change only puts the box back to "?": Find it is the student's to tap.
  const player = usePlayer();
  const { playing, run } = player;
  const [loud, setLoud] = useState(false);
  // "9 = 9" draws one frame a side (no "+ 0"); any stepper change ends the preset.
  const [preset, setPreset] = useState<Preset>(null);
  const flipRef = useRef<HTMLDivElement>(null);
  useFlip(flipRef, flipped);

  const firstSide = first + second;
  const target = firstSide - third;
  const shownFourth = boxMode ? target : fourth;
  const canBox = third <= firstSide;

  // A number change: box mode back to "?" (new run, before picture); otherwise play once quietly.
  const changed = (box = boxMode) => {
    setFound(false);
    setLoud(false);
    if (box) {
      player.stop();
      player.bump();
    } else player.playOnce();
  };
  const playLoud = () => {
    if (playing) return player.pause();
    setFound(false);
    setLoud(true);
    player.playOnce();
  };
  const applyPreset = (p: Exclude<Preset, null>) => {
    const [a, b, c, d] = p === "same" ? [9, 0, 9, 0] : [5, 2, 2, 5];
    setFirst(a);
    setSecond(b);
    setThird(c);
    setFourth(d);
    setBoxMode(false);
    setPreset(p);
    changed(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <EqualWatch />

      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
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

      <ReadAloud as="p" className="muted small">
        = means the same as. Both sides must be the same. Try to make them match.
      </ReadAloud>
      {/* Each side's numbers get their ranges from each other, so a side is at most 20. */}
      <div className="control-row" data-readaloud-part>
        <Stepper
          label="First"
          value={first}
          min={0}
          max={20 - second}
          step={1}
          onChange={(v) => {
            setFirst(v);
            setPreset(null);
            // Box mode: the third number can't be more than this side.
            if (boxMode && third > v + second) setThird(v + second);
            changed();
          }}
          tone="a"
        />
        <Stepper
          label="Second"
          value={second}
          min={0}
          max={20 - first}
          step={1}
          onChange={(v) => {
            setSecond(v);
            setPreset(null);
            if (boxMode && third > first + v) setThird(first + v);
            changed();
          }}
          tone="a"
        />
        <span className="affix" style={{ fontWeight: 800, fontSize: 20 }}>
          =
        </span>
        <Stepper
          label="Third"
          value={third}
          min={0}
          max={boxMode ? firstSide : 20 - fourth}
          step={1}
          onChange={(v) => {
            setThird(v);
            setPreset(null);
            changed();
          }}
          tone="b"
        />
        {!boxMode && (
          <Stepper
            label="Fourth"
            value={fourth}
            min={0}
            max={20 - third}
            step={1}
            onChange={(v) => {
              setFourth(v);
              setPreset(null);
              changed();
            }}
            tone="b"
          />
        )}
      </div>
      <div ref={player.rootRef} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="control-row" data-readaloud-part>
          <PlayStopButton playing={playing} playLabel={boxMode ? "▶️ Find it" : undefined} onClick={playLoud} />
          <button
            type="button"
            className="btn ghost"
            disabled={!boxMode && !canBox}
            onClick={() => {
              if (boxMode) setFourth(Math.min(fourth, 20 - third)); // keep the fourth number in range
              setPreset(null);
              setBoxMode(!boxMode);
              changed(!boxMode);
            }}
          >
            {boxMode ? "👀 Show the hidden number" : "🙈 Hide a number in a box"}
          </button>
        </div>
        {/* The first side and the other side: each joins into one frame (count on from the bigger), then they are
            compared spot for spot. Plays once per change; "9 = 9": one full frame a side, no join (C2-03).
            Quiet after a change (captions on screen only); Play / Find it gives it the voice. */}
        <SpeakSteps on={loud && player.speak}>
          <TwoSides
            key={`${boxMode ? "box" : "sides"}-${run}-${first}-${second}-${third}-${fourth}-${preset ?? ""}`}
            a={first}
            b={second}
            c={third}
            d={shownFourth}
            box={boxMode}
            hideZero={preset === "same"}
            playing={playing}
            keepEnd
            onFinished={() => {
              player.stop();
              if (boxMode) setFound(true);
            }}
          />
        </SpeakSteps>
        {/* Says what to do; the picture finds the answer (C1-06). ≠ is never spoken "does not equal" (C1-16). */}
        <ReadAloud as="p" className={boxMode && found ? "feedback good" : "feedback"}>
          {boxMode
            ? found
              ? `Same! ${first} + ${second} = ${third} + ${shownFourth}. Both sides are ${firstSide}.`
              : `${first} + ${second} = ${third} + ☐. What goes in the box? Tap Find it.`
            : preset === "same"
              ? "Look at both sides. Are they the same?"
              : "Add up the first side. Add up the other side. Are they the same?"}
        </ReadAloud>
      </div>
      {/* C1-15: sentences that need no adding: 9 = 9 (one frame a side) and 5 + 2 = 2 + 5. The line follows the preset (E2-06). */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="control-row" data-readaloud-part>
          <button type="button" className={preset === "same" ? "btn primary" : "btn ghost"} onClick={() => applyPreset("same")} data-tts-say="9 is the same as 9">
            9 = 9
          </button>
          <button type="button" className={preset === "swap" ? "btn primary" : "btn ghost"} onClick={() => applyPreset("swap")} data-tts-say="5 plus 2 is the same as 2 plus 5">
            5 + 2 = 2 + 5
          </button>
        </div>
        <ReadAloud as="p" className="muted small">
          {preset === "swap" ? "No adding needed. Both sides have 5 and 2." : "No adding needed. 9 is the same as 9."}
        </ReadAloud>
      </div>
      <div {...lookHereSpot("eq-either-side")} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="control-row" style={{ alignItems: "center", gap: 16 }} data-readaloud-part>
          {/* Flip: the numbers slide to the other side of the = (before → slide → after). */}
          <div ref={flipRef}>
            <EquationStrip
              tokens={
                flipped
                  ? [{ value: firstSide, tone: "c", id: "total" }, "=", { value: first, tone: "a", id: "first" }, "+", { value: second, tone: "a", id: "second" }]
                  : [{ value: first, tone: "a", id: "first" }, "+", { value: second, tone: "a", id: "second" }, "=", { value: firstSide, tone: "c", id: "total" }]
              }
            />
          </div>
          <button type="button" className="btn ghost" onClick={() => setFlipped((f) => !f)}>
            ↔️ Flip
          </button>
        </div>
        <ReadAloud as="p" className="muted small" data-look-here-key>
          The total can come first. Tap Flip.
        </ReadAloud>
      </div>
      {/* Below the pictures, so students watch and try first, then check. On a first visit it waits for
          the Watch's left example ("Watch first", shared). */}
      {(introActive || showCheck) && <EqualSignCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================
// Before help, pictures show only the numbers the problem gives (separate
// frames, no colored missing part). After a wrong try the picture puts them
// together or splits the total; "Show me" plays the Explore model once
// (count on, count up, count back or keep the ten; C1-02, C1-03).

type Bucket = "equalSignUnknownLeft" | "trueFalseTrap" | "findUnknownNonFinal";
const BUCKETS: Bucket[] = ["equalSignUnknownLeft", "trueFalseTrap", "findUnknownNonFinal"];

/** "9, 10, 11" — the numbers you say counting from `from` to `to`. */
const countWords = (from: number, to: number) => {
  const dir = to > from ? 1 : -1;
  return Array.from({ length: Math.abs(to - from) }, (_, k) => from + (k + 1) * dir).join(", ");
};

/** Show me on step `i`. */
const showing = (help: VisualHelp | undefined, i: number) => !!help?.showMe && help.step === i;

/** Show me for a + b: start at the bigger, count on the other. */
const countOnStep = (a: number, b: number) => ({
  showMe: `Start at ${Math.max(a, b)}. Count on ${Math.min(a, b)}: ${countWords(Math.max(a, b), a + b)}.`,
  showMeHoldMs: countOnMs(a, b),
});

/**
 * The box is total − c (c + ☐ = total, ☐ + c = total, total − ☐ = c): count
 * on from c when that is the shorter count (logic.takeAwayWay "up");
 * otherwise take c away from the total, the shorter way (C1-02, C2-01:
 * count back 1–3, get to 10 first, or keep the ten).
 */
const boxPart = (total: number, c: number, form: "add" | "takeBox" = "add") => {
  const k = total - c;
  if (takeAwayWay(total, c) === "up")
    return {
      hint: `Start at ${c}. Count on to ${total}.`,
      showMe: `Start at ${c}. Count on to ${total}: ${countWords(c, total)}. That is ${k}.`,
      showMeHoldMs: countUpMs(total, c),
      pic: (run: Run) => <CountUpTo total={total} part={c} form={form} run={run} />,
    };
  const h = takeAwayHelp(total, c);
  return { hint: `${total} − ${c}. ${h.hint}`, showMe: `${total} − ${c}. ${h.showMe}`, showMeHoldMs: takeAwayMs(total, c), pic: (run: Run) => <TakeAwayHelp a={total} b={c} run={run} /> };
};

/** A number from lo..hi that isn't in `avoid`. */
function otherThan(lo: number, hi: number, avoid: number[]): number {
  const pool = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((n) => !avoid.includes(n));
  return pool[randInt(0, pool.length - 1)];
}

function equalSignUnknownLeftProblem(): Problem {
  if (Math.random() < 0.5) {
    // ☐ = A + B — the box comes first, breaking "the answer comes next".
    // Total at least 4, so another split (not a, not b) always exists for step 2.
    let a = 0;
    let b = 0;
    do {
      a = randInt(1, 11);
      b = randInt(1, Math.min(9, 20 - a));
    } while (a + b < 4);
    const total = a + b;
    // Step 2: the same total split another way (not a, not b), so nothing is copied.
    const c = otherThan(1, total - 1, [a, b]);
    return {
      title: "The box comes first",
      bucket: "equalSignUnknownLeft",
      story: `☐ = ${a} + ${b}`,
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 0) ? (
          <CountOnPlayer a={a} b={b} totalFirst run="once" />
        ) : showing(help, 1) ? (
          boxPart(total, c).pic("once")
        ) : done >= 2 ? (
          boxPart(total, c).pic("end")
        ) : done >= 1 || pointing(help, 0) ? (
          <Num n={total} tone="a" splitAt={a} tone2="b" label={done >= 1} />
        ) : (
          <Row>
            <Num n={a} tone="a" />
            <Sign>+</Sign>
            <Num n={b} tone="b" />
          </Row>
        ),
      steps: [
        {
          kind: "number",
          prompt: "What number goes in the box?",
          hint: `The box can come first. Add ${a} + ${b}.`,
          showMe: `${a} + ${b}: start at ${Math.max(a, b)}. Count on ${Math.min(a, b)}: ${countWords(Math.max(a, b), total)}.`,
          showMeHoldMs: countOnMs(a, b),
          explain: `${a} + ${b} = ${total}, so ☐ = ${total}.`,
          answer: total,
        },
        {
          kind: "number",
          prompt: `Now ${total} = ${c} + ☐. What number goes in the box?`,
          hint: `What goes with ${c} to make ${total}?`,
          showMe: boxPart(total, c).showMe,
          showMeHoldMs: boxPart(total, c).showMeHoldMs,
          explain: `${total} = ${c} + ${total - c}.`,
          answer: total - c,
          tone: "b",
        },
      ],
      wrapUp: `${total} = ${a} + ${b} = ${c} + ${total - c}.`,
    };
  }
  // A + B = C + ☐ — adding on both sides.
  let a = 0;
  let b = 0;
  do {
    a = randInt(2, 9);
    b = randInt(2, 9);
  } while (a + b > 18);
  const total = a + b;
  const c = otherThan(1, total - 1, [a, b]);
  const d = total - c;
  return {
    title: "Adding on both sides",
    bucket: "equalSignUnknownLeft",
    story: `${a} + ${b} = ${c} + ☐`,
    // "Show me" on the box: start at c on the other side, count on to the first side's total.
    visual: (done: number, help?: VisualHelp) =>
      showing(help, 1) || done >= 2 ? (
        boxPart(total, c).pic(showing(help, 1) ? "once" : "end")
      ) : showing(help, 0) ? (
        <CountOnPlayer a={a} b={b} tones={["a", "a"]} run="once" />
      ) : (
        <Row>
          {done >= 1 || pointing(help, 0) ? <Num n={total} tone="a" label={done >= 1} /> : (
            <>
              <Num n={a} tone="a" />
              <Sign>+</Sign>
              <Num n={b} tone="a" />
            </>
          )}
          <Sign>=</Sign>
          {pointing(help, 1) ? (
            <Num n={total} tone="b" splitAt={c} tone2="c" label={false} />
          ) : (
            <>
              <Num n={c} tone="b" />
              <Sign>+</Sign>
              <BoxSlot />
            </>
          )}
        </Row>
      ),
    steps: [
      { kind: "number", prompt: `Add up the first side: ${a} + ${b} = ?`, hint: `Start at ${Math.max(a, b)}. Count on ${Math.min(a, b)}.`, ...countOnStep(a, b), explain: `${a} + ${b} = ${total}.`, answer: total },
      {
        kind: "number",
        prompt: "What number goes in the box?",
        hint: `What goes with ${c} to make ${total}?`,
        showMe: boxPart(total, c).showMe,
        showMeHoldMs: boxPart(total, c).showMeHoldMs,
        explain: `${c} + ${d} = ${total}, the same as ${a} + ${b}.`,
        answer: d,
        tone: "b",
      },
    ],
    wrapUp: `${a} + ${b} = ${c} + ${d}. Both sides are ${total}.`,
  };
}

/** A wrong total near the real one, inside lo..hi (default 0..20). */
const nearMiss = (t: number, lo = 0, hi = 20) => {
  const options = [-2, -1, 1, 2].map((k) => t + k).filter((w) => w >= lo && w <= hi);
  return options[randInt(0, options.length - 1)];
};

const yesNo = (eq: string, isTrue: boolean, hint: string, explain: string): Step =>
  choice({ prompt: isItTrue(eq), hint, explain }, isTrue ? "Yes, true" : "No, false", [isTrue ? "No, false" : "Yes, true"]);

/**
 * "Is this true?" — the answer (yes/no) is decided first, 50/50, then the
 * equation is built to fit. Every kind has a typed step first, so the bucket
 * can't be passed by guessing.
 */
function trueFalseTrapProblem(): Problem {
  const kind = ["sumRight", "sumLeft", "bothSides", "subtract", "same"][randInt(0, 4)];
  const isTrue = Math.random() < 0.5;
  const title = "Is it true?";

  if (kind === "same") {
    // C1-12: no adding needed — one number a side, the same half the time.
    // The first step counts the first side (no numeral shown until it's typed).
    const n = randInt(1, 20);
    const m = isTrue ? n : nearMiss(n, 1, 20);
    return {
      title,
      bucket: "trueFalseTrap",
      story: "Look at both sides.",
      visual: (done: number) => (
        <Row>
          <Num n={n} tone="a" label={done >= 1} />
          <Sign>=</Sign>
          <Num n={m} tone="b" label={done >= 1} />
        </Row>
      ),
      steps: [
        { kind: "number", prompt: "How many on the first side?", hint: n > 10 ? "Count the first side. Start with the full ten." : "Count the first side.", explain: `The first side is ${n}.`, answer: n, tone: "a" },
        yesNo(`${n} = ${m}`, isTrue, "Look at both sides. Are they the same?", isTrue ? `${n} is the same as ${m}. It is true.` : `${n} is not ${m}. It is false.`),
      ],
      // E2-05: the equation is never the subject of a sentence ("12 = 13 is false" is heard "12 equals 13 is false").
      wrapUp: isTrue ? `${n} is the same as ${m}. It is true.` : `${n} is not the same as ${m}. It is false.`,
    };
  }

  if (kind === "subtract") {
    const a = randInt(5, 20);
    const b = randInt(1, Math.min(9, a - 1));
    const t = a - b;
    const shown = isTrue ? t : nearMiss(t);
    const eq = Math.random() < 0.5 ? `${a} − ${b} = ${shown}` : `${shown} = ${a} − ${b}`;
    // C1-02: count back only 1–3; otherwise count on from b, or keep the ten.
    const take = takeAwayHelp(a, b);
    return {
      title,
      bucket: "trueFalseTrap",
      story: eq,
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 0) || done >= 1 ? <TakeAwayHelp a={a} b={b} run={showing(help, 0) ? "once" : "end"} /> : pointing(help, 0) ? <TakeAwayHelp a={a} b={b} run="start" /> : <Num n={a} tone="c" />,
      steps: [
        { kind: "number", prompt: `${a} − ${b} = ?`, hint: take.hint, showMe: take.showMe, showMeHoldMs: takeAwayMs(a, b), explain: `${a} − ${b} = ${t}.`, answer: t },
        yesNo(eq, isTrue, "Look at both sides. Are they the same?", isTrue ? `${a} − ${b} = ${t}. Both sides are ${t}. It is true.` : `${a} − ${b} = ${t}, not ${shown}. It is false.`),
      ],
      wrapUp: `${a} − ${b} = ${t}.`,
    };
  }

  const a = randInt(1, 9);
  const b = randInt(1, 9);
  const t = a + b;

  if (kind === "bothSides") {
    // a + b = c + d: true when c + d is the same total; false when it is off by a little.
    // At most 18, so it can be written as two numbers of 9 or less.
    const otherTotal = isTrue ? t : nearMiss(t, 0, 18);
    const c = randInt(Math.max(0, otherTotal - 9), Math.min(9, otherTotal));
    const d = otherTotal - c;
    const eq = `${a} + ${b} = ${c} + ${d}`;
    return {
      title,
      bucket: "trueFalseTrap",
      story: eq,
      // Show me on each side's sum: that side joins, counting on from the bigger (C1-03).
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 0) ? (
          <CountOnPlayer a={a} b={b} tones={["a", "a"]} run="once" />
        ) : showing(help, 1) ? (
          <CountOnPlayer a={c} b={d} tones={["b", "b"]} run="once" />
        ) : (
          <Row>
            {done >= 1 || pointing(help, 0) ? <Num n={t} tone="a" label={done >= 1} /> : <Num n={a} tone="a" />}
            {!(done >= 1 || pointing(help, 0)) && (
              <>
                <Sign>+</Sign>
                <Num n={b} tone="a" />
              </>
            )}
            <Sign>=</Sign>
            {done >= 2 || pointing(help, 1) ? <Num n={otherTotal} tone="b" label={done >= 2} /> : <Num n={c} tone="b" />}
            {!(done >= 2 || pointing(help, 1)) && (
              <>
                <Sign>+</Sign>
                <Num n={d} tone="b" />
              </>
            )}
          </Row>
        ),
      steps: [
        { kind: "number", prompt: `Add up the first side: ${a} + ${b} = ?`, hint: `Start at ${Math.max(a, b)}. Count on ${Math.min(a, b)}.`, ...countOnStep(a, b), explain: `${a} + ${b} = ${t}.`, answer: t },
        { kind: "number", prompt: `Add up the other side: ${c} + ${d} = ?`, hint: `Start at ${Math.max(c, d)}. Count on ${Math.min(c, d)}.`, ...countOnStep(c, d), explain: `${c} + ${d} = ${otherTotal}.`, answer: otherTotal },
        yesNo(eq, isTrue, "Do both sides match?", isTrue ? `Both sides are ${t}. It is true.` : `${t} and ${otherTotal} are not the same. It is false.`),
      ],
      wrapUp: isTrue ? `${eq}. Both sides are ${t}.` : `${a} + ${b} = ${t}. ${c} + ${d} = ${otherTotal}. Not the same.`,
    };
  }

  // a + b = t (sumRight) or t = a + b (sumLeft: the total comes first).
  const shown = isTrue ? t : nearMiss(t);
  const eq = kind === "sumRight" ? `${a} + ${b} = ${shown}` : `${shown} = ${a} + ${b}`;
  return {
    title,
    bucket: "trueFalseTrap",
    story: eq,
    visual: (done: number, help?: VisualHelp) =>
      showing(help, 0) || done >= 1 ? (
        <CountOnPlayer a={a} b={b} run={showing(help, 0) ? "once" : "end"} />
      ) : pointing(help, 0) ? (
        <Num n={t} tone="a" splitAt={a} tone2="b" label={false} />
      ) : (
        <Row>
          <Num n={a} tone="a" />
          <Sign>+</Sign>
          <Num n={b} tone="b" />
        </Row>
      ),
    steps: [
      {
        kind: "number",
        prompt: `${a} + ${b} = ?`,
        hint: `Start at ${Math.max(a, b)}. Count on ${Math.min(a, b)}.`,
        ...countOnStep(a, b),
        explain: `${a} + ${b} = ${t}.`,
        answer: t,
      },
      yesNo(eq, isTrue, kind === "sumLeft" ? "The total can come first. Do both sides match?" : "Add it up. Are both sides the same?", isTrue ? `${a} + ${b} = ${t}. It is true.` : `${a} + ${b} = ${t}, not ${shown}. It is false.`),
    ],
    wrapUp: `${a} + ${b} = ${t}.`,
  };
}

/** "Which number is missing?" choices: for adding, the first / second number or the total; for taking away, the first / second number or what is left. */
const ADD_PARTS = ["the first number", "the second number", "the total"];
const TAKE_PARTS = ["the first number", "the second number", "what is left"];

function findUnknownNonFinalProblem(): Problem {
  const shape = ["addSecond", "addFirst", "takeSecond", "takeFirst", "total"][randInt(0, 4)];
  const title = "Find the missing number";
  const partStep = (parts: string[], idx: number, hint: string) =>
    choice({ prompt: "Which number is missing?", hint, explain: `${parts[idx][0].toUpperCase()}${parts[idx].slice(1)} is missing.` }, parts[idx], parts.filter((_, i) => i !== idx));

  if (shape === "addSecond" || shape === "addFirst") {
    const known = randInt(1, 15);
    const unknown = randInt(1, Math.min(9, 20 - known));
    const c = known + unknown;
    const story = shape === "addSecond" ? `${known} + ☐ = ${c}` : `☐ + ${known} = ${c}`;
    // C2-01: count on from the known number when that is the shorter count, otherwise take it away from the total.
    const bp = boxPart(c, known);
    return {
      title,
      bucket: "findUnknownNonFinal",
      story,
      // Before help: the total, all one color. Stuck on the box: the known part and the rest.
      // Show me: count on from the known number, or take it away, the shorter way (C1-03, C2-01).
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 1) || done >= 2 ? (
          bp.pic(showing(help, 1) ? "once" : "end")
        ) : pointing(help, 1) ? (
          <Num n={c} tone="a" splitAt={known} tone2="c" />
        ) : (
          <Num n={c} tone="a" />
        ),
      steps: [
        partStep(ADD_PARTS, shape === "addSecond" ? 1 : 0, "Where is the box?"),
        {
          kind: "number",
          prompt: "What number goes in the box?",
          hint: bp.hint,
          showMe: bp.showMe,
          showMeHoldMs: bp.showMeHoldMs,
          explain: shape === "addSecond" ? `${known} + ${unknown} = ${c}.` : `${unknown} + ${known} = ${c}.`,
          answer: unknown,
          tone: "b",
        },
      ],
      wrapUp: shape === "addSecond" ? `${known} + ${unknown} = ${c}.` : `${unknown} + ${known} = ${c}.`,
    };
  }
  if (shape === "takeSecond") {
    // a − ☐ = c: the box is the number you take away (1–9).
    const a = randInt(5, 19);
    const unknown = randInt(1, Math.min(9, a));
    const c = a - unknown;
    // C1-02: 1–3 taken away → count back to c; 0 left (a − ☐ = 0): take them all away, nothing to count.
    // More (C2-01): start at c and count on to a when that is the shorter count, otherwise take c away from a.
    const back = unknown <= 3 || c === 0;
    const bp = boxPart(a, c, "takeBox");
    return {
      title,
      bucket: "findUnknownNonFinal",
      story: `${a} − ☐ = ${c}`,
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 1) || done >= 2 ? (
          back ? <TakeAwayHelp a={a} b={unknown} run={showing(help, 1) ? "once" : "end"} /> : bp.pic(showing(help, 1) ? "once" : "end")
        ) : (
          <Num n={a} tone="c" crossFrom={pointing(help, 1) ? c : undefined} />
        ),
      steps: [
        partStep(TAKE_PARTS, 1, "Where is the box?"),
        {
          kind: "number",
          prompt: "What number goes in the box?",
          hint: back ? "The box is the number you take away." : bp.hint,
          showMe:
            c === 0 && unknown > 3
              ? `Take away all ${a}. 0 are left. The box is ${unknown}.`
              : back
                ? `Start at ${a}. Count back to ${c}: ${countWords(a, c)}. That is ${unknown}.`
                : bp.showMe,
          showMeHoldMs: back ? takeAwayMs(a, unknown) : bp.showMeHoldMs,
          explain: `${a} − ${unknown} = ${c}.`,
          answer: unknown,
        },
      ],
      wrapUp: `${a} − ${unknown} = ${c}.`,
    };
  }
  if (shape === "takeFirst") {
    // ☐ − b = c (1.OA.8): the box is the start. Add back what was taken away.
    const b = randInt(1, 9);
    const c = randInt(0, 20 - b);
    const unknown = b + c;
    return {
      title,
      bucket: "findUnknownNonFinal",
      story: `☐ − ${b} = ${c}`,
      // Show me: add back — the bigger drops in, the other counts on (C1-03).
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 1) || done >= 2 ? (
          <CountOnPlayer a={c} b={b} run={showing(help, 1) ? "once" : "end"} />
        ) : pointing(help, 1) ? (
          <Num n={unknown} tone="a" splitAt={c} tone2="c" label={false} />
        ) : (
          <Num n={c} tone="a" />
        ),
      steps: [
        partStep(TAKE_PARTS, 0, "Where is the box?"),
        {
          kind: "number",
          prompt: "What number goes in the box?",
          hint: `${b} went away. Add ${b === 1 ? "it" : "them"} back to ${c}.`,
          showMe: `${c} ${c === 1 ? "is" : "are"} left. Add back the ${b}: ${c} + ${b} = ${unknown}.`,
          showMeHoldMs: countOnMs(c, b),
          explain: `${unknown} − ${b} = ${c}.`,
          answer: unknown,
        },
      ],
      wrapUp: `${unknown} − ${b} = ${c}.`,
    };
  }
  // a + b = ☐ — so "the total" is sometimes the missing part.
  const a = randInt(1, 9);
  const b = randInt(1, 9);
  const total = a + b;
  return {
    title,
    bucket: "findUnknownNonFinal",
    story: `${a} + ${b} = ☐`,
    visual: (done: number, help?: VisualHelp) =>
      showing(help, 1) || done >= 2 ? (
        <CountOnPlayer a={a} b={b} run={showing(help, 1) ? "once" : "end"} />
      ) : pointing(help, 1) ? (
        <Num n={total} tone="a" splitAt={a} tone2="b" label={false} />
      ) : (
        <Row>
          <Num n={a} tone="a" />
          <Sign>+</Sign>
          <Num n={b} tone="b" />
        </Row>
      ),
    steps: [
      partStep(ADD_PARTS, 2, "Where is the box?"),
      {
        kind: "number",
        prompt: "What number goes in the box?",
        hint: `Start at ${Math.max(a, b)}. Count on ${Math.min(a, b)}.`,
        ...countOnStep(a, b),
        explain: `${a} + ${b} = ${total}.`,
        answer: total,
      },
    ],
    wrapUp: `${a} + ${b} = ${total}.`,
  };
}

function equalSignProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];
  if (bucket === "equalSignUnknownLeft") return equalSignUnknownLeftProblem();
  if (bucket === "trueFalseTrap") return trueFalseTrapProblem();
  return findUnknownNonFinalProblem();
}

export const equalSignAndEquations: Unit = {
  id: "equalSignAndEquations",
  title: "Equal Sign and Number Sentences",
  goal: "Learn what = means. Find the missing number.",
  standard: "1.OA.7, 1.OA.8",
  keyIdea: (
    <>
      <p>= means the same as. Both sides are the same.</p>
      <p>The missing number can be anywhere.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // Reasoning about number sentences, re-derived each time — not a fact
  // to memorize (contrast Unit 5's fluency buckets).
  problems: [{ label: "Equal Sign", make: equalSignProblem, buckets: BUCKETS, bucketNames: { equalSignUnknownLeft: "The box comes first", trueFalseTrap: "True or false?", findUnknownNonFinal: "Find the missing number" } }],
  requiredBuckets: BUCKETS,
  test: equalSignAndEquationsTest,
};
