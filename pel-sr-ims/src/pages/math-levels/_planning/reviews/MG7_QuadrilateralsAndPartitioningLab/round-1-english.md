# MG7 Quadrilaterals & Partitioning: English check, round 1

- **Lab:** MG7 Quadrilaterals & Partitioning (`MG7/MG7_QuadrilateralsAndPartitioningLab.tsx`, `MG7/QuadrilateralsAndPartitioningLab/`)
- **Round:** 1 (full review). **Date:** 2026-12-06. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (3.G.1, 3.G.2). Read-alone text was checked against **grade-2.md** limits (12 words); spoken text against grade-3.md.
- **Read aloud:** on (TtsProvider, auto-read). iPad keyboard, no number pad (decision 14).
- **Read:** README, grade-3, grade-2, math-language-traps, english-learners, checklist; builder "Audience and language" and "Read-aloud"; strands `fractions.md` (FF1–FF4) and `geometry.md`; this lab's `vocabulary.md` and the lists of the labs it needs (MG5 Shapes & Equal Shares, MG6 Fractions Foundations, MG6 Area & Perimeter); `decisions-2026-12-06.md`, `round-0-build.md`; screenshots.
- **Mr. Lee was away.** Items that need his call are marked **Needs Mr. Lee's decision**.

## 1. Verdict

The English is short and plain: no sentence is over the grade-3 limit, and only 5 of 390 strings go over the grade-2 limit. The voice reads every fraction, ☐ and sign correctly. The main problems are **giveaways**:
- In Practice, the praise line after almost every Yes / No states the answer to the typed follow-up.
- One story changes with the answer.

There is also **one Blocker**: "sides the same length as side 1". A student who knows the math can type 1 and be marked wrong.

A few words the answers depend on are never defined in this lab: "square corner", "the 3 kinds", "lopsided" and "best name".

## 2. Scorecard

| Part | Length (% over 15 / over 12 words) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0% / 1 string) | OK | Weak ("Partitioning", "kinds" double meaning) | n/a | Strong | Strong |
| Unit 1 What Makes a Quadrilateral | Strong (0% / 1) | OK | Weak (square corner, side 1, "the look") | OK (giveaways: E1-01, E1-02) | OK (E1-04) | Strong |
| Unit 1 Test | Strong (0%) | OK | Weak (lopsided, best name, rings without the picture) | OK | Strong | Strong |
| Unit 2 Draw One That Is None of These | Strong (0% / 2) | OK | Weak ("the 3 kinds" never named) | OK | OK (Now you try is not auto-read) | Strong |
| Unit 2 Test | Strong (0%) | OK | OK (best name) | OK | Strong | Strong |
| Unit 3 Equal Areas and Unit Fractions | Strong (0% / 1) | OK (diagnose grammar, an echo question) | OK ("unit fraction" title) | OK | Weak ("This whole" = "This hole") | Strong |
| Unit 3 Test | Strong (0%) | Strong | OK | OK | Weak (same "This whole") | Strong |
| Module Test | Strong (reuses the unit banks) | Strong | Inherits E1-06/07/08/20 | OK | Inherits E1-20 | Strong |

Script: `node scripts/english-check.cjs --grade 3 …` found 390 strings and flagged 39. None are over 15 words. The flags are:
- 22 "whole" homophone flags. Most come with an object or "1"; the bare uses are E1-20.
- 11 possible "1 + plural" flags. I read each one; N is never 1.
- 6 passive flags: "It is turned" and "is slanted" are fine as adjectives.
- 1 echo-question flag: "Area is how many squares cover it.", which is fine.

At `--grade 2` there are 5 long sentences, all 14–15 words. They are listed under E1-27 and E1-17.

## 3. All findings

Severity counts: **Blocker 1 · Major 10 · Minor 16 · Polish 4** (31 findings).

### Across units

