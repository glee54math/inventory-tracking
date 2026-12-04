# MG5 Extending Addition & Subtraction: curriculum review, round 1

- **Lab:** MG5 Extending Addition & Subtraction, "Adding and Subtracting to 1000" (`MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx`, `MG5/ExtendingAdditionAndSubtractionLab/`)
- **Round:** 1 (full review), 2026-12-03 · **Reviewer:** math-lab-curriculum-design-checker
- **Grade band assessed:** 2nd–3rd (Grade-2 plan, read-aloud, iPad). Students are 2nd graders seeing this for the first time and older students who are behind, working alone.
- **Scope:** Units 2–5, the shell and the Module Test. Unit 1 (Fast Facts to 20) is out of scope; its known Test freeze (`WithinTwentyFluencyTest.tsx:74–79`) is not re-reported.
- **Standards:** 2.NBT.5 (added by decision), 2.NBT.6, 2.NBT.7, CA 2.NBT.7.1, 2.NBT.8, 2.NBT.9. Decisions applied: no carry/borrow/regroup, place-sum written method, "close to" not "round", unit order 1–5 as built.
- **Assumed:** The approved mockup's Explore pictures and 16 Check questions (Units 2–5) are accepted. I judge them only where the build departs from the mockup or a later rule applies. I compared against today's Place Value to 1000 and Even/Odd reviews (`round-*-curriculum.md`, `summary.md` proposed rules).
- **Method:** I read the shell, the 4 unit files, 4 Tests, the Module Test, `logic.ts`, `diagrams/Moves.tsx`, `easColors.tsx`, the shared `KCheck` follow-up and `StepProblem` check paths, the plan, the vocabulary list, `round-0-build.md`, `look-2026-12-03.md` and the 6 screenshots. I ran a brute-force script (vite SSR, 1,000 draws per Practice bucket and per Test question, plus 200,000 draws of the estimate story). The script checked answers, choices, Yes/No splits, numbers out of range, and answers printed or pictured before they are asked. I did not run the lab in a browser (see section 8).

---

## 1. Verdict

**Ready after fixes.** There are no Blockers. The moving pictures are strong. The place-sum method is clean, with no carry/borrow words. The Checks finish each problem. Every Practice step has its own Show me, and Try one like it is wired in.

The single biggest problem is **mastery that doesn't match the Tests**. Practice always shows the blocks or number lines. The Tests are mostly word-only: Unit 5 has 9 of 10 questions with no picture, and Unit 4's estimate has no number line. Also, several Practice decision steps always have the same answer, so the hardest choice in Unit 4 ("what do I break?") is never really made. One story generator also prints numbers over 1000, and rarely below 0.

## 2. Top 5 changes (ranked)

1. **C1-01: Keep the "Does it make sense?" numbers in range.** One estimate story in 6 shows a number over 999 (for example, "Sam gets 1296"). About 1 in 370 shows a negative number ("Mia got −83"). This happens in Practice, the Unit 4 Test and the Module Test.
2. **C1-03: Make the Unit 4 break decision real.** "Are there enough tens?" is always No. "What do you break first?" is always "a hundred". Unit 5's "Did the number change?" is always No, and "Is it still n?" is always Yes.
3. **C1-02: Give each no-picture Test kind a no-picture Practice draw.** The picture should come back as help after a miss. This matters most for Unit 4's estimate: "close to" is never practiced without a number line.
4. **C1-04: Unit 5 Test "What did she forget?" always has the same right answer ("To make a new ten").** Practice never asks this kind of question.
5. **C1-05 / C1-06 / C1-07: Fix three small Check and Practice slips:**
   - Unit 4 Practice "Are there enough ones to take away 0?" (14% of 2-digit take-aways).
   - Unit 4 Check Q2 gives the wrong reason for 45.
   - Unit 4 Check Q3's first show-it plays into the next step's answer ("Break a hundred").

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Learning arc | 4 Getting unstuck | 5 Pictures | 6 Math accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 2 Add/Subtract 10 or 100 | Strong | Strong | OK (1000 edge not shown in Explore: C1-11) | OK (minus rings nothing: C1-09) | Strong | Strong | **Weak**: half the Test is word-only (C1-02) | Not run |
| 3 Adding Two-Digit Numbers | Strong (2.NBT.5 + .6) | Strong | Strong | OK (count-on hints: C1-12) | Strong | Strong | **Weak**: 6/10 Test word-only (C1-02) | Not run |
| 4 Within 1000 | OK (estimate judge only "Yes" in Explore: C1-11) | Strong | OK | OK (C1-07, C1-08) | Strong | **Weak**: out-of-range claims (C1-01); B.o = 0 (C1-05) | **Weak**: fixed decisions (C1-03); estimate without a line (C1-02) | Not run |
| 5 Why It Works | OK (no subtraction "why": C1-11) | Strong | OK (C1-04) | Strong | Strong | Strong | **Weak**: C1-02 (9/10 word-only), C1-03, C1-04 | Not run |
| Shell / Module Test | — | Strong | Strong (gate for all, stays-open latch, Watch first) | Strong (Try one like it, retry debt kept across units) | — | C1-01 (makesSense in Module Test) | Strong (recordSolve / StarOutcome, no hard-coded ⭐) | Not run |

