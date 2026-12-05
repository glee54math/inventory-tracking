# MG6 Fractions Foundations: round 3 fixes (final pass, 2026-12-05)

- **Fixer:** math-lab-fixer, round 3 (the last pass; no round 4). Source list: `round-3-merged.md` (lead calls made while Mr. Lee was away count as approved). Details are in `round-3-curriculum.md` (C3-xx) and `round-3-english.md` (E3-xx).
- **Paths** are relative to `src/pages/math-levels/MG6/FractionsFoundationsLab/` unless they start with `MG6/` or `_planning/`. Line numbers are after the fixes.
- **Shared files:** none edited. `QM` is kept (E3-63).
- **Screenshots:** `screenshots/r3f-*.png` (29 files, all kept).

## 1. Summary

**Fixed: all 12 items.** That is C3-01 to C3-07 and E3-58 to E3-62, including the optional C3-07, which turned out to be a one-line change. Nothing needs a decision. E3-63 (keep `QM`) needed no change.

C3-01 needed more than the agreed move. With the tap line in the picture box, the marks were still **37 px** at 1180×820, because the left column is only about 393 px wide. Two small changes inside the lab fixed it:
- A lab-only CSS rule widens the picture column while the tap line is in it.
- The line now runs closer to the edges of its drawing.

Each eighth now measures **63 / 45.6 / 58 px** at 820×1180, 1180×820 and 1366×768.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C3-01 + C3-02 | Fixed | Practice "Make the marks, then place it", step 2: the `TapMark` (with its Check button) is drawn in the picture box, so the box is no longer empty. How it works: the problem's `visual` shows a `<ToolSlot>` while step 2 is open; the step's `render` wraps `TapMark` in `<InSlot>` (a React portal), so onDone / onWrong still go through the engine. After a miss, the hint picture sits above the tap line. During Show me the normal picture plays. Also: the line runs from 16 to 304 (was 24 to 296) of its 320-wide drawing. When the tool is in the box and the layout has two columns, the picture column is `1.5fr` (lab CSS). **Measured eighth tap zones: 63.0 × 105 px (820×1180), 45.6 × 76 px (1180×820), 58.1 × 97 px (1366×768).** | `diagrams/tools.tsx:214-217, 259-295`; `units/FractionsOnANumberLine.tsx:449-474, 507-518`; `MG6/MG6_FractionsFoundationsLab_styles.css:327-337` |
| C3-03 | Fixed | Check Q1 step 2's show-it, and its replay after a right answer, is now ask → count (counts the 6 sixths). The "1 whole" ring and "6 sixths fill 1 whole bar" first appear as step 3's hint after a miss. Step 3 `why[6]`: "6 counts the parts. How many whole bars are blue?" Browser: "fill 1 whole bar" is not on the page while the replay plays or when step 3 opens, at all 3 sizes. | `units/FractionsEqualToWholeNumbers.tsx:111-113, 135` |
| C3-04 | Fixed | New `cover` frame in `sameWholeFrames`, after the stretch. A violet line goes down from the end of 1 bigger part, and the smaller parts under it are numbered 1 … b ÷ a on the stretched bar. Caption: "4 eighths cover 1 half: 1, 2, 3, 4." Sam step 1: hint stays `stretch`, and Show me plays ask → cover. Steps 2 and 3 ask on `cover` and play cover → sign. The Watch "Same whole?" (1 fourth vs 1 half) gets the same beat ("2 fourths cover 1 half: 1, 2."). Check Q3 (thirds vs halves) has no cover, so it is unchanged. | `diagrams/scenes5.tsx:122, 136-145, 166-177, 181`; `units/ComparingFractions.tsx:561-565, 578, 589, 596` |
| C3-05 | Fixed | New `lineAsk` frame in `wholesFrames` (line on, not in the Watch): the empty line with no hops yet, caption "Here is a number line from 0 to 2." Check Q2 step 3 uses `{ ask: lineAsk, from: lineAsk, to: eq }`. The Practice "Count the wholes" line draws get the same still beat in their Show me. | `diagrams/scenes3.tsx:86, 121-131, 154`; `units/FractionsEqualToWholeNumbers.tsx:188-189` |
| C3-06 | Fixed | "That counts the hops. Which whole number do you land on?" | `units/FractionsEqualToWholeNumbers.tsx:550` |
| C3-07 | Fixed (small change) | A 2nd Unit 4 Watch tab, "The ends match": 3 sixths vs 4 eighths, the ends test, and "Same amount. 3 sixths and 4 eighths are equivalent." This cross pair is not "cut again", and Practice and the Tests don't use it (they use 2 fourths or 1 half vs 3 sixths). Units 2 and 3 already have 2 tabs each. | `units/EquivalentFractions.tsx:35-37, 54` |
| E3-58 | Fixed | "No. One bar is only part blue." (No Show me, No explain, Unit 3 Test, and the Module Test through it.) | `units/FractionsEqualToWholeNumbers.tsx:743-746`; `units/FractionsEqualToWholeNumbersTest.tsx:81` |
| E3-59 | Fixed | Prompt: "Cut each space in half, 3 times. How many equal spaces?" showText: "Cut each space in half, 3 times: 2, 4, 8. 8 equal spaces." | `units/FractionsOnANumberLine.tsx:177, 183` |
| E3-60 | Fixed | Q4 `why[2]`: "2 sixths = 2 sixths. Type a bigger top number." | `units/ComparingFractions.tsx:63` |
| E3-61 | Fixed | "2 sixths is blue. Which fractions are more than 2 sixths?" | `diagrams/scenes5.tsx:240` |
| E3-62 | Fixed | Watch sign caption: "The parts are the same size. More blue parts make a greater fraction. 3 eighths is less than 5 eighths." An equal pair keeps the old line. Seen in the browser. | `diagrams/scenes5.tsx:62-63` |
| E3-63 | Kept | `QM` left in place, as the merged list says. | — |

