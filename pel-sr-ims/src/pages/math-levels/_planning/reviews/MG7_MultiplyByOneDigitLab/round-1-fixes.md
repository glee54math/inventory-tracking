# MG7 Multiplying Bigger Numbers: round 1 fixes

Fixer: general-purpose agent following `.claude/agents/math-lab-fixer.md`, 2026-12-11.
Input: `round-1-merged.md` (M1–M14, Minors, Polish, Mr. Lee's answers A1 and A2), `round-1-curriculum.md` (C1-xx), `round-1-english.md` (E1-xx).
Not committed.

## Summary
- Major: 14 of 14 fixed (M1–M14).
- Ask user: A1 and A2 fixed as Mr. Lee answered.
- Curriculum C1-01…C1-24: 21 fixed. C1-15 and C1-24 need no change (the reviewer said so). C1-22 is a plan note only.
- English E1-01…E1-24: 24 fixed.
- Skipped: 0.
- **One constraint can't be met literally.** "Unit 3 Stage A + Compare tops out at 3 stars" doesn't fit the shared star formula with 8 types. I used Mr. Lee's own option, "count it in the Stage B group", instead (see A1).
- Shared code: one additive change, the board slot (M3). It is logged in SHARED_FIXES_LOG.md.

## Items
Paths are under `src/pages/math-levels/MG7/MultiplyByOneDigitLab/` unless they start with `shared/` or `MG7/`.

| ID | Status | Change | file:line |
|---|---|---|---|
| M1 / C1-01 | Fixed | Claims are right 50% of the time. `claimRight()` gives each sitting slots that take turns from a random start, so a Test is never all No. Measured right share: Practice U1 0.515, U4 0.515, U5 0.505. Tests U1 0.498, U4 0.499, U5 0.500, Module 0.502. | `mbKit.tsx:407`; `units/BreakApartTwoDigit.tsx:269`, `units/InYourHead.tsx`, `units/StoriesAboutRight.tsx` (mistake/about problems) |
| M2 / C1-02 | Fixed | After a right claim, the follow-up asks a step part, never the claim's number: Unit 1 asks the carry and "tens × m + the carry", Unit 4 "Keep ☐ in your head", Unit 5 the estimate. After a wrong claim it asks n × m. The script found 0 copies of the claim's number. | `mbTest.tsx:111` (`claimQ`, `rightAsk`); `units/BreakApartTwoDigit.tsx:269-275` |
| M3 / C1-03 | Fixed (shared) | New board slot. On written-steps, box and stack problems, the Check button, hint, Look here, Show me and feedback sit right under the line being filled, and a miss scrolls them to the middle of the screen. Measured with the keyboard up (820×780): U2 line bottom 205 px, tools bottom 423 px. U1 Check: line 231, tools top 239. | `shared/components/boardSlot.tsx` (new); `shared/components/StepLines.tsx:9,227`; `shared/engine/StepProblem.tsx:21,477`; `shared/styles/lab-base.css:2500` |
| M4 / C1-04 | Fixed | The Unit 3 Check Q3 replay stops at the carry chip, so the tens are still empty. New why/show/praise: "The answer left out the 3 we carried." | `units/StackIt.tsx:60-71` |
| M5 / C1-05 | Fixed | Unit 4 Check Q4 show line: "Watch: 3 × 5 = 15. Write 5, keep 1. Sam did not keep the 1." It no longer says "Write 31". | `units/InYourHead.tsx:107` |
| M6 / C1-06 / E1-17 | Fixed | Unit 1 Check Q3 no longer prints "30 and 8", and its picture is hidden while the question is open. The odd 180 reason now says "150 + 40. Count on 4 tens from 150." | `units/BreakApartTwoDigit.tsx:98-126` |
| M7 / C1-07 | Fixed | The Unit 5 Watch adds a "not about right" case: Ben says 36 × 7 = 2142, then "…It is not about right. Check the work again." These numbers are not Check numbers. LOOK.far was added. | `diagrams/mbScenes.tsx:554` (`far`); `units/StoriesAboutRight.tsx:33` |
| M8 / C1-08 | Fixed | One rule: about right means within 25% of the estimate (`isClose`), and wrong claims are more than 50% off. Wrong claims are same-digit slips or side-by-side numbers, and 61.8% have the answer's digit count. The Watch uses the same rule. | `mbLogic.ts:253,263,277`; `diagrams/mbScenes.tsx` (roundFrames) |
| M9 / C1-09 | Fixed | About 30% of Unit 2 Practice `box` draws have 0 tens. Q3's tens lines point at LOOK.zero. | `checks.tsx` (box draws); `units/BreakApartThreeDigit.tsx:31,54` |
| M10 / C1-10 / E1-05 | Fixed | The false reason is now "I never have to multiply." Every reason marked true was checked against each draw (the draws always carry). | `units/StackIt.tsx:137`; `units/BreakApartThreeDigit.tsx:98` |
| M11 / E1-01 / E1-21 | Fixed | `carryNote` gives "No carry." / "The ten is the carry." / "The tens are the carry." The mat caption and the line note now use it, so they agree. | `mbLogic.ts:27`; `diagrams/mbScenes.tsx:7`; `mbKit.tsx` |
| M12 / E1-02 | Fixed | The Rewrite hint uses `placeW`: "…from 1 ten". | `checks.tsx:138`; `diagrams/mbScenes.tsx:339` |
| M13 / E1-03 | Fixed | The box hint and diagnose use `placeW`: "100 is 1 hundred". | `checks.tsx` (boxHint, boxDiagnose) |
| M14 / E1-04 / C1-20 | Fixed | Unit 3 now uses one wording. Step name: "Tens: write one digit. Carry the rest to the hundreds." Hint: "Write the last digit of that number here. Carry the rest. Nothing to carry? Carry 0." Unit 4 uses "the last digit … Keep the rest". | `checks.tsx:286-306` |
| A1 | Fixed | Compare ways is a required Practice type in Unit 2 (the box, then written steps) and Unit 3 (break apart, then stack with the carries in your head). It draws new numbers each time; both ways are graded; the pick and reason (`ComparePick`) are never graded. The Explore button stays as a preview. Unit 3's Compare opens with Stage B (it is locked until Stage A is done). **Stars, Unit 3** (8 types): Stage A only = 3, Stage A + Compare = 4, all but Compare = 4, all = 5. **Stars, Unit 2** (6 types): 1, 2, 3, 4, 4, 5. | `checks.tsx:163` (`compareProblem`, `compareLinesProblem`, `compareStackProblem`); `mbKit.tsx:482`; `units/BreakApartThreeDigit.tsx:100,169,209`; `units/StackIt.tsx:211,255`; `MG7/MG7_MultiplyByOneDigitLab.tsx:216,367` |
| A2 / C1-21 / E1-14 | Fixed | Unit 5 Check Q2: "Ben says 52 × 7 = 664." Round to 50, then 50 × 7 = 350, then "Is 664 about right?" No, then 52 × 7 = 364. "52×7" was added to RESERVED. The question flow is ask, then number, so it no longer asks a question and then wants a number. | `units/StoriesAboutRight.tsx:38`; `mbLogic.ts` (RESERVED) |
| C1-11 | Fixed | `distinctQ` compares numbers, not words. No fact repeats, and no answer of 10 or more is printed in another question. Script: 0 repeats, 0 printed answers. | `mbKit.tsx:422` |
| C1-12 | Fixed | `drawSpread` pools draws by group. The carries 1–4 come up about 25% each, and no-carry multipliers about 33% each. | `mbLogic.ts:130` |
| C1-13 | Fixed | Box widths are neutral: products and Combine boxes are 4 wide. | `mbKit.tsx:37` |
| C1-14 | Fixed | The fading streak counts per Practice type (`streakOf(unit,bucket)`, `faded`). | `mbLogic.ts:311,327` |
| C1-15 | No change | The reviewer said no change is needed. | — |
| C1-16 | Fixed | The Unit 1 Q4 follow-up prints the ones line and asks "Now 2 tens × 4 + 2 tens = ☐ tens". | `units/BreakApartTwoDigit.tsx:150` |
| C1-17 | Fixed | Q3 (407 × 6) tens lines Look here → LOOK.zero, which says "0 tens × 4 = 0 tens. That part is empty." | `units/BreakApartThreeDigit.tsx:31,54` |
| C1-18 | Fixed | The Unit 2 Test "Is it right?" question was replaced by `answerTwoCarriesQ`. The Module Test uses `forgotCarryQ` (Unit 1 style) and `boxThreeQ`. | `units/BreakApartThreeDigitTest.tsx:22`; `units/ModuleTest.tsx` |
| C1-19 | Fixed | About 25% of Stage B `bThreeDigit` draws have a 0 in the middle. The Unit 3 Test's 0-in-the-middle claim is now `stackZeroMediumQ`. | `mbLogic.ts`; `units/StackItTest.tsx:18` |
| C1-22 | Plan note | plan.md now says 3.OA.8 is touched only for estimation, and the stories are one step. | `_planning/Grade-3/MultiplyByOneDigitLab/plan.md:5` |
| C1-23 / E1-13 | Fixed | Story hints use each story's own noun (`one`: "in one box", "in one row") and say "rows of" for rows stories. | `stories.ts`; `units/StoriesAboutRight.tsx:183`; `diagrams/mbScenes.tsx` (storyFrames) |
| C1-24 | No change | The reviewer listed it for awareness only. The violet carry note stays (builder decision 10). | — |
| E1-06 | Fixed | No more "the tens you carried" for 0 or 1: these lines use carryNote and placeW ("the carry: 2 tens"). | `units/BreakApartTwoDigit.tsx:274`; `diagrams/mbScenes.tsx` |
| E1-07 | Fixed | Each way has a `phrase`: "true for the stack way". | `mbKit.tsx:511,534` |
| E1-08 | Fixed | "I add 3 parts: …" replaces "whole parts". | `units/BreakApartThreeDigit.tsx:110` |
| E1-09 | Fixed | Active voice: "Did Ali add it?", "Ali forgot to add the carry: 2 tens.", "The answer left out the 3 we carried." | `units/BreakApartTwoDigit.tsx:273-274`; `units/StackIt.tsx:70-71` |
| E1-10 | Fixed | Story names no longer include the checkers. Checkers come from `CHECKER` = Ali (Unit 1), Sam (Unit 4), Ben (Unit 5). | `mbKit.tsx:377,382` |
| E1-11 | Fixed | The Unit 4 story is now "Sam did n × m in one line, with no steps." | `units/InYourHead.tsx:220` |
| E1-12 | Fixed | The Unit 4 Watch now teaches the cloud: "This cloud is your head. Keep the carry here." Check Q1 says "Type what you keep in the cloud." | `diagrams/mbScenes.tsx` (head start caption); `units/InYourHead.tsx:43` |
| E1-15 | Fixed | The Unit 2 goal no longer says "Carry each time." It is now "Multiply a 3-digit number by a 1-digit number." The Key Idea was rewritten too. | `units/BreakApartThreeDigit.tsx:175` |
| E1-16 | Fixed | The lock note names the types the student can see: "**Carry in your head and Compare ways** open later. First solve **Carry written** with no help. Do 2 of each kind: 2 digits, 3 digits, 0 in the middle, 4 digits." | `MG7/MG7_MultiplyByOneDigitLab.tsx:367` |
| E1-18 | Fixed | "Add the carry from the place on its right." | `checks.tsx:234,312,379` |
| E1-19 | Fixed | No equation ends a sentence: "Look at the ones: 6 × 5 = 30. Write 0. Carry the 3. Look at the tens. Is the 3 there?" | `units/StackIt.tsx:69` |
| E1-20 | Fixed | "Each digit tells how many hundreds, tens or ones." (2-digit numbers: "tens or ones"). | `mbKit.tsx:82` |
| E1-22 | Fixed | The Test prompt is "`n × m`, stacked. Write the answer." | `mbTest.tsx:50` |
| E1-23 | Fixed | "They are the same 2 tens we carried with the blocks." | `diagrams/mbScenes.tsx:446` |
| E1-24 | Fixed | "got 168 for 48 × 6" is gone. Claims say "Ben says n × m = claim." in the Watch, Practice and Test. | `units/StoriesAboutRight.tsx`; `diagrams/mbScenes.tsx` |
| Decided: joined lines | Fixed in plan | plan.md now says 9 → 7 lines (the code already had 7). | `plan.md` (Fading) |
| Unit 4 fact order | Fixed | Facts are digit × multiplier (8 × 6) in the Check, Practice, Watch and hints. This overrides builder decision 6. | `units/InYourHead.tsx`; `checks.tsx` (head facts); `diagrams/mbScenes.tsx` |

### The Unit 3 star constraint (please read)
The shared formula is `min(goal − 1, ceil(goal × earned / (types × 2)))`. With 8 required types, mastering 5 gives ceil(50 / 16) = 4. So "Stage A + Compare ≤ 3 stars" can't hold unless the shared formula changes. I didn't change the formula, because every lab uses it.

Instead I followed Mr. Lee's listed option, "count it in the Stage B group":
- Compare stays locked until Stage A is done, like Stage B.
- Its stack keeps the carries in your head, which is Stage B work.
- So the 4th star always needs work that only opens after Stage A.
- Stage A alone still tops out at 3 stars, and 5 stars still need every type.

## Changed files
Shared files are marked **(shared)**.
- **(shared, new)** `src/pages/math-levels/shared/components/boardSlot.tsx`
- **(shared)** `src/pages/math-levels/shared/components/StepLines.tsx` (new in this build; only this lab uses it)
- **(shared)** `src/pages/math-levels/shared/engine/StepProblem.tsx` (the slot portal only runs when `problem.board` is set, which only this lab does)
- **(shared)** `src/pages/math-levels/shared/styles/lab-base.css` (appended `.board-slot*` and `.board-check-tools` rules)
- `src/pages/math-levels/MG7/MG7_MultiplyByOneDigitLab.tsx`
- `src/pages/math-levels/MG7/MultiplyByOneDigitLab/`: `mbLogic.ts`, `mbKit.tsx`, `checks.tsx`, `mbTest.tsx`, `stories.ts`, `diagrams/mbScenes.tsx`, `units/BreakApartTwoDigit.tsx`, `units/BreakApartTwoDigitTest.tsx`, `units/BreakApartThreeDigit.tsx`, `units/BreakApartThreeDigitTest.tsx`, `units/StackIt.tsx`, `units/StackItTest.tsx`, `units/InYourHead.tsx`, `units/InYourHeadTest.tsx`, `units/StoriesAboutRight.tsx`, `units/StoriesAboutRightTest.tsx`, `units/ModuleTest.tsx`
- Docs:
  - `_planning/Grade-3/MultiplyByOneDigitLab/plan.md`
  - `_planning/Grade-3/MultiplyByOneDigitLab/vocabulary.md`
  - `_planning/reviews/SHARED_FIXES_LOG.md`
  - `_planning/reviews/LAB_STATUS.md`
- Glossary: `src/pages/admin-glossary/glossaryData.ts` (Compare ways entry)

## New or rewritten student text
- Carry note: "No carry." / "The ten is the carry." / "The tens are the carry."
- Stack step name: "Tens: write one digit. Carry the rest to the hundreds."
- Stack hint: "Write the last digit of that number here. Carry the rest. Nothing to carry? Carry 0."
- Stage B hint: "Start at the ones. Multiply each digit. Add the carry from the place on its right. The carries are on top now."
- Joined and add hints end "…and the carry."
- Unit 1 Check:
  - Q3 reason: "150 + 40. Count on 4 tens from 150."
  - Q4 follow-up: "6 ones × 4 = 24 ones = 2 tens + 4 ones. Now 2 tens × 4 + 2 tens = ☐ tens"
- Unit 1 mistake problems: "Ali worked out n × m." Right claim: "Carry ☐ ten(s)", then "tens × m + the carry = ☐ tens".
- Unit 2: LOOK.zero "Look here. 0 tens × 4 = 0 tens. That part is empty."; reasons "I add 3 parts: …"; new goal and Key Idea.
- Compare ways:
  - "Compare the two ways."
  - "Both ways give the same answer. Which way did you like?"
  - "Why? Pick a reason that is true for the stack way."
  - False reason: "I never have to multiply."
- Unit 3 Check Q3 (showText and praise): "Watch: 6 × 5 = 30. Write 0. Carry the 3. The answer left out the 3 we carried." / "Right! The answer left out the 3 we carried."
- Unit 3 lock note (see E1-16).
- Unit 4:
  - Watch: "This cloud is your head. Keep the carry here."
  - Q1: "Type what you keep in the cloud."
  - Q4 show line: "Watch: 3 × 5 = 15. Write 5, keep 1. Sam did not keep the 1."
  - Story: "Sam did n × m in one line, with no steps."
  - Right claim follow-up: "Keep ☐ in your head"
- Unit 5:
  - Watch: "Ben says 36 × 7 = 2142 … It is not about right. Check the work again."
  - Q2: "Ben says 52 × 7 = 664."
  - Key Idea adds "Far from it? Check your work again."
  - Right-claim Test follow-up: "Round … Then multiply by m. About how much is n × m?"
- Test prompt: "n × m, stacked. Write the answer."

## Verification
- **Pass:** `npx tsc --noEmit -p tsconfig.app.json` is clean, re-run after the temporary harness was deleted and the glossary was edited.
- **Pass:** ESLint has 0 errors. The 52 warnings are the usual react-refresh ones.
- **Pass:** `vite build` is clean.
- **Pass:** the English check script finds 0 long sentences. "in all" and the echo questions are kept on purpose, as in round 0.
- **Pass:** the generator script finds 0 errors.
  - It checked 337,608 lines for grammar, math and box widths.
  - The claim shares are as in M1.
  - About right: 61.8% of wrong claims have the same digit count.
  - Carries 1–4: about 25% each. U2 box: 30% have 0 tens. Stage B 3-digit: 25% have a 0 in the middle.
  - Tests: always 10 questions (Module Test 12), 0 fact repeats, 0 printed answers, 0 claim copies.
  - Stars as listed in A1.
- **Pass:** browser screenshots at 820×1180 with touch (vite on port 5217, now stopped). Keyboard-up shots are at 820×780; one is landscape at 1180×820. They are in `_planning/reviews/MG7_MultiplyByOneDigitLab/screenshots/round-1/`:
  - Unit 2 Practice lines: `u2-prac-lines-ask.png`, `u2-prac-lines-miss1.png`, `u2-prac-lines-miss1-keyboard.png`, `u2-prac-lines-line4-miss.png`, `u2-prac-lines-line4-miss-keyboard780.png`, `u2-prac-lines-line4-miss-landscape1180.png`
  - Unit 2 Compare: `u2-prac-compare-ask.png`, `u2-prac-compare-way2-line3.png`, `u2-prac-compare-pick-false.png` (taken before the pick prompt became "Compare the two ways."), `u2-prac-compare-done.png`
  - Unit 1: `u1-prac-claim-ask.png`, `u1-prac-claim-right-followup.png`, `u1-check-q1-miss.png` (skip-then-miss lock), `u1-check-q3-ask.png`, `u1-check-q1-line2-miss1.png`, `u1-check-q1-line2-showme.png`, `u1-check-q1-line2-showme-keyboard780.png`
  - Unit 3: `u3-check-q3-right-tap-replay.png`, `u3-prac-locked-note.png`, `u3-prac-compare-stack-miss.png`, `u3-prac-compare-pick.png`
  - Units 4 and 5: `u4-check-q4-wrong-yes.png`, `u5-check-q2-ask.png`, `u5-watch-far.png`
- **Not run in a browser:** the Unit and Module Test screens. Their content was checked by the generator script only.
- The temporary harness (`mbr1-harness.html`, `src/__mbr1_harness.tsx`) was deleted.

## Noticed, not fixed
- The Stage B stack answer row shows one box per digit of the answer, so the box count tells whether the answer passes 1000. This is the same as round 0 and the reviewers didn't flag it. It could match the neutral widths used in C1-13 later.
- Unit 1 `noCarry` has only about 27 different problems (the range is small). The retry bag still finds a different one.
- No real iPad was used. The keyboard was simulated with a 780 px tall window, and the voice was never heard because sound is off by default in the harness.
- In the Unit 3 Compare stack step, the hint card is portaled under the answer row, not under a line. It is the closest spot on a stack (see `u3-prac-compare-stack-miss.png`).
- The harness had a 404 for a missing favicon. This is not in the app.
