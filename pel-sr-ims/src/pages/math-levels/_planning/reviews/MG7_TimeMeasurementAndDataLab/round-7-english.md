# MG7 Time, Measurement & Data: round 7 English check (elapsed-time redesign, re-review)

- **Date:** 2026-12-07
- **Grade assessed:** 3rd (MG7). Text a student reads alone was also held to the 2nd-grade file (12 words a sentence).
- **Scope:** the same parts as round 6: Unit 2 "Get to the Hour" (`units/ElapsedTimeAndIntervals.tsx` and its Test), Unit 3 "More Than One Way" (`units/MoreThanOneWay.tsx`, `MoreThanOneWayTest.tsx`, `waysLogic.ts`: the why buttons, the replies and the cue wording), the Module Test slots for those units, and the `waysFrames` / `lineFrames` captions in `diagrams/timeScenes.tsx`. All paths are under `src/pages/math-levels/MG7/TimeMeasurementAndDataLab/`.
- **Inputs:** `round-6-english.md`, `round-6-merged.md` (34 rows, all Fix), `round-6-fixes.md`.
- **How I checked:**
  - I ran `node scripts/english-check.cjs --grade 3` on the 7 files in scope. It found 277 strings, none over 15 words. It raised 7 flags, all on older lines accepted in earlier rounds: 5 "whole time / whole trip", "We call it elapsed time." and "Stop on the N."
  - I bundled the real generators with esbuild and rendered their text with `react-dom/server` in a harness at `pel-sr-ims/wfh-time-e7/`. That covered:
    - 2,000 draws of every way's why buttons, replies and cue lines;
    - 5,000 Any way draws, to check which cue picks the way;
    - every Practice kind, with every wrong-answer message from 0 to 200, and from 1:00 to 12:59 for time answers;
    - 2 Unit 3 Test sittings, 1 Unit 2 Test sitting and the Module Test's Unit 2–3 slots;
    - the captions of all 5 ways;
    - `speakableText()` on 12 lines.
  - Rendering the text directly meant no browser was needed. Vite was never started. The harness folder is deleted, and nothing was committed or changed in the code.

## 0. Status of the round-6 English items

