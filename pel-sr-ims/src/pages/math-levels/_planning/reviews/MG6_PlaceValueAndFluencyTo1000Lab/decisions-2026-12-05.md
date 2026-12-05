# MG6 Place Value & Fluency to 1000 — build decisions (2026-12-05)

Mr. Lee was away (6+ hours) and asked for the full workflow to run without him. The mockup
(`mockup/index.html`, `look-2026-12-05.md`) is the build plan. Every call below is **Claude's call
(you were away)**. Each is easy to undo, and he'll review them on the mockup and the rule-proposals page.

| # | Call | Decision | Note |
|---|---|---|---|
| 1 | Read-aloud shell | **Yes**: TtsProvider + ReadAloud as in MG5. **No** EarlyLearnerProvider (no on-screen number pad; typed boxes use the iPad number keyboard, inputMode numeric). Same for all three MG6 labs. | Goes against math-lab-builder.md "don't add read-aloud to MG6+"; **ask him** on the rule page. |
| 2 | Keep Unit 4 (times tens) in this lab; the Watch teaches "× means groups of"; the facts table is help | **Yes** | **Ask him** on the rule page (or move it to the end of MG7 Multiplication Foundations). Don't change the lab order. |
| 3 | Unit 4 title "Multiplying by Tens"; never say "multiple" | Yes | |
| 4 | Unit 3: a written column grows beside the blocks | Yes | |
| 5 | "make a new ten" / "break a ten / a hundred"; no carry, borrow, regroup | Yes | Same words as MG2/MG5 (add-subtract and place-value strands). |
| 6 | 1000 allowed as an answer | Yes | |
| 7 | Rounding Tests: no number line; half the Practice draws start with words only | Yes | Matches "no-picture Test kinds need no-picture Practice draws". |
| 8 | A right Check answer replays its picture (a little faster) | Yes (PlayShowOnRight) | |
| 9 | Place colors | **Changed by the lead:** use the SAME hundreds / tens / ones colors as MG5 Place Value to 1000 and MG5 Extending (students already know them); answer violet; taken pieces red slash. Use the mockup's green/blue/orange only if it already matches MG5. | Colors carry across a strand. |
| 10 | Unit 3 has 3 examples (no "Count up" tab) | Yes | |
| 11 | "Now you try" only in Unit 3 | Yes | |
| 12 | Times-facts table as help in Practice (never on Tests) | Yes | |
| 13 | Every tick labeled; the tens/hundreds start as "?" boxes that fill in | Yes | Number lines evenly spaced (strand note). |

Problems to fix in the build (from the look): the Unit 4 missing-number Practice picture prints "240 = 24 tens"
before step 1 asks (`MultiplyingByMultiplesOfTen.tsx:271`, Blocker); Unit 4 Practice step 2 asks step 1's answer
again (:310–322); the Unit 1–2 Test number line marks both tens (Test helps more than Practice); the True/False
"could round either way" item is always False; 11 `<select>` dropdowns in the Checks; no colored words;
the shell lacks read-aloud, Watch first and Try one like it (the Key Idea on Tests is already hidden by shared CSS;
confirm).
