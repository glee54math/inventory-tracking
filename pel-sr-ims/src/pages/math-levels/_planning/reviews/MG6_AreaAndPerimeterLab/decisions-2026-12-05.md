# MG6 Area & Perimeter — build decisions (2026-12-05)

Mr. Lee was away (6+ hours) and asked for the full workflow to run without him. The mockup
(`mockup/index.html`, `look-2026-12-05.md`) is the build plan. Every call below is **Claude's call
(you were away)**. Each is easy to undo, and he'll review them on the mockup and the rule-proposals page.

| # | Call | Decision | Note |
|---|---|---|---|
| 1 | Area with rows first: Unit 2 says "3 rows of 7. We write 3 × 7."; addable sizes; no ÷ sign | **Yes** | The lab order has this lab before MG7 Multiplication. **Ask him** on the rule page (keep the order, or move the lab after MG7). Don't change LAB_NEEDS. |
| 2 | Perimeter only in Unit 5 and the Module Test | Yes | Take perimeter out of the Unit 1, 2 and 4 Checks. |
| 3 | Unit 3 title "Split a Rectangle to Find Area"; no "distributive" on student screens | Yes | |
| 4 | Read-aloud shell | **Yes**: TtsProvider + ReadAloud as in MG5. **No** EarlyLearnerProvider (no on-screen number pad; typed boxes use the iPad number keyboard, inputMode numeric). Same for all three MG6 labs. | Goes against math-lab-builder.md "don't add read-aloud to MG6+"; **ask him** on the rule page. |
| 5 | Colors: squares and rows blue, top side orange, area total violet; parts green / pink (teal for a 3rd part); perimeter orange | Yes | |
| 6 | No gap after the 5th square in a row; a thicker line after every 5th square instead | Yes | Fits the strand note "scales stay even". |
| 7 | Each unit: a side-by-side pair (one moves at a time) + 1–2 tabs | Yes | |
| 8 | A right Check answer replays its show-it (a little faster) | Yes (PlayShowOnRight) | |
| 9 | One "Now you try" per unit | Yes | |
| 10 | Keep 5 units | Yes | |
| 11 | Unit 3 "explain why" becomes picture questions | Yes | |
| 12 | Units in words ("square feet"), never "sq ft" | Yes | |
| 13 | Rectangle perimeter as "5 + 3 = 8, 8 + 8 = 16"; no formula | Yes | |

Bugs to fix in the build (from the look): Unit 2's missing-side picture prints the answer (Practice and
Test Q4–Q5); Unit 1 builds a random shape on every redraw (`randomNotch` in render); Unit 4 Explore opens on
the Check's shape; same-button-every-time choices (U1 compare, U3 two splits, U4 subtract, U5 "what do you
notice", Test U1 Q8, U3 Q9, U4 Q10); Unit 5 Test Q7 has no Practice group; the Unit 3 and Unit 5 Key Ideas
print answers.
Shared: MG5 Shapes' grid scenes (`MG5/ShapesAndEqualSharesLab/diagrams/scenes2.tsx` pieces) may move to
`shared/anim` (2nd user). MG5 Shapes must behave the same afterwards: type-check, plus a screenshot of a
Unit 2 Watch frame before and after.
