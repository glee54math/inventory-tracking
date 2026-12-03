# MG5 Even/Odd & Arrays: curriculum review, round 1

- **Lab:** MG5 Even/Odd & Arrays (`MG5/MG5_EvenOddAndArraysLab.tsx`, `MG5/EvenOddAndArraysLab/`)
- **Round:** 1 (full review)
- **Date:** 2026-12-03
- **Reviewer:** math-lab-curriculum-design-checker
- **Band assessed:** 2nd–3rd (Grade-2 plan). Audience from the caller: 2nd graders seeing this for the first time, plus older students who are behind, alone on an iPad, read-aloud lab.
- **Standards:** 2.OA.3 (Units 1–2), 2.OA.4 (Units 3–4). I used the condensed reference (`CCSS_K8_STANDARDS_REFERENCE.md:118-122`). No finding depends on exact wording.
- **Inputs read:** plan.md, vocabulary.md, look-2026-12-03.md (Mr. Lee's decisions), mockup/index.html, round-0-build.md, the shell, all 4 units, all 4 Tests, the Module Test, `diagrams/Frames.tsx`, and the follow-up and picture logic in `shared/components/KCheck.tsx`.
- **Assumed / not run:** the app needs a login, so I did not run it in a browser harness. Findings come from reading the code and checking the generators by hand. The builder's 400-run brute force reported 0 errors, and I re-checked the distractor rules myself (see Layer 6). Mr. Lee is away, so items that need him are marked **Needs the user's decision**, with a recommendation.

---

## 1. Verdict

**Ready after fixes.** No Blockers. The four units follow the plan closely, and every Check idea carries into Practice and the Test. Both of Mr. Lee's asks landed:
- Odd and even are taught by pairing. "Ends in 0, 2, 4, 6, 8" appears only as something noticed from the pairs, and it ends with "Not sure? Pair them up."
- Unit 3 shows 3 rows of 4 against 4 rows of 3.

The biggest gap is in Unit 1: **students never pair counters themselves.** Every pairing question shows still counters in rows of 5 and asks the student to pair them in their head. The second gap is in Unit 2: half of its Test questions have **no picture**, but Practice always gives one.

## 2. Top 5 changes

1. **C1-01:** Let the student do the pairing in Unit 1, with a "Make a pair" control in Now you try and a pair-friendly layout in Practice. **Needs the user's decision.**
2. **C1-02:** Add a no-picture Practice turn in Unit 2, so "Write 16 as equal addends" with no counters isn't new on the Test. Do the same for the word-only array questions in Units 3–4.
3. **C1-04 / C1-03:** Trim the Check "show it" pictures and the Practice Show me pictures so they stop at the step being asked. Today they play on to the next answer ("14 is even", "= 20").
4. **C1-06 / C1-07:** Strengthen the same total / different picture idea. The student should find A's total in Check 3 instead of being told "A has 10 too". The Turn it picture should show 4 + 4 + 4 = 12 and 3 + 3 + 3 + 3 = 12 instead of saying "12".
5. **C1-05:** Remove the three wrong-answer lines that say the answer.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Odd or Even | Strong | OK | Strong | OK | **Weak**: the student never pairs; rows of 5 make mental pairing hard (C1-01) | Strong | OK | Not run |
| 2 Equal Addends | Strong | OK | **Weak**: half the Test has no picture; Practice always has one (C1-02) | OK (C1-08) | Strong | Strong | OK | Not run |
| 3 Array totals | Strong | OK | OK (C1-09) | OK | OK (C1-07) | Strong | OK (C1-06) | Not run |
| 4 Array equations | Strong | OK | OK (C1-10) | OK (C1-03) | Strong | Strong | OK | Not run |

## 4. All findings

### Unit 1: Odd or Even

**C1-01 · Major · Needs the user's decision: students never pair counters themselves, and the rows-of-5 layout works against pairing**
- **Layers:** 5 Pictures, 3 Arc
- **Who it hurts:** the first-timer and the student with a gap. Most of all the behind student, who counts all the counters and can't split them in two.
- **Evidence:**
  - Explore "Now you try" is watch-only: pick a number, tap Play (`DeterminingOddAndEven.tsx:285-302`).
  - Every Practice problem starts "How many pairs can you make?" over still counters (`:333`, `:354`). Those are mixed up, or in rows of 5 (`Frames.tsx:170` `rowsOf5Pos`), and each row of 5 has one counter that must pair across rows.
  - The Unit 1 Test does the same (`DeterminingOddAndEvenTest.tsx:12`: smallPairs, largerPairs, scatteredPairs), as does Unit 2's oddPairs.
  - The plan's audience note says "keep every problem physically groupable — pairs of counters."
  - Today the student gets unstuck only after a wrong try, when the pairs appear (`:353` `pointing(help, 0)`). A clean solve on 17 counters means pairing 17 still dots in their head, which is close to dividing by 2.
  - Check 1 opens with the hardest case: 14 mixed-up counters (`:62`).
- **Fix (options for Mr. Lee):**
  - **(a) Recommended.** Under "Now you try" in Explore, add a "Make a pair" button. Each tap slides the next 2 counters into a pair column and says the count ("Pairs: 3"), and the button grays out when 0 or 1 counter is left. In Practice step 1, draw the "rows" buckets as 2 lines lined up one-to-one, the standard compare-rows look: the student counts the columns, and the left-over counter sticks out. Keep the mixed-up bucket and the Test pictures as they are.
  - **(b)** Make the Practice counters tappable: tap two to pair them. This is more work, and the shared engine has no such picture yet.
  - **(c)** Keep the lab as is and accept that the lab teaches mental pairing from the start.

  Optional, with any option: start Check 1 with fewer counters (for example 10) and keep 14 for a later question.

**C1-04 · Minor: Check "show it" pictures play past the step and reveal the follow-up answers**
- **Layer:** 4 Unstuck
- **Who it hurts:** a student who reaches show-it (3rd miss) on the first part. The next steps then become copy work.
- **Evidence:**
  - Unit 1 Check 1's show-it plays `pairUpFrames(14)` to the end: "7 pairs. None left over." then "14 is even" (`DeterminingOddAndEven.tsx:76`, `Frames.tsx:224-240`). Both follow-ups ask exactly that.
  - Check 2 (`:116`) ends "11 is odd". Check 4 (`:208`) ends "16 is even", and its follow-up is "Is Mia right?".
  - Unit 2 Check 3's show-it (`EvenNumbersAsEqualAddends.tsx:205`, `:218`) says "1 is left over" before the follow-up asks how many are left over.
  - Builder rule: "Trim the first step's praise and show-it so they don't give away a later step's answer."
- **Fix:**
  - For each of these show-it pictures, use `pairUpFrames(n, seed, from).slice(0, P + 1)`, which stops at the last "Pairs: …" frame. Do the same for `splitFrames(…)` in Unit 2 Check 3: stop at "Split each pair."
  - Unit 4 Check 1 already does this (`rows35.slice(0, -1)`). Follow that pattern.
  - If Mr. Lee later turns on "right answer still plays the show-it" (C1-16) for MG5, this becomes a Major: right answers would then reveal the next steps every time.

**C1-05 · Minor: wrong-answer lines that say the answer**
- **Layer:** 2 Audience
- **Evidence:**
  - Unit 1 Check 2: typing 0 gives "Look again. **One counter has no partner.**" (`DeterminingOddAndEven.tsx:118`). The answer is 1.
  - The same line appears in Unit 2's Check 3 twin follow-up (`EvenNumbersAsEqualAddends.tsx:234`).
  - Unit 4 Check 4: tapping C gives "Count the 2s. **There are 4. That is 4 rows.**" (`ArraysAsEqualAddendEquations.tsx:234`). Only one choice has 4 rows, so this names it.
- **Fix:**
  - Unit 1 and Unit 2: "Look again. Does every counter have a partner?" (the text Check 4 already uses).
  - Unit 4 Check 4: "Count the 2s. Each 2 is one row."

### Unit 2: Equal Addends

**C1-02 · Major: half the Unit 2 Test has no picture; Practice always has counters and a "How many pairs?" step first**
- **Layer:** 3 Arc ("nothing is tested that wasn't shown")
- **Who it hurts:** the procedure-follower and the student with a gap. Their only method is "count the pairs in the picture", and they have not learned 8 + 8 = 16 from memory.
- **Evidence:**
  - These Unit 2 Test questions have `visual: null`: smallEqualAddends, largerEqualAddends, fixIt, canSplitSmall/Larger and whichNumber (`EvenNumbersAsEqualAddendsTest.tsx:27-35`, `:84-88`, `:91-103`, `:107-117`). That is 6 of 10, and the pass mark is 9.
  - Every Practice type draws counters (`EvenNumbersAsEqualAddends.tsx:391-397`, `:444-450`, `:500-506`), and every equal-addends step comes after "Pair them up. How many pairs?".
  - The Module Test uses 4 of these no-picture questions.
  - The same pattern, smaller, in later units:
    - Unit 3 Test wordsTotal ("An array has 4 rows. Each row has 5…") and sameTotal have no picture, while Unit 3 Practice always draws the array.
    - Unit 4 Test wordsEquation has no picture, while Practice "Add the rows" always draws one. Unit 4's reverse questions are fine, because Practice "Build the array" is also picture-free.
- **Fix:**
  - In `evenSplitProblem`, add a no-picture variant (about 1 in 3 draws): story "Write n as equal addends." with only the `n = ☐ + ☐` step. The counters appear as help after the first wrong try: picture when `pointing(help, 0)`, pairs on Show me. That follows the self-learning rule.
  - Do the same in `canSplitProblem`: "Can n be two equal addends?" with no picture until a wrong try.
  - In Unit 3 largerArray and Unit 4 addByRows, sometimes give the array in words ("4 rows. 5 in each row.") with the picture shown only as help.

**C1-08 · Minor: the "Fix it" step's hint doesn't match its picture**
- **Layer:** 4 Unstuck
- **Evidence:** In Practice "Is Lee right?", when Lee is wrong the fix step reuses `splitStep`. Its hint is "Split each pair. One goes on top, one goes below." (`EvenNumbersAsEqualAddends.tsx:353`, used at `:469-475`). But the picture is two rows, a on top and b below, with the extras ringed (`:450`). There are no pairs to split. The Check uses the right move: "Move some from the bottom row up." (`:171`)
- **Fix:** Give `splitStep` an optional hint. For the fix case, use "Move some from the bottom row up. Make the rows the same."

### Unit 3: Arrays, How Many in All?

**C1-06 · Minor · part Needs the user's decision: Check 3 tells the student A's total, so "same total" is never checked**
- **Layers:** 3 Arc, 7 Mastery
- **Who it hurts:** the guesser and the procedure-follower.
- **Evidence:**
  - Check 3 (`RectangularArraysFindingTotal.tsx:141-186`) asks: rows in A (2), rows in B (5), total in B (10).
  - Then it says "**A has 10 too.** What is true?" (`:174`). Once A's total is given, both "Different total…" choices are ruled out by the prompt. The pick only checks "different picture", which is easy to see.
  - It also never asks how many are in each row of B (2 vs A's 5). That is where 3 rows of 4 and 4 rows of 3 actually differ.
- **Did Mr. Lee's ask land?** Yes.
  - **Explore:** Turn it, 3 rows of 4 → 4 rows of 3, side by side, with the tags "3 rows of 4 / 4 rows of 3" and "Same total: 12. Different picture."
  - **Check:** 2 rows of 5 vs 5 rows of 2.
  - **Practice:** "Turn it" types both totals, then asks "Which one has more rows?"
  - **Test:** turnedTotal, moreRows and sameTotal.

  The idea is taught; the Check just checks it lightly.
- **Fix:**
  1. Replace the step "A has 10 too. What is true?" with the typed step "How many in all in A?" (10). Then ask "What is true?" with the same 3 choices, and no total in the prompt.
  2. Optional: add "How many in each row of B?" (2) after "How many rows in B?".
- **Needs the user's decision:** Mr. Lee asked for "3 rows of 4 and 4 rows of 3 … in Explore and in the Check". The Check uses 2 × 5 / 5 × 2 instead, so that the Look here (Turn it, 12) doesn't show the Check's answer. **Recommendation: keep 2 × 5 / 5 × 2.** It is the same idea with new numbers, and a 3 × 4 Check could be answered by copying the Turn it picture.

**C1-07 · Minor: the Turn it picture says the totals instead of showing them**
- **Layer:** 5 Pictures
- **Evidence:** `turnFrames` (`Frames.tsx:648-668`) captions are "3 rows of 4. 12." → "Turn it." → "4 rows of 3. 12." → "Same total: 12. Different picture." No addition appears, so "same total" is something the student is told, not something they see. The other Unit 3 examples do show running totals.
- **Fix:**
  - On the two side-by-side frames, put `addendsEq(4, 3, "a", 3, 12)` under A and `addendsEq(3, 4, "a", 4, 12)` under B, or as the frame's `eq` one after the other.
  - Change the caption before the last one to "A has 3 rows. B has 4 rows." That names what is different.

**C1-09 · Minor: Practice "Rows and columns" never adds both ways**
- **Layer:** 3 Arc
- **Evidence:** The plan bucket is "the same array added by rows versus added by columns (same total)". `rowsColsProblem` (`RectangularArraysFindingTotal.tsx:415-453`) asks for each row, each column, then the total by columns only. "The rows make … too" appears only in the explain line.
- **Fix:** Add a last pick step: "Add the rows. Is it the same total?" (Yes / No), or a typed step, "Add the rows. How many in all?". The picture should switch to the rows banded blue.

### Unit 4: Arrays and Equations

**C1-03 · Minor: Practice Show me pictures play past the step being asked**
- **Layer:** 4 Unstuck (and the same issue in Unit 1 and Unit 3)
- **Evidence:**
  - Unit 4 "Is Lee right?" step 1 Show me plays the whole rows animation, ending "= total" (`ArraysAsEqualAddendEquations.tsx:506`). Steps 2–3 then ask for each row and the total.
  - "Build the array" step 1 Show me plays `buildFrames` to "5 rows of 4. 20 in all." (`:443`). That answers the array pick and the total.
  - Unit 1 step 1 Show me plays `pairUpFrames` to "n is odd" (`DeterminingOddAndEven.tsx:351`). That answers steps 2–3.
  - Unit 3 "Turn it" Show me only adds row outlines, with no running count (`RectangularArraysFindingTotal.tsx:468`). It doesn't teach the adding it describes.
  - A Show me already costs the clean solve and triggers "Try one like it", so this is Minor.
- **Fix:**
  - Unit 4 Lee step 1: play `play.slice(0, -1)` or a still with one row lit.
  - Unit 4 Build step 1: `buildFrames(…).slice(0, rows + 1)`, without the "in all" frame.
  - Unit 1 step 1: `pairUpFrames(…).slice(0, P + 1)`.
  - Unit 3 Turn it: on `showing(help, 0/1)`, play `arrayAddFrames(r, c, "row", "total")` for that array, A or B.

**C1-10 · Minor: the boxes always give the number of addends in Practice**
- **Layers:** 3 Arc, 7 Mastery
- **Evidence:**
  - `eqStep` draws exactly n addend boxes (`ArraysAsEqualAddendEquations.tsx:345-353`). In "Add the rows" and "Add the columns", the student only has to supply the addend size; the box count gives away how many addends there are.
  - The plan names the size vs. count flip as this unit's misconception. Practice catches only the size half, through the diagnose.
  - The count half is recognized in "Is Lee right?" but never typed. The Unit Test asks it outright: columnsCount, "How many addends do you write?". So does Check 2 ("How many 3s did you add?").
- **Fix:** In `byProblem`, add a typed step before the equation: "How many {rows / columns}? That is how many addends." Name the mistake for typing the size: "That is how many in one row." Then show the boxes.

### Shell / all units

**C1-11 · Polish: "Skip count by 3s/4s" hints give no move to a student who can't skip-count by 3s or 4s**
- **Layer:** 4 Unstuck
- **Evidence:** In Unit 3, `:351` and `:438`; in Unit 4, `:472` and `:526`. These say only "Skip count by {n}s." Grade-2 skip counting is by 2s, 5s, 10s and 100s, and Mr. Lee allowed naming it. The Check already uses the better form: "Add 5 more to 10."
- **Fix:** Use "Add {n} for each row: {n}, then {n} more …". Keep "Skip count by {n}s" only for 2s and 5s, or add the add-on line after it.

**C1-12 · Polish: the 2 × 2 array lets rows + columns pass**
- **Evidence:** In `smallArrayProblem` (`RectangularArraysFindingTotal.tsx:326`) and the Test (`RectangularArraysFindingTotalTest.tsx:24`), 2 + 2 = 2 × 2 = 4. The named mistake (`:357`) is right there, and it earns a clean solve.
- **Fix:** Drop [2, 2] from both pools, or replace it with [2, 4].

**C1-13 · Polish: Explore "Now you try" at 1 row or 1 column**
- **Evidence:** `arrayAddFrames` writes "1 rows. 4 in each row." and "Skip count by 1s" (`Frames.tsx:582`, `:595`). The steppers allow min 1 in Units 3–4.
- **Fix:** Set the stepper min to 2, or use singular words and skip the "skip count" caption when the count is 1. The grammar side is the English checker's.

**C1-14 · Polish: two Look-here spots show the Check's answer in the flipped role**
- **Layer:** 3 Arc
- **Evidence:**
  - Unit 3 Check 1 asks "How many in each row?" (3, for 2 rows of 3). Its Look here, the rows example, opens on "**3 rows.** 4 in each row." (`Frames.tsx:582`).
  - Unit 4 Check 2 asks "What number goes in each box?" for the columns (3). Its Look here shows "**3 columns.** Each column has 4."
  - A student who makes the rows/columns flip and copies the 3 is marked right.
- **Fix:** Change Unit 3 Check 1 to 2 rows of 5: 5, 2, 10. Q3's B uses 5 rows of 2, so check the overlap with Q3. Alternatively, use 4 rows of 2 for Unit 4 Check 1–2. Low priority.

**C1-15 · Polish: connect equal addends to "doubles"**
- **Evidence:** "double" is on the earlier labs' word list (Grade-1 vocabulary header). Unit 2 never says that 12 = 6 + 6 is a doubles fact, and that link is the efficient way to solve the no-picture Test questions (C1-02).
- **Fix:** Add one Explore caption to the 12 example: "6 + 6 is a double."

**C1-16 · Polish · Needs the user's decision: turn on "a right answer still plays the show-it" for MG5?**
- **Evidence:** MG5 does not use `PlayShowOnRight` (only MG2 does). The rule says other labs wait for Mr. Lee's OK.
- **Recommendation:** Turn it on only after C1-04 is fixed. Otherwise right answers would reveal the follow-up answers.

## 5. Persona walkthrough highlights

- **Behind 2nd grader, Unit 1 Practice, 17 counters in rows of 5 (5/5/5/2).** "How many pairs can you make?" They count all of them and type 17. The named nudge says "That is how many counters. Count the pairs", and the pairs appear outlined. They count 8 outlines, then "How many left over?" (1, easy now), then Odd. That earns no star, so "Try one like it" gives 13 counters in rows of 5, and the same thing happens again. They are never stuck, but they learn pairing only by watching it happen after a miss (C1-01).
- **Procedure-follower, Unit 2 Test.** Practice taught "count the pairs, the parts are the pairs." The Test asks "Write 18 as equal addends" with no counters. A student who doesn't know 9 + 9 from memory has no picture to count. Four or more such questions against a pass mark of 9 out of 10 means a likely fail (C1-02).
- **Guesser, Unit 3 Check 3.** They tap through "What is true?" after being told "A has 10 too". Two of the three choices are ruled out by the question, so the same-total idea is passed without being shown (C1-06).

## 6. What's working well (keep)

- **Pairing first, everywhere.** Every odd/even hint, Show me and Key Idea uses "none left over / 1 left over". The ones-digit pattern lives only in the 4th tab, and it ends "Not sure? Pair them up." Check 4 makes the student pair to check Mia's "it ends in 6". This is exactly Mr. Lee's decision 2.
- **One model through the whole lab.** Pairs, then split pairs (Unit 2: top row blue, bottom row orange). The same blue rows / orange columns / violet total in Units 3–4. Before → action → after animations, with spoken captions and the efficient way shown (running totals, never re-counting from 1).
- **The Checks are well built.** One at a time, 44–85% typed, follow-ups on the right, twins on two-button picks, Yes/No answers varied. The Look-here spots point at teaching, not answers (one small exception, C1-14).
- **Traps carried all the way.** Each Check trap is in Practice and in the Test:
  - mixing doesn't change odd or even
  - adds-to-n is not the same as equal addends
  - an odd number has no equal addends
  - the turned array has the same total
  - the rows-vs-addend flip
- **Mastery is solid.** "Try one like it" is wired in the shell. Stars come only from Mixed, through `recordSolve`. The Tests use grey pictures with no colors and no answers drawn. Module Test pass mark 19 out of 20.
- **Unit 3 asks for totals; Unit 4 asks for equations,** as the plan requested.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; not edited)

1. **From MG5 Unit 1; K–3:** "When a unit's idea is an action on objects (pair them, group them, share them), the student does that action at least once in Explore ('Make a pair' / tap to group), not only watches it. A Practice picture's layout must not work against the action: no rows of 5 for a pairing question."
2. **From MG5 Unit 2; all grades:** "If a Test question gives no picture, at least one Practice draw of the same skill also gives no picture, with the picture appearing only as help after a wrong try."
3. **From MG5 Units 1, 4; all grades:** "A Practice Show me picture, like a Check show-it, stops at the step being asked. Slice the frames, don't play the whole problem."

## 8. What I could not check

- The running lab: login-gated, and no browser harness was run. Not checked: animation timing and voice, number-pad placement at 5 sizes, the Watch-first gate, the "Try one like it" flow end to end, the Look-here jump and the side-by-side voices.
- The real iPad voice saying "pair". The Grade-1 vocabulary notes that "pair" was heard as "pear" (E1-28). That belongs to the English checker, but it matters here because "pair" is this unit's core word.
- Real students.
- Generator math was checked by reading the code, not by my own 10,000-run script. No collisions are possible:
  - Unit 4 reverse "other" option vs the flip
  - Unit 4 whichRowsEquation flip vs the columns equation
  - Unit 2 whichNumber odds
  - Unit 3 and Unit 4 distinct-pair arrays

  The builder's 400-run brute force reported 0 errors.

**Counts:** Blocker 0 · Major 2 · Minor 8 · Polish 6.
