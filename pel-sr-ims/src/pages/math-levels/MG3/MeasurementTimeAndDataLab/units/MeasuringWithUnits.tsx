import { useState, type ReactNode } from "react";
import { FixedTiles, TileRow, TilesPlayer, tileLayout, type TileMode } from "../diagrams";
import { binCountAlongMs, useCountAlong } from "../../../shared/anim/SortedBins";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Toned } from "../../../shared/components/colorWords";
import { randInt } from "../../../shared/lib/math";
import { choice, pointing, type Problem } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { measuringWithUnitsTest } from "./MeasuringWithUnitsTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================

// Rebuilt 2026-12-02 (Step 8, built while Mr. Lee was away): K–1 design, one
// question at a time, 2 of 4 typed (number pad), plus a typed finish-the-problem
// step. Help ladder: hint → "Look here" on the 2nd miss → show it on the 3rd;
// the Yes / No pick has a twin. Round 1 (2026-12-02, decided while Mr. Lee was
// away): no "count the marks" (a ribbon N tiles long has N − 1 marks, C1-07 /
// E1-16); the student counts tiles after they slide together or pull apart, as
// in Explore. Lengths (4, 9, 11; twin 3) are not Explore's (7, 5 → 8, 9 → 6).

const LOOK = {
  count: { target: "u2-count", label: "Explore: no gaps", say: "Look here. Lay the tiles end to end. Count them." },
  gaps: { target: "u2-gaps", label: "Explore: gaps", say: "Look here. Gaps make the count wrong." },
  overlap: { target: "u2-overlap", label: "Explore: on top", say: "Look here. Tiles on top make the count wrong." },
};

const tiles = <Toned tone="b">tiles</Toned>;
const ribbon = <Toned tone="a">ribbon</Toned>;
const small = (node: ReactNode) => <div style={{ width: 170 }}>{node}</div>;

function MeasuringCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={<>No gaps. How many {tiles} long is the {ribbon}?</>}
            answer={4}
            tone="b"
            picture={(m) => <TileRow len={4} mode="clean" count={4} numbered={m === "show" || m === "done" ? 4 : 0} />}
            nudge="Count the tiles. Touch each one once."
            why={{ 3: "Count every tile. Touch each one once.", 5: "Count each tile one time." }}
            showText="Watch and listen: 1, 2, 3, 4. The ribbon is 4 tiles long."
            praise="Yes! The ribbon is 4 tiles long."
            look={LOOK.count}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={<>These {tiles} have gaps. Is the {ribbon} 6 tiles long?</>}
            picture={<TileRow len={9} mode="gaps" count={6} numbered={6} />}
            showPicture={<TileRow len={9} mode="gaps" count={6} numbered={6} ringGaps />}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="no"
            why={{ yes: "Not yet. Look closely at the tiles." }}
            showText="Look at the gaps. More tiles fit. 6 is not right."
            // Round 1 E1-07: "Right!" after a correct No (a listener hears "Yes" as the answer).
            praise="Right! The gaps make the count wrong."
            look={LOOK.gaps}
            then={[
              {
                // Round 2 E2-30: the picture already shows them together.
                prompt: <>Now the {tiles} touch. How many {tiles} long is the {ribbon}?</>,
                answer: 9,
                tone: "a",
                picture: (m) => <TileRow len={9} mode="clean" count={9} numbered={m === "show" || m === "done" ? 9 : 0} />,
                nudge: "Count the tiles. Touch each one once.",
                why: { 6: "That count had gaps. Count the tiles now.", 8: "Count every tile, to the end.", 10: "Count each tile one time." },
                showText: "No gaps. 1, 2, 3, 4, 5, 6, 7, 8, 9. It is 9 tiles long.",
                praise: "Yes! 9 tiles long.",
                look: LOOK.gaps,
              },
            ]}
            // Round 3 C3-04 (2026-12-02): the twin keeps a typed recount of the FIRST
            // ribbon, fixed, so the student who believed the wrong count still sees
            // the tiles slide together and counts them (its own list, round 1 C1-08).
            twin={{
              prompt: <>Now these {tiles}. Is the {ribbon} 3 tiles long?</>,
              picture: <TileRow len={3} mode="clean" count={3} numbered={3} />,
              showPicture: <TileRow len={3} mode="clean" count={3} numbered={3} />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "yes",
              why: { no: "Look: the tiles touch. No gaps. None on top." },
              showText: "The tiles touch. No gaps. None on top. 3 is right.",
              praise: "Yes! 3 is right.",
              then: [
                {
                  prompt: <>Look at the first {ribbon} again. Now the {tiles} touch. How many {tiles} long is it?</>,
                  answer: 9,
                  tone: "a",
                  picture: (m) => <TileRow len={9} mode="clean" count={9} numbered={m === "show" || m === "done" ? 9 : 0} />,
                  nudge: "Count the tiles. Touch each one once.",
                  why: { 6: "That count had gaps. Count the tiles now.", 3: "That was the short ribbon. Count these tiles.", 8: "Count every tile, to the end.", 10: "Count each tile one time." },
                  showText: "No gaps. 1, 2, 3, 4, 5, 6, 7, 8, 9. It is 9 tiles long.",
                  praise: "Yes! 9 tiles long.",
                  look: LOOK.gaps,
                },
              ],
            }}
            onComplete={done}
          />
        ),
        // Round 2 (C2-02, decided while Mr. Lee was away): the first try is a
        // Yes / No pick on the pile ("Is it 13?"), then a typed follow-up on the
        // pulled-apart row, which is on screen from the start (the 2 extras
        // lifted away), so the count can be found before any miss.
        (done) => (
          <PickCheck
            n={3}
            prompt={<>These {tiles} go on top of each other. Is the {ribbon} 13 tiles long?</>}
            picture={<TileRow len={11} mode="overlap" count={13} numbered={13} />}
            showPicture={<TileRow len={11} mode="clean" count={13} numbered={0} hideFrom={11} hiddenStep={30} />}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="no"
            why={{ yes: "Not yet. Look closely at the tiles." }}
            showText="Some tiles are on top. Pull them apart. 13 is not right."
            praise="Right! The tiles on top make the count wrong."
            look={LOOK.overlap}
            then={[
              {
                prompt: <>End to end, how many {tiles} long is the {ribbon}?</>,
                answer: 11,
                tone: "a",
                picture: (m) => <TileRow len={11} mode="clean" count={13} numbered={m === "show" || m === "done" ? 11 : 0} hideFrom={11} hiddenStep={30} />,
                nudge: "Count the tiles that touch. Touch each one once.",
                why: { 13: "Those 2 went on top. Count the tiles end to end.", 10: "Count every tile, to the end.", 12: "Count each tile one time." },
                showText: "End to end: 1 to 11. The ribbon is 11 tiles long.",
                praise: "Yes! The ribbon is 11 tiles long.",
                look: LOOK.overlap,
              },
            ]}
            twin={{
              prompt: <>Now these {tiles}. Is the {ribbon} 5 tiles long?</>,
              picture: <TileRow len={5} mode="clean" count={5} numbered={5} />,
              showPicture: <TileRow len={5} mode="clean" count={5} numbered={5} />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "yes",
              why: { no: "Look: the tiles touch. No gaps. None on top." },
              showText: "The tiles touch. No gaps. None on top. 5 is right.",
              praise: "Yes! 5 is right.",
              then: [
                {
                  prompt: <>Look at the first {ribbon} again. Now none are on top. End to end, how many {tiles} long is it?</>,
                  answer: 11,
                  tone: "a",
                  picture: (m) => <TileRow len={11} mode="clean" count={13} numbered={m === "show" || m === "done" ? 11 : 0} hideFrom={11} hiddenStep={30} />,
                  nudge: "Count the tiles that touch. Touch each one once.",
                  why: { 13: "Those 2 went on top. Count the tiles end to end.", 5: "That was the short ribbon. Count these tiles.", 10: "Count every tile, to the end.", 12: "Count each tile one time." },
                  showText: "End to end: 1 to 11. The ribbon is 11 tiles long.",
                  praise: "Yes! The ribbon is 11 tiles long.",
                  look: LOOK.overlap,
                },
              ],
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Which one has the tiles end to end?"
            picture={null}
            showPicture={small(<TileRow len={5} mode="clean" count={5} />)}
            options={[
              { id: "gaps", label: small(<TileRow len={5} mode="gaps" count={4} />) },
              { id: "clean", label: small(<TileRow len={5} mode="clean" count={5} />) },
              { id: "overlap", label: small(<TileRow len={5} mode="overlap" count={7} />) },
            ]}
            answer="clean"
            why={{ gaps: "That one has gaps.", overlap: "Those tiles go on top of each other." }}
            showText="This one: the tiles touch. No gaps. None on top."
            praise="Yes! End to end. No gaps. None on top."
            look={LOOK.count}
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
 * The moving pictures (2026-12-02, built while Mr. Lee was away; side by side):
 * tiles laid end to end and counted (7), and tiles with gaps (5, then they
 * slide together and more fit: 8). A 3rd tab, a different idea: tiles on top
 * of each other (9, pulled apart: 6). Not the CFU's lengths.
 */
function WatchTiles() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="No gaps · Gaps"
      examples={[
        { id: "clean", label: "No gaps", spot: LOOK.count.target, say: "Lay the tiles end to end. Count them.", render: (p) => <TilesPlayer len={7} mode="clean" {...p} /> },
        { id: "gaps", label: "Gaps", spot: LOOK.gaps.target, say: "Gaps make the count too small. Slide them together.", render: (p) => <TilesPlayer len={8} mode="gaps" wrong={5} {...p} /> },
        { id: "overlap", label: "On top", spot: LOOK.overlap.target, say: "Tiles on top make the count too big. Pull them apart.", render: (p) => <TilesPlayer len={6} mode="overlap" wrong={9} {...p} /> },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [length, setLength] = useState(6);
  const [mode, setMode] = useState<TileMode>("clean");
  const { tilesShown } = tileLayout(length, mode, 2);
  // Round 1 C1-19 (2026-12-03): drawn with TileRow, like the rest of the unit.
  const rowMode = mode === "clean" ? "clean" : mode === "gapped" ? "gaps" : "overlap";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchTiles />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper label="Ribbon length" value={length} min={3} max={12} step={1} onChange={setLength} tone="a" />
        <Segmented label="The tiles" value={mode} onChange={setMode} options={[{ id: "clean", label: "No gaps" }, { id: "gapped", label: "Gaps" }, { id: "overlap", label: "On top" }]} />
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

      <TileRow len={length} mode={rowMode} count={tilesShown} numbered={tilesShown} tone="a" />
      <ReadAloud as="p" className="feedback good" style={{ minHeight: 24 }}>
        {mode === "clean" ? (
          <>
            No gaps. {length} {tiles}. The {ribbon} is {length} {tiles} long.
          </>
        ) : mode === "gapped" ? (
          <>
            Gaps! Only {tilesShown} {tiles}. But the {ribbon} is {length} {tiles} long.
          </>
        ) : (
          <>
            On top! {tilesShown} {tiles}. But the {ribbon} is {length} {tiles} long.
          </>
        )}
      </ReadAloud>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <MeasuringCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PROBLEM TYPES
// ============================================================================

/**
 * Show me counts the tiles one a second, with the voice (round 1 C1-10,
 * 2026-12-03). `counting` starts the count; `all` numbers every tile at once
 * (the step is done).
 */
function CountTiles({ len, counting, all, tone }: { len: number; counting: boolean; all: boolean; tone: "a" | "b" | "c" }) {
  const shown = useCountAlong(counting, len);
  return <TileRow len={len} mode="clean" count={len} numbered={counting ? shown : all ? len : 0} tone={tone} />;
}
function CountFixedTiles({ len, mode, count, counting, all, tone }: { len: number; mode: "gaps" | "overlap"; count: number; counting: boolean; all: boolean; tone: "a" | "b" | "c" }) {
  const shown = useCountAlong(counting, len);
  return <FixedTiles len={len} mode={mode} count={count} showFixed numberFixed={all} fixedNumbered={counting ? shown : undefined} ring tone={tone} />;
}
/** "Count: 1, 2, 3." for a Show me line. */
const countLine = (n: number) => `Count: ${Array.from({ length: n }, (_, k) => k + 1).join(", ")}.`;
/** Hold "Got it" until the count-along has played (about 1 s a tile, plus the lead-in). */
const countHold = (n: number) => binCountAlongMs(n) + 300;

type Bucket = "cleanBasic" | "cleanWide" | "gapped" | "overlap";
const BUCKETS: Bucket[] = ["cleanBasic", "cleanWide", "gapped", "overlap"];

const MISTAKE_CHOICES = { gaps: "Yes, gaps", overlap: "Yes, tiles on top", none: "No, Sam is right." };

/**
 * Round 3 C3-02 (2026-12-02): the "Sam is right" case comes from the clean
 * (wide) bucket, 1 time in 3, so the gaps and on-top stars always need a
 * mistake fixed. Same neutral title and first step as the flawed problems
 * (C3-01), so "No, Sam is right." stays a real answer there too. Sam's tiles
 * are numbered only after step 1 (the student checks the count).
 */
function samRightProblem(length: number): Problem {
  return {
    title: "Did Sam count right?",
    bucket: "cleanWide",
    story: `Sam put down these tiles. Sam counted ${length}.`,
    visual: (done, help) => <CountTiles len={length} counting={!!help?.showMe && help.step === 1} all={done >= 2} tone="a" />,
    steps: [
      choice(
        {
          prompt: "Did Sam make a mistake?",
          hint: "Look at the tiles. Are there gaps? Are some on top?",
          showMe: "The tiles touch. No gaps. None on top.",
          explain: "No. The tiles are end to end.",
        },
        MISTAKE_CHOICES.none,
        [MISTAKE_CHOICES.gaps, MISTAKE_CHOICES.overlap]
      ),
      { kind: "number", prompt: <>How many {tiles} long is the {ribbon}?</>, hint: "Count each tile one time.", showMe: countLine(length), showMeHoldMs: countHold(length), explain: `Sam is right. The ribbon is ${length} tiles long.`, answer: length },
    ],
    wrapUp: `Sam is right. The ribbon is ${length} tiles long.`,
  };
}

function cleanProblem(bucket: "cleanBasic" | "cleanWide"): Problem {
  const length = bucket === "cleanBasic" ? randInt(3, 6) : randInt(7, 12);
  // Round 1 C1-11 (2026-12-03): every wide problem is "Did Sam count right?" with Sam right,
  // so "Try one like it" after it is the same kind (the basic bucket keeps the plain count).
  if (bucket === "cleanWide") return samRightProblem(length);
  return {
    title: "How many tiles long?",
    bucket,
    story: "The tiles are end to end. No gaps. None on top.",
    // Round 2 C2-03: Show me numbers the tiles.
    // Show me counts the tiles one a second (round 1 C1-10).
    visual: (done, help) => <CountTiles len={length} counting={!!help?.showMe && help.step === 0} all={done >= 1} tone="a" />,
    // Round 2 E2-28 (decided while Mr. Lee was away): the "Add 1 more tile" step is
    // gone (not 1.MD.2, and its wording marked right thinking wrong).
    steps: [
      { kind: "number", prompt: <>How many {tiles} long is the {ribbon}?</>, hint: "Count each tile one time.", showMe: countLine(length), showMeHoldMs: countHold(length), explain: `There are ${length} tiles. The ribbon is ${length} tiles long.`, answer: length },
    ],
    wrapUp: `The ribbon is ${length} tiles long.`,
  };
}

/**
 * Find the mistake: "Did Sam make a mistake?" first (Yes, gaps / Yes, tiles on
 * top / No, Sam is right), then "End to end, how many tiles long?" with the
 * end-to-end row drawn under Sam's tiles, so the count can be found from the
 * picture (round 2 C2-01). After a miss on step 1 the gaps or the tiles on top
 * are ringed (C2-03, C3-03). Round 3 (2026-12-02): one neutral title that names
 * no answer (C3-01 / E3-44); these buckets always have a mistake ("Sam is right"
 * comes from the clean bucket, C3-02); 2 tiles off when the ribbon is 7 or more,
 * so the mistake is easy to see (C3-03).
 */
function flawedProblem(mode: "gapped" | "overlap"): Problem {
  const length = randInt(5, 10);
  const miscount = length >= 7 ? 2 : randInt(1, 2);
  const shown = tileLayout(length, mode, miscount).tilesShown;
  const rowMode = mode === "gapped" ? "gaps" : "overlap";
  const right = mode === "gapped" ? MISTAKE_CHOICES.gaps : MISTAKE_CHOICES.overlap;
  const others = [MISTAKE_CHOICES.gaps, MISTAKE_CHOICES.overlap, MISTAKE_CHOICES.none].filter((c) => c !== right);
  return {
    title: "Did Sam count right?",
    bucket: mode,
    story: `Sam put down these tiles. Sam counted ${shown}.`,
    visual: (done, help) =>
      !!help?.showMe && help.step === 1 ? (
        // Show me counts the end-to-end row one a second (round 1 C1-10).
        <CountFixedTiles len={length} mode={rowMode} count={shown} counting all={false} tone={mode === "gapped" ? "b" : "c"} />
      ) : (
        <FixedTiles len={length} mode={rowMode} count={shown} showFixed={done >= 1} numberFixed={done >= 2} ring={pointing(help, 0) || done >= 1} tone={mode === "gapped" ? "b" : "c"} />
      ),
    steps: [
      choice(
        {
          prompt: "Did Sam make a mistake?",
          hint: "Look at the tiles. Are there gaps? Are some on top?",
          showMe: mode === "gapped" ? "Look between the tiles. There are gaps." : "Look. Some tiles are on top.",
          explain: mode === "gapped" ? "Yes. There are gaps." : "Yes. Some tiles are on top.",
        },
        right,
        others
      ),
      {
        kind: "number",
        prompt: <>End to end, how many {tiles} long is the {ribbon}?</>,
        hint: mode === "gapped" ? "Gaps make the count too small. Count the tiles in the bottom row." : "Tiles on top make the count too big. Count the tiles in the bottom row.",
        showMe: `Count the tiles end to end: ${Array.from({ length }, (_, k) => k + 1).join(", ")}.`,
        showMeHoldMs: countHold(length),
        explain: `End to end, the ribbon is ${length} tiles long.`,
        answer: length,
      },
    ],
    wrapUp: `The ribbon is ${length} tiles long.`,
  };
}

function measuringProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];
  if (bucket === "cleanBasic" || bucket === "cleanWide") return cleanProblem(bucket);
  return flawedProblem(bucket);
}

export const measuringWithUnits: Unit = {
  id: "measuringWithUnits",
  title: "Measure with Tiles",
  goal: "Measure length with tiles. Lay them end to end. Count them.",
  standard: "1.MD.2",
  keyIdea: (
    <>
      <p>
        Lay the <Toned tone="b">tiles</Toned> end to end. No gaps. None on top. Count the <Toned tone="b">tiles</Toned>. That is the length.
      </p>
      <p>Gaps make the count too small. Tiles on top make it too big.</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // Hands-on measurement procedure, re-applied fresh every time — not a
  // memorized fact.
  problems: [{ label: "Measure With Tiles", make: measuringProblem, buckets: BUCKETS, bucketNames: { cleanBasic: "Count the tiles", cleanWide: "Count the tiles: longer", gapped: "Tiles with gaps", overlap: "Tiles on top of each other" } }],
  requiredBuckets: BUCKETS,
  test: measuringWithUnitsTest,
};
