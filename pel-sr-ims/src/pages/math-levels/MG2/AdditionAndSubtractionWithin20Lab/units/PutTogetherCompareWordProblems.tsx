import { SpeakSteps } from "../../../shared/anim/voice";
import { useRef, useState, type ReactNode } from "react";
import {
  CompareRows,
  TenFrameGroup,
  PutTogetherPicture,
  CompareLoop,
  CountOnPlayer,
  PartMissingPlayer,
  countOnMs,
  partMissingMs,
  compareMs,
  type MoveOne,
} from "../diagrams";
import { extrasWord, storySentenceChoices, takeAwayHelp } from "../logic";
import { randInt, pick } from "../../../shared/lib/math";
import { choice, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { putTogetherCompareWordProblemsTest } from "./PutTogetherCompareWordProblemsTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { PlayStopButton, usePlayer } from "../../../shared/anim/player";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { Toned, seqTones, wordTones } from "../../../shared/components/colorWords";

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// K–1 design (shared/components/KCheck.tsx): one short question at a time,
// a picture, typed answers. Targets the plan's named misconceptions:
// subtracting the wrong way on a "fewer" compare story, treating "more" /
// "fewer" as the operation instead of reading which amount is bigger (both
// asked about the SAME two rows, one after the other), and treating a
// both-parts-missing story as having one right answer. Each question gets a
// "Look here" pointer after its 2nd wrong try; "show it" comes on the 3rd.

/** CFU "Look here" pointers: the Explore spot that teaches each question (shown after its 2nd miss). */
const LOOK = {
  whole: { target: "ptc-whole", label: "Explore: put together", say: "Look here. Put the two parts together." },
  ways: { target: "ptc-ways", label: "Explore: try different splits", say: "Look here. Try other splits." },
  part: { target: "ptc-part", label: "Explore: find a missing part", say: "Look here. Start with the total. Take away the part." },
  // Q4/Q5 (typed): the same line as their nudge (E2-45).
  diff: { target: "ptc-diff", label: "Explore: compare", say: "Look here. Match them up. Count the extras." },
  // Q6 (which number sentence): its own line.
  diffPick: { target: "ptc-diff", label: "Explore: compare", say: "Look here. Start with the bigger number. Take away the smaller." },
};

/** Two given amounts, each its own ten-frame (nothing combined before a try). */
function TwoParts({ a, b }: { a: number; b: number }) {
  return (
    <div className="control-row" style={{ gap: 20, alignItems: "flex-start" }}>
      <TenFrameGroup value={a} tone="a" />
      <TenFrameGroup value={b} tone="b" />
    </div>
  );
}

const CRAYONS: [{ label: string; count: number; tone: "a" | "b" }, { label: string; count: number; tone: "a" | "b" }] = [
  { label: "Lily", count: 9, tone: "a" },
  { label: "Ben", count: 5, tone: "b" },
];
/** Lily's and Ben's crayons: the rows, the extras ringed after a wrong try, and show-it plays the match-and-count once (C1-03). */
const crayons = (m: "ask" | "wrong" | "show" | "done") =>
  m === "show" || m === "done" ? <CompareLoop rows={CRAYONS} mode="gap" run={m === "show" ? "once" : "end"} scale={1.3} /> : <CompareRows rows={CRAYONS} showGap={m === "wrong"} spread={m === "ask"} />;

function PutTogetherCompareCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="Mia has 4 green buttons and 5 orange buttons. How many buttons in all?"
            answer={9}
            tone="c"
            // Show it plays the Explore model once (C1-03): the bigger part (orange 5) drops in, the 4 green count on.
            picture={(m) => (m === "show" || m === "done" ? <CountOnPlayer a={4} b={5} run={m === "show" ? "once" : "end"} /> : <TwoParts a={4} b={5} />)}
            nudge="Put the two parts together."
            why={{ 1: "Put them together. Don't take away." }}
            showText="Watch: start at 5. Count on 4: 6, 7, 8, 9."
            praise="Yes! 4 + 5 = 9."
            look={LOOK.whole}
            onComplete={done}
          />
        ),
        // Both parts unknown, as two typed splits of the same 6 (C2-01: the
        // old "Is there just one way?" two-button pick is gone). Q2's praise
        // doesn't name 1 and 5, which is Q3's answer. Q2 says the part right
        // away (E3-53: no "Some are…" that "2 are…" then replaces).
        (done) => (
          <TypeCheck
            n={2}
            prompt="Jake has 6 cards. 2 are sports cards. The rest are animal cards. How many are animal cards?"
            answer={4}
            tone="b"
            // Show it (C1-03/C1-07): the 6, take away 2 by counting back (5, 4), the rest fills the Part box.
            picture={(m) => (m === "ask" ? <TenFrameGroup value={6} tone="c" /> : m === "wrong" ? <TenFrameGroup value={6} tone="a" splitAt={2} tone2="b" /> : <PartMissingPlayer total={6} part={2} run={m === "show" ? "once" : "end"} compact />)}
            nudge="Start at 6. Take away the 2."
            why={{ 8: "6 cards in all. Don't add.", 6: "6 is all the cards." }}
            showText="Watch: start at 6. Count back 2: 5, 4."
            praise="Yes! 2 and 4 make 6."
            look={LOOK.part}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="Now 5 are sports cards. How many are animal cards?"
            answer={1}
            tone="b"
            // Show it: the 6, the 5 crossed out, the rest counted (C1-07).
            picture={(m) => (m === "ask" ? <TenFrameGroup value={6} tone="c" /> : m === "wrong" ? <TenFrameGroup value={6} tone="a" splitAt={5} tone2="b" /> : <PartMissingPlayer total={6} part={5} run={m === "show" ? "once" : "end"} compact />)}
            nudge="Start at 6. Take away the 5."
            why={{ 11: "6 cards in all. Don't add.", 6: "6 is all the cards.", 4: "Now 5 are sports cards." }}
            showText="Watch: 5 are sports cards. Count the rest: 1."
            praise="Yes! You can split 6 many ways."
            look={LOOK.ways}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="Lily has 9 crayons. Ben has 5. How many more crayons does Lily have than Ben?"
            answer={4}
            tone="a"
            picture={crayons}
            nudge="Match them up. Count the extras."
            why={{ 14: "Don't add. Match them up.", 9: "That is all of Lily's.", 5: "That is all of Ben's." }}
            showText="Watch: match them up. The extras are 1, 2, 3, 4."
            praise="Yes! Lily has 4 more."
            look={LOOK.diff}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={5}
            prompt="How many fewer crayons does Ben have than Lily?"
            answer={4}
            tone="b"
            picture={crayons}
            nudge="Match them up. Count the extras."
            why={{ 14: "Don't add. Match them up.", 5: "That is all of Ben's.", 9: "That is all of Lily's." }}
            showText="Watch: match them up. Ben is missing 1, 2, 3, 4."
            praise="Yes! 4 more. 4 fewer. Same gap."
            look={LOOK.diff}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={6}
            prompt="Ben has 5 crayons. Lily has 9. Which one finds how many fewer?"
            // Ben's 5 start spread out and line up after the first wrong tap (Mr. Lee 2026-12-01).
            picture={(m) => (
              <CompareRows
                rows={[
                  { label: "Ben", count: 5, tone: "b" },
                  { label: "Lily", count: 9, tone: "a" },
                ]}
                spread={m === "ask"}
              />
            )}
            // Show it plays the match-and-count once (C1-03); its equation is 9 − 5.
            showPicture={
              <CompareLoop
                rows={[
                  { label: "Ben", count: 5, tone: "b" },
                  { label: "Lily", count: 9, tone: "a" },
                ]}
                mode="gap"
                run="once"
                scale={1.3}
              />
            }
            options={[
              { id: "5-9", label: "5 − 9" },
              { id: "9-5", label: "9 − 5" },
              { id: "9+5", label: "9 + 5" },
            ]}
            answer="9-5"
            why={{ "5-9": "Start with the bigger number.", "9+5": "Don't add. Find the extras." }}
            showText="Watch: 9 − 5 finds the extras."
            praise="Yes! 9 − 5 = 4."
            look={LOOK.diffPick}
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
 * Watch (MG2 Explore Watch plan, Mr. Lee 2026-12-03, decision 3): put
 * together 6 + 7 = 13 beside the same story with a part missing (13 in all,
 * 6 green, how many orange? 7); a 3rd tab compares Lily's 8 and Ben's 3 (the
 * gap is 5). None of these is a Check answer (9, 4, 1, 4, 4; Q6 is 9 − 5).
 * Look here: "ptc-whole" → left, "ptc-part" → right, "ptc-diff" → the Compare
 * tab. "ptc-ways" stays on "Move one" in Now you try.
 * Watch round 1 (2026-12-03): the Compare tab now plays once by itself after the
 * pair's turns (shared carousel, C1-03), and says both "more" and "fewer" (Q4, Q5;
 * E1-06 / C1-07). The pair's lines say "total" (E1-03) and leave the result to the
 * picture (C1-15). Side names on screen (E1-09). Part missing fits the column (C1-14).
 * Counts pass through Check answers (8, 9 on the left; extras 1–5 on Compare): kept,
 * Mr. Lee 2026-12-03 (E1-07 / C1-13).
 */
