# MG5 Extending Addition & Subtraction: round 2 fixes (2026-12-03)

- **Input:** `round-2-merged.md` (details from `round-2-curriculum.md` and `round-2-english.md`; history in `round-1-fixes.md`).
- **Scope:** Units 2–5, their Tests, the Unit 2–5 questions of the Module Test (they come from the unit Test files), and the shell's "Try one like it".
- **Not touched:** the Unit 1 files, the Module Test's Unit 1 questions, and the lab and unit titles. No shared file was changed (only `makeUnlike` / `problemKey` were imported). No other lab, LAB_STATUS, glossary or rule file was changed. Nothing was committed.
- **Paths:** below are under `pel-sr-ims/src/pages/math-levels/MG5/ExtendingAdditionAndSubtractionLab/` unless they say otherwise. Every change has a `Round 2 (ID)` comment in the code.

## Summary

| Result | Count | IDs |
|---|---|---|
| Fixed | 22 | E2-01 + C2-05, C2-01, E2-02, C2-02, C2-03, C2-04, C2-06, C2-07, C2-08, C2-09, E2-03, E2-04, E2-05, E2-06, E2-07, E2-08, C2-11, C2-12, E2-09, E2-10, E2-11, E2-12, E2-13, E2-14 (E2-01 + C2-05 counted once) |
| Partly | 0 | |
| Not fixed (Skip, as agreed) | 1 | C2-10 (the empty dashed box needs a shared change) |
| Still waiting on Mr. Lee | 3 | E1-28 / C1-16 (Unit 1), E1-01 (titles), C1-11c (take-away "why") |

All 4 Blocker/Majors (E2-01 + C2-05, C2-01, E2-02, C2-02) are fixed.

## Items

### Blocker and Majors

| ID | Result | What changed | Where |
|---|---|---|---|
| E2-01 + C2-05 | Fixed | "What did Mia forget?" is now **"What went wrong?"** The choices can be checked against the numbers: "She wrote 13 for the ones." (513), "Her answer is 10 too small." (53), and "She did not add the tens." (false for both). The pronouns follow the name. The same `wentWrongChoices` is used in Practice and in the Unit 5 Test. Show me and explain say "13 ones is 1 ten and 3 ones." Right answer: glued 53% / no new ten 47% in Practice, 51 / 49 in the Test. | `logic.ts:62`; `units/ExplainingStrategies.tsx:619–700`; `units/ExplainingStrategiesTest.tsx:163` |
| C2-01 | Fixed (lab-local) | Every draw of a bucket now has the same number of steps, whatever the answer. Brute force, 1000 draws per bucket: sub2 always 4, sub3 always 6, sub3BreakHundred always 4, sub3ZeroTens always 5, critique always 4 (every other bucket was already fixed). The changes: **U4:** "How many ones are there now?" and "How many tens are there now?" are asked in every draw, broken or not. After a break the answer is 14; with no break it is "No need to break. Still 8 ones." The "Are there enough …?" Yes lines no longer say the count, so the next step is not a copy. **sub3ZeroTens:** the no-tens half asks "You broke a hundred. How many tens are there now?" (10, as in Check Q3). **U5 critique:** a right claim gets a 4th step: "Mia made a new ten. 13 ones = 1 ten and ☐ ones." (typed). The shared option (the meter shows only finished steps) is under "To move to shared later". | `units/AddSubtractWithin1000.tsx:600, 616, 703, 735, 758–842`; `units/ExplainingStrategies.tsx:663–678` |
| E2-02 | Fixed | "Take away 7 ones. **Do you need to break something first?**" with the choices Yes, a ten / Yes, a hundred / No, in Practice and Check Q3. Show me for No: "8 ones. That is enough. No need to break." The explains: "No. There are enough ones." / "Yes. Break a ten." / "Yes. No tens. Break a hundred first." | `units/AddSubtractWithin1000.tsx:267–275, 625–650` |
| C2-02 | Fixed | `drawJudge` redraws until no claim has 4 or 5 tens. A "Yes" claim's nearer hundred must equal the estimate. Over 200,000 draws: 0 Yes claims break the "close to" rule, 0 half-way claims, 0 bad big/small claims. This applies to Practice, the U4 Test and Module Test q20. Splits: Practice 33/34/33, Test 34/32/34, Module 35/29/36. | `logic.ts:355–377` |

