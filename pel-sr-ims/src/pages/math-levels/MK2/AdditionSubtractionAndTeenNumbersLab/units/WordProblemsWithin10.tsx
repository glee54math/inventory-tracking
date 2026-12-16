import { useState } from "react";
import { CompareRows, CompareStepPlayer, JoinStoryPlayer, ObjectGroup, SplitGroup, compareExtrasStep, holdFor, useCountAlong } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { TakeOutPlayer } from "../../../shared/anim/PartsPlayers";
import { randInt } from "../../../shared/lib/math";
import { choice, pointing, type Problem } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { wordProblemsWithin10Test } from "./WordProblemsWithin10Test";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { CheckSequence, PickCheck, TypeCheck, type CheckMode, type TypeStep } from "../../../shared/components/KCheck";
import { HeldControls } from "./ExploreParts";
import { afterTry, colorNames, joinPicture, takePicture } from "./labHelp";
import { ITEM_WORDS, count, countList, nIs, plusTrap, type ItemWord } from "./words";
import { Toned, seqTones, wordTones, type WordTone } from "../../../shared/components/colorWords";

/**
 * Color-matched words (Mr. Lee 2026-12-01, MK2 anim review C1-08: colored
 * everywhere outside the Test, not just the name buttons): numbers in each
 * group's dot color (what was there / blue in a, what came, went or is orange
 * in b), and in "who has more" stories each child's name and number in their
 * row's color. Counted lists stay plain.
 */
const J = (text: string, a: number, b: number) => seqTones(text, [[a, "a"], [b, "b"]]);
/** Like J, plus the total in violet, as the moving pictures color it (anim2 C2-04). */
const JT = (text: string, a: number, b: number) => seqTones(text, [[a, "a"], [b, "b"], [a + b, "c"]]);
const T = (text: string, total: number, take: number, left: number) => seqTones(text, [[total, "a"], [take, "b"], [left, "a"]]);
const A = (text: string, a: number) => seqTones(text, [[a, "a"]]);
const W = (text: string, tones: Record<string, WordTone>) => wordTones(text, tones);

// ============================================================================
// CHECK FOR UNDERSTANDING: gates Practice
// ============================================================================
// Kindergarten-sized, one question at a time (shared/components/KCheck.tsx).
// Ideas checked: more come (add to); some go away (take from); two groups
// together (put together); who has more, with the rows lined up.

const LOOK = {
  // "More come" counts on, like Unit 1 (Mr. Lee 2026-12-01, MK2 anim C2-08 / E2-17).
  addTo: { target: "u2-addto", label: "Explore: more come", say: "Look here. Start at the blue dots. Count on." },
  takeFrom: { target: "u2-takefrom", label: "Explore: some go away", say: "Look here. Count the dots left." },
  // Two colors counts on too (Mr. Lee 2026-12-02, MK2 anim2 C1-01).
  together: { target: "u2-together", label: "Explore: two colors", say: "Look here. Start at the blue dots. Count on." },
  compare: { target: "u2-compare", label: "Explore: who has more", say: "Look here. Line them up." },
  // Check 4's "how many more" step (Mr. Lee 2026-12-02): the same example, played from the ring.
  extras: { target: "u2-extras", label: "Explore: count the extras", say: "Look here. Count the extras." },
};

// Explore's "Who has more?" example (Zoe 7, Ben 4: 3 extras, not a Check answer).
const ZOE = 7;
const BEN = 4;

/**
 * Two lined-up rows with the top row's extras: ringed after a miss, counted
 * 1, 2 on "show it" (one a second), numbered once answered. For the Check's
 * "how many more" step (Mr. Lee 2026-12-02).
 */
function ExtrasRows({ top, bottom, mode }: { top: number; bottom: number; mode: CheckMode }) {
  const extras = top - bottom;
  const counted = useCountAlong(mode === "show", extras);
  const labels = mode === "show" ? counted : mode === "done" ? extras : 0;
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <ObjectGroup count={top} arrangement="line" tone="a" alignLeft ringFrom={mode === "ask" ? undefined : bottom} labelFrom={bottom} labelCount={labels} />
      <ObjectGroup count={bottom} arrangement="line" tone="b" alignLeft />
    </div>
  );
}

