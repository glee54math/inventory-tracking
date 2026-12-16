import { SpeakSteps } from "../../../shared/anim/voice";
import { useState, type ReactNode } from "react";
import { StoryStrip, TenFrameGroup, FrogStory, MissingPartPlayer, StoryRolesPlayer, TakeAwayHelp, missingPartMs, takeAwayMs, type StoryPart } from "../diagrams";
import { storySentenceChoices, takeAwayHelp } from "../logic";
import { randInt, pick } from "../../../shared/lib/math";
import { choice, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { addToTakeFromWordProblemsTest } from "./AddToTakeFromWordProblemsTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { lookHereSpot, useLookHereRequest } from "../../../shared/lib/lookHere";
import { PlayStopButton, usePlayer } from "../../../shared/anim/player";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { Toned, seqTones } from "../../../shared/components/colorWords";

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================
// K–1 design (shared/components/KCheck.tsx): one short question at a time,
// a picture of the story, typed answers. Targets the plan's named
// misconceptions: (1) "the answer is always the end," and (2) picking the
// operation from a keyword ("more" = add) instead of the story — the last
// two questions are the plan's required trap: a start-missing story that
// says "more", where you take away to find the start. Each question gets a
// "Look here" pointer after its 2nd wrong try; "show it" comes on the 3rd.
// "Show it" moves (MG2 U2/U3 moving help, 2026-11-28): "What is missing?"
// fills in the parts the story tells, then the missing box; a number question
// plays the Explore's "What is missing?" way once (MissingPartPlayer), then holds.

const ROLE_OPTIONS = [
  { id: "start", label: "the start" },
  { id: "change", label: "the change" },
  { id: "end", label: "the end" },
];

/** CFU "Look here" pointers: the Explore spot that teaches each question (shown after its 2nd miss). */
const LOOK = {
  roles: { target: "atf-roles", label: "Explore: start, change, or end", say: "Look here. Which one is missing?" },
  story: { target: "atf-story", label: "Explore: an Add To story", say: "Look here. Begin at the start. Add more." },
  // Two spots, one per missing part (E2-36): each switches Explore to an Add
  // To story with that part missing, so the line there matches the nudge.
  missingChange: { target: "atf-missing-change", label: "Explore: the change is missing", say: "Look here. Count on to the end." },
  missingStart: { target: "atf-missing-start", label: "Explore: the start is missing", say: "Look here. Start at the end. Take away." },
};

/** Story roles drawn in the StoryStrip's colors: start a, change b, end c. */
const ROLE_TONE = { start: "a", change: "b", end: "c" } as const;

/** The numbers a story gives, before anything is solved: one ten-frame each, colored by its role (C2-02). */
function Given({ parts }: { parts: { n: number; role: StoryPart }[] }) {
  return (
    <div className="control-row" style={{ gap: 20, alignItems: "flex-start" }}>
      {parts.map(({ n, role }, i) => (
        <div key={i} style={{ width: 168 }}>
          <TenFrameGroup value={n} tone={ROLE_TONE[role]} />
          <p style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: 800, margin: "4px 0 0" }}>{n}</p>
        </div>
      ))}
    </div>
  );
}

function WordProblemCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="Sam had 6 apples. He picked 5 more. What is missing?"
            picture={<Given parts={[{ n: 6, role: "start" }, { n: 5, role: "change" }]} />}
            showPicture={<StoryRolesPlayer start={6} change={5} action="add" missing="end" run="once" compact />}
            options={ROLE_OPTIONS}
            answer="end"
            why={{ start: "The story says he had 6.", change: "The story says he picked 5." }}
            showText="Watch: the story tells the start and the change. The end is missing."
            praise="Yes! The end is missing."
            look={LOOK.roles}
            // Finish the problem (Mr. Lee 2026-12-01): the old check 2 is now this step, on the right.
            then={[
              {
                prompt: "How many apples does Sam have now?",
                answer: 11,
                tone: "c",
                picture: (m) =>
                  m === "show" || m === "done" ? (
                    <MissingPartPlayer start={6} change={5} action="add" missing="end" run={m === "show" ? "once" : "end"} compact />
                  ) : (
                    <StoryStrip start={6} change={5} end={11} action="add" missing="end" />
                  ),
                nudge: "Start at 6. Count on 5.",
                why: { 1: "He picked more. Now he has more.", 5: "That is how many he picked." },
                showText: "Watch and listen: 7, 8, 9, 10, 11.",
                praise: "Yes! 6 + 5 = 11.",
                look: LOOK.story,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt="Sam had 6 apples. He picked some more. Now he has 11. How many did he pick?"
            answer={5}
            tone="b"
            picture={(m) =>
              m === "show" || m === "done" ? (
                <MissingPartPlayer start={6} change={5} action="add" missing="change" run={m === "show" ? "once" : "end"} compact />
              ) : (
                <StoryStrip start={6} change={5} end={11} action="add" missing="change" />
              )
            }
            nudge="Start at 6. Count on to 11."
            why={{ 11: "11 is the end. How many did he pick?", 17: "Don't add 6 and 11." }}
            showText="Watch: count on from 6 to 11. 7, 8, 9, 10, 11. That is 5."
            praise="Yes! The change is 5."
            look={LOOK.missingChange}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="Ana had 9 shells. She lost some. Now she has 6. What is missing?"
            picture={<Given parts={[{ n: 9, role: "start" }, { n: 6, role: "end" }]} />}
            showPicture={<StoryRolesPlayer start={9} change={3} action="take" missing="change" run="once" compact />}
            options={ROLE_OPTIONS}
            answer="change"
            why={{ start: "The story says she had 9.", end: "The story says she has 6 now." }}
            showText="Watch: the story tells the start and the end. The change is missing."
            praise="Yes! The change is missing."
            look={LOOK.roles}
            // Finish the problem (Mr. Lee 2026-11-30): nothing after this asked how many she lost.
            then={[
              {
                prompt: "How many shells did she lose?",
                answer: 3,
                tone: "b",
                picture: (m) =>
                  m === "show" || m === "done" ? (
                    <MissingPartPlayer start={9} change={3} action="take" missing="change" run={m === "show" ? "once" : "end"} compact />
                  ) : (
                    <StoryStrip start={9} change={3} end={6} action="take" missing="change" />
                  ),
                nudge: "Start at 9. Count back to 6.",
                why: { 6: "6 is what she has now. How many did she lose?", 9: "9 is what she had. How many did she lose?", 15: "She lost some. Don't add." },
                showText: "Watch: 9, then 8, 7, 6. She lost 3.",
                praise: "Yes! 9 − 3 = 6. She lost 3.",
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Leo had some stickers. He got 4 more. Now he has 11. What is missing?"
            picture={<Given parts={[{ n: 4, role: "change" }, { n: 11, role: "end" }]} />}
            showPicture={<StoryRolesPlayer start={7} change={4} action="add" missing="start" run="once" compact />}
            options={ROLE_OPTIONS}
            answer="start"
            why={{ change: "The story says he got 4.", end: "The story says he has 11 now." }}
            showText="Watch: the story tells the change and the end. The start is missing."
            praise="Yes! The start is missing."
            look={LOOK.roles}
            // Finish the problem (Mr. Lee 2026-12-01): the old check 6 is now this step, on the right.
            then={[
              {
                prompt: "How many stickers did Leo have at the start?",
                answer: 7,
                tone: "a",
                picture: (m) =>
                  m === "show" || m === "done" ? (
                    <MissingPartPlayer start={7} change={4} action="add" missing="start" run={m === "show" ? "once" : "end"} compact />
                  ) : (
                    <StoryStrip start={7} change={4} end={11} action="add" missing="start" />
                  ),
                nudge: "He got more. To find the start, take those away.",
                why: { 15: "He got more. To find the start, take those away.", 11: "11 is the end. What did he have at the start?" },
                showText: "Watch: start at 11. Take away 4. 7 are left.",
                praise: "Yes! 11 − 4 = 7.",
                look: LOOK.missingStart,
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
 * The Explore line under the "What is missing?" picture: true for this kind
 * of story and this missing part, with the picture's numbers in the order
 * you use them (E2-36), and the same way as the CFU nudges.
 */
function missingLine(action: "add" | "take", missing: StoryPart, start: number, change: number, end: number): string {
  // "Start" names the part; the verb is "begin" / "go back" (all6 E1-17).
  if (missing === "end") return action === "add" ? "End missing? Add the change to the start." : "End missing? Begin at the start. Take away the change.";
  if (action === "add") return missing === "change" ? `Change missing? Start at ${start}. Count on to ${end}.` : `Start missing? Go back from the end. Take away ${change}.`;
  return missing === "change" ? `Change missing? Start at ${start}. Count back to ${end}.` : `Start missing? Go back from the end. Add back ${change}.`;
}


/** The "What is missing?" carousel order: Play moves on to the next part when one finishes. */
const MISSING_ORDER: StoryPart[] = ["start", "change", "end"];

/** A Watch side's name above its picture (E1-09: the Look-here labels use these words). */
const SideTitle = ({ children }: { children: ReactNode }) => <p style={{ margin: "0 0 4px", fontWeight: 800 }}>{children}</p>;

/**
 * Watch (MG2 Explore Watch plan, Mr. Lee 2026-12-03): an Add To story beside
 * a Take From story with the same change, so "it went up" and "it went down"
 * sit side by side. Numbers 8 + 4 = 12 and 12 − 4 = 8 are not a Check answer
 * (11, 5, 3, 7). "atf-story" (Check 1's follow-up, Sam's 6 + 5) opens the
 * left, Add To side.
 * Watch round 1 (2026-12-03): say lines ask "Did it go up / down?" and leave the result to
 * the picture (C1-15); side names on screen (E1-09). The frog's count passes 11 (kept,
 * Mr. Lee 2026-12-03, E1-07 / C1-13).
 */
function WatchStories() {
  return (
    <ExploreCarousel
      label="Story"
      layout="pair"
      examples={[
        {
          id: "add",
          label: "Add To",
          spot: "atf-story",
          say: seqTones("Start at 8. Add 4 more. Did it go up or down?", [[8, "a"], [4, "b"]]),
          render: (p) => (
            <>
              <SideTitle>Add To</SideTitle>
              <FrogStory start={8} change={4} action="add" {...p} />
            </>
          ),
        },
        {
          id: "take",
          label: "Take From",
          say: seqTones("Start at 12. Take away 4. Did it go up or down?", [[12, "a"], [4, "b"]]),
          render: (p) => (
            <>
              <SideTitle>Take From</SideTitle>
              <FrogStory start={12} change={4} action="take" {...p} />
            </>
          ),
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  // "Now you try" story (Mr. Lee decision 1, 2026-12-03): no loop. A number change or Switch plays
  // it once QUIETLY (captions on screen, not spoken) and holds the end; ▶️ Play replays it with the voice.
  const tryP = usePlayer();
  const playQuiet = () => {
    tryP.playOnce();
    tryP.hush();
  };
  // 5 + 3 (user decision, MG2 U3 redesign): the start is bigger, so
  // "Switch to Take From" works right away (5 − 3). This replaces 3 + 6 from
  // C3-02, which kept "5" (CFU Q3's answer) out of Q3's "Look here" line;
  // with 5 + 3 that line reads "Change missing? Start at 5. Count on to 8."
  const [start, setStart] = useState(5);
  const [change, setChange] = useState(3);
  const [action, setAction] = useState<"add" | "take">("add");
  const [missing, setMissing] = useState<StoryPart>("end");
  // Play / Stop: act out the missing part, then move on to the next tab (carousel).
  const player = usePlayer();
  const { playing, lookOnce, run } = player;
  // A CFU "Look here" plays its part once and holds the answer (no carousel); `run` restarts the player.

  // Every control's range comes from the others, so the end is always 0–20 and true.
  const end = action === "add" ? start + change : start - change;
  // The other kind of story would go past 20 (or below 0) with these numbers: gray out the switch.
  const canSwitch = action === "add" ? start - change >= 0 : start + change <= 20;

  // The start-missing view is its own spot (CFU Q6); the others are the change spot (CFU Q3).
  const missingSpot = missing === "start" ? "atf-missing-start" : "atf-missing-change";

  // The CFU's "Look here" for a missing part comes from Add To stories:
  // switch to Add To with that part missing (keeping the end at most 20).
  useLookHereRequest((id) => {
    if (id === "atf-missing-change" || id === "atf-missing-start") {
      if (action === "take") {
        setAction("add");
        if (start + change > 20) setStart(20 - change);
      }
      setMissing(id === "atf-missing-start" ? "start" : "change");
      // Still while the page scrolls there, then play that part once (as in Units 4–6).
      player.playOnceAfterScroll();
    }
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchStories />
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

      <ReadAloud as="p">Build your own story: start with some, then {action === "add" ? "add more" : "take some away"}.</ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Stepper
          label="Start"
          value={start}
          min={action === "take" ? change : 0}
          max={action === "add" ? 20 - change : 20}
          step={1}
          onChange={(v) => {
            setStart(v);
            playQuiet();
          }}
          tone="a"
        />
        <Stepper
          label={action === "add" ? "Add" : "Take away"}
          value={change}
          // 1 or more: a change of 0 isn't a story where it goes up or down (all6 E1-18).
          min={1}
          max={action === "add" ? Math.min(10, 20 - start) : Math.min(10, start)}
          step={1}
          onChange={(v) => {
            setChange(v);
            playQuiet();
          }}
          tone="b"
        />
        <button
          className="btn ghost"
          disabled={!canSwitch}
          onClick={() => {
            setAction(action === "add" ? "take" : "add");
            playQuiet();
          }}
        >
          🔄 Switch to {action === "add" ? "Take From" : "Add To"}
        </button>
      </div>
      {/* "atf-story" moved to the Watch's Add To side (2026-12-03); this is the student's own story. */}
      <div ref={tryP.rootRef} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div className="control-row" data-readaloud-part>
          <PlayStopButton playing={tryP.playing} onClick={() => (tryP.playing ? tryP.pause() : tryP.playOnce())} />
        </div>
        {/* The story acted out in one ten frame: counters hop in (the frog counts on) or the frog hops
            back leaving ✕s; the same box turns from Start into End. Plays once and holds the End. */}
        <SpeakSteps on={tryP.speak}>
          <FrogStory key={`${action}-${start}-${change}-${tryP.run}`} start={start} change={change} action={action} playing={tryP.playing} keepEnd onFinished={tryP.stop} />
        </SpeakSteps>
        <ReadAloud as="p" className="muted small">
          <Toned tone="a">{start}</Toned> {action === "add" ? "+" : "−"} <Toned tone="b">{change}</Toned> = {end}.{" "}
          {action === "add" ? "It went up. This is an Add To story." : "It went down. This is a Take From story."}
        </ReadAloud>
      </div>
      <ReadAloud as="p" className="muted small" {...lookHereSpot("atf-roles")}>
        <span data-look-here-key>A story can hide the start, the change, or the end. Which one is missing?</span>
      </ReadAloud>
      {/* Keyed by its spot id, so a lit spot never changes id under the highlight. */}
      <div key={missingSpot} ref={player.rootRef} {...lookHereSpot(missingSpot)} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div className="control-row" data-readaloud-part>
          <Segmented
            label="What is missing?"
            value={missing}
            onChange={setMissing}
            options={[
              { id: "start", label: "Start" },
              { id: "change", label: "Change" },
              { id: "end", label: "End" },
            ]}
          />
          <PlayStopButton playing={playing} onClick={player.toggle} />
        </div>
        {/* Step captions read aloud while it plays (2026-12-01); quiet after one pass of all three. */}
        <SpeakSteps on={player.speak}>
          <MissingPartPlayer
            key={`${missing}-${action}-${start}-${change}-${run}`}
            start={start}
            change={change}
            action={action}
            missing={missing}
            playing={playing}
            keepEnd={lookOnce}
            onFinished={() => {
              if (lookOnce) return player.stop();
              const next = MISSING_ORDER[(MISSING_ORDER.indexOf(missing) + 1) % MISSING_ORDER.length];
              if (next === MISSING_ORDER[0]) player.hush();
              setMissing(next);
            }}
          />
        </SpeakSteps>
        <ReadAloud as="p" className="muted small" data-look-here-key>
          {missingLine(action, missing, start, change, end)}
        </ReadAloud>
      </div>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <WordProblemCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "addToResult" | "addToChange" | "addToStart" | "takeFromResult" | "takeFromChange" | "takeFromStart";
const BUCKETS: Bucket[] = ["addToResult", "addToChange", "addToStart", "takeFromResult", "takeFromChange", "takeFromStart"];

// verbAdd/verbTake are past tense ("Mia got 3"); the *Base forms follow "did" ("How many did Mia get?").
// `one` is the singular ("1 sticker"); `pr` is the pronoun for `person`.
const CONTEXTS: { person: string; pr: "he" | "she"; item: string; one: string; verbAdd: string; verbAddBase: string; verbTake: string; verbTakeBase: string }[] = [
  { person: "Mia", pr: "she", item: "stickers", one: "sticker", verbAdd: "got", verbAddBase: "get", verbTake: "gave away", verbTakeBase: "give away" },
  { person: "Jake", pr: "he", item: "marbles", one: "marble", verbAdd: "found", verbAddBase: "find", verbTake: "lost", verbTakeBase: "lose" },
  { person: "Ava", pr: "she", item: "crayons", one: "crayon", verbAdd: "got", verbAddBase: "get", verbTake: "lost", verbTakeBase: "lose" },
  { person: "Liam", pr: "he", item: "shells", one: "shell", verbAdd: "found", verbAddBase: "find", verbTake: "dropped", verbTakeBase: "drop" },
  { person: "Zoe", pr: "she", item: "stamps", one: "stamp", verbAdd: "got", verbAddBase: "get", verbTake: "gave away", verbTakeBase: "give away" },
];

const ROLE_NAMES = ["the start", "the change", "the end"];
const cap = (w: string) => w[0].toUpperCase() + w.slice(1);
/** "1 sticker" / "3 stickers". */
const count = (n: number, ctx: (typeof CONTEXTS)[number]) => `${n} ${n === 1 ? ctx.one : ctx.item}`;
/** "9, 10, 11" — the numbers you say counting from `from` to `to`. */
const countWords = (from: number, to: number) => {
  const dir = to > from ? 1 : -1;
  return Array.from({ length: Math.abs(to - from) }, (_, k) => from + (k + 1) * dir).join(", ");
};
/** Show me (step 3) plays the Explore's "What is missing?" way once; the finished picture holds its end (MG2 U2/U3 moving help). */
const showing = (help: VisualHelp | undefined, i: number) => !!help?.showMe && help.step === i;
const isAre = (n: number) => (n === 1 ? "is" : "are");

function wordProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];
  const ctx = pick(CONTEXTS);
  const P = ctx.person;
  const he = ctx.pr;
  const He = cap(he);
  const roleChoice = (correctIdx: number) =>
    choice({ prompt: "What is missing?", hint: "The story tells two numbers. Which one is missing?", explain: `${cap(ROLE_NAMES[correctIdx])} is missing.` }, ROLE_NAMES[correctIdx], ROLE_NAMES.filter((_, i) => i !== correctIdx));
  // C1-07: the student chooses the number sentence (and so the operation) for this story.
  const matchChoice = (p: number, q: number, correct: string, answer: number) =>
    choice(
      { prompt: "Which one matches the story?", hint: "Think about what happens. Did it go up or down?", explain: `${correct} matches the story.` },
      correct,
      storySentenceChoices(p, q, correct, answer) // misconceptions: the other sign (keyword), the two numbers added
    );

  if (bucket === "addToResult" || bucket === "addToChange" || bucket === "addToStart") {
    // Start at 1 or more: an Add To story starts with something.
    let start = 0;
    let change = 0;
    do {
      start = randInt(1, 15);
      change = randInt(1, 9);
    } while (start + change > 20);
    const result = start + change;

    if (bucket === "addToResult") {
      // Count on from the bigger number (the Explore's way).
      const big = Math.max(start, change);
      const small = Math.min(start, change);
      return {
        title: "Story problem",
        bucket,
        story: `${P} had ${count(start, ctx)}. Then ${he} ${ctx.verbAdd} ${change} more. How many ${ctx.item} does ${P} have now?`,
        // Help ladder (step 3): act the story out, with the change in a second color.
        // Show me: count on from the bigger number, played once.
        visual: (done: number, help?: VisualHelp) => (
          <div className="control-row" style={{ gap: 20 }} data-readaloud-part>
            {showing(help, 2) || done >= 3 ? (
              <MissingPartPlayer start={start} change={change} action="add" missing="end" run={showing(help, 2) ? "once" : "end"} />
            ) : pointing(help, 2) ? (
              <TenFrameGroup value={result} tone="a" splitAt={start} tone2="b" />
            ) : (
              <TenFrameGroup value={start} tone="a" />
            )}
          </div>
        ),
        steps: [
          roleChoice(2),
          matchChoice(start, change, `${start} + ${change} = ☐`, result),
          {
            kind: "number",
            prompt: `How many ${ctx.item} does ${P} have now?`,
            hint: `Start at ${big}. Count on ${small}.`,
            showMe: `Start at ${big}. Count on ${small}: ${countWords(big, result)}.`,
            showMeHoldMs: missingPartMs(start, change, "add", "end"),
            explain: `${start} + ${change} = ${result}.`,
            answer: result,
          },
        ],
        wrapUp: `${start} + ${change} = ${result}.`,
      };
    }
    if (bucket === "addToChange") {
      return {
        title: "Story problem",
        bucket,
        story: `${P} had ${count(start, ctx)}. ${He} ${ctx.verbAdd} some more. Now ${he} has ${count(result, ctx)}. How many did ${P} ${ctx.verbAddBase}?`,
        // Show me: count on from the start to the end, played once.
        visual: (done: number, help?: VisualHelp) =>
          showing(help, 2) || done >= 3 ? (
            <MissingPartPlayer start={start} change={change} action="add" missing="change" run={showing(help, 2) ? "once" : "end"} />
          ) : (
            <div className="control-row" style={{ gap: 20 }} data-readaloud-part>
              <TenFrameGroup value={start} tone="a" />
              {pointing(help, 2) ? <TenFrameGroup value={result} tone="a" splitAt={start} tone2="b" /> : <TenFrameGroup value={result} tone="c" />}
            </div>
          ),
        steps: [
          roleChoice(1),
          matchChoice(start, result, `${start} + ☐ = ${result}`, change),
          {
            kind: "number",
            prompt: `How many did ${P} ${ctx.verbAddBase}?`,
            hint: `Count on from ${start} to ${result}.`,
            showMe: `Count on from ${start} to ${result}: ${countWords(start, result)}. That is ${change}.`,
            showMeHoldMs: missingPartMs(start, change, "add", "change"),
            explain: `${result} − ${start} = ${change}.`,
            answer: change,
          },
        ],
        wrapUp: `${start} + ${change} = ${result}.`,
      };
    }
    return {
      title: "Story problem",
      bucket,
      story: `${P} had some ${ctx.item}. Then ${he} ${ctx.verbAdd} ${change} more. Now ${he} has ${count(result, ctx)}. How many did ${P} have at the start?`,
      // Show me: start at the end, take the change away (undo it), played once.
      visual: (done: number, help?: VisualHelp) => (
        <div className="control-row" style={{ gap: 20 }} data-readaloud-part>
          {showing(help, 2) || done >= 3 ? (
            <MissingPartPlayer start={start} change={change} action="add" missing="start" run={showing(help, 2) ? "once" : "end"} />
          ) : pointing(help, 2) ? (
            <TenFrameGroup value={result} tone="a" splitAt={start} tone2="b" />
          ) : (
            <TenFrameGroup value={result} tone="c" />
          )}
        </div>
      ),
      steps: [
        roleChoice(0),
        matchChoice(change, result, `☐ + ${change} = ${result}`, start),
        {
          kind: "number",
          prompt: `How many did ${P} have at the start?`,
          hint: `${He} ${ctx.verbAdd} more. To find the start, take those away.`,
          showMe: `${He} ${ctx.verbAdd} ${change} more. Start at ${result}. Take away ${change}. ${start} ${isAre(start)} left.`,
          showMeHoldMs: missingPartMs(start, change, "add", "start"),
          explain: `${result} − ${change} = ${start}.`,
          answer: start,
        },
      ],
      wrapUp: `${start} + ${change} = ${result}.`,
    };
  }

  // take-from buckets. The end can be 0 only when the end is what's asked.
  let start = 0;
  let change = 0;
  do {
    start = randInt(1, 20);
    change = randInt(1, 9);
  } while (start - change < (bucket === "takeFromResult" ? 0 : 1));
  const result = start - change;

  if (bucket === "takeFromResult") {
    // Count back takes away 2–5 (all6 C1-04): a bigger change uses the lab's shorter way
    // (logic.takeAwayHelp: count on, get to 10 first, keep the ten), as in Units 4–6.
    const short = change > 5 ? takeAwayHelp(start, change) : null;
    return {
      title: "Story problem",
      bucket,
      story: `${P} had ${count(start, ctx)}. Then ${he} ${ctx.verbTake} ${change}. How many ${ctx.item} does ${P} have left?`,
      visual: (done: number, help?: VisualHelp) => (
        <div className="control-row" style={{ gap: 20 }} data-readaloud-part>
          {/* Help ladder: the ones taken away are crossed out. Show me: count back, played once. */}
          {(showing(help, 2) || done >= 3) && short ? (
            <TakeAwayHelp a={start} b={change} run={showing(help, 2) ? "once" : "end"} />
          ) : showing(help, 2) || done >= 3 ? (
            <MissingPartPlayer start={start} change={change} action="take" missing="end" run={showing(help, 2) ? "once" : "end"} />
          ) : (
            <TenFrameGroup value={start} tone="a" splitAt={pointing(help, 2) ? result : undefined} tone2="b" crossFrom={pointing(help, 2) ? result : undefined} />
          )}
        </div>
      ),
      steps: [
        roleChoice(2),
        matchChoice(start, change, `${start} − ${change} = ☐`, result),
        {
          kind: "number",
          prompt: `How many ${ctx.item} does ${P} have left?`,
          hint: short ? short.hint : `Start at ${start}. Count back ${change}.`,
          showMe: short ? short.showMe : `Start at ${start}. Take away ${change}. Count back: ${countWords(start, result)}.`,
          showMeHoldMs: short ? takeAwayMs(start, change) : missingPartMs(start, change, "take", "end"),
          explain: `${start} − ${change} = ${result}.`,
          answer: result,
        },
      ],
      wrapUp: `${start} − ${change} = ${result}.`,
    };
  }
  if (bucket === "takeFromChange") {
    return {
      title: "Story problem",
      bucket,
      story: `${P} had ${count(start, ctx)}. ${He} ${ctx.verbTake} some. Now ${he} has ${count(result, ctx)}. How many did ${P} ${ctx.verbTakeBase}?`,
      // Show me: count back from the start to the end, played once.
      visual: (done: number, help?: VisualHelp) =>
        showing(help, 2) || done >= 3 ? (
          <MissingPartPlayer start={start} change={change} action="take" missing="change" run={showing(help, 2) ? "once" : "end"} />
        ) : (
          <div className="control-row" style={{ gap: 20 }} data-readaloud-part>
            <TenFrameGroup value={start} tone="a" splitAt={pointing(help, 2) ? result : undefined} tone2="b" crossFrom={pointing(help, 2) ? result : undefined} />
            <TenFrameGroup value={result} tone="c" />
          </div>
        ),
      steps: [
        roleChoice(1),
        matchChoice(start, result, `${start} − ☐ = ${result}`, change),
        {
          kind: "number",
          prompt: `How many did ${P} ${ctx.verbTakeBase}?`,
          hint: `Count back from ${start} to ${result}.`,
          showMe: `Count back from ${start} to ${result}: ${countWords(start, result)}. That is ${change}.`,
          showMeHoldMs: missingPartMs(start, change, "take", "change"),
          explain: `${start} − ${result} = ${change}.`,
          answer: change,
        },
      ],
      wrapUp: `${start} − ${change} = ${result}.`,
    };
  }
  return {
    title: "Story problem",
    bucket,
    story: `${P} had some ${ctx.item}. Then ${he} ${ctx.verbTake} ${change}. Now ${he} has ${count(result, ctx)}. How many did ${P} have at the start?`,
    // Show me: start at the end, add the change back (undo it), played once.
    visual: (done: number, help?: VisualHelp) => (
      <div className="control-row" style={{ gap: 20 }} data-readaloud-part>
        {showing(help, 2) || done >= 3 ? (
          <MissingPartPlayer start={start} change={change} action="take" missing="start" run={showing(help, 2) ? "once" : "end"} />
        ) : pointing(help, 2) ? (
          <TenFrameGroup value={start} tone="a" splitAt={result} tone2="b" crossFrom={result} />
        ) : (
          <TenFrameGroup value={result} tone="c" />
        )}
      </div>
    ),
    steps: [
      roleChoice(0),
      matchChoice(change, result, `☐ − ${change} = ${result}`, start),
      {
        kind: "number",
        prompt: `How many did ${P} have at the start?`,
        hint: `${He} ${ctx.verbTake} some. To find the start, add them back.`,
        showMe: `${He} ${ctx.verbTake} ${change}. Start at ${result}. Add ${change === 1 ? "it" : "them"} back: ${countWords(result, start)}.`,
        showMeHoldMs: missingPartMs(start, change, "take", "start"),
        explain: `${result} + ${change} = ${start}.`,
        answer: start,
      },
    ],
    wrapUp: `${start} − ${change} = ${result}.`,
  };
}

export const addToTakeFromWordProblems: Unit = {
  id: "addToTakeFromWordProblems",
  title: "Add To and Take From Stories",
  goal: "Solve stories. Add more or take some away.",
  standard: "1.OA.1",
  keyIdea: (
    <>
      <p>A story has a start, a change, and an end. Find the one that is missing.</p>
      <p>Think about what happens. Did it go up or down?</p>
    </>
  ),
  Explore,
  requiresIntro: true,
  problems: [{ label: "Add To and Take From", make: wordProblem, buckets: BUCKETS, bucketNames: { addToResult: "Add to: how many now?", addToChange: "Add to: how many came?", addToStart: "Add to: how many at first?", takeFromResult: "Take from: how many left?", takeFromChange: "Take from: how many went?", takeFromStart: "Take from: how many at first?" } }],
  requiredBuckets: BUCKETS,
  test: addToTakeFromWordProblemsTest,
};
