# MG5 Extending Addition & Subtraction: curriculum review, round 2 (re-review)

- **Lab:** MG5 Extending Addition & Subtraction, "Adding and Subtracting to 1000" (`MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx`, `MG5/ExtendingAdditionAndSubtractionLab/`)
- **Round:** 2 (re-review of the round-1 fixes) · **Date:** 2026-12-03 · **Reviewer:** math-lab-curriculum-design-checker
- **Band assessed:** 2nd–3rd (Grade-2 plan, read-aloud, iPad). Students are 2nd graders seeing this for the first time and older students who are behind, working alone.
- **Inputs:** `round-1-merged.md`, `round-1-fixes.md` (with the fixer's 9 decisions), `round-1-curriculum.md`, `look-2026-12-03.md` (Mr. Lee's decisions), the `r1-*.png` screenshots, the shell, Units 2–5, their Tests, the Module Test, `logic.ts`, `diagrams/Moves.tsx`, `diagrams/easColors.tsx`, and the shared `StepProblem.tsx` / `retryDebt.ts` (read only).
- **Out of scope (known, waiting on Mr. Lee):** Unit 1 files and the Module Test's 5 Unit 1 questions (E1-28 / C1-16); *subtract* in the lab and unit titles (E1-01); no take-away "why" in Unit 5 (C1-11c).
- **Shared code:** the fixer changed no shared file (the shared files' last edits are from before the round-1 fix pass), so I did not check other labs.
- **Method:** I read every changed file. I brute-forced the generators with two throwaway scripts (esbuild bundle + `renderToStaticMarkup`): 1,000 draws of every Practice bucket (every step's prompt, hint, Show me, explain, every `diagnose` line for 0–1000, the picture at each help rung), 1,000 sittings of every unit Test and the Module Test, 4,000 draws for the step-count and judge checks, and 200,000 draws of `drawJudge`. I did not run the lab in a browser this round (it needs a login); I used the fixer's screenshots.

---

## 0. Status of last round's fixes

**Curriculum items and the merged rows they carry**

| ID | Status | Evidence / note |
|---|---|---|
| C1-01 + E1-15 "Does it make sense?" numbers in range | **Fixed** | `drawJudge` `logic.ts:343-354`. 200,000 draws: every claim is 100–999, never a whole hundred. Brute force over all Practice text and all Test sittings: 0 numbers outside 0–1000. (A different problem in the same generator: **C2-02**.) |
| C1-03 + E1-23 decision steps with a fixed answer | **Fixed, but caused a new problem** | Splits are now real (4,000 draws): sub2 "enough ones?" Yes 50 / No 50; sub3 "break first?" a ten 60 / nothing 40, "enough tens?" Yes 60 / No 40; sub3BreakHundred "enough tens?" Yes 50 / No 50. "Did the amount change?" everywhere. New problems: the step meter now gives these answers away (**C2-01**); half the "break a hundred" bucket breaks nothing, so its stars can be earned without breaking a hundred (**C2-04**). Unit 5's trade judge is still readable from its wording (**C2-06**). |
| C1-02 no-picture Practice draws | **Fixed, but caused a new problem** | `wordFirst` `Moves.tsx:901-907`; words-only at first in 46–54% of draws in every bucket (1,000 draws each). The picture comes in after a miss or the hint. New: it disappears again at the next step (**C2-03**); the empty dashed box stays on screen (**C2-10**). |
| C1-04 "What did she forget?" | **Fixed, but caused a new problem** | Test `ExplainingStrategiesTest.tsx:160-183`: make a new ten 50 / count the new ten 50 (1,000 sittings). Practice adds the step (`ExplainingStrategies.tsx:636-650`). New: the extra step only appears when the claim is wrong, so the step meter answers "Is she right?" (**C2-01**); the two right answers differ by one verb (**C2-05**). |
| C1-06 + E1-14 + E1-16 take-away reasons | **Fixed** | `flipOf` / `takeWhy` `AddSubtractWithin1000.tsx:50-69`. 62 − 27 → 45 now gets "You broke a ten. Now there are 5 tens." No *flip*. Hints say "Start at 12. Take away 7." |
| C1-05 "take away 0 ones" | **Fixed** | `drawSub2` / `drawSub3` skip `B.o === 0` (`logic.ts:298, 320`). |
| C1-07 Check Q3 show-it ran into the next step | **Fixed** | `AddSubtractWithin1000.tsx:253`: still picture, empty spot ringed. |
| C1-08 estimate rang the answer after one miss | **Fixed** | `AddSubtractWithin1000.tsx:871-878`: 1st miss / hint rings the dot; 2nd miss / Show me lights the hundred. |
| C1-09 − 10 / − 100 rang nothing and jumped ahead | **Fixed** | `MentalMathTenHundred.tsx:389-408`, screenshot `r1-u2-minus-ring-820.png`. The + side still jumps ahead on a miss or the hint (**C2-08**, old behavior, not caused by the fix). |
| C1-10 + E1-17 next answer already on screen | **Fixed** | U2 Check Q2 follow-up is 500 − 10 (`MentalMathTenHundred.tsx:130`); U5 Check Q3 and Practice "Same total?" ask the judge before the second sum. |
| C1-11 (a) 1000 in Explore | **Fixed** | "900 + 100" tab `MentalMathTenHundred.tsx:258-264`; Now you try reaches 1000 and + buttons stop (`:329`). |
| C1-11 (b) "too big / too small" in Explore | **Fixed** (only "too big" is shown: **C2-12**, Polish) | "Too big?" tab `AddSubtractWithin1000.tsx:399-406`; frames `Moves.tsx:635-656`; screenshot `r1-u4-toobig-frames-820.png`. |
| C1-11 (c) | Skip (waiting) | Not re-reported. |
| C1-12 make-a-ten hints | **Fixed** | `onesFactHint` / `onesFactWhy` `logic.ts:33-47`, used in U3/U4/U5 Checks and Practice. |
| C1-13 numbers that equal an answer | **Fixed** | `logic.ts:209-226, 261-262, 298, 321-324`. |
| C1-14 clean-ups | **Fixed** | Unused question deleted; stray screenshot gone; new-tens frame matches the Check. |
| C1-15 Now you try clamp | **Fixed** | `AddSubtractWithin1000.tsx:434-436`. |
| C1-16 + E1-28 | Wait | Not re-reported. |

**English items (spot-checked that the change landed; the English checker judges the wording)**

| ID | Status |
|---|---|
| E1-02, E1-03, E1-04, E1-05, E1-06, E1-07, E1-08, E1-09, E1-10, E1-11, E1-12, E1-13, E1-18, E1-19, E1-20, E1-21, E1-22, E1-24, E1-25, E1-26, E1-27 | Fixed (each string found where the fixer says; brute force: 0 "1 ones / 1 tens / 1 hundreds", 0 carry / borrow / regroup / column / round / flip / side by side in Units 2–5). One leftover of E1-22 in frame captions: **C2-11** (Polish). |
| E1-01 | Partly, as agreed (Home line and Practice labels say *take away*; titles wait). |

**The fixer's 9 decisions**

1. U2 problem-type label says *take away*: agree.
2. U5 "Same total?" order (sum → judge → sum): agree. It turns the copied answer into the idea.
3. "What do you break first?" never asked when only the tens are short: agree (the wrong choices must all be false).
4. "What did Mia forget?" uses the two addition mistakes only: agree, given C1-11c is waiting. The two choices need to be easier to tell apart (**C2-05**).
5. Words-first in every bucket: agree, with **C2-03** and **C2-10**.
6. U2 claim without the 4-digit "glued" mistake: agree.
7. Stray screenshot deleted: agree.
8. U4 goal wording: agree.
9. Trade judge mix: **disagree in part.** "Did the amount change?" can be Yes honestly, by judging someone's wrong trade (**C2-06**).

**Totals:** 17 curriculum rows checked (C1-01 … C1-15 with their merged E rows; C1-11c and C1-16 are Skip / Wait). **16 Fixed, 0 Not fixed, 1 Partly by design (C1-11 a/b fixed, c skipped).** Three fixes caused new problems: C1-03 (C2-01, C2-04), C1-02 (C2-03, C2-10), C1-04 (C2-01, C2-05). Of the English rows, all Fix rows landed; E1-01 is Partly as agreed.

---

## 1. Verdict

**Ready after fixes.** Every round-1 fix landed and the numbers are clean (0 out of range, 0 forbidden words, 0 bad plurals in 1,000 draws of everything). Two Major problems remain:
- **C2-01:** the step meter under each Practice problem shows how many steps it has before the first answer. The round-1 fixes made the step count depend on the answer, so the meter now gives away "Are there enough ones?", "What do you break first?", "Are there enough tens?" and "Is she right?" in every draw.
- **C2-02:** in about 1 "Yes" claim in 7, the "Does it make sense?" answer breaks the lab's own "close to" rule ("362 + 169 = 531. About 600. Yes, 531 is close to 600," right after the student learned that 531 is close to 500).

## 2. Top 5 changes (ranked)

1. **C2-01:** keep the step count the same for every draw of a bucket, so the meter can't answer the decision steps.
2. **C2-02:** draw "Yes" claims whose total is clearly close to the estimate by the lab's own rule, and keep every claim away from the half-way tens (4x / 5x).
3. **C2-03:** once help brings the picture in on a words-first problem, keep it for the rest of that problem.
4. **C2-04:** don't let a "break nothing" draw earn the "break a hundred" bucket's stars.
5. **C2-06 / C2-05:** make Unit 5's trade judge honest both ways, and make "What did Mia forget?" two choices a 2nd grader can tell apart.

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Learning arc | 4 Getting unstuck | 5 Pictures | 6 Math accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 2 Add/Subtract 10 or 100 | Strong | Strong | Strong (1000 now in Explore) | OK (+ side jumps ahead: C2-08) | Strong | Strong | OK (edge repeats: C2-09) | Not run |
| 3 Adding Two-Digit Numbers | Strong | Strong | Strong | OK (picture leaves: C2-03) | Strong | Strong | OK (Test choice: C2-07) | Not run |
| 4 Within 1000 | Strong | Strong | Strong ("Too big?" tab) | OK (C2-03) | Strong | **Weak**: judge vs "close to" (C2-02) | **Weak**: meter (C2-01), credit (C2-04) | Not run |
| 5 Why It Works | OK (C1-11c waiting) | Strong | Strong | OK (C2-03) | Strong | Strong | **Weak**: meter (C2-01), trade judge (C2-06), forget choices (C2-05) | Not run |
| Shell / Module Test | — | Strong | Strong | OK (retry can repeat: C2-09) | — | C2-02 (makesSense) | OK (C2-07 in q15) | Not run |

---

## 4. All findings

### All units / shell

**C2-01 · Major · The step meter shows the answer to the decision steps (caused by the C1-03 / C1-04 fixes)**
- **Who it hurts:** the guesser and the procedure-follower in Practice. Under every problem, the step meter (`shared/engine/StepProblem.tsx:683-686`) draws one bar per step from the start. In these buckets the number of steps now depends on the decision the student is about to make, so the bar count answers it before they look at the numbers.
- **Evidence (4,000 draws per bucket, `scratchpad/c2ext/meter.cjs`):**

| Bucket | Steps → right answer (100% of draws) |
|---|---|
| U4 sub2 "Are there enough ones to take away 7?" | 3 bars → Yes · 4 bars → No |
| U4 sub3 "What do you break first?" | 4 bars → nothing · 5 or 6 bars → a ten |
| U4 sub3 "Are there enough tens?" | 4 or 5 bars → Yes · 6 bars → No |
| U4 sub3BreakHundred "Are there enough tens?" | 3 bars → Yes · 4 bars → No |
| U5 critique "Mia got 713. Is she right?" | 3 bars → Yes · 4 bars → No |

  - Where the steps are added: `AddSubtractWithin1000.tsx:762-765` and `:778-790` (break steps only when there is a break); `ExplainingStrategies.tsx:636-650` ("What did Mia forget?" only when wrong). The sub2 case was there before round 1; the other four are new with the round-1 fixes.
  - Screenshots `r1-u4-practice-sub3-820.png` and `r1-u4-practice-wordfirst-820.png` both show 6 bars on "What do you break first?" (answer: a ten).
- **Fix (lab-local, keeps every decision honest):** give every draw of a bucket the same steps.
  - U4 take-aways: always ask the "how many now" steps, worded so they don't say whether anything broke: "How many ones can you take from now?" (12 after a break, 4 with no break) and "How many tens can you take from now?". Then sub2 is always 4 steps, sub3 always 6, sub3BreakHundred always 4. The student must decide whether the ones / tens change, which is the idea.
  - U5 critique: always ask a 4th step. One way: "What did Mia do?" with three choices that cover all draws, e.g. "She made a new ten and counted it" (right claims), plus the two mistakes (see C2-05). Then the right answer varies over three choices.
  - Other option (**needs Mr. Lee's decision**, shared code): the meter shows only finished steps and the current one. That fixes every lab at once but changes the shared engine.
- **Layer:** 7.

**C2-03 · Minor · Words-first: the picture comes in after a miss, then disappears at the next step**
- **Who it hurts:** the student with a gap, who needed the blocks or the number line. In 100% of words-first draws with more than one step (1,000 draws per bucket), the picture appears after a miss or the hint on a step, and is gone again on the next step with no help. To see it again they must miss again. For example, in the estimate, a student who missed "Which hundred is 489 close to?" sees the number lines, gets it right, and then "Which hundred is 312 close to?" has no lines.
- **Evidence:** `wordFirst` (`Moves.tsx:901-907`) shows the picture only while `pointing(help, i)` is true for the current step. The estimate's own copy (`AddSubtractWithin1000.tsx:874`) does the same.
- **Fix:** once the picture has come in for a problem, keep it until the problem ends. In `wordFirst`, keep a flag in the closure (`let shown = false; … if (pointing(help, i)) shown = true; if (shown || done >= steps) return visual(done, help);`), and the same in `estimateProblem`. A miss or the hint already makes the solve not clean, so keeping the picture costs no star honesty.
- **Layer:** 4.

**C2-09 · Minor · "Try one like it" can give the same problem again (shell has no `makeUnlike`)**
- **Who it hurts:** anyone helped in a small bucket. `retrySame` (`MG5_ExtendingAdditionAndSubtractionLab.tsx:210-213`) redraws from the same maker with no check against the helped problem. Mr. Lee's rule (2026-12-03, all labs) is that the retry is never the same problem; MG1/MG2/MK1–MK4/MG3/MG4/MG10 shells use `makeUnlike`, and no MG5 shell does yet (known rollout).
- **Evidence:** in the U2 `edge` bucket half the draws are one of two fixed problems: "1000 − 100" (25%) and "900 + 100" (25%) (`logic.ts:380-382`). 4,000 draws: the same problem came twice in a row 473 times (11.8%). So about 1 retry in 8 in that bucket repeats the problem the student was just shown, and its 2 star credits can be earned by remembering two answers.
- **Fix:**
  - Use `makeUnlike(item.make, avoid)` in `retrySame` and `newProblem`, as in `MG2/MG2_AdditionAndSubtractionWithin20Lab.tsx`, and keep `avoid` in the debt (the same rollout Place Value and Even/Odd still need).
  - Widen `edge` (`logic.ts:377-384`) a little: add 1000 − 10 = 990 (10 hundreds, no tens, break a hundred), and draw each of the three fixed problems (900 + 100, 1000 − 100, 1000 − 10) 1 time in 6, with 1xy − 100 the other half. Keep 990 + 10 out (its answer is printed, as the code notes). `makeUnlike` then stops the back-to-back repeat.
- **Layer:** 4/7.

**C2-10 · Polish · Words-first draws show an empty dashed box**
- **Evidence:** `r1-u4-practice-wordfirst-820.png`: an empty dashed frame sits above the story while the picture is held back. A first-timer may think something failed to load. The fixer listed this under "To move to shared later"; `StepProblem.tsx:551` always draws the `problem-visual` box.
- **Fix (needs a shared change, so Mr. Lee's call):** hide `.problem-visual` when the visual is null. Until then, nothing in the lab.
- **Layer:** 8.

### Unit 2: Add or Subtract 10 or 100

**C2-08 · Minor · "+ 10 across a hundred" and "900 + 100": the hint or one miss shows the new hundred already made**
- **Who it hurts:** the guesser. On "395 + 10. How many hundreds are there now?", tapping the hint (before any try) or one wrong try jumps the picture to the frame after "10 tens make a new hundred", with the hundreds ringed. The answer is counted off the big squares. The − problems now stay on the before picture (C1-09), so the two directions differ.
- **Evidence:** `MentalMathTenHundred.tsx:501` (plan step 1 `to: at.regrouped` with a ring) and `:408` (`k = step.to` when `helpNow && step.ring`). For 900 + 100, `at.regrouped = at.moved` shows all 10 hundreds.
- **Fix:** on the hint or 1st miss, show `at.moved` (10 sticks, the new one ringed: "10 tens") for + 10 crossings, and `at.start` with the big squares ringed for 900 + 100. Move to `at.regrouped` on the 2nd miss or Show me (`help.wrong >= 2 || help.showMe`), as the estimate now does.
- **Layer:** 4/5.

### Unit 3: Adding Two-Digit Numbers

**C2-07 · Minor · Test "18 + 26 + 29 = ?" (tap): the right answer is always the biggest choice**
- **Evidence:** `AddingFourTwoDigitNumbersTest.tsx:113-125` `totalChoiceQuestion`; the distractors are total − 10 and total − 10 × new tens, both smaller. 4,000 draws: the right answer was the biggest 4,000 times. It is Unit 3 Test q10 and Module Test q15 (`ModuleTest.tsx:66`). Not caused by round 1.
- **Fix:** replace one distractor, half the time, with a bigger wrong answer from a real mistake: total + 10 ("made one new ten too many") or the written-wrong number (e.g. 5 tens then 23 → 523; it is over 99 but under 1000). Then the right answer is the biggest, middle or smallest by the draw.
- **Layer:** 6/7.

### Unit 4: Adding and Subtracting Within 1000

**C2-02 · Major · "Does it make sense?": some "Yes" answers contradict the lab's own "close to" rule**
- **Who it hurts:** the careful student. The lab teaches "close to" as the nearer hundred on a number line ("Which hundred is 531 close to?" → 500). Then the judge asks, in effect, "Is 531 close to 600?" and the right answer is "Yes".
- **Evidence (200,000 draws of `drawJudge`, `logic.ts:343-354`; `scratchpad/c2ext/judge2.cjs`):**
  - "Yes" claims whose total's nearer hundred is not the estimate: 9,786 of 66,670 (14.7% of Yes claims, 4.9% of all judges). Examples: "362 + 169 = 531; about 400 + 200 = 600" (531 is nearer 500); "123 + 138 = 261; about 200" (nearer 300); "472 + 463 = 935; about 1000" (nearer 900).
  - "Yes" claims on a half-way total (tens 4 or 5): 12,960 (19.4% of Yes claims), e.g. "660 + 189 = 849; about 900"; "222 + 631 = 853; about 800". The lab avoids 4x / 5x numbers everywhere else because "close to" is unclear there (`clearNumber`, `logic.ts:160-170`).
  - Together, 17,308 of 66,670 "Yes" claims (26%, about 1 in 4; 8.7% of all judges) are either wrong by the lab's rule or on the half-way line. Same generator in Practice (`AddSubtractWithin1000.tsx:818`), the Unit 4 Test (`AddSubtractWithin1000Test.tsx:123`) and the Module Test (q20).
  - The Practice explain says "Yes. 531 is close to 600." (`:857`). The Explore "Too big?" tab frames the judge as "Is 887 close to 600?" (`Moves.tsx:640`), so students will test the claim with the nearer-hundred rule.
  - Not caused by round 1 (the old generator did the same); round 1 rewrote this generator for C1-01.
- **Fix:** in `drawJudge`, redraw until:
  - for "yes": `closeTo(sum) === est` and the sum's tens are not 4 or 5;
  - for "big" / "small": the claim's tens are not 4 or 5 (its nearer hundred is already never the estimate).
  - Add both checks to the brute force.
- **Layer:** 6.

**C2-04 · Minor · The "break a hundred" bucket's stars can be earned without breaking a hundred (caused by the C1-03 fix)**
- **Who it hurts:** mastery. Half of the `sub3BreakHundred` draws are now "noBreak" problems (`AddSubtractWithin1000.tsx:667`), so the Yes answer exists. But a clean solve of one still credits the "break a hundred" bucket (`bucket` is set from the requested bucket, `:798-808`). The bucket needs 2 credits, so about 1 student in 4 earns both without ever breaking a hundred with the ones fine (524 − 163). (The zero-tens bucket is fine: its "enough ones" half still breaks a hundred.)
- **Fix:** keep the Yes half, but report it under the bucket it really is: `bucket: kind === "noBreak" ? "sub3" : bucket`. Or make the Yes half of this bucket a problem that breaks a ten and then has enough tens (still not a hundred, so also report it as `sub3`). Either way the "break a hundred" credit only comes from a real break.
- **Layer:** 7.

**C2-11 · Polish (English lane, for the English checker) · "Only 0 ones" / "Only 0 tens" still in the picture captions**
- **Evidence:** the step text says "No ones. Not enough." (E1-22), but the frame captions in `takeFrames` still say `Only ${onesW(O.length)}` and `Only ${tensW(T.length)}` (`Moves.tsx:404`, `:428`). They show and are spoken during Show me / show-it in 980 − 198 (`r1-u4-practice-sub3-820.png`) and the zero-tens "enough ones" draws (405 − 132: "Only 0 tens").
- **Fix:** `O.length ? \`Only ${onesW(O.length)}.\` : "No ones."` and the same for tens.
- **Layer:** 2.

**C2-12 · Polish · Explore shows "too big" but never "too small"**
- **Evidence:** the new tab (`AddSubtractWithin1000.tsx:399-406`) shows Ben's 887 (too big). A third of the Practice and Test judges are "too small" (Practice 33%, Test 33%, 1,000 sittings).
- **Fix:** let the tab's last frames add a second claim ("Sam got 287. Is 287 close to 600? No. It is too small."), or alternate the claim on replay.
- **Layer:** 3.

### Unit 5: Why It Works

**C2-05 · Minor · "What did Mia forget?": the two right answers differ by one word**
- **Who it hurts:** the first-timer and the student with a gap, in Practice (`ExplainingStrategies.tsx:584, 636-650`) and the Test (`ExplainingStrategiesTest.tsx:160-183`, q10).
  - For 713, the answer is "To make a new ten". For 73, it is "To count the new ten".
  - For 73, "To make a new ten" is also a fair reading: Mia's answer has no new ten anywhere. A 2nd grader can't tell "make" from "count" here without the adult idea "she made it, then dropped it".
  - The third choice, "To add the tens", is false for every draw, so this is a coin flip between two near-twins.
- **Fix:** name what the student can see on the page, so the two choices look different:
  - 713 → "She wrote 13 ones as 13. She did not make a new ten."
  - 73 → "She left out the new ten. There are only 7 tens."
  - A third choice that is true sometimes, if C2-01's "What did Mia do?" is used: "She made the new ten and counted it."
  - The English checker should set the final words.
- **Layer:** 3/7.

**C2-06 · Minor · The trade judge is still answered by its wording (fixer decision 9)**
- **Who it hurts:** the procedure-follower. "Did the amount change?" is No in 100% of its draws (1,356 of 4,000 trade problems). "Is 3 tens and 4 ones the same as N?" is Yes in 76% (2,008 of 2,644). A student who learns "change → No, same as → Yes" is right in about 84% of trade judges without looking at the numbers (before round 1: 100%).
- **Evidence:** `ExplainingStrategies.tsx:459-472`.
- **Fix:** let "Did the amount change?" judge someone's trade, right half the time:
  - Right: "Ben makes a new ten. 2 tens and 14 ones is now 3 tens and 4 ones. Did the amount change?" → No.
  - Wrong: "Ben makes a new ten. He says 2 tens and 14 ones is now 4 tens and 4 ones. Did the amount change?" → Yes (he counted the new ten twice).
  - Then set "Is … the same as N?" to Yes half the time.
  - The fixer's note that "a single question type can't vary 'Did the amount change?' honestly" holds only for the student's own trade; judging someone else's trade can.
- **Layer:** 7.

---

## 4b. Fresh-pass checks that came out clean

- **Numbers in range:** 0 printed numbers outside 0–1000, in 1,000 draws of every Practice bucket (including every `diagnose` line for typed values 0–1000) and 1,000 sittings of every Test and the Module Test.
- **No `diagnose` line fires on the right answer:** 0.
- **Plurals and words:** 0 "1 ones / 1 tens / 1 hundreds". 0 carry, borrow, regroup, column, round, flip, side by side.
- **Every help rung draws:** every step of every bucket rendered at 1 miss, 2 misses, hint and Show me with no errors, and every problem has a finished picture.
- **Repeated prompts in one Test sitting:** 0 in 1,000 sittings of each unit Test and the Module Test.
- **New Watch tabs:**
  - "900 + 100" plays 9 → 10 big squares with "10 hundreds make 1000." (`Moves.tsx:549`).
  - "Too big?" estimates first (frames 0–3), then judges Ben's 887, then shows 587. It never shows the true sum before the judge.
- **The new decision steps:** "What do you break first?" has three false-or-true choices in every draw (no "a hundred" when only the tens are short, decision 3). Show me for each stops at its own step (`AddSubtractWithin1000.tsx:741, 776, 761, 786`).
- **Test ↔ Practice:** every no-picture Test kind now has words-first Practice draws. Unit 5 "What did she forget?" is practiced.
- **Module Test:** the Units 2–5 questions come from the unit Tests unchanged; `makesSenseQuestion` now uses `drawJudge` (C2-02 applies to q20). 25 questions, pass 23.

## 5. Persona walkthrough highlights

1. **Procedure-follower, Unit 4 Mixed Practice.** "614 − 339. What do you break first?" Six bars under the problem. After a few problems they notice "long → a ten, short → nothing", and "6 bars → not enough tens". They earn stars on the hardest decision in the unit without reading the ones or tens (C2-01).
2. **Careful first-timer, Unit 4 "Does it make sense?"** They type "Which hundred is 362 close to? 400" and "169 close to 200", "About 600". Then "Ana gets 531. Does it make sense?" They check: "531 is close to 500, not 600" → "No. It is too small." Marked wrong; the line says "Yes. 531 is close to 600." The rule they just used is now wrong (C2-02).
3. **Student with a gap, Unit 4 estimate (words first).** Misses "Which hundred is 489 close to?", the number line appears, they get 500. Next step, "Which hundred is 312 close to?", the line is gone. They guess, miss, and the line comes back (C2-03).

## 6. What's working well (keep it)

- The round-1 fixes are careful: the new decision steps have honest splits, the Show me of each stops at its own step, and nothing new prints a later answer.
- `drawJudge` decides the verdict first, then the numbers, with every claim 100–999.
- The take-away reasons now fit what the student typed (45 → "You broke a ten").
- The words-first half of Practice matches the Tests, with the picture still one tap away.
- "Same total?" asks the judgment before the second sum, so the idea is used, not copied.
- The two new Watch tabs fill the round-1 gaps with the same pictures the Check and Practice use.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; wait for Mr. Lee's OK)

1. "In Practice, a problem's number of steps must not depend on the answer to one of its steps: the step meter shows the count before the first answer. Give every draw of a bucket the same steps." (Source: MG5 Extending C2-01. Scope: all grades.)
2. "A 'Does it make sense?' claim judged 'Yes' is close to the estimate by the lab's own estimating rule (e.g. the same nearer hundred), and no claim sits on the half-way line." (Source: MG5 Extending C2-02. Scope: grades 2–4, estimating.)
3. "A tap question's right answer is not always the biggest or the smallest choice; brute-force its position." (Source: MG5 Extending C2-07. Scope: all grades.)
4. "Words-first Practice: once help brings the picture in, it stays for the rest of that problem." (Source: MG5 Extending C2-03. Scope: all grades; goes with the C1-02 rule proposal.)
5. "A bucket's star credit comes only from draws that contain the bucket's case; a 'contrast' draw added to vary a decision step reports the bucket it really is." (Source: MG5 Extending C2-04. Scope: all grades.)

## 8. What I could not check

- **Not run in a browser** (login needed). Pad placement, the new tabs' pacing with the voice, and how the words-first box looks at 5 sizes are unverified except through the fixer's screenshots.
- **Real speech on an iPad.** How "☐", "−" and the colored digit spans read.
- **Real students:** whether 2nd graders actually read the step meter (C2-01 is rated on what it gives away, not on observed use), and whether the "make / count" choices confuse them as predicted (C2-05).
