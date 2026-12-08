# MG7 Time, Measurement & Data: round 6 English check (elapsed-time redesign)

- **Date:** 2026-12-07
- **Grade assessed:** 3rd (MG7). Read-alone text was also held to the 2nd-grade file (12 words a sentence).
- **Scope:** only the elapsed-time redesign: Unit 2 "Get to the Hour" (`units/ElapsedTimeAndIntervals.tsx` and its Test), the new Unit 3 "More Than One Way" (`units/MoreThanOneWay.tsx`, `MoreThanOneWayTest.tsx`, `waysLogic.ts`), the Module Test slots for those units, the shell line, and the `waysFrames` captions in `diagrams/timeScenes.tsx`.
- **Assumptions:** This round reviews new work (build round 6), not fixes from an earlier English round, so there is no status table. Parts of Unit 2 that did not change (end time, how long, start time) were read again only for the new Key Idea and hints. The fixer already has the "you" in "How many minutes do you come back?" (When does it end? step 2), so it is not listed here. I agree with keeping the "whole time / whole trip" lines that the build report flagged: "whole" always comes before *time* or *trip*, so a listener can't hear it as "hole."
- **How I checked:** `node scripts/english-check.cjs --grade 3` on the 8 files (251 strings, 8 flags). I bundled the real generators with esbuild and rendered their text with `react-dom/server`. That covered 6 draws of every Practice kind, 2 full Unit 3 Tests, 2,000 draws of every way's like/why reasons, replies and cue lines, and the caption of every Watch tab. I also ran `speakableText()` on the risky lines. Rendering the text directly made the Edge harness unnecessary, so `wfh-time-e6/` was never created and nothing needs cleaning up.

## 1. Verdict

**No Blocker or Major findings.** The new unit is short and plain, and it stays inside grade-3 limits: no sentence goes over 15 words, and no prompt prints the sum the student is asked for. Every like/why reason that shows on screen is true for the way the student picked. There are 16 Minor findings. The biggest group is in the generated text: "1 minutes" (E6-01), reason buttons with silent brackets and phrases that aren't full sentences (E6-02), a reply that doesn't name the fact behind the reason (E6-03), and a cue line that doesn't read as English for "Tens, then ones" (E6-04). The cue words also shift between screens (E6-07). The cue is the skill this unit teaches, so its words should stay the same everywhere.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 2 Get to the Hour (changed parts) | Strong (0% over) | OK (E6-19, E6-20) | Strong | Strong | Strong | Strong |
| Unit 2 Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 Watch + Compare box | Strong (0%) | OK (E6-04) | OK ("nice", E6-06) | n/a | OK | OK (cue words shift, E6-07/08) |
| Unit 3 Check | Strong (0%) | OK (E6-11, E6-12) | OK (E6-06) | OK (Mia, E6-10) | Strong | OK |
| Unit 3 Practice | Strong (0%) | Weak (E6-01, E6-02, E6-09) | OK | OK (E6-09, E6-10) | OK (E6-13) | OK (Two ways: 9 steps; up to 5 reason buttons) |
| Unit 3 Test | Strong (0%) | OK | Strong | OK (Mia, E6-10) | Strong | Strong |
| Module Test (Units 2–3 slots) | Strong (0%) | OK | Strong | OK (Mia, E6-10) | Strong | Strong |
| Shell line | Strong | Strong | Strong | n/a | Strong | Strong |

## 3. Findings

### Unit 3: More Than One Way

**E6-01 · Minor · "1 minutes" and "She came back 1."**
- **Where:** `diagrams/timeScenes.tsx:532` (caption "Come back {b} minutes"; also `:528` in the end kind). `units/MoreThanOneWay.tsx:658` (Show me) and `:660` (explain, way steps). Mia's way: `:996` (Show me "She came back {b}."), `:1010` and `:1012`.
- **Real text:** 9:09 → 9:48, "Jump past, come back": the caption says "9:49 is past 9:48. Come back 1 minutes." The Show me says "49 back to 48: 1 minutes." The explain line says "Back 1 minutes." Mia's Show me says "She came back 1. Coming back takes away."
- **How often:** It happens when the "Jump past, come back" way (same hour) comes back 1 minute, which is every same-hour trip that ends in 9 (for example 39 minutes). That is about 1 in 10 Two ways problems and about 1 in 6 Mia's way problems, in Practice only.
- **Breaks:** checklist §3 "Captions at 1 and halfway", and "unit words have a singular case."
- **Rewrite:** Use a minutes helper (`1 minute` / `N minutes`) in all six places. Mia's Show me becomes: "She came back 1 minute. Coming back takes away." (or "{b} minutes").

