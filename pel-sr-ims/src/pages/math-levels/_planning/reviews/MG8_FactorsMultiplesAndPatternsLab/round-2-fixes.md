# MG8 Factors, Multiples & Patterns: round 2 fixes (2026-12-13)

Fixer pass on `round-2-merged.md`. Mr. Lee was away; my calls are listed at the end. Paths are under `src/pages/math-levels/` unless shown in full. FMP = `MG8/FactorsMultiplesAndPatternsLab/`.

## Summary
- **Merged rows:** 1 Blocker, 7 Major, about 28 Minor/Polish (E2-04…E2-20, C1-21, C2-06…C2-15).
- **Fixed:** all Blocker and Major rows, and every Minor/Polish row except two:
  - C2-14 is not fixed. The step meter is shared and only a reviewer reads it.
  - C2-15 is kept on purpose (see the "Decided" section).
- **Extra fixes found in the screenshots:**
  - Practice whole-list boxes were squeezed (lab CSS).
  - The list and rectangles pictures showed an empty first step.
  - The two Unit 4 Test feature slots repeated the same claim.
  - The Module "1 and 2" answer "1" came up 38% of the time.
  - Sort Test questions are now keyed by their numbers.

## Items

| ID | Status | Change | Where |
|---|---|---|---|
| C2-01 + E2-01 (+ E1-10 / C1-07) | Fixed | **Board:** the Test keeps 1–2 lines past the stop. On those lines, empty or 🛑 is right. A real line left empty counts as "no sign": it is wrong, but it doesn't block Finish, so stopping early doesn't push the student to tap later lines. Any tapped sign can be cleared by tapping it again (new `SignPick` `clearable`, shared, opt-in through `blankOk`). **Prompt:** the agreed text. **Practice:** half the list draws are now exactly the Test board and grading ("Factor pairs: the whole list"), with a hint, Show me, and a diagnose that names the first line that is off. | FMP `fmKit.tsx:207` (prompt), `:221-284` (`listTestStep`); `units/FactorPairs.tsx:330` (`wholeListProblem`); `units/FactorPairsTest.tsx:26`; `shared/components/SignPick.tsx:37,48,51`; `shared/engine/StepProblem.tsx` CellBox sign branch |
| C1-11 | Fixed | `hideDoneUntil = 6`. Screenshot: way 1 shows only ✓ while way 2's last question is asked. | FMP `units/NumberShapePatterns.tsx:488` |
| C2-02 | Fixed | New `whichTrue(n, b)` with 4 sentence variants (factor-of or multiple-of, either order), shuffled. Practice right-word split: factor 1018 / multiple 993. The Test has the same in a local copy. | FMP `units/FactorPairs.tsx:392`; `units/FactorPairsTest.tsx:58,81` |
| E2-02 | Fixed | Step 1's explain is "Yes! That one is true." Step 2 asks about the other factor a ("63 is a ☐ of 7.") and needs a ≠ b. | FMP `units/FactorPairs.tsx:429` |
| E2-03 (+ E2-14) | Fixed | "Keep p. Cross out the other multiples of p." when p is in the window. Otherwise "Cross out the multiples of p." Then "1 is already crossed out." when only 1 is, and "Some numbers are already crossed out." otherwise. | FMP `fmKit.tsx:497` |
| C2-03 | Fixed | `drawPast`: k from 4 to 9, n from 10k+1 to 17k−1 (99 at most), minus 84/7 and 91/7. That gives 23 Yes problems. Top typed answer: "1, 11" at 13%, "10, 2" at 6%. | FMP `lib/fmLogic.ts:239-245` |
| C2-04 | Fixed | Ben No uses the groups sentence only when there are 1 to 6 extra groups. Otherwise it asks "n = f × ☐" with the share-by-place hint (57, 63, 69, 81, 87, 93, 99). The prime-or-composite follow-up adds `placeHint` past 10 too. | FMP `units/PrimeComposite.tsx:300,322,331` |
| C2-05 | Fixed | `oneTwoQ` is tagged by its claim (`n: 1000 + index`). Over 20,000 sittings there are 0 repeated claims. | FMP `units/PrimeCompositeTest.tsx:85` |
| E2-04 | Fixed | With 0 more groups: "10 groups of k is 10k. What is left over? The remainder goes after R." | FMP `units/Multiples.tsx:395` |
| C2-07 | Fixed | The between line is now all blanks, "k × ☐ = ☐, k × ☐ = ☐", with the hint "What is the last multiple before n? What is the next one?". So q is found, not read. | FMP `units/Multiples.tsx:~296-305` |
| C1-21 | Fixed (lab CSS) | Under 900 px, each side of a Watch pair takes the full row, stacked (one moves at a time, as before). Screenshots `u2-watch-820x1180`, `u3-watch-820x1180`. The shared player is unchanged. | `MG8/MG8_FactorsMultiplesAndPatternsLab_styles.css:221` |
| C2-06 | Fixed | 1 to 4 random spare blanks (not always 2). The note says "Leave any extra blanks empty." | FMP `fmKit.tsx:245-248` |
| C2-08 | Fixed | Maya and How many draw from a mix of kinds, including a new 3-pair pool (`LIST_POOLS.six`). Top answers: How many "2" 28%, "6" 21%; Maya "6" 17%; all Test slots are 27% or less. | FMP `lib/fmLogic.ts:159-166` |
| C2-09 | Fixed | "1 and 2" step 2 now asks over the 1 line of the picture, not the "2 is the only even prime" line. Each claim has its own hint (E2-13). | FMP `units/PrimeComposite.tsx` (oneTwo); `units/PrimeCompositeTest.tsx:23-48` |
| C2-10 | Fixed | The arrays' first step shows the n squares as a loose pile (rows of 5) for n ≤ 48, not the empty answer array. The same pile now starts the rectangles Watch (12, 7, 8). | FMP `diagrams/fmScenes.tsx:333,368,398` |
| C2-11 | Fixed | Test tags list every typed answer, so `distinctQ` keeps them out of other questions. Printed-elsewhere per sitting: Unit 1 0.05, Unit 2 0.00, Unit 3 0.00, Unit 4 0.17, Module 1.26 (was 1.5). What is left is small skip-count numbers like 12 and 18. | FMP `units/*Test.tsx` (`answers:`) |
| C2-12 | Fixed | A wrong tap replays only up to the step before the follow-up's answer. Unit 3 uses new "decide" frames (the stop or the factor found). Unit 4 feature replays stop at term j−1. | FMP `diagrams/fmScenes.tsx:507`; `units/PrimeComposite.tsx:293,324`; `units/NumberShapePatterns.tsx:376` |
| C2-13 | Fixed | Q4's nudge and Show me skip count by 3 to 30 ("That is 10 threes."). | FMP `units/FactorPairs.tsx:252` |
| C2-14 | Not fixed | The step meter's length is shared engine UI, and the reviewer flagged it Polish. Noted for Mr. Lee. | — |
| C2-15 | Kept (decided) | See the "Decided" section. | — |
| E2-05 | Fixed | `placeHint`: "There are no ones to share." / "r tens make 10r ones." / "1 one". Of 352 hints: 0 "0 ÷", 0 "1 ones", 0 "0 ones". | FMP `lib/fmLogic.ts:199-207` |
| E2-06 | Fixed | "take away 1 group of 4" / "add N more groups of k". | FMP `units/Multiples.tsx` (claim hints) |
| E2-07 | Fixed | Sieve hint for 1: the full definition, then "Now look at 1 = 1 × 1." | FMP `fmKit.tsx:499` |
| E2-08 | Fixed | Compare step 5: "When you add k each time, what happens?" | FMP `units/NumberShapePatterns.tsx:475` |
| E2-09 | Fixed | Sums with full numbers: "Look at the ones: a and b. Is the sum odd or even?" and "kind + kind = kind. So A + B is kind." | FMP `diagrams/fmScenes.tsx:718`; `units/NumberShapePatterns.tsx:397` |
| E2-10 | Fixed | Shape prompt: "Stage 1 has a tiles. Each stage adds b tiles. How many tiles are in Stages 2, 3 and 4?" | FMP `units/NumberShapePatterns.tsx` (shape) |
| E2-11 | Fixed | Look here `seven` has the full definition. `found` is "3 is a factor of 51. One factor besides 1 and 51 is enough. 51 is composite." | FMP `units/PrimeComposite.tsx:36` |
| E2-12 | Fixed | The compare hint gives both facts (odd switches, even keeps). The explain says why. | FMP `units/NumberShapePatterns.tsx:476-478` |
| E2-13 | Fixed | One hint per claim. The story is "Ben talks about primes." | FMP `units/PrimeCompositeTest.tsx:24-48` |
| E2-15 | Fixed | Number-only stories removed: "Multiples of k." for past and near, "" for isFactor and sums, "A shape grows." for shape. | FMP `units/Multiples.tsx`, `units/FactorPairs.tsx`, `units/NumberShapePatterns.tsx:441` |
| E2-16 | Fixed | ex12 line 3 adds "2 has just one factor pair." | FMP `units/PrimeComposite.tsx:48` |
| E2-17 | Fixed | Unit 3 Key Idea rewritten (definition, then 1, then the even/odd check). | FMP `units/PrimeComposite.tsx` (keyIdea) |
| E2-18 | Fixed | "18, 23. What comes next?" / "9, 11. What comes next?" / "Skip count past 18: 21. What comes next?" | FMP `units/NumberShapePatterns.tsx:171,199`; `units/Multiples.tsx:218` |
| E2-19 | Fixed | "The numbers that are not crossed out are prime: …" | FMP `diagrams/fmScenes.tsx:629` |
| E2-20 | Fixed | "Every pair after s × s turns around: …" | FMP `diagrams/fmScenes.tsx:592` |
| (brute force) | Fixed | The Unit 4 Test's two feature slots now make different claims: one says "odd or even", the other "a multiple of". Before, the claim repeated in 670 of 3,000 sittings; now 0. | FMP `lib/fmLogic.ts:298`; `units/NumberShapePatternsTest.tsx:52-59,86` |
| (brute force) | Fixed | The Module slot's answer "1" was 38%. The "1 is not prime and not composite" follow-up is now "1 is not composite. Which is the smallest composite? ☐" (4). Top answer is now "4" at 20%. | FMP `units/PrimeCompositeTest.tsx:48` |
| (brute force) | Fixed | `sortQ` is keyed by its numbers. Before, the two Sort questions (same words) always hit the redraw limit. | FMP `units/PrimeCompositeTest.tsx` (sortQ) |
| (screenshots) | Fixed | The Practice whole list sits in the narrower step column. Its All factors boxes were squeezed to slivers and the note was cut off. Now, in this lab: label column 110 px, a line with a note wraps, and no box shrinks. | `MG8/MG8_FactorsMultiplesAndPatternsLab_styles.css:233-253` |
| (screenshots) | Fixed | The list picture's first step was an empty box (Watch "factor pairs of 36"; Practice ask pictures). It now shows "Try 1, 2, 3 and so on, in order." or "Look for a factor besides 1 and n." where the first line will appear. | FMP `diagrams/fmScenes.tsx:500` |

