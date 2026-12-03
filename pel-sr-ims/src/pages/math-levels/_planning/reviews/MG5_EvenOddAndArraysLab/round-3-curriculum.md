# MG5 Even/Odd & Arrays: curriculum review, round 3 (final re-review)

- **Lab:** MG5 Even/Odd & Arrays (`MG5/MG5_EvenOddAndArraysLab.tsx`, `MG5/EvenOddAndArraysLab/`)
- **Round:** 3 (re-review of the round-2 fixes; last round)
- **Date:** 2026-12-03
- **Reviewer:** math-lab-curriculum-design-checker
- **Band assessed:** 2nd–3rd (Grade-2 plan). Audience: 2nd graders seeing this for the first time, plus older students who are behind, working alone on an iPad with read-aloud.
- **Standards:** 2.OA.3 (Units 1–2), 2.OA.4 (Units 3–4), from the condensed reference. No finding depends on exact wording.
- **Inputs:** `round-2-merged.md` (18 Fix, 2 Skip; [away] items count as approved), `round-2-fixes.md` (including its "Noticed, not fixed" list), my `round-2-curriculum.md`, all 4 units, all 4 Tests, the Module Test, `diagrams/Frames.tsx`, and the follow-up picture logic in `shared/components/KCheck.tsx` (read only, to confirm which picture a step with no picture of its own shows). Place Value to 1000 left alone.
- **Method:** read the code. I re-ran the "Make a pair" spacing check myself with a throwaway script that copies `pairX`, `rng` and `looseScatterPos` from `Frames.tsx` (n = 2–20, every tap). The app needs a login, so I did not run it live.
- **Shared code:** the fixer changed no shared files (only MG5 Even/Odd files are in its change list), so no other lab needed a check.

---

## 0. Status of last round's fixes

