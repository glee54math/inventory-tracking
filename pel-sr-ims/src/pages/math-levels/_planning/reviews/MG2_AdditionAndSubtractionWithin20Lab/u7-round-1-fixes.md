# MG2 Unit 7 "Adding Ones to a Number": fixes, round 1

- **Lab:** MG2 `AdditionAndSubtractionWithin20Lab` (shown name now "Add, Take Away, and Make 10"), Unit 7 only, plus the rename sites and the shell's mastery lines.
- **Round:** 1 · **Date:** 2026-11-29 · **Grade:** 1 (K–1 early-learner band) · **Input:** `u7-round-1-merged.md` (23 Fix, 2 Skip; all user decisions applied).
- **Not committed.**

## 1. Summary

**All 18 Fix rows in the table are Fixed** (23 finding IDs, counting merged ones). The 2 Skip rows (C1-14, the Test pass mark) were not touched. **Needs decision: none.** Some choices in the agreed wording could be revisited next round (section 6).

**What changed:** Unit 7 now teaches 38 + 5 with both ways on one picture: sticks, with the ones in a ten-frame, in a 🔒 Keep box beside a ✂️ Break apart box. The equation "38 + 5 = ?" sits above it.
- **Fill the ten:** 38 needs 2 to make 40. 5 is 2 and 3. The full frame slides into a new stick. Then 40 + 3 = 43.
- **Ones first:** 8 needs 2 to make 10, so there are 13 ones. 10 of them make a new ten. 4 tens and 3 ones is 43.

No help line counts the added cubes one at a time any more. Explore is an autoplay ▶️ Play / ⏹️ Stop carousel. Each Practice problem starts with an ungraded "Pick a way". Two required buckets are new (land on a ten, smaller number first), and there is an optional "adding 9" Challenge. The CFU has 5 items, all typed. The Unit Test and Module Test pools are split so that no question repeats.

