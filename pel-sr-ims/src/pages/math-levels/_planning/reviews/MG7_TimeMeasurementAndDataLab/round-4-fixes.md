# MG7 Time, Measurement & Data — round 4 fixes (Mr. Lee's requests, 2026-12-07)

**Summary:** 4 of 4 requests fixed. Nothing left open. One small extra of the same kind as request 3: two more Unit 1 Look heres pointed at the wrong example, and they are fixed too. Not done, as asked: other elapsed-time strategies, and mass/volume units.

Paths are relative to `pel-sr-ims/src/pages/math-levels/`. `L/` = `MG7/TimeMeasurementAndDataLab/`.

## 1. ALL LABS: "Try practice problems" glows and buzzes once the Check is passed

| What | Where |
|---|---|
| New shared button `TryPracticeButton` (`btn primary try-practice`, plus `practice-nudge` while it should glow) | `shared/engine/TryPracticeButton.tsx` |
| New shared hook `usePracticeNudge(tab, passed)` | `shared/engine/practiceNudge.ts` |
| Look: the existing try-me glow (`labTryGlow`) plus a short buzz (`labPracticeBuzz`, a ~0.5 s wiggle every 4 s). Reduced motion: a still glow, no buzz, no pulse. | `shared/styles/lab-base.css:2146-2167` |
| Each shell: 2 imports, one line `const practiceNudge = usePracticeNudge(tab, introSatisfied && !!progress?.introDone);` right after `introSatisfied`, and the button swapped for `<TryPracticeButton onClick={…} nudge={practiceNudge} />` (same click as before). Example: `MG7/MG7_TimeMeasurementAndDataLab.tsx:4-5, 257, 316` | 38 shells (list below) |

**When it glows (my call, written down):** once the Check is passed, until the student opens Practice (with the button or the Practice tab) during that visit to the unit. If a student comes back later to a unit whose Check is already passed, it glows again until they open Practice. The nudge is about moving on, and a returning student may need it too. A unit with no Check never glows. Leaving for the Test tab doesn't stop it. Only opening Practice does.

**Covered (38 shells):** MK1, MK2, MK3, MK4; MG1; MG2; MG3; MG4; MG5 ×5 (Even/Odd, Extending, Measurement/Money, Place Value, Shapes); MG6 ×3 (Area, Fractions, Place Value & Fluency); MG7 ×4 (Division, Multiplication, Quadrilaterals, Time); MG8 ×5 (Angles, Factors, Lines/Angles, Multiplicative Comparison, One-Digit Division); MG9 ×6 (Decimals, Fraction Operations, Intro to Fractions, Measurement Conversion, Multi-Digit Multiplication, Two-Digit Division); MG10 ×3; MG11 Mult/Div Fractions; MM1 ×3 (Exponents, Negative Numbers, Ratio). The glow is on in every grade, grades 6+ too, because the request was "all labs". The Explore try-me glow is still off for grades 6+.

**Not covered:** MG11 Geometry and MG11 Powers of Ten. They have no "Try practice problems" button and don't use the shared shell. MH*, MHG, MHT, MM2 and MM3 are placeholder pages with no labs yet.

Logged in `_planning/reviews/SHARED_FIXES_LOG.md` (2026-12-07 entry).

## 2. Unit 1 "How many more minutes until N:00?" now teaches make 60 (52 + ☐ = 60)

