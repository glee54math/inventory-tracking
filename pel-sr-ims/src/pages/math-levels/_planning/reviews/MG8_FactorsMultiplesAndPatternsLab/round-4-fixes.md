# MG8 Factors, Multiples & Patterns: round 4 fixes (Mr. Lee's own test, 2026-12-15)

Fix list: `round-4-mrlee-merged.md` (26 items, decisions D1 to D4). Screenshots are in `screenshots/round-4-fixes/`. Each name ends in `-820x1180.png` and `-1180x820.png`. Item 22 also has all 6 sizes.

## Summary
- **Fixed:** 25 of 26. **Partly:** 1 (item 26, the wrong-answer walk: done for every Check step and every Practice kind; Test questions keep their one end-of-test Check, by design).
- **D1 stop rule everywhere** in Units 2 and 3. The rule is "Stop when the other number is one you already tried." It is in the Watch, Key Idea, hints, Show me, the Checks, Practice, the Unit Tests and the Module Test. Student text has 0 hits for "times itself", "past n", "other half", "the middle" or "the square" in 3,000 draws per kind and 20,000 Test sittings.
- **Root cause of the stray Look here ring (items 2 and 25):** a shared CSS rule fixed in `lab-base.css`. It affects every lab with a one-line equation step, and the ring now sits on the picture.
- **Shared changes:** all additive and opt-in, logged in `SHARED_FIXES_LOG.md` (2026-12-15):
  - `CellsStep.tapCheck` and `BoardCheckStep.tapCheck`
  - `TypeStep.pair`
  - `ChoiceStep.why`
  - the no-picture "Not yet. Try again." line
- **Checks pass:**
  - tsc is clean, eslint has 0 errors, and `vite build` works.
  - Brute force is clean.
  - CDP walks at 6 sizes: the question column never jumps, and the Look here ring is always inside the picture.
  - Nothing is clipped, except one older layout issue in Unit 1 Practice (see "Noticed, not fixed").

## Item table

