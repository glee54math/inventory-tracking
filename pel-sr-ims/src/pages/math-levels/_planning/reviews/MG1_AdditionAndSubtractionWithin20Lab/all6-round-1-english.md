# MG1 Addition & Subtraction Within 20: English review, cycle "all6", round 1

- **Lab:** MG1 `AdditionAndSubtractionWithin20Lab`, all six units, their Tests, the Module Test and the shell
- **Date:** 2026-11-28
- **Grade assessed:** 1st (1.OA.1–1.OA.8). Text a student reads alone is held to the K limits (grade-K.md), because the audience includes K first-timers and behind 2nd graders, mostly non-readers, working alone on an iPad with audio first.
- **Scope:** every word a student sees or hears: Explore lines, buttons, stepper and tab labels, picture tags and captions, CFU prompts, nudges, "why" lines, show-it text, praise, "Look here" lines, Practice stories, prompts, hints, Show me, explains, wrap-ups, unit Tests, Module Test and shell text. Earlier fixed items (round-1..3, u456 round 1–2, u23 moving help) were not re-reported.
- **How:** `node scripts/english-check.cjs --grade 1` on the shell and lab folder (551 strings, 24 flagged, all read). Every unit file, Test file, `logic.ts` and the diagram captions and tags were read by hand. Real generator values were checked by reading each template at its smallest and largest values. Spoken text was checked by running `speakableText()` from `shared/tts/mathSpeech.ts` on the new and doubtful lines. No browser harness was used.

## 1. Verdict

**Close, but not ready yet: 0 Blockers, 2 Majors.** Sentence length is well within the K–1 limits everywhere (0% of task and feedback text over the limit). The two Majors are both new or changed text:
1. Unit 3's moving pictures label the change box "+ Add" or "− Take away", but every question asks about **"the change"**.
2. Unit 5's new step "Why add 8 + 2 first? 8 + 2 make ☐." sits right under the line "8 + 2 = 10.", which stays on screen, so the answer is already showing. Its grammar ("8 plus 2 make") is also off.

The other main issue is term drift between units written at different times: *make 10 / make a ten / fill the ten / get to 10 / land on 10*, *the end / what is left / the rest*, *Start at / Start with*, and four meanings of *box*.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 Counting On and Back | Strong (0%) | Strong | OK | n/a | Strong | Strong |
| Unit 2 Making Ten | Strong (0%) | OK | Weak | n/a | OK | OK |
| Unit 3 Add To / Take From | Strong (0%) | OK | Weak | Strong | Strong | OK |
| Unit 4 Put Together / Compare | Strong (0%) | Strong | OK | Strong | OK | OK |
| Unit 5 Fast Facts | Strong (0%) | OK | OK | Strong | OK | Strong |
| Unit 6 Equal Sign | Strong (0%) | Strong | OK | n/a | Strong | OK |
| Module Test | Strong (0%) | Strong | OK | Strong (1 start-unknown item, as the user decided) | OK | Strong |
| Shell | OK (1 screen line, 12 words, accepted before) | Strong | Strong | n/a | Strong | Strong |

## 3. Findings

### Across units (term consistency)

**E1-01 · Minor · Several names for "make a ten" and "get to 10"**
- **Where:** Unit 2 CFU Q2 "How many more does 8 need to make 10?" (`MakingTenAndDecomposing.tsx:133`), Q3 nudge "Fill the ten first." (`:163`), Q4 "Make a ten." (`:175`), mode label "Making ten" (`:269`), mode label "Get to 10 first" (`:270`), Explore "Take away to land on 10 first. Then take away the rest." (`:354`), Practice Show me "Take away 3 to land on 10." (`:546`); Unit 5 tags "Make 10" (`JoinAnimations.tsx:1003`), Explore "Make a ten first." (`FluencyFactsWithin20.tsx:350`).
- **Breaks:** english-learners.md → "Several words for one idea in the same unit"; checklist §3 Synonyms.
- **Rewrite:** keep two phrases, one per job. For adding, use **"make 10"** for the goal and **"fill the ten"** for the action on the picture; that pair is already the most common. For taking away, use **"get to 10"** only. Change the two "land on 10" lines:
  - `:354` → "Take away to get to 10 first. Then take away the rest."
  - `:546` → "13 is 10 and 3 more. Take away 3 to get to 10."
  - Optional: change "Make a ten" (`:175`, Practice story `:448`, Test `MakingTenAndDecomposingTest.tsx:43, :58, :210`, Unit 5 Test `:234`) to "Make 10", so the ten-frame word and the numeral match the "Make 10" tag in Unit 5.

