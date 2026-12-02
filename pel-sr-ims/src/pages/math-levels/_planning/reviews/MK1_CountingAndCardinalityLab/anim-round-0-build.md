# MK1 Counting and Cardinality: Explore moving pictures, build report (round 0, 2026-12-02)

Built from Mr. Lee's approved mockup (`AllLabs_ExploreAnimations/mockups/mk1/project/Main.dc.html`,
"The visual is good. Go ahead and build it."). Kindergarten, audio-first. Type check
(`tsc -p tsconfig.app.json`) passes, eslint 0 errors (41 warnings, same as before), `vite build`
passes. Nothing seen in a browser or heard. Not committed.

## Files
- New: `MK1/CountingAndCardinalityLab/diagrams/MovingPictures.tsx` — CountOnFramePlayer,
  NumeralPlayer, CountMovePlayer, CompareGroupsPlayer (exported from `diagrams/index.ts`).
- New shared: `shared/anim/NumeralTrace.tsx` — one writing-order stroke path per digit 0–9
  (60 × 100 box, `pathLength=1`, stroke-dashoffset 1 → 0 over 1.2 s; reduced motion: at once);
  teen numbers pass two digits with their own tones. Exported from `shared/anim/index.ts`.
- `shared/anim/Equation.tsx`: SAY_SIGN gains ">" "is more than", "<" "is less than" (screen-reader label only).
- Units: `CountingOnAndForward.tsx`, `WritingAndMatchingNumerals.tsx`, `HowManyCardinality.tsx`,
  `ComparingGroupsAndNumerals.tsx` (each gains a `WatchCarousel` at the top of Explore, then
  "Now you try." over the existing controls).
- Shell `MK1_CountingAndCardinalityLab.tsx`: `watchFirst={`MK1:${student}:${unit.id}`}` on ExploreArea.
- Unit 1's hand-built Check is wrapped in `WatchFirstGate` + `SpeakSteps on={false}` (like CheckSequence).

## Each picture (step by step; captions spoken, counts say only the newest number)
- **Unit 1 Counting On** (MK1 → Unit 1 → Explore → Watch "Start at 6" / "Start at 3"): ten-frame,
  start dots blue with the start number on the last one. "Start at 6. Count on." → orange dots
  fill the empty boxes one a beat, numbered ("7." "8." "9." "10.") → "10! Every box is full."
  A colored number trail grows underneath (6 blue, the rest orange).
- **Unit 2 Writing Numerals** (Unit 2 → Watch "7" / "14"): "Count them." counters in rows of 5,
  numbered one a beat (the current one ringed violet) → "7. Write 7." the 7 writes itself →
  "7. Seven." For 14: first 10 counters blue, 4 orange; "Write 1 for the ten." (blue 1 writes) →
  "Then 4. 14." (orange 4 writes) → "14. Fourteen."
- **Unit 3 How Many?** (Unit 3 → Watch "9" / "4"): "Count them." in a line (gap after 5),
  "1." … "9." → the last one rings, badge "9 in all", "9 in all." → "Move them." slide into a
  circle → "Still 9." → "Move them." scatter → "Still 9."
- **Unit 4 Comparing** (Unit 4 → Watch "7 and 5" / "6 and 3"): "Group A has 7. Group B has 5."
  (both scattered) → "Line them up." rows slide in → pair lines one by one ("1." … "5.") →
  "Look at the extras." ring → "Count the extras. 1." "2." → "Group A has more." →
  "7 is more than 5." with "7 > 5" above.

## Decisions beyond the mockup
- **Numbers changed** to avoid Check answers on the same screen: Unit 3 uses 9 and 4 (Check: 5,
  6, 7, 8); Unit 4 uses 7 vs 5 and 6 vs 3 (Check: 4, 9, 10); Unit 2 keeps 7 and adds 14 (Check:
  5, 6, 8, 9); Unit 1 keeps 6 and adds 3 (Check: 30, 21, 50, 41).
- **Unit 4 says "Group A" / "Group B"**, not the mockup's "blue" / "orange": the unit's Check,
  Practice and Explore all name the groups that way (colors unchanged: A blue, B orange).
- **Second example per unit** (mockup had one): Unit 1 start at 3, Unit 2 the teen number 14
  (the unit teaches 0–20), Unit 3 a small 4, Unit 4 6 vs 3.
- **No "Look here" spots**: MK1's Checks have no `look` pointers, so no `spot`/`lookFrom`.
- **Old demos kept** as the try-it under "Now you try." (steppers, arrangement buttons, tap to
  count, numeral look-alikes); nothing removed.
- **Counting matches the Checks**: Unit 1 counts on (Check: "Start at 38. Count on 3 more.");
  Units 2–3 count from 1 (Checks count all); Unit 4 pairs off (Check cross-out / count). No
  Unit 1 Check/Practice mismatch found.

## Colors and rows of 5
- Rows of 5 already held in MK1's CounterGroup (line 5+5 with a gap; grid in rows of 5). Added a
  chunk gap after every 5 in Unit 4's MatchingRows (Practice/Check "line them up" picture).
- Unit 4 (two-colored groups): group names were already colored; now the Check's nudges,
  show-its, praise and wrong-answer lines are colored too (colorGroups), and the Explore sentence
  colors the two counts.
- Units 1–3: their pictures are one color (one group), so there are no part words to color;
  left plain. The new carousels color start/new/total. Reviewers may want to check Unit 1's
  CountOnCheck "?" box and Unit 3's "one more" spot (tone b) wording.

## Not done / for Mr. Lee
- The investigation's "count by tens 10 → 50" and "27 … 31 new ten" examples for Unit 1 are not
  built (the approved mockup had only the ten-frame).
- Docs: LAB_STATUS MK1 row, glossary (Explore carousel, Watch first levels), MK1 vocabulary
  (new section) updated.
