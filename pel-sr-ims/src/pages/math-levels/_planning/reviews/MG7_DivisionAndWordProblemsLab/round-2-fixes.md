# MG7 Division & Word Problems — round 2 fixes (2026-12-06)

Fixer: math-lab-fixer (Stages 4–5), from `round-2-merged.md` (24 items: Major 3, Minor 13, Polish 5, Note 3).
Mr. Lee away; the lead's calls are marked in the merged list and were applied as written.

**Result:** 21 Fixed, 3 Skipped (X7–X9, as merged), 0 Partly fixed, 0 Needs decision, 0 Not fixed. Not committed.
No shared file touched (nothing added to `MG7_COORDINATION.md`).

## Items

| Item | Result | What changed | Where |
|---|---|---|---|
| C2-24 | Fixed | `FactsCheck` reads the re-check value once: `useState(() => (re ? drawFacts() : FIRST))`; the remount key is gone. Browser walk in the real shell (both sizes): passed all 4 questions on a clean store, `introDone` saved, the Check still shows 63 ÷ 9 … 36 ÷ 9 with its praise, Practice opens. | `units/FactFluency.tsx` `FactsCheck` |
| C2-32 + E2-25 | Fixed (option B) | "Is it about right?" Practice: Step 1 → "Find the nearest ten. T is about ☐" → "c is about ☐" → "About how many are left? ☐" (explain "About E are left." only) → claim Yes / No → "How did X get Y?" → only when the claim was wrong, "Now the real answer: T − c = ☐". The estimate picture hides the real answer (`showAnswer` only when the claim is right) and the claim line no longer says how it was made (the pick's answer; `EstOpts.claim.why` now optional, Watch/Check unchanged). `drawAbout` keeps L off every earlier number (L ≠ E, c, G, S). The estimate's "That is the real answer" diagnose is now "Use the nearest tens: R1 − R2." | `units/TwoStepWordProblems.tsx` `aboutRightProblem`; `diagrams/dwScenes.tsx` `estimateScene`; `dwLogic.ts` `drawAbout` |
| E2-26 | Fixed (option A) | `drawAbout` never draws a T ending in 5 (c never did). | `dwLogic.ts` `drawAbout` |
| C2-25 | Fixed | One bucket title "Start from 10 rows" for every draw (label too; bucket id `fromTen` kept). | `units/FactFluency.tsx` TITLES, `strategyProblem` |
| E2-27 | Fixed | One more row hint starts from 5 × C only when R > 5; tenRows hint "60 is 6 tens. How many rows of 6 make 6 tens?" | `units/FactFluency.tsx` `closeProblem`; `dwLogic.ts` `divParts` |
| C2-26 | Fixed (lead's call) | U4 Test `totalQuestion` follow-up "One more in each group: ☐ ÷ G = S + 1" (answer G × (S + 1)). Brute force: follow-up answer on screen 100% → 0%. | `units/DeterminingUnknownTest.tsx` |
| C2-27 | Fixed | `partPlan`: the `fromTen` last step plays `on → eq` and hints on `on` (the slash is drawn during Show me). | `units/FactFluency.tsx` `partPlan` |
| C2-28 | Fixed | `rowsScene` `eachUnknown` path deals the pile into the R ringed rows round by round (`start` pile + rows, `row1` first round, `rows` all rounds "All N are in the rows.", `count` "Count one row: C in each row.", `eq`). U1 "How many in each row?": ask on the pile, hint on the first round, Show me plays every round to the count; hint "8 rows. Give 1 to each row, again and again. Count one row."; Show me "Each round uses R: …. That is C rounds, so C in each row." | `diagrams/dwScenes.tsx` `rowsScene`, `putRows`; `units/WhatDivisionMeans.tsx` `arrayRowsProblem` |
| C2-29 | Fixed | U2 "Is it right?" step 3 asked on a rows frame with running totals and the "in each row" label hidden, caption "Check Ana's answer: 5 × 4." (new optional `RowsOpts.otherCap`), hint `at.rows`. | `units/UnknownFactor.tsx`; `diagrams/dwScenes.tsx` |
| C2-30 | Fixed | U3 Test `fromTenQuestion`: half the sittings the follow-up is "The other way: N ÷ 9 = ☐" (Module Q12 too). | `units/FactFluencyTest.tsx` |
| C2-31 | Fixed | Check Q4 follow-up has its own Look here `u3-ten-other` ("Look here. 9 rows of 3. How many in each row?"), a `moreSpots` entry on the 27 ÷ 3 example at its `count` step. | `units/FactFluency.tsx` LOOK, Watch |
| E2-28 | Fixed (line break) | New `twoLine(story, step)` in `dwKit.tsx` (the step in a block span, a space between for the voice); `tn` / `tyn` / `tch` take React nodes. U5 Test another-step ("Step 1: 4 × 6 = 24. Do you need another step?"), share twice ("One equation: …"), Check Q1 and Q2 ("Step 1: 30 ☐ 5 = 6. Which sign goes in the blank?"). Seen on its own line in the real shell. | `dwKit.tsx`; `units/TwoStepWordProblemsTest.tsx`; `units/TwoStepWordProblems.tsx` |
| E2-29 | Fixed | "T + c = …. Zoe added. But Leo gave c away." (names; Show me / explain of the pick). | `units/TwoStepWordProblems.tsx` |
| E2-30 | Fixed | "Ana says 48 ÷ 6 = 7. Is she right?" | `units/FactFluency.tsx` Check Q3 |
| E2-32 | Fixed | U1 Check Q1 why "Each basket gets 1. Count the baskets." | `units/WhatDivisionMeans.tsx` |
| C2-34 + E2-31 | Fixed | Headings = unit titles; "the title says 'Missing Factors'"; "What goes in the blank?"; nearest-ten note builds on MG6; new rows: "Start from 10 rows", "adds 1", "One more in each group", "Now the real answer", dealing into rows. | `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md` |
| C2-33 | Fixed | Re-check Q3 never 28 ÷ 4 (C = 4, R = 6 or 7 excluded). | `units/FactFluency.tsx` `drawFacts` |
| C2-35 | Fixed | `drawAbout` redraws when E = R2 (25% → 0%). | `dwLogic.ts` |
| C2-36 | Fixed | `drawClose` skips R = C and R + 2 = C. U3 Test Q3/Q7 follow-up on screen 13–14% → 0%. | `dwLogic.ts` |
| E2-33 | Fixed | "onto" for plates: U1 share hint, U5 Test share-then and share-twice, U5 Practice share-first story and hint. | `units/WhatDivisionMeans.tsx`; `units/TwoStepWordProblemsTest.tsx`; `units/TwoStepWordProblems.tsx` |
| E2-34 a–j | Fixed | a "put 15 stickers in bags, 3 in each bag"; b Look here "One more row adds 1 to the answer.", explain "Yes! One more row adds 1. Ben is right.", wrap-up "adds 1"; c 1-more-row hint/show "40, then one more 8." / "40 and one more 8 is 48. That is 1 more."; d multFirst wrap-up ends "6 cookies are left." / "She has 61 pencils now."; e Watch "Mia's answer is 29."; f "16 ÷ 2 = ☐. It asks: how many 2s make 16?", "50 − 20 = 30. About 30 are left."; g "3 go in each bag. Count the bags.", "All 21 are in the bags." (Now you try; `shareScene` last round "All N are in/on the bags/plates."); h "Which one makes rows of 5?"; i "Yes! It asks: what times 5 is 45?"; j "3 friends share the 6 apples in 1 basket." / "3 friends share 6 apples. 2 each." | several (see text list) |
| X7, X8, X9 | Skipped | As merged (notes for round 3). | — |

**Landscape check (lead's ask):** in the REAL shell at 1180×820 the Practice panel is 836 px wide (754 px at 820×1180); the words-first dashed strip sits in the picture column left of the question, not behind the read-aloud button (`r2_1180x820_u2_practice.png`). The 400 px card was the round-1 harness only. No stylesheet change. The empty dashed strip itself is still C1-06 (shared, skipped).

## Changed files

Lab only (no shared files):
- `MG7/DivisionAndWordProblemsLab/dwKit.tsx` (`twoLine`; Test step builders take React nodes)
- `MG7/DivisionAndWordProblemsLab/dwLogic.ts` (`divParts`, `drawClose`, `drawAbout`)
- `MG7/DivisionAndWordProblemsLab/diagrams/dwScenes.tsx` (`shareScene` last line, `putRows`, `rowsScene` deal path + `otherCap`, `estimateScene` optional `why`)
- `MG7/DivisionAndWordProblemsLab/diagrams/NowYouTry.tsx`
- `MG7/DivisionAndWordProblemsLab/units/WhatDivisionMeans.tsx`, `WhatDivisionMeansTest.tsx`
- `MG7/DivisionAndWordProblemsLab/units/UnknownFactor.tsx`
- `MG7/DivisionAndWordProblemsLab/units/FactFluency.tsx`, `FactFluencyTest.tsx`
- `MG7/DivisionAndWordProblemsLab/units/DeterminingUnknownTest.tsx`
- `MG7/DivisionAndWordProblemsLab/units/TwoStepWordProblems.tsx`, `TwoStepWordProblemsTest.tsx`
- `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md`
- Shell unchanged (`MG7_DivisionAndWordProblemsLab.tsx`).

## New or rewritten student text

- U1 Check Q1 why: "Each basket gets 1. Count the baskets."
- U1 Share hint: "This story shares N onto/into G plates/bags. Which one shares into G?"; Rows hint: "This story makes rows of C. Which one makes rows of C?"
- U1 Rows (in each row): story "40 trees in 8 equal rows."; picture lines "40 trees in 8 rows. How many in each row?", "Give 1 to each row. One round uses 8.", "Again, 1 more in each row: 8, 16.", "Again, 1 more in each row. 8, 16, … 40. All 40 are in the rows." (spoken "… 40. All 40 are in the rows."), "Count one row: 5 in each row.", "40 in 8 rows is 5 in each row. We write 40 ÷ 8 = 5."; hint "8 rows. Give 1 to each row, again and again. Count one row."; Show me "Each round uses 8: 8, 16, 24, 32, 40. That is 5 rounds, so 5 in each row."
- Share picture last round: "Again, 1 more in each. 4, 8, 12. All 12 are in the bags." / "… on the plates."
- Now you try: "3, 6, … 21. All 21 are in the bags."; "3 go in each bag. Count the bags."
- U1 Test: "Story B: put 15 stickers in bags, 3 in each bag."
- U2 Check Q3 praise: "Yes! It asks: what times 5 is 45?"; U2 Is it right? picture: "Check Ana's answer: 5 × 4." (work "5 × 4 = ☐").
- U3: Look here "Look here. One more row adds 1 to the answer.", "Look here. 9 rows of 3. How many in each row?"; Check Q3 "Ana says 48 ÷ 6 = 7. Is she right?"; title "Start from 10 rows"; tenRows hint "60 is 6 tens. How many rows of 6 make 6 tens?"; 1-more-row hint "40, then one more 8." and show "40 and one more 8 is 48. That is 1 more."; One more row explain "Yes! One more row adds 1. Ben is right."; wrap-up "One more row of 4 adds 1: …"; Test follow-up "The other way: 36 ÷ 9 = ☐".
- U4 Test: follow-up "One more in each group: ☐ ÷ 4 = 6"; explain "15 ÷ 3 = ☐. It asks: how many 3s make 15?"
- U5 Watch caption: "Mia's answer is 29. Is it about right? Find the nearest ten for each number."
- U5 Check Q1 two lines: "… Call it n." / "Step 1: find the marbles in the bags. Which one?"; Q2: "… Call it n." / "Step 1: 30 ☐ 5 = 6. Which sign goes in the blank?"; Q2 follow-up nudge "3 friends share the 6 apples in 1 basket.", show "Watch: 3 friends share 6 apples. 2 each."
- U5 Groups wrap-up: "4 × 3 − 6 = k. 12 − 6 = 6. 6 cookies are left." / "… She has 61 pencils now."
- U5 Share-first: "Kim shares 24 cookies equally onto 4 plates." (story and step 1 hint)
- U5 Is it about right?: "Find the nearest ten. 54 is about ☐"; estimate explain "About 30 are left."; estimate diagnose "Use the nearest tens: 50 − 20."; claim picture "Zoe says 88. That is far from 30."; pick Show me / explain "…. Zoe stopped after step 1." / "72 + 16 = 88. Zoe added." / "72 + 16 = 88. Zoe added. But Leo gave 16 away."; last step "Now the real answer: 54 − 21 = ☐" (hint as before; explain "33 are left. 33 is close to 30."; diagnose for the estimate "That is about how many. Find the real answer: 54 − 21.").
- U5 Test: another-step two lines ("Ben has 4 boxes of 6 pencils. He gives away 9. How many pencils are left?" / "Step 1: 4 × 6 = 24. Do you need another step?"); share twice two lines ("… Call it n." / "One equation: 30 ÷ 5 ÷ 3 = n. n = ☐"); "onto" for plates; about-right explain "50 − 20 = 30. About 30 are left."

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: **clean** (no errors in any file).
- `npx eslint` on every changed file: **0 errors** (33 warnings: react-refresh / an old unused disable, as before).
- `npx vite build`: **built OK** (chunk-size warning only).
- `node scripts/english-check.cjs --grade 3` (shell + lab): 460 strings, **0 over the limit**; 23 soft flags ("whole story", "in all", one if-first, "them"), all as in round 2.
- Brute force (`dw2/sim2.cjs` 3,000 draws per kind, 20,000 Test/Module sittings; `dw2/back.cjs`; bundle rebuilt from the current code; `dw2/chk.cjs` for the real-answer step):
  - U5 "Is it about right?": every step's answer 0% in its own prompt and 0% earlier (the real answer was 15% earlier before `drawAbout` kept L off E, c, G, S); Yes 50%; estimate top answer 40 @ 25%; E = R2 0%.
  - U4 Test Q5 follow-up on screen 100% → 0%. U3 Test Q3/Q7 0% (C2-36). U3 Test Q6 / Module Q12: 50% (the new "other way" half: a fact-family follow-up like the accepted ones; part 1 locked by the shared Test).
  - No repeated question in 20,000 sittings of any Unit Test or the Module Test; every Yes / No 49–51% Yes.
  - Left as before / inherent: square facts (49 ÷ 7 = 7), ÷ 1, fact-family follow-ups (100%), U2 "Is it right?" step 3 = N when Ana is right (49%). "Start from 10 rows": the title's "10" is the answer of the R = 10 draws (32%); the R = 9 draws' first prompt "10 × C" has it too, so it is the bucket's starting fact, not a per-draw cue (the checker's own suggested title; round 3 to judge).
- Browser (headless Edge, real shell `MG7_DivisionAndWordProblemsLab` mounted in a temporary `wfh-div/` harness on port 9986 — 9976 was taken by another `vite` — touch on, reduced motion so Watch-first is open): C2-24 walk passes the first-visit Check at 820×1180 and 1180×820; the Check stays with all praise lines, no page errors. Screenshots `screenshots/round-2/r2_{820x1180,1180x820}_*.png` (24 files): U3 Check Q4 and passed-stays, U1 Rows in-each ask / first miss (first round dealt) / after the 2nd miss, U2 Practice (landscape width) and Is it right?, U3 Start from 10 rows, U5 Is it about right?, U5 Check (two-line prompts), U5 Test Q1 (two lines), U4 Test Q1. Harness deleted; its server stopped.

## Noticed, not fixed

- U2 "Is it right?" step 3: when the claim is 1 (R = 2, claim R − 1), "1 × C = ☐" has its answer in the prompt (3% of draws). Pre-existing.
- The U1 Rows "in each row" Show me was not clicked in the browser run (the script's second wrong answer showed the hint frame); the rounds play from `row1` to `count` by the same plan as Share equally.
- Out-of-lane notes X7–X9 left for round 3.
