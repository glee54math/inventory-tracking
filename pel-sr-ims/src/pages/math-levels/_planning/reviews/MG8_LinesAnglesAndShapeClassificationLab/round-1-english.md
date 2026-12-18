# MG8 Lines, Angles & Shape Classification: English check, round 1

- **Lab:** MG8 Lines, Angles & Shapes (`MG8_LinesAnglesAndShapeClassificationLab`), round 1 (first full English review, after the round-0 rebuild of 2026-12-17)
- **Date:** 2026-12-17
- **Grade assessed:** 4 (4.G.1, 4.G.2, 4.G.3), limit 18 words a sentence. Text a student reads alone also checked against **grade 3** (15 words, passive and relative clauses kept rare).
- **Audience:** students working at grade-4 level, any age, alone on an iPad, read-aloud on.
- **Files read:** the shell, all 5 unit files and their Tests, `ModuleTest.tsx`, `diagrams/` (every Watch caption, show-it caption and drawing message), `lib/`, plan.md, vocabulary.md, round-0-build.md, MG7 Quadrilaterals vocabulary.md (for "corner checker" / "card").
- **Script:** `node scripts/english-check.cjs --grade 4 …`: 529 strings, **0 over 18 words** (median longest sentence 5–7 words), 5 flags, all false positives ("At which vertex…" is a question word; "Look at the N." is "the letter H").
- **Voice:** `speakableText()` run on samples (esbuild bundle); one browser pass (headless Edge, speech stubbed) of the Unit 3 Now you try. Screenshots in `screenshots/round-1/`.

## 1. Verdict

**Not ready: 0 Blocker, 7 Major.** Sentences are short and plain everywhere; the problems are word meanings, not length. The biggest one: this lab teaches *right angle* and *right triangle*, but it also praises a right "No" with **"Right!"** and asks "Mia says … Is she right?" ("Right! She is not right."), so "right" means two things on the same screen. Close behind: *close* used for both "shut" and "near", *neither* used as an answer but never taught, two hints that point at things the picture does not have ("the blue line's steps", "count the squares along each side" on slanted sides), and side names like "AB" / "DA" that the voice reads as plain text.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | OK ("tell apart") | n/a | Strong | Strong |
| Unit 1 Points, Lines, Rays & Angles | Strong (0%) | OK | Weak ("Right!", "close", "card") | n/a | OK (tally silent) | Strong |
| Unit 2 Parallel & Perpendicular | Strong (0%) | OK ("1 squares", neither/nor) | Weak ("neither", "steps") | n/a | Weak (AB, DA) | Strong |
| Unit 3 Classifying Triangles | Strong (0%) | Weak (a/an) | OK ("full name") | Strong (Mia claim) | OK | Strong |
| Unit 4 Classifying Quadrilaterals | Strong (0%) | OK ("At least how many") | OK ("rule", "squares") | n/a | Weak (AB, DA in hints) | Strong |
| Unit 5 Lines of Symmetry | Strong (0%) | Strong | OK ("Picture folding") | n/a | Strong | Strong |
| Module Test | Strong (0%) | OK | inherits E1-09, E1-16, E1-18 | n/a | inherits E1-02 | Strong |

(The lab has no story word problems; the only "claim" item is Unit 3 Check Q4.)

## 3. All findings

Paths are relative to `src/pages/math-levels/MG8/LinesAnglesAndShapeClassificationLab/` unless they start with `src/`.

### Whole lab

**E1-01 · Major · Needs Mr. Lee's decision. "Right!" (correct) next to "right angle" (90°).**
- **Where:** the praise for a right "No" in 13 places, plus the Unit 3 claim question and the drawing praise:
  - `units/PointsLinesRaysAngles.tsx:184` Check Q2 "Right! It is not a right angle." and `:579` Practice "Right! Angle 2 is not a right angle."
  - `units/ParallelPerpendicular.tsx:113`, `:416` "Right! They are not parallel."; `:480` "Right! They do not make a right angle."
  - `units/ClassifyingTriangles.tsx:204` Check Q4 **"Mia says this triangle is equilateral. Is she right?"** and `:211` **"Right! She is not right. It is not equilateral."**; `:460`; `:499` "Right! It is not a right triangle."
  - `units/ClassifyingQuadrilaterals.tsx:368`, `:399`, `:451`
  - `units/LinesOfSymmetry.tsx:150`, `:363`
  - `diagrams/drawSteps.tsx:114` "Yes! That is right." (shown after drawing a perpendicular line, too)
  - `diagrams/scenes1.tsx:180` work line "almost right is not right" (Unit 1 Watch tab "Almost a right angle")
