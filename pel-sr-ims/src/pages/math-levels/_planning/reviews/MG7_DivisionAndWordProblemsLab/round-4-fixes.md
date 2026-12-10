# MG7 Division & Word Problems — round 4 fixes (2026-12-09)

Fixer: math-lab-fixer, working from `round-4-merged.md` (31 rows: 27 Fix items, some merged with the English items they share). Mr. Lee's 2026-12-09 decisions in `round-4-context.md` are kept as they are. The "Decided (review)" rows (C4-04 B, C4-05 B, C4-08 A, C4-09 drop) were applied as written. **Not committed.**

**Result:** 31 of 31 rows Fixed. Partly 0, Not fixed 0, Needs decision 0. Two rows reached the goal a different way than the merged text described:

- **No fact repeated in a Test (C4-03).** Instead of a `not` list for Unit 1, any sitting that still has a clash after per-question redraws is drawn again in full. The result is 0%.
- **Sign buttons (C4-13).** They are 44 px with a 6 px gap, but stay 2 × 2 rather than one row of four. The equation row fits at all 6 sizes this way.

Plain-name summary:
- Fixed the one-line equation and the groups sentence running off the screen on iPad with the unit rail.
- Fixed a Test question giving away another question's fact.
- In "5 groups and more", the count-on number is now always a blank.
- Practiced the missing-total sharing story.
- "Think in tens" now does both 8 groups and 9 groups.
- Linked "rows" to "groups" and made the groups sentence break only before + − =.
- The Unit 1 Test now asks "Which equation tells the story?" like Practice.
- "Two stories" now picks the equation first.
- Dropped the copy step in "Make groups".
- The missing-total follow-up is now "Now this one" (new work).
- Unit 2 now also asks the bare "☐ ÷ 5 = 7".
- Share twice no longer answers 2 too often.
- Bigger sign buttons, read aloud as "sign".
- Fixed the Module Test line and the home-page order.
- An added number never equals step 1's answer.
- The equation hint and reason no longer repeat each other.
- "Fact you know" reasons never give a later answer.
- "1 group" grammar.
- The Test prompt no longer names a blank's answer.
- "the blank" wording.
- "the missing number" wording.
- "altogether" is taught where it is first used.
- The vocabulary list now matches the 4-unit lab.
- Groups-first headers in Unit 3.
- Swapped blanks in the groups sentence get a reason.
- The Show me ends on the written equation.
- Square facts found by skip counting no longer end on a copy.
- Small wording fixes: E4-45, E4-48, E4-53, E4-54.

Paths are relative to `src/pages/math-levels/`. Lab files are in `MG7/DivisionAndWordProblemsLab/` (`dwKit.tsx`, `dwLogic.ts`, `diagrams/dwScenes.tsx`, `units/`).

## Items

