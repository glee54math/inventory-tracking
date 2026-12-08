# MG7 Time, Measurement & Data: round 7 curriculum review (elapsed-time redesign, re-review)

- **Lab:** MG7 Time, Measurement & Data (`MG7/TimeMeasurementAndDataLab/`)
- **Round:** 7 (re-review after `round-6-fixes.md`). Date: 2026-12-07.
- **Scope:** Unit 2 "Get to the Hour" (`units/ElapsedTimeAndIntervals.tsx` + Test), Unit 3 "More Than One Way" (`units/MoreThanOneWay.tsx`, `MoreThanOneWayTest.tsx`, `waysLogic.ts`, `diagrams/timeScenes.tsx`), the Module Test, `units/testKit.ts`, and the round-6 shared additions (`hideDoneUntil` in `shared/engine/types.ts`, `StepProblem.tsx`, `shared/components/KCheck.tsx`; `StepCarousel` `onExampleEnd`).
- **Band assessed:** grade 3 (2nd–3rd band). The grade 3+ rules "No printed computation" and "Compare ways" apply.
- **Evidence:**
  - **Brute force:** an esbuild bundle of the real files, in the scratchpad `c7/` (`brute.out`, `b2.out`). It ran 20,000 `drawFor` draws per way; 3,000 Two-ways problems for each start pick; 5,000 problems of every other Unit 2 and Unit 3 Practice kind (ask and hint pictures read, Show me slices checked); 20,000 Mia draws; 100,000 sittings each of the Unit 2 and Unit 3 Tests; and 30,000 Module Test sittings.
  - **Browser:** headless Edge at 820×1180 with touch and motion on. The harness ran the real lab shell inside `StudentProvider`. Screenshots are `screenshots/c7_*`. The harness `pel-sr-ims/wfh-time-c7/` is deleted and Vite on port 9983 is stopped.
- **Assumed:** none beyond the round-6 inputs.

## 0. Status of last round's fixes

All 34 rows of `round-6-merged.md` were marked Fix.