| # | Status | What changed | Screenshot(s) | Click path |
|---|---|---|---|---|
| 1 | Fixed | "45 ÷ 6 = ☐ R ☐": both parts are boxes (`TypeStep.pair`), and wrong answers get their own messages (see the table below). | `01-u1-check-45div6-1-ask`, `-2-miss1`, `-3-miss2`, `-4-right` | Unit 1 → Check → Q2, part 4 |
| 2 | Fixed | Root fix in `lab-base.css` (has-eq-step picture is `position: relative`). The ring and badge wrap the picture, inside its column. | `02-u1-past-1-miss-lookhere` | Unit 1 → Practice → Past the times table → tap the wrong Yes / No |
| 3 | Fixed | The Watch groups lines fit at all 6 sizes (shorter lines, scene width). No clipped text. | `03-u2-watch-72-end` | Unit 2 → Explore → Watch, the 72 example, last step |
| 4 | Fixed | A ✓ / ✗ / 🛑 tap is checked at once (`tapCheck`). Enter in a typed box goes to the next empty box or checks. Check is hidden on tap lines and kept for the Count and All factors lines. Tests are unchanged. | `04-u2-check-tap-right`, `04-u2-check-tap-wrong`, `04-u2-check-typed-wrong`, `04-u2-prac-1-start` … `-4-line-done` | Unit 2 → Check → the factor list; Unit 2 → Practice → Find all factor pairs |
| 5 | Fixed | Vocab-first items: "2 × 9 = 18. 2 and 9 are a ☐ of 18." (factor pair / multiple), with "factor pair" colored. Easy first item: "6 = 1 × 6 and 6 = 2 × 3. 6 has ☐ factor pairs.", with the pairs shown. | `05-u2-check-vocab-1-ask`, `-2-miss`, `05-u2-check-6pairs-1-ask` … `-3-miss2` | Unit 2 → Check → Q1 |
| 6 | Fixed | The Watch ends the list by counting pairs one by one. Q2 starts with an easy number (20). The show-it and Look here point at the counting frame. | `06-u2-check-list20-1-start`, `03-u2-watch-72-end` | Unit 2 → Check → Q2 |
| 7 | Fixed | D1 everywhere in Unit 2. The 72 Watch ends: "Try 9. 72 ÷ 9 = 8. 8 was already tried. Stop." A ✓ on the partner line is still accepted (C3-06). Practice pools: every list is 10 lines or fewer. | `07-u2-prac-5-stop-early`, `03-u2-watch-72-end` | Unit 2 → Practice → Find all factor pairs → stop too early |
| 8 | Fixed | All factors gets its own message for each common wrong answer: "7 × 7 uses 7 twice. Write 7 only once." It also covers a repeat, missing 1, missing n, wrong order, and a ✗ number included. | `08-whole49-1-repeat` | Unit 2 → Practice → whole list board (49) → type 1, 7, 7, 49 |
| 9 | Fixed | Unit 3 Check Q2 is now 29, in D1 words: 29 ÷ 3 = ☐ R ☐ → "We tried 2, 3, 4 and 5. Now try 6. 29 ÷ 6 = ☐ R ☐" → "Is 4 a number we already tried?" (Yes). Look here points at the Unit 2 stop frame. | `09-u3-check-29-1-ask` … `-5-right` | Unit 3 → Check → Q2 |
| 10 | Fixed | The sieve's picture column is always there with the chart. The question column x stays put in every state (x 836 / 739 / 714 at 1366 / 1180 / 1133). | `10-sieve-1-start`, `10-sieve-2-step1-miss`, `10-sieve-7-try-like-it` | Unit 3 → Practice → Sieve |
| 11 | Fixed | The chart, with every cross-out so far, stays for the whole problem, including the count step (`sieveVisual`). | `11-sieve-3-count-ask`, `11-sieve-6-done` | Unit 3 → Practice → Sieve → count step |
| 12 | Fixed | On a count miss, Look here rings the numbers not crossed out ("Count these."). On the 2nd miss, Show me counts them one by one. | `12-sieve-4-count-miss1`, `12-sieve-5-count-showme` | Unit 3 → Practice → Sieve → wrong count twice |
| 13 | Fixed | "Ben says 59 is prime. Is Ben right?" The steps are "Try 7. 59 ÷ 7 = ☐ R ☐", then "Try 8. Is 8 a factor of 59?", then "59 ÷ 8 is about 7. Was 7 already tried?", then the result. The try list (Try 2 … Try 8, no evens skipped) is always in the picture column. A composite draw (57) asks "57 = 3 × ☐". | `13-ben59-1-start` … `-7-done`, `13-ben57-1-start` … `-5-done`, `13-ben-8-try-like-it` | Unit 3 → Practice → Is Ben right? |
| 14 | Fixed | "Look at the diagram and try again." shows only when a picture with content is on screen. Otherwise the line is "Not yet. Try again." (`StepProblem.tsx`, `hasVis`). | (no screenshot; every lab-8 kind now has a picture when the line shows) | Any Practice step with no picture → wrong answer |
| 15 | Fixed | Each term has its place under it: "1st 2nd 3rd …" (small, grey). | `15-u4-check-q2-labels` | Unit 4 → Check → Q2 |
| 16 | Fixed | "The 6th term is ☐": the picture shows terms to the 4th (18), a blurred 5th, a "?" box labeled 6th, and two +5 arcs (`farFrames`). | `16-u4-check-6th-1-ask` … `-3-miss2` | Unit 4 → Check → Q2, part 3 |
| 17 | Fixed | The table shows only the stages asked so far. The Stage 10 column comes in with its own question. | `17-u4-check-stage5-1-ask`, `17-u4-check-more-1-ask` | Unit 4 → Check → Q3 |
| 18 | Fixed | Step-up: Stage 5, then "Stage 10 is Stage 1 plus ☐ more stages.", then the formula with 3 in blue and 9 × 2 in orange. | `18-u4-check-stage5-2-miss`, `18-u4-check-more-2-miss`, `18-u4-check-formula-1-ask`, `-2-miss`, `18-shape-2-more-miss`, `18-shape-3-formula-miss` | Unit 4 → Check → Q3; Practice → Growing shape |
| 19 | Fixed | Ungraded "Want to see how 3 + 9 × 2 works?" Yes / No. Yes builds the rows "Stage s: 3 + 2 + … = 3 + (s − 1) × 2", with orange 2s, up to Stage 10. It appears in the Check, in Practice and in the Watch (`buildFrames`, `SeeHow`). | `19-u4-check-seehow-1-ask`, `-2-play`, `19-shape-4-seehow-ask`, `19-shape-5-seehow-play` | Unit 4 → Check → Q3 after Stage 10; Practice → Growing shape |
| 20 | Fixed | When the start equals the step, the steps are "Stage 10 is ☐ groups of 4" and then "Stage 10 = 10 × 4", taught in a Watch frame. About half of draws are this case (bf2: 49% / 51%). | `20-shape-same-1-start` … `-4-done` | Unit 4 → Practice → Growing shape (start = step) |
| 21 | Fixed | Is Sam right?: the next term is asked first, then the far term with the terms shown. Hint: "Write the terms in order: 2, 6, 10, ☐…". | `21-sam-1-next-ask`, `21-sam-2-far-ask`, `21-sam-3-far-miss` | Unit 4 → Practice → Is Sam right? |
| 22 | Fixed | Terms of 10 or more are drawn as tens sticks plus the ones dots, with "9 tens, 1 one". 0 ones: "There are 0 ones. Every ten is pairs." The sticks were narrowed (3 px), so 5 two-digit terms fit with no sideways scroll at every size (checked: scrollWidth = clientWidth at all 6). | `22-continue-1-tens-sticks` (6 sizes) | Unit 4 → Practice → Continue the pattern (start ≥ 90) → miss |
| 23 | Fixed | Reasons are asked. Double: "A double is always ☐." → "Even ± n is always ☐." → the answer. Sums: "odd + odd" kind pick → "X + Y is always ☐." → the sum. Each step has its own messages. | `23-double-1-double-miss`, `23-double-2-evenplus-ask`, `23-sums-1-kinds-ask` … `-3-rule-ask` | Unit 4 → Practice → Double, then add; Odd or even sums |
| 24 | Fixed | Way 2 says what it is: "Way 2: use the odd, even pattern." It shows the first 4 terms colored odd / even and never colors the 12th. It asks "Is 2 odd or even?" first, then the switch rule, then the 12th term. | `24-compare-1-way2-ask`, `24-compare-2-way2-miss` | Unit 4 → Practice → Compare ways → finish way 1 |
| 25 | Fixed | Same root fix as item 2. The ring wraps only its target, inside the picture column. With an empty picture there is no ring. | `25-shape-1-miss-lookhere` | Unit 4 → Practice → Growing shape → wrong Stages 2–4 |
| 26 | Partly | The wrong-answer walk was done for every Check step and every Practice kind: the 1st miss, the 2nd miss, Show me and Try one like it were screenshotted in items 1, 4, 5, 9, 12, 13, 16, 18, 20, 23 and 24. Tailored messages are in the table below. The Unit and Module Tests keep one end-of-test Check, with no per-answer feedback (Test rule). | see the items above | — |