| Item | Result | What changed | Where |
|---|---|---|---|
| **C4-01**: the one-line equation runs off the screen in iPad landscape | Fixed | The narrow box selector is now `.lab-base input.answer.eq-build-num` (3.4em). Steps that hold an equation or terms row get `min-width: 0`, so the row's own sideways scroll is the last resort. Above 1040 px, the picture moves above the steps while a `layout: "equation"` step is open. Playwright measured all 6 sizes with the unit rail (see Verification). | `shared/styles/lab-base.css:1578–1621` |
| **C4-03**: another question in the same Test sitting prints a question's whole fact | Fixed | `factsOf(q)` records every "a×b" fact (both factors 2 or more) printed in a question's prompts, choices, frames and answers. `distinctQ` draws the whole sitting at once. It redraws a question up to 60 times on a word or fact clash, then redraws the whole sitting (up to 30 times). The Module Test now uses `distinctQ` too, and its own `distinctWords` is removed. Repeats over 20,000 sittings per Test: **0.00%** for all 4 Unit Tests and the Module Test (was 41–94%). Repeated prompts are also 0.00%. | `dwKit.tsx:208–270`; `units/ModuleTest.tsx:3, 26–28` |
| **C4-04** (decided in review: B): the count-on number is printed in "5 groups and more" | Fixed | `groupsFrame` always leaves blanks at the count-on or take-away slot and at R, plus one random blank from the 10 / 5, C, C slots (`fixed` for the Check). Brute force over Practice ("5 groups and more", "Think in tens", squares), the Unit 3 Test and the Module Test: 46,796 sentences, count-on or take-away printed **0**, 3.00 blanks each. | `dwLogic.ts:170–186` |
| **C4-02**: the Module Test's missing-total sharing story is never practiced | Fixed | Half of "The total is missing" is now a story: "{name} shares some {things} equally into G boxes. Each box gets S. How many {things} does she share?" It has a picture of G groups of S and the hint "She shares them out. You know the boxes and how many in each. Multiply." The other half is bare (C4-11). The Watch example "? ÷ 3 = 5" now has the caption "Ben shares some cookies onto 3 plates. Each plate gets 5. How many did he share?" (`totalScene` `story` frame). | `units/UnknownFactor.tsx:95–99, 589–640`; `diagrams/dwScenes.tsx:1060–1115` |
| **C4-05** (decided in review: B): "Think in tens" blanks are always 10, 1, 9 | Fixed | `divPlan(..., {tens: true})` turns 8 groups into "10 groups of C − 2 groups of C = 8 groups of C". The draw picks R from 8, 9, 8, 9, 10 first and then C (never R), so 8 and 9 come up about half each. The 9 blank is now 50.5%, where it was 57.6% before this fix. Check Q4 stays at 9 groups on the first visit, and its re-check draws 8 or 9. The scene takes away k rows, with the captions "Start with 10 groups of C" and "Take away k group(s) of C". The Key Idea and Watch say "take away groups". | `dwLogic.ts:139–148, 266–271`; `diagrams/dwScenes.tsx:825–860`; `units/FactFluency.tsx:74, 266–300, 401`; `units/FactFluencyTest.tsx:24` |
| **C4-06 + E4-41**: the groups sentence wraps at random places; the picture says "rows" but the sentence says "groups" | Fixed | (a) The new `SentenceStep.layout: "terms"` keeps each term on one line, with narrow boxes. A line breaks only before +, − or =, and never before the first =, so "56 = 5 groups of 7" stays together. `fillIn` uses it. (b) The Watch row caption is "Rows of 7. Each row is a group of 7." The Key Idea, show-its, Look here lines, Watch captions, reasons and preview all say "groups". The tabs are "5 groups and more" and "Square facts (7 groups of 7)". Steps that are really about rows ("One more row", "the other way … in 9 rows") are unchanged. | `shared/engine/types.ts:362–367`; `shared/engine/StepProblem.tsx:909, 1015–1050`; `shared/styles/lab-base.css:1623–1641`; `dwKit.tsx:159`; `dwLogic.ts:205–240`; `diagrams/dwScenes.tsx:783`; `units/FactFluency.tsx:32–36, 142, 277, 352–357` |
| **C4-07 + E4-55** (+ Unit 1 Test never picks first) | Fixed (option A) | `whichTellsQuestion` now matches Practice. It gives the story without "each … gets S", then asks "Which equation tells the story?" The choices are N ÷ G = ☐ against G ÷ N = ☐ and N × G = ☐ (or N − G = ☐). The follow-up "How many {things} go in each box?" is typed (S). E4-55 b: the pick's explain is "Yes! It shares N into G boxes." / "Yes!". | `units/WhatDivisionMeansTest.tsx:67–100`; `units/WhatDivisionMeans.tsx:278–279, 470` |
| **C4-08** (decided in review: A): "Two stories" has no equation pick | Fixed | The first step is now "Story A: share N things equally into G boxes. Which equation tells Story A?" (N ÷ G = ☐ against G ÷ N = ☐ and N − G = ☐). It is followed by "Story A: N ÷ G = ☐. How many in each box?" and then "Story B: put G in each box. Story B is the same equation: N ÷ G = ☐. How many boxes?" | `units/WhatDivisionMeans.tsx:460–495` |
| **C4-09** (decided in review: drop it): "Make groups" step 5 prints its answer | Fixed | Step 5 is dropped, and the wrap-up adds "The other way: N ÷ G = S". Check Q2 part 3 is now "How many cookies are on 2 plates?" (12). The picture asks on the filled plates, and there are reasons for 6, 18 and 3. | `units/WhatDivisionMeans.tsx:115–125, 344` |
| **C4-10**: "Check it: 36 ÷ 4 = ☐" copies a given number | Fixed | The follow-up is "Now this one: ☐ ÷ G = S + 1" (Check: "Now this one: ☐ ÷ 4 = 10"). The hint is "One more in each group. Multiply: G groups of S + 1." The Show me adds one dot to each group (`totalScene` `plusOne`: frames "more" and "total2"). | `units/UnknownFactor.tsx:121, 264–275, 622`; `diagrams/dwScenes.tsx:1062` |
| **C4-11**: Tests ask the bare "35 ÷ ☐ = 7", which Practice never shows | Fixed | In half the draws of "How many groups?", the step is "N ÷ ☐ = S. What goes in the blank?" and the meaning moves to the hint. "The total is missing" is half story (C4-02) and half bare "☐ ÷ G = S. What goes in the blank?". | `units/UnknownFactor.tsx:544–560, 596–610` |
| **C4-12**: share twice answers 2 in 49.5% of draws | Fixed | Each friend's share L (2–5) is drawn once, first; only the friends and the baskets are redrawn. Every number stays different, S ≤ 12 and N ≤ 60. "Takes c out" leaves at least 2 in ⅔ of draws. Re-run over 6,000 draws: no answer in Two-Step Word Problems is over 40%. (In the first run, "2" was 40.1–42.4%, which led to the L-first change.) | `dwLogic.ts:320–346` |
| **C4-13 + E4-51**: sign buttons are 40 px; the empty picker reads a 22-word run | Fixed | The buttons are 44 px with a 6 px gap, kept in 2 × 2. One row of four was not used: the 2 × 2 keeps the row narrow and fits all 6 sizes. The empty picker has `data-tts-say="sign,"`, so the row reads "blank, sign, blank, sign, blank equals kay". | `shared/styles/lab-base.css:1642–1648`; `shared/components/SignPick.tsx:42–45` |
| **C4-14 + E4-57**: the Module Test says "5 from each unit"; the home page lists units out of order | Fixed | "{25} questions from all 4 units." (in both places). The home text is "Division and Word Problems. Share equally and make equal groups. Think of a times fact to divide, and find the missing number. Learn the division facts. Then solve two-step stories." | `MG7/MG7_DivisionAndWordProblemsLab.tsx:135, 168, 565` |
| **C4-15 + E4-50**: an added number can equal G × S (or S) | Fixed | `drawMultFirst` redraws when c = T. `drawDivFirst` redraws when c = S (+). The "worked out" reason is given only when the worked-out number is in the first number box (`w.nums[0] === worked`). | `dwLogic.ts:313–314, 342–343`; `units/TwoStepWordProblems.tsx:314` |
| **E4-49**: the reason and the hint say the same thing twice | Fixed | Reason: "24 is not in the story. Use the numbers from the story: 6 × 4." (share first: "6 is not in the story. Use the numbers from the story: 30 ÷ 5."). Hint: "6 bags of 4 is 6 × 4. Keep 6 × 4 in the equation. Then take away 9." Check Q4 nudge: "6 packs of 9 is 6 × 9. Keep 6 × 9 in the equation. Then he gives 21 away." The hint fill is unchanged. | `units/TwoStepWordProblems.tsx:233–236, 345–350, 464–469, 563–568` |
| **E4-42**: "fact you know" reasons confirm the answer or the next box | Fixed | `knownWhy`: "That is not 5 × 7. Skip count by 7s, 5 times." / "That is not 10 × 4. 10 groups of 4 is 4 tens." / for a total typed: "36 is the total. Find 10 × 4 first: 10 groups of 4." Check Q1 and Q4 use the same reasons. | `units/FactFluency.tsx:136, 271, 389–398` |
| **E4-43**: "☐ groups of 9" when the answer is 1 | Fixed | `group`/`groups` follow the answer (Check Q1, and `grp()` in `groupsFrame`). | `units/FactFluency.tsx:147`; `dwLogic.ts:175–186` |
| **E4-44**: the Test prompt names a blank's answer | Fixed | "Find N ÷ C. Start from a fact you know. Fill in the blanks." | `units/FactFluencyTest.tsx:31` |
| **E4-46**: "Is ☐ the number of groups?" | Fixed | "Is the blank the number of groups?"; "Yes! The blank is the number in each group." / "Right! The blank is the number of groups." ☐ stays only inside equations. | `units/UnknownFactor.tsx:670`; `units/UnknownFactorTest.tsx:150` |
| **E4-47**: "The ? is 4" | Fixed | "4 groups of 6. The missing number is 4: 24 ÷ 4 = 6." / "4 × ? means 4 groups. Share 20 into 4 groups." | `units/UnknownFactor.tsx:58–82` |
| **E4-52**: "altogether" is never taught | Fixed | Check Q1's first follow-up is "How many marbles are in the bags altogether? Altogether means in all." The word is added to `vocabulary.md`. | `units/TwoStepWordProblems.tsx:100–101` |
| **E4-56**: `vocabulary.md` lists 5 units and estimation words | Fixed | Rewritten for 4 units, in the same headings and table format: <ul><li>The header standards are updated.</li><li>Unit 2 is "Division and Missing Numbers", with the old Unit 4 rows merged in: missing number, total first, The total is missing / How many groups?, the sharing story, Now this one, Now find it, times fact, the blank.</li><li>The estimation rows and the "round (for rounding)" avoid row are removed.</li><li>New rows: "Which equation tells the story?", the groups sentence, "Fill in the blanks", "Use the numbers from the story / Keep … in the equation", the sign picker, "altogether", and "Module Test".</li></ul> | `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md` |
| **Out-of-lane (English §5 a)**: Unit 3 header "56 ÷ 7 = ?" sits above the × step | Fixed | Framed kinds ("5 groups and more", "Think in tens", framed squares) ask "56 = ? groups of 7" in the header and picture work line. The ÷ appears only in the last "other way" or wrap-up line. The picture is kept. | `units/FactFluency.tsx:445`; `diagrams/dwScenes.tsx:778–790` |
| **Out-of-lane (English §5 b)**: "7 groups of 3" (true) gets "Not a match" | Fixed | `groupsWhy`: when the count and C blanks are swapped, the reason is "Each group has 7. Write 3 groups of 7." It is still a miss. There are also reasons for the last box. | `units/FactFluency.tsx:363–388, 412` |
| **C4-16**: the "Write one equation" Show me never shows the equation in the picture | Fixed | Share first: `shareScene` gets an `eqTwo` frame, and plan step 0 ends on it. Another step: `twoStepScene` gets an `eqAfter` frame between the change and the end. Both work lines show the written equation. | `diagrams/dwScenes.tsx:68, 87–90, 130, 1151, 1172`; `units/TwoStepWordProblems.tsx:441, 594` |
| **C4-17**: 9 ÷ 3 and 16 ÷ 4 end on a "Check it" copy | Fixed | When R = C (not 0 or 1), the problem ends after the skip count. Practice and the Unit 3 Test follow-up both end there. This also covers 4 ÷ 2, 25 ÷ 5 and 100 ÷ 10 (the same copy). | `units/FactFluency.tsx:425–439`; `units/FactFluencyTest.tsx:37` |
| **E4-45**: "the groups after 5"; "48: 1 more group." | Fixed | "2 is the number of groups after 5. Add the 5 groups." / "Count on by 8s: 48. That is 1 more group." | `units/FactFluency.tsx` (Check Q1 reason); `dwLogic.ts:232` |
| **E4-48**: tab "How many groups? Divide"; "What is 28 ÷ 7? ☐"; "× fact" vs "times fact" | Fixed | Tab "How many groups?"; "Now find it: 28 ÷ 7 = ☐" (and "Now find it: N ÷ R = ☐" in Practice); "times fact" in the Key Idea text. | `units/UnknownFactor.tsx:181, 320–323, 401, 731–736` |
| **E4-53**: "puts 9 more in" for plates; "Share the 10 by 5 friends" | Fixed | The second step uses the story's own preposition. The hint is "5 friends share the 10." and the reason is "That is step 1. Now 5 friends share it." | `units/TwoStepWordProblems.tsx:438, 484–485` |
| **E4-54**: "the second blank" with one blank; "number you want"; "Call it n." placement | Fixed | "Which sign goes in the blank?" (Check Q2, Q3). The Key Idea says "Use a letter for the number you need to find." The share-twice Test puts "Call it n. Write one equation for the whole story." on line 2. | `units/TwoStepWordProblems.tsx:151–152, 192, 641`; `units/TwoStepWordProblemsTest.tsx:95–96` |

