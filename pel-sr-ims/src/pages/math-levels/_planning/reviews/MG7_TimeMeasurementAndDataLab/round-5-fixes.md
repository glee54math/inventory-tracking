# MG7 Time, Measurement & Data — round 5 fixes (Mr. Lee's requests, 2026-12-07)

**Summary:** both requests done. New rule (grade 3 and up): word problems and multi-step problems no longer print the sum the student should work out from the earlier steps. The sum now shows only in the hint (after a miss or Show hint), in Show me and in the explain line. Unit 2's "count on to 60" lines now say "40 + ☐ = 60" (make 60), the same as Unit 1. Nothing committed. Shared files, glossary, LAB_STATUS, builder/strand/checklist files: not touched.

Paths are relative to `pel-sr-ims/src/pages/math-levels/`. `L/` = `MG7/TimeMeasurementAndDataLab/`.

## 1. No printed computation in word / multi-step problems (grade 3 and up)

| Where | Before | Now | File:line |
|---|---|---|---|
| Unit 2 Practice "Is Ben right?" step 4 | "How many minutes is the trip? 45 + 50 = ☐." | "How many minutes is the trip?" Hint (miss or Show hint): "Add the two jumps: 45 + 50. 45 + 15 = 60. Then 35 more." Show me is unchanged ("45 + 50 = 95 minutes", plays the total). | `L/units/ElapsedTimeAndIntervals.tsx:734-744` |
| Unit 2 Practice "Is Ben right?" step 1, **Yes** line | "Yes. 1 hour is 60 minutes, and 35 more is 95." (this worked out the trip before step 4 asked for it) | "Yes! Ben is right. 1 hour is 60 minutes." | `L/units/common.tsx:105-106` |
| Unit 2 Test "Is Ben right?" follow-up | Already had no printed sum ("How long is the trip? Jump to the hour first. 9:10 to 10:00 is ☐ minutes. The trip is ☐ minutes."). No change. | — | `L/units/ElapsedTimeAndIntervalsTest.tsx:72-79` |
| Unit 2 Practice "When does it end?" (same hour) | "Both times are in the same hour. 20 + 35 = ☐ minutes past 3." | "It ends in the same hour. How many minutes past 3 is Lena done?" Hint: "Start at 20. Add the 35 minutes: 20 + 35." | `L/units/ElapsedTimeAndIntervals.tsx:430-437` |
| Unit 4 Check q1 (tub, take away) step 1 | "Start at 52. Take away 10. 52 − 10 = ☐." | "First take away the tens in 17. How many liters are left then?" Nudge: "17 is 10 and 7. 52 − 10 = ☐." | `L/units/WordProblemsWithMassAndVolume.tsx:99-108` |
| Unit 4 Check q1 step 2 | "Now take away 7 more. How many liters are left?" | "Now take away the rest of the 17. How many liters are left?" Nudge: "17 is 10 and 7. 42 − 7: 42 − 2 = 40. Then 5 more." (The old nudge said "Then 3 more", which was wrong: 42 − 7 is 42 − 2, then 5 more.) | `:114-123` |
| Unit 4 Practice "Take away" steps 2 and 3 | "Start at 61. Take away 20. 61 − 20 = ☐." / "Take away 3 more. …" | "First take away the tens in 23. How many liters are left then?" (hint "23 is 20 and 3. 61 − 20 = ☐.") / "Now take away the rest of the 23. How many liters are left?" (hint "23 is 20 and 3. 41 − 3. Take away to the ten first.") | `:423-447` |
| Unit 4 Check q3 (share) | "Kai has 18 liters … 3 jugs. 3 × ☐ = 18. How many liters go in each jug?" and "3 × ☐ = 18" drawn over the jugs | No equation in the prompt or the picture. Nudge: "3 × ☐ = 18. Pour 1 liter in each jug. Count by 3s …". "3 × 6 = 18" appears on the picture only with the answer. | `:75, :182, :188`; picture `L/diagrams/storyScenes.tsx:118-150` (new `quiet` option) |
| Unit 4 Practice "Share" step 2 | "4 × ☐ = 20. How many liters go in each jug?" + the equation on the picture | "How many liters go in each jug?" Hint: "4 × ☐ = 20. Pour 1 liter in each jug. …". Picture uses `quiet`. | `:519-551` |
| Unit 4 Test / Module Test share question | "… into each of 4 jugs. 4 × ☐ = 20. How many liters go in each jug?" | "… into each of 4 jugs. How many liters go in each jug?" | `L/units/WordProblemsWithMassAndVolumeTest.tsx:65` |