| ID | Status | Evidence / note |
|---|---|---|
| C2-01 Make a pair overlap (Major) | **Fixed** | `madePairsFrame` + `looseScatterPos` (`Frames.tsx:241-282`), `MADE_H` 220 (`DeterminingOddAndEven.tsx:318`). My own script: 119 states, closest two counters **26.0 px** (a counter is 22 px), the ringed counter ≥ 30.5 px from any other, no loose counter inside the pairs strip (y < 77), everything inside 15–317 × ≤ 201 of the 320 × 220 picture. |
| C2-02 Rows of 5 in Practice [away] (Major) | **Fixed** | `DeterminingOddAndEven.tsx:373`: larger buckets draw rows of 5 half the time; hint "Make pairs of 2. Pair across the rows too." (`:410`). Show me (`pairUpFrames(n, seed, "rows")`) pairs counters 2k and 2k+1, so pair 3 really crosses from row 1 to row 2, matching the hint. Small Test questions still draw rows of 5 while small Practice does not: see **C3-01** (Minor). |
| C2-03 + E2-40 Yes/No answers fixed (Major) | **Fixed** | `pictureB` (`Frames.tsx:821-835`): turned ½ (Yes/No), different ¼ (No/No), same ¼ (Yes/Yes). The "different" B is c rows of x with x ≠ r, so its total is always different (checked: c·x = r·c only if x = r). Test `sameTotalQuestion` (`RectangularArraysFindingTotalTest.tsx:101-125`) shows the two grey arrays on both questions; Practice "Turn it" (`RectangularArraysFindingTotal.tsx:579-661`) asks both questions with the same variety and the Test's words. Module Test uses the same generator. Each answer is now right in some draws; the 3 : 1 lean that is left is **C3-02** (Minor). |
| C2-04 U3 Now you try start | **Fixed** | 2 rows of 3 (`:361-362`). Total 6 is not a Check number. (It still says "2 rows", and Check 1's answer is 2 in each row; that is the allowed "defaults that make the controls work" case, no Look-here line points at it. Not a finding.) |
| C2-05 U2 "Can it split?" Show me step 1 | **Fixed** | Words-only: `splitShow(n, seed)` (`EvenNumbersAsEqualAddends.tsx:589`) ends at "Split each pair." with no ring and empty boxes. Picture form: `splitShow(...).slice(0, 2)` (`:620`), no ring. |
| C2-06 U3 Check 3 totals' show-it | **Fixed** | `addA` / `addB` (`:87-88`) play on show/done (`:219`, `:229`); ask/wrong keep the two banded arrays. The "in each row of B" and "look the same?" steps fall back to the previous step's two-array picture (`KCheck.tsx:500-507`), as intended. Column height at 820 × 1180 still unverified. |
| C2-07 U1 dead wrong-answer line | **Fixed** | `:427` guards `P !== left`. |
| E2-39 "13 counters in pairs and 1 left over" | Fixed | `DeterminingOddAndEvenTest.tsx:116`. |
| E2-41 "Look at both totals." | Fixed | `:240-241`. |
| E2-42 "Add all 4 rows. How many in all?" | Fixed | `:165`, `:461`. |
| E2-43 equation sentence | Fixed | `Frames.tsx:711`; `ArraysAsEqualAddendEquations.tsx:332`. |
| E2-44 addend count step | Fixed | `ArraysAsEqualAddendEquations.tsx:470`. |
| E2 polish ×7 | Fixed | No old strings left (grep for "That is the pairs/rows/columns", "So is 16", "does not change that", "the two totals you found", "How many in all 4 rows": 0 hits). Stepper label and line both say "counters"; U3 key line says "Add 4 for each row" and "Skip count by 4s". |

**Totals:** 18 Fix items checked. **18 Fixed · 0 Not fixed · 0 caused a new problem that hurts learning.** (C2-02 and C2-03 each leave a small Minor edge, below.) The 2 Skip items (E1-01 remainder, C1-06 remainder) were not re-reported.

---

## 1. Verdict

**Ready for students.** All three round-2 Majors are fixed and I found no new Blocker or Major. What is left is two Minors and two Polish items; none stops a student from learning or lets them fake mastery.

## 2. Top changes (all optional at this point)

1. **C3-01:** let the small Unit 1 Practice groups (6–10 counters) draw rows of 5 some of the time, like the small Test questions.
2. **C3-02:** even out the Unit 3 Test's Yes/No answers (turned, different, same about 1/3 each), so a memorized "Yes, then No" wins less often.
3. **C3-03:** when a rows-of-5 Practice problem shows the paired help picture, use the plain hint "Make pairs of 2. Count the pairs."
4. **C3-04:** sometimes make the "different" picture B have the same number of rows as A, so "look the same?" is not decided by the row count alone.

## 3. Scorecard (changed parts weighed most)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Odd or Even | Strong | OK | OK (C3-01) | Strong | Strong (C2-01 fixed) | Strong | Strong | Not run |
| 2 Equal Addends | Strong | OK | Strong | Strong (C2-05 fixed) | Strong | Strong | OK | Not run |
| 3 Array totals | Strong | OK | Strong (Yes/No now practiced) | Strong | Strong | Strong | OK (C3-02) | Not run |
| 4 Array equations | Strong | OK | Strong | Strong | Strong | Strong | Strong | Not run |

## 4. All findings

### Unit 1: Odd or Even

**C3-01 · Minor · small Unit 1 Test questions draw rows of 5; small Practice never does** (the fixer's "for round 3" note)
- **Layers:** 3 Arc, 8 (Test pictures match Practice)
- **Who it hurts:** the procedure-follower on small groups (for example 8 counters as 5 + 3, where the short second row can look like "some stick out").
- **Evidence:**
  - Test: `smallPairsQuestion`, `smallLeftoverQuestion`, `smallClassifyQuestion` use `counters(n, "rows")` with n 2–10 (`DeterminingOddAndEvenTest.tsx:18-57`); the Module Test uses 2 of them.
  - Practice: smallEven / smallOdd always draw two lined-up rows (`DeterminingOddAndEven.tsx:373`, `from = … larger && … ? "rows" : "lines"`).
  - Why only Minor: pairing across rows of 5 IS now practiced (larger buckets, half the draws) and checked (Checks 2 and 4, 11 and 16 counters), and small groups are easier. The gap is the layout at small sizes, not the skill.
- **Fix:** in `oddEvenProblem`, let the small buckets use `"rows"` about half the time when n ≥ 6 (n 3–5 is one row either way), with the same "Pair across the rows too." hint. Test unchanged.

**C3-03 · Polish · rows-of-5 hint talks about rows the help picture no longer shows**
- **Layer:** 4 Unstuck
- **Evidence:** after a wrong try on "How many pairs?", the picture switches to the paired picture in two lined-up rows (`pointing(help, 0)` → `pairedFrame`, `:403`), but the hint for a rows-of-5 draw says "Pair across the rows too." (`:410`). The rows of 5 are gone at that moment.
- **Fix:** keep the rows hint only before any wrong try (it is the step's hint, so simplest: use "Make pairs of 2. Count the pairs." for all draws, and let Show me, which animates the rows of 5 into pairs, carry the "across the rows" idea).

### Unit 3: Arrays, How Many in All?

**C3-02 · Minor · the Yes/No answers still lean 3 : 1**
- **Layer:** 7 Mastery
- **Who it hurts:** the guesser on a retake who taps "Yes" for same total and "No" for look the same.
- **Evidence:** `pictureB` gives turned ½, different ¼, same ¼ (`Frames.tsx:827-834`). So "same total?" is Yes 75% of the time and "look the same?" is No 75% (fixer's tally: 2,984 / 1,016 and 2,997 / 1,003). The fixed "Yes, No" pattern wins both questions half the time. Before round 2 it won every time, so this is much better; it is 2 of 10 Test questions with a pass mark of 9.
- **Fix:** give the Test (`sameTotalQuestion`) its own split, about 1/3 turned, 1/3 different, 1/3 same (for example a `pictureB(r, c, [1/3, 2/3])` cut-off parameter). Keep ½ turned in Practice "Turn it", since the turn is the idea being taught.

**C3-04 · Polish · "look the same?" is always decided by the row count**
- **Layer:** 6 Misconceptions
- **Evidence:** in every case, picture B's row count differs from A's exactly when the pictures look different (turned: c rows; different: c rows of x; same: r rows). The hint and Show me say "Count the rows in each picture." (`RectangularArraysFindingTotal.tsx:631-632`; Test hint `:120`). A procedure-follower can learn "same rows = same picture", which 3 rows of 4 vs 3 rows of 5 would break. This doesn't hurt the standard, which is about the total.
- **Fix (optional):** in the "different" case, half the time make B = r rows of x (x ≠ c), and in that case make the look-the-same hint/Show me "Count one row in each picture." / "Picture A has 4 in each row. Picture B has 5."

### Units 2 and 4

No new findings. The C2-05 Show me stops correctly; Unit 4's count step ("Each row gives one addend. How many rows?") reads before the boxes and its named mistake still fires (`:486`).

## 5. Persona walkthrough highlights

- **First-timer, Unit 1 "Now you try", 14 counters, 3 taps.** Three outlined pairs stand in the top strip; the 8 loose counters stay apart below (nearest gap 26 px). Counting what is left now works. (C2-01 fixed)
- **Procedure-follower, Unit 1 Practice, larger group of 13 in rows of 5.** They count columns, type 5, get the paired picture and "Count the pairs" help; Show me slides 4 and 5 into one pair across the rows. The Test's 13-in-rows-of-5 question is now familiar. (C2-02 fixed; C3-03 is a wording tidy-up.)
- **Guesser, Unit 3 Test retake.** "Yes, No" now fails half the time (different or same picture B), and both arrays are on screen to check. (C2-03 fixed; C3-02 would make it fail two times in three.)

## 6. What's working well (keep)

- **Make a pair** is now a clean, hands-on picture: pairs strip on top, loose counters below, the odd one slides up with its ring at the end.
- **Rows of 5 are practiced**, and the Show me really pairs across the row break.
- **Picture A / picture B** now has three kinds of B, both arrays shown, the same words in Practice and Test, and per-case explains ("No. Turn picture A. You get picture B. Different picture.").
- **Check 3's totals** each play their own row-adding, so the show-it teaches instead of stating "5, 10."
- Every round-1 and round-2 fix still holds; no copied answers, Show me stops at the step asked in all four units.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; not edited)

1. **From MG5 Unit 3 (C3-02); all grades:** "When a Test Yes/No question varies its givens, each answer should be right about equally often on the Test (within 40–60%); Practice may lean toward the case being taught."
2. **From MG5 Unit 1 (C3-01); all grades:** "A picture layout used on a Test question must appear in Practice at that question's size range (small and larger), not only for one size."

## 8. What I could not check

- The running lab (login): Make a pair tap timing and voice, the 220-tall Make a pair picture and the 7-step Check 3 column at 820 × 1180, number-pad placement, Look-here jumps, the "Try one like it" flow with sound.
- Real iPad speech for "twos / fives / fours".
- Real students.

**Counts (new this round):** Blocker 0 · Major 0 · Minor 2 · Polish 2.
**Round-2 Fix items (18):** 18 Fixed · 0 Not fixed · 0 caused a learning-harming new problem.
