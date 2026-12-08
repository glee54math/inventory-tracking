# MG7 Time, Measurement & Data: round 2 fixes

- **Lab:** `MG7/MG7_TimeMeasurementAndDataLab.tsx`, `MG7/TimeMeasurementAndDataLab/`
- **Round:** 2 · **Date:** 2026-12-06 · **Fixer:** the lead's Stage 5 run (Mr. Lee away; calls marked **Lead's call (Mr. Lee away)** in `round-2-merged.md`)
- **Input:** `round-2-merged.md` (27 items: Major 5, Minor 16, Polish 6; all Fix)
- **Result:** 27 Fixed · 0 Partly fixed · 0 Needs decision · 0 Not fixed
- **Shared files changed:** none. Everything is inside the lab folder, plus the lab's `vocabulary.md`. `UnitTest.tsx` and `StepProblem.tsx` (Multiplication's open lines in `MG7_COORDINATION.md`) were not touched.

## Items

| ID(s) | Sev. | Status | What changed (where) |
|---|---|---|---|
| C2-25 | Major | Fixed | Put together, Take away, Equal groups, Share and Compare are all titled "A story" (`STORY_TITLE`, `units/WordProblemsWithMassAndVolume.tsx`). "Same units?" keeps its title. The type picker keeps its labels. Brute force: 0 of 18,000 titles name a kind. |
| C2-26 + E2-32 + P-25 | Major | Fixed | New `hideUnit` on `DialNode` / `dialFrames` (`diagrams/measureScenes.tsx`): no unit word, aria label "A scale", and the ask caption "How heavy is it?". Check Q4 asks over the hidden dial; its follow-up uses the full dial (`q4b`). Words: "…We put it on a scale. Which unit tells how heavy it is?" (Check and Test). `LOOK.bottle.say`: "Look here. Watch the bottle go on the scale. What does a scale tell?" The bottle is drawn (`BOTTLE`). Render check: no "kilograms" in the ask frame; it is there in the follow-up dial. |
| C2-27 + E2-35 (Test) + E2-40 (Test kind) | Major | Fixed | Every `kindQuestion` story ends with its question (`units/WordProblemsWithMassAndVolumeTest.tsx`): "…How many liters now?" / "…How many kilograms in all?" / "…How many liters are left?" / "…How many liters is that?" / "How many more kilograms is the dog than the cat?" / "How much less does the bucket hold?". The jug became "The school has … liters of juice for a party". Brute force: 0 of 3,000 kind stories without a question. |
| C2-28 | Major | Fixed | "On the middle mark?" (`units/LinePlotsWithFractionalData.tsx` `halfProblem`): Yes "Yes. It ends on the middle mark."; No "Right! It does not end on the middle mark." Follow-up hint "Count the fourths past {w}. 1 half is 2 fourths."; its Show me "Past {w}, then {r} fourths[. 1 half is 2 fourths]: {w} and {r} fourths inches." Brute force: 0 of 3,000 explanations or hints state the length. |
| E2-31 | Major | Fixed | Bar caption (`diagrams/graphScenes.tsx`): "7 whole squares and half a square. Each square is 10." or "1 square, but each is 5." Brute force: 0 of 6,000 captions with a decimal or "1 squares" (1,017 halfway). |
| C2-29 | Minor | Fixed | "10 off" line: "Right! Ben is wrong. Jump to the hour, then jump the rest." (`units/common.tsx` `benDraw`). Brute force: 0 of 3,000 (was 16.8%). |
| C2-30 | Minor | Fixed | Near the hour (`units/TellingTimeToTheMinute.tsx`): on Yes the "minutes after N:00" step and its plan row are left out (minutes → Yes/No → time). No is unchanged. Brute force: 0 of 3,000 repeat a number (was 51%). |
| C2-31 | Minor | Fixed | `lineFrames` (`diagrams/timeScenes.tsx`): the unknown end (or start) clock shows only on the `total` frame, with the violet time tag. Check: 0 of 6,000 time lines show it on the `rest` frame. |
| C2-32 | Minor | Fixed | `LIGHT_THINGS` (`units/common.tsx`) adds a shoe (250–450 g) and a can of beans (300–480 g); the book floor goes up to 250. "Read the scale: grams" step 1: 100 = 31%, 200 = 28%, 300 = 25%, 400 = 16% (was 44% at 100). |
| C2-33 | Minor | Fixed | Unit 3 Test (`units/MeasuringVolumeAndMassTest.tsx`): the by-2s bucket reads 3–9 and the by-5s bucket reads 11–19. Both unit slots draw from one pool of 9 (`UNIT_ASK`; `unitQuestion()` has no argument now, Module Test updated). 20,000 sittings: same words and answer 0.000% (was 4.9%). Each unit slot: kilograms 44%, liters 33%, grams 22% (the holds slot was liters 100%). |
| C2-34 | Minor | Fixed | `unitsFrames(thing?)` gets a first frame with only the thing's picture. In "Which unit?" Practice, 51% of draws ask the pick over that frame. A miss (`hint`) and the Show me bring the rule card. |
| C2-35 + P-29 | Minor | Fixed | Kind hints: Put together "Picture it. Does it ask for both amounts together?", Compare "Picture it. Does it ask how much bigger one is than the other?". The Key Idea has one line per kind (below). |
| C1-14 (U6 Q2) | Minor | Fixed | `Q2_DATA = [9, 10, 12, 10, 11, 10, 10, 12]`: four crayons at 2 2/4, so the answer is 4 (the Watch frame shows 3 at 2 3/4). The why, show and praise lines are updated. |
| E2-33 + C2-37 | Minor | Fixed | Test `sameUnitsQuestion`: "She gets 1 more liter of milk." through `plural()`; redrawn when b + more = a. 20,000 draws: 0 "1 more liters", 0 follow-up answers printed in part 1 (was 7.5%). The Practice Yes side asks a + b and was not affected. |
| E2-34 (+ E1-20) | Minor | Fixed | Pick: "Which one tells the liquid volume?"; hint and Show me "Liters tell liquid volume: how much milk, water or juice."; Check Q4 why "Liters tell how much milk. Grams tell how heavy."; `unitsTrapFrames` caption "Liters tell how much milk, water or juice." |
| E2-35 (Practice) | Minor | Fixed | `compareStory`: "How many more kilograms is the dog than the cat?"; "What is the difference in liters between the water tank and the big jug?" (14 words). |
| E2-40 | Minor | Fixed | Put together: "Ben fills a big tub…" / "A cart has … kilograms of rice" / "A farm stand has … kilograms of apples…" (grams draws keep "Sam buys"). Take away: "A big tub has … liters… drain out" / "A cart of books is …" / "The school has … liters of juice for a party. The children drink …". Share: water. Check Q1: "A big tub has 52 liters of water. 17 liters drain out." Watch Compare: Dog 43, Cat 6. `COMPARE_PAIRS`: box of books 20–35 kg, rice 5–12, pumpkin 15–30, watermelon 4–10, bucket 5–10 L. Test the same. Brute force: 0 jug / pool / big-box / bought-kilogram stories left. |
| E2-41 | Minor | Fixed | "a small pool". |
| E2-42 + E1-30 | Minor | Fixed | Put together hint: gram draws "Add the hundreds, then the tens." `vocabulary.md` updated (see below). |
| E2-36 | Minor | Fixed | "Is the minute hand past the 12?" |
| E2-39 | Minor | Fixed | h = 12: "The hour hand is on 12 already. Tap + 5 to count by 5s to {5k}. Then tap + 1." |
| E2-37 (+ P-18) | Minor | Fixed | "How many more crayons are {a} inches long than {b} inches long?" |
| E2-38 | Minor | Fixed | Title and type label "On the middle mark?"; story "A crayon starts at 0 on a ruler." |
| C2-36 | Polish | Fixed | `topic(only?)`, `PICTURE_TOPICS` (Fruit, Snack) and `BAR_TOPICS` (Pet, Sport) in `units/graphData.tsx`; Test `pictureQuestion` / `barQuestion` use them. 20,000 sittings of the Unit 5 Test and the Module Test: same words and answer 0.000%. |
| C2-38 | Polish | Fixed | Check Q4 options are shuffled once (`useMemo`). |
| C2-39 (🪣, 🫙) | Polish | Fixed | Drawn SVG pictures `BUCKET`, `JUG`, `BOTTLE` in `diagrams/kit.tsx` (`Pic` draws them; `DialNode` now draws its item through `Pic`). No 🪣, 🫙 or 🧴 is left in the lab. |
| P-21, P-22, P-23, P-24, P-26, P-27, P-28 | Polish | Fixed | Look-here labels "Watch: When does it end? Jump to the hour." (and the other three Unit 2 labels) / "Watch: How many more? A bar that stops halfway."; "How many whole squares does the Dogs bar have?" (Practice and Test); "35 is the number of votes."; `setWhy` "Tap + 5 to count by 5s. Then tap + 1."; More than? No: "Right! The needle is not at 10 yet." / "Right! The water is not up to 10."; Snack votes row "Cookies" replaces "Yogurt"; work lines "4:15, back 15 minutes: 4:00" / "20 minutes to 4:00"; every "= ?" is now "= ☐." (Unit 2 hints, Unit 4 Check Q1 and take-away prompt). |

