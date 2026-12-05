# MG6 Area & Perimeter Lab: Round 1 Curriculum + Design Check

- **Lab:** MG6 Area & Perimeter (3.MD.5, 3.MD.6, 3.MD.7a–d, 3.MD.8)
- **Round:** 1 (follows round-0-build.md, look-2026-12-05.md, decisions-2026-12-05.md)
- **Date:** 2026-12-05
- **Grade band:** 2nd–3rd (iPad, read-aloud on, no EarlyLearnerProvider)
- **Checker:** math-lab-curriculum-design-checker (read-only on lab code)
- **Assumptions:**
  - The lead's calls count as approved and are not flagged:
    - rows first, then "We write 3 × 7"
    - no ÷
    - perimeter only in Unit 5 and the Module Test
    - read-aloud without EarlyLearnerProvider
    - a thicker line after every 5th square
    - no perimeter formula
  - The look's bug list was re-checked. These are fixed:
    - the U2 missing-side "?"
    - randomNotch
    - the U4 Explore default
    - the fixed-answer buttons
    - the U5 Test Q7 Practice
    - Key Ideas hidden on Tests
  - Percentages come from brute-forcing each generator 100,000 times (scratch script, not kept in the repo).

## Verdict

**Ready after fixes. 0 Blockers, 19 Majors, 15 Minors, 3 Polish, 4 Rule ideas.**

The math is right everywhere I checked. The rows-first model is strong and consistent: run lists, the thick 5-line and "We write R × C" come after the rows. The help ladder works end to end (1st miss gives a hint and a ring on the picture, the 2nd miss gives Look here, then Show me).

The Majors fall into four groups:
- **Answer leaks.** Look-here lines, Watch captions and earlier prompts say the answer or the word to pick.
- **Trap numbers equal the answer.** In U3 and U4 a nearby number on the picture equals the answer in 15–36% of draws.
- **Practice does not cover the Tests.** No-picture story and unit Test kinds have no no-picture Practice.
- **Missing standard verbs.** The student never chooses where to split (3.MD.7c) or where to cut an L (3.MD.7d) in Practice.

## Top 5 changes

1. **Clean the five Look-here lines and the two Watch captions so none says the answer or the word to pick** (C1-01, C1-06, C1-11, C1-16, C1-21). For example, U1 LOOK.same should not say "stays the same", and U3 LOOK.other should not say "makes the same area".
2. **Stop unit words from being given away.**
   - Remove "square {unit}" from the step-1 prompts in the U2 story and U5 area-or-perimeter buckets.
   - Hold the U2 Q4 and U5 Q1 praise and show-it until the unit pick is answered (C1-07, C1-08, C1-22).
3. **Reject draws where a trap number equals the answer.** This covers U3 Check Q2, U3 rowsTall, U4 noNumber and U4 ownSide (C1-12, C1-13, C1-17).
4. **Add a no-picture Practice draw (words only) to the U2 story and U5 area-or-perimeter buckets**, so the no-picture Test kinds are practiced first (C1-09, C1-23).
5. **Make the student decompose.**
   - U3: a typed "9 is 5 and ☐" step (C1-14).
   - U4: let the student pick where to cut the L, with the L in both directions (C1-18).
   - U4 corner: stop naming "take it away" in the story (C1-16).

## Scorecard (unit × 8 layers)

✓ = good, ~ = Minor issues, ✗ = Major issue

| Unit | Standards / verbs | Explore model | CFU | Practice buckets | Help ladder | Tests vs Practice | Pictures / color | Language load |
|---|---|---|---|---|---|---|---|---|
| U1 Cover with squares (3.MD.5–6) | ✓ | ✓ | ✗ (C1-01) | ~ (C1-02) | ✗ (C1-03, C1-04) | ✓ | ✓ | ✓ |
| U2 Rows × in a row (3.MD.7a–b) | ✓ | ~ (C1-06) | ✗ (C1-06, C1-07) | ✗ (C1-08) | ✗ (C1-10) | ✗ (C1-09) | ✓ | ~ |
| U3 Split a rectangle (3.MD.7c) | ✗ (C1-14) | ✓ | ✗ (C1-11, C1-12) | ✗ (C1-14) | ✗ (C1-15) | ~ (C1-31) | ✗ (C1-13) | ✓ |
| U4 Shapes made of rectangles (3.MD.7d) | ✗ (C1-18) | ~ (C1-16) | ✗ (C1-16) | ✗ (C1-16, C1-19) | ✓ | ~ | ✗ (C1-17) | ✓ |
| U5 Perimeter (3.MD.8) | ✓ | ~ (C1-25) | ✗ (C1-21, C1-22) | ✗ (C1-22) | ✓ | ✗ (C1-23) | ~ (C1-24) | ✓ |
| Module Test (25 Q, pass 23) | ✓ | n/a | n/a | n/a | n/a | inherits C1-09, C1-23 | ✓ | ~ (C1-30) |