Skipped as merged: English §5 d (the 5-box row's shape is part of Mr. Lee's strong help).

## Changed files

**Shared** (only MG7 Division & Word Problems uses `SignPick`, `EquationCheck` and the `equation` / `terms` layouts; the new `lab-base.css` rules are scoped with `:has(.eq-build, .eq-terms)`, so no other lab changes):
- `shared/engine/types.ts`: `SentenceStep.layout` adds `"terms"`.
- `shared/engine/StepProblem.tsx`: the `terms` render, and narrow boxes for `terms` number blanks.
- `shared/styles/lab-base.css`: the `eq-build-num` selector, step-column `min-width: 0`, the picture above the steps while an equation step is open (wide screens), `.eq-terms` / `.eq-term`, and 44 px sign buttons.
- `shared/components/SignPick.tsx`: the empty picker is read as "sign".

**Lab:** `dwKit.tsx`, `dwLogic.ts`, `diagrams/dwScenes.tsx`, `units/FactFluency.tsx`, `units/FactFluencyTest.tsx`, `units/UnknownFactor.tsx`, `units/UnknownFactorTest.tsx`, `units/WhatDivisionMeans.tsx`, `units/WhatDivisionMeansTest.tsx`, `units/TwoStepWordProblems.tsx`, `units/TwoStepWordProblemsTest.tsx`, `units/ModuleTest.tsx`, `MG7/MG7_DivisionAndWordProblemsLab.tsx`.