## Changed files

All under `src/pages/math-levels/MG7/TimeMeasurementAndDataLab/` (no shared files; no other lab affected):
- `diagrams/kit.tsx` (drawn BUCKET / JUG / BOTTLE; `Pic`)
- `diagrams/measureScenes.tsx` (`hideUnit`; `unitsFrames(thing?)`; drawn icons)
- `diagrams/storyScenes.tsx` (JUG; liters caption)
- `diagrams/timeScenes.tsx` (clock on `total`; work lines)
- `diagrams/graphScenes.tsx` (caption)
- `diagrams/SetClock.tsx` (`setWhy` line)
- `units/common.tsx`, `units/graphData.tsx`
- `units/TellingTimeToTheMinute.tsx`, `units/ElapsedTimeAndIntervals.tsx`, `units/MeasuringVolumeAndMass.tsx`, `units/MeasuringVolumeAndMassTest.tsx`, `units/WordProblemsWithMassAndVolume.tsx`, `units/WordProblemsWithMassAndVolumeTest.tsx`, `units/ScaledGraphs.tsx`, `units/ScaledGraphsTest.tsx`, `units/LinePlotsWithFractionalData.tsx`, `units/ModuleTest.tsx`
- `_planning/Grade-3/TimeMeasurementAndDataLab/vocabulary.md`

