# MG6 Area & Perimeter: summary (2026-12-05)

This is a grade-3 lab. It went through the full workflow in the same sitting as MG6 Fractions Foundations and MG6 Place Value & Fluency:
- **Steps:** look, mockup, build, then 3 review rounds.
  - Round 1 found 28 Majors and round 2 found 4. All are fixed.
  - Round 3 found no Blockers or Majors. Its fixes were checked by the fixer only (there was no round 4).
- **Who decided:** Mr. Lee was away for the whole sitting. Every decision below is **Claude's call (you were away)** and is easy to undo. The questions are on `_planning/reviews/AllLabs_RuleProposals_2026-12-05/`.
- **Not run in the live app (it needs a login) or on a real iPad.** That includes the voice, touch and the 390-px phone width (headless Edge can't lay out narrower than about 500 px).
- **Screenshots are KEPT:** 157 files in `screenshots/`:
  - `b0-` build (55)
  - `r1c-` / `r2c-` / `r3c-` checkers (47)
  - `r1f-` / `r2f-` / `r3f-` fixers (55)

  They are not committed to git.

## What was built (`round-0-build.md`)

**Shell:**
- Read-aloud is on, with **no** EarlyLearnerProvider, so the iPad number keyboard is used.
- Watch first, PlayShowOnRight, "Try one like it" and the help ladder.
- Each unit has a Watch pair (one side moves at a time), 1–2 tabs and one Now you try.

**Colors:**
- Squares and rows are blue, the top side is orange and the area total is violet.
- Parts are green / pink / teal, and perimeter is orange.
- There is a thicker line after every 5th square (no gap).

**Units:**
1. **Cover a Shape with Squares (3.MD.5–6).** No gaps, no overlaps; count the squares; one more row.
2. **Area = Rows × Squares in a Row (3.MD.7a–b).** "3 rows of 7. We write 3 × 7." No ÷. "Long" is drawn across and is never shorter than "wide".
3. **Split a Rectangle to Find Area (3.MD.7c).** The student chooses the cut. Any cut that makes two rectangles is right; a cut after 5 is the easy one. Then find both parts and add them. The word "distributive" is never used.
4. **Area of Shapes Made of Rectangles (3.MD.7d).**
   - The student picks the cut (down or across). The other way plays once afterward.
   - Other Practice kinds: "A corner is missing" and stairs shapes.
5. **Perimeter: the Distance Around (3.MD.8).** Walk around the shape. The rectangle perimeter is "5 + 3 = 8, 8 + 8 = 16", with no formula. Units are said in words ("square feet").

**Tests:** each unit Test has 10 questions. The Module Test has 25 (23 right = 5 stars, 22 = 4 stars). There are no repeats in a sitting.

## Decisions (`decisions-2026-12-05.md` plus the rounds; all Claude's call)
- **Asks** (on the rule page):
  - Read-aloud on in an MG6 lab, against the builder's "no read-aloud for MG6+".
  - Area taught with "rows of" and × before MG7 Multiplication.
- **Perimeter** appears only in Unit 5 and the Module Test.
- **Round 1:**
  - "Long" and "wide" have one meaning each.
  - "One corner is missing" replaces "a 4 by 6 rectangle with a corner cut off" ("by" isn't taught, and "cut" means split everywhere else).
- **Round 2:**
  - **Any cut that makes two rectangles is right** in Choose the cut. A cut that isn't after 5 gets ✓ plus "That works. Next time, try rows of 5. They are easy to add."
  - The fixer's calls that go with this:
    - Cuts start after 2 squares.
    - Rectangles are 2–6 rows, from 10 sizes that never give a printed area.
    - The replay names parts by place.
    - The parts are tinted in the cut frame.
- **Round 3:** Unit 4 Check Q2 / Q3 got new shapes (answers 42 and 38), so no Look-here stop prints a Check answer.
- **Kept as is** (round 3 judged them Polish):
  - Module Test Q25 keeps "The same" as a wrong choice, since it's the standard's misconception (same perimeter, so same area).
  - The Stairs Watch numbers 8 and 4 stay.

## Rounds

| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 1 | 0 B · 19 M · 15 Mi · 3 P | 0 B · 9 M · 17 Mi · 6 P | All 14 merged Majors (M1–M14) and the Minors. New: Choose the cut, pick-the-cut, Stairs, `playOnMiss`. The lead also made a shared fix: × is read "times" in all labs. |
| 2 | 0 B · 4 M · 6 Mi · 1 P | 0 B · 0 M · 6 Mi · 7 P | All of them: a picture after Show me, colored parts whenever a question names a color, Stairs labels, any-cut call. |
| 3 | 0 B · 0 M · 2 Mi · 6 P | 0 B · 0 M · 0 Mi · 3 P | All 7 Fix items. Fixer-checked only. |

**Main changes from review:**
- **No giveaways:**
  - Look-here lines and Watch stops never show the Check answer.
  - No picture number equals the asked answer (it was 15–36% of draws).
  - No unit word appears before the unit pick.
- **Students do the standard's verb:** they choose where to split in Units 3 and 4.
- **Two-button rule:** a wrong Yes/No tap keeps the same question and plays the show-it.
- **No-picture Test kinds** are practiced without a picture first.
- **Voice:** "the side with the question mark" (no more "marked what number"), and × is read "times".

**Verification (last pass, `round-3-fixes.md`):**
- tsc, eslint and vite build all pass with 0 errors. The grade-3 English check is 0% over the limit.
- Brute force:
  - Choose the cut: 10,000 draws, top answer 29.8%.
  - Unit 3 / Unit 4 / Module Test: 1,500 sittings each, 0 repeats, no slot above 40%.
  - Cut and add: 0 shapes with two parts of equal area.

## Shared changes from this lab

| Shared file | What | Who else is affected |
|---|---|---|
| `shared/anim/GeoCheck.tsx` (new) | Check / Practice picture helpers for GeoScene frames, copied from MG5 Shapes `diagrams/ses.tsx`. | Imported by MG6 Fractions Foundations. MG5 Shapes is not touched. |
| `shared/tts/mathSpeech.ts` (lead, from the Place Value and Area English checks) | × and ÷ are read "times" / "divided by". | All labs: 1,431 lines checked. |

## Open for Mr. Lee
- **Asks:** read-aloud in MG6+, and × before MG7.
- **Shared, to schedule:**
  - C1-25: the Unit 5 Walk-around pair is small at 820 wide. Fixing it needs the shared StepCarousel to stack.
  - C1-27: the shared "Turn on sound" banner covers the bottom of the screen until it is closed.
- **Polish left on purpose:** the cut-pick steps show the shape twice, and the Stairs picture is small at 820.
- The old diagram files TilingGrid, PolygonOutline, RectanglePieces and `lib/grid.ts` were deleted in the build. They show as `D` in git.