**Follow-through:**
- `vocabulary.md` is updated:
  - "the ends match / do not match" (new tab);
  - the "More blue parts…" row now names the Watch caption;
  - the "cover" row adds the "Same whole?" Watch and the Sam Show me.
- Test and Practice match:
  - The Unit 3 Test "No" explain matches Practice.
  - The Sam Test asks on the `ask` frame, so the new frame doesn't change it.
- The Unit 2 Test and Module Test place questions still draw `TapMark` in the Test's one-column card. They get the wider line drawing (x 16–304) and no slot.
- "Try one like it" is already wired. The walks below used it.

## 3. Changed files

- Lab:
  - `diagrams/tools.tsx`
  - `diagrams/scenes3.tsx`
  - `diagrams/scenes5.tsx`
  - `units/FractionsOnANumberLine.tsx`
  - `units/FractionsEqualToWholeNumbers.tsx`
  - `units/FractionsEqualToWholeNumbersTest.tsx`
  - `units/EquivalentFractions.tsx`
  - `units/ComparingFractions.tsx`
- Shell CSS: `MG6/MG6_FractionsFoundationsLab_styles.css` (C3-01 layout rule, lab-only).
- Planning: `_planning/Grade-3/FractionsFoundationsLab/vocabulary.md`, and this file.
- **Not touched:**
  - shared files;
  - the shell `.tsx`;
  - the Module Test file (it changes only through the Test imports);
  - LAB_STATUS, glossaryData, and the rule and agent files.
- Nothing committed.

## 4. New or rewritten student text

- Unit 2:
  - "Cut each space in half, 3 times. How many equal spaces?"
  - "Cut each space in half, 3 times: 2, 4, 8. 8 equal spaces."
- Unit 3:
  - "6 counts the parts. How many whole bars are blue?"
  - "That counts the hops. Which whole number do you land on?"
  - "One bar is only part blue." / "No. One bar is only part blue." (Practice and Test)
  - Picture caption: "Here is a number line from 0 to {2}."
- Unit 4: tab "The ends match". Its captions are generated by the existing `twoBarsFrames` lines: "Two bars, the same whole. Is 3 sixths the same amount as 4 eighths?", "Look at the blue parts in the first bar: 3 sixths.", "Draw a line down from where the blue ends in the first bar. The ends match.", "Same amount. 3 sixths and 4 eighths are equivalent."
- Unit 5:
  - "2 sixths = 2 sixths. Type a bigger top number."
  - "2 sixths is blue. Which fractions are more than 2 sixths?"
  - "The parts are the same size. More blue parts make a greater fraction. 3 eighths is less than 5 eighths."
  - Cover caption: "{c} {b-ths} cover 1 {a-th}: 1, 2, …" (for example "4 eighths cover 1 half: 1, 2, 3, 4.")

## 5. Verification