**E1-01 · Major · The praise after a Yes / No states the follow-up's answer**
- **The rule it breaks:** checklist §3, "Praise and explain giveaways". A finished step's explain line stays on screen above the next step, and it is read aloud.
- **Practice (the `explain` of the Yes / No step; the next step asks for the number it states):**
  - `units/AttributesOfQuadrilaterals.tsx`:
    - :412 quadProblem: "Yes! It has 4 sides." / "Right! It has 5 sides, not 4." The next step asks "How many sides does it have?"
    - :463 rectangleProblem, Yes: "Yes! All 4 corners are square." The next step asks how many square corners.
    - :515 rhombusProblem: "Yes! It is turned, but all 4 corners are square." / "Right! Its corners are not square." The next step asks for the count (4 / 0).
    - :680 everyProblem: `Yes! ${explain}`, e.g. "Yes! 4 square corners, so a square is a rectangle." The next step asks "A square has ☐ square corners." This happens in **all 8 pairs**. The Yes / No showMe uses the same text, which is fine for Show me.
  - `units/DrawingNonExamples.tsx`:
    - :388 fiveSidesProblem: "Right! It has 5 sides, not 4." The next step asks how many sides.
    - :483 lookAlikeProblem, Yes: "Yes! All 4 corners are square."
- **Check (`praise`, which stays above the follow-up):**
  - `AttributesOfQuadrilaterals.tsx:201`, Q3: "Right! Its corners are not square. It is not a rectangle." The next question asks how many square corners (0).
  - `DrawingNonExamples.tsx:182`, Q3: "Right! Its sides are all the same length." The next question asks how many sides are the same length (4).
- **Rewrite rule:** the Yes / No praise says only the verdict, in words that don't count. Keep the count for the follow-up's own explain.
  - quadProblem: "Yes! It is a quadrilateral." / "Right! It is not a quadrilateral."
  - rectangleProblem / lookAlikeProblem: "Yes! It is a rectangle." / "Right! It is not a rectangle."
  - rhombusProblem: "Yes! It is a rectangle, even turned." / "Right! It is not a rectangle."
  - everyProblem: "Yes! Every square is a rectangle." / "Right! Not every rhombus is a square." Build these from the question: `Yes! Every ${a} is ${an(b)}.` The fact goes on the follow-up's explain, as it does now.
  - Check U1 Q3 praise: "Right! It is not a rectangle."
  - Check U2 Q3 praise: "Right! Ana's shape is one of the kinds."

### Unit 1: What Makes a Quadrilateral

**E1-03 · Blocker · "sides the same length as side 1"**
- **Where:** `AttributesOfQuadrilaterals.tsx:620`, Practice "Is every one?", the follow-up to "Is every rectangle a square?". Its explain is "Only 2 sides match side 1."
- **Text:** "This rectangle has ☐ sides the same length as side 1." The answer is 2.
- **Why it is a Blocker:**
  - "The same length as side 1" can mean the *other* sides, so a student who knows rectangles types **1** (the opposite side) and is marked wrong.
  - "Side 1" is never labeled on the picture. GeoStrip draws no numbers, and the screenshots confirm it.
- **Breaks:** checklist §3, "Number of items named" and "Text vs. picture"; traps §5 (small words that carry the math).
- **Rewrite:** "The side strip is as long as one side. How many sides does it fit?" (2). Or match the Test's version: "This rectangle has 2 long sides. How many short sides does it have?" (2).

**E1-02 · Major · The story changes with the answer**
- **Where:** `AttributesOfQuadrilaterals.tsx:452`, rectangleProblem ("Rectangle or not").
- **Text:**
  - Yes draws: "Look at the corners."
  - No draws: "It looks like a rectangle. Check the corners."
- **Why:** a student learns that "It looks like a rectangle" means No. (The Unit 2 lookAlike problem does this right: it uses one story for both.)
- **Breaks:** checklist §3, "Giveaways"; builder "Never put the answer in a story or title".
- **Rewrite:** both cases say "Look at the corners." Or both say "Is it a rectangle? Check the corners."

**E1-04 · Major · The Look here line contradicts its caption**
- **Where:** `AttributesOfQuadrilaterals.tsx:24` (`LOOK.pointsIn.say`). It opens the Watch step whose caption is "This angle points in. It still has 4 sides." (`scenes1.tsx:131`). It is the Check Q1 pointer.
- **Text:** "Look here. An angle that points in still has 2 sides."
- **Why:** the student hears "2 sides", then reads "4 sides", about the same shape. "An angle has 2 sides" is a grade-4 idea (4.G.1), not the point of this step.
- **Breaks:** checklist §3, "Text vs. picture" and the Look here lines; grade-3.md Grammar (relative clause *that*).
- **Rewrite:** "Look here. This shape points in. It still has 4 sides."

