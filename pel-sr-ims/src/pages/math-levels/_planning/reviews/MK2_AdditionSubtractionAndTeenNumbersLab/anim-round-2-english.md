# MK2 Addition, Subtraction and Teen Numbers: Explore animations, English check, round 2 (re-review)

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (`MK2/AdditionSubtractionAndTeenNumbersLab`, shell `MK2_AdditionSubtractionAndTeenNumbersLab.tsx`)
- **Round:** anim round 2 (re-review of `anim-round-1-fixes.md`, against `anim-round-1-merged.md` and my `anim-round-1-english.md`)
- **Date:** 2026-12-01
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first). There is no younger grade file, so K limits apply to everything: spoken sentences of 8 words or fewer, one idea each, nothing the student must read. Captions are spoken; a growing count says only the newest number.
- **Scope:** Unit 1 and Unit 4 count-on wording everywhere it changed (carousels, CFU prompts / nudges / why / show-it / praise / Look here, Practice hints / Show me / wrap-ups, Key Idea, Test hints); the Unit 6 carousel (`TeenBuildPlayer`); the take-away captions ("Count the dots left.", "Left" tag, "3 − 3 = 0."); the "In all" tag; every Unit 2, 3, 5 (and Unit 6) line touched by the coloring.
- **How:** `english-check.cjs --grade K` on the shell, the MK2 folder, `shared/anim/PartsPlayers.tsx` and `Join.tsx` (431 strings, 25 flagged; 1 real, the rest are old Test lines reviewed in earlier rounds or false positives). A scratch simulation of every carousel caption at every carousel value (4 + 2; 9 − 2, plus 3 − 3 and 2 − 1; starts 5 / 9 / 1; teens 17 / 11 / 15) run through a copy of the kit's own `spokenCaption` rule and the `speak` overrides. A word-by-word diff check of every colored line in Units 2, 3, 5 and 6 (the words did not change). I read the code; nothing was heard on a device.

## 0. Status of last round's English findings

| ID | Sev | What | Status | Notes |
|---|---|---|---|---|
| E1-01 | Major | Take away never said "Count the dots left." | **Fixed** | Spoken now: "9 dots." → "Take away 2." → "Count the dots left. 1." → "2." … "7." → "9 − 2 = 7. 7 are left." |
| E1-02 | Major | Make 10 asked "How many empty boxes?" then counted to 10 | **Fixed** (by decision 2, count on) | Spoken (start 5): "5 dots. 5 and how many make 10?" → "Start at 5. Count on. 6." → "7." … "9." → "10! Every box is full." → "That is 5 more. 5 and 5 make 10." The question matches the count, the answer is said right after the count, and "10" is never said twice (start 9: "Start at 9. Count on. 10! Every box is full."). |
| E1-03 | Major | Unit 6 Look here "Start at 10. Count on." not said by the picture | **Fixed** | "Start at 10. Count on. 11." → "12." … "17." Same words as the Look here and Practice Show me. |
| E1-04 | Minor | Unit 1 Look here "Count both groups." vs a count-on picture | **Fixed** | Look here is now "Look here. Start at the first group. Count on." and the Check, Practice and Key Idea count on. Small wording gap left: the picture itself never says "Count on" (E2-18, Polish). |
| E1-05 | Polish | "One ten and 1 one" | Skip (as advised) | Unchanged; not re-reported. |
| E1-06 | Minor | "ones" first heard after the count | **Fixed** | "Let's make 17. Count the ones." is shown at the lead-in step and spoken before "1" (checked `useSteps`: it waits on the voice at step −1). |
| E1-07 | Minor | Box tag "Total" | **Fixed** | Unit 1 passes `totalTag="In all"`; MG2 keeps "Total". |
| E1-08 | Polish | Bare "5." at the start | **Fixed, but caused a new problem** | Now "5 dots. …", but start 1 (the third Unit 4 example) says **"1 dots."** See E2-13. |
| E1-09 | Polish | "17" said twice | **Fixed** | "17." (last count) → "One ten and 7 ones." → "10 + 7 = 17." |
| E1-10 | Polish | 0-left case said "left" twice | **Fixed** | "No dots are left." → "3 − 3 = 0." |
| E1-11 | Polish | Two tab rows with the same words | Skip (as advised) | Unchanged; not re-reported. |
| E1-12 | Minor | Vocabulary list described the old demos | **Fixed** | Rows 14–17, 68–70 and the animations table (115–118) are right. One older row is now out of date (E2-20). |

**Old findings:** Fixed 9 · Not fixed 0 · Fixed but caused a new problem 1 (E1-08) · Skipped 2.

