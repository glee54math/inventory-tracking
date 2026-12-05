# MG5 Shapes & Equal Shares — round 2 fixes (2026-12-04)

Applied: `round-2-merged.md` (from `round-2-curriculum.md` SHC2-nn and `round-2-english.md` SHE2-nn). The 5 [lead call] items were done as the merged list wrote them. Round-1 decisions (`decisions-2026-12-04.md`, top of `round-1-merged.md`) still hold.
Paths are relative to `src/pages/math-levels/MG5/ShapesAndEqualSharesLab/` unless they start with `src/` or `shared/` (= `src/pages/math-levels/shared/`).

**Summary:** 24 items. 24 Fixed, 0 Partly fixed, 0 Needs decision, 0 Not fixed. One shared file changed (`shared/tts/mathSpeech.ts`): it changes how 85 strings in 8 other labs are read aloud, and every one of them is a letter label. No article "A …" changed. Nothing committed.

## Lead calls (done as written)

| ID | What changed | Where |
|---|---|---|
| SHC2-01 | Cube "How many more faces?": the faces that already have numbers stay blue. The new faces light **violet** and are numbered from 1 in their own tiles. The caption is "Count the new faces. Top: 1. Bottom: 2. Left: 3. Right: 4. 4 more.", then "2 + 4 = 6. 6 faces in all." So the show-it ends on the answer (4 or 2), not 6. The prompt is now "How many <violet>more</violet> faces?" ("Count on." dropped), with the answer box in violet too (tone c). A wrong 6 gets "6 is all the faces. 2 have numbers already. How many more?" The hint is "Count the faces with no number. Count the faces you can't see too." The Show me says "Count the new faces: top 1, bottom 2, left 3, right 4. 4 more faces." **Color:** violet rather than green, because the shared answer box only comes in a/b/c tones. A cube picture has no angles, and its hint already rings the faces you can't see in violet. The Test still (Q7 / Module Q5) uses the same frames. | `diagrams/scenes1.tsx:216-240` (colors, `tile`), `:294-325` (`cubeCountFrames`); `units/ClassifyingShapesByAttributes.tsx:684-699` |
| SHC2-03 | Unit 1 Test Q8 "What shape is each face of a cube?" (always "a square") → `cubePairQuestion`: "Which face makes a pair with the {face} face?" The picture is the cube with that face lit and its name tag (`cubePairFrames(face).at.ask`). The answer is "the {pair}", with 2 wrong faces. Brute force: each of the 6 answers is 16–17%. The Module Test never used Q8. In Practice the face-shape step is now 1 draw in 4 (brute: "a square" 26%). | `units/ClassifyingShapesByAttributesTest.tsx:86-104, 138`; `units/ClassifyingShapesByAttributes.tsx:667` |
| SHE2-01 | "It looks lopsided. Lopsided means not even." → "It looks lopsided. Its sides are not the same." In the same step the picture now darkens the lopsided shape's shortest and longest sides and labels them "short" and "long". | `diagrams/scenes1.tsx:418-427` |
| SHE2-12 | The Practice title and the problem-type label "Two rules" are now "Angles and sides". vocabulary.md adds "covers more", the new lopsided line and the dot-grid lines. "same length" is now taught (SHC2-04). | `units/ClassifyingShapesByAttributes.tsx:763, 842`; `_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md` |
| SHE2-13 | **Shared, all labs.** `isLetterA` adds one rule. A capital "A" with a word right before it and a lowercase word right after it is the letter, when the word before is "the" / "its" or a capitalized word: "the A term", "its A term", "Pattern A term", "Team A sells". The article is written lowercase after a word, so it can't be hit. Title Case ("Make A Ten") is left alone, because the next word is capitalized. | `shared/tts/mathSpeech.ts:196-206` |

### SHE2-13: every string whose speech changes (all labs)

**Method:** I ran `speakableText` (old file vs new) on every string literal, JSX text run and whole source line containing a capital "A" in all of `src/`. That is 4,855 samples, and 85 changed. All 85 are letter labels, now read "ay" instead of "uh". **No article "A …" changed.** The changes, by lab:

