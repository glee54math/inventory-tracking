# MK1 Counting and Cardinality: Explore moving pictures, English review (round 2)

- **Lab:** MK1 Counting and Cardinality (`CountingAndCardinalityLab`), all 4 units
- **Round:** anim round 2 (re-review of the round 1 fixes)
- **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (K.CC.1–7). Non-readers, iPad, audio-first. There is no younger grade file, so grade-K.md is used for everything. Captions are spoken; a count says only the newest number.
- **Inputs:** `anim-round-1-merged.md`, `anim-round-1-fixes.md`, my `anim-round-1-english.md`. Code: `MK1_CountingAndCardinalityLab.tsx`, `MK1/CountingAndCardinalityLab/` (diagrams + units), `shared/anim/` (Equation, NumeralTrace, voice).
- **Scope:** every new or changed line from both reviewers' fixes: the rewritten try-it text (Units 1–4), all new "Look here" lines, the new Unit 1 examples ("Start at 57", "Count by tens"), the Unit 3 recount, the Unit 4 examples ("3 and 6", "5 and 5"), the Unit 4 Check lines, the Practice / Test line-up wording (Group A / Group B), and how ">", "<", "=" are spoken and labeled. Older text that nothing touched is left for MK1's full review ("Not started" in LAB_STATUS).
- **How the voice was checked:** simulated from code with the kit's rule (`shared/anim/voice.tsx` `StepSay` + `spokenCaption`, each player's `speak` prop) and Read All's rule (`shared/tts/reading.ts`: `data-tts-say`, block breaks, `aria-hidden` skipped; `mathSpeech.ts` for symbols and SHOUTED words).

## 0. Status of last round's English fixes

| ID | Sev (R1) | Status | Notes |
|---|---|---|---|
| E1-01 | Major | **Fixed** | `MovingPictures.tsx:351`: the counters slide to the circle on "Move them." (`circleAt`) and scatter on the 2nd "Move them." (`moveS`). "Still 9." plays after they land. |
| E1-02 | Minor | **Fixed** | U3 "Count them. The last number tells how many. 9 in all. Move them. Still 9."; U2 "Count them. 7. Then write the number: 7." / "Count them. Write 1 for the ten. Then 4. 14." |
| E1-03 | Polish | **Fixed** | U1 last step speaks "Every box is full!"; U2 write step speaks "Write 7." |
| E1-04 | Polish | **Fixed** | Group names show over each scattered group from the first picture, then slide to the rows (`MovingPictures.tsx:509–514`). |
| E1-05 | Minor | **Fixed** | `Equation.tsx:70` default ">" is now "is greater than" (matches mathSpeech). MK1 passes its own labels ("7 is more than 5", "5 is the same as 5"). |
| E1-06 | Major | **Fixed, but caused a new problem** | Read All now says "5 is more than 3" for the sign (`data-tts-say`). But Read All says that sentence twice in a row, the "=" case says "same as" twice with two meanings, and the sign span has no screen-reader label (E2-17). |
| E1-07 | Major | **Fixed, but caused a new problem** | Short K sentences, no *amount / comparison*. But "Move them around." asks for something the child can't do (no dragging), and "They have the same." differs from the picture's "They are the same." (E2-18). Both came from my own round 1 rewrite. |
| E1-08 | Major | **Fixed, but caused a new problem** | All three try-it texts are now K English. But Unit 1's line ends "29, then 30." It sits right above the Check's first question, "What comes after 29?" (answer 30). It is printed and read aloud (E2-13). My round 1 draft kept this example from the old text; I should have caught it. |
| E1-09 | Minor | **Fixed** | "Group A has 7. That is more. Find the group with fewer." |
| E1-10 | Minor | **Fixed** | "Group A has 9. Group B has 10. Count on from 9." |
| E1-11 | Minor | **Fixed** | "Watch: line them up. Group B runs out first." (no *each*). A small leftover: the show-it picture doesn't move (E2-22). |
| E1-12 | Polish | **Fixed** | The stray line is gone and the ">" note is corrected. A few older rows are now out of date (E2-24). |

**Totals:** 9 Fixed, 0 Not fixed, 3 Fixed but caused a new problem.

## 1. Verdict

**Almost there, but one new Major problem: Unit 1's rewritten try-it line gives away the Check's first answer.** "After 9 comes a new ten. 29, then 30." is printed and read aloud just above "What comes after 29?" Everything else that was new this round is good Kindergarten English. That includes the new captions ("60! A new ten.", "Count by tens", "Stop where you started. Still 9.", "Group A has FEWER.") and the round 1 fixes. A second Major is in older Practice/Test text whose wording changed this round: "How many MORE does Group A have than Group B?" is a 1st-grade compare question (E2-14). MK1's vocabulary list already notes it (Finding 5). If Mr. Lee wants that one left for the full MK1 review, this animation round has 1 Major.

