import { useState } from "react";
import { MoveDotPlayer, SplitGroup, holdFor } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { randInt } from "../../../shared/lib/math";
import { choice, customStep, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { decomposingNumbersTest } from "./DecomposingNumbersTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode, type TypeStep } from "../../../shared/components/KCheck";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { HeldControls } from "./ExploreParts";
import { OwnWay, OwnWayHint } from "./OwnWay";
import { afterTry } from "./labHelp";
import { alsoPair, countList, newOwnWayHelp, otherPart } from "./words";
import { seqTones, Toned } from "../../../shared/components/colorWords";

/**
 * Color-matched words (Mr. Lee 2026-12-01, MK2 anim review C1-08): the first
 * part in the blue dots' color (a), the other part in the orange dots' color
 * (b), like the picture; the whole number stays plain. Explore, Check and
 * Practice; not the Test. Counted lists stay plain.
 */
const P = (text: string, a: number, b?: number) => seqTones(text, b === undefined ? [[a, "a"]] : [[a, "a"], [b, "b"]]);

// ============================================================================
// CHECK FOR UNDERSTANDING: gates Practice
// ============================================================================
// Kindergarten-sized, one question at a time (shared/components/KCheck.tsx).
// The misconception: a number has just ONE way to break apart.

const LOOK = {
  split: { target: "u3-split", label: "Explore: two parts", say: "Look here. Count the orange dots." },
  ways: { target: "u3-ways", label: "Explore: move the dot", say: "Look here. Move one dot over." },
  waysMore: { target: "u3-ways", label: "Explore: move the dot", say: "Look here. There are more ways." },
  same: { target: "u3-same", label: "Explore: same parts", say: "Look here. Make both parts the same." },
};

/**
 * Check 3's follow-up (Mr. Lee 2026-12-01, finish the problem): after "Yes",
 * find the other way. One dot has moved over: `partA` blue and a "?" part.
 */
const otherWayStep = (total: number, partA: number): TypeStep => ({
  prompt: P(`${total} is ${partA} and how many?`, partA),
  answer: total - partA,
  tone: "b",
  picture: (m: CheckMode) =>
    m === "ask" ? (
      <SplitGroup total={total} partA={partA} toneA="a" toneB="b" unknownB />
    ) : (
      <SplitGroup total={total} partA={partA} toneA="a" toneB="b" countAlong={m === "show" ? { from: partA, items: total - partA } : undefined} />
    ),
  nudge: "Count the orange dots.",
  why: { [total]: "That is all of them. Count the orange dots.", [partA]: "That is the blue part. Count the orange dots." },
  showText: `Watch and listen: the orange dots are ${countList(1, total - partA)}.`,
  praise: P(`Yes! ${total} is ${partA} and ${total - partA}.`, partA, total - partA),
});

function DecomposingCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={P("7 is 4 and how many more?", 4)}
            answer={3}
            tone="b"
            picture={(m) => (m === "ask" ? <SplitGroup total={7} partA={4} toneA="a" toneB="b" unknownB /> : <SplitGroup total={7} partA={4} toneA="a" toneB="b" countAlong={m === "show" ? { from: 4, items: 3 } : undefined} />)}
            nudge="Count the orange dots."
            showText="Watch and listen: the orange dots are 1, 2, 3."
            praise={P("Yes! 7 is 4 and 3.", 4, 3)}
            look={LOOK.split}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={
              <>
                {P("6 is 4 and 2.", 4, 2)} {P("Another way: 6 is 3 and how many?", 3)}
              </>
            }
            answer={3}
            tone="b"
            picture={(m) => (
              <div style={{ display: "grid", gap: 8 }}>
                <SplitGroup total={6} partA={4} toneA="a" toneB="b" />
                {m === "ask" ? <SplitGroup total={6} partA={3} toneA="a" toneB="b" unknownB /> : <SplitGroup total={6} partA={3} toneA="a" toneB="b" countAlong={m === "show" ? { from: 3, items: 3 } : undefined} />}
              </div>
            )}
            nudge="Look at the bottom row. Count the orange dots."
            showText="Watch and listen: in the bottom row, the orange dots are 1, 2, 3."
            praise={P("Yes! 6 is 3 and 3, too.", 3, 3)}
            look={LOOK.ways}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt={
              <>
                {P("5 is 4 and 1.", 4, 1)} Is there another way to make 5?
              </>
            }
            picture={<SplitGroup total={5} partA={4} toneA="a" toneB="b" />}
            showPicture={<SplitGroup total={5} partA={3} toneA="a" toneB="b" />}
            // Finish the problem (Mr. Lee 2026-12-01): "Yes" goes on to find the other way
            // (step on the right), so these lines no longer say the new part.
            showText="Look: move one dot over. It is still 5."
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="yes"
            why={{ no: "Move one blue dot over. Is it still 5?" }}
            praise="Yes! Move one dot over. It is still 5."
            look={LOOK.waysMore}
            then={[otherWayStep(5, 3)]}
            // Twin: 7 (was 6 is 5 and 1). "6 is 4 and 2" is check 2's prompt, on the same screen.
            twin={{
              prompt: (
                <>
                  {P("7 is 6 and 1.", 6, 1)} Is there another way?
                </>
              ),
              picture: <SplitGroup total={7} partA={6} toneA="a" toneB="b" />,
              showPicture: <SplitGroup total={7} partA={5} toneA="a" toneB="b" />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "yes",
              why: { no: "Move one blue dot over. Is it still 7?" },
              showText: "Look: move one dot over. It is still 7.",
              praise: "Yes! Move one dot over. It is still 7.",
              then: [otherWayStep(7, 5)],
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt="Break 8 into two parts. Make them the same. How many in one part?"
            answer={4}
            tone="b"
            picture={(m) =>
              m === "show" || m === "done" ? (
                <SplitGroup total={8} partA={4} toneA="a" toneB="b" countAlong={m === "show" ? { items: 4 } : undefined} />
              ) : m === "wrong" ? (
                // Two groups of 4 in one color, with a gap between them.
                <div style={{ display: "grid", gap: 18 }}>
                  <SplitGroup total={4} partA={4} toneA="a" showDivider={false} />
                  <SplitGroup total={4} partA={4} toneA="a" showDivider={false} />
                </div>
              ) : (
                <SplitGroup total={8} partA={8} toneA="a" toneB="b" showDivider={false} />
              )
            }
            nudge="Look: two groups. Count one group."
            why={{ 8: "That is all of them. Count one group." }}
            showText={
              <>
                Watch: {P("4 blue and 4 orange.", 4, 4)} Both parts have 4.
              </>
            }
            praise={P("Yes! 8 is 4 and 4.", 4, 4)}
            look={LOOK.same}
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
 * Watch it happen (Mr. Lee 2026-12-02, the approved MK2 mockup): dots on two
 * sides of a line; one dot at a time hops across and changes color, the
 * sentence "8 = 6 + 2" updates and the ways found so far are listed. 8 stops
 * at 6 and 2 (moves={2}) and 4 runs to 1 and 3, then says what is new about
 * the 4: "1 and 3 is 3 and 1, turned around." (retrofit review C1-07/C1-08). Not the Check's numbers (7 is 4 and 3,
 * 6 is 3 and 3, 5 is 3 and 2, 7 is 5 and 2, 8 is 4 and 4).
 */
function WatchCarousel() {
  return (
    <ExploreCarousel
      label="Watch"
      // Side by side (Mr. Lee 2026-12-02): 8 beside 4.
      layout="pair"
      examples={[
        {
          id: "eight",
          label: "8",
          spot: "u3-ways",
          // A Look-here play starts at "Move one dot." (the step its line names).
          lookFrom: 1,
          say: P("8 is 7 and 1. Move one dot. 8 is 6 and 2. Many ways make 8!", 7, 1),
          render: (p) => <MoveDotPlayer total={8} moves={2} {...p} />,
        },
        {
          id: "four",
          label: "4",
          // What is new about the 4 (C1-07): the last way is the first one turned around.
          say: P("4 is 3 and 1. 4 is 2 and 2. 4 is 1 and 3. 1 and 3 is 3 and 1, turned around.", 3, 1),
          render: (p) => (
            <MoveDotPlayer
              total={4}
              moves={2}
              closing={
                <>
                  <Toned tone="b">1</Toned> and <Toned tone="a">3</Toned> is <Toned tone="a">3</Toned> and <Toned tone="b">1</Toned>, turned around.
                </>
              }
              {...p}
            />
          ),
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [total, setTotal] = useState(9);
  const [partA, setPartA] = useState(2);
  const shownA = partA;
  const shownB = total - shownA;

  const changeTotal = (n: number) => {
    setTotal(n);
    setPartA((p) => Math.max(1, Math.min(n - 1, p)));
  };
  const changePart = (n: number) => {
    setPartA(n);
  };
  const sameParts = () => {
    setTotal(10);
    setPartA(5);
  };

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

      <div>
        <HeldControls held={false}>
          <Stepper label="Number" value={total} min={2} max={10} step={1} onChange={changeTotal} tone="c" />
          <Stepper label="Move the dot" value={partA} min={1} max={total - 1} step={1} onChange={changePart} tone="a" />
        </HeldControls>
        <ReadAloud as="p" style={{ margin: "10px 0 0" }}>
          <span data-look-here-key>{total === 2 ? "Try a bigger number." : "Move the dot. Find another way. There are many ways."}</span>
        </ReadAloud>
      </div>

      <div {...lookHereSpot("u3-split")}>
        {/* The orange part is numbered, so this spot counts the other part like Check 1 (anim2 C1-06). */}
        <SplitGroup total={total} partA={shownA} toneA="a" toneB="b" numbered={{ from: shownA, items: shownB }} />
        <ReadAloud as="p" className="feedback good" style={{ minHeight: 24 }}>
          <span data-look-here-key>
            Count the orange dots. {P(`${total} is ${shownA} and ${shownB}.`, shownA, shownB)}
          </span>
        </ReadAloud>
      </div>

      <div {...lookHereSpot("u3-same")} style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
        <button type="button" className="btn ghost" onClick={sameParts}>
          Same parts
        </button>
        {shownA === shownB && (
          <ReadAloud as="p" style={{ margin: 0 }}>
            <span data-look-here-key>Both parts are the same!</span>
          </ReadAloud>
        )}
      </div>
      {/* The Check waits on a first visit until the carousel's first example has played ("Watch first", shared). */}
      {(introActive || showCheck) && <DecomposingCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "decomposeSmall" | "decomposeLarge" | "decomposeSecondWay" | "decomposeEqual";
const BUCKETS: Bucket[] = ["decomposeSmall", "decomposeLarge", "decomposeSecondWay", "decomposeEqual"];

/** The known part and a "?" box. Stuck: the other part appears to count. Show me: it is counted. */
const partPicture = (total: number, a: number, step: number, done: number, help?: VisualHelp) => {
  const open = done > step || afterTry(help, step);
  const showing = !!help?.showMe && help.step === step;
  return open ? (
    <SplitGroup key={showing ? "show" : "open"} total={total} partA={a} toneA="a" toneB="b" ringB={!showing && done <= step} countAlong={showing ? { from: a, items: total - a } : undefined} />
  ) : (
    <SplitGroup total={total} partA={a} toneA="a" toneB="b" unknownB />
  );
};

/** The step the picture should show: "Show me" draws its own step, not the next one. */
const stepNow = (done: number, help?: VisualHelp) => (help?.showMe ? help.step : done);

function decomposingProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "decomposeSmall") {
    const total = randInt(4, 5);
    const a = randInt(1, total - 1);
    const b = total - a;
    // An example for "Show me": a way that isn't a and b in either order.
    const ex = otherPart(total, [a, b], randInt);
    const ey = total - ex;
    const ownWay = newOwnWayHelp();
    return {
      title: "Break it apart",
      bucket,
      story: `Break ${total} into two parts.`,
      visual: (done, help) => {
        const at = stepNow(done, help);
        if (at === 0) return partPicture(total, a, 0, done, help);
        return (
          <div style={{ display: "grid", gap: 8 }}>
            <SplitGroup total={total} partA={a} toneA="a" toneB="b" />
            {/* After a miss: a new row with another way, and no numbers. */}
            {(help?.showMe || done >= 2 || afterTry(help, 1)) && <SplitGroup total={total} partA={ex} toneA="a" toneB="b" />}
          </div>
        );
      },
      steps: [
        {
          kind: "number",
          tone: "b",
          prompt: P(`${total} = ${a} + ☐. What goes in the box?`, a),
          hint: P(`Start at ${a}. Count on to ${total} on your fingers.`, a),
          showMe: `Count the orange dots: ${countList(1, b)}.`,
          showMeHoldMs: holdFor(b),
          explain: P(`${total} = ${a} + ${b}.`, a, b),
          answer: b,
        },
        customStep(
          {
            prompt: "Now write another way.",
            hint: <OwnWayHint total={total} help={ownWay} />,
            showMe: P(`Here is one more way: ${ex} and ${ey}.`, ex, ey),
            explain: P(`${ex} and ${ey} make ${total}.`, ex, ey),
          },
          (onDone, onWrong) => (
            <OwnWay total={total} used={[[a, b]]} help={ownWay} onDone={onDone} onWrong={onWrong} />
          ),
          `${total} = ${ex} + ${ey}`
        ),
      ],
      wrapUp: "There is more than one way!",
    };
  }

  if (bucket === "decomposeLarge") {
    const total = randInt(8, 10);
    const a = randInt(1, total - 1);
    const b = total - a;
    const otherA = otherPart(total, [a, b], randInt);
    const otherB = total - otherA;
    return {
      title: "Break it apart",
      bucket,
      story: `Break ${total} into two parts.`,
      visual: (done, help) => {
        const at = stepNow(done, help);
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div key="first">{partPicture(total, a, 0, done, help)}</div>
            {at >= 1 && <div key="second">{partPicture(total, otherA, 1, done, help)}</div>}
          </div>
        );
      },
      steps: [
        {
          kind: "number",
          tone: "b",
          prompt: P(`${a} and how many make ${total}?`, a),
          hint: P(`Start at ${a}. Count on to ${total} on your fingers.`, a),
          showMe: `Count the orange dots: ${countList(1, b)}.`,
          showMeHoldMs: holdFor(b),
          explain: P(`${a} and ${b} make ${total}.`, a, b),
          answer: b,
        },
        {
          kind: "number",
          tone: "b",
          prompt: P(`Another way. ${otherA} and how many make ${total}?`, otherA),
          hint: P(`Start at ${otherA}. Count on to ${total} on your fingers.`, otherA),
          showMe: `Count the orange dots: ${countList(1, otherB)}.`,
          showMeHoldMs: holdFor(otherB),
          explain: P(`${otherA} and ${otherB} make ${total}.`, otherA, otherB),
          answer: otherB,
        },
      ],
      wrapUp: (
        <>
          {P(`${total} is ${a} and ${b}.`, a, b)} {P(`${total} is also ${otherA} and ${otherB}.`, otherA, otherB)}
        </>
      ),
    };
  }

  if (bucket === "decomposeSecondWay") {
    // 6 or more, so a third way is left for the Yes/No step.
    const total = randInt(6, 10);
    const a1 = randInt(1, total - 1);
    const b1 = total - a1;
    const a2 = otherPart(total, [a1, b1], randInt);
    const b2 = total - a2;
    const { x, y, isTrue } = alsoPair(total, [a1, b1, a2, b2], randInt);
    return {
      title: "Find another way",
      bucket,
      story: P(`${total} is ${a1} and ${b1}.`, a1, b1),
      visual: (done, help) => {
        const at = stepNow(done, help);
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <SplitGroup total={total} partA={a1} toneA="a" toneB="b" />
            {partPicture(total, a2, 0, done, help)}
            {at === 1 && afterTry(help, 1) && <SplitGroup total={x + y} partA={x} toneA="a" toneB="b" />}
          </div>
        );
      },
      steps: [
        {
          kind: "number",
          tone: "b",
          prompt: P(`Another way: ${a2} and how many?`, a2),
          hint: P(`Start at ${a2}. Count on to ${total} on your fingers.`, a2),
          showMe: `Count the orange dots: ${countList(1, b2)}.`,
          showMeHoldMs: holdFor(b2),
          explain: P(`${a2} and ${b2} make ${total}.`, a2, b2),
          answer: b2,
        },
        choice(
          { prompt: P(`Is ${total} also ${x} and ${y}?`, x, y), hint: P(`Count ${x} and ${y} together.`, x, y), showMe: `Count them: ${countList(1, x + y)}. That is ${x + y}.`, showMeHoldMs: holdFor(x + y), explain: P(`${x} and ${y} make ${x + y}.`, x, y) },
          isTrue ? "Yes" : "No",
          [isTrue ? "No" : "Yes"] // misconception: only one way works, or any close pair works
        ),
      ],
      wrapUp: (
        <>
          {P(`${total} is ${a1} and ${b1}.`, a1, b1)} {P(`${total} is also ${a2} and ${b2}.`, a2, b2)}
        </>
      ),
    };
  }

  // decomposeEqual: two parts that are the same.
  const half = randInt(2, 5);
  const total = half * 2;
  return {
    title: "Same parts",
    bucket,
    story: `${total} dots.`,
    visual: (done, help) =>
      done >= 1 || afterTry(help, 0) ? (
        <SplitGroup key={help?.showMe ? "show" : "open"} total={total} partA={half} toneA="a" toneB="b" countAlong={help?.showMe ? { items: half } : undefined} />
      ) : (
        <SplitGroup total={total} partA={total} toneA="a" showDivider={false} />
      ),
    steps: [
      {
        kind: "number",
        prompt: "Break them into two parts. Make them the same. How many in one part?",
        hint: "Make two groups. Make them the same.",
        showMe: `Count the blue dots: ${countList(1, half)}.`,
        showMeHoldMs: holdFor(half),
        explain: P(`${half} and ${half} make ${total}.`, half, half),
        answer: half,
      },
    ],
    wrapUp: P(`${total} is ${half} and ${half}.`, half, half),
  };
}

export const decomposingNumbers: Unit = {
  id: "decomposingNumbers",
  title: "Break Numbers Apart",
  goal: "Break a number into two parts.",
  standard: "K.OA.3",
  keyIdea: <p>A number can break apart many ways.</p>,
  Explore,
  requiresIntro: true,
  // "More than one way" can always be worked out again, so no reintroEverySolved.
  problems: [{ label: "Breaking Apart", make: decomposingProblem, buckets: BUCKETS, bucketNames: { decomposeSmall: "Small number", decomposeLarge: "Big number", decomposeSecondWay: "Another way", decomposeEqual: "Two the same" } }],
  requiredBuckets: BUCKETS,
  test: decomposingNumbersTest,
};