## Changed files
- **SHARED** `shared/components/SignPick.tsx`: optional `clearable` prop. It affects only boxes that set it.
- **SHARED** `shared/engine/StepProblem.tsx`: CellBox passes `clearable={!!c.blankOk}` to sign boxes. Only MG8 Factors sets `blankOk` on a sign box. MG8 Multiplicative Comparison's sign boxes don't, so no other lab changes. Logged in `_planning/reviews/SHARED_FIXES_LOG.md`.
- **Lab code (FMP):**
  - `fmKit.tsx`, `lib/fmLogic.ts`, `diagrams/fmScenes.tsx`;
  - `units/FactorPairs.tsx`, `units/FactorPairsTest.tsx`;
  - `units/Multiples.tsx`, `units/MultiplesTest.tsx`;
  - `units/PrimeComposite.tsx`, `units/PrimeCompositeTest.tsx`;
  - `units/NumberShapePatterns.tsx`, `units/NumberShapePatternsTest.tsx`.
- **Lab CSS:** `MG8/MG8_FactorsMultiplesAndPatternsLab_styles.css`.
- **Docs:**
  - `_planning/Grade-4/FactorsMultiplesAndPatternsLab/plan.md`;
  - `_planning/reviews/LAB_STATUS.md`;
  - `_planning/reviews/SHARED_FIXES_LOG.md`.