**Counts (new findings):** 0 Blocker, 2 Major, 7 Minor, 3 Polish.

## 2. Scorecard (new and changed text only)

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| 1 Counting On | Strong (0% over) | Strong | OK ("Add a whole ten.") | n/a | OK ("After 9 comes a new ten." can be heard as "after 9 → 10") | Weak (the Check's answer is just above it, E2-13) |
| 2 Writing Numerals | Strong (0% over) | Strong | OK ("Tap −" is spoken "minus") | n/a | Strong | Strong |
| 3 How Many? | Strong (0% over) | Strong | Strong | n/a | Strong (E1-01 fixed; the start ring goes away on "Stop where you started.") | OK (the "9" example is long, about 25 s; out of my lane) |
| 4 Comparing | Strong (0% over) | OK (*each*, a question in a Look-here line, *that*-clauses in Practice) | OK (*partner* is a not-yet word) | Weak ("How many MORE … than …?" is 1st grade, E2-14) | OK (sign said twice in Read All; no screen-reader label on the try-it sign) | Strong |
| Shared (Equation) | n/a | n/a | n/a | n/a | Strong (default matches mathSpeech; MK1 labels its own signs) | n/a |

The script (`english-check.cjs --grade K`) found no new or rewritten line over 8 words. On new text it flagged only *partner* (3 places, E2-15) and *whole* in `LOOK.tens` (E2-16). Its other flags are in older text, for the full review (24% of task strings and 44% of screen strings are over the limit).

## 3. What the voice says (simulated)

"→" separates spoken captions.

- **U1 "Start at 57":** "Start at 57. Count on." → "58." → "59." → "60! A new ten." → "61." (`spokenCaption` keeps "60! A new ten." whole, because the caption no longer starts with the earlier list.) The frame blinks on 60. Good.
- **U1 "Count by tens":** "Start at 60. Count by tens." → "70." → "80." → "90." → "100." One whole frame per number. Good.
- **U1 Read All lines:** "Start at 57. Count on: 58, 59, 60. A new ten! 61." / "Start at 60. Count by tens: 70, 80, 90, 100." Good.
- **U3 "9":** "Count them." → "1." … "9." → "9 in all." → "Move them." (they slide into the circle) → "Count again. 1." → "2." … "9." → "Stop where you started. Still 9." → "Move them." (they scatter) → "Still 9." The words match the motion now. One picture slip: the ring on the starting counter goes away on the step that says "where you started" (E2-21).
- **U4 "3 and 6":** "Group A has 3. Group B has 6." → "Line them up." → "1." "2." "3." → "Look at the extras." → "Count the extras. 1." → "2." → "3." → "Group B has more." → "Group A has fewer." (mathSpeech lowercases "FEWER" so it isn't spelled out) → "6 is more than 3." The sign "6 > 3" appears silently; its label is "6 is more than 3".
- **U4 "5 and 5":** … "1." … "5." → "Every one has a partner." → "They are the same." The sign "5 = 5" has the label "5 is the same as 5".
- **U4 try-it, Read All (a = 5, b = 3):** "Group A has 5. Group B has 3. Group A has more. Move them around. The numbers stay the same." Then the block below: "Just the numbers." → "5 is more than 3." (the sign row: digit, `data-tts-say`, digit) → "5 is more than 3. Same as 5 dots and 3 dots." The sentence is said twice (E2-17).
- **How each sign is said:**

  | Sign | Where | Voice / Read All | Screen-reader label |
  |---|---|---|---|
  | > | Carousel (always bigger first) | Caption "7 is more than 5." | "7 is more than 5" (Equation `label`) |
  | = | Carousel "5 and 5" | Caption "They are the same." | "5 is the same as 5" |
  | > / < / = | U4 try-it "Just the numbers" | "is more than" / "is less than" / "is the same as" (`data-tts-say`) | **none**: a plain `<span>`, so VoiceOver reads the glyph ("greater than" / "less than" / "equals") (E2-17) |
  | > / < | Shared default (other labs) | mathSpeech "is greater than" / "is less than" | "is greater than" / "is less than" (now the same) |

- **Look here lines** (spoken when the student taps Look here): all are 2–3 short sentences. The words are checked in E2-13, E2-15 and E2-16.

## 4. All findings

### Unit 1: Counting On

**E2-13 · Major · The try-it line prints and reads the answer to the Check's first question.** (Fixed, but caused a new problem: E1-08.)
- **Where:** `CountingOnAndForward.tsx:261` (try-it line) and `:82` (Check Q1 "What comes after 29?", which the shell opens just below it, `:264`). Also `LOOK.newTen` `:26`. Path: MK1 → Unit 1 → Explore → under the ten-frames → Check Q1.
- **Text:** "Start at 0. Tap the button. After 9 comes a new ten. 29, then 30." Read All speaks it. Then the Check asks "What comes after 29?" (answer 30). The Look-here line for this question, "Look here. After 9 comes a new ten.", says "after 9" with no tens. A K listener can take that to mean 10 and type 10.
- **Breaks:** grade-K Watch for ("Don't put the answer in the voiced story"); the builder's no-giveaway rule (the carousel and Look-here were chosen to avoid 30 and 50, but this line undoes that); checklist "Text vs. picture" (a bare "9" stands for "a number ending in 9", which K children can't take apart yet).
- **Rewrite (numbers from the carousel's own 57 → 61 example, not a Check answer):**
  - Try-it line: "After 59 comes 60. A new ten!"
  - `LOOK.newTen.say`: "Look here. 59, then 60. A new ten!" (this is exactly what plays from `lookFrom: 2`)

**E2-23 · Polish · "Tap the button." doesn't say which button.**
- **Where:** `CountingOnAndForward.tsx:261`. There are 4 buttons in that area (Ones / Tens, Start at, Say the next number, Start over).
- **Rewrite:** "Start at 0. Tap Say the next number."

### Unit 2: Writing Numerals

**E2-19 · Minor · "Tap − for one fewer." is spoken "Tap minus for one fewer."**
- **Where:** `WritingAndMatchingNumerals.tsx:216` (try-it, the U2 Q5 Look-here spot).
- **Text:** mathSpeech reads "−" as "minus" (`mathSpeech.ts:51`). *Minus* is not taught in MK1 (vocabulary.md: signs start in MK2). The Stepper's own button is labeled "decrease" for screen readers (`controls.tsx:69`).
- **Breaks:** grade-K Math words (*take away* is the K word; *minus* comes with the signs); english-learners.md (one name per thing).
- **Rewrite:** keep "Tap − for one fewer." on screen, and give the "−" a spoken override: `<span data-tts-say="the take-away button">−</span>`. Spoken: "Tap the take-away button for one fewer. Count again." Or simply: "Take one away. Count again."

(The `LOOK.write` wording for Unit 2 is in E2-16.)

### Unit 3: How Many?

**E2-21 · Minor · "Stop where you started." plays just as the start marker disappears.**
- **Where:** `MovingPictures.tsx:395` (ring shown only while `i <= roundEnd`) against `:374–375` (the caption at `stillC`).
- **Text:** the blue ring marks where the recount starts. On the "Stop where you started. Still 9." step the ring goes away, so "where you started" points at nothing.
- **Breaks:** checklist "Text vs. picture". This phrase is also the Check's own wording (`HowManyCardinality.tsx:101`, `LOOK.circle`), so the picture needs to show it.
- **Fix (keep the words):** keep the start ring through `stillC` (`i <= stillC`). Better still, pulse it on that step.

### Unit 4: Comparing

**E2-14 · Major (older text, line changed this round) · "How many MORE does Group A have than Group B?" is a 1st-grade compare question.**
- **Where:** Practice `ComparingGroupsAndNumerals.tsx:420` (prompt), `:428` (wrap-up "Group A has 2 more than Group B."); Test `ComparingGroupsAndNumeralsTest.tsx:108`, with explain `"${more} − ${fewer} = …"` (signs not taught in MK1). Path: Unit 4 → Practice → "Line them up" (2nd step); Unit 4 Test.
- **Breaks:** grade-K Word problems ("Not yet: … compare problems"); grade-K Grammar ("*than* sentences longer than 'more than 5'"); math-language-traps (*how many more*). vocabulary.md Finding 5 lists it. This round changed the line (Top row → Group A), and the carousel now teaches a K-level way to say the same thing ("Count the extras.").
- **Rewrite (keeps the counting; uses the carousel's words):**
  - Prompt: "Count the dotted circles. How many?"
  - Show me: "Count the dotted circles: 1, 2. That is 2 extras."
  - Wrap-up / Test explain: "Group A has 2 extras." (drop the "− =" line)
- **Needs Mr. Lee's decision** only on *when*: now, or in the full MK1 review.

**E2-15 · Minor · *partner* is on grade-K's not-yet list.**
- **Where:** `MovingPictures.tsx:481` (caption "Every one has a partner."); `ComparingGroupsAndNumerals.tsx:23` (`LOOK.same` say "Look here. Every one has a partner. The same." and label "Explore: every one has a partner"); carousel Read All line `:294` ("Line them up. Every one has a partner. They are the same.").
- **Breaks:** grade-K.md Math words, Not yet (*partner*). Here it means "buddy", not partner numbers. But it is a new word heard once with no picture name, and the other two examples already teach *extras* for the same idea.
- **Rewrite:** caption "No extras." then "They are the same." `LOOK.same`: "Look here. No extras. They are the same." Label: "Explore: no extras, the same." Read All: "Line them up. No extras. They are the same."

**E2-16 · Minor · Look-here lines: one untaught word, one question, and words that don't match their Check.** (Pattern; one finding.)
- **Where and rewrites:**

  | Line | Problem | Rewrite |
  |---|---|---|
  | U4 `LOOK.groups` `:24` "Look here. Count the dots in each group." | *each* (grade-K not yet; E1-11 removed it from this same unit) | "Look here. Count the dots in one group." |
  | U4 `LOOK.fewer` `:25` "Look here. Line them up. Which runs out first?" | A question right before the retry (checklist "Retry reasons": statements in K–1). The example it opens is already lined up | "Look here. The short row has fewer." |
  | U4 `LOOK.more` `:27` "Look here. Line them up. Look at the extras." | OK. Optional: match the fewer line | "Look here. The long row has more." |
  | U4 `LOOK.numbers` `:26` "Look here. The number you say later is more." | Two clauses. The Check asks "Which number is **bigger**?" and its feedback says "Later is bigger." | "Look here. Count up. The later number is bigger." |
  | U2 `LOOK.write` `:21` "Look here. Count them. The last number is how many." | Not the taught phrase (U3 and the carousel say "tells how many") | "Look here. Count them. The last number tells how many." |
  | U1 `LOOK.tens` `:27` "Look here. Count by tens. Add a whole ten." | *add* isn't used anywhere else in MK1; *whole/hole* homophone (script). The Check's own praise is "One more ten!" | "Look here. Count by tens. One more ten." |

- **Why "short row / long row":** both U4 pointers open an example whose last spoken line names the *other* letter. FEWER (answer Group B) opens "3 and 6", which ends "Group A has fewer." MORE (answer Group B) opens "7 and 5", which ends "Group A has more." That avoids a giveaway. But a K child who goes by sound may copy the letter. A Look-here line that names the picture cue (*short / long row*, the *longer / shorter* words K learns) points the child at their own picture instead. *Row* is already a picture word in this unit.

**E2-17 · Minor · "Just the numbers": the sign sentence is said twice, "same as" is said twice in the equal case, and the sign has no screen-reader label.** (Fixed, but caused a new problem: E1-06.)
- **Where:** `ComparingGroupsAndNumerals.tsx:357–370`.
- **Text (Read All, 5 and 3):** "Just the numbers. 5 is more than 3. 5 is more than 3. Same as 5 dots and 3 dots." (The digit-sign-digit row is its own block and already says it.) For 5 and 5: "5 is the same as 5. 5 is the same as 5. Same as 5 dots and 5 dots." "Same as" now means two different things. The `<span>` with the sign has `data-tts-say` but no `aria-label`, so VoiceOver reads the glyph ("greater than").
- **Breaks:** voice rule "say only what is new" (E2-16 of the kit); english-learners.md (one word per idea); traps §2 (the sign must be said the same way by every voice).
- **Rewrite:** sign span: add `role="img" aria-label={signWords}` (or `aria-label={`${a} ${signWords} ${b}`}` on the whole row). Line under it: "Like {a} dots and {b} dots." (5 words).

**E2-18 · Minor · Try-it: "Move them around." asks for something the child can't do; "They have the same." doesn't match the picture.** (Fixed, but caused a new problem: E1-07, my own round 1 rewrite.)
- **Where:** `ComparingGroupsAndNumerals.tsx:347`, `:353`.
- **Text:** "… Group A has more. Move them around. The numbers stay the same." The dots can't be dragged; the student changes the look with "A's look" / "B's look" (Line / Grid / Scattered). For equal groups: "They have the same." The carousel and the grade-K rewrite table say "They are the same."
- **Breaks:** checklist "Text vs. picture" (an order the child can't carry out, the same reason as E1-01); english-learners.md (one phrase per idea).
- **Rewrite:** "Pick a new look. Still {a} and {b}." (both 5 words; *look* is the word on the two buttons). Equal: "They are the same."

**E2-20 · Minor (older pattern, lines changed this round) · Practice line-up text: a *that*-clause, a hint that asks a question, and pronouns.**
- **Where:** `ComparingGroupsAndNumerals.tsx:409` (story), `:414` (hint / showMe / explain).
- **Text:** story "Line them up. The group that runs out first has fewer." Hint "Look for the dotted circles. Which group has them?" Show me "… Group A has them. It has more." Explain "Group A has more. It has dotted circles left over." The picture is already lined up, and the question is "Which group has MORE?", so a story about *fewer* is the opposite of what is asked.
- **Breaks:** grade-K Grammar not yet (two clauses; pronouns pointing back to an earlier sentence); builder K–1 hint rule (point at the picture, as a statement).
- **Rewrite:** story "Look at the two rows." Hint "Find the dotted circles." Show me "Group A has dotted circles. Group A has more." Explain "Group A has more. Look at the dotted circles."

**E2-22 · Polish · FEWER show-it says "Watch: line them up." over a still picture.**
- **Where:** `ComparingGroupsAndNumerals.tsx:174–175`. `MatchingRows` is drawn already lined up and doesn't move.
- **Rewrite:** "Look. Group B runs out first." (or animate the rows lining up, as the carousel does).

### Shared / docs

**E2-24 · Polish · vocabulary.md: older rows now out of date.**
- **Where:** `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md`. Unit 4 rows: "less: CFU 'Look for the group with less.'" (now "fewer"); "row / Top row / Bottom row" (now Group A / Group B); "more than / fewer than / the same as: Explore readout" (now "Group A has more." etc.); "cross out one from each group" (the show-it now lines them up). Unit 2: "Numeral look-alikes" (now "Look-alikes."). The new section's "Every one has a partner." row doesn't say that *partner* is a grade-K not-yet word (E2-15).
- **Fix:** update those rows. Mark *partner* as replaced by "No extras." (or as not-yet, if kept).

## 5. What's working well

- Every new caption is 1–6 words with one idea. The counts still say only the newest number. "60! A new ten." comes through whole (checked against `spokenCaption`).
- E1-01 is properly fixed: "Move them." now goes with the slide, and "Still 9." with counters that have stopped. The recount ("Count again. 1." … "Stop where you started. Still 9.") uses the Check's own words.
- Unit 4 now says *fewer* in a picture before the Check asks it (grade-K Watch for: "Teach it with a picture before asking it"). Group A / Group B is now one name per group across Explore, Check, Practice and Test.
- The new examples (57 → 61, 60 → 100, 3 and 6, 5 and 5) avoid every Check answer, and so do the try-it starts (U3 10, U4 5 and 3). The only leak is E2-13.
- The rewritten try-it lines in U2 and U3 ("7 counters. We write 7. We say seven." / "Pick a new way: Line, Grid, Circle. Count again. Still the same number!") are K-length and match the buttons on screen.
- Signs: the carousel never speaks a sign as a symbol word, and its labels match its captions. The shared default now matches mathSpeech, so a future 1st-grade lab won't have the screen reader and the voice disagree.

## 6. Out of my lane (for the curriculum checker)

- The U3 "9" example now takes about 25 s with the voice before Watch first unlocks the Check (fixer's note). Showing "4" first would halve the wait.
- The U4 FEWER Look-here reaches "Group A has fewer." about 7 s after it opens, over the ~5 s guide (fixer's note).
- U4 "3 and 6": the pairs count "1, 2, 3" and then the extras count "1, 2, 3" again, with the same numbers. A child may hear one count of 6. The dotted-then-filled extras help. Consider a pause or a ring between the two counts.

## 7. Guideline gaps (proposed; not edited)

- **checklist.md → "Giveaways":** "A try-it line or example sentence that sits right above a CFU question must not contain that question's numbers or answer. Check each Explore line against the CFU list, not just the carousel (from MK1 anim round 2, 2026-12-02; K–5)."
- **grade-K.md → Watch for:** "Don't say a bare digit for a pattern ('after 9 comes a new ten'): K children hear 9 as the number 9. Say a real pair ('59, then 60') (from MK1 anim round 2, 2026-12-02; K–1)."
- **math-language-traps.md §2 (voice):** "A sign that has `data-tts-say` also needs an `aria-label` with the same words, or the screen reader and the voice disagree (from MK1 anim round 2, 2026-12-02; all grades)."

## 8. What I could not check

- The real iPad voice and VoiceOver. The sign's screen-reader reading in E2-17 comes from how VoiceOver usually reads ">" / "<" / "=", not from hearing it.
- Whether the voice's caption hold lets "Count again" (0.6-beat steps) finish each number before the next. The kit waits for speech, so it should.
- Real students and real timing.
