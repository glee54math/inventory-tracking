# Vocabulary — MG4 Shapes and Fractions Intro

- **Level:** MG4 · **Lab:** Shapes and Fractions Intro (`ShapesAndFractionsIntroLab`) · **Grade:** 1 (K–2 band) · **Standards:** 1.G.1, 1.G.2, 1.G.3
- **Written:** 2026-12-02 (Step 8 build, while Mr. Lee was away); **updated 2026-12-02** after the round-1 and round-2 fixes (`_planning/reviews/MG4_ShapesAndFractionsIntroLab/anim-round-1-fixes.md`, `anim-round-2-fixes.md`); **updated 2026-12-03** after the full-lab review round 1 fixes (`round-1-fixes.md`). Unit order: 1 What Makes a Shape → 2 Build Shapes → 3 Halves and Fourths.
- **Assumes known from earlier labs:** `_planning/Grade-K/ShapesLab/vocabulary.md` (MK4, the lab in `LAB_NEEDS` for MG4): side, corner, closed, gap, turn, big / small, square, triangle, rectangle, circle, hexagon, cube, cone, cylinder, sphere, solid, flat, join, piece, build, on top. Through MK4: MK1's count, how many, more, the same.
- **Colors:** parts only, in Explore, Check and Practice; never in Tests. Sides orange, corners violet, cut parts / pieces blue and orange. Shape names stay plain.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to `src/pages/math-levels/MG4/ShapesAndFractionsIntroLab/`.

