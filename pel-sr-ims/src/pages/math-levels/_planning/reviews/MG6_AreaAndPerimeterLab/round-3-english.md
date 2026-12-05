# MG6 Area & Perimeter: English check, round 3 (2026-12-05)

- **Lab:** MG6 Area & Perimeter (`MG6/MG6_AreaAndPerimeterLab.tsx` + `MG6/AreaAndPerimeterLab/`), after the round 2 fixes (`round-2-fixes.md`). This is the last round.
- **Grade assessed:** 3rd (`grade-3.md`: 15-word sentences, up to 4-sentence problems, no property names). Text read alone was also checked against **2nd** (`grade-2.md`: 12 words, no passive voice, no relative clauses).
- **Read-aloud:** on (decision 4), so the voice was checked too.
- **Approved lead calls (not re-reported):** "long" is the top and is never shorter than "wide" (M10). No "by" and no "cut off" (M11). Any cut that makes two rectangles is right, and a cut that isn't after 5 gets "That works. Rows of 5 are easy to add, too." (C2-08 + E2-33). The replay names the parts by place (C2-09).
- **How:**
  - `node scripts/english-check.cjs --grade 3 <shell> <lab folder> --all`: 746 strings, 19 flagged, **0% over the length limit** in every kind (task median 6 words). The flags are 16 "whole" homophone notes and 3 false "1 points" plurals (a shape always has 4 or more sides). The "whole" lines always say "the whole area / shape / bottom / left side", next to a picture. None of the 19 is a finding.
  - Read every changed file listed in `round-2-fixes.md` §3. Read the new text in `units/AreaDistributiveProperty.tsx` (Choose the cut), `units/CompositeRectilinearAreas.tsx` (Watch, Check, Now you try, Cut and add, Its own side, Stairs), `diagrams/scenes3.tsx`, `diagrams/scenes4.tsx` (lFrames, `place`, stairs labels, `rowsN`) and `diagrams/CutPick.tsx`. Then skimmed the rest.
  - Ran 47 new or changed lines through the real `speakableText()` (`shared/tts/mathSpeech.ts`, bundled with esbuild in the scratchpad). All of them read cleanly: × is "times", − is "minus", ☐ is "blank", and the two-line stairs label "6 rows / of 3" is read "6 rows of 3".
  - Checked the generated "row / rows" grammar. `rowsOf` and `rowsN` give "1 row". Where a template writes "rows" itself (across hints, the corner, stairs), its generator can't draw 1: `cleanL` rejects an across top of 1 row because its area would equal the printed top, the corner is at least 2 rows, and the shortest stair is at least 2 rows.
  - **No screenshots** and no vite server. The fixer's `screenshots/r2f-*.png` cover the new screens.
  - No lab or shared file was edited.