## Wrong answers given their own feedback

| Where | Wrong answer | Feedback now |
|---|---|---|
| U1 Check 45 ÷ 6 = ☐ R ☐ | 7 R 42 | 42 is 6 × 7. How many are left over? |
| | 7 R 6 / 6 R 9 | The remainder must be less than 6. (6 R 9: One more group of 6 still fits.) |
| | 8 R 0 / 8 R 3 | 6 × 8 = 48. That is more than 45. |
| | 7 R 2 | Count on from 42 to 45. |
| U2 Check Why stop at 7? 40 ÷ 7 | 6 R 2 | 7 × 6 = 42. That is more than 40. |
| | 4 R 12 / 5 R 7 | The remainder must be less than 7. (One more group of 7 still fits.) |
| | 5 R 3 | 7 × 5 = 35. Count on from 35 to 40. |
| | 5 R 0 | 7 × 5 = 35, not 40. Something is left over. |
| U2 Check 6 has ☐ factor pairs | 4 / 1 / 3 | 4 is the number of factors … Count the pairs. / Look again. 2 × 3 = 6 is a pair too. / Count again: 1 and 6, then 2 and 3. |
| U2 Check vocab picks | multiple / products / factor | One line each on what a factor, a product and a multiple are (FactorPairs.tsx 131–160, 266–293). |
| U2 list lines (Practice + Check) | ✓ on a non-factor, ✗ on a factor, 🛑 too early, empty stop line | Line-specific: "Tap a sign on the Try 4 line. Find 70 ÷ 4. Is the other number one you already tried?" and "After stop 🛑, leave the next lines empty." |
| U2 All factors line | 1, 7, 7, 49 | 7 × 7 uses 7 twice. Write 7 only once. |
| | another repeat | N is written twice. Write each factor only once. |
| | 1 missing / n missing | Start with 1. 1 × n = n, so 1 is a factor. / End with n. … |
| | a ✗ number | N is not a factor of n. n ÷ N has something left over. |
| | wrong order | Write them from smallest to biggest. |
| U2 Practice count pairs / factors | factors for pairs, pairs + 1, pairs − 1, 2 × pairs on a square | That is the number of factors. Count the pairs. / One pair too many. Is one pair written twice, like 4 × 9 and 9 × 4? / One pair is missing … / One pair uses the same number twice. Count that number once. |
| U3 Check 29 ÷ 3 | 9 R 1 / 10 R 0 / 8 R 5 / 9 R 3 | 3 × 9 = 27 … / 3 × 10 = 30. That is more than 29. / The remainder must be less than 3 … |
| U3 Check 29 ÷ 6 | 5 R 1 / 3 R 11 / 4 R 3 / 4 R 6 | 6 × 5 = 30. That is more than 29. / The remainder must be less than 6 … / 6 × 4 = 24. Count on from 24 to 29. |
| U3 Check Is 4 already tried? | No | Look at the list. The Try 4 line is there. |
| U3 Check 1 is prime / composite | prime / composite | A prime has just one factor pair: 1 and itself. They are different numbers … / A composite has more than one factor pair. Does 1? |
| U3 Practice Is Ben right? n ÷ a | remainder ≥ a / quotient too big / right quotient, wrong remainder | The remainder must be less than a … / a × x is more than n. / a × q = …. Count on from … to n. |
| | Is e a factor? wrong Yes/No | A factor leaves nothing over. Find n ÷ e … |
| | Was q already tried? No | Look at the list: Try 2, Try 3 … |
| U3 Sieve count | crossed-out count / total / off by 1–2 | Count the numbers that are NOT crossed out … / Close. Count again … |
| U4 Check 6th term | 23 / 33 / 30 / 24 | That is the 5th term. Add 5 more. / That is the 7th term. / 18 + 5 + 5. Add 5 two times, not 6 × 5. / Add 5 for each jump: 2 jumps from the 4th term. |
| U4 Check Stage 5 / more stages / formula | 10, 13, 18 / 10, 8 / 23, 18, 24 | Each stage adds 2, not 1 … / Stage 1 is already there. Count the stages after it: 2 to 10. / Stage 10 has Stage 1, then 9 more groups of 2, not 10. / Add the 3 tiles of Stage 1 too. / Multiply first … |
| U4 Practice Growing shape | a + 1 / a × b / Stage 6 / 9 groups (same case) / 10 more stages / (a + 9) × b / a + 10 × b | Each stage adds b, not 1. / Add b. Do not multiply. / That is Stage 6 … / Stage 1 is a group of b too: 10 groups. / Stage 1 is already there … / Multiply first. Then add. / Stage 1 is already there: 9 more. |
| U4 Practice Double | doubled only / +2 for double / "A double is always odd" | You doubled. Now add n. / Double means times 2. / A double is 2 of the same number. Each dot gets a partner … |
| U4 Practice Sums | wrong kind / wrong odd-even / sum with wrong parity | Look at the ones of a … / Put them together. Is a dot still left with no partner? / X + Y is odd, so the sum is odd. Add again. |
| U4 Practice Continue / Is Sam right? | ± 1 instead of the step / the term before or after | The rule says add 4, not 1. / That is the 5th term. Add 4 once more. |
| U4 Practice Compare ways | start's parity wrong / switch rule wrong / 12th wrong | Look at the color of 2. Orange is odd. Blue is even. / Look at the colors. Do they take turns? / The 2nd, 4th and 6th terms are all the same kind … |