**Browser checks were not done** (see section 5). Nothing visual has been seen on screen. The pictures still need a look in a real browser or on an iPad.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C1-01 + E1-10 | Fixed | Both ways, as in decision 1. All count-on-by-ones help removed: Explore, CFU show-its, Practice hints and Show me. Way 1 uses Unit 2's words ("Keep 38 whole", "38 needs 2 more to make 40", "Then add the rest"). Way 2 uses Unit 5's ("8 needs 2 more to make 10. 3 more. 13 ones."). The bridge line "A full ten is a new ten." is the caption as the frame slides, and is in Show me. | `units/AddingTwoDigitOneDigit.tsx` `wayStepsFor` (:388), CFU (:75), Explore (:176); `diagrams/BaseTenBlocks.tsx` `fillTenScenes` (:442) |
| C1-02 + C1-12 | Fixed (closest change) | A new sticks-and-ten-frame picture, `FillTenPlayer`. The ones sit in a frame, top row first, with empty boxes visible. Added counters hop in an arc (~1 s each), "10!" pops, and the full frame slides into a new stick (the bundle slide, reused). Leftovers start a frame again (Way 1: the emptied frame; Way 2: a second frame). The 1-digit number is in a small "Break apart" frame. Used in Explore, CFU, Practice and both Tests. **Difference:** it is a new component in the same file, not an `onesFrame` prop on the old `BaseTenBlocks`. The old component was SVG with one bundle animation; the new one needed a timeline of scenes. The old `BaseTenBlocks` is kept but is no longer used in MG2. | `diagrams/BaseTenBlocks.tsx:614` |
| C1-03 | Fixed | One title for every bucket: "Add ones". After the pick, the first real step makes the student decide. Fill the ten: "How many more does 34 need to make 40?" (6, so 5 can't fill it). Ones first: "4 ones and 5 ones. How many ones?". "10 ones made a new ten." / "No new ten this time." appear only in the wrap-up. | `units/AddingTwoDigitOneDigit.tsx:579`, wrap-up in `addingProblem` |
| C1-04 | Fixed | New required bucket `smallFirst` ("6 + 47"). After the pick: "Which number do you keep whole?" (Fill) or "Which number do you start with?" (Ones), typed 47. The picture starts in written order and swaps the boxes ("Start with the bigger number: 47."). Also 1 CFU item (Q5 "4 + 58"), Unit Test `smallFirstQuestion` (typed) and a Module Test item. | `drawAddNums` (:333), `addingProblem` keep step; Test :215 |
| C1-05 | Fixed | Role colors (decision 4): green = kept number (sticks and its ones), orange = the part that fills the ten, violet = the rest. A counter never changes color after the split. The new stick is green with an orange edge, and leftovers keep their color in the result. Before the split, the whole added number is orange, as in Unit 2 Practice. | `FillTenPlayer` `colorOf`, new-stick mark |
| C1-06 + C1-13 | Fixed | Autoplay ▶️ Play / ⏹️ Stop carousel. Each problem plays Fill the ten, then Ones first, then moves on: 34 + 5 · 36 + 4 · 38 + 5 · 5 + 38, plus "Your numbers" (steppers). The way tabs are two buttons, each with a small picture (`WayIcon`). Above the picture: "38 + 5 = ?" (38 green, 5 orange, dashed "?" that pops to 43). Tags: 🔒 Keep (it changes to End) and ✂️ Break apart. Step strips: "38 + 2 = 40", "40 + 3 = 43" (Way 1) and "8 + 5 = 13", "10 ones → a new ten" (Way 2). The CFU show-its play the same picture. | Explore (:176); `stripFor`, `WayIcon` (:919) |
| C1-07 + E1-04 | Fixed | Ones-first total, Show me: "4 tens is 40. 40 and 3 is 43." (a "40" label pops under the sticks). "Count the sticks by tens." is only the 1st-miss hint. Fill-the-ten total, Show me: "A full ten is a new ten. 40 and 3 more is 43." | `wayStepsFor` total steps |
| C1-08 + E1-01 + E1-03 | Fixed | One cutoff phrase. Explore numbers line: "7 and 5 make 12 ones. 10 of them make a new ten." / "4 and 5 make 9 ones. No new ten this time." (0 ones: "4 ones. No new ten this time."). Test hints keep "10 or more ones? Make a new ten." "More than 9", "9 or less" and "Past 10" are gone. The silent "10 cubes make a new ten!" banner is gone (the new picture has a "10!" badge, as in Units 2 and 5). | `onesLine` (:33) |
| C1-09 | Fixed | New required bucket `landOnTen` (36 + 4). The emptied frame is drawn dashed with a big "0". In Fill the ten, the "is how many more?" step has answer 0, shown as a dashed violet spot with "0". 1 CFU item (Q4 "53 + 7"). The Unit Test keeps `regroupRoundTenQuestion` (now tens 2–8), and it is now also in the Module Test. | `drawAddNums`, `FillTenPlayer` `zeroA`/`restZero` |
| C1-10 | Fixed | Every Test generator has its own pool. No new ten: Q1 tens 2–4 adding 1–4, Q2 tens 5–8, Q9 tens 2–4 adding 5+. New ten, even ones: Q3 tens 1–2, Q5 3–4, Q6 5–6, Q8 7–8. New ten, odd ones: Q7 tens 1–4, Q10 5–8. Lands on a ten: Q4 (sum exactly 10). In 100,000 sittings there were 0 repeats, and also 0 sittings with the same two numbers in any order or form. | `units/AddingTwoDigitOneDigitTest.tsx` `newTenPair`, `noNewTenPair` |
| C1-11 + E1-06 | Fixed | `regroupWhyQuestion` is replaced by the typed `gapToNextTenQuestion`: "47 + 6. How many more does 47 need to make 50?", with the start picture. | Test :155 |
| E1-02 + out-of-lane | Fixed | Look here lines name the picture: "Look here. Watch the ten fill." / "Watch the ones." / "Add the ones first." / "Start with the bigger number." Look here opens the tab that teaches the item (`useLookHereRequest`), then plays it once and holds the end. The spot id follows the tab. | `LOOK` (:55), Explore request handler |
| E1-05 | Fixed | Practice: `Add ${add} to the ones, not the tens.` Test Q9 hint: `Add ${add} to the ones.` | `totalDiagnose`; Test :192 |
| E1-07 | Fixed | Mastery lines now use MG1's words: "You did it! Now take the test." / "You did it! You passed the test." / "You did it!" (all units of this shell). | `MG2_AdditionAndSubtractionWithin20Lab.tsx:360, :367` |
| E1-08 | Fixed | "Did you make a new ten?" → "Don't forget the new ten." | `totalDiagnose` |
| E1-09 | Fixed | The count-along "Count the cubes: 4. Then …" is gone. It was replaced by the make-ten Show me, and no count-along is left. | — |
| E1-11 | Fixed | Unit 7 section rewritten: both ways' phrases, "10 or more ones", "Don't forget the new ten", the box tags, the Look here lines, the Challenge wording. Avoided-words rows added (regroup/carry/bundle, digit/two-digit, sum, the old cutoff phrases, "mastered"). Title and lab name lines updated. | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` |
| Decision 2 | Fixed | Optional "Challenge: adding 9" (`optional: true`). It is out of Mixed, stars, `requiredBuckets` and the Tests, and the shell already skips the retry lock for optional types. Steps: "45 + 10 = ?" → 55, then "Take 1 back. 55 − 1 = ?" → 54, on a sticks-and-frame picture (`AddNinePicture`: an orange "+10" stick joins, then one cube gets an ✕). One Explore line teaches it: "Challenge: adding 9? Add 10. Take 1 back." | `addNineChallenge` (:608); `AddNinePicture` (:955) |
| Decision 3 | Fixed | Displayed name "Add, Take Away, and Make 10". Changed: the `levelSubsections.ts` label, the shell rail brand and "← Back to …", the glossary (2 mentions), the LAB_STATUS "Shown as" cell (the cells that start each row are unchanged), the vocabulary title and the Module Test header comment. Ids, folders, `skillId`, `componentFile` and `componentExport` are unchanged. | `utils/levelSubsections.ts:382`, shell :433, :489 |
| Module Test | Fixed | Unit 7's 5 items are now: no new ten (`noRegroupEasy`), new ten (`regroupStandard`), lands on a ten (`regroupRoundTen`), smaller first typed (`smallFirst`), and the forgot-the-new-ten choice (`forgotCarryChoice`). Total stays 35, pass 32. | `units/ModuleTest.tsx` |
| C1-14, Test pass 9/10 | Skip | Not touched. | — |

**Choices I made where the merged list didn't say:**
- **Bucket ids:** "noRegroup" and "regroup" are kept as the ids for no-new-ten and new-ten, so stars already earned in them still count. "landOnTen" and "smallFirst" are added.
- **Practice no-new-ten:** the kept number's ones are 1–8, never 0, so "How many more does 30 need to make 40?" (10) doesn't come up. Explore's own numbers still allow 0 ones.
- **Explore "Start with":** stays 10–89, as before.
- **CFU numbers:** chosen so that no answer appears in the Explore tab its Look here opens. The curriculum report's examples (34 + 5, 38 + 5, 36 + 4) are Explore's tabs, so they couldn't be used.
- **Unit Test swaps:** Q10 `regroupSecondQuestion` became `smallFirstQuestion`, and Q7 became the gap item.

**CFU (5 items, all typed, one at a time; Explore → CFU → bucket → Test):**

| # | Question | Answer | Way / idea | Look here | Bucket | Test |
|---|---|---|---|---|---|---|
| 1 | 52 + 4 = ? | 56 | no new ten (Ones first show-it) | tab 34 + 5 | noRegroup | Q1, Q2, Q9 |
| 2 | 24 + 9. How many more does 24 need to make 30? | 6 | Fill the ten | tab 38 + 5, Fill the ten | regroup / smallFirst (Fill step) | Q7 |
| 3 | 47 + 5. 7 ones and 5 ones. How many ones? | 12 | Ones first | tab 38 + 5, Ones first | regroup (Ones step) | Q8 |
| 4 | 53 + 7 = ? | 60 | lands on a ten | tab 36 + 4 | landOnTen | Q4 |
| 5 | 4 + 58 = ? (52 = "Don't forget the new ten.") | 62 | smaller first | tab 5 + 38 | smallFirst | Q10, Q5 (forgot-the-new-ten) |

## 3. Changed files

- `src/pages/math-levels/shared/engine/types.ts`: **shared.** Adds the optional `CustomStep.noHint`.
- `src/pages/math-levels/shared/engine/StepProblem.tsx`: **shared.** Hides "Show hint" when `noHint` is set. This is additive: only MG2 Unit 7 sets it, so no other lab's behavior changes.
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/diagrams/BaseTenBlocks.tsx`: `FillTenPlayer`, `fillTenParts`, `fillTenMs`, `WayIcon`, `AddNinePicture` (the old `BaseTenBlocks` is kept).
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/diagrams/index.ts`: exports.
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/AddingTwoDigitOneDigit.tsx`: rewritten.
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/AddingTwoDigitOneDigitTest.tsx`: rewritten.
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/ModuleTest.tsx`
- `src/pages/math-levels/MG2/MG2_AdditionAndSubtractionWithin20Lab.tsx`: the rename and the mastery lines. The other K–1 shells are not changed (section 6).
- `src/utils/levelSubsections.ts`: label only.
- `src/pages/admin-glossary/glossaryData.ts`: `GLOSSARY_UPDATED` = 2026-11-29. New terms: "Sticks and ten-frame picture", "Pick a way (both ways)", "Challenge (optional problem type)". The lab name is updated, and Moving model now says 7 units.
- `src/pages/math-levels/_planning/reviews/LAB_STATUS.md`: the MG2 row's "Shown as" cell and a Notes sentence.
- `src/pages/math-levels/_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`

## 4. New or rewritten student text

(`N` = generated number. Every template was printed at the edges by the simulation; plurals are checked.)

**Key Idea:** "Keep the big number whole. Fill its ten. Then add the rest." / "Or add the ones first. 10 ones make a new ten." (the user's wording)

**Explore:**
- Problem tabs: "34 + 5", "36 + 4", "38 + 5", "5 + 38", "Your numbers".
- Buttons: "Fill the ten", "Ones first", "▶️ Play" / "⏹️ Stop".
- Key lines: "Keep the big number whole. Fill its ten. Then add the rest." / "Add the ones first. 10 ones make a new ten."
- 5 + 38 tab: "Start with the bigger number: 38."
- Numbers line: "N and N make N ones. 10 of them make a new ten." / "N and N make N ones. No new ten this time." / "N ones. No new ten this time."
- Steppers: "Start with" / "Add".
- "Challenge: adding 9? Add 10. Take 1 back."
- Picture captions (not read aloud):
  - "Keep 38 whole." · "38 needs 2 more to make 40." · "5 is 2 and 3."
  - "2 from the 5 fill the ten." (singular "fills"; whole number: "The 4 fill the ten." / "The 1 fills the ten.")
  - "38 + 2 = 40!" · "A full ten is a new ten." · "40!" · "Then add the rest: 3." · "40 + 3 = 43." · "4 tens and 0 ones is 40."
  - "The 5 go in." / "The 1 goes in." · "The ten is not full. 34 + 5 = 39."
  - "Add the ones first: 8 and 5." · "8 needs 2 more to make 10." · "10!" · "3 more." · "8 + 5 = 13 ones." · "10 of them make a new ten."
  - "3 tens and 1 more ten is 4 tens." · "4 tens is 40. 40 and 3 is 43."
  - "4 ones and 5 ones." · "4 and 5 make 9 ones. No new ten this time."
  - "5 + 38." · "Start with the bigger number: 38."
- Picture tags: "🔒 Keep" / "End", "✂️ Break apart". Strips: "38 + 2 = 40", "40 + 3 = 43", "8 + 5 = 13", "10 ones → a new ten" (shown, not spoken).

**CFU:**
1. "52 + 4 = ?"
   - Nudge: "Add 4 to the ones."
   - Why: 92 "Add 4 to the ones, not the tens." · 6 "Keep the 5 tens too."
   - Show: "Watch: 2 and 4 make 6 ones. No new ten this time."
   - Praise: "Yes! 52 + 4 = 56."
2. "24 + 9. How many more does 24 need to make 30?"
   - Nudge: "Count the empty boxes."
   - Why: 4 "That is the ones. Count the empty boxes." · 9 "Count the empty boxes."
   - Show: "Watch: 24 needs 6 more to make 30."
   - Praise: "Yes! 24 + 6 = 30."
3. "47 + 5. 7 ones and 5 ones. How many ones?"
   - Nudge: "7 needs 3 more to make 10."
   - Why: 2 "Count all the ones." · 52 "Count just the ones."
   - Show: "Watch: 7 needs 3 more to make 10. 2 more. 12 ones."
   - Praise: "Yes! 7 + 5 = 12 ones."
4. "53 + 7 = ?"
   - Nudge: "Fill the ten. Count the empty boxes."
   - Why: 50 "Don't forget the new ten." · 510 "10 ones make a new ten."
   - Show: "Watch: 53 needs 7 more to make 60. A full ten is a new ten."
   - Praise: "Yes! 53 + 7 = 60."
5. "4 + 58 = ?"
   - Nudge: "Start with the bigger number. Keep it whole."
   - Why: 52 "Don't forget the new ten." · 98 "Add 4 to the ones, not the tens." · 512 "10 ones make a new ten."
   - Show: "Watch: start with 58. 2 fill the ten. 60. 2 more is 62."
   - Praise: "Yes! 4 + 58 = 62."
- Look here: "Look here. Watch the ones." / "Look here. Watch the ten fill." (Q2, Q4) / "Look here. Add the ones first." / "Look here. Start with the bigger number."

**Practice (every bucket):**
- Title "Add ones" · story "What is N + N?"
- Step 1: "Pick a way: Fill the ten, or Ones first." (buttons "Fill the ten" / "Ones first"; answer line "Both ways work."). The prompt is said again every 8 s, up to 3 times, if sound is on and nothing is picked.

Smaller first, extra step:
- Prompt: "N + N. Which number do you keep whole?" / "N + N. Which number do you start with?"
- Hint: "Keep the bigger number whole." / "Start with the bigger number."
- Show me: "Start with the bigger number: N."
- Explain: "Start with N. It is bigger."

Fill the ten:
- **How many more** "How many more does 38 need to make 40?"
  - Hint: "Count the empty boxes."
  - Show me: "38 has 8 ones. 2 boxes are empty. 38 needs 2 more." ("1 box is empty", "1 one")
  - Explain: "38 + 2 = 40."
  - Diagnose: "That is the ones. Count the empty boxes." / "Count the empty boxes."
- **The rest** "5 is 2 and how many more?"
  - Hint: "2 of the 5 fill the ten. Count the rest." (when nothing is left: "The 4 fill the ten. How many are left?")
  - Show me: "5 is 2 and 3. 2 fill the ten. 3 are the rest." / "The 4 fill the ten. 0 are left."
  - Explain: "5 is 2 and 3."
  - Diagnose: "2 fill the ten. Count the rest." / "Count just the rest."
- **Total** "So 38 + 5 = ?"
  - Hint: "You have 40. Add the rest." / "A full ten is a new ten." / (no new ten) "The tens stay the same."
  - Show me: "A full ten is a new ten. 40 and 3 more is 43." / "A full ten is a new ten. 4 tens and 0 ones is 40." / "The 5 go in. The ten is not full. 34 + 5 = 39."
  - Explain: "40 + 3 = 43." / "38 + 5 = 43."

Ones first:
- **How many ones** "8 ones and 5 ones. How many ones?"
  - Hint: "8 needs 2 more to make 10." / "Put the ones together."
  - Show me: "8 needs 2 more to make 10. 3 more. 13 ones." / "8 needs 2 more to make 10. 10 ones." / "4 and 5 make 9 ones. No new ten this time."
  - Explain: "8 + 5 = 13."
  - Diagnose: "Count all the ones."
- **Tens** "10 of the ones make a new ten. How many tens now?"
  - Hint: "Add the new ten to the 3 tens."
  - Show me: "10 ones make a new stick. 3 tens and 1 more ten is 4 tens."
  - Diagnose: "Don't forget the new ten." / "Count the sticks."
- **Total** "So 38 + 5 = ?"
  - Hint: "Count the sticks by tens." / "The tens stay the same."
  - Show me: "4 tens is 40. 40 and 3 is 43."

Total diagnoses (both ways):
- "Add 5 to the ones, not the tens."
- "Keep the 3 tens too."
- "Don't forget the new ten."
- "10 ones make a new ten."
- "That is the ten. Add the rest too."
- "You added all 5 after 40. Add just the rest."

Wrap-up: "38 + 5 = 43. 10 ones made a new ten." / "34 + 5 = 39. No new ten this time."

**Challenge:**
- Title "Challenge" · story "What is 45 + 9? Adding 9? Add 10. Take 1 back."
- **Step 1** "45 + 10 = ?"
  - Hint: "Add 1 ten. The ones stay the same."
  - Show me: "1 more ten. 45 + 10 = 55."
  - Diagnose: "Add 1 ten, not 1 one."
- **Step 2** "Take 1 back. 55 − 1 = ?"
  - Hint: "Take 1 cube away."
  - Show me: "55 take away 1 is 54. So 45 + 9 = 54."
  - Diagnose: "Take 1 back. Don't add 1."
- Wrap-up: "45 + 9 = 54. Add 10. Take 1 back."
- Picture tag: "+10" (shown, not spoken).

**Unit Test:**
- Q7: "N + N. How many more does N need to make N?" (hint "Count the empty boxes.").
- Q9 hint: "Add N to the ones."
- Q10: "What is N + N?" with the smaller number first (hint "Start with the bigger number.").

**Shell:** "You did it! Now take the test." / "You did it! You passed the test." / "You did it!" · brand "Add, Take Away, and Make 10" · "← Back to Add, Take Away, and Make 10".

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (no output). |
| `npx eslint` on every changed .ts/.tsx | **0 errors.** Warnings: `react-refresh/only-export-components` (the lab's usual pattern for files that export a Unit or a timing helper), plus one unused-disable warning already in the shell at :208. |
| `npx vite build` | Pass (built in 45 s). Only the warnings that were already there: the dynamic-import note for `historicalProgressService` and the chunk-size note. No missing-export warnings. |
| Test/unit import check | Pass. `AddingTwoDigitOneDigitTest.tsx` imports nothing from the unit file, and the unit file imports only the Test export. No `useRef<…>()` without an initial value. |
| Simulation (scratch; it bundled the **real** shipped files with esbuild, not a copy) | **All checks passed.** 40,000 Practice problems per bucket (20,000 per way); 20,000 Challenge problems; 100,000 Unit Test sittings; 100,000 Module Test sittings. Details below. |
| `node scripts/english-check.cjs --grade 1` on the 4 Unit 7 files | 118 strings, **0% over the 10-word limit**, 7 flags, all known and accepted. 5 × *whole* in "keep … whole" (user-approved phrase). 1 × "them" in "10 of them make a new ten" (the merged wording; it always follows 10 or more ones). 1 × "→" in the strip "10 ones → a new ten" (the merged wording; `aria-hidden`, never spoken). |
| Browser checks (iPad 820×1180 harness, help-ladder walk, spoken-text log, screenshots of the changed pictures, CFU walkthrough, pad-first-tap) | **Not done.** Headless Edge shows a blank page for every level here (the caller's note), so I took no screenshots and **made no visual checks**. Nobody has seen the new picture's layout, the hop arcs, the box swap, the strip timing, reduced motion, dark mode or number-pad placement. They need a real browser or iPad pass before this is called done. |

**Simulation details:**
- **Buckets:**
  - Every bucket reaches tens 1–8.
  - noRegroup: ones 1–8, adding 1–8, totals 12–89.
  - regroup / smallFirst: ones 2–9, adding 2–9, totals 21–98. 63% add more ones than the kept number has (45 + 9 kind).
  - landOnTen: ones 1–9, adding 1–9, totals 20–90.
- **Practice steps:**
  - The pick never changes the step count.
  - Every answer is in range, and the last answer is always the total.
  - No named mistake fires on the right answer. One collision was found and fixed: 35 + 4 has ones = gap = 5; a guard now skips the diagnose when the value is right.
  - Every hold time is set.
  - No "1 boxes", "1 ones", "1 tens" or "1 fill"; one "The 1 fill" was found and fixed.
- **Pictures:**
  - Every milestone that every picture and every Show me uses exists in its way's story, in order.
  - No two counters are ever in one spot.
  - Every story ends with the right sticks and ones: all Practice draws, all CFU / Explore numbers, and every Explore "Your numbers" pair 10–98 + 1–9 in both ways.
- **Unit Test:** 0 sittings with a repeated question (target 0). 0 sittings with the same two numbers in any form. Choices unique, no collisions, all under 100. Answer ranges: Q1 21–49, Q2 51–89, Q3 21–37, Q4 30–90, Q5 41–57, Q6 61–77, Q7 1–7, Q8 81–97, Q9 25–49, Q10 61–98.
- **Module Test:** total 35, pass 32. 0 repeats inside Unit 7's five. 0.57% of sittings repeat a question between Unit 1 (`countOnSmallFirstNumberQuestion`) and Unit 5 (`factsWithin20AddNumberQuestion`). That was already there; Unit 7 isn't involved (section 6).

The scratch files are deleted.

## 6. Noticed, not fixed

1. **Land on a ten, Fill the ten:** the first step's prompt "How many more does 36 need to make 40?" prints 40, the total the last step asks for. This comes from the agreed wording: landing on a ten means the total *is* the next ten. It is in 1 bucket × 1 way. Option for the next round: "How many more does 36 need to fill its ten?"
2. **Land on a ten:** "4 is 4 and how many more?" (answer 0) is the agreed step, but it reads oddly. The English checker should look at it.
3. **Key Idea line 1** ("Keep the big number whole. Fill its ten. Then add the rest.") is the user's wording. It isn't literally true for no-new-ten problems (5 can't fill 34's ten). Builder rule: "The Key Idea must be true for every problem in the unit."
4. **About 25% of Practice problems** show a 1-digit later-step answer by coincidence in an earlier prompt or explain. For example, 46 + 8: "8 is 4 and how many more?" has the answer 4 (2.0% of problems show a step's own answer in its prompt). No multi-digit answer is ever shown early, apart from item 1.
5. **"You've mastered …"** is still in the MK1, MG3 and MG4 shells. E1-07 covered this shell only; MG1 was already fixed.
6. **Module Test repeat between Unit 1 and Unit 5** (about 0.6% of sittings), as above.
7. **Silent pick re-prompt:** the "Pick a way" prompt is said again only when sound is on. With sound off, nothing happens and nothing is picked for the student.
8. **Old `BaseTenBlocks` and `countAlongMs` / `BUNDLE_MS`** are no longer used in MG2. They are left in place; they could be removed later.
9. **Not done here** (builder end-of-build items, not in the merged list): `VISUAL_COMPONENT_TODO.txt` / `MATH_TSX_STYLE_GUIDE.txt` entries for `FillTenPlayer` and `CustomStep.noHint`.
