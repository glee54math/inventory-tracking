# MG3 Measurement, Time and Data — curriculum review, animation round 1

- **Lab:** MG3 Measurement, Time and Data (`MG3/MG3_MeasurementTimeAndDataLab.tsx` + `MeasurementTimeAndDataLab/`)
- **Round:** 1 (full review of the Step 8 build: Explore moving pictures in pairs + one-at-a-time Check for Understanding). Date 2026-12-02.
- **Grade band assessed:** K–1 band (1st-grade first-timers + behind 2nd graders, iPad, audio-first, early-learner shell).
- **Inputs:** build report `anim-round-0-build.md`; investigation `AllLabs_ExploreAnimations/investigation-MG3-MG4-2026-12-02.md`; plan `_planning/Grade-1/MeasurementTimeAndDataLab/plan.md`; `.claude/agents/math-lab-builder.md` (whole file); standards 1.MD.1–4 from `_planning/CCSS_K8_STANDARDS_REFERENCE.md` (condensed text; wording checked against the official 1.MD.4 "how many more or less").
- **Assumed / scope:** Practice and Test text was not touched in this build. I judged Explore + CFU in full and list what Practice, Test and the shell still owe (marked "owed"). No mockup was approved. I did not run the app in a browser (see section 8); findings come from the code, with numbers worked out from it.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims` → exit 0.
- **MK3 unchanged: confirmed.** `shared/anim/LengthBars.tsx` and `SortedBins.tsx` are the old MK3 files with only import paths changed. `RodsPlayer` / `SortPlayer` / `useTween` / `beat` in `shared/anim/MeasurePlayers.tsx` are the old MK3 code, word for word, except the CSS class name `mk3-mv` → `sm-mv` (nothing else used `mk3-mv`). MK3's `diagrams/LengthBars.tsx`, `SortedBins.tsx` and `MovingPictures.tsx` re-export them, so every MK3 import works as before.

---

## 1. Verdict

**Ready after fixes.** The moving pictures are the right ideas, and the clock unit is strong. But in Units 1, 2 and 4 the Check can be passed while still holding the misconception, or it teaches a method the student never saw. The biggest problems: Unit 1's Explore says "The ribbon is longest" and "The crayon is shortest", which are the answers to three Check questions. Unit 1's second-chance question (the "twin") is not a trap, so a student who picks the one that sticks out still passes. Unit 2 tells students to "count the marks", which gives one less than the right answer.

## 2. Top 5 changes

1. **Unit 1: Explore must not use the Check's things** (C1-01). Explore's crayon, pencil, ribbon and marker are Check choices, and the captions "The ribbon is longest." / "The crayon is shortest." give away Q2's twin, Q4 and Q4's twin.
2. **Unit 1 Q2 twin must still be the "sticks out" trap** (C1-02). Today the longer ribbon also sticks out, so the misconception passes.
3. **Unit 2: drop "count the marks"** (C1-07). There is one fewer mark than tiles (8 marks on a 9-tile ribbon). Use the Explore fix instead ("Slide them together. Count again." / "Pull them apart. Count again.").
4. **Unit 4 "in all": count on across the rows in the picture** (C1-14). Explore jumps straight to "14 in all" with each row numbered from 1. The Check's show-it says "Count on: 7, 8, 9" while the picture's labels say 1, 2, 3.
5. **Unit 1 typed questions (Q3, Q5) type a bar's name, not a number found by math** (C1-03; needs Mr. Lee's decision). In Q5 the answer is bar 3, so "the biggest number" also gives the right answer.

Not in the top 5 but owed before students: "Try one like it" in the shell (C1-18), and Practice/Test words "hour hand / minute hand" that Explore never teaches (C1-10).

## 3. Scorecard (Explore + CFU; Practice/Test only where noted)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Comparing and Ordering Length | OK | OK | **Weak**: Explore's things and captions answer three Check questions (C1-01) | OK | OK | OK | **Weak**: the twin isn't a trap (C1-02); typed questions are named bars (C1-03); Practice has no typed step (C1-19) | Unverified |
| 2 Measuring with Units | Strong | OK | **Weak**: the "count the marks" method isn't in Explore (C1-07) | OK | OK (tiles pop in, C1-09) | **Weak**: "count the marks" gives the length minus 1 (C1-07) | OK | Unverified |
| 3 Telling and Writing Time | OK (writing the time is never typed in the Check, C1-11) | OK | OK; **Weak** in Practice/Test: "hour hand" words never taught (C1-10) | Strong | Strong | Strong | OK (C1-12) | Unverified |
| 4 Organizing Data | OK ("how many fewer" is not shown, C1-16) | OK | **Weak**: "in all" is not counted in Explore (C1-14) | OK | **Weak**: the in-all labels don't match the voice; the sort pile is clipped (C1-14, C1-15) | Strong | OK | Unverified |

---

## 4. All findings

### Unit 1: Comparing and Ordering Length (1.MD.1)

**C1-01 · Major · Layer 3 (arc) / Layer 2.** Explore's things and captions give away Check answers.
- *Who it hurts:* the guesser and the first-timer. They hear the left picture say "The ribbon is longest." and "The crayon is shortest." in a loop, then get asked "crayon or ribbon, which is longer?"
- *Evidence:* Explore left picture `TRAP` = crayon / pencil / ribbon (`units/ComparingOrderingLength.tsx:206`), captions "The {shortest} is shortest." / "The {longest} is longest." (`diagrams/MovingPictures.tsx:118-122`). Check: Q2 twin crayon vs ribbon → ribbon (`:56`, `:104-111`); Q4 ribbon vs key → ribbon (`:139-145`); Q4 twin pencil vs crayon, "Which is shorter?" → crayon (`:150-165`). Also Q2 asks marker (longer) vs feather, while Explore's right picture says "The string is longer than the marker." (`:229`). That tells a student the marker is the short one, the opposite of Q2's answer. The comment at `:38-39` ("Things … are not Explore's") is not true for the twins or Q4. The Look here for Q2's twin plays the left picture from step 1, through "The ribbon is longest."
- *Fix:* Give Explore things the Check never uses, e.g. left: 🥄 spoon (4, starts late), 🖌️ paintbrush (7), 🧣 scarf (10); right: a 🏏 bat and a 🔦 flashlight with the string. Keep the Check's things. Then re-check every Check choice name against both pictures' captions.

**C1-02 · Major · Layer 7 (mastery) / Layer 3.** Q2's twin is not a trap, so a student with the misconception passes.
- *Who it hurts:* the guesser who picks "the one that sticks out". On Q2 they tap feather (wrong; it sticks out). The twin then shows crayon 5 (starts at 0, ends at 5) and ribbon 9 (starts at 2, ends at 11). The ribbon is longer and also sticks out, so the same wrong idea gives the right answer.
- *Evidence:* `Q2T = [crayon 5 start 0, ribbon 9 start 2]` (`ComparingOrderingLength.tsx:56`).
- *Fix:* Make the twin's shorter thing stick out: crayon 5 starting at 6 (ends at 11), ribbon 9 starting at 0 (ends at 9). Keep the answer (ribbon) on the 2nd button, so tapping the other button still can't pass (MK3 C2-38). Rename the things too if C1-01 renames Explore's.

**C1-03 · Major · Layer 7 / Layer 2 · Needs Mr. Lee's decision (his Choice 4).** The typed questions type a bar's name, not a number found by doing math.
- *Who it hurts:* the guesser and the behind 2nd grader. Q3 and Q5 call the bars "1", "2" and "3" and ask "Which number is the shortest/longest?" Typing a label on the number pad is a 3-way pick, so the "40% typed" rule is met only on paper. In Q5 the answer is 3, so a child who hears "Which number is the longest?" and types the biggest number is right without lining anything up. Numbers used as names also clash with Unit 2, where a number is a length.
- *Evidence:* `Q3`, `Q5` (`ComparingOrderingLength.tsx:57-58`), prompts at `:119`, `:173`; builder report section 5 item 4 says the labels were added to reach 40% typed.
- *Options:* (a) **Recommended:** make the two typed items real counting on the rods students already know from MK3 Unit 2 (shared `LengthBars` block rods, now in `shared/anim`). Starts are uneven: "Line them up. How many blocks longer is the ___?" The ends-only glance gives a different number from lining up, so the trap is checked with a typed number (as in MK3's CFU). (b) Keep the bar pictures and make Unit 1 an approved exception to the 40% rule (ordering has no number answer). Keep the object names on the bars and use picks. (c) At minimum, if the numbers stay, the longest bar in Q5 must not be "3" and the shortest in Q3 must not be "1".

**C1-04 · Major · Layer 1 (standards) / Layer 3.** Q4, "compare with a string", can be answered by looking; the plan asks for reasoning.
- *Who it hurts:* every persona. The ribbon (10) and the key (3) are drawn on the same scale, both starting at the left line, one picture above the other, so a student compares them by eye and never uses the string. The plan (Unit 1 CFU) asks for "one transitive-reasoning question" where the two things can't be eyeballed. Practice has that bucket (`indirectCounterToGlance`) but the Check doesn't.
- *Evidence:* `viaString` (`ComparingOrderingLength.tsx:63-68`), Q4 lengths `:139`.
- *Fix:* Make the two things close and impossible to line up by eye: ribbon 9, string 8, key 7. Draw the string-and-key picture shifted right by 2 so the key ends where the ribbon ends. By eye they look the same; the string shows the ribbon is longer. Do the same in the twin (pencil 8, string 7, crayon 6). In Explore's right picture the marker already ends where the carrot ends (`:229`, marker starts at 5). Add one caption there, "The ends line up. Use the string.", so the trick is shown before it is checked.

**C1-05 · Minor · Layer 4.** Q3 says "Line them up in your head". On the first wrong try the picture doesn't change.
- *Who it hurts:* the first-timer. Sliding bars in your head is the hard part of this unit.
- *Evidence:* `picture={(m) => (m === "show" || m === "done" ? … align … : stage(Q3))}` (`:122`). The "wrong" picture is the same as the question.
- *Fix:* On "wrong", draw faint copies of the bars slid to the start line (or ring each bar's start). Change the prompt to "Line them up. Which is shortest?" (the picture does the lining up after a miss).

**C1-06 · Polish · Layer 3.** In "Now you try", all three bars always start at the line. The student never lines up starts themselves, though that is the unit's main idea. Fix: add a "Mix up the starts" button and let a drag slide a bar to the line (the sandbox checks before it praises).

### Unit 2: Measuring Length with Units (1.MD.2)

**C1-07 · Major · Layer 6 (accuracy) / Layer 3.** "Count the marks on the ribbon" gives one less than the length, and Explore never shows marks.
- *Who it hurts:* the first-timer and the behind 2nd grader, who follow the words. The ribbon has len − 1 marks (`TileRow` ticks: `Array.from({ length: len - 1 })`, `diagrams/MovingPictures.tsx:197`). Q2's follow-up has 8 marks (answer 9) and Q3 has 10 marks (answer 11). The builder saw this coming: `why` for 8 and 10 is "Count to the end of the ribbon." So the prompt teaches the classic ruler mistake (counting marks, not spaces) and then marks it wrong. Explore's moving pictures never draw marks (`TilesPlayer` passes no `ticks`). Their fix is "slide them together / pull them apart, count again".
- *Evidence:* `MeasuringWithUnits.tsx:71-76` (Q2 follow-up), `:100-105` (Q3).
- *Fix:* Remove the ticks and the word "marks". Q2's follow-up (its picture already shows the 9 tiles touching) becomes "Slide them together. How many tiles long?" → 9. Q3 becomes a pick then a typed follow-up, like Q2 and like Explore's "On top" tab: "These tiles go on top of each other. Is 13 the right length?" → No. Then on the right: "Pull them apart. Count again. How long is the ribbon?" with a picture of the 11 tiles side by side (the 2 extras lifted away) → 11. Typed share stays 2 of 4 plus 2 typed follow-ups.

**C1-08 · Minor · Layer 4.** After Q2's twin, the original's follow-up shows up.
- *Who it hurts:* a student who misses Q2 once. They answer the twin ("3 tiles. Is 3 right?" → Yes). Then "Count the marks on the ribbon" appears with a different 9-tile ribbon.
- *Evidence:* `KCheck.tsx:227` `const steps = (onTwin && twin?.then) || then;`. The twin at `MeasuringWithUnits.tsx:81-93` has no `then`.
- *Fix:* Give the twin `then: []`, or its own short step, e.g. "How many tiles long?" → 3 is too easy, so prefer `[]`.

**C1-09 · Minor · Layer 5.** Small problems in `TilesPlayer`:
- The overlap tab's last caption says "No overlaps." (`MovingPictures.tsx:257`), but the student word is "on top" ("None on top.").
- In the gaps tab, "More tiles fit." makes the extra tiles appear with no motion (`TileRow` mounts them in place).
- In the overlap tab, the 3 extra tiles first jump to places past the right edge of the picture (`x = k·32` for k = 6..8, wider than the 216-wide picture) and then lift. They are cut off while they move.
- *Fix:* Change the caption to "None on top."; drop the new tiles in from above (start at `translate(x, -30)` with opacity 0, like `hideFrom` in reverse). Lift the extras from where they sat in the pile (keep their overlap x) instead of from clean positions.

### Unit 3: Telling and Writing Time (1.MD.3)

**C1-10 · Major (owed: Practice/Test) · Layer 2 / Layer 3.** Practice and Test use "hour hand / minute hand / thick hour hand", which Explore and the Check never teach.
- *Who it hurts:* the non-reader. Explore and the Check only say "short hand" (blue) and "long hand" (orange). Practice then says "Drag the hour hand…" and "The minute hand on 6…". Its clocks are drawn in one color (`tone` a/c), so the color link is lost too.
- *Evidence:* `TellingTime.tsx:51`, `:321`, `:334-345`, `:381-395`; `TellingTimeTest.tsx:41`, `:62`, `:82-84`, `:104-106`; Practice `Clock` without `colored` (`:355`).
- *Fix:* In Practice, Test and `SetClockHandsStep` text, use "short hand / long hand" (Tests stay uncolored). Pass `colored` to Practice clocks (not Test). Also: "Which hand do you move to show the hour — the short hand or the long hand?" becomes "Which hand tells the hour?" This rides with the Practice/Test English rewrite.

**C1-11 · Minor · Layer 1 / Layer 3 (his Choice 3).** The Check never asks the student to write a time, and Q5 asks about "minutes", which isn't taught.
- *Who it hurts:* the behind 2nd grader. 1.MD.3 is "tell and **write** time". Q5's "How many minutes is that?" → 30 relies on the orange "30" in the digital time. Nothing in Explore says that 30 is the minutes.
- *Evidence:* `TellingTime.tsx:204-216`; `HourSweepPlayer` caption step 4 "Half past 5. The long hand is on 6." (`shared/anim/ClockPlayer.tsx:162-165`).
- *Fix:* Keep Q5 typed, but make it writing the time: picture = the 11:30 clock and under it "11 : ?" with 11 in blue. Prompt: "Write the time." → 30. Why for 0: "The long hand is on 6. That is half past." In Explore, add the line "We write 5:30." after "Half past 5." (and "We write 6:00." at the end), so Look here shows how to write it.

**C1-12 · Minor · Layer 7.** On Q4's twin, tapping the other button passes.
- *Evidence:* Q4's options are [9:00, 9:30], answer on button 2; the twin's options are [2:30, 2:00], answer also on button 2 (`TellingTime.tsx:184`, `:194`). A guesser taps button 1 (wrong), then button 2 on the twin (right). Q1 does this correctly: its twin's answer is on the other button.
- *Fix:* Twin options order `[two, twothirty]`, so the twin's answer is on button 1.

**C1-13 · Polish · Layer 2.** Q1 "Which hand tells the hour?" is a naming question answered with word buttons. It's acceptable (the plan wants which-hand-is-which checked), but a K–1 picture version is better: tap the hand on the clock, or two buttons that are pictures of a short blue hand and a long orange hand. The follow-ups "7:00 or 7:30?" and "4:30 or 5:30?" have no twin, so they are 50% guesses. They're fine because the typed step before them already checked the idea.

### Unit 4: Organizing and Interpreting Data (1.MD.4)

**C1-14 · Major · Layer 5 (models) / Layer 3.** "In all" is never counted in Explore, and the Check's show-it numbers don't match its voice.
- *Who it hurts:* the behind 2nd grader who counts all from 1. Explore's "in all" is one step: every row gets numbered 1..n at once, and the caption says "Count them all: 14 in all." (`MovingPictures.tsx:400-404`, `numbered={… rows.map((r) => r.count)}` at `:410`). No counting happens. The Check Q3 nudge says "Start at 6. Count on." and the show-it says "6 apples. Count on: 7, 8, 9. Then 10, 11.", but the picture labels the bananas 1, 2, 3 and the grapes 1, 2 (`OrganizingData.tsx:88-91`). This breaks "Explore counts like the Check", "the picture acts out the caption's words" and "before → action → after".
- *Fix:* Add a "count on" option to `PictureGraph` (e.g. `numberFrom: number[]`, the first label in each row) so the labels carry on across rows. In `MorePlayer`, make "in all" a count: "7 cats." then label the dogs 8, 9 and the birds 10–14, one per beat, saying only the new number, then "14 in all." Point `lookFrom` for the "all" spot at the "7 cats." step. Q3's show-it labels the bananas 7, 8, 9 and the grapes 10, 11.

**C1-15 · Minor · Layer 5.** In "Watch me sort", the pile is cut off and the things don't move.
- *Evidence:* the pile draws 14 things at `x = 16 + 32k` (up to 432) inside a picture `iconX(7) + 16 = 330` wide (`MovingPictures.tsx:295-302`, `:325-329`). Things 10–13 are cut off when the picture starts, so a student who counts the pile counts 10, not 14. Each beat a thing disappears from the pile and appears in its row, and the whole pile jumps one place to the left.
- *Fix:* Draw the pile in two rows of 7 (or at 24 px), keep each thing in its pile spot (leave a hole), and slide it into its row with a transform (`mg3-mv` class, as the length bars do). The investigation suggested reusing the shared `SortPlayer` arrive-and-count, which is another way.

**C1-16 · Minor · Layer 1 / Layer 3.** "How many fewer (less)" isn't shown in Explore or the Check, but the Test asks it.
- *Evidence:* 1.MD.4: "how many more or less are in one category than in another". Explore says only "5 more cats than dogs" (`MovingPictures.tsx:396-399`). The Test asks "How many FEWER …" (`OrganizingDataTest.tsx:83-85`). Practice asks it as step 2 with the hint "the same difference, asked from the other side". That is taught, but only after a miss.
- *Fix:* Add one caption to `MorePlayer` after "5 more cats than dogs.": "5 fewer dogs than cats." (same ringed extras). Add a follow-up on the right of Check Q2: "How many fewer grapes than apples?" → 4 (same extras, finish the problem).

**C1-17 · Polish · Layer 3.** "Now you try" opens on shapes 4 / 3 / 2. Its 3 and 4 are the answers to Check Q1 (3 bananas) and Q2 (4 more), and its last row is the fewest (like Q4). These are different things, so it's low risk, but defaults like 5 / 1 / 6 avoid it (`OrganizingData.tsx:161`).

### Shell and lab-wide (owed; not part of this build's scope but required)

**C1-18 · Major (owed) · Layer 4.** No "Try one like it". `UnitView` passes no `onRetrySame` / `onHelped` to `StepProblem`, has no `owesRetry` lock or `drawRef`, and "New problem" and the type switch are always open (`MG3_MeasurementTimeAndDataLab.tsx:268-288`). A helped solve can be followed by "Next problem" with no retry. *Fix:* copy MK1's `UnitView` retry code (as the builder rule "Try one like it (every lab)" says; MG3 is one of the listed labs that still owe it).

**C1-19 · Major (owed) · Layer 7.** Unit 1 Practice has no typed step. All four buckets are `choice` steps (`ComparingOrderingLength.tsx:309-420`), so a clean solve can be guessed: 2–3 picks of 3 choices, about 1 in 9 to 1 in 27 per problem. *Fix:* goes with C1-03. If rods are approved, add "How many blocks longer?" typed steps. If not, this needs the same decision (Unit 1 as a pick-only exception).

**C1-20 · Minor (owed) · Layer 2.** Practice and Test text is still the old long English (capital-letter stress words like SHORTEST / IN ALL / FEWER, dashes, "unit tiles", "overlap", "classmate", "category", "necessarily", 20+ word hints, multi-sentence "why" choices in Unit 1). Practice pictures and words are not colored. The home "Your path" line (`MG3_MeasurementTimeAndDataLab.tsx:114`) and "Practicing one type…" (`:280`) are older-grade copy (use MG2's K–1 line). The English checker owns the wording; the learning problem is that a non-reader can't follow any Practice hint by ear.

**C1-21 · Polish · Layer 1.** `_planning/Grade-1/MeasurementTimeAndDataLab/vocabulary.md` isn't in the required format (no `## Unit N` sections, no "Words this lab avoids on purpose" or "Findings"). It doesn't flag the words Practice/Test use before they're taught: *hour hand, minute hand, overlap, fewer (how many fewer), category, unit tiles*. It also lists "marks", which should go (C1-07).

