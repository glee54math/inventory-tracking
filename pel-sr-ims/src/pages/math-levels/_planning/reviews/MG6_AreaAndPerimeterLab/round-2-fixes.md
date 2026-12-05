# MG6 Area & Perimeter: round 2 fixes (2026-12-05)

- **Fixer:** math-lab-fixer (a general-purpose agent following `pel-sr-ims/.claude/agents/math-lab-fixer.md`).
- **Fix list:** `round-2-merged.md`. Mr. Lee was away, so the lead's calls count as approved. Details come from `round-2-curriculum.md` (C2) and `round-2-english.md` (E2).
- **Paths:** relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/` unless shown in full. Line numbers are after the fixes.
- **Shared files:** none edited. `shared/anim/GeoCheck.tsx` and `shared/engine/*` are only imported. Nothing was logged in `MG6_COORDINATION.md` because no file outside this lab was touched. The only other edit outside the lab folder is this lab's own `_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md`.

## 1. Summary

**All 4 Majors, all 6 Minors, all 6 English Minors and the Polish items are Fixed. Nothing needs a decision.** C1-25 and C1-27 were left alone as the list says (shared).

One new problem turned up and was fixed: the new Stairs sizes could draw two steps the same height. A pre-existing "1 rows" in the across-cut captions was also fixed (details below).

**Made these calls myself; tell me if any is wrong:**
1. **C2-08 (any cut is right).** In Choose the cut, the dashed lines now start after 2 and stop before Cn − 2, so no part is 1 square wide. The old "cut after 5" bucket does the same, because "R rows of 1" is the printed R. Every line on screen is graded right.
2. **C2-08.** R × Cn is drawn only from sizes where no cut makes a part's area equal to a printed number: 2×7, 3×7, 4×7, 4×9, 5×7, 5×8 and 5×9. Because of this, 7 in a row comes up more often than 8 or 9.
3. **C2-07 (Look here for 20).** I used the checker's option A (change the Watch), not option B (change Check Q1). Option B's L (3 wide 5 tall + 4 wide 2 tall = 23) is the same shape as Unit 4's Now you try. The Watch "Cut the L" and "A corner is missing" now use the L 5 rows of 5 + 2 rows of 3 (25 + 6 = 31; corner 40 − 9 = 31). Both used to be 4 × 5 + 3 × 2. The corner tab changed too, because its last frame showed "20 + 6 = 26", and 20 is also Check Q4's last answer.
4. **C2-02 (color the named parts).** I colored the parts in the scene itself. In every L, rectangle and stairs picture, the frame where the shape is cut now tints each part in its color: a soft fill and a colored outline, no numbers. The counted rows come in brighter on top. So every Check, Practice, Test and Module Test question asked at that frame names a colored part. This also covers Unit 3 (for example the U3 "rows tall" Test, which asks about the pink part), which the list did not name. Leo's and Ana's pre-drawn cuts are not tinted, because their parts are already drawn.
5. **C2-09.** The replay names the parts by place: "The other way: cut down." / "The left part: …" / "How many rows does the right part have?" / "The other way: cut across. Top: … Bottom: …". The colors stay green and pink; I took the list's "or the caption names the part by place" option.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C2-01 | Fixed | Once step 1 is past with no tap, the steps and the picture use the cut after 5 (`cut \|\| (done >= 1 ? 5 : 0)`). Since C2-08, every cut is right, so step 1 can no longer reach Show me; the fallback stays as a guard. Show me on the next steps (after any cut) keeps its picture: `r2f-cut-showme-*`. | `units/AreaDistributiveProperty.tsx:760-768` |
| C2-02 | Fixed | Tints on the cut frame: `tintG` / `tintP` in `lFrames`, `splitFrames`; `tint0-2` in `stairsFrames`. They are turned off during the corner "fill" frames and turned back on for the hint frames. This covers U4 Check Q1, Q2 and Q3; Practice Cut and add (both cuts, and the colors stay after the tap); Its own side; Stairs (teal); the U4 Test green-part, own-side and stairs questions; and the Module Test. The Test file header notes it. | `diagrams/scenes4.tsx:146-150`, `:198-200`, `:224` (corner), `:332` (hints), stairs `:368-392`; `diagrams/scenes3.tsx:46-49`, `:115`; `units/CompositeRectilinearAreasTest.tsx:9` |
| C2-03 | Fixed | **U3 Choose the cut:** before the tap, the picture box shows the plain rectangle ("R rows of Cn. Where do you cut?"). With Show hint, the top is ringed and rows of 5 are lit green: the new `plain` / `hintFive` frames.<br>**U4 Cut and add:** before the tap, the box shows the plain shape. | `diagrams/scenes3.tsx:178-198`; `units/AreaDistributiveProperty.tsx:764-766`; `units/CompositeRectilinearAreas.tsx:717` |
| C2-04 | Fixed | Each stairs label is two short lines in its own column: a blue "6 rows" on top of "of 3" with an orange 3. The labels sit above their own step, so the taller step's outline never runs through them. "1 row" grammar is used. Cells are a bit larger and y0 is 46. No number is hidden, because no stairs step asks for a row count. | `diagrams/scenes4.tsx:351-392` |
| C2-05 | Fixed | New `ownSideL()`: the pink rows are drawn first, spread over 2–5 (5 only with 6 green rows), then the other sides around them, with the same no-printed-answer rules. Practice and the U4 / Module Test both use it. Spread: 2 = 24.9%, 3 = 22.3%, 4 = 25.0%, 5 = 27.9%. | `diagrams/scenes4.tsx:59-80`; `units/CompositeRectilinearAreas.tsx:742`; `units/CompositeRectilinearAreasTest.tsx:51` |
| C2-06 | Fixed | New `stairsDraw()`: 2–4 wide, the tallest step 5–7 rows, the shortest 2–4 rows (and at least 2 below the tallest), with no area equal to a printed number. Practice and Test both use it. Top answers: 13.3%, 23.7%, 24.2%, 12.6%. | `diagrams/scenes4.tsx:82-96`; `units/CompositeRectilinearAreas.tsx:1009`; `units/CompositeRectilinearAreasTest.tsx:167` |
| C2-07 | Fixed | The Watch L is 5 rows of 5 + 2 rows of 3 (25 + 6 = 31) in Cut the L and in A corner is missing. The header numbers were updated. No Look-here frame Check Q1 points to shows 20 now. | `units/CompositeRectilinearAreas.tsx:15-24`, `:38`, `:40` |
| C2-08 + E2-33 | Fixed (lead call) | Every offered cut is right. A cut that is not after 5 or after Cn − 5 shows "That works. Rows of 5 are easy to add, too." under the ✓ (the step's `explain`). The green, pink and whole steps, the pictures and the wrap-up all come from the student's own cut, built when it is tapped. `RectCutPick` gained an optional `min` (default 1 = unchanged). | `units/AreaDistributiveProperty.tsx:608-777`; `diagrams/CutPick.tsx:18-22`, `:63` |
| C2-09 | Fixed | The replay uses `lFrames(l, { place: true })`: captions by place, no "green" / "pink" words. Checked by script: 0 replay captions name a color. | `diagrams/scenes4.tsx:35-39`, `:201-219`, `:253-268`; `units/CompositeRectilinearAreas.tsx:704-722` |
| C2-10 (Polish) | Fixed | The pick step's line under the chip: "Cut down: each part keeps its own side." / "Cut across: the top part is 5 − 2 rows." | `units/CompositeRectilinearAreas.tsx:671-674` |
| E2-34 | Fixed | Each story stores `aCovers`: "The stickers cover the inside …". | `units/Perimeter.tsx:549-552`, `:578`, `:584` |
| E2-35 | Fixed | "Look here. Add the two parts for each cut." | `units/AreaDistributiveProperty.tsx:30` |
| E2-36 | Fixed | Across: "That uses the whole left side. Green has its own side: 3." / "… Pink has its own side: 2." (with the real numbers). Down keeps the old text. `partWhy` got an optional message. | `units/CompositeRectilinearAreas.tsx:541-547`, `:589-590`, `:605` |
| E2-37 | Fixed | "Right!" after a correct No: U1 Q2, U3 Q4, U5 Q4. | `units/UnderstandingAreaAsTiling.tsx:146`; `units/AreaDistributiveProperty.tsx` (Q4 praise); `units/Perimeter.tsx:261` |
| E1-18 | Fixed | "What is the area of the pink part?" in the U3 Test two-cuts item, which the Module Test reuses. | `units/AreaDistributivePropertyTest.tsx:118` |
| E2-38 | Fixed | U4 Now you try remembers which cuts are finished. After both: "Yes! 9 + 14 = 23. Both cuts make 23." | `units/CompositeRectilinearAreas.tsx:367-415` |
| E2-39 | Fixed | "The top is 6 feet long. The side is 4 feet wide." | `diagrams/scenes2.tsx:66-75` |
| E2-40 | Fixed | "A rectangle is 4 rows of 7. Cut it into two parts." | `units/AreaDistributiveProperty.tsx:754` |
| E2-41 | Fixed | "Look here. Take the green top away from the whole bottom." | `units/CompositeRectilinearAreas.tsx:30` |
| E2-42 | Fixed | The vocabulary quotes were updated (rug frame; missing side 24: 4, 8 … 24). New rows for "That works." and the place words. | `_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md` |
| E2-43 | Fixed | "A fence goes around a garden. 9 + 3 + 9 + 3 = ☐." | `units/Perimeter.tsx:88` |
| E2-44 | Fixed | "The sides you know make 14. Take 14 away from 20." (Check and Practice). | `units/Perimeter.tsx:197`, `:694` |
| C1-25, C1-27 | Not fixed (by the list) | Both are shared changes, listed by the lead. | |
| Extra | Fixed | The across-cut captions said "1 rows" when the top part is 1 row: "Green: 4 − 3 = 1 rows", "Green: 1 rows of 2". They now say "1 row" (also in the spoken version). Practice never draws such an L, because a 1-row top part makes the green area equal the printed top. The Watch and other uses of `lFrames` could. | `diagrams/scenes4.tsx:209-224`, `:253-255` |
| Extra | Fixed | The first `stairsDraw` could draw the middle step as tall as the first (a = 5, c = 4). It now draws c ≤ a − 2; checked over 20,000 draws: 0. | `diagrams/scenes4.tsx:91` |

"Try one like it" (`onRetrySame` with the retry lock) and the CFU Look-here pointers were already in place. They were checked and not changed.

## 3. Changed files (the next round re-checks these)

- `units/AreaDistributiveProperty.tsx`: Choose the cut rewritten; LOOK.other; Q4 praise.
- `units/AreaDistributivePropertyTest.tsx`: E1-18.
- `units/CompositeRectilinearAreas.tsx`: Watch L; LOOK.noNum; Now you try; partWhy; cutL pick, picture and replay; ownSide; stairs.
- `units/CompositeRectilinearAreasTest.tsx`: ownSide; stairs; header.
- `units/Perimeter.tsx`: E2-34, E2-37, E2-43, E2-44.
- `units/UnderstandingAreaAsTiling.tsx`: E2-37.
- `diagrams/scenes2.tsx`: E2-39.
- `diagrams/scenes3.tsx`: tints; ringTop; plain / hintFive frames.
- `diagrams/scenes4.tsx`: tints; `place`; `ownSideL`; `stairsDraw`; stairs labels; "1 row".
- `diagrams/CutPick.tsx`: optional `min`.
- `_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md`.
- No shared file. No other lab is affected.

## 4. New or rewritten student text

- **U3 Choose the cut:**
  - story "A rectangle is R rows of Cn. Cut it into two parts."
  - after a non-5 cut: "That works. Rows of 5 are easy to add, too."
  - after a 5 cut: "Rows of 5 are easy to add."
  - picture captions "R rows of Cn. Where do you cut?" and "Rows of 5 are easy to add." (hint)
  - wrap-up (unchanged form) "… A cut after 5 works too."
- **U3 LOOK.other:** "Look here. Add the two parts for each cut."
- **U3 Check Q4 praise:** "Right! The pink part needs all 3 rows."
- **U3 Test:** "Both cuts make N. In Cut 2, the green part is N. What is the area of the pink part?"
- **U4 Watch:** the Cut the L numbers are now 5, 5, 3, 2 → 25 + 6 = 31; the corner numbers are 40 − 9 = 31, and "The same as cutting it into parts: 25 + 6 = 31."
- **U4 LOOK.noNum:** "Look here. Take the green top away from the whole bottom."
- **U4 Now you try (both cuts):** "Yes! 9 + 14 = 23. Both cuts make 23."
- **U4 Cut and add:**
  - "Cut down: each part keeps its own side." / "Cut across: the top part is gh − ph rows."
  - "That uses the whole left side. Green has its own side: N." / "… Pink has its own side: N."
- **U4 replay:**
  - "The other way: cut down."
  - "The other way: cut across. Top: gh − ph = N rows. Bottom: gw + pw = N in each row."
  - "The left part / The top part: N rows of N. …"
  - "How many rows does the right part / bottom part have? Look at its own side: N."
  - "The right part / The bottom part: N rows of N. …"
- **U4 stairs labels:** "6 rows / of 3" (two lines).
- **U1 Check Q2:** "Right! There is a gap. A space has no square."
- **U5:**
  - "Right! Not the same area."
  - "A fence goes around a garden. 9 + 3 + 9 + 3 = ☐."
  - "The sides you know make N. Take N away from N."
  - "The stickers cover the inside: N rows of N." / "N goes around. The stickers cover the inside."
- **U2 rug Watch:** "The top is 6 feet long. The side is 4 feet wide."

## 5. Verification

**Static checks**
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` gives **0 errors** in the app. The temporary harness had 2 type errors of its own, and it is now deleted.
- **eslint** on the lab folder and the shell: **0 errors**. The 39 warnings are the existing kinds (react-refresh; 1 unused disable comment in the shell).
- **Build:** `npx vite build` (to a scratch `--outDir`, since deleted) **built**. The only warnings are the existing chunk-size and dynamic-import ones.
- **Test import check:** no `*Test.tsx` imports its unit file.
- **English check:** `node scripts/english-check.cjs --grade 3` on the shell and the lab: 746 strings, **0% over the limit** in every kind. The flags are 16 "whole" homophone notes (2 new ones are E2-36's approved wording, said over the picture) and the 3 known false "1 points" plurals.

**Brute force** (vite `ssrLoadModule`; scratch scripts, since deleted)
- **Practice:** 2,000 draws per U3 and U4 bucket. Choose the cut was played with a random offered cut (57% not after 5); Cut and add with a random down or across cut.
- **Tests:** U3 Test, U4 Test and Module Test, 1,000 sittings each. `stairsDraw` 20,000 draws; `ownSideQuestion` / `stairsQuestion` 5,000 each.

| Check | Result |
|---|---|
| Test repeats | **0** in the U3 Test, U4 Test and Module Test. |
| Yes/No | U3 Test Q3 / Q8: 50.0%. Module Q2 50.5%, Q7 51.8%, Q12 50.4%, Q22 50.3%. Module Q25 (two-way A/B): 48.9 / 51.1%. |
| No answer above 40% in any slot | Every Test number slot is ≤ 40%. **Practice:** ownSide step 1 top answer 27.7%, step 2 22.6%; stairs steps 13.3 / 23.7 / 24.2 / 12.6%; Choose the cut steps ≤ 15.6%. |
| Printed number = answer | **0** in every Test (U3, U4, Module). Practice: 0 in split5, rowsTall, checkSplit, twoCuts, ownSide, noNumber, corner and stairs (after the range fix). Left out on purpose, as in round 1: answers that equal an earlier answer in the same problem. The only cases are (a) a student's own middle cut in Choose the cut (4 of 8: green 20, pink 20) and (b) a Cut and add L whose two parts have the same area. In both, the printed number is the green total the student just found. |
| Every offered cut graded right | Yes in all 1,000 tries. The extra "That works" line appears exactly for non-5 cuts. |
| No empty picture | Choose the cut: 0 empty pictures with done = 0–3, with or without help. Cut and add before the tap: 0 empty. |
| Unit word before the unit pick | **0** of 3,000 areaOrPerim draws ("square" never appears before the pick). |
| Part-color question over an uncolored picture | **0.** Checked on the ask frame and the hint frame of every step that names the green part, the pink part or the part on the right, in all 10 U3/U4 buckets (about 64,000 checks), and on every Test / Module Test still. |
| `speakableText` | Clean: no "what number", no raw × or ÷, no stray "]". New lines are read as written (for example "4 minus 2 rows", "15 plus 8 equals 23"). |
| Stairs labels | Always "N rows of N", read in full. |

**Browser** (headless Edge, own profile, `--virtual-time-budget`, vite on port 9966, a temporary harness page, since deleted). Screenshots are kept in `screenshots/`:
- **Choose the cut after a non-5 cut** (✓, "Cut after 3", "That works. Rows of 5 are easy to add, too.", the green part asked over green): `r2f-cut-non5-820.png`, `-1180x820.png`, `-1366x768.png`.
- **Choose the cut, help ladder** (non-5 cut, then wrong, wrong, Show me on the green step, Got it; the pink step still has its picture): `r2f-cut-showme-820.png`, `-1180x820.png`, `-1366x768.png`. Logged lines: "Not yet. Look at the diagram and try again." + "The green part keeps all 4 rows. 4 rows of 3." (twice), then "Here's how: 4 rows of 3: 3, 6, 9, 12. 4 rows of 3 equals 12. The answer is 12."
- **Choose the cut finished after Show me**, then "Try one like it": `r2f-cut-finish-820.png` (the log shows "Try one like it -> same kind").
- **Before the tap / Show hint before the tap:** `r2f-cut-before-820.png`, `r2f-cut-hint-820.png`.
- **U4 Test "What is the area of the green part?"** (parts tinted): `r2f-test-green-820.png`, `-1180x820.png`, `-1366x768.png`.
- **Stairs step 3** (labels in their columns, teal tinted): `r2f-stairs-3-820.png`, `-1180x820.png`, `-1366x768.png`.
- **Also:** `r2f-cutl-across-820.png` (Cut across, green step after a wrong try), `r2f-cutl-replay-820.png` (the replay by place), `r2f-own-ask-820.png`, `r2f-test-stairs-820.png`, `r2f-test-own-820.png`.

## 6. Noticed, not fixed

- **Module Test Q25 (sameFence)** offers "The same" as a third button, and it is never the right answer. This is by design (same fence, different area), but it is a constant wrong choice. For the next round to judge.
- **U4 Watch Stairs tab** ([4, 3, 2] × 2 = 8, 6, 4) shows 8 (Check Q1's pink answer) and 4 (Check Q4's corner answer). It is a tab, not on screen with the Check unless tapped, and no Look-here points there for those items. Unchanged from before.
- **Cut and add** can still draw an L whose two parts have the same area (the pink answer equals the green total just found). Round 1's rules allow it (an earlier answer). A one-line redraw would remove it if wanted.
- **Choose the cut** now draws 7 in a row more often than 8 or 9, because of the no-clash sizes (see call 2).
