# Vocabulary — MG5 Shapes & Equal Shares

- **Level:** MG5 · **Lab:** Shapes & Equal Shares (`ShapesAndEqualSharesLab`) · **Grade:** 2 · **Standards:** 2.G.1 (Unit 1), 2.G.2 (Unit 2), 2.G.3 (Unit 3)
- **Written:** 2026-12-04 at the round-0 build (approved mockup + `reviews/MG5_ShapesAndEqualSharesLab/decisions-2026-12-04.md`). **Updated:** 2026-12-04, round 1 fixes (`reviews/MG5_ShapesAndEqualSharesLab/round-1-fixes.md`) and round 2 fixes (`round-2-fixes.md`). Unit order: 1 Name a Shape by Counting → 2 Rows and Columns of Squares → 3 Equal Shares: Halves, Thirds, Fourths.
- **Assumes known from earlier labs** (MG4 Shapes & Fractions Intro, the lab's LAB_NEEDS; MG2, MG5 Even/Odd & Arrays): side, corner, triangle, square, rectangle, circle, cube, halves, fourths, quarters, the whole, part, equal parts, match, "More parts make smaller parts.", add, +, =, in all, rows of 5, count on. *Row* and *column* are taught again here (Unit 2 Watch), so Unit 2 does not need Even/Odd & Arrays first.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths are relative to `src/pages/math-levels/MG5/ShapesAndEqualSharesLab/`. Colors (decision 5): Unit 1 sides orange `<B>`, angles violet `<C>`, faces blue `<A>`; Unit 2 rows blue `<A>`, columns orange `<B>`, the total violet `<C>`; Unit 3 each share its own color (blue `<A>`, orange `<B>`, green `<G>`, pink `<Pk>`), and "a half", "a third", "a fourth" take the color of the share they name. No colors in Tests.

## Unit 1: Name a Shape by Counting (`units/ClassifyingShapesByAttributes.tsx`, `diagrams/scenes1.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| side / sides | Watch "Count to name it" step 3: "Count the sides: 1, 2, 3, 4, 5." (orange, numbered one at a time) | all | From MG4 |
| angle / angles | Watch "Count to name it" step 4: "A corner is called an angle." (said once, decision 1); step 5 counts them | all | "corner" is said only in that line. Unit 3 says "from one angle to the other" (round 1, SHE1-28), not "corner to corner". |
| start at the dot, go around once | Watch "Count to name it" step 2 | Check Q1–Q2 nudges, Practice hints, Key Idea | |
| triangle, quadrilateral, pentagon, hexagon | Watch "Count to name it" step 6 (pentagon), "Does it look like one?" (hexagon), "Draw it" (quadrilateral) | all | *quadrilateral* is new for grade 2. The Key Idea no longer lists the names with their counts (round 1, SHC1-01). |
| points in (an angle that points in counts too) | Watch "Does it look like one?" step 5 (ringed): "This angle points in. It counts too." | Check Q2 (and its twin), Practice "Name the shape" (about 1 in 4 shapes point in, round 1) and "Is Sam right?", Test Q2 | Round 1 (SHE1-07): "dent" is no longer said or shown anywhere; picture labels say "A shape with an angle that points in". |
| The count tells the name, not the look. | Watch "Does it look like one?" last step | Practice wrap-ups, Key Idea | |
| lopsided ("It looks lopsided. Its sides are not the same length.") | Watch "Draw it" step 7: "It looks lopsided. Its sides are not the same length." (round 3, SHE3-02: "length" added) with its short and long sides named on the picture (round 1, Mr. Lee's word call: explained once; round 2, SHE2-01 lead call: no "not even", since "even" is a number word in MG5 Even/Odd) | Watch only (the Check Q3 Look here jumps there; its line is "Count the angles, not the look."); Practice picture label "A lopsided shape" (not read aloud) | |
| face / faces, pair, front / back / top / bottom / left / right | Watch "A cube": "The flat parts of a cube are called faces." then counted 1 to 6 in pairs order (decision 8) | Check Q4, Practice "A cube" ("Which face makes a pair with the top face?"; round 1, SHE1-08 replaced "goes with"), Test | |
| have numbers, how many more faces, the new faces ("2 faces have numbers. How many more faces?") | Practice "A cube" picture: the faces with numbers stay blue; the new faces light violet and are counted from 1 ("Count the new faces. Top: 1. Bottom: 2. … 4 more.") | Practice "A cube", Test Q7 / Module Q5 (half the time) | Round 1 (SHE1-02 / SHC1-09): replaces the passive "2 faces are counted." Round 2 (SHC2-01, lead call): "Count on." dropped from the prompt; the count ends on the answer. Round 3 (SHC3-01 / SHE3-05): the hint is "Count the faces that are not blue. Count the faces you can't see too." and only the faces still to count are outlined in violet; reasons: "6 is all the faces. Count only the new faces.", "2 faces have numbers. Count the faces that are not blue.", "Count only the faces that are not blue. Some are at the back." ("blue" = the faces with numbers; colors known from Unit 1). |
| solid shape | Watch "A cube" step 1 | Watch only | |
| dot, tap the dots, join the dots, straight sides | Watch "Draw it" steps 2–3; Now you try; Practice "Draw a shape" | U1 | Practice says "Tap" (round 1, SHE1-10); the Watch still says "Put 4 dots first." |
| Dot N is not an angle. It is in a line. / Dot N is on a side. Sides meet only at the angles. / The sides cross. Tap Start over. | Dot grid feedback; the named dot gets a violet ring (in a line, and on a side) | Now you try, Practice "Draw a shape" | Round 1 (SHC1-07, SHC1-16); round 2 (SHE2-02 / SHE2-03): the dot is named by its number. |
| Tap one dot for each angle. | Practice "Draw a shape" when the student picked the name (the number is theirs to find; the counter shows "3 dots", not "3 of 5") | Practice | Round 2 (SHC2-08) |
| same length (all sides the same length), the same mark on each side, count the spaces | Watch "Draw it" step 5: tick marks on the square's 4 sides, "Count the spaces on each side: 3, 3, 3, 3. Same marks mean the same length." (round 3, SHC3-06 / SHE3-03; was "Each side has a mark. All the sides are the same length."); Practice "Angles and sides" Show me end: "Each side of shape A has the same mark. All its sides are the same length."; step 7 names the lopsided one's short and long sides | Practice "Angles and sides" (its Show me ends on tick marks on the right shape), Test Q10 | *length* known from Measurement. Round 2 (SHC2-04): now shown in a Watch. |
| Angles and sides (Practice title) | — (a title naming the two things to look at) | Practice | Round 2 (SHE2-12, lead call): was "Two rules"; "rule" was never taught. |

## Unit 2: Rows and Columns of Squares (`units/PartitioningRectangles.tsx`, `diagrams/scenes2.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| row (goes across) | Watch "Rows and columns" step 2: "Cut it into 3 rows. A row goes across." (blue lines draw) | all; Practice "Add the rows" picture draws now ask "How many rows?" half the time (round 1, SHC1-13b) | |
| column (goes up and down) | Watch "Rows and columns" step 3 (orange lines draw) | all | |
| same-size squares | Watch "Rows and columns" step 1 "Cut this rectangle into same-size squares." | all | |
| add the rows (running totals 4, 8, 12) | Watch "Rows and columns" steps 4–7; "4 + 4 + 4 = 12" | all | Never counted by ones |
| lay one part on the next one, it fits / it does not fit, look for a gap | Watch "Not the same size" steps 2 and 5 ("This rectangle has 8 parts." — round 1, no passive) | Check Q2, Practice "Same size?", carried to Unit 3 | "Look for a gap." is the retry line (round 1, SHE1-04 / -14) |
| move the column lines (so the parts are the same size) | Watch "Not the same size" step 4 | Check Q2 step 2, its Look here | Round 1 (SHE1-15): "parts", not "squares", until the lines move |
| edge, the middle squares count too | Watch "The middle counts" steps 2–3 | Check Q3 why, Practice diagnose | |
| in each row, how many rows | Watch "How many rows?" | Check Q4, Practice "How many rows?", Test | |

## Unit 3: Equal Shares: Halves, Thirds, Fourths (`units/EqualSharesOfCirclesAndRectangles.tsx`, `diagrams/scenes3.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| equal shares | Watch "Thirds of a circle" step 1: "Equal parts are called equal shares. Cut 3 equal shares." (bridge line, decision 2) | all | Not-equal pieces are always "parts". Round 1: "This circle has equal shares." (no passive) |
| pull the shares apart | Watch "Thirds of a circle" step 2 ("Pull them apart: blue, orange, green.") | Check Q1 / Q4 Look here | Round 1 (SHC1-18): the example is 5 steps now, not 8 |
| thirds, a third | Watch "Thirds of a circle" step 4: "3 equal shares are thirds. Each share is a third." with a small stacked 1 over 3 (decision 4, not read aloud) | all | No fraction numbers anywhere else |
| 3 thirds make the whole circle | Watch "Thirds of a circle" step 5 | Check Q4, Practice "Which is bigger?", Test ("How many thirds make the whole circle?", round 1 SHE1-22) | |
| halves, a half; 2 halves make the whole square | Watch "Same size, new shape": "2 parts" until "It fits. Same size. They are halves." then "2 halves make the whole square." (round 1, Mr. Lee's word call + SHC1-19); "Which is bigger?" step 1 | all | From MG4 |
| fourths, a fourth (quarters); 4 fourths make the whole rectangle | Watch "Which is bigger?" step 3: "This one is cut into fourths. We also say quarters. 4 fourths make the whole rectangle." ("quarters" said once, decision 3) | all (only "fourths" after that) | "quarter" is also a coin in Measurement |
| cut down the middle / from one angle to the other, turn the small part | Watch "Same size, new shape" steps 2–6 | Check Q3, Practice "Same size, new shape" | Round 1 (SHE1-28): "from one angle to the other" replaces "corner to corner" |
| Equal shares can have different shapes. | Watch "Same size, new shape" last step | Check Q3 praise, Practice | |
| not thirds (3 parts, not the same size) | Watch "Not thirds" | Check Q2, Practice "Equal or not?", Test | |
| bigger / smaller, covers only part of, covers more | Watch "Which is bigger?" steps 4–5 ("A third covers only part of a half."; "A fourth is smaller than a third.") | Check Q4 (wrong line "Which one covers more?"), Practice "Which is bigger?" / "Which is smaller?" (round 1, SHC1-10; round 2, SHC2-10: the Show me caption answers the word asked), Test | Round 2 (SHE2-10): "smaller still" replaced. |
| More shares make smaller shares. | Watch "Which is bigger?" last step | Check Q4, Practice, Test explain | |
| cut into halves / thirds / fourths | Watch "Which is bigger?" ("This one is cut into halves.") | Practice "Which is bigger?" story, "Are both squares cut into halves?" | Kept only where it names the cut (Mr. Lee's word call, round 1) |
| What is each share? | Check Q1, Practice "Name the share", Test | U3 | Round 1 (SHE1-33): replaces the unfinished "Each share is …" |
| pizza, pie, cake, sandwich | Check Q4 (pizza); Practice "Which is bigger?" | U3 | Context words only. "Two pizzas, the same size." (round 1, SHE1-03: no "two same pizzas"). Round 2 (SHE2-04): each keeps its own plural ("sandwiches"); the story says "One is cut into … The other is cut into …" (SHE2-14). |

## Shell / all units

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Key Idea | Shell, above the tabs | Explore and Practice only | Round 1 (Mr. Lee, all labs): hidden while a Unit Test is open (`lab-base.css`). Its text states the method, never a fact a question asks. |
| Mixed, stars, Try one like it | Shell / StepProblem | Practice | Same as every MG5 lab |

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| vertex, vertices | angle (counted), "A corner is called an angle." | Decision 1 |
| quarters (after the one bridge line) | fourths | Decision 3 |
| 1/2, 1/3, 1/4 (fraction numbers) | a half, a third, a fourth (words) | Not yet in grade 2; one stacked 1 over 3 in the Thirds Watch only (decision 4) |
| dent | points in | Round 1, SHE1-07: never taught |
| goes with | makes a pair with | Round 1, SHE1-08 |
| two same squares / pizzas | Two squares. They are the same size. | Round 1, SHE1-03: not standard English |
| is cut into parts / are counted (passive) | has equal shares, Look at the parts of …, have numbers | Round 1, SHE1-02 (grade 2: no passive). "cut into halves" kept where it names the cut |
| a whole (no picture) | the whole circle | Round 1, SHE1-22: heard as "a hole" |
| not even (for lopsided) | Its sides are not the same length. | Round 2, SHE2-01: "even" is a number word in MG5 Even/Odd |
| smaller still | smaller than a third | Round 2, SHE2-10: "still" read as "not moving" |
| rules ("Two rules") | Angles and sides | Round 2, SHE2-12 |

## Findings

- Round 1 (2026-12-04): "dent", "goes with", "two same …" and "corner to corner" removed; "lopsided" explained once; the Key Idea no longer prints answers and is hidden on Tests.
- Round 3 (2026-12-04): "spaces" (the gaps between dots on a side) used once in the "Draw it" Watch; "the faces that are not blue" replaces "the faces with no number"; Practice "Draw a shape" stories name the thing first ("Count the angles of a pentagon. Then draw it." / "Name the shape. Then draw it."), no "it" before a noun; Unit 2 Check Q2 Yes twin is 2 rows of 5.
- Round 2 (2026-12-04): "same length" is now shown in the "Draw it" Watch (tick marks), so nothing is used before it is taught. "not even", "smaller still" and "Two rules" removed; "covers more" listed.