### Learning-arc table (concept → Explore → CFU → Look here → Practice bucket → Test)

| Unit | Concept | Explore | CFU | Look here | Practice bucket | Test |
|---|---|---|---|---|---|---|
| 1 | order 3, lined up | left: "Shortest. Middle. Longest." | Q1 | order (left, step 2) | alignedOrder3 | yes |
| 1 | starts not lined up | left: line up | Q2 (twin not a trap, C1-02), Q3, Q5 | lineup / order | misalignedOrder3 | yes |
| 1 | compare with a third thing | right: string | Q4 (can be eyeballed, C1-04) | string | indirectTransitive, indirectCounterToGlance | yes |
| 2 | end to end, count | left | Q1, Q4 | count | cleanBasic, cleanWide | yes |
| 2 | gaps | right | Q2 (+ "marks" step, C1-07) | gaps | gapped | yes |
| 2 | on top | 3rd tab | Q3 ("marks", C1-07) | overlap | overlap | yes |
| 3 | which hand | left steps 1–2 | Q1 | hands | match (choice step) | via reading |
| 3 | o'clock | left | Q2, Q4 twin | hands / half | exactHour, matchHour | yes |
| 3 | half past, still the hour | right + left steps 4–5 | Q3, Q4 | trap / half | exactHalfHour, matchHalfHour | yes |
| 3 | write the time | digital under the clocks | **not typed** (Q5 asks "minutes", C1-11) | half | read clock (typed hour : minutes) | picks only |
| 4 | sort, count a row | left | Q1, Q4 | rows | sortRaw, read2Cat | yes |
| 4 | how many more | right | Q2 | more | read3CatHowManyMore | yes |
| 4 | how many fewer | **none** (C1-16) | **none** | — | step 2 of HowManyMore | yes (Q6) |
| 4 | in all | right last step (no count, C1-14) | Q3 | all | read3CatTotal | yes |