function WatchParts() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Parts and total"
      examples={[
        {
          id: "together",
          label: "Put together",
          spot: "ptc-whole",
          say: seqTones("Start at the bigger number: 7. Count on 6 to find the total.", [[7, "b"], [6, "a"]]),
          render: (p) => (
            <>
              <SideTitle>Put together</SideTitle>
              <PutTogetherPicture green={6} orange={7} {...p} />
            </>
          ),
        },
        {
          id: "part",
          label: "Part missing",
          spot: "ptc-part",
          say: (
            <>
              The total is <Toned tone="c">13</Toned>. Take away the <Toned tone="a">6 green</Toned>. The rest are <Toned tone="b">orange</Toned>.
            </>
          ),
          render: (p) => (
            <>
              <SideTitle>Part missing</SideTitle>
              <PartMissingPlayer total={13} part={6} fit={p.compact} {...p} />
            </>
          ),
        },
        {
          id: "compare",
          label: "Compare",
          spot: "ptc-diff",
          say: wordTones("Lily has 8. Ben has 3. Match them up. How many more? How many fewer?", { Lily: "a", "8": "a", Ben: "b", "3": "b" }),
          render: (p) => (
            <CompareLoop
              rows={[
                { label: "Lily", count: 8, tone: "a" },
                { label: "Ben", count: 3, tone: "b" },
              ]}
              mode="gap"
              sayMoreFewer
              {...p}
            />
          ),
        },
      ]}
    />
  );
}

