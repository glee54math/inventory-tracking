# MG7 Time, Measurement & Data — English check, round 1

- **Lab:** MG7 Time, Measurement & Data (`MG7/MG7_TimeMeasurementAndDataLab.tsx` + `MG7/TimeMeasurementAndDataLab/`)
- **Round:** 1 (full review: every unit, its Test, the Module Test, the shell)
- **Date:** 2026-12-06
- **Grade assessed:** 3rd (`grade-3.md`), with `grade-2.md` for text a student reads alone. iPad, read-aloud on (TtsProvider in the shell). Typed answers use the iPad keyboard (decision 14).
- **Reviewer:** math-lab-english-checker, working independently of the curriculum checker.
- **How I checked:** I ran `node scripts/english-check.cjs --grade 3 …` (499 strings, 0 sentences over the 15-word limit, 32 flags; I read each flag). I ran every Practice generator 300 times per bucket and printed each unique sentence shape (1,168 shapes, in the scratchpad). I read every unit file, Test file, scene file, `common.tsx`, `graphData.tsx`, `SetClock.tsx` and the shell. I ran `speakableText()` on one sample of each symbol, emoji, time and mixed number the lab uses, and traced `reading.ts` to see how colored spans are spoken.
- **Paths:** file:line paths are relative to `src/pages/math-levels/MG7/TimeMeasurementAndDataLab/` unless they start with `shared/` (= `src/pages/math-levels/shared/`).
- **App click path:** All Levels → MG7 → Time, Measurement & Data → pick the unit tab → Explore (Watch + Check) / Practice (pick the problem type) / Test.

---

## 1. Verdict

**Not ready: 0 Blockers, 10 Majors.** The sentences are short and the stories are well built (0% over the length limit; every word problem is a grade-3 type with the question last). The problems are in **what the voice says**, where three things go wrong:
- Emoji picture-graph icons are silent ("Each ⚽ = 10 votes" is spoken "Each equals 10 votes").
- Colored clock times are spoken in two pieces ("4, 35"; "11, 08").
- Mixed numbers are spoken "2 3 fourths", with no "and".

The other Majors are a few loaded words:
- "has not got to" (MG3 already replaced it).
- "number" meaning two things in one question.
- "times" meaning "how many counts" right beside ×.
- a sign that reads "Heavy? grams".
- color names drawn in the wrong colors.
- one words-only Test item with two "it"s that point at different things.

## 2. Scorecard

Length: the script's "% over the 15-word limit" for that unit's strings (it reports one total; every kind was 0%).

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%) | Strong | OK (unit titles, E1-11) | n/a | Strong | Strong |
| Unit 1 Telling Time | Strong (0%) | Weak ("has not got to", E1-03) | Weak ("number" two ways, E1-02) | OK (words-only items fine) | Weak (split times, E1-01) | Strong |
| Unit 2 Elapsed Time | Strong (0%) | OK (tense mix, E1-17; "Right! He is not right.", E1-18) | OK (end/stop/lasted/took, E1-16) | Strong (end, how long, start unknown: all grade 3) | OK | Strong |
| Unit 3 Volume and Mass | Strong (0%) | OK (passive, E1-13) | Weak ("Heavy? grams" sign, E1-07; needle, L, weigh, E1-19, E1-20) | n/a | OK | Strong |
| Unit 4 Mass/Volume Stories | Strong (0%) | OK (passive, E1-13) | Weak ("6 times", E1-08; "shares … into", E1-21) | Strong (one step, Table 1 + Table 2 types, question last) | OK | Strong |
| Unit 5 Scaled Graphs | Strong (0%) | OK | Weak (color names, E1-10; icons, E1-23) | Strong (one- and two-step "how many more") | Weak (silent emoji, E1-04; ⭐, E1-05) | OK |
| Unit 6 Line Plots | Strong (0%) | Weak ("it … it", E1-09; echo questions, E1-14) | OK | OK | Weak (mixed numbers, E1-06) | OK (quarter inch on the half screen, P) |
| Module Test | Strong (0%) | OK | OK | Strong | Weak (it inherits E1-04, E1-06) | Strong |

---

## 3. All findings

Format: ID · severity · where · exact text (spoken text when it differs) · breaks · rewrite.

### Lab-wide / several units

**E1-01 · Major · Clock times in colored spans are spoken in two pieces, and ":05" as "05"**
- Where: every place a time is written as `<A>{h}</A>:<B>{pad2(m)}</B>`:
  - Unit 1 Check praise `units/TellingTimeToTheMinute.tsx:93, 152, 226, 247` (Q4 "Yes! 11:08.").
  - Practice wrap-ups `:326, 389, 464, 539`.
  - Watch captions and work lines `diagrams/timeScenes.tsx:115, 120, 160, 165`, the last line of every Unit 1 Watch.
- How often: every Unit 1 Watch example, every Unit 1 Practice wrap-up, and 4 Check praise lines. Near-hour "Yes" draws are always :01–:09, so every one of their wrap-ups hits the ":0N" case.
- Text: "It is 11:08." Spoken (traced through `shared/tts/reading.ts:114–127`, which reads each text node by itself): "It is 11: 08". The ":" is a pause, and "08" is read raw, probably "zero eight". The shared `clockWords` ("11 oh 8") never runs because the time is split across spans. A time written in one span is fine ("It is 4:05." → "It is 4 oh 5").
- Breaks: traps §8 ("A number word split into colored spans needs `data-tts-say`"); checklist §3 "How it sounds".
- Rewrite: wrap the colored time in one element with `data-tts-say={timeText(h, m)}`, for example a small `<TimeSay h m>` in `diagrams/kit.tsx` that renders `<span data-tts-say="11:08"><A>11</A>:<B>08</B></span>`, and use it at every location above. This is a shared-voice gap: see Guideline gap G-3.

