# MG7 Time, Measurement & Data — round 0 build (2026-12-06)

Built by the builder from `mockup/index.html`, `look-2026-12-05.md` and `decisions-2026-12-06.md`. Mr. Lee was away, so every choice is **Claude's call (Mr. Lee away)** and easy to undo (see the decisions file for each one and how to undo it).

Lab: `src/pages/math-levels/MG7/MG7_TimeMeasurementAndDataLab.tsx` + `MG7/TimeMeasurementAndDataLab/`. The whole lab was rebuilt on the step player. The old SVG diagrams (Clock, GraduatedContainer, InchRuler, LinePlot, ScaleGauge, ScaledBarChart, ScaledPictureGraph, `diagrams/index.ts`) are deleted.

Screenshots: `screenshots/build/` (60 files, 820x1180 and 1180x820: Explore, Check, Practice buckets, Test for each unit) and `screenshots/clock-move/before|after` (the clock move, MG5 Measurement).

## What was built, per unit

Every unit has Watch (a side-by-side pair, then tabs; every step is spoken; Check waits for the first example on the first visit), a one-at-a-time Check, Practice buckets with Look here then Show me, Try one like it (always a new problem), and a 10-question Test (pass 9, no repeats, Yes in one slot and No in the other, each Yes/No with a follow-up). Color-matched words are used in Watch, Check and Practice, but not on Tests. The Key Idea states the method and is hidden on Tests.

### Unit 1 — Telling Time to the Minute (3.MD.1)
- **Watch:** a pair, 4:23 and 2:58 (count by 5s to the last number passed, then count on by 1s; the hour hand near the next number), and a "Set the hands" tab at 9:14.
- **Check:**
  1. Clock at 4:35: "How many minutes?" → 35. Then type the time → 4:35.
  2. Clock at 9:23: "Count by 5s. Where do you stop?" → 20. "Count on by 1s. How many minutes?" → 23. Type the time → 9:23.
  3. Clock at 7:56: "How many minutes?" → 56. "Is it 8 o'clock yet?" → No ("Right!"). "How many more minutes to 8 o'clock?" → 4. Type the time → 7:56.
  4. Set the hands to 11:08 (buttons; the answer is shown after 3 misses).
- **Practice buckets:** on-five, off-five, near-hour, set-hands (the set-hands widget sits in the picture box).
- **Test:** reads on a 5, to the minute and past the 6; minutes only; words only; set the hands ×2; near-the-hour Yes/No with a follow-up; minutes to the hour.

### Unit 2 — Elapsed Time (3.MD.1), `reintroEverySolved` 20
- **Watch:** a time line with small clocks at the ends. Start at the known time, jump to the next hour, then jump the rest. Tabs: end time, how long, start time, and 1 hour = 60.
- **Check:**
  1. "Ben says it took 45 minutes. Is he right?" → No. Then "How long?" → 25.
  2. Jumps: 20, then 15, then how long → 35.
  3. 10, then 25, then the end time 11:25, then "How many minutes in 1 hour?" → 60.
  4. Pick before/after. Then 15, then 20, then the start time 7:40.
- **Practice buckets:** end-time, how-long, start-time, hour-60.
- **Test:** end time ×2, how long ×2, start time ×2, "Is Ben right?" (Yes/No plus follow-up), 1 hour = 60, a longer end time in words.

### Unit 3 — Volume and Mass (3.MD.2)
- **Watch:** a bucket in liters, kilogram dials (KG20 / KG50) and a gram dial (G500). Count by the labels, then count on the small marks. Whole units only.
- **Check:**
  1. Dial at 13: "Which label do you stop at?" → 10. Then the reading → 13.
  2. Bucket at 9: "More than 5 liters?" → Yes. Then "How many more?" → 4.
  3. Gram scale: stop label → 200. Then the reading → 230. Then "Which unit for a dog?" → kilograms.
  4. "Which unit tells how much a bucket holds?" → liters. Then the reading → 15.
- **Practice buckets:** read-container, read-scale-kg, read-scale-g, unit-choice, more-than.
- **Test:** buckets ×2, kg scales ×2, g scale, bucket in words, which unit ×2, "more than?" Yes/No with the reading as follow-up.

### Unit 4 — Word Problems with Mass and Volume (3.MD.2)
- **Watch:** put together, take away (the red slash on the part taken; jump from the known number), equal groups (count by the amount in each), share (3 × ☐ = 18; pour 1 in each), and same units.
- **Check:**
  1. Pool 52 − 17: pick the kind. Then the jumps → 42 → 35.
  2. 3 bags × 4: pick the kind. Then → 12.
  3. 3 × ☐ = 18 → 6.
  4. "Can she add 300 grams and 2 liters?" → No. Then "Which one tells how heavy?" (flour). Then → 4.
- **Practice buckets:** add, take-away, equal-groups, share, same-units (Yes about half the time).
- **Test:** put together, take away ×2, equal groups ×2, share ×2, kind of story, and "Can she add them?" Yes/No plus a follow-up.

