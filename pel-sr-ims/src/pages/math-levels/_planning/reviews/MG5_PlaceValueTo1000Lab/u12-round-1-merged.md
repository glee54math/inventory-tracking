# MG5 Place Value to 1000 — Units 1–2 step player, round 1 merged fix list (2026-12-04)

Sources: `u12-round-1-curriculum.md` (U12C1-nn), `u12-round-1-english.md` (U12E1-nn).
Round 1: 0 Blocker, 3 Major → fix, then round 2.
Calls marked **[lead call]** follow the checker's recommendation; Mr. Lee can undo them.

## Fix
1. **U12C1-01 (Major) [lead call]** Put "a big square is 10 tens" back into Build 342 without adding a
   step: the hundreds step's work line becomes "3 hundreds. A big square is 10 tens." Keep every
   Look-here index the same.
2. **U12E1-01 (Major) + U12C1-06** The count-by-value trap ("How many hundreds?" → 400):
   - Steps: "Count by 100s: 100, 200, 300." / "Count on from 300 by 10s: 310, 320, 330, 340." /
     "Count on from 340: 341, 342." (same for Build 304 where it applies).
   - Look-here lines for "How many hundreds / tens / ones?" name the pieces, not the value:
     "Look here. 342 has 3 big squares." / "…4 sticks." / "…2 cubes."
3. **U12C1-02 (Major) [lead call]** Check Q2 "In 735, what is the 3 worth?": the Look-here step and
   the Build 304 picture show "The 3 is worth 300", the trap answer. Change the Check number to one that
   shares no digit with 342 or 304 (e.g. 758: ask about the 5, then the 7). Update its show-it, Look-here
   line, feedback and any Practice/Test text that pairs with it only if they quote this exact Check.
4. **U12C1-03** Block-by-block `delay` runs ahead of the voice on three-digit counts: space the delays
   by each number's spoken length (or the player's reading-time estimate), so a block lands as its
   number is said.
5. **U12C1-04 (shared, careful)** A Look-here jump should show the step's motion forward (never the
   reverse of a push into a new hundred, never a count running under the "Look here" line). Use the
   rule MG2's `StepListPlayer` uses: wait for the Look-here line, then play the step from its start.
   Change `StepCarousel` in `shared/anim/StepFramePlayer.tsx` additively; re-check Units 3–4 and MG5
   Extending still behave (one example at a time, tabs once, watch-first guard).
6. **U12C1-05 (shared)** Check show-its sit still while their line is read, then play in silence: start
   the motion with the line (as each Watch step does). Applies to Units 3–4 too; re-check them.
7. **U12C1-07** The place chart fills before the blocks are counted: fill each column as its place's
   count ends.
8. **U12C1-08** Reduced motion: blocks appear at once (no slide, no delay).
9. **U12E1-02** Work lines that repeat their caption word for word ("10 tens make 1 hundred",
   "10 hundreds make 1000"): make them silent.
10. **U12E1-03** "It takes 10 sticks to make the hundred." → "All 10 sticks move to make 1 hundred."
11. **U12E1-04** Use "new hundred" everywhere (299→300 step, Sam/Mia show lines), matching the picture.
12. **U12E1-05** Check Q3 show line → "Watch: 490 and 1 more ten. 10 tens make a new hundred. 500."
13. **U12E1-06** "In 299 and 1 more, the 10 ones made a ten." → "Look here. 299 has 9 tens. 1 more makes 10 tens."
14. **U12E1-07** Update `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md` (rows in the English report),
    plus any new lines from this list.
15. **U12E1-08 / -09 / -10 and U12C1-10…13, -15 (Polish)** as the reports give them.

## Not fixed: for Mr. Lee
- **U12C1-09** "By fives from 47" tab usually hasn't played before Unit 2 Q4 (same as before; the Look
  here teaches it). Recommended: leave it.
- **U12C1-14** Unit 2 Practice "Show me" still uses the old one-caption picture. Recommended: leave it
  until Practice next changes.
- English checker's note: Unit 1 Q4 "What number do 10 tens make?" and Mia's "What comes after 299?"
  reuse the Watch example's numbers, so the Look here shows the answer. Fixer: if a different number
  works without changing what the Check teaches, change it (like item 3); otherwise log it here.
- Rule proposals (curriculum report §8): at wrap-up, with picture pages.