- **MG10 Numerical Expressions & Patterns** (49 strings):
  - `lib/patternSteps.ts` (lines 11, 23, 27, 28, 34, 65, 69, 81, 99): "…the matching Pattern **A** term", "Each B term is … the **A** term", "…than its **A** term".
  - `units/Patterns.tsx` (75, 131, 219, 345, 359, 380): "Pattern A term", "the A term", "(Pattern A term, Pattern B term)".
  - `units/PatternsTest.tsx` (61, 62, 136, 139, 140).
  - `diagrams/PatternTable.tsx:3` (a comment only).
- **MG7 Division & Word Problems** `units/WhatDivisionMeans.tsx:118`: "Right — Story **A** already tells you…"
- **MG8 Angles & Protractor:**
  - `units/WhatIsAnAngle.tsx:446`: "Angle B is a copy of Angle **A** that was turned… Angle **A** measures …°."
  - `units/WhatIsAnAngleTest.tsx`: "Angle A measures".
- **MG8 Multiplicative Comparison** `units/MultVsAddComparison.tsx:32`: "To find Zoe's apples, Story **A** uses".
- **MK1 Counting & Cardinality** `units/ComparingGroupsAndNumerals.tsx:191`: "Look. Group **A** runs out first."
- **MK3 Measurement & Classifying** `units/ComparingTwoObjectsDirectly.tsx:186, 191`: "Rod A before the slide". These are code comments, not spoken.
- **MM1 Exponents & Expressions:**
  - `units/WritingReadingExpressions.tsx:410, 415`: "\"Subtract **A** from B\" means B − A".
  - `units/WritingReadingExpressionsTest.tsx:77`: the same text.
- **MM1 Negative Numbers** `units/ComparingOrdering.tsx:106`: "Account **A** owes more".
- **MM1 Ratio:** "Team **A** inflates" and "Store **A** sells / has" in:
  - `units/ModuleTest.tsx`
  - `units/RateProblems.tsx`
  - `units/RateProblemsTest.tsx`
  - `units/TablesGraphsTest.tsx`
- **`shared/tts/mathSpeech.ts`:** its own comments only.

**Checked unchanged:**
- "A pencil on an inch ruler.", "A row goes across.", "A half is bigger.", "A shape has 5 angles.", "A cube has 6 faces." and "A fourth is smaller than a third." are still read as the article.
- "Make A Ten" (Title Case) is still the article.
- "8:00 a.m." still reads "8 o'clock ay em".
- MG5 Shapes' own letter lines still read "ay": "Count shape ay.", "Here are shapes ay, B and C."

**Known edge:** an ungrammatical "Then A row" would now read "ay". No such string exists in any lab today.

## Every item

