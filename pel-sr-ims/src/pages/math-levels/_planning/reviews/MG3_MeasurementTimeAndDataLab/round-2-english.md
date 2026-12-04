# MG3 Measurement, Time and Data: English re-review, round 2

- **Lab:** MG3 Measurement, Time and Data (`MG3/MG3_MeasurementTimeAndDataLab.tsx` + `MG3/MeasurementTimeAndDataLab/`)
- **Round:** 2 (re-review of `round-1-merged.md` fixes, per `round-1-fixes.md`)
- **Date:** 2026-12-03
- **Reviewer:** math-lab-english-checker
- **Grade assessed:** 1st (`grade-1.md`), with **Kindergarten** (`grade-K.md`) limits for text a student must read alone. Audience: K/1st first-timers plus 2nd graders who are behind, alone on an iPad, mostly non-readers. Every spoken line was read as a listener hears it.
- **Assumptions:** Mr. Lee's decisions at the top of `round-1-merged.md` are final (pick-of-3 clocks on the Tests, words-only "third thing" Test item, counts fill a graph, Key stays, ribbon stays). The shell's 14-word stars line is the builder's required K–1 copy (C1-15), so I don't flag it again.
- **Method:** `node scripts/english-check.cjs --grade 1 … --all` (257 strings, 14 flagged, all read; none are new findings: 8 are the taught phrase "in all", 3 "long" flags are several lines joined, 2 are aria-labels, 1 is CSS). I read every changed file in full (`git diff` against the last MG3 commit) and every new line in `round-1-fixes.md`. I checked generators by hand at their edge values (1 vs. many, hour 12 → 1, each Test band). I checked the voice in the code: `shared/tts/reading.ts` (SVG skipped, `data-tts-say` read), `engine/StepProblem.tsx` (picture buttons read their `choices` text), and the shared `KCheck.tsx` change (`alsoRead`: Check buttons are now read after the question).

---

## 0. Status of round 1's English fixes

| ID | Status | What I checked |
|---|---|---|
| E1-01 | **Fixed** | `ComparingOrderingLength.tsx:472-473`: "Look. Now the starts line up. Which one stops first?" / "…Which one goes the furthest?" The rods line up as soon as help shows (`:467`), so the hint matches the picture. "stops first" (not "ends first") matches E1-05. |
| E1-02 | **Fixed** | `:346` "Tap a row. Then tap where it goes. Shortest at the top. Longest at the bottom." `:368` "Not yet. Put the shortest at the top." Unit 2 keeps "on top" for tiles only. |
| E1-03 | **Fixed** | `ComparingOrderingLengthTest.tsx:105` "The {thing} is {shortest/longest}. Line up the starts. Then look at the ends." |
| E1-04 | Skip (Mr. Lee) | Not re-reported for Practice. It got worse in one place, the words-only Test item: see **E2-18**. |
| E1-05 | **Fixed** | `:406` "They start at the same line. Look at the ends. The shortest one stops first." |
| E1-06 | **Fixed** | `:611-615` "Use the {crayon}. Find it in both pictures." Help mode draws both rows with the third thing ringed (`:522-527`), so "both pictures" is true when it is heard. |
| E1-07 | **Fixed** | `MeasuringWithUnits.tsx:70`, `:135` "Right! …" after a correct No. The "Yes! 3 is right." twins stay, as intended. |
| E1-08 | **Fixed** | `:164` "Look at the first ribbon again. Now none are on top. End to end, how many tiles long is it?" No passive. |
| E1-09 | **Fixed** | `MeasuringWithUnitsTest.tsx:42` uses Practice's "Yes, gaps" / "Yes, tiles on top" / "No, Sam is right." (C1-12 went further than my rewrite; better). |
| E1-10 | **Fixed** | `TellingTime.tsx:381` "The long hand is on 12. That is o'clock." Its half-past twin still has the problem I named ("it no longer types out the box's answer"): see **E2-20**. |
| E1-11 | **Fixed** | Hints `:457-465`, Show me `:466-474`, explain `:475`, wrong reasons `:27-35` all name only the short hand as the thing to move; the long hand is "Then … is on 6 / 12". The Tests no longer drag (pick of 3 clocks), so their lines are moot. |
| E1-12 | **Fixed** | `OrganizingData.tsx:430` `extrasLine` → "2 cats are extra." / "1 cat is extra." Step 1 explain `:479` "3 cats match the dogs. 2 cats are extra. 2 more." Step 2 `:491` "2 cats are extra. 2 fewer dogs." Test `OrganizingDataTest.tsx:90-91` "Match them up. 2 cats are extra. 2 fewer dogs than cats." Singular holds at 1 ("1 fewer dog than cats."). |
| E1-13 | **Fixed** | `OrganizingData.tsx:419-420` and `OrganizingDataTest.tsx:68` "Find the {x} row. Count its pictures." |
| E1-14 | **Fixed** | `OrganizingData.tsx:214` "New things". |
| E1-15 | **Fixed** | Shell `:458` "Tap again to clear all stars." |
| E1-16 | **Fixed** | `vocabulary.md:54` "fewest / most: Known from MK3 …"; `:17` adds "at the top / at the bottom"; `:19` adds "Mix up the starts / slide it to the line". |

