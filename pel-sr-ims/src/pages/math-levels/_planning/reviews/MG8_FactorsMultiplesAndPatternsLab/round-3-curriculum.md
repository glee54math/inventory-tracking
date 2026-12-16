# MG8 Factors, Multiples & Patterns: curriculum review, round 3 (final, re-review)

- **Lab:** MG8 `FactorsMultiplesAndPatternsLab`: 4 units and the Module Test, after the round 2 fixes (uncommitted).
- **Round:** 3, final, re-review.
- **Date:** 2026-12-13.
- **Reviewer:** math-lab-curriculum-design-checker.
- **Grade band assessed:** 4th grade and up. Reasoning in words, vocabulary and "is it always true?" traps are expected. The student works alone on an iPad with read-aloud on.
- **Standards:** 4.OA.4 and 4.OA.5.
- **What I read:**
  - the review files: `round-2-merged.md`, `round-2-fixes.md` (including "Decided while Mr. Lee was away"), `round-2-curriculum.md`, and Mr. Lee's Q1–Q3 in `round-1-merged.md`;
  - the plan and `mockup/answers.json`;
  - the lab code: the shell, every listed unit and Test file, `fmKit.tsx` and `lib/fmLogic.ts`;
  - the shared changes: `SignPick` `clearable`, `blankAs` and `signSay` in `StepProblem` / `StepLines` / `types.ts`, and the `UnitTest` review text.
- **How I checked:**
  - **Brute force.** I bundled the real unit files with esbuild into Node (scratchpad, deleted afterwards).
    - 3,000 draws per Practice kind.
    - 20,000 sittings per Unit Test and the Module Test.
    - Every possible whole-list board graded by the engine's own `check()` (184 numbers × 4 boards each).
  - **Headless Edge** over CDP from Node 22.
    - The harness was temporary: `fm3-harness.html` and `src/fm3Harness.tsx`, both deleted.
    - It put the lab's own CSS and the unit rail around each screen.
    - I measured at 1180×820, 1133×744, 1366×1024, 1024×1366, 820×1180 and 744×1133.
    - 35 screenshots are in `screenshots/round-3/`.
- **Assumed:** the harness layout matches the shell. It uses the same `.app > .rail + .main > .unit > .panel` structure; only the practice bar is missing.

## 0. Status of the round 2 fixes