---

## 5. Persona walkthrough highlights

- **The guesser, Unit 1 Q2.** Taps feather (it sticks out). The reason plays, and the twin shows crayon and ribbon with the ribbon sticking out. Taps the one that sticks out again → "Yes! The ribbon is longer." The Check passes, and so does the misconception (C1-02). Even if they look up, the Explore picture is saying "The ribbon is longest." (C1-01).
- **The first-timer who can't read, Unit 2 Q3.** Hears "Count the marks. How long is the ribbon?" and counts the 10 thin lines → "Count to the end of the ribbon." Counts again, gets 10 → Look here opens the "On top" tab, which has no marks. The third try shows the answer. The student leaves having been told to count marks, the same mistake they will make with a ruler in 2.MD.1 (C1-07).
- **The behind 2nd grader, Unit 4 Q3.** Counts all 11 from 1 and types 10 (skipped one) → "Count every row. Start at 6. Count on." They have never seen counting on in this picture: Explore numbered each row from 1 and then said "14 in all" (C1-14). The show-it says "7, 8, 9" while the bananas are labeled 1, 2, 3.
- **Unit 3 works for all three.** The first-timer hears "The short hand is near 9. It has not got to 9. It is still 8." with the band between 8 and 9. In Check Q3 they type 5, hear "The short hand is near 5. It has not got to 5.", and on the next miss Look here plays that same trap example. This is the help ladder working as designed.

