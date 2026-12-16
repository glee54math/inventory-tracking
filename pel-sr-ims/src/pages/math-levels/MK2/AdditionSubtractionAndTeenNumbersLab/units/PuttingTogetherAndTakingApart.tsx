import { useState } from "react";
import { SplitGroup, Fingers, holdFor } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { JoinLoop } from "../../../shared/anim/Join";
import { TakeOutPlayer } from "../../../shared/anim/PartsPlayers";
import { randInt, pick } from "../../../shared/lib/math";
import { choice, pointing, type Problem } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { puttingTogetherAndTakingApartTest } from "./PuttingTogetherAndTakingApartTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { lookHereSpot, useLookHereRequest } from "../../../shared/lib/lookHere";
import { HeldControls } from "./ExploreParts";
import { afterTry, joinPicture, takePicture } from "./labHelp";
import { count, countList, plusTrap, thereAre, verb } from "./words";
import { Toned, seqTones } from "../../../shared/components/colorWords";

/**
 * Color-matched words (Mr. Lee 2026-12-01): put together, the first group's
 * number in its dots' color (a) and the second's in theirs (b); take away,
 * the start and the dots left in a, the ones taken away in b, like the
 * pictures. Explore, Check and Practice; not the Test.
 */
const J = (text: string, a: number, b: number) => seqTones(text, [[a, "a"], [b, "b"]]);
/** "Start at 3. Count on: 4, 5." with only the start colored: a counted list stays plain (C2-03). */
const countOnLine = (start: number, total: number) => (
  <>
    Start at <Toned tone="a">{start}</Toned>. Count on: {countList(start + 1, total)}.
  </>
);
const T = (text: string, total: number, take: number, left: number) => seqTones(text, [[total, "a"], [take, "b"], [left, "a"]]);

// ============================================================================
// CHECK FOR UNDERSTANDING: gates Practice
// ============================================================================
// Kindergarten-sized, one question at a time (shared/components/KCheck.tsx).
// Ideas checked: putting together makes more; taking away leaves fewer;
// matching fingers to a number sentence.
// Counting (Mr. Lee 2026-12-01, MK2 anim review): put together counts ON from
// the first group ("Start at 3. 4, 5."), in the Explore picture, the Check,
// Practice and the Key Idea. Take away still counts the dots left from 1
// (counting back is a 1st-grade strategy).

const LOOK = {
  join: { target: "u1-join", label: "Explore: put together", say: "Look here. Start at the first group. Count on." },
  apart: { target: "u1-apart", label: "Explore: take away", say: "Look here. Count the dots left." },
  apartLine: { target: "u1-apart-line", label: "Explore: take away", say: "Look here. Some went away." },
  fingers: { target: "u1-fingers", label: "Explore: fingers", say: "Look here. Start at the first hand. Count on." },
  sentence: { target: "u1-sentence", label: "Explore: plus", say: "Look here. Together is plus." },
};

function PuttingTogetherCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={J("Put 3 and 2 together. How many in all?", 3, 2)}
            answer={5}
            tone="a"
            picture={(m) => <SplitGroup total={5} partA={3} toneA="a" toneB="b" countAlong={m === "show" ? { from: 3, base: 3, items: 2, markStart: true } : undefined} />}
            nudge={J("Start at 3. Count on.", 3, 2)}
            why={{ 2: J("Those are the new dots. Start at 3. Count on.", 3, 2), 3: J("That is the first group. Count on 2 more.", 3, 2) }}
            showText={J("Watch and listen: start at 3. Count on: 4, 5.", 3, 2)}
            praise={J("Yes! 3 + 2 = 5.", 3, 2)}
            look={LOOK.join}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={T("Mia has 5 apples. She gives 2 away. How many are left?", 5, 2, 3)}
            answer={3}
            tone="a"
            picture={(m) =>
              m === "ask" ? (
                <SplitGroup total={5} partA={5} toneA="a" showDivider={false} />
              ) : (
                <SplitGroup total={5} partA={3} toneA="a" toneB="b" goneB countAlong={m === "show" ? { items: 3 } : undefined} />
              )
            }
            nudge="The faded dots went away. Count the dots left."
            why={{ 5: T("2 went away. Count the dots left.", 5, 2, 3), 7: "She gave some away. That makes fewer." }}
            showText="Watch and listen: the dots left are 1, 2, 3."
            praise={T("Yes! 5 − 2 = 3.", 5, 2, 3)}
            look={LOOK.apart}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={3}
            prompt="You take some away. Do you have more, or fewer?"
            picture={<SplitGroup total={6} partA={4} toneA="a" toneB="b" goneB />}
            showPicture={<SplitGroup total={6} partA={4} toneA="a" toneB="b" goneB countAlong={{ items: 4 }} />}
            showText="Look: the faded dots went away. There are fewer left."
            options={[
              { id: "more", label: "More" },
              { id: "fewer", label: "Fewer" },
            ]}
            answer="fewer"
            why={{ more: "Some went away. Look at the dots." }}
            praise="Yes! Taking away leaves fewer."
            look={LOOK.apartLine}
            twin={{
              prompt: T("You have 8. 3 go away. More, or fewer?", 8, 3, 5),
              picture: <SplitGroup total={8} partA={5} toneA="a" toneB="b" goneB />,
              showPicture: <SplitGroup total={8} partA={5} toneA="a" toneB="b" goneB countAlong={{ items: 5 }} />,
              options: [
                { id: "more", label: "More" },
                { id: "fewer", label: "Fewer" },
              ],
              answer: "fewer",
              why: { more: "Some went away. Look at the dots." },
              showText: T("Look: 3 went away. There are fewer left.", 8, 3, 5),
              praise: "Yes! Taking away leaves fewer.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={J("3 fingers and 1 finger. How many fingers?", 3, 1)}
            answer={4}
            tone="a"
            picture={(m) => <Fingers left={3} right={1} countAlong={m === "show"} countOnFrom={3} />}
            nudge={J("Start at 3. Count on.", 3, 1)}
            showText={J("Watch and listen: start at 3. Count on: 4.", 3, 1)}
            praise="Yes! 4 fingers."
            look={LOOK.fingers}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={5}
            prompt="Which one matches the fingers?"
            picture={<Fingers left={3} right={1} />}
            showPicture={<Fingers left={3} right={1} countAlong countOnFrom={3} />}
            showText={J("We put 3 and 1 together. Together is plus: 3 + 1 = 4.", 3, 1)}
            options={[
              { id: "3+1=4", label: "3 + 1 = 4" },
              { id: "3-1=4", label: "3 − 1 = 4" },
            ]}
            answer="3+1=4"
            why={{ "3-1=4": "Minus means take away. We put the fingers together." }}
            praise={J("Yes! 3 + 1 = 4.", 3, 1)}
            look={LOOK.sentence}
            twin={{
              prompt: J("2 fingers and 3 fingers. Which one matches?", 2, 3),
              picture: <Fingers left={2} right={3} />,
              showPicture: <Fingers left={2} right={3} countAlong countOnFrom={2} />,
              options: [
                { id: "2+3=5", label: "2 + 3 = 5" },
                { id: "2-3=5", label: "2 − 3 = 5" },
              ],
              answer: "2+3=5",
              why: { "2-3=5": "Minus means take away. We put the fingers together." },
              showText: J("We put 2 and 3 together. Together is plus: 2 + 3 = 5.", 2, 3),
              praise: J("Yes! 2 + 3 = 5.", 2, 3),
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

const JOIN_START = { a: 2, b: 4 };
const APART_START = { a: 6, b: 2 };

/**
 * Watch it happen (Mr. Lee 2026-12-01, Explore animation plan Step 3): put
 * together 4 + 2 (the 2 hop in, counted on "5, 6", then "4 + 2 = 6"), and
 * take away 9 − 2 (2 dots fly out, the dots left are counted, "9 − 2 = 7").
 * Not the Check's numbers (3 + 2, 5 − 2, 6 − 2, 8 − 3, 3 + 1, 2 + 3) or its
 * answers (5, 3, 4), so a "Look here" never shows a Check answer.
 */
function WatchCarousel() {
  return (
    <ExploreCarousel
      label="Watch"
      // Side by side (Mr. Lee 2026-12-02): put together beside take away.
      layout="pair"
      examples={[
        {
          id: "join",
          label: "Put together",
          spot: "u1-join",
          say: seqTones("4 and 2 make 6. Together is plus: 4 + 2 = 6.", [[4, "a"], [2, "b"], [6, "c"]]),
          render: (p) => (
            <JoinLoop
              parts={[
                { n: 4, tone: "a" },
                { n: 2, tone: "b" },
              ]}
              order={[0, 1]}
              tags={["First", "Second"]}
              tenBadge={false}
              intro={seqTones("4 dots and 2 dots. Put them together.", [[4, "a"], [2, "b"]])}
              dropSay={seqTones("Start at 4. Count on.", [[4, "a"]])}
              outro={seqTones("4 + 2 = 6. 6 in all.", [[4, "a"], [2, "b"], [6, "c"]])}
              totalTag="In all"
              dots
              {...p}
            />
          ),
        },
        {
          id: "apart",
          label: "Take away",
          spot: "u1-apart",
          say: T("9 dots. Take away 2. 7 are left. 9 − 2 = 7.", 9, 2, 7),
          render: (p) => <TakeOutPlayer total={9} take={2} {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [mode, setMode] = useState<"join" | "apart">("join");
  const [a, setA] = useState(JOIN_START.a);
  const [b, setB] = useState(JOIN_START.b);
  const join = mode === "join";
  const total = join ? a + b : a;
  const left = join ? a + b : a - b;

  const switchMode = (m: "join" | "apart") => {
    setMode(m);
    const start = m === "join" ? JOIN_START : APART_START;
    setA(start.a);
    setB(start.b);
  };
  useLookHereRequest((id) => {
    // The fingers spot opens on put together, so it never shows a Check answer.
    // (u1-join / u1-apart are the moving examples in the carousel above.)
    if ((id === "u1-sentence" || id === "u1-fingers") && mode !== "join") switchMode("join");
    if (id === "u1-apart-line" && mode !== "apart") switchMode("apart");
  });

  const changeA = (v: number) => {
    setA(v);
    setB((old) => Math.min(old, join ? 10 - v : v));
  };
  const changeB = (v: number) => {
    setB(v);
  };

  const fingersUp = { left: Math.min(5, total), right: Math.max(0, total - 5) };
  // One group per hand whenever each fits on a hand (a group over 5 needs both).
  const oneEach = a <= 5 && b <= 5;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCarousel />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Pick one"
          value={mode}
          onChange={switchMode}
          options={[
            { id: "join", label: "Put together" },
            { id: "apart", label: "Take away" },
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

      <HeldControls held={false}>
        <Stepper label={join ? "First" : "Start"} value={a} min={1} max={join ? 9 : 10} step={1} onChange={changeA} tone="a" />
        <Stepper label={join ? "Second" : "Take away"} value={b} min={join ? 1 : 0} max={join ? 10 - a : a} step={1} onChange={changeB} tone="b" />
      </HeldControls>

      <div>
        {join ? (
          <SplitGroup total={total} partA={a} toneA="a" toneB="b" />
        ) : (
          // The dots taken away are drawn in the "take away" color, like the words (C1-06).
          <SplitGroup total={total} partA={total - b} toneA="a" toneB="b" showDivider={false} goneB />
        )}
      </div>
      <ReadAloud as="p" className="feedback good" style={{ minHeight: 24 }}>
        {join ? J(`${a} and ${b} make ${total}.`, a, b) : T(`${total}. Take away ${b}. ${left} ${left === 1 ? "is" : "are"} left.`, total, b, left)}
      </ReadAloud>
      {join ? (
        <ReadAloud as="p" {...lookHereSpot("u1-sentence")}>
          <span data-look-here-key>{J(`Together is plus: ${a} + ${b} = ${total}.`, a, b)}</span>
        </ReadAloud>
      ) : (
        <ReadAloud as="p" {...lookHereSpot("u1-apart-line")}>
          <span data-look-here-key>{b === 0 ? `None went away: ${total} − 0 = ${total}.` : T(`Taking away leaves fewer: ${total} − ${b} = ${left}.`, total, b, left)}</span>
        </ReadAloud>
      )}

      <ReadAloud className="align-stack-wrap" {...lookHereSpot("u1-fingers")}>
        <p>
          <b>Fingers</b>
        </p>
        {join ? (
          <Fingers left={oneEach ? a : fingersUp.left} right={oneEach ? b : fingersUp.right} toneRight={oneEach ? "b" : "a"} />
        ) : (
          <Fingers left={fingersUp.left} right={fingersUp.right} toneRight="a" gone={b} goneTone="b" />
        )}
        <p className="muted small" style={{ marginTop: 6 }}>
          {join ? J(`${count(a, "finger", "fingers")} and ${count(b, "finger", "fingers")} make ${total}.`, a, b) : T(`${count(total, "finger", "fingers")}. Put ${b} down. ${left} ${left === 1 ? "is" : "are"} still up.`, total, b, left)}
        </p>
      </ReadAloud>
      {/* The Check waits on a first visit until the carousel's first example has played ("Watch first", shared). */}
      {(introActive || showCheck) && <PuttingTogetherCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

type Bucket = "addTo" | "takeFrom" | "fingers" | "equation";
const BUCKETS: Bucket[] = ["addTo", "takeFrom", "fingers", "equation"];

const ADD_SCENES = [
  { one: "duck", many: "ducks", comeOne: "swims over", comeMany: "swim over" },
  { one: "bunny", many: "bunnies", comeOne: "hops over", comeMany: "hop over" },
  { one: "balloon", many: "balloons", comeOne: "floats over", comeMany: "float over" },
] as const;
const SUB_SCENES = [
  { one: "bird", many: "birds", goOne: "flies away", goMany: "fly away" },
  { one: "cookie", many: "cookies", goOne: "rolls away", goMany: "roll away" },
  { one: "balloon", many: "balloons", goOne: "pops", goMany: "pop" },
] as const;

/** Wrong choices for a put-together sentence: in range, no bigger number taken from a smaller. */
const wrongJoin = (a: number, b: number, total: number) => [
  total + b <= 10 ? `${total} + ${b} = ${a}` : `${a} + ${b} = ${total < 10 ? total + 1 : total - 1}`, // misconception: total in the wrong place, or a miscount
  `${Math.max(a, b)} − ${Math.min(a, b)} = ${total}`, // misconception: wrong operation
];

/** Wrong choices for a take-away sentence: in range, no bigger number taken from a smaller. */
const wrongTake = (total: number, b: number, a: number) => [
  a >= b ? `${a} − ${b} = ${total}` : `${total} − ${b} = ${a > 1 ? a - 1 : a + 1}`, // misconception: order swapped, or a miscount
  `${total} + ${plusTrap(total, b)} = ${a}`, // misconception: wrong operation
];

function puttingTogetherProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];

  if (bucket === "addTo") {
    const a = randInt(1, 8);
    const b = randInt(1, Math.min(9, 10 - a));
    const total = a + b;
    const scene = pick(ADD_SCENES);
    return {
      title: "Put together",
      bucket,
      story: J(`${thereAre(a, scene.one, scene.many)} ${b} more ${b === 1 ? `${scene.one} ${scene.comeOne}` : `${scene.many} ${scene.comeMany}`}.`, a, b),
      visual: (_done, help) => joinPicture(a, b, 0, help, true, true),
      steps: [
        {
          kind: "number",
          prompt: J(`How many ${scene.many} now?`, a, b),
          hint: J(`Start at ${a}. Count on.`, a, b),
          showMe: countOnLine(a, total),
          showMeHoldMs: holdFor(b),
          explain: J(`${a} + ${b} = ${total}.`, a, b),
          answer: total,
          tone: "a",
        },
        choice(
          { prompt: "Which number sentence matches?", hint: "More came. Together is plus.", showMe: J(`${a} and ${b} go together. That is plus.`, a, b), explain: J(`${a} + ${b} = ${total}.`, a, b) },
          `${a} + ${b} = ${total}`,
          wrongJoin(a, b, total)
        ),
      ],
      wrapUp: J(`${a} and ${b} make ${total}.`, a, b),
    };
  }

  if (bucket === "takeFrom") {
    const total = randInt(2, 10);
    const b = randInt(1, total - 1);
    const a = total - b;
    const scene = pick(SUB_SCENES);
    return {
      title: "Take away",
      bucket,
      story: T(`${thereAre(total, scene.one, scene.many)} ${b} ${verb(b, scene.goOne, scene.goMany)}.`, total, b, a),
      visual: (done, help) => takePicture(total, b, 0, done, help),
      steps: [
        {
          kind: "number",
          prompt: T(`How many ${scene.many} are left?`, total, b, a),
          hint: T(`Show ${total} fingers. Put ${b} down.`, total, b, a),
          showMe: T(`${b} went away. Count the dots left: ${countList(1, a)}.`, total, b, a),
          showMeHoldMs: holdFor(a),
          explain: T(`${total} − ${b} = ${a}.`, total, b, a),
          answer: a,
          tone: "a",
        },
        choice(
          { prompt: "Which number sentence matches?", hint: "Some went away. That is minus.", showMe: T(`Start with ${total}. Take away ${b}. That is minus.`, total, b, a), explain: T(`${total} − ${b} = ${a}.`, total, b, a) },
          `${total} − ${b} = ${a}`,
          wrongTake(total, b, a)
        ),
      ],
      wrapUp: T(`${total} take away ${b} is ${a}.`, total, b, a),
    };
  }

  if (bucket === "fingers") {
    const joining = Math.random() < 0.7;
    // The count stays at 9 or less, so "1 more finger" always has a finger to raise.
    const a = joining ? randInt(1, 5) : 0;
    const b = joining ? randInt(1, Math.min(5, 9 - a)) : 0;
    const start = joining ? a + b : randInt(2, 9);
    const down = joining ? 0 : randInt(1, start - 1);
    const now = start - down;
    const hands = joining ? { left: a, right: b } : { left: Math.min(5, start), right: Math.max(0, start - 5) };
    return {
      title: "Fingers",
      bucket,
      story: joining ? J(`${count(a, "finger", "fingers")} on one hand. ${count(b, "finger", "fingers")} on the other.`, a, b) : T(`${start} fingers are up. Put ${down} down.`, start, down, now),
      visual: (done, help) => {
        const showing = !!help?.showMe;
        const fade = !joining && (done >= 1 || afterTry(help, 0));
        const toneRight = joining ? "b" : "a";
        // The fingers up now. Each group stays on its own hand.
        const nowHands = joining ? hands : { left: Math.min(5, now), right: Math.max(0, now - 5) };
        // The new finger takes the next open spot.
        const newOn: "left" | "right" = joining ? (b < 5 ? "right" : "left") : now < 5 ? "left" : "right";
        const plusOne = newOn === "right" ? { left: nowHands.left, right: nowHands.right + 1 } : { left: nowHands.left + 1, right: nowHands.right };
        // Step 2 shows the new finger only when it is shown or answered.
        if (done >= 2 || (showing && help?.step === 1)) {
          // "1 more": count on from the fingers up now (Mr. Lee 2026-12-01).
          // The new finger is numbered last, even when it goes on the first hand (C2-04).
          return <Fingers key="more" {...plusOne} toneRight={toneRight} countAlong={showing && help?.step === 1} countOnFrom={now} newestOn={newOn} />;
        }
        // Stuck on "1 more": a faded finger marks where the next one goes.
        if (afterTry(help, 1)) return <Fingers {...plusOne} toneRight={toneRight} ghostOn={newOn} />;
        if (done === 1 && !joining) return <Fingers {...nowHands} toneRight="a" />;
        return (
          <Fingers
            key={showing ? "show" : "ask"}
            left={hands.left}
            right={hands.right}
            toneRight={toneRight}
            gone={fade ? down : 0}
            goneTone="b"
            ring={joining && pointing(help, 0) && !showing}
            countAlong={showing && help?.step === 0}
            // Put together counts on from the first hand; fingers left after a take-away are counted from 1.
            countOnFrom={joining ? a : 0}
          />
        );
      },
      steps: [
        {
          kind: "number",
          prompt: joining ? "How many fingers are up?" : "How many fingers are still up?",
          hint: joining ? J(`Start at ${a}. Count on.`, a, b) : T(`Show ${start} fingers. Put ${down} down.`, start, down, now),
          showMe: joining ? countOnLine(a, now) : `Count the fingers up: ${countList(1, now)}.`,
          showMeHoldMs: holdFor(joining ? b : now),
          explain: joining ? J(`${a} + ${b} = ${now}.`, a, b) : T(`${start} − ${down} = ${now}.`, start, down, now),
          answer: now,
          tone: "a",
        },
        {
          kind: "number",
          prompt: "1 more finger goes up. How many now?",
          hint: `Start at ${now}. Say the next number.`,
          showMe: `Start at ${now}. Count on: ${now + 1}.`,
          showMeHoldMs: holdFor(1),
          explain: `${now} + 1 = ${now + 1}.`,
          answer: now + 1,
          tone: "a",
        },
      ],
      wrapUp: joining ? J(`${a} and ${b} make ${now}.`, a, b) : T(`${start} take away ${down} is ${now}.`, start, down, now),
    };
  }

  // equation: pick the sentence that matches the story, then finish it.
  const joining = Math.random() < 0.5;
  if (joining) {
    const a = randInt(1, 8);
    const b = randInt(1, Math.min(9, 10 - a));
    const total = a + b;
    return {
      title: "Write the number sentence",
      bucket,
      story: J(`${a} fish. ${b} more ${verb(b, "fish comes", "fish come")}.`, a, b),
      visual: (_done, help) => joinPicture(a, b, 1, help, true, true),
      steps: [
        choice(
          { prompt: "Which number sentence matches?", hint: "More came. Together is plus.", showMe: J(`${a} and ${b} go together. That is plus.`, a, b), explain: J(`${a} + ${b} = ☐.`, a, b) },
          `${a} + ${b} = ☐`,
          [`${Math.max(a, b)} − ${Math.min(a, b)} = ☐`] // misconception: wrong operation
        ),
        {
          kind: "number",
          prompt: J(`${a} + ${b} = ☐. What goes in the box?`, a, b),
          hint: J(`Start at ${a}. Count on.`, a, b),
          showMe: countOnLine(a, total),
          showMeHoldMs: holdFor(b),
          explain: J(`${a} + ${b} = ${total}.`, a, b),
          answer: total,
          tone: "a",
        },
      ],
      wrapUp: J(`${a} + ${b} = ${total}.`, a, b),
    };
  }
  const total = randInt(2, 10);
  const b = randInt(1, total - 1);
  const a = total - b;
  return {
    title: "Write the number sentence",
    bucket,
    story: T(`${total} fish. ${b} ${verb(b, "swims", "swim")} away.`, total, b, a),
    visual: (done, help) => takePicture(total, b, 1, done, help),
    steps: [
      choice(
        { prompt: "Which number sentence matches?", hint: "Some went away. That is minus.", showMe: T(`Start with ${total}. Take away ${b}. That is minus.`, total, b, a), explain: T(`${total} − ${b} = ☐.`, total, b, a) },
        `${total} − ${b} = ☐`,
        [`${total} + ${plusTrap(total, b)} = ☐`] // misconception: wrong operation
      ),
      {
        kind: "number",
        prompt: T(`${total} − ${b} = ☐. What goes in the box?`, total, b, a),
        hint: T(`Show ${total} fingers. Put ${b} down.`, total, b, a),
        showMe: T(`${b} went away. Count the dots left: ${countList(1, a)}.`, total, b, a),
        showMeHoldMs: holdFor(a),
        explain: T(`${total} − ${b} = ${a}.`, total, b, a),
        answer: a,
        tone: "a",
      },
    ],
    wrapUp: T(`${total} − ${b} = ${a}.`, total, b, a),
  };
}

export const puttingTogetherAndTakingApart: Unit = {
  id: "puttingTogetherAndTakingApart",
  title: "Put Together and Take Away",
  goal: "Put groups together. Take some away.",
  standard: "K.OA.1",
  keyIdea: (
    <p>
      Put together makes more. Start at the first group and count on. Take away makes fewer.
    </p>
  ),
  Explore,
  requiresIntro: true,
  // A skill a student can always re-derive by acting it out again, so no reintroEverySolved.
  problems: [{ label: "Put Together or Take Away", make: puttingTogetherProblem, buckets: BUCKETS, bucketNames: { addTo: "More come", takeFrom: "Some go", fingers: "Fingers", equation: "Number sentence" } }],
  requiredBuckets: BUCKETS,
  test: puttingTogetherAndTakingApartTest,
};