## New or rewritten student text

- U1 Near the hour hint: "Is the minute hand past the 12?"
- U1 Set the hands hint (h = 12): "The hour hand is on 12 already. Tap + 5 to count by 5s to {5k}. Then tap + 1."
- U1 set-clock wrong line: "Tap + 5 to count by 5s. Then tap + 1."
- U2 Ben, 10 off: "Right! Ben is wrong. Jump to the hour, then jump the rest."
- U2 Look-here labels: "Watch: When does it end? Jump to the hour." / "… Jump the rest." / "Watch: How long? Add the jumps." / "Watch: When did it start? Jump back."
- U2 work lines: "{end}, back {n} minutes: {hour}" / "{n} minutes to {hour}"; hints "{a} − {b} = ☐."
- U3 Check Q4: "This bottle holds 1 liter of water. We put it on a scale. Which unit tells how heavy it is?"; Look here "Look here. Watch the bottle go on the scale. What does a scale tell?"; hidden-dial caption "How heavy is it?"
- U3 Test unit item: "A bottle holds 1 liter of water. We put it on a scale. Which unit tells how heavy it is?"
- U3 Which unit? thing frame caption: "{Name}." (e.g., "A toy bear."); "a small pool"
- U3 More than? No: "Right! The needle is not at {N} yet." / "Right! The water is not up to {N}."
- U4 title "A story"; kind hints "Picture it. Does it ask for both amounts together?" / "Picture it. Does it ask how much bigger one is than the other?"
- U4 stories: "Ben fills a big tub with {a} liters of water. Then he fills a second tub with {b} liters. How many liters is that in all?"; "A cart has {a} kilograms of rice. Omar adds {b} kilograms. How many kilograms are in the cart now?"; "A farm stand has {a} kilograms of apples and {b} kilograms of pears. How many kilograms is that in all?"; "A big tub has {t} liters of water. {p} liters drain out. How many liters are left?"; "A cart of books is {t} kilograms. Omar takes out {p} kilograms of books. How heavy is the cart now?"; "The school has {t} liters of juice for a party. The children drink {p} liters. How much juice is left?"; "Kai has {t} liters of water. He pours…"
- U4 Check Q1: "A big tub has 52 liters of water. 17 liters drain out. What kind of story is it?"; why "The water drains OUT. Some goes away." / "There is only one tub. Some of its water goes away." / "Water drains out. Take away, not add."; show "Water drains out: take away."; "52 − 10 = ☐."
- U4 Check Q4 why: "Liters tell how much milk. Grams tell how heavy."
- U4 Compare: "How many more kilograms is {big} than {small}?"; "What is the difference in liters between {big} and {small}?"
- U4 Same units? pick: "Which one tells the liquid volume?"; hint and Show me "Liters tell liquid volume: how much milk, water or juice."; caption "Liters tell how much milk, water or juice."
- U4 Put together hint (grams): "{a} + {b}. Add the hundreds, then the tens."
- U4 Key Idea: "Picture the story first. What does it ask?" / "Gets bigger, or both together: add." / "Some goes away: take away." / "Each one the same: count by the amount in each." / "How far apart two things are: find the difference."
- U4 Test: the kind stories listed under C2-27; "She gets {n} more liter(s) of milk."
- U5 caption: "{k} whole square(s) and half a square. Each square is {s}." / "{k} square(s), but each is {s}."; "How many whole squares does the {X} bar have?"; "{v} is the number of votes. Count the squares."
- U6: "How many more crayons are {a} inches long than {b} inches long?"; "On the middle mark?"; "A crayon starts at 0 on a ruler."; "Yes. It ends on the middle mark." / "Right! It does not end on the middle mark."; "Count the fourths past {w}. 1 half is 2 fourths."; Check Q2 "4 X's above 2 and 2 fourths. 4 crayons." / "Count every X above 2 and 2 fourths." / "Count the X's above 2 and 2 fourths, not 2 and 3 fourths."