- **Unchanged:** `*Old.tsx`, `cfu.tsx`, `FactorRainbow.tsx`, `ModuleTest.tsx`, the shell, `vocabulary.md` (no new words).

## New or rewritten student text (main lines)
- **Test and Practice whole list:**
  - "Find every factor pair of 70. Go in order. Tap check ✓, cross ✗ or stop 🛑. Type the other factor only on a check ✓ line. After stop 🛑, leave the lines empty."
  - "Leave any extra blanks empty."
  - Practice story: "You decide when to stop."
  - Hint: "Go in order: 1, 2, 3 and so on. Stop when the number you try, times itself, is past n. After stop 🛑, leave the lines empty."
  - Diagnose lines: "After stop 🛑, leave the lines empty." / "Tap a sign on "Try d." Is d a factor of n? Is d × d past n?" / "On "Try d." leave the blank empty. Type the other factor only on a check ✓ line." / "Count the check ✓ lines." / "Write both numbers of each check ✓ line. Go from smallest to biggest."
- **Sieve:**
  - "Keep 2. Cross out the other multiples of 2. 1 is already crossed out."
  - "A prime has just one factor pair: 1 and itself. They are different numbers. Now look at 1 = 1 × 1."
- **Unit 2 Check Q4:**
  - "30 is a multiple of 6" (right) / "30 is a factor of 6"
  - "5 is a ☐ of 30."
  - "30 is also a multiple of 3. 3 × ☐ = 30" with "Watch: 3, 6, 9, …, 30. That is 10 threes."