---

## 4. All findings

### All units / shell

**C1-02 · Major: most Test questions have no picture, but every Practice problem has one**
- **Who it hurts:** The procedure-follower, on the Test. In Practice they count the sticks and cubes, or read the dot on the number line, and earn stars. On the Test the picture is gone.
- **Evidence:** In the brute-force run, the share of each Test with no picture was:
  - Unit 2 Test: 5/10 (`MentalMathTenHundredTest.tsx`: plus100, minus10, placeChanges, hundredsNow, claim).
  - Unit 3 Test: 6/10.
  - Unit 4 Test: 5/10, including `estimateQuestion` (`AddSubtractWithin1000Test.tsx:106`).
  - Unit 5 Test: 9/10.
  - Every Practice `visual` always draws blocks or number lines (`shiftVisual`, `planVisual`, the estimate `pic`, `tradeProblem`, `orderProblem`, `critiqueProblem`).
  - The estimate is the sharpest case. Practice and Check always show both hundreds labeled at the ends of a line with a dot (`Moves.tsx:592` `aboutPieces`). The Test asks "312 + 489. About how much?" with nothing on screen, so the student must choose the hundred without the line for the first time.
  - Same finding as Even/Odd round 1 C1-02 (Major) and its proposed rule 2.
- **Fix:**
  - In each unit's Practice, give about 1 draw in 3 of each Test kind that has no picture a word-only first look (`visual` returns null until `help.wrong > 0 || help.hint`, then the usual picture).
  - Estimate: ask "Which hundred is 489 close to?" with no line at first. After a miss, show the line.
  - Alternative: add the grey picture to those Test questions. That is weaker, because Tests should need the skill without help.
- **Layer:** 3/7.

**C1-03 · Major: Practice decision steps whose answer never changes**
- **Who it hurts:** The guesser and the procedure-follower in Mixed Practice. They learn "this question → this button" instead of deciding. The decision is the unit's hardest idea (the plan's CFU gate: "you cannot borrow from a 0 tens place").
- **Evidence (1,000 draws each):**
  - `AddSubtractWithin1000.tsx:639–650` (sub3BreakHundred): "Are there enough tens to take away N tens?" was **No 1000/1000**. It is the only step that asks about tens.
  - `:619–630` (sub3ZeroTens): "What do you break first?" was **"a hundred" 1000/1000**. Its place-frame step "☐ tens" was **0 1000/1000** (`:608–617`).
  - `ExplainingStrategies.tsx:443–446` (trade): "Did the number change?" was **No 503/503**. "Is it still n?" was **Yes 497/497**. The answer comes from the wording, not from the blocks.
  - Same kind as Even/Odd round 2 C2-03 (Major) and its proposed rule 6.
