# MG7 Time, Measurement & Data: English check, round 2 (re-review)

- **Lab:** MG7 Time, Measurement & Data (`MG7/MG7_TimeMeasurementAndDataLab.tsx` + `MG7/TimeMeasurementAndDataLab/`), plus the shared mixed-number voice change in `shared/components/MathText.tsx`.
- **Round:** 2, re-review: did round 1's fixes work, and did any fix (English or curriculum) add new problems?
- **Date:** 2026-12-06
- **Grade assessed:** 3rd (`grade-3.md`), with `grade-2.md` for text a student reads alone. iPad, read-aloud on.
- **Inputs:** `round-1-merged.md`, `round-1-fixes.md`, my `round-1-english.md`, `decisions-2026-12-06.md`, `screenshots/round-1/`, the vocabulary list. Mr. Lee is away, so items that need a call are marked **Lead's call**.
- **Reviewer:** math-lab-english-checker, working independently of the curriculum checker.
- **How I checked:**
  - Ran `node scripts/english-check.cjs --grade 3`: 592 strings, 0 over the 15-word limit, 39 flags. I read all of them. Most are false alarms: "N" plurals, "whole" as a math word, "in all".
  - Read every unit file, Test file, scene file, `common.tsx`, `graphData.tsx`, `kit.tsx`, `SetClock.tsx`, the shell and the `MathText.tsx` diff.
  - Ran a scratch harness (`scratchpad/tmd-r2e/gen.tsx`):
    - every Practice type 600 times;
    - every Unit Test and the Module Test, 300 sittings each;
    - 3,000 Practice bar-graph pictures.
  - The harness rendered each line through `StackedFractions` / `MathText`, then worked out the spoken text by applying `data-tts-say`, `data-tts-skip` and `aria-hidden` and running `speakableText()`. It printed every sentence shape and flagged plurals, decimals, perfect tenses and voice slips.
- **Paths:** file:line paths are under `src/pages/math-levels/MG7/TimeMeasurementAndDataLab/` unless they start with `shared/`.
- **App click path:** All Levels → MG7 → Time, Measurement & Data → pick the unit tab → Explore (Watch + Check) / Practice (pick the problem type) / Test.

---

## 0. Status of last round's English fixes

**50 items (E1-01 to E1-30, P-1 to P-20):** 46 Fixed · 2 Not fixed · 2 Fixed, but caused a new problem.

| ID | Status | Notes |
|---|---|---|
| E1-01 split clock times | Fixed | `TimeSay` (`diagrams/kit.tsx:82`) is used in every Check praise, wrap-up and Watch time. The harness's spoken text reads "11 oh 8". |
| E1-02 "What number do you stop at?" | Fixed | "How many minutes is that?" (`units/TellingTimeToTheMinute.tsx:108, 363`). |
| E1-03 "has not got to" | Fixed | 0 left. A different perfect tense is new: see E2-36. |
| E1-04 silent emoji | Fixed | `IcoWord`, the key's `data-tts-say`, and the word beside every emoji. |
| E1-05 ⭐ as a graph picture | Fixed | Gone from both icon lists. |
| E1-06 mixed numbers "2 3 fourths" | Fixed | Shared change. Spoken now: "2 and 3 fourths", "2 and one half". Only numeric wholes reach the "and" path (no `w="?"` anywhere), so no lab gets "question mark and". |
| E1-07 "Heavy? grams" sign | Fixed | "How heavy? grams or kilograms." / "How much it holds? liters." |
| E1-08 "times" as counts | Fixed | 0 "N times" / "How many times" left. |
| E1-09 two "it"s | Fixed | Practice and Test words items. |
| E1-10 color names | Fixed | Snack votes. |
| E1-11 unit titles | Fixed | Plain titles. Mass, liquid volume and elapsed time are each taught once in a Watch caption. |
| E1-12 generated plurals | **Fixed, but caused a new problem** | The listed places are fixed. The reworked Unit 4 Test follow-up says "She gets 1 more liters of milk" (E2-33). The bar picture's caption says "1 squares" (E2-31). |
| E1-13 passive voice | Fixed | One new passive came in with the C1-02 rewrite: "A crayon is lined up with 0" (E2-38). |
| E1-14 echo questions | Fixed | |
| E1-15 "Minutes?" fragments | Fixed | |
| E1-16 one word per idea (elapsed) | Fixed | starts / ends / is done; "lasted" only in the agreed Test sentence. |
| E1-17 tense mix | Fixed | |
| E1-18 "He is not right" | Fixed | |
| E1-19 needle, "7 L" | Fixed | |
| E1-20 "weigh"; "how much it holds" for milk | **Not fixed (half)** | "weigh" is gone. "how much it holds" is still used for milk and juice in Unit 4, and the new "Which one tells how much it holds?" step adds more (E2-34). |
| E1-21 "shares … into" | Fixed | |
| E1-22 keyword rule | Fixed | |
| E1-23 icons / "Swim" / votes | Fixed | A small new oddity, the cookie icon for snack rows, is P-26. |
| E1-24 "Turn the hands" | Fixed | One leftover "turn" in a wrong-answer line (P-23). |
| E1-25 false hour-hand reason | Fixed | A different false hint in the same item is new: E2-39. |
| E1-26 title gave the trap away | Fixed | |
| E1-27 "10:60", "on" | Fixed | |
| E1-28 Check Q1 reason | Fixed | |
| E1-29 silent brackets | Fixed | |
| E1-30 vocabulary list | **Fixed, but caused a new problem** | Mostly up to date, but the "Which unit?" row still says Check "Q4 pick → liters" (it is now kilograms). The list also misses words the fixes added (E2-42 note). |
| P-1 … P-17 | Fixed | |
| P-18 "…inches long than … inches long?" | **Not fixed (Practice)** | Check Q4 and the Test are right. The Practice step lost its "than" part (E2-37). |
| P-19, P-20 | Fixed | |