| ID | Round 6 problem | Status | What I see now |
|---|---|---|---|
| E6-01 | "1 minutes", "She came back 1." | **Fixed** | `minutes()` / `mins()` in every caption, Show me and explain line. Rendered: "Come back 1 minute.", "Back 1 minute.", "Then jump 1 more minute". None of the 2,000 draws had "1 minutes". |
| E6-02 | Why buttons: silent brackets, phrases that aren't full sentences, up to 5 buttons | **Fixed** | All buttons are "It …" sentences with the number inside ("It takes away just 9.", "Its first jump is 30, an easy number."). At most 4 buttons in 10,000 draws. |
| E6-03 | The small take-away reply didn't name its fact | **Fixed** | "Yes! 60 − 9. Taking away 9 is easy." |
| E6-04 | The "Tens, then ones" cue line wasn't good English; way names drifted | **Fixed, but caused a new problem** | The grammar and the way names are fixed. But the line now prints its numbers ("9 to 23: the ones went up just a little"), and in 32% of "Tens, then ones" draws the ones go *down*. The statement was false before too; the numbers now make that visible. See **E7-01**. |
| E6-05 | After "Another way", the reply said a way the student didn't use "worked well" | **Fixed** | "Good! Any way that gives 18 minutes is right. … is quick here too." |
| E6-06 | "nice" was never taught | **Fixed** | No "nice" in any student text. "an easy number" is used in the Check, the Look here line, the Watch caption and the button. The vocabulary row has been updated. |
| E6-07 | The cue words changed from screen to screen; the Key Idea was a run of fragments | **Fixed** | One wording on every screen. Watch: "32 is a little less than 41." Hints: "is a little less than" / "is a lot less than". The Key Idea lists all 4 cases. |
| E6-08 | The Watch said "28" before 28 was found | **Fixed** | "Same hour: 23 to 51. Jump 30, then come back a little." |
| E6-09 | Tense switches, "did Omar take", direction after the question | **Fixed** | "Ava builds a fort from 11:26 to 12:39. Find how long, two ways. How many minutes is that?"; "How many minutes is it?"; "How many minutes is that? Use any way."; "How many minutes does Lena read?" |
| E6-10 | Mia's story didn't say what she was doing; 5 sentences | **Fixed** | "A trip is from 8:06 to 8:34. To find how long, Mia jumped 30 minutes to 8:36, then to 8:34. She added her two jumps. Is Mia right?" (4 sentences). See E7-04 on the other claim wording. |
| E6-11 | "35 is the end minutes." | **Fixed** | "35 is in 6:35, the end time. How far back from 46?" There are no "end minutes" left in the code. |
| E6-12 | "the 4 hour" | **Fixed** | "4:16 and 4:44 are both after 4:00 and before 5:00." |
| E6-13 | ":59" was read as a pause | **Fixed** | "An hour is 60 minutes. After 59 minutes, the hour goes up 1." |
| E6-14 | Miss lines didn't say the next move | **Fixed** | All four now do: "Take it away from 60.", "Now take away the 9.", "How far is 55 from 60?", "Come back 5 minutes from 11:10." |
| E6-15 | "get the same minutes", tense switch, "That's OK!" | **Fixed** | "Both ways give 51 minutes.", "Why did you like it here?" (Compare box), "Good! Both ways are right." The Practice why prompt quotes the way name, which has a voice problem I missed in round 6: see **E7-02**. |
| E6-16 | "jump 50 more to", "stay 07", lower-case way name | **Fixed** | "Then jump 50 more minutes to 9:55.", "the minutes stay 8", "Way 2: Get to the hour." |
| E6-17 | "she can't add it" | **Fixed** | "… so she can't add the back jump." |
| E6-18 | The 28 and 14 in the hint came from nowhere | **Fixed** | "Add the two jumps: 32 + 42. Make 60 first: 32 + 28 = 60. 42 − 28 = 14. Then 14 more." `longPair` always has the end minutes above the start minutes, so the last number is never 0 or negative (smallest: 4). |
| E6-19 | Unit 2 Key Idea "If you know the end, jump back" | **Fixed** | "Start at the time you know. Jump to the hour. Then jump the rest. Know only the end time? Jump back." |
| E6-20 | "7:00 to 7:42 is the minutes past 7." | **Fixed** | "How many minutes past 7:00 is 7:42?" (4 places). The normal question order is fine. |

**Totals:** 19 Fixed, 1 Fixed but caused a new problem (E6-04), 0 Not fixed.

## 1. Verdict

**One Major, no Blocker.** The round-6 fixes went in cleanly, and the new text from the curriculum fixes reads well: the "same hour" and "− ?" frames, the "Tens, then ones" Check steps and the "More than an hour" Watch.

The one Major is a sentence that is false. In 1 of every 3 "Tens, then ones" problems, the cue reply says "the ones went up just a little" next to numbers where the ones went down ("9 to 23", "8 to 41", "26 to 50"). The cue is the skill this unit teaches, so it must be true every time.

There are 5 Minor findings:
- "How many minutes does Rosa come back?" makes the child in the story the one who comes back.
- The Practice why prompt is heard as "… come back here?"
- "She took her second jump away" can be read as "she didn't do it".
- The first Check prompt is long and shortens the way's name.
- Two Check lines say the story child "came back".

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 2 Get to the Hour (changed parts) | Strong (0% over) | Strong | Strong | Strong | Strong | Strong |
| Unit 2 Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 Watch + Compare box | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 3 Check | Strong (0%) | OK (E7-06) | Strong | OK (E7-05) | Strong | OK (q1 opens with 5 sentences, E7-05) |
| Unit 3 Practice | Strong (0%) | OK (E7-03, E7-04) | Strong | OK | OK (E7-02) | OK |
| Unit 3 replies and cue (`waysLogic.ts`) | Strong (0%) | Weak (E7-01: false in 32% of one way) | Strong | n/a | Strong | OK |
| Unit 3 Test | Strong (0%) | OK (E7-04) | Strong | Strong | Strong | Strong |
| Module Test (Units 2–3 slots) | Strong (0%) | OK (E7-04) | Strong | Strong | Strong | Strong |

