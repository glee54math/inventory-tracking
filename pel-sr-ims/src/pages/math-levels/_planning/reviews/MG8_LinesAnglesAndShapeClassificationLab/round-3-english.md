# MG8 Lines, Angles & Shape Classification: English check, round 3 (final re-review)

- **Lab:** MG8 Lines, Angles & Shapes (`MG8_LinesAnglesAndShapeClassificationLab`), round 3 re-review after the round-2 fixer pass (`round-2-fixes.md`, list in `round-2-merged.md`).
- **Date:** 2026-12-17
- **Grade assessed:** 4 (4.G.1–3), limit 18 words a sentence. Text a student reads alone is also checked against **grade 3** (15 words).
- **Audience:** students working at grade-4 level, any age, alone on an iPad, read-aloud on.
- **Read:** `round-2-merged.md`, `round-2-fixes.md`, `round-2-english.md`; every unit, Test, diagram and lib file with new text; plan.md and vocabulary.md.
- **Script:** `node scripts/english-check.cjs --grade 4 …`: 698 strings, **0 over 18 words** (median longest sentence 6–7 words). 9 flags, all false positives: 6× "At which vertex…" (a question word), "It has only N corners." (N ≥ 3), "…in a N" (a parallelogram / rectangle…), "Look at the N." (a letter).
- **Voice:** `speakableText()` run on samples (esbuild bundle of `shared/tts/mathSpeech.ts`). Headless Edge on port 9363 with speech stubbed and logged: Unit 2 Practice "Perpendicular sides" (wrong + right + Show me), Unit 3 Practice "By angles" (every step, wrong first, Show me, wrap-up) and "By sides" (every step, wrong first, Show me), Unit 4 Practice "Name the shape" (every step, wrong first), Unit 2 Check Q1–Q3 (wrong first), and a full sitting of the Unit 1, 2, 3, 4 and 5 Tests (question speaker read for every question, review page read). Browser closed after.
- **Screenshots:** `screenshots/round-3-english/` (files start `E3-`).
- **Not re-raised:** E1-01 ("Right!" for a right No) still waits for Mr. Lee (**Needs the user's decision**).

Paths are relative to `src/pages/math-levels/MG8/LinesAnglesAndShapeClassificationLab/` unless they start with `src/` or `shared/`.

## 0. Status of last round's English fixes

| ID | Was | Status | Checked |
|---|---|---|---|
| E1-01 | Major | Waiting for Mr. Lee | Not touched (Needs the user's decision) |
| E2-25 | Major | **Fixed** | Side-name buttons are read one at a time with a stop: Practice "Which side is perpendicular to side B C? / D eigh. / C D. / A B.", Test "no side. / D eigh. / A B. / C D.", Check "B C. / C D. / D eigh. / no side.". Yes / No: "Yes. / No." |
| E2-26 | Major | **Partly (buttons not fixed)** | Every lab sentence now says "eigh": "side eigh B", "B C meets eigh B at B.", "The angle at eigh is not the biggest.", "It fits at eigh and D.", Test vertex buttons "eigh." A side-name **button** that starts with A still goes to the voice as "A B." (logged in Practice and Test). See the open item below |
| E2-27 | Major | **Fixed** | Tab and title "Perpendicular sides" (`E3-u2-perpsides-tab-title.png`) |
| E2-28 | Minor | Fixed | "What number goes in the blank?" |
| E2-29 | Minor | Fixed | Button "no line"; wrap-up "No line is perpendicular to the blue line."; Watch keeps "We call that neither." |
| E2-30 | Minor | Fixed | "The checker fits at a crossing on the blue line. Look again." / "That line is perpendicular. Check the other line too." |
| E2-31 | Minor | Fixed | "For your line, swap the numbers. Down becomes up. From P, go 1 right and 2 up." |
| E2-32 | Minor | Fixed | `countSlip` is true per shape |
| E2-33 | Minor | Fixed | "You drew ray <Seg>", Test "Ray PQ has one arrow, past Q." |
| E2-34 | Minor | Fixed | "The corner checker fits one corner." |
| E2-35 | Polish | Fixed | "…: we call that neither." / "Turn the green line a little." |
| E2-36 | Polish | Fixed | "The gap is 3 squares at dot 1 and 1 square at dot 2." (Check, browser) |
| E2-37 | Polish | Fixed | Unit 3 "Find the biggest angle. It is across from the longest side." Unit 4 "Some corners only look square." |
| E2-38 | Polish | Fixed | Every typed miss walked gave a lab reason; none fell to "Look at the diagram" |

**Totals:** 13 Fixed, 1 Partly (E2-26, buttons only), 0 Not fixed, 1 waiting for Mr. Lee (E1-01). Four of this round's new findings (E3-39, E3-40, E3-41, E3-44) are in text added by the curriculum fix C2-05 (the length step and the row of 4 triangles).

## 1. Verdict

**Close to ready: 0 Blocker, 1 Major (carried), 5 Minor, 6 Polish.** The round-2 fixes worked and broke nothing I could find. Answer buttons are now read one at a time, the "Perpendicular sides" title is right, and every new reason I triggered was true for the answer given. The one Major left is **E2-26 on buttons**: a side-name button "A B" still reaches the voice with a bare "A" (heard "uh B"). The lab can't fix this alone, because the cause is in shared speech code. The new Minors are small and quick:
- "1 of the 4 triangles is **right**." reads as "is correct".
- "Triangle 4 is acute triangle." is missing "an".
- "in" and "m" are spoken as words ("blank **in**", "9 **in**").
- One "Perpendicular?" wrap-up says "No line is perpendicular… That is 4 right angles."
- The Unit 2 Test asks "**So** are the lines parallel?" after only one gap.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Points, Lines, Rays & Angles | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 2 Parallel & Perpendicular | Strong (0%) | OK (E3-42, E3-43) | Strong | n/a | OK (button "A B", E2-26) | Strong |
| Unit 3 Classifying Triangles | Strong (0%) | OK (E3-40, E3-46) | OK ("is right", E3-39) | Strong | **Weak** ("in", "m" units, E3-41) | Strong |
| Unit 4 Classifying Quadrilaterals | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 5 Lines of Symmetry | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Module Test | Strong (0%) | inherits E3-43 | Strong | n/a | inherits E2-26, E3-41 | Strong |

## 3. All findings

New IDs start at E3-39 (round 2 ended at E2-38).

### Open from round 2

**E2-26 · Major (carried; shared cause; needs a real-iPad listen). A side-name button that starts with A is still sent as "A B."**
- **Where:**
  - Side-name buttons from `sideText` / `hairName`:
    - Unit 2 Practice "Parallel sides" and "Perpendicular sides" (`units/ParallelPerpendicular.tsx` `sideChoice`).
    - Unit 2 Test `parSideQ` / `perpSideQ` (`units/ParallelPerpendicularTest.tsx:100–165`).
    - The Module Test.
  - Logged, Practice: "Which side is perpendicular to side B C?", "D eigh.", "C D.", "**A B.**"
  - Logged, Test: "no side.", "D eigh.", "**A B.**", "C D."
- **Why:** `shared/tts/mathSpeech.ts:217` `isLetterA` returns false for "A" followed by one capital letter, so "A B." stays "A B." "D A" becomes "D eigh" only because the A is last.
- **How often:** side AB is a choice in about 3 of 4 side questions.
- **Breaks:** traps §8 (a capital letter as a name).
- **Rewrite:** the lab can't do this alone. The engine's answer chip prints the choice text, so the text can't be "eigh B". Two options:
  - **Shared, narrow (lead call):** in `isLetterA`, a capital "A" followed by a space or hair space and **one** capital letter, then the end, a period or a comma, is the letter. Check that "A B C" lists and "Picture A" still read the same.
  - **Or:** let the engine take a spoken form per choice.

  Then listen on an iPad.

### Unit 3: Classifying Triangles

**E3-39 · Minor. "1 of the 4 triangles is right." ("right" alone means "correct")**
- **Where:**
  - `units/ClassifyingTriangles.tsx:653` Show me: "`${n}` triangles are `${ANGLE_NAME[kind]}`." → "2 triangles are **right**." / "1 triangle is **right**."
  - `:663` wrap-up "It is a right triangle. 1 of the 4 triangles **is right**." It is spoken right after "Solved it! You got a star!", so a listener hears "is correct".
  - App path: Unit 3 → Practice → By angles → solve to the end when the row asks about right triangles.
- **How often:** 1 in 3 row questions (the asked kind rotates right / obtuse / acute). It shows on every wrap-up and every row Show me of those.
- **Breaks:** grade-4.md → Watch for ("Right" angle vs. right side vs. correct answer).
- **Rewrite** (all three kinds, so the words match the prompt "…are acute triangles?"):
  - Show me: "**2 triangles are right triangles.**" / "1 triangle is an acute triangle."
  - Wrap-up: "**The big triangle is an obtuse triangle. 1 of the 4 small triangles is a right triangle.**"
  - This also fixes a second problem. In the wrap-up, "It is…" has nothing to point to: the row of 4 is on screen by then, not the first triangle.

**E3-40 · Minor. "Triangle 4 is acute triangle."**
- **Where:**
  - `diagrams/scenes3.tsx:264` (`rowFrames` count caption): `` `Triangle ${list} is` <C>{name}</C> ``. With one hit, `name` is "acute triangle", with no article.
  - Spoken and shown in every row Show me and replay when the count is 1. Screenshot `E3-u3-row-showme-is-acute-triangle.png`.
- **How often:** the count is 1 in about 35% of rows.
- **Breaks:** checklist "Also check (2026-12-04)": a/an fits the noun (use the a/an helper).
- **Rewrite:** "Triangle 4 is **an** acute triangle. That is 1." Use `aAn(ANGLE_NAME[kind])` when `hits.length === 1`. The plural "Triangles 1 and 3 are obtuse triangles." is already right.

**E3-41 · Minor. The units "in" and "m" are spoken as words.**
- **Where:**
  - The unit pools: `units/ClassifyingTriangles.tsx:367` `pick(["cm", "cm", "in", "m"])` and `units/ClassifyingTrianglesTest.tsx:20` `pick(["cm", "in", "m"])`.
  - Spoken lines:
    - Length step suffix: Test speaker "How long is the longest side? **blank in.**" (logged).
    - Show me "The longest side is 9 in." / "The matching sides are 7 m each." (`ClassifyingTriangles.tsx:403`).
    - Explain "7 m." (`:404`).
    - "Each side is 6 in." (`:541`).
    - `lensText` "The sides are 7 in, 7 in and 6 in." (`:529`, `:533`, Test `:95`).
  - `speakableText` leaves "9 in" and "7 m" unchanged, so the voice says "nine in" and "seven em".
  - App path: Unit 3 → Practice → By sides → step 2. Screenshot `E3-u3-length-step-unit-m.png`.
- **How often:** about half of the Unit 3 triangles in Practice and two thirds in the Test use "in" or "m". Every length step, Show me and "Equilateral?" line of those triangles is affected.
- **Breaks:** traps §8 (the voice must say what the text means); checklist §3 "How it sounds".
- **Rewrite** (lead call):
  - In spoken sentences, give the length a spoken form: `<span data-tts-say="9 inches">9 in</span>`, "7 meters", "8 centimeters". A small `len(n, u)` helper in the lab can do this.
  - Give the box suffix the same spoken form, if the engine's `suffix` takes a node. If it doesn't, log it as a shared gap.
  - Picture labels can keep "in", "m" and "cm".
  - Simplest fallback: keep only "cm" in the pools. "cm" is the one the plan's Watch uses, and the voice reads it as "centimeters" on most voices. Check that on an iPad.

**E3-46 · Polish. "0 sides the same: scalene."**
- **Where:** `units/ClassifyingTriangles.tsx:503` (By sides wrap-up), `` `${sameCount(t)} sides the same` ``. For a scalene triangle, the count is 0.
- **How often:** about 40% of By sides problems.
- **Rewrite:** "**No sides the same: scalene.**" This is the same wording as the Show me on `:418`.

**E3-47 · Polish. "Is one angle bigger than the checker?"**
- **Where:** `units/ClassifyingTriangles.tsx:575–576` (`ROW_WHY`).
- **The text:** "Is one angle bigger than the checker?" and "Are all 3 angles smaller than the checker?"
- **Breaks:** checklist "A taught cue keeps its words." The Key Idea, the hint on the same step and the Show me all say "bigger / smaller than a right angle". An angle is not bigger than a card.
- **Rewrite:** "Check each triangle again. Is one angle bigger than a right angle?" and "Check each triangle again. Are all 3 angles smaller than a right angle?"

### Unit 2: Parallel & Perpendicular Lines

**E3-42 · Minor. "No line is perpendicular to the blue line. That is 4 right angles."**
- **Where:** `units/ParallelPerpendicular.tsx:609–613` ("Perpendicular?" wrap-up). When `perpTo` is "neither" but the green and orange lines cross at a right angle (`goPerp`, `lib/unit2Gen.ts:310`), `k` is 4. The wrap-up then says "No line is perpendicular to the blue line. That is 4 right angles." The "That is" ties 4 right angles to a sentence that has none.
- **How often:** about 13% of the "Lines that cross, not at a right angle" bucket (65% "neither" × 20% `goPerp`), in Practice and Mixed.
- **Breaks:** checklist "Text vs. picture" and "Switches" (say which part a number belongs to).
- **Rewrite:**
  - Use "**The picture has {k} right angles.**" in place of "That is {k} right angles." (1 → "1 right angle" is not reachable, since k is 0, 4 or 8).
  - When `goPerp`, add "The green and orange lines cross at right angles."
  - Example: "No line is perpendicular to the blue line. The green and orange lines cross at right angles. The picture has 4 right angles."

**E3-43 · Minor. Unit 2 Test: "So are the lines parallel?" after only one gap.**
- **Where:** `units/ParallelPerpendicularTest.tsx:50` (`parallelQ`).
  - The question asks "How many squares apart are the lines at dot 1?" (or dot 2), then "**So** are the lines parallel?"
  - The Practice and the Check ask both gaps first, so "So" fits there.
  - Here "So" tells the student that one gap settles it. It doesn't, so a careful reader may doubt the question.
- **How often:** 2 slots in every Unit 2 Test sitting, and in the Module Test.
- **Breaks:** checklist "Lead-ins name only what is on screen" / "Switches".
- **Rewrite:** "**Are the lines parallel?**" (see Out of my lane for the one-gap Test).

**E3-49 · Polish. "The checker does not fit at both."**
- **Where:** `units/ParallelPerpendicular.tsx:576`. The student tapped "both lines" when the answer is one line or "no line". "Does not fit at both" can be read as "it fits at one". That is false when the answer is "no line" (about 1 in 3 of these misses).
- **Rewrite:** "**Check each crossing on the blue line. Look for a gap.**"

### Unit 4: Classifying Quadrilaterals (and Unit 2 "Parallel sides")

**E3-48 · Polish. A typed 0 gets "Check the other pair … too."**
- **Where:** `units/ClassifyingQuadrilaterals.tsx:331` and `units/ParallelPerpendicular.tsx:706`.
  - "How many pairs of parallel sides does it have?" Answer 1, typed 0: "Check the **other** pair of sides across from each other **too**." (browser, Unit 4 Name the shape).
  - The student found no pair, so "the other … too" points at nothing.
- **Rewrite:** when the typed number is below the answer: "**Check both pairs of sides across from each other. Look for a pair with the same gap.**" Keep the current line only for x = 1 when the answer is 2.

### Whole lab

**E3-44 · Polish (shared cause). Show me says the answer three times.**
- **Where:** the engine Show me card (`shared/engine/StepProblem.tsx:764–779`) always prints the step's `showMe`, then its `explain`, then "The answer is ☐." Examples:
  - "The biggest angle is at C. / **C.** / The answer is C."
  - "It is a trapezoid. / **trapezoid.** / The answer is trapezoid."
  - "1 triangle is acute. / **1.** / The answer is 1."
  - Unit 4 Every?: "4. / 4. / The answer is 4." (`ClassifyingQuadrilaterals.tsx:525`: `showMe` and `explain` are both `${n}.`)
- **Breaks:** checklist "Show me says each thing once" (MG7 Multiplying Bigger Numbers E2-28, E3-42).
- **Rewrite:**
  - Lab: Unit 4 Every? gets a real Show me ("A trapezoid has at least 1 pair of parallel sides.").
  - Shared (log for Stage 6): the card hides `explain` when it equals the answer text or is inside `showMe`.

**E3-45 · Polish. Explain and review lines start with a small letter.**
- **Where:**
  - "obtuse triangle." (`units/ClassifyingTriangles.tsx:442`)
  - "isosceles." (`:420`)
  - "trapezoid." (`units/ClassifyingQuadrilaterals.tsx:358`)
  - Test reviews: "Yes. rhombus.", "isosceles.", "acute isosceles triangle." (`ClassifyingQuadrilateralsTest.tsx:71, 208`; `ClassifyingTrianglesTest.tsx:48, 57, 151`)
  - "both lines." / "no line." (`ParallelPerpendicularTest.tsx:68`)
- **Rewrite:** use the lab's `cap()` helper: "Obtuse triangle.", "Isosceles.", "Trapezoid.", "Both lines." Or write a sentence: "It is a trapezoid."

## 4. What's working well
- Still 0 of 698 strings over 18 words.
- Every new reason I triggered was true for the answer given. Examples:
  - "That side does not match another side. Look for the same mark."
  - "That is the gap at dot 1. Look at dot 2."
  - "The angle at A is not the biggest. Look again."
  - "True, but another name tells more about it."
  - "B C meets eigh B at B. They are not parallel."
- Button reading is fixed everywhere I listened: Practice, Check and every unit Test.
- The swap hint for drawing a perpendicular line is now concrete: "Swap the numbers. Down becomes up."
- The new length step reads cleanly on screen: "How long is each of the matching sides?" / "How long is the longest side?" The hints are true ("Find the sides with the same mark. Read their length.").
- Wrap-ups are honest: "Solved, with help." after a hint or a miss, and "Solved it! You got a star!" only on a clean solve.

## 5. Out of my lane (for the curriculum checker)
- **Unit 2 Test `parallelQ`** asks the gap at only one dot, then whether the lines are parallel. Practice and the Check ask both gaps (Tests may need every practiced step).
- **Sideways scroll in picture boxes:** the Unit 3 picture boxes show a sideways scrollbar at 1180×820, in the row Show me and the By sides length step. In the row Show me, the caption speaker buttons are cut off at the right, and the ✓ / ✗ marks crowd the triangle numbers. See `E3-u3-row-showme-is-acute-triangle.png` and `E3-u3-length-step-unit-m.png`.
- **Repeated kind in one Unit 3 Test sitting:** one sitting asked "Name this triangle by its angles." twice (Q3 and Q9).

## 6. Guideline gaps
- **math-language-traps.md §8**, add: "**Unit abbreviations are read as words** ("9 in" is heard "nine in", "6 m" "six em"). In spoken text give the unit in full ("9 inches") with `data-tts-say`, including a suffix after an answer box; picture labels may keep the abbreviation (from MG8 Lines, Angles & Shapes E3-41, 2026-12-17; all grades with measurement)."
- **grade-4.md → Watch for**, add to the "Right" line: "Never 'is right' / 'are right' for a right triangle or angle; write the noun ('is a right triangle') (from MG8 Lines, Angles & Shapes E3-39, 2026-12-17; grades 4 up)."
- **math-language-traps.md §8** (proposed in round 2, still not filed): a spoken name that starts with A spells A as the letter. A bare "A" before one capital letter is read as the word "a". Shared `isLetterA` should cover "A B" (E2-26).

## 7. What I could not check
- How iOS voices say "A B.", "9 in", "7 m" and "cm". I checked only the text sent to the voice.
- Check feedback was logged twice ("Yes! 3 squares apart." twice). The round-2 fixer saw the same thing. It may be the stub, or the KCheck pointer reading again. It needs a listen on a real iPad.
- Test drawing questions (Unit 1, 2, 5): my walker could not draw. Their prompts were read: "Draw ray XY. It starts at X and goes on through Y. Tap the 2 dots, then add any arrows."
- The "Perpendicular?" `goPerp` wrap-up (E3-42) was found in the code, not seen in the browser (13% of one bucket).
- The 820×1180 layout and real students.