**Planning:** `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md`.

## New student text (grade-3 check: 0% of sentences over 15 words)

- Unit 1: "Which equation tells the story?" · "Story A: share 15 stickers equally into 3 bags. Which equation tells Story A?" · "Story B: put 3 in each bag. Story B is the same equation: 15 ÷ 3 = ☐. How many bags?" · "How many cookies are on 2 plates?" · "Yes! It shares 24 into 4 jars."
- Unit 2: "Ben shares some cookies onto 3 plates. Each plate gets 5. How many did he share?" · "Ana shares some stickers equally into 4 bags. Each bag gets 6. How many stickers does she share?" · "She shares them out. You know the boxes and how many in each. Multiply." · "☐ ÷ 5 = 7. What goes in the blank?" · "Now this one: ☐ ÷ 4 = 10" · "Now find it: 28 ÷ 7 = ☐" · "Is the blank the number of groups?" · "The missing number is 4: 24 ÷ 4 = 6."
- Unit 3: "Rows of 7. Each row is a group of 7." · "56 = ? groups of 7" · "Now use it. Count on by 7s from 35 to 56. Fill in the blanks." · "Now use it. Take away groups of 6 from 60 to get 48. Fill in the blanks." · "Each group has 7. Write 3 groups of 7." · "That is not 5 × 7. Skip count by 7s, 5 times." · "Find 56 ÷ 7. Start from a fact you know. Fill in the blanks."
- Unit 4: "Write one equation for the whole story. Use the numbers from the story." · "24 is not in the story. Use the numbers from the story: 6 × 4." · "6 bags of 4 is 6 × 4. Keep 6 × 4 in the equation. Then take away 9." · "Altogether means in all." · "Which sign goes in the blank?" · "5 friends share the 10."
- Shell: "25 questions from all 4 units."