## 3. New findings

### Unit 3: More Than One Way

**E7-01 · Major · The "Tens, then ones" cue line is false in about 1 of 3 draws**
- **Where:** `units/waysLogic.ts:250` (`cueLine`, the `tensOnes` fact).
- **When students see it:** the reply after "Why did you like it?" in Two ways, and after "Which way did you use?" in Any way, whenever the cue's way is "Tens, then ones" (1 in 5 problems of each kind).
- **Real text:** "Same hour. 9 to 23: the ones went up just a little. So adding tens, then ones worked well." Also "29 to 43", "8 to 41", "26 to 50". In each, the ones go *down* (9 → 3, 8 → 1, 6 → 0) because the trip crosses a ten.
- **How often:** 631 of 2,000 `drawFor("tensOnes")` draws (31.6%). In Any way, 310 of 1,000 lines where the cue picks "Tens, then ones" (31%).
- **Why it happens:** the draw picks start minutes from 2 to 33 and adds 1 to 4 ones, so starts ending in 6 to 9 cross a ten. The fact describes the start and end minutes. What makes the way quick is the *length*: a few tens and a few ones.
- **Breaks:** checklist §3 "Fixed reasons inside generators" (a reason must be true for every draw it shows in); checklist "Text vs. picture". This is the unit's taught cue, so a false line teaches the wrong thing.
- **Rewrite:** state the true fact about the length, in the same shape as the "Jump past" line ("Same hour. 28 is close to 30."):
  - Pattern: `Same hour. ${d} is ${tens} and ${ones}.`
  - Example: "Same hour. 24 is 20 and 4. So adding tens, then ones worked well."
  - This line shows only after the student has found the minutes, so it gives nothing away. It is true for every draw.

**E7-02 · Minor (voice) · "Why did you like "Jump past, come back" here?"**
- **Where:** `units/MoreThanOneWay.tsx:952` (Two ways, why step).
- **Spoken:** `speakableText` drops the quote marks. A child hears "Why did you like jump past, come back here?", and "come back here?" sounds like an instruction. "… Tens, then ones here?" also runs the name into the sentence.
- **Breaks:** traps §8 ("Don't quote a … button label inside an instruction"; quote marks are silent). english-learners: one wording for one question. The Compare box and the Check already ask "Why did you like it here?"
- **Rewrite:** "Why did you like it here?" (the same words as `LikeWays`, `:186`). The way the student liked already shows in the step above (`resultText`).
- **Note:** this line was there in round 6 and I missed it.

**E7-03 · Minor · "How many minutes does Rosa come back from 11:10?"**
- **Where:** `units/MoreThanOneWay.tsx:1243` (When does it end? step 2; the round-6 L6-04 fix).
- **Real text:** "Rosa reads for 55 minutes. How many minutes does Rosa come back from 11:10?" Rosa is reading. She doesn't come back from anywhere; the jump on the time line does. The first sentence also repeats the story, which is on screen just above.
- **Breaks:** traps §6 (who does what); grade-3.md "Elapsed time stories pack in several time words. Keep it to one start time and one change."
- **Rewrite:** "55 minutes is a little less than 1 hour. How many minutes back from 11:10?" This uses the cue's own words ("a little less"), has no "you", and doesn't print 60 − 55. The hint can keep "55 + ☐ = 60."

