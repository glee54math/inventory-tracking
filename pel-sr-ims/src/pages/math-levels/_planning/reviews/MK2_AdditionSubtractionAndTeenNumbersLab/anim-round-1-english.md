# MK2 Addition, Subtraction and Teen Numbers: Explore animations, English check, round 1

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (`MK2/AdditionSubtractionAndTeenNumbersLab`, shell `MK2_AdditionSubtractionAndTeenNumbersLab.tsx`)
- **Round:** 1 (first English review of the Step 3 Explore animations; build report `anim-round-0-build.md`)
- **Date:** 2026-12-01
- **Grade assessed:** Kindergarten (K–1 band: non-readers, iPad, audio-first). There is no younger grade file, so K limits apply to everything: spoken sentences of 8 words or fewer, one idea, nothing the student must read.
- **Scope:** the new carousel text in Units 1, 4 and 6 (tab names, spoken step captions, tab lines, number sentences, "Now you try."), the Look-here lines that now point into the carousels, every CFU and Practice line touched by the color-matching change, and the new shared captions in `shared/anim/PartsPlayers.tsx` (`TakeOutPlayer`, `FillFramePlayer`) and `shared/anim/Join.tsx` (`JoinLoop` as used here).
- **How:** script pass (`english-check.cjs --grade K`), a scratch simulation of every caption at the carousel values (9 − 2, 4 + 2, starts 5 / 9 / 1, teens 17 / 11 / 15, plus the edge case 3 − 3) run through the kit's own `spokenCaption` rule and the `speak` overrides, and a line-by-line read of the diffs. Nothing was heard on a real device.

## 1. Verdict

The new words are short, plain and in K grammar. Every caption is 8 words or fewer, and "+", "−", "=" and "10!" are read correctly. **3 Major problems need fixing**, all about what the voice says during a count. Take away never says "Count the dots left" out loud. Make 10 asks "How many empty boxes?" and then counts 6, 7, 8, 9, 10, so the last number the child hears is 10, not 5. Teen Numbers is where "Start at 10. Count on." sends the child, but the picture never says those words. CFU and Practice wording didn't change (only colors were added).

**Counts:** Blocker 0 · Major 3 · Minor 4 · Polish 4.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 carousel (Put together / Take away) | Strong (0% over) | Strong | OK ("Total" box tag) | n/a | **Weak** (E1-01) | OK (two identical tab rows, E1-11) |
| Unit 4 carousel (Start at 5 / 9 / 1) | Strong (0%) | Strong | Strong | n/a | **Weak** (E1-02) | Strong |
| Unit 6 carousel (Make 17 / 11 / 15) | Strong (0%) | Strong | OK ("ones" first heard mid-picture, E1-06) | n/a | OK (E1-03, E1-09) | OK (two models, out of my lane) |
| Units 1, 4, 6 CFU + Practice (color only) | Strong (0%) | Strong | Strong | Strong (unchanged) | Strong | Strong |
| Shared players (`TakeOutPlayer`, `FillFramePlayer`, `JoinLoop`) | Strong (0%) | Strong | Strong | n/a | Weak (E1-01, E1-02, E1-10) | n/a |
| Shell (`watchFirst`) | Strong | Strong | Strong | n/a | Strong | Strong |

Script: 136 strings, 3 flagged, all false positives. Two are separate JSX lines joined together (`TeenNumbers.tsx:177`, `:346`). One is "How many N are left?" (`PuttingTogetherAndTakingApart.tsx:400`), where N comes from `scene.many`, which is always a plural noun.

## 3. Findings

### Shared players and Unit 1 (Put Together and Take Away)

**E1-01 · Major · The voice never says "Count the dots left."**
- **Where:** `shared/anim/PartsPlayers.tsx:67` (`TakeOutPlayer`, `speak: \`${k}.\`` on every count step). Seen in MK2 → Unit 1 → Explore → carousel "Watch" → tab "Take away". It is also where Check Q2's Look here ("Look here. Count the dots left.", `PuttingTogetherAndTakingApart.tsx:37`) lands. Plays on every pass of the carousel.
- **Text:** shown "Count the dots left: 1" … "Count the dots left: 1, 2, 3, 4, 5, 6, 7". **Spoken:** "9 dots." → "Take away 2." → "1." → "2." → … → "7."
- **Problem:** the `speak` override replaces the whole caption with the number, including the first one, so the instruction is never heard. A non-reader hears "Take away 2. 1. 2." right after 2 dots fly out, and that sounds like counting the 2 that were taken. MG1's rule is "Count them: 1" → spoken "Count them. 1.", and later steps say only the new number.
- **Breaks:** builder "Spoken step captions" → "Say only what is new" (the full list stays on screen, but the first caption still says its words). grade-K.md → What they can read ("Every word a student needs must be spoken").
- **Rewrite:** remove the `speak` prop on the count steps. The kit's `spokenCaption` already gives "Count the dots left. 1." and then "2.", "3." (checked in the simulation). If an override is kept, use it only for k ≥ 2.

