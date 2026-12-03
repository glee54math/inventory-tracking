import { useState } from "react";
import { BarsStage, LengthBars, LineUpPlayer, StringPlayer, type BarSpec, type LengthItem } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { LengthBars as BlockRods, type LengthBarSpec } from "../../../shared/anim/LengthBars";
import { RodsPlayer } from "../../../shared/anim/MeasurePlayers";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Toned } from "../../../shared/components/colorWords";
import { randInt, shuffle } from "../../../shared/lib/math";
import { choice, pointing, type Problem } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { comparingOrderingLengthTest } from "./ComparingOrderingLengthTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";

// Concrete, named real-world objects (never a bare "Object A/B/C") — matches
// this lab's audience framing (first grader, first exposure, every unit
// leans on concrete/manipulable things). Picked 3 at a time, without
// replacement, per generated problem.
const OBJECTS = [
  { name: "Pencil", glyph: "✏️" },
  { name: "Crayon", glyph: "🖍️" },
  { name: "Marker", glyph: "🖊️" },
  { name: "Ribbon", glyph: "🎀" },
  { name: "Carrot", glyph: "🥕" },
  { name: "Toothbrush", glyph: "🪥" },
  { name: "Key", glyph: "🔑" },
  { name: "Feather", glyph: "🪶" },
] as const;

function pickThreeObjects() {
  return shuffle(OBJECTS).slice(0, 3);
}

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================

// Rebuilt 2026-12-02 (Step 8, built while Mr. Lee was away): K–1 design, one
// question at a time, 2 of 5 typed (number pad). Help ladder: hint → "Look
// here" on the 2nd miss → show it on the 3rd; two-button picks have a twin.
// Round 1 (2026-12-02, decided while Mr. Lee was away): Explore uses things the
// Check never uses (spoon / paintbrush / scarf, bat / flashlight: C1-01); the
// Q2 twin keeps the "sticks out" trap (C1-02); the typed questions find a
// number on block rods ("how many blocks longer?", C1-03); Q4's ends line up so
// the string is needed (C1-04); choices are said in the prompt (E1-01).

const LOOK = {
  order: { target: "u1-order", label: "Explore: shortest to longest", say: "Look here. Line them up. Then look at the ends." },
  lineup: { target: "u1-lineup", label: "Explore: line up the starts", say: "Look here. Line up the starts first." },
  string: { target: "u1-string", label: "Explore: use a string", say: "Look here. Use the string to compare." },
  longer: { target: "u1-longer", label: "Explore: how many longer", say: "Look here. Line up the starts. Count the extras." },
};

const bar = (id: string, name: string, glyph: string | undefined, len: number, start: number, tone: "a" | "b" | "c", ring = false): BarSpec => ({ id, name, glyph, len, start, tone, ring });

/** A Check picture; `align` slides every start to the line (the show-it), `ring` rings one bar. */
const stage = (bars: BarSpec[], opts: { align?: boolean; ring?: string } = {}) => (
  <BarsStage maxUnits={12} bars={bars.map((b) => ({ ...b, start: opts.align ? 0 : b.start, ring: b.id === opts.ring }))} />
);

const Q1 = [bar("feather", "Feather", "🪶", 5, 0, "a"), bar("toothbrush", "Toothbrush", "🪥", 8, 0, "b"), bar("key", "Key", "🔑", 3, 0, "c")];
const Q2 = [bar("marker", "Marker", "🖊️", 8, 0, "a"), bar("feather", "Feather", "🪶", 4, 6, "b")];
// The twin still has the trap: the shorter crayon starts late and sticks out (round 1 C1-02).
const Q2T = [bar("crayon", "Crayon", "🖍️", 5, 6, "a"), bar("ribbon", "Ribbon", "🎀", 9, 0, "b")];