**Totals:** 15 Fixed, 0 Not fixed, 0 caused a new problem in their own lines (1 Skip, unchanged). Two related new problems are listed below (E2-18, E2-20).

---

## 1. Verdict

**Ready for students once the small items below are fixed. 0 Blockers, 0 Majors.** Every round-1 English fix landed as written, and the new text from the curriculum fixes (Set the clock reasons and Show me, "Which clock shows 4:30?", the words-only third-thing question, the sort-into-a-graph problem, "Did Sam make a mistake?") is short and plain. The script finds 0% of task and feedback sentences over the 10-word limit. The biggest remaining items are all Minor. On the clock Test, the voice says "Clock 1, Clock 2, Clock 3", but no numbers show on the buttons, and the results page then says "Your answer: Clock 1" with no clocks drawn (E2-17). And since the shared MG5 change, the Check reads its answer buttons aloud, so prompts that already list their choices say them twice (E2-19).

## 2. Scorecard (after the round 1 fixes)

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%; the 1 flag is joined lines; the stars line is the required copy) | Strong | Strong ("Tap") | n/a | Strong | Strong |
| U1 Compare Lengths | Strong (0%) | Strong | Strong | Strong (third-thing story = 2 sentences + question) | OK (choices said twice in Check Q1, E2-19) | Strong |
| U2 Measure with Tiles | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| U3 Tell Time | Strong (0%) | Strong | Strong | n/a | OK ("That is 30." E2-20; choices twice E2-19) | Strong |
| U4 Sort and Read Picture Graphs | Strong (0%) | OK ("Your counts fill…", E2-21) | Strong | Strong (1.MD.4 compare points the right way) | OK (choices twice, E2-19) | Strong |
| Unit Tests + Module Test | Strong (0%) | Strong | Strong | OK (words-only item vs. real sizes, E2-18) | OK ("Clock 1/2/3", E2-17) | OK (words-only item: 3 sentences, no picture; as decided) |

---

## 3. All findings (new this round)

### Several units (shared voice change)

**E2-19 · Minor · Check and Practice prompts that list their choices now say them twice**
- **Where:** The shared `KCheck.tsx` change (MG5 round 1 E1-03, `:249` `alsoRead={[choicesRef]}`) reads every Check's answer buttons right after the question. The Practice engine already reads `.choices` after the prompt (`StepProblem.tsx:469`). MG3 prompts that also list the choices (added in anim round 1, E1-01, when buttons were silent):
  - U1 Check Q1 `ComparingOrderingLength.tsx:104` "Which one is longest? Feather, toothbrush or key?"
  - U3 Check Q1 + twin `TellingTime.tsx:106`, `:118` "Which hand tells the hour? The short hand or the long hand?"
  - U4 Check Q4 `OrganizingData.tsx:117` "Which row has the fewest? Apples, bananas or grapes?"
  - U4 Practice "Sort and count" last step `OrganizingData.tsx:366` "Which row has the {most}? Apples, bananas or grapes?" (new this round)
- **As heard:** "Which one is longest? Feather, toothbrush or key? Feather. Toothbrush. Key." / "Which hand tells the hour? The short hand or the long hand? The short hand. The long hand."
- **Breaks:** checklist §5 Screen load (how much a student must hear before acting); grade-1.md → Limits (feedback/prompts a few words).
- **Rewrite:** drop the added list where it is only a list. The buttons are now read anyway, so nothing is lost:
  - `:104` "Which one is longest?"
  - `TellingTime.tsx:106`, `:118` "Which hand tells the hour?"
  - `OrganizingData.tsx:117` "Which row has the fewest?"
  - `OrganizingData.tsx:366` "Which row has the {most / fewest}?"
  - Keep the natural two-way questions as they are ("Which is longer, the marker or the feather?", "Is it 7:00 or 7:30?", "So is it 4:30 or 5:30?"). There the names are part of the question, and hearing them twice is short.

### Unit 1: Compare Lengths