| Change | File:line |
|---|---|
| The picture (`readFrames` with `until`) has a new step, `make60`: the "60" label at the 12 and **"52 + ☐ = 60"** under the clock's tags; caption "An hour is 60 minutes. The 12 is 60. 52 + ☐ = 60." Then the `until` step draws a violet jump arc from the minute hand to the 12, labelled **"+8"**. The equation turns into "52 + **8** = 60", and green dots on the small marks are the check only: "52 + 8 = 60. 8 more minutes to 1:00. Check: 8 small marks." The arc label sits left of the "60" label, so short jumps (7:56) don't overlap it. | `L/diagrams/timeScenes.tsx:38-66` (`JumpArc`), `:145-177`; the arc is taken away for the Explore "after" step `:190` |
| Check q3 step "How many more minutes until 8:00?": the prompt adds "An hour is 60 minutes. 56 + ☐ = 60."; the picture goes from `make60` to `until`; nudge "An hour is 60 minutes. What do you add to 56 to make 60?"; named wrong answers for 56, 60, 5 ("56 + 5 = 61. That is past 60."), 3; show "56 + 4 = 60. 4 more minutes." | `L/units/TellingTimeToTheMinute.tsx:199-219` |
| Practice "Near the hour" (No side): the same prompt with "{m} + ☐ = 60"; hint "{m} + ☐ = 60. What do you add to {m} to make 60?"; Show me "{m} + {gap} = 60." plays `make60` → `until` (it starts at the ask frame, one frame before the jump); explain "{m} + {gap} = 60. {gap} more minutes until N:00."; named wrong answers for m, 60, too big ("…That is past 60."), too small ("…Not 60 yet."). | `L/units/TellingTimeToTheMinute.tsx:425-461` |
| Explore 2:58 Look here `until`: "Watch: 2:58, 58 + 2 = 60", which now opens at the `make60` step. | `:30, :43` |
| Key Idea: "An hour is 60 minutes. To find the minutes until the next hour, make 60: minutes now + ☐ = 60." (hidden on Tests, as always) | `:581-583` |
| Unit 1 Test `untilQuestion` (also used by the Module Test): the prompt stays lean (no equation). The explain is now "It is 12:52. An hour is 60 minutes. 52 + 8 = 60. 8 minutes." | `L/units/TellingTimeToTheMinuteTest.tsx:90` |

## 3. Look here goes to the matching Explore example

- **Unit 2 Check q2** ("Soccer is from 6:40 to 7:15", a *how long* question). The matching example is the **right** one, "How long?" (2:50 to 3:20: jump to the hour, then the rest, then add). It was pointing at the left one ("When does it end?"). New spots on the right example: `longHour` (jump to 3:00, `lookFrom` its hourJump step), `longRest` (rest step), `longAdd` (total step). Q2 step 1 → `longHour`, step 2 → `longRest`, step 3 → `longAdd`. `L/units/ElapsedTimeAndIntervals.tsx:24-28, 52-64, 147, 166, 185`. Checked in the browser: each one lights `u2-long-*` on the right example.
- **Audit of every Check Look here in the lab:**
  - Unit 1 q1 and q2 "What time is it?" (4:35, 9:37, with the hour hand *between* two numbers) pointed at the right example's "near 3, but not there yet" step. They now point to the **left** 4:23 example's "between 4 and 5. The hour is 4." step (new `hourBetween`). `L/units/TellingTimeToTheMinute.tsx:28-29, 42, 99, 158`. Q3 (7:56, near 8) keeps the 2:58 one, which matches it.
  - Unit 2 q1 (how long) → right example, q3 (end time) → left, q4 (start time) → its tab: all already right.
  - Units 3–6: every Check part already points at the example that models it (bucket/scale, take away/equal groups, picture/bar graph, measure/plot). No change.

## 4. "Is Ben right?": the student finds the rest of the trip and the total

| Change | File:line |
|---|---|
| Practice `hourProblem` keeps step 1 (Is Ben right?) and step 2 (minutes to the hour). New step 3: "Now jump from 7:00 to **7:50**. How many minutes?" (50). Hint: "7:00 to 7:50 is the minutes past 7." Show me plays `hourJump` → `rest`. Named wrong answers: the whole trip, jumping from 6:00, the first jump. | `L/units/ElapsedTimeAndIntervals.tsx:721-733` |
| New step 4: "How many minutes is the trip? **45** + **50** = ☐." (95). Hint: "Add the two jumps. 45 + 15 = 60. Then 35 more." (make 60 again, but not the answer). Show me plays `rest` → `total` (the "45 + 50 = 95 minutes" line). Named wrong answers: the "100 minutes" slip, Ben's number, one jump only. | `:734-752` |
| The picture plan has the two new steps (each starts at its ask frame, one frame before the action). | `:695-700` |
| Wrap-up just restates: "45 + 50 = 95 minutes. Ben is right/wrong. 1 hour = 60 minutes." | `:755-759` |
| Step 1's "No" line for "he forgot the hour" no longer prints the total ("…He forgot the hour. 1 hour is 60 minutes."), because step 4 now asks for it. | `L/units/common.tsx:108-109` |
| Test `benQuestion` (Unit 2 Test and Module Test), kept lean: part 1 is Is Ben right? (same as before), then ONE follow-up with two boxes, "How long is the trip? Jump to the hour first. 9:10 to 10:00 is ☐ minutes. The trip is ☐ minutes." Both must be right. The strategy is still asked, and the student finds the whole trip alone. | `L/units/ElapsedTimeAndIntervalsTest.tsx:57-80` |

