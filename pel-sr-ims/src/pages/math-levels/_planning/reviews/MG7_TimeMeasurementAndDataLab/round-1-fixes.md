# MG7 Time, Measurement & Data: round 1 fixes

- **Lab:** `MG7/MG7_TimeMeasurementAndDataLab.tsx`, `MG7/TimeMeasurementAndDataLab/`
- **Round:** 1 · **Date:** 2026-12-06 · **Fixer:** the lead's Stage 5 run (Mr. Lee away; every call is marked **Lead's call (Mr. Lee away)** in `round-1-merged.md`)
- **Input:** `round-1-merged.md` (49 items: Blocker 1, Major 15, Minor 24, Polish 9; Fix 47, Skip 2)
- **Result:** 47 Fixed · 2 Skipped (C1-23; the "half tap" part of C1-21) · 0 Not fixed
- **Shared file changed:** `shared/components/MathText.tsx` (one expression; **affects every lab** that stacks a mixed number: the voice now says "2 and 3 fourths"). Logged in `SHARED_FIXES_LOG.md` and `MG7_COORDINATION.md` (Done).

## Items

| ID(s) | Sev. | Status | What changed (where) |
|---|---|---|---|
| C1-01 + E1-14 (U1) | Blocker | Fixed | Set the hands draws `offFive(6, 29)` in Practice and Test, so "Which number is the minute hand just past?" is never 0. Brute force: 0 draws with a 0 answer (`units/TellingTimeToTheMinute.tsx`, `TellingTimeToTheMinuteTest.tsx`). |
| C1-02 (U2) + E1-26 + E1-18 + E1-16 | Major | Fixed | "Is Ben right?" (title and type label). Follow-up is the first jump to the hour, never Ben's number. No claims: the 100-minute slip, the extra only, or ±10. Trips run 65–110 minutes, so claims of 100+ are Yes 44% of the time and under 100 Yes 55% (size does not decide). `benClaim` in `units/common.tsx`; Practice, Test and Module the same. |
| C1-02 (U5) | Major | Fixed | Lena: on Yes the follow-up asks the whole squares; on No, the votes; No claims include halfway bars. `lenaClaim` moved to `units/graphData.tsx` (the Test no longer imports the unit file). |
| C1-02 (U6) | Major | Fixed | "The same mark?": the crayon is on the ruler with no length printed. "Is the crayon 2 and 1 half inches long?", then "How long is the crayon? Type the whole inches, then how many fourths." The 4 is printed (`den: 4`), so a Yes is typed 2 2/4 and is not copied from the claim. Practice, Test and Module. |
| C1-03 | Major | Fixed | Two-step ("How many more votes for Fish than for Dogs and Cats together?") and "how many fewer" graph problems in Practice, the Test (`twoStepQuestion`, `compareQuestion(bars, fewer)`), the Check (Q4) and a new Watch tab "Two steps". |
| C1-04 + E1-22 + P-11 | Major | Fixed | A 4th kind, **Compare** (how much heavier / lighter, how many more liters), solved by subtracting. It has a Watch tab (`compareFrames`), a Practice type, a Test slot and a Module slot. Each pair has sensible amounts (`COMPARE_PAIRS` in `units/common.tsx`: a cat 3–8 kg, a dog 20–45 kg; the screenshots had shown a 48 kg cat). Every kind has several wordings, and "more" appears in put-together stories too. Wrong-answer lines describe the situation, not a keyword: U5 "Look at the 2 bars…", U6 "Line up the 2 stacks of X's. Count the extra X's." |
| C1-05 + E1-08 + C1-17 + E1-21 | Major | Fixed | Share draws 2, 3, 4, 5 or 10 jugs with 2–10 in each (`shareFact`; brute force: only those jug counts). Wording and Watch captions are as agreed. Key Idea adds the sharing line. |
| C1-06 + C1-07 + round-0 open item 2 | Major | Fixed | `plotPlan` in `diagrams/rulerScenes.tsx` builds plot data from chosen counts. The asked length gets 2–5 X's; for compare, the difference (1–3) is picked first. Half of the Make-a-plot and How-many-more Practice plots show whole-number labels only, with the hint "Start at 2. Count the marks: 1, 2, 3 fourths."; Look here and Show me still light the stacked label. The Test's make-a-plot board uses whole-number labels. Brute force: no Unit 6 answer is over 40%. |
| C1-08 + E1-20 + E1-07 + P-9 | Major | Fixed | Check Q4 uses the 1-liter water bottle on a kilogram scale (→ kilograms, then 1). Which unit? asks about heavy water containers and big things that hold liquid. The sign reads "How heavy? grams or kilograms." / "How much it holds? liters." |
| E1-01 | Major | Fixed | `TimeSay` (`diagrams/kit.tsx`): every colored time is one spoken span. |
| E1-02 | Major | Fixed | "How many minutes is that?" plus the new diagnose line. |
| E1-03 + G-5 | Major | Fixed | "is not at … yet" everywhere. |
| E1-04 + E1-05 + E1-23 + P-14 | Major | Fixed | Graph icons are apple, paw, medal and cookie, each with a spoken name ("Key: each apple is 5 votes"). There is never a ⭐. "She says Dogs got 25 votes." |
| E1-06 | Major | Fixed | Shared `MathText.tsx` `StackedNumber`: `data-tts-say` is "W and N/D". Render-checked: MG9 "3 and 3 fourths", MG10 "2 and 3 eighths", MG6 "1 and one half". |
| E1-09 + C1-09 (U6) | Major | Fixed | "A crayon starts at 0. The crayon goes past 2. It ends 3 fourths past 2. How long is the crayon?" The words draw asks only the length. |
| E1-10 | Major | Fixed | "Color votes" dropped; "Snack votes" added (Popcorn, Grapes, Crackers, Yogurt). |
| C1-09 (U3, U5) | Minor | Fixed | The bucket words draw asks only the reading; the picture-graph words draw asks only the total. |
| C1-10 | Minor | Fixed | k = 0 hint and Show me count the small marks. |
| C1-11 + E1-17 + E1-16 | Minor | Fixed | Start hours 1–12 (times wrap; typed answers use `hm()`, and brute force shows hours 1–12 only). About 1 in 5 end-time and how-long draws stay in one hour. Starts / ends / done wording. Watch tab names and Key Idea updated. |
| C1-12 | Minor | Fixed | Trips of more than an hour run 60 + 5 to 25 minutes in the Test (`hourQuestion`). |
| C1-13 + C1-24 | Minor | Fixed | Twin Test slots use different ranges. U2: end-time jumps 15–30 / 31–42 / 43–55. U3: kg dials 20 and 50 (each now names the thing weighed); buckets by 2s and by 5s; units for mass and for holds. U4: groups and share use 2/5/10 and 3/4. U5: bars by 5 and by 2/10. U6: measure ends 1 or 3 fourths past in one slot and on the middle mark in the other; one count asks about a fourth length and one about a whole inch. Header comments are corrected. |
| C1-14 | Minor | Fixed | The Check numbers differ from the Watch: U1 Q2 is 9:37; U6 Q2 asks about 2 2/4 (Watch: 2 3/4); U6 Q3 uses 3 2/4 against 3 1/2 (Watch: 2 3/4). |
| C1-15 | Minor | Fixed | The Pets bar graph counts by 10s with Fish at 35 (halfway); new `LOOK.halfBar`. |
| C1-16 | Minor | Fixed | U4 same-unit frame ("300 grams + 200 grams: the same unit, add: 500 grams"). U1 2:58 ends past the 12 ("It is 3:02."). U6 adds "1 fourth and 3 fourths are not the middle." |
| C1-18 | Minor | Fixed | Same units?: the buttons are shuffled; it asks "how heavy" or "how much it holds" half the time each. |
| C1-19 + bathtub | Minor | Fixed | Each item has a sensible range (`readingIn`); bucket readings appear only for things a bucket can hold; bathtub, fish tank and pool are "how much it holds" picks. |
| C1-20 | Minor | Fixed | The dial radius is 140; labels sit in a second layer above the needle. |
| C1-21 + E1-12 (U5 draw) + P-13 | Minor | Fixed (picture, words) · Skipped (half tap) | Draw the graph: Show me and the finished step show the finished graph; `plural()` is used for votes, squares and pictures. Lead's call: students draw whole pictures only. The "half tap" is left for Stage 6 as a shared idea. |
| C1-22 | Minor | Fixed | `LOOK.until` "Look here. Count on to the 12." is on the Watch until-frame and used by Check Q3. |
| E1-11 | Minor | Fixed | Plain unit titles: U2 "How Much Time Passed"; U3 "How Heavy? How Much Does It Hold?"; U4 "Stories About Mass and Liquid Volume"; U5 "Picture Graphs and Bar Graphs"; U6 "Measure to a Fourth Inch, Then Make a Line Plot". Each standard word (elapsed time, mass, liquid volume) is taught once in a Watch caption. Ids and MODULE_ID are unchanged. |
| E1-12 (U1, U6) | Minor | Fixed | `plural()` is used for minutes, fourths and X's. Brute force: no "1 minutes" / "1 fourths" / "1 votes"… in any draw. |
| E1-13 | Minor | Fixed | "The labels on the bucket go by 2s."; "Omar takes out 17 kilograms."; "Each inch has 4 equal parts." |
| E1-14 (rest) | Minor | Fixed | "How many equal parts are in each inch?", "Which whole inch does the crayon go past?", "How many votes does each apple stand for?", "How many minutes are in 1 hour?", "How many minutes from 20 to 45?" |
| E1-15 | Minor | Fixed | "How many minutes long is soccer?" |
| E1-19 | Minor | Fixed | "The red needle points to how heavy it is."; the bucket answer reads "7 liters". |
| E1-24 + P-4 | Minor | Fixed | Set-the-hands prompt "Tap the buttons to move the hands. Then tap Check."; hints "Tap + 5…"; aria-labels say "forward". |
| E1-25 | Minor | Fixed | "The minutes are right. Now tap + 1 hour or − 1 hour to get to {h}." |
| E1-27 | Minor | Fixed | "After 10:59 comes 11:00. The hour is 11."; "Jump back, not forward." |
| E1-28 | Minor | Fixed | U4 Check wording, as agreed. |
| E1-29 | Minor | Fixed | "Make a line plot of these crayon lengths. They are in inches: …" |
| E1-30 | Minor | Fixed | `_planning/Grade-3/TimeMeasurementAndDataLab/vocabulary.md` updated (hand tags, set-hands buttons, starts/ends, elapsed time, needle, mass, water bottle, Compare, liquid volume, icons, two steps, votes, fourths/quarter inch, middle mark). |
| P-1, P-2, P-3 | Polish | Fixed | As agreed. |
| P-5, P-7 | Polish | Fixed | "45 is in 3:45, the end time. It is not how long."; wrap-ups "3:40, then 20 minutes, then 15 minutes: 4:15." |
| P-8, P-10, P-12 | Polish | Fixed | As agreed. |
| P-15 … P-19 | Polish | Fixed | Q4 why-lines; Key Idea "Line up the end of the crayon with 0. Find the last whole inch it passes…"; the quarter-inch line moves to the fourths step; "…inches long than … inches long?"; label "How many more? How many in all?". |
| P-20 | Polish | Fixed | Home: "Read buckets in liters and scales in grams and kilograms." |
| C1-23 | Polish | Skipped | The Watch is play-only; Check Q4 and Set the hands give students the real clock right after it. |

