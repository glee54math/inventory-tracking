# MG5 Extending Addition & Subtraction: curriculum review, round 3 (last round)

- **Lab:** MG5 Extending Addition & Subtraction, "Adding and Subtracting to 1000" (`MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx`, `MG5/ExtendingAdditionAndSubtractionLab/`)
- **Round:** 3 (re-review of the round-2 fixes) · **Date:** 2026-12-03 · **Reviewer:** math-lab-curriculum-design-checker
- **Band assessed:** 2nd–3rd (Grade-2 plan, read-aloud, iPad). The students are 2nd graders meeting this for the first time and older students who are behind, working alone.
- **Inputs:** `look-2026-12-03.md` (Mr. Lee's decisions), `round-2-curriculum.md`, `round-2-merged.md`, `round-2-fixes.md` (with the fixer's 10 decisions), the `r2-*.png` screenshots, the shell, Units 2–5, their Tests, the Module Test, `logic.ts`, `diagrams/Moves.tsx`.
- **Out of scope (waiting on Mr. Lee, not re-reported):** Unit 1 and the Module Test's 5 Unit 1 questions; *subtract* in the titles; no take-away "why" in Unit 5; the shared step meter option (C2-01 shared) and the empty dashed box (C2-10).
- **Shared code:** no shared file changed after the round-1 fix pass (the newest shared edit is 11:42; the round-2 lab edits are 14:29–14:44). I did not check other labs.
- **Method:** I read every changed file. Brute force (esbuild bundle + `renderToStaticMarkup`, scripts in the session scratchpad `c3ext/`):
  - 1,000 draws of every Practice bucket (21). For each: every prompt, hint, Show me and explain; every `diagnose` line for typed values 0–1000; the picture at each help rung.
  - 1,000 sittings of each unit Test (Units 2–5) and of the Module Test.
  - 2,000–6,000 draws for step counts, decision splits, the sub3 decision pairs, the trade wrap-up and the critique 4th step.
  - 100,000 draws of `drawJudge`.
  - `makeUnlike` retries: 500 per bucket.
- I did not run the lab in a browser this round (it needs a login). I used the fixer's screenshots.

---

## 0. Status of last round's fixes