### Minors

| ID | Result | What changed | Where |
|---|---|---|---|
| C2-03 | Fixed | `wordFirst` remembers per problem. Once help brings the picture in, it stays until the problem ends. The estimate's own copy does the same (`linesShown`). Brute force: 0 failures in 11,799 bare multi-step draws. | `diagrams/Moves.tsx:911`; `units/AddSubtractWithin1000.tsx:925` |
| C2-04 | Fixed | A sub3BreakHundred draw that breaks nothing (the "Yes, enough tens" half) now reports bucket `sub3`. The "break a hundred" star credit comes only from real breaks (46% of that slot's draws). Its "Are there enough tens?" stays Yes 52 / No 48. | `units/AddSubtractWithin1000.tsx:847` |
| C2-06 | Fixed | Half the trade judges ask about someone else's trade: "Leo breaks a ten. He gets 4 tens and 6 ones. Did the amount change?" The trade is honest (No) or wrong (Yes): the new piece counted twice, or a ten broken into 1 one. The other half ask "Is … the same as N?", Yes half the time. Each wording is now about 50/50 ("change" No 52 / Yes 48; "same as" 50/50). The Practice title is now "Same amount?" (the old title "The same amount" would have given away the answer). | `units/ExplainingStrategies.tsx:402, 466–500, 518` |
| C2-07 | Fixed | Test "18 + 26 + 29 = ?" draws one of three distractor sets: [−10, new tens left out], [−10, +10], [+10, ones written as they are]. The right answer is the smallest, middle or biggest choice 33 / 36 / 32% (Module q15: 32 / 33 / 34). | `units/AddingFourTwoDigitNumbersTest.tsx:119` |
| C2-08 | Fixed | For "+ 10 across a hundred" and "900 + 100", the hint or a 1st miss now shows the step before the bundle: 10 tens with the new ten ringed, or the 9 big squares ringed. The 2nd miss or Show me shows the new hundred (screenshot below). | `units/MentalMathTenHundred.tsx:397–415, 518` |
| C2-09 | Fixed | The shell uses the shared `makeUnlike` and `problemKey` the same way as MG2: never the problem just shown, and `avoid` is kept in the debt across a reload. The edge bucket in Practice also draws 1000 − 10, and each fixed problem is now 1 draw in 6. With `makeUnlike`, a retry repeats the problem 0 times in 1000 in every bucket. Without it, the edge bucket repeats in 7.6% of draws (was 11.8%). | `MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx:200–206, 236`; `logic.ts:404`; `units/MentalMathTenHundred.tsx:492` |
| E2-03 | Fixed | New helper `nowThere`: "Now there is 1 hundred." / "Now there are no tens." In the "both" case the line is "You broke a ten. Then you broke a hundred. Count the tens again." | `logic.ts:32`; `units/AddSubtractWithin1000.tsx:68`; `units/MentalMathTenHundred.tsx:445` |
| E2-04 | Fixed | The U4 Test hint is now "Ones first. Not enough? Break a ten. No tens? Break a hundred." This also covers Module Test Q18. | `units/AddSubtractWithin1000Test.tsx:37` |
| E2-05 | Fixed | Watch `say`: "Ben adds 178 + 409. He gets 887. …". Captions: "Ben adds 178 + 409. Ben gets 887. Is 887 close to 600?" The work line reads "Ben gets 887". Look here: "Look here. About 600. Is Ben's answer close to 600?" | `units/AddSubtractWithin1000.tsx:41, 405–411`; `diagrams/Moves.tsx:626–675` |
| E2-06 | Fixed | The "Find a ten first" tab's first caption is now "23 + 15 + 17 + 25. Look at the ones. Find two that make 10." The `say` line no longer repeats it. | `units/AddingFourTwoDigitNumbers.tsx:306` |
| E2-07 | Fixed (closest form) | One Test hint for both mistakes: "Add 38 + 25 yourself. Then look at 513." See decision 7. | `units/ExplainingStrategiesTest.tsx:163` |
| E2-08 | Fixed | "Keep 7 whole. Make 10 first. Then add the rest." | `logic.ts:37–45` |

### Polish

| ID | Result | What changed | Where |
|---|---|---|---|
| C2-10 | Skip (as agreed) | The empty dashed box needs a shared change. | none |
| C2-11 | Fixed | Captions now say "No ones." and "No tens." instead of "Only 0 ones" and "Only 0 tens". | `diagrams/Moves.tsx:404, 429` |
| C2-12 | Fixed | The "Too big?" tab (label now "Too big? Too small?") adds a second claim: "Sam adds 178 + 409. Sam gets 287. Is 287 close to 600?" → "No. 287 is not close to 600. It is too small." Then it shows 587. | `units/AddSubtractWithin1000.tsx:405–411`; `diagrams/Moves.tsx:647–668` |
| E2-09 | Fixed | "10 ones make a new ten. Then 10 more ones make another." (Check Q3 and Practice). | `units/AddingFourTwoDigitNumbers.tsx:193, 435` |
| E2-10 | Fixed | No more zero cases: "30 ones make ☐ new tens." (Practice, Test, Module q14); "1 hundred, then no hundreds."; "No tens, then 10 tens."; the tens hint is "Break a hundred. 1 hundred is 10 tens. There were no tens." The trade draws (Practice) and `newTenCountQuestion` (Test, Module q21) now use 11–19 ones, so a frame never ends in "and 0 ones". | `units/AddingFourTwoDigitNumbers.tsx:433`; `units/AddingFourTwoDigitNumbersTest.tsx:70`; `units/MentalMathTenHundred.tsx:467`; `units/AddSubtractWithin1000.tsx:739`; `units/ExplainingStrategies.tsx:405`; `units/ExplainingStrategiesTest.tsx:32` |
| E2-11 | Fixed | The Test hint is now "62 = ☐ tens and ☐ ones. Look at the ones." (with hundreds for 3-digit numbers). | `units/AddSubtractWithin1000Test.tsx:82` |
| E2-12 | Fixed | One tense, "gets", in the U2 claim, the U4 estimate Show me and the U5 critique (prompt and Show me). | `units/MentalMathTenHundred.tsx:591`; `units/AddSubtractWithin1000.tsx:905`; `units/ExplainingStrategies.tsx:660` |
| E2-13 | Fixed | "14 ones is 1 ten and 4 ones." in the Watch, Key Idea, Check Q4 (815 reason and show-it) and Practice. Look here: "Look here. 10 of the ones make a new ten." | `units/ExplainingStrategies.tsx:25, 241, 299, 689` |
| E2-14 | Fixed | All five rewrites: findTen hint "3 + 7 is 10. Then add the rest."; Check Q3 255 "You broke a ten. Now there are 9 tens. Take away 5 tens."; Check Q4 400 "Look at the dot. Is it near 400 or 500?"; trade hint "Count the tens and ones now. What number is it?"; trade prompt "What number is it?" | `units/AddingFourTwoDigitNumbers.tsx:419`; `units/AddSubtractWithin1000.tsx:294, 313`; `units/ExplainingStrategies.tsx:414, 481` |

## Decisions I made (please check)

1. **How every Unit 4 take-away got the same number of steps (C2-01).** Every draw asks "How many ones are there now?" (and in sub3 and sub3BreakHundred also "How many tens are there now?"), whether a ten or hundred was broken or not. I used the same short prompt both ways, so the student has to apply the Yes/No they just gave. After a break the answer is 14; with no break it is the same 8 ("No need to break. Still 8 ones."). For this to be a real step, the "Are there enough ones?" Yes explain now says "Yes. There are enough ones." without the count.
   - Where: Unit 4 → Practice → Take away (any problem). `units/AddSubtractWithin1000.tsx:703–760`.
   - How often: every take-away problem. In about half of them the new step just repeats a count (no break).
2. **A right claim in Unit 5 "Is she right?" gets a typed 4th step, not a third choice under "What went wrong?"** The step is "Mia made a new ten. 13 ones = 1 ten and ☐ ones." Asking "What went wrong?" when nothing went wrong is the loaded-question problem E2-02 just fixed. A typed step also adds to the typed share.
   - Where: Unit 5 → Practice → "Is it right?" when the answer is Yes. `units/ExplainingStrategies.tsx:663`.
   - How often: half of the critique problems.
3. **Unit 4 zero-tens, first half (403 − 158):** a new step, "You broke a hundred. How many tens are there now?" (10), copied from Check Q3. Show me on "Do you need to break something first?" now stops at "No tens to break. Break a hundred." It used to play into the 10 tens, which is the next step's answer.
   - Where: `units/AddSubtractWithin1000.tsx:786–797`.
4. **The sub3 mix is now 1 : 3 : 3 (break a ten : no break : both).** With this mix, "Do you need to break something first?" is a ten 56 / No 44 and "Are there enough tens?" is Yes 58 / No 42. Round 1's mix put both at exactly 60%. The trade-off: "break a ten only" is now 1 draw in 7 here. sub2 still practices it half the time.
   - Where: `units/AddSubtractWithin1000.tsx:671`.
5. **C2-04:** a "break a hundred" draw that breaks nothing now reports as the plain 3-digit take-away (`sub3`) bucket. It keeps its 4 steps.
6. **The wrong trades in "Did the amount change?" (C2-06):**
   - **A new ten or a new hundred:** the new piece is counted twice (+10 / +100).
   - **Break a ten:** the ten becomes "1 one".
   - **Range:** the hundreds in the "new hundred" trades now go to 7, so every amount stays under 1000.
   - **Title:** the Practice title "The same amount" became "Same amount?" (the old title gave the answer away; same pattern as round 1's "Same total?"). This is a Practice problem title, not a unit title.
   - **Where:** Unit 5 → Practice → trade problems. `units/ExplainingStrategies.tsx:466–520`.
7. **E2-07:** the Unit 5 Test "What went wrong?" has one neutral hint for both mistakes: "Add 38 + 25 yourself. Then look at 513." E2-07 suggested "Mia wrote 5, then 13." for the glued case. That hint is almost the answer ("She wrote 13 for the ones."), and Test hints should give little help.
8. **`wentWrongChoices` lives in `logic.ts`** so Practice and the Test share it. Tests may not import unit files.
9. **Only Practice draws 1000 − 10.** The Test edge question (and Module q9) still draws 900 + 100, 1000 − 100 and 1xy − 100, because its hint "Count the hundreds." fits those three. This is done with `drawShift(kind, wideEdge)`.
10. **Zero cases in trade draws:** the Practice trade and Test `newTenCountQuestion` now use 11–19 ones (before: 10–19), so "8 tens and 0 ones" never appears. The final brute force found this pre-existing case after the new "Did the amount change?" form made it more common.

## To move to shared later

- **C2-01, the shared way:** the step meter (`shared/engine/StepProblem.tsx:683`) could show only finished steps and the current one. That would fix the meter leak in every lab at once. Then the extra "How many … now?" steps here would be optional. This needs Mr. Lee.
- **C2-10:** hide `.problem-visual` when `visual()` returns null (words-first draws). This is `StepProblem.tsx:551` plus `lab-base.css`.
- **`wordFirst` with its "keep it once shown" latch** (`diagrams/Moves.tsx:911`). It belongs in `shared/engine` beside `pointing()`.
- **`nowThere(n, one, many)`** (`logic.ts:32`), for every lab that generates "there is/are N …".
- **The weak/strong picture ladder** (`ShiftPlan.weak` in `units/MentalMathTenHundred.tsx:397`): the hint or 1st miss shows the step before the move, and the 2nd miss or Show me shows the move. It could be a `StepPlan` option in a shared `planVisual`.
- **Carried from round 1:** `onesFactHint`/`onesFactWhy`, `flipOf`/`takeWhy`, `StillFrame`, `ShowPlay`, `planVisual`, `pv()`, and the plural helpers.

## Changed files

All of these are lab-local. No shared file changed and no other lab is affected.

- `MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx` (shell: `makeUnlike` / `avoid`)
- `logic.ts`, `diagrams/Moves.tsx`
- `units/MentalMathTenHundred.tsx`, `units/AddingFourTwoDigitNumbers.tsx`, `units/AddingFourTwoDigitNumbersTest.tsx`, `units/AddSubtractWithin1000.tsx`, `units/AddSubtractWithin1000Test.tsx`, `units/ExplainingStrategies.tsx`, `units/ExplainingStrategiesTest.tsx`
- `_planning/Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md` (round-2 line, changed rows, new "avoids" rows)
- New screenshots: `screenshots/r2-*.png` (6)

`units/MentalMathTenHundredTest.tsx` and `units/ModuleTest.tsx` were not edited. The Module Test picks up the Test-file changes (q14, q15, q18, q20, q21).

## New or rewritten student text (for the English re-check)

- **U2:**
  - "Sam gets 573. Is he right?"
  - Show me "… Sam gets 573."
  - "You broke a hundred. Now there is 1 hundred."
  - "1 hundred, then no hundreds." / "No hundreds."
- **U3:**
  - Caption "23 + 15 + 17 + 25. Look at the ones. Find two that make 10."
  - Say "23 + 15 + 17 + 25. 3 and 7 make 10. 5 and 5 make 10."
  - "10 ones make a new ten. Then 10 more ones make another."
  - "3 + 7 is 10. Then add the rest."
  - "30 ones make ☐ new tens." / "30 ones = 3 tens."
- **U3 Test:** "30 ones make ☐ new tens."; the new distractor values (total + 10, ones written as they are).
- **All units:** "Keep 7 whole. Make 10 first. Then add the rest."
- **U4 Watch:**
  - Label "Too big? Too small?"
  - Say "Ben adds 178 + 409. He gets 887. About 600. 887 is not close to 600. It is too big. Sam gets 287. That is too small."
  - Captions "Ben adds 178 + 409. Ben gets 887. Is 887 close to 600?" / "Sam adds 178 + 409. Sam gets 287. Is 287 close to 600?" / "No. 287 is not close to 600. It is too small."
  - Work lines "Ben gets 887", "Sam gets 287"
  - Look here "Look here. About 600. Is Ben's answer close to 600?"
- **U4 Check Q3:**
  - "Take away 8 ones. Do you need to break something first?" (Yes, a ten / Yes, a hundred / No)
  - praise "Yes! No tens. Break a hundred first."
  - 255 reason "You broke a ten. Now there are 9 tens. Take away 5 tens."
- **U4 Check Q4:** 400 reason "Look at the dot. Is it near 400 or 500?"
- **U4 Practice, "Do you need to break something first?":**
  - Prompt "Take away 4 ones. Do you need to break something first?"
  - Show me "8 ones. That is enough. No need to break."
  - Explains "No. There are enough ones." / "Yes. Break a ten." / "Yes. No tens. Break a hundred first."
- **U4 Practice, "How many ones are there now?":**
  - Prompt "How many ones are there now?"
  - Hints "1 ten is 10 ones. 4 ones and 10 more." / "1 ten is 10 ones. There were no ones." / "There are enough ones. Count the cubes."
  - Show me "Enough ones. No need to break. 8 ones."
  - Explains "No need to break. Still 8 ones." / "No ones, then 10 ones."
  - Wrong-try lines "There are enough ones. No need to break a ten." / "Not enough ones. Break a ten first."
- **U4 Practice, "How many tens are there now?":**
  - Prompt "How many tens are there now?"
  - Hints "Break a hundred. 1 hundred is 10 tens. 3 tens and 10 more." / "… There were no tens." / "You broke a ten for the ones. Count the sticks." / "There are enough tens. Count the sticks."
  - Show me "You broke a ten. Now there are 4 tens." / "Enough tens. No need to break. 5 tens."
  - Explains "4 tens. Enough to take away 2." / "No need to break. Still 5 tens." / "No tens, then 10 tens."
  - Wrong-try lines "There are enough tens. No need to break a hundred." / "You broke a ten for the ones. Count the sticks again." / "Not enough tens. Break a hundred first."
- **U4 Practice, zero tens:** "You broke a hundred. How many tens are there now?"; hint "1 hundred is 10 tens. Count the sticks."; Show me "Break a hundred. 1 hundred is 10 tens."
- **U4 Practice, other lines:**
  - "Are there enough …?" Yes explains: "Yes. There are enough ones." / "Yes. There are enough tens."
  - Wrong-answer reasons: "You broke a hundred. Now there is 1 hundred." / "You broke a ten. Then you broke a hundred. Count the tens again."
  - Estimate Show me "About 700. Ana gets 901."
- **U4 captions:** "Take away 7 ones. No ones. Not enough." / "Take away 5 tens. No tens. Not enough."
- **U4 Test:**
  - Hint "Ones first. Not enough? Break a ten. No tens? Break a hundred."
  - Hint "62 = ☐ tens and ☐ ones. Look at the ones." / "462 = ☐ hundreds, ☐ tens and ☐ ones. Look at the ones."
- **U5 Watch, Key Idea, Look here:**
  - "Mia writes 46 + 38 = 714. 14 ones is 1 ten and 4 ones. 8 tens and 4 ones. 46 + 38 = 84."
  - Look here "Look here. 10 of the ones make a new ten."
- **U5 Check Q4:** "You wrote 80, then 15. 15 ones is 1 ten and 5 ones."; show-it "Watch: 15 ones is 1 ten and 5 ones. 95."
- **U5 Practice, trade:**
  - Title "Same amount?"; first prompt "What number is it?"
  - Judge "Leo breaks a ten. He gets 4 tens and 6 ones. Did the amount change?" / "Ana makes a new ten. She gets 5 tens and 3 ones. Did the amount change?" / "… makes a new hundred. …"
  - Hint "What number is 4 tens and 6 ones? Is it still 55?"
  - Show me "4 tens and 6 ones is 46, not 55. The amount changed."
  - Explain "Yes. It is 46 now, not 55."
  - "Same as" hint "Count the tens and ones now. What number is it?" (with hundreds when there are hundreds)
- **U5 Practice, critique:**
  - "Mia gets 63. Is she right?"
  - Right claim: "Mia made a new ten. 13 ones = 1 ten and ☐ ones."; hint "Take 10 ones to make a new ten. How many are left?"; Show me "10 ones make a new ten. 3 ones left." / "… No ones left."; explain "13 ones is 1 ten and 3 ones." / "10 ones is 1 ten."
  - Wrong claim: "What went wrong?" with the three choices from E2-01.
  - Hints "Mia wrote 5, then 13." / "You got 63. Mia gets 53."
  - Show me "13 ones is 1 ten and 3 ones. Mia did not make the new ten." / "10 ones make a new ten. Mia left it out. 53 is 10 too small."
  - Explains "13 ones is 1 ten and 3 ones. 38 + 25 = 63." / "Mia left out the new ten. 38 + 25 = 63."
- **U5 Test:**
  - "Mia says 38 + 25 = 513. What went wrong?"
  - Hint "Add 38 + 25 yourself. Then look at 513."
  - Explains "13 ones is 1 ten and 3 ones. 38 + 25 = 63." / "Mia left out the new ten. 38 + 25 = 63."

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: 0 errors (after the last edit).
- `npx eslint` on the lab folder and the shell: 0 errors, 40 warnings. These are the same 40 as in round 1 (unused disable directive, react-refresh, hooks deps).
- `npx vite build`: passes. The only warning is the chunk-size one that was already there.
- **Test/unit import check:** no `*Test.tsx` imports a unit file. `ModuleTest.tsx` imports only `*Test.tsx` files.
- `node scripts/english-check.cjs --grade 2` on all 11 changed lab files: 426 strings, 0% over the limit in task and after-answer text (median 5 words). The 4 flags are the known ones: "Not enough?" in the Key Idea and Test hint, the Home page read as one block, and a CSS string.
- **Brute force** (esbuild bundle + `renderToStaticMarkup`, in the session scratchpad and not in the repo). It ran 1000 draws of every Practice bucket (21), 1000 sittings of each unit Test (Units 2–5) and of the Module Test, `diagnose` for typed values 0–1100 on 150 draws per bucket, the picture at every help rung, and 200,000 `drawJudge` draws.
  - **Numbers outside 0–1000, negatives, bad answers:** 0.
  - **Banned words** (carry, borrow, regroup, column, round, flip, side by side): 0.
  - **"1 ones / 1 tens / 1 hundreds", "there are 1 / 0":** 0. The remaining flags are only the U4 Test explain "60 = 6 tens and 0 ones." This is the Place Value frame, which says 0 on purpose (see "Noticed").
  - **`diagnose` fires on the right answer:** 0. **Duplicate choices:** 0. **Picture errors at any rung:** 0.
  - **Equal step counts (C2-01):** every bucket has one step count in all 1000 draws (U2 2; U3 3, manyOnes 4; U4 add 4, sub2 4, sub3 6, sub3BreakHundred 4, sub3ZeroTens 5, estimate 4; U5 3 / 3 / 4).
  - **C2-02:** 0 Yes claims against the "close to" rule, 0 half-way claims, 0 wrong big/small claims (200,000 draws).
  - **C2-03:** a words-first picture never disappeared after help (0 failures in 11,799 bare draws).
  - **"Try one like it" (C2-09):** `makeUnlike` gave the same problem 0 times in 1000 in every bucket.
  - **Decision splits (right-answer share, 1000 draws):**

| Decision | Split |
|---|---|
| U2 "Is he right?" (Practice / Test / Module) | 49–51 / 50 / 50 |
| U4 "Are there enough ones?" (sub2 / Test) | Yes 51 / 50 |
| U4 "Do you need to break something first?" (sub3) | Yes, a ten 56 / No 44 |
| U4 "Are there enough tens?" (sub3 / sub3BreakHundred) | Yes 58 / 52 |
| U4 "Does it make sense?" (Practice / Test / Module) | 33-34-33 / 34-32-34 / 35-29-36 |
| U5 trade, "Did the amount change?" | No 52 / Yes 48 |
| U5 trade, "Is … the same as N?" | Yes 50 / 45 (with hundreds) |
| U5 "Do they have the same total?" | 49 / 52 |
| U5 "Is she right?" | 50 / 50 |
| U5 "What went wrong?" (Practice / Test) | wrote 13 for the ones 53 / 51; 10 too small 47 / 49 |
| U3 Test "18 + 26 + 29 = ?": right answer smallest / middle / biggest (Test / Module) | 33-36-32 / 32-33-34 |
| By design, one answer per bucket (unchanged from round 1) | U2 "Which place changes?" (one place per bucket; the Test mixes them 51/49); U4 sub3ZeroTens "break something first?" is always "Yes, a hundred" in its no-ones half, and "enough tens?" is always No in its other half (the skill is noticing the 0 tens) |

  - **"Printed before asked":** every flag was checked by hand. They are all the round-1 kinds:
    - an answer that is a digit of the problem's own number (the place frame; and the no-break "How many ones are there now?", whose answer is the ones digit by design, decision 1);
    - the title "10 or 100";
    - the student's own earlier answer (order step 3; the critique's "1 ten and ☐ ones" after typing the total);
    - the Module Test's Unit 1 q3/q4 (out of scope).
- **Headless Edge screenshots** (one per call, temporary harness page in the scratchpad, since deleted). I looked at every one:
  - `screenshots/r2-u4-toobig-toosmall-frames.png`: the "Too big? Too small?" frames (Ben 887 too big, Sam 287 too small, then 587).
  - `screenshots/r2-u2-plus10cross-help-ladder.png`: 796 + 10. Asked; hint / 1st miss = 10 tens with the new ten ringed; 2nd miss = the new hundred.
  - `screenshots/r2-u4-wordfirst-picture-stays.png`: words only, then the picture after a miss, and it is still there on step 2.
  - `screenshots/r2-u4-practice-sub3-break-first-820.png`: "Do you need to break something first?" (Yes, a hundred / Yes, a ten / No). 6 meter bars on a no-break draw.
  - `screenshots/r2-u5-what-went-wrong-820.png`: the three new choices. In the app the picture shows the finished blocks. The harness started this problem at step 4, so the picture is the step-1 frame.
  - `screenshots/r2-u5-trade-amount-change-820.png`: "Ana makes a new ten. She gets 6 tens and 4 ones. Did the amount change?" under the new title "Same amount?".
- **Not done:** the browser help-ladder walk with the spoken text logged. The repo has no browser driver (no puppeteer or playwright), and headless Edge cannot click. The shared engine did not change. Every rung's text and picture was rendered by the brute force.

## Noticed, not fixed

- **U4 Test `enoughOnesQuestion` explain** says "60 = 6 tens and 0 ones." when the ones are 0. This is Place Value's frame, which says 0 on purpose (the zero-tens frame says "0 tens" too). I left it. The English checker may prefer "60 = 6 tens."
- **When the number taken away has 1 one or 1 ten**, the decision's answer is almost always "No break" (sub3 "Take away 1 one" No 89%; "1 ten" enough 92%). That is the math, not the wording, but a student who spots it could guess. It happens in about 1 problem in 9.
- **U5 "Is … the same as N?" Yes form** repeats the number the student typed at step 1 (English report §5, out of its lane). It is unchanged.
- **The U5 Test has no "Did the amount change?" item.** Practice now has both forms. The Test's `sameAmountQuestion` is the "same as" form only.
- **The no-break "How many … now?" steps** (decision 1) are a re-count in about half the take-aways. If Mr. Lee picks the shared meter fix instead, they could go back to being asked only after a break.

## For Mr. Lee

- **C2-01 shared option:** the step meter could show only finished steps (all labs). Then the extra "How many … now?" steps in Unit 4 and the typed 4th step for right claims in Unit 5 could be dropped. Until then, the lab-local fix is in place.
- **C2-10:** hide the empty dashed picture box on words-first problems (shared change).
- **Still waiting from round 1:** E1-01 (*subtract* in the titles), E1-28 + C1-16 (the Module Test's Unit 1 questions), and C1-11c (no take-away "why" in Unit 5).
- **Rule proposals:** curriculum §7 (5) and English §6 (4) from round 2, for the Stage 6 list. None was added to a rule file.
