# MG7 Division & Word Problems — round 1 fixes (2026-12-06)

Fixer: math-lab-fixer (Stages 4–5), from `round-1-merged.md` (46 items: Major 14, Minor 24, Polish 8).
Mr. Lee away; the lead's calls are marked in the merged list and were applied as written.

**Result:** 43 Fixed, 3 Skipped (as the merged list says), 0 Not fixed. Not committed.

## Items

| Item | Result | What changed |
|---|---|---|
| C1-01 | Fixed | `rowsScene` starts with the dots in a loose pile and moves rows out of it; `row1` hint frames on every row ask (U1 Rows, U2 Check + Practice, U3 Check + strategy step 1, One more row). |
| C1-02 + E1-05c | Fixed | U3 One more row: follow-up "One more row again: P ÷ C = ☐" (same for Yes and No; Practice, Test, Module). U5 Is it about right?: Step 1, real answer, "T is about ☐", "c is about ☐", "About how many are left? ☐", then the claim, then "How did Leo get X?" (G × S − c / G × S / G × S + c). U5 Test follow-up "About how many are left? Use the nearest tens." |
| C1-03 + X5 | Fixed | U1 `meaningQuestion` ("…Is the blank the number of …?" then "N ÷ S = ☐"); U4 `totalQuestion` follow-up "Check it: N ÷ S = ☐"; U2 `claimQuestion` types "N ÷ C = ☐" first, then the claim. |
| C1-04 | Fixed | `other` frame (rows counted, "in each row" label and running totals hidden) in `rowsScene` / `divFactScene`; other-way steps ask on it. |
| C1-05 + E1-20 | Fixed | `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md` rewritten in the Multiplication board format. |
| C1-06 | Skipped | Shared engine (as merged). |
| C1-07 + X1 | Fixed | Wrong choices are true equations that tell a different story (share and rows picks, U1 Test `whichTells`). |
| C1-08 | Fixed | U1 Rows asks "in each row" half the time (pile → rows, label hidden until found). |
| C1-09 + X2 + E1-23a | Fixed | `NowYouTry`: no per-bag counts, "All 21 are shared.", bags appear as they fill, title "Now you try: you move the stickers." |
| C1-10 | Skipped | Yes / No balance already 49–51% (as merged). |
| C1-11 | Fixed | Two-stories wrap-up plain colored. |
| C1-12 | Fixed | NowYouTry mode buttons `btn ghost` + pressed. |
| C1-13 + E1-07 + X3 | Fixed | First number is the groups everywhere (U2 which-helps, U4 box-second use `shareScene(N, Cn)` and "Cn groups"). |
| C1-14 | Fixed | U2 Test box-second follow-up "So N ÷ R = ☐". |
| C1-15 | Fixed | `shareScene` `bagsLater`: both kinds ask over the same loose pile. |
| C1-16 + E1-06 | Fixed | U3 Test / Module slots walk the strategy (`strategyQuestion`); bare facts only in the Warm-up; ÷ 1 / 0 ÷ n prompts no longer state the answer. |
| C1-17 | Fixed | Last step "So N ÷ C = ☐", take-away in the hint; R = 10 draws titled "10 rows". |
| C1-18 | Fixed | Lab-local `Recheck` context (`dwKit.tsx`); the shell provides `!!progress?.introDone`; the Division Facts Check draws fresh numbers once passed. |
| C1-19 | Fixed | U5 share-first: equation pick first (wrong: N ÷ G with another second sign, N × G with the same), then step 1, then the letter. Check Q2: "30 ☐ 5 = 6. Which sign goes in the blank?" (÷ / × / −), then "30 ÷ 5 ÷ 3 = n". |
| C1-20 + X6 | Fixed | Practice types the nearest tens and the estimate (words first); Check Q4 "About how many are left? Use the nearest tens." with the rounding as the nudge, before the claim. |
| C1-21 | Fixed | `drawAbout()` picks E (10–50) and R2 (10–30) first; T is never a multiple of 10. |
| C1-22 | Fixed | Verbs vary (gives away, loses, gets, buys, finds); one-step stories use the same verbs about the other thing. |
| C1-23 | Skipped | Lead's call (option B, no parentheses); scope noted in `plan.md`. |
| E1-01 | Fixed | "round" stays a dealing turn; rounding says "find the nearest ten" (Watch, Look here, Key Idea, Practice, Check Q4, Test). |
| E1-02 | Fixed | "Division Fact Warm-up" (button, offer, Key Idea), "One times fact gives two division facts.", type titles, Look here. |
| E1-03 | Fixed | `letterFor()`: s, p, k, n only; every story says "Call it n." first; Check Q1 m → n, Q2 f → n, Watch f → n; Check Q4 / about-right pictures show no letter (`twoStepScene` letter optional). |
| E1-04 + E1-23e | Fixed | Active stories (U5 Practice / Check / Test, U4 `totalStoryQuestion`, U1 `whichTells`). |
| E1-05 | Fixed | Explain lines no longer state the next answer ("Yes! Ana is right.", "Right! That is not the same fact."). |
| E1-06 | Fixed | dwLogic part prompts and hints (see C1-16). |
| E1-08 | Fixed | U4 Key Idea text. |
| E1-09 | Fixed | "the blank" everywhere (no "the box" for ☐). |
| E1-10 | Fixed | Praise / explain wording; U4 titles. |
| E1-11 | Fixed | "N is the number of plates / groups / friends" (incl. U4 diagnoses and U5). |
| E1-12 | Fixed | `plural()` for rows / tens, "Fill the next bag", `nsWord`. |
| E1-13 | Fixed | Questions last, letters named (U5 Check Q1, Q2, Q4; Practice; Test). |
| E1-14 | Fixed | U1 two-meanings and U5 another-step Test items shortened, question last. |
| E1-15 | Fixed | Lead's call: title kept; Unit 2 Watch says once "The numbers we multiply are called factors." (never asked; noted in vocabulary Findings). |
| E1-16 | Fixed | "We write it with the division sign. We say 12 divided by 3." |
| E1-17 | Fixed | U5 Key Idea: "…Use a letter for the number you want." / "3 boxes of 4 cookies. Sam eats 2. 3 × 4 − 2 = n." |
| E1-18 | Fixed | "Square facts (7 rows of 7)", pair label "56 ÷ 7, then 1 and 0", Look here "Share into 1 group. Then share 0." |
| E1-19 | Fixed | dwLogic part wording (skip count by 5s, ☐ + ☐, how many tens, nothing to share). |
| E1-21 | Fixed | Bold lowercase "times" / "more". |
| E1-22 | Fixed | "Let's find it." |
| E1-23 (b–d) | Fixed | "He had 54 before he gave any away. About 50 − 20 = 30."; "Does that change how many pencils he has?" |
| E1-24 | Fixed | "onto" for plates. |
| X4 | Fixed | One more row hint starts from 5 × C only when R ≥ 5. |