**E1-05 · Major · "Square corner" is never defined, and vocabulary.md says MG5 taught it**
- **Where:**
  - `scenes1.tsx:174`, Watch "Check the corners": "A corner checker has a square corner."
  - The phrase is then used in about 40 prompts across Units 1–2.
- **Why:**
  - MG5 never says "square corner". grep finds 0 hits. MG4 avoided it on purpose (`MG4/.../ShapeTile.tsx:28`).
  - MG5 teaches "A corner is called an angle." and says "angle" from then on.
  - So this lab is where the phrase is first met. The caption names the tool before saying what a square corner is.
- **Breaks:** checklist §3, "Untaught words"; builder "Vocabulary list" (it lists "square corner" under MG5).
- **Rewrite:** split the step in two:
  - "This card has a square corner. It looks like the corner of a page."
  - "We call it the corner checker."
- **Also:** move "square corner" in `vocabulary.md` from "Assumes known" to Unit 1.

**E1-06 · Major · "What is the best name?" with choices that are also true**
- **Where:**
  - `AttributesOfQuadrilateralsTest.tsx:146` (nameQuestion; also in no Module Test slot).
  - `DrawingNonExamplesTest.tsx:183` (nameGridQuestion; also in the Module Test, where it is in 2 of the 10 Unit 2 slots).
- **Why:**
  - For a square, "a rectangle" and "a rhombus" are true names. Only "best" makes them wrong, and "best name" is never asked or taught in Practice. Unit 1 Practice gets around this with "a rhombus only" / "a rectangle only" (:540).
  - The Test also says "none of these 3", where the rest of the lab says "none of the 3 kinds".
- **Breaks:** checklist §3, "False distractors" and "Untaught words"; english-learners (one name per idea).
- **Rewrite:** "What is it?" with the Practice choices.
  - For a square, the choices are "a square", "a rhombus only", "a rectangle only" and "none of the 3 kinds".
  - For the other shapes, use the plain names plus "none of the 3 kinds".
  - **Needs Mr. Lee's decision** only if he wants "best name" taught as a skill. That would need a Practice kind first.

**E1-07 · Major · "Lopsided quadrilateral" in a no-picture Test follow-up**
- **Where:** `AttributesOfQuadrilateralsTest.tsx:164`.
- **Text:** "How many square corners does a lopsided quadrilateral have?" The answer is 0.
- **Why:**
  - "Lopsided" is said once in a MG5 Watch, and never in this lab.
  - There is no picture, so the word alone carries the answer.
  - A lopsided shape *can* have a square corner, so a careful student may not type 0.
- **Breaks:** checklist §3, "Untaught words"; grade-2.md Watch for ("lopsided" / "not even").
- **Rewrite:** "This quadrilateral has no square corners. Is it a rectangle?" Or keep the fact in the stem: "Some quadrilaterals have 0 square corners. How many square corners does a rectangle need?" (4).

**E1-08 · Major · The Test rings question has no rings, and the names don't match**
- **Where:** `AttributesOfQuadrilateralsTest.tsx:132` (also in the Module Test).
- **Text:** "Rings: Quadrilaterals, Rectangles, Rhombuses. Where does this shape go?" The choices are "The big ring only", "Rectangles only", "Rhombuses only" and "Both: the middle".
- **Why:**
  - The picture is the shape only.
  - "The big ring" and "the middle" are places on a picture that is not shown.
  - The prompt calls the big ring "Quadrilaterals", but the choice calls it "the big ring".
  - The first sentence is a list fragment.
- **Breaks:** checklist §3, "Text vs. picture" and "Picture tags vs. answer words"; english-learners (one name per idea).
- **Rewrite:** show the rings (small, like `ringPlaceFrames` without the slide) and ask "Where does this shape go in the rings?" If the rings must stay off the Test, use choices that name the rings: "Only the Quadrilaterals ring", "The Rectangles ring", "The Rhombuses ring", "The Rectangles and Rhombuses rings".

**E1-09 · Minor · "Not the look"**
- **Where:**
  - Key Idea, `AttributesOfQuadrilaterals.tsx:721`: "Check the shape, not the look."
  - Q2 why, :136: "Check the corners, not the look."
  - rhombus hint, :512.
  - `DrawingNonExamples.tsx:136` and :438.