**E6-02 · Minor · The reason buttons: brackets the voice skips, and phrases that aren't full sentences**
- **Where:** `units/waysLogic.ts:180–192` (`reasonsFor`).
- **Text:** "It takes away a small number (9)." is heard as "It takes away a small number 9." "It starts with a nice jump (30)." "The first jump is small (8)." "No new ten when you add." "No hour to get to." For "Tens, then ones" all five buttons show at once.
- **Breaks:** traps §8 "Brackets are silent." english-learners: every choice should be a sentence of the same shape. checklist §5 screen load.
- **Rewrite (every label a short "It …" sentence, number in the sentence):**
  - "It takes away just 9."
  - "Its first jump is 30." (see E6-06 for "nice")
  - "Its first jump is only 8."
  - "It makes no new ten."
  - "Both times are in the same hour." Then the reply becomes "Yes! No hour to get to."
  - Optional: show at most 4 reasons. When there are more, drop "It makes no new ten." first, because it is the weakest reason for "Tens, then ones."

**E6-03 · Minor · The reply for "It takes away a small number" doesn't name that fact**
- **Where:** `units/waysLogic.ts:185`.
- **Text:** "Yes! 1 hour, then take away 9. Only 2 easy jumps." Every way has exactly 2 jumps, so "Only 2 easy jumps" is true of the other way too. The student's reason was the small take-away, and the reply never says so. The build rule says the reply names the fact behind the reason.
- **Rewrite:** "Yes! 60 − 9. Taking away 9 is easy." For the same-hour way: "Yes! 30 − 2. Taking away 2 is easy."

**E6-04 · Minor · The cue line for "Tens, then ones" isn't good English, and the way names drift**
- **Where:** `units/waysLogic.ts:233` and `:239–241` (`cueLine`).
- **Real text:** "The ones went up just a little, so tens, then ones worked well." / "… so tens, then ones is quick here too." A button name is used as the subject of the sentence. "The ones" (in a time lab) doesn't say which ones. The other two way names in the line don't match the buttons. "Jump past, come back" (across the hour) becomes "jumping past." The same-hour button, also "Jump past, come back," becomes "jumping past and coming back."
- **Breaks:** grade-3.md Grammar. english-learners: one name for one thing.
- **Rewrite:** fact: "{sm} to {em}: the ones went up just a little" (e.g. "23 to 27: the ones went up just a little"); verb: "adding tens, then ones". The line then reads "…, so adding tens, then ones worked well." For both "Jump past, come back" ways, use "jumping past and coming back."

**E6-05 · Minor · After "Another way," the reply says a way the student didn't use "worked well"**
- **Where:** `units/MoreThanOneWay.tsx:898` (`cueLine(best, best, …)`).
- **Real text:** "Good! Any way that gets 18 minutes is right. 54 is close to the hour, so getting to the hour worked well." The student just said they used another way.
- **Breaks:** checklist "Fixed reasons inside generators" (a reply must be true for every case where it shows).
- **Rewrite:** Pass a value that isn't `best` so the line ends "… is quick here too." Or add a third form: "54 is close to the hour, so getting to the hour is quick here." Also, "gives 18 minutes" reads better than "gets 18 minutes" (see E6-15).