The Explore Watch examples still show the equations ("4 × ☐ = 20", "45 + 50 = 95"), because they are the model that teaches the method. Key Ideas are unchanged.

**Checked, no change needed:** Unit 2 "How long?" (step 3 "How many minutes is it in all?", sum only in the hint), start time, Check q1–q4 (sums only in nudges); Unit 3 (reading scales, no stories with printed sums); Unit 4 Put together, Equal groups, Compare ("Start at 6. Jump up to 43. How many kilograms?" names the strategy but prints no equation; "6 + ☐ = 43" is in the hint only), Same units; Unit 5 graphs (two-step "how many more for the two together?" prints no sum; the drawn "Dogs + Cats = 35" is the answer to the step before); Unit 6 line plots; every Test and the Module Test.

**Pictures:** a still picture shows only the drawn pieces, not the step captions (the captions appear in Show me after a miss). The only equations drawn on a picture before the answer were Unit 4's "n × ☐ = total" (fixed above) and Unit 1's "52 + ☐ = 60" (left, see below). The take-away and put-together bars keep their "− 17" / "+ 17" part labels (Mr. Lee's take-away rule: both numbers shown).

### Left for Mr. Lee (Unit 1 make-60 teaching step, not changed)
- Unit 1 Check q3: "How many more minutes until 8:00? An hour is 60 minutes. 56 + ☐ = 60." `L/units/TellingTimeToTheMinute.tsx:203`
- Unit 1 Practice "Near the hour" (No side): "How many more minutes until {N}:00? An hour is 60 minutes. {m} + ☐ = 60." `L/units/TellingTimeToTheMinute.tsx:451`
- The picture draws "{m} + ☐ = 60" under the clock on the ask frame (`make60`). `L/diagrams/timeScenes.tsx:156`
These are one-step "minutes until the hour" questions where make 60 is the skill being taught (round 4 request). If Mr. Lee wants the rule here too: drop the equation from the prompt and picture, keep "An hour is 60 minutes.", and put "{m} + ☐ = 60" in the hint only.

## 2. Unit 2 jump-to-the-hour: "40 + ☐ = 60" instead of "Count on from 40 to 60"

| Where | Now | File:line |
|---|---|---|
| Check q2 (soccer 6:40) | nudge "An hour is 60 minutes. 40 + ☐ = 60."; why 60 "7:00 is 60 minutes past 6. 40 + ☐ = 60."; why 40 "40 is where you start. 40 + ☐ = 60."; show "40 + 20 = 60. 20 minutes to 7:00." | `L/units/ElapsedTimeAndIntervals.tsx:139-141` |
| Check q3 (game 10:50) | nudge "An hour is 60 minutes. 50 + ☐ = 60."; why 50 "50 is where you start. 50 + ☐ = 60."; show "50 + 10 = 60. 10 minutes to 11:00." | `:202-204` |
| Practice "When does it end?" step 1 | hint "An hour is 60 minutes. {m} + ☐ = 60."; Show me "{m} + {jump} = 60. {start} to {hour}: {jump} minutes."; diagnose "{m} is where you start. {m} + ☐ = 60." | `:471-476` |
| Practice "How long?" step 1 | same hint and Show me | `:564-565` |
| Practice "Is Ben right?" step 2 | same hint and Show me; diagnose "{m} + ☐ = 60."; the "extra only" slip now says "Jump to {hour} first. {m} + ☐ = 60." | `:714-719` |
| Unit 2 Test explains | had no count-on lines. No change. | — |
| Unit 1 and other units | no "count on … to 60" lines left (the other "count on" lines are reading clocks and scales: "count on by 1s on the small marks"). | — |

## New or changed student text (for the English check)
- "How many minutes is the trip?" · "Add the two jumps: {j1} + {j2}. {j1} + {60−j1} = 60. Then {n} more." · "Yes! Ben is right. 1 hour is 60 minutes." · "Jump to {hour} first. {m} + ☐ = 60."
- "It ends in the same hour. How many minutes past {h} is {who} done?" · "Start at {m}. Add the {len} minutes: {m} + {len}."
- "An hour is 60 minutes. {m} + ☐ = 60." · "{m} is where you start. {m} + ☐ = 60." · "{m} + {jump} = 60. {start} to {hour}: {jump} minutes." · "7:00 is 60 minutes past 6. 40 + ☐ = 60." · "40 + 20 = 60. 20 minutes to 7:00." · "50 + 10 = 60. 10 minutes to 11:00."
- "First take away the tens in {part}. How many {unit} are left then?" · "{part} is {tens} and {ones}. {total} − {tens} = ☐." · "Now take away the rest of the {part}. How many {unit} are left?" · "{part} is {tens} and {ones}. {a} − {ones}. Take away to the ten first." · "17 is 10 and 7. 42 − 7: 42 − 2 = 40. Then 5 more."
- "Kai has {total} liters of water. He pours the same amount into each of {n} jugs. How many liters go in each jug?" · "{n} × ☐ = {total}. Pour 1 liter in each jug. Count by {n}s to {total}. How many numbers did you say?"

## Changed files
- `L/units/ElapsedTimeAndIntervals.tsx`, `L/units/common.tsx`, `L/units/WordProblemsWithMassAndVolume.tsx`, `L/units/WordProblemsWithMassAndVolumeTest.tsx`, `L/diagrams/storyScenes.tsx` (additive `quiet` option on `shareFrames`). The Module Test picks up the Test change through its import. No shared files.

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: pass.
- eslint on the 5 changed files: 0 errors (9 usual react-refresh warnings).
- `npx vite build`: built, no errors (usual chunk-size warning).
- `node scripts/english-check.cjs --grade 3` on the 5 files: 0 sentences over the limit; the only flags are the lab's existing "1 points"/"whole"/"in all" notes.
- Brute force (esbuild bundle of the real files, every changed kind drawn 1,000 times, 12,000 draws in all: end time, how long, start time, Is Ben right?, the 6 Unit 4 kinds, the share Test, the Ben Test): no prompt or story contains a "+ / − / × … = ☐"-style computation; Ben's step answers add up (jump 1 + jump 2 = trip); Ben's step-4 hint always has "{j1} + {j2}" and never the total; every "{m} + ☐ = 60" hint adds to 60 with the step's answer; take-away hints hold total − tens = the answer; share hints hold n × answer = total; Show me and the step pictures render for every step. 0 failures.
- Browser (headless Edge, 820×1180, touch, temporary harness on port 9978; harness deleted, Vite stopped). Screenshots in `screenshots/`:
  - `r5_u2_ben_step4_ask.png`: step 4 asks "How many minutes is the trip?" with only the two jump arcs (+55, +30) on the picture. No sum.
  - `r5_u2_ben_step4_miss1.png`: after a miss, the hint "Add the two jumps: 55 + 30. 55 + 5 = 60. Then 25 more." and the Look here.
  - `r5_u2_ben_step4_miss2.png`: 2nd miss, Show me button.
  - `r5_u2_ben_step4_showme.png`: Show me plays "55 + 30 = 85 minutes".
  - `r5_u2_ben_step4_showhint.png`: Show hint before any answer shows the same hint.
  - `r5_u2_end_step1_hint.png`: Unit 2 "Jump to 10:00. How many minutes?" hint "An hour is 60 minutes. 46 + ☐ = 60."
  - `r5_u4_share_step2_ask.png`: share step 2, no "3 × ☐ = 21" on the jugs or in the prompt.
  - `r5_u4_take_step2_ask.png`: "First take away the tens in 35. How many liters are left then?"

## Noticed, not fixed
- Ben's step 3 hint "6:00 to 6:45 is the minutes past 6." says the answer's number inside the time (45 in 6:45). It points strongly but is allowed in Practice (self-learning rule). Not changed.
- A wrong step-4 answer that isn't a named slip gets the general "Not yet. Look at the diagram and try again." That's fine. The "100 minutes" slip line still fires as before.