| ID | Status | Evidence / note |
|---|---|---|
| E2-01 + C2-05 "What went wrong?" | **Fixed** | `logic.ts:62` `wentWrongChoices`, used in Practice (`ExplainingStrategies.tsx:682`) and the Test (`ExplainingStrategiesTest.tsx:169`). Each choice can be checked against the numbers. "She did not add the tens." is false in every draw. Right answer: Practice "10 too small" 49% / "wrote 13 for the ones" 51%; Test 50 / 50. |
| C2-01 step meter | **Fixed, but caused a new problem** | Every bucket now has one step count in all 2,000 draws (sub2 4, sub3 6, sub3BreakHundred 4, sub3ZeroTens 5, critique 4). Later steps stay hidden until reached (`StepProblem.tsx:572`), so their kind (tap or typed) gives nothing away. The new problem comes from the sub3 mix (fixer decision 4) and the no-break re-count steps. Together they make sub3's two decisions predict each other, and a no-break sub3 problem has 2 copy steps (**C3-02**). |
| E2-02 "Do you need to break something first?" | **Fixed** | Check Q3 (`AddSubtractWithin1000.tsx:268`) and Practice (`:630–646`). Yes, a ten / Yes, a hundred / No. The Show me for No stops on its own step. |
| C2-02 judge vs "close to" | **Fixed** | `logic.ts:374–375`. 100,000 draws: 0 claims with 4 or 5 tens, 0 Yes claims whose nearer hundred is not the estimate, 0 big/small claims on the wrong side. Practice, U4 Test and Module q20 are a third each. |
| C2-03 picture stays once shown | **Fixed** | `wordFirst` latch (`Moves.tsx:911–918`) and `linesShown` (`AddSubtractWithin1000.tsx:887, 925`). Brute force: words-first draws still show no picture before help (every bucket, about 50% of draws), and show it after a miss. |
| C2-04 "break a hundred" credit | **Fixed** | `AddSubtractWithin1000.tsx:849`. Of 2,000 sub3BreakHundred draws, 945 credit the bucket and 1,055 (the no-break half) credit `sub3`. |
| C2-06 trade judge honest both ways | **Fixed, but caused a new problem** | "Did the amount change?" is Yes 49 / No 51, and "same as" is Yes 50 / No 50. A student who goes by the wording alone is now right only half the time. New: when the right answer is "Yes, it changed", the wrap-up and the last picture still say "Still 71. The same amount." (**C3-01**). |
| C2-07 U3 Test choice position | **Fixed** | `AddingFourTwoDigitNumbersTest.tsx:119–137`. Right answer smallest 33% / middle 35% / biggest 32% (2,000 draws). 0 duplicate choices. |
| C2-08 + 10 / 900 + 100 picture ladder | **Fixed** | `MentalMathTenHundred.tsx:416–417, 520`. Screenshot `r2-u2-plus10cross-help-ladder.png`: the hint and 1st miss show 10 tens with the new ten ringed. The 2nd miss shows the new hundred. |
| C2-09 Try one like it never the same | **Fixed** | The shell uses `makeUnlike` / `problemKey`, as MG2 does (`MG5_…Lab.tsx:201, 205, 226`). 500 retries per bucket: 0 repeats. Without it, the edge bucket would repeat 8.5% of the time, so the shared guard matters there. |
| E2-03 `nowThere` | Fixed (landed) | `logic.ts:32`; used at `AddSubtractWithin1000.tsx:69, 72, 751` and `MentalMathTenHundred.tsx:446`. |
| E2-04 U4 Test hint | Fixed (landed) | `AddSubtractWithin1000Test.tsx:38`. |
| E2-05 "Too big?" setup | Fixed (landed) | `AddSubtractWithin1000.tsx:42, 411`; `Moves.tsx:647–660`. |
| E2-06 "Find a ten first" caption | Fixed (landed) | `AddingFourTwoDigitNumbers.tsx:306`. |
| E2-07 U5 Test hint | Fixed (landed) | `ExplainingStrategiesTest.tsx:179`. |
| E2-08 make-a-ten hint | Fixed (landed) | `logic.ts:43`. |
| E2-09 … E2-14 | Fixed (landed) | Spot-checked where the fixer lists them. The English checker judges the words. |
| C2-11 "No ones." captions | Fixed | `Moves.tsx:404, 429`. |
| C2-12 "too small" in Explore | Fixed | The "Too big? Too small?" tab (`AddSubtractWithin1000.tsx:406–413`) shows Sam's 287 after Ben's 887, then the real 587. |
| C2-10 | Skip (as agreed) | Not re-reported. |

**Tally:** 24 Fix rows. **22 Fixed, 2 Fixed but caused a new problem** (C2-06 → C3-01; C2-01 with decision 4 → C3-02), **0 Not fixed.**

**Clean in the brute force:**
- 0 numbers outside 0–1000.
- 0 forbidden words (carry / borrow / regroup / column / round / flip / side by side / digit).
- 0 "1 ones / 1 tens".
- 0 `diagnose` lines that fire on the right answer.
- 0 duplicate choices.
- 0 render errors at any help rung.
- 0 repeated prompts in 1,000 sittings of every Test and the Module Test.

### The fixer's 10 decisions

1. **Re-count steps in every take-away ("How many ones are there now?" even when nothing broke):** I agree, as a stopgap. When nothing breaks, the step makes the student use the "No" they just gave. The `diagnose` catches the "always add 10" mistake ("There are enough ones. No need to break a ten."). That is the misconception this unit most needs to catch.
   - The cost: in a no-break draw the answer is a digit already printed in the problem. It is 1 copy step in half of the sub2 and sub3BreakHundred problems, and **2 copy steps** in every no-break sub3 problem (44% of sub3).
   - If Mr. Lee approves the shared meter (count only finished steps), drop the no-break re-counts and ask them only after a break. Until then, keep them. The trimming that matters now is in C3-02.
