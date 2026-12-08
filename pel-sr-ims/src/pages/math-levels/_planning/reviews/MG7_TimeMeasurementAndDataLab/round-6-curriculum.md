# MG7 Time, Measurement & Data: round 6 curriculum review (elapsed-time redesign)

- **Lab:** MG7 Time, Measurement & Data (`MG7/TimeMeasurementAndDataLab/`)
- **Round:** 6 (curriculum design checker). Date: 2026-12-07.
- **Scope:** Unit 2 "Get to the Hour" (`ElapsedTimeAndIntervals.tsx` + Test), the new Unit 3 "More Than One Way" (`MoreThanOneWay.tsx`, `MoreThanOneWayTest.tsx`, `waysLogic.ts`, `timeScenes.tsx` `waysFrames`), the Module Test and shell text.
- **Band assessed:** grade 3 (2nd–3rd band: short sentences plus pictures; taught words may be asked). Grade 3+ rules apply ("No printed computation", "Compare ways").
- **Assumed:** round 6 is a build round. There is no `round-5-merged.md`, so there is no "status of last round's fixes" table. Decision 5 is taken as A and decision 7 as "keep the ways about even" (Mr. Lee's note).
- **Already sent to the fixer by the lead (not re-reported; detail added in section 4, "Known items"):** way 1's total shows while way 2's last step is asked; the Compare box shows the answers before the student watches; Two ways has 9 steps; "you" in "When does it end?".
- **Evidence:** brute force (esbuild bundle of the real unit files). It ran 20,000 `drawFor` draws per way, 5,000 draws of each Practice kind, 100,000 sittings each of the Unit 2 and Unit 3 Tests and 30,000 Module Test sittings. Scripts and output are in the scratchpad `c6/` (`brute.out`, `brute2.out`). Headless Edge screenshots at 820×1180 with touch: `screenshots/c6_*`. The harness `wfh-time-c6/` is deleted and Vite is stopped.

## 1. Verdict

**Ready after fixes.** The redesign teaches what Mr. Lee asked for. Students do both ways and pick a way with reasons that are true for it: 0 false reasons in 200,000 checks. The cue picks the intended way in 100% of draws, each quick way is drawn 20% of the time, and no Test grades the way. The one Major problem is in the Check. After a right Yes or No, the replay plays past the follow-up's answer: "4:16 to 4:46", and then the box asks for 4:46. In the Mia question, the replay shows "− 11", and then the box asks for 11. Every student sees this, including students who answered right.

## 2. Top 5 changes

1. **C6-01 (Major):** end the Unit 3 Check q3 and q4 show-it before the follow-up's answer. Every student sees it after a right tap.
2. **C6-03 / C6-02:** make Mia's Yes or No depend on the times, not on the words "came back". Stop the Practice wrong-tap replay before the back jump's number.
3. **C6-04:** the Key Idea should name the fourth cue case: "Much smaller? Get to the hour."
4. **C6-14 / C6-16:** fix Unit 2. The same-hour Check q1 points to a "jump to the hour" step that doesn't apply to it, and no Watch step shows a trip of more than an hour, although 3 of the 10 Unit 2 Test questions are such trips.
5. **C6-06 / C6-07 / C6-08:** clean up the number draws: a back jump equal to the answer, two way-2 steps that copy way 1, and repeated trips in the Tests.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 2 Get to the Hour (changed parts) | Strong | OK | Weak: no Watch step for trips of more than an hour; the q1 Look here doesn't fit | OK | OK | Strong | OK: same trip twice in 0.21% of Tests | OK |
| 3 More Than One Way | Strong | OK | OK: Key Idea misses a cue case | OK | Weak: replays print the follow-up answer | Strong: 0 bad draws and 0 false reasons | Weak: Mia is decided by its words | OK |
| Module Test (Units 2–3 slots) | Strong | OK | OK | n/a | n/a | Strong | OK: 3 Yes every sitting, no repeats among the time slots | n/a |

## 4. All findings

### Unit 3: More Than One Way

**C6-01 · Major · Layer 5/7: The Check's Yes/No replays show the follow-up's answer, on the right path too**
- **Who it hurts:** every student, the guesser most. The shell turns on `PlayShowOnRight`, so a RIGHT tap also replays the show-it.
- **Evidence:**
  - q3 (`MoreThanOneWay.tsx:393`) is `showPicture={<Show … from={q3.at.ask} to={q3.at.j1} />}`. The j1 frame says "Same hour. Jump 30: 4:16 to 4:46" and tags **4:46**. The next box is "Jump a nice 30 from 4:16. What time is it?" (answer 4:46). Screenshots: `c6_u3_cfu_q3_right_t2.png`, `c6_u3_cfu_q3_right_t5.png`. Page text after the right "Yes": "Step 2 of 2 … Same hour. Jump 30: 4:16 to 4:46."
  - q4 (`:471`) plays `ask → j2`. j2 says "6:46 is past 6:35. Come back **11** minutes" and draws "− 11". The follow-up then asks "How many minutes did Mia come back?" (answer 11). Screenshots: `c6_u3_cfu_q4_right_t0/t3/t6.png`.
  - The checklist rule "Replays and explains never show a later answer" covers this exactly.
- **Fix:**
  - q3: end the show-it on a frame that only marks both hours. Add a `same` frame to `waysFrames` (ring the two hour digits, caption "Both are in the 4 hour"), or use `to={q3.at.cue}` with a same-hour cue.
  - q4: end at `j1` and add a frame that draws the back arc labelled "− ?" with the caption "She came back. Coming back takes away." Put the number only in the j2 frame that the follow-up's own show-it uses.

**C6-02 · Minor · Layer 5: The Practice "Mia's way" wrong tap prints step 2's answer**
- **Who it hurts:** the guesser. The wrong tap already costs the star, so this is Minor.
- **Evidence:**
  - The plan row 0 is `{ ask, from: ask, to: j2, playOnMiss: true }` (`:987`), and `showMe: "She came back ${w.b}. …"` (`:996`).
  - The end frame shows step 2's answer in 4000/4000 draws (brute force).
  - Screenshot `c6_u3_mia_wrongtap_end.png`: the replay is at "+ 7" and goes on to "+ 22", which is the second-jump answer.
- **Fix:**
  - Use the same "− ?" / "+ ?" direction frame as C6-01.
  - Change `showMe` to "She came back. Coming back takes away." and, for forward moves, "Both jumps go forward. Adding is right."

**C6-03 · Minor · Layer 7: The words in Mia's story decide her Yes/No**
- **Who it hurts:** the procedure-follower. They learn "came back + added = No" and never look at the times.
- **Evidence (`miaStory`, `:951`, and `miaWords` in the Test):**
  - "took the back jump away" means Yes in 767 of 767 draws.
  - "came back … added" means No in 2069 of 2069 draws.
  - The story itself names the direction ("came back" / "jumped to"), so the student never has to see that 6:46 is past 6:35.
- **Fix:** write the second move the same way in every draw: "Then she jumped to 6:35." The student must then notice that 6:46 is later than 6:35, so the jump went back. Keep "She added her two jumps." and "She took away …" as the claim. For a fair No both ways, also draw a wrong "took away" claim on two forward jumps about a third of the time, so neither claim wording predicts the answer. Make the same change in `MoreThanOneWayTest.tsx`. The hint stays "Did Mia jump forward both times, or did she come back?"

**C6-04 · Minor · Layer 3: The Key Idea leaves out one of the cue's cases**
- **Who it hurts:** the student with a gap who uses the Key Idea as a checklist.
- **Evidence:**
  - The Key Idea (`:1162`) gives three cases: same hour, end minutes bigger, a little smaller.
  - The cue (`cueHint`) has a fourth: "Look at the minutes first. 14 is less than 52. Get to the hour first." It is the quick way in 20% of draws (`hour`), and the Test has 1–2 such questions.
  - Checklist: "the Key Idea names both" outcomes.
- **Fix:** add "Much smaller? Get to the hour first." after "A little smaller? …". The English checker may want to trim the rest.

**C6-05 · Minor · Layer 3: Two Check "how many minutes" steps open a Look here that doesn't fit the step**
- **Evidence:**
  - q1's "How many minutes is it this way?" uses `look: LOOK.hourRest` ("Look here. Then jump the rest.") (`:306`).
  - q3's "How many minutes does Lena paint?" uses `LOOK.samePastBack` ("Look here. Come back to the end time.") (`:456`).
  - Neither line is about adding or taking away the jumps. Watch examples a and e have no total spot.
- **Fix:**
  - Add `{ spot: "u3-hour-total", lookFrom: ex.a.at.total }`, said as "Look here. Add the two jumps."
  - Add `{ spot: "u3-same-past-total", lookFrom: ex.e.at.total }`, said as "Look here. Take away the back jump."
  - Use them for those two steps.

**C6-06 · Minor · Layer 6/7: A slip gives the right answer in some draws**
- **Evidence:**
  - In 306 of 20,000 Two-ways draws (1.5%), the back jump equals the total, for example 4:53 → 5:23 (60 − 30 = 30). Here "That is the back jump." (the named slip) is the right answer. Brute force: `back jump = total`.
  - The `hour` way has a = b in 3% of draws (11:50 → 12:10: + 10, + 10), so step 2 copies step 1.
  - Checklist: "The trap number never equals the right answer."
- **Fix:** in `drawFor`, redraw when `sm − em === 30` for the `hour` kind, and when `60 − sm === em`.

**C6-07 · Minor · Layer 7: Nice "Tens, then ones" draws copy way 1's step**
- **Evidence:**
  - In nice `tensOnes` draws (`d = 10k + 5`, about 5% of Two ways), way 2 step 2 ("Now jump from 10:45 to 10:50") is 5. That is the same number as way 1's "Back 5 minutes" in the step list above it.
  - Seen in the browser: `c6_u3_two_way2_total_ask.png` (10:25 → 10:50).
- **Fix:** don't draw nice minutes for `tensOnes` (`canNice = best !== "nicePast" && best !== "tensOnes"`), or draw the nice length with ones 1–4.

**C6-08 · Minor · Layer 7: Unit 3 Test: the same trip twice, and an answer printed in another question**
- **Evidence:**
  - 0.135% of 100,000 sittings ask the same trip twice: Mia's trip and an any-way question with the same times, for example 6:30 → 7:40, or 9:30 → 10:25 in both Mia questions. The names differ, so `questionKey` lets it through.
  - In 2.87% of sittings, the end-time answer (slot 8) appears as a time in another question ("Mia jumped 30 minutes to 5:33" when the answer is 5:33).
  - Checklist: "Two items, one fact" and "Tests: no answer printed in another question".
- **Fix:** give `distinctTest` a key from start and end (`KEYS` / `questionKey` override). Redraw slot 8 when its end time appears in any other prompt of the sitting.

**C6-09 · Polish · Layer 3: The Check skips two Practice/Test kinds**
- **Evidence:** the Check never asks "Tens, then ones" or "When does it end?" by jumping 1 hour and coming back. Both are Practice kinds, and the second is 1 of the 10 Test questions. Watch tab f has no Look-here spot.
- **Fix (optional, the Check is already long):** make q3 alternate between "Tens, then ones" and "Same hour, jump past", or add a Look-here spot to tab f for a later end-time Check step.

**C6-10 · Polish · Layer 4: The "Another way" reply praises a way the student didn't use**
- **Evidence:** the reply (`:898`) uses `cueLine(best, best)`, which gives "…so jumping past worked well." to a student who picked "Another way".
- **Fix:** use the "is quick here too" form: `cueLine("other" as never, best, s, e)`, or write a third phrase.

**C6-11 · Polish · Layer 1: The Unit 3 Test way mix leans toward "Jump 1 hour first"**
- **Evidence:** of the Test's "how many minutes" questions, hourFirst is the quick way in 28.6% and nicePast in 14.3% (20,000 sittings). Mr. Lee's note asks for the ways to be "relatively even".
- **Fix:** make slot 10 (now `hourFirst`, nice) a second `tensOnes` or `nicePast` question with a range that doesn't overlap slot 1 or slot 4. For example, use 2:xx–6:xx starts in one slot and 7:xx–12:xx in the other. Leave the long trip of more than an hour to slot 6 alone.
- (C6-13 is not a separate finding. It became the detail on the known "you" item below.)

**C6-12 · Polish · Layer 6: "How many minutes back?" in "When does it end?" is 5 in 32% of draws**
- **Evidence:** every nice draw forces `back = 5`. It is under 40%, but heavy (`End past` step 2 top answer 5 at 32.4%).
- **Fix:** for nice draws, use `back = pick([5, 10])`, or make nice draws 1 in 6.

### Unit 2: Get to the Hour

**C6-14 · Minor · Layer 3: Check q1 (same hour) points to a "jump to the hour" step**
- **Evidence:**
  - q1 asks about Lena from 3:20 to 3:45, with both times in the same hour.
  - Its Look here (`LOOK.long`) opens Watch "How long?" (2:50 → 3:20) at "Jump to the hour: 2:50 to 3:00 is 10 minutes". That step does not apply to a same-hour trip. Screenshot `c6_u2_cfu_q1_lookhere.png`.
  - The Unit 2 Watch has no same-hour example.
- **Fix:** point q1 at `ex.b.at.rest` ("Then jump to the end time", which is the minutes-past idea), with the line "Look here. Jump from one time to the other." Or give the "1 hour" tab a same-hour step.

**C6-15 · Minor · Layer 7: Unit 2 Test: two slots use one generator, so the same trip comes twice**
- **Evidence:**
  - Slots 7 and 9 are both `longTripQuestion()` with the same `longPair` range. Slot 3's `hourQuestion` overlaps them too.
  - The same trip appears twice in 0.213% of 100,000 sittings, for example "Sam goes on a trip from 4:35 to 5:55" and "Mia goes on a trip from 4:35 to 5:55".
  - Time answers also appear in another question in 11.9% of sittings. Most are older slots, for example start-time answer 9:17 printed in "Lena stopped at 9:17".
  - Checklist: "Two slots from one generator use ranges that don't overlap."
- **Fix:** give slot 7 `longPair` with not-nice minutes and slot 9 with nice minutes, or give slot 9 a start before :30 and slot 7 a start after :30. Key the Test by start and end. Redraw any time answer that appears in another prompt.

**C6-16 · Minor · Layer 3: No Watch step for a trip of more than an hour**
- **Evidence:**
  - The new "More than an hour" kind (`longTripProblem`, `:668`) and 3 of the 10 Unit 2 Test questions are trips of more than an hour.
  - The Watch tabs show only trips under an hour plus "1 hour = 60". The Check doesn't ask one either, and the Key Idea only says "A trip can be more than 1 hour."
  - Practice Show me teaches it, so this is Minor, not Major.
- **Fix:** add a Watch tab "More than an hour": 6:28 → 7:42, +32 to 7:00, +42 to 7:42, 32 + 42 = 74 minutes, "1 hour = 60 minutes, not 100". Point the longTrip slip line at it.

### Module Test

**C6-17 · Polish · Layer 7:** the same trip comes twice in 0.007% of 30,000 sittings: Unit 3's any-way and Mia questions with the same times. The start/end key from C6-08 fixes it. Otherwise the time slots have 0 repeated prompts, 3 Yes every sitting, and Unit 3 slots that grade only the answer.

### Known items (lead is sending to the fixer): added detail

- **Way 1's total while way 2's last step is asked.**
  - It is not only the left panel's "60 − 9 = 51 minutes". Way 1's done step (`explain: "30 − 5 = 25 minutes."`) stays in the step list above, in 5000/5000 draws.
  - The Check has the same problem: q1's column keeps "52 / Yes! 52 minutes." above "How many minutes is it this way?" (`c6_u3_cfu_q1_way2_total_ask.png`).
  - Hiding the panel sum alone won't do. Either hide way 1's step-3 answer line until way 2 is done, or reword the last step as a comparison: "Do both ways get the same minutes? ☐ minutes this way."
- **Compare box before watching.** At 820 px the floating read-aloud bar also sits over the box's question line ("Which way did you like…", `c6_u3_explore_top.png`). The bar is lab-wide, so this is Polish.
- **9 steps in Two ways.** The bucket is required, so halving it in Mixed still leaves one forced 9-step solve. The like and why steps have no wrong answer, so the load is 6 typed steps.
- **"you" in "When does it end?" step 2.** The prompt "Sam reads for 53 minutes, not 60. How many minutes do you come back?" also prints both numbers of 60 − 53. That goes against the spirit of "No printed computation" (grade 3+). Suggested wording: "Sam reads for 53 minutes. How many minutes does Sam come back from 7:56?" The hint can keep "53 + ☐ = 60."

## 5. Persona walkthrough highlights

- **The guesser in the Unit 3 Check.** They tap "No" on Mia's question because "added" sounds wrong. The right-answer replay then shows "− 11", and they copy 11 into the next box. Only "60 − 11" needs any work (C6-01).
- **The procedure-follower on Mia (Practice and Test).** They learn "came back + added means No" and pass every Mia Yes/No without reading a time (C6-03).
- **The student with a gap in Unit 2 Check q1 (3:20 → 3:45).** They type 45 and then 65, and "Look here" opens a jump to 3:00 from 2:50. That doesn't help with a same-hour trip, although the hint "Take away: 45 − 20" does (C6-14).

## 6. What's working well

- `waysLogic.ts`:
  - Every way's jumps give e − s (0 bad in 100,000).
  - Every offered reason was checked by an independent rule: 0 false.
  - The cue's way equals the drawn best way in 100% of draws.
  - Nice minutes come up about 25% of the time where allowed.
- The Two ways flow works in the browser:
  - Picking either way first loads the matching steps (the engine reads `problem.steps` live).
  - Only the side being worked changes.
  - The "Why" choices fit the way picked. For "Tens, then ones: 20 + 5" they were "It only adds / It starts with a nice jump (20) / No new ten / No hour to get to / I just like this way".
- No sum is printed in any Two ways, Any way or Mia prompt before its step (0 of 15,000, apart from the known way-1 item). "Show me" opens before its action on every step (0 one-frame Show me).
- The Unit 3 Test has exactly 1 Yes and 1 No every sitting, no repeated prompt, and no hints or pictures. The Module Test's time slots have no repeated prompts.
- Mr. Lee's reason fix holds: "It takes away a small number (8)" appears only for back ways with a back jump of 12 or less.

## 7. Rule gaps (proposed for `math-lab-builder.md`; source MG7 Time round 6; scope all grades)

1. "A Yes/No show-it ends on the decision, not on the follow-up's number: when the next box asks a jump or a time, the show-it's last frame draws that jump as '?' (the Check also replays it after a RIGHT tap)." This is a narrower form of the existing replay rule. The builder missed it because the right-tap replay is easy to forget.
2. "A Yes/No claim's wording never names the fact that decides it ('came back'); the student reads it from the numbers or the picture. Each claim wording is right in 40–60% of draws."
3. "Tests key questions by their numbers (start/end, factors), not by their words, so a name change doesn't make a new question." This is already in the checklist as "Two items, one fact"; the shared `questionKey` still doesn't do it, so it should become a shared fix.

## 8. What I could not check

- Real iPad speech, and the voice timing of the Watch pair.
- Real students' choice of ways (whether "Get to the hour" is liked most).
- The Unit 3 Test screen in the browser. The harness click went to the Module Test, so the Test was checked by brute force only.
- Landscape (1180×820) screenshots of the Two ways pair. The builder's round-6 shots cover them.
- Show me on every step of every Problem type in the browser. The brute force checked every frame slice, and the browser walk covered Two ways step 1, Any way and Mia.
