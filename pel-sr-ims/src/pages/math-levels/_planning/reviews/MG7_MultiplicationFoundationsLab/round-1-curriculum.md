# MG7 Multiplication Foundations: curriculum review, round 1

- **Lab:** MG7 Multiplication Foundations (`MG7/MG7_MultiplicationFoundationsLab.tsx`, `MG7/MultiplicationFoundationsLab/`)
- **Round:** 1 (full review)
- **Date:** 2026-12-06
- **Reviewer:** math-lab-curriculum-design-checker. I worked independently of the English checker.
- **Grade band assessed:** 2nd–3rd (students working at grade-3 level, most seeing × for the first time). They use an iPad with read-aloud on and type with the iPad keyboard (no number pad). This is Mr. Lee's MG7 choice.
- **Approved plan:** `mockup/index.html` plus Mr. Lee's answers in `mockup/answers.json` (the answers override the mockup), `fact-warmup-spec.md`, `round-0-build.md` and `look-2026-12-05.md`. I also read `_planning/Grade-3/MultiplicationFoundationsLab/plan.md`. It still lists the old unit order; decision 3A replaces that order.
- **Assumptions:**
  - Unit 6 (Multiplying by Tens) is unchanged from its two MG6 Place Value review rounds. I checked only how it fits with Units 1–5 and its Test numbers. I did not re-walk it.
  - Mr. Lee's decisions are settled and I don't re-argue them. They are: strategy steps on every Test (10B), "times as many" kept informally (8B), the first number is the groups (5A), and Area's sizes before the Facts unit (4A).
- **Evidence:**
  - A brute-force script over the real generators: `scratchpad/cc1/brute.tsx` and `cross.tsx`, bundled with esbuild.
    - 1,500–3,000 draws per Practice bucket, with the ask picture rendered and only the visible labels read.
    - 20,000 sittings of each Unit Test and 10,000 of the Module Test.
    - Output in `scratchpad/cc1/out2.txt`.
  - The builder's screenshots in `screenshots/`.
  - Line references are to the files as of this date.

---

## 1. Verdict

**Ready after fixes.** The lab teaches × well. Equal groups come before ×, the dot pictures move, every unit has a one-at-a-time Check with Look here, and the strategy-first fact work follows Mr. Lee's 10B.

The biggest problem is mastery that can be faked. A student can earn Practice stars without doing the math:
- Some buckets print each answer before it is asked (Turn it / The same total, Twins).
- Some pictures print the answer under the question (Unit 1 "How many in each bag?" shows the number under every bag).
- Some answers can be guessed: "even" is right 89% of the time, "2 × 5 = 10" is right every time, and Yes plus copying the claim works on near facts.

The Tests add to this. Their kinds are mostly practiced only with a picture on screen. In a fifth to a third of sittings, one question prints another question's answer.

## 2. Top 5 changes

1. **Close the copy routes in Practice** (C1-13, C1-22, C1-18, C1-06): The same total, Twins, Is it right?, and the Unit 1 pictures that print the in-each number and the running total. Each problem must make the student produce a number that isn't on screen.
2. **Make every Test kind a no-picture Practice draw at the Test's sizes** (C1-01). Today Units 2–5 practice turn, break apart, facts, columns, twins, the 9s, lengths and "times as many" only with the picture on screen, and the Test has none.
3. **Stop Tests from printing answers** (C1-02). This covers "R × C = T. So C × R = ☐", "r × c = T. c × r = ☐", and a near-fact claim that is the follow-up's answer. Also stop one question from printing another question's product (19–33% of sittings).
4. **Make "Add or multiply?" a real decision** (C1-10). Today "gets N more" always means add and "Each" always means multiply, in Practice and on the Test. Each Test slot also always has the same answer.
5. **Carry the Unit 1 trap and the Unit 3 "pick a pair" idea forward** (C1-07, C1-14).
   - The reversed order (2 bags of 5 is not 5 × 2) never comes back after the Check.
   - Three numbers always says "Multiply 2 × 5 first", so that step's answer is always 10 and the student never chooses.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What × Means | OK | Strong | Weak: reversed-order trap dropped after the Check | Strong | Weak: the ask picture shows the in-each number and the running total | Strong | Weak: pictures print answers | OK |
