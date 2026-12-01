# MG1 Place Value to 120: Explore animations, round 1 fixes (2026-12-01)

Applied from `anim-round-1-merged.md`. Verification: `tsc` clean, eslint 0 errors
(warnings only, same kind as before), `vite build` OK. Nothing seen on a real screen
and no speech heard (headless). Not committed.

## Mr. Lee's two shared decisions

| Item | Status | Where |
|---|---|---|
| C1-01 + E1-03 Spoken step captions | **Fixed** | New `shared/anim/voice.tsx`: `StepSay` draws a caption and reads it when its text changes; `SpeakSteps` turns it on. Only with sound on (`autoRead`), never over other reading, skips a repeat of the same line. `timing.ts` `afterVoice`: a step lasts its time or its caption's speech, whichever is longer (max 8 s more). Stop / tab change / leaving cuts a caption off. `ExploreCarousel` speaks while playing and goes quiet after one full pass of the autoplay loop (`usePlayer` `speak` / `hush`; any Play, tab or Look here turns it back on). `ExploreArea` says each caption once for loops with no Play button (MG2 Units 1, 2, 5 and the non-box Unit 6 picture). `CheckSequence` never speaks captions (show-its have their own line). Every `sayStyle` caption in MG1 and MG2 diagrams now uses `StepSay` (MG2: AnimKit, BaseTenBlocks, CountAnimations, EqualSides, JoinAnimations ×4, KeepBreakFrames ×2, StoryAnimations ×2). MG2 Units 3 (missing part), 4 (part missing), 6 ("Find it") and 7 wrap their Play pictures in `SpeakSteps on={player.speak}`. Caption text unchanged. |
| "Watch first" Check gate | **Fixed** | New `shared/anim/watchFirst.tsx`. Shell: `<ExploreArea … watchFirst="MG1:unitId">` (MG1 and MG2 shells). `ExploreCarousel` reports itself; MG2 Unit 7 calls `useWatchFirstSource()`. `CheckSequence` wraps itself in `WatchFirstGate`: greyed + inert with "👀 Watch first. Then show what you know." until the first example finishes. Remembered per lab + unit in localStorage (`mathlab.watchFirst.*`); no wait with reduced motion or where no carousel registers. **MG2 Units 1–6 don't wait**: their pictures loop or need a Play tap (no autoplay carousel); see "Noticed". |

## Fix list