- **Fix:**
  - Unit 4: ask "Are there enough tens?" in the `sub3` bucket too, after the ones step, so it is Yes when the tens are enough. In sub3BreakHundred it stays No. That gives about 50/50 across take-away problems.
  - Ask "What do you break first?" in `sub3` as well: "a ten" when the ones are short and the tens are not 0, "nothing" when the ones are enough. Keep "a hundred" for zeroTens. Aim for each answer right in 25–45% of draws.
  - For the place frame, ask about a random place, not always the tens ("403 = ☐ hundreds, 0 tens and 3 ones" sometimes).
  - Unit 5 trade: use the Test's form. "Is 3 tens and 14 ones the same as 44?" with the right number half the time, and n ± 10 the other half. Or show a wrong trade half the time ("Ben makes a new ten: 3 tens and 14 ones. Did the number change?" → Yes).
- **Layer:** 7.

### Unit 2: Add or Subtract 10 or 100

**C1-09 · Minor: after a miss on a "− 10" / "− 100" problem, nothing is ringed and the picture jumps to the after state**
- **Evidence:** `MentalMathTenHundred.tsx:480–483`. The step-1 ring is `p.id === "nt" || p.id === "nh"`, but take-away frames have no `nt`/`nh` piece. `shiftVisual` (`:382`) then shows `step.to` (= `at.moved`), where the removed stick is already hidden. The claim visual (`:512`) does the same. A stuck student sees one less stick with no mark on which one went.
- **Fix:** For d < 0, ring the piece that will go: the last stick for −10, the last flat for −100. Use the `at.start` frame with that piece ringed (a `ringIds` of `a t{last}` / `a h{last}`), and don't jump to `at.moved`.
- **Layer:** 4/5.

**C1-10 · Minor: Check Q2's follow-up answer is on screen**
- **Evidence:** `MentalMathTenHundred.tsx:117–128`. "290 + 10 = 300" stays answered in the left column while "300 − 10 = ☐" (answer 290) is asked. The answer can be copied, and the trap it checks (200 or 390, "no tens, break a hundred") is skipped. This came from the mockup.
- **Fix:** Use "500 − 10 = ☐" (490) or "700 − 10" with the same picture logic (`shiftPic(500, -10, "flats")`). Keep the why entries (400, 499, 510, 590). Needs Mr. Lee's OK only if the mockup is held as fixed.
- **Layer:** 7.

### Unit 3: Adding Two-Digit Numbers

**C1-12 · Minor: one-digit sums are taught as "Start at 7. Count on 6."**
- **Evidence:**
  - Check Q1 step 2 (`AddingFourTwoDigitNumbers.tsx:90`).
  - Practice `onesStep` (`:413`).
  - Unit 4 Check Q1 step 3 (`AddSubtractWithin1000.tsx:159`) and `placeStep` (`:475`), for example "Start at 9. Count on 8."
  - Unit 5 Check Q2 and `critiqueProblem` (`ExplainingStrategies.tsx:109, 563`).
  - MG2 and this lab's own Unit 1 teach "make a ten" for these facts (7 + 6 = 7 + 3 + 3). The models rule asks for the efficient strategy.
- **Fix:** When the two ones add to more than 10, say "7 + 3 is 10. 3 more. ☐". Use count-on only when the smaller one is 1–3.
- **Layer:** 4/5.

### Unit 4: Adding and Subtracting Within 1000

**C1-01 · Major: "Does it make sense?" shows numbers over 999, and sometimes below 0**
- **Who it hurts:** Every student on the estimate type. A grade-2 student can't read "1296", and a "−83" is math they have never seen. A number over 999 also gives away "too big" without any estimating.
- **Evidence:**
  - `AddSubtractWithin1000.tsx:707` (Practice) and `AddSubtractWithin1000Test.tsx:123` (Test and Module Test) set `said = sum ± pick([200, 300])` with no range check.
  - 200,000 draws: **16.4%** of stories show a number over 999 (about half of all "too big" draws). 1.4% show a number under 100. **0.27% show a negative number.**
  - Brute-force examples: "Sam adds 578 + 418. Sam gets 1296." Practice: "X got −83. Does it make sense?" (2 of 1,000).