- **How often:** every "No" answer on a Yes / No step in every unit (about half of all Yes / No steps), and once per Unit 3 Check.
- **Breaks:** grade-4.md → Watch for ("**Right** angle vs. right side vs. correct answer"); math-language-traps.md §1 (right, grade 4). In Unit 3 the question before Mia is "Is this a right triangle?", so "Is she right?" can be heard as "is it a right one".
- **Why it needs a decision:** the house rule (checklist §3 "Strategy steps", memory "Yes/No follow-ups") says a right "No" is praised with "Right!". In a lab whose topic is the right angle, the two rules collide.
- **Rewrite (recommended, this lab and MG8 Angles & Protractor only, grade 4 up):** praise a right "No" with **"Correct!"**: "Correct! It is not a right angle." The claim question: **"Mia says this triangle is equilateral. Do you agree with Mia?"** → No → "Correct. It is not equilateral." The drawing praise: "Yes! Your line works." The work line: "almost square is not a right angle".

**E1-02 · Major (needs a real-iPad listen). Side names are read as plain words.**
- **Where:** `units/ParallelPerpendicular.tsx:196–208` (Check Q3 "Which side is parallel to AB?", buttons BC / CD / DA), `:541–545` (Practice "Parallel sides"), `units/ParallelPerpendicularTest.tsx:102, 121` (Test and Module Test), `units/ClassifyingQuadrilaterals.tsx:98, 100, 181, 217–219` ("Check AB with CD. Then check BC with DA."), `diagrams/scenes2.tsx:217–231`. Two-letter names in Unit 1 too: "line segment EF", "ray PQ" (`diagrams/figDraw.ts:52`).
- **What the voice gets:** `speakableText("Which side is parallel to AB?")` → `"Which side is parallel to AB?"` unchanged; `"DA"` → `"DA"`. `mathSpeech.ts` spells a lone capital "A" as the letter (`eigh`), but a 2-letter capital word is passed through. Voices may say "ab", "da", "ad" (as in an advert) or "ef".
- **How often:** 2 questions in every Unit 2 Test sitting, 1 in the Module Test, every "Parallel sides" Practice draw, 3 of 4 Unit 4 Check nudges.
- **Breaks:** math-language-traps.md §8 (a capital letter as a name is spoken oddly; "Picture A").
- **Rewrite:** keep "AB" on screen, but give every side name a spoken form with the letters apart ("A B"), e.g. `data-tts-say="side A B"`, or add one rule to `mathSpeech.ts`: a 2-letter all-capital word made only of point letters is spelled letter by letter. Say "side AB" in prompts ("Which side is parallel to side AB?") so the listener knows a name is coming.

**E1-03 · Minor. "Tell … apart".**
- **Where:** shell `MG8/MG8_LinesAnglesAndShapeClassificationLab.tsx:99` "Tell lines, rays and angles apart."; `units/PointsLinesRaysAngles.tsx:756` goal "Tell a line segment, a ray and a line apart."
- **Breaks:** english-learners.md → What hurts (phrasal verbs; "tell apart" is listed).
- **Rewrite:** "Name lines, rays and angles." / "Name a line segment, a ray and a line. Check if an angle is acute, right or obtuse."

### Unit 1: Points, Lines, Rays & Angles