**E2-18 · Minor · Needs Mr. Lee's decision · With no picture, "The key is longer than the toothbrush" fights what children know**
- **Where:** `ComparingOrderingLengthTest.tsx:125-150`, `indirectComparisonQuestion` (Unit Test Q8–Q10; Module Test Q4–Q5). The longest thing comes from `LONG_POOLS` (Key is never first, a good choice), but the middle thing `c` is any other object, so the Key is the middle thing about 1 time in 7 per question (about 1 in 3 Unit Test sittings).
- **As heard (example):** "The pencil is longer than the key. The key is longer than the toothbrush. Which is longer, the pencil or the toothbrush?"
- **What goes wrong:** Mr. Lee kept the Key (E1-04) because in Practice the picture carries the answer. This Test item now has **no picture** (C1-04), so nothing on screen overrides life. A 1st grader who hears "the key is longer than the toothbrush" may stop and think "no it isn't". That student is judging the sentence, not using the relation. (The answer is still reachable, so this is Minor.)
- **Breaks:** math-language-traps.md §7 (background knowledge the story assumes); grade-K.md → long/short need something to compare to.
- **Choices for Mr. Lee:** (a) In this words-only item only, the Key may be the shortest thing (`b`) but never the middle one (one filter line; Practice and the pictures keep the Key as decided). (b) Leave it. My suggestion: (a).

**E2-23 · Polish · Step 3 hint says "Now the starts line up" a step after they lined up**
- **Where:** `ComparingOrderingLength.tsx:481`, Practice "different starts" step 3 hint: "Look. Now the starts line up. Count only the extra blocks." The rods lined up when step 2 was done (`:467` `done >= 2`), so "Now" describes nothing new.
- **Rewrite:** "Look at the long one. Count only the extra blocks."

**E2-24 · Polish · Third-thing Show me: the caption and the voice end on different sentences**
- **Where:** `ComparingOrderingLength.tsx:521` (`StringPlayer` in Practice, `startAt={2}`) with Show me `:616-620`. When the question asks "shorter", the voice ends "So the key is shorter." but the player's silent caption (`MovingPictures.tsx:165-168`) ends "So the pencil is longer than the key." A child reading along sees one sentence and hears another.
- **Rewrite:** pass the asked word to `StringPlayer` so its last caption says "So the {P} is {longer/shorter}." (or hide the caption during a Practice Show me, since the Show me line already says it).

### Unit 3: Tell Time

**E2-20 · Minor · "That is 30." states the second box's answer on the first miss (missed in round 1)**
- **Where:** `TellingTime.tsx:379`, Practice "Read the clock" (half past) `diagnose`: "The long hand is on 6. That is 30." It plays when the hour is right but the second box is wrong, so it prints the box's answer.
- **Breaks:** checklist §3 Giveaways (a wrong-answer message must not state any box's answer); builder rule (wrong-answer message must not state the answer); self-learning hints (point strongly, don't give it away at once). E1-10 fixed the o'clock twin of this line.
- **Rewrite:** "The long hand is on 6. That is half past." (the hint and the Check Q5 "We write 11:30." already taught how half past is written; the Show me still gives "It is 4:30.").

**E2-17 · Minor · Clock Test: the voice says "Clock 1, Clock 2, Clock 3", but no numbers show; the results say "Clock 1" with no clocks**
- **Where:** `TellingTimeTest.tsx:94` (`pictureChoice` labels `Clock ${k + 1}`), Unit Test Q7–Q10, Module Test Q14–Q15. The engine speaks the label (`StepProblem.tsx:797` `data-tts-say`), but the button shows only the clock (`:801`). The question has `visual: null`. So the results page (`UnitTest.tsx:192-213`) shows "Which clock shows 4:30? Your answer: **Clock 1**. Correct answer: **Clock 3**." with no clocks drawn.
- **What goes wrong:** during the Test, a listener hears numbers they can't see (the button lights up as it is read, which helps). On the results page, "Clock 3" points at nothing. A student can't tell which clock was right, and the review was meant to teach that.
- **Breaks:** checklist §3 "Number of items named" / "Text vs. picture" (the words must match what is on screen).
- **Rewrite (pick one):**
  - (a) Print a small "1", "2", "3" under each clock (the same numbers the voice says). Give the explain line the right clock's number too: "Clock 3. The short hand is between 4 and 5. The long hand is on 6."
  - (b) Shared and additive: on the results page, draw a picture choice's picture (`display[k]`) next to "Your answer" / "Correct answer" instead of its label.
  - (a) is lab-only and enough. (b) helps every lab that uses `pictureChoice` on a Test.

### Unit 4: Sort and Read Picture Graphs

