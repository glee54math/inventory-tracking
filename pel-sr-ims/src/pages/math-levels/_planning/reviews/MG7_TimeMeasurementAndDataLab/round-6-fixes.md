# MG7 Time, Measurement & Data: round 6 fixes (elapsed-time redesign)

- **Date:** 2026-12-07 · **Fixer** · Input: `round-6-merged.md` (34 rows, all Fix). Nothing committed.
- **Grade:** 3 (held to `grade-3.md`; read-alone lines also to `grade-2.md`).

## 1. Summary

**34 of 34 rows Fixed** (2 Major, 26 Minor, 6 Polish; every finding in both reports plus L6-01…L6-04). 0 Partly fixed, 0 Needs decision, 0 Not fixed. Four small wording changes from the reporters' text, each noted in the table (E6-20, E6-16 "07", C6-04 "a lot less", E6-06 "easy number"). Three shared files got additive options (logged in `SHARED_FIXES_LOG.md`); no other lab changes behavior.

## 2. Items

Paths under `MG7/TimeMeasurementAndDataLab/` unless they start with `shared/` or `MG7/`.

| ID(s) | Status | What changed | Where |
|---|---|---|---|
| L6-01 (lead) | Fixed | Way 1's total is hidden until way 2's total is answered: the left picture stops on its last-jump frame (no number sentence), way 1's minutes step shows "✓" only (no chip, no explain), and the Check's way-1 total card shows its prompt and "✓" only. Everything comes back after way 2's total. New shared options `hideDoneUntil` (Practice step list and Check column). | `units/MoreThanOneWay.tsx` `sidePic` (:858), `wayStepsFor` (:732, `hideUntil`), `twoWaysProblem` (`WAY2_DONE = 7`), Check q1 (`hideDoneUntil: 5`, :434); `shared/engine/types.ts`, `shared/engine/StepProblem.tsx`, `shared/components/KCheck.tsx` |
| C6-01 | Fixed | New optional frames in `waysFrames` (`decide`): "same" (both times ringed, "Both are after 4:00 and before 5:00. No hour to get to.") and "dir" (second jump drawn "− ?" / "+ ?", "6:46 is past 6:35. So the second jump comes back. Coming back takes away."). Check q3's show-it ends on "same", q4's on "dir"; the follow-ups' pictures start there. Verified in the browser after a RIGHT tap. | `diagrams/timeScenes.tsx` `waysFrames` (:465, :501, :541); `units/MoreThanOneWay.tsx` Check q3/q4 |
| C6-02 | Fixed | Mia's wrong-tap replay ends on "dir"; step 2 asks on "dir". Show me: "She came back. Coming back takes away." / "Both jumps go forward. Adding is right." | `units/MoreThanOneWay.tsx` `miaProblem` (:1096) |
| C6-03 (lead) | Fixed | `miaDraw` / `miaWords` moved to `waysLogic.ts` and shared by Practice, Unit 3 Test and Module Test. Her second move is always "…, then to {end}."; the claim is "She added her two jumps." or "She took her second jump away."; half the draws come back, half go forward, so each claim is right about half the time. Check q4 rewritten the same way. | `units/waysLogic.ts` (:298); `units/MoreThanOneWay.tsx`; `units/MoreThanOneWayTest.tsx` `miaQuestion` |
| C6-04 + E6-07 (lead) | Fixed | One cue wording on every screen. Key Idea: "Look at the minutes first. Same hour? Use only the minutes. End minutes more than start minutes? Jump 1 hour first. A little less? Jump 1 hour, then come back. A lot less? Get to the hour." Watch pair cue "32 is a little less than 41."; `cueHint` and `cueLine` use "is more than / is a little less than / is a lot less than / Same hour". The lead's 4th case ("much smaller") is worded "a lot less" so the pair stays in one word (E6-07). | `units/MoreThanOneWay.tsx` Watch, `keyIdea`; `units/waysLogic.ts` `cueLine` (:242), `cueHint` (:264) |
| C6-05 | Fixed | New Watch spots `u3-hour-total` (example a, total) and `u3-same-past-total` (example e, total); q1's way-2 total and q3's total use them ("Look here. Add the two jumps." / "Look here. Take away the back jump."). | `units/MoreThanOneWay.tsx` `LOOK`, Watch |
| C6-06 | Fixed | `drawFor` redraws when the cue's way or its pair has equal jumps or a back jump equal to the total. Brute force: 0 in 100,000. | `units/waysLogic.ts` `drawFor` |
| C6-07 | Fixed | No nice minutes for "Tens, then ones". | `units/waysLogic.ts` `drawFor` |
| C6-08 + C6-15 + C6-17 | Fixed | `distinctTest` keys every question by its first two printed times (the trip) and redraws a question whose clock-time answer is printed in another prompt of the sitting (either order). Unit 2 Test: slot 7 not-nice, slot 9 nice (`longPair(nice)`). | `units/testKit.ts`; `units/common.tsx` `longPair`; `units/ElapsedTimeAndIntervalsTest.tsx` |
| C6-09 (lead: fix everything) | Fixed | Check q3 is a "Tens, then ones" trip (4:16 → 4:39: Jump the tens first, 4:36; 3; 23) on about half the visits, else the "jump past" trip (4:16 → 4:44). Watch "Same hour" got 3 Look-here spots (tens, ones, total). Still 14 of 16 graded answers typed. The end-time kind stays out of the Check (it is already 5 items). | `units/MoreThanOneWay.tsx` `q3Steps` (:229), Watch d |
| C6-10 + E6-05 | Fixed | "Good! Any way that gives 18 minutes is right." + the "… is quick here too." form (`cueLine("other", …)`). | `units/MoreThanOneWay.tsx` `anyWayProblem` |
| C6-11 | Fixed | Unit 3 Test: slot 5 (nice) picks Get to the hour / Jump past / Jump 1 hour first; slot 10 is a same-hour question (Tens, then ones or Jump past) starting 7:xx–12:xx; slots 1 and 4 start 1:xx–6:xx (`drawFor` `hours`). | `units/MoreThanOneWayTest.tsx` |
| C6-12 | Fixed | Nice "When does it end?" draws come back 5 or 10. | `units/MoreThanOneWay.tsx` `endPastDraw` |
| C6-14 | Fixed | Unit 2 Check q1 points at "Then jump to 3:20" ("Look here. Jump from one time to the other."). | `units/ElapsedTimeAndIntervals.tsx` `LOOK.longSame` |
| C6-16 | Fixed | New Unit 2 Watch tab "More than an hour" (6:28 → 7:42, + 32, + 42, "32 + 42 = 74 minutes. 1 hour = 60 minutes, not 100."), Look-here spot `u2-long-trip`. Practice has no Look here, so the slip line is unchanged. | `units/ElapsedTimeAndIntervals.tsx` Watch; `diagrams/timeScenes.tsx` `lineFrames` `note` |
| L6-02 (lead) | Fixed | The Compare box under Watch opens only after both sides of the pair have reached their last step (played or stepped). New shared `StepCarousel` prop `onExampleEnd`. The box is at most 380 px wide, so at 820 px it stays left of the bottom-right read-aloud bar (screenshot). | `units/MoreThanOneWay.tsx` Watch, `Explore`, `LikeWays narrow`; `shared/anim/StepFramePlayer.tsx` |
| L6-03 (lead) | Fixed | In Mixed, "Two ways" is in every other round of the shuffle bag (still a required bucket). | `MG7/MG7_TimeMeasurementAndDataLab.tsx` (`HALF_IN_MIX`, `mixRoundRef`) |
| L6-04 (lead) | Fixed | Step 2: "{Name} plays soccer for 55 minutes. How many minutes does {Name} come back from 5:20?" No "you", no "not 60". | `units/MoreThanOneWay.tsx` `endPastProblem` (:1243) |
| E6-01 | Fixed | `minutes(n)` helper ("1 minute") in captions, Show me and explain lines (way steps, Mia, end time, reason reply). | `units/waysLogic.ts` `minutes`; `diagrams/timeScenes.tsx` `mins`; `units/MoreThanOneWay.tsx` |
| E6-02 + E6-03 | Fixed | Reasons: "It only adds." / "It takes away just 9." / "It jumps a whole hour." / "Its first jump is 30, an easy number." / "It makes no new ten." / "Its first jump is only 8." / "Both times are in the same hour." / "I just like this way."; at most 4 buttons; replies name the fact ("Yes! 60 − 9. Taking away 9 is easy."). | `units/waysLogic.ts` `reasonsFor` (:192) |
| E6-04 | Fixed | Facts and verbs as suggested; the line is now two sentences ("Same hour. 23 to 47: the ones went up just a little. So adding tens, then ones worked well.") so it stays under 15 words. | `units/waysLogic.ts` `cueLine` |
| E6-06 (lead: pick) | Fixed | **Picked "an easy number"** (replace, not teach): no new word, and "ends in 0" says why. Check q3 "30 is an easy number. Jump 30 from 4:16."; Look here "Jump an easy number, like 30. Then come back."; Watch e "Jump 30, an easy number"; reason button; vocabulary row. No "nice" left in student text. | `units/MoreThanOneWay.tsx`, `units/waysLogic.ts`, `diagrams/timeScenes.tsx`, `vocabulary.md` |
| E6-08 | Fixed | Watch e cue: "Look at the minutes first. Same hour: 23 to 51. Jump 30, then come back a little." | `units/MoreThanOneWay.tsx` Watch |
| E6-09 | Fixed | Two ways story "… Find how long, two ways. How many minutes is that?"; way 1 step 3 "How many minutes is it?"; Any way "How many minutes is that? Use any way."; Unit 2 Check q1 "How many minutes does Lena read?". Check q1 also "Find how long, two ways." | `units/MoreThanOneWay.tsx`; `units/ElapsedTimeAndIntervals.tsx` |
| E6-10 | Fixed | 4-sentence Mia stories: "A trip is from 11:19 to 11:48. To find how long, Mia jumped 30 minutes to 11:49, then to 11:48. She added her two jumps. Is Mia right?" | `units/waysLogic.ts` `miaWords`; Check q4 |
| E6-11 | Fixed | "35 is in 6:35, the end time. How far back from 46?" (all 7 places). | `units/MoreThanOneWay.tsx` |
| E6-12 + E6-17 | Fixed | "… are both after 4:00 and before 5:00. No hour to get to."; "6:46 is past 6:35, so Mia came back. Coming back takes away, so she can't add the back jump." | Check q3, q4 |
| E6-13 | Fixed | "An hour is 60 minutes. After 59 minutes, the hour goes up 1." | `landStep` |
| E6-14 | Fixed | The four miss lines say the next move. | `wayStepsFor`, `miaProblem`, `endPastProblem` |
| E6-15 | Fixed | "Both ways give 51 minutes." / "Both ways give the same answer." / "Why did you like it here?" / Key Idea "gives the same answer" / "Good! Both ways are right." | `LikeWays`, `twoWaysProblem`, `keyIdea`, `reasonsFor` |
| E6-16 | Fixed (one change) | "Then jump 50 more minutes to 9:55."; "Way 2: Get to the hour."; "the minutes stay 7" (the number). The suggested "stay the same: 7:07" would print the step's answer, so it was not used. | `timeScenes.tsx`; `MoreThanOneWay.tsx` |
| E6-18 | Fixed | "Add the two jumps: 32 + 42. Make 60 first: 32 + 28 = 60. 42 − 28 = 14. Then 14 more." | `units/ElapsedTimeAndIntervals.tsx` (:735) |
| E6-19 | Fixed | "Start at the time you know. Jump to the hour. Then jump the rest. Know only the end time? Jump back." | Unit 2 `keyIdea` |
| E6-20 | Fixed (one change) | "How many minutes past 7:00 is 7:42?" (4 places). The suggested "7:42 is how many minutes past 7:00?" is flagged by the English script as an echo question, so the normal question order is used. | Unit 2 Check q2 nudge, `longTripProblem`; Unit 3 Check q1 nudge, `wayStepsFor` |

