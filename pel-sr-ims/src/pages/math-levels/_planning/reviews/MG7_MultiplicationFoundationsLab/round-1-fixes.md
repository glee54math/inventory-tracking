# MG7 Multiplication Foundations: round 1 fixes

- **Lab:** MG7 Multiplication Foundations · **Round:** 1 · **Date:** 2026-12-06 · **Fixer:** Stage 5 run (Mr. Lee away; the lead's calls are in `round-1-merged.md`)
- **Input:** `round-1-merged.md` (51 items: Major 15, Minor 27, Polish 9).
- **Result:** 51 Fixed (C1-21's Test slot Skipped, as the merge decided). 0 Not fixed. 0 open.
- Paths are relative to `src/pages/math-levels/MG7/MultiplicationFoundationsLab/` unless they start with `shared/` or `_planning/`.

## Items

| ID(s) | Sev. | Status | What changed (file) |
|---|---|---|---|
| C1-01 | Major | Fixed | About half the draws are words only (`planVisual(..., { words })`; the picture comes with a miss, hint or Show me): U1 `groupsTotal` (new words draw "G bags. N in each bag.", up to 10 bags), U2 `arrayStory` ("in rows of C. There are R rows." half the time), `measureStory`, `timesAsMany`; U3 `turnIt`, `chooseCut`, `checkCut`; U4 strategy buckets; U5 `column` (the Test's words form), `evenOdd` (words draws use factors 2–9; the pairs picture wraps to rows of 4 bags), `twins`, `nines`. Brute force: `noPicAtAsk` 179–221 of 400 for each listed bucket. |
| C1-02 + X3 | Major | Fixed | Nothing a question asks is printed earlier in it or elsewhere in the sitting. U3 `sameTotalQuestion` (pick, then `R × C = ☐`), `turnRowsQuestion` (`C × R = ☐`); U5 `twinsQuestion` ("The twin of r × c is c × ☐." then `c × r = ☐`), `columnStepQuestion` (sequence form, no column name); U4 near facts (C1-18), easy facts (5s/10s, one step). `mfKit.tsx`: `printedFacts`, `askedFacts`, `newSitting`, `clashes`, `record`; `distinctQ` and `ModuleTest.tsx` `distinctWords` redraw a question that would print a product another question asks. Cross-question check: 0.0% of sittings in every Test and the Module Test (was 19–33%). |
| C1-06 | Major | Fixed | `groupsScene`: the "in each" labels are hidden until the bags are asked about; `full` shows the bags first ("G bags. How many in each bag?"), then labels and dots. Check Q1/Q3 and Practice plans ask on the right frames. |
| C1-07 | Major | Fixed | Distractors are the turned fact (N × G) and G + N everywhere: U1 `pickPicture` (two-picture form 40%, then `G × N = ☐`), `pickPictureQuestion` (two-picture form 50%), `whichMeansQuestion`, `fromEquation` ("What does G × N mean?"); U2 `eqPick`, `groupsPickQuestion`. |
| C1-09 | Major | Fixed | U2 Watch is 5 plates of 3 (= 15); Look here labels and preview follow. |
| C1-10 | Major | Fixed | `addMultStory(mult)` in `MultiplicationWordProblemsTest.tsx`: "more", "each" and plain stories on both sides, so no keyword decides; the two Test slots are one Add and one Multiply per sitting (`yesNoSlots`), each 51/49 over 10,000 sittings; Practice uses the same stories. |
| C1-13 + E1-02b | Major | Fixed | U3 `sameTotalProblem`: "Which is the same total as R × C?" (C × R / R × (C − 1) / C × C), then `C × R = ☐`. Turn it ends at the skip count. Check Q1: Yes/No "Does turning it change the total?", then "Skip count by 5s. 7 × 5 = ☐"; "So 5 × 7 = ☐" removed. |
| C1-14 + E1-04 | Major | Fixed | U3 `threeNumsProblem`: "Which two first?" buttons for the three pairs (ungraded; a non-2 × 5 pick hears "That works. 2 × 5 = 10 is easiest."); each path has its own steps and picture (`threeScene` default / `otherFirst` / `fivesFirst`). Hint "Find 2 × 5 first. It makes a ten." Test `threeNumsQuestion`: "Do a × 2 first. a × 2 = ☐", then the total. |
| C1-18 | Major | Fixed | U4 `nearMissProblem`: the strategy steps, then the claim (Yes/No), then the follow-up (No: "48 is 6 × ☐" / "☐ × 7" by the close fact; Yes: "6 × 8 has 1 more in each row. 6 × 8 = ☐"). Test near facts: `a × b = ☐` first, the claim as the follow-up. |
| C1-19 | Major | Fixed | `mfLogic.ts` `squareWay(a)`: the neighbor's start fact hint and Show me give the square's own strategy. |
| C1-20 | Major | Fixed | U4 Watch tabs "5 × 6: skip count the columns" and "10 × 6: 6 tens"; the 7 × 4 tab ends "3 rows: 2 rows and 1 more row." (`factScene` `tail`). 5s/10s are one step asked on `at.ask`. |
| C1-22 | Major | Fixed | `twinsScene` `hideAll`: only the two lit cells show "?", the value appears in the help frame. U5 `twinsProblem`: "r × c. Its twin is c × ☐." then `c × r = ☐` (hint: the fact's strategy). |
| C1-23 | Major | Fixed | U5 `evenOddProblem` picks odd or even first (50/50), then the pair. Brute force: odd 52%. |
| E1-01 | Major | Fixed · Lead's call (Mr. Lee away) | `pairsScene` rule line: "3 groups. 5 in each. Both are odd. One dot is left alone. Odd × odd is odd." Look here label "Explore: 3 groups of 5". |
| E1-02 (a, c, d) | Major | Fixed | U3 Check Q1 nudge "Look at the turned picture. Count the dots in one row."; Q4 why 410 "4 tens. Count by 10s, 4 times."; U4 Check Q2 why 60 "Count back 7 from 70." |
| C1-03 + X2 + X4 | Minor | Fixed | U2 `sizeFirst` and Check Q1 ask "What are the groups?"; `timesAsMany` asks "What does k times as many mean here?"; U4 copy steps merged into the next step (`factParts`). U2 Check typed share 4/10 = 40%. |
| C1-04 | Minor | Fixed | Bigger dot spacing and less margin in `turnScene`, `breakScene`, `spFor` (arrays/bags); side by side kept. See 820x1180 screenshots. |
| C1-11 + E1-28 | Minor | Fixed | U2 Check Q3 praise "Right! A group of 3 and a group of 6. Not the same size." |
| C1-12 + E1-24 | Minor | Fixed | `measureStory` step 1 "Skip count by Ls, one {thing} at a time. ☐", words 50%; Test "How many {unit} long are they in all?", `measureUnit` "Skip count by Ls. What do you get?" |
| C1-15 | Minor | Fixed | `drawTurn`: rows from 2, 3, 4, 5, 10 evenly, 6–9 in each row. |
| C1-16 | Minor | Fixed | `cutClaim` (U3 Test, used by Practice): a wrong claim loses a green or a pink row, half each; `breakScene` `short` greys the left-out row on the ask frame. |
| C1-17 + X1 | Minor | Fixed | U3 Key Idea "Break it apart: any cut works. Each part keeps all the rows. Cut after 5 is easy."; Test break slots use 2–3 rows and 4–6 rows; Check Q2 praise "Yes! Any cut works. Both parts keep all 4 rows." |
| C1-21 | Minor | Fixed (Practice) · Skipped (Test slot) · Lead's call (Mr. Lee away) | U4 `strategyProblem`: about a third of doubles / plus rows / 9s draws start with an ungraded "Which fact will you start from?" (`startChoices`: the short start and another; "That works too. 5 × 8 is shorter."), then the short way's steps. Test slot skipped as merged. |
| C1-24 | Minor | Fixed | U5 `ruleCheck`: a third are column claims ("every answer in the 4s column is even": Yes; odd columns: No with 2 × k or 3 × k as the follow-up). `nines`: "The digits of 72: 7 + 2 = ☐" in about half. Check Q2 Look here → the even example. |
| C1-25 + E1-26 | Minor | Fixed | U5 Test `oddOddRuleQuestion`: three forms ("An odd number times an odd number. Is the answer even or odd?" half the time; even × any; odd × even). |
| E1-03 | Minor | Fixed | `rowsW(n)` in U3 `cutClaim` and U4 stories/diagnose ("1 row"). |
| E1-04 | Minor | Fixed | "Turn it. Count the dots in one new row."; "1 row. How many dots are in it?"; "There are no rows. How many dots can there be?" |
| E1-05 | Minor | Fixed | "pair" → "two numbers" in U3 Look here, Watch (`threeScene`), Practice, Key Idea, Check Q4 nudge. |
| E1-06 | Minor | Fixed | U3 Check Q4 step: "Now do 4 × 2 first. Do you still get 40?" |
| E1-07 | Minor | Fixed | `groupsScene` speak: "…We write it with the times sign. We say G times N." |
| E1-08 | Minor | Fixed | U1 Practice step 3 and Test `groupsWriteQuestion`: "How many groups?" |
| E1-09 | Minor | Fixed | U1 `groupsTotal` diagnose lines (round-1 English wording). |
| E1-10 | Minor | Fixed | U4 "Facts that are close get mixed up. Check {who}'s answer."; diagnose "X is the answer to a fact close by. Use the steps."; Check Q4 "Watch: 6 × 8 = 48. Close facts get mixed up." |
| E1-11 | Minor | Fixed | U4 Check Q2 nudge "Start at 70. Take away 7." |
| E1-12 | Minor | Fixed | `pairsScene` result "3 × 5 = 15. So 15 is odd."; U5 Practice and Test "says the answer to G × N is …". |
| E1-13 | Minor | Fixed · Lead's call on "half as many" | "Most answers have a twin. So there are fewer facts to learn."; Look here "Look here. The twin is across the line."; story "Most answers in the table have a twin."; Key Idea "Most answers have a twin across the line." "Half as many" removed. |
| E1-14 | Minor | Fixed | `twinsScene` "The first number is down the side. The second number is across the top." |
| E1-15 | Minor | Fixed | Twins Watch starts "This is a times table. Each box holds a times fact."; "times table" in `vocabulary.md`. |
| E1-16 | Minor | Fixed | U5 `nines` at 1 × 9: "Add 1 ten. 9 and 1 ten." |
| E1-17 | Minor | Fixed | `shared/components/FactWarmup.tsx`: start line and end-card lines are `<ReadAloud>`; the timer is `data-tts-skip`; the facts stay silent. |
| E1-18 | Minor | Fixed | `shared/engine/factWarmup.ts` new `clockWords(ms)` ("42 seconds", "1 minute 5 seconds") on the student cards; `clock()` unchanged for the report. |
| E1-19 | Minor | Fixed | `_planning/Grade-3/MultiplicationFoundationsLab/vocabulary.md` rewritten in the builder format (units, shell, avoided words, findings; "From MG5" sources). |
| C1-08 | Minor | Fixed | U1 Test: `distinctQ(..., { pairs: true })`, no factor pair twice in a sitting (0 / 10,000). |
| C1-05 + X5 | Polish | Fixed | Neutral picture labels ("Bags of dots", "An array of dots", "An array of dots, cut in two parts", "Trays of dots", "A times table", "Groups of dots in pairs"…); pictures carry an `id` for the no-repeat key. `plan.md` gets the 3A order and titles. |
| C1-26 | Polish | Fixed · Lead's call (Mr. Lee away) | `warmupSummary`: misses plus facts at or over `FACT_KNOWN_MS`, slowest first; empty → "Every fact was right and fast. Great work!" |
| E1-20 | Polish | Fixed · Lead's call (Mr. Lee away) | Start card "10 facts. A clock will time you. Go fast, and get them right."; countdown kept. |
| E1-21 | Polish | Fixed | "Each column has 5." in `mfLogic.ts` and `mfScenes.tsx`; "Skip count by 5s, 7 times."; "Double it: 2 more rows, 14 more." |
| E1-22 | Polish | Fixed | Home "Find equal groups in word problems." (`MG7_MultiplicationFoundationsLab.tsx:135`) |
| E1-23 | Polish | Fixed | U2 "Each box holds…" (type, title, Watch tab "Each bag holds 10"); U5 "Even or odd? Check it." |
| E1-25 | Polish | Fixed | U5 Check Q4 "Watch: 7 + 2 = 9. The digits of a 9s answer add to 9." |
| E1-27 | Polish | Fixed | U1 Key Idea "Equal groups each have the same number of dots." |

## Shared files (see `MG7_COORDINATION.md`)

`shared/components/FactWarmup.tsx`, `shared/engine/factWarmup.ts`: additive only (new export `clockWords`; props and other exports unchanged; CRLF kept). Division imports `FactWarmup` and `DotFrames` unchanged. Line moved to Done.

## Checks

- **Type-check** (`npx tsc --noEmit -p tsconfig.app.json`): clean (0 errors). During the run, the Time builder's open `LinePlotsWithFractionalData.tsx` had a parse error for a while (not ours, not touched); the final run is clean.
- **ESLint** (lab folder, shell, FactWarmup, factWarmup): 0 errors, 44 warnings (all `react-refresh/only-export-components`, as before).
- **`npx vite build`:** passes (built in 32 s; an earlier try failed only on the Time lab file above while it was mid-edit).
- **English check** (`node scripts/english-check.cjs --grade 3`, lab + shell + FactWarmup): 539 strings, 0 over the length limit, 42 flags: "in all" / "mean" traps in word problems (taught), "times as many" (decision 8B), "pair up" in the even/odd rule (from MG5), echo diagnoses, plural guesses. None new from the round-1 text.
- **Brute force** (`brute.tsx` 2,000 draws per bucket, 10,000 sittings per Test; `cross.tsx` 20,000 sittings):
  - A later question's product printed earlier in the sitting: 0.0% in all 6 Tests and the Module Test (was 19–33%).
  - Answer printed in its own question: U4 Test 2.00 → 0 per sitting; U3 2.10 → 1.10, U5 2.00 → 1.25, Module 2.49 → 1.00. What is left is the concept itself, not a product: the turned row count ("3 rows of 8. Turn it. Now it is 8 rows of ☐." = 3), the twin's other number ("The twin of 6 × 7 is 7 × ☐." = 6) and a column's step (first number of the sequence).
  - Answer spread: U5 even/odd "odd" 52% (was 11%); Yes/No and Add/Multiply slots 49–51%; U3 `drawTurn` top rows answer 20% (was 49% "5"); U1 Test factor pair twice 0 / 10,000.
  - Words-only share at the ask: 179–221 of 400 in every C1-01 bucket.
- **Screenshots** (headless Edge, 820x1180 and 1180x820, `screenshots/r1_*`): 34 files `r1_{size}_{screen}.png`: home, U1 Explore (bigger dots), U3 Explore, U3 "Which two first?" before and after a pick, U3 "Which is the same total", U3 "Does it work?", U4 Explore and the new 5 × 6 / 10 × 6 Watch tabs, U4 "Which fact will you start from?", U4 close facts, the Fact Warm-up start card, U5 Explore, U5 twins Watch ("This is a times table…"), U5 twins Practice (hidden table), U5 column words form, U5 column claim. Harness `wfh-mult/` deleted; its server stopped.
- **Fixes found while looking at the screenshots:** the near-fact story never named the fact before the steps ("Start with 5 rows. 5 × 8 = ☐" with no 6 × 8 in sight); it now says "Find 6 × 8. Then check Kai's answer. Facts that are close get mixed up." The column-claim story repeated its title; it now says "A whole column of the times table. Check one answer."

## For Stage 6

- The proposed rules in `round-1-merged.md` (2 builder, G-1/G-2/G-3) are not applied.
- `UnitTest.tsx` "← Back" from a follow-up to part 1: C1-18's Test design (type the fact, then judge the claim) and the U3 sameTotal pick rely on part 1 staying answered.
- Vocabulary: feet / inches (Unit 2) come from MG5 Measurement, which is not in this lab's `LAB_NEEDS` (lead-only file).