## Changed files (shared ones marked **[shared]**)
- **[shared]** `src/pages/math-levels/shared/styles/lab-base.css`: the has-eq-step picture is `position: relative; top: auto` at 1041 px and up (the Look here ring root fix).
- **[shared]** `src/pages/math-levels/shared/engine/StepProblem.tsx`: `hasVis` gates the ring and the "Look at the diagram" line. `tapCheck` submits, and Enter moves to the next empty box. `ChoiceStep.why` is used.
- **[shared]** `src/pages/math-levels/shared/engine/types.ts`: `CellsStep.tapCheck?` and `ChoiceStep.why?` (opt-in).
- **[shared]** `src/pages/math-levels/shared/components/StepLines.tsx`: `BoardCheckStep.tapCheck` (opt-in).
- **[shared]** `src/pages/math-levels/shared/components/KCheck.tsx`: `TypeStep.pair` and `PairBox` (opt-in).
- The lab's own files:
  - `MG8/MG8_FactorsMultiplesAndPatternsLab_styles.css`: the picture box wraps its picture, the empty picture keeps its column on two columns, and `minmax(0, …)` tracks.
  - `MG8/FactorsMultiplesAndPatternsLab/lib/fmLogic.ts`: D1 `listLine`, `listLines`, `stopAt`.
  - `MG8/FactorsMultiplesAndPatternsLab/fmKit.tsx`: `STOP_RULE`, `allFactorsWhy`, tapCheck, `sieveVisual`, `pickStep(why)`, `withWhy`.
  - `MG8/FactorsMultiplesAndPatternsLab/diagrams/fmScenes.tsx`: place labels, tens sticks, `farFrames`, the `TilesAt` step-ups, `buildFrames`.
  - Units: `Multiples.tsx`, `FactorPairs.tsx`, `FactorPairsTest.tsx`, `PrimeComposite.tsx`, `PrimeCompositeTest.tsx`, `NumberShapePatterns.tsx`, `NumberShapePatternsTest.tsx`, `ModuleTest.tsx`.