2. **Typed 4th step for a right claim in Unit 5:** I agree. It is better than asking "What went wrong?" when nothing did. It is close to a copy, though (C3-03, Polish).
3. **Zero-tens "You broke a hundred. How many tens are there now?":** I agree. It matches Check Q3, and Show me on the step before now stops before the 10 tens.
4. **sub3 mix 1 : 3 : 3:** I disagree. It made each decision closer to 50/50 on its own, but it made the two decisions predict each other. It also made the Explore example's case (352 − 127, break a ten only) the rarest sub3 problem. See **C3-02**.
5. **"Break a hundred" credit:** I agree.
6. **Wrong trades and the title "Same amount?":** I agree with the trades (counted twice / a ten broken into 1 one) and the title. The wrap-up was not updated for the new "it changed" answer: **C3-01**.
7. **One neutral Unit 5 Test hint:** I agree. Tests give little help.
8. **`wentWrongChoices` in `logic.ts`:** I agree. Tests can't import unit files.
9. **Only Practice draws 1000 − 10:** I agree. Explore never shows 1000 − 10, but the hint and Show me teach it with the same "No tens. Break a hundred" idea as 402 − 10 in the Key Idea.
10. **11–19 ones in trade draws:** I agree.

---

## 1. Verdict

**Ready for students after one small fix (C3-01).** Every round-2 fix landed, and the numbers are clean in every generator, Test and the Module Test. One Major is left, and the round-2 fix caused it. In 1 trade problem in 4, the student correctly says Leo's trade **changed** the amount. The last picture and the spoken wrap-up then say "Still 71. The same amount." Both are about the right trade, but nothing on screen says so, so the student hears their right answer contradicted. The fix is lab-local and small.

## 2. Top changes (ranked)

1. **C3-01:** when the right answer to "Did the amount change?" is Yes, the wrap-up and the Show me / final picture say whose trade was wrong and what the right trade keeps.
2. **C3-02:** change the sub3 mix so its two decisions don't predict each other. The break-a-ten-only case (the Explore example) should come up more often.
3. **C3-03 / C3-04 (Polish):** optional.

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Learning arc | 4 Getting unstuck | 5 Pictures | 6 Math accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 2 Add/Subtract 10 or 100 | Strong | Strong | Strong | Strong (C2-08 ladder) | Strong | Strong | Strong (`makeUnlike`) | Not run |
| 3 Adding Two-Digit Numbers | Strong | Strong | Strong | Strong | Strong | Strong | Strong (C2-07) | Not run |
| 4 Within 1000 | Strong | Strong | Strong | Strong | Strong | Strong (judge fixed) | OK: the sub3 decisions predict each other (C3-02) | Not run |
| 5 Why It Works | OK (take-away "why" waiting) | Strong | **Weak:** the wrap-up contradicts a right "changed" (C3-01) | Strong | OK (C3-01 picture caption) | Strong | Strong (meter, judge splits) | Not run |
| Shell / Module Test | — | Strong | Strong | Strong (retry) | — | Strong | Strong | Not run |

---

## 4. All findings

### Unit 5: Why It Works

**C3-01 · Major · "Did the amount change?" → Yes, then the wrap-up says "Still 71. The same amount." (caused by the C2-06 fix)**
- **Who it hurts:** the first-timer and the student with a gap, in Unit 5 Practice, "Same amount?" problems (Mixed or "Why it works").
- **What happens.** Story "6 tens, 11 ones." The student types 71 and "7 tens". Then: "Leo makes a new ten. He gets 8 tens and 1 one. Did the amount change?"
  - The student taps **Yes**, which is right.
  - Explain: "Yes. It is 81 now, not 71."
  - The final picture's caption: "7 tens, 1 one. Still 71. The same amount."
  - The wrap-up, read aloud: "Still 71. The same amount."
  - The student said "it changed" and was told it was right. Then the picture and the voice say "the same amount" with no name, so the student can't tell they are about the *right* trade, not Leo's.