**E7-04 · Minor · "She took her second jump away." can be read as "she didn't do it"**
- **Where:** `units/waysLogic.ts:311` (`miaWords`). Used in Practice, Unit 3 Test slots 3 and 9, and Module Test slot 10.
- **Real text:** "A trip is from 8:10 to 9:30. To find how long, Mia jumped 1 hour to 9:10, then to 9:30. She took her second jump away. Is Mia right?"
- **Problem:** "took … away" with no "from" can mean she removed or skipped the jump. Every other line in the unit says what it is taken away *from* ("Take it away from 60."). The other claim, "She added her two jumps.", is clear.
- **Breaks:** traps §3 (say the order of a take-away); grade-3.md Word problems.
- **Rewrite:** "She took the second jump away from the first." It is the same length as the other claim and doesn't say which answer is right. Also update `MoreThanOneWay.tsx:1103–1108` if any reply repeats the claim.

**E7-05 · Minor · Check q1 starts with 5 sentences and a shortened way name**
- **Where:** `units/MoreThanOneWay.tsx:380`.
- **Real text:** "Omar reads from 4:38 to 5:30. Find how long, two ways. Way 1: Jump past. Jump 1 hour from 4:38. What time is it?"
- **Problem:** this is the first Check item. The story and the step run together in one paragraph, with no new line before the step. "Jump past" is not the way's name: the button, the panel title and the Watch tab all say "Jump past, come back". Way 2's prompt uses the full name ("Way 2: Get to the hour.").
- **Breaks:** checklist §3 "Story, then step: the step starts its own line (grades 2–5)"; grade-3.md Limits (up to 4 sentences); english-learners (one name per thing).
- **Rewrite:** "Omar reads from 4:38 to 5:30. Find how long, two ways." Then, on a new line: "Way 1: Jump past, come back. Jump 1 hour from 4:38. What time is it?"

**E7-06 · Minor · "He came back 8." / "She came back 2." about a child who is reading or painting**
- **Where:** `units/MoreThanOneWay.tsx:425` (Check q1, way 1 total, wrong answer 68) and `:339` (Check q3, jump-past total, wrong answer 32).
- **Problem:** Omar reads and Lena paints. Neither of them jumps; the student did. The number also has no unit. Practice and Check q4 already have the right line for the same slip: "That adds the back jump. Take it away: 60 − 11."
- **Breaks:** traps §6.6 (who a pronoun points to); "Story pools: use the same wrong-answer lines" (one wording for one slip).
- **Rewrite:**
  - `:425`: "That adds the back jump. Take it away: 60 − 8."
  - `:339`: "That adds the back jump. Take it away: 30 − 2."

**E7-07 · Polish · "4:44 is not past the hour."**
- **Where:** `units/MoreThanOneWay.tsx:339` (Check q3 total, wrong answer 72).
- **Problem:** 4:44 *is* past 4:00. The line means "it doesn't reach 5:00".
- **Rewrite:** "4:44 is before 5:00. Use only the minutes."

**E7-08 · Polish · The Any way hint ends in a bare sum**
- **Where:** `units/MoreThanOneWay.tsx:1074`.
- **Real text:** "Look at the minutes first. Same hour: 24 to 48. Use only the minutes. 20 + 4." / "… Get to the hour. 15 + 25." The last part has no words. It is heard as "20 plus 4." with nothing to say what to do with it.
- **Rewrite:** "… Add the two jumps: 20 + 4." This matches the Two ways hint (`:822`). The back case already has words ("1 hour, then back 5.").

**E7-09 · Polish · An equation as the subject of a reply**
- **Where:** `units/waysLogic.ts:198` (the "It makes no new ten." reply).
- **Real text:** "Yes! 60 + 29 makes no new ten." (Jump 1 hour first, every draw) and "Yes! 5 + 50 makes no new ten." (Get to the hour).
- **Breaks:** checklist "Equations in sentences: an equation is never the subject".
- **Rewrite:** "Yes! 60 + 29. No new ten." This is the same shape as "Yes! 60 − 9. Taking away 9 is easy."