/** A Watch side's name above its picture (E1-09: the Look-here labels use these words). */
const SideTitle = ({ children }: { children: ReactNode }) => <p style={{ margin: "0 0 4px", fontWeight: 800 }}>{children}</p>;

/**
 * A "Now you try" picture (Mr. Lee decision 1, 2026-12-03): no loop. `quiet()` (a number change)
 * plays it once with its captions on screen but not spoken and holds the end; `toggle` is the
 * ▶️ Play / ⏹️ Stop button, which replays it with the voice.
 */
function useTryPlayer() {
  const p = usePlayer();
  return {
    ...p,
    quiet: () => {
      p.playOnce();
      p.hush();
    },
    toggle: () => (p.playing ? p.pause() : p.playOnce()),
  };
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // Not the CFU's numbers (4 + 5, 9 and 5), so a "Look here" never shows a CFU answer.
  // 7 + 8 (C1-16: not the Watch's 6 + 7): both "Move one" buttons work on first load, and the
  // total passes 10 (15; part 7). No Check answer (9, 4, 1, 4, 4).
  const [green, setGreen] = useState(7);
  const [orange, setOrange] = useState(8);
  const total = green + orange;
  // "Move one over": the picture plays the hop and holds it (no loop to go back to).
  const [move, setMove] = useState<MoveOne | null>(null);
  const moveSeq = useRef(0);
  const joinP = useTryPlayer();
  // "Part missing" for the student's own numbers: Play plays it once and holds the answer; a number
  // change goes back to the "?" (it doesn't play on its own, so two pictures never move at once).
  const partP = useTryPlayer();
  const moveOne = (toOrange: boolean) => {
    moveSeq.current += 1;
    joinP.stop();
    partP.reset();
    setMove({ id: moveSeq.current, fromGreen: green, fromOrange: orange });
    setGreen(toOrange ? green - 1 : green + 1);
    setOrange(toOrange ? orange + 1 : orange - 1);
  };
  const setPart = (g: number, o: number) => {
    setMove(null);
    partP.reset();
    setGreen(g);
    setOrange(o);
    joinP.quiet();
  };

  // C1-16: not the Watch's 8 and 3. Gap 5, no Check answer.
  const [lily, setLily] = useState(7);
  const [ben, setBen] = useState(2);
  const [say, setSay] = useState<"gap" | "more" | "fewer">("gap");
  const cmpP = useTryPlayer();
  const lilyBigger = lily >= ben;
  const [bigName, bigN, smallName, smallN] = lilyBigger ? ["Lily", lily, "Ben", ben] : ["Ben", ben, "Lily", lily];
  const diff = bigN - smallN;

  // Read-aloud lines say what to do; the picture's own caption finds the answer (C1-06).
  const compareLine =
    say === "more" && diff > 0
      ? `${smallName} has ${smallN}. ${bigName} has ${diff} more. Match them up. Then add the ${extrasWord(diff)}.`
      : say === "fewer" && diff > 0
        ? `${bigName} has ${bigN}. ${smallName} has ${diff} fewer. Count ${diff} ${extrasWord(diff)}. Match up the rest.`
        : diff === 0
          ? `${bigName} has ${bigN}. ${smallName} has ${smallN}. Match them up. Are there extras?`
          : `${bigName} has ${bigN}. ${smallName} has ${smallN}. Match them up. Count the extras.`;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <WatchParts />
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

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <ReadAloud as="p" className="muted small">
          Put together: two parts make a total.
        </ReadAloud>
        {/* Each part's range comes from the other, so the total stays at most 20. */}
        <div className="control-row" data-readaloud-part>
          <Stepper label="Green" value={green} min={0} max={20 - orange} step={1} onChange={(v) => setPart(v, orange)} tone="a" />
          <Stepper label="Orange" value={orange} min={0} max={20 - green} step={1} onChange={(v) => setPart(green, v)} tone="b" />
        </div>
        <div ref={joinP.rootRef} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="control-row" data-readaloud-part>
            <PlayStopButton
              playing={joinP.playing}
              onClick={() => {
                setMove(null);
                joinP.toggle();
              }}
            />
          </div>
          {/* The bigger part drops into the Total, the other counts on (7 … 8, 9, 10, "10!" …); plays once
              and holds the total. Keyed by the run, so each play starts from the two parts. */}
          <SpeakSteps on={joinP.speak}>
            <div key={`join-${joinP.run}`}>
              <PutTogetherPicture green={green} orange={orange} move={move} onMoveDone={() => undefined} playing={joinP.playing} keepEnd onFinished={joinP.stop} />
            </div>
          </SpeakSteps>
          <ReadAloud as="p" className="muted small">
            {green === orange ? "Put the two parts together. Start at one part. Count on." : "Put the two parts together. Start at the bigger number. Count on."}
          </ReadAloud>
        </div>
        <div {...lookHereSpot("ptc-ways")}>
          <div className="control-row" data-readaloud-part>
            <button type="button" className="btn ghost" disabled={green <= 0} onClick={() => moveOne(true)}>
              🟠 Move one to orange
            </button>
            <button type="button" className="btn ghost" disabled={orange <= 0} onClick={() => moveOne(false)}>
              🟢 Move one to green
            </button>
          </div>
          <ReadAloud as="p" className="muted small" data-look-here-key>
            Try other green and orange splits. The total stays the same.
          </ReadAloud>
        </div>
        <div ref={partP.rootRef} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="control-row" data-readaloud-part>
            <PlayStopButton playing={partP.playing} onClick={partP.toggle} />
          </div>
          {/* Part missing (C1-07): acted out in the Total frame; the Part box fills from the leftovers.
              Keyed by the run and the numbers, so Play always starts from the "?". */}
          <SpeakSteps on={partP.speak}>
            <PartMissingPlayer key={`part-${partP.run}-${green}-${orange}`} total={total} part={green} playing={partP.playing} keepEnd={partP.lookOnce} onFinished={partP.stop} />
          </SpeakSteps>
          <ReadAloud as="p" className="muted small">
            Part missing? Start with the total. Take away the part.
          </ReadAloud>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <ReadAloud as="p" className="muted small">
          Compare: match them up. Find the extras.
        </ReadAloud>
        <div className="control-row" data-readaloud-part>
          <Stepper
            label="Lily"
            value={lily}
            min={0}
            max={20}
            step={1}
            onChange={(v) => {
              setLily(v);
              cmpP.quiet();
            }}
            tone="a"
          />
          <Stepper
            label="Ben"
            value={ben}
            min={0}
            max={20}
            step={1}
            onChange={(v) => {
              setBen(v);
              cmpP.quiet();
            }}
            tone="b"
          />
          <Segmented
            label="Say it"
            value={say}
            onChange={(v) => {
              setSay(v);
              cmpP.quiet();
            }}
            options={[
              { id: "gap", label: "The gap" },
              { id: "more", label: "More than" },
              { id: "fewer", label: "Fewer than" },
            ]}
          />
        </div>
        {/* "ptc-diff" moved to the Watch's Compare tab (2026-12-03); these are the student's own rows. */}
        <div ref={cmpP.rootRef} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="control-row" data-readaloud-part>
            <PlayStopButton playing={cmpP.playing} onClick={cmpP.toggle} />
          </div>
          {/* The gap: match, count the extras. More than: the bigger row is the "?" and grows.
              Fewer than: the smaller row is the "?" and fills under the rest (C1-01). Plays once, holds. */}
          <SpeakSteps on={cmpP.speak}>
            <CompareLoop
              key={`${lily}-${ben}-${say}-${cmpP.run}`}
              rows={[
                { label: "Lily", count: lily, tone: "a" },
                { label: "Ben", count: ben, tone: "b" },
              ]}
              mode={say}
              playing={cmpP.playing}
              keepEnd
              onFinished={cmpP.stop}
            />
          </SpeakSteps>
          <ReadAloud as="p" className="muted small">
            {compareLine}
          </ReadAloud>
          {say === "gap" && diff > 0 && (
            <ReadAloud as="p" className="muted small">
              {bigName} has more. {smallName} has fewer. It is the same gap.
            </ReadAloud>
          )}
        </div>
      </div>
      {/* Below the picture, so students explore first, then check. The Check waits on a first visit
          until the Watch's left example has played ("Watch first", shared). */}
      {(introActive || showCheck) && <PutTogetherCompareCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "ptaTotalUnknown" | "ptaAddendUnknown" | "ptaBothAddendsUnknown" | "compareDiffMore" | "compareDiffFewer" | "compareBiggerUnknown" | "compareSmallerUnknown";
const BUCKETS: Bucket[] = ["ptaTotalUnknown", "ptaAddendUnknown", "ptaBothAddendsUnknown", "compareDiffMore", "compareDiffFewer", "compareBiggerUnknown", "compareSmallerUnknown"];

// `one` is the singular ("1 button"). Mia's buttons are green and orange, the lab's two colors.
// Parts are words that also work alone ("3 are big"), not nouns ("3 are sports").
const ITEM_CONTEXTS = [
  { person: "Mia", item: "buttons", one: "button", partA: "green", partB: "orange" },
  { person: "Jake", item: "cards", one: "card", partA: "big", partB: "small" },
  { person: "Ava", item: "beads", one: "bead", partA: "round", partB: "square" },
  { person: "Liam", item: "stickers", one: "sticker", partA: "star", partB: "heart" },
];

const COMPARE_CONTEXTS = [
  { a: "Lily", b: "Ben", item: "crayons", one: "crayon" },
  { a: "Noah", b: "Ella", item: "pencils", one: "pencil" },
  { a: "Grace", b: "Max", item: "toy cars", one: "toy car" },
  { a: "Ivy", b: "Sam", item: "seashells", one: "seashell" },
];

/** "1 button" / "3 buttons". */
const count = (n: number, ctx: { item: string; one: string }) => `${n} ${n === 1 ? ctx.one : ctx.item}`;
const isAre = (n: number) => (n === 1 ? "is" : "are");
/** "9, 10, 11" — the numbers you say counting from `from` to `to`. */
const countWords = (from: number, to: number) => {
  const dir = to > from ? 1 : -1;
  return Array.from({ length: Math.abs(to - from) }, (_, k) => from + (k + 1) * dir).join(", ");
};

/**
 * Show me for a missing part (C1-07 + C1-02 + C2-01): the line the
 * Part-missing picture acts out — count back 1–3, take the part away and
 * count the rest, get to 10 first, or keep the ten and count on from 10.
 */
function partMissingShowMe(total: number, part: number): string {
  const r = total - part;
  const h = takeAwayHelp(total, part);
  if (h.way === "zero" || h.way === "back") return `Start at ${total}. Count back ${part}: ${countWords(total, r)}. The rest ${isAre(r)} ${r}.`;
  if (h.way === "up" || h.way === "all") return `Start at ${total}. Take away the ${part}. Count the rest: ${countWords(0, r)}.`;
  if (h.way === "down") return `Start at ${total}. Take away ${total - 10} to get to 10. Then take away ${part - (total - 10)} more. The rest are ${r}.`;
  return r === 10 ? `Start at ${total}. Take away the ${part}. Keep the ten. The rest are 10.` : `Start at ${total}. Take away the ${part}. Keep the ten. Count on from 10: ${countWords(10, r)}.`;
}

function roleChoice(correct: "the total" | "a part") {
  return choice({ prompt: "What is missing?", hint: "The story tells two numbers. Which one is missing?", explain: correct === "the total" ? "The total is missing." : "A part is missing." }, correct, [correct === "the total" ? "a part" : "the total"]);
}

/**
 * The student picks the number sentence for this story (C1-07). One prompt
 * for every story (all6 E1-25); a compare story's hint is about the two rows,
 * not "put together or take away" (all6 E1-23).
 */
function sentenceChoice(prompt: string, p: number, q: number, correct: string, answer: number, compare = false) {
  return choice(
    { prompt, hint: compare ? "Look at the two rows. Who has more?" : "Do you put together or take away?", explain: `${correct} matches the story.` },
    correct,
    storySentenceChoices(p, q, correct, answer) // misconceptions: the other sign (keyword), the two numbers the wrong way
  );
}

/** Show me on step `i` (the picture plays the model once, C1-03). */
const showing = (help: VisualHelp | undefined, i: number) => !!help?.showMe && help.step === i;

function wordProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "ptaTotalUnknown") {
    const ctx = pick(ITEM_CONTEXTS);
    const a = randInt(1, 9);
    const b = randInt(1, 9);
    const total = a + b;
    const big = Math.max(a, b);
    return {
      title: "Story problem",
      bucket,
      story: `${ctx.person} has ${a} ${ctx.partA} ${a === 1 ? ctx.one : ctx.item} and ${b} ${ctx.partB} ${b === 1 ? ctx.one : ctx.item}. How many ${ctx.item} does ${ctx.person} have in all?`,
      // Before help: the two parts on their own. Stuck on the total: put together,
      // the bigger part first in its own color. Show me plays the Explore's count-on once (C1-03).
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 2) || done >= 3 ? (
          <CountOnPlayer a={a} b={b} run={showing(help, 2) ? "once" : "end"} />
        ) : pointing(help, 2) ? (
          b > a ? <TenFrameGroup value={total} tone="b" splitAt={b} tone2="a" /> : <TenFrameGroup value={total} tone="a" splitAt={a} tone2="b" />
        ) : (
          <TwoParts a={a} b={b} />
        ),
      steps: [
        roleChoice("the total"),
        sentenceChoice("Which one matches the story?", a, b, `${a} + ${b} = ☐`, total),
        {
          kind: "number",
          prompt: "How many in all?",
          hint: "Put the two parts together.",
          showMe: `Put them together. Start at ${big}. Count on ${a + b - big}: ${countWords(big, total)}.`,
          showMeHoldMs: countOnMs(a, b),
          explain: `${a} + ${b} = ${total}.`,
          answer: total,
        },
      ],
      wrapUp: `${a} + ${b} = ${total}.`,
    };
  }

  if (bucket === "ptaAddendUnknown") {
    const ctx = pick(ITEM_CONTEXTS);
    const total = randInt(6, 18);
    // At least 2 left over, so "the rest are" always fits.
    const a = randInt(1, total - 2);
    const b = total - a;
    return {
      title: "Story problem",
      bucket,
      story: `${ctx.person} has ${total} ${ctx.item}. ${a} ${isAre(a)} ${ctx.partA}. The rest are ${ctx.partB}. How many are ${ctx.partB}?`,
      // Before help: the total, all one color. Stuck: the known part and the rest in two colors.
      // Show me: the Part-missing model, played once (C1-03, C1-07).
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 2) || done >= 3 ? (
          <PartMissingPlayer total={total} part={a} run={showing(help, 2) ? "once" : "end"} />
        ) : pointing(help, 2) ? (
          <TenFrameGroup value={total} tone="a" splitAt={a} tone2="b" />
        ) : (
          <TenFrameGroup value={total} tone="c" />
        ),
      steps: [
        roleChoice("a part"),
        sentenceChoice("Which one matches the story?", a, total, `${a} + ☐ = ${total}`, b),
        {
          kind: "number",
          prompt: `How many are ${ctx.partB}?`,
          hint: "Start with the total. Take away the part.",
          showMe: partMissingShowMe(total, a),
          showMeHoldMs: partMissingMs(total, a),
          explain: `${total} − ${a} = ${b}.`,
          answer: b,
          tone: "b",
        },
      ],
      wrapUp: `${a} + ${b} = ${total}.`,
    };
  }

  if (bucket === "ptaBothAddendsUnknown") {
    const ctx = pick(ITEM_CONTEXTS);
    const total = randInt(5, 12);
    const g1 = randInt(1, total - 1);
    let g2 = randInt(1, total - 1);
    while (g2 === g1) g2 = randInt(1, total - 1);
    return {
      title: "Story problem",
      bucket,
      story: `${ctx.person} has ${total} ${ctx.item}. Some are ${ctx.partA}. Some are ${ctx.partB}.`,
      // Help ladder: color THAT step's split, so the picture shows the one way
      // being asked about (not the other one). Show me plays the Part-missing model once.
      visual: (done: number, help?: VisualHelp) => {
        if (showing(help, 0)) return <PartMissingPlayer key="s0" total={total} part={g1} run="once" />;
        if (showing(help, 1)) return <PartMissingPlayer key="s1" total={total} part={g2} run="once" />;
        const splitAt = pointing(help, 0) ? g1 : pointing(help, 1) || done >= 2 ? g2 : undefined;
        return splitAt === undefined ? <TenFrameGroup value={total} tone="c" /> : <TenFrameGroup value={total} tone="a" splitAt={splitAt} tone2="b" />;
      },
      steps: [
        {
          kind: "number",
          prompt: `${g1} ${isAre(g1)} ${ctx.partA}. How many are ${ctx.partB}?`,
          hint: `Start at ${total}. Take away ${g1}.`,
          showMe: partMissingShowMe(total, g1),
          showMeHoldMs: partMissingMs(total, g1),
          explain: `${total} − ${g1} = ${total - g1}.`,
          answer: total - g1,
        },
        {
          kind: "number",
          prompt: `Now ${g2} ${isAre(g2)} ${ctx.partA}. How many are ${ctx.partB}?`,
          hint: `Start at ${total}. Take away ${g2}.`,
          showMe: `${partMissingShowMe(total, g2)} That is another way.`,
          showMeHoldMs: partMissingMs(total, g2),
          explain: `${total} − ${g2} = ${total - g2}. That is another way to split ${total}.`,
          answer: total - g2,
        },
      ],
      wrapUp: `You can split ${total} ${ctx.item} many ways.`,
    };
  }

  if (bucket === "compareDiffMore" || bucket === "compareDiffFewer") {
    const ctx = pick(COMPARE_CONTEXTS);
    const small = randInt(2, 14);
    const diff = randInt(1, Math.min(9, 20 - small));
    const big = small + diff;
    const moreRows: [{ label: string; count: number; tone: "a" | "b" }, { label: string; count: number; tone: "a" | "b" }] = [
      { label: ctx.a, count: big, tone: "a" },
      { label: ctx.b, count: small, tone: "b" },
    ];
    const fewerRows: typeof moreRows = [
      { label: ctx.b, count: small, tone: "b" },
      { label: ctx.a, count: big, tone: "a" },
    ];
    const rows = bucket === "compareDiffMore" ? moreRows : fewerRows;
    const showMe = { showMe: `Match them up. Count the ${extrasWord(diff)}: ${countWords(0, diff)}.`, showMeHoldMs: compareMs(rows, "gap") };
    // Rows line up one-to-one; when stuck, the extras get circled; Show me matches and counts them (C1-03).
    const visual = (stuck: (help?: VisualHelp) => boolean) => (_done: number, help?: VisualHelp) =>
      showing(help, 1) ? <CompareLoop rows={rows} mode="gap" run="once" scale={1} /> : <CompareRows rows={rows} showGap={stuck(help)} />;
    if (bucket === "compareDiffMore") {
      return {
        title: "Compare",
        bucket,
        story: `${ctx.a} has ${count(big, ctx)}. ${ctx.b} has ${count(small, ctx)}. How many more ${ctx.item} does ${ctx.a} have than ${ctx.b}?`,
        visual: visual((help) => pointing(help, 1)),
        steps: [
          sentenceChoice("Which one matches the story?", big, small, `${big} − ${small} = ☐`, diff, true),
          { kind: "number", prompt: "How many more?", hint: `Match them up. Count the ${extrasWord(diff)}.`, ...showMe, explain: `${big} − ${small} = ${diff}.`, answer: diff },
        ],
        wrapUp: `${big} − ${small} = ${diff}. ${ctx.a} has ${diff} more.`,
      };
    }
    return {
      title: "Compare",
      bucket,
      story: `${ctx.b} has ${count(small, ctx)}. ${ctx.a} has ${count(big, ctx)}. How many fewer ${ctx.item} does ${ctx.b} have than ${ctx.a}?`,
      visual: visual((help) => pointing(help, 0) || pointing(help, 1)),
      steps: [
        sentenceChoice("Which one matches the story?", small, big, `${big} − ${small} = ☐`, diff, true),
        { kind: "number", prompt: "How many fewer?", hint: "Start with the bigger number. Take away the smaller one.", ...showMe, explain: `${big} − ${small} = ${diff}.`, answer: diff },
      ],
      wrapUp: `${big} − ${small} = ${diff}. ${ctx.b} has ${diff} fewer.`,
    };
  }

  // compareBiggerUnknown / compareSmallerUnknown, both worded the right way
  // for 1st grade ("more" finds the bigger, "fewer" finds the smaller).
  // diff < base keeps the smaller amount at 1 or more; base + diff ≤ 20.
  const ctx = pick(COMPARE_CONTEXTS);
  const base = randInt(2, 15);
  const diff = randInt(1, Math.min(9, base - 1, 20 - base));

  if (bucket === "compareBiggerUnknown") {
    const biggerAmount = base + diff;
    const rows: [{ label: string; count: number; tone: "a" | "b" }, { label: string; count: number; tone: "a" | "b" }] = [
      { label: ctx.b, count: base, tone: "b" },
      { label: ctx.a, count: biggerAmount, tone: "a" },
    ];
    return {
      title: "Compare",
      bucket,
      story: `${ctx.b} has ${count(base, ctx)}. ${ctx.a} has ${diff} more than ${ctx.b}. How many ${ctx.item} does ${ctx.a} have?`,
      // Stuck: the Explore's "More than" start state, the known row and a dashed "?" row (C2-02: the
      // unknown row is never drawn in full). Show me: the bigger row grows under the smaller, the extras count on (C1-01, C1-03).
      visual: (_done: number, help?: VisualHelp) =>
        showing(help, 1) ? (
          <CompareLoop rows={rows} mode="more" run="once" scale={1} />
        ) : pointing(help, 1) ? (
          <CompareRows rows={rows} shown={[base, 0]} unknownRow={1} />
        ) : (
          <TenFrameGroup value={base} tone="b" />
        ),
      steps: [
        sentenceChoice("Which one matches the story?", base, diff, `${base} + ${diff} = ☐`, biggerAmount, true),
        {
          kind: "number",
          prompt: `How many does ${ctx.a} have?`,
          hint: `${ctx.a} has ${diff} more. Count on ${diff} from ${base}.`,
          showMe: `${ctx.b} has ${base}. ${ctx.a} has ${diff} more: ${countWords(base, biggerAmount)}.`,
          showMeHoldMs: compareMs(rows, "more"),
          explain: `${base} + ${diff} = ${biggerAmount}.`,
          answer: biggerAmount,
        },
      ],
      wrapUp: `${base} + ${diff} = ${biggerAmount}.`,
    };
  }
  const smallerAmount = base - diff;
  // C2-02: the Explore's "Fewer than" model, made for this story (same rows, names, colors and "?").
  // Stuck: its start state, the known row and a dashed "?" row. Show me: ring the extras 1, 2, 3 …,
  // then the other row fills under the rest.
  const rows: [{ label: string; count: number; tone: "a" | "b" }, { label: string; count: number; tone: "a" | "b" }] = [
    { label: ctx.a, count: base, tone: "a" },
    { label: ctx.b, count: smallerAmount, tone: "b" },
  ];
  const extras = `${diff} ${extrasWord(diff)}`;
  return {
    title: "Compare",
    bucket,
    story: `${ctx.a} has ${count(base, ctx)}. ${ctx.b} has ${diff} fewer than ${ctx.a}. How many ${ctx.item} does ${ctx.b} have?`,
    visual: (_done: number, help?: VisualHelp) =>
      showing(help, 1) ? (
        <CompareLoop rows={rows} mode="fewer" run="once" scale={1} />
      ) : pointing(help, 1) ? (
        <CompareRows rows={rows} shown={[base, 0]} unknownRow={1} />
      ) : (
        <TenFrameGroup value={base} tone="a" />
      ),
    steps: [
      sentenceChoice("Which one matches the story?", base, diff, `${base} − ${diff} = ☐`, smallerAmount, true),
      {
        kind: "number",
        prompt: `How many does ${ctx.b} have?`,
        hint: `Count ${extras}. Match up the rest.`,
        showMe: `${ctx.a} has ${base}. ${ctx.b} has ${diff} fewer. Count ${extras}. Match up the rest. ${ctx.b} has ${smallerAmount}.`,
        showMeHoldMs: compareMs(rows, "fewer"),
        explain: `${base} − ${diff} = ${smallerAmount}.`,
        answer: smallerAmount,
      },
    ],
    wrapUp: `${base} − ${diff} = ${smallerAmount}.`,
  };
}

