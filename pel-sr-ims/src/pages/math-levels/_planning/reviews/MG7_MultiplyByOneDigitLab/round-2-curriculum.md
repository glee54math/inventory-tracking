# MG7 Multiplying Bigger Numbers: round 2 curriculum and design review

- **Lab:** MG7_MultiplyByOneDigitLab ("Multiplying Bigger Numbers")
- **Round:** 2 (re-review after the round 1 fixes)
- **Date:** 2026-12-11
- **Band assessed:** grades 2–3. The student is a first-time 3rd grader working alone on an iPad with read-aloud on. The lab reaches into 4.NBT.5.
- **Sources:**
  - round-1-merged.md (M1–M14, Mr. Lee's answers A1 and A2), round-1-fixes.md, round-1-curriculum.md
  - plan.md (updated in round 1), the code, and the round-1 screenshots
  - I did not read the round-2 English report.
- **Method:**
  - I read every changed file.
  - I bundled the lab's logic, units and Tests with esbuild and ran brute-force scripts in the scratchpad (`c2/sim.mjs`, `c2/tests.mjs`, `c2/notes.mjs`):
    - 20,000 draws per Practice type
    - 10,000 sittings per Unit Test and the Module Test
  - I did not open a browser harness. The device findings come from the fixer's round-1 screenshots.

## 0. Status of last round's fixes

| Item | Status | Evidence |
|---|---|---|
| M1 Claims right 50% | **Fixed** | Practice: U1 50.2%, U4 50.0%, U5 50%. Test claim slots: 49.7–50.5% right in every Test and in the Module Test. |
| M2 Right claim's follow-up never asks the claim's number | **Fixed, but caused new problems** | In 0 of 60,000 Test sittings did a follow-up equal the claim. But the new follow-ups made three new problems: C2-01 (Unit 1 explain gives the carry), C2-02 (the step meter tells Yes from No) and C2-05 (the Unit 4 replay gives the "keep" number). |
| M3 Check and feedback next to the line | **Fixed** | `boardSlot.tsx`; `StepLines.tsx:79`; `StepProblem.tsx:477-483`. `round-1/u2-prac-lines-line4-miss-keyboard780.png` shows the card right under the line with the keyboard up. |
| M4 Unit 3 Q3 replay shows "3 tens" | **Fixed** | `StackIt.tsx:66` uses the `rewrite[0]` still; the tens are empty. |
| M5 Unit 4 Q4 "Write 31" | **Fixed** | `InYourHead.tsx:107` |
| M6 Unit 1 Q3 prints 30 and 8 | **Fixed** | `BreakApartTwoDigit.tsx:98,102`. No picture on the ask. A new small problem is in C2-12. |
| M7 Watch shows a "not about right" case | **Fixed** | `StoriesAboutRight.tsx:34` (Ben's 2142); `mbScenes.tsx:590-596`. The Key Idea names both outcomes. |
| M8 One closeness rule | **Fixed** | `mbLogic.ts:253-292`. In 20,000 draws, 0 right claims are more than 25% off and 0 wrong claims are within 50%. Wrong claims have the answer's digit count 62% of the time. One weaker cue is left (C2-07). |
| M9 0-tens box practiced | **Fixed** | 29.4% of Unit 2 `box` draws have 0 tens. |
| M10 False Compare reason | **Fixed** | "I never have to multiply." Every Unit 2 and Unit 3 Compare draw carries, so each "true" reason is true (0 of 10,000 draws failed). |
| M11 Carry note singular / plural | **Fixed, but caused a new problem** | `carryNote` now prints "No carry." for a 0 carry. That note sits on every Rewrite line from the start, in Tests too, so it gives the carry box's answer (C2-04). |
| M12 "from 1 tens" | **Fixed** | `mbKit.tsx:138` uses `placeW`. |
| M13 "1 hundreds" | **Fixed** | `checks.tsx:20-22` |
| M14 Step name and hint agree | **Fixed** | `checks.tsx:287-291` (Unit 3), `:433-438` (Unit 4: "Keep the rest") |
| A1 Compare ways is a required Practice type | **Fixed, but caused a new problem** | Unit 2 and Unit 3 Compare are required buckets, and the pick and reason are never graded (`mbKit.tsx:482-541`, `checks.tsx:174-179`). The star math matches the shared formula. But in Unit 3, way 2's answer is the sum of two numbers still printed in way 1's box, so the 4th star can be earned without stacking (C2-03). Unit 2 has a smaller form of this (C2-06). |
| A2 Unit 5 Check Q2 gets new numbers | **Fixed** | 52 × 7 = 364, claim 664, estimate 350. 52×7 is in RESERVED. It is not a Watch number (36 × 7, 252, 280, 2142) and not Q1's (48 × 6). |

**Merged Minors spot-checked:**
- **C1-11 (Test no-repeat):** Fixed. 0% repeated facts in every Test, and 0% printed answers except Unit 1 at 1.3% (C2-09).
- **C1-12 (answer spread):** Fixed. Carries are about 25% each; no-carry multipliers about 33% each.
- **C1-13 (box widths):** Fixed for written lines and the box. Stack and head answer rows still have one box per digit (C2-08).
- **C1-14, C1-16, C1-18:** Fixed.
- **C1-17 (0-tens Look here):** Fixed, with a small new problem (C2-11).
- **C1-19 (0 in the middle in Stage B):** Fixed. 25.4% of draws.
- **Unit 4 fact order:** Fixed.

**Totals:** 16 Major / ask-user items. 13 Fixed, 0 Not fixed, 3 Fixed but caused a new problem (M2, M11, A1).

## 1. Verdict

**Ready after fixes.** Every round-1 Major is fixed in the code. Mr. Lee's Compare ways and Unit 5 changes are in, and the shared board slot does not touch any other lab.

Three of the fixes opened new shortcuts, and one older shortcut remains:
- **The step meter tells Yes from No (C2-02).** Unit 1 and Unit 5 "Is it right?" problems now have one step fewer when the claim is right. The meter under the steps shows that before the student answers.
- **Unit 1 gives away the carry (C2-01).** The explain under a wrong claim prints the carry that the next box asks for.
- **Unit 3 Compare ways can be solved by adding two numbers on screen (C2-03).** Way 1's part products stay visible, so the 4th star does not need Stack-it work.
- **The "No carry." note prints a box's answer (C2-04).** It is shown on every line from the start, in Tests too.

**Counts (new findings):** Blocker 0 · Major 4 · Minor 9 · Polish 2

## 2. Top 5 changes

1. **Make right and wrong claims the same length (C2-02).**
   - Unit 1 "Is it right?" has 3 steps when the claim is right and 4 when it is wrong. Unit 5 "Is it about right?" has 3 and 4.
   - The meter under the problem shows the count from the start, and the screen reader reads "Step 1 of 3".
   - Either give both kinds the same number of steps, or hide the meter's later segments on these problems.
2. **Hide way 1's numbers while way 2 is solved (C2-03, C2-06).** In Unit 3 Compare, way 2's whole answer is `120 + 18` on screen (`round-1/u3-prac-compare-stack-miss.png`). Show every way-1 box as ✓ (not only the total) until way 2's answer is in.
3. **Take the carry out of Unit 1's Yes/No explain (C2-01).** "Right! Ali forgot to add the carry: 2 tens." sits right above "Carry ☐ tens".
4. **Show the carry note only on a finished line, and never on a Test (C2-04).** It currently gives the carry answer on 100% of no-carry Rewrite lines and 25–63% of other Rewrite lines.
5. **Make the right-claim follow-ups real work (C2-05).**
   - Unit 4: after a wrong tap, the replay says "keep 1" right before "Keep ☐". Its prompt also prints "3 × 4 = 12. Write 2."
   - Unit 1: the tens total is always the claim with its ones digit dropped.

## 3. Scorecard (changed parts weighted)

| Unit | Standards | Audience | Learning arc | Unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| 1 Tens and Ones | Strong | OK | OK | Strong | OK | Strong | Weak (meter shows Yes/No; explain gives the carry; "No carry." note) | Strong (board slot) |
| 2 Bigger Numbers | Strong | OK | Strong (0-tens box and Compare now practiced) | OK | OK | Strong | Weak ("No carry." note on Tests; Compare way 2 partly copies) | Strong |
| 3 Stack It | Strong | OK | OK | OK | Strong | Strong | Weak (Compare way 2 = add two numbers on screen; star 4 without stacking) | OK |
| 4 In Your Head | Strong | OK | OK | OK | OK (Q4 follow-up Show me is a still) | Strong | OK (right-claim follow-up is a copy, Minor) | OK |
| 5 Stories | Strong | OK | Strong (both outcomes in the Watch) | OK | OK | Strong (one rule) | Weak (meter shows Yes/No) | OK |

## 4. All findings

### All units / shared

**C2-04 · Major · The carry note prints the carry box's answer, from the start and on Tests (new, from M11).**
- **Who it hurts:** the procedure-follower on every written-steps problem, Check and Test.
- **Evidence:**
  - `writtenLines` puts `note: carryNote(...)` on every Rewrite line (`mbKit.tsx:133`).
  - `LinesBoard` draws the note on every row, including later rows and Test rows (`StepLines.tsx:74`).
  - Tests use the same lines (`mbKit.tsx:192-204`).
  - Since round 1, `carryNote` says "No carry." for 0 (`mbLogic.ts:27`). The line "☐ tens = ☐ hundreds + ☐ tens  No carry." then states the hundreds box is 0, and the tens box is a copy of the line above. "The ten is the carry." states 1.
  - `round-1/u2-prac-lines-line4-miss-keyboard780.png` shows "No carry." on Step 5 while the student is still on Step 3.
  - Script (`c2/notes.mjs`), share of Rewrite lines whose note gives the carry:
    - noCarry and noCarry3: 100%
    - U1 carry / over100: 25%
    - U2 twoCarries: 31%
    - U2 zeroTens: 63%
    - U2 over1000: 34%
  - Checklist: "No answer before its step" and "Labels on ask and stop frames".
- **Fix:**
  - In `LinesBoard`, draw `l.note` only when `now !== undefined && i < now` (a finished line). Drop it from Test boards (`linesTestQuestion` can map the lines with `note: undefined`).
  - The mat caption after the step (Show me) can keep it.
  - If Mr. Lee wants a note on Tests (builder decision 10), use one neutral sentence for every line, such as "The carry goes to the next place."
- **Layer:** 7.

**C2-02 · Major · The step meter tells the student whether the claim is right (new, from M2).**
- **Who it hurts:** the guesser in Unit 1 and Unit 5 Practice.
- **Evidence:**
  - Unit 1 `mistakeProblem` adds the `So n × m = ☐` step only for wrong claims (`BreakApartTwoDigit.tsx:289-297`). A right claim has 3 steps, a wrong one 4.
  - Unit 5 `aboutProblem` does the same (`StoriesAboutRight.tsx:230-238`): 3 steps against 4.
  - `StepProblem.tsx:787-791` draws one meter segment per step from the start, with `aria-label="Step 1 of 3"`.
  - `round-1/u1-prac-claim-right-followup.png` shows 3 segments on a right claim.
  - "3 segments → Yes, 4 → No" is right 100% of the time.
  - Unit 4 is not affected (2 steps either way), and neither are the Tests (always a Yes/No and a follow-up).
  - Checklist: "no layout predicts a Yes/No answer".
- **Fix (pick one):**
  - **(a)** The same steps for both kinds:
    - Unit 1: a wrong claim asks the carry, then `n × m` (dropping the tens line), so both kinds have 3 steps.
    - Unit 5: a right claim adds "Round to check: is 52 × 7 more or less than 350? ☐", or a wrong claim stops at the Yes/No and asks `n × m` in its place.
  - **(b)** An engine option, `Problem.meterHidden` (additive), that hides the meter, used by these two problem kinds.
- **Layer:** 7.

### Unit 1: Break Apart Tens and Ones

**C2-01 · Major · On a wrong claim, the Yes/No explain gives the next box's answer (new, from M2 / E1-09).**
- **Who it hurts:** the procedure-follower, on the clean path (a right tap).
- **Evidence:**
  - After "No", the done card shows the explain "Right! Ali forgot to add the carry: 2 tens." (`BreakApartTwoDigit.tsx:274`; done steps show `explain`, `StepProblem.tsx:686-690`).
  - The next step asks "6 ones × 4 = 24 ones. Carry ☐ tens" (`:277`), and the answer is that 2.
  - Script: the carry is printed in the explain in 100% of wrong-claim draws, which is 49.8% of all problems of this type.
  - Checklist: "A Yes/No explain or praise says only the decision, never the follow-up's number."
- **Fix:** explain: "Right! Ali forgot to add the carry." (no number). Keep the number in the carry step's own explain.
- **Layer:** 7.

**C2-05 · Minor · Right-claim follow-ups in Units 1 and 4 can be read off the screen (new, from M2).**
- **Evidence:**
  - **Unit 4:**
    - The Yes/No show-it is "3 × 4 = 12: write 2, keep 1." (`InYourHead.tsx:197`). It plays after a wrong tap, right before "Keep ☐ in your head" (answer 1, `:201`). That holds in 100% of right-claim draws.
    - The follow-up prompt itself prints "3 × 4 = 12. Write 2.", so the answer is the printed product's first digit.
    - The problem is already not clean after a wrong tap, which is why this is Minor.
  - **Unit 1:**
    - The right-claim steps are "Carry ☐" (the prompt prints "8 ones × 5 = 40 ones") and "tens × m + the carry = ☐ tens".
    - The second always equals the printed claim with its ones digit dropped (100% of right-claim draws; 390 → 39).
- **Fix:**
  - Unit 4: end the show-it at "Start at the ones: 3 × 4." Make the follow-up two boxes, "3 × 4 = ☐. Keep ☐ in your head." (12 and 1).
  - Unit 1: ask "6 ones × 4 = ☐ ones. Carry ☐ tens" (both typed). Accept that the tens total reads off the claim, or drop the tens line for right claims (see C2-02 (a)).
- **Layer:** 7.

**C2-09 · Minor · Unit 1 Test: an answer is printed in another question in 1.3% of sittings.**
- **Evidence:**
  - `rewriteQ` (`mbTest.tsx:88`) is not passed through `tagQ`, so `distinctQ` only compares its words.
  - Example: "12 × 3. Fill in the written steps." (answer 36) in the same sitting as "Rewrite 36 ones."
  - Every other Test, and the Module Test, is at 0%.
- **Fix:** `return tagQ([...], { answers: [c, wr] })` in `rewriteQ`. The printed-number check then runs on it.
- **Layer:** 7.

**C2-12 · Minor · Check Q3 says "with the box", but no box is drawn until a miss.**
- **Evidence:** the prompt is "38 × 5 with the box. Break 38 apart. 38 × 5 = 30 × 5 + ☐ × 5", and the ask picture is `null` (`BreakApartTwoDigit.tsx:98,102`). This was the right call for M6, but a first-timer looks for a box that isn't there.
- **Fix:** draw the box with blank part labels on the ask (the outline, 5 on the side, "30" and "?" on top). Or drop "with the box" from the first question and say it in the follow-up, where the box appears.
- **Layer:** 2.

**C2-14 · Polish · Q4 follow-up has two different "2 tens".**
- "2 tens × 4 + 2 tens = ☐ tens" (`:150`): the first 2 tens is 26's tens, the second is the carry. Color the carry violet (`pv(..., { tens: "c" })` on the second part only), or write "+ the 2 tens we carried".

### Unit 2: Break Apart Bigger Numbers

**C2-06 · Minor · Compare ways: the written steps' products and answer can be copied from the box (new, from A1).**
- **Evidence:**
  - During way 2 only the box's total is ✓ (`checks.tsx:191`). The part boxes (400, 80, 24) and the sum line "400 + 80 + 24 = ✓" stay on screen.
  - Way 2's Multiply lines are those same numbers in place words (24 ones, 8 tens, 4 hundreds). Its Combine answer is their sum.
  - The Rewrite and Add-the-carry lines are still new work, so this is Minor here. Unit 3 is Major (C2-03).
  - Checklist: "Both ways, no copies".
- **Fix:** while way 2 is open, draw every way-1 box as ✓ (parts, sum and total), as for the total now. Show them again on the pick step.
- **Layer:** 7.

**C2-11 · Minor · Check Q3 (407 × 6): the 0-tens Look here gives the answer, and it is wrong for the Add-the-carry line (new, from C1-17).**
- **Evidence:**
  - The tens Multiply line and the tens Add line both go to `LOOK.zero` (`BreakApartThreeDigit.tsx:54`), whose line is "Look here. 0 tens × 4 = 0 tens. That part is empty." (`:31`).
  - On the Multiply line ("0 tens × 6 = ☐ tens") that says the answer, 0, with another number.
  - On the Add line ("0 tens + 4 tens = ☐ tens", answer 4) it says "That part is empty", which points a student to 0.
  - The 305 × 4 Watch is a box, not the written steps, so neither line's work is shown there.
  - Checklist: "A Look here doesn't answer the question with another number" and "fits every step it's attached to".
- **Fix:** keep `LOOK.zero` for the Multiply line only, and change its line to "Look here. The tens part is empty: there are 0 tens." Send the Add line to `LOOK.tens` ("Multiply the tens, then add the carry").
- **Layer:** 3.

### Unit 3: Stack It

**C2-03 · Major · Compare ways: way 2 ("Stack it") is the sum of two numbers still on screen, so the 4th star needs no stacking (new, from A1).**
- **Who it hurts:** the procedure-follower. It also breaks the round-1 star promise.
- **Evidence:**
  - Unit 3 Compare draws 2-digit numbers (`StackIt.tsx:251-254`, `drawStack("bTwoDigit")`). Way 1 is the box: tens part, ones part, then "Add the parts".
  - During way 2 only the total is hidden (`checks.tsx:191`). The two part products stay in the box and on the sum line, and way 2's only step is the answer row, which is exactly their sum.
  - `round-1/u3-prac-compare-stack-miss.png`: "120 + 18 = ✓", then the stack 23 × 6 asks for 138.
  - The fixer met Mr. Lee's star rule ("stars 4–5 need Stage B") by counting Compare in the Stage B group "because its stack keeps the carries in your head" (round-1-fixes.md, A1). The star counts are right:
    - Stage A only: 3 stars
    - Stage A + Compare: ceil(5·10/16) = 4
    - all 8 buckets: 5 (checked against `useModuleProgress.ts:60-64`)
  - But the 4th star can now be earned by adding 120 + 18 twice. That is the same addition the student just did in way 1, with no stacking.
- **Fix:**
  - **(a)** While way 2 is open, draw every way-1 box as ✓, not only `tot` (the same fix as C2-06). The stack is then real Stage B work.
  - **(b)** Or put the stack first (way 1) and the box second. The box parts can't be read off a stacked answer.
  - **(a)** is smaller and keeps Mr. Lee's order (break apart, then stack). Re-check the star claim in plan.md after the fix.
- **Layer:** 7.

**C2-10 · Minor · The lock note doesn't say the solves must be in Mixed.**
- **Evidence:**
  - "Carry in your head and Compare ways open later. First solve Carry written with no help. Do 2 of each kind…" (`MG7_MultiplyByOneDigitLab.tsx:367`).
  - `stageADone` counts `bucketCleanCounts`, which only Mixed solves add (`recordSolve` with `counts: mode === "mix"`, `:381`; `useModuleProgress.ts:115`).
  - A student who picks the "Carry written" tab and solves 10 problems unlocks nothing.
- **Fix:** "First solve **Carry written** in **Mixed** with no help."
- **Layer:** 7.

### Unit 4: In Your Head

**C2-13 · Minor · Two Show me pictures don't show the step being asked.**
- **Evidence:**
  - **Unit 4 Check Q4** follow-up "63 × 5 = ☐": the show picture is a still of the ones place (`InYourHead.tsx:115`). It is one frame, and it never shows 6 × 5 + 1.
  - **Unit 5 Practice:** the wrong-claim step `n × m = ☐` has the plan `{ask: verdict, from: verdict, to: verdict}` (`StoriesAboutRight.tsx:244`), one frame saying "664 is far from 350". Its Show me never shows the multiplying.
  - **Unit 5 Check Q2:** the last step "52 × 7 = ☐" has a Look here that points at the story's turn-around ("7 groups of 36 is 36 × 7", `:112`). That spot doesn't teach the computation either.
  - Checklist: "Show me opens before its action" and "a one-frame Show me is a finding".
- **Fix:**
  - Q4 follow-up: animate `sam.at.place[0] → sam.at.end`.
  - Unit 5 `n × m` step: use `matFrames(n, m)` with `{ ask: ba, from: mult[0], to: combine }`, as the Check's Q2 already does.
  - Q2's last Look here: point it at the Unit 4-style head or mat steps. If Unit 5 has none, add a last step to the story Watch, "36 × 7 on the place mat", and point there.
- **Layer:** 4.

### Unit 5: Stories and Is It About Right?

**C2-07 · Minor · Wrong "about right" claims are almost always too big.**
- **Evidence:**
  - `farClaims` builds same-digit slips as `p + j·10^(D−1)`, and only the far ones count (`mbLogic.ts:263-274`). The side-by-side ones are always bigger.
  - Script, share of claims above the estimate:
    - wrong claims: 77%
    - right claims: 35%
  - So "above the estimate → No" is right about 70% of the time without judging closeness. The checklist target for a misleading cue is 40–60%.
  - All Watch and Check "No" examples are bigger too (2142, 664).
- **Fix:** draw lower slips about as often as higher ones. For example, pick from `same` split by sign 50/50 (a first digit 2 or more lower, as long as it is still far), and allow the "forgot the carry" answer when it is far.
- **Layer:** 7.

**C2-08 · Minor · Stack and head answer rows have one box per digit, also on Tests (carried over from fixer's notes).**
- **Evidence:**
  - `answerCells` gives exactly the answer's digit count (`mbKit.tsx:277-278`), used by `stackQ` and `headQ` (`mbTest.tsx:43,63`) and by Stage B.
  - The box count says whether the answer passes 100 or 1000.
  - It also makes the side-by-side mistake (63 × 5 → 3015) impossible to type on the Unit 4 Test, so that misconception can't show up there.
  - C1-13 made written lines and box widths neutral, but not these rows.
- **Fix:** on Tests, use one answer box 5 digits wide (a `number` step, or one cell with `digits: 5`) under the stack or head row. In Practice Stage B, keep one box per digit but always draw `String(n).length + 1` boxes, with the unused leading box accepting blank or 0. That last part needs a small engine option, so it is a lower priority.
- **Layer:** 7.

**C2-15 · Polish · Each Unit 5 Test has exactly one right and one wrong claim.**
- The two `aboutRightQ` slots take turns from a random start (`mbKit.tsx:404-414`). This is correct per the "draw each Yes/No once per sitting" rule, and a guesser gains nothing. Listed so it isn't re-flagged.

### Shared code check (board slot)

- `useBoardSlot` runs only when `problem.board` is set (`StepProblem.tsx:477`), and the portal only when a slot exists (`:782`).
- The focus and auto-read changes add `problem.board ? … : null` / `undefined`, which `autoRead` filters out (`ReadAloud.tsx:57`).
- `cellsFilled` returns true for any other step kind.
- The new CSS rules are all scoped to new classes: `.board-*`, `.wl-*`, `.has-board`, `.qk`.
- `placeWords.tsx` gained a thousands group. No earlier lab writes "thousand", and `Digits` keeps its old output unless `thousands` is passed.
- A search finds no other lab using `board`, `cells`, `BoardCheck`, `StepLines` or `boardSlot`.
- **Verdict:** no effect on other labs. I read the code only; I did not open another lab in a browser.

## 5. Persona walkthrough highlights

- **The guesser, Unit 1 Practice, "Is it right?":**
  - Sees 3 bars under the problem, taps Yes, and is right every time.
  - On a 4-bar problem, taps No and reads "Ali forgot to add the carry: 2 tens.", then types 2 into "Carry ☐ tens".
  - The tens total and "So 26 × 4" still need real work, but the Yes/No and the carry were free.
- **The procedure-follower, Unit 3 Compare:**
  - Fills the box (120, 18, 138), then sees "120 + 18 = ✓" above the stack.
  - Types 1, 3, 8 into the stack row without multiplying.
  - Two of these, plus Stage A, earn the 4th star.
- **The student with a gap (no carry sense), Unit 2 Test, 213 × 3:**
  - Every Rewrite line says "No carry.", so the carry boxes are 0 without thinking.
  - The rest of each Rewrite line copies the line above.

## 6. What's working well

- **The board slot (M3) works.** The Check, hint and feedback sit right under the line, and a miss scrolls them to the middle (`round-1/u2-prac-lines-line4-miss-keyboard780.png`).
- **Yes/No balance is right everywhere:** 50% in Practice and in every Test slot, drawn once per sitting.
- **Tests repeat no fact:** 0% in 60,000 sittings, and no printed answers except C2-09.
- **"About right" is now one clean rule.** It is the same in the Watch, the Check and Practice, and the Watch shows both outcomes with Watch-only numbers.
- **Compare ways follows Mr. Lee's answer.** It is required, draws new numbers, the pick and reason are ungraded and can't cost a try, and both ways go through the full help ladder and "Try one like it".
- **Answer spreads are healthy.** Carries are about 25% each, and no typed Practice answer passes about 26% (the Unit 4 claim follow-up: 1 in 27%).

## 7. Rule gaps

- **"Claim problems (all grades): a right claim and a wrong claim have the same number of steps (or the step meter is hidden), so the layout never tells Yes from No."** (C2-02; source: MG7 Multiplying Bigger Numbers round 2. Scope: all grades. This fits the existing "no layout predicts a Yes/No answer" line, which should name the step meter.)
- **"Compare ways (grades 2–5): while way 2 is open, every number way 1 produced is hidden (✓), not only its total. Way 2's answer must never be a sum or copy of numbers on screen."** (C2-03, C2-06; source: MG7 Multiplying Bigger Numbers round 2. Scope: grades 2–5, extends "Both ways, no copies".)
- **"Notes beside a written line (grades 3–5) appear only after the line is done, and never on Tests, when the note names or implies a box's value ("No carry.", "The ten is the carry.")."** (C2-04; source: MG7 Multiplying Bigger Numbers round 2. Scope: grades 3–5 written-steps template.)

## 8. What I could not check

- I did not run the lab in a browser or on an iPad, and I didn't hear the voice. The device and layout checks come from the fixer's round-1 screenshots and the code.
- I did not run the other labs in a browser for the shared change. The no-effect verdict comes from reading the code and searching for callers.
- I did not test with real students.