**E1-04 · Minor · Look here "Count both groups." lands on a picture that counts on**
- **Where:** `PuttingTogetherAndTakingApart.tsx:36` (`LOOK.join`, Check Q1 "Put 3 and 2 together. How many in all?"), target `u1-join` = the carousel's Put together example (`:197–199`). Happens on each Q1 miss that opens Look here.
- **Text:** Look here says "Look here. Count both groups." The picture then says "4 dots and 2 dots. Put them together." → "Start at 4." → "5." → "6." → "4 + 2 = 6. 6 in all."
- **Problem:** the line says to count both groups, but the voice starts at 4 and counts only 5, 6. The Check's own nudge and show-it count all ("Count all the dots." / "Watch and listen: 1, 2, 3, 4, 5."). A K child hears two different instructions for the same job.
- **Breaks:** english-learners.md → "The same sentence pattern every time". checklist §3 "Text vs. picture".
- **Rewrite (pick one, with the curriculum checker):** (a) Look here: "Look here. Put the dots together." (6 words), and keep the count-on picture. (b) Keep "Count both groups." and have the carousel count all: drop `dropSay` and caption the counting "Count them all: 1" … "1, 2, 3, 4, 5, 6" (spoken "Count them all. 1." then "2." …).

**E1-07 · Minor · Box tag "Total" in a lab that avoids "total"**
- **Where:** `shared/anim/Join.tsx:131` (`totalTag = "Total"` default). Unit 1's carousel (`PuttingTogetherAndTakingApart.tsx:190–201`) doesn't override it. It shows during the whole Put together example.
- **Text:** the box tag "Total" (on screen, not spoken).
- **Problem:** the lab's vocabulary list says "total → in all" ("Words this lab avoids on purpose"). Behind 1st graders who are starting to read will see a word the lab never says, next to a caption that says "6 in all."
- **Breaks:** vocabulary.md → Words this lab avoids. english-learners.md → one word per idea.
- **Rewrite:** pass `totalTag="In all"` in Unit 1's `JoinLoop`. Keep the default for MG2.

**E1-10 · Polish · The 0-left case says "left" twice (shared, not reached in MK2)**
- **Where:** `shared/anim/PartsPlayers.tsx:69–70`. Only when `take === total`. MK2 uses 9 − 2, so no MK2 student meets it today. A later lab could.
- **Text:** "No dots are left." → "3 − 3 = 0. 0 are left."
- **Rewrite:** when nothing is left, end with just "3 − 3 = 0." (the line before already said "No dots are left.").

**E1-11 · Polish · Two tab rows with the same words on one screen**
- **Where:** Unit 1 Explore. Carousel tabs "Watch: Put together / Take away" (`:181`) and the student's "Pick one: Put together / Take away" (`:259`), with "Now you try." (`:255`) between them.
- **Problem:** a non-reader may tap the carousel's "Take away" and expect their own dots to change. "Now you try." helps. No change needed unless the pilot shows taps on the wrong row. If it does, rename the carousel tabs to the example ("4 + 2" / "9 − 2", spoken "4 plus 2" / "9 minus 2").

### Unit 4 (Make 10)