| ID(s) | Status | Evidence / note |
|---|---|---|
| C2-01 + E2-01 (Test whole list) | **Fixed on the Test, but caused a new problem in Practice** | **Test, brute force over all 184 pool numbers:**<br>• right with the lines past the stop left empty: right;<br>• right with 🛑 on every line past the stop: right;<br>• ✓ or ✗ past the stop: wrong;<br>• the stop line left empty or marked ✗: wrong;<br>• a typed spare box: wrong.<br>**Browser:** a ✓ tapped past the stop clears on a second tap, and the empty picker comes back. Graded "1 out of 1 Passed" (`u2-test-wholelist-pastline-tapped-*`, `-filled-*`, `-review-*`). The prompt is the agreed text.<br>**Practice:** the same board is drawn on about half the list draws (1,462 of 3,000), with a diagnose that names the first line that is off, and Show me. But at landscape iPad sizes, the board is cut off on the right (new finding **C3-01**). |
| C1-11 | Fixed | `steps[0..2].hideDoneUntil = 6` (`NumberShapePatterns.tsx:488`). The engine hides way 1 while `current < 6`, so way 2's last question (index 5) no longer shows way 1's answer. |
| C2-02 | Fixed | The right sentence says "factor" in 50% of draws and "multiple" in 50%. It is the first button 51% of the time. Same in the Test (local copy) and in Check Q4. |
| E2-02 | Fixed | Step 1's explain is "Yes! That one is true." Step 2 asks about the other factor `a` (a ≠ b). |
| E2-03 (+ E2-14) | Fixed | "Keep p. Cross out the other multiples of p." when p is on the chart (`fmKit.tsx:497`). |
| C2-03 | Fixed | "Past the times table" now has 23 Yes problems (k 4–9). The groups sentence has 130 distinct answers, top 3%. The R pair's top answer is 5%. |
| C2-04 | Fixed | Ben's No uses "n = f × ☐" with `placeHint` once more than 6 groups past 10 are needed (`PrimeComposite.tsx:300-322`). The prime-or-composite follow-up adds `placeHint` past 10. |
| C2-05 | Fixed | `oneTwoQ` is keyed by its claim. 0 repeated claims in 20,000 Unit 3 sittings (the Sort prompt excluded). |
| E2-04 | Fixed | With 0 more groups: "10 groups of k is 10k. What is left over? The remainder goes after R." |
| C2-07 | Fixed | The bare draws ask "k × ☐ = ☐, k × ☐ = ☐" and then "n ÷ k = ☐ R ☐". q is now the student's own number. |
| C1-21 | Fixed | Under 900 px the Watch pair stacks at full width (`u2-explore-820x1180.png`). The "stacking on narrow screens" in Mr. Lee's side-by-side rule allows it. |
| C2-06 | Fixed | 1 to 4 spare blanks, each about 25% (4,000 draws). |
| C2-08 | Fixed | "How many factor pairs?": "3" 29%, "2" 28%. "How many factors?": "8" 21%. Maya's follow-up: "6" 18%. All Test slots are at most 27%. |
| C2-09 | **Partly fixed** | The follow-up is now asked over `ex12.at.lines[1]`. But the wrong-tap replay of step 1 still plays to `lines[3]`, "2 is the only even prime", right before "Which prime is even? ☐". See **C3-07**. |
| C2-10 | Fixed | Check Q1 starts on a loose pile of 18 squares (`u2-explore-820x1180.png`). See Polish **C3-08**. |
| C2-11 | **Mostly fixed** | Every Test tag lists its typed answers.<br>• Printed-elsewhere per sitting: Unit 1 0.04, Unit 2 0.00, Unit 3 0.00, Unit 4 0.17, Module 1.28. Almost all of what is left is "12" read out of "the 12th term" (a false positive).<br>• **The Unit 4 tiles question still repeats in 0.28% of sittings** (see **C3-05**). |
| C2-12 | **Fixed in Unit 3's "Prime or composite?" / "Is Ben right?" and in Unit 4; not in "1 and 2"** | See C3-07. |
| C2-13 | Fixed | The Q4 nudge and Show me skip count by 3 to 30. |
| C2-14 | Not fixed (accepted) | The step meter is shared engine UI. It is Polish and noted for Mr. Lee. |
| C2-15 | Kept on purpose (agree) | The R box after the groups sentence still copies the left-over (24% of "past" No draws hold both numbers above it). As the fixer says, it is the only Practice of the Test's "n ÷ k = ☐ R ☐" past the table. The q part still needs 10 + more groups when there are more. |
| E2-05 … E2-20 | Fixed (spot-checked) | Spot-checks in code:<br>• `placeHint` wording, 0 bad forms;<br>• sieve prompts and the hint for 1;<br>• sums captions;<br>• the shape prompt;<br>• the Look here lines `seven` and `found`;<br>• the Unit 3 Key Idea;<br>• "not crossed out";<br>• "turns around".<br>The English checker owns the detail. |

**Result:** 15 Fixed (plus the E2 rows), 1 Fixed but caused a new problem (C2-01 → C3-01), 3 Partly fixed (C2-09, C2-11, C2-12), 1 Not fixed but accepted (C2-14), and 1 kept by decision (C2-15).

**My view of the "Decided while Mr. Lee was away" choices:**
1. **Real list lines may stay empty (wrong, but Finish works), and any sign can be cleared.** Agree. It is the right call: being blocked would tell a student who stopped early that the stop is later.
2. **1 to 4 random spare boxes.** Agree.
3. **Check Q4: "30 is a multiple of 6" is right; "5 is a ☐ of 30"; "3 × ☐ = 30".** Agree.
4. **C1-21 solved with lab CSS.** Agree.
5. **C2-04: "n = f × ☐" past 6 more groups.** Agree.
6. **C2-12: decide frames.** Agree, but "1 and 2" was missed (C3-07).
7. **C2-15 kept.** Agree.
8. **E2-15: stories dropped or made short.** Agree.
9. **Unit 4 Test claim kinds split.** Agree (0 repeats).
10. **"1 and 2": the smallest composite (4).** Agree. The answers now spread: "4" 19%, "3" 17%, "2" 17%.
11. **The Practice whole list's 110 px label column and wrapping.** It works in a wide step column. But in Practice the board sits in a narrow column beside the picture column, which is empty on this draw, and the fixer's `.wl-line > * { flex-shrink: 0 }` makes each line overflow instead of shrink (C3-01). The fixer's screenshots were taken without the unit rail and without the picture column, so they did not show it.

