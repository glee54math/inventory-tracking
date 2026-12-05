# MG6 Fractions Foundations — build decisions (2026-12-05)

Mr. Lee was away (6+ hours) and asked for the full workflow to run without him. The mockup
(`mockup/index.html`, `look-2026-12-05.md`) is the build plan. Every call below is **Claude's call
(you were away)**. Each is easy to undo, and he'll review them on the mockup and the rule-proposals page.

| # | Call | Decision | Note |
|---|---|---|---|
| 1 | Read-aloud shell for MG6 | **Yes**: TtsProvider + ReadAloud as in MG5. **No** EarlyLearnerProvider (no on-screen number pad; typed boxes use the iPad number keyboard, inputMode numeric). | Goes against math-lab-builder.md "don't add read-aloud to MG6+" (lines ~473, ~1045), but his later rule says every Explore animation speaks its steps, and that needs the voice. **Ask him** on the rule page. |
| 2 | Voice reads fractions as "3 fourths", "1 half" | **Yes, all labs** (shared `spokenFraction`) | Goes under "made these, tell me if wrong" with a before/after list of changed lines. Mixed numbers and grade 6+ forms must still read correctly; compare before and after on every fraction line in src/. |
| 3 | Colors: blue = counted parts / top number, orange = cuts / bottom number, violet = whole / 1 | Yes | |
| 4 | "equal parts", plus one bridge line from MG5's "equal shares" | Yes | |
| 5 | "top / bottom number" first; numerator and denominator named once each in a Unit 1 tab | Yes | |
| 6 | Add 3 = 3 over 1 to Unit 3 (3.NF.3c) | Yes | |
| 7 | One "Now you try" per unit | Yes | |
| 8 | A right Check answer replays its show-it (a little faster) | Yes (PlayShowOnRight) | |
| 9 | Replace the True/False and two-dropdown Test items with Yes/No about one drawn case, right 40–60% of the time | Yes | |
| 10 | Equivalents by cutting each part again; no ×2 rule | Yes | |
| 11 | Unit 5 different-size wholes: own tab and group, "Sam says…", Sam right about half the time | Yes | |
| 12 | Unit 2's 2nd example: "count the spaces, not the marks" | Yes | |
| 13 | Check numbers kept off the Watch numbers | Yes | |
| 14 | Fractions typed top first in two stacked boxes | Yes | |

Curriculum issues from the look (fix in the build): 3.NF.1 "a parts of size 1/b" gets practice;
Unit 3 drops 4th-grade words ("multiple", "divides evenly"); two-way Practice steps vary their answer
(no always-same answer); Unit 1 "shade" and Unit 2 "partition" steps make the student shade or make marks;
the Unit 5 Key Idea states the method only; old Checks are rebuilt (≥40% typed, no dropdowns, no True/False).
