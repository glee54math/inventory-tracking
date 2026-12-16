# MG8 Factors, Multiples & Patterns: curriculum review, round 2 (re-review)

- **Lab:** MG8 `FactorsMultiplesAndPatternsLab`, 4 units + Module Test, after the round 1 fixes (uncommitted).
- **Round:** 2 (re-review) · **Date:** 2026-12-13 · **Reviewer:** math-lab-curriculum-design-checker
- **Grade band assessed:** 4th grade and up: reasoning in words, vocabulary and "is it always true?" traps are expected. The student works alone on an iPad with read-aloud on. The lab needs MG7 Multiplication Foundations, MG7 Division & Word Problems and MG8 Dividing Bigger Numbers first, so "R" and sharing by place are known.
- **What I read:** `round-1-merged.md` (with Mr. Lee's Q1–Q3), `round-1-fixes.md` (with "Decided while Mr. Lee was away"), `round-1-curriculum.md`, `round-0-build.md`, `plan.md`, `mockup/answers.json`, 4.OA.4 and 4.OA.5, the shell, every listed unit and Test file, `fmKit.tsx`, `fmScenes.tsx`, `lib/fmLogic.ts`, and the shared changes (`shared/anim/HundredChart.tsx`, `shared/components/groupsSentence.ts`, `BoardCell.signSay` / `blankAs` in `types.ts`, `StepProblem.tsx`, `StepLines.tsx`, `SignPick.tsx`). I did not read `round-2-english.md`.
- **How I checked:**
  - A **real browser pass**: headless Edge driven over CDP from Node 22, on a temporary harness page (deleted afterwards). The harness put Practice problems, the Unit Tests and each Explore + Check inside the lab's own CSS and rail. 36 screenshots are in `screenshots/round-2/`.
  - A **brute force**: the real unit files bundled with esbuild into a Node script (scratchpad, deleted). It ran 3,000 draws per Practice kind and 20,000 sittings per Unit Test and the Module Test.
  - I answered wrong on purpose and opened Show me on the problems listed below.

## 0. Status of the round 1 fixes

All 50 rows marked **Fix** in `round-1-merged.md` were checked in code, and the rows marked "browser" also on screen. **Result: 46 Fixed · 1 Not fixed · 1 Partly fixed · 2 Fixed, but caused a new problem.**

| ID(s) | Status | Evidence / note |
|---|---|---|
| C1-01 | Fixed | Browser: the 4s replay says "Even, even, even, even, even, even. 4 is even. Each group of 4 makes pairs…" (`u1-claim-k4-wrongtap-820x1180.png`). For odd k: "Some multiples of 5 are odd, and some are even." |
| E1-01 | Fixed | "36 is even. 36 = 2 × ☐" uses a new even number each time (`PrimeCompositeTest.tsx` ONE_TWO). |
| E1-02 | Fixed | "To check 53, we try 3, 5, 7 and so on. At which number do we stop? ☐" in Practice, the Unit Test and the Module Test. |
| C1-02 + E1-04 | Fixed | The Practice Yes/No explains say only the decision. The brute force found no explain that holds the next step's answer. |
| C1-03 + E1-25 + E1-05 | Fixed | Every Check replay stops on the decision: U1 Q2 blind → decide, Q3 ten → decide, Q4 turns (row to 18; follow-up 3 × 8). U2 Q3 stops at the line for 6. U3 Q1 says "1 = 1 × 1…", Q2 stops at 3, Q3 ten → decide. U4 Q1 shows "5 + 3 = ?", Q2 has separate 6-term frames, and Q4 is blind → decide. |
| C1-04 | Fixed | Browser: only 0 and k are labeled, and the line runs past n (`u1-explore-1180x820.png`, `u1-ismult-hopline-start-820x1180.png`). |
| C1-05 | Fixed | There is a Watch step for the multiples of 4. "Even → Yes" is right in 56% of draws. The follow-up is "Type a multiple of 7 that is even", and any right answer counts. |
| C1-06 + C1-23 | Fixed (rows as written) | Step 2 now goes both ways and the buttons are shuffled; step 3 is real work. **But step 1's right answer is still always the "factor" sentence** (new finding C2-02). |
| C1-07 + E1-10 + C1-25 | **Fixed, but caused a new problem** | The Test board now runs 1–2 lines past the stop. But the prompt says "On each line, tap…". A 🛑 on a line past the stop is graded wrong, and a tapped sign can't be cleared (C2-01). The stop is also always 2nd or 3rd from the bottom. |
| C1-08 | Fixed | `middleFrames(6)` is after the 36 list, and `LOOK.stop` points there. |
| C1-09 | Fixed in Unit 2 | `placeHint` is on every list line past the times table, and near-100 lists come 1 turn in 8. **The same broken hint is still in Unit 3's "Is Ben right?"** (C2-04). |
| C1-10 | Fixed | The follow-up asks a term at a drawn place. Brute force: 0 copies of the printed start. |
| C1-11 | **Not fixed** | `hideDoneUntil = 5` is off by one. Way 1 comes back on screen at step 6, the step that asks the same question (browser: `u4-compare-way2-last-820x1180.png`). See C1-11 below. |
| C1-12 | Fixed | Half the sums draws have no kind words and no picture. |
| C1-13 | Fixed | The pairs picture shows only the ones digit, and columns are 96 px or less. It is readable at 820 wide (`u4-feature-wrongtap-820x1180.png`). |
| E1-03 | Fixed (in this lab) | Pick prompts say "Tap check ✓, cross ✗ or stop 🛑." The fixer's choice to leave the shared `SYMBOLS` alone is sound: ✓ and ✗ are badges in 79 other files. |
| E1-06 | Fixed | The first Watch names the rule and the terms. |
| E1-07 | Fixed | No "the square" in student text (grep). |
| E1-08 | Fixed | "1 group of 8". With 0 more groups, the sentence is "85 = 10 groups of 8 + ☐". |
| E1-09 | Fixed | One prime definition everywhere. "A prime has 2 factors" is gone (grep). |
| E1-14 | Fixed | "The other factor" in Units 2–3 and the Tests. "Partner" is left only in code names. |
| C1-15 | **Fixed, but caused a new problem** | Half the "not a multiple" draws now ask "n ÷ k = ☐ R ☐". But q is printed one line above it ("6 × 7 = ☐, 6 × 8 = ☐"), so finding q is still never practiced (C2-07). |
| C1-16 | Fixed | A Yes no longer asks q twice. |
| C1-17 | Fixed | The three Look here lines name what to look at, not the answer. |
| C1-14 | Fixed | The pick Show me lines give the reason without the next number. |
| C1-20 | Fixed | Every Practice list, and Check Q2, ends with "All factors". |
| C1-18 | Fixed | The prime follow-up is the stop number. Ben's stop numbers are 7, 9 and 11 about equally. The "1 and 2" answers are spread. |
| C1-19 | Fixed | The 4th Watch tab adds 6, then subtracts 4. |
| C1-21 | **Partly fixed** (as the fixer said) | Browser: the Watch arrays and lists in the pair columns are still small at 820 × 1180. The "3 rows of 4" squares draw at about 12 px (`u2-explore-820x1180.png`). Kept as C1-21, Minor. |
| C1-22 + E1-17 | Fixed | The prompt says "already crossed out" only when something is. The Watch names the sieve. |
| E1-11, E1-12, E1-13, E1-15, E1-16, E1-18 … E1-24, E1-26 … E1-32 | Fixed (spot-checked) | Wording rows; the English checker owns the detail. |
| Out-of-lane (English §5) | Fixed | The Module Test has 5 questions per unit. 1 sieve window in 4 is 1–20. |
| C1-24, C1-27, C1-28, C1-29 | Fixed | "Always odd" is now right in 55% of draws. |

**My view of the fixer's "Decided while Mr. Lee was away" choices:**
- **1 (E1-03 in this lab only):** agree.
- **2 (whole board on half the lists):** a good idea, but the past-the-stop lines in Practice can't be tapped, while on the Test they can be, and must stay empty. So the Test's real decision is still not practiced (C2-01).
- **3 (80/20 claim mix):** agree. "Odd → No" is always right, but odd claims are only 10% of draws.
- **4, 5, 6, 7, 9, 10, 11, 12:** agree.
- **8 ("1 and 2" follow-ups):** fine as facts, but the "Which prime is even?" step is asked over a picture that says "2 is the only even prime" (C2-09).

**Shared code (other labs):**
- The changes are additive. Without the new props, `HundredChart` renders exactly as before (I diffed it against the old MG1 file; only optional props were added).
- `fillIn` / `frameText` are unchanged; only an optional `accept` was added. MG7 Division re-exports them.
- `signSay` and `blankAs` default to the old behavior: "sign" is said, and an empty box counts as 0.
- In the browser, these screens rendered with no console errors:
  - MG1 Place Value to 120 (Explore with the hundred chart, and a Practice problem): `other-mg1-*.png`;
  - MG7 Division Fact Fluency (the groups-sentence fill-in on step 2): `other-mg7d-*.png`;
  - MG8 Multiplicative Comparison (Explore and a Practice problem): `other-mg8mc-*.png`.
- In Node, all 20 MG7 Division generators ran 200 draws each without an error.
- **The other labs are unaffected.**

## 1. Verdict

**Ready after fixes.** Round 1's big pattern, replays and explains that showed the next answer, is fixed almost everywhere. The odd/even caption is now true, and the list and the middle-square explanation are well built. What is left is narrower but real:
- way 2 of Compare ways still copies way 1 (an off-by-one);
- the Unit 2 Test's whole list now marks a natural reading of its own instructions wrong;
- several answers are the same most of the time (the "factor" sentence, "past the times table" Yes draws, a repeated Test claim);
- Unit 3 still has a hint that fails past the times table.

## 2. Top 5 changes

1. **Fix the Compare-ways hide** (C1-11): `hideDoneUntil = 6`, not 5. It is a one-number change, and it is the reason Compare ways exists.
2. **Make the Test's whole list grade the student's stop, not their reading of the prompt** (C2-01). Accept 🛑 or empty on lines past the stop, let a tapped sign be cleared, and say "Tap 🛑 on the line where you stop."
3. **Remove the fixed answers** (C2-02, C2-03, C2-05):
   - vary which sentence of "Which is true?" is right;
   - widen the "past the times table" Yes problems (only 5 exist now);
   - stop the "1 and 2" claim from coming twice in one Unit 3 Test.
4. **Use the share-by-place hint in Unit 3's "Is Ben right?"** (C2-04). "How many groups of 3 is 69?" is itself past the times table.
5. **Practice finding q** (C2-07). Ask "n ÷ k = ☐ R ☐" before the line that prints q, as the Test does.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Multiples | Strong | OK | OK | OK | Strong | Strong | **Weak:** only 5 "past" Yes problems; "1 more group" in 67% (C2-03). q is printed before "÷ = ☐ R ☐" (C2-07). | OK |
| 2 Factor Pairs | Strong | OK | OK | Strong | OK (a Check array shows the answer, C2-10) | Strong | **Weak:** "Which is true?" is always "factor" (C2-02). The Test list grades a 🛑 past the stop wrong (C2-01). | OK (Watch small, C1-21) |
| 3 Prime or Composite | Strong | OK | OK | **Weak:** Ben's hint past the times table (C2-04) | OK | Strong | **Weak:** a Test claim repeats in 24% of sittings (C2-05) | OK |
| 4 Patterns | Strong | OK | Strong | OK | Strong | Strong | **Weak:** Compare way 2 copies way 1 (C1-11) | OK |

## 4. All findings

Counts: **Blocker 0 · Major 6 · Minor 8 · Polish 3.**

### Unit 4: Number and Shape Patterns

**C1-11 · Major · Layer 7 · Not fixed (off by one).** Way 1 is hidden only while the current step is below 5 (`StepProblem.tsx:686`: `current < step.hideDoneUntil`). `NumberShapePatterns.tsx:479` sets `hideDoneUntil = 5`, and step index 5 is way 2's last step, "So is the 12th term odd or even?". So when that step opens, way 1's chip and explain come back: "So is the 12th term odd or even? **even**. 38 is even." That sits right above the same question.
- *Evidence:* browser, `screenshots/round-2/u4-compare-way2-last-820x1180.png` (step 6 active, way 1's answer on screen).
- *Who it hurts:* the procedure-follower. Way 2 becomes a copy, and the "do it two ways" bucket gives a star without using the pattern.
- *Fix:* `steps[k].hideDoneUntil = 6` (the index of the ComparePick step) for k = 0, 1, 2. Rule gap 1 below.

### Unit 2: Factor Pairs

**C2-01 · Major · Layers 3 / 7 · New problem from C1-07.** The Test's whole list now runs 1–2 lines past the stop (`fmKit.tsx:232-240`). Three things make a student who knows the method lose the question:
- **The instructions.** The prompt says "On each line, tap check ✓, cross ✗ or stop 🛑…" (`FactorPairsTest.tsx:24`). Tapping 🛑 on "Try 6." and "Try 7." after stopping at 5 is a natural reading. Those lines are right only when left empty (`blankAs: EMPTY`, answer 999), so any tap is wrong. "Leave the other blanks empty" reads as being about the number boxes.
- **No undo.** Once a sign is tapped, the picker reopens with only ✓ ✗ 🛑, never empty (`SignPick.tsx:35-47`; browser: reopened picker shows "✓ ✗ 🛑" only). One stray touch on an iPad ruins the question for good.
- **Not practiced.** On Practice's whole board, the lines past the stop are not tappable (`EmptyPick`, `fmKit.tsx:57`), and the stepper decides when the list ends. So "leave the rest empty" is never practiced.

There is also a weaker hint in the layout: the stop is always the 2nd or 3rd line from the bottom.
- *Evidence:* `screenshots/round-2/u2-test-wholelist-past-stop-820x1180.png` (22: lines to "Try 7.", the stop is 5).
- *How often:* 2 questions of every Unit 2 Test and 1 of the Module Test. Pass is 9 of 10, so this one misreading fails the Unit Test.
- *Who it hurts:* the first-timer who follows the instructions word by word.
- *Fix:*
  - Grade the past-the-stop lines as right when they are empty **or** 🛑 (only the first 🛑 must be on the stop line). This needs an `accept` or `blankAs` that allows two values.
  - Change the prompt to: "Find every factor pair of 54. Tap ✓ or ✗ on each line until you can stop. Tap 🛑 on the line where you stop. On a ✓ line, type the other factor."
  - Let a tapped sign be cleared (tap it again, or an empty choice) on `blankOk` sign cells.
  - Draw every board to a fixed last line ("Try 11.": past every stop up to 99), so the last line never hints where the stop is.
  - Give one Practice kind the same live board.

**C2-02 · Major · Layer 7 / 1.** In "Factor or multiple?", step 1's right answer is always the same sentence. The choices are "b is a factor of n" and "b is a multiple of n". Since b < n, the right one is always "…is a factor of…" (`FactorPairs.tsx:383, 389`). The same happens in Test `wordsQ` (`FactorPairsTest.tsx:70`) and Check Q4.
- *Evidence:* brute force: 3,323 of 3,323 "words" draws had the "factor" sentence right.
- *How often:* 2 of 3 "Factor or multiple?" draws, 2 Unit Test slots and 1 Module Test slot.
- *Who it hurts:* the procedure-follower. "Always pick the factor sentence" passes the only Test check of "a number is a multiple of each of its factors" (4.OA.4).
- *Fix:* about half the time, make the sentences about n: "n is a multiple of b" (right) and "n is a factor of b". Also mix in pairs where the false sentence uses the other word ("n is a factor of b" vs "b is a factor of n"). Keep the buttons shuffled.

**C2-06 · Minor · Layer 7.** On the Test's whole list, the "All factors" row always has exactly 2 more boxes than the factors (`fmKit.tsx:244-246`). So boxes − 2 tells the factor count, and from it the "Count" box. The checklist says: "Answer rows don't show the answer's size."
- *Fix:* always draw 12 boxes (the most factors any number up to 99 has), or add 1–4 extra at random.

**C2-08 · Minor · Layer 7 (spreads).**
- "Did Maya find them all?" Yes → "How many factors does n have?" is 8 in 47% of Practice right claims and about 65–70% of Test right claims (`mayaQ`; the "many" pool is mostly 4-pair numbers).
- "How many?" step 1 ("How many factor pairs?") is 2 in 45% of draws (brute force).
- *Fix:* add 3-pair numbers (6 factors: 18, 20, 28, 32, 44, 45, 50, 52, 63, 68, 75, 76, 92, 98, 99) to the Maya and `mayaQ` pools, and use fewer "few" numbers in "How many?". Re-check that no answer is above 40%.

**C2-10 · Minor · Layer 5.** In Check Q1, "18 squares in 3 equal rows. 3 rows of ☐", the ask picture already draws the empty 3 × 6 array with dashed squares (`arrayFrames` start frame, `Arr shown={0}`, `fmScenes.tsx:351`). Counting one row gives 6. The step "Another factor pair of 18: 2 and ☐" does the same with a dashed 2 × 9.
- *Evidence:* `screenshots/round-2/u2-explore-820x1180.png`.
- *Fix:* on these two ask frames, show 18 loose squares, or only the row labels. Draw the dashed grid on the hint and the full rows on Show me.

**C2-13 · Polish · Layer 5.** In Check Q4's last step, "30 is also a multiple of 3. 3 × ☐ = 30", the nudge and Show me talk about "each row of 6 is 2 groups of 3". The picture shows rows of 6 split 5 + 1 (chunked by 5), not 3 + 3.
- *Fix:* a frame that splits each row into 3 + 3, or a nudge that fits the picture ("Skip count by 3 along the rows").

**C2-14 · Polish · Layer 7.** The step meter under a list has 2 segments per line plus 2. So its length tells how many lines the list has, which is where it stops. On the prime list, it also tells prime (long) from composite (short). Few grade 4 students will decode this; noted only.

### Unit 1: Multiples

**C2-03 · Major · Layer 7 (spreads).** "Past the times table" Yes draws are only 5 problems. `drawPast(true)` uses k = 7, 8 or 9 and n from 71 to 99, minus 84 and 91, so the only Yes draws are 77 and 98 (k = 7), 88 and 96 (k = 8), and 99 (k = 9). That means:
- the "☐ more groups" box is 1 in 67% of Yes draws;
- "99 and 9" is a third of all Yes draws;
- the Test `pastQ` slots (2 per Unit Test, 1 in the Module Test) have the top answer "1 | 11" in 32–37% of all sittings.
- *Evidence:* brute force, and `fmLogic.ts:221-229`.
- *Who it hurts:* the guesser, who types 1. It also hurts anyone who has met 99 and 9 three times.
- *Fix:* draw Yes problems from k = 4…9 with n from 10k + k to 99 (44, 48, 52, 56, 60; 55, 60, 65, 70, 75; 66, 72, 78, 84, 90, 96; 77, 98; 88, 96; 99), still leaving out the Watch and Check numbers. Pick k first, then n. Re-check: no box above 40%, and no problem above about 5%.

**C2-07 · Minor · Layer 3 · New problem from C1-15.** The new "n ÷ k = ☐ R ☐" draws come right after the between line, and that line prints q ("17 is between two multiples of 2. 2 × 8 = ☐, 2 × 9 = ☐", then "17 ÷ 2 = ☐ R ☐"; `Multiples.tsx:298-306`). So finding which multiple is below n, the thing the Test asks with no help (`MultiplesTest.tsx:17`), is never done unprompted in Practice.
- *How often:* all of those draws, about 25% of the "Is it a multiple?" and "Close, or a multiple?" draws.
- *Fix:* on those draws, ask the R pair first ("Skip count by 2. What is the last multiple before 17?" as the hint), then the between line. Or write the between line as "2 × ☐ = ☐, 2 × ☐ = ☐".

**C2-15 · Polish · Layer 7.** "Past the times table" No asks the left-over twice: the groups sentence's last box, then the R box of "n ÷ k = ☐ R ☐" (`Multiples.tsx:387-393`). That is fine as scaffolding, but the R box is a copy of the student's own line. Option: ask only "n ÷ k = ☐" with the R prefilled from the line, or drop the R box.

### Unit 3: Prime or Composite

**C2-04 · Major · Layer 4 · The same problem as C1-09, in another unit.** "Is Ben right?" (No) uses the groups sentence starting at 10 groups for any composite past the table (`PrimeComposite.tsx:321-322`). With f = 3 and n = 63, 69, 81, 87, 93 or 99, the hint is "10 groups of 3 is 30. 99 − 30 = 69. **How many groups of 3 is 69?**", and 69 ÷ 3 is itself past the times table. Show me then states "69 is 23 groups of 3" with no method.
- *Evidence:* browser, `screenshots/round-2/u3-ben-99-showme-groups-820x1180.png` (23 orange "3" boxes, then the answer).
- *How often:* 6 of the 12 wrong-claim numbers, so about 25% of "Is Ben right?" draws. Test `benQ` asks "99 = 3 × ☐" for the same numbers.
- *Who it hurts:* the student with a division gap. Decision 3A's "start at 10 groups" was chosen for k = 7–9, where at most 4 more groups are needed.
- *Fix (Mr. Lee's Q1 precedent):* add `placeHint(n, f)` to this hint ("Share by place. 9 tens ÷ 3 = 3 tens. Then the ones: 9 ÷ 3."), as `pcProblem` already does (`:294`). Or, for f = 3, ask "n = 3 × ☐" with that hint instead of the 10-groups sentence.

**C2-05 · Major · Layer 7 (Tests never repeat).** The Unit 3 Test asks the same "1 and 2" claim twice in **24% of sittings**, for example "Ben says 2 is prime" with "Which is the next prime after 2?" both times. `oneTwoQ` is tagged with `answers: []` and no fact, so `distinctQ` never compares two of them (`PrimeCompositeTest.tsx:69`).
- *Evidence:* brute force, 20,000 sittings.
- *Fix:* key `oneTwoQ` by its claim (for example `tagQ(…, { n: claimIndex, m: 0 })`), or draw the two slots from the six claims without putting one back. Then re-check that each slot is Yes in 40–60% of sittings.

**C2-09 · Minor · Layer 5 / 7.** In "1 and 2", after "Ben says every prime is odd" (No), the follow-up "Which prime is even? ☐" is asked over `ex12.at.lines[3]` (`PrimeComposite.tsx:350`). That frame prints "2 is the **only even prime**."
- *How often:* half the draws open with the picture; on the other half it comes in after any wrong tap and stays.
- *Fix:* ask the follow-up over `ex12.at.start` (or `lines[1]`), and keep `lines[3]` for Show me.

### All units / Tests

**C2-11 · Minor · Layer 7 (Tests: no answer printed in another question).** Most Test generators tag only the main number (`answers: [n]`), not the follow-up's answer. So `distinctQ` can't stop another question from printing it.
- *How often* (brute force, typed answers 11 or more, not in their own question): about 0.78 per sitting in the Unit 2 Test, 1.5 in the Module Test, 0.26 in Unit 3 and 0.16 in Unit 4.
- *Examples:* "Is 3 a factor of 63? 3 × ☐ = 63" in the same sitting as Maya's list "…3 and 21…". "Is 88 prime? 88 = 2 × ☐" with 44 printed in another question.
- The Unit 4 Test also repeats a tiles question in 0.26% of sittings.
- *Fix:* pass every typed answer (follow-ups included) in each `tagQ`'s `answers`, and key `shapeQ` by (a, b).

**C2-12 · Minor · Layer 4.** In Units 3–4, a Practice wrong-tap replay plays to the end of the picture, so it shows the follow-up's number:
- "Prime or composite?" (Yes/No) plays the list to its end (the f × q line), then asks "n = f × ☐";
- Ben's right claim plays to the stop line, then asks the stop number;
- Sam's feature plays all 5 terms, then asks the 4th or 5th term in about a third of draws.

Unit 1 already ends these replays on the decision (blind → decide). A wrong tap already owes "Try one like it", so no star is lost. But the next box is still a copy.
- *Fix:* end each `playOnMiss` at the frame that shows the decision: the last line before the found factor or the stop, and the odd/even column without the number.

**C1-21 · Minor · Layer 8 · Partly fixed.** The Watch pair columns still scale the 520-px scenes to about 50–65% at 820 × 1180. For example, "3 rows of 4" squares draw at about 12 px (`u2-explore-820x1180.png`), and the 36 list text is small.
- *Fix:* as round 1 said, a compact pair-column layout, or show the Watch as one column below 900 px wide.

## 5. Persona walkthrough highlights

- **Procedure-follower, Unit 4 "Compare ways" (Start at 5, Add 3).** He writes the 12 terms, taps "even", then taps "odd" for 5 and "switches" for 3. Way 2's last question appears with "So is the 12th term odd or even? even. 38 is even." just above it. He taps "even" without using the pattern and earns the bucket (C1-11).
- **First-timer, Unit 2 Test, the factor pairs of 22.** She marks ✓ 1 × 22, ✓ 2 × 11, ✗ 3, ✗ 4, and 🛑 on "Try 5". The prompt said "On each line, tap…", so she taps 🛑 on "Try 6" and "Try 7" too. She can't take those taps back, and the question is marked wrong. With pass at 9 of 10, she fails the Unit Test after doing the method right (C2-01).
- **Student with a division gap, "Is Ben right? 99".** He taps No, which is right. He then needs "99 = 10 groups of 3 + ☐ groups of 3". The hint asks "How many groups of 3 is 69?". He misses twice, and Show me says "69 is 23 groups of 3". He copies it and owes a retry, which can be 93 or 87 (C2-04).
- **Guesser, Unit 1 "Past the times table".** After a few Yes draws she types 1 in the "more groups" box and is right two times in three (C2-03).

## 6. What's working well

- **Replays.** Round 1's replay and explain leaks are gone across all four Checks; every Yes/No replay now ends on the decision. The hop line is honest: only 0 and k are labeled, and the end is random.
- **Odd/even.** The odd/even multiples picture is true for every k. The even case is in the Watch, and the claim word no longer decides the answer.
- **Unit 2's method.** The list is Mr. Lee's method: 1, 2, 3 … in order, one line each, "the other factor", and "you've reached the other half". It now has a reason: 6 rows of 6 is the middle, and the pairs turn around after it. Hints past the times table use share by place. Every list ends with all the factors in order.
- **Unit 3's definition.** One prime definition that leaves out 1, used the same way in the Watch, Check, Practice and Tests. The sieve now sometimes starts at 1, so the student crosses out 1 and keeps 2, 3, 5 and 7 themselves.
- **Unit 4.** "Term" and "rule" are taught, there is an even-step and subtract tab, the sums are asked without the kind words half the time, and the pairs picture is readable.
- **Yes/No balance.** Every Practice Yes/No is 50–55% Yes, and every Test claim slot is exactly 50% (turns within a sitting).
- **Shared changes.** They are additive and safe for other labs (checked in code and in the browser).

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **`hideDoneUntil` points one step past the copy** (from C1-11; all grades, extends "Compare ways: hide way 1's numbers"): "`hideDoneUntil` is the index of the first step that may see way 1 (the pick), never way 2's last step. Check it in the browser with way 2's last step open."
2. **A box that must stay empty can be cleared and is asked plainly** (from C2-01; grades 3–5 whole-method Tests): "A Test line past the stop is right when left empty or marked 🛑; any tap-only box that may need to stay empty can be cleared, and the prompt says 'Tap 🛑 on the line where you stop' rather than 'On each line, tap…'. The same live board appears in one Practice kind."
3. **A two-sentence pick never has the same right word every time** (from C2-02; all grades): "In a 'Which is true?' pick, the right sentence's key word (factor / multiple, more / less) is each word in 40–60% of draws."
4. **Count the distinct problems in each branch** (from C2-03; all grades): "For each Yes/No branch of a generator, list the distinct problems it can make; fewer than about 15 is a finding, and no single problem above about 5%."
5. **Hints past the times table fit the numbers, in every unit** (from C2-04; grades 3–5; extends round 1's rule 6): "Any 'how many groups' hint whose answer is past 10 uses the share-by-place hint the needed lab taught, wherever the step appears (lists, claims, sentences)."
6. **Test tags carry every typed answer** (from C2-05, C2-11; all labs with Test no-repeat): "Each `tagQ` lists every typed answer, follow-ups included, and a question with no numbers is keyed by its claim, so `distinctQ` can redraw it."

## 8. What I could not check

- Real iPad speech, including how "check ✓, cross ✗, stop 🛑" sounds on Safari's voice.
- The help ladder with the sound on (the harness ran muted). Spoken text was checked as captions only.
- Sizes other than 820 × 1180 and 1180 × 820 (I did not run 1133 × 744, 1366 × 1024 or 744 × 1133 this round).
- Whether the Check moves while the Watch plays (not re-measured).
- Real students, especially how long a whole-board list takes and whether they read "On each line" as I expect in C2-01.