## Module Test

`units/ModuleTest.tsx` still has 30 questions with 6 Yes/No slots (3 Yes, 3 No each sitting). These draws changed:

- Unit 3: the kilogram, bucket and unit questions pick their range each sitting.
- Unit 4: Take away is replaced by **Compare** (subtracting is still tested). Groups and share pick their range.
- Unit 5: one slot is a two-step or "fewer" bar question.
- Unit 6: one count slot asks about a fourth length or a whole inch.

Unit 2 uses the new Ben claim. Unit 6 uses the new crayon-on-the-ruler half question with the printed 4.

## Verification

- **Type check** (`npx tsc --noEmit -p tsconfig.app.json`): 0 errors in this lab and in `MathText.tsx`.
- **eslint** (changed files): 0 errors. The warnings are the usual react-refresh export warnings. One unused `ReactNode` import was removed.
- **vite build** (to a scratch outDir): built in 55 s with no errors (only the usual chunk-size warning).
- **English check** (`node scripts/english-check.cjs --grade 3`): 592 strings and 0 over the length limit (median longest sentence 4–7 words). 39 flags, all reviewed:
  - Plural flags are on `N` placeholders.
  - "whole" is the math word.
  - "in all" is kept, since it has been taught since K.
  - The echo-question flags are statements.
  - The paren-aside (U2 Key Idea) was agreed in C1-11.