---

## 1. Verdict

**Not ready: 0 Blockers, 2 Majors.** Round 1's fixes mostly worked: the voice now reads times, emoji and mixed numbers correctly, and the sentences are short (0% over the limit). The two Majors are both new:
- A Practice bar-graph picture prints a decimal and a plural slip: "3.5 squares, but each is 10", "1 squares".
- The new Unit 3 Check Q4 asks "Which unit does the scale show?" over a dial that prints "kilograms".

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Telling Time | Strong (0%) | OK (perfect tense hint, E2-36) | Strong | Strong | Strong | Strong |
| Unit 2 How Much Time Passed | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 How Heavy? | Strong (0%) | Strong | OK ("wading", E2-41) | n/a | Strong | OK (Check Q4 answer printed, E2-32) |
| Unit 4 Stories | Strong (0%) | OK (E2-35) | OK ("how much it holds" for milk, E2-34) | OK (sizes, E2-40) | Strong | OK (Key Idea, P-29) |
| Unit 5 Graphs | Strong (0%) | OK | Weak (decimal "3.5 squares", E2-31) | Strong (two-step and fewer added) | Strong | Strong |
| Unit 6 Line Plots | Strong (0%) | OK (E2-37, E2-38) | Strong | Strong | Strong ("and" now spoken) | Strong |
| Module Test | Strong (0%) | OK (inherits E2-33) | Strong | Strong | Strong | Strong |

---

## 3. All findings (new this round)

Format: ID · severity · where · exact text · breaks · rewrite. New IDs start after E1-30.

### Unit 5: Picture Graphs and Bar Graphs

**E2-31 · Major · A Practice picture prints a decimal ("3.5 squares") and "1 squares"**
- **Where:** `diagrams/graphScenes.tsx:150-153`, the `value` caption when `squares: true`: `{rows[who].n / scale} squares, but each is {scale}.`
  - It is used by Practice "Read a bar graph" (`units/ScaledGraphs.tsx:450`): Show me, Look here, and the finished picture.
  - It is also used by Check Q2 (25 ÷ 5 = 5, so the Check itself is fine).
- **Text (harness):**
  - "3.5 squares, but each is 10. Hockey: 35."
  - "4.5 squares, but each is 2. Fish: 9."
  - "1 squares, but each is 5. Golf: 5."
  - Spoken "3 point 5 squares".