- **Fix:** Choose the verdict, then redraw the numbers until `said` is 100–999. Or for "big" use `+200/+300` only if ≤ 999, else redraw. For "small", use `−200/−300` only if ≥ 100. Keep the ⅓ split. Add this to the brute-force check.
- **Layer:** 6.

**C1-05 · Minor: "Are there enough ones to take away 0?"**
- **Evidence:** `logic.ts:263–274` `drawSub2` excludes `B.t === 0` but not `B.o === 0`. This gives 14% of sub2 draws, for example "64 − 20 · Are there enough ones to take away 0? · Take away the ones: 4 − 0". The Unit 4 Test's `sub2Question` / `enoughOnesQuestion` draw the same way.
- **Fix:** Add `B.o === 0` to the skip line in `drawSub2`.
- **Layer:** 6.

**C1-06 · Minor: Check Q2's wrong-answer line for 45 gives the wrong reason**
- **Evidence:** `AddSubtractWithin1000.tsx:111`. For 62 − 27, both keys come out as 45 (a − b + 10 = 45, and the "flip" |2 − 7| + 40 = 45), so the later line wins: "Do not flip them". But the student has just typed 12 − 7 = 5 correctly, so 45 means they forgot the broken ten. The twin's lines were fixed by hand (`:121`); the main question's were not.
- **Fix:** `q2steps[2].why = { 45: "You broke a ten. There is 1 less ten now.", 25: … }`, or drop the flip key when it equals a − b + 10.
- **Layer:** 4.

**C1-07 · Minor: Check Q3's first show-it plays the next step's answer**
- **Evidence:** `AddSubtractWithin1000.tsx:220`. The show-it for "403 = 4 hundreds, ☐ tens and 3 ones" plays `start → onesShort + 1`, the frame captioned "No tens to break. Break a hundred." That caption is step 2's answer ("What do you break first?" → a hundred). This is the same kind of slip as Place Value/Even-Odd "show-it past the step".
- **Fix:** For the place-frame step, show the start still with the dashed slot ringed and the text "No sticks. 0 tens." (no play), or `to: q3.at.start`.
- **Layer:** 4/5.

**C1-08 · Minor: estimate Practice rings the answer after one miss**
- **Evidence:** `AddSubtractWithin1000.tsx:734`. `helping && i === 0` turns on `ringA`, which outlines the near hundred (`Moves.tsx:599–600`) after one wrong try or a tapped hint. With only two hundreds on the line, the first-miss help is a copy. The Check does it right: after a miss it rings only the dot (`:279`).
- **Fix:** On the 1st miss or hint, ring the dot only (`ringA: done > 0 || help.showMe`). Light the hundred on the 2nd miss or Show me.
- **Layer:** 4.

### Unit 5: Why It Works

**C1-04 · Major: Test "What did she forget?" has a fixed answer and is never practiced**
- **Evidence:**
  - `ExplainingStrategiesTest.tsx:154–169` `whatWrongQuestion`: the claim is always the side-by-side kind, so the right answer is **"To make a new ten" 1000/1000**.
  - The distractors ("To add the tens / the ones") don't fit a 713-type answer, where both places are there.
  - No Practice step asks "what went wrong". `critiqueProblem` ends at Yes/No.
  - This repeats Even/Odd C2-03 (Major) and the Place Value C1-07 kind (Test kind not in Practice).
- **Fix:**
  - Mix the mistakes: side by side → "To make a new ten". Counted the new ten twice or forgot it (73) → "To count the new ten". A take-away flip (62 − 27 = 45) → "To break a ten".
  - Add the same pick as a 4th step to `critiqueProblem` when the answer is "No". Half its stories are already wrong.
- **Layer:** 3/7.

