# MG7 Time, Measurement & Data: round 8 English check (elapsed-time redesign, final re-review)

- **Date:** 2026-12-07
- **Grade assessed:** 3rd (MG7). Text a student reads alone was also held to the 2nd-grade file (12 words a sentence).
- **Scope:** the same parts as round 7:
  - Unit 2 "Get to the Hour" (`units/ElapsedTimeAndIntervals.tsx` and its Test).
  - Unit 3 "More Than One Way" (`units/MoreThanOneWay.tsx`, `MoreThanOneWayTest.tsx`, and `waysLogic.ts`: the why buttons, the replies, the single cue and the new Key Idea line).
  - The Module Test slots for those units.
  - The `waysFrames` / `lineFrames` captions in `diagrams/timeScenes.tsx`.
  - All paths are under `src/pages/math-levels/MG7/TimeMeasurementAndDataLab/`.
- **Inputs:** `round-7-english.md`, `round-7-merged.md` (15 rows, all Fix), `round-7-fixes.md` (including its §6 open items 2–4).
- **How I checked:**
  - **Script:** I ran `node scripts/english-check.cjs --grade 3` on the 7 files in scope. It found 280 strings, 0 over 15 words (median longest sentence in a task: 6 words). It raised 7 flags, all on older lines accepted in earlier rounds (5 "whole time / whole trip", "We call it elapsed time.", "Stop on the N.").
  - **Real generators:** I bundled the real files with esbuild and rendered their text with `react-dom/server` in a harness at `pel-sr-ims/wfh-time-e8/`. That covered:
    - 300 Two ways and 300 Any way problems for each of the 5 ways, with every step's prompt, hint, Show me and explain;
    - every wrong-answer message from 0 to 200, and from 0:00 to 13:130 for time steps;
    - the like / why / "Which way did you use?" steps, driven through their real `onPick`, so the replies come from the code and aren't rebuilt by hand;
    - 500 Mia's way and 500 When does it end? problems;
    - captions of 40 draws of every way and its pair, with and without the decide frame;
    - 3 Unit 3 Test sittings, 2 Unit 2 Test sittings and 2 Module Test sittings, with the Test review explain lines;
    - the Key Idea;
    - `speakableText()` on 16 new or changed lines;
    - a count over 200,000 drawn ways of which why buttons appear together.
  - **Clean-up:** I didn't need a browser, so no Vite or Edge was started. The harness folder is deleted. No lab code was changed and nothing was committed.

## 0. Status of the round-7 English items

