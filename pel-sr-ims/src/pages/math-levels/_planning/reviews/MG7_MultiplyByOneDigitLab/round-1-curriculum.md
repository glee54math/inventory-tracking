# MG7 Multiplying Bigger Numbers: round 1 curriculum and design review

- **Lab:** MG7_MultiplyByOneDigitLab ("Multiplying Bigger Numbers")
- **Round:** 1 (full review)
- **Date:** 2026-12-11
- **Band assessed:** grades 2–3 (a first-time 3rd grader working alone on an iPad with read-aloud on). The lab reaches into 4.NBT.5.
- **Sources:** plan.md (approved 2026-12-11), mockup/answers.json (1A–12A plus Mr. Lee's notes), round-0-build.md, the code, the build screenshots.
- **Method:** I read the code and ran a brute-force script (scratchpad, 20,000 sittings per Test, plus 20,000 draws per Practice bucket) on `mbLogic.ts`. I did not open a browser harness. The device findings come from the builder's screenshots, which were taken at 820 px wide.

## 1. Verdict

**Ready after fixes.** The written-steps template, the help ladder and the Stage A / Stage B star split all follow Mr. Lee's rules. The biggest problem is the "Is it right?" questions in every unit:
- The claim is right only about 30–35% of the time, so always tapping No passes about 70% of them.
- When the claim is right, the follow-up asks for the number already printed in the claim.

The second biggest problem is on the iPad: during the written steps, a student has to scroll a long way between the line they are filling and the Check button and hint.

**Counts:** Blocker 0 · Major 10 · Minor 11 · Polish 3 · Ask user 3

## 2. Top 5 changes

1. **Fix the "Is it right?" questions (C1-01, C1-02).** Make right and wrong claims about 50/50. When the claim is right, the follow-up asks a step the claim did not state, such as the carry or the tens total, not the whole product.
2. **Put the Check button and the feedback next to the line being filled (C1-03).** On the iPad, the hint after a miss is about 900 px below the line and off screen.
3. **Stop the Check replays from showing the follow-up's answer (C1-04, C1-05).**
   - Unit 3 Q3 replays a place-mat frame labeled "3 tens", then asks "☐ tens".
   - Unit 4 Q4's show line says "Write 31" before asking for 315.
   - Unit 1 Q3's question already prints "30 and 8" before asking for the 8 (C1-06).
4. **Teach the "not about right" outcome in the Unit 5 Watch (C1-07),** and make "close" one consistent rule (C1-08).
5. **Practice before you test (C1-09, C1-10).**
   - Unit 2 Practice never draws a box with an empty 0-tens part, but the Unit 2 Test does.
   - The Compare reason "I never have to carry" is marked false for the box way, but for 47 × 6 it is true.

## 3. Scorecard

| Unit | Standards | Audience | Learning arc | Unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| 1 Tens and Ones | Strong | OK | OK | Strong | Strong | Strong | Weak (claim 35/65; claim copy) | Weak (Check far from line) |
| 2 Bigger Numbers | Strong | OK | Weak (0-tens box only on the Test; Compare optional) | Strong | Strong | Strong | Weak (Test claim 30/70) | Weak (9 lines, Check about 900 px below) |
| 3 Stack It | Strong | OK | OK | OK | Weak (Q3 replay shows the answer) | Weak (false Compare reason) | Strong (Stage A tops out at 3 stars) | OK |
| 4 In Your Head | Strong | OK | OK | OK | Weak (Q4 show line gives 31) | Strong | Weak (claim copy) | OK |
| 5 Stories | OK | OK | Weak (Watch shows only "yes, about right") | OK | OK | Weak (fuzzy "close") | Weak (about-right copy) | OK |

## 4. All findings

### All units / shared

**C1-01 · Major · Yes/No answers lean to No.**
- **Who it hurts:** the guesser, in every "Is it right?" Practice problem and Test question.
- **Evidence:**
  - Practice: `right = Math.random() < 0.35` in `units/BreakApartTwoDigit.tsx:260` and `units/InYourHead.tsx:183`.
  - Tests: `Math.random() < 0.7 ? wrong : right` in `BreakApartTwoDigitTest.tsx:345`, `BreakApartThreeDigitTest.tsx:173`, `StackItTest.tsx:200` and `InYourHeadTest.tsx:225`.
  - Script: the claim is right in 30% of Unit 1–4 Test questions and 37% of Module Test claim questions. Always tapping No is right about 70% of the time.
  - The checklist rule is 40–60%. This is builder decision 9.
- **Fix:** use 0.5 everywhere. Draw each Yes/No once per sitting (the Division round 5 rule).
- **Layer:** 7.

**C1-02 · Major · When the claim is right, the follow-up copies it.**
- **Who it hurts:** the procedure-follower. On a right claim they copy the printed number and earn a clean solve, or a Test point, without multiplying.
- **Evidence:**
  - Practice `mistakeProblem`, step 3 "So n × m = ☐": `BreakApartTwoDigit.tsx:277`.
  - Unit 4 step 2: `InYourHead.tsx:195`.
  - Unit 5 `aboutProblem` step 4: `StoriesAboutRight.tsx:457`. Here the claim equals n × m in 50% of draws.
  - Test `claimQ` follow-up "What is n × m?": `mbTest.tsx:112`.
  - Test `aboutRightQ`: `StoriesAboutRightTest.tsx:268`.
  - Checklist: "Follow-ups are not copies … never asks a number printed in part 1 (a claim's number)."
- **Fix:** when the claim is right, the follow-up asks something the claim does not print.
  - Units 1–3: the carry ("How many tens did you carry? ☐") or the tens total.
  - Unit 4: "What did you keep after the ones? ☐".
  - Unit 5: the estimate.
  - Or check only the Yes/No on right claims and ask n × m only after a No.
- **Layer:** 7.

**C1-03 · Major · On the iPad, the Check button and feedback sit far below the line being filled.**
- **Who it hurts:** every student, most of all the first-timer who misses and never sees the hint.
- **Evidence:**
  - In `screenshots/u2_prac0.png` (820 px wide) the active line, "Break apart", is at y ≈ 980. The step card with Check, Show hint and the feedback is at y ≈ 1877, below all 9 lines.
  - In Checks the gap is smaller but still about 450 px (`u1_cfu_q1_miss1.png`: the line is at y ≈ 1745, Check at y ≈ 2208).
  - With the iPad keyboard up, the hint and the red-box feedback are off screen.
  - The causes are `LinesBoard`, which draws every line before the engine's step card (`StepProblem.tsx`, board mode), and the tools under the board in `BoardCheck`.
  - The MG7 Division check asks for the first step's Check to be visible without scrolling.
- **Fix:** put the Check button and the feedback or hint right under the line marked `now` (a slot in `LinesBoard`), or keep the step card sticky at the bottom of the screen. Measure at 820×1180, 1180×820 and 1133×744 with the keyboard open.
- **Layer:** 8.

**C1-11 · Minor · Test questions repeat a fact; a Test answer is sometimes printed in another question.**
- **Evidence:**
  - `distinctQ` (`mbKit.tsx:368`) compares the question's words, not its numbers.
  - Script, share of sittings with a repeated n × m: Unit 1 2.8%, Unit 2 0.7%, Unit 3 0.1%, Unit 4 0.5%, Unit 5 2.8%, Module Test 2.3%.
  - Share of sittings where one question's answer is printed in another question: Unit 1 5.0%, Unit 5 6.0%, Module Test 3.3%.
- **Fix:** redraw by the sorted {n, m, n × m}. Also redraw when an answer appears in another question's text (claims, stories).
- **Layer:** 7.

**C1-12 · Minor · Some typed answers are the same in most draws.**
- **Evidence (script, top answer above 40%):**
  - The ones carry is 1 in 61% of Unit 1 `carry` draws.
  - The tens carry is 1 in 58% of Unit 2 `twoCarries` draws.
  - The multiplier is 2 in 60–62% of `noCarry` and `noCarry3` draws.
  - Unit 1 `noCarry` has only 25 different problems.
- The 0 carries in the no-carry buckets are by design, so they are not counted here.
- **Fix:** weight draws by carry value. In `noCarry`, allow multipliers 2–4 evenly (for example 21 × 4, 12 × 3, 31 × 3).
- **Layer:** 7.

**C1-13 · Minor · Box widths hint at the answer's size.**
- **Evidence:** `box()` in `mbKit.tsx:29` sets 4-digit width only when the answer is 100 or more. Otherwise the shared default (the answer's digit count, at least 2) applies. This is also true in Tests.
- **Fix:** give every box in a line kind the same width (for example 3 for products, 4 for Combine).
- **Polish-level, but cheap to fix.**
- **Layer:** 7.

**C1-14 · Minor · The fading streak is shared by all buckets in a unit.**
- **Evidence:** `mbLogic.ts:240`.
- **Effect:** 3 clean no-carry problems switch the `over100` / `over1000` lines to joined lines before the student has done those buckets with full lines.
- **Fix:** keep the streak per bucket, or count only problems that have a carry.
- **Layer:** 4.

**C1-15 · Minor · The written-steps Practice title never changes.**
- **Evidence:** every lines problem is titled "Written steps" (`BreakApartTwoDigit.tsx:245`), which is fine. But Mixed mode shows "The box" / "Is it right?" titles, which say which kind is coming. That is acceptable because none of these titles answers a step.
- **No change needed. Listed only so it isn't re-flagged.**

### Unit 1: Break Apart Tens and Ones

**C1-06 · Major · Check Q3 prints its own answer.**
- **Evidence:** the prompt is "38 × 5 with the box. Break 38 apart: 30 and 8. 38 × 5 = 30 × 5 + ☐ × 5" and the answer is 8 (`BreakApartTwoDigit.tsx:98`). The plan's wording did not include "30 and 8".
- **Fix:** drop "Break 38 apart: 30 and 8." and keep "38 × 5 = 30 × 5 + ☐ × 5".
- **Layer:** 7 (no answer before its step).

**C1-16 · Minor · Q4 (Ali) follow-up prints almost everything.**
- **Evidence:** "6 ones × 4 = 24 ones = 2 tens + 4 ones. Then 2 tens × 4 = 8 tens. 8 tens + 2 tens = ☐ tens" (`:148`). This is plan-approved, but the student only adds 8 + 2.
- **Fix (optional):** print "6 ones × 4 = 24 ones = 2 tens + 4 ones" and ask "2 tens × 4 + 2 tens = ☐ tens".
- **Layer:** 3.

### Unit 2: Break Apart Bigger Numbers

**C1-09 · Major · The box with an empty 0-tens part is tested but never practiced.**
- **Evidence:** the Test's `boxZeroQ` draws `zeroTens` (`BreakApartThreeDigitTest.tsx:170`). Practice `box` draws require `t !== 0` (`mbLogic.ts:141`). The Watch shows 305 × 4, but no Check or Practice problem asks for it.
- **Fix:** let the Practice `box` bucket draw a 0-tens number about 30% of the time.
- **Layer:** 3.

**C1-17 · Minor · Check Q3 (407 × 6) has no written-steps example of a 0 digit.**
- **Evidence:** Look here for the tens lines goes to the 345 × 6 place mat (`BreakApartThreeDigit.tsx:38`). The 0-tens Watch (305 × 4) is a box. `LOOK.zero` is never used by a Check step.
- **Fix:** point Q3's tens lines at `LOOK.zero`, or add a 0-tens step to the place-mat Watch. Either way, also say "0 tens × 6 = 0 tens".
- **Layer:** 3.

**C1-18 · Minor · The Unit 2 Test has an "Is it right?" question, but Unit 2 Practice has no mistake type.**
- **Evidence:** `forgotCarry3Q`. Students only practiced claims on 2-digit numbers in Unit 1. The same is true in Unit 3 (`zeroClaimQ`), which only Check Q3 covers.
- **Fix:** add a `mistake` bucket to Units 2 and 3, or replace those Test slots with written questions.
- **Layer:** 3.

### Unit 3: Stack It

**C1-04 · Major · Check Q3's right-tap replay shows the follow-up's answer.**
- **Evidence:** `showPicture` is the place-mat frame `z.at.add[1]` (`StackIt.tsx:252`). A right tap replays it, and its tens label reads "3 tens". The next box is "0 tens × 5 + the 3 we carried = ☐ tens" (answer 3). After a wrong tap, the show line also says "0 + 3 = 3 tens" (`:256`).
- **Fix:**
  - Use `z.at.rewrite[0]` (the carry chip "+3" under the ones, tens still empty) as the show picture.
  - End the show line at "The 3 we carried was left out."
- **Layer:** 5.

**C1-10 · Major · A Compare-ways reason is marked false when it is true.**
- **Evidence:** "I never have to carry." is marked `ok: false` for the break-apart / box way (`StackIt.tsx:331`). For 47 × 6 the box way is 240 + 42 = 282, with no carry anywhere, so a thinking student is told "That is not true for break apart." The plan only gave this reason as an "e.g.".
- **Fix:** make the box's false reason one that is clearly false ("I only multiply the ones.") and keep "I never have to carry" as the stack's false reason.
- **Layer:** 6.

**C1-19 · Minor · Stage B never practices a 0 in the middle, but the Test does.**
- **Evidence:** Test `stackZeroQ` is answer-row only (`StackItTest.tsx:196`). Stage B `bThreeDigit` requires the tens digit not to be 0 (`mbLogic.ts:155`).
- **Fix:** let `bThreeDigit` draw a 0-middle number about 25% of the time.
- **Layer:** 3.

**C1-20 · Minor · The step name and the hint disagree.**
- **Evidence:** the name is "Tens: write the tens digit. Carry the hundreds." The hint is "Write the ones digit of that number here." (`checks.tsx:171-174`). A procedure-follower can't tell which digit to write.
- **Fix:** name it "Tens: write one digit. Carry the rest to the hundreds." (the same as Unit 4's name).
- **Layer:** 4.

### Unit 4: In Your Head

**C1-05 · Major · Check Q4's show line gives the follow-up answer.**
- **Evidence:** a wrong "Yes" tap shows "5 × 3 = 15: write 5, keep 1. 5 × 6 = 30, + 1 = 31. Write 31." (`InYourHead.tsx:106`). The next box asks 63 × 5 = ☐ (315).
- **Fix:** end the show line at "write 5, keep 1. Sam did not keep the 1." Leave the tens for the follow-up's own Show me.
- **Layer:** 5.

### Unit 5: Stories and Is It About Right?

**C1-07 · Major · The Watch shows only the "about right" outcome.**
- **Evidence:** `roundFrames(36, 7, 252)` ends "252 is close to 280. It is about right." (`StoriesAboutRight.tsx:277`, `mbScenes.tsx:579`). The Check's Q2 is a No (Ben's 168), and Practice is 50% No. The Key Idea ("Your answer should be close.") names only one outcome.
- **Fix:**
  - Add a second Watch example with a claim that is far off (for example "Max got 2142 for 36 × 7"). Both examples must use Watch-only numbers.
  - Add to the Key Idea: "Far from it? Check your work again."
- **Layer:** 3.

**C1-08 · Major · "Close" is not one rule.**
- **Evidence (script):**
  - A right claim can be 49% from the estimate and is called "about right" (149 × 6 = 894 against an estimate of 600).
  - A wrong claim can be only 40% away and is called "not about right" (359 for 153 × 3 against an estimate of 600).
  - 3-digit numbers round to the nearest hundred with multipliers up to 6 (`mbLogic.ts:173`, `:199`).
  - 92% of wrong claims have more digits than the true answer, so counting digits decides the No without rounding.
- **Fix:**
  - Round 3-digit story numbers to the nearest ten, or keep 3-digit numbers whose rounding error is small.
  - Accept a right claim only if it is within 25% of the estimate, and a wrong claim only if it is more than 50% away.
  - Include some wrong claims with the same number of digits (for example 2 tens too many).
- **Layer:** 6.

**C1-21 · Minor · Check Q2 repeats Q1's fact.**
- **Evidence:** Q1 is 48 × 6 = 288 and Q2 ends with 48 × 6 = ☐ (`StoriesAboutRight.tsx:294`, `:345`). This is plan-approved, but the student copies the answer they just gave.
- **Fix:** Ben's problem could be 47 × 6 (claim 162, estimate 300). That changes the approved Check numbers, so **Needs the user's decision**.
- **Layer:** 7.

**C1-22 · Polish · The unit claims 3.OA.8, but all stories are one step.**
- **Evidence:** `standard: "3.OA.8, 3.NBT.1, 4.NBT.5"`. Only the estimation part of 3.OA.8 is covered.
- **Fix:** leave the standard as it is, but say "estimation" in the plan. Two-step stories are out of scope.

**C1-23 · Polish · Rows stories get a groups hint.**
- **Evidence:** the hint says "m groups of n" (`StoriesAboutRight.tsx:415`).
- **Fix:** use "m rows of n" when the story is about rows.

**C1-24 · Polish · The "carry" note in Tests.**
- **Evidence:** the violet "The ten is the carry." / "The tens are the carry." note is on every Unit 1–2 Test (builder decision 10). The singular wording tells the student the carry is 1. Mr. Lee accepted singular words next to blanks, so this is listed only for awareness.

### Ask user (builder decisions)

**A1 (decision 4) · Compare ways is optional.**
- Mr. Lee's note says "both methods are mandatory." The builder put Compare behind an optional Explore button that nothing requires (`BreakApartThreeDigit.tsx:132-139`, `StackIt.tsx:359-366`), so most students will never open it.
- **Options:**
  - (a) Make it the last Check question.
  - (b) Make it a required Practice type (one star bucket).
  - (c) Keep it optional.
- **Recommend (a).**

**A2 (decision 1) · Joined lines: 7 lines, not 6.**
- The approved text says "9 lines to 6". Joining each Multiply with its Add-the-carry line gives 9 − 2 = 7. Only dropping the Rewrite lines too would give 6.
- The builder's 7 lines keep the carry visible. **Recommend: keep 7** and correct the plan wording.

**A3 (decision 9) · Claim share.**
- Covered by C1-01. Confirm Mr. Lee wants 50% right claims, as the checklist says.

### Builder decisions judged

| # | Decision | Judgment |
|---|---|---|
| 1 | 7 joined lines | OK. The plan arithmetic was off (Ask user A2). |
| 2 | The next problem (not the current one) goes back to full lines | OK |
| 3 | Mat and box of 345 × 6 paired; 305 × 4 on its own tab | OK. Better than the plan: same number, two ways. |
| 4 | Compare is optional | Ask user (A1). It conflicts with "mandatory". |
| 5 | A carry box over every place; type 0 | OK. Consistent with "Rewrite shows 0". |
| 6 | Unit 4 facts written m × d | OK. Matches the plan's Unit 4 Watch text. |
| 7 | Unit 5 Watch: 7 bags of 36, is 252 about right | Numbers OK, but only a Yes outcome (C1-07). |
| 8 | Box parts not to scale | OK. This is the standard open area model. |
| 9 | 35% right claims | Fix (C1-01). |
| 10 | Violet carry note on Tests | OK (Polish C1-24). |

## 5. Persona walkthrough highlights

- **The guesser, Unit 1 Test:** taps No on every "Is it right?" question and is right about 70% of the time. When a claim is right, they type the claim's number into "What is n × m?" and get it right.
- **The first-timer, Unit 2 Practice on the iPad:**
  - Fills "103 = ☐ hundred + ☐ tens + ☐ ones" at the top of the screen.
  - The Check button is a long scroll down, and the keyboard covers it.
  - After a wrong Check, the red boxes show but the hint is off screen.
  - Using Enter on the iPad keyboard checks the answer, but the student still never sees why it was wrong.
- **The student with a gap, Unit 5:** never sees a "not about right" example in Watch. In Practice they learn "more digits means No" instead of rounding, because 92% of wrong claims have extra digits.

## 6. What's working well

- **The written-steps template is what Mr. Lee asked for:** every line is on screen from the start, every number is typed, Check grades only the current line, wrong boxes turn red, the hint and Look here come on the 1st miss and Show me on the 2nd (`StepLines.tsx`). The grammar agrees with the number everywhere, as he decided.
- **The Watch follows the written steps one-to-one, ones first.** The blocks turn 10 ones into a violet carried ten, and the place mat moves the carry over as a "+3" chip. Look here goes to the right step for every line kind.
- **Stage A / Stage B works out exactly:** 4 + 3 required buckets means Stage A alone gives ceil(5 × 8 / 14) = 3 stars, and stars 4–5 need Stage B. Stage B is locked until every Stage A type is solved cleanly twice. A Stage B miss brings the carries back and costs that problem's star.
- **Watch numbers never repeat Check numbers,** and both are kept out of Practice (`RESERVED`). Stories never print the computation.
- **The help ladder, skip-then-miss, "Try one like it" with different numbers (`makeUnlike`), honest stars and the Key Idea hidden on Tests** all come from the shared engine and shell, and they are wired in.
- **The math is right:** the builder's script and my own checks found every line's equation true for all draws.

## 7. Rule gaps

- **"Claim questions (all grades):** a right claim is never followed by a step whose answer is the claim's own number; ask the carry, the tens total or the estimate instead." (C1-02; this was seen in 5 slots in this lab.)
- **"Written steps (grades 3–5):** the Check button and the feedback sit right under the line being filled (or stay pinned on screen); measure with the iPad keyboard open." (C1-03)
- **"About right (grades 3–5):** use one closeness rule for both answers, and keep right and wrong claims apart (right within 25% of the estimate, wrong more than 50% away); some wrong claims have the same number of digits as the answer." (C1-08)

## 8. What I could not check

- I did not run the lab in a browser. Replays, the one-side-at-a-time Watch and the timing come from reading the code.
- I did not hear real iPad speech or test the real iPad keyboard. The scrolling finding comes from the builder's 820-px-wide full-page screenshots.
- I did not test with real students.