**Shared code: the other labs are unaffected.**
- `clearable` is turned on only for sign cells that have `blankOk`, and only this lab sets that.
  - MG8 Multiplicative Comparison's sign cells have no `blankOk`. In the browser, a second tap on a picked sign still reopens the choices and keeps the value (`other-mc-sign-retap-820x1180.png`).
- `blankAs` defaults to 0. The other `blankOk` users (MG7 Multiplying Bigger Numbers, MG8 Dividing Bigger Numbers) set no `blankAs`.
- `signSay` is optional.
- MG8 Multiplicative Comparison (Explore and Practice), MG7 Division (Practice in Units 2 and 3, groups sentence) and MG1 Place Value (Explore with the hundred chart) all render with no console errors (`other-*.png`).
- MG1's `HundredChart.tsx` is now a re-export of `shared/anim/HundredChart`.

## 1. Verdict

**Ready after two small fixes.** Round 2's Blocker is fixed where it mattered most: the Unit 2 Test's whole list now grades the student's stop, not their reading of the prompt. Compare ways no longer copies way 1. Every fixed answer is spread out.

Two things are left:
- **The new Practice copy of the whole list is cut off in landscape** (1180×820 and 1133×744). Each line shows only ✓ ✗ 🛑, and the "1 × ☐ = 96" part is hidden. The board that was added so the Test's decision is practiced can't be done there without a hidden sideways swipe.
- **The Unit 1 Test repeats the same odd/even claim in 10% of sittings.**

Both are one-place fixes.

## 2. Top 5 changes

1. **C3-01: lay out the Practice whole list at full width.**
   - Give `wholeListProblem` the full-width board layout the step-by-step list uses: its board on `Problem.board`, so the problem gets `has-board` and the 763 px work column.
   - Or let `.wl-line` wrap in this lab.
   - Re-measure at the 6 sizes with the rail.
2. **C3-02: key the Unit 1 `claimQ` by its claim**, not by `k × j`. Then a sitting never asks "Sam says every multiple of 6 is even" twice.
3. **C3-03: show signs, not numbers, in the Test review.**
   - Give `listTestStep` and the Unit 3 sort an `inputText` that prints ✓ ✗ 🛑 / P C N.
   - Today the review reads "Your answer: 0, 80, 0, 40, 1, ?, …".
4. **C3-04 + C3-05: close the last Test repeats.**
   - The two Unit 3 Sort questions share a number in 63% of sittings.
   - The Unit 4 tiles question repeats in 0.28% of sittings.
5. **C3-06 (needs Mr. Lee):** decide whether ✓ plus the other factor counts on a "you've reached the other half" line.
   - This is the stop line for 42, 56 and 90: 3 of the 13 numbers in the Test's "many" pool.
   - Mr. Lee's own note says "8? Yes. 9? Yes. You can stop."

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Multiples | Strong | OK | Strong | Strong | Strong | Strong | **Weak:** the Test repeats a claim in 10% of sittings (C3-02) | OK |
| 2 Factor Pairs | Strong | OK | Strong | Strong | OK | Strong | OK (C3-06 needs a decision) | **Weak:** the Practice whole list is cut off at landscape sizes (C3-01); the Test review prints index numbers (C3-03) |
| 3 Prime or Composite | Strong | OK | OK | OK (C3-07) | OK | Strong | OK (C3-04) | OK |
| 4 Patterns | Strong | OK | Strong | Strong | Strong | Strong | OK (C3-05, 0.28%) | OK |

## 4. All findings

**Counts:** Blocker 0 · Major 2 · Minor 5 · Polish 2 (plus C2-14 carried, Polish).

### Unit 2: Factor Pairs

**C3-01 · Major · Layer 8 (device) / 3 · New problem from C2-01's Practice board.** In Practice, "Factor pairs: the whole list" is a single cells step whose board belongs to the step. So it lands in the standard two-column problem layout: a narrow work column beside the picture column. The picture column is empty on this draw ("no picture while asked"), but its width is still kept. The lab's `.wl-line > * { flex-shrink: 0 }` (`MG8_FactorsMultiplesAndPatternsLab_styles.css:251`) stops the line from shrinking. Each `.wl-line` is `overflow-x: auto`, so the overflow is scrolled out of sight, with no visible scrollbar on an iPad.
- **What the student sees at 1133×744:** every line shows only ✓ ✗ 🛑. "1 × ☐ = 96" is hidden, so there is no visible box for the other factor on a ✓ line. "Count." reads "96 has ☐ facto", and the note reads "Leave any extra blanks e".
- **At 1180×820:** the "= 91" is cut off, and the 🛑 of the past-the-stop pickers is cut in half.
- **Measured overflow, with the rail:**

  | Size | How far the lines run past the edge | Work column |
  |---|---|---|
  | 1180×820 | Try lines +94–104 px; Count +26 px | 385 px |
  | 1133×744 | +117–126 px; Count +48 px; All factors +30 px | 362 px |
  | 1366×1024 | Try 10–11 +7 px | |
  | 1024×1366, 820×1180, 744×1133 | 0 (the column is full width there) | |

  By comparison, the step-by-step list (which has `Problem.board`) gets a 763 px work column at 1180×820, and the Test board fits at every size.
