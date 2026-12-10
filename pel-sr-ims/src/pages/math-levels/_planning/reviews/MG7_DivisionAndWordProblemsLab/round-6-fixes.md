# MG7 Division & Word Problems: round 6 fixes (final round, 2026-12-09)

Fixer: math-lab-fixer, working from `round-6-merged.md` (13 Fix rows, covering 15 IDs). Mr. Lee's 2026-12-09 decisions (`round-4-context.md`) are kept, and so is the round 5 decision to always write "☐ groups" next to an empty blank. **Not committed.**

**Result:** 13 of 13 rows Fixed. Partly 0, Not fixed 0, Needs decision 0. One row (E6-72) was done in the closest place that fits: the Key Idea instead of a Watch caption (reason in the table).

Plain-name summary:
- A groups sentence shown filled in (the green answer chip, the Test review) now says "1 group of 8", not "1 groups of 8". The box the student types into still says "☐ groups".
- Unit 1 Check: the 4-plates question now says the 4th plate is new. Its Look here line fits the question, and a wrong 12 has its own reason.
- Ella is the only person who "says" a fact in the whole lab. She is never a person in a story, so no Test has one name in two roles.
- Unit 3 Check: two wrong-answer reasons no longer give away the next box's answer, and they say "do you take away" (not "are taken away").
- iPad landscape: on two-step problems, the picture above the steps is kept to about a third of the screen's height, so step 1's Check button is on screen.
- "Share, then one more step": the answer is never the story's total.
- Practice groups sentence: a true sentence with a different start number ("4 groups + 2 groups") gets "That is true too, but start from 5 groups."
- Small wording fixes: Story B says its total again, "The story's equation is …", the story's own word ("jar") in the missing-total Show me and reasons, "jars" in the equation-pick review line, a Key Idea line that teaches "square fact", and the picture caption "The missing number is 42."

Paths are relative to `src/pages/math-levels/`. Lab files are in `MG7/DivisionAndWordProblemsLab/`.

## Items