- **How often:**
  - A halfway bar is about 1 in 6 "Read a bar graph" draws (scales 2 and 10, 25% halfway). The halfway No claims added in round 1 (C1-02) put more of them on screen.
  - "1 squares" is about 1 in 9 draws.
- **Breaks:**
  - grade-3.md Math words, "Not yet: decimal".
  - checklist "Generated plurals".
  - The Lena follow-up asks "How many **whole** squares", so the caption should use the same words.
- **Rewrite:** build the words from whole squares plus a half:
  - halfway: "3 whole squares and half a square. Each square is 10. Hockey: 35."
  - otherwise: `${k} ${plural(k, "square", "squares")}, but each is ${scale}. Golf: 5.` ("1 square, but each is 5.")

### Unit 3: How Heavy? How Much Does It Hold?

**E2-32 · Major · The Check asks the student to read a word the picture prints (new Check Q4)**
- **Where:**
  - Check Q4 `units/MeasuringVolumeAndMass.tsx:223`: "This bottle holds 1 liter of water. We put it on a scale. Which unit does the scale show?"
  - The picture is `dialFrames(KG20, 1, …)` (`:60`). `DialNode` always prints its unit under the needle (`diagrams/measureScenes.tsx:118-120`: the word "kilograms").
- **How often:** every student, once per Check (the Check is required on the first visit).
- **Breaks:**
  - checklist Giveaways ("A prompt that names the thing it asks about").
  - "Which unit does the scale show?" literally means "read the word on the scale". A student can answer by reading, without facing the liters-vs-kilograms trap that C1-08 added this item for.
  - This overlaps the curriculum lane. The curriculum checker may report it as well.
- **Rewrite:**
  - Words: "This bottle holds 1 liter of water. We put it on a scale. Which unit tells how heavy it is?"
  - Picture: the ask picture must not print the answer. Either hide the unit word on this dial (a small `hideUnit` option on `dialFrames` / `DialNode`), or show only the bottle until the pick is answered. The follow-up "About how many kilograms is the bottle?" can then show the full dial.
  - **Lead's call** on which picture change.

**E2-41 · Minor · "wading" is never taught**
- **Where:** "Which unit?" estimate draws, `units/MeasuringVolumeAndMass.tsx:407`: "How much does a small wading pool hold?", "About how much does a small wading pool hold?", "A small wading pool: about 300 liters."
- **How often:** about 1 in 27 "Which unit?" draws (1 of 3 big things × 1 in 9 kinds).
- **Breaks:** checklist §3 Untaught words; traps §7 (setting). The answer choices depend on knowing what the thing is.
- **Rewrite:** "a small pool for little kids" (story, prompt and wrap-up), or simply "a small pool".

### Unit 4: Stories About Mass and Liquid Volume

**E2-33 · Minor · "She gets 1 more liters of milk."**
- **Where:** Test `units/WordProblemsWithMassAndVolumeTest.tsx:97-105` (`sameUnitsQuestion`, No slot: `more = rnd(1, 5)`, unit text fixed "liters of milk"). The Unit 4 Test runs it twice and the Module Test once.
- **How often:** 1 in 5 No sittings (Practice already uses `plural()` and is right).
- **Breaks:** checklist "Generated plurals"; E1-12.
- **Rewrite:** `She gets ${more} more ${plural(more, "liter", "liters")} of milk. How many liters of milk now?` For Yes: "grams of rice" (more is always 100+).

**E2-34 · Minor · "how much it holds" said about milk and juice (E1-20, not fixed); the new pick has an "it" with nothing to point to**
- **Where:**
  - Practice "Same units?" No draws, new in round 1 (C1-18): `units/WordProblemsWithMassAndVolume.tsx:698` prompt "Which one tells how much it holds?", with hint and Show me "Liters tell how much it holds." (`:698, :702`). The choices are "300 grams of flour" / "2 liters of milk": nothing in the story holds anything.
  - Check Q4 follow-up why `:226`: "Liters tell how much it holds, not how heavy."
  - Watch / Practice picture caption `diagrams/storyScenes.tsx:193`: "…Liters tell how much it holds."