/** "How many more?" after the right pick (finish the problem, Mr. Lee 2026-12-02; 1.OA.1 as a K stretch, answered by counting the extras). */
const howManyMore = (more: string, less: string, top: number, bottom: number): TypeStep => {
  const names: Record<string, WordTone> = { [more]: "a", [less]: "b" };
  const extras = top - bottom;
  return {
    prompt: W(`${more} has how many more than ${less}?`, names),
    answer: extras,
    tone: "a",
    picture: (m) => <ExtrasRows key={m} top={top} bottom={bottom} mode={m} />,
    nudge: "Look at the extras. Count them.",
    why: {
      [top]: W(`That is all of ${more}'s row. Count just the extras.`, names),
      [bottom]: W(`That is ${less}'s row. Count ${more}'s extras.`, names),
      [top + bottom]: "Don't add. Count the extras.",
    },
    showText: `Count the extras: ${countList(1, extras)}.`,
    praise: W(`Yes! ${more} has ${extras} more.`, names),
    look: LOOK.extras,
  };
};

const twoRows = (top: number, bottom: number, ring?: number) => (
  <div style={{ display: "grid", gap: 6 }}>
    <ObjectGroup count={top} arrangement="line" tone="a" alignLeft ringFrom={ring} />
    <ObjectGroup count={bottom} arrangement="line" tone="b" alignLeft />
  </div>
);

function WordProblemsCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={J("Jen has 3 stickers. She gets 2 more. How many now?", 3, 2)}
            answer={5}
            tone="a"
            picture={(m) => <SplitGroup total={5} partA={3} toneA="a" toneB="b" countAlong={m === "show" ? { from: 3, base: 3, items: 2, markStart: true } : undefined} />}
            nudge={W("Start at the 3 blue dots. Count on.", { blue: "a", 3: "a" })}
            why={{
              3: J("That is what she had. Count on 2 more.", 3, 2),
              2: J("Those are the new ones. Start at 3. Count on.", 3, 2),
            }}
            showText={J("Watch and listen: start at 3. Count on: 4, 5.", 3, 2)}
            praise={J("Yes! 3 + 2 = 5 stickers.", 3, 2)}
            look={LOOK.addTo}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={T("Sam has 6 crackers. He eats 2. How many are left?", 6, 2, 4)}
            answer={4}
            tone="a"
            picture={(m) =>
              m === "ask" ? (
                <SplitGroup total={6} partA={6} toneA="a" showDivider={false} />
              ) : (
                <SplitGroup total={6} partA={4} toneA="a" toneB="b" goneB countAlong={m === "show" ? { items: 4 } : undefined} />
              )
            }
            nudge="The faded dots went away. Count the dots left."
            why={{ 8: "He eats some. That leaves fewer.", 6: T("He eats 2. Those are gone.", 6, 2, 4) }}
            showText={
              <>
                Watch: {T("2 are gone.", 6, 2, 4)} The dots left are 1, 2, 3, 4.
              </>
            }
            praise={T("Yes! 6 − 2 = 4 crackers.", 6, 2, 4)}
            look={LOOK.takeFrom}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            // Counts on from the blue (Mr. Lee 2026-12-02, anim2 C1-01): blue is
            // what you start with everywhere in MK2, so the 4 are blue now.
            prompt={J("A jar has marbles. 4 are blue. 3 are orange. How many in all?", 4, 3)}
            answer={7}
            tone="a"
            picture={(m) => <SplitGroup total={7} partA={4} toneA="a" toneB="b" showDivider={false} countAlong={m === "show" ? { from: 4, base: 4, items: 3, markStart: true } : undefined} />}
            nudge={W("Start at the 4 blue marbles. Count on.", { blue: "a", 4: "a" })}
            why={{
              4: J("That is the blue. Start at 4. Count on.", 4, 3),
              3: J("That is the orange. Start at 4. Count on.", 4, 3),
            }}
            showText={J("Watch and listen: start at 4. Count on: 5, 6, 7.", 4, 3)}
            praise={J("Yes! 4 + 3 = 7 marbles.", 4, 3)}
            look={LOOK.together}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={W("Mia has 5 apples. Theo has 3 apples. Who has more?", { Mia: "a", 5: "a", Theo: "b", 3: "b" })}
            picture={twoRows(5, 3)}
            showPicture={twoRows(5, 3, 3)}
            showText={W("Look: line them up. Mia's row has extras. Mia has more.", { Mia: "a" })}
            options={[
              { id: "mia", label: <span style={{ color: "var(--qa)", fontWeight: 800 }}>Mia</span> },
              { id: "theo", label: <span style={{ color: "var(--qb)", fontWeight: 800 }}>Theo</span> },
            ]}
            answer="mia"
            why={{ theo: "Line them up. Whose row is longer?" }}
            praise={W("Yes! Mia has more apples.", { Mia: "a" })}
            look={LOOK.compare}
            // Finish the problem (Mr. Lee 2026-12-02): then how many more, on the right.
            then={[howManyMore("Mia", "Theo", 5, 3)]}
            twin={{
              // 8 and 2 (was 6 and 2): its 4 extras matched Check 2's answer 4.
              prompt: W("Ana has 8. Leo has 2. Who has more?", { Ana: "a", 8: "a", Leo: "b", 2: "b" }),
              picture: twoRows(8, 2),
              showPicture: twoRows(8, 2, 2),
              then: [howManyMore("Ana", "Leo", 8, 2)],
              options: [
                { id: "ana", label: <span style={{ color: "var(--qa)", fontWeight: 800 }}>Ana</span> },
                { id: "leo", label: <span style={{ color: "var(--qb)", fontWeight: 800 }}>Leo</span> },
              ],
              answer: "ana",
              why: { leo: "Line them up. Whose row is longer?" },
              showText: W("Look: line them up. Ana's row has extras. Ana has more.", { Ana: "a" }),
              praise: W("Yes! Ana has more.", { Ana: "a" }),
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

type Scenario = "addTo" | "takeFrom" | "together" | "missingPart" | "compare";

// "More come", "Some go", "Two colors" and "Who has more?" are moving examples in
// the carousel; their Look-here spots live there.

/**
 * Watch it happen (Mr. Lee 2026-12-02, the approved MK2 mockup in
 * _planning/reviews/AllLabs_ExploreAnimations/mockups/mk2/): more come
 * (6 birds, 2 more come, start at 6, count on, "6 + 2 = 8"), some go (9 dots,
 * 3 fly out, the dots left are counted, "9 − 3 = 6"), two colors (6 blue
 * and 3 orange together; start at 6, count on: Mr. Lee 2026-12-02, anim2
 * C1-01) and who has more (Ben's row starts spread out and lines up, the rows
 * pair up, the extras are ringed and counted: "Zoe has 3 more."). Not the
 * Check's answers (5, 4, 7, Mia 2), except "Some go" ends "6 are left", Ana's
 * twin answer (6). That is fine: Ana's "Look here" opens the "Who has more?"
 * tab, so the pair isn't on screen then (retrofit review C1-08).
 */
function WatchCarousel() {
  return (
    <ExploreCarousel
      label="Watch"
      // Side by side (Mr. Lee 2026-12-02): More come beside Some go (add to vs take from);
      // Two colors and Who has more? stay tabs (different ideas).
      layout="pair"
      pairLabel="More come and Some go"
      examples={[
        {
          id: "addto",
          label: "More come",
          spot: "u2-addto",
          // A Look-here play starts at "2 more come." (anim2 E1-03), so the count has a
          // reason, and reaches "Start at 6. Count on." within about 5 s.
          lookFrom: 2,
          say: JT("6 birds. 2 more come. Start at 6. Count on. 6 + 2 = 8.", 6, 2),
          render: (p) => <JoinStoryPlayer a={6} b={2} noun="birds" {...p} />,
        },
        {
          id: "takefrom",
          label: "Some go",
          spot: "u2-takefrom",
          say: T("9 dots. Take away 3. 9 − 3 = 6. 6 are left.", 9, 3, 6),
          render: (p) => <TakeOutPlayer total={9} take={3} {...p} />,
        },
        {
          id: "together",
          label: "Two colors",
          spot: "u2-together",
          say: JT("6 are blue. 3 are orange. Start at 6. Count on. 6 + 3 = 9.", 6, 3),
          render: (p) => <JoinStoryPlayer a={6} b={3} together {...p} />,
        },
        {
          id: "compare",
          label: "Who has more?",
          spot: "u2-compare",
          // Check 4's "how many more" step starts at the ringed extras (about 5 s to the count).
          moreSpots: [{ spot: "u2-extras", lookFrom: compareExtrasStep(ZOE, BEN) }],
          say: W(`Line them up. Zoe has more. Count the extras. Zoe has ${ZOE - BEN} more.`, { Zoe: "a", [ZOE - BEN]: "a" }),
          render: (p) => <CompareStepPlayer nameA="Zoe" countA={ZOE} nameB="Ben" countB={BEN} {...p} />,
        },
      ]}
    />
  );
}

/** The range of the second number, given the first. */
const secondRange = (s: Scenario, a: number): [number, number] => {
  if (s === "takeFrom") return [0, a];
  if (s === "missingPart") return [1, a - 1];
  if (s === "compare") return [1, 10];
  return [1, 10 - a];
};
const firstRange = (s: Scenario): [number, number] => (s === "missingPart" ? [2, 10] : s === "takeFrom" || s === "compare" ? [1, 10] : [1, 9]);

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [scenario, setScenario] = useState<Scenario>("addTo");
  const [a, setA] = useState(6);
  const [b, setB] = useState(3);

  const left = a - b;

  const switchTo = (s: Scenario) => {
    setScenario(s);
    setA(6);
    setB(3);
  };

  const changeA = (v: number) => {
    setA(v);
    const [lo, hi] = secondRange(scenario, v);
    setB((old) => Math.max(lo, Math.min(hi, old)));
  };
  const changeB = (v: number) => {
    setB(v);
  };

  const [minA, maxA] = firstRange(scenario);
  const [minB, maxB] = secondRange(scenario, a);
  const firstLabel = scenario === "compare" ? "Zoe" : scenario === "takeFrom" ? "Start" : scenario === "missingPart" ? "In all" : "First";
  const secondLabel = scenario === "compare" ? "Ben" : scenario === "takeFrom" ? "Take away" : scenario === "missingPart" ? "Blue" : "Second";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchCarousel />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented
          label="Pick one"
          value={scenario}
          onChange={switchTo}
          options={[
            { id: "addTo", label: "More come" },
            { id: "takeFrom", label: "Some go" },
            { id: "together", label: "Two colors" },
            { id: "missingPart", label: "Missing part" },
            { id: "compare", label: "Who has more?" },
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
        <Stepper label={firstLabel} value={a} min={minA} max={maxA} step={1} onChange={changeA} tone={scenario === "missingPart" ? "c" : "a"} />
        <Stepper label={secondLabel} value={b} min={minB} max={maxB} step={1} onChange={changeB} tone={scenario === "missingPart" ? "a" : "b"} />
      </HeldControls>

      {scenario === "addTo" && (
        <div>
          <ReadAloud as="p">{J(`Jen has ${count(a, "sticker", "stickers")}. She gets ${b} more.`, a, b)}</ReadAloud>
          <SplitGroup total={a + b} partA={a} toneA="a" toneB="b" numbered={{ from: a, base: a, items: b, markStart: true }} />
          <ReadAloud as="p" className="feedback good">
            <span data-look-here-key>{J(`Start at ${a}. Count on.`, a, b)} Now she has {a + b}. {J(`${a} + ${b} = ${a + b}.`, a, b)}</span>
          </ReadAloud>
        </div>
      )}
      {scenario === "takeFrom" && (
        <div>
          <ReadAloud as="p">{T(`Sam has ${count(a, "cracker", "crackers")}. He eats ${b}.`, a, b, left)}</ReadAloud>
          {/* The crackers eaten are drawn in the "went away" color, like the words. */}
          <SplitGroup total={a} partA={a - b} toneA="a" toneB="b" goneB showDivider={false}  />
          <ReadAloud as="p" className="feedback good">
            <span data-look-here-key>
              {A(`${left} ${left === 1 ? "is" : "are"} left.`, left)} {T(`${a} − ${b} = ${left}.`, a, b, left)}
            </span>
          </ReadAloud>
        </div>
      )}
      {scenario === "together" && (
        <div>
          <ReadAloud as="p">{J(`A jar has marbles. ${nIs(a)} blue. ${nIs(b)} orange.`, a, b)}</ReadAloud>
          <SplitGroup total={a + b} partA={a} toneA="a" toneB="b" showDivider={false} numbered={{ from: a, base: a, items: b, markStart: true }} />
          <ReadAloud as="p" className="feedback good">
            {J(`Start at ${a}. Count on.`, a, b)} {J(`${a} + ${b} = ${a + b}.`, a, b)}
          </ReadAloud>
        </div>
      )}
      {scenario === "missingPart" && (
        <div>
          <ReadAloud as="p">{A(`${a} crayons. ${nIs(b)} blue. The rest are orange.`, b)}</ReadAloud>
          <SplitGroup total={a} partA={b} toneA="a" toneB="b" numbered={{ from: b, base: b, items: left, markStart: true }} />
          <ReadAloud as="p" className="feedback good">
            {A(`Start at ${b}. Count on to ${a}.`, b)} {seqTones(`${a} − ${b} = ${left}.`, [[b, "a"], [left, "b"]])}
          </ReadAloud>
        </div>
      )}
      {scenario === "compare" && (
        <div>
          <ReadAloud as="p">
            {W(`Zoe has ${a}.`, { Zoe: "a", [a]: "a" })} {W(`Ben has ${b}.`, { Ben: "b", [b]: "b" })}
          </ReadAloud>
          <CompareRows nameA="Zoe" countA={a} nameB="Ben" countB={b} ringExtras />
          <ReadAloud as="p" className="feedback good">
            <span data-look-here-key>{a === b ? "They have the same number." : W(`Line them up. ${a > b ? "Zoe" : "Ben"} has more.`, { Zoe: "a", Ben: "b" })}</span>
          </ReadAloud>
        </div>
      )}
      {/* The Check waits on a first visit until the carousel's first example has played ("Watch first", shared). */}
      {(introActive || showCheck) && <WordProblemsCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

// "compareDifference" keeps its id so earned star credit survives. Since D1 it
// asks "Who has more?" and never "how many more".
type Bucket = "addToResult" | "takeFromResult" | "putTogetherTotal" | "putTogetherAddend" | "compareDifference";
const BUCKETS: Bucket[] = ["addToResult", "takeFromResult", "putTogetherTotal", "putTogetherAddend", "compareDifference"];
const CHALLENGE_BUCKET = "challengeHowManyMore";

const KIDS = [
  { name: "Jen", he: "She" },
  { name: "Sam", he: "He" },
  { name: "Mia", he: "She" },
  { name: "Theo", he: "He" },
  { name: "Ana", he: "She" },
  { name: "Leo", he: "He" },
] as const;
const ITEMS = Object.keys(ITEM_WORDS) as ItemWord[];
// Things that really come in blue and orange, for the stories that name colors.
const COLOR_ITEMS: ItemWord[] = ["stickers", "crayons", "marbles", "balloons", "blocks"];
const pickOne = <T,>(arr: readonly T[]): T => arr[randInt(0, arr.length - 1)];

const addOrTakeStep = (isAdd: boolean, explain: string) =>
  choice(
    { prompt: "Add, or take away?", hint: isAdd ? "Do more come?" : "Do some go away?", showMe: isAdd ? "More come. So we add." : "Some go away. So we take away.", explain },
    isAdd ? "Add" : "Take away",
    [isAdd ? "Take away" : "Add"]
  );

const sentenceStep = (right: string, wrong: string, isAdd: boolean, missingPart = false) =>
  choice(
    {
      prompt: "Which number sentence matches?",
      hint: missingPart ? "Start with all of them. Take away the blue." : isAdd ? "Together is plus." : "Take away is minus.",
      showMe: missingPart ? "Start with all of them. Take away the blue. That is minus." : isAdd ? "Put them together. That is plus." : "Take some away. That is minus.",
      explain: right,
    },
    right,
    [wrong]
  );

function wordProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];
  const kid = pickOne(KIDS);
  const many = pickOne(ITEMS);
  const one = ITEM_WORDS[many];

  if (bucket === "addToResult") {
    const a = randInt(1, 8);
    const b = randInt(1, Math.min(9, 10 - a));
    const total = a + b;
    return {
      title: "Story problem",
      bucket,
      story: J(`${kid.name} has ${count(a, one, many)}. ${kid.he} gets ${b} more.`, a, b),
      visual: (_done, help) => joinPicture(a, b, 2, help, true, true),
      steps: [
        addOrTakeStep(true, "More came."),
        sentenceStep(`${a} + ${b} = ☐`, `${Math.max(a, b)} − ${Math.min(a, b)} = ☐`, true),
        {
          kind: "number",
          prompt: "How many now?",
          hint: J(`Start at ${a}. Count on.`, a, b),
          showMe: (
            <>
              Start at <Toned tone="a">{a}</Toned>. Count on: {countList(a + 1, total)}.
            </>
          ),
          // Counts on: only the new ones are counted aloud (MK2 anim review C3-05; like Unit 1).
          showMeHoldMs: holdFor(b),
          explain: J(`${a} + ${b} = ${total}.`, a, b),
          answer: total,
          tone: "a",
        },
      ],
      wrapUp: `${kid.name} has ${count(total, one, many)} now.`,
    };
  }

  if (bucket === "takeFromResult") {
    const total = randInt(2, 10);
    const b = randInt(1, total - 1);
    const a = total - b;
    return {
      title: "Story problem",
      bucket,
      story: T(`${kid.name} has ${total} ${many}. ${kid.he} gives ${b} away.`, total, b, a),
      visual: (done, help) => takePicture(total, b, 2, done, help),
      steps: [
        addOrTakeStep(false, "Some went away."),
        sentenceStep(`${total} − ${b} = ☐`, `${total} + ${plusTrap(total, b)} = ☐`, false),
        {
          kind: "number",
          prompt: "How many are left?",
          hint: T(`Show ${total} fingers. Put ${b} down.`, total, b, a),
          showMe: (
            <>
              {T(`${b} went away.`, total, b, a)} Count the dots left: {countList(1, a)}.
            </>
          ),
          showMeHoldMs: holdFor(a),
          explain: T(`${total} − ${b} = ${a}.`, total, b, a),
          answer: a,
          tone: "a",
        },
      ],
      wrapUp: A(`${kid.name} has ${count(a, one, many)} left.`, a),
    };
  }

  if (bucket === "putTogetherTotal") {
    const a = randInt(1, 8);
    const b = randInt(1, Math.min(9, 10 - a));
    const total = a + b;
    return {
      title: "Story problem",
      bucket,
      story: J(`${kid.name} has ${pickOne(COLOR_ITEMS)}. ${nIs(a)} blue. ${nIs(b)} orange.`, a, b),
      // Counts on from the blue (Mr. Lee 2026-12-02, anim2 C1-01; like "more come").
      visual: (_done, help) => joinPicture(a, b, 1, help, false, true),
      steps: [
        sentenceStep(`${a} + ${b} = ☐`, `${Math.max(a, b)} − ${Math.min(a, b)} = ☐`, true),
        {
          kind: "number",
          prompt: "How many in all?",
          hint: J(`Start at ${a}. Count on.`, a, b),
          showMe: (
            <>
              Start at <Toned tone="a">{a}</Toned>. Count on: {countList(a + 1, total)}.
            </>
          ),
          showMeHoldMs: holdFor(b),
          explain: J(`${a} + ${b} = ${total}.`, a, b),
          answer: total,
          tone: "a",
        },
      ],
      wrapUp: J(`${a} + ${b} = ${total}.`, a, b),
    };
  }

  if (bucket === "putTogetherAddend") {
    const total = randInt(3, 10);
    const a = randInt(1, total - 1);
    const b = total - a;
    return {
      title: "Story problem",
      bucket,
      story: A(`${total} ${pickOne(COLOR_ITEMS)}. ${a} ${a === 1 ? "is" : "are"} blue. The rest are orange.`, a),
      // The known part and a "?" box. A wrong pick acts it out: the blue dots
      // fade. Stuck on the count: the orange dots appear to count.
      visual: (done, help) => {
        if (afterTry(help, 0)) return <SplitGroup key="act" total={total} partA={a} toneA="a" toneB="b" showDivider={false} goneA />;
        const open = done >= 2 || afterTry(help, 1);
        return open ? (
          <SplitGroup
            key={help?.showMe ? "show" : "open"}
            total={total}
            partA={a}
            toneA="a"
            toneB="b"
            // The orange dots stay ringed while Show me counts on (anim2 C2-01), so the answer is the ringed part.
            ringB={done < 2}
            countAlong={help?.showMe && help.step === 1 ? { from: a, base: a, items: b, markStart: true } : undefined}
          />
        ) : (
          <SplitGroup total={total} partA={a} toneA="a" toneB="b" unknownB />
        );
      },
      steps: [
        sentenceStep(`${total} − ${a} = ☐`, `${total} + ${plusTrap(total, a)} = ☐`, false, true),
        {
          kind: "number",
          prompt: "How many are orange?",
          // Hint and Show me count the same way: on from the blue (anim2 C1-02), on your
          // fingers while the orange are hidden (C2-01).
          hint: A(`Start at ${a}. Count on to ${total} on your fingers.`, a),
          showMe: (
            <>
              Start at <Toned tone="a">{a}</Toned>. Count on: {countList(a + 1, total)}. <Toned tone="b">{b}</Toned> {b === 1 ? "is" : "are"} orange.
            </>
          ),
          // Typing the total or the blue gets its own line (anim2 C2-01).
          diagnose: (v: number) => (v === total ? `${total} is all of them. How many are orange?` : v === a ? `${nIs(a)} blue. How many are orange?` : null),
          showMeHoldMs: holdFor(b),
          explain: seqTones(`${total} − ${a} = ${b}.`, [[a, "a"], [b, "b"]]),
          answer: b,
          tone: "b",
        },
      ],
      wrapUp: J(`${a} blue and ${b} orange make ${total}.`, a, b),
    };
  }

  // compareDifference: "Who has more?" on lined-up rows. Never equal.
  const big = randInt(2, 10);
  const small = randInt(1, big - 1);
  const firstHasMore = Math.random() < 0.5;
  const countA = firstHasMore ? big : small;
  const countB = firstHasMore ? small : big;
  const other = pickOne(KIDS.filter((k) => k.name !== kid.name));
  const winner = firstHasMore ? kid.name : other.name;
  const loser = firstHasMore ? other.name : kid.name;
  const names: Record<string, WordTone> = { [kid.name]: "a", [other.name]: "b" };
  return {
    title: "Story problem",
    bucket,
    story: W(`${kid.name} and ${other.name} have ${many}.`, { [kid.name]: "a", [other.name]: "b" }),
    visual: (_done, help) => (
      <CompareRows
        key={help?.showMe ? `show-${help.step}` : "ask"}
        nameA={kid.name}
        countA={countA}
        nameB={other.name}
        countB={countB}
        countRow={help?.showMe && help.step === 0 ? "a" : help?.showMe && help.step === 1 ? "b" : undefined}
        ringRow={help?.showMe ? undefined : pointing(help, 0) ? "a" : pointing(help, 1) ? "b" : undefined}
        ringExtras={pointing(help, 2)}
      />
    ),
    steps: [
      { kind: "number", prompt: W(`How many does ${kid.name} have?`, { [kid.name]: "a" }), hint: W(`Count ${kid.name}'s dots.`, { [kid.name]: "a" }), showMe: `Count: ${countList(1, countA)}.`, showMeHoldMs: holdFor(countA), explain: W(`${kid.name} has ${countA}.`, { [kid.name]: "a", [countA]: "a" }), answer: countA, tone: "a" },
      { kind: "number", prompt: W(`How many does ${other.name} have?`, { [other.name]: "b" }), hint: W(`Count ${other.name}'s dots.`, { [other.name]: "b" }), showMe: `Count: ${countList(1, countB)}.`, showMeHoldMs: holdFor(countB), explain: W(`${other.name} has ${countB}.`, { [other.name]: "b", [countB]: "b" }), answer: countB, tone: "b" },
      colorNames(
        choice(
          { prompt: "Who has more?", hint: "Whose row is longer?", showMe: W(`Line them up. ${winner}'s row has extras.`, names), explain: W(`${winner} has more than ${loser}.`, names) },
          winner,
          [loser] // misconception: picking the name said first, or the shorter row
        ),
        kid.name
      ),
    ],
    wrapUp: W(`${winner} has more.`, names),
  };
}

// ============================================================================
// CHALLENGE (optional, user decision D1): "How many more?"
// Not in Mixed, requiredBuckets, the Unit Test or the Module Test, so it never
// counts toward stars. The story always asks about the child who has more.
// ============================================================================

function howManyMoreChallenge(): Problem {
  const kid = pickOne(KIDS);
  const other = pickOne(KIDS.filter((k) => k.name !== kid.name));
  const many = pickOne(ITEMS);
  const one = ITEM_WORDS[many];
  const big = randInt(2, 10);
  const small = randInt(1, big - 1);
  const firstHasMore = Math.random() < 0.5;
  const countA = firstHasMore ? big : small;
  const countB = firstHasMore ? small : big;
  const winner = firstHasMore ? kid.name : other.name;
  const loser = firstHasMore ? other.name : kid.name;
  const extras = big - small;
  const names: Record<string, WordTone> = { [kid.name]: "a", [other.name]: "b" };
  return {
    title: "Challenge",
    bucket: CHALLENGE_BUCKET,
    story: (
      <>
        {W(`${kid.name} has ${count(countA, one, many)}.`, { ...names, [countA]: "a" })} {W(`${other.name} has ${count(countB, one, many)}.`, { ...names, [countB]: "b" })}
      </>
    ),
    visual: (done, help) => <CompareRows key={help?.showMe ? `show-${help.step}` : "ask"} nameA={kid.name} countA={countA} nameB={other.name} countB={countB} ringExtras={done >= 2 || pointing(help, 0) || pointing(help, 1)} countExtras={!!help?.showMe && help.step === 1} />,
    steps: [
      colorNames(
        choice(
          { prompt: `Who has more ${many}?`, hint: "Whose row is longer?", showMe: W(`Line them up. ${winner}'s row has extras.`, names), explain: W(`${winner} has more.`, names) },
          winner,
          [loser]
        ),
        kid.name
      ),
      {
        kind: "number",
        prompt: W(`How many more does ${winner} have?`, names),
        hint: "Count the dots with rings.",
        showMe: `Count the extras: ${countList(1, extras)}.`,
        showMeHoldMs: holdFor(extras),
        explain: `${count(extras, "extra", "extras")}.`,
        answer: extras,
      },
    ],
    wrapUp: W(`${winner} has ${extras} more.`, names),
  };
}

export const wordProblemsWithin10: Unit = {
  id: "wordProblemsWithin10",
  title: "Story Problems to 10",
  goal: "Solve stories with numbers up to 10.",
  standard: "K.OA.2",
  // More come counts on, like Unit 1 (Mr. Lee 2026-12-01; MK2 anim review C3-02). No either/or
  // question as a rule (anim2 E2-08); one line each for add, take away, who has more (C2-05).
  keyIdea: (
    <p>
      Listen to the story. Look at the picture. To add, start at the blue dots. Count on. To take away, count the dots left. Who has more? Line them up. Look at the extras.
    </p>
  ),
  Explore,
  requiresIntro: true,
  problems: [
    { label: "Word Problems", make: wordProblem, buckets: BUCKETS, bucketNames: { addToResult: "More come", takeFromResult: "Some go", putTogetherTotal: "How many in all?", putTogetherAddend: "How many are hiding?", compareDifference: "Who has more?" } },
    // Optional: not in Mixed, and its bucket is not in requiredBuckets (no stars).
    { label: "Challenge: how many more?", make: howManyMoreChallenge, buckets: [CHALLENGE_BUCKET], optional: true },
  ],
  requiredBuckets: BUCKETS,
  test: wordProblemsWithin10Test,
};