- **Click path** for every item: Levels → MG6 → Area & Perimeter → pick the unit in the left rail → Explore (Watch / Now you try / Check for Understanding), Practice or Test. Paths below are relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/`.

## 0. Status of the round 2 English findings

**14 Fixed, 0 Partly, 0 Not fixed, 0 caused a new problem.**

| ID | Round 2 | Status | Checked at |
|---|---|---|---|
| E2-33 | Choose the cut: the miss line called a working cut wrong | **Fixed (lead call).** Every cut gets ✓. A cut that isn't after 5 adds "That works. Rows of 5 are easy to add, too." under the ✓. The wrap-up says "A cut after 5 works too." (or "after 3" when the student cut after 5). See E3-45 for a small wording polish. | `units/AreaDistributiveProperty.tsx:655`, wrap-up `:772` |
| E1-18 (reopened) | Unit 3 Test: "What is the pink part?" | **Fixed.** "Both cuts make 35. In Cut 2, the green part is 15. What is the area of the pink part?" The Module Test reuses this item. | `units/AreaDistributivePropertyTest.tsx:118` |
| E2-35 | "Count the area of each cut." | **Fixed.** "Look here. Add the two parts for each cut." | `units/AreaDistributiveProperty.tsx:30` |
| E2-36 | Cut across: the message named the wrong side | **Fixed.** Across: "That uses the whole left side. Green has its own side: 3." / "… Pink has its own side: 2." These fire only when the student used the whole left side (gh × gw for green, gh × the whole bottom for pink). A cut down keeps "That uses the other part's side. …", which is true there. | `units/CompositeRectilinearAreas.tsx:590`, `:605` |
| E2-37 | "Yes!" after a correct No | **Fixed.** "Right! …" in U1 Q2, U3 Q4 and U5 Q4. | `units/UnderstandingAreaAsTiling.tsx:146`, `units/AreaDistributiveProperty.tsx:264`, `units/Perimeter.tsx:261` |
| E2-34 | "The stickers covers" | **Fixed.** The story pool stores `aCovers`: "The stickers cover the inside: 3 rows of 8." | `units/Perimeter.tsx:549-552`, `:578`, `:584` |
| E2-38 | "Now try the other cut." after both cuts | **Fixed.** After both: "Yes! 9 + 14 = 23. Both cuts make 23." | `units/CompositeRectilinearAreas.tsx:411` |
| E2-39 | long / wide frame as fragments | **Fixed.** "The top is 6 feet long. The side is 4 feet wide." | `diagrams/scenes2.tsx:66-75` |
| E2-40 | "4 rows of 8. Cut it into two parts." | **Fixed.** "A rectangle is 4 rows of 7. Cut it into two parts." | `units/AreaDistributiveProperty.tsx:754` |
| E2-41 | Look here fragment | **Fixed.** "Look here. Take the green top away from the whole bottom." | `units/CompositeRectilinearAreas.tsx:30` |
| E2-42 | Vocabulary list out of date | **Fixed.** The rug and missing-side quotes are updated, with new rows for "That works." and the place words. The "A side with no number" quote (8 − 5 = 3) matches the Watch (`gw 5, pw 3`). | `_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md:49`, `:61` |
| E2-43 | "the garden" as the first mention | **Fixed.** "A fence goes around a garden. 9 + 3 + 9 + 3 = ☐." | `units/Perimeter.tsx:88` |
| E2-44 | "14 is the sides you know." | **Fixed.** "The sides you know make 14. Take 14 away from 20." (Check and Practice). | `units/Perimeter.tsx:197`, `:694` |
| E1-01 … E1-32 | Round 1 | All still fixed, and none came back. | |

## 1. Verdict

**Ready on English: 0 Blockers, 0 Majors, 0 Minors, 3 Polish.** Every round 2 English item is fixed. The new text is short, at level, and reads correctly aloud: the any-cut ✓ line, the place-word replay, the 5 rows of 5 + 2 rows of 3 Watch, the Stairs captions and labels, and "1 row". What is left is three one-line Polish items that a student would get past without help.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Cover a Shape | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 2 Rows × Squares | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 Split a Rectangle | Strong (0%) | Strong | Strong | Strong | Strong | OK (E3-46: the caption repeats the prompt) |
| Unit 4 Shapes Made of Rectangles | Strong (0%) | Strong | OK (E3-47: "top part" and "green part" on the same screen) | Strong | Strong | Strong |
| Unit 5 Perimeter | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |

## 3. All findings

There are no Blockers, Majors or Minors.

### Polish

**E3-45 · Polish · Unit 3 Choose the cut: "too" in the any-cut line can be read two ways**
- **Where:** Practice → Unit 3 → "Choose the cut" → tap any dashed line that isn't after 5 or after Cn − 5 (for example, cut after 3 or 4 on 4 rows of 8). `units/AreaDistributiveProperty.tsx:655`. It shows under the ✓ on about half of this bucket's problems (the fixer's play-through: 57% of random cuts were not after 5).
- **Text:** "That works. Rows of 5 are easy to add, too." (spoken the same).
- **Why:** "…, too" at the end can mean "your rows are easy, and rows of 5 are also easy". The meaning intended is "also: rows of 5 make it easier next time". A weak reader may hear it as more praise and miss the suggestion. It is still true and short, so this is Polish only.
- **Breaks:** grade-2.md (read-alone text: one idea per sentence); traps §5 (small words that carry meaning).
- **Rewrite:** "That works. Next time, try rows of 5. They are easy to add." (3 sentences, 6 words at most; it gives no number away, and the wrap-up "A cut after 5 works too." still follows.)

**E3-46 · Polish · Unit 3 Choose the cut: the picture caption repeats the prompt word for word**
- **Where:** the picture above the tap step, before the student taps. `diagrams/scenes3.tsx:187` (`plain` frame), shown by `units/AreaDistributiveProperty.tsx:766`. Every Choose the cut problem shows it.
- **Text:** caption "4 rows of 8. Where do you cut?", with the prompt "Where do you cut? Tap a dashed line. Make the adding easy." just below it (`:648`).
- **Why:** the same question is on the screen twice (checklist §3, "a word-for-word repeat is silent"). The student reads it twice before doing anything.
- **Rewrite:** caption "4 rows of 8. It is not cut yet." (or just "4 rows of 8."). The prompt keeps the question.

**E3-47 · Polish · Unit 4 Cut and add: "the top part" here, "the green part" in the next question**
- **Where:** Practice → Unit 4 → "Cut and add" (picture half) → tap "Cut across". The line under the chip: `units/CompositeRectilinearAreas.tsx:673`. The next prompt is "What is the area of the green part?" (`:578-582`).
- **Text:** "Cut across: the top part is 5 − 2 rows." (spoken "… 5 minus 2 rows.")
- **Why:** the same part has two names on one screen. The picture colors it green, so most students will connect them, but an English learner may look for a separate "top part" (english-learners.md, one name per idea). The place words belong to the replay, where green and pink no longer match the student's cut.
- **Rewrite:** "Cut across: the green part is 5 − 2 rows." (Leave the cut-down line "Cut down: each part keeps its own side." as it is.)

## 4. Round 3 new text: checked and clear

| New text | Where | Notes |
|---|---|---|
| "That works. Rows of 5 are easy to add, too." / "Rows of 5 are easy to add." | `units/AreaDistributiveProperty.tsx:655` | It says the cut works and says nothing wrong-sounding. The ✓ matches what the unit teaches. Polish only (E3-45). |
| "Where do you cut? Tap a dashed line. Make the adding easy." / hint "Cut so one part has rows of 5." / Show me "8 is 5 and 3. Cut after 5." / chip "Cut after 3" | `:648-660` | Short, imperative, no unit words. |
| Choose the cut wrap-up "4 × 8 = 12 + 20 = 32 square units. A cut after 5 works too." | `:772` | It always names the other easy cut (5, or Cn − 5 when the student cut after 5). Spoken "4 times 8 equals 12 plus 20 equals 32 square units." |
| Hint picture "Rows of 5 are easy to add." | `diagrams/scenes3.tsx:195` | Only drawn from the cut-after-5 frames, so it always says 5. |
| "The other way: cut down." / "The other way: cut across. Top: 5 − 2 = 3 rows. Bottom: 3 + 4 = 7 in each row." | `diagrams/scenes4.tsx:209-219` | The spoken version is in words ("5 minus 2 is 3 rows"). "1 row" is handled. |
| "The left part: 5 rows of 3. 3, 6, 9, 12, 15." / "How many rows does the right part have? Look at its own side: 2." / "The right part: 2 rows of 4. 4, 8." (and top / bottom) | `diagrams/scenes4.tsx:239-260` | Place words only, with no color names (the fixer's check: 0 replay captions name a color). |
| Watch L 5 rows of 5 + 2 rows of 3: "Green: 5 rows of 5. 5, 10, 15, 20, 25." → "How many rows does pink have? Look at its own side: 2." → "Pink: 2 rows of 3. 3, 6." → "Add the parts: 25 + 6 = 31 square units." | `units/CompositeRectilinearAreas.tsx:43`, `diagrams/scenes4.tsx` | All sentences are 9 words or fewer. |
| Corner Watch: "Now it is a big rectangle: 5 rows of 8. That is 40." / "The corner is not part of the shape. 3 rows of 3 = 9. Take it away." / "40 − 9 = 31 square units." / "The same as cutting it into parts: 25 + 6 = 31." | `diagrams/scenes4.tsx:285-310` | The numbers match Cut the L (31 both ways). |
| Stairs: "This shape looks like stairs. Cut it into 3 rectangles." / "Each step is its own rectangle." / "4 rows of 2 = 8." / labels "6 rows" + "of 3" | `diagrams/scenes4.tsx:350-410` | "step" means a stair step only; the Practice prompts say "the green part / the pink part / the part on the right". `rowsN` gives "1 row" (stairsDraw never draws 1 anyway). |
| "Cut down: each part keeps its own side." | `units/CompositeRectilinearAreas.tsx:673` | Clear. The across version is E3-47. |
| "Yes! 9 + 14 = 23. Both cuts make 23." | `:411` | |

## 5. What's working well

- **All 14 round 2 items are fixed**, and the fixes add no new problems. The any-cut ✓ ends the clash between "The cut does not change it." and a wrong mark.
- **Length is at 0% over the limit for the third round in a row.** The median task sentence is 6 words, which is under even the 2nd-grade limit.
- **The voice is clean:** every new symbol is said as a word, there is no stray "?" and no "1 rows".
- **The names stay steady:** the student's own cut is "green / pink" over tinted parts, the replay is "left / right / top / bottom", and stairs use "the part on the right" for teal. Only E3-47 mixes them.
- **Generated grammar holds** at the edges: "1 row", "The stickers cover", "Right!" after a correct No, and "a garden" as the first mention.

## 6. Out of my lane (for the curriculum checker)

- **Unit 4 Check Q4, corner step:** the 1st-miss nudge "2 rows of 2: 2, 4." (`units/CompositeRectilinearAreas.tsx`, Check Q4 corner step) ends on the answer, 4. This is not new, but it may go against "hints point, don't give the answer" for a Check.
- **Cut and add replay:** the replay colors its left (or top) part green, while the student's own green was the other part. The captions now name parts by place, so the English is fine; whether the color swap confuses is a picture question.
- **Module Test Q25 (sameFence):** "The same" is offered and is never right (from the fixer's notes). For the curriculum checker to judge.

## 7. Guideline gaps (proposed; not edited)

- `checklist.md` §3, "Captions and work lines" (from MG6 Area & Perimeter U3, round 3, 2026-12-05; all grades): "A picture caption that sits above a tap step doesn't repeat the step's question; it names what the picture shows ('4 rows of 8. It is not cut yet.')." (E3-46)
- `english-learners.md`, one name per idea (from MG6 Area & Perimeter U4, round 3; all grades): "A step's explain line uses the same part name as the next prompt (green part), even when a place word (top part) is also true." (E3-47)
- The round 2 proposals (stored verb for a story's hint lines, "Right!" after a correct No, "That works too. But …" for a strategy that still works) are still waiting for Mr. Lee. Round 3 shows all three working in this lab.

## 8. What I could not check

- Real iPad / iOS voice. I checked `speakableText()` output, not the device voice.
- I didn't re-run a brute force on the generators. I checked singular and plural by reading `cleanL`, `corner`, `stairsDraw` and `ownSideL` at their smallest values, and I rely on the fixer's runs (2,000 draws per bucket, 1,000 Test sittings).
- I took no screenshots. Whether the stills' captions are spoken (which matters for E3-46) I judged from the code, not on a device.
- Real students.
