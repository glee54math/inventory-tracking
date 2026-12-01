# Lab review status — which labs have been through the workflow

The one place to see where every lab stands. Update it whenever a lab is
built, reviewed, fixed, or gets an all-labs change (the build-math-lab skill
does this at Stage 1 and Stage 6).

**The app reads this file.** The "Lab review status" board on Mr. Lee's All Levels
page (`src/pages/admin-review-status/`) parses the Labs table below and the
report file names in each review folder. Keep the table's columns and the
wording that starts each cell ("Done (N rounds)", "Partial", "Not started";
"Done", "Pilot", "n/a"), or the board will mislabel the row.

**The workflow** (`.claude/skills/build-math-lab/SKILL.md`): build → curriculum
checker + English checker → merged fix list → fixer → repeat until no
Blocker/Major (max 3 rounds) → summary + rule changes. Reports live in
`_planning/reviews/{Level}_{LabName}/`.

**Order for an existing lab:** run the review workflow on it. The CFU
"Look here" pointer is now a rule in the builder, fixer and curriculum
checker, so the review adds or checks the pointers as part of the fix rounds.
Don't add pointers to an unreviewed lab as a separate job first; it would
then be reviewed and changed again.

## Status key
- **Review:** `Done (N rounds)` = full workflow + summary.md · `Partial` = some
  fix pass, no curriculum + English review · `Not started`
- **CFU pointer:** `Done` · `Pilot` (added before review) · `—` not yet ·
  `n/a` (no CFU)
- **Explore animation** (added 2026-12-01): `Done` = moving models in every
  unit's Explore · `Partial` = some units or simple motion only · `None` =
  still pictures. Source: _planning/reviews/AllLabs_ExploreAnimations/. Shown
  on the admin Lab review status board.

## Labs