## 3. Changed files

Lab files:
- `MG7/MG7_TimeMeasurementAndDataLab.tsx` (shell: `HALF_IN_MIX`)
- `MG7/TimeMeasurementAndDataLab/units/MoreThanOneWay.tsx`
- `MG7/TimeMeasurementAndDataLab/units/MoreThanOneWayTest.tsx`
- `MG7/TimeMeasurementAndDataLab/units/waysLogic.ts`
- `MG7/TimeMeasurementAndDataLab/units/ElapsedTimeAndIntervals.tsx`
- `MG7/TimeMeasurementAndDataLab/units/ElapsedTimeAndIntervalsTest.tsx`
- `MG7/TimeMeasurementAndDataLab/units/common.tsx` (`longPair(nice?)`)
- `MG7/TimeMeasurementAndDataLab/units/testKit.ts` (affects every Test of this lab, incl. the Module Test)
- `MG7/TimeMeasurementAndDataLab/diagrams/timeScenes.tsx`
- `_planning/Grade-3/TimeMeasurementAndDataLab/vocabulary.md`

Shared files (additive, optional; logged in `_planning/reviews/SHARED_FIXES_LOG.md`; no other lab passes the new options, so no other lab changes):
- `shared/engine/types.ts` (`BaseStep.hideDoneUntil`)
- `shared/engine/StepProblem.tsx` (done line honors it)
- `shared/components/KCheck.tsx` (`TypeStep.hideDoneUntil`)
- `shared/anim/StepFramePlayer.tsx` (`StepCarousel` `onExampleEnd`)

