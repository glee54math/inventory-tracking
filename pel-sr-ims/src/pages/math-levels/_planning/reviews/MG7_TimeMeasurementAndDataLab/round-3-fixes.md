# MG7 Time, Measurement & Data: round 3 (final) fixes

- **Lab:** `MG7/MG7_TimeMeasurementAndDataLab.tsx`, `MG7/TimeMeasurementAndDataLab/`
- **Round:** 3 (final; no round 4) · **Date:** 2026-12-06 · **Fixer:** the lead's Stage 5 run (Mr. Lee away; calls marked **Lead's call (Mr. Lee away)** in `round-3-merged.md`)
- **Input:** `round-3-merged.md` (15 items: Major 2, Minor 7, Polish 6; all Fix)
- **Result:** 15 Fixed · 0 Partly fixed · 0 Needs decision · 0 Not fixed. One wording differs from the merged list on purpose (C3-45 + E3-45, see the table): a brute check showed the agreed "Then tap + 1" is false after going back by 5s.
- **Shared files changed:** none. Everything is inside the lab folder. Nothing in `shared/`, `utils/`, LAB_STATUS, the glossary or builder/strand files was touched.

## Items

| ID(s) | Sev. | Status | What changed (where) |
|---|---|---|---|
| C3-40 | Major | Fixed | `readFrames` (`diagrams/timeScenes.tsx:111-134`) now snaps `until` ("count on to the 12", box still "☐:mm") right after `hour`, then `time` ("It is 7:56"), then `after`. Plans: "How many more minutes until …?" `{ ask: hour, from: hour, to: until }`; "What time is it (now)?" `{ ask: until, from: until, to: time }` in Check Q3 (`units/TellingTimeToTheMinute.tsx:206, 221`) and Near the hour No side (`:422-423`, Show me holds `:452, :462`). Watch example b's `LOOK.until` is looked up by name and still lands on the count-on frame. Render check: `until` frame shows "☐:56", `time` shows "7:56" (`time-r3c/spy2.fix.out`); answer-in-ask script: Near the hour "What time is it?" 0/184 (was 52/52 No-side). Browser: `fix_u1_check_q3_part3_showit_80ms.png` (right-answer replay opens on "The hour hand is near 8 … still 7"), `fix_u1_check_q3_part4_ask.png` ("☐:56" with the green count-on dots). |
| C3-41 | Major | Fixed | New `halfEndFrames` (`diagrams/graphScenes.tsx:105-131`): the Hockey row with 3 whole medals and a dashed "?" spot; count by 10s, then the half medal goes in the spot ("Not a whole medal more. The row ends with half a medal."), no "+5" label. Check Q3 part 2 asks over it, `{ ask, from: ask, to: half }`; show line "10, 20, 30. 35 is past 30, but not up to 40. Half a medal." Part 3 asks at the 3.5 row's `key` frame (half medal drawn, no labels), show-it `key → count` ends on "+5" (`units/ScaledGraphs.tsx:118, 258-279`). Browser: `fix_u5_check_q3_part2_ask.png`, `…_part2_showit_80ms.png`, `…_part2_showit_end.png` (part 3 asked over the half medal, key ringed, no count labels). |
| C3-42 | Minor | Fixed | U6 Check Q1 order follows the measuring picture (`units/LinePlotsWithFractionalData.tsx:72-130`): part 1 "Which whole inch does the crayon go past?" `{ line → past }`, part 2 "How many equal parts are in each inch?" `{ past → parts }`, part 3 the fraction as before. Why / show / praise lines and `LOOK.past` / `LOOK.fourths` moved with their parts. |
| C3-43 | Minor | Fixed · Lead's call | All 10 plans start at the step's ask frame, with matching Show me holds: U4 Equal groups step 2 (`units/WordProblemsWithMassAndVolume.tsx:488-500`); U6 middle-mark follow-up and wrong-tap replay (`units/LinePlotsWithFractionalData.tsx:524-527`); U3 More than? step 2 (`units/MeasuringVolumeAndMass.tsx:578, 596`); U3 Which unit? bare draws `from: thing` (`:462-464, :482`); U5 Lena replay (`units/ScaledGraphs.tsx:470, 477`), two-step step 1 (`:548, :561`), compare step 1 (`:632`), Check Q4 (`:299`), Check Q3 part 2 (via C3-41). Also U5 Check Q2's Lena `showPicture` now starts at `ask` (same defect, missed by the census because it is a `<Show>` element, `:194`). Lab files only; the shared player is unchanged. Census re-run (`time-r3c/spy.fix.out`): 0 LATE and 0 STILL Practice plans (was 8 late, 2 still). |
| C3-45 + E3-45 | Minor | Fixed · Lead's call (wording adjusted) | `setWhy` (`diagrams/SetClock.tsx:29-46`) says which way to go. Within an hour of the time it compares the whole time (10:02 is past 9:11), else the minutes. Past: 1–4 minutes "Too far. Tap − 1 to go back."; a whole number of 5s "Too far. Tap − 5 to go back by 5s."; else "Too far. Tap − 5 to go back by 5s. Then tap − 1." Short: "Close! Count on by 1s on the small marks." / "Tap + 5 to count by 5s." / "Tap + 5 to count by 5s. Then tap + 1." **Difference from the merged list:** the agreed past line ended "Then tap + 1". A brute check of every target and clock position (`fix-r3/setwhy.tsx`) showed that after going back by 5s without passing the time (6 past → 1 past) the next tap is − 1, not + 1, so it reads "Then tap − 1". The same check found "Then tap + 1" false when the gap is a whole number of 5s, so that tail is left off then. Result: 0 wrong lines over 83,522 near-the-time clocks. Browser: `fix_u1_check_q4_toofar.png` (11:11 for 11:08 → "Too far. Tap − 1 to go back."). |
| C3-47 | Minor | Fixed | "Read a picture graph" never asks a one-picture row (`units/ScaledGraphs.tsx:381-385`); `crossPair` redraws two equal jumps (`units/common.tsx:63-64`; Practice and Tests). Brute force: picture-graph repeat 0 (was 8.3%); U2 time lines repeat 0 (was 1.7–2.3%). |
| E3-43 | Minor | Fixed · Lead's call | `unitsFrames(thing?, { kgTag: false })` leaves off "about 1 kilogram" and says "A big bottle of water is heavy. Heavy things: kilograms." (`diagrams/measureScenes.tsx:248-260`). U3 Check Q4's Show me plays that card grams → kilograms → rule lines (`units/MeasuringVolumeAndMass.tsx:66, 232`); `showText` "A scale shows how heavy. Heavy things: kilograms." The Watch keeps the tag. |
| E3-44 | Minor | Fixed | "How many more liters does {big} hold than {small}?" (Practice `units/WordProblemsWithMassAndVolume.tsx:579`; Test `units/WordProblemsWithMassAndVolumeTest.tsx:76`; Module Test through its import). |
| C3-46 + E3-46 | Minor | Fixed | `qty()` in `diagrams/storyScenes.tsx` for every caption ("Start with 1 liter.", "300 grams and 1 liter.", "1 more liter joins." / "3 more liters join.", "1 liter is left", "Take away 1 liter"); dial "1 kilogram" (`diagrams/measureScenes.tsx:181-186`); bucket "1 liter"; new `inchWord` (`diagrams/kit.tsx:144`) for "1 inch long" in U6 Practice, line-plot captions and the Test. Caption script at value 1 (`tmd-r3e/caps.fix.out`): 0 "1 liters / 1 kilograms". |
| C3-44 | Polish | Fixed · Lead's call | Check Q2 part 3: `bucketFrames(…, { more: 5 })` adds `base` (5 mark lit orange, "Find 5 on the side.") and `more` (6, 7, 8, 9 counted on one at a time, then "4 more liters") (`diagrams/measureScenes.tsx:70-89`); plan `{ ask: read, from: read, to: more }`. Which unit? estimate: `unitsFrames(…, { big })` adds `est` (bucket ringed, the big thing next to it, "holds about 150 liters") ; plan `{ l → est }`. Browser: `fix_u3_check_q2_part3_replay_7.png` / `_11.png`, `fix_u3_estimate_showme_*`. |
| P-30 | Polish | Fixed | Compare kind hint: "Picture it. Does it ask how far apart the two amounts are?" |
| P-31 | Polish | Fixed | Put together Show me: "Both amounts go together: put together." |
| P-32 | Polish | Fixed | Test kind item: "… 16 liters drain out. …" |
| P-33 | Polish | Fixed | Follow-up Show me: "Past {w}, then {r} fourths: {w} and {r} fourths inches. 1 half is 2 fourths." (the last sentence on Yes only). |
| EOL-1 + EOL-2 | Polish | Fixed · Lead's call | U6 Yes/No: new `mid` / `midEnd` frames in `measureFrames(q, { mid: true })` (`diagrams/rulerScenes.tsx:43-60`): the middle mark lit violet with a "middle mark" label ("Find the middle mark between {w} and {w+1}. It is 1 half."), then the crayon ringed ("The crayon ends / does not end on the middle mark."). No fourths counted, no length. Hint "Find the middle mark between {w} and {w+1}. Does the crayon end there?"; Show me "The crayon ends on the middle mark. 1 half is 2 fourths." / "The crayon does not end on the middle mark." Browser: `fix_middle_wrongtap_60ms/8s/16s.png`. U4 Test kind item: the story and its question on one line, **What kind of story is it?** on its own line (`units/WordProblemsWithMassAndVolumeTest.tsx:93-100`; `fix_u4_test_kind_820x1180.png`, `…_1180x820.png`). |