**E1-04 · Major. "Close" means "shut" and "near" in the same unit.**
- **Where:** Now you try button **"Close it"** (`units/PointsLinesRaysAngles.tsx:356`, means turn the ray in); Watch "**Close the ray.** It lands inside the card." (`diagrams/scenes1.tsx:137`); Watch tab "**Close is not a right angle.** It is a little smaller." (`diagrams/scenes1.tsx:178`); Look here "Look here. **Close is not a right angle.**" (`units/PointsLinesRaysAngles.tsx:53`); every "Right angle?" Practice wrap-up "2 right angles. **Close is not a right angle.**" (`:609`); Test "It is close, but not a square corner." (`units/PointsLinesRaysAnglesTest.tsx:98`).
- **Breaks:** math-language-traps.md §1 and §2 (the voice has to guess between /kloʊz/ and /kloʊs/; "Close is" looks like the verb). "Close" as the subject of a sentence is also not standard English.
- **Rewrite:** keep "Close it" / "Open it" on the buttons (verb), and never use the adjective. Watch: "Turn the ray in. It lands inside the card." Tab and Look here: "**Almost square is not a right angle.** This one is a little smaller. It is acute." Wrap-up: "2 right angles. Almost square is not a right angle." Test: "No. It looks square, but the corner is not square."

**E1-05 · Minor. "The card" is never linked to "the corner checker".**
- **Where:** `diagrams/scenes1.tsx:137, 145, 186` (Watch); `units/PointsLinesRaysAngles.tsx:52` (Look here "The ray is outside the card."), `:193–194`, `:584–585`, `:604` ("Look for a gap at the card.").
- **Breaks:** english-learners.md (several words for one idea); grade-3.md → "A renamed part gets one linking line". MG7 linked them ("This card has a square corner… We call it the corner checker"), but this lab can be a student's first.
- **Rewrite:** either say "the checker" everywhere ("The ray lands inside the checker.", "Look for a gap at the checker."), or add one linking line in the Watch frame `right` (`scenes1.tsx:125`): "The corner checker is a card with a square corner."

**E1-06 · Minor. Draw it prompt says "an arrow at each end that keeps going" for every figure.**
- **Where:** `units/PointsLinesRaysAngles.tsx:717` "Tap P and Q. Then add an arrow at each end that keeps going." (also shown for a line segment, which gets no arrow; "that keeps going" can attach to "arrow").
- **Breaks:** grade-4.md → Grammar (relative clause is fine, but here it is ambiguous); checklist "Text vs. picture".
- **Rewrite:** match the Test (`PointsLinesRaysAnglesTest.tsx:188`): "Tap P and Q. Then add any arrows it needs."

**E1-07 · Minor. Now you try tallies read their checks as nothing.**
- **Where:** `units/PointsLinesRaysAngles.tsx:383` "Acute ✓ · Right ○ · Obtuse ○" is spoken "Acute Right Obtuse"; same pattern `units/ParallelPerpendicular.tsx:353`.
- **Breaks:** checklist §3 "Signs used as answers are silent in speakableText".
- **Rewrite:** give each mark a word: "Acute: done. Right: not yet. Obtuse: not yet." (or `data-tts-say` with those words).

**E1-08 · Polish. Small caption fixes.**
- `diagrams/scenes1.tsx:290` "A ringed dot is an end." → "A dot with a ring is an endpoint."
- `units/PointsLinesRaysAngles.tsx:692` "They join." → "The dots join."
- `diagrams/scenes1.tsx:137, 145` "The angle is smaller." / "bigger." → "smaller than a right angle." / "bigger than a right angle." (the work line says it; the spoken line does not).
- `units/PointsLinesRaysAngles.tsx:721` `FIG_NAME[kind] === "line" ? "line" : FIG_NAME[kind]` gives the same text both ways; harmless.

### Unit 2: Parallel & Perpendicular Lines

