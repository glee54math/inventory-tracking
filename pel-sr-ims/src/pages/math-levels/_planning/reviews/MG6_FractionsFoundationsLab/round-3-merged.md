# MG6 Fractions Foundations: round 3 merged fix list (2026-12-05)

Round 3 found **0 Blocker and 0 Major** in both checks. This is the last fixer pass (no round 4; fixer-checked only).
Calls are **Claude's call (you were away)**.

Sources:
- `round-3-curriculum.md`: C3-01 to C3-07.
- `round-3-english.md`: E3-58 to E3-63.

## Fix
- **C3-01 + C3-02:** in Unit 2 "place it", draw the tap line in the picture box, so the marks are at least 44 px wide at 820×1180, 1180×820 and 1366×768 and there is no empty picture box. Report the measured widths.
- **C3-03:** in Unit 3 Check Q1, step 2's right-answer replay no longer ends on "6 sixths fill 1 whole bar" before step 3 asks it. Stop the replay before the "1 whole" label, or change step 3's numbers. The miss reason for 6 no longer says "1 bar".
- **C3-04:** "Sam says…" Show me for the cover count draws the cover: lay the small parts on the big one and count them (add a cover frame to `sameWholeFrames`).
- **C3-05:** Unit 3 Check Q2 step 3 ("Are 8/4 and 2 at the same point on the line?") shows the number line while it asks.
- **E3-58:** "No. One bar is only part blue." (`FractionsEqualToWholeNumbers.tsx:740, 742`; `FractionsEqualToWholeNumbersTest.tsx:81`).
- **E3-59:** "Cut each space in half, 3 times. How many equal spaces?" (`FractionsOnANumberLine.tsx:177, 181`).
- **Polish:**
  - E3-60: "2 sixths = 2 sixths. Type a bigger top number."
  - E3-61: "…more than 2 sixths?"
  - E3-62: add "More blue parts make a greater fraction." to the Unit 5 Watch sign caption (`scenes5.tsx:62`).
  - C3-06: the dot moves before "Which whole number is under the dot?" is asked.
  - C3-07: one cross Yes pair in the Watch, if it's a small change. Otherwise skip it.
- **Keep:** the lab's `QM` word joiner. The lead has since extended the shared fix to stacked fractions (E3-63), so it's harmless either way.

## Verification (report in `round-3-fixes.md`)
- tsc 0 errors, eslint 0 errors, vite build, english-check.
- Brute force on Units 2, 3 and 5 and the Tests: 0 repeats, no unforced answer above 40%, no answer before it's asked.
- Screenshots `screenshots/r3f-*.png` (keep them), at all three iPad sizes:
  - Unit 2 place-it;
  - Unit 3 Check Q1 step 3 and Q2 step 3;
  - Sam's Show me.
