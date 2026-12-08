# MG7 Time, Measurement & Data: round 8 curriculum review (elapsed-time redesign, final round)

- **Lab:** MG7 Time, Measurement & Data (`MG7/TimeMeasurementAndDataLab/`)
- **Round:** 8, a re-review after `round-7-fixes.md`, and the last round for this redesign. Date: 2026-12-07.
- **Scope:**
  - Unit 2 "Get to the Hour" (`units/ElapsedTimeAndIntervals.tsx` + Test)
  - Unit 3 "More Than One Way" (`units/MoreThanOneWay.tsx` + Test)
  - the Module Test
  - `units/testKit.ts`, `units/common.tsx`, `units/waysLogic.ts`, `diagrams/timeScenes.tsx`
- **Band assessed:** grade 3 (the 2nd–3rd band). The grade 3+ checks "No printed computation" and "Compare ways" apply.
- **Evidence:**
  - **Brute force.** I bundled the real files with esbuild and ran them from the scratchpad (`c8/brute.tsx`, `c8/full.log`). The run covered:
    - 20,000 `drawFor` draws per way.
    - 100,000 sittings each of the Unit 2 and Unit 3 Tests, and 33,333 Module Test sittings. Prompts and the Test pictures were read for the first 3,000 sittings of each.
    - Practice: 3,000 problems each of Two ways (both start picks) and Any way, and 400 each of Mia's way, When does it end? and the four Unit 2 kinds. For each typed step, the answer was checked against the story, earlier prompts, earlier explains (hidden ones skipped), the ask picture and the hint picture. Only pieces that are actually shown were read.
    - 100,000 `samePair` draws and 20,000 Mia draws.
  - **Browser.** Headless Edge at 820×1180 with touch. The harness was `pel-sr-ims/wfh-time-c8/` on Vite port 9986 with `--strictPort`. I used a fake clock to time the Watch, and seeded "intro done" in guest progress to open Practice. **This round I also walked the Test screens:** all 10 Unit 3 Test questions, all 10 Unit 2 Test questions, and the start of the Module Test. Screenshots are `screenshots/c8_*`. The harness is deleted and Vite is stopped.
- **Assumed:** nothing new beyond the round-6 and round-7 inputs.

## 0. Status of last round's fixes

All 15 rows of `round-7-merged.md` were marked **Fix**.

