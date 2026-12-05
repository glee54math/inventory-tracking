import { useMemo, useState } from "react";
import { StepCarousel } from "../../../shared/anim/StepFramePlayer";
import { StillFrame, checkPic, ofIds, planVisual, showMs, wordFirst } from "../../../shared/anim/StepFrameKit";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { lookHereSpot } from "../../../shared/lib/lookHere";
import { B, C, G, CoinWord, coinName, type CoinKind, type MoneyKind } from "../diagrams/mmd";
import { CoinTray, trayCountMs } from "../diagrams/CoinTray";
import { billsFrames, changeFrames, coinsFrames, dollarsCentsFrames, moneyRowNode, twoPursesFrames } from "../diagrams/scenesMoney";
import { cents2, coinHandful, coinTotal, dollarsCentsDraw, dollarsText, pursesDraw } from "../logic";
import { moneyWordProblemsTest } from "./MoneyWordProblemsTest";

// ============================================================================
// WATCH (approved mockup, Unit 5): Biggest coins first · Bills and coins (pair);
// Dollars to cents, More coins, more money?, Count up for change (tabs, decisions 3 and 9).
// ============================================================================

const W = {
  coins: () => coinsFrames(["d", "q", "p", "q", "n", "d", "p"]),
  bills: () => billsFrames([5, 1, 1], ["q", "d", "d"]),
  toCents: () => dollarsCentsFrames(1, 2, 5),
  more: () => twoPursesFrames({ who: "Sam", coins: ["p", "p", "p", "p", "p", "p"] }, { who: "Mia", coins: ["q", "d"] }),
  change: () => changeFrames(65, ["d", "q"]),
};

const LOOK = {
  sort: { target: "u5-sort", label: "Watch: Biggest coins first", say: "Look here. Put the biggest coins first. Then count on." },
  count: { target: "u5-count", label: "Watch: Biggest coins first, count on", say: "Look here. Count on by what each coin is worth." },
  bills: { target: "u5-bills", label: "Watch: Bills and coins", say: "Look here. Count the bills first, then the coins." },
  dot: { target: "u5-dot", label: "Watch: Bills and coins, the dot", say: "Look here. The dot goes between the dollars and the cents." },
  more: { target: "u5-more", label: "Watch: More coins?", say: "Look here. Count what the coins are worth, not how many." },
  change: { target: "u5-change", label: "Watch: Change", say: "Look here. Start at what it costs. Count up to 100." },
  howMany: { target: "u5-how-many", label: "Watch: Biggest coins first, the coins in a row", say: "Look here. Count the coins: 1, 2, 3, …" },
  rows: { target: "u5-rows", label: "Watch: More coins?, the two rows", say: "Look here. Count the coins in each row." },
  cents: { target: "u5-cents", label: "Watch: Dollars to cents", say: "Look here. 1 dollar is 100 cents." },
};

function Watch() {
  const ex = useMemo(() => ({ c: W.coins(), b: W.bills(), tc: W.toCents(), m: W.more(), ch: W.change() }), []);
  return (
    <StepCarousel
      label="Watch"
      layout="pair"
      pairLabel="Biggest coins first and Bills and coins"
      examples={[
        { id: "coins", label: "Biggest coins first", frames: ex.c.frames, spot: LOOK.sort.target, lookFrom: ex.c.at.sort, moreSpots: [{ spot: LOOK.count.target, lookFrom: ex.c.groups.q ?? ex.c.at.sort }, { spot: LOOK.howMany.target, lookFrom: ex.c.at.sort }] },
        { id: "bills", label: "Bills and coins", frames: ex.b.frames, spot: LOOK.bills.target, lookFrom: ex.b.at.bills, moreSpots: [{ spot: LOOK.dot.target, lookFrom: ex.b.at.dot }] },
        { id: "cents", label: "Dollars to cents", frames: ex.tc.frames, spot: LOOK.cents.target, lookFrom: ex.tc.at.dollar },
        { id: "more", label: "More coins?", frames: ex.m.frames, spot: LOOK.more.target, lookFrom: ex.m.at.countTop, moreSpots: [{ spot: LOOK.rows.target, lookFrom: ex.m.at.ask }] },
        { id: "change", label: "Change", frames: ex.ch.frames, spot: LOOK.change.target, lookFrom: ex.ch.at.start },
      ]}
    />
  );
}

