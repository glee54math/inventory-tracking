# MG7 Time, Measurement & Data: round 6 build (elapsed time redesign)

Date: 2026-12-07. Builder pass (round 0 of the build stage) for the approved elapsed-time mockup
(`mockup-elapsed/`, answers 1A 2A 3A 4A 5 → A 6A, note on 7) plus Mr. Lee's feedback the same day.
Nothing committed.

## 1. Mockup changes (done first)

`mockup-elapsed/index.html`. answers.json was not changed (checked with a checksum against the backup).

- A yellow "Changed after your review" box at the top with 4 items:
  1. Ben is gone. His spot is now "How long?" for a trip of more than an hour.
  2. Comparing ways: the student does both ways, then picks the way they liked, then picks why. Only reasons that are true for the picked way are shown.
  3. Mia's claim is about her moves ("she added her two jumps"), never a total.
  4. The number mix is 5 quick ways at 20% each.
- 4a: the compare box under Watch works (like, then why, then the reply).
- 4b: the Check table is rewritten (q1 both ways + like/why, q2 8:05→9:55, q3 same hour +30 −2, q4 Mia).
- 4c: Practice "Two ways" can be tried in the page.
- Section 5 is now "How long? (more than an hour)", with a live 135 slip.
- Section 7 has the 5-row table.

Screenshots: `screenshots/r6_mock_*.png` (top, 4a_compare, 4b_prefer, 4b_reply, 4c_practice, 4d_mia, 5_howlong, 7_mix).

## 2. Units

| # | Unit (id) | What changed |
|---|---|---|
| 2 | Get to the Hour (`elapsedTimeAndIntervals`, id kept) | Renamed from "How Much Time Passed". Check q1 is now "Lena reads 3:20–3:45. How many minutes?" (typed). The "Is Ben right?" Practice kind is replaced by "More than an hour" (same bucket `hour-60`, same index). Test: `benQuestion` is replaced by `longTripQuestion` (2 slots). Key Idea is updated. |
| 3 | More Than One Way (`elapsedMoreThanOneWay`, new) | New unit file `units/MoreThanOneWay.tsx`, Test `units/MoreThanOneWayTest.tsx`, pure logic `units/waysLogic.ts`, scenes `waysFrames` in `diagrams/timeScenes.tsx` (added only). |

Other files: `units/index.ts` (new unit after Unit 2), `units/ModuleTest.tsx` (still 30 questions, 6 yes slots, pass 28; Unit 2 has 3 slots, Unit 3 has any-way + Mia), `units/common.tsx` (`longPair` added; `benClaim`/`benDraw` removed), the shell text ("in more than one way", "questions from every unit"), and the lab CSS (`.tmd-ways-pair`, `.tmd-way-panel`).

Vocabulary: `_planning/Grade-3/TimeMeasurementAndDataLab/vocabulary.md`. The Ben row is replaced, and there is a new More Than One Way section.

No shared files changed, so there is no SHARED_FIXES_LOG entry. No entry is needed in LAB_NEEDS / levelSubsections, because units are not listed there. The lead may want to note the new unit.

### More Than One Way: Watch

A pair of time lines, "Get to the hour" and "Jump past, come back", both for 7:41 → 8:32. They run one side at a time, and the cue is "Look at the minutes first. 32 is less than 41." Tabs: Jump 1 hour first (8:05→9:55), Same hour (9:23→9:47, tens then ones), Same hour, jump past (9:23→9:51), When does it end? (2:47 + 53).

Under the pair is the Compare box: "Which way did you like for this one?", then "Why do you like it here?", then the reply. It is not graded.

### Check (one question at a time; 14 of 16 graded answers typed)

1. Omar 4:38→5:30. First Jump past: 5:38, back 8, 52 minutes. Then Get to the hour: 22, 30, 52 ("Same answer both ways!").
2. Which way did you like? Why? Then the reply plus the cue. Not graded.
3. 6:12→7:48: Jump 1 hour first, 7:12, 36, 96. The answer 136 gets "60 not 100".
4. "Are both times in the same hour?" 4:16→4:44 (Yes). Then 4:46, back 2, 28.
5. Mia's bus 5:46→6:35: "she added her jumps" → No (wrong tap: the show-it plays and the same question stays). Then 11, then 49.

### Practice kinds (buckets `two-ways`, `any-way`, `mia`, `end-past`)