Review files: `round-6-merged.md`, `round-6-fixes.md`, `screenshots/f6_*`. The mockup and its `answers.json` were not touched (nothing in it needed to change).

## 4. New or rewritten student text

Unit 3 Watch / Key Idea:
- "Look at the minutes first. 32 is a little less than 41." (pair cue)
- "Look at the minutes first. Same hour: 23 to 47. Use only the minutes." (tab Same hour)
- "Look at the minutes first. Same hour: 23 to 51. Jump 30, then come back a little." (tab Same hour, jump past)
- Caption: "Same hour. Jump 30, an easy number: 9:23 to 9:53."; "Then jump 50 more minutes to 9:55."; "Come back 1 minute." (singular)
- New frames: "Both are after 4:00 and before 5:00. No hour to get to." / "6:46 is past 6:35. So the second jump comes back. Coming back takes away." / "6:35 is after 6:12. Both jumps go forward. Forward jumps add."
- Key Idea: "Look at the minutes first. Same hour? Use only the minutes. End minutes more than start minutes? Jump 1 hour first. A little less? Jump 1 hour, then come back. A lot less? Get to the hour." / "A jump back takes away. Every way that works gives the same answer."
- Compare box: "Both ways give 51 minutes. Which way did you like for this one?" / "Why did you like it here?"
- Look here: "Look here. Jump an easy number, like 30. Then come back." / "Look here. Add the two jumps." / "Look here. Take away the back jump." / "Look here. Jump the tens first." / "Look here. Then jump the ones."

