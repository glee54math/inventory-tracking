# MG6 Area & Perimeter: round 3 fixes (2026-12-05, final pass)

- **Fixer:** math-lab-fixer (a general-purpose agent following `pel-sr-ims/.claude/agents/math-lab-fixer.md`).
- **Fix list:** `round-3-merged.md`. Mr. Lee was away, so the lead's calls count as approved. Details come from `round-3-curriculum.md` (C3) and `round-3-english.md` (E3).
- **Paths:** relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/` unless shown in full. Line numbers are after the fixes.
- **Shared files:** none edited. Fractions Foundations files and `ffr2f-harness.*` were not touched.

## 1. Summary

**All 7 Fix items are Fixed** (C3-01, C3-02, E3-45, E3-46, E3-47, plus the Polish items C3-03 and C3-05). The four "leave as is" items (C3-07, C3-08, C3-04, C3-06) were left alone, and so were the shared C1-25 and C1-27.

**One call I made myself; tell me if it's wrong:**
- **C3-02.** The lead said to keep the Watch and change Check Q2 and Q3. I did not use the checker's suggested numbers, because each one still clashes with a Look-here stop:
  - Q2 "pink top 6" clashes because the "A side with no number" stop prints the green side **6**.
  - Q3 "4 rows of 5 = 20" clashes because the "Cut the L" own-side stop can still show the fading counts 5, 10, 15, **20**, 25 (seen on screen).
  - **New Q2:** L `{gw 6, gh 5, pw 4, ph 3}`. The whole bottom is 10 and the green top is 6, so 10 − 6 = **4**. Then 3 rows of 4 = 12, and 30 + 12 = 42.
  - **New Q3:** L `{gw 2, gh 7, pw 6, ph 4}`. The pink part has **4** rows. Then 4 rows of 6 = 24, and 14 + 24 = 38.
  - None of the answers 4, 12, 42, 4, 24 or 38 is printed on the Watch frame that its Look here stops on.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C3-01 | Fixed | Choose the cut draws `R = randInt(2, 6)`. With `cutClash` there are now 10 sizes (6×7, 6×8 and 6×9 were added), each about 10% of draws. On the taught cut after 5, the top green answer is **30 at 29.8%** (25 is the next). The header comment was updated. | `units/AreaDistributiveProperty.tsx:633`, `:610-617` |
| C3-02 | Fixed (my numbers, see §1) | Check Q2 and Q3 have new shapes. Every `why`, nudge, showText, praise, picture label and prompt was rewritten to match. Check Q1, Q4 and the Watch are unchanged. The header comment lists the new Check answers. | `units/CompositeRectilinearAreas.tsx:18-27`, `:80-81`, Q2 `:150-207`, Q3 `:212-270` |
| E3-45 | Fixed | "That works. Next time, try rows of 5. They are easy to add." | `units/AreaDistributiveProperty.tsx:657` |
| E3-46 | Fixed | The plain-rectangle caption is now "R rows of Cn. It is not cut yet." | `diagrams/scenes3.tsx:187` |
| E3-47 | Fixed | "Cut across: the green part is gh − ph rows." | `units/CompositeRectilinearAreas.tsx:687` |
| C3-03 (Polish) | Fixed | Both Cut and add halves now redraw any L whose two parts have the same area. The pick half checks both cuts. This is the new `sameParts` helper. | `units/CompositeRectilinearAreas.tsx:630-641`, `:673-675` |
| C3-05 (Polish) | Fixed | In the corner frames, the pink top label (`pTop`) is hidden. A copy (`pTopC`) shows the same number above the big rectangle's top, over the corner's columns and outside the red corner. Both go back to normal for the hint frames. Not used with `missingWidth` (no lab shape uses both). | `diagrams/scenes4.tsx:175-177`, `:299`, `:335` |
| C3-07, C3-08, C3-04, C3-06 | Left as is (lead call) | | |
| C1-25, C1-27 | Not fixed (shared, by the list) | | |

"Try one like it" (`onRetrySame` with the retry lock) and the CFU Look-here pointers were already in place. Neither was changed.

## 3. Changed files (the next round re-checks these)
- `units/AreaDistributiveProperty.tsx`: C3-01, E3-45
- `units/CompositeRectilinearAreas.tsx`: C3-02, C3-03, E3-47
- `diagrams/scenes3.tsx`: E3-46
- `diagrams/scenes4.tsx`: C3-05. This file is also used by the U4 Test and the Module Test corner stills. Only the label's position changed, not its number.
- `_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md:49`: the "That works." row quotes the new line (E3-45).
- No shared file. No other lab is affected.

## 4. New or rewritten student text
- **U3 Choose the cut:**
  - after a cut that isn't after 5: "That works. Next time, try rows of 5. They are easy to add."
  - picture caption: "R rows of Cn. It is not cut yet."
- **U4 Cut and add (across):** "Cut across: the green part is gh − ph rows."
- **U4 Check Q2:**
  - picture label: "A shape: the whole bottom is 10, the green top is 6, the pink top is a question mark"
  - nudge: "The whole bottom is 10. Take away the green top, 6."
  - why: "10 is the whole bottom. Take away the green top." / "6 is the green top. Take it away from 10." / "Take away, do not add: 10 − 6."
  - show: "10 − 6 = 4. The pink part's top is 4."
  - praise: "Yes! 10 − 6 = 4."
  - next step:
    - prompt: "3 rows of 4 = ☐."
    - nudge: "Add the rows of 4: 4, …"
    - why: "3 + 4 adds the sides. Add the rows." / "That is one row. Pink has 3 rows."
    - show: "4, 8, 12."
    - praise: "Yes! 3 rows of 4 = 12."
  - last step:
    - prompt: "30 + 12 = ☐. What is the whole area?"
    - nudge: "Add the parts: 30 + 12."
    - why: "Add 12, not take away."
    - show: "30 + 12 = 42."
    - praise: "Yes! 42 square units."
- **U4 Check Q3:**
  - picture label: "… with side numbers 2, 7, 6 and 4"
  - why: "7 is the green side. Pink has its own side." / "6 is the pink top. Look at its side."
  - show: "The pink part's own side is 4. 4 rows."
  - praise: "Yes! The pink part has 4 rows."
  - next step:
    - prompt: "4 rows of 6 = ☐."
    - nudge: "Add the rows of 6: 6, 12, …"
    - why: "That uses 7 rows. Pink has 4 rows." / "4 + 6 adds the sides. Add the rows." / "That is one row. Pink has 4 rows."
    - show: "6, 12, 18, 24."
    - praise: "Yes! 4 rows of 6 = 24."
  - last step:
    - prompt: "Green is 7 rows of 2 = 14. 14 + 24 = ☐."
    - nudge: "Add the parts: 14 + 24."
    - why: "Add the parts, not take away."
    - show: "14 + 24 = 38."
    - praise: "Yes! 38 square units."

## 5. Verification

**Static checks**
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json`: **0 errors** (run again after the last edit).
- **eslint** on the lab folder and the shell: **0 errors**, 39 warnings (the same kinds as before).
- **Build:** `npx vite build` to a scratch outDir (since deleted): **built**. The only warnings are the existing chunk-size and dynamic-import ones.
- **Test import check:** no `*Test.tsx` imports a unit file.
- **English check:** `english-check.cjs --grade 3` on the shell and the lab: **0% over the limit** in every kind. The same 19 known flags as round 3: 16 "whole" notes and 3 false "1 points" plurals. No new flags.