**E1-02 · Major · "number" means the clock numeral and the count in the same question**
- Where:
  - Unit 1 Check Q2 `units/TellingTimeToTheMinute.tsx:107`: "Count by 5s to the last number the minute hand passed. What number do you stop at?" (answer 20, not 4).
  - Practice "Read to the minute" step 1, `:362`: "Count by 5s to the 4. What number do you stop at?" (answer 20).
  - The code expects the slip: diagnose `:370` "Say the 5s, not the numbers on the clock." and why `:114` "Say the 5s: the 4 is 20."
- How often: every "Read to the minute" draw, plus Check Q2.
- Breaks: traps §1 (one word, two meanings, one sentence). Same issue as MG5 Measurement MME3-02, where "a bare 'Start at 5' could be read as the clock number 5" became "Start at 20 minutes" (`_planning/Grade-2/MeasurementMoneyAndDataLab/vocabulary.md:66`).
- Rewrite:
  - Check Q2: "Count by 5s to the last number the minute hand passed. How many minutes is that?"
  - Practice: "Count by 5s to the 4. How many minutes is that?"
  - Keep the diagnose, reworded: "4 is the number on the clock. Count by 5s to it: how many minutes?"

**E1-03 · Major · "has not got to" (12 places)**
- Where:
  - `units/common.tsx:38`.
  - `units/TellingTimeToTheMinute.tsx:89, 114, 133, 148, 222, 303, 432, 534`.
  - `units/TellingTimeToTheMinuteTest.tsx:78`.
  - `units/MeasuringVolumeAndMass.tsx:77, 176`.
- Text, for example: "The hour hand has not got to 5 yet. The hour is 4." / "The needle has not got to 15 yet."
- Breaks:
  - grade-3.md Grammar (perfect tenses are "not yet").
  - The phrase is British and has a second meaning: "has not got to" = "does not have to".
  - MG3 already replaced it: `_planning/Grade-1/MeasurementTimeAndDataLab/vocabulary.md:43` "Replaces 'has not got to'". MG5 uses "It is not at 4 yet."
- Rewrite (one pattern):
  - "The hour hand is not at 5 yet. The hour is 4."
  - "The minute hand is not at the 5 yet."
  - "The needle is not at 15 yet."
  - "The minute hand is not at the 12 yet." (`:432`, the Test explain).
  - `:534` "That is the next number. The hand is not there yet."

**E1-04 · Major · Emoji icons are silent, so picture-graph sentences lose their subject**
- Where:
  - Unit 5 Check Q3 `units/ScaledGraphs.tsx:219` "Each ⚽ = 10 votes." (spoken "Each equals 10 votes.").
  - `:234` "Does its row end with a whole ⚽ or half a ⚽?" (spoken "…a whole or half a?").
  - Answer buttons `:237–238` "A whole ⚽" / "Half a ⚽" (spoken "A whole" / "Half a").
  - Praise `:244, 261`.
  - Practice `:359` "each 🍎 stands for 5 votes. The Apples row has 3 🍎" (spoken "each stands for 5 votes … has 3").
  - Practice `:377` "Each 🍎 stands for how many votes?", `:381, 383, 397, 573, 610`.
  - Watch key `diagrams/graphScenes.tsx:38–43` "Read the key first. Each 🍎 stands for 5." (spoken "Each stands for 5").
  - Unit 5 Test `units/ScaledGraphsTest.tsx:30`, **words only, no picture**: "each 🌸 stands for 5 votes. A row has 4 🌸. How many votes is that?" (spoken "each stands for 5 votes. A row has 4."). Also `:62`.
- How often: every Unit 5 picture-graph Watch, Check Q3, about half of Practice, 1–3 Test items per sitting, and 1–2 Module Test items.
- Breaks: traps §8 ("Other emoji are silent; check any emoji that carries meaning"); checklist "Word-only answer buttons must be spoken".
- Rewrite: give each icon a spoken name. Change `ICONS` in `units/graphData.tsx:13` (and the copy at `ScaledGraphsTest.tsx:16`) to `{ icon, one, many }` (🍎 apple/apples, ⚽ ball/balls, 🌸 flower/flowers, 🐟 fish/fish). Then either:
  - Write the word next to the emoji: "Each apple 🍎 stands for 5 votes. The Apples row has 3 apples."
  - Or put `data-tts-say="apple"` on the emoji span.
  - Buttons: "A whole ball ⚽" / "Half a ball ⚽".

**E1-05 · Major · ⭐ used as a graph picture: "Each ⭐ is 5" is spoken "Each star is 5" in the wrap-up**
- Where: `units/graphData.tsx:13` (`ICONS` starts with ⭐), `units/ScaledGraphsTest.tsx:16`; wrap-up `units/ScaledGraphs.tsx:610` "Each ⭐ is 5. The graph matches the table." This also shows after "Solved, with help.", when no star was earned.
- How often: about 1 in 5 picture-graph draws, in Practice, Tests and the Module Test.
- Breaks: Mr. Lee's "Honest stars" rule (only show or say ⭐ when a star is actually earned); traps §8 (⭐ is spoken "star").
- Rewrite: take ⭐ out of both icon lists (use 🙂 or ● "dot"), and keep the wrap-up as "Each apple 🍎 is 5. The graph matches the table."