## Changed files

All under `src/pages/math-levels/MG7/TimeMeasurementAndDataLab/` (no shared files; no other lab affected):
- `diagrams/timeScenes.tsx`, `diagrams/SetClock.tsx`, `diagrams/measureScenes.tsx`, `diagrams/storyScenes.tsx`, `diagrams/graphScenes.tsx`, `diagrams/rulerScenes.tsx` (CRLF kept), `diagrams/kit.tsx`
- `units/TellingTimeToTheMinute.tsx`, `units/MeasuringVolumeAndMass.tsx`, `units/WordProblemsWithMassAndVolume.tsx`, `units/WordProblemsWithMassAndVolumeTest.tsx`, `units/ScaledGraphs.tsx`, `units/LinePlotsWithFractionalData.tsx`, `units/LinePlotsWithFractionalDataTest.tsx`, `units/common.tsx`

## New or rewritten student text

- U1 set-clock lines: "Too far. Tap − 1 to go back." / "Too far. Tap − 5 to go back by 5s." / "Too far. Tap − 5 to go back by 5s. Then tap − 1." / "Tap + 5 to count by 5s."
- U3 Check Q2 part 3 frames: "Find 5 on the side." / "Count on from 5: 6, 7, 8, 9. 4 more liters."
- U3 Check Q4 Show me card: "A big bottle of water is heavy. Heavy things: kilograms."; `showText` "A scale shows how heavy. Heavy things: kilograms."
- U3 estimate frame: "A bucket holds 10 liters. {Thing} holds much more: about {n} liters." (tag "holds about {n} liters")
- U3 captions: "{n} liter(s)", "{n} kilogram(s)".
- U4: "How many more liters does {big} hold than {small}?"; "Picture it. Does it ask how far apart the two amounts are?"; "Both amounts go together: put together."; Test "… liters drain out."; kind item second line "What kind of story is it?"; captions "Start with 1 liter.", "1 more liter joins.", "Take away 1 liter", "1 liter is left."
- U5 Check Q3 part 2 frames: "Hockey got 35 votes. How does the row end?" / "Count by 10s: 10, 20, 30. 35 is past 30, but not up to 40." / "Not a whole medal more. The row ends with half a medal."; show line "10, 20, 30. 35 is past 30, but not up to 40. Half a medal."
- U6 middle mark: "Find the middle mark between {w} and {w+1}. It is 1 half." / "The crayon ends on the middle mark." / "The crayon does not end on the middle mark." (frames and Show me); hint "Find the middle mark between {w} and {w+1}. Does the crayon end there?"; follow-up Show me "Past {w}, then {r} fourths: {w} and {r} fourths inches. 1 half is 2 fourths."; label "middle mark"; "1 inch long".
- U6 Check Q1 parts reordered (same sentences).