| ID | Sev | Status | What changed | file:line |
|---|---|---|---|---|
| SHC2-01 | Minor | Fixed (lead call) | see above | |
| SHC2-02 | Minor | Fixed | Check Q4's follow-up "What shape is each face?" has a new Look here, `LOOK.oneFace`: "Look here. Look at one face. Count its sides." It points at the Watch "A cube" step 2, where one face (the front) is lit: "The flat parts of a cube are called faces." That step doesn't say "square". "Each face is a square" stays for the show-it. Walked in Edge (speech log: "Look here. / Look at one face. / Count its sides. / The flat parts of a cube are called faces."). | `units/ClassifyingShapesByAttributes.tsx:46, 75-78, 333`; `screenshots/r2-u1-check-q4-face-lookhere.png` |
| SHC2-03 | Minor | Fixed (lead call) | see above | |
| SHC2-04 | Minor | Fixed | The "Draw it" Watch has a new step 5: tick marks appear one at a time on the square's 4 sides, with the line "Each side has a mark. All the sides are the same length." Step 7 (lopsided) darkens and names the short and long sides. Practice "Angles and sides" Show me now ends on a new `same` frame, with tick marks on the right shape and "Each side has a mark. All its sides are the same length." (`threeShapesFrames(…, ticks = true)`; opt-in, so the Check and Test pictures are unchanged). The Watch went from 7 to 8 steps. It is a tab, not part of the first example, so the Check's Watch-first wait is not affected. | `diagrams/scenes1.tsx:21-41` (`tickMarks`), `:374-387`, `:409-427`, `:499-525`; `units/ClassifyingShapesByAttributes.tsx:770, 795` |
| SHC2-05 | Minor | Fixed | The Yes-twin's follow-up "How many squares in all?" now has `look: LOOK.add`. | `units/PartitioningRectangles.tsx:172` |
| SHC2-06 | Minor | Fixed | The `hintRows` frame now draws each row with a thick blue outline and a blue arrow across it. Rows alternate full / no fill (was 1 / 0.35 on a pale fill). | `diagrams/scenes2.tsx:278-286, 329-342`; `screenshots/r2-fix-grid.png` |
| SHC2-07 | Polish | Fixed | The first step of "Not thirds" (the Q2 Look here spot) is now "Here is a rectangle, cut into parts. Count them." "3 parts" moved to the next step: "3 parts. Are they thirds? Lay the blue part on the orange part." | `diagrams/scenes3.tsx:403-410` |
| SHC2-08 | Polish | Fixed | When "Draw a shape" starts with the name pick, the draw prompt is "Draw a {name}. Tap one dot for each angle. The sides join." The hint asks "How many angles does a {name} have? Each dot is an angle." The counter under the grid shows "3 dots", not "3 of 5" (new `showTarget` prop on `DotGridDraw`). Brute force: the dot count is printed after a name pick in 0 of 6,000 draws. | `units/ClassifyingShapesByAttributes.tsx:628-645`; `diagrams/DotGridDraw.tsx` (`showTarget`) |
| SHC2-09 | Polish | Fixed | The Now you try steppers start at 2 rows and 2 columns. The Practice `CutWidget` is unchanged. | `units/PartitioningRectangles.tsx:344-345` |
| SHC2-10 | Polish | Fixed | `compareFrames(…, word)`: for "Which is smaller?" the last caption reads "{small} is smaller than {big}. More shares make smaller shares." Practice passes the word. The Check and Test use the default "bigger". | `diagrams/scenes3.tsx:491, 521-532`; `units/EqualSharesOfCirclesAndRectangles.tsx:568` |
| SHE2-02 | Minor | Fixed | Sides touch → "Dot N is on a side. Sides meet only at the angles. Tap Start over.", with a violet ring on that dot (`drawCheck` returns `at: k` for "touch"). | `diagrams/DotGridDraw.tsx:57, 62-70, 131`; `screenshots/r2-fix-dots.png` |
| SHE2-03 | Polish | Fixed | Three dots in a line → "Dot N is not an angle. It is in a line. Tap Start over." N is the ringed middle dot. The static `DRAW_WHY` is replaced by `drawWhyText(bad)`, and `onBad` now passes `{ why, at }`. | `diagrams/DotGridDraw.tsx:62-70`; `units/ClassifyingShapesByAttributes.tsx` (NowTry, drawProblem) |
| SHE2-04 | Minor | Fixed | Pool words keep their own plurals: `{ one, many }` (pizza/pizzas, pie/pies, cake/cakes, sandwich/sandwiches). Story and labels use `t.many`. Brute force: 0 plural slips in 6,000 draws. | `units/EqualSharesOfCirclesAndRectangles.tsx:574-590` |
| SHE2-05 | Minor | Fixed | Check Q3 step 2 nudge: "Cut the blue triangle. Turn the small part. Lay it on the other blue part." The why-no line is "They look different." plus the same three sentences. Both are colored. Also the `LOOK.sameSize` line: "Look here. Cut the blue triangle. Turn the small part. Lay it on the other blue part." | `units/EqualSharesOfCirclesAndRectangles.tsx:46, 226-240` |
| SHE2-06 | Minor | Fixed | `gridFrames` has 2 new tail frames: `sameAsk` → `fits`. One square is laid on the next and fits: "Lay one part on the next one. It fits. Every part is the same size." The Check Q2 Yes-twin show-it plays them, with matching showText. The Practice "Same size?" Yes Show me plays them too: "Lay one part on the next one. It fits." | `diagrams/scenes2.tsx:362-369`; `units/PartitioningRectangles.tsx:155-158, 649-657` |
| SHE2-07 | Polish | Fixed | "Look at the other side of the cube. That face makes the pair." | `units/ClassifyingShapesByAttributes.tsx:730` |
| SHE2-08 | Polish | Fixed | Story: `byName` → "Count its angles. Then draw it." The other half keeps "Name it. Then draw it." | `units/ClassifyingShapesByAttributes.tsx:621` |
| SHE2-09 | Polish | Fixed | "You counted the columns. A row goes across." | `units/PartitioningRectangles.tsx:602` |
| SHE2-10 | Polish | Fixed | "A fourth is smaller than a third. More shares make smaller shares." | `diagrams/scenes3.tsx:477` |
| SHE2-11 | Polish | Fixed | Check Q4 wrong 4 → "Count the faces in pairs. Each face has a pair on the other side." | `units/ClassifyingShapesByAttributes.tsx:307` |
| SHE2-12 | Minor | Fixed (lead call) | see above | |
| SHE2-13 | Minor | Fixed (lead call, shared) | see above | |
| SHE2-14 | Polish | Fixed | "One is cut into halves. The other is cut into thirds." | `units/EqualSharesOfCirclesAndRectangles.tsx:584` |

