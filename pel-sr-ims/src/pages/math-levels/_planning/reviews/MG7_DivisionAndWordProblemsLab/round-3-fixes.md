# MG7 Division & Word Problems — round 3 (final) fixes (2026-12-06)

Fixer: math-lab-fixer (Stages 4–5), from `round-3-merged.md` (14 items: Major 1, Minor 5, Polish 4, Note 4).
Mr. Lee away; the lead's calls in the merged list were applied as written.

**Result:** 10 Fixed, 4 Skipped (X10–X13, as merged), 0 Partly fixed, 0 Needs decision, 0 Not fixed. Not committed.
No shared file touched (nothing added to `MG7_COORDINATION.md`); the shared step player is unchanged.

## Items

| Item | Result | What changed | Where |
|---|---|---|---|
| C3-37 (+ C2-27) | Fixed (lead's call, lab only) | New lab-local `lead(plan)`: every Show me, Check show-it and Yes/No wrong-tap replay starts one frame before its action (a plan that already starts on its ask frame and moves on keeps its start; frame 0 stays). The lab's `checkPic` / `planVisual` now come from `dwKit` (they wrap the shared ones with `lead`), and `hold` uses the same start, so "Got it" waits for the longer show. All 5 unit files import them from `dwKit`. "10 rows take away 1" now plays 10 rows → the red slash being drawn → 9 rows → the equation (closes C2-27). One place where the frame before was another step's answer: U2 "The same 3 numbers" (frame before `groups` was `share`, which prints N ÷ R = C, step 3's answer) — `fourFactsScene(R, C, { bare: true })` adds a plain "Rows of C. How many rows?" frame before `groups`; steps 1–2 now play bare → rows counted. Audit (bundle, 300 draws × every Practice kind × every step): no start frame prints a later step's answer that is not already on screen; the only one-frame Show me's left are equation picks (U2 "Which × fact helps?" step 1, U5 "Share, then one more step" step 1), as the checker allowed. | `dwKit.tsx:35–60`; `diagrams/dwScenes.tsx` `fourFactsScene` (`bare`); `units/UnknownFactor.tsx` `sameFactsProblem`; `units/FactFluency.tsx` `partPlan` comment |
| C3-39 | Fixed (lead's call A) | U3 Test / Module 10-rows slot draws 9 rows or 10 rows as Practice does (`drawDivFact("fromTen")`): R = 9 asks "10 × C = ☐" then "So N ÷ C = ☐" (9); R = 10 asks "N ÷ C. Think: ☐ × C = N. How many rows of C?" (10) then "The other way: N ÷ 10 = ☐". The "N ÷ 9" follow-up is gone. Brute force: follow-up answer on screen 50% → 34% (exactly the R = 10 fact-family follow-up, accepted in option A); the 9 is asked in every R = 9 sitting. | `units/FactFluencyTest.tsx:54–63` |
| C3-40 + E3-35 | Fixed (lead's call A) | Tab and bucket label "Think in tens" (id `fromTen` kept); Watch label "27 ÷ 3: think in tens". Look here line unchanged. Practice step 1 answer "earlier" (title) 31% → 0%. | `units/FactFluency.tsx:296, 318`; `vocabulary.md` |
| C3-38 | Fixed | `estimateScene` sizes the line to `max(T, R1, claim)`; the "L ✓" and "Name: N ✗" labels anchor to the right edge when they would pass it. Real-scene check (20,000 Practice draws, 9,955 wrong claims): claim dot off the line 0, label past the box 0 (65 labels end-anchored). | `diagrams/dwScenes.tsx` `estimateScene` |
| E3-36 | Fixed (lead's call) | `twoLine(story, step)` in the three prompts, every word kept. Seen on two lines in the U5 Test (`r3_*_u5_test_equation.png`). | `units/TwoStepWordProblemsTest.tsx:55`; `units/TwoStepWordProblems.tsx:160, 192` |
| E3-37 | Fixed (lead's call A) | "Now this one: ☐ ÷ G = S + 1." Answer unchanged, on screen 0%. | `units/DeterminingUnknownTest.tsx:54`; `vocabulary.md` |
| C3-41 | Fixed | U2 "Is it right?" with a claim one row too many: the scene makes room for one more row (`rowsScene` `extraRow: "room"`) and step 3's Show me uses its own build (`extraRow: "show"`) that ends on a dashed row of C with its running total, caption "One more row of 4: 24." Other claims unchanged. | `diagrams/dwScenes.tsx` `rowsScene`; `units/UnknownFactor.tsx` `checkClaimProblem` |
| C3-43 | Fixed | Divide form only: step 1 explain "45 ÷ 9 = 5." | `units/DeterminingUnknown.tsx:318` |
| E3-39 | Fixed | R = 6 hint "Start at 40. Count on by 8s to 48." (Show me unchanged). | `dwLogic.ts:188` |
| E3-38, E3-40 a–g, C3-42 | Fixed | As written in the merged list; g adds "How many are left?" before "Call it k." so the letter names an asked number (see text list). | `units/TwoStepWordProblems.tsx`, `units/UnknownFactor.tsx`, `units/WhatDivisionMeans.tsx:273`, `vocabulary.md` |
| X10–X13 | Skipped | As merged. | — |

## Changed files

Lab only (no shared files, no other lab affected):
- `MG7/DivisionAndWordProblemsLab/dwKit.tsx` (`lead`, `checkPic`, `planVisual`, `hold`)
- `MG7/DivisionAndWordProblemsLab/dwLogic.ts` (fromFive R = 6 hint)
- `MG7/DivisionAndWordProblemsLab/diagrams/dwScenes.tsx` (`rowsScene` `extraRow` + `extra` frame key; `fourFactsScene` `bare`; `estimateScene` line size and labels)
- `MG7/DivisionAndWordProblemsLab/units/WhatDivisionMeans.tsx`, `UnknownFactor.tsx`, `FactFluency.tsx`, `DeterminingUnknown.tsx`, `TwoStepWordProblems.tsx` (imports from `dwKit`; items above)
- `MG7/DivisionAndWordProblemsLab/units/FactFluencyTest.tsx`, `DeterminingUnknownTest.tsx`, `TwoStepWordProblemsTest.tsx`
- `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md`
- Shell `MG7_DivisionAndWordProblemsLab.tsx` unchanged.

## New or rewritten student text

- U3 tab / bucket: "Think in tens"; Watch label "27 ÷ 3: think in tens".
- U3 "5 rows and more" (R = 6) hint: "Start at 40. Count on by 8s to 48."
- U2 "The same 3 numbers" picture (new frame): "Rows of 6. How many rows?"
- U2 "Is it right?" picture (claim R + 1, new frame): "One more row of 4: 24." (work line "4, 8, … 24"); right-claim Show me "7 × 5 = 35. So 35 ÷ 5 = 7." (wrong claim unchanged: "7 × 7 = 49. That is not 42.").
- U4 "How many groups? Times", divide form, step 1 explain: "45 ÷ 9 = 5."
- U4 Test follow-up: "Now this one: ☐ ÷ 4 = 6."
- U5 Practice pick: "Which one did Kim do?"
- U5 Check Q2 why[6]: "That is step 1. Now 3 friends share the 6."; Q4 why[33]: "Use the nearest tens: 50 − 20."; Q4 Yes: "He had 54 before he gave any away. 50 − 20 = 30. About 30 are left."
- U5 Check Q3 / Q4 and U5 Test "Which equation" prompts: same words, step on line 2.
- U5 Key Idea: "3 boxes of 4 cookies. Sam eats 2. How many are left? Call it k. 3 × 4 − 2 = k." (the merged text plus "How many are left?", so "Call it k" names an asked number).
- U1 Share hint (plates): "This story shares 10 onto 5 plates. Which one shares onto 5?"

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: **clean** (whole app).
- `npx eslint` on every changed file: **0 errors**, 36 warnings, all `react-refresh/only-export-components` (the known pattern).
- `npx vite build`: **built OK** (chunk-size warning only).
- Test/unit import check: no Test file imports its unit file or back (unchanged imports).
- `node scripts/english-check.cjs --grade 3` (shell + lab): 460 strings, **0 over 15 words**, 23 flags — the same 23 as round 2/3 (whole story, in all, "N are", one if-first Key Idea, "Share them out").
- Scratch re-runs (bundle rebuilt from today's code): `dw3/sim2.cjs 3000` (diffed against `r3.out`: only the intended changes — "Think in tens" step 1 earlier 31% → 0%; U3 Test Q6 / Module Q12 follow-up on screen 50% → 34%; all other kinds within noise; 0 repeat sittings in 20,000 per Test), `dw3/back.cjs`, `dw3/chk.cjs` (E == R2 0.0%), new `dw3/audit.cjs` (C3-37 Show me starts), new `dw3/clip4.cjs` (C3-38, 0 off / 0 cut), `dw2/back.cjs`, `dw2/chk.cjs`, `dw2/sim2.cjs 1000` (0 repeats).
- **Browser, motion ON** (headless Edge, `reducedMotion: "no-preference"`, real shell in a temporary `wfh-div/` harness on port 9986 — 9976 was taken by another `vite`): a shot ~50 ms after Show me opens, one at the action, one at the end. Every sample opens on step 1 = the before picture and then plays the action:
  - U1 "Make groups": pile → groups (Step 1 → 4 of 4).
  - U2 "Is it right?" step 1: think → rows (Step 1 → 5 of 5).
  - U3 "Think in tens" step 2: 10 rows, no slash at 50 ms → "Take away 1 row of 8: 72" with the slash drawn in step 2 (`r3_820x1180_u3_thinktens_showme_50ms.png` / `_action.png`); same at 1180×820.
  - U3 "5 rows and more" count on: 5 rows → count on (Step 1 → 2 of 2).
  - U3 Check Q1 show-it (3rd miss, as the Check's ladder has it): 5 rows → "Count on by 3s: 18" with the new row.
  - U4 "How many groups? Times": pile → groups.
  - U5 "Is it about right?" nearest ten: dot at 63 → slides to "about 60"; same at 1180×820.
- Browser, reduced motion, both sizes (820×1180 and 1180×820), real shell: U3 Practice "Think in tens" tab, U2 "Is it right?" R + 1 Show me end (dashed row "24"), U5 "Is it about right?" added claim (72 for 54 − 18; "Which one did Ella do?"), U5 Test "Which equation" on two lines, U4 Test "Now this one: ☐ ÷ 2 = 7.". 0 page errors. Harness deleted, its Vite stopped.
- Screenshots: `screenshots/round-3/r3_{820x1180,1180x820}_*.png` (the checker's `r3_showme_*` / `r3_u5_*` files are untouched).

## Noticed, not fixed

- U5 Check Q3 / Q4 two-line prompts were not screenshotted (the Check walk needs the full Q1–Q2 chain); the same `twoLine` renders on two lines in Q1, Q2 and the Test.
- Practice "Here's how" repeats a line when a step's `showMe` and `explain` are the same words (e.g. "63 is about 60." twice; "10 − 1 = 9 rows. 63 ÷ 7 = 9." twice). Shared Practice layout; seen in this lab's screenshots, not new.
- Shared Test engine (Multiplication's open change): right after "Next" to a two-part question, a value typed in the first ~0.5 s is cleared (the harness had to type again). A real student would not type that fast; for the Multiplication fixer to judge.
- MG7 Multiplication probably has the C3-37 pattern (curriculum checker's note); not checked here.