- Docs:
  - `_planning/Grade-4/FactorsMultiplesAndPatternsLab/plan.md` and `vocabulary.md`
  - `.claude/reference/english-for-math/grade-4.md` (D1 wording)
  - `_planning/reviews/SHARED_FIXES_LOG.md` (2026-12-15 entry)
- I did not touch `*Old.tsx`, `cfu.tsx`, `FactorRainbow.tsx`, `lab_map/`, `labOrder.ts`, `levelSubsections.ts` or the rules-mockup folder. Nothing was committed.

## New or changed student text (main lines)
- **Stop (D1):** "Stop when the other number is one you already tried." / "Try 9. 72 ÷ 9 = 8. 8 was already tried. Stop." / "49 ÷ 7 = 7. The other number is 7 itself. Stop."
- **Unit 1:** "45 ÷ 6 = ☐ R ☐".
- **Unit 2:**
  - "2 × 9 = 18. 2 and 9 are a ☐ of 18."
  - "6 = 1 × 6 and 6 = 2 × 3. 6 has ☐ factor pairs."
  - "Why stop at 7? Find the other number. 40 ÷ 7 = ☐ R ☐"
  - "7 × 7 uses 7 twice. Write 7 only once."
- **Unit 3:**
  - "Is 29 prime?"
  - "We tried 2, 3, 4 and 5. Now try 6. 29 ÷ 6 = ☐ R ☐"
  - "Is 4 a number we already tried?"
  - "Ben says 59 is prime. Is Ben right?"
  - "Try 8. Is 8 a factor of 59?"
  - "59 ÷ 8 is about 7. Was 7 already tried?"
  - "2 is the only even prime. For an odd number, try 3, 4, 5 …"