**Also fixed (found by the brute force):** `drawDivFirst` no longer draws an answer that is another number in its own equation (e.g. "36 ÷ 4 ÷ 3 = n", n = 3): U5 Test Q9 part 1 "answer in its own prompt" 52% → 0%.

## Changed files

Lab (`MG7/DivisionAndWordProblemsLab/`): `dwLogic.ts`, `dwKit.tsx`, `diagrams/dwScenes.tsx`, `diagrams/NowYouTry.tsx`, `units/WhatDivisionMeans(.Test).tsx`, `units/UnknownFactor(.Test).tsx`, `units/FactFluency(.Test).tsx`, `units/DeterminingUnknown(.Test).tsx`, `units/TwoStepWordProblems(.Test).tsx`; shell `MG7/MG7_DivisionAndWordProblemsLab.tsx` (Warm-up wording, `Recheck.Provider`). Planning: `_planning/Grade-3/DivisionAndWordProblemsLab/plan.md` (scope note), `vocabulary.md`. No shared files (no coordination lines needed).

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: no errors in this lab (only errors: `MG7/TimeMeasurementAndDataLab/units/ScaledGraphsTest.tsx`, another agent's, seen in the first run).
- `npx eslint` on the lab folder + shell: 0 errors (33 warnings, react-refresh / an old unused disable, as before).
- `npx vite build`: built OK.
- `node scripts/english-check.cjs --grade 3`: 0 over-length in every group; 25 soft flags (whole, "1 are" with counts that are never 1, "in all", one passive "All N are shared.") — reviewed, kept.
- Brute force (checker's `sim.cjs`, 3000 draws × 5000 sittings; also a copy with the digit regex fixed — the checker's `[\d]` in a template string becomes `[d]`, so its numbers count digit substrings like 6 in 60):
  - U3 One more row step 3 answer earlier: 38% → 0% (strict). U3 Test Q3/Q7, Module Q14 follow-up on screen: 65–66% → 12–14% (lenient 33%).
  - U5 Is it about right?: estimate 10 at 51–54% → largest answer 20@25%; "c is about" 20@37%; step answers never in their own prompt; Test estimate 10 at 25%.
  - U5 Test Q8 / Module Q24 follow-up on screen: 53% → 6% (lenient 3%). U1 Test Q3/Q7: 100% → 0%. U4 Test Q3/Q7: 65% → 0%. U2 Q3: 53% → 0%.
  - Left by design: "The other way" / "So N ÷ C" follow-ups (U2 Q4/Q7/Q10, U3 Q1/Q2/Q5/Q8/Q10, U4 Q5, Module Q6/Q10/Q13) — a fact-family follow-up's answer is always a number already on screen. ÷ 1 answers (N ÷ 1 = N), square facts (49 ÷ 7 = 7) and "10 rows take away 1" (always 9 rows, C1-17) are inherent. U5 share-first "Step 2: … = ☐" (22%) is the "2" of "Step 2".
- Screenshots: headless Edge, 820x1180 and 1180x820, 64 files `screenshots/round-1/r1_{size}_{screen}.png` (Explore U1–U5, every Practice type, every Unit Test first question); U5 Practice / Test re-shot after the last dwLogic change. No page errors.
- Harness `wfh-div/` deleted, its server stopped. Port 9976 was already taken by another `vite --port 9976` started from `pel-sr-ims/` (not mine, left running), so the harness used 9986.

## Noticed, not fixed

- C1-17: a "9 rows" fact's quotient is always 9 (inherent).
- `Recheck` is lab-local; other labs with `reintroEverySolved` re-checks still repeat their Check numbers.
- E1-15: "factor" is taught once though MG7 Multiplication lists it as avoided; the two vocabulary boards now differ on purpose.
- Stage 6: the merged list's rule proposals are not applied.
