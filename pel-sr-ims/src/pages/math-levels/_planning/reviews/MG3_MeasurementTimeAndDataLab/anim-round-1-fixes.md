# MG3 Measurement, Time and Data — round 1 fixes (2026-12-02)

Applied from `anim-round-1-merged.md`. **The 8 decisions there were made by Claude while
Mr. Lee was away — all pending his OK.** Checks: `npx tsc --noEmit -p tsconfig.app.json` exit 0;
eslint on MG3 + `shared/anim/ClockPlayer.tsx` 0 errors (25 warnings, fast-refresh); `vite build`
passes. Nothing was seen on screen or heard. Not committed.

## Decisions (pending Mr. Lee)

| # | Decision | Status | Where |
|---|---|---|---|
| 1 | U3 CFU 5 "Finish the time: 11 : ☐" (30); the moving clock gains "We write 5:30." | Fixed | `TellingTime.tsx` CFU n=5, `LOOK.write`; `shared/anim/ClockPlayer.tsx` HourSweepPlayer step 5 (count 7 → 8; the time under the clock rings on that step) |
| 2 | U1 typed CFUs on block rods: Q3 "How many blocks longer is Rod A?" (7 vs 4, B starts 2 later: ends 1 apart, answer 3); Q5 "Their ends line up. How many blocks longer is Rod B?" (5 starting 4 later vs 9: ends equal, answer 4). Rods slide together after the 1st miss; extras ringed on show. Q4 string compare redrawn so the ends line up (ribbon 9 / string 8 / key 7 shifted 2; twin pencil 8 / string 7 / crayon 6). New Explore 3rd tab "How many longer" (shared `RodsPlayer`, 7 vs 5) for the Look here | Fixed | `ComparingOrderingLength.tsx` (`rods`, `viaString(..., shift)`, `LOOK.longer`) |
| 3 | U2: no "marks". Q2's step "Slide them together. How many tiles long is the ribbon?" (9); Q3 typed "Pull them apart. How many tiles long…?" (11), picture pulled apart after a miss | Fixed | `MeasuringWithUnits.tsx` |
| 4 | U4: "in all" counts on in the picture (7 cats, then 8, 9 … 14, labels go on across rows), "5 fewer dogs than cats.", "Match them up." | Fixed | `MovingPictures.tsx` `MorePlayer` / `PictureGraph numberFrom`; `OrganizingData.tsx` CFU 2 step "How many fewer grapes than apples?" (4), CFU 3 labels 7–9, 10–11 |
| 5 | Twins keep the trap; answer on the button tapped wrong; twin follow-up bug | Fixed | U1 Q2 twin (crayon starts late), U3 Q1 twin (options turned around, no "minutes"), U3 Q4 twin (answer on button 1). C1-08: the U2 Q2 twin now has `then: []` — an empty list already overrides the original's steps in `KCheck.tsx:227` (`[] \|\| then` is `[]`), so **no shared KCheck change** was needed; other labs unchanged |
| 6 | Practice / Test / shell rewritten | Fixed | All four units' Practice and `*Test.tsx`: short/long hand, on top, tiles, picture graph, no capitals, dashes, "if … were added", "classmate", "difference", ">" between names; Practice clocks `colored`, Practice words colored like their rows/hands (Tests plain); U1 Practice step 3 typed "How many blocks longer…?" on block rods (C1-19), "why" choice steps removed; shell: "Try one like it" (`useRetryDebts`, `onHelped`, `onRetrySame`, locked type switch — ported from MK1), plainer hero / stars / module-test lines |
| 7 | "Stars" group → "Hearts ❤️" | Fixed | `OrganizingData.tsx`, `OrganizingDataTest.tsx` |
| 8 | Plainer unit titles (ids unchanged): Compare Lengths · Measure with Tiles · Tell Time · Sort and Read Picture Graphs | Fixed | each unit's `title` |

## Findings