// ============================================================================
// CHECK (approved list, decision 12; decision 8: the coins can be moved)
// ============================================================================

const Q1: CoinKind[] = ["p", "d", "q", "p", "n", "d", "p"];

function MoneyCheck({ onComplete }: { onComplete?: () => void }) {
  const q2 = useMemo(() => twoPursesFrames({ who: "Ana", coins: ["p", "p", "p", "p", "p"] }, { who: "Ben", coins: ["d", "d"] }), []);
  const q3 = useMemo(() => billsFrames([1, 5, 1, 1], ["p", "d", "p", "d", "p", "p"]), []);
  const q4 = useMemo(() => changeFrames(70, ["n", "q"], "✏️", "Mia", "A pencil box"), []);
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt="How much money is here? Press and hold a coin to move it."
            answer={53}
            tone="c"
            picture={(m) => <CoinTray items={Q1} order={m !== "ask"} counts={m === "show" || m === "done"} label="Seven coins" />}
            nudge="Put the biggest coins first: the quarter, then the dimes."
            why={{ 7: "7 is how many coins. Count what each coin is worth.", 43: "Count the coins again: 25, 35, 45, 50, …" }}
            showText="25, 35, 45, 50, 51, 52, 53. 53¢."
            praise={
              <>
                Yes! <C>53¢</C>.
              </>
            }
            look={LOOK.sort}
            then={[
              {
                prompt: "How many coins are there?",
                answer: 7,
                tone: "a",
                nudge: "Count the coins: 1, 2, 3, …",
                why: { 53: "53 is the money. How many coins?" },
                showText: "7 coins. 7 coins make 53¢.",
                praise: "Yes! 7 coins make 53¢.",
                look: LOOK.howMany,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt={
              <>
                Ana has 5 <CoinWord kind="p">pennies</CoinWord>. Ben has 2 <CoinWord kind="d">dimes</CoinWord>. Who has more coins?
              </>
            }
            options={[
              { id: "ana", label: "Ana" },
              { id: "ben", label: "Ben" },
            ]}
            answer="ana"
            picture={<StillFrame frames={q2.frames} k={q2.at.ask} />}
            showPicture={<StillFrame frames={q2.frames} k={q2.at.ask} ring={ofIds(["a0", "a1", "a2", "a3", "a4"])} />}
            why={{ ben: "Count the coins in each row." }}
            showText="Ana has 5 coins. Ben has 2 coins."
            praise="Yes! Ana has more coins."
            look={LOOK.rows}
            then={[
              {
                prompt: (
                  <>
                    How many cents does Ben have?
                  </>
                ),
                answer: 20,
                tone: "b",
                picture: checkPic(q2.frames, q2.at.countTop, q2.at.countBot, ofIds(["b0", "b1"])),
                nudge: "A dime is 10¢. Count by 10s.",
                why: { 2: "2 is how many dimes. Each dime is 10¢.", 11: "A dime is 10¢, not 1¢. Count by 10s." },
                showText: "10, 20. Ben has 20¢.",
                praise: (
                  <>
                    Yes! <B>20¢</B>.
                  </>
                ),
                look: LOOK.more,
              },
              {
                prompt: "Who has more money?",
                answer: "ben",
                options: [
                  { id: "ana", label: "Ana" },
                  { id: "ben", label: "Ben" },
                ],
                picture: checkPic(q2.frames, q2.at.countBot, q2.at.compare),
                nudge: "Ana has 5¢. Ben has 20¢.",
                why: { ana: "Ana has more coins, but only 5¢." },
                showText: "20¢ is more than 5¢. Ben has more money.",
                praise: "Yes! Fewer coins, but more money.",
                look: LOOK.more,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt={
              <>
                How many <G>dollars</G>?
              </>
            }
            answer={8}
            tone="a"
            picture={checkPic(q3.frames, q3.at.ask, q3.at.bills, ofIds(["m0", "m1", "m2", "m3"]))}
            nudge="Count the bills first. Start with the $5."
            why={{ 4: "4 is how many bills. One bill is $5.", 7: "Count again. Start at $5. Add 1 for each $1 bill." }}
            showText="$5, $6, $7, $8. 8 dollars."
            praise="Yes! $8."
            look={LOOK.bills}
            then={[
              {
                prompt: (
                  <>
                    How many <C>cents</C>?
                  </>
                ),
                answer: 24,
                tone: "c",
                picture: checkPic(q3.frames, q3.at.bills, q3.at.coins),
                nudge: "Dimes first: 10, 20. Then the pennies.",
                why: { 6: "6 is how many coins. Count what they are worth." },
                showText: "10, 20, 21, 22, 23, 24. 24¢.",
                praise: "Yes! 24¢.",
                look: LOOK.bills,
              },
              {
                prompt: "Which one shows $8 and 24¢?",
                answer: "dot",
                options: [
                  { id: "dot", label: "$8.24" },
                  { id: "swap", label: "$8.42" },
                  { id: "none", label: "$824" },
                ],
                picture: checkPic(q3.frames, q3.at.and, q3.at.dot),
                nudge: "Dollars, then the dot, then the cents.",
                why: { swap: "The cents are 24, not 42.", none: "Put a dot between the dollars and the cents." },
                showText: "$8 and 24¢ is $8.24.",
                praise: "Yes! $8.24.",
                look: LOOK.dot,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={4}
            prompt={
              <>
                A pencil box costs 70¢. Mia pays with $1. Start at 70. Add a <CoinWord kind="n">nickel</CoinWord>: ☐¢.
              </>
            }
            answer={75}
            tone="c"
            picture={checkPic(q4.frames, q4.at.start, q4.at.first, ofIds(["n0"]))}
            nudge="A nickel is 5¢. Count on 5 from 70."
            why={{ 71: "A nickel is 5¢, not 1¢.", 80: "A nickel is 5¢, not 10¢." }}
            showText="70 and 5 more is 75."
            praise="Yes! 75."
            look={LOOK.change}
            then={[
              {
                prompt: (
                  <>
                    Add a <CoinWord kind="q">quarter</CoinWord>: ☐¢.
                  </>
                ),
                answer: 100,
                tone: "c",
                picture: checkPic(q4.frames, q4.at.first, q4.at.last),
                nudge: "A quarter is 25¢. 75 and 25 more.",
                showText: "75 and 25 more is 100.",
                praise: "Yes! 100. That is $1.",
                look: LOOK.change,
              },
              {
                prompt: "How much change does Mia get? ☐¢",
                answer: 30,
                tone: "c",
                picture: checkPic(q4.frames, q4.at.last, q4.at.change),
                nudge: "Add the coins you counted up with: 5¢ and 25¢.",
                why: { 100: "100 is the $1. The change is the coins you added.", 2: "2 is how many coins. Add what they are worth." },
                showText: "5¢ + 25¢ = 30¢.",
                praise: (
                  <>
                    Yes! 100 − 70 = <C>30¢</C>.
                  </>
                ),
                look: LOOK.change,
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

function NowTry() {
  const [purse, setPurse] = useState<CoinKind[]>(["q", "d"]);
  const tot = coinTotal(purse);
  const add = (k: CoinKind) => setPurse((p) => (p.length >= 10 ? p : [...p, k]));
  return (
    <div {...lookHereSpot("u5-try")} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <ReadAloud as="p" style={{ fontWeight: 800, margin: 0 }}>
        Now you try. Tap a coin to put it in the purse.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        {(["q", "d", "n", "p"] as CoinKind[]).map((k) => (
          <button key={k} type="button" className="btn ghost" onClick={() => add(k)} disabled={purse.length >= 10}>
            + <CoinWord kind={k}>{coinName(k, 1)}</CoinWord>
          </button>
        ))}
        <button type="button" className="btn ghost" onClick={() => setPurse([])} disabled={!purse.length}>
          Empty the purse
        </button>
      </div>
      <div style={{ minHeight: 48 }}>{moneyRowNode([...purse].sort((x, y) => "qdnp".indexOf(x) - "qdnp".indexOf(y)))}</div>
      <ReadAloud as="p" style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>
        <>
          {purse.length} {purse.length === 1 ? "coin" : "coins"}. <C>{`${tot}¢`}</C>
          {tot >= 100 && (
            <>
              . That is <G>{`$${Math.floor(tot / 100)}`}</G> and <C>{`${tot % 100}¢`}</C>, or {dollarsText(Math.floor(tot / 100), tot % 100)}
            </>
          )}
          .
        </>
      </ReadAloud>
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Watch />
      <NowTry />
      {!introActive && (
        <div className="control-row">
          <button type="button" className="btn ghost" style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined} onClick={() => setShowCheck((v) => !v)}>
            Check for Understanding
          </button>
        </div>
      )}
      {(introActive || showCheck) && <MoneyCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE
// ============================================================================

export const MONEY_BUCKETS = ["countCoins", "billsCoins", "change", "compare", "dollarsCents"] as const;
type Bucket = (typeof MONEY_BUCKETS)[number];

/**
 * A CoinTray Practice picture (decision 8): the student may move the coins;
 * after a miss or the hint the coins slide into order, Show me also counts on.
 * About 1 in 3 draws has blank coins, as on the Test.
 */
const trayVisual = (items: MoneyKind[], blank: boolean) => (done: number, help?: VisualHelp) => (
  <CoinTray items={items} blank={blank} order={pointing(help, help?.step ?? done) || done >= 1} counts={!!help?.showMe || done >= 1} label="Money" />
);

/**
 * Bills and coins (round 1 MMC1-05): the running labels go by step. The
 * dollars step (its Show me, or once right) labels only the bills; the coins
 * are labeled on the cents step's own Show me, or once it is right.
 */
const billsVisual = (items: MoneyKind[], blank: boolean) => (done: number, help?: VisualHelp) => {
  const i = help?.step ?? done;
  const all = done >= 2 || (!!help?.showMe && i >= 1);
  const bills = done >= 1 || (!!help?.showMe && i === 0);
  return <CoinTray items={items} blank={blank} order={pointing(help, i) || done >= 1} counts={all ? true : bills ? "bills" : false} label="Money" />;
};

function countCoinsProblem(): Problem {
  const list = coinHandful(4, 7);
  const tot = coinTotal(list);
  const blank = Math.random() < 0.35;
  return {
    title: "Count the coins",
    bucket: "countCoins",
    story: <>Press and hold a coin to move it.</>,
    visual: trayVisual(list, blank),
    steps: [
      {
        kind: "number",
        prompt: "How much money is here? ☐¢",
        hint: "Put the biggest coins first. Count on by what each coin is worth.",
        showMe: `Biggest first, then count on. ${tot}¢.`,
        showMeHoldMs: trayCountMs(list.length),
        explain: `${tot}¢.`,
        answer: tot,
        tone: "c",
        diagnose: (v) => (v === list.length ? `${v} is how many coins. Count what each coin is worth.` : null),
      },
      // Round 1 MMC1-21: a 2nd step that uses the total.
      {
        kind: "number",
        prompt: "How many more cents make 100¢? ☐¢",
        hint: `Start at ${tot}. Count up to 100.`,
        showMe: `${tot} and ${100 - tot} more is 100. ${100 - tot}¢.`,
        explain: `100 − ${tot} = ${100 - tot}.`,
        answer: 100 - tot,
        tone: "c",
        diagnose: (v) => (v === tot && tot !== 100 - tot ? "That is the money here. Count up from it to 100." : v === 100 + tot ? "Count up from the money here to 100." : null),
      },
    ],
    wrapUp: (
      <>
        {list.length} coins make <C>{`${tot}¢`}</C>.
      </>
    ),
  };
}

function billsCoinsProblem(): Problem {
  const bills = shuffle([pick([1, 5] as const), ...Array.from({ length: randInt(1, 3) }, () => 1 as const)]);
  const coins = coinHandful(3, 5);
  const items: MoneyKind[] = shuffle([...bills.map((b) => (b === 5 ? "b5" : "b1") as MoneyKind), ...coins]);
  const d = bills.reduce<number>((s, b) => s + b, 0);
  const c = coinTotal(coins);
  const blank = Math.random() < 0.35;
  return {
    title: "Bills and coins",
    bucket: "billsCoins",
    story: <>Count the bills first, then the coins.</>,
    visual: billsVisual(items, blank),
    steps: [
      {
        kind: "number",
        prompt: (
          <>
            How many <G>dollars</G>?
          </>
        ),
        hint: "Count the bills. Start with the biggest.",
        showMe: `The bills make $${d}.`,
        showMeHoldMs: trayCountMs(items.length),
        explain: `$${d}.`,
        answer: d,
        tone: "a",
        diagnose: (v) => (v === bills.length && v !== d ? `${v} is how many bills. Count what they are worth.` : null),
      },
      {
        kind: "number",
        prompt: (
          <>
            How many <C>cents</C>?
          </>
        ),
        hint: "Count the coins. Biggest first.",
        showMe: `The coins make ${c}¢.`,
        showMeHoldMs: trayCountMs(items.length),
        explain: `${c}¢.`,
        answer: c,
        tone: "c",
        diagnose: (v) => (v === coins.length ? `${v} is how many coins. Count what they are worth.` : null),
      },
      choice(
        { prompt: `Which one shows $${d} and ${c}¢?`, hint: "Dollars, then the dot, then the cents.", explain: `${dollarsText(d, c)}.` },
        dollarsText(d, c),
        // No dot; the cents written as one digit when under 10.
        [`$${d}${cents2(c)}`, c < 10 ? `$${d}.${c}0` : `$${d}.${String(c).split("").reverse().join("")}`].filter((x) => x !== dollarsText(d, c))
      ),
    ],
    wrapUp: (
      <>
        <G>{`$${d}`}</G> and <C>{`${c}¢`}</C> is {dollarsText(d, c)}.
      </>
    ),
  };
}

/** Count up from the price to 100 with coins: pennies to a 5, a nickel to a 10, dimes to a 25 or 100, then quarters. */
export function countUpCoins(price: number): CoinKind[] {
  const out: CoinKind[] = [];
  let v = price;
  while (v < 100) {
    if (v % 5 !== 0) {
      out.push("p");
      v += 1;
    } else if (v % 10 === 5 && v % 25 !== 0) {
      out.push("n");
      v += 5;
    } else if (v % 25 === 0) {
      out.push("q");
      v += 25;
    } else {
      out.push("d");
      v += 10;
    }
  }
  return out;
}

const SHOP = [
  { toy: "🧸", what: "A toy" },
  { toy: "✏️", what: "A pencil box" },
  { toy: "🍎", what: "An apple" },
  { toy: "⚽", what: "A ball" },
];

function changeProblem(): Problem {
  let price = 5 * randInt(11, 19);
  while (countUpCoins(price).length > 4) price = 5 * randInt(11, 19);
  const adds = countUpCoins(price);
  const who = pick(["Ana", "Mia", "Zoe"] as const);
  const it = pick(SHOP);
  const f = changeFrames(price, adds, it.toy, who, it.what);
  const ch = 100 - price;
  return {
    title: "Count up for change",
    bucket: "change",
    story: (
      <>
        {it.what} costs {price}¢. {who} pays with $1. How much change does she get?
      </>
    ),
    // Words first, as on the Test.
    visual: wordFirst(
      planVisual(f.frames, [
        { from: f.at.start, to: f.at.change },
        { from: f.at.change, to: f.at.change },
      ]),
      2
    ),
    steps: [
      {
        kind: "number",
        prompt: "Her change is ☐¢.",
        hint: `$1 is 100¢. Start at ${price}. Count up to 100.`,
        showMe: `Start at ${price}. Count up to 100. ${ch}¢.`,
        showMeHoldMs: showMs(f.frames, f.at.start, f.at.change),
        explain: `100 − ${price} = ${ch}.`,
        answer: ch,
        tone: "c",
        diagnose: (v) => (v === 100 + price || v === price ? "Start at what it costs. Count up to 100." : v === 1 ? "$1 is 100¢. Count up from what it costs." : null),
      },
      // Round 1 MMC1-21: check the change. Round 2 MMC2-12: the other way (take the change
      // away from $1; you should get what it costs), so the answer isn't always 100.
      {
        kind: "number",
        prompt: `Check it: 100¢ − ${ch}¢ = ☐¢`,
        // Round 3 MME3-03: the hint points at the take-away, not at the price in the story.
        hint: ch < 10 ? `Start at 100. Count back ${ch}.` : ch % 10 === 0 ? `Start at 100. Take away ${ch}. Jump back by 10s.` : `Start at 100. Take away ${ch}. Jump back the tens, then the ones.`,
        showMe: `100 − ${ch} = ${price}. That is what it costs. The change is right.`,
        explain: `100 − ${ch} = ${price}. That is what it costs.`,
        answer: price,
        tone: "a",
        diagnose: (v) => (v === 100 + ch ? "Take away. Do not add." : v === ch ? `${ch}¢ is the change. Take it away from 100.` : null),
      },
    ],
    wrapUp: (
      <>
        100 − {price} = <C>{`${ch}¢`}</C>.
      </>
    ),
  };
}

/** The coins said in words, each coin word in its edge color (round 1 MME1-19). */
const listWords = (coins: CoinKind[]) => {
  const k = coins[0];
  return coins.every((c) => c === k) ? (
    <>
      {coins.length} <CoinWord kind={k}>{coinName(k, coins.length)}</CoinWord>
    </>
  ) : (
    coins.map((c, i) => (
      <span key={i}>
        {i > 0 && ", "}
        <CoinWord kind={c}>{coinName(c, 1)}</CoinWord>
      </span>
    ))
  );
};

function compareProblem(): Problem {
  // Round 1 MMC1-01: more coins wins about half the time, fewer coins the other half.
  const [many, few] = pursesDraw();
  const [p1, p2] = pick([
    ["Sam", "Mia"],
    ["Ben", "Ana"],
    ["Leo", "Zoe"],
  ] as const);
  const swap = Math.random() < 0.5;
  const top = { who: p1, coins: swap ? few : many };
  const bot = { who: p2, coins: swap ? many : few };
  const f = twoPursesFrames(top, bot);
  const [ta, tb] = f.totals;
  const winner = ta > tb ? p1 : p2;
  const loser = ta > tb ? p2 : p1;
  const diff = Math.abs(ta - tb);
  return {
    title: "Who has more money?",
    bucket: "compare",
    story: (
      <>
        {p1} has {listWords(top.coins)}. {p2} has {listWords(bot.coins)}.
      </>
    ),
    visual: wordFirst(
      planVisual(f.frames, [
        { from: f.at.ask, to: f.at.compare },
        { from: f.at.compare, to: f.at.compare },
      ]),
      2
    ),
    steps: [
      choice({ prompt: "Who has more money?", hint: "Count what the coins are worth, not how many.", explain: `${winner} has more money.` }, winner, [loser]),
      {
        kind: "number",
        prompt: `How many more cents does ${winner} have? ☐¢`,
        hint: `${p1} has ${ta}¢. ${p2} has ${tb}¢. Count up from the smaller.`,
        showMe: `${Math.max(ta, tb)} − ${Math.min(ta, tb)} = ${diff}.`,
        explain: `${Math.max(ta, tb)} − ${Math.min(ta, tb)} = ${diff}.`,
        answer: diff,
        tone: "c",
        diagnose: (v) => (v !== diff && v === Math.abs(many.length - few.length) ? "That is how many more coins. Count the cents." : null),
      },
    ],
    wrapUp: (
      <>
        {Math.max(ta, tb)}¢ is more than {Math.min(ta, tb)}¢. {coinTotal(many) > coinTotal(few) ? "Here more coins is more money. Always count what the coins are worth." : "More coins is not always more money."}
      </>
    ),
  };
}

function dollarsCentsProblem(): Problem {
  // Round 1 MMC1-10: about 1 in 3 draws has a 0 ($1.05, $2.50).
  const { d, dimes, pennies } = dollarsCentsDraw();
  const cc = dimes * 10 + pennies;
  const c = d * 100 + cc;
  const amt = dollarsText(d, cc);
  const f = dollarsCentsFrames(d, dimes, pennies);
  const toCents = Math.random() < 0.5;
  // The 0 dropped or moved: 105¢ as $1.5; 250¢ as $2.05.
  const dropZero = dimes === 0 ? `$${d}.${pennies}` : pennies === 0 ? `$${d}.0${dimes}` : `$${dimes}${pennies}.${d}`;
  return {
    title: toCents ? "Dollars to cents" : "Cents to dollars",
    bucket: "dollarsCents",
    story: toCents ? <>Write {amt} in cents.</> : <>Write {c}¢ with a dollar sign and a dot.</>,
    visual: wordFirst(
      planVisual(
        f.frames,
        toCents
          ? [{ from: f.at.ask, to: f.at.add }]
          : [
              { from: f.at.ask, to: f.at.add },
              { from: f.at.add, to: f.at.add },
            ]
      ),
      toCents ? 1 : 2
    ),
    steps: toCents
      ? [
          {
            kind: "number",
            prompt: `${amt} = ☐¢`,
            hint: `$${d} is ${d * 100}¢. Then the dimes and the pennies.`,
            showMe: `${d * 100} + ${dimes * 10} + ${pennies} = ${c}.`,
            showMeHoldMs: showMs(f.frames, f.at.ask, f.at.add),
            explain: `${amt} = ${c}¢.`,
            answer: c,
            tone: "c",
            diagnose: (v) =>
              dimes === 0 && v === d * 10 + pennies
                ? "There are no dimes. Keep the 0 in the tens place."
                : v === d + cc || v === cc
                  ? `$${d} is ${d * 100}¢. Add it on.`
                  : pennies === 0 && v === d * 10 + dimes
                    ? "There are no pennies. Keep the 0 in the ones place."
                    : null,
          },
        ]
      : [
          // Round 1 MMC1-09: type the dollars and the cents first, then pick the way to write it.
          {
            kind: "ratio",
            // Round 2 MME2-16: the question word first.
            prompt: `How many dollars and cents is ${c}¢?`,
            hint: `100¢ is $1. How many hundreds are in ${c}?`,
            showMe: `${c}¢ is $${d} and ${cc}¢.`,
            showMeHoldMs: showMs(f.frames, f.at.ask, f.at.add),
            explain: `${c}¢ = $${d} and ${cc}¢.`,
            answer: [d, cc],
            answerLabel: `$${d} and ${cc}¢`,
            frame: [`${c}¢ = $`, " and ", "¢"],
            tones: ["a", "c"],
            diagnose: (a, b) => (a === c ? "100¢ is $1. How many hundreds?" : a === d && b === c ? "Take the dollars out. How many cents are left?" : null),
          },
          choice(
            { prompt: `Which one is the same as ${c}¢?`, hint: "Dollars, then the dot, then 2 numbers for the cents.", explain: `${c}¢ = ${amt}.` },
            amt,
            [`$${c}`, dropZero].filter((x, k, a) => x !== amt && a.indexOf(x) === k)
          ),
        ],
    wrapUp: (
      <>
        {amt} = <C>{`${c}¢`}</C>.
      </>
    ),
  };
}

export function moneyProblem(b?: string): Problem {
  const bucket = (b as Bucket) ?? pick([...MONEY_BUCKETS]);
  if (bucket === "countCoins") return countCoinsProblem();
  if (bucket === "billsCoins") return billsCoinsProblem();
  if (bucket === "change") return changeProblem();
  if (bucket === "compare") return compareProblem();
  return dollarsCentsProblem();
}

export const moneyWordProblems: Unit = {
  id: "moneyWordProblems",
  title: "Money",
  goal: "Count coins and bills. Make change. Write money with a cent sign. Or use a dollar sign and a dot.",
  standard: "2.MD.8",
  keyIdea: (
    <>
      <p>Put the biggest coins first. Count on by what each coin is worth.</p>
      <p>
        $1 is 100¢. We write <G>$7</G> and <C>45¢</C> as $7.45.
      </p>
    </>
  ),
  Explore,
  requiresIntro: true,
  reintroEverySolved: 20,
  problems: [
    { label: "Count the coins", make: countCoinsProblem, buckets: ["countCoins"] },
    { label: "Bills and coins", make: billsCoinsProblem, buckets: ["billsCoins"] },
    { label: "Count up for change", make: changeProblem, buckets: ["change"] },
    { label: "Who has more money?", make: compareProblem, buckets: ["compare"] },
    { label: "Dollars and cents", make: dollarsCentsProblem, buckets: ["dollarsCents"] },
  ],
  requiredBuckets: [...MONEY_BUCKETS],
  test: moneyWordProblemsTest,
};