**E1-02 · Minor · "The rest" and "what is left" mean the same part**
- **Where:** Unit 2 Explore "Fill the ten first. Then add what is left." (`MakingTenAndDecomposing.tsx:326`, a "Look here" key line). The CFU, Key Idea and both pointers say "Then add the rest." (`:31`, `:32`, `:163`, `:681`). Unit 6 choice "what is left" means the result of taking away (`EqualSignAndEquations.tsx` `TAKE_PARTS`), while Unit 3 calls the same part "the end".
- **Breaks:** english-learners.md → one word per idea; grade-K.md → "left" has two meanings.
- **Rewrite:** `:326` → "Fill the ten first. Then add the rest." This line is the "Look here" key line for Q2 and Q3, and those nudges say "the rest". In Unit 6, keep "what is left" (it names the result of a take-away sentence), but don't add "what is left" anywhere else for a remainder.

**E1-03 · Minor · "Box" has four meanings, and ☐ is still used before Unit 6 teaches it**
- **Where:**
  - A ten-frame cell: "Count the empty boxes." (`MakingTenAndDecomposing.tsx:137, :483`); "2 boxes are empty." (`:139, :484`).
  - The ☐ unknown: "What number goes in the box?" (Unit 2 `:636, :639`; Units 3–5).
  - A typed answer box: "Fill in both boxes." (`PutTogetherCompareWordProblemsTest.tsx:239`).
  - The picture's role boxes.
  - ☐ is first taught in Unit 6 Explore ("A box can hide a number.").
- This was raised in `vocabulary.md` → Findings 1–2 and is still open.
- **Breaks:** traps §1 (one word, two meanings in one lab); checklist §3 Untaught words.
- **Rewrite:**
  - Ten-frame cells → **"spots"**: "Count the empty spots." / "8 fills 8 spots. 2 spots are empty. 2 from the 6 fill them." / "Keep 8 whole. Count its empty spots."
  - U4 Test → "Type both numbers."
  - Add one line to Unit 2's Same total Explore, under the equation strip: "A box can hide a number." This repeats the Unit 6 line, so ☐ is taught before its first Practice use.

**E1-04 · Polish · "Start at" and "Start with" are used for the same move**
- **Where:**
  - "Start at …": Unit 1, Unit 3 Explore `missingLine`, Units 5–6.
  - "Start with …": Unit 3 hints `AddToTakeFromWordProblems.tsx:536, :537`, CFU Q2/Q3 nudges `:93, :114`; Unit 4 "Start with the total." / "Start with 6." (`PutTogetherCompareWordProblems.tsx:100, :116, :356, :446–449`) and "Start with the bigger number." (`:46`, `:626`).
- **Breaks:** english-learners.md → the same sentence pattern every time.
- **Rewrite:** use "Start at {n}" for a number you count from (Units 1–6), and "Start with the total" or "Start with the bigger number" only when there's no number yet. For example, `:536` → "Start at 9. Count back 3." and CFU Q2 nudge → "Start at 6. Count on 5."

### Unit 1: Counting On and Counting Back

**E1-05 · Minor · "Look here" line for counting on says "how many more"**
- **Where:** `CountingOnAndBack.tsx:26` `LOOK.many` say "Look here. Count how many more." (CFU Q2 "Count on 3 from 8. Where do you land?").
- **Breaks:** traps §4 (*how many more* is the compare phrase Unit 4 teaches); grade-1.md → Watch for "More".
- **Rewrite:** "Look here. Count on one at a time."

**E1-06 · Minor · Explore says "You kept going" before anything has happened**
- **Where:** `CountingOnAndBack.tsx:241`. "You did not start over. You kept going from {start}." is shown at all times, including before the first tap.
- **Breaks:** checklist §3 Text vs. picture; english-learners.md → phrasal verbs (*start over, kept going*).
- **Rewrite:** show it only once `countsSoFar > 0`, as "You did not go back to 1. You kept counting from {start}." Before the first tap, the line above ("You are on 6. Count one more.") is enough.

**E1-07 · Polish · Explore line at the ends of the line**
- **Where:** `:236`. At start 20 in Count on, it says "You are on 20. Count one more." At start 0 in Count back, it says "You are on 0. Count one back." In both cases the button is greyed out.
- **Breaks:** checklist §2 (check Explore lines at the lowest control value and 0).
- **Rewrite:** at 20, "You are on 20. That is the end of the line." At 0, "You are on 0. You can't count back."

