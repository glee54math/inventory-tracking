# MG2 Unit 7 "Adding Ones to a Number": merged fix list, round 1

- **Lab:** MG2 `AdditionAndSubtractionWithin20Lab`, Unit 7 only (moved in from Place Value to 120 on 2026-11-28).
- **Round:** 1 · **Date:** 2026-11-29 · **Grade:** 1 (K–1 early-learner band).
- **Inputs:** `u7-round-1-curriculum.md` (Blocker 0 · Major 6 · Minor 7 · Polish 1), `u7-round-1-english.md` (Blocker 0 · Major 0 · Minor 6 · Polish 5).
- **Decisions:** 23 Fix · 2 Skip · 4 Ask user (answered below; all now Fix or Skip).

## User decisions (2026-11-29)

1. **Strategy (C1-01, section 9): show BOTH ways** (user chose option C over the reviewer's A). Design, decided here so the fixer has one answer:
   - **Way 1 "Fill the ten"** (Unit 2's moves one ten higher): keep 38 whole · 38 needs 2 to make 40 · 5 is 2 and 3 · 38 + 2 = 40 · 40 + 3 = 43.
   - **Way 2 "Ones first"**: 8 ones and 5 ones · 8 needs 2 to make 10, so 13 ones (the Unit 5 fact solved the Unit 2 way on the ones frame, NOT counting cubes one by one) · 10 of them make a new ten · 4 tens and 3 ones · 43.
   - Both ways are shown on the **same picture** (sticks + ones in a ten-frame) and the **same equation** "38 + 5 = ?", so it stays one concept, one picture, one unknown. Filling the frame and "10 of them make a new ten" are the same event on screen (the full frame slides into a new stick).
   - **Explore:** autoplay ▶️ Play / ⏹️ Stop carousel. For one problem it plays Way 1, then Way 2 (tab labels "Fill the ten" / "Ones first", each with a small picture), then the next problem. Problems: 34 + 5 (no new ten), 36 + 4 (lands on 40), 38 + 5 (new ten), 5 + 38 (🔄 swap first: "Start with the bigger number: 38"). Steppers ("Start with", "Add") stay for the student's own numbers.
   - **Key Idea:** "Keep the big number whole. Fill its ten. Then add the rest." / "Or add the ones first. 10 ones make a new ten." (English checker to word-check.)
   - **Practice:** each new-ten / land-on-ten / small-first problem starts with a two-button pick, read aloud, each button a small picture: "Fill the ten" / "Ones first". The pick is not graded (no wrong answer, no star effect). The steps, hint, Look here and Show me then follow the chosen way. A student who doesn't pick within a few seconds hears the prompt again; nothing defaults silently. The no-new-ten bucket uses the same pick (both ways show that 5 doesn't fill 34's ten).
   - **CFU:** one at a time, all typed, at least one item per way (see C1-03/C1-09/C1-04 items below).
   - **Test / Module Test:** ask for answers only ("What is 38 + 5?"); either way is fine. Hints in the Test stay minimal per the help rules.
2. **New required buckets:** `smallFirst` (6 + 47) and `landOnTen` (36 + 4). **Optional Challenge** (out of Mixed, stars and the Test, like Unit 4's challenge): "Adding 9? Add 10. Take 1 back." (45 + 9 = 55 − 1 = 54; the user's 9 + 1 + 4 idea at this level). **Skip:** two 2-digit numbers challenge (34 + 25) — left to a later lab (see summary analysis).
3. **Lab name:** displayed label becomes **"Add, Take Away, and Make 10"**. Change only displayed text (label in `utils/levelSubsections.ts`, shell rail brand and "← Back to …", glossary, LAB_STATUS label, vocabulary file title). Keep `skillId`, `componentFile`, `componentExport`, folder names and saved-progress ids.
4. **Colors:** this lab's role colors (green = the number you keep, orange = the part that fills the ten, violet = the rest). Colors never change; the new stick gets a "new ten" mark (e.g. green with an orange band). In Way 2 the same cubes keep the same colors.

## Fix list

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C1-01 + E1-10 | Major | `AddingTwoDigitOneDigit.tsx:115, :209–223, :319, :348–355` | Adds the ones by counting cubes one at a time, ignoring Units 2 and 5's make-ten | Fix (user: both ways) | Implement both ways as in decision 1. Remove every count-cubes-one-by-one Show me / hint / CFU show-it for added ones. Way 1 wording follows Unit 2 ("Keep … whole", "needs 2 more to make 40", "Fill the ten", "Then add the rest"); Way 2 follows Unit 5 ("8 needs 2 more to make 10. 3 more. 13 ones."). The stick is still "a new ten"; bridge line "A full ten is a new ten." (English E1-10 kept "make a new ten" for the stick; "fill the ten" now enters Unit 7 only as Way 1, by user decision.) |
| C1-02 + C1-12 | Major | `diagrams/BaseTenBlocks.tsx:15, :229, :296–300` | Ones are a loose row; no empty boxes to see; not grouped in 5s | Fix | Add a `onesFrame` mode to this lab's `BaseTenBlocks`: starting ones in a ten-frame (top row first) right of the sticks; added counters hop into empty boxes (~1 s each, reuse `KeepBreakFrames` timing); full frame shows "10!" and slides into a new stick (reuse the bundle slide); leftovers start a new frame; the 1-digit number drawn in a small "Break apart" frame. Use it in Explore, CFU, Practice and Test pictures. |
| C1-03 | Major | `:381`, `:388`, `:405` | Practice title ("Make a new ten" / "Add ones") answers whether a new ten forms | Fix | One neutral title for every bucket ("Add ones"). First real step is the same in every bucket and makes the student decide: Way 1 "How many more does 38 need to make 40?" (typed; for 34 + 5 the answer 6 shows 5 doesn't fill it); Way 2 "8 ones and 5 ones. How many ones?" (typed). "10 ones made a new ten" / "No new ten this time" only in the wrap-up. |
| C1-04 | Major | all generators (`:382`, `:406`, Test) | Smaller number written first never appears | Fix (user approved bucket) | Required bucket `smallFirst` ("6 + 47 = ?"). Step: "Which number do you keep whole?" (typed 47); picture plays Unit 1's 🔄 swap ("Start with the bigger number: 47"). One CFU item, one Unit Test item (typed), one Module Test item. |
| C1-05 | Major | `BaseTenBlocks.tsx:150, :330`; `AddingTwoDigitOneDigit.tsx:240` | Colors conflict with Units 1–6 and change mid-animation | Fix (user: role colors) | Decision 4. Leftover cubes keep their color in the result; Explore's "done" picture keeps role colors. |
| C1-06 + C1-13 | Major | `:243–279` | Explore doesn't loop, no "?" equation above the picture, no role tags | Fix | `FillTheTenPlayer`-style autoplay carousel (decision 1) with "38 + 5 = ?" above the picture (38 green, 5 orange, dashed "?" that pops to 43), 🔒 Keep / ✂️ Break apart tags, step strips ("38 + 2 = 40", "40 + 3 = 43" for Way 1; "8 + 5 = 13", "10 ones → a new ten" for Way 2). Explore moves the same way as the CFU show-its. |
| C1-07 + E1-04 | Minor | `:144`, `:363–364` | Total step re-counts sticks from 10; Show me says "count on 3 ones" without the numbers | Fix | Show me: "4 tens is 40. 40 and 3 is 43." (sticks group blinks "40", then the 3 cubes). Counting by tens only as the 1st-miss hint ("Count the sticks by tens."). |
| C1-08 + E1-01 + E1-03 | Minor | `:273`, `:421`, Test `:95, :148, :240`, `BaseTenBlocks.tsx:297–299` | Cutoff said 3 ways; "make 10" vs "make a new ten" sound alike; silent banner is a 3rd phrase | Fix | One cutoff phrase: "10 or more ones" everywhere (never "more than 9", "9 or less", "Past 10"). Regroup line "7 and 5 make 12 ones. 10 of them make a new ten." No-regroup line "… make 4 ones. No new ten this time." (0-ones case: "4 ones. No new ten this time."). Banner text becomes "New ten!". |
| C1-09 | Minor | Test `:102–115` | Landing on a ten tested but not practiced or checked | Fix (user approved bucket) | Required bucket `landOnTen` (36 + 4); answer shown as 4 tens, 0 ones, emptied frame dashed with a big "0". One CFU item. |
| C1-10 | Minor | Test generators | 3.7% of Unit Test sittings repeat a question | Fix | Separate number pools per same-skill generator (or redraw within a sitting) so repeats are 0 in a 100,000-sitting check. |
| C1-11 + E1-06 | Minor | Test `:157–183` | "Why do you make a new ten?" is a three-sentence reading item and its wrong choices are true statements | Fix | Replace with a typed item: "47 + 6. How many more does 47 need to make 50?" (Way 1) — or, if a "why" item is kept anywhere, use E1-06's "13 ones in all / 5 ones in all / 3 ones in all". Recommended: the typed item. |
| E1-02 + (E out-of-lane) | Minor | `:54` (`LOOK.ones.say`) | "Tap Add" names two controls; Look here doesn't reset Explore | Fix | Look here lines name the picture, not a button ("Look here. Watch the ten fill."). Look here switches the carousel to the tab that teaches the item (via `useLookHereRequest`) and restarts it. |
| E1-05 | Minor | `:374`; Test `:221` | "Add the ones to the ones" | Fix | `Add ${add} to the ones, not the tens.` / `Add ${add} to the ones.` |
| E1-07 | Minor | shell `:359`, `:367` | "You've mastered …" (not a 1st-grade word, long) | Fix | MG1's lines: "You did it! Now take the test." / "You did it! You passed the test." / "You did it!" (all units of this shell). |
| E1-08 | Polish | `:370` | "Did you make a new ten?" | Fix | "Don't forget the new ten." |
| E1-09 | Polish | `:354` | "Count the cubes: 4." | Fix | Replaced by the make-ten Show me (C1-01). If any count-along remains for starting ones: "Watch and listen: …". |
| E1-11 | Polish | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` | Unit 7 rows outdated | Fix | Update the Unit 7 section after the fixes (both ways' phrases, "10 or more ones", "Don't forget the new ten", Challenge wording) and add MG1's avoided-words rows (regroup/carry/bundle → "make a new ten"; digit/two-digit; sum). Also update the lab name in the title line. |
| Decision 2 | — | new | Challenge "Adding 9? Add 10. Take 1 back." | Fix | Optional Challenge problem type (out of Mixed, stars, `requiredBuckets` and the Test), like Unit 4's challenge: 45 + 9 → 45 + 10 = 55, take 1 back → 54, on the sticks-and-frame picture. |
| Decision 3 | — | label sites | Lab name | Fix | "Add, Take Away, and Make 10" (displayed text only; ids unchanged). |
| Module Test | — | `units/ModuleTest.tsx` | Unit 7's 5 items | Fix | Keep 5 items (total stays 35, pass 32): no new ten, new ten, land on a ten, smaller first (typed), forgot-the-new-ten choice. |
| C1-14 | Minor | — | Two 2-digit numbers (34 + 25) not taught anywhere | Skip | User chose not to add it to Unit 7; recorded as a forward gap for a 2nd-grade lab (summary analysis). |
| (E out-of-lane) Test pass 9/10 with a choice item | — | Test | High bar for one choice item | Skip | Choice item is replaced by a typed item (C1-11); pass score unchanged (user's star-band rule). |

## Proposed rule and guideline changes (wait for Stage 6)

From the curriculum report:
1. A unit carried into a lab uses that lab's strategies for facts the lab taught (MG2 Unit 7; reviewer proposes all grades).
2. A problem's title (or the presence of a step) must not answer a question the Test asks without it (MG2 Unit 7; all grades).
3. Ones added to sticks sit in a ten-frame; a full frame becomes the new stick (MG2 Unit 7; K–2).

From the English report:
4. checklist.md "False distractors": in a why item, tie every choice to the same thing ("13 ones in all" / "5 ones in all") (MG2 Unit 7; all grades).
5. grade-1.md Watch for: say a cutoff one way in a lab ("10 or more ones") (MG2 Unit 7; K–1).
