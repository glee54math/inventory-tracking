# MG6 Fractions Foundations: round 2 fixes (2026-12-05)

- **Fixer:** math-lab-fixer, round 2. Source list: `round-2-merged.md` (every lead call applied), with the text from `round-2-curriculum.md` (C2-xx) and `round-2-english.md` (E2-xx).
- **Mr. Lee was away.** Calls marked "Claude's call" are mine, made from the saved rules.
- **Paths** are relative to `src/pages/math-levels/MG6/FractionsFoundationsLab/` unless they start with `MG6/` or `_planning/`. Line numbers are after the fixes.
- **Shared files:** none edited. E2-38 (`shared/components/MathText.tsx`) was the lead's fix and is not redone. No `MG6_COORDINATION.md` line was needed.
- **Screenshots:** `screenshots/r2f-*.png` (all kept).

## 1. Summary

**Fixed: all 3 Majors, all 10 Minors (C2-03 to C2-10, E2-40 to E2-47), the 3 English out-of-lane notes, and every C2/E2 Polish item except C2-11.** C2-11 was left for the lead, as the merged list says. Nothing needs a decision.

One new problem turned up in the help-ladder walk and is fixed inside the lab (§6): the reader said "what number" at the end of about 25 questions. The real fix belongs in shared code, so it's noted for the lead.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| **C2-01** (Major) | Fixed | The "Land on a whole number" line runs 1 or 2 wholes past the answer (`landOnEnd`, d · end ≤ 16). The answer equals "last label − 1" in **49.7%** of draws. Step 2 "How many d-ths from 0 to k + 1?" is unchanged. The ring and the "keep hopping" frames still stop at k + 1. The Unit 3 Test `landOnQuestion` uses the same draw. | `diagrams/scenes3.tsx:184-216, 220-224`; `units/FractionsEqualToWholeNumbers.tsx:519-531`; `units/FractionsEqualToWholeNumbersTest.tsx:96-105` |
| **C2-02** (Major) | Fixed | The whole-number draws of "A whole number?" ask "n over d = ?" on the counted bars (`ask: count`). The "1 whole / 2 wholes" rings appear only as the miss hint (`hint: wholes`), and Show me plays count → eq. Unit 3 Check Q1 step 3 is the same. | `units/FractionsEqualToWholeNumbers.tsx:712-713, 753`; `:130-131` (Check) |
| **E2-39** (Major) | Fixed | The same-bottom lines now say "The parts are the same size. More blue parts make a greater fraction." (Check Q1 nudge, Practice sign hint). Check Q4 praise: "Yes! More blue sixths make a greater fraction." The optional part is done too: every cut line says "More equal parts make smaller parts." (Check Q2, Now you try, same-top hint, Sam hint, Watch caption; "Fewer equal parts make bigger parts"). | `units/ComparingFractions.tsx:117, 158, 241, 299, 376, 523, 594`; `diagrams/scenes5.tsx:103-104` |
| E2-40 | Fixed | "Which sign goes in the box?" → "…in the blank?" in Check Q1–Q3, `signStep` (all Practice sign steps), the Test `signPick` (7 Unit Test, 3 Module Test items), the code comments and `vocabulary.md`. | `units/ComparingFractions.tsx:111, 165, 205, 335, 344`; `units/ComparingFractionsTest.tsx:14, 25`; `_planning/Grade-3/FractionsFoundationsLab/vocabulary.md:62` |
| C2-03 | Fixed | Answer spreads. **Unit 1 "Count the parts" and Unit 2 "Name the point":** d is drawn at 15 / 20 / 30 / 35% for 3, 4, 6, 8, then n is even from 2 to d − 1. **Claude's call:** the checker's flat pair list put d = 8 (the "equal parts / spaces" step) at 46.6%, so it is weighted instead. **Unit 3 "A whole number?":** the new shared draw `wholeOrNotDraw`: whole k = 1, 2, 3 (a third each); not whole "how many more" is even from 1 to d − 1, with no halves. New spreads are in §5. | `units/WhatAFractionIs.tsx:403-415`; `units/FractionsOnANumberLine.tsx:385-397`; `diagrams/scenes3.tsx:226-252`; `units/FractionsEqualToWholeNumbers.tsx:693-697` |
| C2-04 | Fixed | The bar count no longer predicts Yes / No. Whole draws: k = 2 shows 2 or 3 bars (the last one empty), k = 1 shows 1 bar, k = 3 shows 3. Not whole: k + 1 bars, k = 0 / 1 / 2 at ⅓ / ⅙ / ½. Yes rate: **1 bar 49.7%, 2 bars 50.4%, 3 bars 49.7%**. The Test uses the same draw. | `diagrams/scenes3.tsx:226-252`; `units/FractionsEqualToWholeNumbersTest.tsx:78-82` |
| C2-05 | Fixed | Yes pairs across two cuts: 1 half vs 3 sixths, and 2 fourths vs 3 sixths (listed twice, so the typed count "2" stays at 40% or less). 1 half vs 4 eighths was tried first and dropped: it pushed "2" to 40.6%. Cross pairs are now about ⅓ of both the Yes and the No draws, in Practice and the Test. | `units/EquivalentFractions.tsx:318-346, 350-352`; `units/EquivalentFractionsTest.tsx:81-96, 126` |
| C2-06 | Fixed | The stretched Sam bar: only the part fills (which have no stroke) scale. The cuts slide to their new places (translate), and the outline fades to a new full-width outline (`uO2`). There are no thick black ends and no orange block. See `r2f-u5-sam-trick-wrong1-hint-*.png` (1 half stretched about ×4). | `diagrams/scenes5.tsx:125-127, 141-151` |
| C2-07 | Fixed | Sam step 1 has `hint: f.at.stretch`. After a miss, the picture lays the bars on the same whole. | `units/ComparingFractions.tsx:561-562` |
| C2-08 + C2-14 | Fixed | Check Q4 is now "2 over 6 < ? over 6. Type a top number to make it true." It accepts 3–6 and has its own frames (`moreThanFrames`): it shades 1 more part ("3 sixths is more than 2 sixths"), then 1 more. Its Look here (the Watch's 3 eighths vs 5 eighths) now shows different numbers. Any number from 7 up says "The bar has only 6 sixths. Type 6 or less." | `diagrams/scenes5.tsx:209-232`; `units/ComparingFractions.tsx:60-66, 72-73, 225-244` |
| C2-09 | Fixed (lab CSS) | `.ff-lab { padding-bottom: 110px }` and `html:has(.ff-lab) { scroll-padding-bottom: 110px }`. In the real shell at 820×1180, the page bottom clears the toolbar (last button bottom 909 px, toolbar top 1112 px). No button is under the toolbar at any of the 3 sizes. **Note for the lead:** the same two lines could go into the shared toolbar layout for every read-aloud lab. | `MG6/MG6_FractionsFoundationsLab_styles.css:314-325` |
| C2-10 | Fixed | `TapMark` is drawn at `width: min(560px, 92vw)` (viewBox unchanged), so an eighth's tap zone is about 60 px. | `diagrams/tools.tsx:221-223` |
| E2-41 | Fixed | Watch "Same whole?" now says "The wholes are not the same size. Which is bigger, 1 fourth or 1 half?" | `diagrams/scenes5.tsx:135-136` |
| E2-42 | Fixed | Unit 1 Look here: "Look here. The bottom number tells the equal parts. The top number tells the blue parts. Type the top number first." | `units/WhatAFractionIs.tsx:34` |
| E2-43 | Fixed | Unit 3 Key Idea: "A fraction is a whole number when it fills whole bars. No parts are left over." | `units/FractionsEqualToWholeNumbers.tsx:810` |
| E2-44 | Fixed | Test "No" explain: "No. The last bar is not full." | `units/FractionsEqualToWholeNumbersTest.tsx:81` |
| E2-45 | Fixed | The reverse words draw stays in the present tense: "How many parts does Ana take?", "…Ana takes 6.", "Ana takes 6. How many are left?", "That is all the parts. Ana takes some." | `units/WhatAFractionIs.tsx:435, 446, 451, 457` |
| E2-46 | Fixed | Equal draws use the same frame: "How many more sixths are in 3/6 than in 3/6?" (answer 0). | `units/ComparingFractions.tsx:403-409` |
| E2-47 | Fixed | Practice title and label: "Make the marks, then place it". `vocabulary.md` is updated too. | `units/FractionsOnANumberLine.tsx:446, 615`; `vocabulary.md:33, 35` |
| Out of lane: Test labels | Fixed | No Test picture label states an answer: "Bars in fourths, all blue", "A bar in equal parts, all blue", "Whole bars, each cut into equal parts", "Bars in fourths, some parts blue", "Two bars in fourths, some parts blue", "A bar in equal parts, some blue" (Unit 4), "A number line from 0 to 1, with a point" (Unit 2 name-the-point). Brute force: 0 labels contain a typed answer. | `units/FractionsEqualToWholeNumbersTest.tsx:25, 45, 67, 81, 89`; `units/EquivalentFractionsTest.tsx:103`; `units/FractionsOnANumberLineTest.tsx:23` |
| Out of lane: k = 1 empty bar | Fixed | Yes draws with k = 1 show one bar only (`wholeOrNotDraw`). | `diagrams/scenes3.tsx:239-243` |
| Out of lane: Sam step 1 hint | Fixed | "Make the wholes the same size. Lay eighths on 1 half. Count them." It no longer says which part is smaller. | `units/ComparingFractions.tsx:573-575` |
| C2-11 | Not done (per merged list) | The shared engine's Yes / No wrong-button look goes to the lead's rule page. | — |
| C2-12 | Fixed | The space numbers sit below the whole-number labels (y + 38), so eighths no longer read "01 2 …81". | `diagrams/scenes2.tsx:22-28` |
| C2-13 | Fixed | Check Q3: "Cut the line in half 3 times. How many equal spaces?" The nudge is "Cut in half: 2 spaces. Again: 4 spaces. Again: how many?". "9" now gets "9 counts the marks. Count the spaces." The praise keeps "eighths". | `units/FractionsOnANumberLine.tsx:177-181` |
| C2-15 | Fixed | The "1 fourth" word now shows beside the dashed part where it lands, not at the top. | `diagrams/scenes1.tsx:198-200` |
| C2-16 | Fixed | The Unit 5 Test's last slot is the typed `howManyMoreQuestion` ("How many more sixths are in 5/6 than in 2/6?"). The difference is even from 1 to d − 1, and the item is keyed against sign pairs. | `units/ComparingFractionsTest.tsx:107-121, 132` |
| E2-48 | Fixed | "That counts the hops in 1 whole…" and "That counts the blue parts in the last bar…" | `units/FractionsEqualToWholeNumbers.tsx:562, 773` |
| E2-49 | Fixed | "Count only the eighths under 1 half." (Sam and same-top diagnoses) | `units/ComparingFractions.tsx:519, 579` |
| E2-50 | Fixed | "4 fourths = 1. 1 is a whole number." Then "Whole numbers are 0, 1, 2, 3 and so on." | `diagrams/scenes3.tsx:131-132` |
| E2-51 | Fixed | "Cut each of the 3 parts in half. Now there are 6 parts." | `units/EquivalentFractions.tsx:442` |
| E2-52 | Fixed | Unit 4 Key Idea: "To check two fractions, look at the blue ends. Do they match?" | `units/EquivalentFractions.tsx:557` |
| E2-53 | Fixed | "Count a whole at a time: 4, 8, and keep going." | `units/FractionsEqualToWholeNumbers.tsx:429` |
| E2-54 | Fixed | "Hop 6 halves: 1, 2, 3, 4, 5, 6. You land on 3." | `units/FractionsEqualToWholeNumbers.tsx:542` |
| E2-55 | Fixed | "Type a top number to make it true." | `units/ComparingFractions.tsx:230` |
| E2-56 | Fixed | "1 bar in …" / "k bars in …" picture labels | `units/FractionsEqualToWholeNumbers.tsx:448, 482-483` |
| E2-57 | Fixed | Unit 1 Key Idea: "The bottom number tells the equal parts in 1 whole. The top number tells the parts we count." | `units/WhatAFractionIs.tsx:697` |

**Follow-through:**
- Practice and Tests share one draw for "A whole number?" (`wholeOrNotDraw`) and for "Land on" (`landOnEnd`). Both live in `diagrams/`, so no Test imports a unit file.
- The Unit 4 Test has the same cross-Yes list as Practice.
- The Check Q4 change keeps its `look`.
- `vocabulary.md` is updated: "the blank", the two "more parts" lines, the new title, and "never 'the box' / 'More parts is more'".
- "Try one like it" (`onRetrySame`) is already wired in the shell. The walk below shows it after both finished problems.

## 3. Changed files

- **Lab:**
  - `diagrams/ff.tsx` (new `QM`, §6)
  - `diagrams/scenes1.tsx`, `diagrams/scenes2.tsx`, `diagrams/scenes3.tsx`, `diagrams/scenes5.tsx`, `diagrams/tools.tsx`
  - `units/WhatAFractionIs.tsx`, `units/WhatAFractionIsTest.tsx`
  - `units/FractionsOnANumberLine.tsx`
  - `units/FractionsEqualToWholeNumbers.tsx`, `units/FractionsEqualToWholeNumbersTest.tsx`
  - `units/EquivalentFractions.tsx`, `units/EquivalentFractionsTest.tsx`
  - `units/ComparingFractions.tsx`, `units/ComparingFractionsTest.tsx`
- **Shell CSS:** `MG6/MG6_FractionsFoundationsLab_styles.css` (C2-09).
- **Planning:** `_planning/Grade-3/FractionsFoundationsLab/vocabulary.md`, this file.
- **Not touched:**
  - Shared files (engine, ReadAloud, mathSpeech, MathText) and the Module Test file. The Module Test picks up the Test changes through its imports.
  - The shell `.tsx`, LAB_STATUS, glossaryData, and rule and agent files.
  - Area & Perimeter and the other MG6 labs.
  - Nothing is committed.

## 4. New or rewritten student text

- **Unit 1:**
  - "Look here. The bottom number tells the equal parts. The top number tells the blue parts. Type the top number first."
  - "How many parts does Ana take?"
  - "8 parts make the whole paper strip. Ana takes 6."
  - "That is all the parts of the paper strip. How many does Ana take?"
  - "Ana takes 6. How many are left?"
  - "That is all the parts. Ana takes some."
  - Key Idea: "The bottom number tells the equal parts in 1 whole. The top number tells the parts we count."
- **Unit 2:**
  - "Make the marks, then place it" (title)
  - "Cut the line in half 3 times. How many equal spaces?"
  - "Cut in half: 2 spaces. Again: 4 spaces. Again: how many?"
  - "9 counts the marks. Count the spaces."
- **Unit 3:**
  - Key Idea: "A fraction is a whole number when it fills whole bars. No parts are left over."
  - "4 fourths = 1. 1 is a whole number."
  - "Hop 6 halves: 1, 2, … You land on 3."
  - "Count a whole at a time: 4, 8, and keep going."
  - "That counts the hops in 1 whole. Count from 0."
  - "That counts the blue parts in the last bar. Count the white ones."
  - Test: "No. The last bar is not full."
  - Step 1 hint on a single bar: "Count each blue part once."
- **Unit 4:**
  - "Cut each of the 3 parts in half. Now there are 6 parts."
  - Key Idea: "To check two fractions, look at the blue ends. Do they match?"
- **Unit 5:**
  - "Which sign goes in the blank?"
  - "The parts are the same size. More blue parts make a greater fraction."
  - "More equal parts make smaller parts." / "Fewer equal parts make bigger parts."
  - "The wholes are not the same size. Which is bigger, 1 fourth or 1 half?"
  - Check Q4:
    - "2/6 < ?/6. Type a top number to make it true."
    - "Same bottom number. You need more than 2 sixths."
    - "2 sixths is equal, not greater. Go higher."
    - "That is less. You need more than 2."
    - "The bar has only 6 sixths. Type 6 or less."
    - "Any top number more than 2 works: 3, 4, 5 or 6."
    - "Yes! More blue sixths make a greater fraction."
    - Show-it: "2 sixths is blue. Which fractions are more?" / "Shade 1 more part. 3 sixths is more than 2 sixths." / "Shade 1 more. 4 sixths is more too."
  - "Make the wholes the same size. Lay eighths on 1 half. Count them."
  - "That is all the eighths. Count only the eighths under 1 half."
  - "How many more sixths are in 3/6 than in 3/6?"
  - Test: "How many more sixths are in 5/6 than in 2/6?"
- **Test picture labels:** see the table (screen-reader only).

## 5. Verification

- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` gives **0 errors** in the whole app.
- **ESLint** (lab folder and shell): **0 errors**. 63–64 warnings, all `react-refresh/only-export-components` plus the shell's old unused-disable warning. The 2 new ones are `landOnEnd` / `wholeOrNotDraw` exported from `scenes3.tsx`, the same kind as `samDraw`.
- **`npx vite build`:** passes (28.5 s, into a scratch folder that is now deleted). It shows only the old chunk-size and dynamic-import warnings.
- **Test / unit import check:** no Test file imports a unit file.
- **English check** (`node scripts/english-check.cjs --grade 3 <shell> <lab>`):
  - 615 strings. Task text and after-answer text: 0% over the limit.
  - One long flag, the old button row in `tools.tsx:102` (not a sentence). The Unit 3 Key Idea flag is gone.
  - The rest are the accepted "whole", "left over" and possible-plural flags. None is new.
- **Brute force** (esbuild bundle in the scratchpad, now deleted):
  - **Practice:** 20,000 draws of every kind, plus picture renders at 4 help states. **0 render errors, 0 "undefined/NaN", 0 "1 bars"-type slips, 0 "in the box".**
  - **Practice spreads after the fixes** (top typed answer):
    - Unit 1 Count the parts: blue "2" 31.6% (was 48%). The words draws' "equal parts" (d) is at most 35%, and "left" "1" is about 38%.
    - Unit 2 Name the point: spaces "8" 35.2% (a flat pair list gave 46.6%), hops "2" 37.6% (was 48%).
    - Unit 3 A whole number? last step: 1 = 35.3%, 2 = 34.8%, 3 = 26.4%. Land on: 1 = 39.1%, 2 = 39.0%. Count the wholes: 32%.
    - Unit 4 Same or not? count: "4" 40.0%, "2" 38.2%. Cut each part again: 40.2% (borderline before, unchanged).
    - Unit 5 Sam cover: 2 = 40.9%. This is the round-1 approved 40 / 30 / 30 split, which the checker called "borderline but within the line". Same top cover 39.8%.
  - **Yes / No in Practice:** Unit 1 50.0, Unit 2 50.5, Unit 3 50.4, Unit 4 49.8 / 50.5, Unit 5 49.5.
  - **C2-01:** the answer equals "last label − 1" in 49.7% of draws.
  - **C2-04:** Yes by bar count is 49.7 / 50.4 / 49.7%.
  - **Tests, 5,000 sittings each** (all 5 Unit Tests and the Module Test):
    - **0 repeats.**
    - Yes / No exactly half in every sitting.
    - **0 picture labels that contain a typed answer.**
    - No typed slot above 40%. The only slots above 40% are two-way sign picks (> / <, about 50%, forced).
  - **Voice (`speakableText`, run through `MathText` like the Test renderer):**
    - No "what number" except the approved end-of-question "= ?" form ("8 fourths equals what number", E2 "fine").
    - **The real reader in the browser (`buildChunks`) on 60 draws of every Practice prompt and hint:** before §6 it gave "…blue what number" on about 25 questions; after §6, only the same "= ?" form is left.
- **Browser** (Playwright Chromium, Vite on 9956, a temporary harness page; touch on at 820 and 1180):
  - `r2f-u3-landon-ask-{820x1180,1180x820,1366x768}.png`: "Hop 6/2", line 0–5 (answer 3).
  - `r2f-u3-whole-step3-ask-*.png` (8/4 = ? on the counted bars, no "wholes" words) and `-wrong1-*` (after a miss, the rings plus "1 whole / 2 wholes" appear).
  - `r2f-u5-sam-trick-ask-*.png` and `-wrong1-hint-*` (the stretched 1 half: thin outline, one thin cut).
  - `r2f-u5-check-q4-ask-*`, `-wrong2-*`, `-show-*` (the show-it shades to 3 sixths, "3 sixths is more than 2 sixths").
  - `r2f-toolbar-lab-bottom-*` (the real shell, Unit 2, scrolled to the bottom: Check above the toolbar) and `r2f-toolbar-bottom-*` (the harness check, "Check click OK" at all 3 sizes).
  - **Help-ladder walk with the voice logged** (`r2f-walk-*`):
    - Land on: wrong, wrong, Show me ("Hop 9 thirds: 1 … 9. You land on 3. 9 thirds equals 3. Same point."), step 2 read as "How many thirds from 0 to 4?", finish, then "Try one like it" and "Next problem".
    - Sam: wrong, wrong ("Make the wholes the same size. Lay sixths on 1 half. Count them."), Show me, finish, then "Try one like it".
  - 0 page errors.
- **Housekeeping:**
  - The harness (`pel-sr-ims/ffr2f-harness.html`, `src/ffr2f-harness.tsx`) is deleted, and Vite on 9956 is stopped.
  - The scratch files were only in the scratchpad.
  - No other agent's ports or files were touched.

## 6. Found and fixed: "what number" at the end of questions (Claude's call)

The walk's voice log read "How many halves from 0 to 4 **what number**".

- **Cause (shared):** `shared/tts/mathSpeech.ts` reads a "?" with nothing before it in its own text node as "what number". JSX like `<A>blue</A>?`, `<Fr … />?` or `{one(d)}?` makes the "?" its own text node. `MathText` does the same to Test strings that end in a fraction ("…same as 12/4?").
- **Reach:** the browser reader found it in about 25 Practice and Check questions here, for example "How many parts are blue what number" and "Is 4/3 more than 1 what number". The same pattern likely exists in other labs.
- **Lab-only fix:**
  - `QM` in `diagrams/ff.tsx`: an invisible word joiner (U+2060) before "?". It replaces the bare "?" on 20 JSX lines.
  - The same character goes before "?" in 4 Test strings (`WhatAFractionIsTest.tsx:72`, `FractionsEqualToWholeNumbersTest.tsx:30`, `EquivalentFractionsTest.tsx:139`, `ComparingFractionsTest.tsx:118`).
  - The screen looks the same.
- **For the lead (shared fix):** in `shared/tts/reading.ts` `visit()` (or `tokenizeForSpeech`), a text node that starts with "?" right after a word should be punctuation, not "what number". Then `QM` can go.

## 7. Noticed, not fixed

- "kd / d = ?" (Practice words draws, "A whole number?" step 3, and the Unit 3 Test) is spoken "… equals what number". The English checker called this fine. If the lead wants no "what number" at all, "= ☐" would read "equals blank".
- Unit 5 Check Q4's show-it feedback line sits near the bottom of the screen at 820 and 1366 until the student scrolls. With the C2-09 padding it can scroll clear of the toolbar.
- The Unit 4 Now you try grayed cut buttons still give no reason when tapped (English out-of-lane note, not on the merged list).
- Two borderline Practice spreads were left as approved before: Sam cover "2" at 40.9% and "Cut each part again" parts at 40.2%.