- **Unit 4:**
  - picture text: "1st 2nd 3rd …" and "9 tens, 1 one"; "There are 0 ones. Every ten is pairs."
  - "Stage 10 is Stage 1 plus ☐ more stages." / "Stage 10 is ☐ groups of 4." / "Stage 10 = 10 × 4"
  - "Want to see how 3 + 9 × 2 works?"
  - "A double is always ☐." / "Even + 1 is always ☐." / "Odd + odd is always ☐."
  - "Way 2: use the odd, even pattern. 2, 8, 14, 20, and so on. Is 2 odd or even?"
- **Engine (all labs, only with no picture):** "Not yet. Try again."

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: clean.
- eslint (all touched files): 0 errors (77 warnings, all older react-refresh / exhaustive-deps).
- `npx vite build`: built in 45 s.
- **Brute force** (esbuild bundle of the lab, 3,000 draws per Practice kind, 20,000 sittings per Test):
  - D1 stop matches a reference for n = 2..100: 0 mismatches.
  - Grading of the whole list against D1 is right on all 184 pool cases. Every wrong variant (past ✓, past ✗, empty stop, stop ✗, a spare typed in) is rejected.
  - Pool lists are 10 lines or fewer.
  - 0 bad-text hits ("R 0", "0 groups", "1 groups", "times itself", "past n", "other half", "the middle").
  - Yes is about 50% for every Yes / No slot. Start = step in Growing shape is 49%.
  - Test repeats are 0%, except the two Unit 3 Sorts, which share an instruction line (the numbers differ).
  - "Leak" flags: Growing shape same-case "Stage 10 is ☐ groups" (answer 10 is in "Stage 10"; see Needs decision), and Compare ways "12" (from "12th", not an answer).
- **Headless Edge, 6 sizes** (1366×1024, 1180×820, 1133×744, 1024×768, 820×1180, 768×1024):
  - The question column's x never changes over any walk.
  - The Look here ring is inside the picture every time, and never on an empty picture.
  - No page-level sideways scroll.
  - No clipped text in the round-4 screens, with one exception listed below.
- I deleted the harness files I created (`fm4-harness.html`, `src/fm4Harness.tsx`) and the stale screenshots.

## Noticed, not fixed
- **Unit 1 → Practice → Past the times table, the No draw with 0 more groups** (e.g. "Is 71 a multiple of 7?", about 1 in 6 draws). This draw has no one-line equation step, so at 1133 px and up it uses two columns. Its Show me player (the shared `StepPlay`, a fixed-size stage with no FitWidth) is about 690 px wide in a 360–480 px column. "Next ▶" and the caption are cut by 16–79 px.
  - This is not from round 4: the same clipping shows with my lab CSS turned off.
  - Fix options:
    - (a) this lab: make Practice one column at every size, like the equation problems;
    - (b) shared, opt-in: let `StepPlay` take a `fit` prop that wraps its stage in `FitWidth`.
  - Recommendation: (b). Click path: Unit 1 → Practice → Past the times table → a No problem like "Is 71 a multiple of 7?" → tap Yes.
- The Practice whole-list board and the Tests keep one Check button (item 4 asked for tap feedback only on one-line-at-a-time lists). Unchanged by design.
- The Unit 3 sieve shows the chart in the picture column and also the tap grid in the step. Item 10 asked for both, so I kept it.

## Needs decision
1. **40 stops at 7, not 8** (D1 note says "40: at 8, the other number is 5"). By D1, Try 7 already gives 40 ÷ 7 = 5 R 5, and 5 was tried, so the list stops at 7. The lab stops at 7, everywhere. **Recommendation:** keep 7 and correct the note in D1. (`plan.md`, "The stop" section; Unit 2 Check, "Why stop at 7?")
2. **A remainder line is not a stop when its quotient is still new.** At Try 6, 40 ÷ 6 = 6 R 4; 6 is the number being tried, not one already tried, so the list goes on. This matches D1 as written. **Recommendation:** keep it (no change needed).
3. **Same-case Growing shape: "Stage 10 is ☐ groups of 4."** The answer 10 is in the prompt ("Stage 10"). It is meant as the easy noticing step that item 20 asked for. **Recommendation:** keep it. Another option is to drop that step and ask "Stage 10 = ☐ × 4" straight away. (`NumberShapePatterns.tsx` `shapeProblem`; 49% of Growing shape draws)
4. **"A double is always ☐."** The answer is always "even", so after one or two problems it is a recall step. **Recommendation:** keep it for the first Double problem only, and skip it once the student has got it right. This needs a small per-session flag.