/** Two block rods (shared, as in MK3): a number found by lining up and counting the extras. */
const rods = (a: number, offA: number, b: number, offB: number, opts: { align?: boolean; extras?: boolean } = {}) => {
  const from = Math.min(a, b);
  const bars: LengthBarSpec[] = [
    { blocks: a, tone: "a", label: "Rod A", startOffset: offA, extraFrom: opts.extras && a > b ? from : undefined },
    { blocks: b, tone: "b", label: "Rod B", startOffset: offB, extraFrom: opts.extras && b > a ? from : undefined },
  ];
  return (
    <div style={{ maxWidth: 380 }}>
      <BlockRods bars={bars} max={Math.max(a, b)} alignStarts={opts.align} />
    </div>
  );
};
const rodA = <Toned tone="a">Rod A</Toned>;
const rodB = <Toned tone="b">Rod B</Toned>;

const nameOpt = (b: BarSpec) => ({ id: b.id, label: <Toned tone={b.tone}>{b.name}</Toned> });

/** Two separate pictures for "compare with a string": first + string, then string + second. */
/** `shift`: the second picture starts this many units right, so its thing ends where the first one ends (round 1 C1-04: you can't tell by looking). */
const viaString = (first: BarSpec, second: BarSpec, str: BarSpec, shift = 0) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    <BarsStage maxUnits={12} bars={[{ ...first, start: 0 }, { ...str, start: 0 }]} />
    <BarsStage maxUnits={12} bars={[{ ...str, start: shift }, { ...second, start: shift }]} />
  </div>
);
const STR = bar("string", "String", "🧵", 6, 0, "c");
const STR4 = bar("string", "String", "🧵", 8, 0, "c");
const STR4T = bar("string", "String", "🧵", 7, 0, "c");

function LengthCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <PickCheck
            n={1}
            prompt="Which one is longest? Feather, toothbrush or key?"
            picture={stage(Q1)}
            showPicture={stage(Q1, { ring: "toothbrush" })}
            options={Q1.map(nameOpt)}
            answer="toothbrush"
            why={{ feather: "Not yet. Look at where each one ends.", key: "The key is the shortest." }}
            showText="They all start at the line. The toothbrush goes the furthest. It is longest."
            praise="Yes! The toothbrush is longest."
            look={LOOK.order}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="They start in different places. Which is longer, the marker or the feather?"
            picture={stage(Q2)}
            showPicture={stage(Q2, { align: true, ring: "marker" })}
            options={Q2.map(nameOpt)}
            answer="marker"
            why={{ feather: "Not yet. Line up the starts first." }}
            showText="Watch: line up the starts. The marker is longer."
            praise="Yes! The marker is longer."
            look={LOOK.lineup}
            twin={{
              prompt: "Try these. Which is longer, the crayon or the ribbon?",
              picture: stage(Q2T),
              showPicture: stage(Q2T, { align: true, ring: "ribbon" }),
              options: Q2T.map(nameOpt),
              answer: "ribbon",
              why: { crayon: "It sticks out, but it starts late. Line up the starts first." },
              showText: "Watch: line up the starts. The ribbon is longer.",
              praise: "Yes! The ribbon is longer.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={
              <>
                {rodA} and {rodB} start in different places. How many blocks longer is {rodA}?
              </>
            }
            answer={3}
            tone="a"
            // Glance at the ends: 1 apart. Lined up: 3 extras (round 1 C1-03). After a miss the rods slide together (C1-05).
            picture={(m) => rods(7, 0, 4, 2, { align: m !== "ask", extras: m === "show" || m === "done" })}
            // Round 2 E2-30 / E2-33: after a miss the rods have already lined up, so the help says "Look".
            nudge="Look. Now the starts line up. Count only the extra blocks."
            why={{ 1: "The starts did not line up. Look now. Count the extras.", 7: "That is all of Rod A. Count only the extra blocks.", 4: "That is Rod B. Count only the extra blocks." }}
            showText="Line up the starts. The extras: 1, 2, 3. Rod A is 3 blocks longer."
            praise="Yes! Rod A is 3 blocks longer."
            look={LOOK.longer}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt={
              <>
                The ribbon is longer than the <Toned tone="c">string</Toned>. The <Toned tone="c">string</Toned> is longer than the key. Which is longer, the ribbon or the key?
              </>
            }
            picture={viaString(bar("ribbon", "Ribbon", "🎀", 9, 0, "a"), bar("key", "Key", "🔑", 7, 0, "b"), STR4, 2)}
            showPicture={viaString(bar("ribbon", "Ribbon", "🎀", 9, 0, "a", true), bar("key", "Key", "🔑", 7, 0, "b"), STR4, 2)}
            options={[
              { id: "ribbon", label: <Toned tone="a">Ribbon</Toned> },
              { id: "key", label: <Toned tone="b">Key</Toned> },
            ]}
            answer="ribbon"
            why={{ key: "Not yet. Compare each one to the string." }}
            showText="The ribbon is longer than the string. The string is longer than the key. So the ribbon is longer."
            praise="Yes! The ribbon is longer than the key."
            look={LOOK.string}
            twin={{
              prompt: (
                <>
                  The pencil is longer than the <Toned tone="c">string</Toned>. The <Toned tone="c">string</Toned> is longer than the crayon. Which is shorter, the pencil or the crayon?
                </>
              ),
              picture: viaString(bar("pencil", "Pencil", "✏️", 8, 0, "a"), bar("crayon", "Crayon", "🖍️", 6, 0, "b"), STR4T, 2),
              showPicture: viaString(bar("pencil", "Pencil", "✏️", 8, 0, "a"), bar("crayon", "Crayon", "🖍️", 6, 0, "b", true), STR4T, 2),
              options: [
                { id: "pencil", label: <Toned tone="a">Pencil</Toned> },
                { id: "crayon", label: <Toned tone="b">Crayon</Toned> },
              ],
              answer: "crayon",
              why: { pencil: "The pencil is longer than the string. Look for the shorter one." },
              showText: "The pencil is longer than the string. The string is longer than the crayon. So the crayon is shorter.",
              praise: "Yes! The crayon is shorter.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={5}
            prompt={
              <>
                Their ends line up. How many blocks longer is {rodB}?
              </>
            }
            answer={4}
            tone="b"
            // Glance at the ends: the same. Lined up: 4 extras (round 1 C1-03).
            picture={(m) => rods(5, 4, 9, 0, { align: m !== "ask", extras: m === "show" || m === "done" })}
            nudge="Look. Now the starts line up. Count only the extra blocks."
            why={{ 0: "The ends line up, but the starts do not. Look now. Count the extras.", 9: "That is all of Rod B. Count only the extras.", 5: "That is Rod A. Count only the extras." }}
            showText="Line up the starts. The extras: 1, 2, 3, 4. Rod B is 4 blocks longer."
            praise="Yes! Rod B is 4 blocks longer."
            look={LOOK.longer}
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

function randomTrio(): { id: string; label: string; length: number }[] {
  const objs = pickThreeObjects();
  const lengths = shuffle([randInt(3, 5), randInt(6, 8), randInt(9, 11)]);
  return objs.map((o, i) => ({ id: o.name, label: `${o.glyph} ${o.name}`, length: lengths[i] }));
}

/**
 * The moving pictures (2026-12-02, built while Mr. Lee was away; side by side):
 * the "looks longest" trap (the crayon starts late and sticks out; line up the
 * starts, then put them in order), and comparing with a string (carrot >
 * string, string > marker, so carrot > marker). Not the CFU's things.
 */
const TRAP = [bar("spoon", "Spoon", "🥄", 4, 7, "a"), bar("paintbrush", "Brush", "🖌️", 7, 1, "b"), bar("scarf", "Scarf", "🧣", 10, 0, "c")];

function WatchLength() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Line them up · Use a string"
      examples={[
        {
          id: "lineup",
          label: "Line them up",
          spot: LOOK.lineup.target,
          lookFrom: 1,
          moreSpots: [{ spot: LOOK.order.target, lookFrom: 2 }],
          say: "Line up the starts. Then put them in order: shortest to longest.",
          render: (p) => <LineUpPlayer bars={TRAP} {...p} />,
        },
        {
          id: "string",
          label: "Use a string",
          spot: LOOK.string.target,
          lookFrom: 1,
          say: "Use a string. Compare each thing to the string.",
          render: (p) => <StringPlayer a={bar("bat", "Bat", "🏏", 9, 0, "a")} b={bar("flashlight", "Flashlight", "🔦", 4, 5, "b")} string={STR} {...p} />,
        },
        // A 3rd idea, so a tab (round 1, decided while Mr. Lee was away): how many longer, on MK3's
        // block rods (7 and 5: 2 extras; the Check's answers are 3 and 4).
        {
          id: "longer",
          label: "How many longer",
          spot: LOOK.longer.target,
          lookFrom: 1,
          say: "Line up the starts. Count the extras. Rod A is 2 blocks longer.",
          render: (p) => <RodsPlayer a={7} b={5} offB={3} {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [trio, setTrio] = useState(randomTrio);
  const [order, setOrder] = useState<string[]>(() => trio.map((t) => t.id));
  const [checked, setChecked] = useState(false);

  const newTrio = () => {
    const t = randomTrio();
    setTrio(t);
    setOrder(t.map((x) => x.id));
    setChecked(false);
  };

  const byId = (id: string) => trio.find((t) => t.id === id)!;
  const sortedIds = [...trio].sort((a, b) => a.length - b.length).map((t) => t.id);
  const isCorrectOrder = order.every((id, i) => id === sortedIds[i]);

  const items: LengthItem[] = order.map((id, i) => ({
    id,
    label: byId(id).label,
    length: byId(id).length,
    start: 0,
    tone: (["a", "b", "c"] as const)[i],
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchLength />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <button className="btn ghost" onClick={newTrio}>
          New things
        </button>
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

      <ReadAloud as="p" className="muted small">Drag the rows. Put the shortest on top. Put the longest on the bottom.</ReadAloud>
      <LengthBars items={items} draggableReorder onReorder={setOrder} />
      <div className="control-row" data-readaloud-part>
        <button className="btn primary" onClick={() => setChecked(true)}>
          Check my order
        </button>
      </div>
      {checked && (
        <ReadAloud as="p" className={`feedback ${isCorrectOrder ? "good" : "bad"}`} role="alert">
          {isCorrectOrder ? "Yes! Shortest to longest. They all start at the same line." : "Not yet. Put the shortest on top."}
        </ReadAloud>
      )}
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <LengthCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PROBLEM TYPES
// ============================================================================

type Bucket = "alignedOrder3" | "misalignedOrder3" | "indirectTransitive" | "indirectCounterToGlance";
const BUCKETS: Bucket[] = ["alignedOrder3", "misalignedOrder3", "indirectTransitive", "indirectCounterToGlance"];

// Practice text (round 1, 2026-12-02, decided while Mr. Lee was away): grade-1
// English, the thing names colored like their bars, no "why" questions, and a
// typed step ("how many blocks longer?") so a clean solve can't be guessed
// (C1-19). Tests stay plain.
const TONE3 = ["a", "b", "c"] as const;
const named = (label: string, tone: "a" | "b" | "c") => <Toned tone={tone}>{label}</Toned>;

function alignedOrderProblem(): Problem {
  const trio = randomTrio();
  const sorted = [...trio].sort((a, b) => a.length - b.length);
  const items: LengthItem[] = trio.map((t, i) => ({ id: t.id, label: t.label, length: t.length, start: 0, tone: TONE3[i] }));
  const names = trio.map((t) => t.label);

  return {
    title: "Put three in order",
    bucket: "alignedOrder3",
    story: "They all start at the same line.",
    visual: () => <LengthBars items={items} />,
    steps: [
      choice({ prompt: "Which one is shortest?", hint: "Look at where each one ends.", showMe: "They start at the same line. Look at the ends. The one that ends first is shortest.", explain: `The ${sorted[0].id.toLowerCase()} is shortest.` }, sorted[0].label, names.filter((n) => n !== sorted[0].label)),
      choice({ prompt: "Which one is longest?", hint: "Look for the one that goes the furthest.", showMe: "Look at the ends. The one that goes furthest is longest.", explain: `The ${sorted[2].id.toLowerCase()} is longest.` }, sorted[2].label, names.filter((n) => n !== sorted[2].label)),
    ],
    wrapUp: `Shortest to longest: ${sorted.map((s) => s.id.toLowerCase()).join(", ")}.`,
  };
}

function misalignedOrderProblem(): Problem {
  const objs = pickThreeObjects();
  const shortLen = randInt(3, 4);
  const midLen = randInt(5, 6);
  const longLen = randInt(7, 9);
  // The trap: the SHORT one starts late, so its end sticks out past the long
  // one's end, though it is shorter. Drawn as block rods (shared, as in MK3), so
  // "how many blocks longer?" can be counted after the starts line up.
  const shortStart = longLen + randInt(1, 2) - shortLen;
  const midStart = randInt(0, 2);
  const [longObj, midObj, shortObj] = objs;
  const rows = shuffle([
    { obj: longObj, blocks: longLen, start: 0 },
    { obj: midObj, blocks: midLen, start: midStart },
    { obj: shortObj, blocks: shortLen, start: shortStart },
  ]);
  const toneOf = (name: string) => TONE3[rows.findIndex((r) => r.obj.name === name)];
  const barsFor = (extras: boolean): LengthBarSpec[] =>
    rows.map((r, i) => ({ blocks: r.blocks, tone: TONE3[i], label: `${r.obj.glyph} ${r.obj.name}`, startOffset: r.start, extraFrom: extras && r.obj === longObj ? shortLen : undefined }));
  const longLabel = `${longObj.glyph} ${longObj.name}`;
  const shortLabel = `${shortObj.glyph} ${shortObj.name}`;
  const midLabel = `${midObj.glyph} ${midObj.name}`;
  const names = [longLabel, midLabel, shortLabel];
  const diff = longLen - shortLen;

  return {
    title: "Put three in order: different starts",
    bucket: "misalignedOrder3",
    story: "They start in different places. Look at where each one starts.",
    // Round 2 C2-03: after a wrong try (or a hint / Show me) the rods line up;
    // on step 3's Show me the long rod's extras are ringed and counted.
    visual: (done, help) => (
      <BlockRods
        bars={barsFor(done >= 3 || (!!help?.showMe && help.step === 2))}
        max={longLen}
        alignStarts={done >= 2 || pointing(help, 0) || pointing(help, 1) || pointing(help, 2)}
      />
    ),
    steps: [
      choice({ prompt: "Which one is shortest?", hint: "One sticks out, but it starts late. Count its blocks.", showMe: "Line up the starts. Now look at the ends.", explain: `The ${shortObj.name.toLowerCase()} is shortest. It starts late.` }, shortLabel, names.filter((n) => n !== shortLabel)),
      choice({ prompt: "Which one is longest?", hint: "Do not just look at the ends. Count the blocks.", showMe: "Line up the starts. Now look at the ends.", explain: `The ${longObj.name.toLowerCase()} is longest.` }, longLabel, names.filter((n) => n !== longLabel)),
      {
        kind: "number",
        prompt: (
          <>
            How many blocks longer is the {named(longObj.name.toLowerCase(), toneOf(longObj.name))} than the {named(shortObj.name.toLowerCase(), toneOf(shortObj.name))}?
          </>
        ),
        hint: "Look. Now the starts line up. Count only the extra blocks.",
        showMe: `Count the extras: ${Array.from({ length: diff }, (_, k) => k + 1).join(", ")}.`,
        explain: `${longLen} blocks and ${shortLen} blocks. ${diff} extra blocks.`,
        answer: diff,
      },
    ],
    wrapUp: `The ${longObj.name.toLowerCase()} is ${diff} blocks longer than the ${shortObj.name.toLowerCase()}.`,
  };
}

/** Shared builder for both indirect-comparison buckets — only `sameScale`
 *  differs between them (see its doc comment below). */
function indirectProblem(sameScale: boolean, bucket: Bucket): Problem {
  const objs = pickThreeObjects();
  const [a, c, b] = objs; // a > c > b, strictly decreasing
  const aLen = randInt(9, 12);
  const cLen = randInt(5, 8);
  const bLen = randInt(2, 4);
  const aLabel = `${a.glyph} ${a.name}`;
  const cLabel = `${c.glyph} ${c.name}`;
  const bLabel = `${b.glyph} ${b.name}`;

  // Row 1 (A vs C) and Row 2 (C vs B) are two SEPARATE LengthBars calls.
  // sameScale=true (indirectTransitive): both rows share one unitPx.
  // sameScale=false (indirectCounterToGlance): each row is scaled to its OWN
  // taller object, so C's bar looks a different size in each picture — the
  // student must use the two facts, not the picture sizes.
  const row1Max = Math.max(aLen, cLen);
  const row2Max = Math.max(cLen, bLen);
  const targetPx = 190;
  const row1UnitPx = sameScale ? 20 : targetPx / row1Max;
  const row2UnitPx = sameScale ? 20 : targetPx / row2Max;

  const row1: LengthItem[] = [
    { id: a.name, label: aLabel, length: aLen, tone: "a" },
    { id: c.name, label: cLabel, length: cLen, tone: "c" },
  ];
  const row2: LengthItem[] = [
    { id: c.name, label: cLabel, length: cLen, tone: "c" },
    { id: b.name, label: bLabel, length: bLen, tone: "b" },
  ];
  const A = named(a.name.toLowerCase(), "a");
  const B = named(b.name.toLowerCase(), "b");
  const C = named(c.name.toLowerCase(), "c");
  // Round 3 C3-06 (2026-12-02): half the time ask about the short one
  // ("Is the B longer or shorter than the A?" → shorter), so "longer" is not
  // always the answer. The story and pictures stay the same.
  const askShort = randInt(0, 1) === 1;
  const [p, q] = askShort ? [b, a] : [a, b];
  const P = askShort ? B : A;
  const Q = askShort ? A : B;
  const pn = p.name.toLowerCase();
  const qn = q.name.toLowerCase();
  const word = askShort ? "shorter" : "longer";

  return {
    title: "Compare with a third thing",
    bucket,
    story: (
      <>
        The {A} is longer than the {C}. The {C} is longer than the {B}.
      </>
    ),
    visual: () => (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <LengthBars items={row1} unitPx={row1UnitPx} />
        <LengthBars items={row2} unitPx={row2UnitPx} />
      </div>
    ),
    steps: [
      choice(
        {
          prompt: (
            <>
              Is the {P} longer or shorter than the {Q}?
            </>
          ),
          hint: (
            <>
              Use the {C}. The {A} is longer than the {C}. The {C} is longer than the {B}.
            </>
          ),
          explain: `The ${pn} is ${word} than the ${qn}.`,
        },
        `The ${pn} is ${word}`,
        [`The ${pn} is ${askShort ? "longer" : "shorter"}`, "We can't tell"]
      ),
    ],
    wrapUp: `The ${a.name.toLowerCase()} is longer than the ${c.name.toLowerCase()}. The ${c.name.toLowerCase()} is longer than the ${b.name.toLowerCase()}. So the ${pn} is ${word} than the ${qn}.`,
  };
}

function indirectTransitiveProblem(): Problem {
  return indirectProblem(true, "indirectTransitive");
}
function indirectCounterToGlanceProblem(): Problem {
  return indirectProblem(false, "indirectCounterToGlance");
}

function lengthProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];
  if (bucket === "alignedOrder3") return alignedOrderProblem();
  if (bucket === "misalignedOrder3") return misalignedOrderProblem();
  if (bucket === "indirectTransitive") return indirectTransitiveProblem();
  return indirectCounterToGlanceProblem();
}

export const comparingOrderingLength: Unit = {
  id: "comparingOrderingLength",
  title: "Compare Lengths",
  goal: "Put three things in order by length. Compare two things with a third thing.",
  standard: "1.MD.1",
  keyIdea: (
    <>
      <p>Line up the starts. Then look at the ends.</p>
      <p>
        Two things far apart? Use a <Toned tone="c">string</Toned>. Compare each one to the <Toned tone="c">string</Toned>.
      </p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // Reasoned through visually each time — not a memorized fact.
  problems: [{ label: "Compare & Order", make: lengthProblem, buckets: BUCKETS }],
  requiredBuckets: BUCKETS,
  test: comparingOrderingLengthTest,
};
