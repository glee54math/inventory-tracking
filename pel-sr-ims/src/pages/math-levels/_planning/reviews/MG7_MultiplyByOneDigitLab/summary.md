# MG7 Multiplying Bigger Numbers: summary (Stage 6)

- **Lab:** `MG7/MG7_MultiplyByOneDigitLab.tsx` + `MG7/MultiplyByOneDigitLab/`
- **Grade:** 3. Builds on 3.NBT.3 and reaches into 4.NBT.5. Also uses 3.OA.5, and 3.OA.8 / 3.NBT.1 for estimating.
- **Plan:** `_planning/Grade-3/MultiplyByOneDigitLab/plan.md`, approved 2026-12-11 on `mockup/` (answers 1A–12A + Mr. Lee's notes).
- **Built and reviewed:** 2026-12-11. Not committed.

## Rounds
| Round | Blocker | Major | Minor | Polish | Ask user | Result |
|---|---|---|---|---|---|---|
| 1 | 0 | 14 | ~24 | 8 | 2 (A1, A2) | All fixed, 0 skipped (`round-1-fixes.md`) |
| 2 | 0 | 5 (M5 counted in M1) | 12 | 10 | 0 | All fixed, 0 skipped (`round-2-fixes.md`) |
| 3 (final, max) | 0 | 1 | 7 | 6 | 0 | All fixed, 0 skipped, re-verified (`round-3-fixes.md`) |

### Round 1 (14 Major)
- **Yes/No claims leaned to No** (30–37% right). Now 50% right in Practice, Unit Tests and the Module Test.
- **A right claim's follow-up asked n × m**, the claim's own printed number. It now asks for a step part (the carry, what you keep, the estimate).
- **Check button and feedback sat ~900 px below the line on iPad.** A shared board slot now puts them under the current line (measured with the keyboard up).
- **Giveaways:**
  - Unit 3 Check Q3: the replay said "3 tens".
  - Unit 4 Check Q4: it said "Write 31".
  - Unit 1 Check Q3: it printed "30 and 8", then asked for the 8.
- **The Unit 5 Watch showed only "about right".** Added a "not about right" case (Ben's 36 × 7 = 2142).
- **"Close" was not one rule.** A right claim was 49% off and a wrong one 40% off, and 92% of wrong claims had extra digits. Now a right claim is within 25% of the estimate and a wrong one is more than 50% away.
- **The 0-tens box was tested but not practiced.** About 30% of Practice box draws now have 0 tens.
- **Unit 3 Compare ways marked "I never have to carry." false for the box way**, but it's true. Changed to "I never have to multiply."
- **Place-word grammar:**
  - "The tens are the carry" for 1, "from 1 tens", "1 hundreds".
  - "tens digit" vs "ones digit".
  - Fixed with one wording ("write the last digit, carry the rest"), and place words now agree with their numbers.
- **Minors:**
  - Test no-repeat by numbers.
  - Carry/multiplier spread.
  - Neutral box widths.
  - Fading streak per type.
  - Stage B draws a 0 in the middle.
  - Unit 4 fact order digit × multiplier.

### Round 2 (5 Major)
- **The Rewrite-line carry note showed from the start**, on Tests too, and was read aloud. It is now a neutral note ("Any tens you make are the carry.") until the line is checked, and neutral on Tests (shared `WrittenLine.doneNote`).
- **The step meter told Yes from No** (3 vs 4 steps). Step counts are now equal (U1 4/4, U4 3/3, U5 4/4).
- **Unit 1's right-"No" note said "forgot to add the carry: 2 tens"** before the carry box. The note has no number now.
- **Compare ways:** way 1's part products stayed on screen while stacking. Now every way-1 number shows "✓" until the pick (Units 2–3 and the Explore preview).
- **Minors:**
  - Answer rows have one more box than the top number's digits, and the leading box may stay empty (shared `BoardCell.blankOk`).
  - The In Your Head Test has one box.
  - Unit 1 Check Q3 shows the box from the start.
  - The Stage B lock note says "in Mixed".
  - Show me has step frames.
  - "Keep the ten."

### Round 3 (1 Major)
- **About 21% of wrong "about right" claims were negative**, and the voice dropped the minus. Claims are now positive whole numbers (0 negatives in 100,000). The above/below balance and the 50% split were re-measured.
- **Minors:**
  - Yes/No replays and the Unit 4 ones-fact Show me stop before the next box.
  - Unit 1 claims are never 22, 33…
  - One digit per answer box, and the cursor starts at the ones and moves left (shared `BoardCell.rightToLeft`).
  - An empty leading box is never marked.
  - The step name is shown and read once.

## Skipped
Nothing. One constraint couldn't be met literally (A1).

## Mr. Lee's answers during the review
- **A1: Compare ways is a required Practice type.**
  - It is in Unit 2 (box vs written steps) and Unit 3 (break apart vs stack), with new numbers each time, and it counts toward stars.
  - Both ways are graded; the pick and reason never are. The Explore button stays as a preview.
  - The constraint "Stage A + Compare ≤ 3 stars" doesn't fit the shared star formula with 8 types (5 of 8 = 4 stars). So his option was used: Compare opens with Stage B and counts in the Stage B group.
  - Unit 3 stars: Stage A only 3, Stage A + Compare 4, all 5.
  - Unit 2 (6 types) stars: 1, 2, 3, 4, 4, 5.
- **A2: new numbers for Unit 5 Check Q2.** It is now "Ben says 52 × 7 = 664." (50, 350, No, 364).

## Builder decisions beyond the plan, and how they ended
1. Joined lines 9 → 7 (the plan's "6" was a slip): kept, plan fixed.
2. A miss brings full lines back on the next problem: kept.
3. Unit 2 Watch pairing (345 × 6 mat + box; 305 × 4 tab): kept.
4. Compare ways as an optional Explore button: replaced by A1.
5. A carry box over every place, with 0 typed when nothing carries: kept. This matches his written lines, where "Add the carry" adds 0.
6. Unit 4 facts written m × d: changed to digit × multiplier.
7. Unit 5 Watch numbers: kept; a far case was added.
8. Box parts about equal widths: kept, made fully neutral.
9. Mistake claims 35% right: changed to 50%.
10. Unit 1 Test carry note in violet: kept (neutral words since round 2).

Later fixer calls that were kept: answer rows are typed ones first; Unit 3 Compare opens with Stage B.

## Rule work (Stage 6)
- **Added (his decisions):**
  - Written-steps template (multiply-divide strand + builder).
  - Compare ways as a required bucket, with the star caution (builder, SKILL.md 4b, curriculum checker, strand).
  - Carry fading tied to stars (strand).
- **Added and noted:**
  - "Carry" is first named here (place-value strand + grade-3).
  - Place-word agreement everywhere, including filled answers, and "last digit / the rest" (grade-3).
- **Reviewer checklist:** 15 lines (10 curriculum checker, 5 English checklist).
- **Shared fixes:** all entries were already in SHARED_FIXES_LOG.md; one open line added (focus style).
- **For Mr. Lee:** 1 card (R1, "about right" 25% / 50%) on `rules-mockup/index.html`.

## Still open
- A manual pass in the running app, then a real student on a real iPad (iOS voice, keyboard, touch, ones-first cursor).
- Shared style: a focused place-colored answer box looks the same as an unfocused one (`input.answer.qa:focus`, `lab-base.css`).
- The rule page (R1) waits for Mr. Lee.
