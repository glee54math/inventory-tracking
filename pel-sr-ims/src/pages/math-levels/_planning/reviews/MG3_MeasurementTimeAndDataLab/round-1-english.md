# MG3 Measurement, Time and Data: full-lab English review, round 1

- **Lab:** MG3 Measurement, Time and Data (`MG3/MG3_MeasurementTimeAndDataLab.tsx` + `MG3/MeasurementTimeAndDataLab/`)
- **Round:** 1 (new full-lab review; the earlier `anim-round-1..3` reviews are context only)
- **Date:** 2026-12-03
- **Reviewer:** math-lab-english-checker
- **Grade assessed:** 1st (`grade-1.md`), with **Kindergarten** (`grade-K.md`) limits for text a student must read alone. Audience: K/1st first-timers plus 2nd graders who are behind, alone on an iPad, mostly non-readers, so every spoken line was read as a listener would hear it.
- **Standards:** 1.MD.1–1.MD.4 (plan: `_planning/Grade-1/MeasurementTimeAndDataLab/plan.md`). Earlier labs per `LAB_NEEDS`: MK3 Measurement and Classifying, MG2 (and MG1, MK1 under them). Vocabulary lists read: MK1, MK3, MG3.
- **Assumptions:** decisions recorded in `anim-summary.md` and the `anim-round-*` reports stand (e.g. "short hand / long hand", "on top" for overlap, MK3's shared "Slide them together." rod caption, "Long hand on 12 is o'clock.", "The hour is the number it just passed.", "Only Mixed problems give stars."). I don't re-open them.
- **Method:** `node scripts/english-check.cjs --grade 1 … --all` (253 strings, 15 flagged, all read); every unit, Test, the Module Test, the shell, the moving-picture captions (`MovingPictures.tsx`, shared `ClockPlayer.tsx`, `MeasurePlayers.tsx` RodsPlayer); generators read by hand at their edge values (smallest/largest counts, hour 12 → 1, 1-counts for singulars); voice checked against `shared/tts/mathSpeech.ts` (`7:00` → "7 o'clock", `4:30` → "4 30", `&` → "and", `☐` → "blank", emoji silent, a bare `00` is a plain number).

---

## 1. Verdict

**Ready for students with small fixes. No Blockers; one Major.** The English is short, plain and the same from Explore to the Test in all four units (script: 0% of task, feedback and Explore sentences over the limit). The one Major is in Unit 1 Practice: after a wrong pick the bars line up, but the hints still talk about the old picture ("One sticks out…"), and one tells the student "Do not just look at the ends", the opposite of the unit's Key Idea.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%; the 1 flag is several lines joined) | Strong | OK ("Click" on an iPad) | n/a | Strong | Strong |
| U1 Compare Lengths | Strong (0%) | OK (negative hint "Do not just…") | OK ("on top" in two meanings across U1/U2) | Strong (1.MD.1; compare with a third thing) | Strong | Strong |
| U2 Measure with Tiles | Strong (0%) | OK (1 passive) | Strong | Strong | OK ("Yes!" after a right "No") | Strong |
| U3 Tell Time | Strong (0%) | Strong | Strong | n/a | OK (bare "00") | OK (Practice time step: 2 actions, already decided) |
| U4 Sort and Read Picture Graphs | Strong (0%) | OK ("2 are extras" with no row named) | Strong ("fewest" is taught in MK3) | Strong (1.MD.4 compare, difference unknown, both "more" and "fewer" pointing the right way) | Strong | Strong |
| Unit Tests + Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |

---

## 3. All findings

### Unit 1: Compare Lengths

**E1-01 · Major · Practice hints talk about a picture that has changed, and one says the opposite of the Key Idea**
- **Where:** `units/ComparingOrderingLength.tsx:420` (step 1 hint) and `:421` (step 2 hint), Practice "Put three in order: different starts" (bucket `misalignedOrder3`, 1 of 4 buckets). The picture lines the starts up as soon as the hint shows (`:416`: `alignStarts={… pointing(help, 0) || pointing(help, 1) …}`). Key Idea `:543`: "Line up the starts. Then look at the ends."
- **The exact text (spoken the same):**
  - Step 1 "Which one is shortest?" hint: "One sticks out, but it starts late. Count its blocks."
  - Step 2 "Which one is longest?" hint: "Do not just look at the ends. Count the blocks."
- **What goes wrong:** when the student hears step 1's hint, nothing sticks out any more (the rods have slid to one start line), so "One… its blocks" points at nothing the child can find. Step 2's hint tells the child **not** to look at the ends just when looking at the ends is right (the starts are lined up) and is the rule the unit taught. "Do not just…" is also a negative with "just" changing its meaning, hard for a 1st-grade listener.
- **Breaks:** checklist §3 "Text vs. picture" and "Loaded questions" (don't tell the child about what the picture has already done; say "Look at…"); grade-1.md → Grammar (negatives); english-learners.md (one way of saying one idea).
- **Rewrite** (both still point at the picture and don't name the answer):
  - Step 1 hint: "Look. Now the starts line up. Which one ends first?"
  - Step 2 hint: "Look. Now the starts line up. Which one goes the furthest?"
  (The showMe lines "Line up the starts. Now look at the ends." can stay.)

**E1-02 · Minor · "on top" means two things in this lab**
- **Where:** Unit 1 Explore "Now you try" `ComparingOrderingLength.tsx:330` "Drag the rows. Put the shortest on top. Put the longest on the bottom." and feedback `:339` "Not yet. Put the shortest on top." Unit 2 uses "on top" for tiles lying over each other, in every part ("Tiles on top make the count too big.", "Yes, tiles on top", "None on top.").
- **Breaks:** math-language-traps.md §1 (don't use a word's everyday meaning in a lab that gives it a math meaning); english-learners.md (one meaning per word).
- **Rewrite:** `:330` "Drag the rows. Shortest at the top. Longest at the bottom." · `:339` "Not yet. Put the shortest at the top."

**E1-03 · Minor · Test explain says "Look at where it starts" for the longest bar, which starts at the line**
- **Where:** `units/ComparingOrderingLengthTest.tsx:84`, `misalignedOrderQuestion` explain (Unit Test Q5–Q7; Module Test Q3): `` `The ${targetName} is ${ask}. Look at where it starts.` `` When `ask` is "longest", that bar always starts at 0, so the second sentence teaches nothing and can sound like a reason for a wrong answer.
- **Breaks:** checklist §3 "Text vs. picture".
- **Rewrite:** `` `The ${targetName} is ${ask}. Line up the starts. Then look at the ends.` `` (the Key Idea's words).

**E1-04 · Minor · Needs the user's decision · Real things drawn at sizes that fight what children know**
- **Where:** the object pool `ComparingOrderingLength.tsx:18-27` and `ComparingOrderingLengthTest.tsx:17-26` (Pencil, Crayon, Marker, Ribbon, Carrot, Toothbrush, Key, Feather). Lengths are random (3–12 blocks), so a student may see "🔑 Key" as the longest and "🪥 Toothbrush" as the shortest. Example, as heard: "Which one is longest?" with Key 11, Toothbrush 4, Crayon 7.
- **What goes wrong:** a 1st grader who knows a key is small may answer from life, not from the picture. That student looks like they can't compare lengths. (Practice, Unit Test and Module Test all use this pool.)
- **Breaks:** math-language-traps.md §7 (background knowledge the story assumes); grade-K.md → "Long/short … need something to compare to".
- **Choices for Mr. Lee:** (a) drop Key (the most extreme) and keep the rest, which are all "stick-like" things of believable similar size; (b) keep the pool; the picture carries the answer and this teaches "look, don't guess"; (c) use only things that come in any length (ribbon, string, paper strip, rope, snake toy). My suggestion: (a).

**E1-05 · Polish · "The one that ends first" can be heard as time**
- **Where:** `ComparingOrderingLength.tsx:374`, Practice "Put three in order" step 1 showMe: "They start at the same line. Look at the ends. The one that ends first is shortest."
- **Rewrite:** "They start at the same line. Look at the ends. The shortest one stops first." ("stops first" is MK3's taught phrase.)

**E1-06 · Polish · The "third thing" hint repeats the story instead of pointing at the picture**
- **Where:** `ComparingOrderingLength.tsx:506-510`, Practice "Compare with a third thing" hint: "Use the crayon. The pencil is longer than the crayon. The crayon is longer than the key." (3 sentences; the last two are the story word for word.)
- **Breaks:** builder → Practice "Hints are an action that points at the picture, not a restatement".
- **Rewrite:** "Use the {C}. Find it in both pictures." (`{C}` colored as now.)

### Unit 2: Measure with Tiles

**E1-07 · Minor · "Yes!" right after the student tapped "No"**
- **Where:** Check Q2 `MeasuringWithUnits.tsx:68` praise "Yes! The gaps make the count wrong." and Q3 `:133` "Yes! The tiles on top make the count wrong." Both answer "Is the ribbon N tiles long?" with **No**.
- **As heard:** "Is the ribbon 6 tiles long?" → (taps No) → "Yes! …". A non-reader can hear "Yes" as the answer to the question, the opposite of what they tapped.
- **Breaks:** grade-1.md → Feedback (a few clear words); english-learners.md (one meaning per word in one exchange).
- **Rewrite:** "Right! The gaps make the count wrong." · "Right! The tiles on top make the count wrong." (Leave the twins' "Yes! 3 is right." / "Yes! 5 is right.": there the answer is Yes.)

**E1-08 · Minor · Passive "are pulled apart" in a Check follow-up**
- **Where:** `MeasuringWithUnits.tsx:162`, Q3 twin's follow-up: "Look at the first ribbon again. The tiles are pulled apart. End to end, how many tiles long is it?"
- **Breaks:** grade-1.md → Grammar "Not yet: passive voice".
- **Rewrite:** "Look at the first ribbon again. Now none are on top. End to end, how many tiles long is it?" (uses the unit's "None on top.")

**E1-09 · Polish · "Yes. It is right." does not say what is right**
- **Where:** `units/MeasuringWithUnitsTest.tsx:38` choice label (Unit Test Q5, Q8; Module Test Q8).
- **Rewrite:** "Yes. Sam is right." (Practice's words; the other two choices stay.)

### Unit 3: Tell Time

**E1-10 · Minor · A bare "00" is back in a wrong-answer reason**
- **Where:** `TellingTime.tsx:371`, Practice "Read the clock" (o'clock) `diagnose`: "The long hand is on 12. That is 00."
- **What goes wrong:** `mathSpeech` reads "00" as a plain number, not a time, so the voice may say "zero zero", "double zero" or just "zero". Anim round 1 E1-08 removed the bare ":00" for this reason; round 3 C3-07 brought "00" back.
- **Breaks:** math-language-traps.md §8 (symbols and text the voice must say).
- **Rewrite:** "The long hand is on 12. That is o'clock." (The Key Idea's words; it also no longer types out the box's answer.)

**E1-11 · Minor · "The long hand goes to 6" when the student can only drag the short hand**
- **Where:** Practice "Set the clock" hint `TellingTime.tsx:441-449` ("Half past: the short hand goes between two numbers. The long hand goes to 6." / "O'clock: … The long hand goes to 12.") and explain `:450`; Unit Test `TellingTimeTest.tsx:107-108` (same lines; Test Q7–Q10, Module Test Q14–Q15). The prompt says "Drag the short hand." and only the short hand has a drag handle (`diagrams/Clock.tsx`, the long hand follows by itself).
- **What goes wrong:** "goes to 6" sounds like a job for the child. A child who tries to drag the long hand gets nothing to happen and may stop.
- **Breaks:** grade-1.md → Limits (1 action at once); builder → hints say what to DO.
- **Rewrite:**
  - Hint (half past): "Half past: put the short hand between two numbers. Then the long hand is on 6."
  - Hint (o'clock): "O'clock: put the short hand on the number. Then the long hand is on 12."
  - Explain: `The short hand is between ${hour} and ${next}. The long hand is on 6.` / `The short hand is on ${hour}. The long hand is on 12.`

### Unit 4: Sort and Read Picture Graphs

**E1-12 · Minor · "2 are extras." doesn't say which row, and it's the other row in a "fewer" question**
- **Where:** Practice "How many more?" step 1 explain `OrganizingData.tsx:408` (`extrasLine`, `:359`), step 2 ("How many fewer…?") explain `:420`; Unit Test `OrganizingDataTest.tsx:89` ("`2 are extras.` The answer is 2.", Test Q5–Q7, Module Test Q18–Q19).
- **As heard:** "How many fewer dogs than cats?" → "2 are extras. 2 fewer." A listener can take "extras" to mean dogs, but the extras are the cats. "N are extras" next to "1 is extra" also uses two forms for one idea.
- **Breaks:** grade-1.md → "More is not a signal…" / Watch for (compare wording must match the picture); checklist §3 "Counts of two groups" (name the thing with its number).
- **Rewrite** (keep the singular at 1, as now):
  - Step 1: `` `${counts[small]} ${big} match the ${small}. ${diff} ${nameFor(big, diff)} ${diff === 1 ? "is" : "are"} extra. ${diff} more.` `` → "3 cats match the dogs. 2 cats are extra. 2 more."
  - Step 2: `` `${fDiff} ${nameFor(fBigName, fDiff)} ${fDiff === 1 ? "is" : "are"} extra. ${fDiff} fewer ${nameFor(fSmallName, fDiff)}.` `` → "2 cats are extra. 2 fewer dogs." / "1 cat is extra. 1 fewer dog."
  - Test (more): "Match them up. 2 cats are extra. 2 more cats than dogs." Test (fewer): "Match them up. 2 cats are extra. 2 fewer dogs than cats." (Drop "The answer is 2.")

**E1-13 · Polish · "Count the pictures in that row." points back to the question**
- **Where:** `OrganizingData.tsx:349-350` (Practice "Read the picture graph", both steps); `OrganizingDataTest.tsx:61`.
- **Rewrite:** `Find the ${label} row. Count its pictures.` (the Check Q1 nudge's words: "Find the bananas row. Count its pictures.")

**E1-14 · Polish · "New group" button where "group" means a row**
- **Where:** `OrganizingData.tsx:209`, Explore "Now you try" button "New group"; the same screen says "One row for each group." and the goal says "Sort things into groups."
- **Rewrite:** "New things" (Unit 1's button word).

### Shell

**E1-15 · Minor · "Click" on an iPad**
- **Where:** `MG3_MeasurementTimeAndDataLab.tsx:456`, reset button second press: "Click again to clear all stars".
- **Breaks:** MK3 vocabulary list → avoided "click", use "tap" (students are on iPads).
- **Rewrite:** "Tap again to clear all stars."

### Vocabulary list

**E1-16 · Polish · `vocabulary.md` row for "fewest" gives the Check as where it's taught**
- **Where:** `_planning/Grade-1/MeasurementTimeAndDataLab/vocabulary.md`, Unit 4 table, "fewest" ("How it's taught" = the CFU 4 question).
- **Fix:** note "Known from MK3 (Explore: 'The circles have the fewest.')". It isn't a gap: MK3 (in `LAB_NEEDS`) teaches it with a picture. After the fixes, also add "at the top" (U1, if E1-02 is taken) and remove nothing.

---

## 4. What's working well

- **Sentence length:** 0 of 96 prompts, 0 of 42 feedback lines and 0 of 32 Explore/Check lines over the 10-word limit; the median longest sentence is 5–6 words.
- **One word per idea** from Explore to the Module Test: *line up the starts, end to end, gaps / on top, short hand / long hand, o'clock / half past, finish the time, match them up, extras, in all*.
- **Generated grammar holds at the edges:** "1 is extra.", "1 more apple than bananas.", "1 fewer grape.", "Sam counted 3." (never fewer than 2 tiles shown), hour 12 → "between 12 and 1 … The hour is still 12."
- **Compare stories point the right way** (1.MD.4): "How many more apples than grapes?", "How many fewer grapes than bananas?" Both use a pair the picture shows side by side; no wrong-way comparisons.
- **The voice:** times read as "7 o'clock" / "4 30"; the "Finish the time: 11 : ☐" line reads "11, blank"; no bare signs, arrows or slashes in student text; the moving-picture captions are short and say only the new number.
- **Titles name no answers** ("Did Sam count right?", "Read the clock", "Set the clock").

## 5. Out of my lane (for the curriculum checker)

- U4 Practice "How many in all?" step 2 ("Add 2 more apples. How many in all now?", `OrganizingData.tsx:454`) has no `showMe`; the builder asks for one on every final step.
- U1 Practice "different starts": after any wrong pick the rods line up for the rest of the problem, so step 2 ("longest") never shows the trap again. Intended?
- U3 Practice/Test "Set the clock": nothing on screen says the long hand moves by itself when the short hand is dragged (see E1-11); worth a look on a real iPad.

## 6. Guideline gaps (proposed; not edited)

- **checklist.md → "Text vs. picture":** add "A Practice hint is heard after the picture changes for help (`pointing(help, …)`). Write it for the changed picture: if the help lines the bars up, the hint can't say 'One sticks out.' (From MG3 Unit 1, 2026-12-03; all grades.)"
- **grade-1.md → Watch for (and grade-K.md):** add "After a Yes / No question whose answer is No, praise with 'Right!', not 'Yes!'. A listener hears 'Yes' as the answer. (From MG3 Unit 2, 2026-12-03; K–2.)"
- **checklist.md → Voice:** add "A hint or reason must name only the parts the student can move. If only the short hand drags, say 'Then the long hand is on 6', not 'The long hand goes to 6'. (From MG3 Unit 3, 2026-12-03; all grades.)"

## 7. What I could not check

- Real iPad speech: how iOS says "4 30", "12 30", "11 : blank", the emoji-led choice labels ("🔑 Key"), and "00" (E1-10).
- Generators were read by hand at their edge values, not run in a browser harness; the help-picture timing (whether the hint text and the lined-up rods appear together) was read from the code.
- Real students.