## 1. Verdict

The count-on change reads well. Units 1 and 4 now tell one story in short K sentences: "Start at 3. Count on." in the Look here, nudge, hint, Practice Show me, Key Idea and Test hint, and every count ends by saying the answer. All three round-1 Majors are fixed. **No Blocker or Major findings.** The biggest thing to fix is small: the Unit 4 carousel says "1 dots." out loud on its third example, on every loop. Unit 6 also says "fill the frame," a word the lab says it never uses.

**New findings:** Blocker 0 · Major 0 · Minor 5 · Polish 4.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 (carousel, CFU, Practice, Key Idea, Test hints) | Strong (0% over) | Strong | Strong | Strong (unchanged) | OK (E2-18) | Strong |
| Unit 2 (colored only) | Strong (0%) | Strong | Strong | Strong | Strong | Strong (E2-17 is about the strategy, not load) |
| Unit 3 (colored only) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 4 (carousel, CFU, Practice, Key Idea, Test hints) | Strong (0%; Key Idea 7 words) | OK (E2-13, E2-15) | Strong | n/a | OK (E2-13) | Strong |
| Unit 5 (colored only) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 6 (carousel, colored CFU/Practice) | Strong (0%) | Strong | OK (E2-14 "frame") | n/a | Strong | OK (21 s before "Start at 10", out of my lane) |
| Shared players (`TakeOutPlayer`, `FillFramePlayer`, `JoinLoop`) | Strong (0%) | OK (E2-13) | Strong | n/a | Strong | n/a |
| Module Test | Strong | Strong | Strong | Strong | Strong | OK (E2-17: two add-to strategies) |
| Shell | Strong | Strong | Strong | n/a | Strong | Strong |

Script, changed lines only: the one real flag is the Unit 4 Key Idea ("echo-question", E2-15). Its other flags are old Test lines checked in earlier rounds (no change) or false positives (joined JSX lines, `scene.many` always plural).

## 3. Findings

### Unit 4 (Make 10) and the shared FillFramePlayer