**E1-09 · Major. "neither" is an answer but is never taught; "Neither … nor".**
- **Where:** the answer button "neither" in Check Q2 (`units/ParallelPerpendicular.tsx:176`), Practice "Perpendicular?" (`:506`), Test `rightQ` / `relationQ` (`units/ParallelPerpendicularTest.tsx:53, 79, 83`) and the Module Test. No Watch line says the word: the crossing caption says "They cross, so they are not parallel. No right angle, so they are not perpendicular." (`diagrams/scenes2.tsx:139`) and the Watch tilt frame says "Not perpendicular." (`:183`). The word first appears in Show me ("…: neither", `:501`). Practice wrap-up: "**Neither parallel nor perpendicular.**" (`:514`).
- **How often:** every oblique Practice draw (bucket `oblique`), half of the `rightQ` Test slots, and every `relationQ` that draws "neither".
- **Breaks:** checklist §3 "Untaught words" (a word the answer depends on, in Test items); grade-4.md → Grammar ("neither/nor" is 5th).
- **Rewrite:** add one line to the Watch tilt frame (`scenes2.tsx:183`) and to the crossing caption (`:139`): "Not parallel and not perpendicular. We call that **neither**." Wrap-up: "They cross, but not at right angles. They are not parallel. They are not perpendicular." Keep the button word "neither".

**E1-10 · Major. Draw it hints talk about "the blue line's steps", which the picture never shows.**
- **Where:** `units/ParallelPerpendicular.tsx:597` "Copy the blue line's steps: count over and up from P the same way." / "Turn the blue line's steps: a right angle where they cross."
- **How often:** the first hint of every Unit 2 "Draw it" Practice problem.
- **Breaks:** checklist "Text vs. picture"; checklist §3 "Untaught words" ("steps" of a line is not taught; "up" is wrong when the blue line goes down). "Turn the blue line's steps" gives the student nothing to do.
- **Rewrite (built from `t.g`, `d = B − A`):** parallel: "The blue line goes 2 over and 1 up. From P, go 2 over and 1 up too." Perpendicular: "The blue line goes 2 over and 1 up. Swap them for your line: from P, go 1 over and 2 down." (Say "up" or "down" from the sign of the step; the self-learning-hints rule allows a hint that points strongly.)

**E1-11 · Minor. "1 squares".**
- **Where:** `diagrams/scenes2.tsx:80, 83` work tags `{g.left} squares apart` (shows "1 squares apart" in the Unit 2 Check Q1 picture, whose dot-2 gap is 1, and in Practice); `units/ParallelPerpendicular.tsx:422, 424, 433, 435` Show me and explain; `units/ParallelPerpendicularTest.tsx:35` Test review "1 squares.". `makeAcross` lets a non-parallel gap be 1 (`scenes2.tsx:41–43`).
- **Breaks:** checklist "Generated plurals"; "Captions at 1".
- **Rewrite:** `${g} ${g === 1 ? "square" : "squares"} apart`.

**E1-12 · Minor. Two reasons say neighbour sides "would meet if they kept going"; they already meet.**
- **Where:** `units/ParallelPerpendicular.tsx:206` Check Q3 why for BC: "BC and AB would meet if they kept going." (BC and AB share B); `:543` Practice Show me when no side is parallel: "Every side would meet AB if they kept going."; `diagrams/scenes2.tsx:220` "No side runs the same way as AB. If they kept going, they would meet."
- **Breaks:** checklist "Fixed reasons inside generators" (a reason must be true for every draw).
- **Rewrite:** Q3: "BC meets AB at B. They are not parallel." Show me / caption: "No side runs the same way as AB. Every other side meets AB, or would meet it if they kept going."

**E1-13 · Minor. "The gap at each end" for lines that have no ends.**
- **Where:** `units/ParallelPerpendicular.tsx:46` Look here "Count the gap at each end."; `:111` Check Q1 why "Check the gap at each end."
- **Breaks:** Unit 1 just taught "A line … has 0 endpoints"; checklist "A taught cue keeps its words" (everything else says "at dot 1 and at dot 2").
- **Rewrite:** "Count the gap at dot 1 and at dot 2."

### Unit 3: Classifying Triangles