## Findings by unit

### Shell: `MG6/MG6_AreaAndPerimeterLab.tsx`

**C1-26 · Polish**
- **Where:** `MG6_AreaAndPerimeterLab.tsx:304`
- **What the student sees:** nothing. The comment says "Decision 9", but the PlayShowOnRight call is decision 8 in decisions-2026-12-05.md.
- **Fix:** correct the comment.

**C1-27 · Minor (shared, not this lab's code)**
- **Where:** the shared "Turn on sound" banner. Seen in r1c-u2-check-miss1-820 on first visit.
- **What the student sees:** at 820 wide, the banner covers the feedback line and the Look here button until it is dismissed.
- **Fix:** report it to the shared-shell owner. Don't fix it in this lab.

### Unit 1: Cover a Shape with Squares (`units/UnderstandingAreaAsTiling.tsx`, `diagrams/scenes1.tsx`)

**C1-01 · Major: Look-here pointers answer Check Q4**
- **Where:**
  - `UnderstandingAreaAsTiling.tsx:27` LOOK.same says "The squares move. The area stays the same." Q4's choice is "The same".
  - `UnderstandingAreaAsTiling.tsx:24` LOOK.add opens the Watch at the `cover.at.row2` spot. `scenes1.tsx:56` there reads "Row 2 is the same. 5 more: 10".
  - Q4's areas are A = 10 and B = 10, so the spot shows the answer number.
- **What the student sees:** after a 2nd miss on Q4, Look here says the word to pick, or shows "10".
- **Fix:**
  - LOOK.same: "Look here. Watch the squares move. Count them before and after."
  - Point LOOK.add at the row-1 frame, or at a rectangle whose area is not 10.

**C1-02 · Minor: Now you try uses Check Q3's rectangle**
- **Where:** `UnderstandingAreaAsTiling.tsx:~281` (TRY_RECTS).
- **What the student sees:**
  - TRY_RECTS includes [2, 9] = 18, which is Check Q3's answer, although the comment says Check answers are avoided.
  - The running totals print the area before the student types it.
- **Fix:** drop [2, 9] (use [2, 8] or [3, 7]). Hide the last running total until the student types it.

**C1-03 · Major: the No gaps two-button step does not change the picture on a wrong tap**
- **Where:** `UnderstandingAreaAsTiling.tsx:603` (the gaps bucket). The hint frame is the same as the ask frame.
- **What the student sees:** tapping Yes on a bad tiling gives "Not that one. Reread each choice and test it against the picture." The picture does not change. Screenshot: r1c-u1-practice-gaps-wrongtap.
- **Fix:**
  - Give the step a hint frame that rings the gap or overlap square (rule: a missed two-button question must change the picture).
  - Add a diagnose line for each wrong side, e.g. "Look at the ringed square. Is there a space?".

**C1-04 · Major: the "One more row" step has no picture and no Show me**
- **Where:** `UnderstandingAreaAsTiling.tsx:464–477` (grid bucket, words-first step 2).
- **What the student sees:** a new number (R + 1 rows) asked with no picture, and no Show me after two misses.
- **Fix:** give the step its own frame (add the extra row in a different shade) and a `showMe` with the new run list (rule: a step with new numbers gets its own picture and Show me).

**C1-05 · Minor: the compare steps have no diagnose**
- **Where:** compare bucket, steps 1 and 2.
- **What the student sees:** generic "Not that one" feedback for the common miss (adding the sides).
- **Fix:** add `diagnose` for r + c and for one row.

### Unit 2: Area = Rows × Squares in a Row (`units/AreaMultiplyingSideLengths.tsx`, `diagrams/scenes2.tsx`)

**C1-06 · Major: the Watch and Look here answer Check Q2 and Q3**
- **Where:**
  - The missing-side Watch, `missingSideFrames(18, 6)`, ends on "That is 3 rows. The side is 3 units long." (`scenes2.tsx:~215`). Check Q2's answer is also 3. Screenshot: r1c-u2-watch-missing-side-end-820.
  - `AreaMultiplyingSideLengths.tsx:25` LOOK.add says "Add the rows." That is the exact choice to pick on Q3.
- **What the student sees:**
  - "3" from the Watch, which is the Q2 answer. Screenshots: r1c-u2-q2-lookhere-watch-820 and -end-820.
  - The Q3 choice word on Look here.
- **Fix:**
  - Change the Watch example to one whose side is not 3 (for example 24 ÷ 6 → 4 rows), or change Q2's numbers.
  - LOOK.add: "Look here. Watch how the squares cover the inside."

**C1-07 · Major: Check Q4's unit pick is given away**
- **Where:** Check Q4 and its follow-up.
- **What the student sees:** the prompt already says "square feet", and the right-answer show-it says "16 square feet". Then the follow-up asks "16 feet or 16 square feet?".
- **Fix:**
  - Ask Q4 as "How much space does the rug cover?".
  - Keep the show-it caption to "16" until the unit pick is answered.
  - Or have PlayShowOnRight on this item drop the unit.

**C1-08 · Major: the story bucket gives away its own answers**
- **Where:** `AreaMultiplyingSideLengths.tsx:583–623`.
- **What the student sees:**
  - Step 1 asks "How many square {unit}…", which gives away the step-2 unit pick.
  - askSide asks "How long is it?", and the story already says "{Cn} {unit} long".
- **Fix:**
  - Step 1: "How much space does it cover?".
  - askSide: ask the length from the area plus the other side (the Test's missing-side form), or ask "Which tells its area?".

**C1-09 · Major: the no-picture Test kinds have no no-picture Practice**
- **Where:**
  - Practice: the story bucket always has a picture.
  - Test: `AreaMultiplyingSideLengthsTest.tsx:115` (storyQuestion) and `:125–134` (unitQuestion) are `visual: null`.
- **What the student sees:** Test questions in words only, a form never practiced (rule: no-picture Test kinds need no-picture Practice draws).
- **Fix:**
  - In about 1 of 3 story draws, open words-first (geoSteps `wordFirst`).
  - Show the picture only as help after a miss.

**C1-10 · Major: the "1 unit longer" step has no picture and no Show me**
- **Where:** the sides bucket, words-first step 2 (`AreaMultiplyingSideLengths.tsx:~427`).
- **What the student sees:** a new number (Cn + 1) with no frame. The explain "That is R more" comes only after the step is right.
- **Fix:** give the step its own frame (one more column, shaded) and a showMe with the run list.

**C1-28 · Minor: the write and missing picks are trivial matching**
- **Where:** the write and missing buckets.
- **What the student sees:** the right choice is the only one that uses both numbers on the picture.
- **Fix:** add one distractor that uses both numbers wrongly (R + C, or the rows and columns swapped in the run).

**C1-29 · Minor: Check Q1's show-it caption does not match its question**
- **Where:** Check Q1, the show-it step list.
- **What the student sees:** the question asks "How many squares fit in one row?", but the caption under it reads "…What is its area?".
- **Fix:** make the show-it caption for this item about one row.

### Unit 3: Split a Rectangle to Find Area (`units/AreaDistributiveProperty.tsx`, `diagrams/scenes3.tsx`)

**C1-11 · Major: LOOK.other answers Check Q3's Yes/No**
- **Where:** `AreaDistributiveProperty.tsx:28` says "A different cut makes the same area."
- **What the student sees:** the answer on the 2nd miss.
- **Fix:** "Look here. Count the area of each cut."

**C1-12 · Major: Check Q2's trap number equals the answer**
- **Where:** Check Q2 uses `splitFrames(4, 9, 5)`.
- **What the student sees:** the pink top is 4, the answer (rows) is 4, and the follow-up reads "4 rows of 4".
- **Fix:** use (4, 8, 5) (pink top 3), or (3, 9, 5).

**C1-13 · Major: in rowsTall, a top number equals the answer in about a third of draws**
- **Where:**
  - Practice rowsTall in `AreaDistributiveProperty.tsx`.
  - Test: `AreaDistributivePropertyTest.tsx:43–54` (rowsTallQuestion).
- **What the student sees:** the green or pink top equals the rows asked for:
  - Practice: in 35.6% of draws (pink top alone: 14.9%).
  - Test: in 32.8% of draws.
- **Fix:** redraw while `cut === R || Cn - cut === R`.

**C1-14 · Major: the plan's "choose where to cut" bucket was dropped, so the student never decomposes**
- **Where:**
  - split5 is always cut after 5, and the split is given.
  - Plan bucket "choose where to cut" (`_planning/Grade-3/AreaAndPerimeterLab/`) has no Practice.
- **What the student sees:** 3.MD.7c's verb (split a side into a + b) is always done for them.
- **Fix:**
  - Add a typed step "{Cn} is 5 and ☐" before the parts.
  - Or add a bucket where the student taps a cut line, and any cut is accepted.

**C1-15 · Major: checkSplit's wrong tap leaves the picture unchanged**
- **Where:** the checkSplit Practice step. It has no hint frame.
- **What the student sees:** generic feedback and the same picture.
- **Fix:** add a hint frame that rings the pink part's side next to the green side.

**C1-30 · Minor: aria-labels say the answer**
- **Where:** `AreaDistributivePropertyTest.tsx:75` and the Practice twin.
- **What the student sees:** with VoiceOver, "the pink part has R−1 rows".
- **Fix:** use a neutral label: "A rectangle cut after 5 into a green part and a pink part."

**C1-31 · Minor: the Test's matchQuestion pick is not practiced**
- **Where:** `AreaDistributivePropertyTest.tsx:106–120`.
- **What the student sees:** a "Which adds the two parts?" pick that Practice never shows.
- **Fix:** add a "pick the sentence" step to one Practice bucket.

**C1-32 · Minor: the joined bucket is only a Watch tab**
- **Where:** the plan bucket "two rectangles joined".
- **What the student sees:** the Watch tab only, never practiced in this unit. Unit 4 covers it.
- **Fix:** note it in the plan.

### Unit 4: Area of Shapes Made of Rectangles (`units/CompositeRectilinearAreas.tsx`, `diagrams/scenes4.tsx`)

**C1-16 · Major: Check Q3 and Q4 are answered by the Watch, Look here and Practice**
- **Where:**
  - `scenes4.tsx:153` cutL pinkSide caption: "Look at its own side: {ph}" shows 3. Check Q3's answer is 3.
  - `CompositeRectilinearAreas.tsx:26` LOOK.corner: "Fill in the corner, then take it away." That is the word to pick on Q4.
  - `CompositeRectilinearAreas.tsx:810`: the corner Practice story says the same line, and the bucket title is "Take away the corner".
- **What the student sees:** the CFU's add-or-take-away decision is never practiced. Screenshot: r1c-u4-practice-corner-story.
- **Fix:**
  - Watch: use a pink side other than 3.
  - LOOK.corner: "Look here. Watch the corner."
  - Story: "A 4 by 7 rectangle has a corner cut off. What is its area?", with a step-1 pick "Add parts or take away the corner?".
  - Retitle the bucket "A corner is missing".

**C1-17 · Major: trap numbers equal the answer in noNumber and ownSide**
- **Where:** the noNumber and ownSide buckets.
- **What the student sees:**
  - noNumber: the green top equals the pink width (the answer) in 18.8% of draws.
  - ownSide: the pink top equals the pink rows in 26.6% of draws.
- **Fix:** redraw on those collisions.

**C1-18 · Major: the student never cuts the L, and it is always cut the same way**
- **Where:** every Practice and Test L is pre-cut "down", with each part labeled. Only Now you try lets the student cut.
- **What the student sees:** 3.MD.7d's "decompose" is never their move, and an L cut the other way never appears.
- **Fix:**
  - Add a step where the student taps where to cut. Accept either cut, and use the parts they made.
  - Draw "across" cuts in about half of the problems.

**C1-19 · Minor: the stairs bucket (3+ rectangles) has no Practice or Test**
- **Where:** plan bucket "stairs".
- **Fix:** add it as one Practice bucket and one Module Test item, or remove it from the plan.

**C1-33 · Minor: the same shape as the U3 Watch "joined" tab**
- **Where:** Check Q3 (gw 2, gh 5, pw 4, ph 3 = 22).
- **What the student sees:** a shape they already watched worked out in Unit 3.
- **Fix:** change one side.

### Unit 5: Perimeter: the Distance Around (`units/Perimeter.tsx`, `diagrams/scenes5.tsx`)

**C1-21 · Major: LOOK.fence answers Check Q4's Yes/No**
- **Where:** `Perimeter.tsx:27` says "The same perimeter can have a different area."
- **What the student sees:** the answer on the 2nd miss.
- **Fix:** "Look here. Count the fence, then count the squares inside."

**C1-22 · Major: unit-word picks are given away (Check Q1 and the area-or-perimeter bucket)**
- **Where:** Check Q1, and `Perimeter.tsx:~521–563` (areaOrPerim).
- **What the student sees:**
  - Check Q1: the praise "Yes! The fence is 24 meters." and the right-answer replay sit above "How do we say the fence? 24 meters / 24 square meters". Screenshot: r1c-u5-q1-right-then-unitpick-820.
  - areaOrPerim: step 1 says "How many square meters of rug?", which gives away the step-3 pick. Screenshot: r1c-u5-practice-areaorperim.
- **Fix:**
  - Q1 praise: "Yes! 24." Hold the unit in the replay until the pick.
  - Step prompts: "How much rug covers the floor?" and "How much fence goes around?".

**C1-23 · Major: the no-picture Test kinds have no no-picture Practice**
- **Where:**
  - Practice: areaOrPerim always has a picture.
  - Test: `PerimeterTest.tsx:~64–83` (story and unit questions) are `visual: null`.
- **What the student sees:** words-only Test questions never practiced.
- **Fix:** open some draws words-first, as in C1-09.

**C1-24 · Minor: some missing-side polygons cannot exist**
- **Where:** the missingSide bucket draws random sides from 2 to 9.
- **What the student sees:**
  - 2.07% of draws are polygons that can't exist.
  - The outlines are not to scale.
- **Fix:** derive the sides from a real rectilinear shape, or check that the two opposite runs are equal.

**C1-25 · Minor: the Walk-around pair picture is tiny at 820**
- **Where:** the Walk-around pair picture. Screenshot: r1c-u5-watch-pair-820.
- **What the student sees:** a small picture, because the long unit labels shrink it.
- **Fix:** shorten the labels ("8 m") or stack the pair at narrow widths.

**C1-34 · Minor: no bucket for the perimeter of a polygon that is not a rectangle**
- **Where:** Unit 5 Practice. The Test has one.
- **Fix:** add the bucket, or make Walk around draw L-shapes half the time.

**C1-35 · Minor: the Test's big walk goes longer than Practice**
- **Where:** the Test's big walk goes to L 10. Practice stops at 9.
- **Fix:** let Practice go to 10.

**C1-36 · Polish: area equals perimeter in some draws**
- **Where:** area-or-perimeter draws such as 6 × 3.
- **What the student sees:** 5.7% of draws have area = perimeter, so a wrong pick can still be "right".
- **Fix:** redraw on area = perimeter.

### Unit Tests and the Module Test

**C1-30b · Minor: Test prompt wording**
- **Where:** `PerimeterTest.tsx:116` and the U2 Test use "How long is the side marked ?".
- **What the student sees:** a bare "?" read aloud as "question mark".
- **Fix:** "How long is the side with the question mark?".

**C1-37 · Polish: the Module Test mix and pass score**
- **Where:** the Module Test (25 questions, pass score 23).
- **What the student sees:** the coverage across 3.MD.5–8 is good, but it carries C1-09 and C1-23 (the no-picture story items).
- **Fix:** none beyond those two findings. Check the star bands against the percent rule.

## Persona highlights

- **Behind 2nd grader, first time with area:**
  - The U1 rows-first Watch with the thick 5-line is very clear.
  - The new-number steps with no picture (C1-04, C1-10) are where this student stalls.
  - The help ladder gets them unstuck on typed steps, but not on the two-button steps (C1-03, C1-15).
- **On-level 3rd grader:**
  - Can coast through Check by reading Look-here lines and prompts (C1-01, C1-06, C1-07, C1-11, C1-16, C1-21, C1-22).
  - Will pass Practice without ever choosing a split or cut (C1-14, C1-18).
- **Strong student:**
  - Will notice the repeated pre-cut L and the "after 5" split. The work gets mechanical by Unit 4.
- **Read-aloud user:**
  - Hears the aria-label answer (C1-30) and "question mark" (C1-30b).

## What works

- The rows-first model is applied the same way in every unit: run list → thick 5-line → "We write R × C". There is no ÷ anywhere, and no perimeter formula.
- The help ladder works end to end. I tested a wrong-answer flow on U2 Check Q1 and Q2:
  1. 1st miss: "4 is the side. Look at the top.", with the top ringed. Screenshot: r1c-u2-check-miss1-820.
  2. 2nd miss: the Look here! button, which opens the Watch at the right spot. Screenshots: r1c-u2-check-miss2-lookhere-820, r1c-u2-q2-lookhere-watch-820.
  3. Then the show-it. Screenshot: r1c-u2-check-miss3-showit-820.
- The diagnose lines are specific and short:
  - "That adds the sides. Add the rows."
  - "That is 3 rows. Add the 4th row."
- The shell is correct: retry debts with makeUnlike, a watchFirst key per unit, the cfuJustPassed latch, PlayShowOnRight, TtsProvider, and no EarlyLearnerProvider (as decided).
- These trap checks found 0% collisions: U2 missing-side traps and U5 rectangle-side traps.
- Part colors match the text in Explore, CFU and Practice, and Tests are plain.

## Rule gaps (proposed builder sentences)

1. **Rule idea: unit words wait for the unit pick.** *(Source: MG6 Area & Perimeter, U2 Q4 and U5 Q1. Scope: grades 2–5, any lab with a unit-word pick.)*
   > When a step asks the student to pick a unit ("16 feet / 16 square feet"), no earlier prompt, praise, show-it or story in the same problem may say that unit with the number.
2. **Rule idea: decomposing standards need a student move.** *(Source: MG6 U3 and U4. Scope: grades 3–5.)*
   > When a standard's verb is decompose, split or break apart, at least one Practice bucket makes the student choose the split. Accept any valid split and carry their parts forward.
3. **Rule idea: brute-force trap checks for every generator.** *(Source: MG6 U3 rowsTall, U4 noNumber. Scope: all grades.)*
   > Every generator with a "?" on a picture is checked in a loop so that no other printed number equals the answer. Redraw on a collision rather than accept a percent.
4. **Rule idea: Watch examples avoid Check answers.** *(Source: MG6 U2 and U4 Watch. Scope: all grades.)*
   > A Watch or Look-here spot never ends on a number that is a Check answer in the same unit.

## What I couldn't check

- I could not test real iPad touch or real TTS timing. Headless Edge had no audio, so the read-aloud order was checked from the code only.
- I did not walk every Practice bucket on screen. Buckets not on screen were checked from code plus the brute-force script.
- I did not play the Module Test in full. I read it from code (25 questions, pass score 23).
- Screen sizes: I took screenshots at 820 wide only. Number-pad placement at the other 4 sizes is not checked.

### Screenshots (in `screenshots/`)

- Unit 1:
  - r1c-u1-practice-gaps-ask
  - r1c-u1-practice-gaps-wrongtap
- Unit 2:
  - r1c-u2-explore-820
  - r1c-u2-check-ask-820
  - r1c-u2-check-miss1-820
  - r1c-u2-check-miss2-lookhere-820
  - r1c-u2-check-miss3-showit-820
  - r1c-u2-q2-miss2-820
  - r1c-u2-q2-lookhere-watch-820
  - r1c-u2-q2-lookhere-end-820
  - r1c-u2-watch-missing-side-end-820
- Unit 4:
  - r1c-u4-practice-corner-story
- Unit 5:
  - r1c-u5-watch-pair-820
  - r1c-u5-q1-right-then-unitpick-820
  - r1c-u5-practice-areaorperim