## Unit 1: What Makes a Shape

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| side / straight side | Watch "Count the sides. 1. 2. 3. 3 straight sides." (`diagrams/MovingPictures.tsx` StillTrianglePlayer) | Explore, CFU 1 and 4, Practice ("How many straight sides does it have?"), Test | orange; on help the sides light one at a time with numbers (C1-03) |
| corner | Watch "One corner opens. There is a gap." (OpenCornerPlayer) | Explore tab, CFU 3 | violet |
| closed / not closed / gap | Watch "There is a gap. It is not closed. It is not a triangle." | Explore tab, CFU 3, Practice "Is that right?" and Sort (open triangles), Test Q3 and Q6 | gap from MK4 |
| bent / not straight | Watch "One side bends. This side is not straight." | CFU 2 and 3, Practice, Test | one idea: *bent* + *not straight* (no *curved*) |
| still a (shape) / it is still a triangle | Watch "Turn it. Make it big. Make it red. It is still a triangle." | Explore, CFU 1 follow-up praise | never inside a question ("Is it still a…?" removed, E1-08) |
| What shape is it? | CFU 1 follow-up "What shape is it?" (the voice reads the buttons after it; round 2 E2-30) | CFU, Test Q5 | Check prompts no longer say their choices: the shared Check reads the buttons |
| 4 sides, all the same / 2 long sides and 2 short sides | Sentences always say "4 sides, all the same" and "2 long sides and 2 short sides" (Practice help, CFU, Test Q7–Q9); short help labels "4 same sides", "2 long, 2 short" | Practice, Test | one form each (E2-43); no *length*; replaces "square corners" (never taught; E1-09) |
| color / size / turn | Explore controls ("Turn it" button, no degrees shown, E1-08); CFU 4 "What makes it a triangle: 3 straight sides, its color, or its size?"; show: "Color and size do not matter. 3 straight sides, closed. That makes a triangle." (E1-02) | all | the lab's red is a real red |
| 3 straight sides, closed / It is closed. | The triangle rule says *closed* every time: CFU 4, Practice, Test ("3 straight sides. It is closed.") (E1-02) | all | a rule names every taught part |
| What can change? It is still a (shape). / How it is turned / The sides / The corners | Test Q4 choices "The color" / "The size" / "How it is turned" vs "The sides" / "The corners" (E1-04) | Test | replaces "Its turn" |
| Go all the way around. Is any part straight? | Circle hint, CFU and Practice (E1-07) | CFU, Practice | used instead of *edge* |
| Shape A … E (letters) | Sort pictures and Unit 3 "Look at shapes A and B."; spoken "ay" for a lone A (E1-09, `shared/tts/mathSpeech.ts`) | Practice, Test | |
| What shape did you build? | Practice build step 2, a name pick (C1-04) | Practice | |
| build / sticks / ball | Practice "Use sticks." "Build a shape. It has 3 straight sides. Close it all the way around." (all three targets alike, E3-49; any closed 3-stick loop counts, C3-53) Hint "Join ball to ball, all the way around." (MK4's stick builder) then "How many sticks did you use?" | Practice | 1.G.1 build; the shape is named by its sides (C2-40) |
| Sam says: "This is a square." | Practice "Is that right?", Test Q3 | Practice, Test | right claims are positive; "not" only in Sam's wrong claims (E2-40) |

## Unit 2: Build Shapes

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| join / make a (shape) | Watch "2 triangles make a square." (`shared/anim/ShapePlayers.tsx` ComposePlayer) | Explore, CFU 2, Practice, Test | |
| outside sides | Watch "Count the outside sides: 1 … 4"; CFU 1 (house: 5) | CFU 1, Practice "Different parts" and "Can they make it?", Test Q10 | the line inside is not an outside side |
| the same rectangle, 2 ways | Watch "2 squares make a rectangle. 2 triangles make the same rectangle." Line: "One rectangle, 2 ways." (TwoWaysPlayer) | CFU 3 follow-up ("Ana made the second one with 2 squares."), Test Q6 | |
| house / tall house | Watch tab "A house": "A square and a triangle. The square slides in. The triangle goes on top. They join. A house. Count the outside sides. 1 … 5." (HousePlayer) | CFU 1, CFU 2 (Look here → the house), Practice, Test | square + triangle; rectangle + triangle (picture words) |
| half circle / 4 of these | Watch tab "Half circles": "A half circle. Another half circle. They slide together. 2 half circles make a circle. Now 4 parts. 1. 2. 3. 4. 4 of these parts make a circle too." (HalfCirclesPlayer; count aloud C3-59, wording E3-52) | Practice "Same parts" ("Half circles"; "How many parts make this circle?" then "How many of these parts make a half circle?" (2), C3-56), Test Q1 / Q2, Key Idea | 1.G.2 (C2-39, decided while Mr. Lee was away); the 4-part piece is shown, never named *quarter circle* |
| part / parts | Practice "Look at part 1 and part 2." (numbered on Show me); Test "Look at one part. Then look at the other part." (no numbers on Test pictures, E2-41) | Practice, Test | *piece* is MK4's word for building blocks; MG4 says *part* |
| Same parts / Different parts | Practice kind names (were "Same pieces" / "Mixed pieces", E1-10) | Practice | *part*, not *piece* |
| Make this (shape). Tap a shape, then a box. / You made it! | Practice build step for "Same parts" (2-part shapes) and "Different parts" (C1-06); miss: "Not yet. These 2 do not fit." | Practice | *box* here means the drop slot |
| Look at this (shape). You will build it. / …build it with 2 shapes. | Practice "Same parts" / "Different parts" stories (round 3 C3-02 / E3-34: the story no longer limits the pair). Wrap-up names the built pair and says *same* / *different* only when true: "2 triangles make this square. Both parts are the same shape." / "A square and a triangle make this house. They are different shapes."; when the picture shows other parts: "2 triangles make it too. This one has 2 rectangles." (C3-01) | Practice | |
| Look at the line inside. What are the 2 parts? / The parts are … | Unit 2 Test Q1 and Q3, Module Test (round 3 C3-01: asks about the drawn parts) | Test | was "Which 2 shapes make this …?" |
| Watch. (parts) make the (shape). | Build Show me (round 3 C3-03) | Practice | |
| You made it! (pair) make it too. | Build step, when the student used another true pair (round 2 C2-01) | Practice | |
| Look at the big shape. Find 2 shapes that fill it. | Build hint (round 2 E2-32) | Practice | |
| Is it the same? / Is the second one the same (shape)? / First, Second | Practice "2 ways" kind (C1-07): "Look at Ana's shapes. The first one is a …" then "How many parts make the second one?" | Practice, Test Q6 | "Look at the outside, not the lines inside." |
| These 2 do not fit. / Put them on the shape. Look for gaps. | Practice "Can they make it?" No explain and hint; Test Q5 (E1-11) | Practice, Test | |
| 2 of these parts make a half circle. | Watch tab "Half circles" last step, top half ringed (C1-09) | Explore, Practice | |
| Can these 2 shapes make it? | Practice "Can they make it?", Test Q5 | | Yes / No |
| solid / on top / bottom / tower | Watch "A rectangular prism. A cone comes down. The cone sits on top. A rectangular prism and a cone make a tower." (round 2 C2-02 / E2-25); Show me labels *top* / *bottom* | Explore tab, CFU 4, Practice "Towers" ("How many solids make this tower?" 2 or 3; then "Build this tower. Tap the bottom solid first.", C1-06), Test | *solid* (not *shape*) in tower questions |
| rectangular prism | Watch "A tower" tab opens on it alone: "A rectangular prism." (round 2 C2-02 / E2-25); the sandbox opens with it at the bottom | Explore, Practice, Test | not *box* (Unit 2 uses *box* for the drop slot) |

## Unit 3: Halves and Fourths

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| cut / part | Watch "A square. Cut it down the middle. Pull the parts apart." | all | the square is whole until the cut |
| equal parts / the same size / not all the same size | Watch "They match. 2 equal parts." / "They do not match."; 2 parts: "One part is bigger. They are not the same size." (E1-13) | all | "not all the same size" when only some parts differ |
| match / do not match / put one part on the other | Watch "Put one part on the other part. They match." | Explore, CFU Look here ("Look here. Put one part on the other. See if they match.", E1-21) | one verb: *put* (no *lay*) |
| halves / a half / half of the square | Watch "2 equal parts. They are halves. Each part is half of the square." | all | blue in the more-parts tab |
| fourths / a fourth / a fourth of | Watch "4 equal parts. Fourths."; Now you try "Each part is a fourth of the circle." | all | orange in the more-parts tab |
| quarters | Watch "4 fourths make the whole square. We also say 4 quarters." | Explore tab, carousel line, Key Idea, Practice explain (all "We also say 4 quarters."); Test Q5 "We also say a quarter." | 1.G.3's word, taught as a second name only (Mr. Lee decision 2 while away); one form (E2-42) |
| the whole (shape) | Watch "2 halves make the whole square." / "4 fourths make the whole square." | Explore, Key Idea, Practice compare ("How many halves make the whole?"), Test Q9 | |
| What is each part? (A half / A fourth) | CFU follow-ups, Practice, Test Q2 and Q5 ("The parts are equal. What is each part?"); the voice reads the buttons after the question (round 2 E2-30, round 3 E3-35) | | no prompt says its choices; "Which one has equal parts?", "Which part is bigger?" alike |
| Same size | Check Q4 button, with "A half" / "A fourth" (round 3 E3-36) | CFU | was "The same" |
| The cuts can be different. / The other has big and small parts. | "Do both have fourths?" hint and lines (round 2 E2-29), Practice and Test Q7 | Practice, Test | *cut* from "Move the cut" |
| More parts make smaller parts. | Watch (SmallerPlayer) "The fourth is smaller. More parts make smaller parts." | Explore tab, CFU 4 praise, Key Idea, Practice wrap-up | one form everywhere |
| cover / How many fourths cover a half? | Watch (SmallerPlayer) "Put a fourth on a half. The fourth is smaller. Put on one more fourth. 2 fourths cover the half." | Practice compare (hint "Put a fourth on the half. Put one more fourth on the half."; "Look at the shape with halves. Count its parts.", E1-14), Test Q9, Key Idea | answer 2 (C2-46 / E2-44) |
| Move the cut | Explore "Now you try" control, ◀ ▶ with no number (E1-08) | Explore | was "How uneven" |
| Which one has equal parts? / Do both have fourths? / Two squares. Each one has 4 parts. | Practice "Equal parts" step 1 (C1-15); Practice "Same size?" two squares (C1-16), Test Q7 (E1-15) | Practice, Test | |
| Yes. They are halves. / No. They are not halves. (fourths alike) | Practice "Same size?" step 2; Test Q3, Q6, Q10; Module Test | Practice, Test | the same two buttons in both cases, so no button gives the answer (C3-50) |

## Shell / all units

| Word or phrase | Where | Notes |
|---|---|---|
| Check for Understanding | the Explore button | the shared name (was "Quick Check") |
| Tap again to clear all stars | progress reset | *tap*, not *click* (iPad) |
| Learn what makes a shape. Build new shapes. Cut shapes into equal parts. | hero | |

## Words this lab avoids on purpose

*piece* (Unit 3: *part*), *slice*, *quarter circle* (the 4-part piece is shown, never named), *length*, *ringed*, *square corner*, *curved*, *lay*, *uneven*, *compose / decompose*, *attribute*, *true / false*, *NOT* questions, *Quick Check*, *edge* ("go all the way around" instead, E1-07), *pizza* (removed: "Two circles, the same size.", E1-22), *Its turn* (E1-04), *box* for a solid.

## Findings

- Round 1 (2026-12-02): E1-03 / E1-09 / E1-14 / E1-20 / E1-21 / E1-22 / E1-26 / E1-27 / E1-31 fixed as above. 1.G.2 names half-circles and quarter-circles; they are not in the lab now (decision 3 while Mr. Lee was away) — a later round could teach them with a picture.
- Round 2 (2026-12-02): half circles are back, taught in the "Half circles" Watch tab (C2-39, decided while Mr. Lee was away); E2-39 / E2-40 / E2-41 / E2-42 / E2-43 / E2-44 / E2-47 / E2-48 as above; added *stick*, *ball*, *house / tall house*, *cover*, *top / bottom*.
- Round 3 (2026-12-02): E3-49 (build sentences), E3-52 (4-part circle wording), E3-53 (*pizza*), C3-50 (Yes/No button wording), C3-56 (half-circle count), Towers title, "A rectangle has 4 sides.", "This is a square. It has 4 sides, all the same."
- Full-lab round 1 (2026-12-03): E1-02 (*closed* in the triangle rule), E1-04, E1-07, E1-08 (no numbers on controls), E1-09 (lone letter A spoken "ay"), E1-10 (*Same parts* / *Different parts*), E1-11, E1-13, E1-14, E1-15, E1-21, E1-22 (no *pizza*); added *rectangular prism*, the "2 ways" kind (*First* / *Second*), build steps ("Make this …", "These 2 do not fit."), "What shape did you build?".
- Full-lab round 2 (2026-12-03): *rectangular prism* taught in the Watch "A tower" tab (C2-02 / E2-25); Check prompts drop their spoken choice lists (E2-30); E2-26, E2-27 ("The second one is a rectangle."), E2-28 (wrap-ups: verdict, count, reason), E2-29 (*cuts*, "have fourths"), E2-31, E2-32, E2-33 ("We also say 4 quarters." everywhere).
- Full-lab round 3 (2026-12-03): C3-01 (Test asks "What are the 2 parts?"), C3-02 / E3-34 (stories don't limit the pair; wrap-ups name it), C3-03 ("Watch. … make the …"), C3-04 (sandbox house takes a rectangle body), E3-35 (no spoken choice lists in Practice/Test prompts), E3-36 ("Same size").