Unit 3 Check:
- q1: "Omar reads from 4:38 to 5:30. Find how long, two ways. Way 1: Jump past. Jump 1 hour from 4:38. What time is it?"; "Way 2: Get to the hour. How many minutes from 4:38 to 5:00?"; nudge "How many minutes past 5:00 is 5:30?"; whys "30 is in 5:30, the end time. How far back from 38?", "That is the back jump. Take it away from 60."
- q2 why: "48 is in 7:48, the end time. Jump from 12 to 48."
- q3: "Lena paints from 4:16 to {4:44 | 4:39}. Are both times in the same hour?"; why/show/praise "… are both after 4:00 and before 5:00. (No hour to get to.)"
  - jump-past steps: "30 is an easy number. Jump 30 from 4:16. What time is it?"; "Yes! Back 2 minutes."; whys "44 is in 4:44, the end time. How far back from 46?", "4:44 is not past the hour. Use only the minutes.", "That is the back jump. Take it away from 30."
  - tens steps (new): "Jump the tens first: 20 minutes from 4:16. What time is it?" / "Add 20 to the minutes: 16 + 20." / "4:39 is the end time. Jump 20 from 4:16." / "That is 1 hour. Jump 20 minutes." / "16 + 20 = 36. It is 4:36." / "Now jump from 4:36 to 4:39. How many minutes?" / "36 + ☐ = 39." / "39 is in 4:39, the end time. Jump from 4:36." / "20 is the first jump. Now the ones." / "36 to 39: 3 minutes." / "How many minutes does Lena paint?" / "Add the two jumps: 20 + 3." / "That is one jump. Add the 20 too." / "That is one jump. Add the 3 too." / "39 is in 4:39, the end time. It is not how long." / "20 + 3 = 23 minutes."