- **How often:** half of the "Same units?" No draws ask this pick. The caption shows on every "Same units?" No picture and in the Watch tab.
- **Breaks:**
  - english-learners.md (one phrase for one idea; "it" must point back to a noun).
  - E1-20's agreed wording: "Liters tell how much water, milk or juice."
- **Rewrite:** use the word Unit 4 teaches in its Watch ("How much water there is: its liquid volume.").
  - Prompt: "Which one tells the liquid volume?"
  - Hint and Show me: "Liters tell liquid volume: how much milk, water or juice."
  - Check Q4 why: "Liters tell how much milk. Grams tell how heavy."
  - Caption: "Liters tell how much milk, water or juice."
  - Keep "how much it holds" for containers (buckets, tanks) in Unit 3.

**E2-35 · Minor · New compare questions leave out what is compared**
- **Where:**
  - `units/WordProblemsWithMassAndVolume.tsx:569`: "The dog is 32 kilograms. The cat is 5 kilograms. How many more kilograms is the dog?"
  - `:571`: "The water tank holds 68 liters. The big jug holds 6 liters. What is the difference?"
  - Test kind item `units/WordProblemsWithMassAndVolumeTest.tsx:87` (the same "How many more kilograms is the dog?").
- **How often:** about half of Compare Practice draws, and 1 in 8 Test kind items.
- **Breaks:**
  - grade-3.md Word problems ("The question … asks for one thing"); traps §4 (comparison sentences).
  - "How many more kilograms is the dog?" can be heard as "how many kilograms is the dog", whose answer is 32, a number in the story.
  - "What is the difference?" has no noun (difference in what? between which?).
- **Rewrite:**
  - "How many more kilograms is the dog than the cat?"
  - "What is the difference in liters between the water tank and the big jug?" (12 words), or "How much less does the big jug hold than the water tank?"
  - The Test kind item: "How many more kilograms is the dog than the cat?"

**E2-40 · Minor · Story sizes a child knows are wrong (setting)**
- **Where:**
  - Put together form 1 `units/WordProblemsWithMassAndVolume.tsx:321` "Ben fills a jug with 12–58 liters of water".
  - Form 3 `:329` and Test `units/WordProblemsWithMassAndVolumeTest.tsx:21`: "Sam buys 12–58 kilograms of apples".
  - Take away `:385, :397` and Test `:41`: "A pool has 41–95 liters"; "A big jug has 41–95 liters of juice".
  - Check Q1 `:87`: "A pool has 52 liters".
  - Test kind item `:85` "A jug has 40–90 liters of juice".
  - Watch Compare tab `:39`: `compareFrames(43, 26, …, ["Dog", "Cat"])` is a **26-kilogram cat**. Practice already keeps cats at 3–8 kg, but the Watch is where the idea is taught.
- **How often:** about half of Put together and Take away draws, and the Compare Watch tab every visit.
- **Breaks:** traps §7 (setting). A child who knows a jug or a cat gets a picture that fights the numbers. Unit 3 teaches "a bucket holds 10 liters" just before this. This overlaps the curriculum lane (C1-19 benchmarks); the fixer noted the jug in "Noticed, not fixed".
- **Rewrite** (words only, ranges kept):
  - "jug" → "big tank" / "water tank".
  - "pool" → "a big tub".
  - "Sam buys … kilograms of apples" → "A farm stand has … kilograms of apples".
  - Watch Compare tab: Dog 43, Cat 6, so the jump is 37.
  - **Lead's call** if the ranges change instead.

**E2-42 · Minor · A fixed hint that is wrong for the gram draws**
- **Where:** Put together hint `units/WordProblemsWithMassAndVolume.tsx:352`: "250 + 100. Add the tens, then the ones." Form 3 gram draws are hundreds (`:307-309`).
- **How often:** about 1 in 8 Put together draws.
- **Breaks:** checklist "Fixed reasons inside generators must be true for every draw".
- **Rewrite:** `grams ? "Add the hundreds, then the tens." : "Add the tens, then the ones."`
- **Vocabulary-list note (E1-30, same fix pass):** in `vocabulary.md`, change Unit 3 "Which unit?" from "Q4 pick → liters" to "Q4 bottle → kilograms". Add these words:
  - *difference* (Unit 4 Key Idea, Compare Show me, Unit 5 Key Idea; known from grade 2, but say where it is seen);
  - *heavier / lighter* (Compare);
  - *fewer* (Unit 5);
  - *container* (Unit 3 Key Idea);
  - *about* (the estimate picks).