**C1-11 · Minor: three Explore gaps where Practice/Test go further**
- **Evidence:**
  - (a) Unit 2 Now you try stops at 999 (`MentalMathTenHundred.tsx:289, 316`). 900 + 100 = 1000 and 1000 − 100 are Practice (`edge`) and Test items, but never played in Explore.
  - (b) Unit 4 `aboutFrames` (`Moves.tsx:617–633`) only shows a "makes sense" answer. Two-thirds of Practice judges are "too big / too small".
  - (c) Unit 5 Explore and Now you try only show "10 ones make a new ten". Practice/Test also ask "10 tens make a new hundred" and "break a ten, same amount" (`tradeProblem` `:391`). 2.NBT.9 says "addition **and subtraction** strategies", and no Unit 5 item explains a take-away.
- **Fix:**
  - (a) Let the stepper reach 1000 (−100 / −10 still work; +10 / +100 disabled at 1000).
  - (b) Add a last frame: "Ben got 401. Is 401 close to 700? No. It is too small."
  - (c) Add a Unit 5 tab "Break a ten: the same amount" (`tradeFrames("tenToOnes", …)`). Then let critique draw a take-away flip about 1 time in 3 ("Ben says 62 − 27 = 45. Is he right?").
- **Layer:** 1/3.

### Polish

- **C1-13 · Polish:** Some answers equal a number already on screen by chance. Unit 3 Practice "Add the ones" equals one of the addends in 13–26% of three/four draws (for example "18 + 17 + 12 → ones 17"). This happens because `drawMany` starts every number at 1 ten, so most addends are teens. Unit 3 Test `onesSumQuestion` does it 11% of the time, and Unit 4 Test `sub2` (a = 2b) 2%. Low risk, but a guesser can type a visible number. Fix: redraw when the answer equals an addend. Spread the tens wider (start each number at `randInt(1, 3)` tens).
- **C1-14 · Polish:** Small clean-ups:
  - `tensAfterBreakQuestion` (`AddSubtractWithin1000Test.tsx:86`) is never used. Delete it.
  - The review folder has a stray `screenshots$1.png` (a shell-escape slip).
  - `vocabulary.md` says Practice uses "☐ new tens and 3 ones", but `newTensStep` asks "How many new tens can you make?" (`AddingFourTwoDigitNumbers.tsx:425`). Make one match the other; the Check frame form is the better one.
- **C1-15 · Polish:** Unit 4 Now you try: switching to "Take away" while the first number is 100–119 leaves it under the stepper's new minimum of 120 (`AddSubtractWithin1000.tsx:391, 404`). Clamp `a` to 120 on the switch.
- **C1-16 · Polish:** The Module Test takes 5 of its 25 questions from Unit 1 (`ModuleTest.tsx:235–239`, including the local copy of the freezing question). If Mr. Lee drops Unit 1, rebalance it to 20 questions (pass 19) or 25 from Units 2–5. Otherwise switch back to the import once the Unit 1 file is fixed.

---

## 4b. Unit 2–5 Check and Practice links (spot table)

| Unit | Check idea | Explore spot | Practice bucket | Test |
|---|---|---|---|---|
| 2 | which place changes / ±10 / ±100 | 463 ± (pair) | plus10, minus10, plus100, minus100 | ✓ |
| 2 | 10 tens → new hundred; no tens → break | 395 + 10, 402 − 10 | plus10Cross, minus10Cross | ✓ (hundredsNow word-only, C1-02) |
| 2 | claim | 463 + 100 | claim (typed first, 50/50) | ✓ (judge only) |
| 2 | 1000 edge | — (C1-11a) | edge | ✓ |
| 3 | tens / ones / total; 3 numbers; 20+ ones; find a ten | 38 + 25, 16 + 27 + 19, find a ten | all 6 | ✓ |
| 4 | add 3-digit; enough ones; break a ten; zero tens; close to / makes sense | 256 + 137, 352 − 127, 305 − 127, 275 + 148, about | all 7 | ✓ (estimate without a line, C1-02) |
| 5 | same amount; Mia's 713; swap; Sam's way | 13 ones, Mia 714, swap | trade, critique, order | ✓ except "what went wrong" (C1-04) |

Every Check step has a Look-here target that exists in Explore. Twins keep the same answer, as the rule asks. The Check's Yes/No answers across the lab are No, No, Yes (3-way), No, No, Yes, Yes, so they vary. Typed share is 80% (40 of 50).