## Verification

- **Type check** (`npx tsc --noEmit -p tsconfig.app.json`): 0 errors in the whole project.
- **eslint** (all 15 changed files): 0 errors (one unused `rnd` import found and removed); 52 warnings, the usual react-refresh export warnings.
- **vite build** (scratch outDir, deleted): built in 31 s, no errors; only the usual chunk-size warning.
- **English check** (`node scripts/english-check.cjs --grade 3`): 612 strings, 0 over the 15-word limit; 41 flags (was 42), same false-alarm kinds (generated plurals whose ranges never reach 1, "whole", "in all").
- **Test imports:** unchanged rule; the Unit 6 Test adds `inchWord` from `diagrams/kit.tsx`.
- **Checkers' scripts re-run:**
  - `time-r3c/` census (`spy.fix.out`): 0 late, 0 still Practice plans. Answer-in-ask (`spy3.fix.out`): Near the hour 0 (was all No-side draws); the remaining hits are the ones round 3 already judged false (axis / ruler labels, "Find 5"-type words).
  - `time-r3c/brute.cjs 2500 20000` (`brute.fix.out`): 0.000% repeats in all 6 Unit Tests and the Module Test (20,000 sittings each); picture-graph and U2 repeats 0; no new flags.
  - `tmd-r3e/gen.cjs 800`: 0 flag kinds. `tmd-r3e/caps.cjs` (captions at value 1): all singular and verbs agree.
  - New `fix-r3/setwhy.tsx`: 0 wrong set-clock lines over every target and clock position within an hour.