| Level | Lab (folder) | Shown as | Review | CFU pointer | Explore animation | Notes |
|---|---|---|---|---|---|---|
| MK1 | CountingAndCardinalityLab | Counting & Cardinality | Not started | — | None: tap-to-count only (2026-12-01 check) | K-friendly CFU (KCheck) done |
| MK2 | AdditionSubtractionAndTeenNumbersLab | Addition, Subtraction & Teen Numbers | Done (3 rounds, 2026-11-21) | Done (2026-11-21) | Partial: "Watch" demos count dots in place | KCheck CFUs (19/25 typed), 25 pointers. User decisions: how-many-more = optional U2 challenge (no stars, no Tests); start-unknown removed; U2 retry random add/take away; shorter unit titles; Module stars 28/25/22/19/10 (0–9 = none), passes at 28 (5 stars). Round 3 fixes verified by fixer only. Open: sticky bar + read-aloud toolbar overlap (shared); real-iPad check |
| MK3 | MeasurementAndClassifyingLab | Measurement & Classifying | Done (3 rounds, 2026-11-21) | Done (2026-11-21) | Partial: Unit 2 rods slide; scale snaps | KCheck CFUs (6/15 typed), 15 pointers. User decisions: reference block + clear objects; tall = standing rod; differences = count ringed extras; blue/orange scale sides; Module stars 14/12/10/8/6 (0–5 = none); Standard line kept. Round 3 fixes verified by fixer only. Open: same-spot retry passes 9 two-button CFU picks (accepted); CFUs don't auto-read (shared KCheck unchanged); sound banner over pad (shared); real-iPad check incl. 🪵 🪨 🪶; rule changes await approval |
| MK4 | ShapesLab | Shapes Lab | Done (3 rounds, 2026-11-26) | Done (2026-11-26) | Partial: turn/resize, trace dot | KCheck CFUs with pointers on every question. User decisions: real Unit 4 building (join clay balls, choose spot, turn pieces); real-object shape buckets in U1–U2; reverse-position item kept, reworded; sides + corners taught in U1 Explore; "Flat (2D)/Solid (3D)" and "sticks" kept. Shared changes: early-lab Test layout + scroll (upright and sideways), custom-step own wrong-try reason. Round 3 fixes verified by fixer only. Open: iOS "2D" voice; 24-tap cube build; real-iPad check |
| MG1 | PlaceValueTo120Lab | Place Value to 120 | Done (3 rounds, 2026-11-17); Explore animations (3 rounds, 2026-12-01) | Done (2026-11-17) | Done: moving models in all 4 units (2026-12-01) | Treated as K–1: early-learner shell + KCheck CFUs (18/21 typed). User decisions 2026-11-17: new-ten item kept, 100–120 "How many?" bucket added (grouped 10 sticks), pass 9/10 kept, ☐ = voice "blank"/text "box", KCheck title + Test signs OK (`user-decisions-fixes.md`). 2026-11-18: Unit 1 + Unit 4 Test charts removed (they showed the answer). Rule changes decided; first `vocabulary.md` Was MG2 until 2026-11-28; now 4 units (Unit 5 moved to MG2 as Unit 7; Module Test 20, pass 19). |
| MG2 | AdditionAndSubtractionWithin20Lab | Add, Take Away, and Make 10 | Done (3 rounds, 2026-11-17); Units 4–6 redesign (2 rounds, 2026-11-26); all 6 units (1 round, 2026-11-28); Unit 7 (3 rounds, 2026-11-29) | Done (2026-11-17) | Done: moving models + Play/Stop, all 7 units | KCheck CFUs one at a time; pointer 2nd miss, show-it 3rd; a right CFU answer still plays its show-it (PlayShowOnRight, MG2 only). Moving models in every unit (Unit 1 count player with frog number line). Count back takes away 2–5 only. Try-me button glow. Rule changes approved + added (2026-11-17, 2026-11-28). Open: only 1 round of the all-6 review (had Majors); Unit 4 "down to 10" hop count; real-iPad check; challenge "Next problem" grey after helped solve Was MG1 until 2026-11-28; now 7 units: Unit 7 Adding Ones to a Number moved in from Place Value to 120 (Module Test 35, pass 32). Unit 7 round 1 reviewed + fixed 2026-11-29 (both ways "Fill the ten" / "Ones first" on a sticks-and-ten-frame picture; new buckets land on a ten + smaller first; optional "adding 9" challenge); shown name was "Addition & Subtraction Within 20" until 2026-11-29 (ids unchanged). Unit 7 (2026-11-29, `u7-summary.md`): both ways on one ten-frame picture (Fill the ten / Ones first, ungraded Pick a way), buckets no new ten / new ten / land on a ten / smaller first, optional Adding 9 Challenge; name shown as "Add, Take Away, and Make 10". Open: Unit 1 Test same-pair overlaps under the new reversed-pair rule; not seen on a real screen yet. |
| MG3 | MeasurementTimeAndDataLab | Measurement, Time & Data | Not started | — | None (code search, 2026-12-01) | |
| MG4 | ShapesAndFractionsIntroLab | Shapes & Fractions | Not started | — | None (code search, 2026-12-01) | |
| MG5 | EvenOddAndArraysLab | Even/Odd & Arrays | Not started | — | None (code search, 2026-12-01) | |
| MG5 | ExtendingAdditionAndSubtractionLab | Extending Addition & Subtraction | Not started | Done (2026-11-19) | None (code search, 2026-12-01) | Pointers added outside a review (text-line style, 5 units). Explore defaults moved off CFU numbers; "Not quite" no longer gives answers; U5 trade slider fixed (could not reach 10 tens). Still open: CFUs are 4-at-once + all dropdowns (1 typed box) — needs one-at-a-time + ≥40% typed via full review |
| MG5 | MeasurementMoneyAndDataLab | Measurement, Money & Data | Not started | — | None (code search, 2026-12-01) | |
| MG5 | PlaceValueTo1000Lab | Place Value to 1000 | Not started | — | None (code search, 2026-12-01) | |
| MG5 | ShapesAndEqualSharesLab | Shapes & Equal Shares | Not started | — | None (code search, 2026-12-01) | |
| MG6 | AreaAndPerimeterLab | Area & Perimeter | Not started | — | None (code search, 2026-12-01) | |
| MG6 | FractionsFoundationsLab | Fractions Foundations | Not started | — | None (code search, 2026-12-01) | |
| MG6 | PlaceValueAndFluencyTo1000Lab | Place Value & Fluency to 1000 | Not started | — | None (code search, 2026-12-01) | |
| MG7 | DivisionAndWordProblemsLab | Division & Word Problems | Not started | — | None (code search, 2026-12-01) | |
| MG7 | MultiplicationFoundationsLab | Multiplication Foundations | Not started | — | None (code search, 2026-12-01) | |
| MG7 | QuadrilateralsAndPartitioningLab | Quadrilaterals & Partitioning | Not started | — | None (code search, 2026-12-01) | |
| MG7 | TimeMeasurementAndDataLab | Time, Measurement & Data | Not started | — | None (code search, 2026-12-01) | |
| MG8 | AnglesAndProtractorLab | Angles & Protractor | Not started | — | None (code search, 2026-12-01) | |
| MG8 | FactorsMultiplesAndPatternsLab | Factors, Multiples & Patterns | Not started | — | None (code search, 2026-12-01) | |
| MG8 | LinesAnglesAndShapeClassificationLab | Lines, Angles & Shape Classification | Not started | — | Partial: symmetry fold | |
| MG8 | MultiplicativeComparisonAndWordProblemsLab | Multiplicative Comparison & Word Problems | Not started | — | None (code search, 2026-12-01) | |
| MG8 | OneDigitDivisionLab | One-Digit Division | Not started | n/a | None (code search, 2026-12-01) | One unit, free-play Explore, no CFU |
| MG9 | DecimalsLab | Decimals | Not started | — | None (code search, 2026-12-01) | |
| MG9 | FractionOperationsLab | Fraction Operations | Not started | — | None (code search, 2026-12-01) | Has its own copy of DropdownQuestion (units/cfu.tsx) |
| MG9 | IntroToFractionsLab | Introduction To Fractions | Partial (1 fix pass, 2026-11-15) | — | None (code search, 2026-12-01) | Self-audit vs. builder rules only; `reviews/MG9_IntroToFractionsLab/round-1-fixes.md` |
| MG9 | MeasurementConversionAndWordProblemsLab | Measurement Conversion & Word Problems | Not started | — | None (code search, 2026-12-01) | |
| MG9 | MultiDigitMultiplicationLab | Multi-Digit Multiplication | Not started | n/a | None (code search, 2026-12-01) | One unit, free-play Explore, no CFU |
| MG9 | TwoDigitDivisionLab | Two-Digit Division | Not started | n/a | None (code search, 2026-12-01) | One unit, free-play Explore, no CFU |
| MG10 | AddingAndSubtractingFractionsLab | Adding & Subtracting Fractions | Done (6 rounds incl. user requests) | — | None (code search, 2026-12-01) | Reviewed before the pointer rule; needs pointers |
| MG10 | NumericalExpressionsAndPatternsLab | Expressions & Patterns | Done (3 rounds) | — | None (code search, 2026-12-01) | Reviewed before the pointer rule; needs pointers. Open: U3 CFU Q2 "The question asks…" → "The blank asks…" |
| MG10 | WholeNumberAndDecimalOperationsLab | Decimal Place Value & Rounding | Done (2 rounds) | Done (2026-11-16) | None (code search, 2026-12-01) | Units 1–2 only; Units 3–5 on hold. Pointer pilot lab |
| MG11 | GeometryLab | Geometry Lab | Not started | — | Partial: volume layers fill | |
| MG11 | MultDivFractionLab | Fractions, Decimals & Factors | Not started | — | Partial: fraction division step player | |

