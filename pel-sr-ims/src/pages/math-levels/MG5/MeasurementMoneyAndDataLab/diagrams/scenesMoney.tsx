import type { ReactNode } from "react";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { B, C, G, Br, BLUE, ORANGE, VIOLET, GREEN, BROWN, COIN, CoinWord, MoneyNode, Pic, Say, coinName, sizeOf, valueOf, type CoinKind, type MoneyKind } from "./mmd";
import type { Built } from "./scenesLength";

/*
 * Unit 5 (money) step-by-step pictures.
 *   - Decision 8 (Watch): the coins slide into order, biggest first, then count
 *     on (the Check, Practice and Test let the student move the coins too:
 *     CoinTray.tsx).
 *   - Decision 3: teach "$7 and 45¢" AND the dot ($7.45), and $1.25 = 125¢ with
 *     hundreds, tens and ones (1 dollar = 100¢, 2 dimes = 20¢, 5 pennies = 5¢).
 */

/** Scattered spots for up to 10 pieces on a 340 × 150 stage (centers). */
export const SCATTER: [number, number][] = [
  [50, 30],
  [170, 92],
  [270, 30],
  [112, 112],
  [225, 120],
  [305, 92],
  [40, 116],
  [160, 26],
  [215, 64],
  [96, 70],
];

/** Biggest first: bills, quarters, dimes, nickels, pennies (a stable sort). */
export const sortMoney = <T extends { k: MoneyKind; i: number }>(list: T[]): T[] => {
  const ord: MoneyKind[] = ["b5", "b1", "q", "d", "n", "p"];
  return [...list].sort((x, y) => ord.indexOf(x.k) - ord.indexOf(y.k) || x.i - y.i);
};

/** Where the j-th piece of a sorted row sits (center x): 44 px apart, a gap after every 5. */
export const rowX = (j: number, x0 = 30) => x0 + j * 44 + Math.floor(j / 5) * 14;

const total = (list: MoneyKind[]) => list.reduce((s, k) => s + valueOf(k), 0);
const cents = (n: number) => `${n}¢`;
const words = (k: CoinKind, n: number) => (n === 1 ? COIN[k].one[0].toUpperCase() + COIN[k].one.slice(1) : COIN[k].many[0].toUpperCase() + COIN[k].many.slice(1));
const toneOf = (k: CoinKind) => ({ q: BLUE, d: ORANGE, n: "var(--mmd-teal, #0d9488)", p: BROWN })[k];

function coinPiece(sc: Scene, id: string, k: MoneyKind, cx: number, cy: number, o: { blank?: boolean; hide?: boolean; delay?: number } = {}) {
  const { w, h } = sizeOf(k);
  sc.txt(id, cx, cy - h / 2, <MoneyNode kind={k} blank={o.blank} />, { w, h, hide: o.hide, delay: o.delay });
}
const moveTo = (sc: Scene, id: string, k: MoneyKind, cx: number, cy: number, delay = 0) => sc.set(id, { x: cx, y: cy - sizeOf(k).h / 2, delay });

/**
 * "Biggest coins first": a mixed pile slides into order, then count on group by
 * group (25, 50, 60, 70, 75, 76, 77). `at.groups[k]` is the step that counts kind k.
 */