- q4: "A bus ride is from 5:46 to 6:35. To find how long, Mia jumped 1 hour to 6:46, then to 6:35. She added her two jumps. Is Mia right?"; why "Look: 6:46 is past 6:35. Mia came back. Coming back takes away."; show "6:46 is past 6:35, so Mia came back. Coming back takes away, so she can't add the back jump."; praise "Right! 6:46 is past 6:35, so she came back. She must take the back jump away."; whys "35 is in 6:35, the end time. How far back from 46?", "That is the back jump. Take it away from 60."

Unit 3 Practice:
- Two ways story: "{who} {does} from {s} to {e}. Find how long, two ways. How many minutes is that?"; way 1 step 3 "How many minutes is it?"; "Both ways give the same answer. Which way did you like for this one?"; "Why did you like "{way}" here?"
- Way steps: hint "1 hour later, the minutes stay {m}. The hour goes up 1."; hint "How many minutes past {mid} is {e}?"; diagnoses "{m} is in {e}, the end time. How far back from {mm}?" / "… Jump from {mid}."; "That is the back jump. Take it away from {a}."; "An hour is 60 minutes. After 59 minutes, the hour goes up 1."
- Reasons and replies (E6-02/03 list above); "Good! Both ways are right."
- Cue lines: "{em} is a little less than {sm}. So jumping past and coming back worked well." / "{em} is more than {sm}. So jumping 1 hour first …" / "{em} is a lot less than {sm}. So getting to the hour …" / "Same hour. {sm} to {em}: the ones went up just a little. So adding tens, then ones …" / "Same hour. {d} is close to {up}. So jumping past and coming back …" (each ends "worked well." or "is quick here too.")
- Hints: "Look at the minutes first. Same hour: {sm} to {em}. Use only the minutes." / "… {em} is a little less than {sm}. Jump 1 hour, then come back." / "… {em} is a lot less than {sm}. Get to the hour."
- Any way: "How many minutes is that? Use any way."; "Good! Any way that gives {N} minutes is right. {cue … is quick here too.}"
- Mia: story "A trip is from {s} to {e}. To find how long, Mia {jumped …}, then to {e}. She added her two jumps. | She took her second jump away."; replies "Yes! {mid} is past {e}, so she came back. Taking away is right." / "Right! {mid} is past {e}, so she came back. She must take the back jump away." / "Right! {e} is after {mid}. Both jumps go forward, so she must add."; Show me "She came back. Coming back takes away." / "Both jumps go forward. Adding is right."; "That is the first jump. Now add the {b}."; wrap-up "… Mia is right. | Mia is wrong. Coming back takes away. | Forward jumps add."
- When does it end?: "{who} {does} for {len} minutes. How many minutes does {who} come back from {mid}?"; "{len} is how long. How far is {len} from 60?"; "Come back {b} minutes from {mid}."