**E1-02 · Major · "How many empty boxes?" is followed by a count that ends at 10**
- **Where:** `shared/anim/PartsPlayers.tsx:127` (question), `:135` (count-on captions), `:140–141`. The counters are numbered start + 1 … 10 (`:130`). Seen in MK2 → Unit 4 → Explore → carousel "Start at" → 5 / 9 / 1. It is also where Check Q1–Q3's Look here ("Look here. Count the empty boxes.", `MakingTen.tsx:28`) lands. Plays on every pass.
- **Text, spoken (start 5):** "5. How many empty boxes?" → "6." → "7." → "8." → "9." → "10." → "10! Every box is full." → "5 and 5 make 10."
- **Problem:** the question asks for the number of empty boxes, and then the voice counts 6 to 10. The last number the child hears is 10, and the answer (5) comes only in the last sentence. Everywhere else in the unit, "count the empty boxes" means counting from 1: the Key Idea ("Fill the empty boxes to make 10."), the Check nudge, the Check show-it (`FillAlong`, "each numbered from 1"), and Practice Show me ("The empty boxes fill in: 1, 2, 3, 4, 5."). A child who copies the carousel for "6 and how many make 10?" counts "7, 8, 9, 10" and types 10. That is the classic K error, and the Look here now teaches it. For start 9 the voice also says "10." and then "10! Every box is full." back to back (builder: "Two captions in a row never say the same words").
- **Breaks:** grade-K.md → Limits/Grammar (one idea; the question must match what's counted). checklist §3 "Text vs. picture" and "Counting what's on screen". builder "Spoken step captions" (two captions in a row).
- **Rewrite (keeps the motion, changes the words and the counter numbers):**
  1. "5 dots. How many empty boxes?" (6 words)
  2. Counters numbered 1, 2, 3 … as they land. Caption "Count the empty boxes: 1" … "Count the empty boxes: 1, 2, 3, 4, 5" (spoken "Count the empty boxes. 1." then "2." … "5.")
  3. "10! Every box is full."
  4. "5 and 5 make 10."

  For start 9 that gives "Count the empty boxes. 1." → "10! Every box is full.", so no repeat.
- **Needs the user's decision if counting on is the intent.** If Mr. Lee wants K to see counting on here (MG2-style), keep 6 … 10. Then make the question match the count: replace "How many empty boxes?" with "5 and how many make 10?" (the Check's own words), end with "5 more. 5 and 5 make 10.", and change the Look-here line to "Look here. Fill the empty boxes." The curriculum checker should weigh in on the strategy.

**E1-08 · Polish · The bare "5." at the start of the example**
- **Where:** `PartsPlayers.tsx:127`.
- **Text:** "5. How many empty boxes?" Heard alone, "5." doesn't say 5 of what. Take away says "9 dots." and Put together says "4 dots and 2 dots."
- **Rewrite:** "5 dots. How many empty boxes?" (already in the E1-02 rewrite. Listed on its own in case E1-02 is decided the other way.)

### Unit 6 (Teen Numbers)

**E1-03 · Major · Look here says "Start at 10. Count on." but the picture never says it**
- **Where:** `diagrams/MovingPictures.tsx:52–53` (the count-on captions are bare numbers `${10 + (i - BUNDLE)}`). Look here `TeenNumbers.tsx:52` (`LOOK.count`), used by Check Q1 and Q3 ("One ten and 4 ones. What number is it?" / 9 ones), target `u6-count` = the 17 example.
- **Text, spoken:** "Let's make 17." → "1" … "10" → "10 ones make one ten." → "11" → "12" … "17" → "One ten and 7 ones. 17." → "10 + 7 = 17."
- **Problem:** the child is told "Start at 10. Count on." and sent to a picture whose voice starts at 1 and never says "start at 10" or "count on". After the ten is made, the voice goes from "10 ones make one ten." straight to "11". The words that tie the picture to the hint are missing. Practice already uses these exact words: "Start at 10. Count on: 11, 12, 13."
- **Breaks:** english-learners.md → same sentence pattern every time. checklist §3 "Text vs. picture". builder "Spoken step captions" (each caption carries the idea).
- **Rewrite:** caption the count-on steps "Start at 10. Count on: 11", then "Start at 10. Count on: 11, 12" … ": 11, 12 … 17". `spokenCaption` turns that into "Start at 10. Count on. 11." then "12.", "13." (6 words, checked in the simulation). The whole list stays on screen, which matches Join's "4 … 5, 6" look. Keep the ones' color on the numbers.

**E1-06 · Minor · "ones" is first heard after the cubes are already counted**
- **Where:** `MovingPictures.tsx:47` and `:51`.
- **Text:** "Let's make 17." → "1" … "10" → "10 ones make one ten."
- **Problem:** ten cubes are counted with no name, and then the child hears "10 ones". In this unit "ones" has meant single dots in a ten-frame, and here they are cubes. The Look here for Check Q2 says "Count the ones."
- **Rewrite:** "Let's make 17. Count the ones." (6 words), then the bare 1 … 10 as now.

**E1-09 · Polish · "17" is said twice in a row**
- **Where:** `MovingPictures.tsx:53–55`.
- **Text:** "17" (the last count step) → "One ten and 7 ones. 17."
- **Rewrite:** "One ten and 7 ones." (the big "17" is drawn at this step), then "10 + 7 = 17." Same for 11 and 15.