| ID | Status | What changed (file) |
|---|---|---|
| C1-02 | Fixed | Unit 4 "Add tens" tab: 34 + 20, "Add 2 tens. Go down two rows." then "44. 1 more stick.", "54. 1 more stick.", "54. The ones stay the same.", "34 + 20 = 54." `TenMovePlayer` takes `tens` (`MovingPictures.tsx` `moveSteps`); tab in `TenMoreTenLess.tsx` Explore. 54 is no Unit 4 CFU answer. |
| C1-03 | Fixed | Unit 3 carousel: "36 and 63" → spot `u3-tens` (check 3, 82/28), "45 and 42" → `u3-ones` (check 2, 71/74), new "53 and 53" → `u3-same` (check 4). New LOOK `ones`, `tens`; `presets` now targets `u3-same` ("Look here. Watch 53 and 53."). `ComparingTwoDigitNumbers.tsx` LOOK + carousel. |
| C1-04 | Fixed | Second example is now 45 and 42 (shows ">"). `ComparePlayer` draws the real "<" or ">" glyph; ">" turns from −90° to 0°, so reduced motion shows the right sign. |
| C1-05 | Fixed | After "63 has more tens", a step rings 36's extra cubes: "36 has more ones. Tens come first." (`compareSteps`). |
| C1-06 | Fixed | Build 70: from "No cubes. 0 ones." the empty ones spot is ringed (dashed box); its room is reserved from the start. "70" tab is spot `u2-zero`; check 3 ("How many ones are in 10?") points there ("Look here. Watch 70. Count the cubes."). |
| C1-07 | Fixed | 10 more / 10 less / add tens: on "The ones stay the same." and the number sentence, the cubes are ringed. |
| C1-08 | Fixed | "7 tens is what number?" uses new `LOOK.tensValue` ("Look here. Each stick is 10. 5 tens is 50."), same Explore spot. |
| C1-09 | **Skipped** | Every Unit 4 Explore example shows "10" and "more"/"less" in its number sentence, which are check 4's answers (the merged list's condition). Comment at the check. |
| C1-10 | Fixed | Tapping a carousel tab plays that example once and holds its end (`usePlayer.playOnce`, `ExploreCarousel`). MG2's own tab controls are unchanged (they don't use `ExploreCarousel`). |
| C1-11 | Fixed | Unit 4: the moving ten is violet like "10" and the hop arrow (`BaseTenBlocks` new `stickColor`); the end number is green in the equation and on the chart (not orange like the cubes). Take away tens: the 2 to take turn orange like "2 tens"; "3 tens"/"30" are blue like the sticks left. |
| C1-12a | Fixed | Unit 1 "Next row" example is spot `u1-chart-hop`; checks 2 and 4 point there. Check 1 stays on `u1-jump`. |
| C1-12b | Fixed | Unit 2 "24" example is spot `u2-build`; checks 4 and 5 use new `LOOK.build` ("Look here. Count the sticks by tens. Then count on the cubes."). |
| C1-13 | Skipped | Optional (reviewer: not needed for the pointer). |
| C1-14 | Fixed | Step 0 now changes the picture: Unit 4 rings the tens; take away tens rings the sticks; Unit 1's marker appears on the start (nothing marked before Play). |
| C1-15 | Skipped | "Stop holds the current step" is a shared-kit choice the merged list didn't settle; left as is. |
| C1-16 | Fixed | Unit 2 presets are "Show 15 / Show 80" (not the carousel's 14 and 70); line updated. |
| C1-17 | Skipped | Reviewer: no fix needed ("70 = 70 + 0" is true). |
| C1-18 | Fixed | Pairs take one beat each. |
| C1-19 | Fixed | Unit 4 try-it starts at 23 (23 + 20 = 43), not 46. |
| E1-01 | Fixed | "45 and 42" line: "Same tens. Look at the ones. 45 has more ones. 45 > 42." (example flipped for C1-04). |
| E1-02 | Fixed | "After 100, go to the next row. 101, 102." |
| E1-04 | Fixed | Captions "Look at the tens." / "Look at the ones." (was "Match …"); the 36/63 tab line too. |
| E1-05 | Fixed | `vocabulary.md` rows for the carousels updated (no "match"; no repeated sign sentence; new lines for add tens, 45 > 42, 53 = 53, "Tens come first"). |
| E1-06 | Fixed | Unit 4 Look here labels name the idea ("Explore: 10 more, down one row", …); Unit 1 "Explore: count on, one box at a time". |

## Docs
- `math-lab-builder.md` → "Shared animation kit": spoken captions (all labs), "Watch first" (K–5), tab plays once.
- Glossary: "Explore carousel (Play / Stop)" updated; new "Watch first (Check waits for the Explore animation)".

## Noticed, not fixed
- MG2 Units 1–6 have no autoplay carousel, so "Watch first" never waits there. Units 3, 4, 6 need a Play tap; 1, 2, 5 loop. Making them register would need an autoplay carousel or a "first loop done" signal.
- While a caption is being read, every moving picture on the page waits (the voice check is global), including a CFU show-it lower down. Bounded (8 s) and only during the first pass.
- MG2 loop pictures now say each caption once when the unit opens; with several loops on one screen, the first to speak wins and the others try again on their next caption.
- Unit 3 try-it presets still repeat the carousel's pairs (42/45, 36/63, 53/53), like C1-16 was for Unit 2.
- Unit 2 still has a still `u2-presets` spot that no check points at.