**E1-08 · Polish · "stop" and "land" for the same thing**
- **Where:** Practice count-back step 2 hint "Where did you stop?" and Show me "You stopped at {n}." (`:339–340`). Every other Unit 1 line says "land".
- **Rewrite:** "Where did you land?" / "You said 11, 10, 9. You landed on 9."

**E1-09 · Polish · Key Idea gives two different "Start at" orders**
- **Where:** `:475` "Start at the number you have. Then count on. Start at the bigger number."
- **Rewrite:** "Start at the bigger number. Then count on."

### Unit 2: Making Ten

**E1-10 · Minor · "Whole" means two things on one screen, and it sounds like "hole"**
- **Where:** two lines next to each other in Making ten mode: "Keep the bigger number whole." (unbroken, `:305`) and "The top is the whole." (the bond total, `:323`). The second one is heard as "hole" right next to ten frames with empty spots.
- **Breaks:** traps §1 and §2 (*whole/hole*).
- **Rewrite:** `:323` → "This is a number bond. The top is the total. The two circles are its parts." Unit 4 already calls this role "Total" ("Part + Part = Total"), so this also joins the two units. Keep "keep … whole" (user-approved wording). Update `PartPartWhole.tsx:165` aria-label to "Number bond: total N, parts N and N".

**E1-11 · Minor · "Take the rest away from 10" names the numbers in reverse order**
- **Where:** Practice "Get to 10 first", step 3 hint (`MakingTenAndDecomposing.tsx:556`), for "10 − 2 = ?".
- **Breaks:** traps §3 (take X away from Y; in K–1 say it in operation order).
- **Rewrite:** "Start at 10. Take away the rest."

**E1-12 · Minor · "= ?" in the middle of a Test prompt is spoken "question mark"**
- **Where:** `MakingTenAndDecomposingTest.tsx:138` `${start} − ${sub} = ? Get to 10 first.` This is also in the Module Test. Spoken: "13 minus 5 equals question mark Get to 10 first."
- **Breaks:** traps §8 ("?" mid-sentence).
- **Rewrite:** "Get to 10 first. 13 − 5 = ?" (spoken "… equals what number").

**E1-13 · Polish · Echo question and a phrase tacked onto an equation**
- **Where:** Practice step 2 "5 is 3 and how many more?" (`:552`) and Test hint (`MakingTenAndDecomposingTest.tsx:117`). Explain "5 − 3 = 2 more to take away." (`:552`, Test `:117`).
- **Breaks:** english-learners.md → echo questions (question word in the middle).
- **Rewrite:** "3 and how many more make 5?" / explain "5 − 3 = 2. Take away 2 more."

**E1-14 · Polish · Same total Show me says "over" for both directions**
- **Where:** `:641` "Move {k} over: …". When the first number gets bigger, the counters move back. Explore has two buttons, "➡️ Move one over" and "⬅️ Move one back".
- **Rewrite:** when `a3 > a1`, use "Move {k} back: …".

**E1-15 · Polish · Test hint says the new number "got bigger"**
- **Where:** `MakingTenAndDecomposingTest.tsx:162` "{a2} got bigger. So the box gets smaller." Here {a2} is what the first number became. Practice says "6 got 1 bigger. It is 7 now." Also `:190` "{a2} is {k} more than {a1}." uses a third wording.
- **Rewrite:** `:162` → "{a1} got bigger. So the box gets smaller." and `:190` → "{a1} got {k} bigger. The total stays the same."

### Unit 3: Add To and Take From Stories

**E1-16 · Major · The moving pictures never label the change box "Change"**
- **Where:** in `StoryAnimations.tsx` the box is tagged "+ Add {k}" / "− Take away {k}" in FrogStory (`:134`) and "+ Add" / "− Take away" in MissingPartPlayer and StoryRolesPlayer (`:247`, `:294`). This includes the "missing!" state.
  - Meanwhile the student is asked about **"the change"**: CFU Q1/Q4/Q5 choices "the start / the change / the end" (`AddToTakeFromWordProblems.tsx:27–31`), every Practice step 1, the Test role questions and Module Test `changeUnknownRoleChoiceQuestion`.
  - The voice also says "Change missing? Start at 5. Count on to 8." under a box tagged "+ Add — missing!". The CFU Q1 show-it caption says "The story tells the change: 5." while the box says "+ Add".
  - Only the static StoryStrip (CFU Q2/Q3/Q6 ask pictures) and the Segmented button say "Change".