- **Evidence:**
  - `screenshots/round-3/u2-practice-wholelist-1133x744.png` (no "× ☐ = 96" on any line);
  - `u2-practice-wholelist-1180x820.png` and `u2-practice-wholelist-wrong1-1180x820.png` (cut "= 91", half a 🛑, "fact");
  - `elementFromPoint` at the first answer box returns `.problem`: the box can't be tapped where it is drawn.
- **How often:** about half of all "Factor pairs" Practice draws (1,462 of 3,000) whenever the iPad is held in landscape.
- **Who it hurts:** the first-timer, who sees three sign buttons and no box. The student can't type the other factor, so the line is always wrong. After two misses, Show me reveals the board and a retry is owed. This is the very Practice that makes the Test's decision (C2-01) practiced.
- **Fix:** any one of these.
  - Give `wholeListProblem` the board on the problem, as `listProblem` does. Put `board: (cell) => <LinesBoard lines={wl} cell={cell} />` on the Problem, and leave the step without its own board. The problem then gets `has-board` and the full-width work column.
  - Or, in this lab only: `.fmp-lab .wl-line { flex-wrap: wrap; overflow-x: visible; }`, so "d × ☐ = n" moves under the signs.
  - Or drop the visual column for this draw (`visual: () => null` while asked, with the list as help only).

  Then measure every `.wl-row` at all 6 sizes with the rail (target: 0 px past the edge), and screenshot a ✓ line with its box at 1133×744.

**C3-03 · Minor · Layer 8 / 7.** After a Unit 2 Test or the Module Test, the review of the whole list prints the sign boxes as index numbers:
- *What it looks like:* "Your answer: 0, 80, 0, 40, 1, ?, 0, 20, 0, 16, 1, ?, 1, ?, 0, 10, 2, ?, ?, ?, ?, ?, 5, 1, 2, 4, …". A student who missed it can't see which line was off; "?" is every empty box, including the right ones.
- *Where:* the default `studentAnswerText` in `UnitTest.tsx:41`. The fixer noted it as shared.
- *Not shared-only:* `CellsStep.inputText` already exists for this (`types.ts:655`), so it can be fixed in the lab.
- *Also:* the Unit 3 Sort review prints "1, 0, 2" for C, P, N.
- *Evidence:* `u2-test-wholelist-review-820x1180.png`, `-1180x820.png`.
- *Fix:*
  - In `listTestStep`, set `inputText` to print one entry per line ("Try 3. ✗", "Try 5. ✓ 16", "Try 9. 🛑", "Try 10. (empty)"), then the count and the factors.
  - In `linesStep` for the sort, map each sign index to P / C / N.
  - Optionally, a shared fix in `studentAnswerText` for any cell with `signs`. MG8 Multiplicative Comparison's sign Tests likely show the same; log it in SHARED_FIXES_LOG if shared.

**C3-06 · Minor · Layer 3 / 7 · Needs Mr. Lee's decision.** On a "you've reached the other half" stop line, the Test accepts only 🛑. Examples: "Try 7." for 42, "Try 8." for 56, "Try 10." for 90.
- *The conflict:* a student who taps ✓ and types the other factor (7 × 6 = 42, true), then 🛑 on the next line, loses the question. Mr. Lee's own note on decision 6 describes exactly that: "8? Yes. 9? Yes. You can stop there since 8 and 9 are the factor pairs. You've reached the other half."
- *What the lab teaches:* 🛑, consistently. The 72 Watch shows it, Practice diagnoses it ("9 is a factor. But is 9 × 9 past 72?"), and the voice calls ✓ "check, a new pair".
- *How often:* 42, 56 and 90 are 3 of the 13 numbers in the "many" pool. That is about 23% of the Unit 2 Test's hard whole list and of the Module Test's only whole list, and the Unit 2 Test passes at 9 of 10.
- *Options:*
  - **(A)** Keep 🛑 only (today). It is consistent and taught.
  - **(B)** On that line, also accept ✓ with the other factor, followed by 🛑 on the next line, in the Test and the Practice whole list.

  Say which in `plan.md`.