## Addendum (2026-12-15, the lead's answers)

| # | Answer | What I did |
|---|---|---|
| 1 | 40 stops at 7 (D1's example was wrong). | Corrected the example to "at 7: 40 ÷ 7 = 5 R 5, and 5 was already tried → stop" in `round-4-mrlee-merged.md` (D1) and `.claude/reference/strands/multiply-divide.md` ("Finding factors"); `plan.md` "The stop" now says the lead confirmed it. The lab already stopped at 7; no code change. |
| 2 | 40 ÷ 6 is not a stop. | Kept; no change. |
| 3 | Keep "Stage 10 is ☐ groups of 4." | Kept; no change. |
| 4 | Ask "A double is always ☐." every time (Mr. Lee: "I want the students to learn it"), and the same for the other reason fill-ins. | Already so: no once-per-session flag exists or was added. Every Double draw asks "A double is always ☐." then "Even ± n is always ☐."; every Odd or even sums draw asks "X + Y is always ☐." (the kinds pick comes first when the question doesn't name them). The Unit 4 Check asks its reasons every sitting. |
| 5 | Fix the Unit 1 Past the times table clipping (shared opt-in `fit` on StepPlay). | **Done a different way, lab-only, no shared change.** `StepPlay`'s stage (`FrameStage`) already shrinks with `FitWidth`, so a `fit` prop would have done nothing. The cause was the picture box's one grid track (`.problem-visual` is a grid), which could not shrink below the stage's width, so FitWidth never saw the narrow column. Fix: `.fmp-lab .problem-visual { grid-template-columns: minmax(0, 1fr) }` in `MG8_FactorsMultiplesAndPatternsLab_styles.css`. Checked at all 6 sizes: Start over, Back, Pause, Next ▶ and 🔊 are all inside the picture box, and no text is clipped (it was 16–198 px cut before). Logged as a note for other labs in `SHARED_FIXES_LOG.md`. Screenshots: `27-u1-past-no-showme-fits-1366x1024`, `-1180x820`, `-1133x744`. Click path: Unit 1 → Practice → Past the times table → a No problem like "Is 74 a multiple of 7?" → tap Yes. |
| 6 | List the labs the `lab-base.css` Look here fix reaches; before/after in another lab. | The rule only matches `.problem.has-eq-step` (a sentence step with layout "equation" or "terms"). Only **MG7 Division and Word Problems** (`dwKit.tsx`, `groupsSentence.ts`) and **MG8 Factors** make such steps; no other lab changes. Listed in the `SHARED_FIXES_LOG.md` entry. Before/after in MG7 Division (Unit 4 Two-Step Word Problems → "Do you need another step?" → wrong Step 1 box), 1366 / 1180 / 1133: before, the ring was the whole page ([0, 0, 1351, 1024]) with the badge cut 60–63 px; after, the ring is the picture box (e.g. [329, 129, 943, 302] inside the picture at [327, 127, 947, 306]). The picture and the question column stay at the same x (327 / 326 / 324) and y (127): nothing else moved. Screenshots: `28-mg7-dw-lookhere-before-*`, `28-mg7-dw-lookhere-after-*`. |

**Re-verified after the addendum:** tsc clean; `vite build` OK; Factors CDP regression walks at all 6 sizes (Sieve, Odd or even sums, Continue past 10, Growing shape, Is Ben right? 59): 0 clipped, the question column's x unchanged from before (836 / 739 / 714 two-column, 327 / 326 / 324 / 320 / 58 / 55 one-column), the ring inside the picture every time. The temporary harness is deleted again. The "Noticed, not fixed" Unit 1 clipping item above is now fixed.