- **Test imports:** no Unit Test imports a unit file. They import only `common.tsx`, `graphData.tsx`, `testKit.ts` and the diagrams.
- **Brute force** (`scratchpad/time-r1/brute.tsx`: 2,500 draws of every Practice type; 500 sittings of every Unit Test and the Module Test):
  - 0 bad texts (NaN, undefined, "1 minutes"-style plurals).
  - 0 zero answers in Unit 1.
  - 0 copied Ben or Lena follow-ups.
  - Share jugs are only 2/3/4/5/10; `hm()` hours are only 1–12.
  - Yes count is exactly half in every sitting (1 of 2 in each Unit Test, 3 of 6 in the Module Test).
  - No Unit 6 answer is over 40%.
  - Ben claims: Yes 55% when under 100, 42% when 100 or more.
  - Unit 6: the most common single answer is 39% (how-many-more step 1); every other step is 37% or less.
- **Screenshots:** `screenshots/round-1/`, 820×1180 and 1180×820, headless Edge, through a temporary harness (`wfh-time/`, deleted after). They include `u1-set-hands-showme`, `u6-make-plot-showme`, `u5-draw-showme`, the Unit 6 Check, same mark, how many more and measure screens, the Unit 6 Test half and make-a-plot questions, and the Watch for Units 1, 3, 4, 5 and 6.
  - **Port:** port 9975 was already in use by another session's `vite --port 9975` (started 1:02 AM, not this run's), so the harness ran on 9985. That process was left alone.

## Noticed, not fixed (for the next round)

- **U3 Test, the two bucket slots** (by 2s and by 5s) can show the same reading in one sitting (about 8% of sittings). The pictures differ (different labels), so the shared no-repeat key does not treat them as a repeat. Naming the container per slot would remove it.
- **U3 Test, "Which unit?"**
  - The mass slot answers "kilograms" 66% of the time (it includes the water-bucket trap).
  - The holds slot is always "liters".
  - Both are as merged (C1-13). A later round could mix a "how heavy is the bucket of water" item into the holds slot.
- **U5 Test and Module:** the same "How many votes for X?" with the same answer appears in about 0.5% of sittings (different graphs).
- **U4 Test take-away / kind stories** still say "A jug has 40–90 liters of juice" (a very big jug). "A tank" would fit the numbers better.