**C3-08 · Polish · Layer 5.** Check Q1's new loose pile of 18 squares is drawn in rows of 5 (5, 5, 5, 3), so it looks like 4 unequal rows under the words "18 squares in 3 equal rows" (`u2-explore-820x1180.png`). A procedure-follower may read "4 rows". Option: scatter the pile, or draw it as one long row that wraps at a different width than the asked array.

**C2-14 · Polish · carried.** The step meter's length still tells where the step-by-step list ends. It is shared engine UI and noted for Mr. Lee.

### Unit 1: Multiples

**C3-02 · Major · Layer 7 (Tests never repeat).** The Unit 1 Test asks the same odd/even claim twice in **10.2% of sittings**, for example "Sam says every multiple of 6 is even. Is Sam right?" in both claim slots. Three things cause it:
- `claimQ` is tagged `{ n: k, m: right ? j : 0 }` (`MultiplesTest.tsx:65`). Two right claims with the same k and a different j have different "facts", so `distinctQ` lets both through.
- Both claim slots are always right or always wrong together. They are the 4th and 8th Yes/No slots, so `claimRight`'s turn-taking gives them the same answer.
- Right claims come from only 4 values of k (2, 4, 6, 8).

The second copy is a free point. The follow-up (k × j) differs, but the claim, the thing being tested, is the same. Same rule as C2-05 ("two items, one fact": key by topic).
- *Evidence:* brute force, 20,000 sittings: 2,036 with both claim prompts identical.
- *Fix:* tag by the claim, `{ n: 2000 + k, m: word === "odd" ? 1 : 0, answers: … }`, so the same claim is redrawn. Re-run: 0 repeats, with the claim slots still 50% Yes.

### Unit 3: Prime or Composite

**C3-04 · Minor · Layer 7 (Tests never repeat).** Most Unit 3 sittings ask about the same number twice:
- The two Sort questions share at least one number (besides 1) in **63% of sittings**.
- A sorted number is also asked or printed in another question of the sitting ("Is 39 prime?", "Ben says 57 is prime") in **64%**.
- *Why:* `sortQ` is keyed by its whole set of numbers with `answers: []` (`PrimeCompositeTest.tsx:95`), so a partial overlap is never caught. Each sort line is its own prime/composite question, so the student answers the same number twice.
- *Evidence:* brute force, 20,000 sittings.
- *Fix:*
  - Pass the six numbers as `answers` (and key the sort by them), so `distinctQ` keeps them out of the other questions.
  - Draw the second sort from numbers the first did not use. Keep 1 allowed in only one sort.
  - Target: 0 shared numbers.

**C3-07 · Minor · Layer 4 · C2-09 / C2-12 follow-on.** In Practice "1 and 2", a wrong Yes/No tap replays `ex12` from `lines[0]` to `lines[3]`, the last line of which is "2 is the **only even prime**". Then the follow-up opens (`PrimeComposite.tsx:362`).
- *The copy:* after "Ben says every prime is odd" (No), the follow-up is "Which prime is even? ☐", whose answer was just shown and spoken.
- *A milder case:* "How many factors does 1 have?" comes right after "1 = 1 × 1. The numbers are the same".
- *Rule:* the round 2 rule is "a wrong tap replays only up to the step before the follow-up's answer". A wrong tap already owes a retry, so no star is lost, but the box is a copy.
- *How often:* 1 claim in 6, on a wrong tap.
- *Fix:* end the replay per claim:
  - `lines[2]` for "every prime is odd" (it shows 2 = 1 × 2, prime, but not "only even prime");
  - `lines[1]` for the claims about 1.

  Or use the `decide` pattern from the rest of Unit 3.

**C3-09 · Polish · Layer 5.** The first frame of "1 and 2" ("1 and 2 are special.", the Watch's step 1 and Practice's Yes/No ask frame) is an empty picture under a title. The fixer noted this too. Option: show "1 = 1 × ?" and "2 = 1 × ?" as a starter frame.

### Unit 4: Number and Shape Patterns