**E1-06 · Major · Mixed numbers are spoken "2 3 fourths", with no "and" (shared)**
- Where: `shared/components/MathText.tsx:80`. `StackedNumber`'s `data-tts-say` is `"2 3/4"`, which `speakableText` turns into "2 3 fourths". Its own `aria-label` (`spokenFraction`) says "2 and 3 fourths".
- Lab text that reaches it:
  - `Len` (`diagrams/kit.tsx:90`) in Unit 6 Check `units/LinePlotsWithFractionalData.tsx:126, 154, 179, 219`.
  - Practice `:420, 432, 469, 470, 510, 522, 547, 551`.
  - Test prompts written as "2 3/4" (`units/LinePlotsWithFractionalDataTest.tsx:73, 82, 101, 102`).
  - Spoken examples: "How many crayons are 2 3 fourths inches long?"; "Is 2 2 fourths the same mark as 2 and one half?"; Test "…the same mark as 2 one half inches?"
- The Watch captions are fine: they pass `speak: lenWords(q)` ("2 and 3 fourths").
- How often: almost every Unit 6 Check, Practice and Test item, and 4 of the 5 Unit 6 Module Test items.
- Breaks: traps §8 ("1/4" → "one fourth"); checklist "How it sounds". A listener can hear "two three-fourths" as 23 fourths, or as 2 × 3/4.
- Rewrite (shared, one line): when `hasWhole`, set `data-tts-say={spokenFraction(n, d, w)}` (the same as the `aria-label`). Or teach `mathSpeech.ts` to say "W and N/D" for a whole number followed by a fraction. Log it in `SHARED_FIXES_LOG.md`; MG10 and later labs with mixed numbers gain too.

**E1-08 · Major · "times" means "how many counts" right beside "×" (spoken "times")**
- Where:
  - Share Watch `diagrams/storyScenes.tsx:138`: "Again and again. Count by 3s to 18: 3, 6, 9, 12, 15, 18. That is 6 times." It sits under "3 × ☐ = 18", which is spoken "3 times blank equals 18".
  - Unit 4 Check Q3 showText `units/WordProblemsWithMassAndVolume.tsx:184`.
  - Share hint `:494` "Count by 3s to 18. How many times?" and showMe `:495`.
  - Equal-groups hint `:448` "Count by 4s, 3 times."; Check Q2 nudge `:157`.
  - Unit 5 why lines `units/ScaledGraphs.tsx:123` "Count by 5s, 6 times.", `:142`, `:397`.
- How often: every Share and Equal-groups Practice problem and the Share Watch tab.
- Breaks: grade-3.md Watch for: "'Times' also means occasions. That sentence in a multiplication lab is a trap." In the Share tab, "6 times" is also the answer, so "3 times 6" and "6 times" get mixed up.
- Rewrite:
  - Watch: "Count by 3s to 18: 3, 6, 9, 12, 15, 18. You said 6 numbers. Each jug gets 6 liters." (and drop "Again and again.").
  - Share hint: "Pour 1 liter in each jug. Count by 3s to 18. How many numbers did you say?"
  - Groups hint: "Count by 4s. Say 3 numbers: one for each bag."
  - Unit 5 why: "Count by 5s: one number for each apple."

**E1-11 · Minor · Unit titles use words the lab never teaches. Needs Mr. Lee's decision**
- Where (titles are spoken by "Read the tab names" and on the home "Continue:" button):
  - Unit 2 `units/ElapsedTimeAndIntervals.tsx:652` "Elapsed Time and Time-Interval Word Problems".
  - Unit 3 `units/MeasuringVolumeAndMass.tsx:522` "Measuring and Estimating Liquid Volume and Mass".
  - Unit 4 `units/WordProblemsWithMassAndVolume.tsx:627` "One-Step Word Problems with Masses and Volumes".
  - Unit 5 `units/ScaledGraphs.tsx:629` "Scaled Picture Graphs and Bar Graphs".
  - Unit 6 `units/LinePlotsWithFractionalData.tsx:574` "Line Plots with Fractional Measurement Data", and goal `:575` "to the nearest fourth inch".
- The lab teaches "how heavy" and "how much it holds" in place of *mass* and *liquid volume* (vocabulary list: "No 'liquid volume' in student text"). "Scaled" also clashes with the weighing "scale" of Unit 3. Unit 3 has no estimating items.
- Breaks: checklist §3 Untaught words ("Titles count"). grade-3.md lists *mass, liquid volume, elapsed time* as new 3rd-grade words, so teaching them is allowed. This is a plan choice, which is why it needs a decision.
- Option A (my recommendation, text only): plain titles.
  - Unit 2 "How Long? Time on a Time Line".
  - Unit 3 "Liters, Grams and Kilograms".
  - Unit 4 "Stories About Grams, Kilograms and Liters".
  - Unit 5 "Graphs Where Each Picture Is More Than 1".
  - Unit 6 "Measure to a Fourth Inch, Then Make a Line Plot".
  - Goal: "Measure to the closest fourth inch."
- Option B: keep the standard words and teach each once with a Watch caption, for example Unit 3 tab 3: "How heavy a thing is: its mass. How much water it holds: liquid volume." That puts two new words on one screen, so the second would go in Unit 4.

### Unit 1 — Telling Time to the Minute

