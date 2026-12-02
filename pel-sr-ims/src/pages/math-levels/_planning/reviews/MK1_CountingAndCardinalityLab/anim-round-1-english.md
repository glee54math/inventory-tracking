# MK1 Counting and Cardinality: Explore moving pictures, English review (round 1)

- **Lab:** MK1 Counting and Cardinality (`CountingAndCardinalityLab`), all 4 units
- **Round:** anim round 1 (first English review of the new Explore moving pictures)
- **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (K.CC.1–7). Non-readers, iPad, audio-first. There is no younger grade file, so grade-K.md is used for everything. Captions are spoken; a count says only the newest number.
- **Scope:** the new Explore carousels (`diagrams/MovingPictures.tsx`, each unit's `WatchCarousel` and its `say` line, "Now you try."), `shared/anim/NumeralTrace.tsx`, the `Equation.tsx` ">"/"<" screen-reader words, and the CFU lines this build touched (Unit 4 `colorGroups` wraps). The rest of MK1 has not been through the review workflow ("Not started" in LAB_STATUS). I note older text only where it now sits right under "Now you try." or on a line this build changed. Those findings are marked **(older text)**.
- **Reference text:** Mr. Lee's approved mockup (`AllLabs_ExploreAnimations/mockups/mk1/project/Main.dc.html`). Where the build matches it, I only suggest a change with a strong reason.

## 1. Verdict

**The new moving-picture captions are good Kindergarten English. Every spoken caption is 8 words or fewer, has one idea, and uses words the lab teaches.** Two changes from the mockup are good: "Group A" / "Group B" in place of "blue" / "orange", and the teen-number lines. The one real problem in the new work is timing in Unit 3. "Move them." plays while the counters are still standing. Then "Still 9." plays while they slide. The mockup moved them on "Move them." The bigger English risk sits just below the new pictures. "Now you try." now leads straight into older text that was never checked for Kindergarten. It includes 30–45-word sentences, *bundle*, *symbol*, *arrangement*, *amount*, and a ">" that the voice reads as "is greater than." That last one is right under a picture that says "7 is more than 5."

**Counts:** 0 Blocker, 4 Major (1 in new text, 3 in older text), 5 Minor, 3 Polish.

## 2. Scorecard (new text only; the older text under "Now you try." is rated in brackets)

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| 1 Counting On | Strong (0% over) | Strong | Strong | n/a | OK (says "10" twice) | Strong [older text: Weak] |
| 2 Writing Numerals | Strong (0% over) | Strong | Strong ("the ten" leans on color) | n/a | OK (says "7" four times in a row) | Strong [Weak] |
| 3 How Many? | Strong (0% over) | Strong | Strong | n/a | Weak (caption one step off the motion) | Strong [Weak] |
| 4 Comparing | Strong (0% over) | Strong | Strong (*extras* taught with the ring) | n/a | Strong (Equation label "7 is more than 5") | OK [older text: Weak, ">" heard as "greater"] |
| Shared (NumeralTrace, Equation) | n/a | n/a | n/a | n/a | OK (">" default differs from mathSpeech) | n/a |

The script (`english-check.cjs --grade K`) found 0 of 7 strings over the limit in `MovingPictures.tsx` (longest 4 words), and one false alarm, the CSS in `NumeralTrace.tsx:28`. It found nothing in the new unit lines. Its hits near "Now you try." are all in older text (E1-08).

## 3. What the voice says (simulated with the kit's rules)

I followed `StepSay` + `spokenCaption` and each player's `speak` prop. "→" separates the captions.

- **Unit 1, Start at 6:** "Start at 6. Count on." → "7." → "8." → "9." → "10." → "10! Every box is full." (Start at 3: "4." … "10." the same way.) This matches the mockup word for word.
- **Unit 2, 7:** "Count them." → "1." … "7." → "7. Write 7." → "7. Seven." This matches the mockup. A listener hears *seven* four times in a row (see E1-03).
- **Unit 2, 14:** "Count them." → "1." … "14." → "Write 1 for the ten." → "Then 4. 14." → "14. Fourteen." This matches the kit's teen rule. The 1 writes in blue (the 10 blue counters) and the 4 in orange (the 4 orange counters). The colors match.
- **Unit 3, 9:** "Count them." → "1." … "9." → "9 in all." → "Move them." → "Still 9." → "Move them." → "Still 9." The words match the mockup. The timing does not (E1-01).
- **Unit 4, 7 and 5:** "Group A has 7. Group B has 5." → "Line them up." → "1." … "5." → "Look at the extras." → "Count the extras. 1." → "2." → "Group A has more." → "7 is more than 5." The sign "7 > 5" appears with the last line and is not spoken. Its screen-reader label is "7 is more than 5". This uses the same pattern as MK2's compare player, which passed 3 rounds ("Line them up: 1, 2…", "Count the extras. 1.").
- **Read All (the `say` line under each picture):** U1 "Start at 6. Count on: 7, 8, 9, 10. Every box is full." · U2 "Count them. Write 7. 7. Seven." · U3 "Count them. 9 in all. Move them. Still 9." · U4 "Line them up. Look at the extras. Group A has more. 7 is more than 5." The captions themselves are skipped (`data-tts-skip`).
- **Watch first** (Unit 1's hand-built Check): "Watch the picture first. Then show what you know." Two short sentences. Fine.

## 4. All findings

### Unit 3: How Many?

**E1-01 · Major · "Move them." plays before anything moves; "Still 9." plays while they slide.**
- **Where:** `diagrams/MovingPictures.tsx:242` (layout) against `:262–265` (captions). Path: MK1 → Unit 3 → Explore → Watch "9" (also "4").
- **Text:** step `allAt+1` says "Move them." but `layout` is still `"line"` (`i <= allAt + 1`). The counters slide to the circle on the next step, under "Still 9." The scatter is off by one step in the same way (`i <= allAt + 3` → circle under the 2nd "Move them.").
- **Breaks:** checklist §3 "Text vs. picture" (the voice must match what the picture is doing). Also grade-K "Watch for" / checklist "Loaded questions": don't give a K child an order the picture carries out. A "Move them." over still counters sounds like an order to the child, and some will try to drag them. "Still 9." is the unit's key idea, and it is spoken before the move has finished.
- **Fix (keep the approved words):** move the counters on the "Move them." step, like the mockup (step 9 = circle): `layout = before || i <= allAt ? "line" : i <= allAt + 2 ? "circle" : "scatter"`. Then "Move them." goes with the slide, and "Still 9." is said over counters that have stopped.

**E1-02 · Minor · The line under the picture drops the approved key sentence.** (Pattern; Units 1–3.)
- **Where:** `HowManyCardinality.tsx:145, :151`; `WritingAndMatchingNumerals.tsx:143`; `CountingOnAndForward.tsx:120–121`.
- **Text:** the mockup's approved line under each picture said what the picture means. U1: "Start at 6. Say the next numbers." U2: "Count, then write the number." U3: "The last number you say tells how many." / "We moved them. Still 7." The build's `say` lines replay the captions instead. U3: "Count them. 9 in all. Move them. Still 9." U2: "Count them. Write 7. 7. Seven." The U2 line also reads in a different order from its captions ("Write 7. 7.").
- **Breaks:** this goes against the approved text. Also README idea 5: the unit's own phrase is "The last number you say tells how many." (CFU `HowManyCardinality.tsx:43`, Practice `:292`), and the picture is the place to tie it to the counting.
- **Rewrite (every sentence 8 words or fewer):**
  - U3: "Count them. The last number tells how many. 9 in all. Move them. Still 9." (the same for 4)
  - U2: "Count them. 7. Then write the number: 7." / teen: "Count them. Write 1 for the ten. Then 4. 14."
  - U1: keep the build's line. It is clearer than the mockup note, because it names the numbers.
  - U4: keep the build's line. The mockup's "Line them up to see which has more." has two clauses (not yet in K).

### Units 1–2 (voice)

**E1-03 · Polish · The same number is said twice or more in a row.**
- **Where:** `MovingPictures.tsx:134` (U1: "10." then "10! Every box is full."), `:198` (U2: "7." then "7. Write 7." then "7. Seven.").
- **Spoken:** "ten. Ten! Every box is full." / "seven. Seven. Write seven. Seven. Seven."
- **Breaks:** voice.tsx's own rule "say only what is new" (E2-16). The child hears no new information.
- **Fix (voice only; the screen keeps the approved captions):** U1 last step `speak="Every box is full!"`; U2 non-teen write step `speak="Write 7."`. Keep "7. Seven." / "14. Fourteen." as the kit's rule says.

### Unit 4: Comparing

**E1-04 · Polish · "Group A" and "Group B" are said before their name tags show.**
- **Where:** `MovingPictures.tsx:341–344` (caption before the play) with the tags at `:367–372`, which stay at `opacity: 0` until the rows line up.
- **Text:** "Group A has 7. Group B has 5." is spoken over two unlabeled scattered groups. Only the color ties the name to the group.
- **Breaks:** checklist "Text vs. picture". MK2's compare player shows the names from the start.
- **Fix:** show both tags from the first picture. Or put "Group A" / "Group B" over each scattered cluster, then slide the tags with the rows.

**E1-06 · Major (older text) · The ">" under "Now you try." is read as "is greater than."** It sits just under "7 is more than 5."
- **Where:** `ComparingGroupsAndNumerals.tsx:309–318`. Path: Unit 4 → Explore → Read All, or tap the "Just the numerals" block.
- **Text:** "**Just the numerals** — no objects at all: 6 > 4. Comparing the numerals 6 and 4 is the exact same idea as comparing 6 objects to 4 objects." mathSpeech reads ">" as "is greater than" (`shared/tts/mathSpeech.ts:57`).
- **Breaks:** grade-K Math words ("say *more / fewer / the same* and save 'greater' for later"); english-learners.md (one word per idea: the picture just above says "is more than"); *numeral* and *objects* are on the not-yet list; the 20-word sentence is far over the 8-word limit.
- **Rewrite:** heading "Just the numbers." The sign line should be spoken "6 is more than 4" in a K lab: give the sign span a spoken override, or add a K reading of ">"/"<" to mathSpeech ("is more than" / "is less than"). Replace the last sentence with "6 is more than 4. Same as 6 dots and 4 dots." (Each sentence is 8 words or fewer.)

**E1-07 · Major (older text, line changed in this build) · The explanation under the two groups.**
- **Where:** `ComparingGroupsAndNumerals.tsx:304–306`.
- **Text (a=6, b=4):** "Group A has 6, Group B has 4 — Group A has more than Group B. "More than" means a bigger amount; "fewer than" means a smaller amount; "the same as" means equal amounts. Try spreading one group out or bunching it up — the comparison never changes, because the COUNT didn't change."
- **Breaks:** grade-K Limits (sentences of 14, 18 and 21 words, 2 dash asides); Grammar not yet (*because* clause, two clauses); Math words not yet (*amount, equal, comparison*); vocabulary.md Finding 2/"Used before taught: amount".
- **Rewrite (generated by the verdict):** "Group A has 6. Group B has 4. Group A has more." / "…They have the same." / "…Group A has fewer." Then: "Move them around. The numbers stay the same." (7 words; avoids *count* as a noun.)

**E1-09 · Minor (CFU line changed in this build) · "less" right after "FEWER".**
- **Where:** `ComparingGroupsAndNumerals.tsx:160`, Check Q "Which group has FEWER?", wrong pick Group A.
- **Text:** "Group A has 7. That is more. Look for the group with less."
- **Breaks:** english-learners.md (synonyms); grade-K Watch for ("fewer" must be taught and then used the same way). vocabulary.md Finding 7 lists this one.
- **Rewrite:** "Group A has 7. That is more. Find the group with fewer."

**E1-10 · Minor (CFU line changed in this build) · The retry reason is a question.**
- **Where:** `ComparingGroupsAndNumerals.tsx:218`, Check Q "Which group has MORE?" (9 vs 10), wrong pick Group A.
- **Text:** "Group A has 9. Group B has 10. Which comes later when you count?"
- **Breaks:** checklist "Retry reasons": in a K–1 KCheck the reason plays right before the retry question, so write it as a statement.
- **Rewrite (doesn't state which group):** "Group A has 9. Group B has 10. Count on from 9."

**E1-11 · Minor (CFU line changed in this build) · "each" and a 10-word show-it line.**
- **Where:** `ComparingGroupsAndNumerals.tsx:157` (show-it for "Which group has FEWER?").
- **Text:** "Watch: cross out one from each group. Group B runs out first."
- **Breaks:** grade-K Grammar ("*each*" not yet); traps §5.
- **Rewrite:** "Watch. Cross out one from both groups. Group B runs out first." (*runs out* is the unit's taught phrase; keep it.)

### Units 1–3: the text right under "Now you try."

**E1-08 · Major (older text) · "Now you try." now leads into long text that is not Kindergarten level.** (Pattern; 3 places.)
- **Where and text:**
  - U1 `CountingOnAndForward.tsx:208–213`: "You've counted up to 23 — that's 2 groups of ten and 3 more. Notice how every ten dots makes a new bundle — crossing from a number ending in 9 into the next ten (like 29 then 30) always starts a fresh bundle." (29 words in the second sentence; *bundle* is a grade-1 not-yet word.) Also "Start at 0 and press the button to begin counting."
  - U2 `WritingAndMatchingNumerals.tsx:191–194`: "7 counters, and the numeral written for that count is "7". The word for 7 is "seven" — the numeral is the SYMBOL, not the word." (passive "written for"; *numeral*, *symbol* not yet.)
  - U3 `HowManyCardinality.tsx:228–231`: "Try the same number of counters in a different arrangement (a circle is the trickiest — it's easy to lose track of where you started!). No matter the arrangement, counting correctly always gives the same total." (a 26-word sentence with a parenthesis; *arrangement*, *total*.)
- **Breaks:** grade-K Limits (8 words, one idea), Grammar not yet, Math words not yet; checklist §5 (a new idea and new English on the same screen). The new heading points K students straight at these lines, and Read All speaks them.
- **Rewrite examples (all 8 words or fewer per sentence):**
  - U1: "23. That is 2 tens and 3 more." / "29, then 30. A new ten!" / "Start at 0. Tap the button."
  - U2: "7 counters. We write 7. We say seven."
  - U3: "Pick a new way: Line, Grid, Circle. Count again. Still the same number!"
- These are the main text of the full MK1 review (still "Not started"). If Mr. Lee would rather wait for that review, at least fix the U4 ">" (E1-06), since it contradicts the new picture.

### Shared

**E1-05 · Minor · The Equation's ">" default differs from the read-aloud voice.**
- **Where:** `shared/anim/Equation.tsx:70` (`">": "is more than", "<": "is less than"`) vs `shared/tts/mathSpeech.ts:56–57` (`"is greater than"`, `"is less than"`).
- **Breaks:** grade-1.md Math words: from 1st grade, > is read "greater than" (1.NBT.3). A future MG lab that draws ">" with Equation would have its screen reader say "more than" while the voice says "greater than". MK1 passes its own label ("7 is more than 5"), so MK1 doesn't need the default.
- **Fix:** match mathSpeech in the shared default (`">": "is greater than"`) and keep MK1's explicit `label`. Or add a grade/early flag that picks "is more than" for K. (The same split already exists for "≠": "is not the same as" vs "does not equal".)

**E1-12 · Polish · Vocabulary list tidy-up.**
- **Where:** `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md:129`: a stray `</invoke>` line sits before the new section. The new row says "> read 'is more than'". That is true for the screen reader only. Read All reads the older ">" in Unit 4 as "is greater than" (E1-06).
- **Fix:** delete the stray line. Change the note to "> on screen; spoken 'is more than' (caption + label)".

## 5. What's working well

- Every new caption is 1–5 words, one idea, present tense, and uses an order or a fact, so it is heard and understood at once. The "only the newest number" counting works the same in all four units.
- "Group A" / "Group B" in place of the mockup's "blue" / "orange" is the right change. The unit's Check, Practice and Explore all use those names (english-learners.md: one name per thing), and the colors still match.
- The teen lines ("Write 1 for the ten." "Then 4. 14." "14. Fourteen.") show and say the backwards teen order that grade-K.md warns about, with the 1 in the ten's color.
- "7 is more than 5." is the exact "more than 5" size that grade-K.md allows. The ">" is shown but never spoken as a symbol word.
- *extras* is new, but the picture rings them as the word is said, and MK2 uses the same word and steps.
- The examples avoid the Check's numbers, so there are no giveaways.
- Unit 4's Check feedback, nudges and show-its are now colored by group (text unchanged).

## 6. Out of my lane (for the curriculum checker)

- Unit 2 teen: "Write 1 for the ten." The 10 blue counters are two rows of 5 with no frame or ring, so "the ten" points only by color. Ringing or framing the blue ten on that step would make the word point at something.
- `NumeralTrace` "4" starts at the bottom of the down-stroke and goes up (`M40 92 L40 8 …`). Children are usually taught to start a 4 at the top. Check the stroke order of 4 (and 5) against the handwriting the school teaches.
- Unit 1's picture counts on within 10 in a ten-frame. Its Check and the "Now you try" button count on past decades to 100. The build report notes that the "10 → 50 by tens" and "27 … 31" examples were not built.
- Unit 4 counts the extras ("1, 2") but never says the result ("2 more"). That is fine for K (compare-difference is 1st grade). But the pair count "1 … 5" followed by the extras count "1, 2" may need the picture to show that these are different counts.

## 7. Guideline gaps (proposed; not edited)

- **grade-K.md → Watch for:** "When a picture moves, the caption that names the move ('Move them.', 'Line them up.') plays with the motion. The 'after' line ('Still 9.') plays once the motion has stopped (from MK1 anim, 2026-12-02; K–5)."
- **math-language-traps.md §2 (voice):** "Signs drawn in an `Equation` and signs read by mathSpeech must use the same words. In K labs, > and < are spoken 'is more than' / 'is less than', never 'greater' (from MK1 anim, 2026-12-02; K)."

## 8. What I could not check

- The real iPad voice. I simulated the captions from code. I did not hear whether the voice says "Group A" as "group ay" or "group uh". The lab used this name before this build, but the new "Group A has more." puts it at the very start of a sentence the child needs.
- That Read All really reaches the ">" span in Unit 4's "Just the numerals" block. It should: the block is a `ReadAloud` and the span is plain text.
- Real students and real timing (the caption hold against the 0.8 s slide in E1-01).