| ID(s) | Status | Change |
|---|---|---|
| C1-01 | Fixed | Explore things: spoon / brush / scarf (trap), bat / flashlight with the string; none is a Check choice |
| C1-02 | Fixed | Decision 5 |
| C1-03, C1-04, C1-05, C1-19 | Fixed | Decision 2 / 6 (rods slide together after the 1st miss) |
| C1-07, E1-16 | Fixed | Decision 3 |
| C1-08 | Fixed | Decision 5 |
| C1-09, E1-17, E1-20 | Fixed | New tiles drop in from above (inner `mg3-drop` group, so it never fights the moving outer transform); the extras lift from where they sat in the pile (`hiddenStep`); "None on top."; "Look at the gaps. 5 is not right." |
| C1-10, E1-02 | Fixed | Decision 6 (also the drag-clock aria label and the ruler's aria label) |
| C1-11, E1-04 | Fixed | Decision 1 |
| C1-12 | Fixed | Decision 5 |
| C1-14 | Fixed | Decision 4 |
| C1-15 | Fixed | The pile sits in two rows of 7 inside the picture; each thing keeps its pile spot and slides into its row (`PictureGraph things`) |
| C1-16 | Fixed | Decision 4 |
| C1-17 | Fixed | Now you try opens on 5 / 1 / 6 |
| C1-18 | Fixed | Decision 6 |
| C1-20, E1-26 | Fixed | Decision 6 |
| C1-21 | Fixed | `vocabulary.md` rewritten in the unit format with "avoids on purpose" and findings |
| E1-01 | Fixed | Choices spoken in the prompt: U3 Q1 (+ twin), U1 Q1, Q2 (+ twin), Q4 (+ twin), U4 Q4 |
| E1-03 | Fixed | Decision 8 |
| E1-05, E1-07 | Fixed | "is not on 9 yet. The hour is still 8."; "The short hand is past 8."; CFU 3 nudge/why; example line; Key Idea |
| E1-06 | Fixed | Twin asks "Which hand tells the hour? The long hand or the short hand?" |
| E1-08 | Fixed | "Long hand on 12 is o'clock."; "The long hand is on 12. It is 2 o'clock." |
| E1-09 | Fixed | Retry lines are statements |
| E1-10, E1-11 | Fixed | "Watch the long hand move."; "5 o'clock. A clock has two hands." |
| E1-12, E1-13, E1-14, E1-18, E1-19 | Fixed | Typed questions now ask a count (no "which number"); "Which is longer, the ribbon or the key?"; twin show-it keeps "longer than"; "Which one has the tiles end to end?"; "Is the ribbon 6 tiles long?" |
| E1-15 | Fixed | String example: "Their ends line up." / "We can't move them. Use a string." |
| E1-21, E1-22, E1-25 | Fixed | "Match them up"; extras ringed when "Look at the extra cats." is said; "The grapes row has the fewest."; "How many in all?"; "14 pets in all." |
| E1-23 | Fixed | Decision 7 |
| C1-06 | Not fixed | Polish: a "Mix up the starts" button in U1 Now you try — left for review |
| C1-13 | Not fixed | Polish: picture-of-a-hand buttons for U3 Q1 — the choices are now spoken (E1-01) |
| E1-24 | Not fixed | The sort example still says 14 landing words + 14 counts before the right picture talks; shortening it needs new numbers checked against every Check answer — left for round 2 |

## Notes for round 2

- `shared/anim/ClockPlayer.tsx` is used only by MG3; its step change (count 8) moved nothing else. The Look-here starts are: hands 1, half 3, write 4, trap 1.
- U4 "in all" Look here starts at "Count them all. 7 cats." (`lookFrom` = 2 + extras + 2).
- Unit 1 Practice's misaligned bucket now draws block rods (shared `LengthBars`) with lengths 3–4 / 5–6 / 7–9 so the picture stays narrow.