- **Factor or multiple?:** "Which is true?" (4 sentence shapes) → "Yes! That one is true." → "63 is a ☐ of 7."
- **Unit 1:**
  - "k × ☐ = ☐, k × ☐ = ☐. n is between."
  - "Skip count by k. What is the last multiple before n? What is the next one?"
  - "10 groups of 8 is 80. What is left over? The remainder goes after R."
- **Unit 3:**
  - "n = f × ☐" with "How many groups of f make n? Share by place. …"
  - Decide captions: "f is a factor. n is composite." / "The next number to try, times itself, is past n. No factor before the stop. n is prime."
  - "1 is not composite. Which is the smallest composite? ☐" (hint "Try 2, 3, 4 and so on. Which one has more than one factor pair?")
  - Per-claim hints in "1 and 2".
- **Unit 4:**
  - "Look at the ones: 6 and 3. Is the sum odd or even?"
  - "When you add 2 each time, what happens?"
  - "Stage 1 has 4 tiles. Each stage adds 3 tiles. How many tiles are in Stages 2, 3 and 4?"
- **Pictures:**
  - "Try 1, 2, 3 and so on, in order." / "Look for a factor besides 1 and n." (list start)
  - "The numbers that are not crossed out are prime: …"
  - "Every pair after 6 × 6 turns around: …"

## Verification
- **Type check, lint, build:**
  - `npx tsc --noEmit -p tsconfig.app.json`: clean.
  - `npx eslint` on all touched files: 0 errors (only the existing react-refresh warnings).
  - `npx vite build`: built.
- **English check:** `node scripts/english-check.cjs --grade 4` on the changed lab files found no sentence over 18 words. The flags are the kept "left over" trap (binding), plus a few if-first and plural false positives that were already there.
- **Brute force** (esbuild bundle, 3,000 draws per Practice kind, 20,000 sittings per Unit Test and the Module Test; last run after every change):
  - **Bad text:** none. No "R 0", "0 groups", "1 groups", "1 ones", "0 ÷" or "take away 1 4".
  - **Whole-list grading:** 360 of 360 constructed answers graded as expected. Empty or 🛑 past the stop is right. ✓ past the stop is wrong. A real line left early-empty is wrong but not blocking. Spares must be empty.
  - **Yes share:** 48–53% in every Practice kind; 49–51% in every Test slot.
  - **Test repeats:** 0 repeated facts, claims or tile pairs in every Test and the Module Test. The detector's "repeated words" count for the Unit 3 Test is the two Sort questions' shared prompt; their numbers differ and they are now fact-keyed.
  - **Answer spread:**
    - No Test follow-up slot is over 27%.
    - Past "1, 11" is 13%; How many "2" is 28%; Maya "6" is 17%; Module "1 and 2" "4" is 20%.
    - The only Practice values over 35% are the step-by-step list's sign cells and late lines. Those are positional (which line a number's list ends on), not answers.
  - **Leak scan:** the "LEAK?" hits were all reviewed and are false positives:
    - k printed in "k × ☐";
    - the student's own between line;
    - "12th" in Compare ways;
    - list positions;
    - the factor count after Maya's printed list;
    - the explain after a step is answered.