## 6. What's working well

- **The clock.** One angle function (`clockAngles`) for every clock, moving or graded. The long hand sweeps while the short hand creeps halfway. Short hand blue / long hand orange in the picture, the digital time and the words. The half-hour trap gets its own example with a band "between 8 and 9". Check Q3 targets exactly that trap, with a reason for typing 5.
- **Unit 1's left picture** acts out the trap in order: "sticks out. Is it longest?" → line up → shortest / longest → rows slide into order.
- **Unit 2's pair** (no gaps vs gaps) plus a separate "On top" tab is the right split. Counting again after the fix shows that the ribbon didn't change, only the count.
- **No gap after 5 in a length model** (the builder's call). A gap in a tile row would contradict "no gaps", so this is correct even though the investigation asked for one (see rule gaps).
- **Unit 4 picture graph:** rows line up column by column with a gap after 5, so the "extras" really stick out. The Check uses a different set (fruit) from Explore (pets).
- **Shell:** `EarlyLearnerProvider`, `lab-early`, `ExploreArea` with a per-student "Watch first" key, the `cfuJustPassed` latch, and the CFU gate for every student (`introSatisfied`) are all in place.
- **Moving the shared parts out of MK3** was done cleanly (MK3 unchanged; see header).

## 7. Choices for Mr. Lee: recommendations

| # | Builder's choice | Recommendation |
|---|---|---|
| 1 | No mockup; pictures, wording and numbers are the builder's picks | **Look before round 2.** Five things to watch on the iPad: Unit 3 left (does the sweep read as "one hour"?), Unit 1 left (do the rows slide clearly?), Unit 2 right (new tiles pop in, C1-09), Unit 4 left (pile cut off, C1-15), and Unit 4 right's last step (C1-14). Fix the Majors first so he isn't judging known-broken pictures. |
| 2 | Unit 3 numbers (5 → 6, half past 8; CFU 3, 10, 7, 4:30, 9:30/2:00, 11:30) and "short hand / long hand" | **Agree** with the numbers (no overlap with Explore; 12:00 is only the sandbox default) and with "short / long hand" for K–1. **Condition:** Practice, Test and the drag widget must switch too (C1-10). Otherwise the student meets "hour hand" for the first time in Practice. If he wants "hour hand" taught, say it once in Explore: "The short hand is the hour hand." |
| 3 | Unit 3 CFU 5: "How many minutes?" (30) | **Change the question, keep it typed:** "Write the time." under the 11:30 clock with "11 : ?" → 30. That checks the "write" half of 1.MD.3. Add "We write 5:30." to the Explore sweep so Look here shows it (C1-11). Don't drop it: it is the only typed check of the digital form. |
| 4 | Unit 1: own bar picture (not shared rods); CFU 3 and 5 type "which number" | **Agree** with the bar picture for Explore and ordering (named things with one continuous length suit 1.MD.1). **Disagree** with typing bar names (C1-03). Recommend option (a): two typed "line up, how many blocks longer?" items on MK3's block rods (already shared, already known from MK3). Or accept Unit 1 as a pick-only exception to the 40% rule; that also settles Practice (C1-19). |
| 5 | Unit 2: "on top" instead of "overlap"; CFU counts "the marks on the ribbon"; overlap as a 3rd tab | **Agree** with "on top" (fix the one "No overlaps." caption) and with the 3rd tab. **Disagree** with "marks": counting marks gives one less than the length and isn't taught (C1-07). Use Explore's own fix (slide together / pull apart, count again). |
| 6 | Unit 4: pets 7/2/5; CFU fruit 6/3/2; "how many more" and "in all" share one picture | **Agree** with the numbers and with sharing one picture, **but** "in all" must be an actual count-on in that picture (C1-14). Add "fewer" there too (C1-16). |
| 7 | Twin answers on the other button | **Agree** (it matches MK3's approved C2-38: tapping the other button after a miss can't pass). Apply it to every twin (Unit 3 Q4 isn't, C1-12). Add one condition: **the twin must still be the trap** (Unit 1 Q2's isn't, C1-02). Note that the builder rule text says the twin keeps "the same answer type… so repeating the rejected tap doesn't pass", which is the opposite tap rule; see rule gap 1. |

## 8. Rule gaps (proposed sentences for `math-lab-builder.md`; don't edit, for the merge)

1. **Twin rule, two parts** (source: MG3 Unit 1 Q2 / Unit 3 Q4; scope K–5): "A twin keeps the question's trap: the wrong idea that picks the rejected button must also pick a wrong button on the twin. Put the twin's answer on the other button from the question's answer (MK3 C2-38), in every twin of the lab." This also fixes the current text at the `PickTwin` bullet ("same answer type … so repeating the rejected tap doesn't pass"), which conflicts with MK3's C2-38. Ask Mr. Lee which tap rule he wants written down.
2. **Names count, not just numbers** (source: MG3 Unit 1; scope all labs): "A Check's choice names (things, people, colors) must not appear in an Explore caption that states a comparison or answer ("The ribbon is longest."). Check names as well as numbers against both sides of a pair."
3. **Typed means produced** (source: MG3 Unit 1 Q3/Q5; scope K–5): "A typed CFU answer is a quantity the student finds (a count, a length, a time), never a label or a position name typed on the number pad. If a unit's idea has no number answer, ask Mr. Lee for a pick-only exception instead of numbering the choices."
4. **Count units, not marks** (source: MG3 Unit 2; scope K–3 measurement): "When a length is counted, count the units (tiles, spaces), never the tick marks: a ribbon N units long has N − 1 inner marks."
5. **Chunk by 5: length exception** (source: MG3 Unit 2 builder choice; scope all labs): "A length model (tiles, rods, bars) stays one unbroken row: no gap after 5, because a gap is the error being taught. Number the tiles instead."
6. **Count-on labels match the voice** (source: MG3 Unit 4 Q3; scope K–2): "When a show-it or Explore caption counts on across groups, the numbers drawn on the picture continue too (7, 8, 9 on the second group), never restarting at 1."

## 9. What I could not check

- **Nothing was run in a browser.** Not checked: the iPad portrait layout of each pair (the bar picture shrinks from 392 px to about 300 px, so names drop to about 11 px), the number-pad position, whether the Check's show-it bars slide (code suggests they do: the same `BarsStage` reconciles), how smooth the clock sweep is, and whether the voice takes turns between the pair sides. The pile clipping (C1-15) and the overlap tiles past the edge (C1-09) are worked out from the picture sizes in code, not seen.
- Real speech on an iPad, and how long captions take compared with each step's wait.
- Practice "Show me" pictures on every step (Practice wasn't rebuilt; review it when the Practice/Test rewrite happens).
- No 10,000-trial generator script this round: Explore and the Check are fixed numbers (checked by hand above), and the Practice generators are unchanged from before this build.
