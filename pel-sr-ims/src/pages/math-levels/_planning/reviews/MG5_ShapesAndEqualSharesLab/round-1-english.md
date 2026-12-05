# MG5 Shapes & Equal Shares — round 1, English check (2026-12-04)

- **Lab:** `MG5/MG5_ShapesAndEqualSharesLab.tsx` (shell) + `MG5/ShapesAndEqualSharesLab/` (3 units, 3 unit Tests, Module Test).
- **Grade assessed:** 2nd (MG5 = 2nd; standards 2.G.1, 2.G.2, 2.G.3 confirm it). Read-alone text also checked against the 1st-grade file (behind students, English learners). Read-aloud is on.
- **Followed:** Mr. Lee's `decisions-2026-12-04.md` (angles + one bridge line, equal shares vs parts, fourths + one "quarters", stacked 1 over 3 in the Thirds Watch only, color-matched words, cube faces 1–6 in pairs). I did not report anything those decisions settle.
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <lab folder> --all` → 353 strings, 51 flags, **0% over the 12-word limit** in every kind (the one "long" flag is the shell's home text glued together). The rest: 24 `1 points` (no generator here can make 1), 8 "in all" (taught in the Unit 2 Watch), 8 "whole" (see SHE1-22), 4 passive (SHE1-02), 3 "pair" (picture shows it). All read.
- **Voice:** I bundled `shared/tts/mathSpeech.ts` and ran `speakableText` on sample lines (SHE1-01 is the one real voice problem).
- **Generated text:** read every template in every Practice bucket, Test and Module Test question at its smallest and largest values (no counts of 1 are possible except Unit 2 "Now you try", SHE1-17). Shape names all take "a"; no a/an slips; plurals (pizzas, pies, cakes, sandwiches) fine.

## 1. Verdict

The English is short and plain (no sentence over 12 words), the decisions are carried out, and the colors match. **Not ready yet** because of 7 Major items: in four places a wrong-answer line or a Look here line says the answer, one Test question asks "How many halves make a whole?" with no picture (heard as "a hole"), and the voice reads "shape A have" as "shape uh have".

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%) | Strong | Strong | — | Strong | Strong |
| Unit 1 Name a Shape | Strong (0%) | OK (passive "are counted") | OK ("dent", "lopsided", "goes with") | — | Weak (SHE1-01) | Strong |
| Unit 2 Rows and Columns | Strong (0%) | OK ("is cut into") | Strong | Strong | Strong | Strong |
| Unit 3 Equal Shares | Strong (0%) | OK ("two same …", "is cut into") | OK ("corner to corner") | — | OK (SHE1-22) | Strong |
| Unit Tests + Module Test | Strong (0%) | Strong | Strong | Strong | Weak (SHE1-22) | Strong |

## 3. Findings

Severity: Major 7 · Minor 19 · Polish 8 (34 in all). No Blockers.

### Across the lab

**SHE1-01 · Major · Voice: "shape A have" and "Shape A follows" are read with "A" as the article ("uh").**
- Where: `units/ClassifyingShapesByAttributes.tsx:260` (Unit 1 → Explore → Check for Understanding → Q3, 2nd part "How many angles does shape A have?"); `:717` (Unit 1 → Practice → Two rules, step 1, when shape A is asked, 1 in 3 problems); `:737` (Two rules wrap-up "Shape A follows both rules.", 1 in 3).
- Why: `mathSpeech.ts` `AFTER_LETTER` = to, is, and, or, has. "have" and "follows" are not in it, so `speakableText("How many angles does shape A have?")` stays as is and the engine says "shape uh have". Checked by running `speakableText`. ("Shape A." / "shape A:" / "Shape A has" are fine.)
- Breaks: traps §8 "A capital letter as a name".
- Rewrite (lab-local, no shared change):
  - `:260` → `Count shape A. How many <C>angles</C>?`
  - `:717` → `Count shape {L[askI]}. How many <C>angles</C>?`
  - `:737` → `` `Shape ${L[t]} has both: ${n} angles, and all sides the same length.` `` (9–11 words)
- Better long-term (needs the user's OK, shared file): add `"have"` and `"follows"` to `AFTER_LETTER` in `shared/tts/mathSpeech.ts:178` (the article "a" never comes before them).

**SHE1-02 · Minor · Passive "is cut into …" / "are counted" in stories and captions.**
- Where: `units/PartitioningRectangles.tsx:553` (Practice → Same size?: "A rectangle is cut into 6 parts."), `diagrams/scenes2.tsx:93` (Watch → Not the same size step 1), `units/EqualSharesOfCirclesAndRectangles.tsx:121, 153, 392, 439` (Check Q1, Q2; Practice Name the share / Equal or not? stories), `:526` ("One is cut into …"), `diagrams/scenes1.tsx:268` + `ClassifyingShapesByAttributes.tsx:631, 652` (Practice → A cube: "2 faces are counted." / "2 are counted. Count on.").
- Breaks: grade-2.md → Grammar "not yet: passive voice".
- Rewrite (the lab already says "This rectangle has 3 parts." in the Not thirds Watch; use that form):
  - "A rectangle is cut into 6 parts." → "This rectangle has 6 parts."
  - "This rectangle is cut into 8 parts. Are they same-size squares?" → "This rectangle has 8 parts. Are they same-size squares?"
  - "This circle is cut into equal shares. How many equal shares?" → "This circle has equal shares. How many?"
  - "This rectangle is cut into parts. How many parts?" → "This rectangle has parts. How many parts?"
  - "This {thing} is cut into equal shares." → "This {thing} has equal shares."; "…is cut into parts." → "This {thing} has parts."
  - "2 faces are counted." → "2 faces have numbers."; diagnose "2 are counted. Count on." → "2 faces have numbers. Count on from 2."
  - Keep "cut into" where it names the action and the picture shows the cut ("This one is cut into halves", "Are both squares cut into halves?"): it is one fixed phrase in this lab. **Ask user** if those should stay.

**SHE1-03 · Minor · "Two same squares", "Two same pizzas", "Three same rectangles", "two same wholes" is not standard English.**
- Where: `EqualSharesOfCirclesAndRectangles.tsx:197, 239, 481, 526`; `EqualSharesOfCirclesAndRectanglesTest.tsx:70`; captions `diagrams/scenes3.tsx:392, 453, 498, 543`.
- Why: English learners copy it; "two same wholes" (scenes3:453) is also an odd plural noun that is spelled like it sounds like "holes".
- Breaks: english-learners.md (model correct English); grade-2.md "Watch for" whole/hole.
- Rewrite: "Two squares. They are the same size." (the Same size Watch already says this). "Two pizzas. They are the same size." "Three rectangles, all the same size." scenes3:453 → `` `Here are two ${shape}s. They are the same size.` `` Test:70 → `` `Two ${thing}s are the same size. Which is bigger: ${…} or ${…}?` `` (10 words).

**SHE1-04 · Polish · Some retry reasons end in a question.**
- Where: `PartitioningRectangles.tsx:143` ("Lay one part on the next one. Does it fit?"), `:224` (why 8 "…How many rows of 2?"); `EqualSharesOfCirclesAndRectangles.tsx:172`, `:202` (why 1), `:227`, `:244` (why 1).
- Why: the reason plays just before the retry question; two questions in a row. (checklist "Retry reasons", rule scope K–1, so Polish here.)
- Rewrite: "Lay one part on the next one. Look for a gap." · "8 is all the squares. Make rows of 2." · "Lay the blue part on the orange part. Look for a gap." · "A half is one share. Count them all." · "A third is one share. Count them all."

### Unit 1: Name a Shape by Counting

**SHE1-05 · Major · Check Q3 wrong-answer line says the next step's answer.**
- Where: `ClassifyingShapesByAttributes.tsx:248`. Unit 1 → Explore → Check for Understanding → Q3 "Which shape is a quadrilateral?" → tap A.
- Text: "Count the angles of shape A. It has 5." The very next step asks "How many angles does shape A have?" (answer 5). Every student who taps A first gets it.
- Breaks: checklist "Giveaways" / "Praise and explain giveaways".
- Rewrite: "Count the angles of shape A. A quadrilateral has 4."

**SHE1-06 · Major · Check Q2 twin wrong-answer line says the answer.**
- Where: `:227`. Unit 1 → Check → Q2 → 2nd part, tap No first (twin "Is this shape a pentagon?") → tap Yes.
- Text: "Count the angles: there are 6. A pentagon has 5." With Yes/No, this is the answer (No).
- Rewrite: "Count the angles. The angle that points in counts too."

**SHE1-07 · Minor · "dent" is never taught; the Watch says "points in".**
- Where: `:202` (Q2 why 4: "Count the sides at the dent too. Go around once."), `:219` (praise "The dent does not change the name."), picture labels `:200, :215, :225, :521`, `ClassifyingShapesByAttributesTest.tsx:29`.
- Breaks: checklist §3 "Untaught words"; english-learners.md (one word per idea).
- Rewrite: "Count the sides where it points in. Go around once." · "Yes! It is a pentagon. Pointing in does not change the name." Labels: "A shape with an angle that points in". (Or add "dent" to the Watch and vocabulary; **Ask user**.)

**SHE1-08 · Minor · Practice → A cube, pair step: "goes with" is not the taught word, and the hint gives the answer.**
- Where: `:668` prompt "Which face goes with the front face?"; `:669` hint "Faces come in pairs. Front and back. Top and bottom. Left and right." (Practice → A cube, half the problems.)
- Breaks: checklist §3 (the Watch teaches "pairs", not "goes with"); memory "Self-learning hints" (hint may point, not hand over).
- Rewrite: prompt `` `Which face makes a pair with the ${face} face?` `` · hint "A pair is on the other side of the cube. Look there."

**SHE1-09 · Minor · Look here line repeats its Watch step.**
- Where: `:43` `LOOK.lopsided.say` "Look here. It looks lopsided. Count its angles." (Check Q3 1st miss). The step it jumps to says "It looks lopsided. It still has 4 angles…".
- Rewrite: "Look here. Count the angles, not the look."

**SHE1-10 · Minor · Practice → Draw a shape: story and hint wording.**
- Where: `:590` story "Know it, then draw it." (unclear "it"); `:604` hint "Put N dots. Each dot is an angle. Not 3 in a line." (fragment; prompt says "Tap", hint says "Put").
- Rewrite: story "Name it. Then draw it." · hint `` `Tap ${n} dots. Each dot is an angle. Do not tap 3 in a line.` `` (12 words max at any n). Show me `:605` "Put N dots." → "Tap N dots."

**SHE1-11 · Minor · Ask user · "lopsided" is shown, not explained.**
- Where: `diagrams/scenes1.tsx:364` (Watch → Draw it, last step), `LOOK.lopsided` `:43`.
- Why: an everyday 3-syllable word many English learners won't know; the lab already has a plain phrase, "This shape looks different" (Does it look like one? step 2).
- Rewrite: "It looks different. It still has 4 angles. It is a quadrilateral too." If Mr. Lee keeps "lopsided" (it was in the approved mockup), leave it; it is only in the Watch and one Look here.

**SHE1-12 · Polish · Practice → Name the shape → "Is Sam right?" hint is close to the answer.**
- Where: `:543` `` `A ${claim} has ${COUNT[claim]} angles. This shape has ${n}.` ``
- Rewrite: `` `How many angles does a ${claim} have? Look at your count.` ``

**SHE1-13 · Polish · Now you try: the "Angles" picker has no words.**
- Where: `:349–356`. "Now you try. Tap 4 dots. The sides join." then a 3/4/5/6 picker.
- Rewrite: "Now you try. Pick how many angles. Tap that many dots."

### Unit 2: Rows and Columns of Squares

**SHE1-14 · Major · Check Q2 twin wrong-answer line says the answer.**
- Where: `PartitioningRectangles.tsx:153`. Unit 2 → Check → Q2 → tap Yes (twin "Are these parts all the same size?") → tap No.
- Text: "Look again. Every part is the same square." (= Yes).
- Rewrite: "Lay one part on the next one. Look for a gap."

**SHE1-15 · Minor · "parts" vs "squares" when the lines move; the Watch line is cut short.**
- Where: `diagrams/scenes2.tsx:102` Watch → Not the same size step 4 "Move the column lines so the parts are the same."; `scenes2.tsx:285` (Check/Practice show-it) "…so the squares are the same size."; `LOOK.move` `:31` "…so the squares are the same size."
- Why: they are not squares until the lines move; "the same" what?
- Rewrite (all three): "Move the column lines so the parts are the same size." (Look here: "Look here. Move the lines so the parts are the same size.")

**SHE1-16 · Minor · Practice → How many rows?, 2nd step: "That is before."**
- Where: `:649` diagnose when the student types the old total.
- Rewrite: `` `That is before the new row. Add ${per} more.` ``

**SHE1-17 · Minor · Now you try at 1 row: "Yes! 3 = 3."**
- Where: `:282` (`plusRow(cols, 1)` is one number). Unit 2 → Explore → Now you try → Rows 1.
- Rewrite: when `rows === 1`: `Yes! 1 row of {cols}. {cols} squares.`; and at 1 × 1 the rectangle is not cut: consider min 2 for Rows and Columns (out of my lane; one line).

**SHE1-18 · Minor · Practice → Add the rows, words version: the first question is answered in the story.**
- Where: `:497–499` story "A rectangle has 3 rows. Each row has 4 squares." then `:513` "How many squares are in one row?" (half of the Add the rows problems).
- Breaks: checklist "Giveaways: the answer stated in the story".
- Rewrite: in the words version, skip step 1 (ask only "How many squares in all?", as the Test does), or change step 1 to "Add the rows. What is the first number?" **Ask user** (removes a step).

**SHE1-19 · Polish · "That is how many rows."**
- Where: `:522`. Rewrite: "You counted the rows. Count the squares in one row."

### Unit 3: Equal Shares: Halves, Thirds, Fourths

**SHE1-20 · Major · Two Look here lines say the answer.**
- Where: `EqualSharesOfCirclesAndRectangles.tsx:46` `LOOK.fourths` "Look here. 4 equal shares are fourths." (Check Q1 2nd part "Each share is …", answer a fourth, on a circle with 4 equal shares); `:43` `LOOK.whole` "Look here. 3 thirds make the whole circle." (Check Q4 1st part "How many thirds make the whole pizza?", answer 3). Unit 3 → Check → Q1 / Q4 → one miss.
- Breaks: task rule "Look-here lines don't give the answer"; memory "CFU points to Explore".
- Rewrite: fourths → "Look here. Count the equal shares. Then find the name." · whole → "Look here. Count the thirds, one at a time." (Out of my lane: the step it jumps to shows "3 thirds make the whole circle"; build report open question 3 already asks about pointing at the count step instead.)

**SHE1-21 · Major · Check Q2 twin wrong-answer line says the answer.**
- Where: `:185`. Unit 3 → Check → Q2 → 2nd part, tap Yes (twin "This rectangle has 3 parts too. Are they thirds?") → tap No.
- Text: "Lay one part on the next one. It fits. They are the same size." (= Yes).
- Rewrite: "Lay one part on the next one. Look for a gap."

**SHE1-22 · Major · Test with no picture: "How many halves make a whole?" (heard "a hole").**
- Where: `EqualSharesOfCirclesAndRectanglesTest.tsx:57` (Unit 3 Test Q6; Module Test Q13). Explain line too.
- Breaks: grade-2.md "Watch for: whole/hole"; traps §2. No picture and no thing named, so nothing tells the listener which word.
- Rewrite: prompt `` `How many ${many} make the whole circle?` ``; explain `` `${n} ${many} make the whole circle.` `` (matches the Watch "3 thirds make the whole circle").

**SHE1-23 · Minor · Ask user · "Are the two blue halves the same size?" names the answer.**
- Where: `:210` (Check Q3 2nd part, answer Yes); same idea in the Watch `diagrams/scenes3.tsx:316` "The blue halves look different. Are they the same size?" and `:308, :312` "2 halves." said before the parts are shown to fit.
- Why: halves are equal shares, so calling them halves already says Yes (checklist "A prompt that names the thing it asks about is a giveaway").
- Rewrite: Check `Are the two <A>blue parts</A> the same size?`. Watch: steps 2–3 "Cut this one down the middle. 2 parts." / "Cut this one corner to corner. 2 parts."; step 4 "The <A>blue parts</A> look different. Are they the same size?"; last step "It fits. Same size. They are halves. Equal shares can have different shapes." (12 words max per sentence). Approved mockup wording, so **Ask user**.

**SHE1-24 · Minor · 13 words.**
- Where: `:227` (Check Q3 twin, why yes) "Lay the blue part on the orange part in the second square. Does it fit?"
- Rewrite: "Look at the second square. Lay the <A>blue part</A> on the <B>orange part</B>."

**SHE1-25 · Minor · Check Q4 wrong-answer line all but says the answer (2 choices).**
- Where: `:258` "3 is more than 2, but more shares make smaller shares. Lay a third on a half."
- Rewrite: "Lay a third on a half. Which one covers more?"

**SHE1-26 · Minor · "2 is the halves."**
- Where: `:244` (Check Q4 why 2), `:547` (Practice → Which is bigger? diagnose `` `${a} is the ${…}.` ``).
- Rewrite: "You counted the halves. Count the thirds." / `` `You counted the ${SHARE_NAME[a].many}. Count the ${SHARE_NAME[b].many}.` ``

**SHE1-27 · Minor · Now you try: "Find 3."**
- Where: `:340` "That cut makes 4 equal shares: fourths. Find 3."
- Rewrite: "That cut makes 4 equal shares. Find 3 equal shares."

**SHE1-28 · Minor · Ask user · "corner" is said again in Unit 3.**
- Where: `diagrams/scenes3.tsx:312` Watch → Same size, new shape step 3 "Cut this one corner to corner. 2 halves." Decision 1 says "corner" is said once ("A corner is called an angle."); `vocabulary.md` says that is "The only place 'corner' is said" but also lists "cut corner to corner" in Unit 3.
- Options: keep "corner to corner" (a natural cutting phrase; fix the vocabulary note), or "Cut this one from one angle to the other."

**SHE1-29 · Minor · Two Look here lines don't fit their question.**
- Where: Check Q2 1st part (`:161`, "How many parts?" on unequal parts) uses `LOOK.apart` "Look here. Pull the shares apart. Count them." (decision 2: unequal pieces are "parts"); Check Q3 1st part (`:205`, "How many halves make the whole square?") uses `LOOK.sameSize` "Cut the triangle. Turn the small part. Lay it on the other half." (about size, not counting).
- Rewrite: Q2 count: a Look here saying "Look here. Count each one once." Q3 count: "Look here. Count the halves of one square." (Out of my lane: which Watch step each should jump to.)

**SHE1-30 · Polish · Check Q4 2nd part "Which is bigger?" has no noun; share words not colored.**
- Where: `:250`; color: `:239` ("thirds"), `:551` (Practice compare step 2 prompt is plain).
- Rewrite: `Which is bigger: <A>a half</A> or <G>a third</G>?` (N_COLOR: halves blue, thirds green, fourths pink); Practice `:551` wrap the two names in `<NWord>`.

**SHE1-31 · Polish · Two awkward lines.**
- `diagrams/scenes3.tsx:516` "They are halves, the same size." → "Both squares have 2 equal shares. Both are halves."
- `:501` (Practice → Same size, new shape, Show me) "…but each one is the same size." → "The parts look different, but they are the same size."

**SHE1-32 · Polish · "Do they match?" (everywhere else "Does it fit?").**
- Where: `diagrams/scenes3.tsx:211` hint frame caption (a still frame, so not shown today). Rewrite: `` `Lay one ${one} on the next one. Does it fit?` ``

**SHE1-33 · Polish · "Each share is …" (unfinished sentence; voice says "Each share is" and stops).**
- Where: `:132`, `:410`, `EqualSharesOfCirclesAndRectanglesTest.tsx:33`. Rewrite: "What is each share?" (choices a half / a third / a fourth still answer it).

### Vocabulary list

**SHE1-34 · Minor · `vocabulary.md` needs updates.**
- File: `_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md`.
- "angle" row: "The only place 'corner' is said" is not true (SHE1-28).
- "lopsided" row: says "Practice 'Is Sam right?' title"; the title has no "lopsided". It is in the Watch and one Look here.
- Missing (or remove from the lab): "dent" (SHE1-07), "goes with" (SHE1-08), "rules / follows both rules" (Practice → Two rules title and wrap-up), "same length" is listed only for Practice/Test and is never shown in a Watch (out of my lane, see §5).
- After fixes, update rows for any rewritten words (parts/shares, "has N parts").

## 4. What's working well

- Every sentence is 12 words or fewer (median 5–6); feedback is one short line.
- Decisions are followed exactly: one "A corner is called an angle.", one "Equal parts are called equal shares.", one "We also say quarters." with the 4-share picture, then only "fourths"; the stacked 1 over 3 appears only in the Thirds Watch and is skipped by the voice (`data-tts-skip` + `speak` override), so the caption still matches what is said.
- Unequal pieces are always "parts", equal ones "shares", across Watch, Check, Practice and Tests (two Look here lines aside, SHE1-29).
- Colors match: sides orange, angles violet, faces blue; rows blue, columns orange, totals violet; "a half / a third / a fourth" take the color of the share named.
- No "vertex", no slash fractions, no grade references, no true/false. Shape names all take "a", so no a/an slips. Picture letters are said "shape A" (except SHE1-01).
- Unit 2 word problem ("A rectangle has 3 rows. Each row has 4 squares. How many squares in all?") is 3 short sentences, question last, equal groups (2.OA.4 / 2.G.2).

## 5. Out of my lane (for the curriculum checker)

- Unit 1 "Two rules": "all sides the same length" is never shown in a Watch; judging equal sides by eye on a lopsided shape may be hard.
- Unit 1 Test still frames show the start dot on the shape (a small help in a Test).
- Unit 2 Now you try allows 1 row × 1 column (an uncut square).
- Unit 3 Look here for "How many thirds make the whole pizza?" jumps to a step that shows "3 thirds make the whole circle" (build open question 3).
- Unit 3 Same size Watch calls the parts "halves" before showing they fit (SHE1-23).

## 6. Guideline gaps (proposed, not edited)

- `math-language-traps.md` §8, after "A capital letter as a name": "Check the word after a letter label too: `mathSpeech.ts` reads "A" as the letter only before punctuation or to / is / and / or / has. "Does shape A have", "Shape A follows" are read "uh". Put the letter before punctuation ("Count shape A. How many…?") (from MG5 Shapes, 2026-12-04; all grades)."
- `checklist.md` §3 Giveaways: "A twin question's wrong-answer line is a giveaway too: with Yes/No, 'It fits. They are the same size.' is the answer. Write the action, not the result ('Lay one part on the next one. Look for a gap.') (from MG5 Shapes, 2026-12-04; all grades)."
- `english-learners.md`: "'two same squares' is not English; say 'Two squares. They are the same size.' (from MG5 Shapes, 2026-12-04; all grades)."

## 7. What I could not check

- Real iPad / iOS voice (I checked `speakableText`, not the engine), real students.
- Watch and show-it captions on screen while playing (read in code; show-its play with voice off).
- Look here flows and wrong-answer flows on screen (read in code through KCheck).