- **The Show me on this step** has the same mismatch. The voice says "8 tens and 1 one is 81, not 71. The amount changed." The picture plays the honest trade (`plan[2]` `at.moved → at.end`, `ExplainingStrategies.tsx:503, 510`) and ends on the caption "Still 71. The same amount." (`Moves.tsx:734, 749`).
- **Evidence:**
  - `wrapUp: pv(\`Still ${n}. The same amount.\`)` is the same for every draw (`ExplainingStrategies.tsx:524`).
  - Brute force (2,000 trade draws): the contradiction happens in 499 (25%: the "changed" form × a wrong trade). Examples: "Ben breaks a ten. He gets 8 tens and 7 ones." → Yes → wrap-up "Still 96. The same amount."; "Ben makes a new hundred. He gets 7 hundreds, 2 tens and 1 one." → Yes → "Still 621. The same amount."
- **Fix (lab-local):**
  - When `form === "changed" && yesAns`, change the wrap-up to name both trades, e.g. "Leo gets 81. That is not right. 10 ones make 1 new ten: 7 tens and 1 one. Still 71." The English checker sets the final words.
  - Change the step's Show me so the picture matches the words. Either keep the before picture (`StillFrame k={at.moved}`) with the claim spoken, or let the honest trade play and say first "The right way:".
  - Keep the "Still 71. The same amount." caption for the No answers and the "same as" form, where it is true and expected.
- **Layer:** 3/6.