**E1-14 · Minor. "a obtuse", "a acute", "an right".**
- **Where:** `units/ClassifyingTriangles.tsx:296` Now you try goal **"Make a obtuse scalene triangle."** (every student sees it after the first goal; screenshot `screenshots/round-1/E1-u3-nowtry-make-a-obtuse.png`); `:291` "That is a acute scalene triangle." (screenshot `E1-u3-nowtry-that-is-a-acute.png`); `:287` "Yes! A obtuse …"; `:299` picture label "A acute …"; `:519` Practice wrap-up "It is an right triangle." / "an obtuse" (right half the time); `:542` "A acute isosceles triangle." / "A obtuse scalene triangle." (2 of 3 angle kinds).
- **Breaks:** checklist "Also check (2026-12-04)": a/an fits the noun.
- **Rewrite:** use the shared a/an helper on the first word: "Make an obtuse scalene triangle.", "That is an acute scalene triangle.", "It is a right triangle.", "An acute isosceles triangle."

**E1-15 · Minor. "How many right angles can one triangle have?"**
- **Where:** `units/ClassifyingTriangles.tsx:140` (Check Q2 third step; answer 1).
- **Breaks:** traps §5 (small words): "can have" asks for the most, but 0 is also a number a triangle can have.
- **Rewrite:** "What is the most right angles one triangle can have?"

**E1-16 · Minor. "full name" in the Test only.**
- **Where:** `units/ClassifyingTrianglesTest.tsx:119` "What is this triangle's full name?" (Unit 3 Test and Module Test). Practice and Watch say "Two names" / "Two names at once".
- **Breaks:** checklist §3 "Untaught words" (Test item).
- **Rewrite:** "Name this triangle by its angles and by its sides." (the choices already read "right isosceles triangle").

