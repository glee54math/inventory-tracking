# MG7 Division & Word Problems: round 6 merged fix list (final round)

- **Lab:** MG7 Division & Word Problems · **Round:** 6 (final re-review) · **Date:** 2026-12-09
- **Inputs:** `round-6-curriculum.md` (0 Blocker, 0 Major, 1 Minor, 4 Polish; round 5: 16 Fixed, 1 with a new problem), `round-6-english.md` (0 Blocker, 0 Major, 3 Minor, 7 Polish; round 5: all Fixed, C5-01 caused E6-64)
- **No Blocker or Major:** the stopping rule ends the review after this round's fixes.
- **Counts after merging:** 14 items: Fix 13, Skip 1.

## Fix list

| ID(s) | Sev. | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| E6-64 | Minor | `dwKit.tsx:167` `frameText`; `FactFluencyTest.tsx:34`; shared `StepProblem.tsx:70–75, 616` `answerText` | Filled-in groups sentences (green answer chip, Test review lines) read "1 groups of 4". | Fix | Keep "☐ groups" next to an EMPTY blank (round 5 decision). When the sentence is written filled in, use "1 group": `frameText(fill=true)` picks the noun from the filled value; a sentence step can carry a written answer label (`answerLabel`) the chip uses. Shared change is opt-in (no other lab changes). |
| C6-01 + E6-65 | Minor | `WhatDivisionMeans.tsx` Check Q2 part 3 (+ its Look here) | "How many cookies are on 4 plates?" with a 3-plate story; Look here plays a 4-plates-of-12 Watch and is about counting plates; 12 has no reason. | Fix | Prompt "Now there are 4 plates, with 6 on each. How many cookies?"; a Look here line that fits (skip count by 6s, one more plate); a reason for 12 ("That is 2 plates. Count 4 plates of 6."). |
| E6-66 | Minor | Module Test, Unit 2 claim questions, name pools | Same name as checker and story person in 81% of Module sittings. | Fix | One checker name for claims everywhere in the lab (Ella), removed from the story name pools; re-run: 0%. |
| C6-02 + E6-70 | Polish | `FactFluency.tsx` Check Q1 box 2, Q4 box 2 reasons | Reasons name the next box's answer ("9 groups are left", "That is all the groups"); passive "are taken away". | Fix | Per E6-70 and C6-02 wording: say what the box asks without the next answer, active voice. |
| C6-03 | Polish | `lab-base.css` `.has-eq-step` rule | In landscape, two-step problems with a picture push step 1's Check below the screen at 1133×744. | Fix | Cap the picture height in the one-column layout (e.g. max-height so step 1's Check is on screen at 1133×744 and 1180×820), re-measure the 6 sizes with the rail. |
| C6-04 | Polish | `dwLogic.ts` `drawDivFirst` | The answer can equal the story's printed total (0.2%). | Fix | Redraw when the answer equals any story number. |
| C6-05 | Polish | Practice groups sentence with a blank start number | A true sentence with a different start gets only the general message. | Fix | Reason: "That is true too, but start from 5 groups." (or 10). |
| E6-67 | Polish | "Two stories" Story B | Story B lost its total. | Fix | "Story B: 30 shells. Put 6 in each jar. How many jars?" |
| E6-68 | Polish | `UnknownFactor.tsx` explain; "Two stories" wrap-up | "The story is 42 ÷ 7 = 6." / "Both stories are 30 ÷ 6." | Fix | "The story's equation is 42 ÷ 7 = 6." / "Both stories have the same equation: 30 ÷ 6." |
| E6-69 | Polish | missing-total story step 2 | Show me/reasons say "group", hint says "jar". | Fix | Use the story's noun in all three. |
| E6-71 | Polish | equation-pick review line | "groups" where the story says "jars". | Fix | Use the story's noun. |
| E6-72 | Polish | Tab "Square facts" | Untaught word "square". | Fix | Either add one Watch line ("A square fact uses the same number twice: 7 × 7.") and add it to vocabulary.md, or rename the tab "Same-number facts". Prefer the Watch line. |
| E6-73 | Polish | picture caption | Still prints "The ? is 42." | Fix | "The missing number is 42." |

## Skipped

| ID | Reason |
|---|---|
| (none of the checkers' items) | — |

## Proposed rule and guideline changes (Stage 6)

- Curriculum §7 of `round-6-curriculum.md` (3 proposals).
- English §6 of `round-6-english.md` (4 proposals, including "always ☐ groups next to an empty blank, grades 3+; filled-in text keeps the grammar; K–2 keep 'grammar wins'").