### Unit 1: Telling Time to the Minute

**E2-36 · Minor · A perfect-tense hint**
- **Where:** Near the hour, Yes/No hint `units/TellingTimeToTheMinute.tsx:434`: "Has the minute hand gone past the 12 yet?"
- **How often:** every "Near the hour" draw where the hint is opened.
- **Breaks:** grade-3.md Grammar ("Not yet: perfect tenses"). It is the same family as E1-03.
- **Rewrite:** "Is the minute hand past the 12?"

**E2-39 · Minor · A Set the hands hint that is false for 12 o'clock**
- **Where:** `units/TellingTimeToTheMinute.tsx:513`: "Tap + 1 hour to get to 12. Then tap + 5 …". The clock starts at 12:00 (`diagrams/SetClock.tsx:244, 257`), so for h = 12 there is nothing to tap.
- **How often:** 1 in 12 Set the hands draws.
- **Breaks:** checklist "Fixed reasons inside generators must be true for every draw".
- **Rewrite:** `h === 12 ? "The hour hand is on 12 already. Tap + 5 to count by 5s to ${5k}. Then tap + 1." : "Tap + 1 hour to get to ${h}. …"`

### Unit 6: Measure to a Fourth Inch, Then Make a Line Plot

**E2-37 · Minor · "How many more crayons are 2 3/4 inches long?" (no "than …")**
- **Where:** Practice "How many more? How many in all?" step 3, `units/LinePlotsWithFractionalData.tsx:475`.
- **How often:** every draw of that type.
- **Breaks:** traps §4 comparison. Without "than …", it reads as "how many crayons in addition are 2 3/4 inches long". P-18's agreed form was "…inches long than … inches long?".
- **Rewrite:** `How many more crayons are <Len q={a} /> inches long than <Len q={b} /> inches long?` This is the same as Check Q4 and the Test (15 words).

**E2-38 · Minor · Title no longer matches its question; a new passive story**
- **Where:**
  - `units/LinePlotsWithFractionalData.tsx:513` title and `:600` type label "The same mark?". The rewritten item (C1-02) now asks "Is the crayon 3 and 1/2 inches long?", then "How long is the crayon?".
  - `:515` story "A crayon is lined up with 0 on a ruler."
- **Breaks:** checklist ("a Practice title asks what its story asks"); grade-3.md Grammar (passive voice, E1-13).
- **Rewrite:** title and label "On the middle mark?"; story "A crayon starts at 0 on a ruler." (the E1-09 wording).

### Polish (new)

- **P-21** Look-here labels with "?," in them. `units/ElapsedTimeAndIntervals.tsx:22-23` "Watch: When does it end?, jump to the hour"; `units/ScaledGraphs.tsx:29` "Watch: How many more?, a bar that stops halfway". → "Watch: When does it end? Jump to the hour." / "Watch: How many more? A bar that stops halfway."
- **P-22** `units/ScaledGraphs.tsx:478` and Test `:103` "How many whole squares long is the Dogs bar?" → "How many whole squares does the Dogs bar have?". Diagnose `:486` "35 is the votes." → "35 is the number of votes." (as P-13).
- **P-23** `diagrams/SetClock.tsx:145` "Count by 5s to turn the minute hand. Then count on by 1s." (the student taps buttons). → "Tap + 5 to count by 5s. Then tap + 1."
- **P-24** `units/MeasuringVolumeAndMass.tsx:555` No explain "Right! It is not up to 10." on a scale. → kilograms: "Right! The needle is not at 10 yet."; liters: "Right! The water is not up to 10."
- **P-25** Unit 3 Test `units/MeasuringVolumeAndMassTest.tsx:56` "A bottle holds 1 liter of water. Which unit does a scale show for it?" → "A bottle holds 1 liter of water. We put it on a scale. Which unit tells how heavy it is?" Also the Look here line `units/MeasuringVolumeAndMass.tsx:26` "A bottle holds 1 liter" → "This bottle holds 1 liter". The picture 🧴 is a lotion bottle; a plain bottle (🍶 or a drawn bottle) would match "water".
- **P-26** Snack graphs draw cookies 🍪 for Popcorn / Grapes / Crackers / Yogurt ("Popcorn: 15 is 3 cookies"). This follows the merge's one-icon-per-topic call, but a cookie reads like a "Cookies" row. Optional: 🍿 popcorn box (as merged), or add "Cookies" as a row name.
- **P-27** Unit 2 work lines put "−" / "+" between a time and minutes: `diagrams/timeScenes.tsx:257` "4:15 − 15 = 4:00", `:265` "+ 20 to 4:00". Same pattern as P-7. → "4:15, back 15 minutes: 4:00" / "20 minutes to 4:00".
- **P-28** Hints written "54 − 26 = ?" (Unit 2 jumps, Unit 4 take away step) are spoken "…equals what number". House style elsewhere is ☐ ("the blank"). → "54 − 26 = ☐."
- **P-29** Unit 4 Key Idea `units/WordProblemsWithMassAndVolume.tsx:750`: 4 questions then one 13-word list of 4 actions. A reader must match them up. → one line per kind: "Gets bigger: add. Some goes away: take away. Each one the same: count by the amount in each. Two things: find the difference."

