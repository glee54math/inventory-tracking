# MG6 Area & Perimeter: round 3 merged fix list (2026-12-05)

Round 3 found **0 Blocker and 0 Major** in both checks. This is the last fixer pass; there is no round 4 check, and it is checked by the fixer only. Calls are **Claude's call (you were away)**.

Sources:
- `round-3-curriculum.md`: C3-01, C3-02 and 6 Polish.
- `round-3-english.md`: E3-45 to E3-47, Polish.

## Fix
- **C3-01:** Choose the cut uses `randInt(2, 6)` rows (`units/AreaDistributiveProperty.tsx:631`), so the sizes pass the existing rule. Report the new top-answer share (target ≤ 40%).
- **C3-02:** change the two Unit 4 Check shapes (Q2 answer 5, Q3 answer 3) so no Watch label where Look here stops equals the answer. Keep the Watch, since it was just changed in round 2.
- **E3-45:** "That works. Next time, try rows of 5. They are easy to add."
- **E3-46:** the caption becomes "4 rows of 8. It is not cut yet." (with the real numbers).
- **E3-47:** "Cut across: the green part is 5 − 2 rows."
- **Polish (lead calls):**
  - Redraw a Cut and add L whose two parts have equal area (one line).
  - The pink-top label in the corner pictures moves out of the red corner.
  - Leave as is: the cut-pick steps showing the shape twice, the small Stairs picture at 820, Module Test Q25 "The same" (kept as the misconception choice), and the Stairs Watch 8 and 4.

## Don't touch
C1-25 and C1-27 are shared; the lead lists them.

## Verification (report in `round-3-fixes.md`)
- tsc 0 errors, eslint 0 errors, vite build, english-check.
- Brute force on Units 3 and 4 Practice, the Tests and the Module Test: 0 repeats, no answer above 40%, 0 printed number equal to the answer.
- Screenshots `screenshots/r3f-*.png` (keep them): Choose the cut with a 6-row draw, and Unit 4 Check Q2 and Q3. Take them at 820×1180 and 1180×820.
