# MG4 Shapes and Fractions Intro: English check, round 3 (re-review, last round, 2026-12-03)

- **Reviewer:** math-lab-english-checker (Claude). I only read the code. I changed none of it.
- **Lab:** MG4 Shapes and Fractions Intro (`MG4/MG4_ShapesAndFractionsIntroLab.tsx` + `MG4/ShapesAndFractionsIntroLab/`).
  - Shared pieces read: `shared/components/KCheck.tsx` (Check reads its buttons after the question), `shared/engine/StepProblem.tsx` and `shared/engine/UnitTest.tsx` (how Practice and Test read their buttons), `shared/tts/ReadAloud.tsx`.
- **Grade assessed:** 1st grade (1.G.1–1.G.3). Audience: K/1st first-timers and behind 2nd graders, iPad, audio-first, mostly non-readers. Read-alone text checked against **grade-K.md** (8 words read alone, 10 spoken).
- **Inputs:** `round-2-english.md`, `round-2-merged.md` (its decisions are final), `round-2-fixes.md`. I did not read any round-3 curriculum report.
- **Scripted pass:** `node scripts/english-check.cjs --grade 1 <shell> <lab folder> --all`: 545 strings, 44 flagged.
  - Over the length limit: task 1/190 (the accepted Mia prompt), after-answer 0/98, screen 1/28, other 0/229.
  - The screen flag is a false alarm: the script joins the home title "Shapes and Fractions" (no period) to the hero line. The path line is now 9 + 4 + 4 words.
  - The rest are the same accepted flags as round 2: *is turned* / *is closed* (a state the child sees), *whole* (the whole shape is ringed), "1 points"-type plurals where n is always 2 or more, and "A N on a N" (real line: "A cone on a rectangular prism.").
- **Real values:** I re-ran round 2's bundle (scratchpad `mg4e3/sim.tsx`: every Practice kind and Test question, 3,000 runs each; 1,293 distinct lines) and diffed it against round 2's output. I read every changed or new line (about 40). I read the Check, Watch, sandbox and build code by hand for text a generator run doesn't reach.

---

## 0. Status of last round's English fixes