Unit 3 Test: Mia prompt as Practice + " Is Mia right?"; explain "No. Forward jumps add." (new case).

Unit 2:
- Watch tab "More than an hour"; caption "32 + 42 = 74 minutes. 1 hour = 60 minutes, not 100."; Look here "Look here. Add the two jumps. 1 hour is 60 minutes." and (q1) "Look here. Jump from one time to the other."
- Check q1 "How many minutes does Lena read?"; q2 nudge "How many minutes past 7:00 is 7:15?"
- More than an hour hints "How many minutes past 7:00 is 7:42?", "Add the two jumps: 32 + 42. Make 60 first: 32 + 28 = 60. 42 − 28 = 14. Then 14 more."
- Key Idea "Start at the time you know. Jump to the hour. Then jump the rest. Know only the end time? Jump back."

## 5. Verification

All run from `pel-sr-ims/`.
1. `npx tsc --noEmit -p tsconfig.app.json`: **pass** (0 errors).
2. `npx eslint` on the 13 changed code files: **0 errors** (only the usual react-refresh export warnings and one older unused-disable in the shell).
3. `npx vite build` (to a scratch out-dir): **built**; only the usual chunk-size and dynamic-import warnings.
4. Test/unit import check: `MoreThanOneWayTest.tsx` and `ElapsedTimeAndIntervalsTest.tsx` import only `waysLogic`, `common`, `testKit`, `kit`, `timeScenes`: **pass**.
5. Brute force (esbuild bundle of the real files; text rendered with `react-dom/server`, only the frame on screen counted):
   - `drawFor`, 20,000 per way: 0 bad fits, 0 wrong totals, **0 equal jumps, 0 back jump = total** (C6-06), **0 nice "Tens, then ones"** (C6-07), cue picks the drawn way 100%. Every offered reason true; never more than 4 buttons; no brackets.
   - Two ways (600 problems, both start orders, at the ask and after a miss): **way 2's total visible at its ask: 0** (L6-01; was 5000/5000). The only number hits are "1" / "2" from the panel titles "Way 1" / "Way 2" (answers 1 or 2 of a back / ones step), not a printed answer.
   - Mia: 20,000 draws, 0 wrong answers; "back" / "came back" in her words 0; P(Yes | "added") 0.49, P(Yes | "took away") 0.50 (C6-03); the "dir" frame shows the back jump's number 0 times (C6-01/02). Practice (800): 0 later answers visible before asked.
   - Any way and When does it end? (800 each): 0 answers visible early; "you" / "not 60" in step 2: 0; step-2 top answer now 10 at 21% (was 5 at 32%, C6-12).
   - Unit 3 Test (3,000 sittings): same trip twice 0%, a time answer printed in another question 0%, exactly 1 Yes every sitting, "came back" 0. Way mix of the 7 "how many minutes" questions: Tens, then ones 21.2%, Jump past (same hour) 21.7%, Jump past 19.1%, Jump 1 hour first 19.0%, Get to the hour 19.0% (C6-11; was 28.6 / 14.3).
   - Unit 2 Test (2,000): same trip twice 0% (was 0.21%), time answer printed elsewhere 0% (was 11.9%). Module Test (500): 0%, 0%, 3 Yes every sitting.
   - Text scan (77,800 rendered texts): "1 minutes" 0, "nice" 0.