**E7-10 · Polish · Small wording**
- `MoreThanOneWay.tsx:1105` (Mia, right Yes on a forward trip): "Yes! She jumped forward twice, so she adds." Change to "… so she must add." This matches the No reply (`:1108`) and keeps one tense.
- `MoreThanOneWay.tsx:720` (landStep): "The minutes are right. Check the hour: 3:55 and 60 minutes." The last part has no verb. Change to "… Check the hour: 1 hour after 3:55." In the same-hour case, use "30 minutes after 9:23".
- `MoreThanOneWay.tsx:1142` (Mia, forward second jump, hint): "5:10 to 5:20." Change to "How many minutes past 5:10 is 5:20?" (the form every other "rest" hint uses).
- `MoreThanOneWay.tsx:261` (Check q3 tens, wrong answer 20): "20 is the first jump. Now the ones." Change to "20 is the first jump. Now jump from 4:36 to 4:39."
- `ElapsedTimeAndIntervalsTest.tsx:19`: Unit 2's Test names include "Mia". In the Module Test, a Unit 2 slot can say "Mia starts to read at 9:51…" in the same sitting as "Mia's way". Mia is Unit 3's named checker, so take her out of Unit 2's name list (for example, use "Noor").

### Unit 2: Get to the Hour

No new findings. The new Watch tab "More than an hour" reads well:
- "Jump to the hour: 6:28 to 7:00 is 32 minutes."
- "Then jump to 7:42: 42 minutes."
- "32 + 42 = 74 minutes. 1 hour = 60 minutes, not 100." This is spoken "1 hour equals 60 minutes, not 100."

The Check q1 Look here ("Jump from one time to the other.") and the q2 nudge are clear.

## 4. What's working well

- The why buttons and replies are now one tidy set. Every button is an "It …" sentence, never more than 4 show, and every reply names its button's fact. None of the 20,000 checks offered a false reason.
- There is one cue wording on every screen: "is more than / a little less than / a lot less than / Same hour" in the Watch, the Key Idea, the hints and the replies.
- Mia's stories are 4 sentences, say what she is doing ("To find how long"), and the words never decide Yes / No.
- The new decision frames read as plain cause and effect: "6:46 is past 6:35. So the second jump comes back. Coming back takes away." / "6:35 is after 6:12. Both jumps go forward. Forward jumps add."
- No sentence in scope is over 15 words, and the median longest sentence in a task is 5 words.

## 5. Out of my lane

- The Key Idea's "Same hour? Use only the minutes." gives no way to choose between "Tens, then ones" and "Jump past, come back" *before* solving. The draw chooses by the length's ones (1–4 or 8–9), which the student only knows afterwards. That is why E7-01's true fact has to come after the answer. If a before-solving cue is wanted ("47 is 3 less than 50"), that is a curriculum call.
- "an easy number" is introduced in the Watch as "Jump 30, an easy number", but the reason ("it ends in 0") comes only in a why reply. The vocabulary row says "it ends in 0" is part of the teaching.

## 6. Guideline gaps (proposed; I didn't edit the files)

- **checklist.md §3, "Fixed reasons inside generators":** add "A cue or reason that names a digit pattern ('the ones went up') must be checked at values that cross a ten (start ones 6–9). Prefer a fact about the answer's own tens and ones once the answer is found. (From MG7 Time round 7, E7-01; grades 2–5.)"
- **math-language-traps.md §8:** add "Don't put a quoted action name inside a question ('Why did you like "Jump past, come back" here?'). The quote marks are silent, and the name runs into the sentence ('come back here?'). Refer to it as 'it' or 'this way'. (From MG7 Time round 7, E7-02; all grades.)"
- **checklist.md §3, "Story pools":** add "When a step is about a move on a picture (a jump, a slash), say the move did it, not the story's person ('How many minutes back from 11:10?', not 'does Rosa come back'). (From MG7 Time round 7, E7-03/E7-06; grades 2–5.)"

## 7. What I couldn't check

- Real iPad voices. I read `speakableText()` output, not audio.
- The on-screen order of the replies in a live browser. I rendered the generator text with `react-dom/server`, which shows the words but not the timing or layout.
- The like / why custom steps after a real tap. I built their text from `reasonsFor` and `cueLine`, which the steps call directly.
