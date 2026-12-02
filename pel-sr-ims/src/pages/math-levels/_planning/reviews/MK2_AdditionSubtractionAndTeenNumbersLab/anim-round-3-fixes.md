# MK2 Explore animations, round 3 (final) fixes (2026-12-01)

**Summary:** 9 fix items + Mr. Lee's Unit 5 decision: 10 Fixed, 0 Partly, 0 Needs decision, 0 Not fixed.
Verified: `npx tsc --noEmit -p tsconfig.app.json` exit 0; eslint on changed files 0 errors (17 old
warnings); `npx vite build` passes; `node scripts/english-check.cjs --grade K` flags nothing new
(the Unit 5 Key Idea it flagged was rewritten). No browser or device run, nothing heard.

## Items
| ID | Status | Change | Where |
|---|---|---|---|
| Decision C3-03 + E3-27 (Unit 5 adding counts on) | Fixed | Look here "Look here. Start at the blue dots. Count on."; Check 1 nudge "Start at 3. Count on.", new `why` for typing the start or only the new dots, show-it "start at 3. Count on: 4."; Check 3 (same two) show-it counts on from the first group; Explore Add and Same two Watch say "Start at 3. Count on." then only the new dots; Practice add and doubles Show me "Start at 3. Count on: 4, 5." (facts with 0 still count the dots); Key Idea "Try to know it. Or start at the first number. Count on." Answers and Test unchanged (Test hints only say "Try to know it."). | `FastFactsWithin5.tsx:39, 69-79, 110-115, 175-181, 251, 266, 313-334, 371-372, 449, 498` |
| E3-22 | Fixed | `useWatch` takes an optional `lead` line: said once, then the first counted item waits for it (3.2 / 2.6 / 2.1 s by speed). Unit 2 "More come": lead "Start at 6. Count on.", then "7.", "8.", "9." — 7 is no longer cut off. Unit 5 uses the same. | `diagrams/timing.ts:53-119`, `WordProblemsWithin10.tsx:177-189` |
| E3-23 | Fixed (shared) | K–1 typed steps use `s.diagnose?.(v) ?? EARLY_WRONG`, so a step's own message for a known slip reaches early learners. | `shared/engine/StepProblem.tsx:246-250` |
| C3-01 | Fixed | Unit 2 Check 1 `why`: 3 → "That is what she had. Count on 2 more."; 2 → "Those are the new ones. Start at 3. Count on." (as Unit 1 Check 1). | `WordProblemsWithin10.tsx:63-66` |
| C3-02 | Fixed | Unit 2 Key Idea: "Listen to the story. Look at the picture. More come? Start at what you have. Count on." | `WordProblemsWithin10.tsx:590-594` |
| E3-24 | Fixed | Look here "Look here. Start at the blue dots. Count on."; nudge shortened to "Start at the 3 blue dots. Count on." | `WordProblemsWithin10.tsx:37, 62` |
| C3-04 | Fixed | Unit 6 Look-here play (startAt) says only "Let's make 17." before the jump. | `diagrams/MovingPictures.tsx:62` |
| C3-05 | Fixed | Unit 2 add-to Show me hold `holdFor(b)`. | `WordProblemsWithin10.tsx:387` |
| E3-25 | Fixed | Unit 6 Check 4 show-its "Start at 10. Count on: 11, 12, 13. The ten comes first." (twin: 11, 12). | `TeenNumbers.tsx:104, 123` |
| E3-26 | Fixed | Vocabulary row 15 rewritten (Units 1, 2, 4, 5, 6 count-on lines). | `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md:15` |

## Newly heard wrong-answer messages after E3-23 (K–1 labs, Practice typed steps)
Every one was checked: short, plain, and none gives the answer.
- **MK2 Unit 4 Make 10** (`MakingTen.tsx:22`): "Stop at 10. How many numbers did you say?"; "N is the start. Count on to 10."
- **MG1 Unit 1 Counting to 120** (`CountingTo120.tsx:524`): "Count the other sticks too."; "Count just the sticks."
- **MG1 Unit 2 Tens and Ones** (`TensAndOnes.tsx:444, 478`): "That is backwards. Write the tens first."; "Each stick is 10. Count by tens."
- **MG1 Unit 4 Ten More, Ten Less** (`TenMoreTenLess.tsx:452`): "That moved by ones. Move by rows."
- **MG2 Unit 7 Adding Ones to a Number** (`AddingTwoDigitOneDigit.tsx:481, 500, 558, 574, 641, 714, 724`): "47 has 7 ones. Count the empty boxes." (repeats the number the student typed); "Count the empty boxes."; "6 fill the ten. Count the rest." (the number typed); "Count just the rest."; "Count all the ones."; "Don't forget the new ten."; "Count the sticks."; "Keep the bigger number whole." / "Start with the bigger number."; "Add 1 ten, not 1 one."; "Take 1 back. Don't add 1."
- MK1, MK3, MK4: no `diagnose` on typed steps; MG3/MG4 aren't early-learner shells. No Test file uses `diagnose`.
No message needed a change.

## Changed files
- Shared: `shared/engine/StepProblem.tsx` (all early-learner labs: MK1–MK4, MG1, MG2).
- MK2: `diagrams/timing.ts` (MK2 only), `diagrams/MovingPictures.tsx`, `units/WordProblemsWithin10.tsx`, `units/FastFactsWithin5.tsx`, `units/TeenNumbers.tsx`.
- Docs: vocabulary.md, LAB_STATUS.md (MK2 row + all-labs row), this file, `anim-summary.md`.

## Noticed, not fixed
- Unit 6 Practice "how many ones" Show me still counts the ones from 1 ("Count the ones: 1 … 7"); that question asks for the ones, so it fits, but a later round could check it against the count-on story.