---

## 4. What's working well

- **The voice:**
  - Every colored time is one spoken time.
  - Every graph picture has a spoken name.
  - Mixed numbers say "and" (Unit 6 Practice, Check, Test and Module).
  - No ⭐ anywhere outside earned stars.
- **Length:** 0 of 592 strings over the limit; the median longest sentence is 4–7 words.
- **Elapsed-time stories are now one pattern** ("starts to … at 3:40. … for 35 minutes. When is … done?"), with one tense per story.
- **The new problem types are grade-3 types with the question last:**
  - Compare (how much heavier / lighter);
  - "how many fewer";
  - two-step graphs ("together than").
- **Ben and Lena follow-ups:** the questions read naturally and never repeat the claim.

## 5. Out of my lane (for the curriculum checker)

- E2-32 is also a learning problem: Check Q4's trap is gone while the dial prints "kilograms".
- In the round-1 headless screenshots, 🪣 (bucket, Emoji 13) draws as an empty box (`u3-which-unit-*.png`). 🫙 (jar, Emoji 14, iOS 15.4+) is used for jugs. Check on the oldest supported iPad, or use drawn pictures.
- The Unit 3 Test's two bucket slots can show the same reading in one sitting (the fixer's note, still open).

## 6. Guideline gaps (proposed, not edited)

- **G-7** `checklist.md` §3 "Generated plurals", add (source: MG7 Time, Measurement & Data round 2, Unit 5 picture caption, 2026-12-06; proposed scope: all grades): "A count made by dividing (`value / scale`) can be a decimal or 1. Check picture captions at a halfway value and at 1: say 'half a square', never '3.5 squares'." Mr. Lee: all grades, or only grades before decimals (K–3)?
- **G-8** `checklist.md` §3 Giveaways, add (source: MG7 TMD round 2, Unit 3 Check Q4, 2026-12-06; proposed scope: all grades): "A 'Which unit?' question over a measuring tool must not show the unit printed on the tool. Ask 'Which unit tells how heavy it is?', not 'Which unit does the scale show?'"

## 7. What I could not check

- **Real iOS speech:** I computed spoken text from `data-tts-say` and `speakableText()`, but did not hear Safari.
- **Stage text:** whether stage text placed with `sc.txt` (the dial's "kilograms", the hand tags) is read by "Read all".
- **Rendered pictures:** I did not re-shoot screenshots. Picture findings come from code and the round-1 screenshots.
- **Real students:** none.

---

**Counts (new findings):** Blocker 0 · Major 2 (E2-31, E2-32) · Minor 10 (E2-33 to E2-42) · Polish 9 (P-21 to P-29).
**Round 1 status:** 46 Fixed · 2 Not fixed (E1-20, P-18 in Practice) · 2 Fixed, but caused a new problem (E1-12, E1-30).
**Lead's calls:** 2 (E2-32 picture change; E2-40 words vs ranges).