- **Browser walk, motion ON** (headless Edge, 820×1180, touch, real shell via temporary `wfh-time/` on port 9988; harness and its Vite stopped and deleted). Every changed Check / Show me opened on its question picture, then played; no later answer shown early. Screenshots `screenshots/round-3/fix_*`:
  - U1 Check Q3 parts 3–4, Q4 "Too far"; Practice Near the hour No side (`fix_u1_near_no_*`: "How many more minutes until 3:00?" opens on ☐:58, never 2:58).
  - U3 Check Q2 part 3 replay (`fix_u3_check_q2_part3_*`), Check Q4 Show me after the 3rd miss (`fix_u3_check_q4_show_*`: grams → kilograms → rule lines, no "about 1 kilogram" tag), More than? step 2, Which unit? bare draw opens on the thing alone (`fix_u3_unit_bare_*`) and estimate reaches step 2 of 2.
  - U4 Equal groups step 2 (opens "Step 1 of 3", the jugs with no count).
  - U5 Check Q3 parts 2–3, Check Q4, Lena wrong-tap replay, How many more? step 1.
  - U6 middle-mark wrong-tap replay and follow-up Show me.
- **Two sizes** (820×1180 and 1180×820): `fix_u4_test_kind_*`, `fix_u6_middle_ask_*`, `fix_u4_compare_*`.

## Noticed, not fixed

- The right-answer replays play at the "Slow" pace, so a short show-it (Equal groups, middle mark) takes 8–16 s before the next part; that is the shared player's pace, unchanged.
- The answer-in-ask script still flags line-plot and bar-graph questions because the axis numbers happen to equal the answer; these were judged false positives in round 3.
- In "Set the hands", tapping minutes moves the hour hand too; a student short of the time across the hour (5:50 for 6:44) is told "Tap + 5 …", which works, though "+ 1 hour" first would overshoot. Not a wording fault.
