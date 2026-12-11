const n=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import { gcd, money, pick, randInt } from "../../../shared/lib/math";\r
import { numberBlank, selectBlank, sentence, type TestQuestion } from "../../../shared/engine/types";\r
import type { Unit } from "../../../shared/units/types";\r
import { classroomQuestions, fishTankQuestion } from "./RatioLanguageTest";\r
import { candleShopQuestions } from "./UnitRateTest";\r
import { proportionQuestion, simplifyBaseQuestion } from "./TablesGraphsTest";\r
import { reverseSpeedQuestion, fenceCrewQuestion } from "./RateProblemsTest";\r
import { theaterSeatsQuestion, cookieGoalQuestion } from "./PercentTest";\r
import { rateDistanceQuestion } from "./ConversionsTest";\r
\r
// ---------- end-of-MODULE test: Ratio Lab ----------\r
// 20 questions, a few from each of the 6 units, cumulative across the whole\r
// module. Unlike every per-unit *Test.tsx (which deliberately mixes in\r
// diagrams, QA/QB color-coded text, and multiple-choice "sentence" questions\r
// for pedagogy and variety), this test strips most of that scaffolding out —\r
// almost every question is plain prose, free-type (\`number\`/\`ratio\`, never\r
// \`choice\`), medium or hard, and solvable using only the numbers stated in\r
// its own prompt. The one deliberate exception is the final 3 questions\r
// (Q7, Q18, Q20 by position): instead of a ChoiceStep ("pick the one\r
// correct full sentence" from 4 options), they're SentenceSteps — the\r
// student fills in just the 2 blanks that vary, each a small dropdown of\r
// options — same spirit as the per-unit tests' MC "sentence" questions, but\r
// without the full-sentence recognition shortcut.\r
//\r
// Cataloging every generator in the 6 unit tests against the "no diagram, no\r
// color, no choice, medium/hard, self-contained" bar turned up only 13\r
// qualifying questions (2-3 per unit, mostly medium) — the unit tests just\r
// weren't built with this bar in mind. So this file reuses those 13\r
// (imported from their unit's *Test.tsx, now exported for this purpose) and\r
// adds new generators to fill the gaps and add more hard-difficulty\r
// coverage, following the same disciplines as every other MM1 test:\r
// generate the final answer's building blocks FIRST so the arithmetic always\r
// lands clean, and every question independently restates its own scenario.\r
\r
// classroomQuestions is a non-leading [easy, medium] pair in its home unit\r
// test — only the medium half qualifies here.\r
const classroomSimplified = (): TestQuestion[] => [classroomQuestions()[1]];\r
\r
// ---- Ratio Language: new hard — a 3-category whole makes the "add them all\r
// up, then simplify" skill less obvious than a plain 2-number gcd.\r
const bookFairQuestion = (): TestQuestion[] => {\r
  let myst = randInt(2, 4);\r
  let comic = randInt(2, 4);\r
  let pic = randInt(2, 4);\r
  while (gcd(pic, myst + comic + pic) !== 1) {\r
    myst = randInt(2, 4);\r
    comic = randInt(2, 4);\r
    pic = randInt(2, 4);\r
  }\r
  const scale = randInt(2, 4);\r
  const [m, c, p] = [myst * scale, comic * scale, pic * scale];\r
  const total = m + c + p;\r
  return [\r
    {\r
      visual: null,\r
      difficulty: "hard",\r
      step: {\r
        kind: "ratio",\r
        prompt: \`A book fair sold \${m} mystery books, \${c} comic books, and \${p} picture books. What is the ratio of picture books to all the books sold, in simplest form?\`,\r
        answer: [pic, myst + comic + pic],\r
        tones: "none",\r
        equivalentHint: \`\${p}:\${total} is correct but not simplest form — divide both numbers by their greatest common factor.\`,\r
        hint: \`All the books = \${m} + \${c} + \${p}. Find the biggest number that divides both that total and \${p}.\`,\r
        explain: \`\${p} of the \${total} books are picture books. \${p}:\${total} simplifies to \${pic}:\${myst + comic + pic}.\`,\r
      },\r
    },\r
  ];\r
};\r
\r
// ---- Unit Rate: new hard — same "reduce to the base rate first" skill as\r
// UnitRateTest's cookieSaleQuestion (k2 is never a multiple of k1, so the\r
// stated numbers can't just be scaled directly — you must reduce first).\r
const factoryQuestion = (): TestQuestion[] => {\r
  let p = randInt(2, 4); // parts per base unit\r
  let q = randInt(2, 5); // hours per base unit\r
  while (gcd(p, q) !== 1) {\r
    p = randInt(2, 4);\r
    q = randInt(2, 5);\r
  }\r
  const k1 = randInt(3, 5);\r
  let k2 = randInt(6, 9);\r
  while (k2 % k1 === 0) k2 = randInt(6, 9);\r
  const parts1 = p * k1;\r
  const hours1 = q * k1;\r
  const targetParts = p * k2;\r
  const answer = q * k2;\r
  return [\r
    {\r
      visual: null,\r
      difficulty: "hard",\r
      step: {\r
        kind: "number",\r
        prompt: \`A factory produces \${parts1} parts every \${hours1} hours, working at a constant rate. At that rate, how many hours would it take to produce \${targetParts} parts?\`,\r
        answer,\r
        suffix: "hours",\r
        hint: \`First reduce \${parts1}:\${hours1} to parts per hour, then scale that rate to match \${targetParts} parts.\`,\r
        explain: \`\${parts1} parts in \${hours1} hours reduces to \${p} parts every \${q} hours. Scaling that up to \${targetParts} parts takes \${answer} hours.\`,\r
      },\r
    },\r
  ];\r
};\r
\r
// ---- Position 7: new SentenceStep, medium — same better-buy comparison\r
// skill as RateProblemsTest's betterBuyQuestion/UnitRateTest's\r
// juiceBottlesQuestion, but the student fills in just the two blanks that\r
// vary (which store, and its unit price) instead of recognizing one whole\r
// pre-written sentence. The third distractor (summed price) is a genuine\r
// "added instead of compared" mistake, never a formatting trap.\r
const goods = ["bottles of water", "granola bars", "pencils", "packs of gum"];\r
const betterBuySentenceQuestion = (): TestQuestion[] => {\r
  const item = pick(goods);\r
  const prices = [0.25, 0.5, 0.75, 1.25, 1.5, 1.75, 2.25, 2.5];\r
  const u1 = pick(prices);\r
  let u2 = pick(prices);\r
  while (u1 === u2) u2 = pick(prices);\r
  const n1 = randInt(3, 8);\r
  let n2 = randInt(3, 10);\r
  while (n1 === n2) n2 = randInt(3, 10);\r
  const p1 = u1 * n1;\r
  const p2 = u2 * n2;\r
  const aIsBetter = u1 < u2;\r
  const betterPrice = Math.min(u1, u2);\r
  return [\r
    {\r
      visual: null,\r
      difficulty: "medium",\r
      step: sentence(\r
        {\r
          prompt: \`Store A sells \${n1} \${item} for \${money(p1)}. Store B sells \${n2} \${item} for \${money(p2)}. Fill in both blanks to correctly identify the better buy. If the price isn't a whole dollar amount, write it with two decimal places (like 1.50).\`,\r
          hint: "Find the price per item at each store, then compare.",\r
          explain: \`\${money(p1)} ÷ \${n1} and \${money(p2)} ÷ \${n2} give the two unit prices — \${aIsBetter ? "Store A" : "Store B"}'s is lower, at \${money(betterPrice)} per item.\`,\r
        },\r
        "Store ",\r
        selectBlank(aIsBetter ? "A" : "B", [aIsBetter ? "B" : "A"]),\r
        " is the better buy, at $",\r
        numberBlank(betterPrice, true),\r
        " per item."\r
      ),\r
    },\r
  ];\r
};\r
\r
// ---- Rate Problems: new hard — a unit-conversion step (hours → minutes)\r
// threaded through a rate problem.\r
const conveyorBeltQuestion = (): TestQuestion[] => {\r
  const rate = pick([8, 10, 12, 15, 20, 24]); // feet per minute\r
  const hours = pick([1, 2, 3]);\r
  const minutes = hours * 60;\r
  const answer = rate * minutes;\r
  return [\r
    {\r
      visual: null,\r
      difficulty: "hard",\r
      step: {\r
        kind: "number",\r
        prompt: \`A conveyor belt moves at a constant rate of \${rate} feet per minute. How many feet does it move in \${hours} hour\${hours === 1 ? "" : "s"}?\`,\r
        answer,\r
        suffix: "feet",\r
        hint: \`First change \${hours} hour\${hours === 1 ? "" : "s"} into minutes, then multiply by \${rate}.\`,\r
        explain: \`\${hours} hour\${hours === 1 ? "" : "s"} = \${minutes} minutes. \${rate} × \${minutes} = \${answer} feet.\`,\r
      },\r
    },\r
  ];\r
};\r
\r
// ---- Rate Problems: new medium — straightforward scale-up, fresh scenario.\r
const waterTankQuestion = (): TestQuestion[] => {\r
  const rate = randInt(3, 9); // gallons\r
  const time = randInt(2, 5); // minutes\r
  const scale = randInt(2, 5);\r
  const newTime = time * scale;\r
  const answer = rate * scale;\r
  return [\r
    {\r
      visual: null,\r
      difficulty: "medium",\r
      step: {\r
        kind: "number",\r
        prompt: \`A water tank fills at a constant rate of \${rate} gallons every \${time} minutes. How many gallons does it fill in \${newTime} minutes?\`,\r
        answer,\r
        suffix: "gallons",\r
        hint: \`\${newTime} is \${scale} times \${time}, so the gallons are also \${scale} times as much.\`,\r
        explain: \`\${newTime} ÷ \${time} = \${scale}, so \${rate} × \${scale} = \${answer} gallons.\`,\r
      },\r
    },\r
  ];\r
};\r
\r
// ---- Percent: new hard — percent-of-a-percent, two layers of the 10%-block\r
// strategy. W is a multiple of 100 so both layers divide cleanly by 10.\r
const bakeryPercentQuestion = (): TestQuestion[] => {\r
  const W = randInt(2, 9) * 100; // loaves baked\r
  const p = pick([20, 30, 40, 60, 70, 80, 90]);\r
  const morningSold = (W / 10) * (p / 10);\r
  const q = pick([20, 30, 40, 60, 70, 80, 90]);\r
  const sourdough = (morningSold / 10) * (q / 10);\r
  return [\r
    {\r
      visual: null,\r
      difficulty: "hard",\r
      step: {\r
        kind: "number",\r
        prompt: \`A bakery baked \${W} loaves of bread. \${p}% of them sold in the morning. Of the loaves sold in the morning, \${q}% were sourdough. How many sourdough loaves sold in the morning?\`,\r
        answer: sourdough,\r
        suffix: "loaves",\r
        hint: \`First find \${p}% of \${W} (the loaves sold in the morning). Then find \${q}% of that number.\`,\r
        explain: \`\${p}% of \${W} is \${morningSold}. \${q}% of \${morningSold} is \${sourdough}.\`,\r
      },\r
    },\r
  ];\r
};\r
\r
// ---- Unit Conversions: new hard — a rate step (multiply) plus a conversion\r
// step. States the conversion fact itself, so no recalled unit knowledge is needed.\r
const truckLoadQuestion = (): TestQuestion[] => {\r
  const poundsPerBox = randInt(2, 5);\r
  const boxes = randInt(3, 6);\r
  const totalPounds = poundsPerBox * boxes;\r
  const answer = totalPounds * 16;\r
  return [\r
    {\r
      visual: null,\r
      difficulty: "hard",\r
      step: {\r
        kind: "number",\r
        prompt: \`A truck carries \${boxes} boxes, each weighing \${poundsPerBox} pounds. How many OUNCES is that in total? (1 pound = 16 ounces.)\`,\r
        answer,\r
        suffix: "ounces",\r
        hint: \`First find the total pounds (\${poundsPerBox} × \${boxes}), then convert pounds to ounces.\`,\r
        explain: \`\${poundsPerBox} × \${boxes} = \${totalPounds} pounds. \${totalPounds} × 16 = \${answer} ounces.\`,\r
      },\r
    },\r
  ];\r
};\r
\r
// ---- Position 18: new SentenceStep, hard — same multiply-vs-divide-and-why\r
// reasoning as ConversionsTest's smallerUnitReasoningQuestion/\r
// biggerUnitReasoningQuestion, merged into one generator (random direction)\r
// and converted to two fill-in blanks instead of a full pre-written sentence.\r
const conversionFacts = [\r
  { bigs: "feet", smalls: "inches", f: 12 },\r
  { bigs: "yards", smalls: "feet", f: 3 },\r
  { bigs: "pounds", smalls: "ounces", f: 16 },\r
  { bigs: "meters", smalls: "centimeters", f: 100 },\r
  { bigs: "gallons", smalls: "quarts", f: 4 },\r
];\r
const unitConversionSentenceQuestion = (): TestQuestion[] => {\r
  const c = pick(conversionFacts);\r
  const toSmaller = Math.random() < 0.5;\r
  const fromUnit = toSmaller ? c.bigs : c.smalls;\r
  const toUnit = toSmaller ? c.smalls : c.bigs;\r
  const sizeWord = toSmaller ? "smaller" : "bigger";\r
  const opCorrect = toSmaller ? "multiply" : "divide";\r
  const opWrong = toSmaller ? "divide" : "multiply";\r
  const numCorrect = toSmaller ? "bigger" : "smaller";\r
  const numWrong = toSmaller ? "smaller" : "bigger";\r
  return [\r
    {\r
      visual: null,\r
      difficulty: "hard",\r
      step: sentence(\r
        {\r
          prompt: \`Converting \${fromUnit} to \${toUnit} (a \${sizeWord} unit), fill in both blanks to correctly describe what to do and why.\`,\r
          hint:\r
            toSmaller\r
              ? "A smaller unit means you need MORE of them to describe the same amount."\r
              : "A bigger unit means you need FEWER of them to describe the same amount.",\r
          explain:\r
            toSmaller\r
              ? \`Going to a smaller unit, you need more of them: multiply by \${c.f}.\`\r
              : \`Going to a bigger unit, you need fewer of them: divide by \${c.f}.\`,\r
        },\r
        "You ",\r
        selectBlank(opCorrect, [opWrong]),\r
        \` by \${c.f}, because a \${sizeWord} unit needs a \`,\r
        selectBlank(numCorrect, [numWrong]),\r
        " number."\r
      ),\r
    },\r
  ];\r
};\r
\r
// ---- Position 20: new SentenceStep, medium — same "find each rate, then\r
// compare" skill as TablesGraphsTest's fasterRateQuestion. Earlier draft had\r
// blank2 as a faster/slower dropdown alongside the team-name blank, but\r
// "Team A is faster" and "Team B is slower" are both equally true statements\r
// about the same fact — two valid answers for one supposedly-unique slot.\r
// Fixed by replacing that blank with the faster team's actual per-minute\r
// rate (a free-typed number): exactly one team and exactly one rate are\r
// correct, no symmetric rephrasing possible. Rates are generated directly as\r
// clean integers (not derived via LCM scaling), then scaled up by a random\r
// per-team multiplier for the stated numbers, so the per-minute rate still\r
// has to be computed, not just read off.\r
const fasterRateSentenceQuestion = (): TestQuestion[] => {\r
  const rateA = randInt(2, 8); // balloons per minute\r
  let rateB = randInt(2, 8);\r
  while (rateB === rateA) rateB = randInt(2, 8);\r
  const mA = randInt(2, 5);\r
  const mB = randInt(2, 5);\r
  const balloonsA = rateA * mA;\r
  const balloonsB = rateB * mB;\r
  const aFaster = rateA > rateB;\r
  const fasterTeam = aFaster ? "A" : "B";\r
  const fasterRate = aFaster ? rateA : rateB;\r
  return [\r
    {\r
      visual: null,\r
      difficulty: "medium",\r
      step: sentence(\r
        {\r
          prompt: \`Team A inflates \${balloonsA} balloons every \${mA} minutes. Team B inflates \${balloonsB} balloons every \${mB} minutes. Fill in both blanks to correctly compare their speeds.\`,\r
          hint: "Find each team's balloons-per-minute rate, then compare.",\r
          explain: \`Team A: \${balloonsA} ÷ \${mA} = \${rateA} balloons per minute. Team B: \${balloonsB} ÷ \${mB} = \${rateB} balloons per minute. Team \${fasterTeam} is faster.\`,\r
        },\r
        "Team ",\r
        selectBlank(fasterTeam, [fasterTeam === "A" ? "B" : "A"]),\r
        " is faster, at ",\r
        numberBlank(fasterRate),\r
        " balloons per minute."\r
      ),\r
    },\r
  ];\r
};\r
\r
// Flattened question count — the \`questions\` array below is generator\r
// FUNCTIONS, and one of them (candleShopQuestions) returns 2 questions, so\r
// \`questions.length\` (19) doesn't equal the real total (20). Exported\r
// separately rather than computed by actually calling every generator, which\r
// would burn a random draw from each just to count them.\r
export const MODULE_TEST_TOTAL = 20;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: [\r
    // Ratio Language\r
    classroomSimplified,\r
    fishTankQuestion,\r
    bookFairQuestion,\r
    // Unit Rate\r
    candleShopQuestions,\r
    factoryQuestion,\r
    // Position 7: sentence fill-in-the-blank\r
    betterBuySentenceQuestion,\r
    // Tables & Graphs\r
    proportionQuestion,\r
    simplifyBaseQuestion,\r
    // Rate Problems\r
    reverseSpeedQuestion,\r
    fenceCrewQuestion,\r
    conveyorBeltQuestion,\r
    waterTankQuestion,\r
    // Percent\r
    theaterSeatsQuestion,\r
    cookieGoalQuestion,\r
    bakeryPercentQuestion,\r
    // Unit Conversions\r
    rateDistanceQuestion,\r
    // Position 18: sentence fill-in-the-blank\r
    unitConversionSentenceQuestion,\r
    truckLoadQuestion,\r
    // Position 20: sentence fill-in-the-blank\r
    fasterRateSentenceQuestion,\r
  ],\r
  // Passes at 5 stars.\r
  passScore: 19,\r
};\r
`;export{n as default};
