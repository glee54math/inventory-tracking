# MG8 Multiplicative Comparison & Word Problems: build plan (2026-12-12)

Replaces the pre-rules plan (kept as `plan-2026-old.md`). Sources, in order:
`_planning/reviews/MG8_MultiplicativeComparisonAndWordProblemsLab/look-2026-12-11.md`, the approved
mockup (`.../mockup/index.html`) and Mr. Lee's answers (`.../mockup/answers.json`, saved 2026-12-12).

- **Level / slot:** MG8 · `MG8_MultiplicativeComparisonAndWordProblemsLab` (shell file and export unchanged, so
  `levelSubsections.ts` needs no change). Wrapper class `mcwp-lab`.
- **Grade:** 4 (4th and up band: readers). Any age at grade-4 level, first time with "times as many", letters
  for unknowns and remainders, alone on an iPad, read-aloud on, iPad keyboard (no number pad).
- **Standards:** 4.OA.1 (Unit 1), 4.OA.2 (Unit 2), 4.OA.3 (Units 3–4).
- **Needs (LAB_NEEDS, lead-owned):** MG7 Division & Word Problems, MG8 Dividing Bigger Numbers (already listed).
  The × side also leans on MG7 Multiplying Bigger Numbers (2-digit × 1-digit, "Is it about right?"); the lead
  may add it.
- **English:** `english-for-math/grade-4.md` + `grade-3.md` (☐ is "the blank"), traps §2 (letters n, k, p,
  w, s, h; "Call it n."), §4 (times as many vs more than), §8, §9 (no keywords).

## Mr. Lee's answers (2026-12-12)