// ============================================================================
// CHALLENGE (optional, user decision C1-26): a "fewer" story where you ADD.
// "Ben has 3 fewer than Lily. Ben has 5. How many does Lily have?" Not in
// Mixed, requiredBuckets, the Unit Test or the Module Test, so it never
// counts toward stars; a student picks "Challenge: tricky compare stories" by hand.
// ============================================================================

const CHALLENGE_BUCKET = "challengeFewerAdd";

function fewerAddChallenge(): Problem {
  const ctx = pick(COMPARE_CONTEXTS);
  // The smaller amount (known) 1–15; the bigger one (asked) at most 20.
  const small = randInt(1, 15);
  const diff = randInt(1, Math.min(9, 20 - small));
  const big = small + diff;
  const rows: [{ label: string; count: number; tone: "a" | "b" }, { label: string; count: number; tone: "a" | "b" }] = [
    { label: ctx.b, count: small, tone: "b" },
    { label: ctx.a, count: big, tone: "a" },
  ];
  return {
    title: "Challenge",
    bucket: CHALLENGE_BUCKET,
    story: `${ctx.b} has ${diff} fewer ${diff === 1 ? ctx.one : ctx.item} than ${ctx.a}. ${ctx.b} has ${small}. How many ${ctx.item} does ${ctx.a} have?`,
    // Before help: what the story gives (the smaller row). Stuck: the known row and a dashed "?" row,
    // as CompareLoop "more" starts (all6 C1-16; the full rows would show the answer).
    // Show me: the bigger row grows under the smaller, the extras count on (C1-03).
    visual: (_done: number, help?: VisualHelp) =>
      showing(help, 1) ? <CompareLoop rows={rows} mode="more" run="once" scale={1} /> : pointing(help, 0) || pointing(help, 1) ? <CompareLoop rows={rows} mode="more" run="start" scale={1} /> : <TenFrameGroup value={small} tone="b" />,
    steps: [
      // The keyword trap: "fewer" sounds like take away, but the bigger amount is asked.
      // The compare hint (all6 E1-23), not the generic "put together or take away".
      sentenceChoice("Which one matches the story?", small, diff, `${small} + ${diff} = ☐`, big, true),
      {
        kind: "number",
        prompt: `How many does ${ctx.a} have?`,
        hint: `${ctx.a} has ${diff} more. Count on ${diff} from ${small}.`,
        showMe: `${ctx.b} has ${small}. ${ctx.a} has ${diff} more: ${countWords(small, big)}.`,
        showMeHoldMs: compareMs(rows, "more"),
        explain: `${small} + ${diff} = ${big}.`,
        answer: big,
      },
    ],
    wrapUp: `${small} + ${diff} = ${big}. ${ctx.a} has ${diff} more than ${ctx.b}.`,
  };
}

export const putTogetherCompareWordProblems: Unit = {
  id: "putTogetherCompareWordProblems",
  title: "Put Together and Compare Stories",
  goal: "Solve put-together stories and compare stories.",
  standard: "1.OA.1",
  keyIdea: (
    <>
      <p>Two parts make a total.</p>
      <p>To compare, match them up. The extras are the gap.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Put Together and Compare", make: wordProblem, buckets: BUCKETS, bucketNames: { ptaTotalUnknown: "Put together: how many in all?", ptaAddendUnknown: "Put together: one part missing", ptaBothAddendsUnknown: "Put together: both parts missing", compareDiffMore: "Compare: how many more?", compareDiffFewer: "Compare: how many fewer?", compareBiggerUnknown: "Compare: find the bigger group", compareSmallerUnknown: "Compare: find the smaller group" } },
    // Optional: not in Mixed, and its bucket is not in requiredBuckets (no stars).
    { label: "Challenge: tricky compare stories", make: fewerAddChallenge, buckets: [CHALLENGE_BUCKET], optional: true },
  ],
  requiredBuckets: BUCKETS,
  test: putTogetherCompareWordProblemsTest,
};
