# MG7 Time, Measurement & Data: English check, round 3 (final re-review)

- **Lab:** MG7 Time, Measurement & Data (`MG7/MG7_TimeMeasurementAndDataLab.tsx` + `MG7/TimeMeasurementAndDataLab/`)
- **Round:** 3 (final), re-review. Two questions: did round 2's fixes work, and did any fix (English or curriculum) add a new problem?
- **Date:** 2026-12-06
- **Grade assessed:** 3rd (`grade-3.md`), with `grade-2.md` for text a student reads alone. iPad, read-aloud on.
- **Inputs:**
  - `round-2-merged.md` and `round-2-fixes.md` (the lead's calls are marked there);
  - my `round-2-english.md`;
  - `screenshots/round-2/`;
  - the vocabulary list.
- **Mr. Lee is away.** Items that need a call are marked **Lead's call**.
- **Reviewer:** math-lab-english-checker, working independently of the curriculum checker.
- **How I checked:**
  - **Script:** `node scripts/english-check.cjs --grade 3`. It found 603 strings, 0 over the 15-word limit and 42 flags. I read every flag. All 42 are false alarms: "N" plurals in ranges that never reach 1, "whole" as a math word, and "in all".
  - **Generator harness** (`scratchpad/tmd-r3e/gen.tsx`, my round-2 harness run again):
    - every Practice type 800 times;
    - every Unit Test and the Module Test, 300 sittings each;
    - 3,000 bar-graph pictures.
    - It printed each sentence and its spoken form (`data-tts-say`, `data-tts-skip`, `speakableText()`), and flagged "1 liters"-type plurals, decimals, perfect tenses and voice slips. It found **0 flags in student text.**
  - **Caption script** (`scratchpad/tmd-r3e/caps.tsx`): it printed every caption of the Unit 4 story pictures, the dial and the units card at their smallest values (1). This is where the new plural slips are (E3-46).
  - **Code:** I read every changed file listed in `round-2-fixes.md`.
  - **Screenshots:** I looked at `u3-check-q4` and `u4-story-title`.
- **Paths:** file:line paths are under `src/pages/math-levels/MG7/TimeMeasurementAndDataLab/`.
- **App click path:** All Levels → MG7 → Time, Measurement & Data → pick the unit → Explore (Watch + Check) / Practice (pick the problem type) / Test.

---

## 0. Status of round 2's English fixes

**24 items** (the 21 round-2 English items and 3 round-1 leftovers): **23 Fixed · 0 Not fixed · 1 Fixed, but caused a new problem.**

| ID | Status | Notes |
|---|---|---|
| E2-31 bar caption "3.5 squares", "1 squares" | Fixed | Captions now read "3 whole squares and half a square. Each square is 10." and "1 square, but each is 5." The harness found 0 decimals and 0 "1 squares" in 3,000 pictures. |
| E2-32 Check Q4 dial printed "kilograms" | Fixed | The ask frame has no unit word (screenshot `u3-check-q4`), and the words are "Which unit tells how heavy it is?". A leftover giveaway in the Show me text is new item E3-43. |
| E2-33 "1 more liters of milk" | Fixed | The Test and Practice now say "She gets 1 more liter of milk." |
| E2-34 "how much it holds" said of milk | Fixed | The pick is now "Which one tells the liquid volume?", and the caption is "Liters tell how much milk, water or juice." The Yes/No Show me says "how much water, milk or juice" (word order only; fine). |
| E2-35 compare questions with nothing to compare against | Fixed | Both listed sentences are fixed. A third sentence of the same kind was missed (by me in round 2): see E3-44. |
| E2-36 perfect-tense hint | Fixed | "Is the minute hand past the 12?" |
| E2-37 "…inches long than … inches long?" | Fixed | |
| E2-38 title and passive story | Fixed | "On the middle mark?"; "A crayon starts at 0 on a ruler." |
| E2-39 false hint at 12 o'clock | Fixed | |
| E2-40 story sizes | Fixed | Tubs, a water tank, a cart, a farm stand and the school party. The Test uses one new verb ("leak out"): P-32. |
| E2-41 "wading" | Fixed | "a small pool". |
| E2-42 + E1-30 grams hint; vocabulary list | Fixed | `vocabulary.md` now has difference, heavier / lighter, fewer, container, about and liquid volume, and says "Q4 bottle → kilograms". |
| P-21, P-22, P-24, P-25, P-26, P-27, P-28 | Fixed | |
| P-23 set-clock wrong line | **Fixed, but caused a new problem** | "Tap + 5 to count by 5s. Then tap + 1." is false when the student has gone past the time: E3-45. The fixer flagged this in "Noticed, not fixed". |
| P-29 Unit 4 Key Idea | Fixed | One line per kind. A small mismatch with the Compare hint is P-30. |
| E1-20 (leftover) | Fixed | |
| P-18 (leftover) | Fixed | |
| E1-12 generated plurals (leftover) | Fixed | All student text is now right. Picture captions still have "1 liters" and "1 kilograms": E3-46 (new; captions were not in the harness before). |

---

## 1. Verdict

**Ready on English: 0 Blockers, 0 Majors.** Round 2's fixes worked: no decimals, no "1 squares", the Check Q4 dial no longer prints its answer, and every compare question in the Test kind items says "than …". What is left is four Minor slips: three come from the fixes, and one is a phrase I missed in round 2. None of them stops a student who knows the math.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Telling Time | Strong (0%) | OK (E3-45, wrong-answer line) | Strong | n/a | Strong | Strong |
| Unit 2 How Much Time Passed | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 How Heavy? | Strong (0%) | OK ("1 kilograms" caption, E3-46) | Strong | n/a | Strong | OK (Show me gives the follow-up, E3-43) |
| Unit 4 Stories | Strong (0%) | OK (caption plurals, E3-46) | Strong | OK (E3-44) | Strong | OK (Key Idea has 7 lines but reads well) |
| Unit 5 Graphs | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 6 Line Plots | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Module Test | Strong (0%) | Strong | Strong | OK (inherits E3-44) | Strong | Strong |

---

## 3. All findings (new this round)

New IDs follow on from round 2's last ID (E2-42, P-29).

### Unit 3: How Heavy? How Much Does It Hold?

**E3-43 · Minor · The Check Q4 Show me says the follow-up's answer**
- **Where:** `units/MeasuringVolumeAndMass.tsx:213`.
  - The pick's `showText` is "A scale shows how heavy. A big bottle of water is about 1 kilogram."
  - The next step asks "About how many kilograms is the bottle?" (answer 1).
  - The `showPicture` (`:209`) plays the units card from grams to kilograms, so it also ends on the bottle's tag "about 1 kilogram" (`diagrams/measureScenes.tsx:219, 224`).
- **How often:** every student who misses the pick twice.
- **Breaks:**
  - checklist §3 "Praise and explain giveaways": a line left on screen must not say the next step's answer.
  - It is the same problem round 2 fixed in the Look here line (C2-26), still present in the Show me.
- **Rewrite:**
  - `showText`: "A scale shows how heavy. Heavy things: kilograms."
  - The picture: **Lead's call.** One option is to play the units card only to its grams frame and the rule lines, without the bottle. The other is to accept it, because the Watch already teaches "about 1 kilogram". This part overlaps the curriculum lane.

**E3-46 · Minor · Picture captions say "1 liters" and "1 kilograms"** (Units 3 and 4; caption script)
- **Where and exact text:**
  - `diagrams/measureScenes.tsx:187, 190` (`dialFrames` read frame and answer tag): "The needle is at 1. 1 kilograms." This is the Check Q4 follow-up picture (`q4b`, a reading of 1), which **every student** sees when that picture plays to the reading.
  - `diagrams/storyScenes.tsx:189` (`unitsTrapFrames` ask frame): "300 grams and 1 liters."
    - Shown in "Same units?" No draws when the milk or juice is 1 liter (1 in 4 No draws).
  - `diagrams/storyScenes.tsx:33, 74` (`joinFrames`): "Start with 1 liters." and "1 more liters join. Put together: 2 + 1."
    - Shown in the "Same units?" No follow-up picture (`joinFrames(b, more)`, b 1–4, more 1–5: about 2 in 5 No draws).
- **Breaks:** checklist §3 "Generated plurals"; "Also check (2026-12-04)": unit words have a singular case.
- **Rewrite:** use `plural()` from `diagrams/kit.tsx` in each caption:
  - `` `${value} ${plural(value, unitOne, d.unit)}` `` gives "1 kilogram";
  - `` `${b} ${plural(b, "liter", "liters")}` `` gives "300 grams and 1 liter.";
  - "Start with 1 liter.", "1 more liter joins."
  - The verb must agree too: "1 more liter **joins**" / "3 more liters join".

### Unit 4: Stories About Mass and Liquid Volume

**E3-44 · Minor · "How many more liters does the fish tank hold?" (nothing to compare against)**
- **Where:**
  - Practice `units/WordProblemsWithMassAndVolume.tsx:578`: `How many more liters does ${bn} hold?`
  - Test `units/WordProblemsWithMassAndVolumeTest.tsx:76`: the same sentence. The Module Test uses this slot if it imports `compareQuestion`.
- **Text (harness):** "The fish tank holds 89 liters. The bucket holds 7 liters. How many more liters does the fish tank hold?"
- **How often:**
  - Practice: about 1 in 4 Compare draws.
  - Test: 2 in 5 sittings (the liters pairs).
- **Breaks:**
  - traps §4 (comparison sentences); grade-3.md Word problems (the question asks for one thing).
  - It can be heard as "How many liters does the fish tank hold?", and the answer to that (89) is in the story. It is the same pattern as E2-35, where the dog question was fixed with "than the cat".
- **Rewrite:** `How many more liters does ${bn} hold than ${sn}?`, for example "How many more liters does the water tank hold than the big jug?" (13 words). Use it in Practice and the Test.

### Unit 1: Telling Time to the Minute

**E3-45 · Minor · The set-clock wrong line is false when the student went past the time** (from P-23)
- **Where:** `diagrams/SetClock.tsx:35` `setWhy` (the last line): "Tap + 5 to count by 5s. Then tap + 1." It is used by Unit 1 Check Q4 (`:113`) and Practice "Set the hands" (`:146`).
- **Example:** the target is 7:23 and the clock shows 7:45. The line says to tap + 5, but the student must tap − 5.
- **How often:** every wrong Check where the minutes are past the target in a different group of 5. This is a common overshoot when tapping + 5 quickly.
- **Breaks:** checklist "Fixed reasons inside generators must be true for every draw".
- **Rewrite:**
  - `mm > m ? "Too far. Tap − 5 to go back by 5s. Then tap + 1." : "Tap + 5 to count by 5s. Then tap + 1."`
  - Going back by 5s from any reading lands in the right group of 5 below the target, so "then tap + 1" stays true.

### Polish (new)

- **P-30** The Compare kind hint `units/WordProblemsWithMassAndVolume.tsx:292`, "Does it ask how much bigger one is than the other?", shows over stories that ask "How much **lighter** is the cat?" or "How much **less** does the bucket hold?".
  - Use the Key Idea's words: "Picture it. Does it ask how far apart the two amounts are?"
- **P-31** The Put together Show me (`:298`), "More comes in: put together.", is not true for the two-tub and farm-stand stories (nothing comes in). The hint was changed in round 2, but this line was not.
  - Rewrite: "Both amounts go together: put together."
- **P-32** The Test kind item (`units/WordProblemsWithMassAndVolumeTest.tsx:88`) says "16 liters **leak out**". Practice and the Check use "drain out" (english-learners.md: one phrase for one idea).
  - Rewrite: "A tank has 52 liters. 16 liters drain out. How many liters are left?"
- **P-33** The Unit 6 "On the middle mark?" follow-up Show me on Yes (`units/LinePlotsWithFractionalData.tsx:550`) reads "Past 4, then 2 fourths. 1 half is 2 fourths: 4 and 2 fourths inches." The colon makes "2 fourths: 4 and 2 fourths" sound like one thing.
  - Rewrite: "Past 4, then 2 fourths: 4 and 2 fourths inches. 1 half is 2 fourths."

---

## 4. What's working well

- **Length:**
  - 0 of 603 strings are over the limit.
  - The median longest sentence is 4–7 words.
  - The new Unit 4 stories are 2–3 short sentences with the question last.
- **The voice:**
  - The harness found 0 "question mark", "what number" or bare "?" in spoken text.
  - Every "= ☐" says "blank".
  - Mixed numbers say "and".
- **Every Unit 4 Test kind story now ends with its own question.** All compare questions there say "than …".
- **Unit 3 "Which unit?"** questions all use one frame: "Which unit tells how heavy … is?" or "… how much … holds?". "How much it holds" is now kept for containers.
- **Unit 5 bar captions:** "whole squares and half a square" matches Lena's follow-up word for word.

## 5. Out of my lane (for the curriculum checker)

- **Unit 6 "On the middle mark?":** the Yes/No Show me counts the fourths ("Count the fourths past 3: 1, 2, 3."), which is the follow-up's length. It shows only after misses, but it stays above the follow-up.
- **E3-43's picture:** the Check Q4 Show picture ends on "about 1 kilogram", the follow-up's answer.
- **Unit 4 Test kind items:** they now hold two questions in one prompt ("How many kilograms in all? What kind of story is it?"). I read them as clear, because the buttons are kinds. Check on the screen that students answer the kind, not the total.

## 6. Guideline gaps (proposed, not edited)

- **G-9** For `checklist.md` §2 "Collect every sentence", add this line:
  - "Run picture captions (scene `snap` text and answer tags) at the value 1, not only the step text. A caption is read aloud like any sentence."
  - Source: MG7 Time, Measurement & Data, round 3: "1 liters" and "1 kilograms" in the story and dial captions, 2026-12-06.
  - Proposed scope: all grades.
  - It overlaps G-7 from round 2 (still waiting for Mr. Lee).

## 7. What I could not check

- **Real iOS speech:** I worked out the spoken text with `speakableText()` but did not listen to it in Safari.
- **Whether "Read all" reads stage text placed with `sc.txt`** (the dial's answer tag).
- **New screenshots:** I took none. I used the fixer's round-2 screenshots and the caption script.
- **Real students:** none.

---

**Counts (new findings):** Blocker 0 · Major 0 · Minor 4 (E3-43, E3-44, E3-45, E3-46) · Polish 4 (P-30 to P-33).
**Round 2 status:** 23 Fixed · 0 Not fixed · 1 Fixed, but caused a new problem (P-23 → E3-45).
**Lead's calls:** 1 (E3-43 picture).