| ID(s) | Status | How checked |
|---|---|---|
| L6-01 Way 1's total hidden until way 2's total | **Fixed** | **Practice:** the left panel stops at its last jump while way 2's total is asked (0 of 4,000 brute-force draws print way 1's total). Way 1's step 3 shows only "✓" (`c7_u3_two_way2_total_miss2.png`). **Check q1:** the way-1 card shows "✓" during way 2. It fills in ("52 / Yes! 52 minutes.") only after way 2's 52 is answered (`c7_u3_cfu_q1_way2_total_miss1.png`, `c7_u3_cfu_q1_done.png`). `hideDoneUntil: 5` is the index just past way 2's total (step 4), so the timing is right. |
| C6-01 Check q3/q4 right-tap replays | **Fixed** | **q3:** the right "Yes" replay ends on "Both are after 4:00 and before 5:00. No hour to get to." with no 4:46 (`c7_u3_cfu_q3_right_end.png`). **q4:** the wrong-tap replay ends on "+ 1 hour", "− ?" (`c7_u3_cfu_q4_wrong_end.png`). After the right "No", the follow-up asks on the "− ?" frame. |
| C6-02 Mia wrong-tap replay / Show me | **Fixed** | The "dir" frame prints the back jump in 0 of 20,000 draws. In the browser, a wrong "No" keeps the question and replays toward the "− ?" frame (`c7_u3_mia_wrongtap_end.png`). The Show me words are as agreed. |
| C6-03 Mia's words decide Yes/No | **Fixed** | "back" appears in her words 0 times. P(right given "added") is 0.50 and P(right given "took away") is 0.51. The same words are used in Practice, the Unit 3 Test and the Module Test. |
| C6-04 + E6-07 One cue wording | **Fixed** | Key Idea, `cueHint`, `cueLine` and the Watch pair all say "more than / a little less / a lot less / Same hour". The cue picks the drawn way in 100% of draws. |
| C6-05 Total Look-here spots | **Fixed** | The `u3-hour-total` and `u3-same-past-total` spots are wired to q1's way-2 total and q3's total. The Look here appears after the 2nd miss (`c7_u3_cfu_q1_way2_total_miss2.png`). |
| C6-06 Equal jumps / back jump = total | **Fixed** | 0 of 100,000. (A related new case is C7-01.) |
| C6-07 Nice Tens, then ones | **Fixed** | `canNice` excludes `tensOnes`. The Tens, then ones back jump (1–4) never equals the Jump past back jump (6–9). |
| C6-08 + C6-15 + C6-17 Test trips / time answers | **Fixed** | Same trip twice: 0% in the Unit 2, Unit 3 and Module Tests. A time answer printed in another question: 0. (Number answers are still open; see C7-02.) |
| C6-09 Check q3 alternates | **Fixed** | Both variants are in the code, and the jump-past variant was walked in the browser. The Watch "Same hour" tab has tens, ones and total spots. 14 of the 16 graded Check answers are typed. |
| C6-10 + E6-05 Any way "Another way" reply | **Fixed** | The code uses `cueLine("other", …)`, which says "is quick here too". |
| C6-11 Unit 3 Test way mix | **Fixed** | Tens, then ones 21.5%, Jump past 19.1%, Same hour jump past 21.3%, Jump 1 hour first 19.0%, Get to the hour 19.1%. |
| C6-12 End-past step 2 spread | **Fixed** | The top answer is 5 at 19.8% (was 32%). |
| C6-14 Unit 2 Check q1 Look here | **Fixed** | It opens "Then jump to 3:20: 20 minutes" in "How long?" (`c7_u2_cfu_q1_lookhere.png`). |
| C6-16 Unit 2 "More than an hour" Watch | **Fixed** | The new tab plays 6:28 → 7:00 (+32), then on to 7:42 (`c7_u2_watch_more_than_hour.png`). |
| L6-02 Compare box after watching | **Fixed** | It is not in the page at load. It appeared after about 69 s, once both sides had played. It is 380 px wide and clear of the read-aloud bar (`c7_u3_compare_open.png`). A small side effect is C7-04. |
| L6-03 Two ways half as often in Mixed | **Fixed** | `HALF_IN_MIX` drops the bucket from every other Mixed bag. It stays required. |
| L6-04 "When does it end?" step 2 | **Fixed** | "{Name} plays soccer for 55 minutes. How many minutes does {Name} come back from 5:20?" There is no "you" and no "not 60". |
| E6-01 "1 minute" | **Fixed** | `minutes()` / `mins()` are used in every jump line. |
| E6-02 + E6-03 Reason buttons | **Fixed** | Every button is an "It …" sentence. There were 0 false reasons and never more than 4 buttons in 200,000 draws. The browser showed "It only adds. / It makes no new ten. / I just like this way." The reply names the fact. |
| E6-04 cueLine facts and verbs | **Fixed** | Seen in the Check reply: "30 is a little less than 38. So jumping past and coming back is quick here too." |
| E6-06 "nice" replaced by "an easy number" | **Fixed** | No "nice" is in student text. |
| E6-08 Watch e cue | **Fixed** | The text matches the agreed wording. |
| E6-09 Story tense / question order | **Fixed** | The text matches the agreed wording. |
| E6-10 4-sentence Mia stories | **Fixed** | The text matches the agreed wording. |
| E6-11 "35 is in 6:35, the end time" | **Fixed** | The text matches the agreed wording. |
| E6-12 + E6-17 q3/q4 wording | **Fixed** | The text matches the agreed wording. |
| E6-13 `landStep` ":59" line | **Fixed** | The text matches the agreed wording. |
| E6-14 Miss lines say the next move | **Fixed** | The text matches the agreed wording. |
| E6-15 "Both ways give …" | **Fixed** | The text matches the agreed wording. |
| E6-16 "50 more minutes", "minutes stay 7" | **Fixed** | The text matches the agreed wording. |
| E6-18 Unit 2 long-trip hint | **Fixed** | "Make 60 first: j1 + sm = 60. j2 − sm = …" is true for every `longPair` draw, because the trip is always more than 60. |
| E6-19 Unit 2 Key Idea | **Fixed** | The text matches the agreed wording. |
| E6-20 "How many minutes past 7:00 is 7:42?" | **Fixed** | The text matches the agreed wording. |

**Totals: 34 Fixed, 0 Not fixed, 0 Fixed-but-caused-a-new-problem.** C7-04 is a small side effect of L6-02, and it doesn't undo the fix.

**Shared code (round-6 additions).** The new options change no other lab:
- `hideDoneUntil` is read only when it is set (`StepProblem.tsx:588`, `KCheck.tsx:858`), and only `MoreThanOneWay.tsx` sets it (`:434`, `:841`).
- `onExampleEnd` is an optional callback (`StepFramePlayer.tsx:648, 663`), and only the Unit 3 Watch passes it.
- A repo-wide grep finds no other user of either option.
- In `StepProblem`, the hidden branch ends once `current ≥ hideDoneUntil`. That includes the finished state (`current = steps.length`), so a finished problem always shows every answer.

## 1. Verdict