| ID | Status | How checked |
|---|---|---|
| E7-01 "Tens, then ones" reply always true | **Fixed** | `waysLogic.ts:257`: "Same hour. {d} is {tens} and {ones}." Brute force: 0 false cue lines. The tens + ones always add to the length, and the length is always e − s. |
| C7-01 way 2 copies a way-1 jump | **Fixed** | `waysLogic.ts:168`. A shared jump (other than 60) between the cue's way and its pair: **0 of 100,000** (20,000 per way). Equal jumps 0, back jump = total 0, `drawFor` never ran out of tries. Practice Two ways had 0 answers on screen before their step (text, ask picture or hint picture) in 3,000 problems. |
| C7-02 minutes answer printed in another question | **Fixed** | `testKit.ts:363-433`. A "how many minutes" answer equal to an "N minutes" printed anywhere in the sitting (own question included): **Unit 3 0%, Unit 2 0%, Module 0%**. No sitting ran out of redraws, and the slot answer spreads are unchanged. |
| C7-03 same-hour start minutes = answer | **Fixed** | `common.tsx:76`. End minutes = 2 × start minutes: **0 of 100,000** `samePair` draws. |
| C7-04 Compare box pushes the Check | **Fixed (its own part)** | The dashed "Watch both ways to compare." box holds the space (`c8_u3_explore_45s.png`). When the Compare box opens, it replaces the placeholder in place. **But the Check still moves, for another reason** (the Watch's step list). That is the fixer's open item 1, rated below as **C8-01**. |
| E7-02 "Why did you like it here?" | **Fixed** | `MoreThanOneWay.tsx:186, :968`. |
| E7-03 "How many minutes back from 11:10?" | **Fixed** | `:1259`. Browser: "53 minutes is a little less than 1 hour. How many minutes back from 9:56?" (`c8_u3_end_step2.png`). |
| E7-04 Mia's claim "took the second jump away from the first" | **Fixed** | `waysLogic.ts:318`. P(Yes \| "added") 0.50 and P(Yes \| "took … away") 0.50. Seen on the Unit 3 Test (`c8_u3_test_q2.png`). |
| E7-05 Check q1 on two lines | **Fixed** | `:383-385`. Browser: the story line, then "Way 1: Jump past, come back. Jump 1 hour from 4:38. What time is it?" (`c8_u3_explore_45s.png`). |
| E7-06 "That adds the back jump. Take it away: 60 − 8." | **Fixed** | `:430`, `:342`. |
| E7-07 "4:44 is before 5:00." | **Fixed** | `:342`. |
| E7-08 Any way hint ends "Add the two jumps: a + b." | **Fixed** | `:1090` (forward cases). |
| E7-09 "Yes! 60 + 29. No new ten." | **Fixed** | `waysLogic.ts:203`. |
| E7-10 small wording + Unit 2 "Mia" → "Noor" | **Fixed** | `:1121`, `:736`, `:1158`, `:264`. "Mia" is gone from the Unit 2 Test and Practice name lists (`ElapsedTimeAndIntervalsTest.tsx:20`, `ElapsedTimeAndIntervals.tsx:368`). The Unit 5 "Mia" is a separate open item (see section 0b). |
| L7-01 Key Idea same-hour line | **Fixed** | `:1315`. Seen in the browser (`c8_u3_end_step2.png`). The cue words match the hints and replies. The line is true for every Unit 3 problem, since both same-hour ways are offered and either is accepted. |

**Totals: 15 Fixed, 0 Not fixed, 0 Fixed-but-caused-a-new-problem.** C7-04's own change works. The Check still moves because of the Watch's step list (open item 1 below). The C7-04 fix didn't cause that.

**Shared code:** the fixer changed no shared file this round. There is nothing to re-check in other labs.

### 0b. The fixer's 4 open items (`round-7-fixes.md` §6), rated

| Open item | My rating | Why |
|---|---|---|
| 1. The Watch pair grows ~330 px while it plays, so the Check moves | **Minor. Real, and a bit worse than noted. Fix it (C8-01).** | Fake-clock browser run, measuring the top of the Check q1 box over time (page px). At load it is at 1995. During the pair it moves down 257 px, from 1995 to 2252 (0–40 s). When the pair ends (~80 s), the carousel goes on to "Jump 1 hour first" and the Check jumps **up 404 px** (2252 → 1848). It then creeps down again while that example plays (1848 → 2037 at 120 s), and keeps going for the later tabs. Watch first frees the Check after the first example, so a student typing in q1 has the box slide under their finger three times. The fix is lab-local (see C8-01). |
| 2. "Mia" also in the Unit 5 Module Test Yes/No | **Polish. Leave it (no fix).** | Both Yes/No slots are in every Module sitting ("Is Mia right?" in slot 10 and "Mia has … grams of flour … Can she add …?" in slot 20), so two Mias appear 100% of the time. They are 10 questions apart, in different stories, about different ideas, and neither story depends on knowing "Mia's way". No learning harm. Renaming Unit 5's Test Mia would break the match with Unit 5's Explore and Practice ("Mia has 300 grams of flour"), which matters more. |
| 3. "an easy number" (it ends in 0) is explained only in a reply | **Polish. Small fix (C8-03).** | In Practice and the Check, the easy number is always given ("Jump 30 minutes from …", "30 is an easy number. Jump 30 …"). No step asks the student to choose it, so nobody gets stuck. But the Key Idea now tells them to "jump past to an easy number", and only the reason button's reply ever says what makes it easy. One Watch caption change closes this. |
| 4. Two "When does it end?" steps open alike | **Polish. Optional (C8-04).** | "53 minutes is close to 1 hour. Jump 1 hour …" then "53 minutes is a little less than 1 hour. How many minutes back …?" (`c8_u3_end_step2.png`). The two openers do teach the two halves of the move (go a whole hour, then come back), so they are not harmful. They are near-copies, though. Step 2 can give the reason to come back instead. The wording belongs to the English checker. |

## 1. Verdict

**Ready for students.** Every round-7 fix holds in code, in the brute force and in the browser:
- 0 shared jumps.
- 0 minutes-answer leaks in all three Tests.
- 0 repeated questions or trips.
- 0 answers on screen before their step in any Unit 2 or Unit 3 Practice kind.

There are no Blocker or Major findings. One Minor finding is left: the Watch moves the Check up and down while a student types (C8-01), together with the Compare box sitting under a different trip once the carousel moves on. The rest is Polish.

## 2. Top changes (all small)

1. **C8-01 (Minor):** hold the Watch's height, so the Check stops sliding while the carousel plays.
2. **C8-02 (Polish):** let the Compare box show its own trip. It opens after the carousel has already moved on to a different trip.
3. **C8-03 (Polish):** in Watch e, say why 30 is easy: "it ends in 0".
4. **C8-05 (Polish):** track follow-up time answers in `testKit` (1.1% of Module sittings print the Unit 1 near-the-hour answer elsewhere).
5. **C8-04 (Polish):** give "When does it end?" step 2 its own opener.

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 2 Get to the Hour | Strong | OK | Strong | Strong | Strong | Strong | Strong | Strong |
| 3 More Than One Way | Strong | OK | Strong | Strong | Strong | Strong | Strong | OK: the Check slides while the Watch plays (C8-01) |
| Module Test (time slots) | Strong | OK | n/a | n/a | n/a | Strong | Strong | Strong |

## 4. All findings

### Unit 3: More Than One Way (Explore)

**C8-01 · Minor · Layer 8: The Check moves up and down while the Watch carousel plays**
- **Who it hurts:** the first-timer who starts Check q1 once Watch first frees it. While they type 5:38, the box moves under their finger. Twice it moves down (the pair's step list grows, then the next tab's list grows). Once it jumps up 404 px (the carousel switches from the pair to "Jump 1 hour first").
- **Evidence:**
  - Browser with a fake clock, top of the q1 hour box (page px): 1995 at 0 s, 2064 at 15 s, 2158 at 25 s, 2251 at 35 s, 2252 at 45–75 s, **1848 at 85 s**, 1898 at 100 s, 2037 at 120 s.
  - Screenshots: `c8_u3_explore_load.png`, `c8_u3_explore_45s.png`, `c8_u3_explore_120s.png`.
  - The C7-04 placeholder itself does not move anything. The moves come from the carousel's step list (`StepCarousel`, shared), which grows by one row per step and changes length when the tab changes.
- **Fix (lab-local, no shared change):** wrap `<Watch />` in `MoreThanOneWay.tsx` `Explore` (`:667`) in a box with a fixed `minHeight` equal to the tallest the Watch gets. That is the pair with all 5 steps listed at 820 px, measured. Then nothing below it moves while any tab plays. Check at 820×1180 and 1180×820 that the q1 box stays put from 0 to 120 s.
  - If the lead prefers a shared fix: give the `StepCarousel` step list a min-height of the longest example's list. That fix needs the usual one-problem-type check in every other lab that uses it.

**C8-02 · Polish · Layer 3/8: The Compare box opens under a different trip**
- **Who it hurts:** the first-timer. When the pair has played, the carousel moves straight on to "Jump 1 hour first" (8:05 → 9:55). The Compare box then opens beneath it, titled "Compare ways: 7:41 to 8:32" (`c8_u3_explore_120s.png`). The pictures it refers to are gone from the screen. The buttons still carry the number sentences ("Get to the hour: 19 + 32", "Jump past, come back: 60 − 9"), so the student can still answer, but they can't look back at the two ways.
- **Fix:** add the two finished stills, side by side, inside `CompareWays`, as Check item 2 already does (`:503-507`, `WayPanel` + `Still … at.total`). Raise `COMPARE_H` to the new measured height so the placeholder still holds the space. A cheaper alternative is a "See both ways" button in the box that switches the carousel back to the pair tab.

**C8-03 · Polish · Layer 2: "an easy number" is never defined where it is taught**
- **Who it hurts:** the student with a gap. The Key Idea says "jump past to an easy number". The Watch e caption says "Jump 30, an easy number" (`timeScenes.tsx:530`). Only the "Its first jump is 30, an easy number" reason's reply says "30 ends in 0".
- **Fix:** in `waysFrames` (`timeScenes.tsx:528-531`), for `nicePast` make the j1 caption "Same hour. Jump **30**. It ends in 0, so it is an easy number: 9:23 to 9:53." The words are the English checker's call. No other screen needs to change.

**C8-04 · Polish · Layer 2: The two "When does it end?" steps open with the same words**
- **Evidence:** `MoreThanOneWay.tsx:1245` "{len} minutes is close to 1 hour. Jump 1 hour …", and `:1259` "{len} minutes is a little less than 1 hour. How many minutes back from {mid}?" (`c8_u3_end_step2.png`).
- **Fix (optional):** make step 2 give the reason to come back: "1 hour is too far. How many minutes back from {mid}?" Keep the hint "{len} + ☐ = 60." The English checker owns the exact words.

### Unit 2, Unit 3 and Module Tests

**C8-05 · Polish · Layer 7: In 1.1% of Module Test sittings, the Unit 1 near-the-hour follow-up's time is printed in another question**
- **Who it hurts:** the guesser, a little. In Module slot 4, "Is it past N o'clock?", the follow-up "What time is it?" has a clock-time answer (e.g. 1:48). That time sometimes appears as text in another question of the sitting. Examples:
  - "Lena starts to read at 1:48" (slot 6)
  - "Noor plays from 3:02 to 3:41" (slot 9)
  - "Show 5:08 on the clock" (slot 3)
  - "A trip is from 1:52 to 2:04" (Mia, slot 10)
- **Evidence:**
  - Brute force: **1.09% of 33,333 Module sittings** (`c8/full.log`).
  - Cause: `testKit.ts:380-383` `timeAnswer` reads only `q.step`, so a follow-up's time answer is never tracked. Round 6 checked "time answers" on `q.step` only, so this was missed then too.
  - The Unit 1 Test has the same two-part question twice (`TellingTimeToTheMinuteTest.tsx:99-100`), next to "Show h:m on the clock" (`setQuestion`). It can leak the same way.
  - Checklist: "Tests: no answer printed in another question … (target 0%)."
- **Fix:** have `timeAnswer` return the clock-time answers of both `q.step` and `q.followUp` (a list, like `minutesAnswers`), and use it in both `clash` and the `answers.add` loop. Re-run the Unit 1 Test and the Module Test (target 0%). The other slots don't change.

No other Test findings. The brute force over 100,000 sittings (Module: 33,333):

| Check | Unit 3 Test | Unit 2 Test | Module Test |
|---|---|---|---|
| Repeated question | 0% | 0% | 0% |
| Repeated trip | 0% | 0% | 0% |
| Minutes answer printed as "N minutes" anywhere | 0% | 0% | 0% |
| Time answer printed in another question | 0% | 0% | 1.09% (C8-05, a Unit 1 follow-up) |
| Yes per sitting | always 1 of 2 | none | always 3 of 6 |
| Top answer in any slot | 18.9% (slot 4) | 20.2% (slot 3) | 9.4% |
| Way mix behind "how many minutes" (Unit 3 questions) | Tens, then ones 21.4, Jump past 19.1, Same-hour jump past 21.4, Jump 1 hour first 19.1, Get to the hour 18.9 | n/a | each 19–21% |

**Browser.** The Unit 3 and Unit 2 Test screens show one question at a time with no picture, no hint and no Key Idea (`c8_u3_test_q1.png` … `c8_u3_test_end.png`, `c8_u2_test_*`).
- The two-part Mia question locks part 1 ("Your answer: Yes") before its follow-up (`c8_u3_test_q6_part2.png`).
- The follow-up "How many minutes is the trip from 3:30 to 4:25?" does not print part 1's decision or any jump.
- The Unit 2 Test time-line pictures show only the two given times (`c8_u2_test_q1_part2.png`). The jump labels and the sum are in the page but invisible, and they sit outside every read-aloud region, so Read all does not say them (checked in the browser).

## 5. Persona walkthrough highlights

- **The first-timer, Explore (C8-01).** Watch first frees the Check after the "Get to the hour" side. They tap the hour box of q1 while "Jump past, come back" plays. The box drifts down about 100 px. At about 80 s it jumps up 404 px when the carousel moves on. Nobody gets stuck, but on an iPad the tap can land on the wrong box.
- **The procedure-follower, Unit 3 Test.** Q2 reads "Mia jumped 10 minutes to 8:14, then to 8:18. She added her two jumps. Is Mia right?" The words don't decide it (P = 0.50 either way). They must see that 8:18 is after 8:14, so both jumps go forward. The follow-up asks for the whole trip (14), which no question in the sitting prints.
- **The student with a gap, "When does it end?" (words-only draw).** 8:56 for 53 minutes. Step 1 gives 9:56. Step 2 asks how many minutes back, with no picture until a miss. The hint "53 + ☐ = 60" brings it home. On step 3, a slip of 9:56 gets "That is 1 hour later. Now come back 7 minutes."

## 6. What's working well

- **Answers stay hidden until their step.** No answer appears before its step in any Unit 2 or Unit 3 Practice kind (3,000 Two ways and Any way, 400 of each other kind), counting text, ask pictures and hint pictures. The Two ways panel keeps way 1's total hidden until way 2's total is answered.
- **Compare ways is honest:**
  - 136,332 reasons offered, 0 false.
  - The cue picks the drawn way 100% of the time.
  - The five ways are even in the Unit 3 Test.
- **The Tests are clean on every path tracked so far:** no repeats, no printed times, no printed minutes lengths, and Yes/No balanced per sitting.
- **Nothing is spread too thin or too thick.** No typed Practice step or Test slot has a top answer above 22%.

## 7. Rule gaps (proposed; source MG7 Time round 8, all grades)

1. **(Explore, device):** "Content under an autoplaying carousel holds its place: give the carousel area a fixed minimum height equal to its tallest example (step list included), so a Check below it never moves while the carousel plays or changes tabs." This extends the round-7 placeholder rule (C7-04) from a box that opens to a box that grows.
2. **(Explore):** "A box that refers to one Watch example (Compare ways, a pick about one trip) shows that example's finished picture inside itself, because an autoplaying carousel moves on before the box is used."
3. **(Tests):** "The no-answer-printed check reads the answers of every part of a two-part question (step and follow-up), not only part 1." (C8-05)

## 8. What I could not check

- Real iPad speech and voice timing.
- The landscape layout (1180×820), apart from by reasoning about C8-01.
- The whole Module Test in the browser. I walked the first questions; the Unit 1 "set the clock" slot needs hands-on dragging. The time slots were checked in the brute force.