**E6-06 · Minor · "nice" (a nice 30, a nice jump, a nice number) is never taught**
- **Where:** `units/MoreThanOneWay.tsx:404` (Check q3 "Jump a nice 30 from 4:16."). `:44` (Look here: "Jump a nice number past. Then come back."). `units/waysLogic.ts:188` (button "It starts with a nice jump (30)." and reply "30 is a nice jump."). The vocabulary list (`_planning/Grade-3/TimeMeasurementAndDataLab/vocabulary.md:47`) lists the button but has no teaching row for "nice."
- **Breaks:** checklist §3 "Untaught words." The Check works only because the number is given, but the why button depends on the word.
- **Rewrite:** Teach it once in the Watch tab "Same hour, jump past" (`timeScenes.tsx:510`, same-hour case): "Same hour. Jump 30, a nice number. It ends in 0." Add a vocabulary row. Then "Jump a nice 30" becomes "Jump 30. It is a nice number." The Look-here line becomes "Look here. Jump to a nice number, then come back."

**E6-07 · Minor · The cue words change from screen to screen, and the Key Idea is a run of fragments**
- **Where:**
  - Watch cue: `units/MoreThanOneWay.tsx:59`, "Look at the minutes first. 32 is less than 41." It plays over both ways, but this is the "a little less" case (9 back).
  - Hints: `waysLogic.ts:251–253`, "a little less" against "less."
  - Key Idea: `MoreThanOneWay.tsx:1162`, "Same hour? Just the minutes. End minutes bigger? Jump 1 hour first. A little smaller? Jump 1 hour past, then come back."
- **Problem:** The unit's one decision rule depends on telling "a little less" from "less." The Watch says only "less," the Key Idea says "bigger / smaller," and the hints say "more / less." "Just the minutes" isn't an instruction a child can follow.
- **Breaks:** english-learners (one word per idea); grade-3.md Limits (screen load); traps §6.
- **Rewrite:**
  - Watch cue: "Look at the minutes first. 32 is a little less than 41."
  - Key Idea: "Look at the minutes first. Same hour? Use only the minutes. End minutes more than start minutes? Jump 1 hour first. A little less? Jump 1 hour, then come back. A lot less? Get to the hour." Second paragraph: "A jump back takes away. Every way that works gives the same answer."

**E6-08 · Minor · The Watch tab "Same hour, jump past" says "28" before 28 is found**
- **Where:** `units/MoreThanOneWay.tsx:65`, "Look at the minutes first. Same hour: 23 to 51. 28 is close to 30."
- **Problem:** 28 is the answer (51 − 23). It is spoken before the jumps, with nothing to say where it came from. A student hears a new number and doesn't know what it counts.
- **Rewrite:** "Look at the minutes first. Same hour: 23 to 51. 51 is close to 53, a nice jump of 30." Or, simpler: "Same hour: 23 to 51. Jump 30, then come back a little."

**E6-09 · Minor · Practice stories switch tense, use odd verbs, and put the direction after the question**
- **Where:**
  - Two ways story: `units/MoreThanOneWay.tsx:846`.
  - Way 1 step 3: `:685`.
  - Any way: `:930`.
  - Unit 2 Check q1: `ElapsedTimeAndIntervals.tsx:95`.
- **Real text:**
  - "Ava builds a fort from 11:26 to 12:39. How many minutes did Ava build a fort? Do it two ways."
  - "How many minutes did Omar take?"
  - "How many minutes did Noor bake bread?"
  - "Lena reads from 3:20 to 3:45. How many minutes did Lena read?"
- **Problem:** The present tense switches to the past. "Build a fort for … minutes" is an odd sentence. "Take" has no object, and in a take-away unit it suggests subtraction. "Do it two ways" comes after the question, and "it" points at nothing. The Tests already use the clean form ("Omar plays from 3:12 to 3:33. How many minutes is that?").
- **Breaks:** grade-3.md Word problems (question last); traps §6.6 (pronoun pointing back).
- **Rewrite:**
  - Two ways: "{who} {does} from {s} to {e}. Find how long, two ways. How many minutes is that?"
  - Way 1 step 3: "How many minutes is it?"
  - Any way: "How many minutes is that? Use any way."
  - Unit 2 Check q1: "How many minutes does Lena read?"

**E6-10 · Minor · Mia's story never says what Mia is doing, and it runs 5 sentences**
- **Where:**
  - Check q4: `units/MoreThanOneWay.tsx:467`.
  - Practice: `miaStory` at `:953–954`, used at `:981`.
  - Test: `MoreThanOneWayTest.tsx:36–37` and `:49`.
  - Module Test slot: `ModuleTest.tsx:139`.