**E2-13 · Minor · The voice says "1 dots." (new problem from the E1-08 fix)**
- **Where:** `shared/anim/PartsPlayers.tsx:136` (`fillSteps`, first step). Seen in MK2 → Unit 4 → Explore → carousel "Start at" → tab **1** (the third example). It plays on every pass of the carousel, autoplay included.
- **Text (shown and spoken):** "1 dots. 1 and how many make 10?"
- **Breaks:** grade-K.md → Grammar (singular/plural); checklist §2 "Real values" ("1 counters"-type slips). English learners copy what the voice says.
- **Rewrite:** `${start} ${start === 1 ? "dot" : "dots"}. ${start} and how many make 10?` → "1 dot. 1 and how many make 10?" (The same guard is worth adding to `takeSteps`' "`${total} dots.`" at `:61`, though no MK2 example starts at 1.)

**E2-15 · Minor · Key Idea "That is how many more make 10." is a hidden question**
- **Where:** `units/MakingTen.tsx:331` (`keyIdea`). Read on the Unit 4 home/Key Idea card.
- **Text:** "Start at the number. Count on to 10. That is how many more make 10."
- **Problem:** "That is how many more make 10" is a question tucked inside a statement (script flag "echo-question"). K children hear "how many" as a question, so this sounds like it wants an answer. "The number" is also abstract for K. Every other line in the unit uses a real number.
- **Breaks:** grade-K.md → Grammar (no embedded clauses; one idea per sentence); traps (echo questions).
- **Rewrite (the carousel's own example, not a Check number):** "Start at 5. Count on to 10: 6, 7, 8, 9, 10. That is 5 more. 5 and 5 make 10." If a general rule is preferred: "Start at the number. Count on to 10. Count the numbers you said." (The concrete version is better for K.)

**E2-16 · Minor · Practice "Do they make 10?" hint has no starting number**
- **Where:** `units/MakingTen.tsx:300–304` (bucket `verifyPair`, step 1 hint). Shows on the first miss of every "Do 6 and 5 make 10?" problem (about 1 in 4 Unit 4 Practice problems).
- **Text:** "Count on to 10. Is it 5 more?"
- **Problem:** every other Unit 4 hint says where to start ("Start at 6. Count on to 10."). Here the child is told to count on with no start, and the hint is their help line, so it should name it.
- **Breaks:** english-learners.md → the same sentence pattern every time.
- **Rewrite:** "Start at 6. Count on to 10. Is it 5 more?" (`Start at ${p}. Count on to 10. Is it ${shown} more?`; p in tone a, shown in tone b; 9 words in 3 short sentences.)

### Unit 6 (Teen Numbers)

**E2-14 · Minor · "10 ones fill the frame." uses a word the lab avoids**
- **Where:** `diagrams/MovingPictures.tsx:68` (step `TEN` of `TeenBuildPlayer`). Spoken in every teen example (17, 11, 15), right after the count to 10.
- **Text:** "10 ones fill the frame. That is one ten."
- **Problem:** the lab's vocabulary list says "*box* = ten-frame cell; *ten frame* is not said" (`vocabulary.md:52`). "Frame" is heard nowhere else in MK2. Unit 4 already taught "Every box is full." for the same moment.
- **Breaks:** vocabulary.md → words this lab avoids; english-learners.md → one word per idea.
- **Rewrite:** "10 ones fill every box. That is one ten." (8 words). Also update the vocabulary row 116 to match.

**E2-19 · Polish · CFU Q1 show-it counts "10, 11, 12 …" without the new words**
- **Where:** `units/TeenNumbers.tsx:69` (Check Q1/Q3 "One ten and 4 ones. What number is it?", the show-it after the 2nd miss).
- **Text:** "Watch and listen: 10, 11, 12, 13, 14."
- **Problem:** the nudge, Look here, carousel and Practice Show me all say "Start at 10. Count on: 11, 12 …". This show-it is the only line that counts on without saying so.
- **Rewrite:** "Watch and listen: start at 10. Count on: 11, 12, 13, 14."

### Unit 1 (Put Together and Take Away)

**E2-18 · Polish · The Unit 1 picture and show-its never say "Count on"**
- **Where:** carousel `units/PuttingTogetherAndTakingApart.tsx:203` (`dropSay` "Start at 4."); CFU Q1 show-it `:61` ("Watch and listen: start at 3. 4, 5."); CFU Q4 show-it `:127` ("Watch and listen: start at 3. 4.").
- **Spoken (carousel):** "4 dots and 2 dots. Put them together." → "Start at 4." → "5." → "6." → "4 + 2 = 6. 6 in all."
- **Problem:** the Look here that opens this picture says "Start at the first group. Count on." and the nudges and hints say "Start at 3. Count on." The pictures in Units 4 and 6 say "Count on." out loud; Unit 1's don't. This is small (it matches Mr. Lee's own example "Start at 4. 5, 6."), so it's Polish.
- **Rewrite:** `dropSay` "Start at 4. Count on." (the next caption "4 … 5" still speaks just "5."); show-its "Watch and listen: start at 3. Count on: 4, 5." and "… start at 3. Count on: 4." (CFU Q4's Look here, "Look here. Count the fingers up.", can stay: it doesn't contradict counting on.)

**E2-21 · Polish · Take-away tab line starts with a bare "9."**
- **Where:** `units/PuttingTogetherAndTakingApart.tsx:215` (the line under the carousel's Take away example; read by Read all / the speaker).
- **Text:** "9. Take away 2. 7 are left: 9 − 2 = 7."
- **Rewrite:** "9 dots. Take away 2. 7 are left. 9 − 2 = 7." (matches the picture's own "9 dots."). Optional.

### Across units (Module Test)

**E2-17 · Minor · Needs Mr. Lee's decision · Two different instructions for "more come" stories**
- **Where:** Unit 1 add-to hints now say "Start at 3. Count on." (Practice `:378`, Test `PuttingTogetherAndTakingApartTest.tsx:23, 37`). Unit 2's add-to ("Jen has 3 stickers. She gets 2 more.") still says count all: Practice hint `WordProblemsWithin10.tsx:368` "Count all the dots, both colors." and Show me `:369` "Count them all: 1, 2 …"; CFU Q1 nudge "… Count them all."; Unit 2 Test `WordProblemsWithin10Test.tsx:23` "Count all the dots." Unit 5's Look here "Look here. Count all the dots." (`FastFactsWithin5.tsx:38`) too.
- **Problem:** the same story type ("3 … 2 more come. How many now?") gets two instructions depending on the unit. A K child moving from Unit 1 to Unit 2 hears "Count on" and then "Count them all" for the same job. The Module Test draws from both units. Both ways give the right answer, so this is Minor, but it breaks "same sentence pattern every time." The fixer flagged it ("Noticed, not fixed"), and decision 2 named Units 1 and 4 only.
- **Breaks:** english-learners.md → the same sentence pattern every time.
- **Options:** (a) leave it (count all is still correct K, and Unit 2 is about the story, not the strategy); (b) Unit 2 add-to only: hint "Start at 3. Count on." and Show me "Start at 3. Count on: 4, 5." Keep "Count both colors." for put-together (both parts shown at once), where counting all is the natural K way.

### Docs

**E2-20 · Polish · Vocabulary row 52 describes Unit 4's old Explore line**
- **Where:** `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md:52`.
- **Text:** "Explore line 'How many empty boxes?' … *ten frame* is not said."
- **Problem:** Unit 4's Explore line is now "Start at 6. Count on to 10. How many more?" ("How many empty boxes?" is gone from the lab), and Unit 6 currently says "the frame" (E2-14).
- **Rewrite:** "Explore '10 fills every box.', carousel '10! Every box is full.'". Keep "*ten frame* is not said" once E2-14 is fixed.

## 4. What's working well

- **Count on, one story:** Units 1 and 4 now say the same thing in each place a child meets it: Look here, nudge, why, show-it, Practice hint, Show me, Key Idea, Test hint. Every count ends with the answer ("That is 4 more.", "4, 5." → "Yes! 3 + 2 = 5."). Wrong-answer lines never state the answer ("Stop at 10. How many numbers did you say?" for a 10; "6 is the start. Count on to 10." for the start).
- **Take away is clean:** "Count the dots left. 1." then only the numbers, then "9 − 2 = 7. 7 are left." The "Left" tag appears with the last caption, so the box name and the words agree. The 0 case ends on "3 − 3 = 0." with no repeat, and 2 − 1 says "1 is left." (singular checked).
- **Unit 6 carousel:** "Let's make 17. Count the ones." is spoken before the count, "Start at 10. Count on. 11." matches the hint word for word, and "One ten and 7 ones." → "10 + 7 = 17." follows K.NBT.1's own record. Every caption is 8 words or fewer.
- **"In all"** replaces "Total" in MK2 only; MG2 is untouched.
- **Coloring changed no words.** I compared every removed and added line in Units 2, 3, 5 and 6: same text, now wrapped. Fragments keep their spaces ("Watch: 2 are gone. The dots left are …"). Colored CFU feedback still re-reads on each new try (`KCheck` `feedbackKey`).
- **Test hints:** only the strategy wording changed ("Count on to 10.", "Start at 3. Count on."); prompts and answers are untouched, and Test hints stay short (little scaffolding, as the rules ask).

## 5. Out of my lane (for the curriculum checker)

- **A counted number gets the "added" color.** In Unit 1 Practice Show me, `J("Start at 1. Count on: 2, 3, 4.", 1, 3)` colors the "3" inside the counted list orange (`seqTones` matches the next value equal to b). It happens whenever the second part is bigger than the first (b > a), so often. The fix report says "counted lists stay plain." `countOnLine` in Unit 4 avoids this by building the line by hand. Same in Unit 1 fingers (`:476`) and the equation bucket (`:518`).
- Unit 6's first-frame count numbers ("1" … "10") are drawn in the ones' color (B) while the dots are in the ten's color (a).
- Unit 6's Look here still opens the 17 example from the start; "Start at 10" comes about 14–20 s in (fix report, noticed).
- E2-17 is also a strategy question (count on vs count all for add-to in Unit 2).

## 6. Guideline gaps (proposed; not edited)

- **builder `math-lab-builder.md` → Spoken step captions**, add: "A generated caption that names a count ('5 dots.') must agree in number at 1 ('1 dot.'); check every example value, including the smallest. (Source: MK2 anim round 2, E2-13; all labs.)"
- **`grade-K.md` → Grammar**, add: "A Key Idea is a statement with a real number, not a rule with 'the number' or a hidden 'how many' ('That is how many more make 10' → 'That is 5 more.'). (Source: MK2 anim round 2, E2-15; K, and MG1–MG4 when they reteach K ideas.)"
- The three round-1 proposals (speak override keeps the first caption's words; how-many counts from 1 unless count on is chosen; Look-here words said by the picture) are still waiting for Mr. Lee. Decision 2 changes the second one: suggest "…unless the lab teaches counting on, in which case the count ends by saying the answer ('That is 5 more.')".

## 7. What I could not check

- Real iPad speech: pace, "10!" intonation, and whether "Count on. 6." runs together.
- How the Practice Show me line ("Watch: start at 1. Count on: 2, 3 … 10. That is 9 more.") lines up in time with the picture filling, one box a second. I read the code; I didn't play it.
- Whether children read the "Left" / "In all" box tags at all (they aren't spoken).
