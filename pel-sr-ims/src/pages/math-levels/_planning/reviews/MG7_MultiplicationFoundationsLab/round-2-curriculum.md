# MG7 Multiplication Foundations: curriculum review, round 2 (re-review)

- **Lab:** MG7 Multiplication Foundations (`MG7/MG7_MultiplicationFoundationsLab.tsx`, `MG7/MultiplicationFoundationsLab/`, shared `FactWarmup.tsx` / `factWarmup.ts`)
- **Round:** 2, re-review of the round-1 fixes (`round-1-merged.md`, `round-1-fixes.md`)
- **Date:** 2026-12-06
- **Reviewer:** math-lab-curriculum-design-checker. I worked separately from the English checker.
- **Grade band assessed:** 2nd–3rd. Students work at grade-3 level on an iPad, with read-aloud on, and type on the iPad keyboard.
- **Mr. Lee is away.** Choices that are a trade-off are marked **"Lead's decision"**.
- **Assumptions:**
  - The lead's round-1 calls are settled: 10B, 8B, 5A, 4A, C1-21 option B, and the "concept in the prompt" leftovers the fixer listed (the turned row count, the twin's other number).
  - Unit 6 (Tens) was not re-walked.
- **Evidence:**
  - I re-ran the round-1 brute force (`cc1/brute.tsx`, `cc1/cross.tsx`), rebuilt into `scratchpad/mg7r2/`. It ran 3,000 draws per Practice bucket and 20,000 sittings per Unit Test (10,000 for the Module Test). Output: `mg7r2/brute_out.txt`.
  - I wrote two new scripts:
    - `mg7r2/back.tsx`: does a Test follow-up show part 1's answer?
    - `mg7r2/tvis.tsx`: Test pictures read for answers.
  - I rendered pictures at edge values into `mg7r2/pics.png` (a static page, without the lab's stylesheet).

---

## 0. Status of last round's fixes

There are 51 items marked Fix:
- **44 are Fixed.**
- **7 are Fixed, but caused a new problem.**
- **0 are Not fixed.**

The E1 rows are wording. I checked that each change is in the code. The English checker judges the words.

| ID(s) | Status | Note |
|---|---|---|
| C1-01 | Fixed | Words-only at the ask in 183–213 of 400 draws in every listed bucket. The U1 words draw goes up to 10 bags (picture checked, 10 × 5 fits). The U5 even/odd words draws use factors 2–9 (9 × 9 picture checked). |
| C1-02 + X3 | **Fixed, but caused a new problem** | 0.0% of sittings print another question's product, in every Test and the Module Test. But the column-step question still starts at 1 × k in a quarter of draws, so its first number is the answer (C2-04). |
| C1-06 | Fixed | The `full` bags are asked with no labels. Test stills show no text (`tvis`: 0 hits). |
| C1-07 | Fixed | The reversed order is a choice everywhere. The two-picture draw is in place. Its width at 820 is not checked (C2-09, Unverified). |
| C1-09 | Fixed | The Watch is 5 plates of 3, and Check Q2 is 4 rows of 5. |
| C1-10 | **Fixed, but caused a new problem** | No keyword decides the answer, and each slot is 50/50. But the new "not joining" Add stories are never shown in the Watch or the Key Idea (C2-06). |
| C1-13 + E1-02b | Fixed | The same total is a pick, then `C × R = ☐`. Check Q1 is the Yes/No, then the skip count. |
| C1-14 + E1-04 | **Fixed, but caused a new problem** | The student picks which two numbers first. But the Test's "Do a × 2 first" path is practiced only by students who choose it (C2-07). |
| C1-18 | **Fixed, but caused a new problem** | Practice is right. On the Test, "← Back" to part 1 brings back the copy route (C2-01). |
| C1-19 | Fixed | `squareWay` gives the start fact's own strategy. |
| C1-20 | Fixed | The 5 × 6 and 10 × 6 Watch tabs are in, with the 3s ending. The 5s / 10s step is asked on `at.ask`. |
| C1-22 | Fixed | The table hides every product. The twin is asked, then its total. |
| C1-23 | Fixed | Even or odd is 51/49. |
| E1-01 | Fixed | `mfScenes.tsx:1166`. |
| E1-02 (a, c, d) | Fixed | |
| C1-03 + X2 + X4 | Fixed | The role picks are in, and the copy steps are merged. |
| C1-04 | Fixed | Per the fixer's 820 screenshots, not re-shot. |
| C1-11 + E1-28 | Fixed | |
| C1-12 + E1-24 | Fixed | |
| C1-15 | Fixed | `drawTurn` uses rows 2, 3, 4, 5 or 10, each equally often. |
| C1-16 | **Fixed, but caused a new problem** | When the picture shows, the grey row means "No" every time (C2-05). |
| C1-17 + X1 | **Fixed, but caused a new problem** | The U3 Test's 2–3-row slot answers "10" in 50% of sittings (C2-02). |
| C1-21 | Fixed (Practice) / Skip (Test) | Every start choice is a valid strategy. The pick is ungraded, and the short way's steps follow. |
| C1-24 | **Fixed, but caused a new problem** | The column claims are in, and Check Q2 points to the even example. The new 9s digit step is always 9 (C2-03). |
| C1-25 + E1-26 | Fixed | |
| E1-03 … E1-19, E1-20 … E1-27 | Fixed | Spot-checked: `rowsW`, the hints, "two numbers", the read-aloud and `clockWords` in the Warm-up, and the end-card praise. |
| C1-08 | Fixed | 0 of 20,000 U1 sittings use one factor pair twice. |
| C1-05 + X5 | Fixed | The labels are neutral. |
| C1-26 | Fixed | |

**Shared code (step 3):** `FactWarmup.tsx` and `factWarmup.ts` only gained additions, and their props did not change. Division imports them unchanged. The fixer did not change `UnitTest.tsx`. Its existing "← Back" behavior is C2-01.

---

## 1. Verdict

**Ready after one fix.** Round 1's fixes worked. No Test prints another question's product. The copy routes in Practice are closed. Every Test kind is now practiced without a picture.

The one Major problem is in the Tests. On a two-part question, "← Back" lets a student change part 1 after the follow-up has shown its answer:
- "Is 28 even or odd?" after "7 × 4 = ☐".
- "Sam says 6 × 8 = 48. Is that right?" after "6 × 8 = ☐".

This hands out 2 free questions in every Patterns Test sitting, 1 in every Facts Test, and about 1.4 in the Module Test.

## 2. Top changes

1. **Close the "← Back" route on Tests (C2-01).** Lock part 1 once its follow-up has been shown. If not, reorder the U5 even/odd question so the follow-up never prints part 1's answer.
2. **Make the 9s digit step produce a number (C2-03).** "6 × 9 = 5☐. The digits add to 9." instead of an answer that is always 9.
3. **Take the giveaways out of the picture and the Test slots (C2-04, C2-05, C2-02).**
   - The column sequence should never start at 1 × k.
   - The checkCut ask picture should not grey the row until help.
   - The 2–3-row break slot should not answer 10 half the time.
4. **Show the "two unequal groups, nothing joins" Add stories in the Watch or the Key Idea (C2-06).**
5. **Have Practice sometimes name the other pair for three numbers (C2-07),** as the Test does.

## 3. Scorecard (changed parts)

| Unit | Standards | Audience | Arc | Unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| 1 What × Means | Strong | Strong | Strong | Strong | OK: two-picture width unchecked | Strong | OK: arrays step 3 copies "Skip count by 4s" | OK |
| 2 Word Problems | Strong | Strong | OK: the new Add stories aren't modeled | OK | Strong | Strong | Strong | OK |
| 3 Turn / Break | Strong | Strong | OK: the "a × 2 first" path is optional in Practice | OK | OK: grey row gives "No" away | Strong | OK: Test slot answers 10 half the time | OK |
| 4 Facts | Strong | Strong | Strong | Strong | Strong | Strong | **Weak: Back route on the near-fact Test** | OK |
| 5 Patterns | Strong | Strong | Strong | Strong | OK | Strong | **Weak: Back route on even/odd (2 per sitting); the 9s digit step is always 9** | OK |

---

## 4. All findings

### Tests (shared engine and Units 4–5)

**C2-01 · Major · Layer 7: "← Back" from a follow-up lets a student copy part 1's answer from the follow-up**
- **Who it hurts:** the guesser and the procedure-follower, on the U4 and U5 Tests and the Module Test.
- **Evidence:**
  - In `shared/engine/UnitTest.tsx`, `back()` (lines 196–202) returns to part 0, and the part-1 box can still be edited (line 323). "← Previous question" also reopens an earlier question's part 1. Part 1 is graded on whatever it holds at the end.
  - `mg7r2/back.tsx`, 5,000 sittings each:

    | Test | Follow-up shows part 1's answer |
    |---|---|
    | U5 Patterns | 100% of sittings, 2.00 per sitting: both `evenOddQuestion` slots, e.g. "7 × 4 = ☐" → "Is 28 even or odd?" (`PatternsInTheTableTest.tsx:44`) |
    | U4 Facts | 100% of sittings, 1.00 per sitting: the near-fact slot whose claim is right, e.g. "6 × 8 = ☐" → "Sam says 6 × 8 = 48. Is that right?" (`OneDigitFactsFluencyTest.tsx:59–60`) |
    | Module | 1.44 per sitting |
    | U1, U2, U3, U6 | 0% |

  - Route: type anything, then "Next". Read the number in the follow-up. Tap "← Back", type that number, then "Next" and answer. A student who simply typed a wrong product and then sees "Is 28 even or odd?" is likely to go back and fix it.
  - Pass is 9/10, so two free questions decide a Patterns pass.
  - This undoes C1-18's Test design. It also touches the other labs whose Tests use `followUp` (MG6 ×3, the other MG7 labs).
- **Fix (Lead's decision):**
  - **A (engine, all labs; recommended):** in `UnitTest.tsx`, once a question's follow-up has been shown, part 1 is locked. Keep a `seenF[i]` flag. When it is set, part 0 renders as the read-only "Your answer" block, as `test-part-done` already does. "← Back" on a follow-up goes to the previous question's follow-up. Every other lab's two-part Test benefits.
  - **B (this lab only, do anyway):**
    - U5 `evenOddQuestion`: ask "a × b. Is the answer even or odd?" first, then "a × b = ☐", the same shape as `ruleCheck`.
    - U4 near facts can't avoid printing the product when the claim is right, so they need A.

### Unit 3 Turn It and Break It Apart

**C2-02 · Minor · Layer 7: the U3 Test's 2–3-row break slot answers 10 or 15, 50% each**
- **Evidence:**
  - `PropertiesOfMultiplicationTest.tsx:52, 124`: `breakParts(2, 3)` asks "R rows of 5 = ☐", so the answer is 10 or 15.
  - The brute force reports `slot 2: "10" 50%`.
  - This came from C1-17's non-overlapping row ranges.
- **Fix:** in the 2–3-row slot, ask the pink part first ("Cut after 5. R rows of C − 5 = ☐", 8 possible answers), then the whole. Or widen the ranges to 2–4 and 5–6 rows. Re-check that no answer is above about 40%.

**C2-05 · Minor · Layer 5 / 7: when the checkCut picture shows, a grey row means "No" every time**
- **Evidence:** `breakScene(..., { named, short })` (`mfScenes.tsx:641–642`) greys the left-out row on the ask frame, and only wrong claims have one. In the roughly 50% of Practice draws that show the picture, a non-reader answers by looking for grey. The Test has no picture.
- **Fix:** ask on a plain cut frame (both parts colored, no grey row). Grey the row only on the hint / miss frame (`playOnMiss`). Then "keep" colors it back. This keeps the round-1 teaching picture as help.

**C2-07 · Minor · Layer 3: the Test's "Do a × 2 first" path is optional in Practice**
- **Evidence:**
  - The Test asks "a × 2 × 5. Do a × 2 first. a × 2 = ☐" (`PropertiesOfMultiplicationTest.tsx:114`).
  - In Practice, a student reaches the rows path only by tapping a × 2 (`PropertiesOfMultiplication.tsx:534–553`). The hint tells them to pick 2 × 5, so most never type "a × 2 = ☐ rows" and then "2a rows of 5". Check Q4 shows it once.
- **Fix:** in about a third of `threeNums` draws, skip the pick and name the pair, as the Test does ("Do a × 2 first."). Then use the `rows` steps and picture.

### Unit 5 Patterns

**C2-03 · Minor · Layer 7: the new "digits of a 9s answer" step is always 9**
- **Evidence:** `PatternsInTheTable.tsx:456`: "The digits of 81: 8 + 1 = ☐" always has the answer 9. The brute force reports `s2: "9" 49% (1 value)`, which is every draw that has the step. After one draw, a student types 9 without adding. Check Q4's third step is the same.
- **Fix:** use the pattern to make a number. For a new m (not k or k + 1): "The digits of a 9s answer add to 9. m × 9 = (m − 1)☐", with answer 10 − m. The hint is "(m − 1) + ☐ = 9". Do the same in Check Q4 (e.g. "6 × 9 = 5☐").

**C2-04 · Minor · Layer 7: the column-step sequence starts at 1 × k in 25% of draws**
- **Evidence:**
  - `columnStepQuestion` (`PatternsInTheTableTest.tsx:35–36`) and Practice (`PatternsInTheTable.tsx:244–245`) both use s = 3–6. When s = 3 the sequence is "k, 2k, 3k", so its first number is the answer.
  - The brute force reports `samePrompt s0 12%` in Practice (half the draws use this form), and the fixer's note confirms it on the Test.
  - The merged fix's example was "12, 16, 20".
- **Fix:** s from 4 to 8, so the sequence starts at 2 × k or later. Check that the "next answer" stays at 9 × k or below.

### Unit 2 Word Problems

**C2-06 · Minor · Layer 3: the new Add stories that don't "join" are never modeled**
- **Evidence:**
  - `addMultStory` (`MultiplicationWordProblemsTest.tsx:127–132`) now has Add stories like "a in one box and b in another box" and "Ana and Ben each bring…".
  - The Watch shows only "5 more" (a join), and the Key Idea says only "When a group joins another group, we add."
  - The checklist says new question kinds need a Watch step and a Show me. The Show me ("Not equal groups. We add.") is there; the Watch step is not.
- **Fix:**
  - Key Idea line 2: "Groups that are not the same size: we add."
  - In the "5 more" Watch, end with one more frame, or add a short tab: "4 in one box and 7 in another. Not equal groups. We add."

**C2-10 · Polish · Layer 6: a number of containers always means Multiply**
- **Evidence:** every Multiply story says "G boxes" (plural). No Add story does: it says "one box … another box", or nothing.
- **Fix:** add one Add form such as "Ana has 2 boxes. One has 4 crayons. The other has 7."

### Unit 1 What × Means

**C2-08 · Minor · Layer 7: arrays step 3 copies the number from step 2's prompt** (unchanged code; missed in round 1)
- **Evidence:** `arrayTotalProblem` (`WhatMultiplicationMeans.tsx:318–319`): step 2 says "Skip count by 4s. How many dots in all?", then step 3 asks "6 × ☐ = 24", whose answer is 4. The brute force reports `prevSteps[s2 100%]`. The student types the only other number on screen.
- **Fix:** step 2 becomes "Skip count the rows. How many dots in all?", with the row size kept in the hint and Show me. Then step 3 makes the student look at one row.

**C2-09 · Minor · Layer 8 · Unverified: the two-bag-picture draw may be cut off at 820 wide**
- **Evidence:** in my static render without the lab stylesheet (`mg7r2/pics.png`), the "8 bags of 5 | 5 bags of 8" pair cut off the right bag of each picture. The fixer's screenshots don't include this draw.
- **Fix:** screenshot `twoPicturesProblem` and the U1 Test two-picture slot at 820×1180 with G = 8. If bags are cut off, stack the pictures under 900 px, or cap `drawBothWays` at 6 bags.

---

## 5. Persona walkthrough highlights

- **Procedure-follower, U5 Test, Q3** ("7 × 4 = ☐"):
  - Types 24, then "Next", and sees "Is 28 even or odd?".
  - Taps "← Back", changes 24 to 28, and picks even. Full credit.
  - Does the same on Q10. Passes at 9/10 without knowing 7 × 4.
- **Guesser, U5 Practice "The 9s":** after one draw, types 9 at "The digits of 54: 5 + 4 = ☐" without adding, and earns a clean solve.
- **First-timer, U3 Practice "Does it work?":** the picture draw shows a grey row and they tap No. They get it right without reading the claim. On the Test (words only), they are at chance.

## 6. What's working well

- **No printed answers anywhere.** 0% of sittings print another question's product, the Test stills show no labels, and the Practice ask pictures are clean.
- **Every Test kind now has a words-only Practice draw** at the Test's sizes (10 bags; even/odd up to 9 × 9; the pairs picture wraps well).
- **The near-fact Practice order** (strategy → claim → close-fact follow-up) teaches the mix-up well.
- **The twins hidden table and the "Which two first?" pick** are real decisions now.
- **Add or Multiply is a true 50/50 decision** with no keyword cue.
- **The Fact Warm-up reads its cards aloud** and gives honest "facts to work on".

## 7. Rule gaps (proposed for `math-lab-builder.md`; not applied)

1. **Two-part Tests (all grades, from MG7 round 2, C2-01):** "On a two-part Test question, part 1 can't be changed once the follow-up has shown. If the engine allows it, the follow-up never prints part 1's answer (brute force: follow-up vs. part 1, target 0%)." Ask the lead whether to scope this to the engine (all labs) or keep it as a builder check.
2. **Pattern steps (grades 3–5, from MG7 U5, C2-03):** "A step that checks a pattern makes the student produce a number that changes from draw to draw (a missing digit, the next term). It never asks for the pattern's constant."

## 8. What I could not check

- Real iPad speech, and touch on the "Which two first?", "Which fact will you start from?" and cut buttons.
- The two-picture draw in the live app (C2-09).
- Whether "← Back" on other labs' two-part Tests leaks the same way. I only counted which labs use `followUp`: MG6 ×3 and the other MG7 labs.
- Real students.