**E1-05 · Polish · "One ten and 1 one" is heard "one ten and one one"**
- **Where:** `MovingPictures.tsx:55` and the tab line `TeenNumbers.tsx:151` ("One ten and 1 one make 11. 10 + 1 = 11.").
- **Note:** it's grammatical and matches MG1 ("11 is 1 ten and 1 one."), so it keeps the lab-to-lab wording. Eleven is also the teen with no pattern, so the 11 example is worth keeping. **No change recommended** unless the pilot shows children stumble on "one one". If they do, the spoken text alone could become "One ten and 1 more. 11.".

### Docs

**E1-12 · Minor · The vocabulary list still describes the old demos**
- **Where:** `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md:14` ("with the Watch count"), `:17` ("dots fade one per second"), `:68` ("Explore 'Build it': dots count into the frame to 10"), `:76` (Shell controls list "Watch").
- **Problem:** later labs check this list for "where was it taught". Those demos were replaced by the carousel, and the controls are now ▶️ Play / ⏹️ Stop.
- **Rewrite:** point those rows at the carousel lines (Unit 1 Take away tab, "Count the dots left"; Unit 6 "10 ones make one ten."). Replace "Watch" with "Play / Stop" and "Now you try." in the Shell row. If E1-02 / E1-03 / E1-06 are applied, add "Count the empty boxes: 1, 2 …" (Unit 4) and "Start at 10. Count on." (Unit 6, carousel). Add "Let's make 17." to the new Explore animations table.

## 4. What's working well

- **Every caption fits K limits:** the longest is 6 words ("4 dots and 2 dots. Put them together."), one idea each, present tense, no passive voice or "if" and no new math words.
- **Symbols are read correctly:** "9 − 2 = 7" → "9 minus 2 equals 7", "10 + 7 = 17" → "10 plus 7 equals 17", "10! Every box is full." → "Ten! Every box is full." The "5 + ? = 10" sentence above the frame is inside `data-tts-skip`, so the voice never says "5 plus what number equals 10" over the captions.
- **Counts say only the new number** ("4 … 5, 6" → "6."), as in MG1 and MG2. The exception is E1-01.
- **Teen wording is right for K and follows K.NBT.1:** "10 ones make one ten.", "One ten and 7 ones.", "10 + 7 = 17." The standard asks for exactly this record ("18 = 10 + 8"). The lab says "one ten" (MG1 writes "1 ten"), but the voice says both the same way. "Ten-stick", "bundle" and "cube" are never spoken.
- **"Take away", "are left" and "in all"** keep the lab's chosen words. "Left" always means "still there", and the dots that are left sit in the Start box.
- **CFU and Practice wording didn't change.** Only colors were added. No answer is in a prompt, and the carousel numbers avoid every Check number and answer.
- "Now you try." is a clear 3-word handover from watching to doing.

## 5. Out of my lane (for the curriculum checker)

- Unit 6's carousel uses sticks and cubes, but its Check, Practice and Test use two ten-frames: two models on one screen (the build report raises this too).
- Unit 4 and Unit 1 carousels count on (start 5 → 6 … 10; start 4 → 5, 6). The Checks and Show me count all from 1, which is the K strategy. E1-02 and E1-04 are the word side of this.
- Unit 6's Look here for "Start at 10. Count on." replays the whole 21 s build from 1 before the count-on part.
- Join's intro, "Start at 4." and the outro are plain text while its count captions are colored ("color a unit everywhere or nowhere").

## 6. Guideline gaps (proposed; not edited)

- **builder `math-lab-builder.md` → Spoken step captions → "Say only what is new"**, add: "A `speak` override on a count keeps the first caption's words ('Count the dots left. 1.'); only the later items speak just the number. (Source: MK2 anim round 1, E1-01; all labs.)"
- **`grade-K.md` → Watch for**, add: "When a picture asks 'How many ___?', the voice counts those items from 1, so the last number said is the answer. Counting on (6, 7 … 10) is a 1st-grade strategy; don't let it follow a 'how many' question in K. (Source: MK2 anim round 1, E1-02; K, and MG1–MG4 when they reteach K ideas.)"
- **`checklist.md` §3**, new row "Look here vs. its picture": "A Look-here line's instruction ('Start at 10. Count on.') must be said, in the same words, by the picture it opens. (Source: MK2 anim round 1, E1-03 / E1-04; all labs with carousels.)"

## 7. What I could not check

- Real speech on an iPad: pace, whether "10!" sounds excited or clipped, and whether "Let's" is read cleanly.
- Whether the carousel's tab lines (`ReadAloud` under the picture) get read during autoplay or only with Read all / the speaker. I read the code, not a live screen.
- The colors themselves (out of my lane). I only confirmed that the color wrapping doesn't change any words.