## New or changed student text (for the English check)
- Unit 1: "How many more minutes until {N}:00? An hour is 60 minutes. {m} + ☐ = 60." · "{m} + ☐ = 60. What do you add to {m} to make 60?" · "An hour is 60 minutes. What do you add to 56 to make 60?" · "{m} is the minutes now. {m} + ☐ = 60." · "60 is the whole hour. {m} + ☐ = 60." · "{m} + {v} = {sum}. That is past 60." · "{m} + {v} = {sum}. Not 60 yet." · "{m} + {gap} = 60. {gap} more minutes until {N}:00." · captions "An hour is 60 minutes. The 12 is 60. {m} + ☐ = 60." / "{m} + {left} = 60. {left} more minutes to {N}:00. Check: {left} small marks." · Look here "Watch: 2:58, 58 + 2 = 60" / "Look here. An hour is 60 minutes. 58 plus what makes 60?" · "Watch: 4:23, the hour hand" / "Look here. The hour hand is between 4 and 5. The hour is 4." · Key Idea line above · Test explain "It is {h:mm}. An hour is 60 minutes. {m} + {g} = 60. {g} minutes."
- Unit 2: "Now jump from {hour} to {end}. How many minutes?" · "{hour} to {end} is the minutes past {h}." · "{j2} minutes from {hour} to {end}." · "Jump from {hour}, not from {hour − 1}." · "{j1} is the first jump. Now jump from {hour} to {end}." · "How many minutes is the trip? {j1} + {j2} = ☐." · "Add the two jumps. {j1} + {60−j1} = 60. Then {n} more." · "{j1} + {j2} = {total}. The trip is {total} minutes." · "1 hour is 60 minutes, not 100. Add the two jumps." · "{said} is what Ben said. Add the two jumps: {j1} + {j2}." · "That is one jump. Add both: {j1} + {j2}." · "Right! Ben is wrong. He forgot the hour. 1 hour is 60 minutes." · Look here "Watch: How long? Jump to the hour." / "…Jump the rest." / "…Add the jumps." · Test "How long is the trip? Jump to the hour first." / "{start} to {hour} is ☐ minutes. The trip is ☐ minutes."
- `english-check.cjs --grade 3` on the 6 changed lab files: 0 over the length limit; the only flags are "whole" homophone notes, and the lab already uses the same wording.