## 5. Persona walkthrough highlights

1. **Procedure-follower, Unit 4 Practice → Test.** They learn "enough tens? → No" and "break first? → a hundred" from their buckets (C1-03), and read the hundred off the line for every estimate. On the Test, "305 − 127" and "312 + 489, about how much?" arrive with no picture and no "break" prompt. They have never had to decide either one alone (C1-02).
2. **First-timer, Unit 4 estimate.** "Sam gets 1296. Does it make sense?" (C1-01). They can't read the number. The voice reads "one thousand two hundred ninety-six", a number name not taught yet. They tap "too big" because it looks long, not because they estimated.
3. **Student with a gap (still counts on), Unit 3/4 ones.** "Start at 9. Count on 8" (C1-12) means 8 counts on fingers per place sum. The 4-number problems become slow and error-prone. The make-a-ten from MG2 that they partly know is never cued.

## 6. What's working well (keep it)

- One frame list drives Explore, the Check, Practice and the Test (`Moves.tsx`). The still picture, the show-it and Show me always match. Practice Show me stops at the step being asked everywhere I traced, except Check Q3's first show-it (C1-07).
- The place-sum written work grows under the picture one line at a time. There are no carry, borrow or regroup words anywhere (brute force: 0).
- "Is X right?" problems type the deciding number first (Unit 2 claim, Unit 5 critique). Unit 5 order changes one number half the time, so "same total" is a real decision.
- Zero tens is handled with the dashed slot, "No tens. Break a hundred.", and the place frame "403 = 4 hundreds, ☐ tens and 3 ones".
- The estimate is never shown before it is asked. "Close to" is never "round", and the numbers avoid 4x/5x half-way cases.
- Shell:
  - The Check gates Practice for everyone, and the stays-open latch is in place.
  - Watch first is keyed per student.
  - Try one like it debt is kept per unit in the lab, and switching unit, type or page doesn't skip it.
  - Honest stars come through `recordSolve`/`StarOutcome`.
- Yes/No in Practice claim, critique, order and enough-ones splits 46–55%. The estimate judge is about ⅓ each way.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; wait for Mr. Lee's OK)

1. "A story's claimed or wrong answer stays inside the lab's number range (e.g. 0–1000 for grade 2); the brute-force check flags any printed number outside it." (Source: MG5 Extending C1-01. Scope: all grades.)
2. "A decision step (enough? / what to break? / did it change?) must not have the same answer for every draw of a bucket; ask it across the buckets so each answer is right 25–60% of the time." (Source: MG5 Extending C1-03; extends Even/Odd proposed rule 6 to Practice. Scope: all grades.)
3. "When two wrong-answer keys in a `why` map come out equal for a question's numbers, keep the one that fits the student's earlier typed steps." (Source: MG5 Extending C1-06. Scope: all labs with `why` maps.)
4. "Sums of two one-digit numbers over 10 are hinted with make-a-ten, not 'count on N', once MG2 has taught make-a-ten." (Source: MG5 Extending C1-12. Scope: grades 1–3.)

Repeats of earlier proposals, not counted again: no-picture Test kinds need no-picture Practice (Even/Odd 2 = C1-02); each Test kind is in Practice (Place Value 2 = C1-04); show-it stops at the step (Even/Odd 3 / Place Value 7 = C1-07).

## 8. What I could not check

- **Not run in a browser.** I did not run the lab in the shell or in a harness this round, so pad placement at 5 sizes, overlaps, Look-here jumps and animation pacing are unverified.
  - From the builder's screenshots: at 768 px the Check pad sits below the picture with no overlap. In Practice at 1024 px the pad is right of its box.
  - The Practice picture box has a large empty band under the blocks (`u4-practice-zerotens-1024.png`; the stage is sized for the tallest frame). Unverified as a problem.
- **Real speech on an iPad:** how "1296", "−", "☐" and colored digit spans are read aloud.
- **Real students:** whether "Sam's way" (Check Q4 only) carries over.
- **Unit 1:** out of scope. It only touches this review through the Module Test (C1-16).