**C3-03 · Polish · The right-claim 4th step is close to a copy**
- **Evidence:** "Mia made a new ten. 14 ones = 1 ten and ☐ ones." The answer (4) appears in the prompt's "14". It is also the ones digit of the total the student typed one step before, which is on screen in "Mia gets 84" (2,000 draws: 100% of right claims; `ExplainingStrategies.tsx:669–680`). It does say the unit's key idea out loud, so it is worth keeping.
- **Fix (optional):** none needed. If Mr. Lee approves the shared meter, this step can go (fixer's note).
- **Layer:** 7.

**C3-04 · Polish · The Unit 5 Test has no "Did the amount change?" item**
- **Evidence:** Practice now has two judge forms. The Test's `sameAmountQuestion` (`ExplainingStrategiesTest.tsx:72–85`) and Module q22 use only "Is … the same as N?". The fixer noted this.
- **Fix (optional):** half the time, let `sameAmountQuestion` draw the "someone's trade" form (honest or counted twice), Yes half the time. Not required: the Test still checks the same-amount idea.
- **Layer:** 3.

### Unit 4: Adding and Subtracting Within 1000

**C3-02 · Minor · The sub3 mix (1 : 3 : 3) makes the two decisions predict each other, and the Explore example's case is rare (fixer decision 4)**
- **Who it hurts:** the procedure-follower in Unit 4 Practice, "Take away" sub3, the 6-step problems.
- **Evidence (6,000 sub3 draws, `c3ext/r3.cjs`):**

| "Break something first?" → "Are there enough tens?" | Draws |
|---|---|
| No → Yes | 2,549 (100% of the No answers) |
| Yes, a ten → No | 2,566 (74% of the "a ten" answers) |
| Yes, a ten → Yes | 885 (15% of all sub3) |

  - A student who learns "give the second decision the same answer as the first" (no break → enough tens; broke a ten → not enough tens) is right **85%** of the time on the second decision without counting the sticks. In round 1's 1 : 2 : 2 mix it was 80%; 1 : 3 : 3 made it worse.
  - The pattern is also false math: whether the tens are short has nothing to do with whether the ones were.
  - "Break a ten, then enough tens" (352 − 127, the Watch tab's own example and the textbook 3-digit case) is now 1 sub3 draw in 7.
  - Each no-break draw (44%) also has two copy re-counts (decision 1).
- **Fix:**
  - **Simple:** go back to an even mix, `["breakTen", "noBreak", "both"]` (1 : 1 : 1). Each decision is 67 / 33, the pattern is right 67% of the time (no better than always choosing the more common answer), and the Explore case is a third of draws.
  - **Better (needs a judgment call):** add the "ones fine, tens short" kind (`breakHundred`) to sub3 at 1 : 1 : 1 : 1. Then each decision is 50 / 50 and the two are independent. Today's prompt names the ones ("Take away 4 ones. Do you need to break something first?"), so the right answer is "No", and the explain "No. There are enough ones." fits. Round 1 left this kind out because "Yes, a hundred" could be read as thinking ahead. That risk is lower with today's wording but not zero.
  - Either way, keep the C2-01 equal step count (it doesn't depend on the mix).
- **Layer:** 7.

### Units 2, 3, shell, Module Test

No new findings. The flags the brute force raised were checked by hand and are by design or false alarms:
- **U2 "How many hundreds now?" answer seen in the picture:** it is the colored digits of the problem's own number (891: the 9 is the tens).
- **U3 / U4 place prompts printing a later answer:** these are the student's own earlier sums.
- **Show me on a decision step printing the next count** ("8 ones. That is enough."): this is help after a wrong try. The self-learning rule allows it.
- **The estimate number lines showing the dot's value:** by design. The question is which hundred the number is close to.
- **"A claim smaller than one of the numbers is always too small":** true math, a good check, not a leak.

---

## 5. Persona walkthrough highlights

1. **First-timer, Unit 5 "Same amount?"** "Ben breaks a ten. He gets 8 tens and 7 ones. Did the amount change?" They count 87, see it isn't 96, and tap Yes. They are right. Then the screen and the voice say "Still 96. The same amount." They are left unsure whether a ten broken into ones changes the amount, which is the idea the problem was meant to secure (C3-01).
2. **Procedure-follower, Unit 4 Mixed "Take away" (614 − 339).** The meter no longer helps: 6 bars every time. After a few problems they notice that "no break for the ones" always comes with "enough tens", and they answer the second question without counting the sticks. They are right 85% of the time (C3-02).
3. **Student with a gap, Unit 4 words-first (562 − 238).** They miss "How many ones are there now?", and the blocks come in and stay for the rest of the problem (C2-03 fixed). The tens re-count is then a real count off the picture.

## 6. What's working well (keep it)

- The C2-01 fix has no leak left: the step count is the same in every draw, and later steps stay hidden.
- `drawJudge` now follows the lab's own "close to" rule exactly (0 failures in 100,000 draws), and the "Too big? Too small?" Watch tab shows both kinds of No.
- "What went wrong?" choices can be checked against the numbers, with no near-twin wording.
- The weak/strong picture ladder on + 10 across a hundred: a hint shows the step before the move, and the 2nd miss shows the move.
- "Try one like it" uses the shared `makeUnlike`. The edge bucket was the one that needed it.
- The trade judge's wording no longer gives the answer away (each form is 50/50).

## 7. Rule gaps (proposed for `math-lab-builder.md`; wait for Mr. Lee's OK)

1. "When a judge question can be answered either way, the wrap-up and the final picture must agree with every right answer. Write them per answer, and name whose work each line is about." (Source: MG5 Extending C3-01. Scope: all grades.)
2. "When one Practice problem has two decision steps, brute-force them together. Neither decision may predict the other better than always choosing the more common answer, and the Explore example's case must be a fair share of draws." (Source: MG5 Extending C3-02. Scope: all grades.)

## 8. What I could not check

- **Not run in a browser** (login needed). I relied on the fixer's `r2-*.png` screenshots for pad placement, how the picture latch looks, and the new Watch frames.
- **Real speech on an iPad:** how "☐" and "−" are read, and the pacing of the "Too big? Too small?" tab.
- **Real students:** whether 2nd graders pick up on the sub3 pattern (C3-02 is rated on what it gives away, not on watched use).
