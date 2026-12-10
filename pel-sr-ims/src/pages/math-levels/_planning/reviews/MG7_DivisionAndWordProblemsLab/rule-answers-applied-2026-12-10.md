# MG7 Division & Word Problems: Mr. Lee's rule-page answers applied (2026-12-10)

Source: `rules-mockup/answers.json` (saved 2026-12-10). Grade 3, iPad, read-aloud. **Not committed.**

## Summary

All 5 asks are done. Q1 Skip and Q3 Skip are undone in the code. The groups sentence is now on one horizontal line everywhere. Q2, Q4–Q8 and R1 are unchanged (Q6: the tab is still "5 groups and more").

1. **Grammar wins next to a blank (Q1 Skip, undoes C5-01).** The word after any number in the groups sentence, printed or blank, agrees with it. You see "☐ group of 7" when the answer is 1 and "☐ groups of 7" otherwise. This covers Practice, Check Q1 and Q4, the Unit 3 Test and the Module Test. Filled-in text (answer chip, Test explain and review) says "1 group of 7". C4-04 and E5-58 are kept: the count-on or take-away is always a blank, the total groups is always a blank, and Tests print the 5 or the 10.
2. **"Think in tens" is 9 groups only (Q3 Skip, undoes C4-05).** "10 groups − 2 groups" is gone from Practice, the Check Q4 re-check, the Unit 3 Test and the Module Test. The draw is back to the pre-round-4 mix: 9 groups 2 times in 3, otherwise 10 groups. Check Q4 keeps its take-away box (C5-08). Its answer is now always 1, so it reads "36 = 10 groups of 4 − ☐ group of 4". The Look here line and the Key Idea now say "take away 1 group". The round 5 "draw Think in tens first" Test order was there only for the 8/9 spread, so it is removed. Fact repeats are still **0%**.
3. **One horizontal line, never stacked (Q3 note).**
   - **Practice:** The `terms` row no longer wraps. A problem with a `terms` step gets the full-width one-column layout (`has-eq-step`, picture above, capped height), as the equation step does. Words and digits are 18 px, and boxes are 3.4em (61 px).
   - **Check:** Q1 and Q4's sentence prompts are one nowrap line. Where the follow-up column cannot fit beside the picture, it wraps under the picture. This is a rule in this lab's stylesheet only.
   - **Test:** uses the same `terms` row.
   - **Result:** one line at all 6 sizes with the rail. Page width equals screen width, and step 1's Check is on screen.
4. **Glossary and vocabulary updated.** The "Groups sentence (fact strategy)" entry was corrected, and `GLOSSARY_UPDATED` is now "2026-12-10". `vocabulary.md` rows "groups of" and "take away groups / think in tens" were also updated.

## What changed, by file