6. `node scripts/english-check.cjs --grade 3` on the 7 changed text files: 277 strings, 0 over 15 words; 6 flags, all older and accepted (5 "whole time/trip", "We call it elapsed time.", "Stop on the N." = 7 lines incl. one prep flag). My first E6-20 wording drew 2 echo-question flags and was changed.
7. Browser (headless Edge, 820×1180, touch; harness `pel-sr-ims/wfh-time-f6/` on Vite port 9982, now deleted and stopped). Screenshots `screenshots/f6_*`:
   - `f6_u3_explore_load` (no Compare box at load), `f6_u3_compare_open_view`, `f6_u3_compare_open_scrolled` (box opens after both sides reach the end; at most 380 px wide, clear of the read-aloud bar).
   - `f6_u3_check_q1_way2_total_ask` (way-1 total card shows "✓" only), `f6_u3_check_q1_done`, `f6_u3_check_like_reply` (why buttons "It takes away just 8. / It jumps a whole hour. / I just like this way.").
   - `f6_u3_check_q3_yes_replay_mid`, `f6_u3_check_q3_after_yes` (right-tap replay ends on "Both are after 4:00 and before 5:00."; no 4:36/4:46), `f6_u3_check_q4_after_no` (ends on "− ?").
   - Two ways help-ladder walk (wrong, wrong, Show me, Got it on all 6 typed steps): `f6_u3_two_way2_total_ask` and `_full` (left picture stops at its jumps, step 3 "✓"), `f6_u3_two_like_ask`, `f6_u3_two_reply`; "Try one like it" shown after help.
   - `f6_u3_mia_wrongtap_end` (wrong Yes on a forward trip; replay goes to "+ ?"), `f6_u3_endpast_step2` ("Omar plays soccer for 55 minutes. How many minutes does Omar come back from 5:20?"), `f6_u3_watch_same_hour_jump_past`, `f6_u3_test_open`.
   - Unit 2: `f6_u2_watch_more_than_hour`, `f6_u2_check_q1_lookhere`, `f6_u2_check_q1_lookhere_target` (Look here goes to "Then jump to 3:20").
   - Spoken text was not captured (the headless browser has no voice); the help-ladder lines were read from the page.

## 6. Noticed, not fixed

- At 820 px a Check's follow-up column wraps under the picture, so a long Check (q1 has 6 typed steps) is a tall scroll. Lab-wide layout; not in this round's list.
- The "Turn on sound" pop-up sits over the bottom of the screen on first load (all labs); screenshots were taken after "No thanks".
- During the right-answer replay of way 2's total in the Check (about 2 s), way 1's card still shows "✓"; it fills in when the replay ends. Intended by the shared Check's timing (the step counts as done after its replay).
- `english-check` still flags 6 older lines ("whole time / whole trip", "We call it elapsed time.", "Stop on the N."), all accepted in earlier rounds.

## 7. Proposed rules (from the reports; not applied to builder/checker files)

1. A Yes/No show-it ends on the decision, not on the follow-up's number (all grades; C6 §7.1). This round added a reusable way: a "decision" frame that draws the next jump as "?".
2. A Yes/No claim's wording never names the fact that decides it; each claim wording is right in 40–60% of draws (all grades; C6 §7.2).
3. Tests key questions by their numbers, not their words (all labs; C6 §7.3). Done lab-locally here (`testKit.ts` trip key); a shared `questionKey` change is still open.
4. Preference buttons: full "It …" sentences, number inside, at most 4, reply names the same fact (grades 2–5 with Compare ways; E6 §6).
5. A taught cue keeps its exact words on every screen (all grades; E6 §6).
6. New, from this fix (proposed; grades 2–5 with Compare ways): **In a "do it both ways" problem, the first way's total stays hidden until the second way's total is answered** (picture, done line, Check column), so the second total is real work. Source MG7 Time L6-01.
