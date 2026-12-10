# MG7 Division & Word Problems: round 5 fixes (2026-12-09)

Fixer: math-lab-fixer, working from `round-5-merged.md` (17 rows, all Fix). The two "Decided (review)" rows (C5-01 A, E5-58 A) were applied as written. Mr. Lee's 2026-12-09 decisions (`round-4-context.md`) are kept. **Not committed.**

**Result:** 17 of 17 rows Fixed. Partly 0, Not fixed 0, Needs decision 0.

One extra change was needed to meet the merged list's own check ("no Test slot over 40% where the values allow"). In the Unit 3 Test and the Module Test, the no-repeat redraws pushed "Think in tens" to 9 groups (54% and 62%; there are only 2 values, 8 and 9). Its question is now drawn first, as C5-06 does for the Unit 1 hard share. It is still asked in the same place. Result: 50.3% and 50.4%.

Plain-name summary:
- The word after a blank is always "groups", so it no longer gives away a take-away or count-on of 1.
- On Tests, the 5 or the 10 in a groups sentence is always printed, so each sentence has only one true answer.
- The Check's "cookies on 4 plates" question no longer copies a number from the picture.
- "Two stories": Story B no longer prints Story A's equation.
- The "Square facts" title no longer shows an answer.
- Yes/No Test answers are drawn once per sitting, so the Module "one more row" question is Yes 50% of the time (it was 38%).
- The Unit 1 Test's hard share no longer answers 10 most of the time.
- The "missing total" Practice tab is now called "Find the missing number".
- Check Q4 asks the take-away in its own box.
- Easy facts (÷ 1 and 0 ÷) end after their first step.
- A small "missing total" story fix, and the voice reading of the groups header.
- iPad landscape: the layout no longer jumps after the equation step.
- Small wording fixes.
- The Module Test now asks "Which equation tells the story?".

Paths are relative to `src/pages/math-levels/`. Lab files are in `MG7/DivisionAndWordProblemsLab/`.

## Items