(E1-01, E1-02 and E1-03 above are mostly Unit 1.)

**E1-24 · Minor · "Turn the hands" when the student taps buttons**
- Where:
  - Practice prompt `units/TellingTimeToTheMinute.tsx:508` "Turn the hands to show 4:07. Then tap Check."
  - Check Q4 `diagrams/SetClock.tsx:126` "Turn the hands, then tap Check."
  - Watch `diagrams/timeScenes.tsx:152` "Turn the minute hand."
- The widget has −5 / −1 / +1 / +5 and ± 1 hour buttons, not draggable hands (round-0 open item 3).
- Breaks: checklist "Text vs. picture".
- Rewrite: "Tap + 5 and + 1 to move the minute hand. Then tap Check." Keep "turn" in the Watch, since it shows the hand turning.

**E1-25 · Minor · A wrong-answer reason that is false for late minutes**
- Where: `diagrams/SetClock.tsx:32` "The minutes are right. Now the hour hand: it goes just past 4."
- For :40–:57 the hour hand is near the next number, not "just past" this one. The same widget runs in Check Q4, Practice and the Test.
- Breaks: checklist "Fixed reasons inside generators must be true for every draw".
- Rewrite: "The minutes are right. Now tap + 1 hour or − 1 hour to get to 4."

**E1-12 · Minor · Generated plural in Unit 1: "1 minutes after 7:00."**
- Where: near-hour explain `units/TellingTimeToTheMinute.tsx:451` (Yes draws with m = 1).
- Rewrite: `${gap} ${gap === 1 ? "minute" : "minutes"} after ${N}:00.` The other plural slips are listed under E1-12 in Unit 5 and Unit 6 below; it is one finding.

**Polish (Unit 1)**
- P-1 Key Idea `:569` "Is it near the next number? It is still this hour until the minute hand gets to 12." A question inside a rule. → "The hour hand may be near the next number. It is still this hour until the minute hand gets to 12."
- P-2 Clock tags `diagrams/timeScenes.tsx:22–23` "hour hand (short)" (brackets are silent). → "short hand: hour" / "long hand: minutes".
- P-3 Hint `:322, 385` "The short hour hand: which number did it pass?" → "Which number did the short hour hand pass last?"
- P-4 Button aria-labels `diagrams/SetClock.tsx:55, 58, 67` "Minute hand on 5" reads like "the minute hand is on the 5". → "Minute hand forward 5".

### Unit 2 — Elapsed Time

**E1-16 · Minor · Several words for one idea: end / stop / ended; lasts / lasted / took / for N minutes**
- Where:
  - Watch tab labels `units/ElapsedTimeAndIntervals.tsx:46–51` "Ends when?" / "Started when?".
  - Check `:181` "starts … lasts", `:217` "When does the game end?", `:259` "ends … lasted".
  - Practice `:380` "{who} reads at 3:40 for 35 minutes. When does {who} stop?" ("reads at 3:40" means "starts at 3:40").
  - Test `units/ElapsedTimeAndIntervalsTest.tsx:26` "starts reading at … reads for … stop".
  - `:598` / Test `:72` "it took".
- Breaks: english-learners.md ("Several words for one idea in the same unit"); grade-3.md Watch for: "Elapsed time stories pack in several time words. Keep it to one start time and one change."
- Rewrite: use *starts / ends / how long* everywhere.
  - Practice end time: "Lena starts to read at 3:40. Lena reads for 35 minutes. When does Lena end?" (Repeat the name, because the names mix boys and girls.) A friendlier version: "When is Lena done?"
  - Test: the same pattern.
  - Watch tabs: "When does it end?" / "How long?" / "When did it start?" (the Practice labels).
  - "Ben says it took 125 minutes" → "Ben says it is 125 minutes long."

**E1-17 · Minor · Tense mix, and a Test story that starts with "It"**
- Where:
  - Practice start time `units/ElapsedTimeAndIntervals.tsx:525` "Omar paints for 46 minutes and stops at 3:19. When did Omar start?" (present, then past). Test words `ElapsedTimeAndIntervalsTest.tsx:51` is the same.
  - Test time-line version `:51` "It ended at 4:15. It lasted 35 minutes. When did it start?" "It" has no noun.
- Breaks: checklist "Titles and stories: a story is heard before the prompt, so it doesn't start with 'it'".
- Rewrite:
  - "Omar painted for 46 minutes. Omar stopped at 3:19. When did Omar start?"
  - Test: "A show ended at 4:15. The show lasted 35 minutes. When did it start?"

**E1-18 · Minor · "Right! He is not right."**
- Where: hour-60 Practice "No" explain `units/ElapsedTimeAndIntervals.tsx:611`.
- Breaks: checklist "Strategy steps: a right 'No' is praised with 'Right!'". The praise is right, but the next sentence contradicts the sound of it.
- Rewrite: "Right! Ben is wrong. 1 hour is 60 minutes, not 100."

**E1-15 · Minor · Fragment prompts ending "Minutes?"**
- Where: Check Q2 `units/ElapsedTimeAndIntervals.tsx:156` "How long is soccer in all? Minutes?"; Practice `:492` "How long in all? Minutes?"; `:618` "How long did the trip take? Minutes?"
- Breaks: grade-2.md (a read-alone prompt is one clear sentence); the voice asks two questions.
- Rewrite: "How many minutes long is soccer?" / "How many minutes is it in all?" / "How many minutes is the trip?"