- **Breaks:** checklist §3 Untaught words and Text vs. picture (an answer-bearing word with no matching label in the teaching picture); english-learners.md → one word per idea.
- **Rewrite:** tag the box with the role name and keep the sign inside it: tag **"Change"**, with "+ 3" / "− 3" as the box's number line (as StoryStrip does). If a verb is wanted, "Change: + add" / "Change: − take away". The missing state becomes "Change — missing!". The FrogStory tag becomes "Change: + 3".

**E1-17 · Minor · "Start" used as the part's name and as a bare verb in one line**
- **Where:**
  - `missingLine` (`:188–190`): "End missing? Start, then add the change." / "Start missing? Start at 8. Take away 3."
  - Test hints "Start, then add the change." / "Start, then take away the change." (`AddToTakeFromWordProblemsTest.tsx:69, :139`).
  - LOOK.story "Look here. Start, then add more." (`:36`).
  - "Start," on its own doesn't say what to start with, and "Start missing? Start at…" uses the word in both senses.
- **Breaks:** traps §1 (one word, two meanings); grade-K.md → one idea per sentence.
- **Rewrite:**
  - "End missing? Add the change to the start."
  - "Start missing? Go back from the end. Take away 3." (Take From: "Add back 3.")
  - Test hints "Begin at the start. Add the change." / "Begin at the start. Take away the change."
  - LOOK.story "Look here. Begin at the start. Add more."
  - If "begin" is unwanted, use "Take the start. Add the change."

**E1-18 · Minor · Explore says "It went up" when the change is 0**
- **Where:** `:298`. The change stepper's minimum is 0, so it can say "5 + 0 = 5. It went up. This is an Add To story." In Take From it says "5 − 0 = 5. It went down."
- **Breaks:** checklist §2 (Explore lines at 0); Text vs. picture.
- **Rewrite:** at change 0, "5 + 0 = 5. Nothing was added. It stayed the same." (Take From: "Nothing was taken away. It stayed the same."). Or set the change stepper's minimum to 1.

**E1-19 · Minor · Two questions in one Test prompt**
- **Where:** `AddToTakeFromWordProblemsTest.tsx:241` (the end-missing half): "Nora had 9 buttons. Then she gave away 3. How many buttons does Nora have left? What is missing?" The answer buttons are "the start / the change / the end".
- **Breaks:** grade-K.md / grade-1.md → one question, question last; checklist §4 (asking for one thing).
- **Rewrite:** "Nora had 9 buttons. Then she gave away 3. What is missing?" This matches CFU Q1's pattern.

**E1-20 · Minor · Key Idea is about words, not the picture**
- **Where:** `:618` "Picture the story. Don't just look for one word."
- **Breaks:** grade-1.md → Watch for "More" (teach the picture, not the keyword); a 6-year-old can't act on "look for one word". "Picture" is used here as a verb meaning "imagine".
- **Rewrite:** "Think about what happens. Did it go up or down?" This is the same as the Practice and Test hint.

**E1-21 · Polish · "the ones" used as a pronoun**
- **Where:** Test explain "To find the start, take away the ones he got." / "add back the ones she lost." (`AddToTakeFromWordProblemsTest.tsx:120, :185`, the first is in the Module Test).
- **Breaks:** traps §1 *ones* row (this lab also says "the ones past 10" in its pictures).
- **Rewrite:** "To find the start, take away the 4 he got." / "add back the 3 she lost."

### Unit 4: Put Together and Compare Stories

**E1-22 · Minor · "plain" is heard as "plane"**
- **Where:** Practice context "shiny / plain" stickers (`PutTogetherCompareWordProblems.tsx:419`); Test "striped / plain" ribbons (`PutTogetherCompareWordProblemsTest.tsx:19`). Spoken: "3 shiny stickers and 4 plane stickers".
- **Breaks:** traps §2 (*plane/plain*).
- **Rewrite:** "star / heart" stickers and "red / blue" ribbons (or "striped / dotted").

**E1-23 · Minor · "Put together or take away?" hint on compare stories**
- **Where:** `sentenceChoice` hint "Do you put together or take away?" (`:459`) is used for all four compare buckets and the Challenge too. A compare story has no putting together and nothing taken away, so for compareBiggerUnknown neither word fits.
- **Breaks:** traps §4 / §9 (compare is a matching situation; the hint pushes a keyword choice).
- **Rewrite:** for the compare buckets, "Look at the two rows. Who has more?" Keep "Do you put together or take away?" for the put-together buckets.