**C3-05 · Minor · Layer 7 · C2-11 follow-on.** The tiles question still repeats in **0.28% of Unit 4 sittings**, for example "Stage 1 has 3 tiles. Each stage adds 2 tiles." twice.
- *What the fixer did:* keyed `shapeQ` by (a, b) (`NumberShapePatternsTest.tsx:74`).
- *Why it still repeats:* both answers (Stage 4, Stage 10) must also avoid every number printed in the other 8 questions. So with only 20 (a, b) pairs, all 80 redraws sometimes clash, and `distinctQ` falls back to the last draw.
- *Fix (checklist: "two slots from one generator use ranges that don't overlap"):* give the two slots different `b` ranges (2–3 and 4–5), or different `a` ranges. Re-run 20,000 sittings: target 0.

## 5. Persona walkthrough highlights

- **First-timer, Unit 2 Practice, the whole list of 96, iPad in landscape (1133×744).**
  - She sees "Try 1." with ✓ ✗ 🛑 and nothing else. She taps ✓. The prompt says "Type the other factor only on a check ✓ line", but no box is visible.
  - She taps ✗ and ✓ down the list, Count, and All factors, then presses Check: "Look at 'Try 1.' again. 1 × what = 96?"
  - Nothing on screen shows where to type. After the 2nd miss she opens Show me and owes a retry, which is a whole list again half the time (C3-01).
  - In portrait (820×1180) the same board fits and works.
- **Procedure-follower, Unit 2 Test, the whole list of 70 (portrait).**
  - He goes 1, 2, 3 … and taps 🛑 on "Try 9."
  - Following an old habit, he taps 🛑 on "Try 10." too, then ✓ by accident on "Try 11.", and taps it again to clear it.
  - Graded "1 out of 1 Passed". The C2-01 fix works as intended (`u2-test-wholelist-*`).
- **The student who learned Mr. Lee's way in class, Unit 2 Test, 56.** "7? Yes, 7 × 8. 8? Yes. I've reached the other half." She taps ✓ on "Try 8." and types 7, then 🛑 on "Try 9.". Marked wrong (C3-06).
- **Guesser, Unit 1 Test.** She sees "Sam says every multiple of 6 is even" for the second time and taps the same answer (C3-02).

## 6. What's working well

- **The Unit 2 whole list on the Test** is now fair and forgiving in the right places:
  - 🛑 or empty past the stop;
  - any sign can be cleared;
  - a real line left empty is wrong but doesn't block Finish;
  - spare boxes don't tell the count.

  The engine's grading matched the intended rule on every one of 184 × 4 constructed boards.
- **The Practice whole list's help names the line:** "Look at 'Try 6.' again. Is 6 a factor of 46? Is 6 × 6 past 46?" Its Show me writes every line in order.
- **Spreads:**
  - every Practice Yes/No is 49–52% Yes;
  - every Test claim slot is 49–51%;
  - no typed Practice answer is above 40% (the remaining highs are positional sign cells);
  - "Past the times table" has 23 Yes problems.
- **Compare ways is honest now:** way 1 stays hidden through way 2's last question.
- **Hints past the times table share by place everywhere,** including Ben's numbers 57–99.
- **The shared additions are opt-in and leave the other labs exactly as they were** (checked in code and in the browser).

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **From C3-01** (all grades; extends "New answer rows fit with the unit rail"): "A Practice problem whose only step carries a board (a Test board reused in Practice) is measured like a Problem board: at the 6 sizes with the rail AND the picture column present (even when the picture is empty), no `.wl-line` may scroll sideways, and every box must be hit-testable where it is drawn (`elementFromPoint`)."
2. **From C3-02** (all labs with Test claims): "A claim question is keyed by its claim words' numbers (k and the word), never by the follow-up's numbers, so the same claim can't come twice in a sitting."
3. **From C3-03** (all labs with sign or tap cells on a Test): "Any Test step with sign cells sets `inputText`, so the review prints the signs (✓ ✗ 🛑, P C N), never their index numbers."
4. **From C3-04** (all labs with multi-item Test questions such as sorts and lists): "Each item inside a multi-item Test question counts as a question for no-repeat: list its numbers in `answers`, so no other question in the sitting asks or prints them."

## 8. What I could not check

- **Real iPad Safari:**
  - whether the hidden `.wl-line` overflow can be swiped on a touch screen (C3-01 assumes a grade 4 student won't find it);
  - real speech for "check, a new pair" and "Tap to clear".
- **The help ladder with sound on.** The harness ran muted, so I read the captions only.
- **Every Look-here and Watch timing** after the round 2 picture changes. I spot-checked the Unit 2 Explore only.
- **Real students.** In particular, how long a 25-box whole list takes, and whether students read "After stop 🛑, leave the lines empty" as intended.