| ID | Round 7 problem | Status | What I see now |
|---|---|---|---|
| E7-01 | The "Tens, then ones" cue line was false in 32% of draws | **Fixed** | "Same hour. 24 is 20 and 4. So adding tens, then ones worked well." / "… is quick here too." It is true in every rendered draw. No "ones went up" is left. |
| E7-02 | "Why did you like "Jump past, come back" here?" | **Fixed** | The Two ways why step says "Why did you like it here?" (`MoreThanOneWay.tsx:968`). This is the same wording as the Compare box. |
| E7-03 | "How many minutes does Rosa come back from 11:10?" | **Fixed, but caused a new problem** | "54 minutes is a little less than 1 hour. How many minutes back from 8:53?" reads well alone. But the step above it, still on screen, says "54 minutes is close to 1 hour." That gives two wordings for one fact on back-to-back lines (fixer's open item 4). See **E8-02**. |
| E7-04 | "She took her second jump away." | **Fixed** | "She took the second jump away from the first." It appears in Practice, both Unit 3 Test Mia slots and the Module Test slot. |
| E7-05 | Check q1: 5 sentences in one paragraph; "Jump past" | **Fixed** | "Omar reads from 4:38 to 5:30. Find how long, two ways." Then, on its own line: "Way 1: Jump past, come back. Jump 1 hour from 4:38. What time is it?" Check q2 has the same shape and wasn't split: see **E8-01**. |
| E7-06 | "He came back 8." / "She came back 2." | **Fixed** | "That adds the back jump. Take it away: 60 − 8." / "… 30 − 2." (`:430`, `:342`). |
| E7-07 | "4:44 is not past the hour." | **Fixed** | "4:44 is before 5:00. Use only the minutes." It is spoken "4 44 is before 5 o'clock." |
| E7-08 | The Any way hint ended in a bare sum | **Fixed** | "… Same hour: 13 to 37. Use only the minutes. Add the two jumps: 20 + 4." In the back cases, the hint still ends "1 hour, then back 9." That was fine before. |
| E7-09 | "60 + 29 makes no new ten." | **Fixed** | "Yes! 60 + 29. No new ten." |
| E7-10 | Small wording (5 parts) | **Fixed** | "Yes! She jumped forward twice, so she must add." / "Check the hour: 1 hour after 4:51." and "10 minutes after 10:19." / "How many minutes past 1:23 is 1:27?" / "20 is the first jump. Now jump from 4:36 to 4:39." / Unit 2 Practice and Test names now use "Noor", with no "Mia" (`ElapsedTimeAndIntervals.tsx:368`, `ElapsedTimeAndIntervalsTest.tsx:20`). Two other "first jump" lines of the same kind were missed: see **E8-06**. |
| L7-01 | (lead item from my §5 note) The Key Idea gave no same-hour choice | **Fixed, but caused a new problem** | The line "Add tens, then ones. Or jump past to an easy number, then come back. Either way works." is true and uses the cue's words. But the first paragraph is now 11 short pieces about 4 cases in one block. See **E8-03**. |

**Totals:** 9 Fixed, 2 Fixed but caused a new problem (E7-03, L7-01), 0 Not fixed.

### The fixer's open items 2–4 (`round-7-fixes.md` §6), from the English side

| Fixer's item | My rating | Finding |
|---|---|---|
| 2. Unit 5 also uses "Mia", and its Module Test Yes / No slot can share a sitting with "Is Mia right?" | **Minor.** It's worse than a shared name: both Yes / No items ask whether Mia can **add** ("Can she add 400 and 4?" / "She added her two jumps. Is Mia right?"). | **E8-04** |
| 3. "an easy number" is introduced in the Watch, but the reason ("it ends in 0") comes only in a why reply | **Polish.** "easy" is an everyday word, and the why picks are ungraded. But the vocabulary list says the Watch teaches "it ends in 0", and it doesn't. | **E8-05** |
| 4. When does it end? step 2 opens "{len} minutes is a little less than 1 hour." right after step 1's "{len} minutes is close to 1 hour." | **Minor.** Two phrases for one fact, on lines that are on screen together. English learners read a new phrase as a new idea. | **E8-02** |

## 1. Verdict

**No Blocker and no Major. From the English side, this redesign is done.** Every round-7 English fix went in with the reviewer's wording, and the rendered text is grammatical at every value I drew. Nothing in scope is over 15 words, and the voice reads all the new lines cleanly.

What's left is 4 Minor and 6 Polish findings:
- **Minor:**
  - Check q2 still runs the story into the step.
  - When does it end? uses two wordings for one fact.
  - The Key Idea is one long block.
  - Two "Mia … add" Yes / No items can land in the same Module Test.
- **Polish:** small wording in the why buttons, the replies, the Test review lines and two "first jump" miss lines.

The fixer can take all ten in one pass, or the lead can close the round with them noted.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 2 Get to the Hour (changed parts: names) | Strong (0% over) | Strong | Strong | Strong | Strong | Strong |
| Unit 2 Test | Strong (0%) | Strong | Strong | Strong | Strong | OK (E8-10: review line "It is 12:47." for "When did Kai start?") |
| Unit 3 Watch + Compare box + captions | Strong (0%) | Strong | OK (E8-05) | n/a | Strong | Strong |
| Unit 3 Check | Strong (0%) | Strong | Strong | OK (E8-01) | Strong | OK (q2, E8-01) |
| Unit 3 Practice | Strong (0%) | Strong | Strong | Strong | Strong | OK (E8-02) |
| Unit 3 replies and cue (`waysLogic.ts`) | Strong (0%) | Strong | OK (E8-07) | n/a | Strong | OK (E8-08, E8-09) |
| Unit 3 Key Idea | Strong (no sentence over 9 words) | Strong | Strong | n/a | Strong | Weak (E8-03: 11 pieces, 4 cases, one block) |
| Unit 3 Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Module Test (Units 2–3 slots) | Strong (0%) | Strong | Strong | OK (E8-04) | Strong | OK (E8-10) |

## 3. New findings

### Unit 3: More Than One Way

**E8-01 · Minor · Check q2 runs the story, the cue and the step together**
- **Where:** `units/MoreThanOneWay.tsx:516` (Check q2, first step).
- **Text:** "A game is from 6:12 to 7:48. 48 is more than 12. Jump 1 hour first. What time is it then?" This is one paragraph of 4 sentences, and the story is mixed in with the step.
- **Why it matters:** E7-05 split q1 for this reason. The checklist says "When a fix splits one prompt, search every prompt of the same shape", and q2 is that shape. q3 ("Lena paints … Are both times in the same hour?") and q4 (Mia's story) are one story plus one question, so they're fine.
- **Breaks:** checklist §3 "Story, then step: the step starts its own line (grades 2–5)"; grade-3.md Limits.
- **Rewrite:** "A game is from 6:12 to 7:48." Then a `<br />` and, on its own line: "48 is more than 12. Jump 1 hour first. What time is it then?"

**E8-02 · Minor · When does it end? says one fact two ways on back-to-back steps** (fixer's open item 4; caused by the E7-03 fix)
- **Where:** `units/MoreThanOneWay.tsx:1245` (step 1) and `:1259` (step 2). The Watch tab "When does it end?" caption is at `:79`.
- **Text:**
  - Step 1: "54 minutes is close to 1 hour. Jump 1 hour from 7:53. What time is it?"
  - Step 2: "54 minutes is a little less than 1 hour. How many minutes back from 8:53?"
  - Watch: "53 minutes is close to 1 hour. Jump 1 hour. Then come back."
- **How often:** every When does it end? problem (1 in 4 Practice problems).
- **Why it matters:**
  - Step 1's prompt is still on screen when step 2 opens. A child reads "close to", then "a little less than", about the same 54.
  - "close to" is also the cue for a different way ("Same hour. 28 is close to 30. So jumping past and coming back …").
  - "a little less" is the Key Idea's word for "come back".
- **Breaks:** english-learners.md (one wording for one idea); checklist §3 "Synonyms".
- **Rewrite** (one wording, said once):
  - Step 1: "{len} minutes is a little less than 1 hour. Jump 1 hour from {start}. What time is it?"
  - Step 2: "How many minutes back from {mid}?" Keep the hint "{len} + ☐ = 60." and the miss lines.
  - Watch `:79`: "53 minutes is a little less than 1 hour. Jump 1 hour. Then come back."
  - None of these gives away the back jump.

**E8-03 · Minor · The Key Idea is one block of 11 pieces about 4 cases** (from the L7-01 fix)
- **Where:** `units/MoreThanOneWay.tsx:1315`.
- **Text:** "Look at the minutes first. Same hour? Use only the minutes. Add tens, then ones. Or jump past to an easy number, then come back. Either way works. End minutes more than start minutes? Jump 1 hour first. A little less? Jump 1 hour, then come back. A lot less? Get to the hour."
- **Problems:**
  - Each piece is short, but a child has to hold 4 cases in one paragraph. "A little less?" only makes sense if the reader carries "End minutes … start minutes" across two other sentences.
  - "Add tens, then ones." on its own reads as an order for every problem.
  - "Either way works." repeats the next paragraph's "Every way that works gives the same answer."
- **Breaks:** checklist §5 (how much to read before acting; 3rd: about 4 sentences); grade-3.md "What they understand by ear" (a short paragraph).
- **Rewrite:** one line per case (a short list, or one `<p>` each). The cue words stay the same:
  - "Look at the minutes first."
  - "Same hour? Use only the minutes. Add tens, then ones, or jump past and come back."
  - "End minutes more than start minutes? Jump 1 hour first."
  - "End minutes a little less? Jump 1 hour, then come back."
  - "End minutes a lot less? Get to the hour."
  - "A jump back takes away. Every way that works gives the same answer."

**E8-06 · Polish · Two "first jump" miss lines still don't say the next move** (same kind as E7-10 part 4)
- **Where:**
  - `MoreThanOneWay.tsx:820` (Practice, second jump; real: "15 is the first jump. Now the second one.", "60 is the first jump. Now the second one.").
  - `:470` (Check q1 way 2, wrong answer 22: "22 is the first jump. Now 5:00 to 5:30.", which has no verb).
- **Rewrite:**
  - `:820`: forward: "`{a}` is the first jump. Now jump from `{mid}` to `{end}`." Back: "`{a}` is the first jump. Now come back from `{mid}` to `{end}`."
  - `:470`: "22 is the first jump. Now jump from 5:00 to 5:30."
  - The step's own prompt already prints these times, so nothing new is given away.

**E8-07 · Polish · "It makes no new ten." is offered when the jump has no ones**
- **Where:** `units/waysLogic.ts:203`.
- **Real text:** "Yes! 60 + 10. No new ten." / "Yes! 60 + 40. No new ten." / "Yes! 13 + 20. No new ten."
- **How often:** in 11,553 of the 48,735 offers (24%), the second jump ends in 0.
- **Problem:** adding 40 adds 4 tens. A child who knows "make a new ten" as regrouping the ones can fairly ask "but 40 is tens!" The line is true only in the regrouping sense.
- **Rewrite:** offer it only when both jumps have ones, using `(w.a % 10) > 0 && (w.b % 10) > 0 && (w.a % 10) + (w.b % 10) < 10`. Update `reasonIsTrue` to match. When the second jump ends in 0, "It only adds." and "an easy number" already cover it.

**E8-08 · Polish · Two buttons about one jump**
- **Where:** `units/waysLogic.ts:202–204`.
- **Real text:** "Its first jump is 10, an easy number. | Its first jump is only 10." on one screen (Get to the hour from :50).
- **How often:** 1,791 of about 60,000 Get to the hour views (about 3%).
- **Rewrite:** when the "nice" reason is offered, drop "smallFirst". Add it to the drop list, or skip the push when `w.a % 10 === 0`.

**E8-09 · Polish · "Yes! No hour to get to. Same hour. …" says the same thing twice**
- **Where:** `waysLogic.ts:205` (reply) followed by `cueLine` `:257–258`.
- **Real text:** "Yes! No hour to get to. Same hour. 22 is 20 and 2. So adding tens, then ones worked well."
- **Rewrite:** make the "same" reply "Yes! Both are in the same hour." and, when the chosen reason is "same", start the cue at the number ("22 is 20 and 2. So …"). The other option is to keep the reply and drop "Same hour." from the cue only after this reason.

**E8-05 · Polish · "an easy number" is used before its reason** (fixer's open item 3)
- **Where:**
  - `diagrams/timeScenes.tsx:530` (Watch "Same hour, jump past": "Same hour. Jump 30, an easy number: 9:23 to 9:53.").
  - Check q3 `MoreThanOneWay.tsx:297` ("30 is an easy number.").
  - The why button "Its first jump is 30, an easy number."
- **Problem:** the vocabulary row says the Watch teaches "(like 30; it ends in 0)". The words "it ends in 0" appear only in a why reply, after the student has picked.
- **Rewrite:**
  - Watch caption: "Same hour. Jump 30: 9:23 to 9:53. 30 ends in 0, so it is easy."
  - Check q3: "30 ends in 0. It is an easy number. Jump 30 from 4:16. What time is it?"
  - Or, if the lead prefers no change to the screens, edit the vocabulary row so it says where "ends in 0" is actually taught.

### Module Test and Unit 2 Test

**E8-04 · Minor · Two "Mia … add" Yes / No items can share a Module Test sitting** (fixer's open item 2)
- **Where:** Module Test slot 10 (`miaQuestion`, Unit 3) and slot 20 (`sameUnitsQuestion`, `WordProblemsWithMassAndVolumeTest.tsx:119`). Both are in every sitting.
- **Real text, same sitting:**
  - "A trip is from 10:53 to 11:26. To find how long, Mia jumped to 11:00, then to 11:26. She added her two jumps. Is Mia right?"
  - "Mia has 400 grams of flour and 4 liters of milk. Can she add 400 and 4?"
- **Why it matters:** the same person, the same verb and the same Yes / No shape show up 10 questions apart. A child can carry the first answer over ("Mia was right to add") into a question about units.
- **Breaks:** checklist §3 "Story pools" (a named checker keeps one role); english-learners (one name, one role).
- **Rewrite:** rename Unit 5's Mia to a name no MG7 Time unit uses, for example "Jada" (check the lab first). Do it everywhere in Unit 5 so Practice and the Test match: `WordProblemsWithMassAndVolume.tsx:205, :234, :652, :696` and `WordProblemsWithMassAndVolumeTest.tsx:89, :119`.

**E8-10 · Polish · The Test review says "It is 12:47." for "When did Kai start?"**
- **Where:** the `timeStep` default explain (`common.tsx:31`, "It is {time}.").
- **Used by:**
  - Unit 2 Test `startTimeQuestion` and `endTimeQuestion` (`ElapsedTimeAndIntervalsTest.tsx:30, :56`);
  - Unit 3 Test `endPastQuestion` (`MoreThanOneWayTest.tsx:70`);
  - Module Test slots 6 and 8.
- **Real text in the Test review:** "Kai painted for 38 minutes. Kai stopped at 1:25. When did Kai start?" → "It is 12:47." Also "A show ended at 8:12. … When did it start?" → "It is 7:52."
- **Problem:** the question asks when something started. "It is" answers "What time is it now?". Practice already says it right: "Noor is done at 11:05." (`MoreThanOneWay.tsx:1275`).
- **Rewrite:** pass an `explain` in these question makers:
  - "`{who}` started at `{time}`."
  - "The show started at `{time}`."
  - "`{who}` is done at `{time}`."
  - The time-line version ("Start at 12:53. Jump 23 minutes. What time is it then?") can keep "It is 1:16."

## 4. What's working well

- The cue is now true and uses one wording on every screen. Each reply names the fact its button named, and no rendered draw offered a false reason.
- The new miss lines say the move, not the story person: "That adds the back jump. Take it away: 60 − 8." and "How many minutes back from 8:53?"
- Mia's claim ("She took the second jump away from the first.") is clear, and the words never decide the Yes / No.
- Every new line sounds right through `speakableText()`: "55 plus blank equals 60.", "60 minus 8", "4 44 is before 5 o'clock."
- No sentence in scope is over 15 words, and the median longest sentence in a task is 6 words.

## 5. Out of my lane

- The "Tens, then ones" cue fact "24 is 20 and 4" is true, but every two-digit length is tens and ones. "28 is 20 and 8" is just as true on a Jump past trip, so the "So …" doesn't really give a reason to choose. A fact that does tell the two same-hour ways apart, in the same shape as "28 is close to 30", would be "24 is close to 20". It is true for every draw, since the ones are 1–4. That is a teaching call: the lead approved the current wording in round 7.
- The Two ways pair for a "Get to the hour" trip sometimes shows Jump past with a big back jump ("11:47 is past 11:06. Come back 41 minutes."). The English is fine. Whether that comparison helps is a curriculum question.

## 6. Guideline gaps (proposed; I didn't edit the files)

- **checklist.md §3 "Synonyms":** add "A cue phrase for one fact ('a little less than 1 hour') is used on every step and caption of that problem kind. Don't follow 'close to' with 'a little less than' about the same number on the next step. (From MG7 Time round 8, E8-02; grades 2–5.)"
- **checklist.md §3 "Also check … MG7":** add "A Test review explain for a time answer names the event ('Kai started at 12:47.'), not 'It is …', unless the question asks what time it is. (From MG7 Time round 8, E8-10; grades 1–5.)"
- **checklist.md §3 "Story pools":** add "A named checker ('Is Mia right?') keeps that name for one role in the whole lab. Another unit's story person in the same Module Test uses a different name. (From MG7 Time round 8, E8-04; all grades.)"

## 7. What I couldn't check

- Real iPad voices. I read `speakableText()` output, not audio.
- Live layout and timing. I rendered the text with `react-dom/server`, so I can't see where the Key Idea wraps or how the Check q2 line break looks. The fixer should take a screenshot after E8-01 and E8-03.
- Real students.