**E1-26 · Minor · A Practice title that gives the trap away**
- Where: hour-60 title and type label `units/ElapsedTimeAndIntervals.tsx:594, 673` "1 hour = 60 minutes", over "Ben says it took 125 minutes. Is Ben right?"
- How often: every "1 hour = 60 minutes" Practice problem (one of 4 types).
- Breaks: checklist "Giveaways … title"; "a Practice title asks what its story asks".
- Rewrite: title and label "Is Ben right?"

**E1-27 · Minor · Two false or odd wrong-answer reasons**
- Where:
  - `units/ElapsedTimeAndIntervals.tsx:222` "An hour is 60 minutes. Past 10:60 it is 11:00." There is no 10:60, and it is spoken "Past 10 60".
  - `:318` "Jump back, not on." ("on" is unclear).
- Rewrite:
  - "An hour is 60 minutes. After 10:59 comes 11:00. The hour is 11."
  - "Jump back, not forward."

**Polish (Unit 2)**
- P-5 Check Q1 why `:85, 100` "45 is the stop time's minutes." (a possessive noun phrase). → "45 is in 3:45, the end time. It is not how long."
- P-6 Echo question in the nudge `:99` "20 to 45 is how many?" → "How many minutes from 20 to 45?" (part of the E1-14 pattern).
- P-7 Wrap-ups `:429, 575` "3:40 + 20 + 15 minutes: 4:15" adds minutes to a time with "+". → "3:40, then 20 minutes, then 15 minutes: 4:15."

### Unit 3 — Volume and Mass

**E1-07 · Major · The rule sign reads "Heavy? grams, kilograms", and "heavy" is used two ways**
- Where:
  - Watch tab 3 stage text `diagrams/measureScenes.tsx:203` "Heavy? grams, kilograms. Holds? liters." It stays on screen beside the Key Idea "Light things: grams. Heavy things: kilograms." (`units/MeasuringVolumeAndMass.tsx:530`).
  - The same tab is the picture for Check Q3's unit pick and Q4, and for every "Which unit?" Practice problem.
  - "how heavy" (= mass in general) and "heavy things" (= kilograms) sit side by side: `:210` "Grams are for light things"; `:227` "Grams tell how heavy, not how much it holds."
- How often: every "Which unit?" Practice problem, and Check Q3–Q4.
- Breaks: traps §1 (one word, two meanings in one lab). A student who reads only the sign learns "heavy → grams", which contradicts Check Q3 (a dog → kilograms).
- Rewrite:
  - Sign: "How heavy? grams or kilograms. How much it holds? liters."
  - Keep "Light things: grams. Heavy things: kilograms."
  - For the attribute, always say "how heavy something is" ("Grams and kilograms tell how heavy something is.").

**E1-19 · Minor · "needle" is never taught; "L" appears without being taught**
- Where:
  - Check Q1 `units/MeasuringVolumeAndMass.tsx:70` "What label do you stop at before the needle?"; `:76`; Practice hint `:296`.
  - The Watch names the needle only in its last step (`diagrams/measureScenes.tsx:177`).
  - Bucket answer `diagrams/measureScenes.tsx:58` shows "7 L".
- Breaks: checklist §3 Untaught words; grade-2.md "Short unit names … are new words. Teach each once or write the whole word" (strand `measurement.md`).
- Rewrite:
  - Add to the dial `labels` caption (`measureScenes.tsx:160`): "The red needle points to how heavy it is. Count by 5s on the labels: 5, 10, 15."
  - Bucket answer: "7 liters".
  - Add *needle* and *label* to the vocabulary list.

**E1-20 · Minor · "weigh" (sounds like "way") beside "how heavy"; "how much it holds" used for milk**
- Where:
  - "weigh": Check Q3 `units/MeasuringVolumeAndMass.tsx:205` "Would you weigh a dog in grams, kilograms or liters?"; Practice `:420` "Which unit is best to weigh {thing}?"; Test `units/MeasuringVolumeAndMassTest.tsx:46–49`.
  - "how much it holds" for milk: Unit 4 `units/WordProblemsWithMassAndVolume.tsx:220` (about 2 liters of milk) and `diagrams/storyScenes.tsx:160`.
  - "Liters tell how much." (incomplete): `units/WordProblemsWithMassAndVolume.tsx:207, 583`.
- Breaks: traps §2 homophones (weigh/way); english-learners.md (one word per idea).
- Rewrite:
  - "Which unit tells how heavy a dog is?" (one phrase for mass in the whole lab).
  - For liquids: "Liters tell how much water, milk or juice." For containers: "Liters tell how much it holds."

**E1-13 · Minor · Passive voice (pattern)**
- Where:
  - `units/MeasuringVolumeAndMass.tsx:335` and Test `units/MeasuringVolumeAndMassTest.tsx:42`: "A bucket is labeled by 2s." ("by" can mean who did it).
  - Unit 4 `diagrams/storyScenes.tsx:40` "17 liters are taken away."; `units/WordProblemsWithMassAndVolume.tsx:357` "are taken out"; Test `units/WordProblemsWithMassAndVolumeTest.tsx:35`.
  - Unit 6 `units/LinePlotsWithFractionalData.tsx:25, 81, 334`, `diagrams/rulerScenes.tsx:57` "Each inch is cut into 4 equal parts."