**Brute force** (vite `ssrLoadModule`, scratch script, since deleted)

| Check | Result |
|---|---|
| Choose the cut, 10,000 draws | Each of the 10 sizes is 9.6–10.5% of draws. **Cut after 5:** the green answer's top value is 30 at 29.8%. **Random cut:** the top answer is 17.1% for green, 12.0% for pink and 11.1% for the whole. Printed number = answer: **0**. The new line appears on 2,844 of 2,844 cuts that aren't after 5 or after Cn − 5, and never on the others. |
| Cut and add, 10,000 draws (half words, half pick) | Equal-area parts: **0** (it was about 5%). Top answers: 13.9% / 14.9% / 8.7%. The across line matches "Cut across: the green part is N − N rows." in 2,496 of 2,496 across cuts. Printed label = answer on each step's picture: **0 of 12,535**. |
| Other U3 and U4 Practice buckets, 4,000 each | Every top answer is ≤ 35.3% (U3 "How many rows?" step 1 is 35.3%). |
| U3 Test / U4 Test / Module Test, 1,500 sittings each | **0** sittings with a repeat. Every number slot is ≤ 40%: the U4 Test top is 29.2%. The only slots near 50% are the two-way ones: Yes/No, and Module Q25 A/B at 51.9%. |
| Printed number = answer (Tests) | Only on the questions where the student is meant to read the rows off a printed side: U3 Test Q5 "How many rows tall?", U4 Test Q3 and Module Q11/Q17 "How many rows does the pink part have?". That is the answer's own side label, by design. No other slot. The script also flags the number 2 in the caption "Cut it into 2 rectangles"; that is not a printed answer. |