## Verification (run from `pel-sr-ims`)

- `npx tsc --noEmit -p tsconfig.app.json`: exit 0.
- `npx eslint` on all changed `.ts`/`.tsx` files: **0 errors**. All warnings were already there (react-refresh only-export-components, and one unused eslint-disable in the shell).
- **Generation brute force** (esbuild bundle of the real units): every Practice kind ×300 (6,000 problems), every Unit Test ×50 and the Module Test ×50, with choice and answer sanity checks. 3 runs, no throws. Note: "Groups, then more or less" (+) can reach 110 (T ≤ 80, c ≤ 30). This is within grade-3 adding (within 1000) and the logic is unchanged; the check's limit was raised from 100 to 200.
- **C4-03** (20,000 sittings per Test): whole fact printed in another question was 0.00% in Unit 1, Unit 2, Unit 3, Unit 4 and the Module Test, and repeated prompts were 0.00%.
- **C4-04**: 46,796 groups sentences; the count-on or take-away was printed in 0.
- **C4-12** (answer share per kind, step and blank; 20,000 draws, then 6,000 after the last fixes): Two-Step Word Problems has no answer over 40%. These are still over 40%, all by design, with only 1–2 possible values:
  - The 0 ÷ C answer (always 0) and its "Check it: 0 × C" (0).
  - "Think in tens" step 1 for 10 groups (always 10), and its R blank (8 or 9, 50.5%).
  - The skip-count square (3 × 3 or 4 × 4, 50%).