**E1-17 · Polish. Lengths without their unit.**
- **Where:** `units/ClassifyingTriangles.tsx:458` "The lengths are 8, 9, 8."; `units/ClassifyingTrianglesTest.tsx:79` "No. The sides are 8, 9, 8."
- **Rewrite:** "The sides are 8 cm, 9 cm and 8 cm." (use the draw's unit).

### Unit 4: Classifying Quadrilaterals

**E1-18 · Major. "At least how many pairs of parallel sides does a trapezoid have?"**
- **Where:** `units/ClassifyingQuadrilaterals.tsx:423` (Practice "Every?"), `units/ClassifyingQuadrilateralsTest.tsx:66` (Unit Test and Module Test follow-up whenever the bigger shape is "trapezoid": 3 of the 12 pairs).
- **Breaks:** traps §5 ("at least") plus an unusual question shape: the question word sits inside "at least". A student who knows the rule may answer 2 (the trapezoid in the Watch had 2).
- **Rewrite:** a one-blank sentence: "A trapezoid has at least ☐ pair of parallel sides." (grammar wins next to the blank, so "pair").

**E1-19 · Major. "Count the squares along each side." on shapes with slanted sides.**
- **Where:** `units/ClassifyingQuadrilaterals.tsx:396`, hint for "Are all 4 sides the same length?" in "Special shapes". Every rhombus draw and many squares and rectangles are slanted (`lib/unit4Gen.ts:26–57`), so there are no whole squares along a side to count. "Squares" here (grid squares) also sits next to the shape name "square" and the "Squares" ring.
- **How often:** the 3rd step of every "Special shapes" problem, which is the step that tells a rhombus from a rectangle.
- **Breaks:** checklist "Text vs. picture"; traps §1 (one word, two meanings in one lab).
- **Rewrite:** "Look for the same mark on every side. Do all 4 sides match?" (the help frame `at.sides` draws ticks when all 4 match). If the curriculum checker keeps grid counting, say "grid steps", not "squares".

**E1-20 · Minor. "Think of the rectangle rule."**
- **Where:** `units/ClassifyingQuadrilaterals.tsx:453` hint for the typed fact in "Every?".
- **Breaks:** "rule" is never used for a shape in this lab (`QUAD_RULE` in `lib/geometry.ts:156` is not shown).
- **Rewrite:** "What does every rectangle have?"

**E1-21 · Polish. Ring names.**
- **Where:** `units/ClassifyingQuadrilaterals.tsx:146–147` "the Rhombuses ring" (capital) vs `:448–449` "the rhombuses ring" (lower case); `diagrams/scenes4.tsx:314` "It is a parallelogram, but a smaller ring fits it too."
- **Rewrite:** one form ("the Rhombuses ring", as on the picture); "It is a parallelogram. A smaller ring fits it. Find the smallest ring."

### Unit 5: Lines of Symmetry

**E1-22 · Minor. "Picture folding it" and "Fold it in your mind".**
- **Where:** `units/LinesOfSymmetry.tsx:116` "Picture folding it. Each side lands on the other."; `:360` "Picture folding on the line."; `:148` and Key Idea `:454` "Fold it in your mind".
- **Breaks:** traps §1 ("picture" is the noun on every screen of this lab); english-learners.md (idioms; two phrasings for one idea).
- **Rewrite:** one phrase everywhere: "Think about folding on the line. Does each part land on a matching part?"

**E1-23 · Minor. "2 straight folds and 2 corner-to-corner folds."**
- **Where:** `units/LinesOfSymmetry.tsx:185` (Check Q3 show-it). Every fold is straight.
- **Rewrite:** "1 up-and-down fold, 1 side-to-side fold and 2 corner-to-corner folds. 4 lines."

**E1-24 · Polish. "Find all 2 lines of symmetry."**
- **Where:** `units/LinesOfSymmetry.tsx:274` Now you try.
- **Rewrite:** "Find both lines of symmetry." (or "Find all the lines of symmetry." and keep the "Found 1 of 2" tally).

### Module Test
No text of its own; it draws from the unit Tests, so it carries E1-02, E1-09, E1-16 and E1-18.

## 4. What's working well
- Every sentence is at or under the limit, most are 5–7 words; the Watch captions build one fact per frame.
- Math words are taught with a picture before they are asked (endpoint, vertex, parallel, perpendicular, isosceles, trapezoid, line of symmetry), and the Key Ideas state the method, not answers.
- Plurals at 1 and 0 are handled almost everywhere ("1 endpoint", "1 pair", "no corner", "0 lines").
- Every Yes / No has a follow-up, reasons are short statements, and the near-miss items name the tool ("Lay the corner checker in it.").
- "Which name tells the most about it?" plus "True, but … A smaller ring fits." is a clear, honest way to handle inclusive names.

## 5. Out of my lane (for the curriculum checker)
- Unit 4 "Are all 4 sides the same length?" (Practice) and `sameSidesQ` (Test) ask about slanted sides with no labels or ticks; the student has no tool to check (geometry strand rule "never by eye").
- round-0-build.md and plan say Unit 3 Check Q4 is "Mia says 8, 9, 8 cm is scalene"; the code asks "equilateral".
- The shell comment "Decision 13: a right Check answer also plays its show-it" (shell line ~311): the current rule is that only a right tap replays; worth confirming.

## 6. Guideline gaps
- **grade-4.md → Watch for**, after the "Right" line, add: "**In a lab that teaches right angles, a right "No" is praised "Correct!", not "Right!", and a claim question asks "Do you agree with Mia?", not "Is she right?"** (from MG8 Lines, Angles & Shapes E1-01, 2026-12-17; grade 4 up, angle labs; pending Mr. Lee's decision)."
- **math-language-traps.md §8**, add: "**Two capital letters as a name** ("side AB", "line EF") are read as a word ("ab", "ad"). Give them a spoken form with the letters apart ("A B") (from MG8 Lines, Angles & Shapes E1-02, 2026-12-17; grades 4 and up, any lab that names sides or segments)."
- **math-language-traps.md §1 table**, add a row: "close | shut (verb) / near (adjective) | in angle labs use "close/open" only as the verb; say "almost" for near | 4 (MG8 Lines, Angles & Shapes E1-04)."

## 7. What I could not check
- How iOS voices actually say "AB", "DA", "AD", "EF" (E1-02) and "Close is…" (E1-04); only the text sent to the voice was checked.
- Real students.
- I did not walk every Practice draw in the browser; the generators were read and their templates checked at 0, 1 and the largest values by reading the code (gap 1, a/an by angle kind, rhombus side directions).