- Breaks: grade-3.md Grammar "Not yet / keep rare: passive voice".
- Rewrite:
  - "The labels on the bucket go by 2s."
  - "Omar takes out 17 kilograms." ("Lena takes out" for liters that don't leak.)
  - "Each inch has 4 equal parts."
  - Keep "leak out" (active).

**Polish (Unit 3)**
- P-8 Test `units/MeasuringVolumeAndMassTest.tsx:34` "How many grams? The small marks go by 10s." Question first. → "The small marks go by 10s. How many grams?"
- P-9 Look-here line `units/MeasuringVolumeAndMass.tsx:25` "Holds: liters." → "How much it holds: liters."
- P-10 Watch pair label `:34` "The bucket and The scale" (capital T). → "The bucket and the scale".

### Unit 4 — Word Problems with Mass and Volume

(E1-08 "times" is mostly Unit 4.)

**E1-21 · Minor · "shares … into", and "That is 3." with no unit**
- Where:
  - Practice `units/WordProblemsWithMassAndVolume.tsx:475` "Kai shares 18 liters of juice into 3 jugs, the same in each."; Check Q3 `:176` "Share 18 liters of juice into 3 jugs"; Test `units/WordProblemsWithMassAndVolumeTest.tsx:54`; Watch `diagrams/storyScenes.tsx:128`.
  - Watch `diagrams/storyScenes.tsx:133` "Pour 1 liter in each jug. That is 3."
- Breaks: grade-3.md Watch for ("Use *divided by* or 'share equally among'"; rewrite table: "Put the same number in each of 4 baskets"). "Share into" mixes "share with" and "pour into".
- Rewrite:
  - "Kai has 18 liters of juice. He pours the same amount into each of 3 jugs. 3 × ☐ = 18. How many liters go in each jug?" ("Kai" is a fixed name, so "He" is safe.)
  - Watch: "Pour 1 liter in each jug. That is 3 liters."

**E1-22 · Minor · Keyword teaching: "How many MORE: take away, not add."**
- Where: Unit 5 `units/ScaledGraphs.tsx:201, 301, 534`; Unit 6 `units/LinePlotsWithFractionalData.tsx:226, 478`.
- How often: the first wrong answer that adds, on every "How many more?" step (Unit 5 compare, Unit 6 compare, Check Q2, Q4).
- Breaks: traps §9 ("'more' means add" style keyword rules break on the next story).
- Rewrite (it names the situation, not the word):
  - "Look at the 2 bars. The longer one goes past the shorter one. That extra part is how many more. 40 − 25."
  - Line plot: "Line up the 2 stacks of X's. Count the extra X's: 4 − 2."

**E1-28 · Minor · A wrong-answer reason that doesn't match the slip**
- Where: Unit 4 Check Q1 `units/WordProblemsWithMassAndVolume.tsx:118`, why 45: "Take away 7 from 42, not 10 − 7." The student did 52 − 7; nothing in the slip is "10 − 7". The same line also uses the reversed-order "take 7 from 42" (traps §3).
- Rewrite: "Start at 42, not 52. 42 − 7." For why 25: "You took away 17 from 42. Take away only 7 more."

**Polish (Unit 4)**
- P-11 Kind showMe `:280` "More joins: put together." → "More comes in: put together."
- P-12 Story `:310` "A box of books has 30 kilograms." → "A box of books is 30 kilograms." (this matches "Each bag is 4 kilograms").

### Unit 5 — Scaled Graphs

(E1-04 and E1-05 above are Unit 5.)

**E1-10 · Major · Color names are drawn in other colors**
- Where: `units/graphData.tsx:18` topic "Color votes" with rows "Red, Blue, Green, Pink". Rows get `ROW_COLORS` by position (`diagrams/graphScenes.tsx:12`: blue, orange, green, pink), so "Red" can be a blue bar with a blue label. Generator sample: "Lena reads the Green bar. She says 1 votes." with Green in row 0, drawn blue.
- How often: about 1 in 4 graph draws (Practice, Tests, Module Test).
- Breaks:
  - Builder "Color words in a story name the colors on screen".
  - checklist "Color words are printed in their own color or plain ink".
  - Combined with E1-12, the bar named "Green" can be blue.
- Rewrite: drop the "Color votes" topic. Or, if kept, color each row by its name (Red #dc2626, Blue, Green, Pink) and never mix it with `ROW_COLORS`. Swap in "Snack votes": Popcorn, Grapes, Crackers, Yogurt.

**E1-23 · Minor · Graph pictures don't fit the topic; "Swim"; votes / students / picked / like**
- Where:
  - `units/graphData.tsx:13–19`: any icon goes with any topic (🍎 for Pets, 🐟 for Fruit). Check Q3 `units/ScaledGraphs.tsx:103, 234` has "Hockey" drawn with ⚽; the Watch SPORT rows `:47–50` give Tennis ⚽.
  - "Swim" is not a sport name (`graphData.tsx:17`): "How many votes for Swim?"
  - One graph is called 4 things: Check Q1 `:116` "How many students picked Apples?", `:160` "She says 5 students like dogs.", `:175` "How many students like Dogs?" Elsewhere it is "votes".
- Breaks: traps §7 (setting); english-learners.md (one word per idea).
- Rewrite:
  - One icon per topic (Fruit 🍎, Pets 🐾, Sports 🏅, Snacks 🍿), named in words as E1-04 says.
  - "Swimming", "Hockey 🏒".
  - Always "votes": "How many votes for Apples?" / "She says Dogs got 5 votes."

**E1-12 (continued) · Minor · Generated plurals in Unit 5**
- Where:
  - Read-bar story `units/ScaledGraphs.tsx:427` "She says 1 votes."
  - Draw showMe/explain `:587, 604, 606` "Plums: 2 is 1 pictures." / "1 squares for 2."
- Rewrite: use `plural(n, "vote", "votes")` (already in `diagrams/kit.tsx:80`), likewise "square/squares" and "picture/pictures".

**Polish (Unit 5)**
- P-13 Draw problem:
  - `:585` "Tap to make the other rows." For bars: "Tap to make the other bars."
  - Hint `:603` "30 counting by 10s: how many 10s?" → "Count by 10s to 30. How many numbers did you say?"
  - Diagnose `:607` "30 is the votes." → "30 is the number of votes."
- P-14 Read-bar story `:427` "She says 25 votes." → "She says Dogs got 25 votes."

### Unit 6 — Line Plots with Fourths of an Inch

(E1-06 mixed-number voice is mostly Unit 6.)

**E1-09 · Major · Two "it"s pointing at different things (words-only Test item)**
- Where:
  - Test `units/LinePlotsWithFractionalDataTest.tsx:31`: "A crayon lined up with 0 goes past 2 and ends 3 fourths after it. How long is the crayon?" This has a reduced relative clause ("lined up with 0"), and the "it" means 2, not the crayon. There is no picture.
  - Practice words version `units/LinePlotsWithFractionalData.tsx:300`: "A crayon is lined up with 0. It goes past 2 and ends 3 fourths after it." The first "it" is the crayon, the second is 2.
- How often: 1 of 10 Unit 6 Test questions; about 3 in 10 Measure Practice draws. Not in the Module Test.
- Breaks: grade-3.md Grammar (relative clauses not yet); traps §6.6 ("Pronouns that point back"). Heard aloud, the item has no picture to fall back on.
- Rewrite (Practice and Test the same):
  - "A crayon starts at 0. The crayon goes past 2. It ends 3 fourths past 2. How long is the crayon?"
  - With r = 1: "It ends 1 fourth past 2."

**E1-14 · Minor · Echo questions (question word in the middle)**
- Where:
  - `units/LinePlotsWithFractionalData.tsx:81` "Each inch is cut into how many equal parts?"
  - `:100` and `:318` "The crayon goes past which whole inch?"
  - `:533` "How many fourths past 2 does the crayon end?"
  - Unit 1 `units/TellingTimeToTheMinute.tsx:526` "The minute hand is just past which number?"
  - Unit 5 `units/ScaledGraphs.tsx:377` "Each 🍎 stands for how many votes?"
  - Unit 2 `:99`, `:234` "1 hour = how many minutes?"
- Breaks: english-learners.md "Echo questions … put the question word first".
- Rewrite:
  - "How many equal parts are in each inch?"
  - "Which whole inch does the crayon go past?"
  - "The crayon ends past 2. How many fourths past 2?"
  - "Which number is the minute hand just past?"
  - "How many votes does each apple 🍎 stand for?"
  - "How many minutes are in 1 hour?"

**E1-12 (continued) · Minor · Generated plurals in Unit 6**
- Where:
  - Watch/Check picture caption `diagrams/rulerScenes.tsx:75` "{w} and {r} fourths" shows "3 and 1 fourths" (Check Q1's last picture, q = 13). The voice is right ("3 and 1 fourth").
  - ShowMe `units/LinePlotsWithFractionalData.tsx:424, 469, 470` "1 X's".
- Rewrite: `${r} ${r === 1 ? "fourth" : "fourths"}`; `${c} ${c === 1 ? "X" : "X's"}`.

**E1-29 · Minor · Brackets are silent in a Test prompt**
- Where: `units/LinePlotsWithFractionalDataTest.tsx:46` "Make a line plot of these crayon lengths (inches): 1 1/4, 2, …" (spoken "crayon lengths inches:").
- Breaks: traps §8 "Brackets are silent".
- Rewrite: "Make a line plot of these crayon lengths. They are in inches: 1 1/4, 2, …"

**Polish (Unit 6)**
- P-15 Check Q4 why `:226` "4 is the crayons at 2 and 3 fourths." → "4 crayons are 2 and 3 fourths inches long. Take away the other count."
- P-16 Key Idea `:580` "Find the whole inch it passes." ("it" has no noun). → "Line up the end of the crayon with 0. Find the last whole inch it passes."
- P-17 Screen load: the half step `diagrams/rulerScenes.tsx:85` adds "1 fourth inch: we also say a quarter inch." to the "2 fourths = 1 half" step, so a new word and a new idea share one screen (checklist §5). Move the quarter-inch line to the `parts` step (`:57`), where fourths are named.
- P-18 Compare prompts `:219, 469–470` and Test `:82` "How many more crayons are 2 3/4 inches than 3 1/2 inches?" → "…are 2 3/4 inches long than 3 1/2 inches long?"
- P-19 Tab/type label "More and in all" (`:28, 50, 459, 591`). → "How many more? How many in all?"

### Shell

**Polish**
- P-20 Home text `MG7/MG7_TimeMeasurementAndDataLab.tsx:96` "Read scales in liters, grams and kilograms." A bucket isn't a scale. → "Read buckets in liters and scales in grams and kilograms."

### Vocabulary list

**E1-30 · Minor · `_planning/Grade-3/TimeMeasurementAndDataLab/vocabulary.md` is out of date**
- Missing: *needle*, *label* (Unit 3), *votes* (no picture teaches it), *weigh* (or remove the word per E1-20), the Unit 2 phrases *starts / ends / lasted*.
- Wrong:
  - Unit 5 row says the Watch line is "Each ⭐ stands for 5"; the Watch uses 🍎.
  - The Unit 2 heading is "Elapsed Time"; the unit title is longer.
  - The Unit 1 "set the hands" row says buttons; the text says "Turn the hands" (E1-24).
- Fix: update it along with the fixes above.

---

## 4. What's working well

- **Length:** 0 of 499 sentences over the grade-3 limit; the median longest sentence is 5–7 words.
- **Story structure:** every story is one or two steps, in time order, with the question last. The types are all allowed in grade 3: end time, how long, start unknown (Table 1), equal groups and group size unknown (Table 2), and how-many-more from graphs.
- **No later-grade structures:** no "times as many", no ÷ or "divide" (decision 1), no "remainder".
- **Yes/No items** all have follow-ups, a right "No" gets "Right!", and Test Yes/No slots are balanced.
- **Spoken overrides** are used well in the Watch: "Count by fives", "2 and 3 fourths inches" (`lenWords`).
- **Watch captions** follow one pattern ("Count by 5s … Then count on by 1s …") across the clock, the bucket, the dial and the graphs. The same move with the same words is a real help for English learners.
- **Stories name things first** and use fixed, easy names. Fractions are always stacked.

## 5. Out of my lane (for the curriculum checker)

- Unit 3 "Which unit?" reads a 10-liter bucket for "a bathtub" or "a fish tank" (wrap-up "A bathtub: 5 liters"), and a 500-gram dial for "an egg" at 110–490 grams. These teach wrong sizes (`units/MeasuringVolumeAndMass.tsx:385–407`).
- Unit 3's title says "Estimating", but no item asks for an estimate (3.MD.2).
- Unit 4: "a pool has 52 liters" is a tiny pool (`units/WordProblemsWithMassAndVolume.tsx:286`).
- Round-0 open items 1 (no half pictures to draw) and 2 (the Test line plot to build still shows fourth labels) are design calls.

## 6. Guideline gaps (proposed, not edited)

Each proposal says where it came from and the grade range I suggest. Mr. Lee: is each one grade-specific, or should the range be wider or narrower?

- **G-1** `math-language-traps.md` §8, new bullet (source: MG7 Time, Measurement & Data, 2026-12-06; proposed scope: all grades): "**Emoji are silent.** A picture-graph icon or any emoji that carries meaning gets a spoken name (`data-tts-say`, or the word beside it: 'Each apple 🍎 stands for 5'). Never use ⭐ as a picture or graph icon: it is the reward symbol (Honest stars)."
- **G-2** `grade-3.md` → Math words (source: MG7 TMD Unit 6, 2026-12-06; scope: grades 3 only, 4+ already have the term): "3.MD.4 needs lengths like 2 3/4. Write them as a whole number and a stacked fraction and say them '2 and 3 fourths'; the term *mixed number* stays 4th grade."
- **G-3** `checklist.md` §3 "How it sounds" (source: MG7 TMD Units 1 and 6, 2026-12-06; scope: all grades): "A time or a mixed number split into colored spans (`<A>4</A>:<B>35</B>`) is read one span at a time: '4, 35', '08'. Give the whole thing one `data-tts-say` ('4:35'). Run `speakableText` on a stacked mixed number: it must say 'and'."
- **G-4** `math-language-traps.md` §1 table, new rows (source: MG7 TMD Unit 3, 2026-12-06; proposed scope: grades 2–4):
  - *heavy*: "a heavy thing" vs "how heavy" (mass); say "how heavy something is" for the attribute.
  - *scale*: a weighing scale vs a scaled graph.
  - *needle*: a sewing needle vs a dial pointer; teach it with the picture.
- **G-5** `grade-3.md` → Watch for (source: MG3 vocabulary row 43 and MG7 TMD, 2026-12-06; proposed scope: grades 1–3): "Time words: 'not at 5 yet', never 'has not got to 5' (perfect tense; British 'has got to' = must)."
- **G-6** `grade-3.md` → Watch for, extend the "Times" bullet (source: MG7 TMD Unit 4, 2026-12-06; scope: grade 3): "…including 'Count by 4s, 3 times' and 'That is 6 times' in a skip-count or share picture next to ×. Say 'Say 3 numbers' / 'You said 6 numbers'."

## 7. What I could not check

- **Real iOS voices:** I traced `reading.ts` and ran `speakableText`; I did not hear Safari or iOS speech. E1-01 assumes the voice reads "08" as "zero eight" or "eight" and pauses at the ":"; the exact sound depends on the voice.
- **Text inside the step pictures:** I didn't confirm whether text placed with `sc.txt` (stage labels like "hour hand (short)" and the "Heavy? grams" sign) is read by "Read all". Students still read it, so E1-07 stands either way.
- **Tests and Module Test generators:** I read them; I did not brute-force them (the Practice generators were run 300× per bucket).
- **Real students:** none.
- **Screenshots:** I didn't re-shoot. Round-0 notes the Unit 6 compare screenshot is stale.

---

**Counts:** Blocker 0 · Major 10 (E1-01 to E1-10) · Minor 20 (E1-11 to E1-30) · Polish 20 (P-1 to P-20). Needs Mr. Lee's decision: 1 (E1-11, unit titles: plain words or teach *mass / liquid volume / elapsed*).
