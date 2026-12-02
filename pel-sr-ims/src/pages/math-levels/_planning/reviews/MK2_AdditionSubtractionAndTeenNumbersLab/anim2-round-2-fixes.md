# MK2 Units 2, 3, 5 moving pictures, round 2 fixes (2026-12-02)

## 1. Summary
13 rows in `anim2-round-2-merged.md`: **13 Fixed**, 0 Partly fixed, 0 Needs decision, 0 Not fixed.
Mr. Lee's request (Unit 2 Check 4 "how many more" + the Explore compare example counting the
extras) is in.

## 2. Items
| ID | Status | What changed | Where |
|---|---|---|---|
| (request) Check 4 | Fixed | After the right pick, a typed step on the right: "Mia has how many more than Theo?" → 2. Picture: rows lined up (ask), Mia's extras ringed (wrong), counted 1, 2 one a second (show), numbered (done). Nudge "Look at the extras. Count them."; why 5 / 3 / 8 as agreed; show "Count the extras: 1, 2."; praise "Yes! Mia has 2 more."; look "Look here. Count the extras." The twin is now Ana 8 / Leo 2 (was 6 / 2: its 4 extras matched Check 2's answer 4) with its own step → 6. No other Check answer is 2 or 6 (5, 4, 7). | `units/WordProblemsWithin10.tsx` `howManyMore`, `ExtrasRows` (~:55–100), Check 4 `then` / `twin.then` (~:170) |
| (request) Explore compare | Fixed | "Who has more?" (Zoe 7, Ben 4) gains: after "Look at the extras. Zoe has more." the pair numbers clear and the extras are counted ("Count the extras. 1." then "2." "3.", only the newest number spoken after the first), then "Zoe has 3 more." Key line: "Line them up. Zoe has more. Zoe has 3 more." The step's Look here (`u2-extras`) plays this example from the ring step (`compareExtrasStep` = step 5), so it reaches the count in about 3–5 s. | `diagrams/StoryPlayers.tsx` `CompareStepPlayer`, `compareExtrasStep`; `WordProblemsWithin10.tsx` WatchCarousel compare example |
| (shared, for the request) | Fixed | `ExploreCarousel` example option `moreSpots: { spot, lookFrom }[]` (opt-in): more Look-here ids on one example, each with its own start step; rendered as nested spots around the example. Examples without it behave as before (MG1, MG2, MK2 Units 1, 4, 6 unchanged: `lookFrom` still comes from the matched spot). | `shared/anim/ExploreCarousel.tsx` |
| C2-01 | Fixed | Missing part step: orange dots stay ringed during Show me; hint "Start at A. Count on to T on your fingers."; `diagnose`: typing the total "T is all of them. How many are orange?", typing the blue "A are blue. How many are orange?" (is/are by number). | `WordProblemsWithin10.tsx` putTogetherAddend |
| C2-02 | Fixed | Unit 5 take-away example 3 − 1 = 2 ("3 dots. Take away 1. 3 − 1 = 2."), so "Count the dots left" counts 2. | `units/FastFactsWithin5.tsx` WatchCarousel |
| C2-03 | Fixed | Unit 5 "Now you try" take away opens on 3 − 2; comment updated. | `FastFactsWithin5.tsx` `START.sub` |
| C2-04 | Fixed | Lines under the join pictures color the total violet (`JT`): Unit 2 More come and Two colors, Unit 5 Add. | `WordProblemsWithin10.tsx`, `FastFactsWithin5.tsx` |
| C2-05 + E2-08 | Fixed | Unit 2 Key Idea: "Listen to the story. Look at the picture. To add, start at the blue dots. Count on. To take away, count the dots left. To find who has more, line them up. Look at the extras." (no either/or question). | `WordProblemsWithin10.tsx` keyIdea |
| English picture finding | Fixed | Two colors: the orange dots start inside the box in the before frame too. | `StoryPlayers.tsx` JoinStoryPlayer |
| E2-09 | Fixed | Two colors caption "6 are blue. 3 are orange." (is/are by number) and its key line. | `StoryPlayers.tsx` joinSteps; WatchCarousel |
| E2-10 | Fixed | Check 3 why for 4: "That is the blue. Start at 4. Count on." | `WordProblemsWithin10.tsx` Check 3 |
| E2-11 | Fixed | Missing part Show me ends "4 are orange." | `WordProblemsWithin10.tsx` putTogetherAddend |
| E2-12 | Fixed | Unit 3 Look here: "Look here. Count the orange dots." | `units/DecomposingNumbers.tsx` LOOK.split |
| E2-13 | Fixed | Unit 3 "4" key line ends "Many ways make 4!" | `DecomposingNumbers.tsx` WatchCarousel |

## 3. Changed files
- `shared/anim/ExploreCarousel.tsx` (**shared**, opt-in `moreSpots`; used by MG1, MG2, MK2: no change for them)
- `MK2/.../diagrams/StoryPlayers.tsx`, `MK2/.../diagrams/index.ts`
- `MK2/.../units/WordProblemsWithin10.tsx`, `FastFactsWithin5.tsx`, `DecomposingNumbers.tsx`
- Docs: `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md` ("how many more" row and note 2), `_planning/reviews/LAB_STATUS.md` (MK2 row), `admin-glossary/glossaryData.ts` (Finish the problem levels: MK2 Units 2 and 3)

## 4. New or rewritten student text
- Check 4 step: "Mia has how many more than Theo?"; "Look at the extras. Count them."; "That is all of Mia's. Count just the extras."; "That is Theo's. Count Mia's extras."; "Don't add. Count the extras."; "Count the extras: 1, 2."; "Yes! Mia has 2 more."; twin "Ana has 8. Leo has 2. Who has more?", "Ana has how many more than Leo?" (and the same lines with Ana / Leo, 8, 2, 10); "Look here. Count the extras."
- Explore compare: "Count the extras: 1, 2, 3" (spoken "Count the extras. 1." then "2." "3."), "Zoe has 3 more."; key line "Line them up. Zoe has more. Zoe has 3 more."
- Two colors: "6 are blue. 3 are orange."
- Missing part: "Start at A. Count on to T on your fingers."; "B are orange."; "T is all of them. How many are orange?"; "A are blue. How many are orange?"
- Unit 2 Key Idea (above). Check 3: "That is the blue. Start at 4. Count on."
- Unit 3: "Look here. Count the orange dots."; "… Many ways make 4!"
- Unit 5: "3 dots. Take away 1. 3 − 1 = 2."

## 5. Verification
- `npx tsc --noEmit -p tsconfig.app.json`: pass (exit 0).
- eslint on the changed files: 0 errors (21 warnings, react-refresh only; `compareExtrasStep` adds one).
- `npx vite build`: pass.
- `node scripts/english-check.cjs --grade K`: 0% over length. One new flag: "N has how many more than N?" (echo-question) is Mr. Lee's requested wording, kept. The other flags are older lines.
- Generators: only text and `diagnose` changed in the missing-part step (no number ranges changed); `diagnose` never fires on the right answer.
- Browser / spoken checks: not run (headless screenshots are blank in this setup). Needs a look on screen: the Check 4 step's picture and count, the compare example's extras count and its Look-here start, the Two colors before frame.

## 6. Noticed, not fixed
- Practice "Who has more?" (compareDifference) still never asks how many more (user decision D1: Practice/Tests unchanged). The CFU now asks it as a follow-up step, so a student meets it first in the Check; the Explore example teaches it. Next round can judge whether that is enough.
- `CompareRows` (Practice) and `ObjectGroup` rows (Check) are two compare pictures in one unit (older; not from this round).