**Ready for students.** Every round-6 fix holds in code, in the brute force and in the browser. There are no Blocker or Major findings. Four small new items remain:
- In about 2.5% of Two ways draws, one of way 2's jumps equals a jump way 1 already printed.
- In about 20% of Unit 2 and Unit 3 Test sittings, a "how many minutes" answer equals a length printed in another question. This is a weak leak by coincidence. The checklist's target is 0%.
- One Unit 2 Practice slip coincides with the right answer.
- The Compare box pushes the Check down when it opens.

## 2. Top changes (all small)

1. **C7-01 (Minor):** in `drawFor`, redraw when a jump of the paired way equals a jump of the cue's way.
2. **C7-02 (Minor):** in `distinctTest`, also redraw a minutes answer that equals an "N minutes" length printed in another question of the sitting.
3. **C7-03 (Polish):** in Unit 2 "How long?" (same hour), redraw when the end minutes are twice the start minutes. Then the slip "28 is the start" can't be the answer.
4. **C7-04 (Polish):** reserve the Compare box's space, or open it below the Check, so the Check doesn't jump down while a student is typing.

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 2 Get to the Hour | Strong | OK | Strong | Strong | Strong | Strong | OK: minutes answers match a printed length in 23% of Tests (C7-02) | OK |
| 3 More Than One Way | Strong | OK | Strong | Strong | Strong | Strong | OK: way-2 jumps copy a way-1 jump in 2.5% of draws (C7-01), plus C7-02 | OK: the Compare box shifts the Check (C7-04) |
| Module Test (time slots) | Strong | OK | n/a | n/a | n/a | Strong | OK: minutes answers match a printed length in 10.9% of the time slots | n/a |

## 4. All findings

### Unit 3: More Than One Way

**C7-01 · Minor · Layer 7: In about 2.5% of Two ways draws, a way-2 step's answer is a jump way 1 already printed**
- **Who it hurts:** the guesser. On way 2's step they type the number already on screen in way 1's arc or done line.
- **Evidence:**
  - Brute force, 50,000 draws: a jump of one way equals a jump of the other (not 60) in **2.48%** of draws. All are in the Get to the hour / Jump past pair (best = past 1.32%, best = hour 1.17%). The cause:
    - Get to the hour's first jump (60 − start minutes) equals Jump past's back jump (start − end minutes). Example: 7:53 → 8:46. Way 1 is "+ 7, + 46", and way 2 asks "8:53 is past 8:46. How many minutes back?" (7).
    - Or Get to the hour's second jump (end minutes) equals the back jump. Example: 10:46 → 11:23 gives + 23 and − 23.
    - The reverse order happens too. Example: 1:50 → 2:40. Way 1 shows "Back 10 minutes", and way 2 asks "Jump from 1:50 to 2:00" (10).
  - In `brute.out`, the Two ways walk lists "text s5/s6" and "pic s3–s5 shows later s6" for these draws: 68–71 of every 3,000, for either start pick.
  - Checklist: "Follow-ups are not copies … never repeats ANY earlier step."
- **Fix:** in `waysLogic.ts` `drawFor`, after the equal-jump check (`:163`), also redraw when `[wb.a, wb.b]` and `[wp.a, wp.b]` share a value other than 60. Here `wb` is the cue's way and `wp` is its pair. The same draws feed Any way and the Test, so check that the way mix (each about 20%) is unchanged.

**C7-04 · Polish · Layer 8: The Compare box opens above the Check about 69 s in, and pushes the Check down**
- **Who it hurts:** the first-timer. Watch first frees the Check after the first example (about 35 s). If they start typing in Check q1, at about 69 s a box of about 250 px appears above the Check, and the box they are typing in moves down.
- **Evidence:** `MoreThanOneWay.tsx:662-671` renders `{pairPlayed && <CompareWays />}` between the Watch and the Check. Browser: the box was absent at load and present at about 69 s (`c7_u3_explore_load.png`, `c7_u3_compare_open.png`).
- **Fix:** either keep a fixed-height placeholder ("Compare ways: watch both sides first", greyed) where the box will open, or place the Compare box under the Check. A placeholder also tells the student that the box is coming.

### Unit 2: Get to the Hour

**C7-03 · Polish · Layer 6/7: In the same-hour "How long?", the start minutes are sometimes the answer**
- **Evidence:**
  - In 1.6% of same-hour draws (160 of 9,922), the end minutes are twice the start minutes. Examples: "Rosa reads from 3:28 to 3:56. … How many minutes from 28 to 56?" (28) and "from 21 to 42" (21).
  - The Check teaches that number as a slip ("20 is in 3:20, the start time. It is not how long.").
  - Checklist: "The trap number never equals the right answer; redraw." Practice only, so this is Polish.
