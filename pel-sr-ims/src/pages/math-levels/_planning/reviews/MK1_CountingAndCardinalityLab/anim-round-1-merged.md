# MK1 Explore moving pictures, round 1 merged fix list (2026-12-02)

Sources: `anim-round-1-curriculum.md` (0 Blocker, 2 Major, 8 Minor, 4 Polish) and
`anim-round-1-english.md` (0 Blocker, 4 Major, 5 Minor, 3 Polish).

## Mr. Lee's decisions (2026-12-02)
1. **C1-01 → add "Look here" now.** Units 2–4 now, Unit 1 with its new examples; each CFU's
   pointer opens the matching carousel example (spot / lookFrom, within ~5 s) without showing
   the CFU's answer. First change the try-it start values that equal Check answers (Unit 3
   starts at 8 counters; Unit 4 Group B starts at 4 and its sentence "Group B has 4").
   Update the LAB_STATUS MK1 "CFU pointer" cell.
2. **C1-02 → add both Unit 1 examples.** Keep "Start at 6" first; add "Start at 27"
   (28, 29, then 30 fills the frame and a new frame starts, 31) and "Count by tens" (whole
   frames slide in: 10, 20, 30, 40, 50), using the unit's own ten-frame picture. Numbers
   must not be a CFU answer on the screen (adjust if 30 / 50 etc. are answers).
3. **E1-06, E1-07, E1-08 → fix older text now.** Rewrite the "Now you try" / explanation /
   "Just the numerals" text in Units 1–4 to K English (reviewer drafts in the English report).

## Fix list
| ID(s) | Sev | Where | Decision | Change |
|---|---|---|---|---|
| C1-01 | Major | MK1 CFUs | Fix | Decision 1 |
| C1-02 | Major | U1 | Fix | Decision 2 |
| E1-06, E1-07, E1-08 | Major | U1–U4 older text | Fix | Decision 3 |
| E1-01 + C1-07 | Major/Minor | U3 `MovingPictures.tsx:242` | Fix | Counters move on "Move them.", "Still 9." after they land |
| C1-08 | Minor | U3 | Fix | Recount once around the circle ("1 … 9. Still 9.") or as the curriculum report says |
| C1-05 | Minor | shared NumeralTrace "4" | Fix | Use the report's top-down path |
| C1-03 | Minor | U1–U3 Checks/Practice | Fix | Color where the pictures have parts (uncolored = owed rule); single-color pictures: note "no parts to color" |
| C1-09 | Minor | U4 carousel | Fix | One example where Group B has more (or fewer named), and one "the same" if short |
| C1-10, C1-11 | Minor | U4 Practice/Test line-up picture | Fix | Group A/B names; gap after every 5 (Test picture layout only, no color help) |
| C1-14 | Minor | U4 Check FEWER demo | Fix | Match the carousel (partner lines) |
| E1-02 | Minor | lines under pictures | Fix | Keep the mockup's key sentences (e.g. "The last number you say tells how many.") |
| E1-05 | Minor | shared Equation ">" label | Fix | Make the aria label follow the lab's spoken wording: "is more than" in K–1 (early learner), mathSpeech wording elsewhere; no change for other labs' speech |
| E1-09 | Minor | U4 | Fix | "fewer" |
| E1-10 | Minor | retry reason | Fix | "Count on from 9." |
| E1-11 | Minor | show-it "each" | Fix | Rewrite |
| other C1 Minor/Polish, E1-03, E1-04, E1-12 | Polish | — | Fix if small | As in the reports |
| (both) Group A/B naming | — | U4 | Keep | Tell Mr. Lee (done) |

## Rule proposals (Stage 6)
Both reports' proposals wait for Mr. Lee.