- **Real text (Test, no picture, no title):** "A trip is from 11:19 to 11:48. Mia jumped 30 minutes to 11:49. Then she came back to 11:48. She added her two jumps. Is Mia right?"
- **Problem:** Nothing says Mia is finding how long the trip is. "Mia jumped 30 minutes" can read as Mia herself moving. The story is one sentence over the grade-3 limit of 4, and the trip is in the present while Mia is in the past.
- **Breaks:** grade-3.md Limits (4 sentences); traps §7 (setting); traps §6.
- **Rewrite:** "A trip is from 11:19 to 11:48. To find how long, Mia jumped 30 minutes to 11:49. Then she came back to 11:48. She added her two jumps. Is Mia right?" This keeps 5 sentences but makes the first two one idea. If it must be 4: "A trip is from 11:19 to 11:48. To find how long, Mia jumped 30 minutes to 11:49, then back to 11:48. She added her two jumps. Is Mia right?"

**E6-11 · Minor · "35 is the end minutes."**
- **Where:** `units/MoreThanOneWay.tsx:223`, `:430`, `:489`, `:664`, `:668`, `:1014`.
- **Problem:** "the end minutes" isn't English, and the verb doesn't agree ("35 is the … minutes"). Unit 2 already has a clean form: "45 is in 3:45, the end time."
- **Rewrite:** "35 is in 6:35, the end time. How far back from 46?" / "35 is in 6:35, the end time. Jump from 6:00."

**E6-12 · Minor · "the 4 hour"**
- **Where:** `units/MoreThanOneWay.tsx:396–398` (Check q3 why, show-it and praise).
- **Text:** "4:16 and 4:44 are both in the 4 hour."
- **Rewrite:** "4:16 and 4:44 are both after 4:00 and before 5:00. No hour to get to." Or: "… are both in the 4 o'clock hour." (Grade 3 knows "o'clock.")

**E6-13 · Minor (voice) · ":59" is read as a pause**
- **Where:** `units/MoreThanOneWay.tsx:588` (landStep diagnose, every "Jump 1 hour" step in Unit 3).
- **Text:** "An hour is 60 minutes. Past :59 comes the next hour." `speakableText` gives "Past: 59 comes the next hour."
- **Rewrite:** "An hour is 60 minutes. After 59 minutes, the hour goes up 1."

**E6-14 · Polish · Miss lines that don't say the next move**
- **Where and rewrites:**
  - `MoreThanOneWay.tsx:704`: "That is the back jump." becomes "That is the back jump. Take it away from {a}."
  - `:1033`: "That is the first jump. Now the 9." becomes "… Now take away the 9." or "… Now add the 9."
  - `:1128`: "Come back. Take the minutes away." becomes "Come back {b} minutes from {mid}."
  - `:1114`: "How many less than 60 is it?" becomes "How far is 52 from 60?"

**E6-15 · Polish · "Both ways get the same minutes" and a tense switch in the compare questions**
- **Where:** `MoreThanOneWay.tsx:794` and `:125` ("Both ways get 51 minutes."), `:1165` (Key Idea "gets the same minutes"), `:814` ("did you like" then "Why do you like"), `waysLogic.ts:192` ("That's OK!" can sound like consoling a mistake).
- **Rewrite:**
  - "Both ways give the same answer. Which way did you like for this one?"
  - "Why did you like it here?"
  - Reply for "I just like this way.": "Good! Both ways are right."

**E6-16 · Polish · Small wording**
- `timeScenes.tsx:541`: "Then jump 50 more to 9:55." becomes "Then jump 50 more minutes to 9:55."
- `MoreThanOneWay.tsx:636` and `:1095`: "the minutes stay 07." Many voices say "zero seven." Write "the minutes stay the same: {h}:07." or use the minutes as a number ("stay 7").
- `:254`: "Way 2: get to the hour." Match the button: "Way 2: Get to the hour."

**E6-17 · Polish · "she can't add it"**
- **Where:** `MoreThanOneWay.tsx:475`.
- **Rewrite:** "Mia came back to 6:35. Coming back takes away, so she can't add the back jump."