| Card | Pick | What it means in the build |
|---|---|---|
| 1 Main picture | A | Unit 1 Watch: MG7's bags of dots turn into blocks (each bag one block), then bars alone for the rest of the lab. |
| 2 Colors | A | One amount (one block) orange, "how many times" blue, total violet, an added piece green, taken away a red slash, the unknown a dashed grey "?". |
| 3 Letter place | A | Stories "4 × 3 = n"; reading questions use "35 = 5 × 7", with one Watch line "= means the same as." |
| 4 Both readings | A | "Turn it" (5 × 7 = 7 × 5) in the Watch and one Practice kind. **Turned × is marked wrong when the student WRITES an equation** (note u3 below wins over 4A's "accepted"): the groups come first. |
| 5 Number sizes | **C** | Today's sizes: one amount up to 25, times 2–9 (× to 225); ÷ to 225 ÷ 9. |
| 6 Remainders | **C** | Groups sentence ("27 = 4 groups of 6 + 3 left over") in the Watch and Check; "R" and bigger numbers (to 278 ÷ 9) in Practice and Tests, MG8 Dividing Bigger Numbers' forms: "7 R 2" said "7 remainder 2", R only in bare equations, story answers in words with nouns, never a remainder of 0 (no "R 0", no R box when nothing is left over); Tests: answer boxes only. A Watch tab teaches R before Practice asks it. |
| 7 Add-first stories | **B** + note | Two lines, one per step, no ( ) and never the word "parentheses" ("12 + 9 = 21", "4 × 21 = n"). The mockup's 2 ways stay. Same for "take away, then share" stories (96 − 16 = 80, 80 ÷ 8 = s) and three-step stories (the letter is on the last line). |
| 8 Compare ways | A | Required Practice kind in Unit 3 (one box first / each kind first), both graded, then an ungraded pick and a true reason. |
| 9 Multistep working | A | Written steps on screen (Equation, Step 1, Step 2, Answer), checked line by line; Tests show only the Equation and Answer lines. |
| 10 About right | A | Inside Unit 3: Watch right side, a required Practice kind, Check Q3–Q4; 25% / 50% rule; wrong claims from real slips, above and below. |
| 11 Unit names | A | Times As Many · Times As Many or More Than? · Multistep Word Problems · Remainders in Stories. |
| 12 Twin stories | A + note | Kept in Unit 2: tap the picture that fits Story A, then the student WRITES each equation (types the numbers, taps the sign) and solves it. |

Notes:
- **u1:** "n" sits on top of the bracket over Ben's groups of 5 (and over every unknown total).
- **u2:** the Unit 2 Check has a multi-select: "Select the correct statements." 5 statements, 2 right ("The ribbon is 4
  times as long as the string." and "The ribbon is 18 inches longer than the string.") and 3 traps. Carried into
  Practice ("True statements" kind) and the Test.
- **u3:** a turned multiplication ("14 × 5" for 5 bags of 14) is marked wrong and the student writes (groups) ×
  (in each); an addition in either order (7 + 13 = 20 or 13 + 7 = 20) is right. Compare ways Way 1: a bracket "20"
  over the first box after "13 + 7 = 20"; brackets over the other 3 boxes with no number until "4 × 20 = 80" is
  right; Way 2 (and every picture) updates with each step.
- **u4:** in Practice the word **every** is bold and underlined ("for <u><b>every</b></u> kid"); plain on Tests.

## Shared engine additions (additive; every other caller unchanged)
- `BoardCell.signs` (a sign box in a written line: the student taps + − × ÷; answer = the sign's index). Drawn by
  `CellBox` with the shared `SignPick`; works in Practice boards, `BoardCheck` and Tests.
- `CellsStep.accept`, `BoardCheckStep.accept`, `SentenceStep.accept`: another true filling counts as right (an
  addition turned around). Used only for addition; a turned × stays wrong (note u3).
- Reused across labs (imported, not copied): `ComparePick` / `Way` (MG7 Multiplying Bigger Numbers `mbKit`, as MG8
  Dividing Bigger Numbers already does), `isClose` / `isFar` (MG7 `mbLogic`).

## Unit 1 · Times As Many (4.OA.1)
- **Goal:** Read 35 = 5 × 7 as "35 is 5 times as many as 7." Write an equation for a times-as-many sentence.
- **Watch (pair + 1 tab):** *From groups to bars* (Mia 3 stickers, Jo 4 times as many: 4 bags of 3, skip count
  3, 6, 9, 12, the bags become 4 blocks of 3, bracket "n" on top, "4 × 3 = n", n = 12) · *Read the equation*
  (35 = 5 × 7; "= means the same as"; 7 is one block, 5 blocks of 7 make 35; turn it: 7 blocks of 5, "35 is also
  7 times as many as 5") · tab *Not "more"* (Mia 3: 4 times as many = 12, 4 more = 7).
- **Check (one at a time):**
  1. Kim has 5 shells. Ben has 3 times as many. How many blocks of 5 is Ben's bar? **3**.
  2. (lines) Call Ben's shells n. ☐ × ☐ = n **3, 5** (5 × 3: "Same total. Write the number of blocks first.") →
     n = **15**.
  3. 42 = 6 × 7. Ana says 42 is 6 times as many as 7. Is she right? **Yes** → 42 is also ☐ times as many as 6. **7**.
  4. Ana says 5 times as many as 9 is 14. Is she right? **No** ("Right!") → 5 times as many as 9 is ☐. **45**
     (14: "That is 5 more than 9."). *(Round 1, C1-05a/C1-06: was 4 × 8 vs 12, the Watch's 12; the times total
     stays "?" in the replay.)*
  5. Which sentence matches 24 = 3 × 8? **24 is 3 times as many as 8** / 8 is 3 times as many as 24 / 24 is 3
     more than 8 → 24 is also ☐ times as many as 3. **8**.
- **Practice (4 buckets):** `timesStory` (how many groups → write ☐ × ☐ = n → n; half words-only) ·
  `readEq` (pick the matching sentence → the other reading, typed → write it as an equation, ☐ = ☐ × ☐; round 1,
  C1-07) · `claimTimes` (Ana says …; Yes/No half each; wrong claims: added, or one group off → typed answer; after a
  right claim (k is 3–8), "… (k + 1) times as many as 8 is ☐" with an extra dashed block in the picture: round 2,
  C2-01, was "☐ more than 8"; round 3, C3-01: right and wrong claims use k 3–9; a right
  k = 9 claim asks "8 times as many as … is ☐" (one block taken away, red slash), so no k is always No; wrong
  claims are "added" 15% / one group off 85%, so the shortcut "a multiple → Yes" is right under 60%; the extra block is orange and
  dashed; the same in the Unit 1 and Module Test claims) ·
  `sentToEq` ("☐ is 7 times as many as 8": find
  the total, then write it as an equation ☐ = ☐ × ☐; 56 = 8 × 7 is "Same total. Write how many times first.").
- **Test (10):** story equation + n · 2-digit story answer · which sentence · other reading (one amount 3–6) ·
  claim + follow-up · sentence → equation · other reading, bigger (one amount 7, 8, 9, 11 or 12; round 2, C2-10:
  was "times vs more", which no Unit 1 bucket asks) · bare "What number is 8 times as many as 6?" · claim (bigger
  numbers) · which equation (6 × 9 = n / 6 + 9 = n / n × 6 = 9) + n. Claim follow-ups: after a right claim
  "(k + 1) times as many as … is ☐" (product ≤ 225), after a wrong one "k times as many as … is ☐" (C2-01).

## Unit 2 · Times As Many or More Than? (4.OA.2)
- **Goal:** Solve times-as-many stories by multiplying or dividing. Tell them apart from more-than stories.
- **Watch (pair + 2 tabs):** *3 times as many* (Max 6, Zoe 3 blocks of 6, 3 × 6 = n, 18) next to *3 more* (Max's bar
  + one more green piece of 3, 6 + 3 = n, 9) (round 1, E1-15: Ty is Unit 4's checker) · tab *How many times as
  long?* (rope 8 ft, hose 40 ft: lay ropes along, k × 8 = 40, 8 … 40, k = 5; then **how much longer**: the green
  part past one rope, 40 − 8 = 32, "5 times as long, 32 feet longer"; round 1, C1-03) · tab *Find the smaller amount* (bike $45 is 5 times as much as a helmet: cut in 5 equal
  parts, 5 × p = 45, p = 9).
- **Check:**
  1. Sam has 7 cards. Story A: Lu has 4 more. Story B: Lu has 4 times as many. Which picture is Story A? **the bar
     with one more piece** → Story A: Lu has ☐ cards **11** → Story B: Lu has ☐ cards **28**. *(Round 1, C1-09:
     Story A is not always "times"; Practice and Tests swap about half the time.)*
  2. A pen costs $3. A book costs $15. The book costs ☐ times as much as the pen. **5** (12: "12 tells how much
     more.") → How much more does the book cost? **12** (Look here: the how-much-longer steps).
  3. A string is 6 inches long. A ribbon is 24 inches long. 24 = ☐ × 6. How many strings fit along the ribbon? **4**
     → How many inches longer is the ribbon? **18** → (multi-select, note u2) Pick the 2 true statements: **The ribbon is 4
     times as long as the string.** · **The ribbon is 18 inches longer than the string.** · traps: The ribbon is 18
     times as long as the string. · The string is 4 times as long as the ribbon. · The ribbon is 4 inches longer
     than the string.
  4. A dog weighs 40 pounds. That is 5 times as much as a cat. The cat weighs p pounds. Which equation? **5 × p =
     40** / 40 × 5 = p / 40 − 5 = p → p = **8**.
- **Practice (6 buckets; every equation is written: numbers typed, sign tapped):** `timesBigger` · `howManyTimes`
  (k × b = N) · `findSmaller` (k × p = N) · `moreThan` (a + b = n; either order) · `twins` (tap the picture for
  Story A, write and solve both; Story A is times or more about half each) · `statements` (how many times, how much
  more, then pick the 2 true statements; round 1, L2: which true kinds and which traps show changes each draw).
  Mixed shows one title, "Problem", for every kind (round 1, C1-04; round 2, C2-14/E2-48: was "Story"; all units).
  Twins pictures carry no name tag until solved; the Show me on a wrong picture tap plays from the one amount
  to the blocks (round 2, C2-05/C2-06).
- **Test (10):** write + solve times · how many times · smaller amount · more than · how much more · twins (two
  blanks) · statements (multi-select) · Mo's claim + follow-up · which equation (smaller) + p · bigger numbers.
  Wrong "times as long" claims (round 2, C2-04; round 3, C3-04): k ± 1 85%, the difference 15%, never the short
  length (a look-only No), so "a 1-digit claim is right" stays in 40–60%. The claim's buttons are Yes, No in that
  order (round 3, C3-03).

## Unit 3 · Multistep Word Problems (4.OA.3)
- **Goal:** Write equations with a letter for a story with two or three steps. Solve it. Check that it is about right.
- **Watch (pair + 2 tabs):** *One equation* (Mia 6 packs of 22, gives away 31, Call it s: 6 blocks, skip count to
  132, red slash on 31, "6 × 22 − 31 = s", s = 101) next to *Is it about right?* (22 about 20, 31 about 30; 6 × 20 −
  30 = 90; 101 close; Pat's 163 far: he added the 31) · tab *Add first or multiply first?* (4 boxes of 12 pencils
  and 9 pens: one box first 12 + 9 = 21, 4 × 21 = n; each kind first 4 × 12 = 48, 4 × 9 = 36, 48 + 36 = 84; no ( ))
  · tab *Three steps* (3 packs of 12 pencils, 2 packs of 15 erasers: 36 + 30 = k).
- **Check (written steps, all lines on screen, checked line by line):**
  1. Leo has 5 bags of 14 marbles. He finds 9 more. Call it n. Equation **5 × 14 + 9 = n** → Step 1 **5 × 14 =
     70** → Step 2 **70 + 9 = 79** (9 + 70 ok) → Answer n = **79**. *(Round 1, L5: letters n, k, p, w, s, h only. Round 3, C3-02: the Equation line is asked on the 5 blocks of 14;
     after a miss the picture adds the 9.)*
  2. Rosa has 96 stickers. Rosa keeps 16. Rosa shares the rest equally into 8 bags. Call it s. Step 1 **96 − 16 =
     80** → Step 2 **80 ÷ 8 = s** → Answer s = **10**. *(Round 1, L3: "into 8 bags", never "with 8 friends".)*
  3. 4 kids go on a trip. The trip costs $18 for each kid. They also pay $12 for the bus. Pat says the total is $84.
     Round 18 and 12 to the nearest ten. Estimate: 4 × ☐ + ☐ = ☐ **20, 10, 90** → Is $84 about right? **Yes** →
     Now check. How many dollars do the 4 kids pay, without the bus? **72** (84: "That is the total with the bus.
     Leave out the bus."). *(Round 1, L4: no "fee"; E1-03: name the numbers to round. Round 2, C2-03: no printed
     "4 × 18".)*
  4. Kai has 7 boxes of 21 crayons. He gives away 32. Pat says Kai has 179 left. Estimate 7 × ☐ − ☐ = ☐ **20, 30,
     110** → Is 179 about right? **No** ("Right!") → Equation 7 × 21 − 32 = n → n = **115**.
- **Practice (5 buckets):** `multFirst` (× or ÷ first: Equation, Step 1, Step 2, Answer) · `addFirst` (+ or − first:
  Step 1 and Step 2 lines, the letter on Step 2, Answer) · `threeSteps` (two products, then the sum with the letter)
  · `compareWays` (Way 1 one box, Way 2 each kind, then the ungraded pick; Way 2 starts on Way 1's picture with
  every bracket labeled, note u3) · `aboutRight` (estimate line, Yes/No half each, then the first step or the real
  answer; e from 12–48 so the rounded ten is 10–50; wrong claims from 4 slips, above and below the estimate about
  half each: round 1, C1-11/C1-12). Round 2: the slip is picked first (25% each: no ×, sign, place, one step);
  the check after a right claim is asked in story words ("How many crayons are in the 4 boxes?"), never "4 × 21"
  (C2-03); the number line's labels appear only with the estimate, and its end comes from the real answer (C2-11);
  Compare ways Way 2 Step 1 asks on a picture with the box totals hidden (C2-02); boxes fit about 616 px (C2-07).
- **Test (10):** multFirst lines (Equation + Answer) ×2 · addFirst answer ×2 · three steps · about right ×2 (round 2,
  C2-03/E2-37, round 3 E3-55: "Round … to the nearest ten. Do not round the k. What is your estimate?" → the
  estimate, then "Is … about right?" Yes/No; "$" on the money story, E3-54) · which equation + letter · share-first answer only (round 2, C2-12: was a second three-steps
  story) · multFirst with − lines.

## Unit 4 · Remainders in Stories (4.OA.3)
- **Goal:** Divide with some left over. The question decides the answer: full groups, groups needed, or how many
  are left over.
- **Watch (pair + 2 tabs):** *Fill the vans* (27 kids, 6 in each van; 4 full vans, 3 left; "27 = 4 groups of 6 + 3
  left over"; "The 3 left over is the remainder.") next to *Three questions* (full vans 4 · vans needed 4 + 1 = 5 ·
  kids left over 3) · tab *None left over* (24 kids: 4 vans, not 5) · tab *Write it with R* (27 ÷ 6 = 4 R 3, said
  "4 remainder 3"; 24 ÷ 6 = 4, no R).
- **Check:**
  1. 50 books. Each box holds 8 books. 50 = ☐ groups of 8 + ☐ left over **6, 2** → Boxes we need so every book
     has a spot: **7**. *(Round 1, L1: "so every … has a spot", never "for every …".)*
  2. 38 kids. 5 kids on each team. How many full teams? **7** → How many kids are left over? **3**.
  3. 29 people. 4 people fit in each boat. Ty says they need 7 boats so every person has a seat. Is he right? **No**
     → 29 = 7 groups of 4 + ☐ left over **1** → How many boats do they need so every person has a seat? **8**.
  4. 44 cookies. 5 cookies go in each bag. Which question has the answer 9? **How many bags do we need so every
     cookie has a spot?** / How many bags are full? / How many cookies are left over? → How many cookies are left
     over? **4**. *(Round 1, C1-05b / E1-10: was 23 in bags of 5. Round 2, C2-09: was 26 in bags of 4, whose 6 / 7 /
     2 repeat Q1's answers; not 49 ÷ 5, whose answer 10 is a skip-count label on the bags.)*
- **Practice (6 buckets; numbers to 278 ÷ 9):** each story: write the division (☐ ÷ ☐) → divide (☐ R ☐; one box
  when nothing is left over) → the question. `fullGroups` · `groupsNeeded` · `leftOver` (how many more would fill
  one more group) · `noneLeft` (groups needed, nothing left over) · `whichQuestion` (pick the question with a given
  answer, then answer another; the asked answer is never a story number) · `claim` (Ty says …, half Yes; after a
  right claim the follow-up asks what the claim did not say: round 1, C1-02).
- **Test (10):** needed · full · left over · none left · bare ☐ R ☐ · bare with no remainder (one box) · claim +
  follow-up · which question + follow-up · needed (big) · full and needed (two blanks).

## Module Test
20 questions (5 per unit), pass 19 (the 5-star score), `moduleStars`. No Key Idea on Tests.

## CFU → Practice bucket → Test
| Check idea | Practice | Test |
|---|---|---|
| k times as many = k groups / blocks | timesStory | U1 Q1, Q2 |
| write ☐ × ☐ = n, groups first | timesStory, sentToEq | U1 Q1, Q6, Q10 |
| both readings (turn it) | readEq | U1 Q3, Q4, Q7 |
| times is not more (claim) | claimTimes | U1 Q5, Q9 |
| which picture: copies vs extra piece | twins | U2 Q6 |
| how many times vs how much more | howManyTimes, statements | U2 Q2, Q5, Q7, Q8 |
| true statements (multi-select) | statements | U2 Q7 |
| find the smaller amount (k × p = N) | findSmaller | U2 Q3, Q9 |
| one equation / written steps | multFirst, threeSteps | U3 Q1, Q2, Q5, Q8, Q10 |
| add-first in two lines | addFirst, compareWays | U3 Q3, Q4, Q9 |
| about right (yes and no) | aboutRight | U3 Q6, Q7 |
| share first, then a change | multFirst (share) | U3 Q2, Q9 |
| groups sentence / remainder, groups needed | groupsNeeded, noneLeft, claim | U4 Q1, Q4, Q7, Q9 |
| full groups vs left over | fullGroups, leftOver | U4 Q2, Q3, Q10 |
| the question decides the answer | whichQuestion | U4 Q8 |

## Stars
Mastery needs 2 clean solves in every bucket (U1 4, U2 6, U3 5, U4 6). No stages, no fading in this lab.
