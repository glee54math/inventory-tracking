import { useState, type ReactNode } from "react";
import { TenAndOnes, TeenBuildPlayer, TEEN_FULL_STEP, holdFor, useWatch } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { randInt } from "../../../shared/lib/math";
import { choice, pointing, type Problem } from "../../../shared/engine/types";
import { Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { teenNumbersTest } from "./TeenNumbersTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { HeldControls } from "./ExploreParts";
import { afterTry } from "./labHelp";
import { NUMBER_WORDS, cap, count, countList } from "./words";
import { Toned } from "../../../shared/components/colorWords";

/**
 * Color-matched words (Mr. Lee 2026-12-01): "one ten" and the 10 of "10 + 4"
 * in the ten's color (a), "4 ones" / "the ones" and the 4 of "10 + 4" in the
 * ones' color (b), like the picture. Explore, Check and Practice; not the Test.
 */
const TEEN_RE = /\b((?:[Oo]ne|1|[Tt]he|a) ten)\b|\b((?:\d+ )?ones|\d+ one|[Tt]he ones)\b|\b(10)( \+ )(\d+\b)?/g;
function teenWords(text: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TEEN_RE.lastIndex = 0;
  while ((m = TEEN_RE.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<Toned key={m.index} tone="a">{m[1]}</Toned>);
    else if (m[2]) out.push(<Toned key={m.index} tone="b">{m[2]}</Toned>);
    else {
      out.push(<Toned key={m.index} tone="a">10</Toned>, m[4]);
      if (m[5]) out.push(<Toned key={`${m.index}o`} tone="b">{m[5]}</Toned>);
    }
    last = m.index + m[0].length;
  }
  if (out.length === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}


// ============================================================================
// CHECK FOR UNDERSTANDING: gates Practice
// ============================================================================
// Kindergarten-sized, one question at a time (shared/components/KCheck.tsx).
// Ideas checked: a teen number is one ten and some ones; the ten is written
// first (14, not 41).

const LOOK = {
  count: { target: "u6-count", label: "Explore: count on", say: "Look here. Start at 10. Count on." },
  ones: { target: "u6-ones", label: "Explore: the ones", say: "Look here. Count the ones." },
  write: { target: "u6-write", label: "Explore: write it", say: "Look here. The ten comes first." },
};

const oneTen = (ones: number) => `One ten and ${count(ones, "one", "ones")}`;

const teenQuestion = (n: number, ones: number, done: () => void) => (
  <TypeCheck
    key={n}
    n={n}
    prompt={teenWords(`${oneTen(ones)}. What number is it?`)}
    answer={10 + ones}
    tone="a"
    picture={(m) => <TenAndOnes key={m} tens={1} ones={ones} countOn={m === "show"} />}
    nudge={teenWords("Start at 10. Count on the ones.")}
    why={{ [ones * 10 + 1]: teenWords("That is backwards. Write the ten first."), [ones]: teenWords("Don't forget the ten! Start at 10.") }}
    showText={teenWords(`Watch and listen: start at 10. Count on: ${countList(11, 10 + ones)}.`)}
    praise={teenWords(`Yes! ${10 + ones} is one ten and ${count(ones, "one", "ones")}.`)}
    look={LOOK.count}
    onComplete={done}
  />
);

function TeenNumbersCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => teenQuestion(1, 4, done),
        (done) => (
          <TypeCheck
            n={2}
            prompt={teenWords("16 is one ten and how many ones?")}
            answer={6}
            tone="b"
            picture={(m) => <TenAndOnes key={m} tens={1} ones={6} unknownOnes={m === "ask"} countOnes={m === "show"} ringOnes={m === "wrong"} />}
            nudge={teenWords("Count the dots outside the ten.")}
            why={{ 16: teenWords("That is all of them. Count the ones outside the ten.") }}
            showText={teenWords("Watch and listen: the ones are 1, 2, 3, 4, 5, 6.")}
            praise={teenWords("Yes! 16 is one ten and 6 ones.")}
            look={LOOK.ones}
            onComplete={done}
          />
        ),
        (done) => teenQuestion(3, 9, done),
        (done) => (
          <PickCheck
            n={4}
            prompt={teenWords("One ten and 3 ones. Which number is it?")}
            picture={<TenAndOnes tens={1} ones={3} />}
            showPicture={<TenAndOnes tens={1} ones={3} countOn />}
            showText={teenWords("Start at 10. Count on: 11, 12, 13. The ten comes first.")}
            options={[
              { id: "31", label: "31" },
              { id: "13", label: "13" },
            ]}
            answer="13"
            why={{ "31": teenWords("That is backwards. Write the ten first.") }}
            praise={teenWords("Yes! 13 is one ten and 3 ones.")}
            look={LOOK.write}
            twin={{
              prompt: teenWords("One ten and 2 ones. Which number is it?"),
              picture: <TenAndOnes tens={1} ones={2} />,
              showPicture: <TenAndOnes tens={1} ones={2} countOn />,
              options: [
                { id: "21", label: "21" },
                { id: "12", label: "12" },
              ],
              answer: "12",
              why: { "21": teenWords("That is backwards. Write the ten first.") },
              showText: teenWords("Start at 10. Count on: 11, 12. The ten comes first."),
              praise: teenWords("Yes! 12 is one ten and 2 ones."),
            }}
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
 * Watch it happen (Mr. Lee 2026-12-01, Explore animation plan Step 3): 10
 * dots fill the first ten-frame ("10! … That is one ten."), then the ones
 * fill the second, counted on ("Start at 10. Count on: 11, 12 …"); "1" is
 * written in the ten's color, then the ones; "10 + 7 = 17". On the unit's
 * own two ten-frames (anim review C1-01, Mr. Lee: no sticks in MK2). Numbers
 * 17, 11 and 15: not a Check number or answer (14, 16 / 6, 19, 13 / 12).
 */
function WatchCarousel() {
  return (
    <ExploreCarousel
      label="Make"
      // Side by side (Mr. Lee 2026-12-02): 17 beside 11 (just 1 one). 15 dropped: a repeat.
      layout="pair"
      examples={[
        { id: "17", label: "17", spot: "u6-count", lookFrom: TEEN_FULL_STEP, say: teenWords("One ten and 7 ones make 17. 10 + 7 = 17."), render: (p) => <TeenBuildPlayer ones={7} {...p} /> },
        { id: "11", label: "11", say: teenWords("One ten and 1 one make 11. 10 + 1 = 11."), render: (p) => <TeenBuildPlayer ones={1} {...p} /> },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [ones, setOnes] = useState(7);
  const teenN = 10 + ones;
  // "Count on": start at 10 and count only the ones (the student's own try; the build is in the carousel above).
  const countOn = useWatch(ones, (t) => String(10 + t));
  const held = countOn.playing;

  const clearAll = () => {
    countOn.clear();
  };
  const playCountOn = () => {
    countOn.play();
  };

  const onesLabels = countOn.playing || countOn.tick > 0 ? countOn.tick : 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCarousel />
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

      <HeldControls held={held}>
        <Stepper
          label="Ones"
          value={ones}
          min={1}
          max={9}
          step={1}
          onChange={(v) => {
            clearAll();
            setOnes(v);
          }}
          tone="b"
        />
      </HeldControls>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
        <div {...lookHereSpot("u6-ones")} style={{ width: "100%" }}>
          <TenAndOnes tens={1} ones={ones} onesNumbered={onesLabels} />
        </div>
        <button type="button" className="btn ghost" disabled={held} onClick={playCountOn}>
          Count on
        </button>
      </div>
      <ReadAloud as="p" className="feedback good" style={{ minHeight: 24 }}>
        {teenWords(`One ten and ${count(ones, "one", "ones")} make ${teenN}. ${cap(NUMBER_WORDS[teenN])}.`)}
      </ReadAloud>
      <ReadAloud as="p" {...lookHereSpot("u6-write")}>
        <span data-look-here-key>
          The ten comes first: <b style={{ color: "var(--qa)" }}>1</b>
          <b style={{ color: "var(--qb)" }}>{ones}</b>. {teenWords(`10 + ${ones} = ${teenN}.`)}
        </span>
      </ReadAloud>
      {/* The Check waits on a first visit until the carousel's first example has played ("Watch first", shared). */}
      {(introActive || showCheck) && <TeenNumbersCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

// "teenVocab" and "equationRecord" keep their ids so earned star credit survives.
type Bucket = "composeTeen" | "decomposeTeen" | "teenVocab" | "equationRecord";
const BUCKETS: Bucket[] = ["composeTeen", "decomposeTeen", "teenVocab", "equationRecord"];

function teenNumbersProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "composeTeen") {
    const ones = randInt(1, 9);
    const teen = 10 + ones;
    return {
      title: "Build a teen number",
      bucket,
      story: teenWords("Look at the dots."),
      visual: (_done, help) => <TenAndOnes key={help?.showMe ? `show-${help.step}` : "ask"} tens={1} ones={ones} countOn={!!help?.showMe && help.step === 0} countOnes={!!help?.showMe && help.step === 1} ringOnes={(pointing(help, 0) || pointing(help, 1)) && !help?.showMe} />,
      steps: [
        { kind: "number", tone: "a", prompt: teenWords("What number is it?"), hint: teenWords("Start at 10. Count on the ones."), showMe: teenWords(`Start at 10. Count on: ${countList(11, teen)}.`), showMeHoldMs: holdFor(ones), explain: teenWords(`10 + ${ones} = ${teen}.`), answer: teen },
        { kind: "number", tone: "b", prompt: teenWords(`${teen} is one ten and how many ones?`), hint: teenWords("Count the dots outside the ten."), showMe: teenWords(`Count the ones: ${countList(1, ones)}.`), showMeHoldMs: holdFor(ones), explain: teenWords(`${teen} is one ten and ${count(ones, "one", "ones")}.`), answer: ones },
      ],
      wrapUp: teenWords(`10 + ${ones} = ${teen}.`),
    };
  }

  if (bucket === "decomposeTeen") {
    const teen = randInt(11, 19);
    const ones = teen - 10;
    // The second number sentence uses a new teen number, so it can't be copied.
    let other = randInt(11, 19);
    while (other === teen) other = randInt(11, 19);
    const otherOnes = other - 10;
    return {
      title: "Break apart a teen number",
      bucket,
      story: teenWords(`Look at ${teen}.`),
      visual: (done, help) => {
        const at = help?.showMe ? help.step : done;
        const n = at >= 1 ? otherOnes : ones;
        // The full ten and a "?" where the ones go. The ones come in after a wrong try.
        const open = done >= 2 || afterTry(help, at);
        return <TenAndOnes key={`${at}-${help?.showMe ? "show" : "ask"}`} tens={1} ones={n} unknownOnes={!open} countOnes={!!help?.showMe} ringOnes={open && done < 2 && !help?.showMe} />;
      },
      steps: [
        { kind: "number", tone: "b", prompt: teenWords(`${teen} is one ten and how many ones?`), hint: teenWords(`Start at 10. Count on to ${teen} on your fingers.`), showMe: teenWords(`Count the ones: ${countList(1, ones)}.`), showMeHoldMs: holdFor(ones), explain: teenWords(`${teen} = 10 + ${ones}.`), answer: ones },
        { kind: "number", tone: "b", prompt: teenWords(`Now ${other}. ${other} = 10 + ☐. What goes in the box?`), hint: teenWords(`Start at 10. Count on to ${other} on your fingers.`), showMe: teenWords(`Count the ones: ${countList(1, otherOnes)}.`), showMeHoldMs: holdFor(otherOnes), explain: teenWords(`${other} = 10 + ${otherOnes}.`), answer: otherOnes },
      ],
      wrapUp: teenWords(`${teen} = 10 + ${ones}. ${other} = 10 + ${otherOnes}.`),
    };
  }

  if (bucket === "teenVocab") {
    // 12 to 19, so the backwards number is a real, different number.
    const teen = randInt(12, 19);
    const ones = teen - 10;
    const word = NUMBER_WORDS[teen];
    return {
      title: "Teen numbers",
      bucket,
      story: teenWords(`Listen: ${word}.`),
      // The full ten and a "?" where the ones go. The ones come in after a wrong try.
      visual: (done, help) => {
        const open = done >= 2 || afterTry(help, help?.step ?? -1);
        return <TenAndOnes key={help?.showMe ? `show-${help.step}` : "ask"} tens={1} ones={ones} unknownOnes={!open} countOn={!!help?.showMe && help.step === 0} countOnes={!!help?.showMe && help.step === 1} ringOnes={open && done < 2 && !help?.showMe} />;
      },
      steps: [
        choice(
          { prompt: teenWords("Which number is it?"), hint: teenWords("One ten comes first. Count on."), showMe: teenWords(`Start at 10. Count on: ${countList(11, teen)}.`), showMeHoldMs: holdFor(ones), explain: teenWords(`${cap(word)} is ${teen}.`) },
          String(teen),
          [`${ones}1`, String(ones)] // misconceptions: written backwards (41 for 14); forgot the ten
        ),
        { kind: "number", tone: "b", prompt: teenWords(`${cap(word)}. How many ones?`), hint: teenWords(`Start at 10. Count on to ${teen} on your fingers.`), showMe: teenWords(`Count the ones: ${countList(1, ones)}.`), showMeHoldMs: holdFor(ones), explain: teenWords(`${cap(word)} is one ten and ${count(ones, "one", "ones")}.`), answer: ones },
      ],
      wrapUp: teenWords(`${cap(word)} is one ten and ${count(ones, "one", "ones")}.`),
    };
  }

  // equationRecord: finish the number sentence, then pick the one written right.
  const teen = randInt(11, 19);
  const ones = teen - 10;
  // The pick asks about a new teen number, so it can't repeat the answer just typed.
  let teen2 = randInt(11, 19);
  while (teen2 === teen) teen2 = randInt(11, 19);
  const ones2 = teen2 - 10;
  // 11 looks the same backwards, so its wrong choice forgets the ten instead.
  const wrong = ones2 === 1 ? `10 + 1 = 1` : `10 + ${ones2} = ${ones2}1`;
  return {
    title: "Write the number sentence",
    bucket,
    story: teenWords(`${oneTen(ones)}.`),
    visual: (done, help) => {
      const at = help?.showMe ? help.step : done;
      return <TenAndOnes key={`${Math.min(at, 1)}-${help?.showMe ? "show" : "ask"}`} tens={1} ones={at >= 1 ? ones2 : ones} countOn={!!help?.showMe} ringOnes={(pointing(help, 0) || pointing(help, 1)) && !help?.showMe} />;
    },
    steps: [
      { kind: "number", tone: "a", prompt: teenWords(`10 + ${ones} = ☐. What goes in the box?`), hint: teenWords("Start at 10. Count on the ones."), showMe: teenWords(`Start at 10. Count on: ${countList(11, teen)}.`), showMeHoldMs: holdFor(ones), explain: teenWords(`10 + ${ones} = ${teen}.`), answer: teen },
      choice(
        { prompt: teenWords(`Now ${oneTen(ones2).toLowerCase()}. Which number sentence matches?`), hint: teenWords("The ten comes first."), showMe: teenWords(`Start at 10. Count on: ${countList(11, teen2)}.`), showMeHoldMs: holdFor(ones2), explain: teenWords(`10 + ${ones2} = ${teen2}.`) },
        `10 + ${ones2} = ${teen2}`,
        [wrong] // misconception: written backwards, or forgot the ten
      ),
    ],
    wrapUp: teenWords(`10 + ${ones} = ${teen}. 10 + ${ones2} = ${teen2}.`),
  };
}

export const teenNumbers: Unit = {
  id: "teenNumbers",
  title: "Teen Numbers",
  goal: "See teen numbers as ten and more.",
  standard: "K.NBT.1",
  keyIdea: <p>A teen number is one ten and some ones.</p>,
  Explore,
  requiresIntro: true,
  // Reasoned through each time (build or break apart the ten), so no reintroEverySolved.
  problems: [{ label: "Teen Numbers", make: teenNumbersProblem, buckets: BUCKETS, bucketNames: { composeTeen: "Build a teen number", decomposeTeen: "Break apart a teen number", teenVocab: "Ten and some ones", equationRecord: "Number sentence" } }],
  requiredBuckets: BUCKETS,
  test: teenNumbersTest,
};
