# MG7 Time, Measurement & Data: round 8 fixes (elapsed-time redesign, final round)

- **Date:** 2026-12-07 · **Fixer** · Input: `round-8-merged.md` (15 rows, all Fix; L8-01 conditional). Nothing committed.
- **Grade:** 3 (held to `grade-3.md`; read-alone lines also to `grade-2.md`).

## 1. Summary

**15 of 15 rows Fixed** (C8-01…05, E8-01…10 with the two overlaps merged, plus L8-01). 0 Partly fixed, 0 Needs decision, 0 Not fixed. Every reporter wording was used as written.
- **C8-04 / E8-02 (lead: pick one):** I used the **English checker's wording**. "a little less than 1 hour" is said once, in step 1 and the Watch caption. Step 2 is just "How many minutes back from {mid}?".
- **L8-01 (lead: only if true):** **"24 is close to 20" is used.** The brute force found it true for 100,000 of 100,000 Tens, then ones draws. The ones are always 1–4, and the cue's Tens, then ones trips only come from `drawFor("tensOnes")`.
- **No shared file changed.** All edits are in MG7 Time lab files. The vocabulary list was updated.

## 2. Items

Paths are under `MG7/TimeMeasurementAndDataLab/` unless they start with `_planning/`. Line numbers are the files as they are now.