| Change | File:line |
|---|---|
| `divPlan` drops the `tens` option: only R 9 is "fromTen" | `MG7/DivisionAndWordProblemsLab/dwLogic.ts:145–153` |
| `groupsFrame`: "group of" / "groups of" after each slot agrees with its number | `dwLogic.ts:187–196` |
| `drawDivFact("fromTen")`: C from 3, 4, 6, 7, 8 × R from 9, 9, 10 | `dwLogic.ts:277–282` |
| `frameText`: no more "groups"→"group" rewrite (the frame already agrees) | `dwKit.tsx:175` |
| New `oneLine` (nowrap span, class `dw-one-line`) for Check prompts | `dwKit.tsx:293–302` |
| Check Q1 box 2 "☐ group(s) of", Q1 box 3 and Q4 boxes 2–3 one line; Q4 always 9 groups (also on a re-check) | `units/FactFluency.tsx:94, 149, 166, 288, 305` |
| Look here `ten`: "Then take away 1 group."; Key Idea "Or 10 groups, then take away 1 group." | `units/FactFluency.tsx:35, 567` |
| Practice `divPlan(N, Cn)` (no 8-groups) | `units/FactFluency.tsx:431` |
| Test: `strategyQuestion` drops `tens`; no `drawFirst` | `units/FactFluencyTest.tsx:23–25, 104–108` |
| Module Test: no `drawFirst` | `units/ModuleTest.tsx:24–62` |
| Scene comment only (the take-away caption was already "1 group of C") | `diagrams/dwScenes.tsx:826` |
| **Shared, opt-in:** `has-eq-step` also for `layout: "terms"` (only this lab uses it) | `shared/engine/StepProblem.tsx:570–573`; comment `:1019–1022`; `shared/engine/types.ts:362–366` |
| **Shared, opt-in:** `.eq-terms` nowrap (sideways scroll as last resort), 18 px words and digits, tighter gaps; `.step:has(.eq-terms)` padding 12/10, gap 8 | `shared/styles/lab-base.css:1633–1665` |
| **Lab CSS:** `.dwp-lab .kc-right:has(.dw-one-line) { min-width: min(100%, 560px) !important }` (beats KCheck's inline `min-width: 0`) | `MG7/MG7_DivisionAndWordProblemsLab_styles.css:245–254` |
| Glossary entry + date | `src/pages/admin-glossary/glossaryData.ts:29, 631–633` |
| Vocabulary rows | `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md:47, 50` |

No other lab changes: `layout: "terms"` and `.dw-one-line` are used only here.

## New or changed student text

- Check Q1 box 2: "63 = 5 groups of 9 + ☐ groups of 9" (☐ group of 9 when the answer is 1).
- Check Q4 box 2: "36 = 10 groups of 4 − ☐ group of 4".
- Practice / Test sentences: "42 = 5 groups of 7 + ☐ group of ☐ = ☐ groups of 7"; "63 = 10 groups of 7 − ☐ group of 7 = ☐ groups of 7".
- Look here: "Look here. Start with 10 groups. Then take away 1 group."
- Key Idea: "Start from a fact you know: 5 groups, then count on. Or 10 groups, then take away 1 group."
- Kept on purpose: the Practice prompt "Now use it. Take away groups of 6 from 60 to get 54. Fill in the blanks." Here "groups of 6" works like "count by 6s", and it does not say the take-away (still a blank, Q2). Also kept: the reason for typing 10 groups, "… Take away groups."

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: exit 0.
- `npx eslint` on the 9 changed TS/TSX files: 0 errors. There are 29 warnings, all existing react-refresh warnings.
- `npx vite build`: built, with only the usual chunk-size warning.
- Generation script `scratchpad/gen.tsx`: "ok 6000", no throws.
- `node scripts/english-check.cjs --grade 3` (FactFluency, FactFluencyTest, dwLogic): 56 strings, 0 flagged, 0% over 15 words.
- **Brute force:** every Practice kind × 5,000, and every Unit Test and the Module Test × 5,000 sittings. The 10,000-draw rerun gave the same results.
  - "1 groups" in any prompt, hint, show-it, explain, chip, story or wrap-up: **0** of 4,032,442 lines.
  - "☐ groups" before an answer of 1: **0**. "☐ group" before an answer that is not 1: **0**. This is out of 44,770 groups sentences.
  - Think-in-tens sentences: 12,084, all "take away 1". **0** with 8 groups.
  - Think in tens Practice quotients: 9 → 66%, 10 → 34%.
  - Test fact repeats: **0.00%** in every Unit Test and the Module Test.
  - Test groups sentences with the 5 or 10 blank: **0** (16,373 Unit 3 and 16,794 Module).
  - Yes/No slots: 49.1–50.9% Yes in every slot (48.9–51.1% in the 10,000-sitting rerun, which checked 8,066,408 lines and 89,727 groups sentences with the same 0 results).
  - Without `drawFirst`, the Test's Think in tens question is a 9-groups sentence in 62% of sittings. With it, it was 67%, against 67% drawn. That is a small no-repeat pull toward 10 groups, and the groups sentence is still asked in most sittings.
- **Playwright** used the dev server and a temporary harness (`r7fix.html` + `src/r7fixHarness.tsx`, now **deleted**). The harness has the shell's rail, `.app` / `.main` layout, header, Key Idea and tabs, with the real `StepProblem`, Explore/Check and `UnitTestView` using the real Unit 3 Test generators.
  - Sizes: 1180×820, 1133×744, 1366×1024, 1024×1366, 820×1180, 744×1133.
  - **78 of 78 measurements OK:**
    - Page width equals screen width, and the rail shows.
    - The sentence is one line: every word and box sits on the same row, with no sideways scroll.
    - Text is 18 px or more (Practice/Test 18 px, Check 20 px).
    - Practice step 1's Check is on screen with the problem scrolled to the top. Worst: 738 of 1133 at 744×1133, 569 of 744 at 1133×744.
    - The Test's Next button is on screen.
  - Worst-case fit over 8 draws per kind: the Practice sentence needs 564 px, and the narrowest step column has 570 px (1024×1366) and 574 px (744×1133). The Test needs 564 px of 634.
  - Filled-in answer chips ("48 = 5 groups of 8 + 1 group of 8 = 6 groups of 8") are one line at 744, 1024 and 1133.
  - I looked at the screenshots. Every sentence is on one line.
- **Screenshots** in `screenshots/rule-answers-2026-12-10/` (66 files):
  - `practice_5groups_*`, `practice_thinkintens_*`, `practice_squares_*`
  - `check_q1_box2_*`, `check_q1_box3_*`, `check_q4_box2_*`, `check_q4_box3_*`
  - `test_5groups_*`, `test_thinkintens_*`, `test_hard_*`
  - `practice_chip_*`

## Noticed, not fixed

- **Practice fit is tight:** 564 px needed against 570–574 px at the two portrait sizes in Chrome. On a real iPad with Safari's font, the words may be a few px wider. If so, the row scrolls sideways a little (`overflow-x: auto`), but it never stacks. A check on a real iPad at 1024×1366 portrait would confirm it.
- **Check layout:** On wide screens, the Check's Q1/Q4 follow-ups now sit under the picture, not beside it. This is the narrow-screen layout, and it is needed for a one-line sentence. Other Check questions keep the right column.