| ID | Result | What changed | Where |
|---|---|---|---|
| **C5-01** (decided in review A) | Fixed | `groupsFrame` always writes " groups of " after the count-on / take-away blank (the `grp()` helper is gone). Check Q1 box 2 now reads "63 = 5 groups of 9 + ☐ groups of 9". Q4's new take-away box (C5-08) uses "☐ groups of" too. "1 group" stays only after a printed 1: Watch captions, show-its, Q1 box 3 ("+ 1 group of 9 = ☐"), Q4 box 3 and Practice show lines. Brute force: 71 blank positions across all Practice kinds, Unit Tests and the Module Test (5,000 draws each). No word next to a blank changes with its answer. The one flag is not a cue: see Verification. | `dwLogic.ts:166–190`; `units/FactFluency.tsx:148–149` |
| **E5-58** (decided in review A) | Fixed | `groupsFrame` / `divParts` take a new `test` option. On a Test, the third blank comes only from the C slots (1 or 3), never slot 0. So the 5 or the 10 is always printed. The count-on / take-away and the total groups stay blanks. `strategyQuestion` passes `test: true`. The hard question was already `fixed: [2, 3]`. Practice still draws slot 0, because its step 1 settles it. Check Q1 and Q4 print the 5 / 10. Prompt unchanged: "Find N ÷ C. Start from a fact you know. Fill in the blanks." Brute force, two runs (34,459 and 35,046 Test groups sentences; Unit 3 Test and Module, 5,000 sittings each). Start blank: **0**. Sentences with more than one true filling: **0**. Count-on / take-away printed: 0. | `dwLogic.ts:183–186, 202, 214, 230`; `units/FactFluencyTest.tsx:26–28` |
| **C5-02** | Fixed | Check Q2 part 3 is now "How many cookies are on 4 plates?" (24). It is asked on the 3 filled plates (6, 12, 18), so the answer is one plate past the picture. Nudge: "Each plate has 6. 6, 12, 18, then one more 6." Reasons: for 18, "That is all 3 plates. Add one more plate." (kept), plus reasons for 6, 4, 3 and 10. Show-it: "Watch: 6, 12, 18. One more plate of 6 makes 24." | `units/WhatDivisionMeans.tsx:115–129` |
| **C5-03 + E5-63 a** | Fixed | Story B's prompt is "Story B: put G in each box. How many boxes?" The hint is unchanged ("Fill a jar with 6. Then the next. Count the jars."). The show-it and explain add "Story B has the same equation: 30 ÷ 6." Wrap-up unchanged. | `units/WhatDivisionMeans.tsx:481–489` |
| **C5-04** | Fixed | The tab title is now "Square facts". The Watch tabs never named a square. The vocabulary row is updated. | `units/FactFluency.tsx:376–377` |
| **C5-05** | Fixed | `distinctQ` calls the new `newSitting()` once per sitting. `yesNoSlots` draws its order once per sitting, not on every call, so a question redrawn by the no-repeat rule keeps its Yes / No answer. Outside a sitting, the old "slot 0 first" behavior stays. 20,000 sittings each: every Yes/No slot in every Test is **49.3–50.8%**. Module Q18, "one more row", was 38.2% and is now 49.9%. | `dwLogic.ts:370–398`; `dwKit.tsx:226–265` |
| **C5-06** | Fixed (draw first) | `distinctQ` takes a new `drawFirst` option. Those questions are drawn before the others but shown in their usual place. The Unit 1 Test draws its hard share (Q10) first. Over 20,000 sittings, Q10 answers 6 in 34.0%, 10 in 33.4%, 4 in 16.3% and 5 in 16.3% (10 was 56.8%). | `dwKit.tsx:226–265`; `units/WhatDivisionMeansTest.tsx:128–129` |
| **C5-07** | Fixed | Practice tab title is "Find the missing number" (was "The total is missing"). "The total is missing. Multiply." stays in the Watch, the Look here, the bare-draw hint, the reasons and the wrap-up. | `units/UnknownFactor.tsx:323–325` |
| **C5-08 + E5-63 c** | Fixed | Check Q4 now matches Q1. Box 2 is "36 = 10 groups of 4 − ☐ groups of 4" (answer 1; 2 on an 8-groups re-check). Its nudge is "Count back by 4s from 40 to 36. Count the jumps." Its reasons cover the groups left, 40 − 36, the 4 in each group and "all 10 groups". It is asked on the 10 groups, and the show-it plays the take-away. Box 3 is the total groups, with the take-away printed. Then comes "the other way". The Look here line is now "Look here. Start with 10 groups. Then take away groups." | `units/FactFluency.tsx:34–35, 281–320` |
| **C5-09** | Fixed | In Practice, N ÷ 1 and 0 ÷ C end after their first step (no "Check it" copy), as squares do. In the Test, these slots are one-part questions. The Easy Test slots (Q1, Q8) and Practice step 1 are under 40% except 0 ÷ C, which is always 0 (only one value). | `units/FactFluency.tsx:443–454`; `units/FactFluencyTest.tsx:37–43` |
| **E5-59** | Fixed | In story draws, step 1's explain is "7 × 6 = 42. The story is 42 ÷ 7 = 6." Then comes "Now this one: ☐ ÷ 7 = 7". The story-draw step 2 hint is "One more in each jar. Multiply: 7 jars of 7." (from the English report's rewrite). Bare draws are unchanged. | `units/UnknownFactor.tsx:615–616, 630–631` |
| **E5-60** | Fixed | The framed Practice header and the picture's work line "56 = ? groups of 7" are each wrapped in `data-tts-say="56 equals how many groups of 7?"`. The screen text is unchanged. | `units/FactFluency.tsx:463–467`; `diagrams/dwScenes.tsx:787–792` |
| **C5-10** | Fixed | `StepProblem` adds `has-eq-step` to `.problem` when any step has `layout: "equation"`. In `lab-base.css`, the one-column rule (over 1040 px) keys on `.problem.has-eq-step`, not on `.step.active .eq-build`. Playwright, 3 kinds × 6 sizes with the unit rail: the column count, picture x / width and work x are the same at the start, on the equation step and after it (**18 of 18**). Page width = screen width, and the equation row fits. | `shared/engine/StepProblem.tsx:568–573`; `shared/styles/lab-base.css:1611–1623` |
| **E5-61 a–c** | Fixed | (a) Watch caption: "Ben shares some cookies equally onto 3 plates. Each plate gets 5. How many cookies does he share?" (b) Hint: "She shares them out. You know how many jars, and how many in each. Multiply." (c) Story-draw picture caption: "7 jars, 6 in each." (no question). | `units/UnknownFactor.tsx:98–99, 606–613` |
| **E5-62** | Fixed | "Altogether means in all. How many marbles are in the bags altogether?" | `units/TwoStepWordProblems.tsx:100–102` |
| **E5-63 b** | Fixed | Check Q1 box 3, line 2: "The number of groups is 63 ÷ 9." | `units/FactFluency.tsx:164–165` |
| **E-out-of-lane** (Module Test) | Fixed | The Module Test's 2nd question is now Unit 1's `whichTellsQuestion` (pick the equation, then type how many in each). It replaces the words-only hard share, which is the same sharing story. Total still 25 (5 + 8 + 6 + 6), pass 23. | `units/ModuleTest.tsx:4, 31–35` |