| ID | Status | What changed | Where |
|---|---|---|---|
| C8-01 (lead) | Fixed | **Unit 3:** the Watch sits in a box with `minHeight` 928 px. That is the tallest it gets: the pair with all steps listed at 820 px. At 1180 px it is 882 px, so 928 holds both. **Unit 2 also moved** (520 → 837 px while it played), so it got the same box with 837 px. Timed check: the Check's top stayed the same from 0 to 400 s (Unit 3) and 0 to 300 s (Unit 2), in both orientations. | `units/MoreThanOneWay.tsx:216` (`WATCH_H`), `:717`; `units/ElapsedTimeAndIntervals.tsx:343`, `:351` |
| C8-02 (lead) | Fixed | The Compare box now has the two finished pictures, side by side (Get to the hour 19 + 32, Jump past 60 − 9), as in Check item 2. The pictures scale with the page width, so one fixed height can't match the box. Instead, the placeholder (`CompareWait`) holds the same title and the same two pictures, unseen (`visibility: hidden`, `aria-hidden`, `data-tts-skip`, and in no read-aloud block). It also holds a 196 px block for the measured "Which way?" part, and the dashed "Watch both ways to compare." note covers it all. Measured: placeholder = open box, 524 px at 820 and 541 px at 1180. | `units/MoreThanOneWay.tsx:214` (`LIKE_H`), `:222` `ComparePics`, `:236` `CompareWays`, `:252` `CompareWait`, Explore slot |
| C8-03 / E8-05 | Fixed | Watch caption: "Same hour. Jump 30: 9:23 to 9:53. 30 ends in 0, so it is easy." Check q3 (jump-past visits): "30 ends in 0. It is an easy number. Jump 30 from 4:16. What time is it?" | `diagrams/timeScenes.tsx:531`; `units/MoreThanOneWay.tsx:344` |
| C8-04 / E8-02 (lead: pick one) | Fixed | Step 1: "{len} minutes is a little less than 1 hour. Jump 1 hour from {start}. What time is it?" Step 2: "How many minutes back from {mid}?" (hint "{len} + ☐ = 60." kept). Watch "When does it end?": "53 minutes is a little less than 1 hour. Jump 1 hour. Then come back." | `units/MoreThanOneWay.tsx:1290`, `:1304`, `:79` |
| C8-05 (lead) | Fixed | `timeAnswers` returns the clock-time answers of the step **and** the follow-up. Both `clash` and the "answers" record use it. **Unit 1 Test and Module Test: 0%** (was 1.09% Module). | `units/testKit.ts:57`, `:89`, `:108` |
| E8-01 | Fixed | Check q2: "A game is from 6:12 to 7:48." then a new line "48 is more than 12. Jump 1 hour first. What time is it then?" | `units/MoreThanOneWay.tsx:563-565` |
| E8-03 | Fixed | Key Idea: one `<p>` per case (as Unit 5's Key Idea does): "Look at the minutes first." / "Same hour? Use only the minutes. Add tens, then ones, or jump past and come back." / "End minutes more than start minutes? Jump 1 hour first." / "End minutes a little less? Jump 1 hour, then come back." / "End minutes a lot less? Get to the hour." / "A jump back takes away. Every way that works gives the same answer." | `units/MoreThanOneWay.tsx:1360-1365` |
| E8-04 (lead) | Fixed | Unit 5's "Mia" → **"Jada"** everywhere in Unit 5: Check q (300 g flour / 2 L milk and its follow-up), Practice (2 makers), Test (groups question, `sameUnitsQuestion`). No MG7 lab file used "Jada". Unit 5 pictures carry no names, so pictures and stories still match. Module sittings with 2+ "Mia" questions: **0%**. | `units/WordProblemsWithMassAndVolume.tsx:205, 234, 652, 696`; `units/WordProblemsWithMassAndVolumeTest.tsx:89, 119` |
| E8-06 | Fixed | Practice second jump: "{a} is the first jump. Now jump from {mid} to {end}." Back: "… Now come back from {mid} to {end}." Check q1: "22 is the first jump. Now jump from 5:00 to 5:30." | `units/MoreThanOneWay.tsx:864-865`, `:517` |
| E8-07 | Fixed | "It makes no new ten." is offered only when both jumps have ones and the ones add to less than 10 (`noNewTen`). `reasonIsTrue` uses the same test. | `units/waysLogic.ts:198`, `reasonsFor`, `reasonIsTrue` |
| E8-08 | Fixed | "Its first jump is only {a}." is not offered when the jump ends in 0 (then "an easy number" is offered). | `units/waysLogic.ts:209` |
| E8-09 | Fixed | The "same" reply is now "Yes! Both are in the same hour." After that reason, the cue starts at the number ("28 is close to 30. So …"); new `afterSame` argument to `cueLine`, passed by the Compare box / Check item 2 and the Two ways why step. | `units/waysLogic.ts:211`, `cueLine`; `units/MoreThanOneWay.tsx` `LikeWays`, `whyStep` |
| E8-10 | Fixed | The Test review now names the event: "{who} is done at {time}." (Unit 2 words end time, Unit 3 end-past), "{who} started at {time}." (Unit 2 words start time), "The show started at {time}." (Unit 2 time-line start time). The time-line "What time is it then?" keeps "It is …". Module slots 6 and 8 use these makers. | `units/ElapsedTimeAndIntervalsTest.tsx:30, 56`; `units/MoreThanOneWayTest.tsx:70` |
| L8-01 (lead: only if true) | Fixed | Tens, then ones cue: "Same hour. 24 is close to 20. So adding tens, then ones worked well." (or "… is quick here too."). It is true in 100,000 / 100,000 draws (ones 1–4 only). | `units/waysLogic.ts:266` |

## 3. Changed files

All lab-local. No shared file changed, so no other lab is affected.
- `MG7/TimeMeasurementAndDataLab/units/MoreThanOneWay.tsx`
- `MG7/TimeMeasurementAndDataLab/units/waysLogic.ts`
- `MG7/TimeMeasurementAndDataLab/units/testKit.ts`: lab-local, used by all 7 MG7 Time unit Tests and the Module Test. U1, U2, U3 and Module were re-run.
- `MG7/TimeMeasurementAndDataLab/units/ElapsedTimeAndIntervals.tsx` (Watch height only)
- `MG7/TimeMeasurementAndDataLab/units/ElapsedTimeAndIntervalsTest.tsx` (review lines)
- `MG7/TimeMeasurementAndDataLab/units/MoreThanOneWayTest.tsx` (review line)
- `MG7/TimeMeasurementAndDataLab/units/WordProblemsWithMassAndVolume.tsx`, `…Test.tsx` (Mia → Jada)
- `MG7/TimeMeasurementAndDataLab/diagrams/timeScenes.tsx`: the `nicePast` j1 caption, also seen in Practice pictures for that way
- `_planning/Grade-3/TimeMeasurementAndDataLab/vocabulary.md`: the "an easy number" row now says where "ends in 0" is taught, and the Mia claim wording is brought up to date

## 4. New or rewritten student text

- Watch / any jump-past picture, j1 caption: "Same hour. Jump {a}: {s} to {mid}. {a} ends in 0, so it is easy."
- Watch "When does it end?" cue: "53 minutes is a little less than 1 hour. Jump 1 hour. Then come back."
- Compare box: title "Compare ways: 7:41 to 8:32", then the panel names "Get to the hour" / "Jump past, come back" over the two finished pictures
- Check q2: "A game is from 6:12 to 7:48." / (new line) "48 is more than 12. Jump 1 hour first. What time is it then?"
- Check q3: "30 ends in 0. It is an easy number. Jump 30 from 4:16. What time is it?"
- Check q1 miss (22): "22 is the first jump. Now jump from 5:00 to 5:30."
- Practice second-jump miss: "{a} is the first jump. Now jump from {mid} to {end}." / "{a} is the first jump. Now come back from {mid} to {end}."
- When does it end? step 1: "{len} minutes is a little less than 1 hour. Jump 1 hour from {start}. What time is it?"; step 2: "How many minutes back from {mid}?"
- Key Idea: the 6 lines in the E8-03 row
- Reason reply: "Yes! Both are in the same hour."; cue after it: "{d} is close to {n}. So …"
- Tens, then ones cue: "Same hour. {d} is close to {tens}. So adding tens, then ones worked well." / "… is quick here too."
- Test review: "{who} is done at {time}." / "{who} started at {time}." / "The show started at {time}."
- Unit 5: "Jada has 300 grams of flour and 2 liters of milk. Can she add 300 and 2?", "Jada gets 2 more liters of milk. …", "Jada has {a} grams of …", "Jada has N bags. …"

## 5. Verification

1. `npx tsc --noEmit -p tsconfig.app.json`: **pass** (0 errors).
2. `npx eslint` on the 9 changed TS/TSX files: **0 errors** (24 old react-refresh warnings).
3. `npx vite build`: **pass** (only the old large-chunk and dynamic-import warnings).
4. Test/unit import check: unchanged. The Tests import `waysLogic` / `common` / `testKit`, never a unit file.
5. Brute force (esbuild bundle of the real files; scratch). Results:
   - **Mine (`f8/brute.tsx`):**
     - **L8-01:** "close to {tens}" false 0 / 100,000 (ones seen: 1, 2, 3, 4).
     - **Reasons:** 650,257 offered, 0 false, 0 screens with more than 5 buttons.
       - "no new ten" with a jump ending in 0: 0 of 19,515 (E8-07).
       - "easy number" and "only {a}" together: 0 (E8-08).
       - Old "No hour to get to": 0. Cue after "same" not starting at the number: 0 (E8-09).
     - **Tests:** time answer (step or follow-up) printed in another question, repeated question (engine `questionKey`), repeated trip and minutes answer printed are each **0%** in Unit 1 (100,000 sittings), Unit 2 (30,000), Unit 3 (30,000) and the Module Test (33,333).
       - Module sittings with 2+ "Mia" questions: 0%.
       - Review lines: every start/end question now uses "X is done at / X started at / The show started at" (E8-10).
     - **When does it end?** (5,000): answers before their step 0, wording as agreed 5,000 / 5,000.
     - **E8-06:** 5,958 "first jump" miss lines in 3,000 Two ways problems, all in the new form.
   - **The curriculum checker's round-8 brute (`c8/brute.tsx`, re-run on the new code):**
     - drawFor shared jump 0, equal jumps 0, back jump = total 0, and no draw ran out of tries.
     - samePair 0 / 100,000. Reasons 130,031, 0 false.
     - U3 / U2 / Module (100,000 / 100,000 / 33,333 sittings): repeated q 0%, repeated trip 0%, minutes answer printed 0%, time answer printed 0%.
     - Yes per sitting: always 1 of 2 (U3) and 3 of 6 (Module).
     - Way mix (U3): tensOnes 21.4, nicePast 21.4, past 19.1, hourFirst 19.1, hour 18.9 (unchanged).
     - Its "cue mismatch" count (4,000) only shows that the Tens, then ones wording changed from "{d} is {tens} and {ones}" (L8-01). My brute checks the new line.
     - **Practice: no answer appears before its step.** 600 problems each of Two ways, Any way, Mia, When does it end? and the four Unit 2 kinds. Answers in the text before their step: 0. In the ask picture: 0. In the hint picture: 0. Every kind has a typed step. Every Show me hold is right. ("Hint text has the answer" is the same info-only count as before. Hints may point strongly at the answer.)
     - Mia: P(Yes | "added") 0.496, P(Yes | "took … away") 0.504.
6. `node scripts/english-check.cjs --grade 3` (7 files, 313 strings): **0 over 15 words**. All 17 flags are older accepted lines (Unit 5 "1 points" / "in all", "whole time", "elapsed time", "Stop on the N.").
7. Browser: headless Edge with touch. Harness `pel-sr-ims/wfh-time-f8/` (the real lab shell, guest) on Vite 9988 `--strictPort`. The harness is deleted and Vite is stopped. Fake clock.
   - **Timed check, the top of the Check box:**

     | Unit | Size | Top, 0–120 s | Watch box |
     |---|---|---|---|
     | 3 | 820×1180 | 2151 px, unchanged to 400 s | 928 px |
     | 3 | 1180×820 | 2091 px, unchanged to 400 s | |
     | 2 | 820×1180 | 1418 px, unchanged to 120 s (one 1-px rounding step at 175 s) | 837 px |
     | 2 | 1180×820 | 1344 px, unchanged to 300 s | |

     The Compare box opening moved nothing (placeholder 524 = open 524 px).
   - The first typed box inside the Check moves up 103 px once, when Watch first releases the Check (before it can be typed in). That is the shared Watch-first note, not the Watch.
   - Screenshots (`screenshots/`):
     - `f8_u3_explore_p_{0,45,85,120}s.png`, `f8_u3_explore_l_*`, `f8_u2_explore_p_*`: the held Watch space, the placeholder, and the Compare box with both pictures (120 s).
     - `f8_u3_check_q2.png`: the q2 story line, then the step on its own line.
     - `f8_u3_end_step2.png`: "51 minutes is a little less than 1 hour. Jump 1 hour from 11:48. …" then "How many minutes back from 12:48?"
     - `f8_u3_two_ways_why_same.png`: "Yes! Both are in the same hour. 28 is close to 30. So jumping past and coming back is quick here too."
     - The new Key Idea is in each Unit 3 full-page shot.

   The help ladder was not changed, so it was not walked again.

## 6. Noticed, not fixed

- **Space under short Watch tabs.** Holding the Watch at its tallest leaves a white gap under the shorter tabs: up to ~420 px in Unit 3 and ~400 px in Unit 2 at 820 px. See `f8_u3_explore_p_120s.png` and `f8_u2_explore_p_85s.png`. This was the agreed trade (C8-01). A shared fix would be a `StepCarousel` step list whose height is the longest example's, which would shrink the gap. Not done (no shared change asked).
- **Landscape gap.** In landscape (1180×820), the Unit 3 Watch is 882 px but is held at 928 px, so there is a 46 px gap. Harmless.
- **Narrow screens.** Below iPad width, the held heights would be too small, and the Check could still move a little.
- **Big back jump (English §5 note 2).** A Get to the hour trip is sometimes compared with Jump past using a big back jump ("Come back 41 minutes."). This is a curriculum question for the lead.

## 7. Proposed rules (from the reports; not edited into any rule file)

- (All grades, device; C8-01) Content under an autoplaying carousel holds its place. The carousel area gets a minimum height equal to its tallest example (step list included), measured at the iPad sizes. A Check below must not move while the carousel plays or changes tabs.
- (All grades, Explore; C8-02) A box that refers to one Watch example shows that example's finished picture inside itself. Its placeholder holds the same pictures unseen, so the heights match at any width.
- (All grades, Tests; C8-05) The no-answer-printed check reads the answers of every part of a two-part question (step and follow-up).
- (Grades 2–5; E8-02) A cue phrase for one fact is said once per screen, in one wording, across the steps and caption of that problem kind.
- (Grades 1–5; E8-10) A Test review line for a time answer names the event ("Kai started at 12:47."), unless the question asks what time it is.
- (All grades; E8-04) A named checker ("Is Mia right?") keeps that name for one role in the whole lab. Other units' story people use other names.