## Verification

- **Type check** (`npx tsc --noEmit -p tsconfig.app.json`): 0 errors in the whole project at the time of the run.
- **eslint** (every changed file): 0 errors. The 50 warnings are the usual react-refresh export warnings.
- **vite build** (to a scratch outDir, deleted after): built in 1 min 19 s with no errors. The only warning is the usual chunk size.
- **English check** (`node scripts/english-check.cjs --grade 3` on the lab):
  - 603 strings, 0 over the 15-word limit; the median longest sentence is 4–7 words.
  - 42 flags (39 last round), all read:
    - The new ones are "N liters" plural flags on the reworded stories. Their ranges never reach 1.
    - "whole" is the math word (now also in "whole squares").
    - "in all" is kept.
- **Test imports:** unchanged. Unit Tests import only `common.tsx`, `graphData.tsx`, `testKit.ts`, the diagrams and now `diagrams/kit.tsx` (`plural`).
- **Brute force** (own script `scratchpad/time-r2/brute.tsx` (the curriculum checker's round-2 script, re-run) + `extra.tsx` + `su.tsx`; 2,500–3,000 draws per Practice type, 20,000 sittings of every Unit Test and the Module Test):
  - 0 bad texts (NaN, undefined, "1 squares"-style plurals).
  - Exact repeats in a sitting by key: 0.000%. Same words and answer: 0.000% in every Test (Unit 3 was 4.9%).
  - Near the hour repeat: 0% (was 51%).
  - Ben's line printing the follow-up: 0% (was 16.8%).
  - Same-units follow-up printed in part 1: 0% (was 7.5%).
  - "On the middle mark?" explanations giving the length: 0% (was 100%).
  - Unit 4 titles naming a kind: 0 of 18,000.
  - Kind items with no question: 0.
  - Bar captions with a decimal or "1 squares": 0 of 6,000.
  - Unknown clock on the `rest` frame: 0 of 6,000.
  - Grams "last label" top answer: 31% (was 44%).
  - Unit 3 unit slots: kilograms 44%, liters 33%, grams 22% (the holds slot was liters 100%).
  - "Which unit?" asked without the rule card: 51% of draws.
  - Unrealistic story objects left: 0 in Practice and in the Test.
- **Screenshots** (`screenshots/round-2/`, 820×1180 and 1180×820):
  - Setup: headless Edge, the real shell through a temporary harness `wfh-time/` on port 9985 (9975 was in use by another process, left alone), guest progress seeded with the intro done. The harness and its Vite were stopped and deleted.
  - Screens: `u1-near-hour`, `u2-end-time-rest`, `u3-watch-units` (drawn bottle and bucket), `u3-check-q4` (no unit word on the dial; drawn bottle), `u3-which-unit-bare` (toy bear only, no rule card), `u4-story-title` / `u4-take-away` (title "A story", new Key Idea), `u4-watch-compare`, `u4-watch-share` (drawn jugs), `u4-share-jugs`, `u5-bar-wrongtap` (Cookies row), `u6-middle-mark` ("Yes. It ends on the middle mark."), `u6-more-than`.
  - Not walked in a browser: the halfway caption itself (it shows in Show me / Look here; checked by render in the brute force) and Unit 6 Check Q2 (checked in code).

## Noticed, not fixed (for the next round)

- The thing-only frame in "Which unit?" places the picture at the stage's center (x 170). On the wide card it sits left of the card's middle, the same as every other scene.
- The Unit 5 Check's fixed Snack data still has a "Yogurt" row (`units/ScaledGraphs.tsx:55`). It is a row name with no icon problem, so it was left as is.
- 🛍️ (the equal-groups bags) draws as an empty space in headless Edge (`u4-watch-compare-1180x820.png`, "4 bags"). It is Emoji 1.0 and should show on iPads, but a drawn bag (like `JUG`) would remove the doubt.
- `setWhy`'s last line now says "Tap + 5 … Then tap + 1." It is also shown when the student went past the time (where − would be needed). This is the wording agreed in P-23.