**Browser** (headless Edge, own profile, `--virtual-time-budget`, vite on port 9966, a temporary harness page). The harness, the profile, the scripts and the server are gone now. Screenshots are kept in `screenshots/`:
- **Choose the cut, 6-row draws:**
  - `r3f-u3-cut-6rows-before-820.png` and `-1180x820.png`: 6 rows of 7, plain shape above the tap widget.
  - `r3f-u3-cut-6rows-non5-820.png` and `-1180x820.png`: 6 rows of 7, cut after 3. The ✓ shows "That works. Next time, try rows of 5. They are easy to add."
  - `r3f-u3-cut-6rows-showme-820.png`: 6 rows of 9, cut after 3. Wrong, wrong, then Show me plays "6 rows of 3" on the student's cut.
  - `r3f-u3-cut-6rows-finish-820.png`: then Got it, the pink and whole steps, and the wrap-up. It shows "Solved, with help.", no star, and "Try one like it".
- **Unit 4 Check Q2:**
  - `r3f-u4-check-q2-820.png` and `-1180x820.png`: the new shape (10 bottom, 6 green top, ?).
  - `r3f-u4-check-q2-lookhere-820.png` and `-1180x820.png`: wrong (10), wrong (6), then Look here. It stops on "A side with no number", step 3. The labels on screen are 5, 6, ?, 2 and 8, with no 4.
- **Unit 4 Check Q3:**
  - `r3f-u4-check-q3-820.png` and `-1180x820.png`: the new shape 2 / 7 / 6 / 4. Page zoom is 0.62 and 0.45, so the third question fits in the window.
  - `r3f-u4-check-q3-lookhere-820.png` and `-1180x820.png`: wrong (7), wrong (6), then Look here. It stops on "Cut the L", step 4, with the pink side 2 ringed. The labels are 5, 5, 25, 3 and 2, with no 4.
- **Corner (C3-05):** `r3f-u4-corner-pinktop-820.png`. The orange "3" now sits on the big rectangle's top line, above the red corner.
- The Watch and Now you try are hidden in the question shots, because headless Edge doesn't paint after a scroll.
- The spoken text could not be logged: there is no voice in headless Edge. The help-ladder lines were checked on screen.

## 6. Noticed, not fixed
- **Check answers repeat across questions.** 4 is the answer to Q2 step 1, Q3 step 1 and Q4 step 2. 24 is the answer to Q3 step 2 and Q4 step 1. Each comes from a different fact, and no rule is broken. I'm noting it only in case the next pass wants more variety.
- **Choose the cut can draw the same size twice in a row** (about 10%, since there are 10 sizes). "Try one like it" still draws a different problem (`makeUnlike`).