## Changed files

Lab:
- `diagrams/DotGridDraw.tsx`
- `diagrams/scenes1.tsx`
- `diagrams/scenes2.tsx`
- `diagrams/scenes3.tsx`
- `units/ClassifyingShapesByAttributes.tsx`
- `units/ClassifyingShapesByAttributesTest.tsx`
- `units/PartitioningRectangles.tsx`
- `units/EqualSharesOfCirclesAndRectangles.tsx`

The shell `MG5/MG5_ShapesAndEqualSharesLab.tsx` was not changed.

Docs:
- `_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md`
- `src/pages/admin-glossary/glossaryData.ts` (the "Letter A or the word a" entry describes the new rule)

**Shared (affects other labs):** `shared/tts/mathSpeech.ts` `isLetterA`. This changes the voice in MG10 Numerical Expressions & Patterns, MG7 Division, MG8 Angles, MG8 Multiplicative Comparison, MK1 Counting, MM1 Exponents, MM1 Negative Numbers and MM1 Ratio, on the letter-label lines listed above only.

## New or rewritten student text

- **Unit 1 Watch "Draw it"**
  - "Each side has a mark. All the sides are the same length."
  - "It looks lopsided. Its sides are not the same."
  - Picture labels "short" and "long".
- **Unit 1 Watch "A cube":** none. The new Look here uses step 2 as it is.
- **Unit 1 Check**
  - Q4 why (4): "Count the faces in pairs. Each face has a pair on the other side."
  - Q4 follow-up Look here: "Look here. Look at one face. Count its sides."
- **Unit 1 Practice "Draw a shape"**
  - Story: "Count its angles. Then draw it." (byName)
  - Prompt: "Draw a {name}. Tap one dot for each angle. The sides join." (name-pick draws)
  - Hint: "How many angles does a {name} have? Each dot is an angle."
  - Counter: "N dots" / "1 dot".
- **Unit 1 Practice "A cube"**
  - Prompt: "How many more faces?"
  - Hint: "Count the faces with no number. Count the faces you can't see too."
  - Show me: "Count the new faces: top 1, bottom 2, left 3, right 4. 4 more faces."
  - Wrong 6: "6 is all the faces. {2|4} have numbers already. How many more?"
  - Pair hint: "Look at the other side of the cube. That face makes the pair."
- **Unit 1 cube picture captions**
  - "Count the new faces. Top: 1. Bottom: 2. Left: 3. Right: 4. 4 more."
  - "{2|4} + {4|2} = 6. 6 faces in all."
- **Unit 1 Practice "Angles and sides"**
  - Title.
  - New Show me end caption: "Each side has a mark. All its sides are the same length."
- **Unit 1 Test Q8:** "Which face makes a pair with the {face} face?" Explain: "The {face} and the {pair} are a pair."
- **Dot grid**
  - "Dot N is not an angle. It is in a line. Tap Start over."
  - "Dot N is on a side. Sides meet only at the angles. Tap Start over."
- **Unit 2**
  - Check Q2 Yes-twin showText: "Lay one part on the next one. It fits. Every part is the same size." The same line is the new picture caption.
  - Practice "Same size?" Yes Show me: "Lay one part on the next one. It fits."
  - Practice rows diagnose: "You counted the columns. A row goes across."