**E2-21 · Minor · "Your counts fill the picture graph." uses "counts" as a thing**
- **Where:** `OrganizingData.tsx:324`, Practice "Sort and count" story (new this round, C1-08).
- **What goes wrong:** "counts" as a plural noun ("your counts") is abstract for a 1st-grade listener. Everywhere else in the lab, "count" is something you do ("Count each row."). The sentence also tells the child about a picture change that hasn't happened yet.
- **Breaks:** grade-1.md → Math words (general rule); english-learners.md (one meaning per word).
- **Rewrite:** "Count each kind. Watch the picture graph fill up."

**E2-22 · Polish · "Dogs have the fewest." vs. "The grapes row has the fewest."**
- **Where:** Explore sort caption `diagrams/MovingPictures.tsx:540` "Dogs have the fewest." (new, C1-13). Check Q4 `OrganizingData.tsx:123-124`, Practice `:371`, `:377` and the Test `OrganizingDataTest.tsx:143` say "The {x} row has the fewest / most."
- **Breaks:** english-learners.md (one way of saying one idea), most of all when the Explore line is the one that teaches the word.
- **Rewrite:** caption "The dogs row has the fewest." Also, while there: the sort problem's last Show me (`OrganizingData.tsx:370`) lists "Apples 3. Bananas 5. Grapes 2." and stops. Add the answer sentence so the Show me finishes the problem: "… The bananas row has the most."

---

## 4. What's working well

- **New Set the clock text** is short and names only what the child moves: "Not yet. Put the short hand between 4 and 5." / "Then the long hand is on 6." Hour 12 reads "between 12 and 1" correctly.
- **"Which clock shows 4:30?"** keeps the times out of the voice: the clock pictures are SVG, which the reader skips, and the buttons say "Clock 1/2/3". The fixer's note that "Check clock-option voice labels still say the times" is about the screen-reader `aria-label` only. The app's voice skips SVG (`reading.ts:65`), so Check Q4 does not speak the answer.
- **The words-only third-thing question** is 2 sentences + the question, each sentence 6–8 words, with the question last and both names spoken ("Which is longer, the pencil or the toothbrush?"). The buttons match the spoken names.
- **"Did Sam make a mistake?"** now means the same thing in Practice and on the Test, and "Yes, gaps" / "Yes, tiles on top" / "No, Sam is right." are unambiguous for a listener.
- **Generated grammar at the edges:** "1 cat is extra.", "1 fewer dog than cats.", "Count: 1, 2, … 12.", "14. Count on 2: 15, 16.", "Sam counted 3."
- **Explore Unit 1's new lines** ("Mix up the starts", "Tap a bar to slide it to the line.", "Line up the starts first. Tap each bar that starts late.") are short and each says one action.

## 5. Out of my lane (for the curriculum checker)

- Set the clock, o'clock, wrong hour: the first wrong reason is "Not yet. Put the short hand on 4." (`TellingTime.tsx:34`). That is the whole move, given on the first miss, and the hint after it ("…on the number") is weaker than the reason. Is this strong enough a hint for Practice, or a giveaway?
- Third-thing Practice: the first row fades after 3 s on a timer. A child who is still listening to the story, or who replays it, can't see the first row again without a wrong try.
- U4 "Sort and count": the "most / fewest" pick is always on a 3-row graph the student just filled. Worth checking on an iPad that the graph, the scatter and the number pad all fit without covering each other.

## 6. Guideline gaps (proposed; not edited)

- **checklist.md → Voice:** add "When shared code starts reading answer buttons aloud (`alsoRead`, the Practice `.choices` read), search the labs for prompts that also list the choices, and drop the list. Otherwise the choices are heard twice. (From MG3 round 2, 2026-12-03; all grades.)"
- **checklist.md → Text vs. picture:** add "A picture-choice Test item whose buttons are read as 'Clock 1 / 2 / 3' must show those numbers. The results page must show the picture, not only the label. (From MG3 Unit 3, 2026-12-03; all grades.)"
- **math-language-traps.md §7:** add "A words-only item (no picture) must not state a size relation that contradicts what children know ('The key is longer than the toothbrush'). With a picture, the picture wins. Without one, life wins. (From MG3 Unit 1, 2026-12-03; K–2.)"

## 7. What I could not check

- Real iPad speech: how iOS says "Clock 1", "4:30", "12:30", the colon in "Half past: put the short hand…", and whether the button highlight during "Clock 1, Clock 2, Clock 3" is easy to follow.
- Whether "the line" in "Tap a bar to slide it to the line." is visibly drawn in Explore's `LengthBars` (I read the code; a start edge exists but I didn't see it on screen).
- Generators were read by hand at edge values, not run in a browser harness; the E2-18 frequency (about 1 in 7 per item) is from the code's draw, not a run.
- Real students.