## All-labs changes (applied outside the review workflow)
| Date | Change | Scope | Report |
|---|---|---|---|
| 2026-11-08/09 | Every fraction stacked; scores read "N out of 10" | All labs | `reviews/MG9_FractionDisplay/`, `reviews/AllLabs_FractionDisplay/` |
| (earlier) | Passed CFU stays open until leaving Explore (cfuJustPassed latch) | All lab shells | — |
| (earlier) | K-friendly one-at-a-time CFU (KCheck) | MK1–MK4 | — |
| 2026-11-16 | No grade references in student text | MG1–MG9 checked; 1 fixed (MG9 Measurement, Area & Perimeter Formulas) | — |
| 2026-11-16 | CFU "Look here" pointer rule added to builder, fixer, curriculum checker | Rule only; labs updated through review | `reviews/CFU_Pointer_Rollout/README.md` |
| 2026-11-17 | Floating number pad moved off the unit list on wide screens (>860px) + scroll room above it; Test pictures no longer sticky (stopped sliding over the question) | All early labs using the floating pad (MG1, MG2); Test layout in all labs | `shared/styles/lab-base.css`, `shared/components/NumberPad.tsx` |
| 2026-11-18 | Lab order: `LAB_NEEDS` (draft) in `utils/levelSubsections.ts`; students get a "This lab is easier after …" nudge + Next up / Finished / Try first in the lab picker (never locked); finished = Module Test passed or Mr. Lee's PIN mark. Vocabulary lists for MK1–MK4, MG1, MG2. "Lab order & vocabulary" board on All Levels | All labs (student portal) | `utils/labOrder.ts`, `pages/admin-lab-map/` |
| 2026-11-18 | Voice reads ⭐ as "star" ("You got a ⭐!" was "You got a") | All labs | `shared/tts/mathSpeech.ts` |
| 2026-11-18 | Rules from the MG2 review: MG2–MG4 are K–1; one question at a time in every K–5 CFU; Test pictures must not give the answer away; bold color matching (plain only when color is the answer); per-lab `vocabulary.md` word lists; + English traps | Rules only; labs updated through review. Most labs need a `vocabulary.md` and a check against the new rules | `reviews/MG2_PlaceValueTo120Lab/summary.md` (Rule decisions) |
| 2026-11-23 | No star after a hint or any wrong try. "Try one like it" rule unchanged (one hint or one wrong typed try does not owe a retry). Stars already earned are kept | All labs | `shared/engine/StepProblem.tsx`; `reviews/MK2_AdditionSubtractionAndTeenNumbersLab/summary.md` (D5) |
| 2026-11-23 | Module Test stars now use one percent rule; 10-question tests get a more lenient scale and pass at 5 stars (MG10 Decimal module and MG11 Fraction Division Test moved from 8 to 9). MK3 keeps its approved bands | 33 of 34 labs | `shared/engine/moduleStars.ts` |
| 2026-11-23 | MK2 rule decisions: 13 of 16 proposed rules added (2 and 9 on 2026-11-24), 3 declined | Builder + English guidelines | `reviews/MK2_AdditionSubtractionAndTeenNumbersLab/summary.md` (Rule decisions) |
| 2026-11-24 | Practice help ladder for every lab: hint opens on the 1st wrong try; "Show me" after the 2nd wrong try on a step (replaced "Show answer" after the 3rd for MG3+). A tapped "Show hint" now costs the star AND requires "Try one like it"; 2 wrong tries on a step require it in every lab. "Try one like it" is now required in every lab (builder, checker, fixer); MG3–MG9, MG11, MM1 still need it added. Voice reads a slash between words as "or" | All labs (engine); retry needs shell work in 9 levels | `shared/engine/StepProblem.tsx`, `shared/tts/mathSpeech.ts`; `reviews/MK3_MeasurementAndClassifyingLab/summary.md` (Rule decisions) |
| 2026-11-24 | Glossary board on All Levels (terms + levels that use them); updated at each Stage 6 | Admin page | `pages/admin-glossary/` |
| 2026-11-24 | Every Module Test passes at 5 stars (30 → 28, 25 → 23, 20 → 19, 15 → 14, 10 → 9). Students with a saved score below the new line no longer count as passed. MK3 not changed yet (user deciding separately) | 33 of 34 labs | `shared/engine/moduleStars.ts` |
| 2026-11-26 | Early-learner Tests fit the screen: MK2's landscape layout moved to `lab-base.css` `.lab-early` (plus picture-left layout), and `UnitTest` scrolls the whole question into view upright and sideways (fixed portrait in MK1, MK3, MK4, MG1, MG2 and a cut-off MG2 picture). Custom Practice steps can give their own wrong-try reason and clear it on the next tap. 6 MK4 rules added, 6 declined | MK1–MK4, MG1, MG2 (layout); engine (all labs, used by MK4 only) | `reviews/MK4_ShapesLab/summary.md` |
| 2026-11-28 | Floating number pad closes just after the click, so the first tap on Check is no longer lost | All labs with the floating pad | `shared/components/NumberPad.tsx`; `reviews/MG1_AdditionAndSubtractionWithin20Lab/all6-round-1-fixes.md` |
| 2026-11-28 | CFU "play the show-it after a right answer" option (`PlayShowOnRight` in `KCheck.tsx`, off by default). 5 builder rules + 3 English rules added from the MG1 all-6 review | MG1 on; other KCheck labs off until the user approves a rollout | `reviews/MG1_AdditionAndSubtractionWithin20Lab/summary.md` |
| 2026-11-28 | MG1 and MG2 swapped (Mr. Lee): Place Value to 120 is now MG1 (4 units) and comes first; Addition & Subtraction Within 20 is now MG2 (7 units) with Place Value's old Unit 5, Adding Ones to a Number, as Unit 7. Lab ids, folders and review folders renamed; lab order (LAB_NEEDS) updated; saved progress is read from the old ids (`utils/labRenames.ts`). Dated rows above keep the old names | MG1, MG2 (and MG3, MG5 needs) | `utils/levelSubsections.ts`, `utils/labRenames.ts`, `reviews/MG1_PlaceValueTo120Lab/`, `reviews/MG2_AdditionAndSubtractionWithin20Lab/` |
| 2026-11-29 | Rules from the MG2 Unit 7 review: ones next to sticks sit in a ten-frame (K–2); no final answer in a finished step's line, strip or caption before the last step (all grades); say the move, then ask "how many are left?" (K–2); the same pair in the other order is a repeat (all grades); English checklist: why-item choices tied to the same thing (all grades). Shared engine: optional `CustomStep.noHint` | Builder + English checklist; engine change used only by MG2 Unit 7 | `.claude/agents/math-lab-builder.md`, `.claude/reference/english-for-math/checklist.md`, `shared/engine/` |
| 2026-11-30 | 🔥 after the 5 stars in the unit list when the unit test is also passed (Mr. Lee). CFU "finish the problem": `TypeCheck` `then` adds follow-up steps on the right of the picture (rule added, all labs; used in MG2 Unit 7 Q2 and Q3). MG2 Unit 7 picture: number sentence grows one line per move (replaces the two step strips); Ones first Practice says each line in words | 🔥: 38 lab shells (not MG11 Geometry: no unit list stars). `then`: MG2 Unit 7 only so far | `shared/components/KCheck.tsx`, `shared/styles/lab-base.css`, `MG2/.../diagrams/BaseTenBlocks.tsx`, `.claude/agents/math-lab-builder.md` |
| 2026-11-30 | Shared button look (Mr. Lee): MG2's "try me" Explore buttons now in every lab via `<ExploreArea>` (glow K–5; MG11 Fraction ×÷ and MM1 raised look only). Button styles only in `lab-base.css`: removed 10 per-lab answer-button copies and 7 green "pressed" copies (all purple now); "Look here" button style moved out of inline code; read-aloud room under every tab panel; MG3 and MG4 get `lab-early` (K–1 sizes). MG1 Unit 2 CFU: 36 and 17 ask tens then ones on the right; new "What number is 4 tens and 3 ones?" | 38 lab-base labs (not MG11 Geometry, MG11 Powers of Ten) | `shared/engine/ExploreArea.tsx`, `shared/engine/tryMe.ts`, `shared/styles/lab-base.css`, `reviews/AllLabs_ButtonStyles/investigation-2026-11-30.md` |
| 2026-11-30 | "Finish the problem" audit fixes (Mr. Lee): button questions take follow-up steps too (`PickCheck` `then`), and each step can have its own "Look here" (`TypeStep.look`). MG2: Unit 1 check 3 (3 + 7, then where you land), check 5 (now typed, 16 − 4, then where you land), Unit 2 check 1 (6 + 9: 9 needs 1, then 15), Unit 3 check 4 (then how many shells she lost). "Look here" added to the follow-ups of MG1 Unit 2 and MG2 Unit 7 where safe. MG2 judgment calls wait for Mr. Lee | Shared CFU code (all labs); MG1 Unit 2; MG2 Units 1, 2, 3, 7 | `shared/components/KCheck.tsx`, `reviews/AllLabs_FinishTheProblem/audit-2026-11-30.md` |
| 2026-12-01 | "Finish the problem" judgment calls (Mr. Lee): follow-up steps can be button picks (`TypeStep.options`); a `PickCheck` picture can change on the first wrong tap. MK2 U3 check 3 → find the other way (twin now 7); MK3 U1 check 3 reworded ("as heavy as how many blocks"); MG1 U4 checks 3+4 merged (7 tens → 70 − 30 = 40), new check 94 / 114 vs 104 more/less, row-specific "go up/down one row" hints; MG2 U1–U3 stacked checks merged, U2 8 + 6 / 13 − 5 middle steps, U4 spread-out dots line up on the first miss, U5 make-10 checks and get-to-10 for 14 − 9 (new Explore example 13 − 6), U6 check 5 make-10 hint. MG2 U5 check 3 is now 6 + ☐ = 10 (was 6 + 3). New "Explore animation" column on this board (investigation in `AllLabs_ExploreAnimations/`). | MK2, MK3, MG1, MG2 | `AllLabs_FinishTheProblem/`, `AllLabs_ExploreAnimations/` |
| 2026-12-01 | Color-matched words + chunk by 5 (Mr. Lee, from MG1 Unit 2 "Build 70"): words and numbers for a part use the part's picture color in Explore, CFU and Practice (never Tests); groups of 6+ identical items in rows of 5. Done in MG1 (all 4 units; CFU feedback lines still plain, a shared KCheck change). **Other labs still need a pass for both rules.** Rule in math-lab-builder.md. | All labs (MG1 done) | — |
| 2026-12-01 | MG2 Unit 5 (Mr. Lee): Explore sections not yet opened glow with the try-me pulse; check 2 "same total" step reworded ("Before, you added 8 + 2 first. You got 14. …"); check 4 adds "You took 1 from the 7 to make 10. How many are left?" (6) before 9 + 7 = 16. | MG2 | — |
