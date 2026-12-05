import { pick, randInt, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { coinName, type CoinKind, type MoneyKind } from "../diagrams/mmd";
import { CoinTray } from "../diagrams/CoinTray";
import { cents2, coinHandful, coinTotal, dollarsCentsDraw, dollarsText, noRepeat, pursesDraw } from "../logic";

// ---------- Unit 5 Test: Money ----------
// Self-contained (never imports the unit file). Plain words; coins show no values (decision 4).

/** Count a handful of coins (blank coins the student may move). */
const countCoinsQuestionOnce = (): TestQuestion[] => {
  const list = coinHandful(4, 7);
  const tot = coinTotal(list);
  return [
    {
      visual: <CoinTray items={list} blank label="Coins" />,
      difficulty: "medium",
      step: { kind: "number", prompt: "How much money is here? ☐¢", hint: "", explain: `${tot}¢.`, answer: tot },
    },
  ];
};

/** Bills and coins: how many dollars, or pick the amount with a dot. */
export const billsCoinsQuestion = (pickDot: boolean): TestQuestion[] => {
  const bills = shuffle([pick([1, 5] as const), ...Array.from({ length: randInt(1, 3) }, () => 1 as const)]);
  const coins = coinHandful(3, 5);
  const items: MoneyKind[] = shuffle([...bills.map((b) => (b === 5 ? "b5" : "b1") as MoneyKind), ...coins]);
  const d = bills.reduce<number>((s, b) => s + b, 0);
  const c = coinTotal(coins);
  const right = dollarsText(d, c);
  return [
    {
      visual: <CoinTray items={items} blank label="Bills and coins" />,
      difficulty: "hard",
      step: pickDot
        ? choice({ prompt: "How much money is here?", hint: "", explain: `$${d} and ${c}¢ is ${right}.` }, right, [`$${d}${cents2(c)}`, `$${bills.length}.${cents2(c)}`].filter((x) => x !== right))
        : { kind: "number", prompt: "How many dollars do the bills make? $☐", hint: "", explain: `$${d}.`, answer: d },
    },
  ];
};

/** Count up for change from $1 (words only). */
export const changeQuestion = (pool?: 0 | 1): TestQuestion[] => {
  // Round 1 MMC1-20: the Test's two change questions draw from different prices.
  const price = pool === 0 ? 5 * randInt(11, 14) : pool === 1 ? 5 * randInt(15, 19) : 5 * randInt(11, 19);
  const it = pick(["A toy", "A pencil box", "An apple", "A ball"]);
  const who = pick(["Ana", "Mia", "Zoe"]);
  return [
    {
      visual: null,
      difficulty: "hard",
      step: { kind: "number", prompt: `${it} costs ${price}¢. ${who} pays with $1. How much change does she get? ☐¢`, hint: "", explain: `100 − ${price} = ${100 - price}.`, answer: 100 - price },
    },
  ];
};

const say = (coins: CoinKind[]) => `${coins.length} ${coinName(coins[0], coins.length)}`;

/** More coins is not always more money (words only). */
export const compareQuestion = (dir?: "more" | "fewer"): TestQuestion[] => {
  // Round 1 MMC1-01: more coins wins about half the time; the first or the second name wins.
  const [many, few] = pursesDraw(dir);
  const [p1, p2] = pick([
    ["Sam", "Mia"],
    ["Ben", "Ana"],
  ] as const);
  const [c1, c2] = Math.random() < 0.5 ? [many, few] : [few, many];
  const winner = coinTotal(c1) > coinTotal(c2) ? p1 : p2;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: choice({ prompt: `${p1} has ${say(c1)}. ${p2} has ${say(c2)}. Who has more money?`, hint: "", explain: `${p1}: ${coinTotal(c1)}¢. ${p2}: ${coinTotal(c2)}¢.` }, winner, [winner === p1 ? p2 : p1]),
    },
  ];
};

/** $ and ¢ (decision 3): $1.35 = 135¢, either way. */
export const dollarsCentsQuestion = (toCents: boolean): TestQuestion[] => {
  // Round 1 MMC1-10: zeros too ($1.05, $2.50).
  const { d, dimes, pennies } = dollarsCentsDraw();
  const c = d * 100 + dimes * 10 + pennies;
  const amt = dollarsText(d, dimes * 10 + pennies);
  const dropZero = dimes === 0 ? `$${d}.${pennies}` : pennies === 0 ? `$${d}.0${dimes}` : `$${dimes}${pennies}.${d}`;
  return [
    {
      visual: null,
      difficulty: "medium",
      step: toCents
        ? { kind: "number", prompt: `How many cents is ${amt}? ☐¢`, hint: "", explain: `${amt} = ${c}¢.`, answer: c }
        : choice({ prompt: `Which one is the same as ${c}¢?`, hint: "", explain: `${c}¢ = ${amt}.` }, amt, [`$${c}`, dropZero].filter((x, k, a) => x !== amt && a.indexOf(x) === k)),
    },
  ];
};

/** Round 2: the two in a sitting are never the same question (noRepeat). */
export const countCoinsQuestion = noRepeat(countCoinsQuestionOnce);

export const moneyWordProblemsTest: Unit["test"] = {
  questions: [
    () => countCoinsQuestion(),
    () => countCoinsQuestion(),
    () => billsCoinsQuestion(false),
    () => billsCoinsQuestion(true),
    () => changeQuestion(0),
    () => changeQuestion(1),
    // One where more coins is more money, one where fewer coins is (round 1 MMC1-01 / MMC1-20).
    () => compareQuestion("more"),
    () => compareQuestion("fewer"),
    () => dollarsCentsQuestion(true),
    () => dollarsCentsQuestion(false),
  ],
  passScore: 9,
};