| ID | Result | What changed | Where |
|---|---|---|---|
| **E6-64** | Fixed | `frameText(segs, true)` writes " group" after a filled blank whose answer is 1 (only when filled in; empty blanks keep "☐ groups"). `fillIn` gives each groups-sentence step `answerLabel: frameText(segs, true)`. New opt-in field `SentenceStep.answerLabel`; `answerText` uses it for sentence steps when set (as `ratio` steps already did). So the Practice answer chip, the Unit 3 Test explain and the Test review "Correct answer:" line all say "1 group of 8". "Your answer:" in the review still shows what the student typed. Brute force: 530,334 chip / explain / show-it / hint / reason / wrap-up lines over every Practice kind and every Test (800 each): **0** "1 groups"; 3,113 of 7,572 groups-sentence chips say "1 group of". On screen: "48 = 5 groups of 8 + 1 group of 8 = 6 groups of 8". | `dwKit.tsx:163, 173–183`; shared `engine/types.ts:390–397`, `engine/StepProblem.tsx:71` |
| **C6-01 + E6-65** | Fixed | Check Q2 part 3 prompt: "Now there are 4 plates, with 6 on each. How many cookies?" Look here line (same Explore spot): "Look here. Each plate has the same number. Skip count by it." New reason for 12: "That is 2 plates. Count 4 plates of 6." Reason for 6: "That is 1 plate. Add 6 for each of the 4 plates." Reason for 3: "3 is the number of plates here. Now there are 4 plates." Nudge, 18 reason, show-it and praise unchanged. Walked in the real shell at 820×1180 (12, then 6). | `units/WhatDivisionMeans.tsx:118–129` |
| **E6-66** | Fixed | Ella is taken out of `NAMES`. A new `CHECKER` (Ella, she) is used for every claim: Practice "Is it right?" and "One more row", the Unit 2 and Unit 3 Test claims, the Unit 2 Check ("Ella says 28 ÷ 7 = 5. Is she right?", was Sam) and the Unit 3 Check ("Ella says 48 ÷ 6 = 7", was Ana). Brute force, 3,000 sittings of each Test and the Module Test: a name in two roles **0.0%** (was 80.7% in the Module Test); checker names only {Ella}; Ella as a story person 0. Practice (2,000 draws of every kind): checker names only {Ella}. | `dwLogic.ts:53–70`; `units/FactFluency.tsx:238, 499`; `units/FactFluencyTest.tsx:91`; `units/UnknownFactor.tsx:170–187, 386`; `units/UnknownFactorTest.tsx:53` |
| **C6-02 + E6-70** | Fixed | Q4 box 2 reasons: 9 → "Count only the jumps back from 40 to 36. How many groups do you take away?"; 4 → "4 is in each group. How many groups do you take away?"; 10 → "That is all 10 groups. How many do you take away?" Q1 box 2, 7 → "Count only the jumps from 45 to 63. How many **more** groups?" (was "That is all the groups."). Neither names box 3's answer. Checked on screen at 820×1180. | `units/FactFluency.tsx:155–156, 292–297` |
| **C6-03** | Fixed | In the wide-screen one-column rule, the picture's stage box gets `max-height: 34vh`. The shared `FitWidth` stage now also shrinks to a max-height when a stylesheet sets one on its box (new class `fit-width`), centered; with no max-height (every other lab) it is unchanged. A plain `svg { max-height }` did not work: the scene is a fixed-size stage of absolute layers, so only the whole stage can be scaled. Measured with the unit rail (see Verification): step 1's Check button is on screen in every picture draw at 1133×744 (worst 679 px) and 1180×820 (worst 704 px); before the change, 8 of 30 picture draws at 1133×744 had it off screen (worst 808 px). | shared `styles/lab-base.css:1624–1631`; shared `anim/FitWidth.tsx:19–62` |
| **C6-04** | Fixed | `drawDivFirst` redraws when the answer L equals the story's total N (the + case; the − and ÷ cases cannot reach N). 200,000 draws of each of +, − and ÷: the answer equals a story number (N, G or c) **0** times. | `dwLogic.ts:354–356` |
| **C6-05** | Fixed | `groupsWhy`: when the start is a blank and the student writes a different true sentence (start ± count = the answer, the C's and the total right), the reason is "That is true too, but start from 5 groups." (10 for "Think in tens"). 2,522 brute-force tries across "5 groups and more", "Think in tens" and "Square facts": all got this reason. On screen: typed 4 + 2 = 6 for 48 ÷ 8. | `units/FactFluency.tsx:400–408` |
| **E6-67** | Fixed | "Story B: 30 shells. Put 6 in each jar. How many jars?" (the total in Story B itself; no equation printed). | `units/WhatDivisionMeans.tsx:486–488` |
| **E6-68** | Fixed | Missing-total story explain: "7 × 6 = 42. The story's equation is 42 ÷ 7 = 6." "Two stories" wrap-up: "Both stories have the same equation: 30 ÷ 6. …" | `units/UnknownFactor.tsx:616–617`; `units/WhatDivisionMeans.tsx:518` |
| **E6-69** | Fixed | Story draws of the missing-total step 2: Show me "1 more in each jar: 7, 14, … 49. 7 × 7 = 49."; reasons "That is 7 jars of 6. Now each jar has 7.", "You added. Multiply: 7 jars of 7.", "7 is in each jar. How many in all?" (plates: "on each plate"). Bare draws keep "group". | `units/UnknownFactor.tsx:632–648` |
| **E6-71** | Fixed | Equation-pick review line: "24 shared into 4 jars: 24 ÷ 4 = ☐." ("onto 4 plates" for plates). Used by the Unit 1 Test and Module Q2. | `units/WhatDivisionMeansTest.tsx:79` |
| **E6-72** | Fixed (Key Idea, not a Watch caption) | Key Idea line: "A square fact uses the same number twice, like 5 × 5." (5 is never a square-fact draw, so it gives no answer). The Watch has no square-fact example (56 ÷ 7, 6 ÷ 1 / 0 ÷ 4, 27 ÷ 3, 24 ÷ 4), so a Watch caption would sit on a picture that is not a square; the Key Idea is read aloud above Explore and Practice and is hidden on Tests. vocabulary.md updated. | `units/FactFluency.tsx:568–570` |
| **E6-73** | Fixed | `totalScene` caption prints "42 in all. The missing number is 42." (what it already said aloud). | `diagrams/dwScenes.tsx:1110–1115` |

## Changed files

**Shared** (opt-in; no other lab changes):
- `shared/engine/types.ts`: new optional `SentenceStep.answerLabel`. Only MG7 Division's `fillIn` sets it; every other sentence step shows exactly as before.
- `shared/engine/StepProblem.tsx`: `answerText` returns `answerLabel` for a sentence step that has one (used by the answer chip and by `UnitTest.tsx`'s review).
- `shared/anim/FitWidth.tsx`: the stage box has class `fit-width`; if a stylesheet gives it a `max-height`, the stage also scales to that height, centered; it re-measures on window resize. No stylesheet set `max-height` on it before (checked: the only `max-height` rules in `src` are LabMap's table and the new rule), so every lab that uses `FitWidth` (DotFrames, BlockFramePlayer, StepFrameKit pictures in many labs) renders as before.
- `shared/styles/lab-base.css`: `.problem.has-eq-step .problem-visual .fit-width { max-height: 34vh }` inside the over-1040 px rule. `has-eq-step` is only set when a step has `layout: "equation"`, which only this lab uses.

**Lab:** `dwKit.tsx`, `dwLogic.ts`, `diagrams/dwScenes.tsx`, `units/FactFluency.tsx`, `units/FactFluencyTest.tsx`, `units/UnknownFactor.tsx`, `units/UnknownFactorTest.tsx`, `units/WhatDivisionMeans.tsx`, `units/WhatDivisionMeansTest.tsx`.

**Planning and admin:**
- `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md`: Story B, the wrap-up and story-equation wording, the caption, "1 group" once filled in, "square fact" Key Idea, and a "Round 6 notes" section (Ella as the one checker, the 4-plates question, "do you take away").
- `src/pages/admin-glossary/glossaryData.ts`: the "Write the equation (one line)" entry says the picture above the steps is kept to about a third of the screen height.

## New or rewritten student text

- **Unit 1:**
  - "Now there are 4 plates, with 6 on each. How many cookies?"
  - Look here: "Look here. Each plate has the same number. Skip count by it."
  - "That is 1 plate. Add 6 for each of the 4 plates."
  - "That is 2 plates. Count 4 plates of 6."
  - "3 is the number of plates here. Now there are 4 plates."
  - "Story B: 30 shells. Put 6 in each jar. How many jars?"
  - Wrap-up: "Both stories have the same equation: 30 ÷ 6. Both answers are 5. …"
  - Test review: "24 shared into 4 jars: 24 ÷ 4 = ☐."
- **Unit 2:**
  - "Ella says 28 ÷ 7 = 5. Is she right?" / "Check Ella: is 7 × 5 equal to 28?" / "That is Ella's answer. 7 × 5 is 35." (Practice and Test claims: "Ella says … Is she right?")
  - "7 × 6 = 42. The story's equation is 42 ÷ 7 = 6."
  - "1 more in each jar: 7, 14, 21, 28, 35, 42, 49. 7 × 7 = 49."
  - "That is 7 jars of 6. Now each jar has 7." / "You added. Multiply: 7 jars of 7." / "7 is in each jar. How many in all?"
  - Caption: "42 in all. The missing number is 42."
- **Unit 3:**
  - "Ella says 48 ÷ 6 = 7. Is she right?" (Practice / Test "One more row": "Ella says … Is she right?")
  - "Count only the jumps from 45 to 63. How many more groups?"
  - "Count only the jumps back from 40 to 36. How many groups do you take away?"
  - "4 is in each group. How many groups do you take away?"
  - "That is all 10 groups. How many do you take away?"
  - "That is true too, but start from 5 groups." (10 for "Think in tens")
  - Key Idea: "A square fact uses the same number twice, like 5 × 5."
  - Filled-in sentences: "48 = 5 groups of 8 + 1 group of 8 = 6 groups of 8" (chip, Test explain and review).

`node scripts/english-check.cjs --grade 3` on the changed unit files and `dwScenes.tsx`: 279 strings, **0% over 15 words** in every kind. The 9 flags were already there ("in all", "them", the Key Idea's "If").

## Verification (from `pel-sr-ims`)

- `npx tsc --noEmit -p tsconfig.app.json`: **exit 0**.
- `npx eslint` on all 13 changed `.ts` / `.tsx` files: **0 errors** (one unused `pick` import in `FactFluencyTest.tsx` was removed). The warnings were already there (react-refresh only-export-components).
- `npx vite build` (to a scratch outDir): built. Only the warnings that were already there (chunk size; one dynamic-import note in `historicalProgressService.ts`).
- Test/unit import check: the Tests import only from Test files, `dwLogic`, `dwKit`, the diagrams and shared code.
- **Generation script** (`scratchpad/gen.tsx`, re-bundled): every Practice kind ×300 (6,000 problems), every Unit Test ×50, the Module Test ×50. **No throws**; choices well-formed.
- **Brute force** (`scratchpad/r6fix/bf.tsx`, bundled from the real units):
  - **"1 groups":** 0 in 530,334 chip / explain / Show me / hint / reason / wrap-up / Test lines (E6-64 row).
  - **No word next to an EMPTY blank depends on its answer** (3,000 draws of every Practice kind and sittings of every Test, 71 blank places): the only flag is the same by-design one as round 5 (the "+" / "−" strategy sign before the C blank in "Square facts", whose answer is printed at the end of the same sentence). The filled-in grammar change does not touch the empty-blank text.
  - **Test groups sentences** (35,102): start blank 0, more than one true filling 0, count-on / take-away printed 0.
  - **Test fact repeats** (10,000 sittings each): **0.00%** in all 4 Unit Tests and the Module Test; repeated prompts 0.00%.
  - **Yes/No slots:** Unit 1 49.9 / 50.1%; Unit 2 49.5 / 50.5 / 50.4%; Unit 3 49.3 / 50.7%; Unit 4 49.9 / 50.1%; Module 49.6–51.4% (5 slots). All within 40–60%.
  - **Name in two roles:** 0.0% in every Test and the Module Test (E6-66 row).
  - **C6-04:** answer = a story number 0 of 600,000 draws.
  - Test slots over 40% and Practice spreads: the same by-design list as round 5 ("Think in tens" 8 / 9, the share-twice friends number, 0 ÷ C, 10 groups, 81 ÷ 9, skip-counted squares 3 / 4).
  - Answer printed before its step: the same lines as the round 6 curriculum run (fact-family twins accepted in C3-39; "Two stories" both answers the same by design). Nothing new.
- **Browser** (Playwright on the dev server, through a temporary harness page `r6fix.html` + `src/r6fixHarness.tsx` with the real shell for Checks and the real `StepProblem` inside the shell's rail layout for Practice; **both deleted**):
  - **C6-03, worst case:** 10 picture draws of each two-step kind at 1133×744 and 1180×820 with the rail: Check off screen **0 of 60** (worst bottom 679 / 704 px). Before the change: 8 of 30 off screen at 1133×744.
  - **C6-03, 6 sizes** (1180×820, 1133×744, 1366×1024, 1024×1366, 820×1180, 744×1133) × 3 kinds on a picture draw: see the layout lines below. Page width = screen width everywhere; the rail shows.
  - **C5-10 re-check** (nothing jumps after the equation step), 3 kinds × 6 sizes: see below.
  - **Checks walked in the real shell at 820×1180:** Unit 1 Q2 part 3 (12 → "That is 2 plates. Count 4 plates of 6."; 6 → "That is 1 plate. Add 6 for each of the 4 plates."); Unit 3 Q1 box 2 (7 → "Count only the jumps from 45 to 63. How many more groups?"); Q3 ("Ella says 48 ÷ 6 = 7. Is she right?"); Q4 box 2 (9 and 4). Page width = screen width.
  - **Practice:** "5 groups and more" answer chip "48 = 5 groups of 8 + 1 group of 8 = 6 groups of 8" at 820×1180 and 1180×820; C6-05 reason on a typed 4 + 2 = 6.
  - Screenshots: `screenshots/round-6-fixes/` (`c6-03_*_{before,after}_*`, `c5-10-recheck_u4_*`, `c6-01_u1_check_q2_part3_*`, `c6-02_u3_check_*`, `e6-66_u3_check_q3_ella_*`, `e6-64_u3_practice_chip_1group_*`, `c6-05_u3_practice_true_other_start_820x1180.png`).

**Layout results (with the unit rail, one picture draw of each kind):**

| Size | Step 1 Check bottom (Groups, then more or less / Share, then one more step / Do you need another step?) | Page width = screen width | C5-10 no-jump re-check |
|---|---|---|---|
| 1180×820 | 704 / 704 / 555 | yes | OK ×3 |
| 1133×744 | 667 / 679 / 581 | yes | OK ×3 |
| 1366×1024 | 600 / 774 / 635 | yes | OK ×3 |
| 1024×1366 | 574 / 632 / 652 | yes | OK ×3 |
| 820×1180 | 905 / 864 / 898 | yes | OK ×3 |
| 744×1133 | 857 / 915 / 851 | yes | OK ×3 |

18 of 18 on screen, 18 of 18 no-jump (the picture and step column keep the same x and width at the start, on the equation step and after it; the equation row fits). Portrait sizes are under 1041 px, so the cap does not apply there (unchanged).

## Noticed, not fixed

- **Watch has no square-fact example.** E6-72 was done with a Key Idea line. If a Watch caption is still wanted, it needs a new Watch example (for example 25 ÷ 5 with "5 groups of 5"), which is a content change.
- **Unit 2 Check claim** (Ella) is asked after Q1; it was checked in code and by the brute force, not walked on screen this round.
- **The "Turn on sound" banner** covers the lower middle of the screen on a first visit (seen in the harness at 1133×744). It is the shared first-visit prompt, not new, and goes away after one tap.
- Rule proposals for Stage 6 are in `round-6-curriculum.md` §7 and `round-6-english.md` §6 (not edited here).
