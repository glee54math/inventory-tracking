# MG5 Measurement, Money & Data — Round 1 English review (2026-12-04)

- **Lab:** MG5 `MeasurementMoneyAndDataLab` (shell `MG5/MG5_MeasurementMoneyAndDataLab.tsx`, 6 units + Unit Tests + Module Test).
- **Round:** 1 (full review). Reviewer: English checker. Read-only on source.
- **Grade assessed:** 2nd (2.MD.1–2.MD.10). Text a student reads alone also checked against the **1st-grade** limits (behind students, English learners). Read-aloud is on (iPad, voice first).
- **Read:** `english-for-math/` README, grade-2, grade-1, traps, english-learners, checklist; `shared/tts/mathSpeech.ts`; `round-0-build.md`; `decisions-2026-12-04.md`; `vocabulary.md`; screenshot `u4-pair-820.png`.
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <lab folder> --all`: 490 strings, 32 flags, 0 task sentences over 12 words (1 shell home-page string, shared with all MG5 shells). Every flag was read; most are taught words (*cents*, *whole*, *in all*, *whose*). The real problems below were found by reading the code, not by the script.
- **Generated text:** checked by reading every generator's pools and ranges (smallest and largest values) instead of running them; each "can happen" below names the value that triggers it.
- **IDs:** `MME1-nn` (as the caller asked). Click paths assume the student portal: Math → MG5 → *Measurement, Money & Data* → unit tab.

## 1. Verdict

**Not ready: 0 Blocker, 11 Major.** Sentences are short and well within the grade-2 limit (median 5–6 words), and the Watch captions are clear. The biggest problems: (1) the voice will probably misread **a.m.**, which the whole time unit depends on; (2) generated grammar slips (**"about 1 inches"** in nearly every "About how long?" question, "1 tens", "leafs", "1 coins"); (3) about 14 wrong-answer messages, nudges and Look-here lines **say the answer**; (4) four Look-here lines **point at the wrong idea** for their step; (5) three question wordings a student who knows the math can misread ("find the start", "How many more 5s than 6s?", "Which number sentence finds it?" with no question asked yet).

## 2. Scorecard

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | OK (1 joined home string over; shared) | Strong | Strong | — | Strong | Strong |
| 1 Measure and Estimate | Strong (0%) | Weak ("1 inches") | Weak (*unit* before Unit 2; *meter* has no size) | OK | OK | Strong |
| 2 Two Units | Strong (0%) | OK | OK (*cm/ft/m* on bars) | Weak ("finds it?" before the question) | Strong | Strong |
| 3 Length Stories | Strong (0%) | Weak ("1 tens") | OK ("the start") | OK (start-unknown is grade 2) | OK (*whole/hole*) | OK |
| 4 Time | Strong (0%) | OK ("has not got to") | OK (short/long hand drift) | Strong | **Weak (a.m.)** | Strong |
| 5 Money | Strong (0%) | Weak ("1 coins") | OK (*price*) | OK | OK ("1 cents", "?") | OK (Q4: 5 sentences) |
| 6 Graphs | Strong (0%) | Weak ("leafs", "1 votes") | Weak ("5 in", "5s than 6s") | OK | OK | Strong |
| Module Test | Strong (draws from the unit Tests; inherits their findings) | — | — | — | — | Strong |

## 3. Findings

### Across the lab (Major)

**MME1-01 · Major · The voice reads "a.m." as "uh. em."**
- **Where:** every "a.m." / "p.m." in Unit 4: `diagrams/scenesTime.tsx:243–295` (Watch tab "a.m. or p.m.", day-strip labels, Check pictures), `units/TellingTime5Min.tsx:34` (Look here), `:167–190` (Check Q3 prompt, buttons, feedback), `:347–363` (Practice "a.m. or p.m.?"), `:456` (Key Idea), `units/TellingTime5MinTest.tsx:42` (Test, Module Test). Click path: Unit 4 → Watch tab "a.m. or p.m." → Play; Check Q3.
- **Text:** "Before noon is a.m." / buttons "a.m.", "p.m.".
- **Spoken now:** `mathSpeech.ts` has no a.m./p.m. rule. The tokenizer splits "a.m." into the word "a", ".", "m", "." → "Before noon is a. m." Lowercase "a" is the article ("uh") for most voices; the `isLetterA` fix only handles capital "A". The answer buttons are this word.
- **Breaks:** traps §8 ("a.m." → "A M"); grade-2 Math words (a.m., p.m. new in 2nd).
- **Fix:** in `shared/tts/mathSpeech.ts` (shared, all grades), speak `a.m.` as "A M" and `p.m.` as "P M" before tokenizing, e.g. a `(?<ampm>\b[ap]\.m\.)` token → `"A M"` / `"P M"`. Or use `data-tts-say="A M"` on each button and line. Not checked on a real iPad; please listen once after the fix.

**MME1-02 · Major · Generated plurals: "about 1 inches", "1 coins", "1 votes", "leafs"**
- **Where and when:**
  - `logic.ts:49–50` `sizeChoices`: every `small` is 1 or 2, so one wrong choice is always "about 1 inches / 1 feet / 1 centimeters / 1 meters" (e.g. "About how long is a shoe?" → "about 1 inches"). Used by Unit 1 Practice "Guess the length" (`MeasuringEstimatingLength.tsx:394–405`), Unit 1 Test `estimateQuestion` (`MeasuringEstimatingLengthTest.tsx:83–94`) and the Module Test. The bad grammar also marks that choice as wrong.
  - `MeasuringEstimatingLength.tsx:245, 251` Now you try: Length stepper goes to 1 → "The ribbon is 1 inches long."; the picture caption (`scenesLength.tsx:108, 119`) says "It is 1 inches long, not 4."
  - `ComparingUnitsLengthDifferences.tsx:493, 506, 513, 527` Practice "Look at the units": when it isn't the trap, `smallN` can be 1 → "Mia's stick is 1 inches." / "4 meters is longer than 1 centimeters."
  - `diagrams/scenesMoney.tsx:218` (`twoPursesFrames` caption, Practice "Who has more money?" help picture): the PURSES sets with one coin → "Mia has 1 coins."
  - `LinePlotsAndGraphs.tsx:289` Now you try: steppers go to 0 → "1 votes in all."
  - `LinePlotsAndGraphs.tsx:322` and `LinePlotsAndGraphsTest.tsx:11` pool word "leaf" + `${thing}s` → "We measured 7 leafs.", "How many leafs are 5 inches long?" (also `scenesData.tsx:42, 57, 64`, Test label `:27`).
- **Breaks:** checklist §3 "Generated plurals"; grade-2 Grammar (irregular plurals are taught in L.2.1b, so "leafs" teaches the wrong form).
- **Rewrite:** add a unit helper, e.g. `unitWord(n, "inches")` → "1 inch / 1 foot / 1 centimeter / 1 meter"; use it in `sizeChoices`, both Now you try lines, and the trap problem. `twoPursesFrames`: `` `${who} has ${n} ${n === 1 ? "coin" : "coins"}.` ``. Votes: `` `${t} ${t === 1 ? "vote" : "votes"} in all.` ``. Line plot things: keep a plural map (`{ leaf: "leaves" }`) or swap "leaf" for "stick".

**MME1-03 · Major · "1 tens" and "1 ones" in Unit 3**
- **Where:** `diagrams/scenesLine.tsx:109, 182, 307` (step "N is ☐ tens and ☐ ones" in Put together / Cut off / How much longer pictures) and `units/LengthWordProblemsNumberLine.tsx:538` (Practice "How much longer?" words-first hint `Jump back ${tens} tens, then ${ones} ones`).
- **When:** `joinDraw` / `cutDraw` give a jump of 12–19 → "12 is 1 tens and 2 ones." This shows in Practice Show me and in Check Q3's twin show-it (`cutFrames(45, 12)` from start to answer: "12 is 1 tens and 2 ones."). Ones of 1 → "1 ones".
- **Breaks:** checklist §3 "Never write ten(s)… grammar wins"; grade-1 Watch for ("4 tens and 3 ones").
- **Rewrite:** `` `${tens} ${tens === 1 ? "ten" : "tens"}` `` and `` `${ones} ${ones === 1 ? "one" : "ones"}` `` in all four places (the jump-step prompts at `:422` and `:437` already do this).

**MME1-04 · Major · Wrong-answer messages, nudges and a Look here that say the answer**
- **Breaks:** builder rules / checklist §3 "Giveaways" (a wrong-answer message must not state any box's answer). Each of these runs after the first or second wrong try, so the student can copy the answer.

| # | Where (click path) | Text now | Says | Rewrite |
|---|---|---|---|---|
| a | `LengthWordProblemsNumberLine.tsx:132` Unit 3 Check Q1, step 2, types 45 | "Jump tens, not ones: 53, 63." | 63 | "Jump tens, not ones. Jump 10 from 43." |
| b | `TellingTime5Min.tsx:82` Unit 4 Check Q1, types 5 | "The minute hand is on 5. Count by 5s: 5, 10, 15, 20, 25." | 25 | "The minute hand is on 5. Count by 5s to it." |
| c | `TellingTime5Min.tsx:97` Unit 4 Check Q1 step 2, types 5 | "The hour hand has not got to 5. The hour is still 4." | 4 | "The hour hand is not at 5 yet. Which number did it pass?" |
| d | `TellingTime5Min.tsx:144` Unit 4 Check Q2 step 2, types 8 | "Not 8 yet. The hour hand is near 8, but the hour is still 7." | 7 | "Not 8 yet. Which number did the hour hand pass?" |
| e | `TellingTime5Min.tsx:328` Unit 4 Practice "Read the clock", types the next hour | "Not ${next} yet. The hour is still ${h}." | h | "Not ${next} yet. Which number did the hour hand pass?" |
| f | `TellingTime5Min.tsx:202` Unit 4 Check Q4 nudge | "Move 5 minutes: 10:00. A new hour!" | 10 | "Move 5 minutes. Does the minute hand pass 12?" |
| g | `MoneyWordProblems.tsx:167` Unit 5 Check Q3, types 7 | "Count again: $5, $6, $7, $8." | 8 | "Count again. Start at $5. Add 1 for each $1 bill." |
| h | `MoneyWordProblems.tsx:128` Unit 5 Check Q2 step 2, types 11 | "A dime is 10¢. Count 10, 20." | 20 | "A dime is 10¢, not 1¢. Count by 10s." |
| i | `LinePlotsAndGraphs.tsx:148` Unit 6 Check Q2, types 1 | "Look at every card. Two cards say 4." | 2 | "Look at every card. Find each card that says 4." |
| j | `LinePlotsAndGraphs.tsx:231` Unit 6 Check Q4 step 2, picks Dogs | "Dogs has 3. Cats has 6." | Cats | "Count each row again. Which row is longer?" |
| k | `MoneyWordProblems.tsx:113` Unit 5 Check Q2, picks Ben | "Count the coins in each row. Ana has 5. Ben has 2." | Ana | "Count the coins in each row." |
| l | `LengthWordProblemsNumberLine.tsx:258` Unit 3 Check Q3 twin, picks Add | "Part is cut off. Less is left. Take away." | Take away | "Leo cuts off a part. Is there more or less now?" (also fixes the passive, MME1-28) |
| m | `MeasuringEstimatingLength.tsx:35` Unit 1 Check Q4 Look here (3 choices) | "Look here. Measure big things in feet." | feet | "Look here. A door is a big thing. Use a big unit." (or "…Inches are for small things.") |

**MME1-05 · Major · Practice jump hints give the answer (Unit 3)**
- **Where:** `LengthWordProblemsNumberLine.tsx:425` (tens step hint) and `:440` (ones step hint). Click path: Unit 3 → Practice "Put together" / "Cut off" / "How much longer?" → wrong answer → Hint.
- **When:** a jump with 1 ten (12–19) → tens hint "Jump 10: 53" = the answer. Ones of 1 or 2 → ones hint "Count on from 63: 64, …" or "64, 65, …" = the answer (`listFrom(mid, Math.min(2, ones))`).
- **Breaks:** "Self-learning hints" (point strongly, don't give it away immediately); checklist §3 Giveaways.
- **Rewrite:** tens: `tens > 1 ? "Jump 10, then 10 more: ${a ± 10}, …" : "Jump 10 from ${a}."`. Ones: list `Math.min(2, ones - 1)` numbers; when `ones === 1`: `` `Count ${sign > 0 ? "on" : "back"} 1 from ${mid}.` ``

**MME1-06 · Major · Look-here lines that point at a different idea than the step**
- **Breaks:** checklist §3 "Look-here lines don't repeat/contradict their step" (caller's brief); "Mode-dependent lines".

| Where (click path) | Step asks | Look here says now | Rewrite |
|---|---|---|---|
| `MoneyWordProblems.tsx:96` (LOOK.count, `:31`) Unit 5 Check Q1 step 2 | "How many coins are there?" | "Count on by what each coin is worth." (leads back to 53) | New look: "Look here. Count the coins: 1, 2, 3, …" (target the sort step) |
| `MoneyWordProblems.tsx:116` (LOOK.more, `:34`) Unit 5 Check Q2 step 1 | "Who has more coins?" | "Count what the coins are worth, not how many." (the opposite) | New look: "Look here. Count the coins in each row." (keep LOOK.more for steps 2–3) |
| `LengthWordProblemsNumberLine.tsx:294` (LOOK.cutTens, `:40`) Unit 3 Check Q4 step 1 | "What number is at the dot?" | "Jump back 10, then 10 more." | "Look here. Count the big marks by 10s." (needs a Watch spot that counts marks; the curriculum checker may want to add one) |
| `LinePlotsAndGraphs.tsx:234` (LOOK.read, `:37`) Unit 6 Check Q4 step 2 (a picture graph) | "Which has the most?" | "Read the end of each bar." (there are no bars) | "Look here. Count the pictures in each row." |

**MME1-07 · Major · "to find the start" (Unit 3) means two things**
- **Where:** `LengthWordProblemsNumberLine.tsx:214` (Check Q3: "Zoe used 18 inches of ribbon. 24 inches are left. Do you add or take away to find the start?") and `:580` (Practice "What was there first?": "Add or take away to find the start?").
- **Why:** in this unit "start" is the number-line start ("Start on the number line at ☐", "Start at 24."). Here it means "how much she had at first". The story asks "How much did she have at first?", then the prompt switches words.
- **Breaks:** english-learners "one word per idea"; traps §1 (one word, two meanings in one lab).
- **Rewrite:** Check: "Zoe used 18 inches of ribbon. 24 inches are left. How much did she have at first? Add or take away?" Practice prompt: "How much did she have at first? Add or take away?"

**MME1-08 · Major · "Which number sentence finds it?" before any question is asked (Unit 2 Practice)**
- **Where:** `ComparingUnitsLengthDifferences.tsx:435` (story) + `:441` (step 1). Click path: Unit 2 → Practice "How much longer?" (words-first half).
- **Text:** "The pencil is 9 inches long. The crayon is 5 inches long." → "Which number sentence finds it?" The question ("How many inches longer is the pencil?" or "…shorter is the crayon?") comes only in step 2, so "it" points at nothing, and the student can't tell longer from shorter.
- **Breaks:** grade-2 Word problems (question last, asking one thing); traps §6.6 (pronoun with no referent).
- **Rewrite:** story: "The pencil is 9 inches long. The crayon is 5 inches long. How much longer is the pencil?" (or "How much shorter is the crayon?" for the other half). Keep step 1 "Which number sentence finds it?" (as Unit 3 `:525` already does).

**MME1-09 · Major · "How many more 5s than 6s?" (line plots)**
- **Where:** `LinePlotsAndGraphs.tsx:118` (Check Q1 step 3) and `:418` (Practice "Read the line plot" step 2). Spoken "How many more fives than sixes?"
- **Why:** "5s" means "pencils that are 5 inches long", a shorthand nobody taught. Students who count by 5s hear "fives" as the skip count. The Test says it in full (`LinePlotsAndGraphsTest.tsx:49`), so Practice and the Test use different words for the same question.
- **Breaks:** checklist §3 Untaught words; english-learners "same sentence pattern every time".
- **Rewrite (all three):** "How many more X's are above 5 than above 6?" (10 words, uses the taught X's-above wording). The Test: "How many more X's are above ${big} than above ${small}?"

**MME1-10 · Major · "in", "cm", "ft", "m" abbreviations: spoken "in" sounds like the word "in"**
- **Where:** `LinePlotsAndGraphs.tsx:353–354` Practice "Make a line plot" hint "Find the cards that say 5 in." and Show me "2 cards say 5 in. 2 X's above 5." (spoken "…cards that say 5 in."). Picture labels: `diagrams/scenesData.tsx:30` cards "5 in"; `diagrams/scenesLength.tsx:291, 317–318` bars "Ana: 12 cm", "Leo: 4 ft", "2 m" (Unit 2 Watch tab "Look at the units", Check Q4, Practice).
- **Breaks:** checklist §3 Untaught words (vocabulary.md never teaches the short forms); traps §2/§8 (what the voice says).
- **Rewrite:** spoken lines use the full word: "Find the cards that say 5 inches." / "2 cards say 5 inches." Picture labels: write "5 inches" on the cards (they fit at 40 px? if not, "5 in." plus one Watch caption "in. is short for inches"), and "12 centimeters" / "4 feet" on the trap bars, or teach each short form once and add them to vocabulary.md.

**MME1-11 · Major · Ask user · "meters" has no size before Unit 1 asks about it**
- **Where:** `logic.ts:31–32` (door 2 meters, school bus 12 meters) → Unit 1 Practice "Guess the length" estimateMetric (`MeasuringEstimatingLength.tsx:394`), Unit 1 Test `estimateQuestion("metric")` (`MeasuringEstimatingLengthTest.tsx:83`), Module Test. Choices: "about 1 meters / about 2 meters / about 20 meters".
- **Why:** Unit 1 only names the word ("Big things: feet or meters", `scenesLength.tsx:170`); the only meter fact ("1 meter is 100 centimeters") comes in Unit 2. A student can't pick "about 2 meters" without knowing how big a meter is. (Overlaps the curriculum checker's lane: the benchmark is a teaching gap.)
- **Breaks:** checklist §3 Untaught words; grade-2 Math words (meter is new in 2nd; teach with a picture).
- **Options for Mr. Lee:** (A) add one Watch caption after the door: "A door is about 7 feet tall. That is about 2 meters." (B) keep meters out of Unit 1's "About how long?" questions (metric = centimeters only) until Unit 2.

### Unit 1: Measure and Estimate Length

**MME1-12 · Minor · "unit" used before Unit 2 teaches it**
- **Where:** `MeasuringEstimatingLength.tsx:434` Key Idea "Not at 0? Count the units from the start to the end."; `:345` Practice diagnose "That is where it starts. Count the units to the end."; `:385` Practice "Which unit fits best?"; Test `MeasuringEstimatingLengthTest.tsx:104` "Which unit fits best?" (also the Module Test). "Fits best" is also an idiom.
- **Breaks:** checklist §3 Untaught words; vocabulary.md lists *unit* in Unit 2.
- **Rewrite:** Key Idea: "Not at 0? Count the inches from the start to the end." Diagnose: "That is where it starts. Count the ${unit} to the end." Choice prompt: "You want to measure a tree. Inches or feet?" (or "…Centimeters or meters?").

**MME1-33 · Minor · "left end / right end" (Units 1–2) and "left" = what remains (Unit 3)**
- **Where:** `MeasuringEstimatingLength.tsx:118–119, 129, 329–330`; `ComparingUnitsLengthDifferences.tsx:144, 158, 469–470`; Unit 3 uses "left" as remaining (`:200, 507`, "37 inches are left").
- **Breaks:** traps §1 (*left*: side vs remaining; avoid both in one lab).
- **Rewrite:** "Look at the left end of the crayon." → "Find where the crayon starts."; "Look at the right end of the crayon." → "Find where the crayon ends."; "Look at its left end." → "Find where it starts."

### Unit 2: Two Units, and How Much Longer

**MME1-15 · Minor · "take the shorter from the longer" names the smaller first**
- **Where:** `ComparingUnitsLengthDifferences.tsx:211, 441`; `LengthWordProblemsNumberLine.tsx:537, 538` (diagnose "Do not add. Take the shorter from the longer."); `diagrams/scenesLine.tsx:290` (caption).
- **Breaks:** traps §3 ("take the smaller from the bigger" is word order ≠ operation order; MG2 rule says operation order).
- **Rewrite:** "Start with the longer one. Take away the shorter one." (caption: "Start with the longer. Take away the shorter.")

**MME1-27 · Minor · Two Test wordings**
- `ComparingUnitsLengthDifferencesTest.tsx:35–37`: "You measure a key in inches and in centimeters. Which number is bigger?" with choices "the centimeters / the inches / they are the same". The choices are not numbers. Rewrite: prompt "You measure a key in inches and in centimeters. Do you get more inches or more centimeters?" choices "more centimeters / more inches / the same".
- `LengthWordProblemsNumberLineTest.tsx:61`: "Which number sentence finds how much longer the rope is?" (embedded question). Rewrite: "${story} How much longer is the rope? Which number sentence finds it?"

**MME1-36 · Polish ·** `ComparingUnitsLengthDifferences.tsx:31` Look here "Start at the shorter end. Count on." → "Start at the end of the shorter one. Count on."

**MME1-37 · Polish · fragments** `ComparingUnitsLengthDifferences.tsx:388` wrap-up "Smaller units, more of them." → "Smaller units? You need more of them." (the Watch's own words).

### Unit 3: Length Stories and the Number Line

**MME1-16 · Minor · Keyword lines ("in all means add", "cut off means take away")**
- **Where:** `LengthWordProblemsNumberLine.tsx:182` "Cut off means jump back, not forward."; `:273` "Cut off means take away. Jump back."; `LinePlotsAndGraphs.tsx:214` "Do not take away. In all means put them together."; `:516` "In all means put them together. Add."
- **Breaks:** traps §9 (keyword → operation); grade-2 Watch for ("in all" … don't use as keywords).
- **Rewrite:** point at the situation: "Leo cuts off a part. The rope gets shorter. Jump back." / "Put the two bars end to end. Count them all." (The build report kept "in all" on purpose; Mr. Lee may keep it.)

**MME1-28 · Minor · Passive** `LengthWordProblemsNumberLine.tsx:258–259` "Part is cut off." → "Leo cuts off a part." (see MME1-04 l).

**MME1-29 · Minor · whole / hole** `LengthWordProblemsNumberLine.tsx:42, 225, 580`, `scenesLine.tsx:231`: "The part left and the part used make the whole." In a ribbon story the voice's "whole" can be heard as "hole". Rewrite: "The part left and the part used make the whole ribbon." (The "whole length / whole rope" lines are clear.)

**MME1-35 · Polish ·** captions say "Back 10: 52." / "Back 5 ones: …" (`scenesLine.tsx:66, 74`) while prompts say "Jump back 2 tens." Use one: "Jump back 10: 52." / "Jump back 5 ones: …".

### Unit 4: Telling Time to 5 Minutes

**MME1-13 · Minor · Short / long hand keeps coming back (decision 2: say it once)**
- **Where:** `TellingTime5Min.tsx:31` (Look here "Read the short hand. That is the hour."), `:81–82` "Count by 5s to the long hand", `:96` "Read the short hand.", `:143` "The short hand is near 8.", `:249` Now you try "Drag the short hand", `:307, 313, 322` Practice hints.
- **Breaks:** decision 2 ("The short hand is the hour hand" once, then hour hand / minute hand); english-learners (one word per idea).
- **Rewrite:** "long hand" → "minute hand", "short hand" → "hour hand" in all of them (keep Watch step 2, the Key Idea and the clock tags).

**MME1-14 · Minor · "has not got to" / "Has it got there?"**
- **Where:** `scenesTime.tsx:117` (Watch "Almost the next hour" step 5); `TellingTime5Min.tsx:97, 143, 322`.
- **Why:** British / informal; US grade-2 students say "is not at 4 yet".
- **Rewrite:** "The hour hand is near 4. It is not at 4 yet." / nudge "The hour hand is near 8. Is it there yet?"

**MME1-20 · Minor · ":00" read aloud**
- **Where:** `TellingTime5Min.tsx:33` Look here "The hour hand gets to the next number at :00."; `:150` Check Q2 "In 10 minutes, it is ☐:00." `:154` nudge "At :00 the hour hand…". `mathSpeech` matches clock times only with an hour, so ":00" is read "zero zero" / "double oh".
- **Rewrite:** Look here: "Look here. The minute hand gets to 12. The hour hand gets to the next number." Nudge: "When the minute hand gets to 12, a new hour starts." Prompt: keep "☐:00" on screen but add `data-tts-say="In 10 minutes, it is blank o'clock."`

**MME1-21 · Minor · Test wording differs from Practice** `TellingTime5MinTest.tsx:22` "How many minutes past the hour?" (Check and Practice: "Count by 5s. How many minutes?"). Rewrite: "How many minutes?"

**MME1-22 · Minor · Small Unit 4 wordings**
- `TellingTime5Min.tsx:224` "12 is the numbers. Count the minutes by 5s." → "There are 12 numbers. Count the minutes by 5s."
- `:224, 385` "A clock is not 100." → "An hour is not 100 minutes. Count by 5s."
- `:456` Key Idea "Near the next number is not there yet." → "Is the hour hand near the next number? The hour has not changed yet."
- `:175–176` "Bed time" → "Bedtime".
- `:379–380`, `scenesTime.tsx:339` "Half way" → "Halfway".

**MME1-23 · Minor · "takes a bath" can be morning** `logic.ts:101` (PM_THINGS, 6–8): "Ana takes a bath at 7:30. a.m. or p.m.?" (Practice, Test, Module Test). Many children bathe in the morning. Rewrite: swap for "eats lunch" (12 is tricky) or "goes to the park after school" (3–5) or "reads a bedtime story" (7–8).

**MME1-31 · Minor · A show line gives the next step** `TellingTime5Min.tsx:204` (Check Q4 step 1 show) "9:55, 10:00, 10:05. The hour is 10." stays on screen above "How many minutes past 10?" (answer 5). Rewrite: "9:55, then 10:00. A new hour. The hour is 10." (The picture's digital clock at `q4.at.last` also shows 10:05: out of my lane, below.)

**MME1-39 · Polish ·** Key Idea `:456` "Morning is a.m. After noon is p.m." vs. Watch "Before noon is a.m." Use one: "Before noon is a.m. After noon is p.m."

### Unit 5: Money

**MME1-17 · Minor · Money read aloud**
- "1¢" is spoken "1 cents": `MoneyWordProblems.tsx:214` "A nickel is 5¢, not 1¢."; `scenesMoney.tsx:193` Practice "Dollars and cents" with 1 penny → "1 penny is 1¢". Fix in `mathSpeech.ts` (shared): a number 1 followed by ¢ → "1 cent" (moneyWords already does this for "$0.01").
- Bare signs in a sentence: `:600` goal "Write money with ¢ or with $ and a dot." is spoken "Write money with cents or with and a dot" ("$" alone is silent). Rewrite: "Write money with a cent sign, or a dollar sign and a dot." (traps §8 "no bare signs").
- `:575` Practice "Cents to dollars" prompt "135¢ = ?" is spoken "135 cents equals what number" and the answer is a money amount. Rewrite as the Test: "Which one is the same as 135¢?"

**MME1-18 · Minor · Money wordings**
- `MoneyWordProblems.tsx:531` "How many cents more? ☐¢" → "How many more cents does ${winner} have? ☐¢" (the lab's pattern is "how many more").
- `MoneyWordProblemsTest.tsx:95` "$1.35 is how many cents? ☐¢" (echo question) → "How many cents is $1.35? ☐¢"
- `MoneyWordProblemsTest.tsx:38` "How many dollars are the bills? $☐" → "How many dollars do the bills make? $☐"
- `MoneyWordProblems.tsx:209` Check Q4: 5 sentences before acting ("A pencil box costs 70¢. Mia pays with $1. Start at 70. Add a nickel. Now you have ☐."), and "you have" is not true for the student. Rewrite: "A pencil box costs 70¢. Mia pays with $1. Start at 70. Add a nickel: ☐¢." Step 2 (`:220`): "Add a quarter: ☐¢."
- `:214` why 80: "A nickel is 5¢. That was a dime." → "A nickel is 5¢, not 10¢."

**MME1-19 · Minor · Coin and part words not color-matched in some prompts**
- **Where:** `MoneyWordProblems.tsx:105` Check Q2 "Ana has 5 pennies. Ben has 2 dimes." (plain string; the coins have brown / orange edges); `:209, :220` "Add a nickel." / "Add a quarter."; Practice compare story `:517` (`listWords`, plain); Unit 4 Check Q4 `TellingTime5Min.tsx:198` (no hour/minute colors, unlike Q1–Q2).
- **Breaks:** color match rule (Explore / CFU / Practice part words match picture colors; decision 4 coin word = edge color).
- **Rewrite:** wrap coin words in `<CoinWord kind=…>` as the Watch captions do.

**MME1-30 · Minor · "price" is never taught** `MoneyWordProblems.tsx:35` Look here "Start at the price."; `:472` diagnose "Start at the price. Count up to 100." The Watch says "A toy costs 65¢". Rewrite: "Start at what it costs." (or teach "price" in the Watch caption: "The price is 65¢.") and add to vocabulary.md.

**MME1-37 · Polish ·** `:95` praise "Yes! 7 coins, but 53¢." → "Yes! 7 coins make 53¢."; `scenesMoney.tsx:179–193` "Like 1 hundred." → "That is like 1 hundred." (same for tens, ones).

**MME1-38 · Polish ·** `scenesMoney.tsx:258` the ask caption always says "A toy costs …" even when the item is a pencil box (Check Q4, `changeFrames(70, …, "✏️")`) or an apple (Practice). It is hidden in the current step ranges, but a Show me that starts at `ask` would show it. Pass the item name in.

### Unit 6: Line Plots and Graphs

**MME1-24 · Minor · Category names in questions**
- Color set (`logic.ts:139–144`): "How many red?" / "How many more red than blue?" (`LinePlotsAndGraphs.tsx:479, 545, 558`; Test `:79, 89, 97`). Rewrite for colors: "How many votes for Red?" / "How many more votes for Red than Blue?"
- `:231–233` "Dogs has 3. Cats has 6." / "Cats has 6. That is the most." → "The cats row has 6." 
- `:224` "Which has the most?" with only two rows → "Which has more?"

**MME1-25 · Minor · Line plot wording**
- `LinePlotsAndGraphs.tsx:141` Check Q2 and Test `:29` "Make a line plot of the cards. How many X's go above 4?" The student doesn't make anything. Rewrite: "Each card gets 1 X above its number. How many X's go above 4?"
- `:595` Key Idea "A line plot gets 1 X above each length." → "A line plot gets 1 X for each thing you measure."

**MME1-26 · Minor · Picture vs word** `logic.ts:131` "Plums" uses 🫐 (blueberries). Rename "Berries" or use another fruit.

**MME1-34 · Minor ·** `:546, 567` challenge hint "Each line is 2 more." The axis has numbers, not "lines". Rewrite: "The numbers count by 2s. Read the number under the end of the bar."

### Vocabulary list

**MME1-32 · Minor · `vocabulary.md` gaps** (`_planning/Grade-2/MeasurementMoneyAndDataLab/vocabulary.md`)
- Add: the short forms *in, cm, ft, m* (or remove them, MME1-10); *price* (or remove it, MME1-30); *the most / more* (Unit 6); *past the hour* (Test, or drop it, MME1-21); *strip* (Unit 2 "blue strip"); *purse* (Now you try).
- Fix: *unit* is listed under Unit 2 but used in Unit 1 (MME1-12); *meter* is listed in Unit 1 with no size taught (MME1-11).

## 4. What's working well

- Every task sentence is 12 words or fewer (median 5–6); the script found none over.
- Watch captions are short, one idea each, and the work line matches the caption.
- Money is read correctly by the voice: "$7.45" → "7 dollars and 45 cents", "$1" → "1 dollar", "$824" → "824 dollars"; "$7 and 45¢" and "$7.45" sound alike on purpose (that is how adults say it).
- Count-by-5s captions have `speak: "fives"`; "10s" is spoken "tens" by `mathSpeech`.
- Hour/minute hand colors (blue/orange) match the clock and the words; part colors match bars in Units 2, 3, 6.
- Word problems follow grade-2 types; the start-unknown story is grade-2 appropriate and has the question last.
- No "×", no slash fractions, no grade references, no arrows, no "vs."

## 5. Out of my lane (for the curriculum checker)

- Unit 4 Check Q4: the picture at `q4.at.last` shows the digital "10:05" before step 2 asks "How many minutes past 10?".
- Unit 6 Practice "Make a line plot" step 2 hint "Count the cards." runs after the cards have flown away (`planVisual` from `focus` to `all`).
- Unit 2 Practice trap step 2 hints ("Think of 100.", "the length of a 12-inch ruler") say the answer; Unit 1 Practice "Which unit?" hint reveals big/small ("Big things use big units.").
- Unit 1 Practice "Guess the length": a cube is a new object (Watch only shows paper clips).
- Meter benchmark (MME1-11) is mainly a teaching gap.

## 6. Guideline gaps (proposed; not edited)

- `math-language-traps.md` §8: "**a.m. / p.m.:** the voice splits 'a.m.' into the article 'a' and 'm'. `mathSpeech.ts` must speak it 'A M' / 'P M' (from MG5 Measurement, 2026-12-04; all grades)." (The line "a.m." → "A M" is there, but nothing says the shared speech code doesn't do it yet.)
- `checklist.md` §3, new row: "**Unit and money plurals:** a generated '1 inches', '1 feet', '1 coins', '1¢' (spoken '1 cents') needs a singular case; check every size/coin pool's smallest value (from MG5 Measurement, 2026-12-04; grades 1–3)."
- `checklist.md` §3, new row: "**Look here vs. its step:** a Look-here line reused across steps must fit each step it is attached to (e.g. not 'count what they are worth' on 'How many coins?') (from MG5 Measurement, 2026-12-04; all grades)."
- `grade-2.md` Watch for: "**Abbreviations** *in, cm, ft, m*: teach once or write the word; 'in' is heard as the word *in* (from MG5 Measurement, 2026-12-04; grade 2)."

## 7. What I could not check

- Real iPad/iOS voices (a.m., "X's", "☐:00", "4:☐") — the a.m. finding is from the tokenizer, not a recording.
- I did not run the generators in a harness; the generated-text findings come from reading pool values and ranges (each names the value that triggers it).
- Students' reactions; the coin drag by touch.
