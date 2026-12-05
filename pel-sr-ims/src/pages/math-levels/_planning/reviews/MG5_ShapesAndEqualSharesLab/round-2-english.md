# MG5 Shapes & Equal Shares — round 2, English check (2026-12-04)

- **Lab:** `MG5/MG5_ShapesAndEqualSharesLab.tsx` (shell) + `MG5/ShapesAndEqualSharesLab/` (3 units, 3 unit Tests, Module Test), after the round-1 fixes (`round-1-fixes.md`).
- **Grade assessed:** 2nd (MG5; 2.G.1–2.G.3). Read-alone text also checked against the 1st-grade file. Read-aloud is on.
- **Followed:** `round-1-merged.md` (Mr. Lee's 5 word calls), `decisions-2026-12-04.md`. I did not re-report what those settle, except where a fix caused a new problem (SHE2-01).
- **Note on `git diff`:** the whole lab folder is new since the last commit, so the diff shows all of it. I re-read every student-facing string in the unit, Test and diagram files instead.
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <lab folder> --all` → 367 strings, 48 flags. **0% over the 12-word limit** for task and after-answer text. The one "long" flag is the shell's home text joined together. The other 47 are false alarms: `1 points` / `1 are` (N is never 1), "in all" (taught), "whole" (always "the whole circle/square/rectangle/pizza", never a bare "a whole"), "pair" (shown in the picture), and the "Equal or not?" title.
- **Voice:** I bundled `shared/tts/mathSpeech.ts` with esbuild and ran `speakableText` on 48 sample lines from this lab and from MG3, MG4, MG5 Even/Odd, MG5 Measurement, MG6 and MG10 (results in §0b).
- **Generated text:** I read every Practice template, every Test and Module Test question, and every Check twin, at their smallest and largest values. I checked a/an, plurals, "1 …" slips, and that the colored words match the picture's colors. I found one plural slip (SHE2-04).

## 0. Status of last round's English fixes

| ID | Was | Status | Where it is now |
|---|---|---|---|
| SHE1-01 | Major | **Fixed** | `shared/tts/mathSpeech.ts:182` (the verb list). Lab lines reworded too: `units/ClassifyingShapesByAttributes.tsx:274, 762` "Count shape A. How many angles?". All speak "ay" (§0b). |
| SHE1-02 | Minor | **Fixed** | "This rectangle has 8 parts…" (`diagrams/scenes2.tsx:93`); "This circle has equal shares." (`units/EqualSharesOfCirclesAndRectangles.tsx:132`); "Look at the parts of this …" (`:473`, `units/PartitioningRectangles.tsx:643`); "2 faces have numbers." "Cut into" is left only where it names the cut (Mr. Lee's call). |
| SHE1-03 | Minor | **Fixed** | "Two squares. They are the same size.", "Two pizzas, the same size.", "Three rectangles, all the same size.", Test "Two pizzas are the same size." (A Test picture's screen-reader label still says "Two wholes"; it is never read aloud: `units/EqualSharesOfCirclesAndRectanglesTest.tsx:226`.) |
| SHE1-04 | Polish | **Fixed** | Retry reasons are statements ("Look for a gap."). |
| SHE1-05 | Major | **Fixed** | `units/ClassifyingShapesByAttributes.tsx:262` "Count the angles of shape A. A quadrilateral has 4." |
| SHE1-06 | Major | **Fixed** | `:241` "Count the angles. The angle that points in counts too." Correct for both twins (Yes and No). |
| SHE1-07 | Minor | **Fixed** | "dent" is gone from student text. The labels say "points in". |
| SHE1-08 | Minor | **Fixed** (new Polish, SHE2-07) | `:716` "Which face makes a pair with the top face?" The new hint's wording is slightly off. |
| SHE1-09 | Minor | **Fixed** | `:42` "Look here. Count the angles, not the look." |
| SHE1-10 | Minor | **Fixed** (new Polish, SHE2-08) | `:615, :629–630` say "Tap". The story "Name it." does not fit the half of the draws that ask for a count. |
| SHE1-11 | Minor | **Fixed, but caused a new problem** (SHE2-01) | `diagrams/scenes1.tsx:362` "Lopsided means not even." "Even" is a number word in the MG5 Even/Odd lab. |
| SHE1-12 | Polish | **Fixed** | `:568` |
| SHE1-13 | Polish | **Fixed** | `:363` "Now you try. Pick how many angles. Then tap that many dots." plus big "3 angles"…"6 angles" buttons. |
| SHE1-14 | Major | **Fixed** | `units/PartitioningRectangles.tsx:145, 157, 179` "Lay one part on the next one. Look for a gap." |
| SHE1-15 | Minor | **Fixed** | `diagrams/scenes2.tsx:102, 287`; `LOOK.move` `units/PartitioningRectangles.tsx:31` |
| SHE1-16 | Minor | **Fixed** | `:741` |
| SHE1-17 | Minor | **Fixed** | `:317–320` "Yes! 1 row of 3. 3 squares." ("1 square" when there is 1 column.) |
| SHE1-18 | Minor | **Fixed** (decision 4) | `:566` The words-only draw asks just "How many squares in all? Add the rows." |
| SHE1-19 | Polish | **Fixed** | `:613` |
| SHE1-20 | Major | **Fixed** | `units/EqualSharesOfCirclesAndRectangles.tsx:41–50`. No Look here line says an answer. |
| SHE1-21 | Major | **Fixed** | `:196` |
| SHE1-22 | Major | **Fixed** | `units/EqualSharesOfCirclesAndRectanglesTest.tsx:191` "How many halves make the whole circle?" (Unit 3 Test Q6, Module Q13) |
| SHE1-23 | Minor | **Fixed** (decision 4) | `:221` "Are the two blue parts the same size?". In the Watch (`diagrams/scenes3.tsx:351–386`), the labels say "2 parts" until "It fits. Same size. They are halves." |
| SHE1-24 | Minor | **Fixed** | `:252` |
| SHE1-25 | Minor | **Fixed** | `:292` |
| SHE1-26 | Minor | **Fixed** | `:274`, `:592` |
| SHE1-27 | Minor | **Fixed** | `:374` |
| SHE1-28 | Minor | **Fixed** (decision 4) | `diagrams/scenes3.tsx:362` "from one angle to the other" |
| SHE1-29 | Minor | **Fixed** | Q2 → `LOOK.ntCount` "Count each part once."; Q3 → `LOOK.ssCount` "Count the parts of one square." |
| SHE1-30 | Polish | **Fixed** | `:282` "a half" is blue and "a third" is green, matching the compare picture (N_COLOR). |
| SHE1-31 | Polish | **Fixed** | |
| SHE1-32 | Polish | **Fixed** | `diagrams/scenes3.tsx:261` |
| SHE1-33 | Polish | **Fixed** | "What is each share?" in the Check, Practice and Test |
| SHE1-34 | Minor | **Partly fixed** (SHE2-12) | `vocabulary.md` was rewritten. It still lacks "Two rules" / "rules" and "covers more", and still lists "same length" as open. |

**Summary:** 33 Fixed (3 of them with a small new Polish item), 1 Fixed but caused a new problem (SHE1-11 → SHE2-01), 1 Partly fixed (SHE1-34). Not fixed: 0.

### 0b. Voice check (shared `mathSpeech.ts:182`, more verbs after a capital "A")

`speakableText` results:

| Text | Spoken | OK? |
|---|---|---|
| How many angles does shape A have? | …shape **ay** have? | ✓ |
| Shape A follows both rules. / Shape A has both. / Shape A looks lopsided. | Shape **ay** … | ✓ |
| Count shape A. How many angles? / Here are shapes A, B and C. / Shape A: 1, 2, 3, 4, 5. | **ay** | ✓ |
| Shape A makes a pair. / Picture A shows 3 rows. / Picture A has 3 rows. (MG5 Even/Odd) | **ay** | ✓ |
| A was / A fits / A gets / A goes … (label at the start) | **ay** | ✓ (the article "a" never comes before these verbs) |
| Is it A or B? / Rectangle A is 3 by 4. (MG6) / A is 3 blocks longer. (MG3) | **ay** | ✓ |
| A pencil on an inch ruler. / A shape has 5 angles. / A row goes across. / A pair is on … / A half is bigger. / A third covers … / A fourth is … / A corner is called an angle. / A quadrilateral has 4 angles. / A cube has 6 faces. / A face has straight sides. | article (unchanged) | ✓ |
| "A " (a text node ending in "A " before a JSX part) | article | ✓ |
| It is 8:00 a.m. now. | "8 o'clock ay em" | ✓ |

**No lab's article "A …" became "ay".** I searched all of `math-levels/` for a capital "A" followed by each added verb. Every hit is a letter label. I also searched for a letter label followed by JSX (`Shape A <…>`, `A {L}`), which the trailing-space rule would turn into the article. There are none.

One older gap remains in other labs (not caused by this fix): see SHE2-13.

## 1. Verdict

**Ready on the English: 0 Blocker, 0 Major.** Every round-1 Major is fixed. The new text is short (no sentence over 12 words), the Look here lines and wrong-answer lines give no answers, and the colors match. Seven Minor items are left. The most useful ones:
- "Lopsided means not even." uses a word that means something else in the MG5 Even/Odd lab (Ask user).
- The dot grid's "The sides touch." does not say which side or where.
- A Practice story spells "sandwichs".

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%) | Strong | Strong | — | Strong | Strong |
| Unit 1 Name a Shape | Strong (0%) | Strong | OK ("not even", "The sides touch", "Two rules") | — | Strong | Strong |
| Unit 2 Rows and Columns | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 Equal Shares | Strong (0%) | OK ("sandwichs", "Lay it on.") | Strong | Strong | Strong | Strong |
| Unit Tests + Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |

## 3. Findings

Severity: Blocker 0 · Major 0 · Minor 7 · Polish 7 (14 in all).

### Unit 1: Name a Shape by Counting

**SHE2-01 · Minor · Ask user · "Lopsided means not even." "Even" is a number word in this module.**
- Where: `diagrams/scenes1.tsx:362`. Click path: Unit 1 → Explore → Watch → tab "Draw it" → step 6. The Check Q3 Look here (1st miss) also jumps here. This is said every time the Watch reaches that step.
- Why: grade-2 students meet "even" as a number word (even and odd numbers, 2.OA.3) in MG5 Even/Odd & Arrays, in this same level. "Not even" can be heard as "odd". English learners keep one meaning per word (english-learners.md; traps §1 "Everyday words with a math meaning").
- Breaks: math-language-traps.md §1; english-learners.md (one word, one meaning).
- This was Mr. Lee's word call in round 1, so **Ask user**. Options:
  - (a) Keep "Lopsided means not even."
  - (b) **Recommended:** `It looks lopsided. Its sides are not the same.` (5 + 5 words). This uses the taught word "sides" and sets up "all sides the same length" in Practice "Two rules".
  - (c) `It looks lopsided. It leans to one side.`
- If (b) or (c), update the `vocabulary.md` "lopsided" row.

**SHE2-02 · Minor · Dot grid "The sides touch." does not say what is wrong.**
- Where: `diagrams/DotGridDraw.tsx:67`. Click path: Unit 1 → Explore → Now you try (or Practice → Draw a shape) → tap dots so that a corner lands on another side. See `screenshots/r1-u1-dotgrid-sides-touch.png`: dot 5 sits on side 2–3. This happens only on that kind of tap pattern, which is rare.
- Text: "The sides touch. Tap Start over and try other dots."
- Why: in every shape, two sides touch at each angle, so "the sides touch" sounds normal to a student. Nothing on the picture marks the spot (the "in a line" case gets a violet ring; this case gets none).
- Breaks: checklist §2 (feedback must name the error a student can see); grade-2.md (concrete words).
- Rewrite: `` `Dot ${k + 1} is on a side. Sides meet only at the angles. Tap Start over.` `` (5 / 6 / 3 words). The fixer would have `drawCheck` return `at: k` for "touch" and draw the same violet ring as "line" (`:126`). If the dot number is hard to get, use: "A dot is on a side. Sides meet only at the angles. Tap Start over."

**SHE2-03 · Polish · "These 3 dots are in a line." The ring marks only one dot.**
- Where: `diagrams/DotGridDraw.tsx:65` (ring at `:126`; `screenshots/r1-u1-dotgrid-line-ring.png`).
- Why: the line names 3 dots but the picture rings one. The hint says "Each dot is an angle.", so naming the ringed dot ties the two together.
- Rewrite: `` `Dot ${at + 1} is not an angle. It is in a line. Tap Start over.` `` (6 / 5 / 3 words).

**SHE2-07 · Polish · Practice → A cube hint: "A pair is on the other side of the cube."**
- Where: `units/ClassifyingShapesByAttributes.tsx:717` (Practice → A cube, 2nd step, about half the problems).
- Why: a pair is two faces; the hint means "the matching face".
- Rewrite: "Look at the other side of the cube. That face makes the pair." (8 / 5 words)

**SHE2-08 · Polish · Practice → Draw a shape: the story "Name it. Then draw it." does not fit half the draws.**
- Where: `units/ClassifyingShapesByAttributes.tsx:615`. In half the draws (`byName`), step 1 asks "How many angles does a pentagon have?", so nothing is named.
- Rewrite: `story: byName ? <>Count its angles. Then draw it.</> : <>Name it. Then draw it.</>`

**SHE2-11 · Polish · Check Q4 wrong-answer line lists all 6 faces.**
- Where: `units/ClassifyingShapesByAttributes.tsx:302`. Click path: Unit 1 → Check → Q4 "How many faces does a cube have?" → type 4.
- Text: "Count the faces in pairs: front and back, top and bottom, left and right." Counting the six words in the line gives the answer.
- Rewrite: "Count the faces in pairs. Each face has a pair on the other side."

### Unit 2: Rows and Columns of Squares

**SHE2-06 · Minor · The text under a "same size: Yes" show-it does not match the picture's captions.**
- Where:
  - Check Q2 twin when its answer is Yes: `units/PartitioningRectangles.tsx:154, 158`. Click path: Unit 2 → Check → Q2 → tap Yes (wrong) → twin → miss twice. This happens on half of the visits.
  - Practice → Same size?, Yes draws, Show me: `:653–654`.
- What happens: the show-it plays `gridFrames` from `ask` to `row`. Its captions are "Here is a rectangle cut into parts." and "Count the top row: 1, 2, 3, 4." The text beside it says "Every part is the same size. They are same-size squares." (Check) or "Every part is the same square." (Practice). The picture never shows the parts being the same size, and "the same square" is not natural English.
- Breaks: task rule "caption = spoken line"; english-learners.md (model correct English).
- Rewrite (English): Check twin `showText: "Lay one part on the next one. It fits. Every part is the same size."`. Practice `showMe: "Lay one part on the next one. It fits."`, matching the No branch.
- Needs a picture change (out of my lane): give equal grids a "lay … it fits" frame, as the uneven grids already have, and play to it.

**SHE2-09 · Polish · "That is the columns."**
- Where: `units/PartitioningRectangles.tsx:598` (Practice → Add the rows, picture draws asking "How many rows?", when the student types the column count).
- Rewrite: "You counted the columns. A row goes across." This matches `:613` "You counted the rows."

### Unit 3: Equal Shares

**SHE2-04 · Minor · Generated plural "sandwichs".**
- Where: `units/EqualSharesOfCirclesAndRectangles.tsx:563` (`pick(["cake", "sandwich"])`), used at `:571` (story "Two sandwichs, the same size. One is cut into …") and `:575–576` (picture labels). Click path: Unit 3 → Practice → Which is bigger? / Which is smaller?. It shows up in about 1 in 4 of these problems (rectangle draws, then sandwich). The voice says "sandwitch-s".
- Breaks: grammar of generated text (checklist §2 plurals).
- Rewrite: keep a plural with each word: `pick([{ one: "cake", many: "cakes" }, { one: "sandwich", many: "sandwiches" }])`, then "Two {many}, the same size." and "the whole {one}". Or drop "sandwich" and use "cake" / "pan of corn bread". The simplest fix is `["cake", "brownie"]`.

**SHE2-05 · Minor · Check Q3: "Cut the triangle. … Lay it on." Which triangle? Lay it on what?**
- Where: `units/EqualSharesOfCirclesAndRectangles.tsx:227` (nudge) and `:228` (why "no"). Click path: Unit 3 → Check → Q3 2nd part "Are the two blue parts the same size?" → No.
- Why: the square cut from one angle to the other has two triangles (blue and orange). "Lay it on." has no object. The Watch and the show-it say "Cut the blue triangle." and "Lay it on the other blue part.", so the same words are already taught.
- Rewrite:
  - nudge: `<>Cut the <A>blue triangle</A>. Turn the small part. Lay it on the other <A>blue part</A>.</>`
  - why no: `<>They look different. Cut the <A>blue triangle</A>. Turn the small part. Lay it on the other <A>blue part</A>.</>` (every sentence 7 words or fewer)

**SHE2-10 · Polish · "A fourth is smaller still."**
- Where: `diagrams/scenes3.tsx:476` (Watch → Which is bigger? → last step).
- Why: "still" meaning "even more" is an idiom that English learners read as "not moving". Don't use "even" either (SHE2-01).
- Rewrite: `<><Pk>A fourth</Pk> is smaller than <G>a third</G>. More shares make smaller shares.</>`

**SHE2-14 · Polish · "One is cut into halves. One is cut into thirds."**
- Where: `units/EqualSharesOfCirclesAndRectangles.tsx:571` (Practice → Which is bigger? story).
- Rewrite: "One is cut into halves. The other is cut into thirds." This models standard English for the 2nd item and keeps the colors.

### Vocabulary list

**SHE2-12 · Minor · `vocabulary.md` still needs a few rows.**
- File: `_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md`.
- Add these rows:
  - **"Two rules"** (Practice title, Unit 1). "rule" is never taught and is not used anywhere else in the lab. **Ask user:** rename the title to "Angles and sides" (plain), or keep it and add the row.
  - **"Which one covers more?"** (Unit 3 Check Q4 wrong line). "covers" is taught in the Watch ("covers only part of"), so add it to that row.
  - The "lopsided" row: add the SHE2-01 decision.
- "same length" is still marked "Used before taught" (open since round 1; that is the curriculum checker's lane).
- If SHE2-02/-03 are taken, update the dot-grid row to "Dot N is on a side. / Dot N is not an angle.".

### Shared speech (other labs)

**SHE2-13 · Minor · Ask user · Labels before words not on the list still read "uh" in other labs (not caused by this round).**
- Where: MG10 Numerical Expressions & Patterns: `units/Patterns.tsx:75, 131, 219, 345, 359, 380`, `lib/patternSteps.ts:34, 65, 81, 99`, `units/PatternsTest.tsx:61, 62, 136, 140`. The lines are "…the matching Pattern A term.", "the A term", "(Pattern A term, Pattern B term)". A search also finds "Team A inflates", "Store A sells", "Angle A measures", "Story A uses", "Account A owes" elsewhere in the upper-grade labs. `isLetterA` sees "term", "sells", etc., which are not in `AFTER_LETTER`, so the voice says "Pattern uh term". MG5 Shapes is not affected.
- Why it matters: "the uh term" confuses listeners, and adding words to the list one at a time keeps missing cases.
- Proposed shared rule (one change in `shared/tts/mathSpeech.ts` `isLetterA`): a capital "A" is the letter when the word before it is "the" or "its", or a capitalized word in the middle of a sentence ("Pattern A", "Team A", "Store A"). In those places the article "a" cannot follow. "A pencil" at the start of a sentence stays the article. This needs Mr. Lee's OK because it changes the voice in every lab. Test with the same 48 samples plus the MG10 lines.

## 4. What's working well

- Every new line is short. The longest new sentence is 9 words ("Now you try. Pick how many angles. Then tap that many dots.").
- Wrong-answer lines and Look here lines name an action ("Look for a gap.", "Count the parts of one square.") and never the result. The random Yes/No twins have the right line for both answers.
- Mr. Lee's word calls are carried out exactly: "blue parts" until the Watch shows they fit; "from one angle to the other"; the words-only "Add the rows" asks one total; "cut into" only where it names the cut.
- The shortened Thirds Watch (5 steps) keeps the bridge line, the stacked 1 over 3 (skipped by the voice), and "3 thirds make the whole circle." Its caption matches its `speak` line.
- Key Ideas now state the method ("The count tells the name, not the look.", "Count the equal shares to name them.") with no answers.
- The colors match everywhere I checked: share 0 is blue and is named "blue part" or "a fourth" in blue; compare pictures use N_COLOR (halves blue, thirds green, fourths pink).
- No a/an slips. Every shape name and share name takes "a".

## 5. Out of my lane (for the curriculum checker)

- SHE2-06: equal grids have no "lay one part on the next … it fits" frame, so a Yes show-it cannot show that the parts are the same size.
- SHE2-02: the "touch" case has no ring on the picture.
- "same length" (Practice "Two rules", Test Q10) is still not shown in a Watch.

## 6. Guideline gaps (proposed, not edited)

- `math-language-traps.md` §1: "A word can have a math meaning in a sibling lab of the same level: don't explain a word with 'even' or 'odd' outside number work in grade 2 (for example, 'Lopsided means not even.') (from MG5 Shapes round 2, 2026-12-04; grades 2–3)."
- `checklist.md` §2 (generated text): "Pluralize pool words with a stored plural, not `${word}s` (for example, sandwich → sandwiches) (from MG5 Shapes round 2, 2026-12-04; all grades)."
- `math-language-traps.md` §8: "A letter label after 'the' or after a capitalized noun ('the A term', 'Team A sells') is read 'uh' unless `mathSpeech.ts` knows the next word. Check every label line with `speakableText` (from MG5 Shapes round 2, 2026-12-04; all grades)."

## 7. What I could not check

- Real iPad / iOS voice: I checked `speakableText`, not the speech engine.
- Show-its and the dot grid on screen. I read them in code; the two screenshots are from round 1.
- I did not bundle and run the React generators. I read every template branch at its smallest and largest values instead.