## Changed files
- Shared: `shared/engine/TryPracticeButton.tsx` (new), `shared/engine/practiceNudge.ts` (new), `shared/styles/lab-base.css`. These affect all 38 shells listed in section 1.
- 38 lab shells (section 1 list): 2 imports, 2 lines and the button each.
- Time lab: `L/diagrams/timeScenes.tsx`, `L/units/TellingTimeToTheMinute.tsx`, `L/units/TellingTimeToTheMinuteTest.tsx`, `L/units/ElapsedTimeAndIntervals.tsx`, `L/units/ElapsedTimeAndIntervalsTest.tsx`, `L/units/common.tsx`. The Module Test picks up the Test changes through its imports.
- `_planning/reviews/SHARED_FIXES_LOG.md` (one entry).

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: pass.
- eslint on all 46 changed files: 0 errors (warnings are the usual react-refresh ones plus 3 old unused-disable notes in MK1/MK2/MK4).
- `npx vite build`: built, no errors (only the usual chunk-size warning).
- Brute force (scratch esbuild bundle of the real files, 20,000 draws each): Unit 1 Near the hour (~10,000 No draws). The gap + minutes = 60, prompt/explain/Show me hold the right equation, the plural is right at 1, no wrong-answer line gives the answer, and every Show me picture renders. Every time from :46 to :59 for all 12 hours: frame order hour < make60 < until < time, captions right, "+N" label right. Unit 1 Test until: answer and explain right. Ben Practice: all 4 answers right (j1 + j2 = total = end − start), no wrong-answer line fires on the right answer, step 4's hint never prints the total, and Show me renders for all 4 steps. Ben Test: both box answers right. **0 real failures.** The one flag left is not a bug: in 3% of No draws the trip is exactly 100 minutes, and the old "Ben is wrong. 1 hour is 60 minutes, not 100." line contains "100" (see Noticed).
- Browser (headless Edge, 820×1180, touch, the real shell in a temporary harness on port 9977; harness deleted, Vite stopped):
  - Practice button: `AllLabs_PracticeGlow_2026-12-07/` — `MG7_Time_grade3_{glow,buzz}.png`, `MK1_Counting_K_{glow,buzz}.png`, `MG9_IntroToFractions_{glow,buzz}.png`, `MM1_Ratio_grade6_{glow,buzz}.png`, `MG7_Time_reducedMotion_*.png`. In all 4 labs the class and animation (`labTryGlow, labPracticeBuzz`) are on after the Check is passed and gone after Practice was opened and the student came back to Explore. Reduced motion: animation none, still 6 px glow.
  - Unit 1 Check q3: `screenshots/r4_u1_check_q3_until_ask.png`, `_miss1`, `_miss2` (Look here), `_miss3_show_1s` / `_miss3_show_end` (56 + ☐ = 60 → the +4 jump, 56 + 4 = 60), `r4_u1_check_q3_lookhere.png` (2:58 example, step 6 "An hour is 60 minutes. The 12 is 60. 58 + ☐ = 60."), `_right`.
  - Unit 1 Practice: `r4_u1_practice_until_ask.png` (3:53, "53 + ☐ = 60" under the clock), `_miss1` (named wrong answer + hint), `_miss2`, `_showme_2s`, `_showme_end` (+N jump, the equation filled in).
  - Unit 2 Check q2: `r4_u2_check_q2_miss1.png`, `_miss2.png`, `r4_u2_check_q2_lookhere_jump_to_hour.png` (RIGHT example lit at "Jump to the hour: 2:50 to 3:00 is 10 minutes."), `_jump_rest.png`, `_add_jumps.png`.
  - Ben: `r4_u2_ben_step3_ask.png`, `_step3_miss1`, `_step4_ask` (picture shows both jumps, no total yet), `_step4_miss1`, `_step4_miss2`, `_step4_showme_end` (55 + 55 = 110 minutes), `_step4_showme_bottom`, `r4_u2_ben_wrapup.png` (45 + 55 = 100 minutes. Ben is right.), `r4_u2_test_ben_followup.png` (the two-box Test follow-up).

## Noticed, not fixed
- The old No line "Right! Ben is wrong. 1 hour is 60 minutes, not 100." reads oddly when the real trip is exactly 100 minutes (6:15 → 7:55 type draws, about 3% of No draws). Not changed (not asked). `L/units/common.tsx:107`.
- Unit 2's jump-to-the-hour hints still say "Count on from 15 to 60" / "Count on by 5s from 40 to 60" (`L/units/ElapsedTimeAndIntervals.tsx` Practice step 2 and Check q2/q3). Mr. Lee may want them to say "15 + ☐ = 60" like Unit 1 now does. Not changed: it wasn't asked.
- Shared look, all labs: the round read-aloud button sits over the first word of a Practice hint line ("💡 49 + ☐…" shows as "🔊 + ☐…") and of the Show me "Here's how" title. You can see it in `r4_u1_practice_until_miss1.png` and `_showme_end.png`. The text is there in the DOM. It's a layout overlap in the shared hint row, not part of this change.