- **Unit 3**
  - "Not thirds" captions:
    - "Here is a rectangle, cut into parts. Count them."
    - "3 parts. Are they thirds? Lay the blue part on the orange part."
  - Check Q3 nudge: "Cut the blue triangle. Turn the small part. Lay it on the other blue part."
  - Check Q3 why-no: "They look different. Cut the blue triangle. Turn the small part. Lay it on the other blue part."
  - Look here: "Look here. Cut the blue triangle. Turn the small part. Lay it on the other blue part."
  - Watch: "A fourth is smaller than a third. More shares make smaller shares."
  - Practice compare:
    - Story: "Two {cakes|sandwiches|pizzas|pies}, the same size. One is cut into {a}. The other is cut into {b}."
    - Smaller caption: "{A fourth} is smaller than {a half}. More shares make smaller shares."

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: **pass** (clean).
- `npx eslint` on the 10 changed files: **0 errors** (38 warnings, all the existing react-refresh warnings).
- `npx vite build`: **pass** (chunk-size warnings only).
- **Test/unit import check:** pass. `ClassifyingShapesByAttributesTest.tsx` imports only `diagrams/` and shared code.
- `node scripts/english-check.cjs --grade 2` (lab folder + shell, `--all`):
  - 373 strings, 51 flags. All flags are the same false-alarm kinds as round 2: "1 points" / "1 are" (N is never 1), "in all", "pair", "whole", the "Equal or not?" title, and the shell home text joined together.
  - The 3 new flags are "pair" / "in all" in the new Test Q8 and cube captions.
  - 0 task or after-answer strings are over the 12-word limit.
- **Brute force** (esbuild bundle of the real factories; 6,000 draws per Practice bucket, 3,000 sittings per Test; script `scratchpad/r2fix/bf.tsx`, output `scratchpad/r2fix/bf.out`):
  - No typed answer is printed earlier in any bucket. No wrong-answer reason prints the answer (values 0–40 tried).
  - Yes/No is 49.8–50.7% in Practice and 49–51% in every Test slot.
  - **Unit 1 Test Q8** varies: the top / right / bottom / front / back / left are 16–17% each.
  - Cube Practice: typed answers 6: 51%, 2: 26%, 4: 24%. The 2nd step is "a square" 26% of the time, a pair the rest.
  - 0 plural slips in all buckets ("sandwichs", "1 faces", …).
  - Draw-after-name-pick prints the dot count 0 times.
  - "Try one like it" repeats the same problem 0 of 400 times in every bucket.
  - The dot grid has 0 disagreements with an independent simple-polygon check (150,000 random sets each for 3–6 dots).
  - Unchanged from round 2: the Unit 2 / Unit 3 / Module "sittings with two identical question+answer" counts. These come from Yes/No questions that share a prompt.
- **Headless Edge** (own port 9910, own profile, vite on 9911, 820 × 1180, touch on), with a temporary harness that was deleted afterwards. Edge and vite were stopped and the profile removed. Screenshots in `screenshots/`:
  - `r2-fix-cube.png`:
    - Cube "how many more", lit 2: ask / show-it end / all.
    - lit 4: rest.
    - The hint.
    - The lit-0 Check Q4 frame, unchanged.
  - `r2-fix-dots.png`:
    - The "Dot 4 is on a side…" message with the ring on dot 4.
    - The "Dot 2 is not an angle…" message with the ring on dot 2.
    - A valid square.
  - `r2-fix-draw.png`:
    - Draw it steps name → same (tick marks) → lopsided (short / long) → still.
    - The Angles and sides Show me end.
  - `r2-fix-grid.png`:
    - The new "How many rows?" hint (outlines + arrows).
    - Yes-twin sameAsk → fits.
    - Not thirds ask / lay.
    - Which is smaller end.
  - `r2-u1-check-q4-face-lookhere.png`: a live walk of Unit 1 Check Q1–Q4. The follow-up was missed twice, then Look here. The front face is lit, step 2 is read, and the speech log is above. 0 console errors.

## Noticed, not fixed

1. In Draw it step 7, the "long" label sits on a grid dot (readable; `r2-fix-draw.png`). It could move further right if the next round wants that.
2. The `look-2026-12-04.md` / mockup still describe the Practice title as "Two rules". The mockup is history, so it was left as is.
3. Rule proposals from both round-2 reports are still for the wrap-up rule-proposals page, as the merged list says. The round-2 curriculum report §7 has 5 proposals; the English report §6 has 3.