**E1-24 · Minor · Explore compare line at equal amounts**
- **Where:** `:252`. When Lily = Ben (including 0 and 0): "Lily has 5. Ben has 5. Match them up. Count the extras." There are no extras (the picture ends "Same! The gap is 0.").
- **Breaks:** checklist §2 (lowest values, 0); Loaded questions (asks for a thing that may not exist).
- **Rewrite:** when `diff === 0`: "Lily has 5. Ben has 5. Match them up. Are there extras?"

**E1-25 · Polish · Two prompts for the same "pick the sentence" step**
- **Where:** "Which one matches the story?" (put together) and "Which one finds the answer?" (compare), `:493, :613, :625, :660, :696`.
- **Rewrite:** use "Which one matches the story?" for both, as in Unit 3.

### Unit 5: Fast Facts to 20

**E1-26 · Major · New "Why add … first?" step: the answer is on screen and the grammar is off**
- **Where:** `FluencyFactsWithin20.tsx:712` "Why add 8 + 2 first? 8 + 2 make ☐." (spoken "8 plus 2 make blank"); explain `:715` "8 + 2 make 10. That is why you add them first."
  - The step before ("Which two do you add first?") ends with the explain "8 + 2 = 10." (`:704`).
  - `StepProblem` keeps that explain on screen and reads it in the done step (`StepProblem.tsx:574–585`), directly above the box, so the answer 10 is shown before the student types.
  - Also, "8 + 2 make" mixes the symbol sentence ("8 + 2 = 10") with the word pattern ("8 and 2 make 10") used everywhere else ("8 and 2 make 10", Unit 2 CFU Q2 praise).
- **Breaks:** builder rules / checklist §3 Giveaways; checklist §3 Generated grammar (subject–verb); english-learners.md → the same pattern every time.
- **Rewrite:**
  - Step 1 explain: "Yes! Add 8 + 2 first."
  - Step 2 prompt: "Why add 8 + 2 first? 8 and 2 make ☐."
  - Explain: "8 and 2 make 10. That is why you add them first."
  - Show me: "8 + 2 = 10. 8 and 2 make 10."
  - Wrap-up (`:722`): "4 + 8 + 2 = 14. 8 and 2 made 10 first." → "4 + 8 + 2 = 14. You made 10 first."
- The new CFU line "8 + 2 = 10. Now add the 4. What is the total?" (`:139`) is fine: 3 short sentences, question last, and the "10" there is given, not asked.

**E1-27 · Polish · "Adding 0 keeps 5." and "Use adding."**
- **Where:** Explore outro (`:313`) "Adding 0 keeps 5." (incomplete); Practice "Use adding. 8 + ☐ = 12. What number goes in the box?" (`:609`).
- **Rewrite:** "5 + 0 = 5. Adding 0 keeps the number the same." / "Add to take away. 8 + ☐ = 12. What number goes in the box?" The second one matches the Explore line "To take away, you can add."

### Unit 6: Equal Sign and Number Sentences

**E1-28 · Minor · "Is it really true?" hints at "false"**
- **Where:** Practice `trueFalseTrapProblem` sumRight hint (`EqualSignAndEquations.tsx:857`) and Test `EqualSignAndEquationsTest.tsx:180` (in the Module Test via `backwardsEquationTrueFalseQuestion`/`trivialTrueFalseQuestion` pool). The answer is "Yes, true" half the time.
- **Breaks:** checklist §3 Loaded questions (hints too).
- **Rewrite:** "Add it up. Are both sides the same?"

**E1-29 · Minor · Button label "Show the fourth number"**
- **Where:** `:479` "👀 Show the fourth number" (and the stepper "Fourth").
- **Breaks:** traps §1 / grade-1.md → *fourth* has three meanings (place in line, one fourth, fourth of a shape; 1.G.3 is in this grade). A K reader also can't read "fourth".
- **Rewrite:** "👀 Show the hidden number". The stepper can stay "Fourth": it sits in a row with First / Second / Third.

**E1-30 · Polish · Three ways to say "the total can be first"**
- **Where:** LOOK.eitherSide "Look here. The total can go first." (`:97`); Explore "The total can be on either side." (`:539`); hints "The total can come first." (`:857`, Test `:140`); CFU nudge "The box can come first." (`:279`).
- **Rewrite:** use "can come first" everywhere. Explore: "The total can come first. Tap Flip." LOOK: "Look here. The total can come first."

