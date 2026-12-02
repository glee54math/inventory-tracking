# MK2 Units 2, 3, 5 moving pictures: round 1 fixes (2026-12-02)

## 1. Summary
14 items: **13 Fixed, 1 Fixed by the closest change (C1-06), 0 Needs decision, 0 Not fixed.** Both of Mr. Lee's decisions are in. Nothing seen in a browser or heard; not committed.

## 2. Items
| ID | Status | What changed | Where |
|---|---|---|---|
| C1-01 (decision 1) | Fixed | "Two colors" counts on everywhere: CFU check 3 is now "4 are blue. 3 are orange." (blue = the start, as in all MK2), show-it "start at 4. Count on: 5, 6, 7." with the 4 marked; nudge/why count on; Look here "Start at the blue dots. Count on."; try-it numbers the orange dots on from the blue; Practice hint + Show me count on (`holdFor(b)`); Test hint `Start at ${a}. Count on.`; Key Idea "More come, or two colors? Start at the blue. Count on." New carousel example "Two colors": 6 blue + 3 orange already together, ring, "Start at 6. Count on." 7, 8, 9, "6 + 3 = 9." (`JoinStoryPlayer together`), with the `u2-together` spot | `WordProblemsWithin10.tsx` CFU 3, `WatchCarousel`, try-it, Practice `putTogetherTotal`, keyIdea; `WordProblemsWithin10Test.tsx:73`; `StoryPlayers.tsx` `JoinKind "together"` |
| E1-02 (decision 2) | Fixed | `CompareStepPlayer` rewritten with its own dots: before, the shorter row is spread to the longer row's length; on "Line them up." it slides into line; pairs numbered 1…n; extras ringed in violet | `StoryPlayers.tsx` `CompareStepPlayer` |
| E1-01 + C1-07 | Fixed | Pair-count steps speak only the number ("1." "2." …); "Line them up." said once | `CompareStepPlayer` `StepSay speak` |
| E1-03 | Fixed | "More come" Look-here play starts at step 2 ("2 more come.") | `WordProblemsWithin10.tsx` carousel `lookFrom: 2` |
| E1-04 | Fixed | Unit 5 take-away Look here: "Look here. Count the dots left." | `FastFactsWithin5.tsx:42` |
| C1-02 | Fixed | Missing part: Practice hint "Start at 3. Count on to 7.", Show me "Start at 3. Count on: 4 … 7. That is 4 orange." with the start marked; Explore try-it numbers the orange on from the blue, line "Start at 3. Count on to 7." | `WordProblemsWithin10.tsx` `putTogetherAddend`, try-it `missingPart` |
| C1-03 | Fixed | Captions color their numbers and names (start blue, new orange, total violet; names in their row color); counted lists plain | `StoryPlayers.tsx` (all three players) |
| C1-04 | Fixed | Chunk by 5: a 12 px gap after every 5th dot in `JoinStoryPlayer` rows, `MoveDotPlayer` trays and `CompareStepPlayer` rows; boxes and trays widened to fit | `StoryPlayers.tsx` `chunk()` |
| C1-05 | Fixed | LAB_STATUS MK2 animation cell: "Partial: carousels in all 6 units, Units 2, 3, 5 in review", still-picture ideas listed | `LAB_STATUS.md` MK2 row |
| C1-06 | Fixed (closest change) | The carousel doesn't count a part, so pointing Check 1 at it wouldn't teach the step. Instead the try-it spot it already points at now numbers the orange part 1…n and says "Count the orange dots. 9 is 2 and 7." (the curriculum report's own fix) | `DecomposingNumbers.tsx` `u3-split` |
| C1-08 | Fixed | Unit 5 take-away example 4 − 3 → 3 − 2 | `FastFactsWithin5.tsx` carousel |
| E1-05 | Fixed | Unit 3 key line ends "Many ways make 8!" | `DecomposingNumbers.tsx` carousel |
| E1-06 | Fixed | Key lines follow the play order: "Start at 2. Count on. 2 + 1 = 3." · "3 dots. Take away 2. 3 − 2 = 1." · "9 dots. Take away 3. 9 − 3 = 6. 6 are left." | `FastFactsWithin5.tsx`, `WordProblemsWithin10.tsx` |
| E1-07 | Fixed | aria-label and the before caption use dot/dots by count | `StoryPlayers.tsx` |

## 3. Changed files
- `MK2/.../diagrams/StoryPlayers.tsx` (MK2 only; no shared files changed, so MG1/MG2 unaffected)
- `MK2/.../units/WordProblemsWithin10.tsx`, `WordProblemsWithin10Test.tsx`, `DecomposingNumbers.tsx`, `FastFactsWithin5.tsx`
- `_planning/reviews/LAB_STATUS.md`, `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md`, `admin-glossary/glossaryData.ts` ("Spread-out dots" levels + MK2 Unit 2)

## 4. New or changed student text
- U2 CFU 3: "A jar has marbles. 4 are blue. 3 are orange. How many in all?"; nudge "Start at the 4 blue marbles. Count on."; why 4 "That is the blue. Count on the 3 orange too.", 3 "That is the orange. Start at 4. Count on."; show "Watch and listen: start at 4. Count on: 5, 6, 7."; praise "Yes! 4 + 3 = 7 marbles."
- U2 Look here (two colors): "Look here. Start at the blue dots. Count on."
- U2 carousel "Two colors": "6 blue. 3 orange." "Start at 6. Count on." 7, 8, 9 "6 + 3 = 9."; key line "6 blue. 3 orange. Start at 6. Count on. 6 + 3 = 9."
- U2 Who has more: before "Zoe has 7. Ben has 4." (unchanged words, now colored)
- U2 try-its: "Start at {a}. Count on. {a} + {b} = {t}." (two colors); "Start at {b}. Count on to {a}. {a} − {b} = {left}." (missing part)
- U2 Practice: two colors hint "Start at {a}. Count on.", Show me "Start at {a}. Count on: …"; missing part hint "Start at {a}. Count on to {total}.", Show me "Start at {a}. Count on: …. That is {b} orange."
- U2 Key Idea: "Listen to the story. Look at the picture. More come, or two colors? Start at the blue. Count on."
- U2 Test (two colors) hint: "Start at {a}. Count on."
- U3 try-it: "Count the orange dots. {total} is {a} and {b}."; carousel key line "… Many ways make 8!"
- U5: Look here "Look here. Count the dots left."; key lines "Start at 2. Count on. 2 + 1 = 3." and "3 dots. Take away 2. 3 − 2 = 1."

## 5. Verification
- `npx tsc --noEmit -p tsconfig.app.json`: pass (exit 0).
- eslint on the 5 changed source files: 0 errors (17 warnings, all pre-existing kinds).
- `npx vite build`: pass.
- Test/unit import check: the Test file still imports only `../diagrams`, `labHelp`-style helpers and words.
- `node scripts/english-check.cjs --grade K`: 0 over the limit; 3 flags, all older Practice lines ("Whose row is longer?", "How many in all?").
- Generators: ranges unchanged; the new Show me lines use `countList(a + 1, total)` with b ≥ 1 in both buckets.
- Browser / speech: not run (no harness). Not seen or heard.

## 6. Noticed, not fixed
- Unit 5 "Now you try" take-away still opens on 4 − 3 (`START.sub`, `FastFactsWithin5.tsx:157`), in the Check's 4 − 1 family; not in the fix list.
- Unit 2 still-picture ideas (Missing part) and the Unit 3/5 still-picture spots remain still (accepted for now in C1-02/C1-05).