- **Why:** "the look" as a noun is an idiom, which is hard for English learners. And "the shape" *is* what the student looks at.
- **Breaks:** english-learners, "What hurts" (idioms).
- **Rewrite:** "Check the corners and sides, not how it looks." In why lines: "It is turned. Check the corners, not how it looks."

**E1-10 · Minor · Practice title "Is every one?"**
- **Where:** `AttributesOfQuadrilaterals.tsx:660` and :731 (the label).
- **Why:** this is not a complete question. Students read it as "Is every one … what?"
- **Breaks:** checklist "Also check": a Practice title asks what its story asks.
- **Rewrite:** "Is every square a …?" or "Every one of a kind?" Short form: "Every one?"

**E1-11 · Minor · Two words for one idea: corner and angle**
- **Where:**
  - "An angle that points in" (`scenes1.tsx:131`, the picture labels, U1 Q1).
  - "Move one angle dot." / "Take one angle dot away." (`scenes2.tsx:73`, :144; `DrawingNonExamples.tsx:119`, :412).
  - The shared grid says "Dot 3 is not an angle."
  - Everything else says "corner": square corner, corner checker, "Check the corners".
- **Why:** MG5 bridged the two words once. This lab mixes them in the same unit, and "angle dot" is a new compound.
- **Breaks:** english-learners (one word per idea in a unit); README idea 5.
- **Rewrite:**
  - Say "corner" in this lab's own text: "This corner points in. It still has 4 sides." / "Move one corner dot." / "Take one corner dot away."
  - Add one bridge line to Watch "Count the sides": "A corner is an angle."
  - Leave the shared DotGridDraw text as it is.

**E1-12 · Minor · "Side 1" and "side 2" are not labeled in the Watch**
- **Where:**
  - `scenes1.tsx:218`: "This side strip is as long as side 1."
  - `scenes2.tsx:97`: "Lay side 1 on side 2. It does not fit."
- **Why:**
  - No side number is drawn on either picture.
  - Unit 2 also switches from "lay the side strip" to "lay side 1 on side 2".
- **Breaks:** checklist §3, "Text vs. picture"; "one name per part".
- **Rewrite:**
  - "This side strip is as long as this side." (the strip is lit on it)
  - "Lay the side strip on the next side. It does not fit."

**E1-13 · Polish · Vague "that"**
- **Where:**
  - `AttributesOfQuadrilaterals.tsx:96`: "The angle that points in does not change that."
  - `tools.tsx:106`: "Find the ring for that."
- **Rewrite:**
  - "Count its sides. It still has 4."
  - "Its 4 sides are the same length. Find the Rhombuses ring."

### Unit 2: Draw One That Is None of These

**E1-14 · Major · "The 3 kinds" is never named in Unit 2's Explore, and the Unit 1 rings suggest a different 3**
- **Where:**
  - The Watch "Change a square" ends "none of the 3 kinds" (`scenes2.tsx:100`).
  - "Still 4 sides" asks "Maya wants a shape that is none of the 3 kinds." (`scenes2.tsx:127`).
  - Check Q1–Q4 use the phrase.
  - Only the unit goal and the Practice picture name the 3 kinds.
- **Why:**
  - Unit 1's rings show three named rings: **Quadrilaterals**, Rectangles, Rhombuses. The Unit 1 Test even says "Rings: Quadrilaterals, Rectangles, Rhombuses".
  - Unit 1's Key Idea says "A shape can be more than one kind", where a quadrilateral counts as a kind.
  - So "a quadrilateral that is none of the 3 kinds" can read as a contradiction.
  - The answer to every Unit 2 item depends on this phrase.
- **Breaks:** checklist §3, "Untaught words"; grade-3.md Limits (one new math phrase, taught with a picture).
- **Rewrite:** make the first Watch step of "Change a square" two steps:
  - Show the 3 kinds: "The 3 kinds: a square, a rectangle, a rhombus."
  - Then "Here is a square on dots." (The picture can use `kindsFrames`.)

**E1-15 · Major · "It is just turned" said about a rhombus that is not turned**
- **Where:** `DrawingNonExamples.tsx:441` (stillKindProblem explain for a No draw from `RHOMBI`) and :459 (wrapUp: "4 same-length sides. Turning does not change that.").
- **Text:** "Right! It is a rhombus. It is just turned."
- **Why:**
  - The RHOMBI shapes are slanted rhombuses, not turned squares.
  - The line teaches that a rhombus is "a turned something". That is the very look-alike idea this unit fights.