- **C4-01**: Playwright on the dev server, using a temporary harness page that renders the real `StepProblem` inside the shell's `.app` / `.rail` / `.main` layout, the shell CSS and the unit rail. It is now deleted.
  - Sizes: 1180×820, 1133×744, 1366×1024, 1024×1366, 820×1180 and 744×1133.
  - Problems: the Unit 4 equation step in all 3 kinds, and the Unit 3 groups sentence in "5 groups and more" and "Think in tens".
  - **30 of 30 passed**: page `scrollWidth` = screen width, the row's `scrollWidth` ≤ its width, and the rail is showing.
  - Before the last fix, 6 groups-sentence shots failed (page 1394–1418 px wide at 1133/1180). The first rule never broke a line before the first blank, and never before a text that starts with "=". The rule is now "never before the first =".
  - Screenshots: `screenshots/round-4-fixes/u4_{multfirst,divfirst,anotherstep}_equation_<w>x<h>.png` and `u3_{fromfive,fromten}_groups_sentence_<w>x<h>.png`. In the groups-sentence shots the harness starts at that step, so the picture sits on its first frame.
- `node scripts/english-check.cjs --grade 3` on the lab: 0% over the length limit for every kind.

## Noticed, not fixed (not in the fix list)

- **Easy facts, ÷ 1:** "N ÷ 1" then "Check it: N × 1 = ☐" copies N. The "0 ÷ C" check is always 0. This is the same kind of copy that C4-17 removed for squares. If Mr. Lee wants the same rule, end ÷ 1 and ÷ 0 after the first step. Where: `units/FactFluency.tsx:429–433`.
- **Check Q4 ("Think in tens"):** the prompt still prints the take-away k ("take away 1 group"), because it walks through one move at a time by design. Practice and the Tests leave k as a blank.
- **Two-Step Practice:** "altogether" also appears in the Practice step "How many … altogether?" (`units/TwoStepWordProblems.tsx:356, 546`). It is linked to "in all" only at its first use, in the Check (E4-52 as written).