### Unit 2: Get to the Hour

**E6-18 · Minor · The "More than an hour" hint uses two numbers that appear from nowhere**
- **Where:** `units/ElapsedTimeAndIntervals.tsx:728`.
- **Real text:** "Add the two jumps: 32 + 42. 32 + 28 = 60. Then 14 more."
- **Problem:** The 28 and 14 come from splitting 42, but the hint never says so.
- **Rewrite:** "Add the two jumps: 32 + 42. Make 60 first: 32 + 28 = 60. 42 − 28 = 14. Then 14 more." Or, shorter: "Add the two jumps: 32 + 42. Take 28 from the 42 to make 60. 14 is left."

**E6-19 · Minor · Key Idea: "If you know the end, jump back to the hour."**
- **Where:** `units/ElapsedTimeAndIntervals.tsx:765` (script: if-first).
- **Problem:** In a "How long?" problem the student knows the end too, so the sentence seems to tell them to jump back. It also starts with "If," a structure grade 3 should keep rare.
- **Rewrite:** "Start at the time you know. Jump to the hour. Then jump the rest. Know only the end time? Jump back."

**E6-20 · Minor · "7:00 to 7:42 is the minutes past 7."**
- **Where:**
  - `units/ElapsedTimeAndIntervals.tsx:714` (More than an hour hint) and `:143` (Check q2 nudge).
  - `units/MoreThanOneWay.tsx:657` (way-step hint) and `:279` (Check q1 nudge).
- **Problem:** The sentence doesn't parse: a span of time "is" a plural noun phrase.
- **Rewrite:** "From 7:00, count the minutes past 7. Look at 7:42." Or: "7:42 is how many minutes past 7:00?"

## 4. What's working well

- No sentence in scope goes over 15 words, and the median longest sentence in a task is 6 words.
- No prompt prints the sum the student must find. Equations show only in hints after a miss, Show me and explains, which follows the grade-3 no-printed-computation rule. The `waysFrames` total frame is the only place the number sentence is drawn.
- Every reason shown is true. I rendered 2,000 draws per way: no reason like "It only adds" appears for a take-away way.
- The Mia claim is about her moves, never a total, so the Yes/No is never a giveaway, and a right No gets "Right!".
- The Two ways steps read well one at a time: "Now the other way." leads in, and each prompt is one or two short sentences.
- Unit 2's "More than an hour" item is clean: "Ben goes on a trip from 6:28 to 7:42. How long is the trip?" The slip line "1 hour is 60 minutes, not 100." is clear and spoken correctly ("equals").
- No "the box" for ☐ anywhere in scope. ☐ appears only in hints, spoken "blank".

## 5. Out of my lane

- The Key Idea for More Than One Way lists only 3 of the 4 cue cases. "A lot less → Get to the hour" is missing, though it is one of the five ways (my E6-07 rewrite adds it).
- The Compare box under Watch shows "Both ways get 51 minutes" before the student has watched both sides (build report question 2).
- In Two ways, way 2's last step is asked while way 1's total is still on screen (build report question 1).

## 6. Guideline gaps (proposed; I didn't edit the files)

- **checklist.md §3, under "Also check (MG7)":** "**Preference buttons** (Which way did you like? Why?): each reason is a full 'It …' sentence about the picked way, with any number inside the sentence (never in brackets), at most 4 on screen, and the reply names the same fact the button named. (From MG7 Time round 6, E6-02/E6-03; grades 2–5, where Compare ways is used.)"
- **checklist.md §3:** "**A taught cue keeps its exact words.** If a cue tells two cases apart ('a little less' / 'less'), every Watch caption, hint, Key Idea and reply uses those same words, with no swap to 'smaller/bigger'. (From MG7 Time round 6, E6-07; all grades.)"

## 7. What I couldn't check

- Real iPad voices, especially how "07" and the clock times inside the reason replies are said.
- Real students, including whether 9 steps in Two ways is too long to read through (a screen-load question for Mr. Lee; build report question 3).
- The Practice wrong-answer flow in a live browser: I read the generator text, not the on-screen order of feedback.