**E1-31 · Polish · Two patterns for the missing part**
- **Where:** "6 and what make 11?" (`:645, :702`) and CFU "What goes with 6 to make 8?" (`:203`).
- **Rewrite:** "What goes with 6 to make 11?" in both.

### Shell

**E1-32 · Polish · "Click again"**
- **Where:** `MG1_AdditionAndSubtractionWithin20Lab.tsx:464` "Click again to clear all stars". Students are on an iPad.
- **Rewrite:** "Tap again to clear all stars".

### Vocabulary list

**E1-33 · Minor · `vocabulary.md` is out of date for this week's changes**
- **Where:** `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`.
  - Unit 3 still lists "toggle :264" (now the button "🔄 Switch to Take From/Add To"), and is missing the frog story, ▶️ Play / ⏹️ Stop, and the "+ Add / − Take away" box tags (see E1-16).
  - Unit 5 is missing the "Why add … first? … make ☐" step and "🔀 Move the numbers around".
  - Unit 6 is missing "🙈 Hide a number in a box / 👀 Show the fourth number".
  - Unit 4 is missing "🟠 Move one to orange / 🟢 Move one to green" (same total, the Unit 2 phrase).
  - Line numbers have moved in every unit.
- **Rewrite:** the fixer updates the list with this round's fixes.

## 4. What's working well

- **Length:** 0 of 279 task strings and 0 of 52 after-answer strings are over the 10-word limit; the median longest sentence is 5 words. Every CFU item is one short question with a few-word nudge.
- **The emoji buttons are silent in speech** ("➕ Count one more" is spoken "Count one more"), and none of them carries meaning the words don't already say.
- **Word problems fit 1st grade:** compare stories point the right way, the wrong-way "fewer means add" stays in the optional Challenge, and the Module Test has exactly one start-unknown story (user decision). Generated plurals hold at 1 ("1 sticker", "1 extra", "1 is round", "Add it back"). Pronouns match the names.
- **Equal-sign voice:** "Is 6 the same as 2 plus 3?", "9 is the same as 9", "is not the same as". No "does not equal", no left/right side.
- **New CFU line** "8 + 2 = 10. Now add the 4. What is the total?" is clear and short.
- **No grade references, no fractions, no rule True/False, no star talk outside earned stars.**

## 5. Out of my lane (for the curriculum checker)

- Unit 3 teaches a change-missing Add To story by counting on ("Start at 6. Count on to 11."). Unit 4 teaches the same structure (6 + ☐ = 11, part missing) by taking away ("Start with the total. Take away the part."). Students see two strategies for one equation shape.
- Unit 5's "Why add … first?" step always has the answer 10. Even with E1-26 fixed, it may check recall of the word "10" more than the reason.
- Unit 3 `takeFromResult` hint "Count back {change}" can mean counting back 9 (change up to 9), which is longer than the lab's own "pick the shorter count" rule (`takeAwayHelp`) used in Units 4–6.

## 6. Guideline gaps (proposed; not edited)

1. **checklist.md, Giveaways row:** add "**A done step's explain line stays on screen.** If the next step asks for a number the last explain states ('8 + 2 = 10.' above '8 + 2 make ☐'), it is a giveaway. Write that explain without the number (from MG1 Unit 5, 2026-11-28; all grades)." *Scope: all grades (shared StepProblem).*
2. **checklist.md, new row "Picture tags vs. answer words":** "A box tag in a teaching picture must use the same word the questions ask for. If the choices say 'the change', the picture's box says 'Change', not only '+ Add' (from MG1 Unit 3, 2026-11-28; K–2)." *Proposed scope K–2, where students lean on the tag to learn the word; ask the user whether to widen it to all grades.*
3. **math-language-traps.md §2:** add the note "Check *adjectives in story pools* too: 'plain stickers' is heard 'plane stickers' (MG1 Unit 4, 2026-11-28; K–3)."
4. **math-language-traps.md §1, new row:** "box | a box to type in; a ten-frame cell | ☐ the unknown | K–2 | Call ten-frame cells *spots*; keep *box* for ☐ (MG1, 2026-11-28)." *Proposed scope K–2; ask the user.*

## 7. What I could not check

- Real iPad speech: I checked spoken text with `speakableText()`, not a device. I did not hear whether picture tags ("+ Add", "Start — missing!") are read by Read All. They looked hidden from the voice (`aria-hidden` captions), but this wasn't confirmed in a browser.
- No browser harness this round, so I did not see screen-load at the five sizes.
- Real students.