| ID | Sev | Status | What I checked |
|---|---|---|---|
| E2-25 | Major | **Fixed** | Watch "A tower" tab (`MovingPictures.tsx:256-285`): "A rectangular prism." → "A cone comes down." → "The cone sits on top." → "A rectangular prism and a cone make a tower." Tab line: "A rectangular prism. A cone comes down on it. They make a tower." The sandbox opens on the prism (`ComposingShapes.tsx:361`), so its first line is "A cone on a rectangular prism. They make a tower." The word is now said with the picture before Practice "Which solid is on top?" and Test Q8/Q9 need it. |
| E2-26 | Minor | **Fixed, but caused a new problem** (with C2-01) | Story "Look at this square. You will build it. Both parts are the same shape."; wrap "2 triangles make this square. Both parts are the same shape." The wording is right. But C2-01 now also accepts a square + a rectangle for three "Same parts" rectangles, so the story can promise "same shape" and then praise a mixed build. See **E3-34**. |
| E2-27 | Minor | **Fixed** | Square group No: "No. The outside is not the same. The second one is a rectangle." / "The second one is a rectangle, not a square. It has 2 parts." Rectangle group: "…It is a different rectangle." / "A different rectangle. The second one has 3 parts." True at every value (the square group's "other" shapes are all rectangles). |
| E2-28 | Minor | **Fixed** | All 10 claim wrap-ups are 4 sentences, verdict → count → reason. Open triangle: "Sam is not right. It has 3 straight sides. But it is not closed. It is not a triangle." No wrap ends on a side count. |
| E2-29 | Minor | **Fixed** | Practice and Test Q7: "Both squares have 4 parts, all the same size. Both have fourths." / "Look at the square with big and small parts. Its parts are not the same size." / "Yes. Both have 4 equal parts. Both have fourths." / "No. Only one has fourths. The other has big and small parts." / hint "…The cuts can be different." / wrap "Both have fourths. The cuts are different." Subject first everywhere. |
| E2-30 | Minor | **Fixed** (as decided) for the Check | All 12 Check prompts dropped their choice lists; see the table below. But the fixer's note "Practice and Test don't read buttons" is not right: they do. See **E3-35**. |
| E2-31 | Minor | **Fixed** | "Solve each kind of problem 2 times by yourself. That fills your stars. Only Mixed problems count." (`MG4_ShapesAndFractionsIntroLab.tsx:115`) |
| E2-32 | Polish | **Fixed** | "Look at the big shape. Find 2 shapes that fill it." |
| E2-33 | Polish | **Fixed** | Test Q5: "4 equal parts are fourths. Each part is a fourth. We also say 4 quarters." |

**8 of 9 Fixed. 0 Not fixed. 1 Fixed but caused a new problem (E2-26 + C2-01 → E3-34).**

### The 12 Check prompts, heard with their buttons

KCheck reads the answer buttons right after the question (`KCheck.tsx:249`, follow-ups `:515`), one label per sentence. What a child now hears:

| Unit | Heard | OK? |
|---|---|---|
| 1 | "What shape is it? A rectangle. A square. A triangle." | Yes |
| 1 | "Is this shape a triangle? Yes. No." (×2, the twin too) | Yes |
| 1 | "What makes it a triangle? 3 straight sides. Its color. Its size." | Yes |
| 2 | "Which 2 shapes make this tall house? A rectangle and a triangle. 2 rectangles. 2 triangles." | Yes |
| 2 | "Look at this tower. Which solid is on top? The cone. The cube." / twin "…The cylinder. The sphere." | Yes |
| 3 | "This circle has 2 parts. Are they halves? Yes. No." (×2) | Yes |
| 3 | "What is each part? A half. A fourth." (×2 follow-ups) | Yes |
| 3 | "Two circles, the same size. Which part is bigger? A half. A fourth. The same." | Mostly: "The same" is not an answer to "Which part…?" heard this way (**E3-36**, Polish) |

No prompt depends on its old spoken list to make sense. None names its answer.

---

## 1. Verdict

**Ready on English: 0 Blockers, 0 Majors.** The round-2 Major (the untaught *rectangular prism*) is fixed with a clean Watch step. What's left is small:
- **E3-34 (Minor):** the "Same parts" / "Different parts" stories say what the parts are, but the build now accepts pairs that break that sentence, then says "You made it!"
- **E3-35 (Minor):** 5 Practice/Test prompts still say their choices, and the engine reads the buttons after them, the same double reading E2-30 fixed in the Check.
- **E3-36 (Polish):** the "The same" button label.

**New findings: Blocker 0 · Major 0 · Minor 2 · Polish 1 (3).**

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0 real over) | Strong | OK ("Mixed" is the bar's mode name) | n/a | Strong | Strong |
| U1 Explore + Check | Strong (0 over) | Strong | Strong | n/a | Strong (buttons read once) | Strong |
| U1 Practice | Strong (0 over) | Strong | Strong | n/a | Strong | Strong (wrap-ups 4 sentences) |
| U1 Test | OK (Mia, accepted) | Strong | Strong | n/a | Strong | Strong |
| U2 Explore + Check | Strong (0 over) | Strong | Strong (prism taught) | n/a | Strong | OK (5 Watch tabs + 2 sandboxes, as before) |
| U2 Practice | Strong (0 over) | OK (E3-34: story vs. accepted build) | Strong | n/a | Strong | Strong |
| U2 Test | Strong (0 over) | Strong | Strong | n/a | Strong | Strong |
| U3 Explore + Check | Strong (0 over) | Strong | Strong | n/a | OK ("The same": E3-36) | Strong |
| U3 Practice | Strong (0 over) | Strong | Strong | n/a | OK (choices said twice: E3-35) | Strong |
| U3 Test | Strong (0 over) | Strong | Strong | n/a | OK (Q2, Q5, Q8 choices said twice: E3-35) | Strong |
| Module Test | Strong | Strong | Strong | n/a | OK (pulls U3 Q2/Q5/Q8: E3-35) | Strong |

---

## 3. All findings

### Unit 2: Build Shapes

**E3-34 · Minor · "Same parts" / "Different parts": the story says what the parts are, then a build that breaks it is praised**
- **Where:** `units/ComposingShapes.tsx`
  - `BUILD_FITS` `:439-448` (C2-01): `rect-from-squares`, `rect-from-triangles` and `rect-from-rectangles` (all "Same parts") accept a square + a rectangle; `rect-from-square-rectangle` ("Different parts") accepts 2 triangles and 2 rectangles.
  - "Same parts" story `:605`: "Look at this rectangle. You will build it. Both parts are the same shape."
  - "Different parts" story `:690`: "Look at this rectangle. 2 different shapes make it."; wrap-up `:713`: "2 different shapes make this rectangle. It has 4 outside sides." (fixed text, not the built pair)
  - Build explain `BuiltLine` `:475-478`: "You made it! A square and a rectangle make it too."
- **What a child meets:**
  - "Same parts": hears "Both parts are the same shape.", builds a square + a rectangle, and hears "You made it! A square and a rectangle make it too." Then the wrap-up "A square and a rectangle make this rectangle." The picture keeps showing the 2 squares (no drawing exists for that pair on that outline).
  - "Different parts" (the long rectangle): hears "2 different shapes make it.", builds 2 triangles, hears "You made it! 2 triangles make it too." and then "2 different shapes make this rectangle." after building with 2 of the same shape.
  - The words *same shape* / *different shapes* are what these kinds teach, and here they are said and then not held to. A first-timer can't tell whether "same" mattered.
- **Breaks:** checklist §3 "Text vs. picture" (a sentence that is false for what is on screen at some values); builder rule that feedback is true at every value. Minor because the math the child did is right; only the sentence about it is wrong.
- **Rewrite (English only; keeps C2-01's "every true fit counts"):** don't state the parts before the build. Name the built pair after it, and say *same* / *different* only when true.
  - "Same parts" story: **"Look at this rectangle. You will build it with 2 shapes."** (5 + 7 words; *square* for the square targets)
  - "Different parts" story: the same: **"Look at this rectangle. You will build it with 2 shapes."** (house: "Look at this house. …")
  - Both wrap-ups use the built pair (`rec.pair`), like `SameBuildWrap`:
    - same: **"2 triangles make this square. Both parts are the same shape."**
    - different: **"A square and a triangle make this house. They are different shapes. It has 5 outside sides."**
  - When the picture shows a different pair from the one built (SR on the 2:1 rectangle; TT/RR on the long rectangle), add the drawn pair: **"A square and a rectangle make this rectangle. 2 squares make it too."**
  - This also drops "Both parts" from the story, which hinted at step 2's always-2 count (the fixer's own note).
- **Or (needs the curriculum checker / Mr. Lee):** keep the stories and make the build hold to them (a mixed pair in "Same parts" gets "That fits! Now use 2 shapes that are the same."). That changes C2-01, so it isn't mine to pick.

### Unit 3: Halves and Fourths (and Unit 3 Test, Module Test)

**E3-35 · Minor · Practice and Test prompts still say their choices, and the engine reads the buttons after them**
- **Where:**
  - The engine reads choice buttons after every prompt: `shared/engine/StepProblem.tsx:625` and `shared/engine/UnitTest.tsx:238` (`alsoRead={[inputRef, toolsRef]}`; the choice buttons in `StepInput` `:792` are not `data-tts-skip`). This is older than this round; round 2 missed it, and the round-2 fixes note ("Practice and Test … don't read buttons") is not right.
  - Prompts that also say the choices:
    - `units/PartitioningShapes.tsx:405` "Which one has equal parts? A or B?" → heard "…? ay or B? ay. B."
    - `units/PartitioningShapes.tsx:423` "Is each part a half or a fourth?" → "…? A half. A fourth."
    - `units/PartitioningShapesTest.tsx:73` (Q2) and `:146` (Q5) "The parts are equal. Is each part a half or a fourth?"
    - `units/PartitioningShapesTest.tsx:221` (Q8) "Two shapes, the same size. Which part is bigger: a half or a fourth?" (and *smaller*)
  - Q2, Q5 and Q8 also reach the Module Test.
- **Breaks:** checklist §5 (how much a child must hear before acting); the round-2 decision for E2-30 (drop the spoken list, let the buttons be read), applied to the Check only.
- **Rewrite** (same rule as the Check):
  - Practice `:405`: **"Which one has equal parts?"**
  - Practice `:423`, Test Q2 and Q5: **"What is each part?"** (Test: "The parts are equal. What is each part?"). This matches the Check follow-ups.
  - Test Q8: **"Two shapes, the same size. Which part is bigger?"** / **"…Which part is smaller?"**
  - Check the vocabulary list row "Is each part a half or a fourth?" afterwards.

**E3-36 · Polish · "The same" heard as an answer to "Which part is bigger?"**
- **Where:** `units/PartitioningShapes.tsx:177-180` (Check Q4 options).
- **Heard:** "Two circles, the same size. Which part is bigger? A half. A fourth. The same." Before E2-30 the prompt said "…or the same?", which carried it. Now "The same" stands alone after "Which part…?", and *the same* also just appeared in "the same size" about the circles.
- **Rewrite:** button label **"Same size"** (heard "…A half. A fourth. Same size."). Keep the id `same` and its why line.

---

## 4. What's working well

- **The prism step** is a model of how to add a new word: the box alone on screen, the name said once, then the cone comes down. The sandbox opening on it repeats the word without asking for it.
- **The new claim wrap-ups** all follow one shape (verdict, count, reason) and stay at 4 short sentences. The open triangle no longer ends on "3 straight sides."
- **The "2 ways" No lines** now say what the second shape is: "The second one is a rectangle, not a square." That is the idea the question checks.
- **"Cuts" for the two squares** fixes the contradiction cleanly, and *cut* is already taught by "Move the cut".
- **The 12 Check prompts** read well with their buttons. Short questions, then the choices once.
- **No length problems:** 0% over in tasks and feedback apart from the accepted Mia prompt; the median longest sentence is 5 words.

## 5. Out of my lane (for the curriculum checker)

- **E3-34's other option** is a learning decision: should "Same parts" require 2 matching shapes and "Different parts" 2 different ones, or does every true fit count (C2-01)? The titles "Same parts" / "Different parts" promise the first.
- **After a square + rectangle build on the 2:1 rectangle**, the picture shows 2 squares, so the step-2 count and the wrap-up talk about parts the child didn't place.
- **"1 of 4" under each of two different-looking parts** (small square, triangle) shows each is a fourth, not that they're the same size (the fixer's note).

## 6. Guideline gaps (proposed; I did not edit these files)

1. **checklist.md §3, "Voice" row, add:** "Practice and Test read the choice buttons after the prompt too (StepProblem / UnitTest `alsoRead`), not only the Check. A prompt that lists its choices ('a half or a fourth?') is heard twice. Ask the bare question. (from MG4 round 3, 2026-12-03; K–5 read-aloud labs)" Should this be K–2 only?
2. **checklist.md §3, "Text vs. picture" row, add:** "When a step accepts more than one right answer, every sentence before and after it must be true for each one: a story that says 'Both parts are the same shape' can't sit over a build that accepts 2 different shapes. (from MG4 round 3, 2026-12-03; all grades)"

## 7. What I could not check

- **Real iOS speech:** "ay" for the letter A (E1-09, still open for the hand check), "rectangular prism", and the button-after-question rhythm in the Check.
- **No browser:** I read the Check and engine reading order from the code. I did not hear the tower tab play, or see where "1 of 4" sits.
- **Real students.**