- **Two ways**: pick a way to start (not graded). Then 3 typed steps for that way, on its own time line. Then 3 typed steps for the other way, on the right-hand line; only that side moves. Then "Which way did you like for this one?" and "Why do you like it here?" with true reasons only. The reply names the fact and then gives the cue gently. Example: Lena reads 3:08→4:57. The student starts with Get to the hour (52 + 57), then does Jump 1 hour first (4:08, 49, 109), likes Get to the hour, and picks "It only adds." Reply: "Yes! 52 + 57. This way only adds. 57 is more than 8, so jumping 1 hour first is quick here too." No star depends on the like or the why. Neither has a wrong answer or a hint.
- **How long? Any way**: one typed answer, with words only on half the draws. The hint is the cue plus the way. Then "Which way did you use?" (not graded), and the reply plus the cue.
- **Mia's way**: Yes/No about her moves (follow the two-button wrong-tap rule). Then her second or back jump, then the total.
- **When does it end?**: a trip a little less than an hour. Jump 1 hour, then "{len} minutes, not 60. How many minutes do you come back?", then the end time.

### Unit 3 Test (10 questions, pass 9, no pictures or hints, no Key Idea)

4 not-nice "how many minutes" questions (tens-ones, past, nice-past, hour), 1 nice question, 2 Jump 1 hour first questions (one longer), 1 end time, and 2 Mia questions (one Yes, one No, each with a minutes follow-up).

## 3. The Ben replacement (Unit 2)

"Is Ben right?" is gone from Practice, Check, the Unit Test and the Module Test. In its place: "Ben goes on a trip from 6:28 to 7:42. How long is the trip?" → jump to the hour (32), jump the rest (42), "How many minutes is the trip?" (74), with steps in words only. Typing the clock-number difference (e.g. 135 for 6:15→7:50) gets "1 hour is 60 minutes, not 100. Add the two jumps." The Key Idea says "1 hour = 60 minutes, not 100."

Saved progress: the unit id `elapsedTimeAndIntervals` and bucket `hour-60` are unchanged, and the problem-type index is unchanged. Old stars, introDone, test scores and retry debts all carry over. The new unit has a new id and starts empty. The Module key is unchanged.

## 4. Checks

- `npx tsc --noEmit -p tsconfig.app.json`: clean.
- eslint on the 10 changed files: 0 errors. The only warnings are the usual react-refresh export warnings and one unused-disable in the shell.
- `npx vite build`: OK (only the old chunk-size warning).
- `node scripts/english-check.cjs --grade 3`: 10 flags. Fixed: the Key Idea was too long and had a paren aside, and the Test explain said "in all". Left as is: "whole time/trip" in diagnose lines (homophone flag; grade 3 knows "whole"), plus 3 older flags.
- Brute force (`drawFor` 4,000 per way; 200 of each Practice kind; 400 Unit 3 Tests; 100 Unit 2 and Module Tests):
  - Every way fits its draw, and every way's jumps give e − s.
  - The cue picks the intended way in 100% of the 20,000 draws.
  - Every offered reason is true. This was checked twice: by `reasonIsTrue` and by an independent recheck.
  - No sum is printed in any prompt or story, and no answer appears in a prompt.
  - Every Show me and Look here picture renders.
  - Mia Yes/No answers are right, and her totals match. End-past lengths are 48–58. `longPair` always crosses one hour with the end minutes bigger.
  - The 6:15→7:50 slip value is 135.
  - Unit 3 Test: exactly 1 Yes. Module Test: 3–4 Yes out of 6.
  - Way balance: Practice draws use `anyBest` (20% each by design). Measured at n=200: 12–27% (sampling noise). Unit 3 Test: tens-ones 15%, past 20%, nice-past 17%, hour-first 22%, hour 16%, end time 10%.
  - One expected flag: in Two ways, way 2's last step ("How many minutes is it this way?") is asked while way 1's line still shows "= N minutes" (see question 1 below).
- Screenshots (820×1180 and 1180×820), `screenshots/r6_*`: every Watch tab, the compare reply, the Check (q1, way 2, like, why, reply, q2 slip, q3, q4 wrong tap), Two ways (start, way 1, total miss 1 and Show me, way 2, like, why, reply), Any way (ask, miss 1, which, reply), Mia (ask, wrong tap, follow-up), When does it end? (ask, back step), the Unit 2 Check q1, More than an hour (ask, slip), and the Unit 2, Unit 3 and Module Tests. The harness `pel-sr-ims/wfh-time-r6/` is deleted and its Vite is stopped.

## 5. Open questions for Mr. Lee

1. Two ways, last step of way 2: way 1's answer ("= 52 minutes") is on screen, so this step is a "same answer" check, not new work. Keep it, or hide way 1's sum until way 2 is done?
2. The Compare box under Watch shows "Both ways get 51 minutes" and both number sentences before the student has watched. Keep it, or show it only after both sides have played?
3. Two ways has 9 steps, the longest Practice in the lab. Is that OK, or should a "do both ways" problem come up only every other time in Mixed?
4. In "When does it end?" the second step says "you" ("How many minutes do you come back?") while the story is about a child. Keep it, or change it to the child's name?