export function coinsFrames(list: CoinKind[]): Built<"ask" | "sort" | "end"> & { groups: Partial<Record<CoinKind, number>>; total: number } {
  const sc = new Scene(340, 150);
  list.forEach((k, i) => coinPiece(sc, `c${i}`, k, SCATTER[i][0], SCATTER[i][1]));
  const ask = sc.snap("How much money is here?");
  const sorted = sortMoney(list.map((k, i) => ({ k: k as MoneyKind, i })));
  sorted.forEach((c, j) => moveTo(sc, `c${c.i}`, c.k, rowX(j), 66, j * 150));
  const sort = sc.snap("Put the biggest coins first.");
  let tot = 0;
  let j = 0;
  const groups: Partial<Record<CoinKind, number>> = {};
  for (const k of ["q", "d", "n", "p"] as CoinKind[]) {
    const grp = sorted.filter((c) => c.k === k);
    if (!grp.length) continue;
    const said: number[] = [];
    grp.forEach((_, g) => {
      tot += COIN[k].v;
      said.push(tot);
      sc.txt(`t${j}`, rowX(j), 98, <Say size={14} color={VIOLET}>{tot}</Say>, { delay: g * 700 });
      j++;
    });
    groups[k] = sc.snap(
      <>
        <CoinWord kind={k}>{words(k, grp.length)}</CoinWord>: {said.join(", ")}.
      </>
    );
  }
  const end = sc.snap(
    <>
      {list.length} coins. <C>{cents(tot)}</C>. Count what each coin is worth.
    </>,
    {
      work: (
        <>
          {sorted.map((c, i) => (
            <span key={i}>
              {i > 0 && " + "}
              <CoinWord kind={c.k as CoinKind}>{COIN[c.k as CoinKind].v}</CoinWord>
            </span>
          ))}{" "}
          = <C>{cents(tot)}</C>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: { ask, sort, end }, groups, total: tot };
}

/** Bills and coins: bills first ($5, $6, $7), then coins (25¢, 35¢, 45¢): "$7 and 45¢", and "$7.45". */
export function billsFrames(bills: (1 | 5)[], coins: CoinKind[], dot = true): Built<"ask" | "sort" | "bills" | "coins" | "and" | "dot"> & { dollars: number; cents: number } {
  const sc = new Scene(340, 160);
  const all: MoneyKind[] = [...bills.map((b) => (b === 5 ? "b5" : "b1") as MoneyKind), ...coins];
  all.forEach((k, i) => coinPiece(sc, `m${i}`, k, SCATTER[i][0], SCATTER[i][1] + 6));
  const ask = sc.snap("How much money is here?");
  const sb = sortMoney(all.map((k, i) => ({ k, i })).filter((c) => c.k === "b1" || c.k === "b5"));
  const scn = sortMoney(all.map((k, i) => ({ k, i })).filter((c) => c.k !== "b1" && c.k !== "b5"));
  const bx = (j: number) => 52 + j * 76;
  sb.forEach((c, j) => moveTo(sc, `m${c.i}`, c.k, bx(j), 30, j * 150));
  scn.forEach((c, j) => moveTo(sc, `m${c.i}`, c.k, rowX(j, 40), 104, 450 + j * 150));
  const sort = sc.snap(
    <>
      <G>Bills</G> first, then coins. Biggest first.
    </>
  );
  let d = 0;
  const saidB: string[] = [];
  sb.forEach((c, j) => {
    d += valueOf(c.k) / 100;
    saidB.push(`$${d}`);
    sc.txt(`tb${j}`, bx(j), 50, <Say size={14} color={GREEN}>{`$${d}`}</Say>, { delay: j * 700 });
  });
  const billsStep = sc.snap(
    <>
      <G>Bills</G>: {saidB.join(", ")}.
    </>
  );
  let c = 0;
  const saidC: string[] = [];
  scn.forEach((p, j) => {
    c += valueOf(p.k);
    saidC.push(cents(c));
    sc.txt(`tc${j}`, rowX(j, 40), 128, <Say size={14} color={VIOLET}>{cents(c)}</Say>, { delay: j * 700 });
  });
  const coinsStep = sc.snap(`Coins: ${saidC.join(", ")}.`);
  const and = sc.snap(
    <>
      <G>{`$${d}`}</G> and <C>{cents(c)}</C>.
    </>,
    {
      work: (
        <>
          <G>{`$${d}`}</G> and <C>{cents(c)}</C>
        </>
      ),
    }
  );
  let dotStep = and;
  if (dot) {
    const dd = `$${d}.${String(c).padStart(2, "0")}`;
    dotStep = sc.snap(`We can also write ${dd}. The dot comes between the dollars and the cents.`, {
      work: (
        <>
          <G>{`$${d}`}</G> and <C>{cents(c)}</C> = <G>{`$${d}`}</G>.<C>{String(c).padStart(2, "0")}</C>
        </>
      ),
    });
  }
  return { frames: sc.frames, at: { ask, sort, bills: billsStep, coins: coinsStep, and, dot: dotStep }, dollars: d, cents: c };
}

/**
 * "Dollars to cents" (decision 3): $1.25 = 125¢ with hundreds, tens and ones:
 * the $1 bill is 100¢ (a hundred), 2 dimes are 20¢ (2 tens), 5 pennies are 5¢ (5 ones).
 */
export function dollarsCentsFrames(dollars: number, dimes: number, pennies: number): Built<"ask" | "dollar" | "dimes" | "pennies" | "add"> {
  const sc = new Scene(340, 170);
  const amt = `$${dollars}.${dimes}${pennies}`;
  const c = dollars * 100 + dimes * 10 + pennies;
  sc.txt("amt", 170, 4, <Say size={24}>{amt}</Say>);
  for (let i = 0; i < dollars; i++) coinPiece(sc, `b${i}`, "b1", 50 + i * 72, 66);
  for (let i = 0; i < dimes; i++) coinPiece(sc, `d${i}`, "d", 50 + dollars * 72 + 4 + i * 38 + Math.floor(i / 5) * 10, 66);
  const px0 = 50 + dollars * 72 + 4 + dimes * 38 + 16;
  for (let i = 0; i < pennies; i++) coinPiece(sc, `p${i}`, "p", px0 + i * 38 + Math.floor(i / 5) * 10, 66);
  const ask = sc.snap(`This is ${amt}. How many cents is that?`);
  sc.txt("v100", 50 + ((dollars - 1) * 72) / 2, 94, <Say size={16} color={GREEN}>{`${dollars * 100}¢`}</Say>);
  const dollar = sc.snap(
    <>
      <G>{dollars === 1 ? "$1 is 100¢" : `$${dollars} is ${dollars * 100}¢`}</G>. {dollars === 1 ? "That is like 1 hundred." : `That is like ${dollars} hundreds.`}
    </>,
    { work: <G>{`$${dollars} = ${dollars * 100}¢`}</G> }
  );
  const dx = 50 + dollars * 72 + 4 + ((dimes - 1) * 38) / 2;
  if (dimes > 0) sc.txt("v10", dx, 94, <Say size={16} color={ORANGE}>{`${dimes * 10}¢`}</Say>);
  // Round 1 MMC1-10: a 0 is a real place ($1.05 has no dimes: 0 tens).
  const dimesStep = sc.snap(
    dimes === 0 ? (
      <>
        <B>No dimes</B>. That is 0 tens.
      </>
    ) : (
      <>
        <B>{`${dimes} ${dimes === 1 ? "dime is" : "dimes are"} ${dimes * 10}¢`}</B>. That is like {dimes} {dimes === 1 ? "ten" : "tens"}.
      </>
    )
  );
  if (pennies > 0) sc.txt("v1", px0 + ((pennies - 1) * 38) / 2, 94, <Say size={16} color={BROWN}>{`${pennies}¢`}</Say>);
  const penniesStep = sc.snap(
    pennies === 0 ? (
      <>
        <Br>No pennies</Br>. That is 0 ones.
      </>
    ) : (
      <>
        <Br>{`${pennies} ${pennies === 1 ? "penny is" : "pennies are"} ${pennies}¢`}</Br>. That is like {pennies} {pennies === 1 ? "one" : "ones"}.
      </>
    )
  );
  sc.txt("sum", 170, 124, <Say size={20}><G>{dollars * 100}</G> + <B>{dimes * 10}</B> + <Br>{pennies}</Br> = <C>{`${c}¢`}</C></Say>);
  const add = sc.snap(
    <>
      {dollars * 100} + {dimes * 10} + {pennies} = <C>{c}</C>. {amt} is <C>{`${c}¢`}</C>.
    </>,
    { work: <>{amt} = <C>{`${c}¢`}</C></> }
  );
  return { frames: sc.frames, at: { ask, dollar, dimes: dimesStep, pennies: penniesStep, add } };
}

/** Two people's coins in rows (rows of 5), counted, then compared. */
export function twoPursesFrames(
  top: { who: string; coins: CoinKind[] },
  bot: { who: string; coins: CoinKind[] }
): Built<"ask" | "countTop" | "countBot" | "compare"> & { totals: [number, number] } {
  const sc = new Scene(340, 170);
  const row = (p: { who: string; coins: CoinKind[] }, y: number, tag: string) => {
    sc.txt(`${tag}N`, 28, y - 9, <Say size={15}>{p.who}</Say>);
    p.coins.forEach((k, i) => coinPiece(sc, `${tag}${i}`, k, 76 + i * 44 + Math.floor(i / 5) * 12, y));
  };
  row(top, 30, "a");
  row(bot, 112, "b");
  const nCoins = (n: number) => `${n} ${n === 1 ? "coin" : "coins"}`;
  const ask = sc.snap(`${top.who} has ${nCoins(top.coins.length)}. ${bot.who} has ${nCoins(bot.coins.length)}. Who has more money?`);
  const count = (p: { who: string; coins: CoinKind[] }, y: number, tag: string) => {
    let t = 0;
    const said: number[] = [];
    p.coins.forEach((k, i) => {
      t += COIN[k].v;
      said.push(t);
      sc.txt(`${tag}t${i}`, 76 + i * 44 + Math.floor(i / 5) * 12, y + 26, <Say size={13} color={toneOf(k)}>{t}</Say>, { delay: i * 600 });
    });
    return { t, said };
  };
  const ta = count(top, 30, "a");
  const kindsA = [...new Set(top.coins)];
  const countTop = sc.snap(
    <>
      {top.who}: {ta.said.join(", ")}. That is {kindsA.length === 1 ? <CoinWord kind={kindsA[0]}>{cents(ta.t)}</CoinWord> : <C>{cents(ta.t)}</C>}.
    </>
  );
  const tb = count(bot, 112, "b");
  const kindsB = [...new Set(bot.coins)];
  const countBot = sc.snap(
    <>
      {bot.who}: {tb.said.join(", ")}. That is {kindsB.length === 1 ? <CoinWord kind={kindsB[0]}>{cents(tb.t)}</CoinWord> : <C>{cents(tb.t)}</C>}.
    </>
  );
  const more = ta.t > tb.t ? top : bot;
  const fewerCoins = more.coins.length < (more === top ? bot : top).coins.length;
  const compare = sc.snap(`${more.who} has more money${fewerCoins ? `, with fewer coins!` : "."}`, {
    work: `${cents(Math.max(ta.t, tb.t))} > ${cents(Math.min(ta.t, tb.t))}`,
  });
  return { frames: sc.frames, at: { ask, countTop, countBot, compare }, totals: [ta.t, tb.t] };
}

/** "Count up for change": the price, pay with $1 (100¢); count up with coins to 100; the coins added are the change. */
export function changeFrames(price: number, adds: CoinKind[], toy = "🧸", who = "Ana", what = "A toy"): Built<"ask" | "start" | "first" | "last" | "change"> {
  const sc = new Scene(340, 170);
  sc.txt("toy", 44, 4, <Pic size={44}>{toy}</Pic>);
  sc.txt("tag", 44, 58, <Say size={14}>{cents(price)}</Say>);
  coinPiece(sc, "bill", "b1", 282, 28);
  adds.forEach((k, i) => coinPiece(sc, `a${i}`, k, 250 + (i % 2) * 50, 110 + Math.floor(i / 2) * 6, { hide: true }));
  const ask = sc.snap(`${what} costs ${cents(price)}. ${who} pays with $1. What is her change?`);
  sc.txt("b100", 282, 50, <Say size={13} color={GREEN}>= 100¢</Say>);
  sc.txt("n0", 44, 130, <Say size={15} color={VIOLET}>{price}</Say>);
  const start = sc.snap(`$1 is 100¢. Start at ${price}. Count up.`);
  let v = price;
  const steps: number[] = [];
  adds.forEach((k, i) => {
    v += COIN[k].v;
    const x = 100 + i * 52;
    moveTo(sc, `a${i}`, k, x, 100);
    sc.set(`a${i}`, { hide: false });
    sc.txt(`n${i + 1}`, x, 130, <Say size={15} color={toneOf(k)}>{v}</Say>, { delay: 900 });
    steps.push(
      sc.snap(
        <>
          Add a <CoinWord kind={k}>{coinName(k, 1)}</CoinWord>: {v}.
        </>
      )
    );
  });
  const ch = 100 - price;
  const change = sc.snap(
    <>
      Her change is{" "}
      {adds.map((k, i) => (
        <span key={i}>
          {i > 0 && " + "}
          <CoinWord kind={k}>{cents(COIN[k].v)}</CoinWord>
        </span>
      ))}{" "}
      = <C>{cents(ch)}</C>.
    </>,
    {
      work: (
        <>
          100 − {price} = <C>{cents(ch)}</C>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: { ask, start, first: steps[0], last: steps[steps.length - 1], change } };
}

/** A still row of money (Practice / Test pictures where the coins don't move). */
export function moneyRowNode(list: MoneyKind[], blank = false): ReactNode {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
      {list.map((k, i) => (
        <span key={i} style={{ marginRight: (i + 1) % 5 === 0 ? 10 : 0 }}>
          <MoneyNode kind={k} blank={blank} />
        </span>
      ))}
    </div>
  );
}

export { total as moneyTotal };