- **tsc** (`npx tsc --noEmit -p tsconfig.app.json`): **0 errors**.
- **ESLint** (lab folder and shell): **0 errors**, 65 warnings. All of them are `react-refresh/only-export-components` plus the shell's old unused-disable warning. The new warnings come from `makeSlot` being exported from `tools.tsx`, the same kind as before.
- **`npx vite build`:** passes in 29 s (scratch out-dir, deleted). Only the old chunk-size and dynamic-import warnings.
- **Test / unit import check:** no Test file imports a unit file.
- **English check** (`--grade 3`, shell and lab, `--all`): 617 strings, 107 flagged. This is the same accepted set as round 3 English (whole, left over, possible plurals, in all, "Same or not?", the `tools.tsx` button row). Task and after-answer text are 0% over the limit. No new flags.
- **Brute force** (esbuild bundle in the scratchpad, deleted). Every Practice kind in all 5 units: 10,000 draws. Visuals rendered at every help state for 300 draws per kind (59,100 renders). Every Unit Test and the Module Test: 3,000 sittings each.
  - 0 render errors, 0 NaN/undefined. The checker flagged only "11 hops", a false match on its "1 hops" pattern.
  - **0 repeats** in every Test.
  - Highest typed Practice answers, all unchanged from round 2 (no generator was changed):
    - Unit 4 "Same or not?" count "4": 40.1%
    - Unit 4 "Cut each part again" "8": 40.1%
    - Unit 5 Sam cover "2": 39.8%
    - Unit 5 "Same top number" "2": 39.3%
    - Unit 3 "Land on" "2": 39.0%
    - Unit 3 "A whole number?" last step "1": 36.5%
  - These are the round-2-approved borderline spreads. No typed Test slot is above 40%. The script listed Yes / No and sign slots as "custom"; they are forced two- or three-way choices.
- **No answer before it's asked:**
  - Checked in the browser for C3-03 at all 3 sizes: no "fill 1 whole bar" during the step-2 replay or when step 3 opens.
  - C3-05: the step 3 picture is the plain line (no hops).
  - Sam steps 2–3 ask on the cover frame, which shows the step-1 count the student has already given.
- **Browser** (Playwright Chromium, touch on, the real lab shell through a temporary harness on Vite port 9956; voice captured from `speechSynthesis`):
  - Unit 2 place-it: `r3f-u2-place-eighths-{820x1180,1180x820,1366x768}.png` and `r3f-u2-place-wrong1-*.png`. Tap-zone sizes are in the table.
  - Place-it help ladder at 1180×820:
    - wrong, wrong (`r3f-u2-place-wrong2-1180x820.png`), then Show me ("Hop from 0: 1, 2, 3, 4, 5. 5 eighths goes there.", `r3f-u2-place-showme-1180x820.png`);
    - Got it, then the marks step, then "Solved, with help" (`r3f-u2-place-finished-1180x820.png`);
    - "Try one like it" draws a new place-it (fourths).
  - Unit 3 Check: `r3f-u3-check-q1s3-ask-*.png` (step 3 asked on the counted bar), `r3f-u3-check-q1s3-wrong6-*.png` (the new reason), `r3f-u3-check-q2s3-ask-*.png` (the line is on screen with Yes / No), at all 3 sizes.
  - Sam help ladder:
    - wrong 9, wrong 7 (`r3f-u5-sam-wrong2-*.png`), then Show me ending on the cover frame (`r3f-u5-sam-showme-{820x1180,1180x820,1366x768}.png`; trick and honest draws);
    - steps 2–3 finished (`r3f-u5-sam-step2-820x1180.png`, `r3f-u5-sam-finished-820x1180.png`);
    - "Try one like it" draws a new Sam problem. Spoken: "Here's how: 2 eighths cover 1 fourth. 2 eighths. The answer is 2."
  - Watch: `r3f-u4-watch-ends-match-820x1180.png`, `r3f-u5-watch-samewhole-820x1180.png` (cover beat), `r3f-u5-watch-samebottom-sign-820x1180.png` (E3-62 caption).
  - 0 page errors in every run.
- **Housekeeping:**
  - The harness (`pel-sr-ims/ffr3f-harness.html`, `src/ffr3f-harness.tsx`) is deleted, Vite on 9956 is stopped, and the scratch scripts are deleted.
  - No screenshots were deleted.

## 6. Noticed, not fixed

- `diagrams/tools.tsx:84` `HOW[8]` still says "Cut it in half 3 times." This is the Practice make-marks "Start over" reason, which has the same ambiguity as E3-59. A matching fix would be "Cut each space in half, 3 times."
- In landscape, the picture column changes width while step 2 of place-it is open: wider for the tap line, back to normal for Show me and step 3. It works, but the layout moves a little.
- The Unit 2 Test and Module Test place question were not measured in the browser. Tests are one column, so the 560-px-wide line should give about 60 px per eighth.
- At 1180×820 the shared step player's caption list runs past the right edge of the picture box (`r3f-u5-sam-showme-1180x820.png`). This comes from shared layout and was there before.