- **Fix:** in `common.tsx` `samePair` (or in `howLongProblem`), redraw when `e % 60 === 2 * (s % 60)`.

### Unit 2, Unit 3 and Module Tests

**C7-02 · Minor · Layer 7: A "how many minutes" answer equals a length printed in another question of the sitting**
- **Who it hurts:** the guesser. They can type a length printed elsewhere in the Test. They can't know which one, so the gain is small, but the checklist target is 0%.
- **Evidence (brute force, only "N minutes" lengths counted):**
  - **Unit 3 Test:** 19.25% of sittings. Example: slot 2 "Noor plays from 3:42 to 4:39. How many minutes is that?" (57) with slot 8 "Sam reads for 57 minutes". Other sources are Mia's "jumped 20 minutes" and the Mia follow-ups.
  - **Unit 2 Test:** 23.16% of sittings, almost all from slots 2 and 5 against the end-time and start-time lengths. Example: "How many minutes from 9:45 to 10:14?" (29) with "Start at 11:55. Jump 29 minutes."
  - **Module Test:** 10.88% of sittings, counting only the time slots 1–10.
  - Round 6 fixed time answers only (`testKit.ts:44-71` tracks `timeAnswer`). Number answers are not tracked.
  - Checklist: "Tests: no answer printed in another question … every typed answer … (target 0%)."
- **Fix:** in `testKit.ts`, also track each number answer and each "(\d+) minutes" length printed in a prompt. Treat them like the time answers: a question clashes if its number answer was printed earlier, or if it prints an earlier number answer. Limit this to "N minutes" so the other units' small counts don't make the Module Test redraw forever. Re-check the way mix (C6-11) and the slot ranges afterwards.

## 5. Persona walkthrough highlights

- **The guesser, Check q1 (way 2's total).** They type 92, then 30. The card shows only "An hour is 60 minutes, not 100", then "That is one jump. Add both." and a Look here to the "Add the two jumps" spot. Way 1's 52 stays hidden ("✓"), so the 52 has to come from 22 + 30 (`c7_u3_cfu_q1_way2_total_miss1/2.png`).
- **The procedure-follower, Mia.** Her words no longer say "came back". On "4:38 to 5:33, jumped 1 hour to 5:38, then to 5:33, took her second jump away", they must see that 5:38 is past 5:33. A wrong "No" keeps the question and plays the replay toward "− ?" (`c7_u3_mia_wrongtap_end.png`).
- **The student with a gap, Two ways (7:09 → 7:23).** Two wrong totals open Show me ("10 + 4 = 14 minutes"). After it, "Try one like it" is offered and "Next" waits, and way 1's 14 stays hidden until then (`c7_u3_two_way2_total_miss2.png`).

## 6. What's working well

- **Compare ways is now real work.** The student does both ways, the second total is not on screen, and the reasons offered are always true (0 false in 200,000 draws). The reply names the fact and states the cue gently.
- **Every Yes/No show-it ends on the decision.** The `same` / `dir` frames are a clean, reusable pattern.
- **No answer before its step.** In every Unit 2 and Unit 3 Practice kind, 0 answers appear in the text or on the ask/hint picture before the step, apart from C7-01 and C7-03. There are 0 missing or one-frame Show me's. No typed step has a top answer above 20%.
- **Tests:**
  - 0% repeated questions and 0% repeated trips in all three Tests.
  - Exactly 1 Yes in every Unit 3 Test sitting and 3 Yes in every Module Test sitting.
  - The five quick ways are even in the Unit 3 Test.

## 7. Rule gaps (proposed; source MG7 Time round 7)

1. **(Grades 2–5, Compare ways.)** "In a 'do it both ways' problem, no jump of the second way equals a jump of the first way (apart from a whole hour); redraw." This extends "Follow-ups are not copies" to paired ways.
2. **(All grades, Tests.)** "The no-answer-printed check covers number answers too: a typed number answer never equals a quantity of the same unit printed in another question of the sitting." The MG7 checklist says "every typed answer", but `testKit` implementations so far track only time answers.

## 8. What I could not check

- Real iPad speech and voice timing (the headless browser has no voice).
- Check q3's "Tens, then ones" variant in the browser. This run drew the jump-past variant. The tens variant was checked in code: answers 4:36, 3, 23; Look-heres `sameTens`, `sameOnes`, `sameTotal`; and the "same" frame before its first step.
- The end of the Mia wrong-tap replay in the browser. The shot at 6 s was still on step 2 of 3 at slow pace. The end frame ("− ?") was confirmed by brute force and by the Check q4 shots.
- The Unit 2 and Unit 3 Test screens in the browser (brute force only), and the landscape layout.