Extra (to meet the merged list's "no Test slot over 40%" check): "Think in tens" is drawn first in the Unit 3 Test (`drawFirst: [5]`) and the Module Test (`drawFirst: [15]`). Answer 9 was 53.8% / 61.5% and is now 50.3% / 50.4%. Only 8 and 9 are possible. `units/FactFluencyTest.tsx:108–110`; `units/ModuleTest.tsx:26–30, 62`.

## Changed files

**Shared** (check these labs too):
- `shared/engine/StepProblem.tsx`: the `has-eq-step` class on `.problem`. It is only added when a step has `layout: "equation"`, and only MG7 Division & Word Problems uses that layout, so no other lab changes.
- `shared/styles/lab-base.css`: the wide-screen one-column rule now keys on `.problem.has-eq-step`. The old selector matched only `.eq-build`, which only this lab uses.

**Lab:** `dwLogic.ts`, `dwKit.tsx`, `diagrams/dwScenes.tsx`, `units/FactFluency.tsx`, `units/FactFluencyTest.tsx`, `units/WhatDivisionMeans.tsx`, `units/WhatDivisionMeansTest.tsx`, `units/UnknownFactor.tsx`, `units/TwoStepWordProblems.tsx`, `units/ModuleTest.tsx`.

**Planning and admin:**
- `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md`: Story B, "Find the missing number", the Watch caption, the story equation line, "☐ groups" after a blank, the spoken header, "Square facts", the "altogether" order, and the "take away groups" Look here line / Check Q4 box.
- `src/pages/admin-glossary/glossaryData.ts`: the "Write the equation (one line)" entry says the picture stays above for the whole problem.

## New or rewritten student text

- **Unit 1:**
  - "How many cookies are on 4 plates?"
  - "Each plate has 6. 6, 12, 18, then one more 6."
  - "That is 1 plate. Count 4 plates."
  - "4 is the number of plates. How many cookies are on them?"
  - "3 is the number of plates here. How many cookies are on 4 plates?"
  - "That adds 6 and 4. Each plate has 6."
  - "Watch: 6, 12, 18. One more plate of 6 makes 24."
  - "Yes! 4 plates have 24 cookies."
  - "Story B: put 6 in each jar. How many jars?"
  - "… That is 5 jars. Story B has the same equation: 30 ÷ 6." (show-it)
  - "Story B: 5 jars. Story B has the same equation: 30 ÷ 6." (explain)
- **Unit 2:**
  - Tab: "Find the missing number"
  - "Ben shares some cookies equally onto 3 plates. Each plate gets 5. How many cookies does he share?"
  - "She shares them out. You know how many jars, and how many in each. Multiply."
  - Caption: "7 jars, 6 in each."
  - "7 × 6 = 42. The story is 42 ÷ 7 = 6."
  - "One more in each jar. Multiply: 7 jars of 7."
- **Unit 3:**
  - Tab: "Square facts"
  - Spoken header: "56 equals how many groups of 7?"
  - "63 = 5 groups of 9 + ☐ groups of 9"
  - "The number of groups is 63 ÷ 9."
  - "Look here. Start with 10 groups. Then take away groups."
  - "36 = 10 groups of 4 − ☐ groups of 4"
  - "Count back by 4s from 40 to 36. Count the jumps."
  - "9 groups are left. How many groups are taken away?"
  - "That is 40 − 36. How many groups of 4 is that?"
  - "4 is in each group. How many groups are taken away?"
  - "That is all 10 groups. How many are taken away?"
  - "Watch: count back by 4s from 40 to 36. Take away 1 group of 4."
  - "Yes! Take away 1 group of 4."
  - Groups sentences now read "☐ groups of" after the count-on / take-away blank.
- **Unit 4:** "Altogether means in all. How many marbles are in the bags altogether?"

`node scripts/english-check.cjs --grade 3` on the changed unit files, `dwScenes.tsx` and `dwLogic.ts`: 331 strings, **0% over 15 words** in every kind. The 21 flags were already there in round 5 ("whole story", "in all", "altogether", "N are" where N is never 1, and the Key Idea's "If").

## Verification (from `pel-sr-ims`)

- `npx tsc --noEmit -p tsconfig.app.json`: **exit 0**.
- `npx eslint` on all 11 changed `.ts` / `.tsx` files: **0 errors**. The 40 warnings were already there (react-refresh only-export-components).
- `npx vite build` (to a scratch outDir): built. The only warning is the chunk-size warning that was already there. No per-import warnings.
- **Generation script** (`scratchpad/gen.tsx`, re-bundled with esbuild, unchanged since every kind is reached through `unit.problems`): every Practice kind ×300 (6,000 problems), every Unit Test ×50 and the Module Test ×50. **No throws.** Choices are well-formed.
- **Brute force** (`scratchpad/r5fix/bf.tsx`, bundled from the real units):
  - **C5-01**, 5,000 draws of every Practice kind and 5,000 sittings of every Test: 71 blank positions. Each position is everything printed before the blank, with numbers as #. No word after a blank depends on its answer. The one flag is the strategy sign before the C blank in square facts ("+" for 36–64, "−" for 81). It is not a cue: the C blank's answer is printed at the end of the same sentence ("= ☐ groups of 9"). Under the old code, the check would flag "group" {1} against "groups" {2, 3}.
  - **E5-58**: covered in the item table: start blank 0, more than one true filling 0, in 34,459 sentences.
  - **Test fact repeats** (20,000 sittings each): **0.00%** in all 4 Unit Tests and the Module Test. Repeated prompts are also 0.00%.
  - **Yes/No slots:**
    - Unit 1: 49.7% / 50.3%.
    - Unit 2: 50.4% / 49.6% / 50.0%.
    - Unit 3: 49.8% / 50.2%.
    - Unit 4: 50.3% / 49.7%.
    - Module: 49.3–50.5% (5 slots).
    - All within 40–60%.
  - **Test slots over 40%:** only slots where the values cannot go lower:
    - "Think in tens": 8 or 9, now 50.3% / 50.4%.
    - Share-twice equation slot (Unit 4 Q9, Module Q23): the friends number is 2 in 52–53%. It is a story number copied into the equation (see Noticed).
  - **Practice typed answers over 40%:** the same by-design list as round 4:
    - 0 ÷ C is always 0.
    - "Think in tens" 10 groups is always 10.
    - The 8 / 9 blank is 50.0%.
    - 81 = 10 groups of 9 − 1 group is the only square that uses "Think in tens", so its blanks are fixed.
    - The skip-counted squares are 3 or 4 (50.6%).
    - Equation-step numbers are left out, because they are copies of the story (round 4 rule).
- **Browser** (Playwright on the dev server):
  - The temporary harness page (`r5fix.html` + `src/r5fixHarness.tsx`) rendered the real `StepProblem` / Explore inside the shell's `.dwp-lab` / `.app` / `.rail` / `.main` layout with the unit rail. It is now **deleted**.
  - **C5-10:** "Groups, then more or less", "Share, then one more step" and "Do you need another step?" (a Yes draw, with the equation at step 3), at 1180×820, 1133×744, 1366×1024, 1024×1366, 820×1180 and 744×1133.
    - Each was checked at the start, on the equation step, and after the equation step was solved.
    - **18 of 18 OK:** one column throughout on landscape and portrait, picture and step column at the same x and width, page width = screen width, the equation row not wider than its box, and the rail showing.
    - Screenshots: `screenshots/round-5-fixes/c5-10_{multfirst,divfirst,anotherstep}_{start,equation,after_equation}_<w>x<h>.png`. The two kinds whose equation is step 1 have no separate `equation` shot.
  - **Check Q4 (C5-08):** Q1–Q3 and Q4 box 1 were answered right to reach the new take-away box, at all 6 sizes. Page width = screen width, and the rail is showing.
    - A wrong 9 at 820×1180 gave "9 groups are left. How many groups are taken away?" No answer was given away.
    - The box 2 picture is the 10 groups ("10 × 4 = 40"), with the take-away not yet drawn.
    - Screenshots: `screenshots/round-5-fixes/c5-08_u3_check_q4_takeaway_<w>x<h>.png` and `c5-08_u3_check_q4_takeaway_miss_820x1180.png`.
  - Not walked in the browser this round: the full Practice help ladder on the changed kinds. Those changes are text and step-count changes, checked by brute force.

## Noticed, not fixed

- **Share-twice friends number.** `drawDivFirst("÷")` makes F = 2 half the time by construction:
  - It draws L first, and L = 5 allows only F = 2. L = 3 or 4 allows F = 2 half the time.
  - F is printed in the story and typed into the equation, so it is not a guessed answer.
  - The answer L is evenly spread. If a reviewer wants F spread too, F could be drawn with L.
  - Where: `dwLogic.ts:331–347`.
- **Square facts 81 ÷ 9** is the only square on the "Think in tens" path, so its take-away is always 1 and its total groups is always 9. This is by design and was already there.
- **"Two stories" wrap-up** still says "Both stories are 30 ÷ 6." The merged list kept it. The English report's optional "Both stories have the equation 30 ÷ 6." was not applied.
- **The Module Test no longer has a words-only hard share.** The Unit 1 Test still has one (Q10), and `whichTellsQuestion` is a share with an equation pick and a typed follow-up.
- **Rule questions for Stage 6** (from the merged list, not edited): "a word after a blank never depends on its answer", an exception to "grammar wins over hiding a hint". Also the C5-05 / C5-06 rule: draw Yes/No once per sitting, and draw narrow pools first.