- **Headless Edge** (CDP, 1180×820 and 820×1180, temporary harness `fm-harness.html` + `src/fmHarness.tsx`, deleted): 44 screenshots in `screenshots/round-2-fixes/`. No sideways scroll and no console errors on any of them. Key ones:
  - `u2-test-wholelist-filled-stop-then-empty-*`: stop on "Try 9.", Try 10–11 left empty, spares empty.
  - `u2-test-wholelist-graded-right-*`: "1/1 Passed".
  - `u2-test-wholelist-sign-tapped-*` / `-sign-cleared-*`: a ✓ tapped past the stop, then tapped again and back to the three choices.
  - `u4-compare-way2-last-step-*`: way 1 shows only ✓ while "So is the 12th term odd or even?" (step 6) is asked.
  - `u2-watch-820x1180`, `u3-watch-820x1180`: the pair is stacked full width; the first step shows the pile of squares.
  - `u2-practice-wholelist-*`: the Test board in Practice, boxes in rows of 5.
  - `u1-practice-near-no-*`: the between line is all blanks.
  - `u3-practice-ben-99-*`: "99 = 3 × ☐".
  - `u3-practice-sieve-*` and `-from-1-*`, `u3-practice-onetwo-*`, `u4-practice-sums-*`, `u4-practice-shape-*`, `u2-practice-words(-step2)-*`, Unit 3 and Unit 4 Tests, and the u1/u4 Watch.

## Noticed, not fixed
- **Test review shows sign index numbers** (shared, all labs with sign boxes). After Finish, "Your answer" for the whole list reads "0, 88, 0, 44, 1, ?, …". The sign boxes print their index (0 = ✓, 1 = ✗, 2 = 🛑) and "?" for empty, not the sign. `shared/engine/UnitTest.tsx` `studentAnswerText` / `answerText`. Seen in every sitting of the Unit 2 Test review and the Module Test review. Screenshot `u2-test-wholelist-graded-right-1180x820.png`. MG8 Multiplicative Comparison's sign boxes likely show the same. Shared fix for Mr. Lee.
- **Unit 3 Watch "1 and 2", step 1** shows an empty picture ("1 and 2 are special."). The picture starts at step 2. FMP `units/PrimeComposite.tsx` (ex12). Screenshot `u3-watch-*`.
- **Practice pictures:** about half the draws have no picture (the plan's "half start with no picture"). The right column then stays empty at 1180 wide (for example, `u3-practice-ben-99-1180x820.png`). This is existing layout, not new.
- **C2-14 meter length:** shared engine UI, not changed.

## Decided while Mr. Lee was away
1. **Real list lines may be left empty** (counted wrong, but Finish isn't blocked). Every sign on the whole list can be cleared by tapping it again. Without this, a student who stopped too early would be pushed to fill the later lines, which tells them the stop is later.
2. **Spare blanks are random, 1 to 4** (C2-06, not a fixed 2), so the box count never tells the factor count.
3. **Unit 2 Check Q4:** "30 is a multiple of 6" is now the right sentence (it was always "factor", C2-02's twin in the Check). Step 2 is "5 is a ☐ of 30.", step 3 is "3 × ☐ = 30" with skip count by 3 (C2-13).
4. **C1-21** is solved with lab CSS: the pair stacks under 900 px. The shared player is unchanged.
5. **C2-04:** "n = f × ☐" with the share-by-place hint when Ben's number needs more than 6 extra groups (57, 63, 69, 81, 87, 93, 99). The groups sentence stays for 1 to 6 extra groups, where its bar fits.
6. **C2-12:** Unit 3 replays end at a new "decide" frame (the stop, or the factor found). Unit 4 replays end at the term before the one asked.
7. **C2-15 kept:** the left-over is asked twice on "Past the times table" No, in the groups sentence and then the R box. The R box is the only Practice of "n ÷ k = ☐ R ☐" past the table, and the Test asks exactly that, so it stays.
8. **E2-15:** number-only stories are dropped (set to "") or turned into a short phrase ("Multiples of 6.", "A shape grows."), not reworded into longer stories.
9. **Unit 4 Test:** the two feature slots draw different claim kinds (odd/even, then "a multiple of"), so a sitting never repeats a claim. The Module's one slot draws any kind.
10. **"1 and 2":** the "1 is not prime and not composite" follow-up asks for the smallest composite (4), to spread the answers.
11. **Practice whole list:** the board gets a narrower label column (110 px), and the All factors line wraps in this lab only.
