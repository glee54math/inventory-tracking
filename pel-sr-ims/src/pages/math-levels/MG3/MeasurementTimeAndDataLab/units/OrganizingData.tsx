import { useMemo, useState } from "react";
import { DataChart, GraphSortPlayer, MixedScatter, MorePlayer, PictureGraph, type GraphRow, type MixedItem } from "../diagrams";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Toned } from "../../../shared/components/colorWords";
import { randInt, shuffle } from "../../../shared/lib/math";
import { choice, pointing, type Problem } from "../../../shared/engine/types";
import { binCountAlongMs, useCountAlong } from "../../../shared/anim/SortedBins";
import { Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { organizingDataTest } from "./OrganizingDataTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";

interface Theme {
  cats: { label: string; glyph: string }[];
}

const THEMES: Theme[] = [
  { cats: [{ label: "Apples", glyph: "🍎" }, { label: "Bananas", glyph: "🍌" }, { label: "Grapes", glyph: "🍇" }] },
  { cats: [{ label: "Cats", glyph: "🐱" }, { label: "Dogs", glyph: "🐶" }, { label: "Birds", glyph: "🐦" }] },
  { cats: [{ label: "Circles", glyph: "🔵" }, { label: "Squares", glyph: "🟧" }, { label: "Hearts", glyph: "❤️" }] },
];

const randomTheme = () => THEMES[randInt(0, THEMES.length - 1)];
// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================

// Rebuilt 2026-12-02 (Step 8, built while Mr. Lee was away): K–1 design, one
// question at a time, 3 of 4 typed (number pad). Help ladder: hint → "Look
// here" on the 2nd miss → show it on the 3rd. One fixed chart (apples 6,
// bananas 3, grapes 2); its answers (3, 4, 1, 11, grapes) are not Explore's
// (cats 6, dogs 1, birds 2: 5 more, 9 in all; round 2 E1-24, shorter sort).

const LOOK = {
  rows: { target: "u4-rows", label: "Explore: count each row", say: "Look here. Count each row." },
  more: { target: "u4-more", label: "Explore: how many more", say: "Look here. Match them up. Count the extras." },
  all: { target: "u4-all", label: "Explore: in all", say: "Look here. Count the first row. Then count on." },
};

const FRUIT: GraphRow[] = [
  { label: "Apples", glyph: "🍎", count: 6, tone: "a" },
  { label: "Bananas", glyph: "🍌", count: 3, tone: "b" },
  { label: "Grapes", glyph: "🍇", count: 2, tone: "c" },
];
const fruit = (k: number) => <Toned tone={FRUIT[k].tone}>{FRUIT[k].label.toLowerCase()}</Toned>;

function DataCheckForUnderstanding({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={<>How many {fruit(1)}?</>}
            answer={3}
            tone="b"
            picture={(m) => <PictureGraph rows={FRUIT} numbered={m === "show" || m === "done" ? [0, 3, 0] : undefined} />}
            nudge="Find the bananas row. Count its pictures."
            why={{ 6: "That is the apples row.", 2: "That is the grapes row." }}
            showText="Count the bananas: 1, 2, 3. There are 3."
            praise="Yes! 3 bananas."
            look={LOOK.rows}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={2}
            prompt={<>How many more {fruit(0)} than {fruit(2)}?</>}
            answer={4}
            tone="c"
            picture={(m) => <PictureGraph rows={FRUIT} ring={m === "ask" ? undefined : { row: 0, from: 2, to: 6 }} />}
            nudge="Match them up. Count only the extra apples."
            why={{ 6: "That is all the apples. Count only the extras.", 2: "That is the grapes. Count the extra apples.", 8: "Don't add. Count the extras." }}
            showText="2 apples match the 2 grapes. The extras: 1, 2, 3, 4. 4 more apples."
            praise="Yes! 4 more apples than grapes."
            look={LOOK.more}
            // "Fewer" (round 1 C1-16). Round 2 C2-08: it asks about a different pair
            // (grapes and bananas), so its answer (1) is not the 4 just praised.
            then={[
              {
                prompt: <>How many fewer {fruit(2)} than {fruit(1)}?</>,
                answer: 1,
                tone: "c",
                picture: (m) => <PictureGraph rows={FRUIT} ring={m === "ask" ? undefined : { row: 1, from: 2, to: 3, numbered: m === "show" || m === "done" ? 1 : 0 }} />,
                nudge: "Match up the grapes and the bananas. Count the extras.",
                why: { 2: "That is all the grapes. Count the extra bananas.", 3: "That is all the bananas. Count only the extras.", 4: "That was apples and grapes. Look at grapes and bananas." },
                showText: "2 bananas match the 2 grapes. 1 banana is extra. 1 fewer grape.",
                praise: "Yes! 1 fewer grape than bananas.",
                look: LOOK.more,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="How many in all?"
            answer={11}
            tone="c"
            // The labels count on across the rows, like the voice (round 1 C1-14): 1–6, then 7, 8, 9, then 10, 11.
            picture={(m) => <PictureGraph rows={FRUIT} numbered={m === "show" || m === "done" ? [6, 3, 2] : undefined} numberFrom={[0, 6, 9]} />}
            nudge="Count every row. Start at 6. Count on."
            why={{ 6: "That is just the apples. Count every row.", 9: "Count the grapes too.", 8: "Count the bananas too." }}
            showText="6 apples. Count on: 7, 8, 9. Then 10, 11. 11 in all."
            praise="Yes! 11 in all."
            look={LOOK.all}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Which row has the fewest?"
            picture={<PictureGraph rows={FRUIT} />}
            showPicture={<PictureGraph rows={FRUIT} numbered={[6, 3, 2]} />}
            options={FRUIT.map((r) => ({ id: r.label, label: <Toned tone={r.tone}>{r.label}</Toned> }))}
            answer="Grapes"
            why={{ Apples: "The apples row has the most.", Bananas: "Not yet. Count each row. Find the smallest number." }}
            showText="Apples 6. Bananas 3. Grapes 2. The grapes row has the fewest."
            praise="Yes! The grapes row has the fewest."
            look={LOOK.rows}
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
 * "Watch me sort" (pets go into a picture graph one at a time, then each row
 * is counted: cats 7, dogs 2, birds 5), and "how many more" on the same graph
 * (the extras are counted: 5 more cats than dogs; then 14 in all). Not the
 * CFU's chart.
 */
// Round 2 (E1-24, decided while Mr. Lee was away): 9 pets, not 14, so the pair
// talks for about half as long. Its answers (5 more, 5 fewer, 9 in all) are not
// the Check's answers (3, 4, 1, 11); row sizes are givens, not answers.
const PETS: GraphRow[] = [
  { label: "Cats", glyph: "🐱", count: 6, tone: "a" },
  { label: "Dogs", glyph: "🐶", count: 1, tone: "b" },
  { label: "Birds", glyph: "🐦", count: 2, tone: "c" },
];
const PET_ORDER = [0, 2, 0, 1, 0, 0, 2, 0, 0];
const SORT_COUNT_FROM = 1 + PET_ORDER.length;

function WatchData() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      examples={[
        { id: "sort", label: "Sort", spot: LOOK.rows.target, lookFrom: SORT_COUNT_FROM, say: "Put each one in its row. Count each row.", render: (p) => <GraphSortPlayer rows={PETS} order={PET_ORDER} {...p} /> },
        {
          id: "more",
          label: "How many more",
          spot: LOOK.more.target,
          lookFrom: 1,
          // "6 cats." starts the count-on: question, match up, the extras, more, fewer (round 1 C1-14 / C1-16).
          moreSpots: [{ spot: LOOK.all.target, lookFrom: 2 + (PETS[0].count - PETS[1].count) + 2 }],
          say: "Match up two rows. Count the extras. Then count them all.",
          render: (p) => <MorePlayer rows={PETS} more={0} less={1} allWord="pets" {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [theme, setTheme] = useState<Theme>(THEMES[2]);
  // Not the Check's answers (3, 4, 11) and not "fewest last" (round 1 C1-17).
  const [counts, setCounts] = useState<number[]>([5, 1, 6]);
  const [sorted, setSorted] = useState<number[]>([]);
  const [showChart, setShowChart] = useState(false);

  const newRound = () => {
    const t = THEMES[randInt(0, THEMES.length - 1)];
    const c = [randInt(1, 6), randInt(1, 6), randInt(1, 6)];
    setTheme(t);
    setCounts(c);
    setSorted([]);
    setShowChart(false);
  };

  // Round 1 C1-05 (2026-12-03): shuffled once per theme + counts (not on every
  // render), so a tap doesn't scramble the pictures; the graph screen's steppers
  // change `counts`, which makes a new list for "Back to sorting".
  const rawItems: MixedItem[] = useMemo(
    () => shuffle(theme.cats.flatMap((c, ci) => Array.from({ length: counts[ci] }, () => ({ glyph: c.glyph, tone: (["a", "b", "c"] as const)[ci] })))),
    [theme, counts]
  );
  const total = counts.reduce((s, n) => s + n, 0);
  const tones = ["a", "b", "c"] as const;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchData />
      <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
        Now you try.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <button className="btn ghost" onClick={newRound}>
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

      {!showChart ? (
        <>
          <ReadAloud as="p" className="muted small">Tap each one to sort it.</ReadAloud>
          <MixedScatter items={rawItems} seed={counts[0] * 97 + counts[1] * 13 + counts[2]} sortedIndices={sorted} onToggle={(i) => setSorted((s) => (s.includes(i) ? s : [...s, i]))} />
          <div className="control-row" data-readaloud-part>
            {theme.cats.map((c, ci) => {
              const sortedCount = sorted.filter((i) => rawItems[i].glyph === c.glyph).length;
              return (
                <span key={c.label} className="data-tally">
                  {c.glyph} <Toned tone={tones[ci]}>{c.label}</Toned>: {sortedCount}
                </span>
              );
            })}
          </div>
          {sorted.length === rawItems.length && (
            <button className="btn primary" style={{ width: "fit-content" }} onClick={() => setShowChart(true)}>
              Show the picture graph
            </button>
          )}
        </>
      ) : (
        <>
          <ReadAloud as="p" className="muted small">One row for each group. One picture for each thing.</ReadAloud>
          <DataChart categories={theme.cats.map((c, i) => ({ label: c.label, glyph: c.glyph, count: counts[i], tone: tones[i] }))} />
          <div className="control-row" data-readaloud-part>
            {theme.cats.map((c, i) => (
              <Stepper key={c.label} label={c.label} value={counts[i]} min={0} max={9} onChange={(v) => {
                  setCounts((arr) => arr.map((x, j) => (j === i ? v : x)));
                  setSorted([]);
                }} tone={tones[i]} />
            ))}
          </div>
          <ReadAloud as="p" className="feedback good">
            {theme.cats.map((c, i) => (
              <span key={c.label}>
                <Toned tone={tones[i]}>{c.label}</Toned> {counts[i]}.{" "}
              </span>
            ))}
            <Toned tone="c">{total} in all.</Toned>
          </ReadAloud>
          <button className="btn ghost" style={{ width: "fit-content" }} onClick={() => setShowChart(false)}>
            Back to sorting
          </button>
        </>
      )}
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <DataCheckForUnderstanding onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PROBLEM TYPES
// ============================================================================

type Bucket = "sortRaw" | "read2CatHowMany" | "read3CatHowManyMore" | "read3CatTotal";
const BUCKETS: Bucket[] = ["sortRaw", "read2CatHowMany", "read3CatHowManyMore", "read3CatTotal"];

// Practice words are colored like their rows (round 1, decided while Mr. Lee was away; Tests stay plain).
const TONES = ["a", "b", "c"] as const;
const word = (label: string, tone: "a" | "b" | "c") => <Toned tone={tone}>{label.toLowerCase()}</Toned>;

/** Show me numbers the kind being counted one a second (round 1 C1-10). */
function CountScatter({ items, seed, grey, mine, counting, numbered }: { items: MixedItem[]; seed: number; grey?: number[]; mine: number[]; counting: boolean; numbered: boolean }) {
  const shown = useCountAlong(counting, mine.length);
  return <MixedScatter items={items} seed={seed} sortedIndices={grey} numberIndices={counting ? mine.slice(0, shown) : numbered ? mine : undefined} />;
}
/** A picture graph whose `countRow` is numbered one a second (Show me, round 1 C1-10). */
function CountGraph({ rows, numbered, countRow }: { rows: GraphRow[]; numbered: number[]; countRow?: number }) {
  const shown = useCountAlong(countRow !== undefined, countRow !== undefined ? rows[countRow].count : 0);
  return <PictureGraph rows={rows} numbered={numbered.map((n, k) => (k === countRow ? shown : n))} />;
}
/** A picture graph whose ringed extras are numbered one a second during Show me (round 2 C2-23). */
function CountRingGraph({ rows, ring, counting }: { rows: GraphRow[]; ring: { row: number; from: number; to: number; numbered: number }; counting: boolean }) {
  const shown = useCountAlong(counting, ring.to - ring.from);
  return <PictureGraph rows={rows} ring={{ ...ring, numbered: counting ? shown : ring.numbered }} />;
}
const countList = (n: number) => Array.from({ length: n }, (_, k) => k + 1).join(", ");
const countHold = (n: number) => binCountAlongMs(n) + 300;

/**
 * Sort and count, then read the graph you built (round 1 C1-08 / C1-13, Mr. Lee
 * 2026-12-03: 1.MD.4 "represent"). An empty picture graph sits under the
 * scatter; each typed count fills its row; the last step asks "Which row has the
 * most?" (or the fewest) on that graph.
 */
function sortRawProblem(): Problem {
  const theme = randomTheme();
  const ask: "most" | "fewest" = randInt(0, 1) === 1 ? "most" : "fewest";
  const extremeOf = (c: number[]) => (ask === "most" ? Math.max(...c) : Math.min(...c));
  let counts = [randInt(2, 5), randInt(2, 5), randInt(2, 5)];
  // The asked row is the only one with the most (or the fewest).
  while (counts.filter((c) => c === extremeOf(counts)).length !== 1) counts = [randInt(2, 5), randInt(2, 5), randInt(2, 5)];
  const pick = counts.indexOf(extremeOf(counts));
  const items: MixedItem[] = shuffle(theme.cats.flatMap((c, ci) => Array.from({ length: counts[ci] }, () => ({ glyph: c.glyph, tone: (["a", "b", "c"] as const)[ci] }))));
  const seed = counts[0] * 41 + counts[1] * 11 + counts[2] * 3 + theme.cats[0].glyph.codePointAt(0)!;
  const rows: GraphRow[] = theme.cats.map((c, i) => ({ label: c.label, glyph: c.glyph, count: counts[i], tone: TONES[i] }));
  return {
    title: "Sort and count",
    bucket: "sortRaw",
    story: "Count each kind. Watch the picture graph fill up.",
    // Round 3 C3-08: after a miss the other kinds go grey. Round 1 C1-06 (2026-12-03):
    // during Show me the picture is the step being shown (the engine passes done =
    // step + 1), and Show me numbers that kind one a second (C1-10).
    visual: (done, help) => {
      const showing = !!help?.showMe;
      const i = showing ? help!.step : Math.min(done, 3);
      const filled = Math.min(done, 3);
      let scatter = <MixedScatter items={items} seed={seed} />;
      if (i < 3) {
        const tone = TONES[i];
        const other = items.flatMap((it, k) => (it.tone !== tone ? [k] : []));
        const mine = items.flatMap((it, k) => (it.tone === tone ? [k] : []));
        const stuck = done < 3 && pointing(help, i);
        scatter = <CountScatter key={`s${i}`} items={items} seed={seed} grey={stuck || showing ? other : undefined} mine={mine} counting={showing} numbered={false} />;
      }
      const graphNumbered = done >= 4 || pointing(help, 3) ? counts : [0, 0, 0];
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
          {scatter}
          <PictureGraph rows={rows} shown={counts.map((c, k) => (k < filled ? c : 0))} numbered={graphNumbered} />
        </div>
      );
    },
    steps: [
      ...theme.cats.map((c, i) => ({
        kind: "number" as const,
        prompt: (
          <>
            How many {c.glyph} <Toned tone={TONES[i]}>{c.label.toLowerCase()}</Toned>?
          </>
        ),
        hint: "Look for just that one kind.",
        showMe: `Find each one. Count: ${countList(counts[i])}.`,
        showMeHoldMs: countHold(counts[i]),
        explain: `There are ${counts[i]} ${c.label.toLowerCase()}.`,
        answer: counts[i],
      })),
      choice(
        {
          prompt: (
            <>
              Which row has the {ask}?
            </>
          ),
          hint: ask === "most" ? "Look at the picture graph. Find the longest row." : "Look at the picture graph. Find the shortest row.",
          showMe: `${theme.cats.map((c, k) => `${c.label} ${counts[k]}`).join(". ")}. The ${theme.cats[pick].label.toLowerCase()} row has the ${ask}.`,
          explain: `The ${theme.cats[pick].label.toLowerCase()} row has the ${ask}.`,
        },
        `${theme.cats[pick].glyph} ${theme.cats[pick].label}`,
        theme.cats.filter((_, k) => k !== pick).map((c) => `${c.glyph} ${c.label}`)
      ),
    ],
    wrapUp: `${theme.cats.map((c, i) => `${c.label} ${counts[i]}`).join(". ")}. The ${theme.cats[pick].label.toLowerCase()} row has the ${ask}.`,
  };
}

function read2CatProblem(): Problem {
  const theme = randomTheme();
  const [catA, catB] = shuffle(theme.cats).slice(0, 2);
  const countA = randInt(2, 9);
  const countB = randInt(2, 9);
  const rows: GraphRow[] = [
    { label: catA.label, glyph: catA.glyph, count: countA, tone: "a" },
    { label: catB.label, glyph: catB.glyph, count: countB, tone: "b" },
  ];
  const askFirst = Math.random() < 0.5;
  const [askCat, askCount] = askFirst ? [catA, countA] : [catB, countB];
  const [otherCat, otherCount] = askFirst ? [catB, countB] : [catA, countA];
  const askRow = askFirst ? 0 : 1;
  const otherRow = 1 - askRow;
  return {
    title: "Read the picture graph",
    bucket: "read2CatHowMany",
    story: "Look at the picture graph. It has 2 rows.",
    // Round 3 C3-08 (2026-12-02): the picture graph Explore uses; after a miss
    // the row being asked is numbered as far as its first one, Show me numbers it all.
    visual: (done, help) => {
      const row = done === 0 ? askRow : otherRow;
      const numbered = [0, 0];
      if (done >= 1) numbered[askRow] = askCount;
      if (done >= 2) numbered[otherRow] = otherCount;
      // Show me counts the asked row one a second (round 1 C1-10). During Show me the
      // engine passes done = step + 1, so the row is the step being shown.
      if (help?.showMe && help.step < 2) {
        const r = help.step === 0 ? askRow : otherRow;
        const nb = [0, 0];
        if (help.step === 1) nb[askRow] = askCount;
        return <CountGraph key={`c${help.step}`} rows={rows} numbered={nb} countRow={r} />;
      }
      if (done < 2 && pointing(help, done)) numbered[row] = Math.max(numbered[row], 1);
      return <PictureGraph rows={rows} numbered={numbered} />;
    },
    steps: [
      // Round 1 E1-13: the Check's words ("Find the bananas row. Count its pictures.").
      { kind: "number", prompt: <>How many {word(askCat.label, askFirst ? "a" : "b")}?</>, hint: <>Find the {word(askCat.label, askFirst ? "a" : "b")} row. Count its pictures.</>, showMe: `Count that row: ${countList(askCount)}.`, showMeHoldMs: countHold(askCount), explain: `There are ${askCount} ${askCat.label.toLowerCase()}.`, answer: askCount },
      { kind: "number", prompt: <>How many {word(otherCat.label, askFirst ? "b" : "a")}?</>, hint: <>Find the {word(otherCat.label, askFirst ? "b" : "a")} row. Count its pictures.</>, showMe: `Count that row: ${countList(otherCount)}.`, showMeHoldMs: countHold(otherCount), explain: `There are ${otherCount} ${otherCat.label.toLowerCase()}.`, answer: otherCount },
    ],
    wrapUp: `${catA.label} ${countA}. ${catB.label} ${countB}.`,
  };
}

// Singular names for "1 more apple" (round 2 E2-29).
const ONE: Record<string, string> = { apples: "apple", bananas: "banana", grapes: "grape", cats: "cat", dogs: "dog", birds: "bird", circles: "circle", squares: "square", hearts: "heart" };
const nameFor = (label: string, n: number) => (n === 1 ? (ONE[label.toLowerCase()] ?? label.toLowerCase()) : label.toLowerCase());
/** "2 cats are extra." / "1 cat is extra." — names the row the extras are in (round 1 E1-12). */
const extrasLine = (n: number, label: string) => `${n} ${nameFor(label, n)} ${n === 1 ? "is" : "are"} extra.`;

/**
 * How many more, then how many fewer about a DIFFERENT pair (round 2 C2-08), on
 * the picture graph. After a wrong try the extras are ringed; Show me numbers
 * them (C2-03).
 */
function read3CatHowManyMoreProblem(): Problem {
  const theme = randomTheme();
  let counts = [randInt(2, 9), randInt(2, 9), randInt(2, 9)];
  // The two compared rows aren't tied, the third row differs from at least one
  // of them, and the "fewer" answer isn't the "more" answer just typed (round 3 C3-10).
  const fewerDiff = (c: number[]) => {
    const big = c[0] > c[1] ? 0 : 1;
    const small = 1 - big;
    const other = c[2] !== c[big] ? big : small;
    return Math.abs(c[2] - c[other]);
  };
  while (counts[0] === counts[1] || (counts[2] === counts[0] && counts[2] === counts[1]) || fewerDiff(counts) === Math.abs(counts[0] - counts[1])) counts = [randInt(2, 9), randInt(2, 9), randInt(2, 9)];
  const rows: GraphRow[] = theme.cats.map((c, i) => ({ label: c.label, glyph: c.glyph, count: counts[i], tone: TONES[i] }));
  const [bigIdx, smallIdx] = counts[0] > counts[1] ? [0, 1] : [1, 0];
  const diff = counts[bigIdx] - counts[smallIdx];
  const bigCat = theme.cats[bigIdx];
  const smallCat = theme.cats[smallIdx];
  // Fewer: the third row against whichever of the first two it differs from (prefer the big one).
  const otherIdx = counts[2] !== counts[bigIdx] ? bigIdx : smallIdx;
  const [fBig, fSmall] = counts[2] > counts[otherIdx] ? [2, otherIdx] : [otherIdx, 2];
  const fDiff = counts[fBig] - counts[fSmall];
  const ringFor = (big: number, small: number, numbered: boolean) => ({ row: big, from: counts[small], to: counts[big], numbered: numbered ? counts[big] - counts[small] : 0 });
  return {
    title: "How many more?",
    bucket: "read3CatHowManyMore",
    story: "Look at the picture graph.",
    visual: (done, help) => {
      // Round 2 C2-23: Show me numbers the extras one a second (the engine passes done = step + 1 then).
      const show = !!help?.showMe;
      if (show && help?.step === 1) return <CountRingGraph key="c1" rows={rows} ring={ringFor(fBig, fSmall, true)} counting />;
      if (show && help?.step === 0) return <CountRingGraph key="c0" rows={rows} ring={ringFor(bigIdx, smallIdx, true)} counting />;
      if (done >= 2 || pointing(help, 1)) return <PictureGraph rows={rows} ring={ringFor(fBig, fSmall, done >= 2)} />;
      if (done >= 1 || pointing(help, 0)) return <PictureGraph rows={rows} ring={ringFor(bigIdx, smallIdx, done >= 1)} />;
      return <PictureGraph rows={rows} />;
    },
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many more {word(bigCat.label, TONES[bigIdx])} than {word(smallCat.label, TONES[smallIdx])}?
          </>
        ),
        hint: "Match them up. Count only the extras.",
        showMe: `Match them up. Count the extras: ${Array.from({ length: diff }, (_, k) => k + 1).join(", ")}.`,
        showMeHoldMs: countHold(diff),
        explain: `${counts[smallIdx]} ${nameFor(bigCat.label, counts[smallIdx])} match the ${smallCat.label.toLowerCase()}. ${extrasLine(diff, bigCat.label)} ${diff} more.`,
        answer: diff,
      },
      {
        kind: "number",
        prompt: (
          <>
            How many fewer {word(theme.cats[fSmall].label, TONES[fSmall])} than {word(theme.cats[fBig].label, TONES[fBig])}?
          </>
        ),
        hint: "Match up these two rows. Count the extras.",
        showMe: `Match them up. Count the extras: ${Array.from({ length: fDiff }, (_, k) => k + 1).join(", ")}.`,
        showMeHoldMs: countHold(fDiff),
        explain: `${extrasLine(fDiff, theme.cats[fBig].label)} ${fDiff} fewer ${nameFor(theme.cats[fSmall].label, fDiff)}.`,
        answer: fDiff,
      },
    ],
    wrapUp: `${diff} more ${nameFor(bigCat.label, diff)} than ${smallCat.label.toLowerCase()}.`,
  };
}

/** In all, counted on across the rows; Show me numbers the rows counting on (round 2 C2-03). */
function read3CatTotalProblem(): Problem {
  const theme = randomTheme();
  const counts = [randInt(1, 6), randInt(1, 6), randInt(1, 6)];
  const rows: GraphRow[] = theme.cats.map((c, i) => ({ label: c.label, glyph: c.glyph, count: counts[i], tone: TONES[i] }));
  const total = counts.reduce((s, n) => s + n, 0);
  const first = theme.cats[0];
  return {
    title: "How many in all?",
    bucket: "read3CatTotal",
    story: "Look at the picture graph.",
    // Round 1 C1-14 (2026-12-03): on step 2 after a miss, 2 dashed pictures sit at the end of the
    // first row (not numbered: that would print the answer); Show me numbers them on from the total.
    visual: (done, help) => (
      <PictureGraph
        rows={rows}
        // Round 2 C2-27: once the dashed pictures read "13, 14", the rows' own numbers go away,
        // so the first row doesn't read "1, 2, 3, 13, 14".
        numbered={done >= 2 ? undefined : done >= 1 || (!!help?.showMe && help.step === 0) ? counts : pointing(help, 0) ? [counts[0], 0, 0] : undefined}
        numberFrom={[0, counts[0], counts[0] + counts[1]]}
        ghost={done >= 2 || pointing(help, 1) ? { row: 0, n: 2, numberFrom: done >= 2 ? total : undefined } : undefined}
      />
    ),
    steps: [
      {
        kind: "number",
        prompt: "How many in all?",
        hint: `Count every row. Start at ${counts[0]}. Count on.`,
        showMe: `${counts[0]}. Count on: ${Array.from({ length: total - counts[0] }, (_, k) => counts[0] + k + 1).join(", ")}. ${total} in all.`,
        explain: `${counts[0]} + ${counts[1]} + ${counts[2]} = ${total}.`,
        answer: total,
      },
      {
        kind: "number",
        // Round 2 E2-41: works for every theme.
        prompt: <>Add 2 more {word(first.label, "a")}. How many in all now?</>,
        hint: `Start at ${total}. Count on 2.`,
        showMe: `${total}. Count on 2: ${total + 1}, ${total + 2}.`,
        showMeHoldMs: countHold(2),
        explain: `${total} + 2 = ${total + 2}.`,
        answer: total + 2,
      },
    ],
    wrapUp: `${counts[0]} + ${counts[1]} + ${counts[2]} = ${total} in all.`,
  };
}

function dataProblem(targetBucket?: string): Problem {
  const bucket = (targetBucket as Bucket | undefined) ?? BUCKETS[randInt(0, BUCKETS.length - 1)];
  if (bucket === "sortRaw") return sortRawProblem();
  if (bucket === "read2CatHowMany") return read2CatProblem();
  if (bucket === "read3CatHowManyMore") return read3CatHowManyMoreProblem();
  return read3CatTotalProblem();
}

export const organizingData: Unit = {
  id: "organizingData",
  title: "Sort and Read Picture Graphs",
  goal: "Sort things into groups. Read a picture graph. Find how many more and how many in all.",
  standard: "1.MD.4",
  keyIdea: (
    <>
      <p>One row for each group. Count a row to find how many.</p>
      <p>
        How many more? Match up two rows. Count only the extras. How many in all? Count the first row. Then count on.
      </p>
    </>
  ),
  Explore,
  requiresIntro: true,
  // Reasoned through per-chart each time — not a memorized fact.
  problems: [{ label: "Sort and Read Picture Graphs", make: dataProblem, buckets: BUCKETS, bucketNames: { sortRaw: "Sort and count", read2CatHowMany: "Read the picture graph", read3CatHowManyMore: "How many more?", read3CatTotal: "How many in all?" } }],
  requiredBuckets: BUCKETS,
  test: organizingDataTest,
};