- **Breaks:** checklist §3, "Text vs. picture"; "Fixed reasons inside generators" (a reason must be true for every draw).
- **Rewrite:**
  - Rhombus: "Right! It is a rhombus: 4 same-length sides." with the wrapUp "4 same-length sides. It is a rhombus."
  - Keep "It is just turned." for the TURNED draws only.

**E1-16 · Minor · "Top" and "bottom" used for sides in a fraction lab**
- **Where:** `DrawingNonExamples.tsx:498`: "The top and bottom go straight across, but check the slanted ends."
- **Breaks:** fractions strand FF1 (top / bottom mean only the fraction's numbers; grades 3–5). Unit 3 of this lab uses "top number / bottom number".
- **Rewrite:** "Two sides go straight across. Check the slanted sides too."

**E1-17 · Minor · Negative noun phrase, and a question that is not last**
- **Where:**
  - `DrawingNonExamples.tsx:535` (gallery hint, 14 words): "Find the one with not all corners square and not all sides the same."
  - `DrawingNonExamplesTest.tsx:161`: "Which shape is none of the 3 kinds? The marks show square corners and same-length sides."
- **Breaks:** grade-3.md Grammar (noun phrases over 4 words; negatives); grade-3.md Word problems (question last).
- **Rewrite:**
  - Hint: "Its corners are not all square. Its sides are not all the same length. Find that shape."
  - Test: "The marks show square corners and same-length sides. Which shape is none of the 3 kinds?"

**E1-18 · Minor · Now you try feedback is not read aloud by itself**
- **Where:**
  - `tools.tsx:326` (QuadDraw "Dot 3 is not an angle…").
  - `tools.tsx:338` (the QuadDraw verdict "It is a square. Tap Undo and move a dot.").
  - `tools.tsx:645` (CutTry "Yes! 4 parts with 3 squares each…").
- **Why:** these `ReadAloud` lines have no `role="alert"` and no `autoPlayKey` (RingSort's has one). A non-reader taps "Check my shape" and hears nothing.
- **Breaks:** builder "Read-aloud": "give every feedback line `role="alert"`".
- **Rewrite:** add `role="alert"` (or an `autoPlayKey`) to all three. No text change.

**E1-19 · Polish · Name of the unit and of the Undo action**
- **Unit title:** "Draw One That Is None of These" (`DrawingNonExamples.tsx:577`) doesn't say which "these". The lab elsewhere says "the 3 kinds". Rewrite: "Draw One That Is None of the 3 Kinds". The unit id is unchanged, so stars are kept.
- **"Tap Undo and move a dot."** (`tools.tsx` drawVerdict; `DrawingNonExamples.tsx:288–290`): the grid can't move a dot. Rewrite: "Tap Undo. Then tap a different dot."

### Unit 3: Equal Areas and Unit Fractions

**E1-20 · Major · "This whole …" is heard as "This hole …"**
- **Where:**
  - `PartitioningEqualAreas.tsx:491`, Practice "Is it equal?" story: "This whole has 4 parts." (screenshot `u3-practice-Is_it_equal_-1180.png`)
  - `PartitioningEqualAreasTest.tsx:84`: "How many equal parts does this whole have?"
  - `PartitioningEqualAreasTest.tsx:106`: "This whole has 4 parts. Is the blue part 1/4 of the whole?" This one is also in the Module Test.
  - Weaker: `PartitioningEqualAreas.tsx:583`: "The whole has more parts."
- **Why:**
  - When "whole" is a bare noun at the start of a sentence, nothing tells the listener it isn't "hole".
  - The build said "whole" is always with "1" or its object; these lines are not.
  - MG6 kept "the whole bar" / "1 whole" for this reason (MG6 E1-11).
- **Breaks:** traps §2 (whole / hole); grade-2.md Watch for.
- **Rewrite:**
  - "This rectangle has 4 parts. Is the blue part 1/4 of the rectangle?" Use the pooled word: "this shape" / "this square" / "this rectangle".
  - "How many equal parts does this shape have?"
  - "That is the blue part. The whole shape has more parts."

**E1-21 · Minor · "The same" without saying what is the same**
- **Where:**
  - `PartitioningEqualAreas.tsx:455`: "They must all be the same."
  - `tools.tsx:500`: "The parts have 4, 4, 2, 2 squares. Make them all the same."
  - `scenes1.tsx:301`: "Its sides are not the same."
  - `tools.tsx` drawVerdict: "The sides are not all the same."
  - `DrawingNonExamples.tsx:439`, :459 and :535–536: "not all sides the same".
- **Breaks:** fractions strand FF3 ("say what is counted"); checklist "Also check", "one name per part".
- **Rewrite:**
  - "Each part must have the same number of squares."
  - "Make each part the same number of squares."
  - "Its sides are not the same length."

**E1-22 · Minor · Diagnose lines with broken grammar**
- **Where and rewrites:**
  - `PartitioningEqualAreas.tsx:393`: "That is the squares. Count the parts." → "That is how many squares. Count the parts."
  - `PartitioningEqualAreas.tsx:393`: "That is the squares in one part." → "That is how many squares are in one part."
  - `PartitioningEqualAreas.tsx:568`: "3 is the squares in the blue part." → "The blue part has 3 squares. Look at the bottom number."
  - `PartitioningEqualAreas.tsx:224`: "3 is the blue part." → "The blue part has 3 squares. The whole shape has 3 parts like it."
- **Breaks:** grade-3.md Grammar (subject-verb agreement); builder "Generated sentences must be grammatical".

**E1-23 · Minor · Echo question**
- **Where:** `PartitioningEqualAreas.tsx:464`, Practice "Cut it": "Each part is what fraction of the area?"
- **Breaks:** english-learners, "Echo questions".
- **Rewrite:** "What fraction of the area is each part?" This also matches the Check and the Test wording.

**E1-24 · Minor · "Here is this shape, cut into parts."**
- **Where:** `PartitioningEqualAreas.tsx:326` and :336 (`word`), :378 (story).
- **Why:** "Here is this …" is not natural English, and "the rectangle" names a rectangle the student hasn't met.
- **Rewrite:** make `word` "a shape" / "a square" / "a rectangle" → "Here is a rectangle. It is cut into parts." Or, with no passive, "Here is a rectangle in parts."

**E1-25 · Minor · Passive in a Check prompt**
- **Where:** `PartitioningEqualAreas.tsx:164`, Check Q3: "This square is cut into 2 parts. Do the parts have the same area?" The script misses "is cut".
- **Breaks:** grade-3.md Grammar (passive: keep rare).
- **Rewrite:** "This square has 2 parts. Do the parts have the same area?"

**E1-26 · Minor · "Unit Fractions" in the title is never taught**
- **Where:** `PartitioningEqualAreas.tsx:609` (unit title; it also shows on the path, the sidebar and the Continue button).
- **Why:** "Unit fraction" is a grade-3 word, but no Watch, Key Idea or prompt says it. MG6 doesn't teach it either (its vocabulary list has no "unit fraction"). Titles count (checklist §3).
- **Rewrite:** "Equal Areas and Fractions". Or teach it once in Watch "Cut into 4 equal parts", last step: "1/4 has a top number of 1. It is a unit fraction."
- **Needs Mr. Lee's decision:** which of the two (decision 11 was Claude's call).

**E1-27 · Polish · Title that doesn't match its question, and a long Key Idea sentence**
- **Title:** "Is it equal?" (`PartitioningEqualAreas.tsx:489` and :626). The question is "Is the blue part 1/4 of the …?" Rewrite: "Equal parts?"
- **Key Idea** (`:614`, 15 words; over the grade-2 read-alone limit): "The same number of squares means the same area, even when the shapes are different." Rewrite: "Same number of squares, same area. The shapes can be different."

**E1-28 · Minor · "Lay 3 copies of the blue part" can mean 3 more**
- **Where:** `PartitioningEqualAreas.tsx:577` (hint `Lay ${n} copies of the blue part. Count on by ${p}.`).
- **Why:** the Watch counts the blue part as the first of the n ("Lay copies next to it: 3, 6, 9"). "Lay 3 copies" reads as 3 more, which gives 4 parts.
- **Rewrite:** `Make ${n} parts like the blue one. Count on by ${p}.`

### Shell and lists

**E1-29 · Minor · Home text and the stars line**
- **Where and why:**
  - `MG7_QuadrilateralsAndPartitioningLab.tsx:96`: "Draw one that is none of the kinds." The home page has not said what "the kinds" are.
  - `:120` and :339: "Solve each kind of problem 2 times …". In this lab "kind" is a math word (the 3 kinds).
- **Breaks:** traps §1 (labels must not reuse a math word).
- **Rewrite:**
  - "Draw one that is not a square, a rectangle or a rhombus."
  - "Solve each type of problem 2 times with no help."

**E1-30 · Polish · The lab title says "Partitioning"**
- **Where:** `MG7_QuadrilateralsAndPartitioningLab.tsx:95` and :435 (and the All Levels card).
- **Why:** "Partitioning" is never taught. Decision 11 dropped it from the unit titles for that reason.
- **Rewrite:** "Quadrilaterals & Equal Parts".
- **Needs Mr. Lee's decision:** this is the lab's name across the app.

**E1-31 · Minor · `vocabulary.md` is out of date**
- **Where:** `_planning/Grade-3/QuadrilateralsAndPartitioningLab/vocabulary.md`.
- **Fixes:**
  - "Square corner" is listed as known from MG5. It isn't (E1-05): move it to Unit 1.
  - Add "the 3 kinds" with its teaching line (E1-14).
  - Add "lopsided" (Test only; or remove it, E1-07).
  - Add "best name" (or remove it, E1-06).
  - Add "unit fraction" (title, E1-26).
  - Add "angle dot" / "corner dot" (E1-11).
  - Add "copies" ("lay copies", Unit 3).
  - Note "kind" vs. "type of problem" (E1-29).

## 4. What's working well

- Sentences are very short: the median longest sentence is 5–6 words, and none is over 15.
- Every fraction, ☐ and sign is spoken correctly ("one third", "blank"). No "?" mid-sentence, no "->", no slash words.
- Only fixed names get "his" / "her" (Leo, Ana, Maya). Pooled names are never followed by a pronoun. There are no homophones in the name pool.
- Singular and plural are handled everywhere a count can be 1 ("1 square corner").
- The Yes / No questions avoid true / false. The look-alike Practice uses one story for both answers (Unit 2).
- "Top number first" and "The bottom number tells the equal parts" match MG6.
- The Test prompts are one or two sentences, and the question comes last (except E1-17).

## 5. Out of my lane (for the curriculum checker)

- A "lopsided" quadrilateral can have a square corner, so the E1-07 answer of 0 isn't forced by the math.
- Unit 1 Test "rings" and "best name" are no-picture or untaught Test kinds with no matching Practice draws (E1-06, E1-08).
- Unit 3 Test `backWordsQuestion` draws a part of up to 5 squares. Practice `backProblem` only goes to 4.
- E1-01: once the giveaways are fixed, the typed follow-ups become real checks. Today they are mostly free points.

## 6. Guideline gaps (proposed text; not edited)

- **`checklist.md` → Giveaways row**, add: "A Yes / No problem's story and title read the same whatever the answer is. A story that changes with the answer teaches the answer (from MG7 Quadrilaterals, 2026-12-06; all grades)."
- **`grade-3.md` → Math words, "New in 3rd"**, add: "*square corner* (the grade-3 name for a right angle; teach it with a picture: 'It looks like the corner of a page.'). MG5 says *angle* for a corner; name the link once (from MG7 Quadrilaterals, 2026-12-06; grade 3)."
- **`math-language-traps.md` §1**, add a row: "kind / type: a sort of thing ('each kind of problem') vs. a shape category ('the 3 kinds'). In a classifying lab, use *type* for problem labels (grades 2–4)."
- **`checklist.md` → Also check**, add: "'Best' in a Test choice ('the best name') must be taught and practiced first, or the wrong choices must be false (from MG7 Quadrilaterals, 2026-12-06; all grades)."

## 7. What I could not check

- Real iOS speech: I ran `speakableText()` on 23 sample lines. They all read as intended. I did not use a browser harness, so the colored-span JSX lines were read from the code.
- Real students.
- Brute-force generator output: I read every template and every shape list (TURNED, RHOMBI, NONE, LOOKALIKE, ODD_WHOLES, CUTS) by hand instead. I did not re-run the round-0 brute-force script.