### Unit 5 — Scaled Graphs (3.MD.3)
- **Watch:** a picture graph (read the key first; skip count; half a picture), a bar graph that goes across with the side counting by 2/5/10, a compare tab, and a draw tab.
- **Check:**
  1. Apples → 30, then grapes → 15.
  2. "Lena counted 5 squares and says 5. Is she right?" → No. Then → 25. Then how many more → 15.
  3. Build the soccer row with 3 ⚽ on the tap board. Then pick "half". Then → 5.
  4. Fish → 45. Then "How many more than Cats?" → 15.
- **Practice buckets:** read-picture, read-bar, compare, draw (the shared tap board sits in the picture box, beside a data table).
- **Test:** picture ×2 (one in words), bar ×2, how many more ×2, draw ×2, and "Is Lena right?" Yes/No plus a follow-up.

### Unit 6 — Line Plots with Fourths of an Inch (3.MD.4)
- **Watch:** measure a crayon (line up with 0, past the whole inch, the inch cut into 4 equal parts, count the fourths), make a line plot with X's, and "the middle mark is 2 fourths, the same as 1 half" ("We also say a quarter inch").
- **Check:**
  1. "Each inch is cut into how many equal parts?" → 4. "The crayon goes past which whole inch?" → 3. "How far past 3? Write the fourths as a fraction. Top number first." → stacked 1/4.
  2. Build the plot of the crayon cards on the tap board. Then how many crayons at one length → 3.
  3. "Is 2 2/4 the same mark as 2 1/2?" → Yes. Then "How many fourths past 2?" → 2.
  4. How many more → 2. Then how many in all → 10.
- **Practice buckets:** measure (whole plus stacked fraction), make-plot (tap board in the picture box, crayon cards beside it), compare (more, then in all), half-same.
- **Test:** measure ×2, measure in words, make a plot, count ×2, how many more, in all, and "the same mark?" Yes/No plus follow-up.

### Module Test
30 questions: 5 from each unit's Test bank, fresh draws with no repeats. There are 6 Yes/No questions (one per unit, 3 Yes and 3 No), each with a follow-up. Stars use the shared percent bands; 28/30 earns 5 stars and passes.

## Shared changes (all additive; logged in `SHARED_FIXES_LOG.md`, moved to Done in `MG7_COORDINATION.md`)
- **Clock moved to shared:** `shared/anim/ClockNode.tsx`. It came from MG5 `mmd.tsx` (unchanged) and adds a new `minutePos`. `mmd.tsx` re-exports it. MG5 before/after screenshots: 0 px different.
- **Typed time:** `shared/components/KCheck.tsx` gets an optional `time` box (hour : minutes) on TypeCheck/TypeStep.
- **Tap board scale:** `KCheck.tsx` gets an optional `TapBoardSpec.scale`, so bar side labels count by 2/5/10.
- No other shared file was changed. The Practice tool-slot rule lives in the lab CSS (`.tmd3-lab`).

## Claude's calls (Mr. Lee away)
- Decisions 1–17 in `decisions-2026-12-06.md` (all option A). Decision 9 was updated to match the build: it uses the shared tap board, not a lab-local one.
- Build-time calls:
  - Fast 2s/5s/10s skip counts in Watch.
  - Take away uses the red slash.
  - 1 hour = 60 is a Check step plus reintro.
  - Grams stay within 1,000.
  - A plot "compare" always asks about a length that has more X's.
  - A scale reading is never below the first label.
  - Widgets for set-hands, draw and make-plot sit inside the picture box.

## Check results
- `npx tsc --noEmit -p tsconfig.app.json`: clean (0 errors).
- eslint on the MG7 lab, ClockNode, KCheck and mmd: 0 errors and 213 warnings (react-refresh export warnings as in other labs, plus one "unused eslint-disable" copied from the MG6 shell).
- `npx vite build`: passes.
- Generator brute check: every Practice bucket, every unit Test and the Module Test draw without bad answers or errors. Yes/No is about 50/50 everywhere, and the Module Test is 150/150.
- `node scripts/english-check.cjs --grade 3`: 0 sentences over the length limit. The remaining flags are minor and kept: "in all", "Stop at the N", and plurals next to number placeholders.

## Open items (for review round 1 / Mr. Lee)
1. **No half pictures on the tap board.** Students read half pictures and half bars, but drawn rows are whole pictures only. A half tap would need a shared KCheck change.
2. **Test line plot to build still shows stacked fourth labels.** Decision 10 says Tests show whole numbers only. Test plots to read do show whole numbers only (`plotSpec` has a `wholeOnly` flag that is not used for the build).
3. **Set the hands uses buttons** (±5 / ±1 minute, ±1 hour), not dragging the hands.
4. **Graph and ruler pictures are lab-local** (`graphScenes.tsx`, `rulerScenes.tsx`) and were not moved from MG5. They are promotion candidates (noted in VISUAL_COMPONENT_TODO).
5. The Unit 6 compare Practice was fixed after the last screenshot round. Its screenshot shows the old draw, so re-shoot it in round 1.
6. **Not this lab:** earlier tsc runs showed type errors in the Division lab's ModuleTest (another builder's file). They are not fixed here, and the latest run was clean.