| 2 Word Problems | Strong | OK | Weak: Look here shows the Check's answer; no no-picture length or "times as many" draws | OK | Strong | Strong | Weak: a keyword decides the operation; Test slots have fixed answers | OK |
| 3 Turn It and Break It Apart | OK | Strong | Weak: the "other pair" idea is in the Check only | OK | OK | Strong | Weak: The same total is copy-only; 2 × 5 = 10 every time | OK: pictures small at 820 |
| 4 Facts | OK | Strong | Weak: 5s columns, 3s, 0s and 1s never shown in Watch | Weak: the square start fact has no strategy | Weak: 5s/10s ask picture prints the total | Strong | Weak: guess Yes and copy the claim | OK |
| 5 Patterns | OK | Strong | OK | Strong | OK | Strong | Weak: Twins is copy-only; "even" 89% | OK |
| 6 Tens (not re-walked) | Strong | Strong | Strong | Strong | Strong | Strong | Strong (0 repeats, 0 giveaways in 20,000 sittings) | OK |

### Standards table

| Standard part | Unit | Practice bucket | Test question |
|---|---|---|---|
| 3.OA.1: interpret a × b as a groups of b | 1 | groupsTotal, arrayTotal, pickPicture, fromEquation | U1 Q1–Q10 |
| 3.OA.1: 3 groups of 4 vs 4 groups of 3 (plan's trap, Check Q2) | 1 | **none** | **none** (C1-07) |
| 3.OA.3: equal groups, arrays, measurement | 2 | groupsStory, arrayStory, measureStory, sizeFirst | U2 |
| 3.OA.3: choose the operation | 2 | addOrMultiply (keyword-decided, C1-10) | U2 Q2, Q6 (fixed answers) |
| 3.OA.5: turn it (commutative) | 3 | turnIt, sameTotal | U3 |
| 3.OA.5: three numbers (associative) | 3 | threeNums (pair always given) | U3 Q5, Q9 |
| 3.OA.5: break apart (distributive) | 3 | chooseCut, checkCut | U3 |
| 3.OA.7: fluently multiply (strategies) | 4 | easy, doubles, plusRows, nines, squares, nearMiss | U4 |
| 3.OA.7: know from memory | 4–6 | Fact Warm-up only (no Test, by decision 10B) | none (by design; see section 8) |
| 3.OA.9: patterns explained with properties | 5 | column, evenOdd, ruleCheck, twins, nines | U5 |
| 3.OA.9: the 9s digits add to 9 (plan bucket, Check Q4) | 5 | **none** | **none** (C1-24) |
| 3.NBT.3 | 6 | (reviewed in MG6) | U6 |

---

## 4. All findings

### Whole lab

**C1-01 · Major · Layer 3 / 7: Test kinds never practiced without a picture, or at the Test's sizes**
- **Who it hurts:** every student on every Unit Test from Units 2–5. They have only ever answered with the dot picture on screen.
- **Evidence:** the Practice buckets below always draw a picture (`planVisual` without `words: true`; brute force "noPicAtAsk 0/400"). The matching Test questions are words only.
  - U2 `measureStory`, `timesAsMany` (`MultiplicationWordProblems.tsx:374`, `:474`) → Test `measureQuestion`, `measureUnitQuestion`, `timesAsManyQuestion`.
  - U3 `turnIt`, `chooseCut`, `checkCut` (`PropertiesOfMultiplication.tsx:331`, `:438`, `:487`) → Test `turnRowsQuestion`, `turnTotalQuestion`, `breakPartsQuestion`, `breakOtherCutQuestion`, `checkCut`.
  - U4 every strategy bucket (`OneDigitFactsFluency.tsx:262`) → all 8 strategy Test questions.
  - U5 `column`, `evenOdd`, `twins`, `nines` (`PatternsInTheTable.tsx:261`, `:298`, `:358`, `:385`) → Test Q1, Q2, Q3, Q5, Q6, Q9, Q10.
- **Sizes and layouts the Test uses but Practice never does:**
  - U1 `bagsWordsQuestion` goes up to 10 bags (50); Practice bags stop at 8 bags and 40 dots (`mfLogic.ts:32`).
  - U5 Test even/odd and rule questions use any a, b from 2–9 with no picture; Practice `drawPairs` is 2–4 groups of 2–7 (`PatternsInTheTable.tsx:270`).
  - U2 Test `rowSizeFirstQuestion` ("in rows of C. There are R rows") is a layout Practice never draws.
- **Fix:**
  - Pass `words: true` on about half the draws of each listed bucket: `planVisual(frames, plan, { words: Math.random() < 0.5, … })`. The picture still comes in after a miss.
  - Widen U5 `drawPairs` (or add a no-picture draw) to factors 2–9.
  - Let U1 `groupsTotal` draw a no-picture "G bags. N in each bag." version up to 10 groups.
  - Add a size-first wording to `arrayStoryProblem` ("in rows of C. There are R rows.") in about half the draws.
- **Rule:** "No-picture Test → no-picture Practice" and "Every Test kind and layout is practiced" (builder, MG5 rules).

**C1-02 · Major · Layer 7: Tests print answers, in the same question or in an earlier one**
- **Who it hurts:** the procedure-follower and the guesser. They get free points on the Unit Tests and the Module Test.
- **Evidence:** the brute force (20,000 sittings per unit, 10,000 Module). Answers printed inside their own question:
  - U3 `sameTotalQuestion` "R × C = T. So C × R = ☐" (`PropertiesOfMultiplicationTest.tsx:33`).
  - U3 `turnRowsQuestion` (R is in the prompt).
  - U5 `twinsQuestion` "r × c = T. c × r = ☐" (`PatternsInTheTableTest.tsx:69`).
  - U5 `columnStepQuestion` "In the 8s column, each step down adds ☐".
  - U4 near-fact Yes slot: "Max says 7 × 9 = 63. Is that right?" then "7 × 9 = ☐" (`OneDigitFactsFluencyTest.tsx:140–141`).
  - U4 `easyFactQuestion` ("1 row of 9. 1 × 9 = ☐", or "5 rows of b … How many columns?").
  - The Module Test averages 2.5 such answers per sitting.
- **One question prints another question's product** (e.g. "What is 5 × 6?" after "5 × 6 = 30. So 6 × 5"):

  | Test | Sittings with a printed product |
  |---|---|
  | U3 | 24.8% |
  | U4 | 19.0% |
  | U5 | 32.9% |
  | Module | 30.7% |

  The cause is that `drawTurn` has only 12 pairs, and the prompts print "a × b = T" equations.
- **Fix:**
  - Rewrite the copy questions so the given fact is not the asked one, or ask for something new:
    - Turn it: "5 rows of 8. Turn it. Now it is 8 rows of ☐." The answer 5 is still in the words, so make the follow-up "8 × 5 = ☐" with no "5 × 8 = 40" printed.
    - Twins: give the turned fact only as words ("The twin of 4 × 9 is 9 × ☐") and ask the product as a separate step, with nothing printed.
  - Near facts: follow C1-18 (type first).
  - Add a sitting check to `distinctQ`: redraw a question when any of its answers appears as "a × b = T" or "b × a = T" in an earlier question's text.
  - Report the share in the brute force (target 0%).
- **Rule:** "No earlier giveaway", "Tests never repeat". The cross-question case is a rule gap (section 7).

**C1-03 · Minor · Layer 7: first steps that copy a number from the story or the prompt**
- **Who it hurts:** the guesser. These steps can't be wrong, so they teach nothing. Each problem still has a real typed step, so stars are not fully fakeable.
- **Evidence (brute force):**
  - U2 `sizeFirst` step 1 "How many jars?" (100% in the story).
  - U2 `timesAsMany` step 1 "Ben has ☐ groups of 8" (k is in "k times as many").
  - U4 `easy` step 1 "5 rows of 6 … How many columns?" (100% in the prompt).
  - U4 `plusRows` step 2 "1 more row of 9. How many more?" (65%).
  - U4 `nines` step 2 "Take away 1 row of ☐" (100% in the story).
  - U4 `squares` step 2 "8 × 9 has 1 more in each row. How many more?" (79%).
- **Fix:** keep the steps that name a role (they teach which number is the groups), but make them ask the role, not the number:
  - U4 `plusRows` step 2: "1 more row of 9. 6 × 9 = 45 + ☐".
  - `squares` step 2: "How many rows get 1 more?"
  - Or merge them into the next step: "Take away 1 row: 60 − ☐ = ☐".

**C1-04 · Minor · Layer 8: pictures are small in the side-by-side pair at 820 wide**
- **Who it hurts:** a student counting dots on an iPad held upright.
- **Evidence:** `screenshots/820x1180_u3_explore_last.png`. The turn picture's dots are about 12 px. This is builder open item 1.
- **Fix:** let `spFor` / `arrayLayout` use a larger minimum dot size when the stage is in a pair column, or stack the pair under 900 px wide. Check screenshots at 820.

**C1-05 · Polish · Layer 8: screen-reader labels hold answers; plan file is stale**
- **Evidence:**
  - Picture `aria-label`s such as "6 rows of 4 dots" (arrayTotal, asking "How many rows?") and "Ben has 2 groups of 8". Read-aloud skips them (`reading.ts:63`), so only VoiceOver users hear them.
  - `plan.md` still lists the old unit order and names.
- **Fix:** use neutral labels ("An array of dots", "Bags of dots") on the ask frame. Update `plan.md` to the 3A order and titles.

### Unit 1: What × Means

**C1-06 · Major · Layer 5 / 7: the ask picture prints the answer**
- **Who it hurts:** the first-timer, who reads the number under the bag instead of counting. It also gives the guesser a clean solve.
- **Evidence:**
  - Check Q1 and Practice "Equal groups", step 1 "How many in each bag?": an orange N sits under every bag on the ask frame. In `groupsScene`, `full` labels are shown from the start (`mfScenes.tsx:80`, `o.full ? 1 : 0`). Screenshot `820x1180_u1_check_q1.png` shows "2" under all five bags. Brute force: 100% of draws.
  - Practice "Write it with ×", step 2 "G × N = ☐": the ask frame is `at.write`, so the violet running totals are already over the bags and the last one is the answer (`WhatMultiplicationMeans.tsx:312`). 100%.
  - Practice "Rows", step 3 "R × ☐ = T", and Check Q3 step 3 "4 × ☐ = 12": the ask frame shows "C in each row" (`mfScenes.tsx:221`, `:237`). 100%.
- **Fix:**
  - Draw the in-each labels only from `at.fill` onward when not `full`. For `full`, add an `ask` frame without the labels and use it as step 1's `ask`; the labels appear on the hint/show frame.
  - For "Write it with ×" step 2, ask on `at.fill` (`{ ask: at.fill, from: at.skip, to: at.total }`).
  - For "R × ☐ = T", ask on a frame without the "in each row" label (e.g. `at.count`) and let the label come in on the hint frame (`hint: at.group`).

**C1-07 · Major · Layer 3 / 1: the reversed-order trap is checked once and never again**
- **Who it hurts:** the procedure-follower, who reads "2 bags of 5" as 5 × 2. Also anyone with the plan's named misconception (3 groups of 4 vs 4 groups of 3).
- **Evidence:**
  - Check Q2 ("Lee says this picture is 5 × 2", `WhatMultiplicationMeans.tsx:91`) is the only place the reversed order appears.
  - Practice "Write it with ×" offers G × N, N × N and G + N, never N × G (`:301`).
  - Test `whichMeansQuestion` offers G + N, N × N and G × G (`WhatMultiplicationMeansTest.tsx:81`). `pickPictureQuestion` and U2 `groupsPickQuestion` also leave out N × G.
  - The plan's bucket "given the product and one factor, pick the matching picture (3 groups of 4 vs 4 groups of 3)" was not built.
- **Fix:**
  - Put `${N} × ${G}` in the choices of `pickPictureProblem`, `pickPictureQuestion`, `whichMeansQuestion` and U2 `eqPick` / `groupsPickQuestion`, replacing N × N. Its `why` / diagnose: "That is N groups of G. Count the bags."
  - Add a Practice draw (in `pickPicture`) with two bag pictures, G bags of N and N bags of G: "Which picture is 3 × 4?" Then type the total.
  - Mirror it in one Test slot.
  - This keeps 5A (the first number is the groups).

**C1-08 · Polish · Layer 7: the same factor pair twice in a U1 Test sitting**
- **Evidence:** 5% of sittings use the same G and N twice (e.g. a 3-bags-of-4 picture and "3 bags. 4 in each bag." in words). The questions are not repeats, but the second one is a free point.
- **Fix:** have `distinctQ` also reject a repeated sorted factor pair within one Unit Test.

### Unit 2: Word Problems

**C1-09 · Major · Layer 3: the Check's Look here shows the Check's answer**
- **Who it hurts:** any student who misses Check Q2 ("Kai plants 4 rows of beans. There are 5 in each row.").
- **Evidence:** Q2 and its follow-up "4 × 5 = ☐" use `LOOK.groups` (`MultiplicationWordProblems.tsx:143`, `:154`). That opens the Watch "4 plates of 5" (`:26`), which ends "4 × 5 = 20. There are 20 cookies." The comment at `:24` says Watch numbers are never Check numbers, but here they are the same.
- **Fix:** change the Watch plates to 3 plates of 5 (or 4 plates of 6) and re-check every Look here that opens it. Or change Check Q2 to 3 rows of 7 (keeping skip counts fair, 4A).

**C1-10 · Major · Layer 2 / 7: a keyword decides "Add or multiply?", and the Test slots always have the same answer**
- **Who it hurts:** the procedure-follower, who learns "more means add, each means multiply". That breaks on the first story that doesn't follow it.
- **Evidence:**
  - Practice add stories are always "{who} gets {b} more." and multiply stories always "Each {box} has…" (`MultiplicationWordProblems.tsx:404`, `:434`).
  - The Test is the same (`MultiplicationWordProblemsTest.tsx:189`, `:194`).
  - Test slot 2 is always Add and slot 6 always Multiply (100% each, brute force). In the Module Test, slots 7 and 9 are fixed the same way.
- **Fix:**
  - Give each template 3 or more wordings, with "more", "each" and neither on both sides:
    - add: "Ana has 4 red beads and 5 blue beads."; "There are 6 cars. 3 more come."
    - multiply: "Ana has 4 bags with 5 beads in every bag."; "3 more boxes come. Each box has 4." (that one is multiply)
  - Draw Add or Multiply 50/50 per Test sitting with a `yesNoSlots`-style slot over the two Test questions.
- **Rule:** "Word problems: the student decides the operation… no keyword… decides it" (builder `:1352`).

**C1-11 · Minor · Layer 2: Check Q3 compares the two numbers, not the two groups**
- **Who it hurts:** a student who carries "3 and 6 are not the same, so add" to "Sam has 3 boxes. Each box holds 6 eggs." The numbers differ there too.
- **Evidence:** praise "Right! A 3 and a 6. Not the same size." and showText (`MultiplicationWordProblems.tsx:169–170`).
- **Fix:** "Right! A group of 3 and a group of 6. Not equal groups." Leave the exact wording to the English checker; the point is to name groups, not numbers.

**C1-12 · Minor · Layer 7: "How long?" then "18 what?" always has the length unit as its answer**
- **Evidence:** `measureStoryProblem` step 2 (`:358`). The right choice is always "T feet/inches", and step 1 already asked "How long is the line?"
- **Fix:** ask "How many ribbons? / How long?" in some draws (answer G ribbons), or drop the "How long" from step 1's prompt so the unit pick is a real decision.

### Unit 3: Turn It and Break It Apart

**C1-13 · Major · Layer 7: "The same total" and the end of "Turn it" are copy-only**
- **Who it hurts:** the guesser. The student never multiplies but gets a clean solve.
- **Evidence:**
  - `sameTotalProblem`: step 1 "10 × 8 = 80. So 8 × ☐ = 80." The answer 10 is in the prompt (100%). Step 2 "8 × 10 = ☐" has its answer 80 in step 1 (100%) (`PropertiesOfMultiplication.tsx:530–531`).
  - `turnItProblem` step 3 "So R × C = ☐" repeats step 2's answer (`:314`). Its ask picture shows the skip count ending in the answer.
  - Check Q1 step 4 "So 5 × 7 = ☐" repeats step 2 the same way.
- **Fix:**
  - The same total: give a fact in words that students can't skip count easily ("4 × 9 = 36"), then ask "9 × 4 = ☐" with no number sentence printed for it. Better: ask "Which is the same total as 4 × 9? 9 × 4 / 4 × 8 / 9 × 9", then type it.
  - Turn it: replace step 3 with a Yes/No "Is 5 × 8 the same total as 8 × 5?" plus follow-up, or end at step 2.
  - Check Q1: make step 4 a different fact's twin ("So 5 × 7 = 35. What is 7 × 5?" is still a copy), or drop it, since step 3 already asks "Does turning change the total?"

**C1-14 · Major · Layer 3 / 7: Three numbers is always "Multiply 2 × 5 first. 2 × 5 = ☐"**
- **Who it hurts:** every student. The answer to step 1 is 10 in 100% of draws, and the student never chooses a pair. Mr. Lee's U2 note asked that the easy grouping be chosen with sizes in mind.
- **Evidence:**
  - `threeNumsProblem` step 1 (`PropertiesOfMultiplication.tsx:503`).
  - Test `threeNumsQuestion` also names the pair.
  - Check Q4's idea, "Does 4 × 2 first give 40 too? Yes", is in no Practice bucket or Test question.
- **Fix:**
  - Step 1: "Which two first?", with buttons for each pair (as in `chooseCut`). Any pair is right. A pair other than 2 × 5 gets "That works. 2 × 5 = 10 is easiest." Then type the pair's product and the total.
  - In some draws, add the other pair as a Yes/No ("Does 3 × 2 first give 30 too?") plus a typed follow-up, matching Check Q4.

**C1-15 · Minor · Layer 7: Turn it has few number pairs**
- **Evidence:**
  - `drawTurn` gives R ∈ {4, 5, 5, 10} × C 6–9, which is 12 pairs. Step 1's answer is 5 in 49% of draws.
  - The 3 turn questions on the U3 Test share a pair in 33% of sittings.
- **Fix:** let R be 2, 3, 4, 5 or 10 with even weights. Also allow C = 6–9 with R = 3 (skip counting by 3s up to 27 is fair, 4A).

**C1-16 · Minor · Layer 5 / 6: "Does it work?" only ever loses a pink row, and the picture always shows a good cut**
- **Evidence:**
  - The wrong claim is always "R rows of cut and R − 1 rows of the rest" (`PropertiesOfMultiplication.tsx:462`).
  - `breakScene(R, Cn, cut)` draws the correct break whatever the claim, so the picture can't show what went wrong.
- **Fix:**
  - Make the green part lose a row in half the wrong draws.
  - Draw the claimed break (the short part one row short, red outline) on the ask frame, so a Yes/No miss plays a picture of the missing row.

**C1-17 · Minor · Layer 3: the Key Idea says "cut after 5" only; the Test uses one generator twice**
- **Evidence:**
  - Key Idea "Break it apart: cut after 5." (`:574`), while Check Q2 teaches "Any cut works."
  - `breakPartsQuestion` fills Test slots 3 and 10 with overlapping ranges (`PropertiesOfMultiplicationTest.tsx:84`).
- **Fix:**
  - Key Idea: "Break it apart: any cut works. Cut after 5 is easy."
  - Replace the second `breakPartsQuestion` with `breakOtherCutQuestion`, or give slot 10 rows 4–6 and slot 3 rows 2–3.

### Unit 4: Facts

**C1-18 · Major · Layer 7: near facts are judged before typing, so "Yes" plus copying the claim earns a clean solve**
- **Who it hurts:** the guesser, about 48% clean solves with no math, and on the Test the Yes slot's follow-up.
- **Evidence:**
  - Practice `nearMissProblem`: step 1 "Kim says 8 × 7 = 56. Is that right?", then step 2 "8 × 7 = ☐" (`OneDigitFactsFluency.tsx:278–283`). When the claim is right (48%), step 2's answer is printed in step 1.
  - The Test is the same (`OneDigitFactsFluencyTest.tsx:140–141`).
- **Fix:** follow the builder rule "'Is this right?': type the number first".
  1. Strategy steps first (e.g. "5 × 7 = ☐", "35 + 7 = ☐").
  2. Then "Mia says 6 × 7 = 48. Is she right?"
  3. Then for a No, "48 is 6 × ☐" (the Check's last step).

  On the Test, ask "6 × 7 = ☐" first and the Yes/No second. Hide the claim until the product is typed.

**C1-19 · Major · Layer 4: the square's neighbor starts from a square the student may not know, and the hint repeats the question**
- **Who it hurts:** the student with a gap who doesn't know 7 × 7 or 8 × 8. Squares and neighbors draw a = 3–8 (`mfLogic.ts:163–165`).
- **Evidence:**
  - Step 1 "Start from the square. 8 × 8 = ☐" has the hint "8 rows of 8." (`mfLogic.ts:242`). That repeats the question; it doesn't say what to do.
  - The Show me just states 64. Decision 10B says strategy every time, but this start fact has none.
- **Fix:** give the start fact its own strategy in the hint and Show me, from `factParts(factPlan(a, a))[0]`.
  - Example: "8 × 8: double the 4s. 4 × 8 = 32. 32 + 32." The Show me plays the square's own strategy frames.
  - Or limit neighbors to squares whose strategy is one step (3 × 3, 4 × 4, 5 × 5, 6 × 6) and keep 7 × 8 / 8 × 9 as plusRows / doubles draws.

**C1-20 · Major · Layer 3 / 5: some strategies are never shown in the Watch, and their pictures print the total**
- **Who it hurts:** the first-timer meeting "5 rows of 6. Each column has 5. How many columns?" or "Start with 2 rows" (3s) in Practice, with nothing in Explore to look back at.
- **Evidence:**
  - The Watch has 4 × 6 (double), 9 × 6, 7 × 4 (5 + 2 rows) and 7 × 8 (square) (`OneDigitFactsFluency.tsx:224–227`).
  - Not shown anywhere in this unit: the 5s "skip count the columns", the 3s "2 rows + 1 more row", and the 0s and 1s.
  - The 10s appear only inside the 9s example.
  - In the `easy` bucket's last step ("Skip count 6 fives. 5 × 6 = ☐" / "9 tens. 10 × 9 = ☐"), the ask frame is `at.known`, which shows the column labels 5, 10 … 30. The last label is the answer (brute force: 77% of draws).
- **Fix:**
  - Add a Watch tab, "5 × 6: skip count the columns", that also shows 10 × 6 as "6 tens".
  - Add one line on the plus tab: "3 rows: 2 rows and 1 more row."
  - For the last step of the 5s and 10s, ask on `at.ask` and let `known` play as the hint / Show me.
- **Rule:** "New question kinds are taught", "Labels on ask and stop frames".

**C1-21 · Minor · Layer 3 · Needs the user's decision: the strategy is always given; the student never picks it**
- **Who it hurts:** the procedure-follower, who fills in "5 × 8 = ☐, 40 + 8 = ☐" but is never asked which fact to start from. The plan's Check idea was "If you forget 6 × 7, how could you find it from a fact you know?" Mr. Lee's 10B note asks students to "use prior knowledge and critically think".
- **Evidence:** every Practice, Check and Test fact step prints its strategy ("Start with 5 rows.", "Add 1 more row.") (`mfLogic.ts:219–261`).
- **Options:**
  - (A) Keep as is: the strategy is given every time.
  - (B) In about a third of Practice draws (and one Test slot), start with "Which fact helps with 6 × 8?" Choices: 5 × 8 (then add a row) / 6 × 6 / 3 × 8 (double). Any valid start is accepted, with the shortest shown after.
  - (C) Like B, but only in the Check, as one question.

### Unit 5: Patterns

**C1-22 · Major · Layer 7: Twins is copy-only, and the table shows the twin's product**
- **Who it hurts:** the guesser. Clean solves need no multiplication.
- **Evidence:**
  - `twinsProblem` step 1 "4 × 9 = 36. Its twin is 9 × ☐." has its answer 4 in the prompt. Step 2 "9 × 4 = ☐" has 36 in step 1 (`PatternsInTheTable.tsx:345–346`).
  - The picture is the full times table with every product printed. On step 2's ask frame (`at.two`) the twin cell already shows 36 (brute force, visible labels).
- **Fix:**
  - Hide every product in the table except the given one (cells as "?", like the column scene), and ask on a frame where the twin cell is "?".
  - Don't print the given product: "4 × 9 and its twin. Its twin is 9 × ☐." Then "4 × 9 = ☐ (use 4s: double the 2s)" and "So 9 × 4 = ☐". Or give the given fact as a picture only.

**C1-23 · Major · Layer 7: in "Even or odd?" the answer is "even" 89% of the time**
- **Who it hurts:** the guesser, who always taps "even" and earns the bucket's stars.
- **Evidence:** brute force (89%). `drawPairs` (2–4 groups of 2–7, `PatternsInTheTable.tsx:270`) gives odd × odd only for 3 groups of 3, 5 or 7.
- **Fix:** decide even or odd first (50/50), then draw. For odd, pick odd × odd (3 or 5 or 7 groups of 3, 5 or 7, within the picture's size). For even, pick any pair with an even factor.
- **Rule:** "Balanced choices by construction".

**C1-24 · Minor · Layer 3: two Check ideas are never carried forward, and one Look here points the wrong way**
- **Who it hurts:** a student who passes the Check but never meets these ideas again before the Test.
- **Evidence:**
  - Check Q2 asks about a whole column ("every answer in the 3s column is odd"); Practice and Test only ask about one product.
  - Check Q4 step 3 ("the digits of 72 add to 9") is in no Practice bucket or Test. It is a plan bucket.
  - Check Q2's Look here opens "3 groups of 5" (`LOOK.odd`), an odd example, for a question whose answer is "No, 2 × 3 = 6 is even".
- **Fix:**
  - Add a column draw to `ruleCheck`: "Lee says every answer in the 5s column is odd." The answer is No (10 is even), with a typed follow-up "2 × 5 = ☐". In some draws use a column where the claim is right ("every answer in the 4s column is even": Yes).
  - Add the digit-sum step to the `nines` bucket in about half the draws, or drop it from the Check.
  - Point Q2's Look here at the even example (`LOOK.even`), or at a step of the odd example where 2 left-overs pair up.

**C1-25 · Minor · Layer 7: the "always…" rule question echoes its prompt**
- **Evidence:** `oddOddRuleQuestion` (`PatternsInTheTableTest.tsx:44`). The answer is always the first parity word in the prompt ("odd times odd is always… odd"; "even times any… even").
- **Fix:** add "An odd number times an even number is always…" (answer even), or ask with a pair: "7 × 9. Without multiplying: even or odd?"

### Fact Warm-up (shared)

**C1-26 · Polish · Layer 4: "Facts to work on" always lists 2 facts, even when every fact was fast and right**
- **Evidence:** `warmupSummary` adds the slowest 2 whatever their time (`factWarmup.ts:122`). This follows Mr. Lee's spec words ("the misses and the slowest 2").
- **Fix:** list a slow fact only when it took at least `FACT_KNOWN_MS`. This needs Mr. Lee's OK, since it changes his spec.

---

## 5. Persona walkthrough highlights

1. **First-timer, Unit 1 Check Q1** (`820x1180_u1_check_q1.png`). "How many in each bag?" sits over 5 bags with an orange "2" under each one. She types 2 without looking at a dot. Next, "Skip count by 2s: 2, 4, 6, 8, ☐" is real work, and she gets it with the Look here. Then "We write ☐ × 2", with the nudge "Count the bags", is fine. In Practice "Write it with ×", the total she is asked for is already printed over the last bag (C1-06). She finishes Unit 1 having counted only the skip-count steps.
2. **Procedure-follower, Unit 2.** After the Watch she notices that "gets 5 more" is the only add story. She taps Add for "more" and Multiply for "Each" every time. Every Practice problem and both Test slots reward this (C1-10). On the Unit 1 Test, "Which one means 4 groups of 3?" never offers 3 × 4, so her habit of writing the bigger number first is never caught (C1-07).
3. **Student with a gap, Unit 4 Squares** ("Start from the square. 8 × 8 = ☐"). He doesn't know 8 × 8. The hint is "8 rows of 8." He types 56, which is the near fact he half-remembers. Show me says "8 × 8 = 64." He copies it and gets "Try one like it": "Start from the square. 7 × 7 = ☐". Same wall (C1-19). The strategy that would help (double the 4s; 5 rows + 2 rows) is one he has practiced, but nothing points to it here.

## 6. What's working well

- × comes in after skip counting, with Area's exact words ("3 groups of 4. We write 3 × 4. We say 3 times 4."), and groups come before rows (1A, 2A). The order of the two numbers is taught on purpose (5A).
- In the not-equal-groups Watch, the dot moves into bag 2's picture (Mr. Lee's U1 note).
- The help works. Every Check step has a Look here, a show-it and a nudge, and every Practice step has a hint, a diagnose line for the likely wrong answer (G + N, the wrong row count), and a Show me that stops at the step. The shell has Try one like it with `makeUnlike`, the retry lock, Watch first, `cfuJustPassed` and `recordSolve` stars.
- Choose the parts lets the student pick any split and answers "That works. Next time, try 5 and …" (the AP1 rule). Each part keeps all the rows, in green and pink.
- 9 × 6 is "add 1 row → 10 rows is 6 tens → take away 1 row (red slash)" (11A and the U4 note). "Add a zero" never appears.
- The pairs picture comes before the rules in words (12A). Unit 5's column hides the asked cells.
- Yes/No answers split 48–52% in Practice and 50% on the Tests, and every Yes/No has a follow-up. No Test has a repeated question key in 20,000 sittings.
- The Fact Warm-up keeps memory practice apart from strategy work, with no stars, as Mr. Lee asked. It has the countdown, a visible timer, a pause when the tab is hidden, a "quit" log and missed facts coming back.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **Tests: no answer printed in another question** (source MG7 Multiplication round 1, C1-02; all grades; please confirm the scope). Proposed sentence: "No Test question prints another question's answer in the same sitting (e.g. '5 × 6 = 30. So 6 × 5 = ☐' and then 'What is 5 × 6?'); the brute force checks every typed answer against the earlier questions' text and reports the share of sittings (target 0%)." Is this grade-specific? I'd propose all grades, since any lab that prints facts in its prompts can do it.
2. **A strategy's start fact needs its own way in** (source MG7 Multiplication round 1, C1-19; proposed grades 3–5, fact units). Proposed sentence: "When a fact strategy starts from another fact ('start from 8 × 8'), that start fact is either one the lab taught as known (0s, 1s, 2s, 5s, 10s) or its own strategy is the hint and Show me for that step; a hint never just restates the start fact."

## 8. What I could not check

- The real iPad. I could not check how the keyboard covers the boxes, the voice timing of skip counts at the 0.52 s pace, or touch on the cut buttons. I used the builder's headless screenshots and SSR renders only.
- Live play of the help ladder. I traced the ladder in code and in the step plans. I did not run wrong → wrong → Show me → Try one like it in a browser for each bucket, so the Show me picture timing is unverified.
- Unit 6, beyond its Test numbers. It was reviewed in MG6 Place Value rounds 1–2.
- **3.OA.7 "know from memory".** Bare-fact recall is practiced only in the Fact Warm-up, which has no Test or mastery (decision 10B). No Unit or Module Test can show whether a student knows facts from memory; only the Fact Warm-up Report can. I note this for Mr. Lee; it is not a finding.
- The Fact Warm-up Report's Firestore reads at a real location (the builder used a local sample).
- Real students.
