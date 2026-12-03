# MG2 Units 1–6 Watch, round 1 fixes (2026-12-03)

Merged list: `watch-round-1-merged.md` (with Mr. Lee's decisions). Not committed.

## 1. Summary
**Fixed 26 · Partly fixed 2 (C1-08, C1-16) · Skipped 3 (C1-12, E1-07 / C1-13 by decision, E1-08 replaced by C1-15) · Needs decision 2 (C1-17's U4 and U6 exceptions, C1-15 vs E1-06 on the Compare line).**
Type check and `vite build` pass; eslint 0 errors. **Not seen in a browser**: no harness pages or screenshots this round (the run was cut off once). The browser walk is still owed (see 5).

## 2. Items
| ID | Status | What changed | Where |
|---|---|---|---|
| C1-03 | Fixed (shared) | Pair layouts with more than 2 examples: after the right's spoken turn, each extra tab opens and plays once (with the voice; quietly if the pair had gone quiet from a tap outside), then back to the pair, both looping quietly. Once per visit. A Look here, a tab tap, a side's Play or the single Play/Stop before or during it ends it; those work as before. Not with reduced motion or `autoplay={false}`. "Watch first" unchanged. Doc comment updated. New optional props: `onPassDone`, `quiet`, `paused`, `onLookDone` | `shared/anim/ExploreCarousel.tsx:84-103` (doc), `:189-289` (tour + pause), `:365` (trigger), `:400-418` |
| C1-01 + E1-01 | Fixed | `KeepBreakFrames` gets `captions`: spoken step captions timed to its beats, each beat waits for its speech ("7 + 4. Keep 7 whole." / "Break apart 4. Fill the ten first." / "7 + 3 = 10." / "10 + 1 = 11."). Watch left and Now you try "Making ten" use it; Now you try is now inside `SpeakSteps on={now.p.speak}`, so ▶️ Play and the mt-any Look here speak | `diagrams/KeepBreakFrames.tsx:152-165` (doc), `:196-230`, `:410-428`; `units/MakingTenAndDecomposing.tsx:373-380`, `:549-552` |
| C1-02 | Fixed | `KeepBreakFrames smallFirst`: equation written "4 + 7 = ?"; in Explore play the boxes start in written order (Break apart, then Keep), then slide past each other (FLIP, 0.7 s) on "Keep the bigger number whole: 7.", then the hops. Watch left is now 4 + 7 | `diagrams/KeepBreakFrames.tsx:181`, `:234`, `:380-408`; `units/MakingTenAndDecomposing.tsx:359-381` |
| E1-02 | Fixed | Left key line: "4 + 7. 7 is closer to 10. Keep 7 whole. Break apart the 4." | `MakingTenAndDecomposing.tsx:362-369` |
| C1-04 | Fixed | Unit 6 left is 6 + 3 = 5 + 3: the player already rings the left-over one and says "Not the same." / "Not the same. 9 is not 8." (≠ never spoken). Right unchanged, tab 9 = 9. eq-balance (Q1 "which is the same") moved to the 9 = 9 tab (a "same" case); eq-scale (Q2, false) stays on the left, label now "Explore: add up each side"; Q3 moved to eq-missing (C1-11). No Look here states its answer | `units/EqualSignAndEquations.tsx:99-108`, `:318-372` |
| E1-03 | Fixed | Part missing line: "The total is 13. Take away the 6 green. The rest are orange." Left: "…Count on 6 to find the total." | `PutTogetherCompareWordProblems.tsx:228-251` |
| E1-04 | Fixed | Row 2 left label and title "Get to 10" | `FluencyFactsWithin20.tsx:473`, `:487` |
| E1-05 | Fixed | Same total tab runs 6 + 7 → 5 + 8 → 4 + 9 (green gives one to orange, like ➡️ Move one over) | `MakingTenAndDecomposing.tsx:408-420` |
| E1-06 + C1-07 | Fixed | Compare line adds "Ben has 5 fewer." | `PutTogetherCompareWordProblems.tsx:257` |
| C1-05 | Fixed | Q4's three follow-up steps get `look: LOOK.sub` (16 − 7 shows 16, 6, 10, 1, 9; never 2 or 8) | `MakingTenAndDecomposing.tsx:285`, `:301`, `:320` |
| C1-06 | Fixed | Now you try (add and take away): the bond's parts are "?" and the two number strips are hidden until the picture has finished this run (`useNowPlay().done`) | `MakingTenAndDecomposing.tsx:432-450`, `:557-605` |
| C1-08 | Partly | During a Look here into one Unit 5 row, the other row stops at its start and waits until the looked-at play ends (`paused` / `onLookDone`). Not done: stopping row 1 when row 2 starts (4 pictures still move after both rows' passes); the merged list didn't ask for it | `FluencyFactsWithin20.tsx:512-561`, `:727-733` |
| C1-09 | Fixed | Row 2 waits for row 1's whole pass (left, right, Three numbers tab: `onPassDone`), then starts; quietly if the student already tapped the Check / Now you try; never if they used row 2's own Play | `FluencyFactsWithin20.tsx:532-561` |
| C1-10 | Fixed | Q3 (6 + ☐ = 10) gets `look: LOOK.makeTen` (8 + 5 never shows 4). Unused `within` / `takeAdd` kept with a comment | `FluencyFactsWithin20.tsx:110`, `:241` |
| C1-11 | Fixed | Q3 (7 + 1 = 6 + ☐) → `LOOK.missing` | `EqualSignAndEquations.tsx:214` |
| C1-12 | Skipped | Not trivial (new box example + recheck of every Unit 6 answer); merged list said skip unless trivial | — |
| C1-14 | Fixed | New shared `ShrinkToFit` (one row, scaled ≤ 1 to the column, height follows). `TwoSides fit` and `PartMissingPlayer fit` (→ `MissingBoxesPlayer fit`) use it; the Watch passes `fit={p.compact}` (CFU cards unchanged). `HopLine` floor 280 → measured width (200 safety floor) | `shared/anim/FitWidth.tsx:44-87`; `diagrams/AnimKit.tsx:194-205`; `diagrams/EqualSides.tsx:5-8`, `:290`; `diagrams/JoinAnimations.tsx` PartMissingPlayer; `diagrams/CountAnimations.tsx:86` |
| C1-15 | Fixed | Watch key lines give the strategy, not the result: U1 "4 + 9. Start at the bigger number, 9. Count on 4." / "11 − 5. Start at 11. Count back 5."; U2 (above); U3 "…Did it go up or down?"; U4 (above); U5 "3 + 5. Start at the bigger number, 5. Count on 3." / "…Then add the 3." / Three numbers ends "Then add the 5." / "…Then take away 3 more."; U6 "6 + 3 = 5 + 3? Add up each side. Are they the same?" / "7 + 2 is 9. 4 and how many more make 9?" | each unit's Watch |
| C1-16 | Partly | New Now you try defaults: U4 7 + 8, Lily 7 / Ben 2; U5 2 + 6, 8 + 7, 6 + 2 + 8 (the report's 9 + 3 makes 12 = Q2's answer, so 8 + 7). U6 kept 6 + 3 = 5 + 4: the report's 6 + 3 would reveal 3 (Q5's answer) in Find it, and the Watch left is now 6 + 3 = 5 + 3, so it no longer repeats | `PutTogetherCompareWordProblems.tsx:297-301`, `:325-327`; `FluencyFactsWithin20.tsx:580-592` |
| C1-17 | Fixed (U5) / Needs decision | U5 `openMode` now plays once quietly like U1/U2. U4 (own part-missing picture plays only on its Play) and U6 (box mode waits for Find it) left as they are: Mr. Lee to OK | `FluencyFactsWithin20.tsx:608-611` |
| C1-18 | Fixed | Comment corrected (6 + 3 = 9 is Q3's answer, 11 − 4 = 7 is Q2's; no Look here opens them) | `CountingOnAndBack.tsx:281-283` |
| E1-07 / C1-13 | Skipped (decision) | Count-throughs left; comments note Mr. Lee's decision | U1, U3, U4, U5, U6 Watch comments |
| E1-08 | Replaced | The totals it would color (U5 13, U6 second 5) are no longer in the lines (C1-15) | — |
| E1-09 | Fixed | Side names on screen (local `SideTitle`) in U1 "Count on" / "Count back", U2 "Make 10 to add" / "Get to 10 to take away", U3 "Add To" / "Take From", U4 "Put together" / "Part missing" | U1 `:228`, `:247`; U2 `:373`, `:403`; U3 `:242`, `:253`; U4 `:232`, `:248` |
| E1-10 | Fixed | Past 10 caption on screen "Then add the rest." (spoken line unchanged) | `FluencyFactsWithin20.tsx:436` |
| E1-11 | Fixed | Row 1 tabs' label "Show" | `FluencyFactsWithin20.tsx:362` |
| E1-12 | Fixed | Unit 2 pair tab "Add and take away" | `MakingTenAndDecomposing.tsx:355` |

## 3. Changed files
Shared (re-check in every lab that uses them):
- `shared/anim/ExploreCarousel.tsx`: the extra-tab play-once affects every `layout="pair"` carousel with 3+ examples: MG1 (TensAndOnes, TenMoreTenLess, ComparingTwoDigitNumbers), MG2 U2/U4/U5/U6, MG3 (ComparingOrderingLength, MeasuringWithUnits), MG4 (ComposingShapes, DefiningAttributes, PartitioningShapes), MK1 (ComparingGroupsAndNumerals, CountingOnAndForward, WritingAndMatchingNumerals), MK2 (WordProblemsWithin10) — the files that pass `pairLabel`; confirm each has a 3rd example in the browser. Tabs layouts and 2-example pairs are unchanged. New props are opt-in.
- `shared/anim/FitWidth.tsx`: new `ShrinkToFit` export (used only by MG2 so far).
MG2 lab:
- `diagrams/KeepBreakFrames.tsx` (`smallFirst`, `captions`; both opt-in, Unit 5 and CFU unchanged), `diagrams/AnimKit.tsx` (`MissingBoxesPlayer fit`), `diagrams/JoinAnimations.tsx` (`PartMissingPlayer fit`), `diagrams/EqualSides.tsx` (`TwoSides fit`), `diagrams/CountAnimations.tsx` (HopLine width; used by U1 everywhere, including CFU/Practice: narrow screens now draw a windowed line instead of overflowing).
- `units/CountingOnAndBack.tsx`, `MakingTenAndDecomposing.tsx`, `AddToTakeFromWordProblems.tsx`, `PutTogetherCompareWordProblems.tsx`, `FluencyFactsWithin20.tsx`, `EqualSignAndEquations.tsx`.
- Unit 7 (`AddingTwoDigitOneDigit.tsx`) not touched.

## 4. New or rewritten student text
- KeepBreakFrames captions (Explore play with `captions`): "{a} + {b}." (smallFirst), "Keep the bigger number whole: {big}." / "{big} + {small}. Keep {big} whole.", "Break apart {small}. Fill the ten first.", "{big} + {take} = 10.", "10 + {rest} = {total}."
- U1: "4 + 9. Start at the bigger number, 9. Count on 4." · "11 − 5. Start at 11. Count back 5." · titles "Count on", "Count back".
- U2: "4 + 7. 7 is closer to 10. Keep 7 whole. Break apart the 4." · "16 − 7. Take away 6 to get to 10. Then take away 1 more." · "Move one over. Then one more. 6 + 7 = 4 + 9. The total stays 13." · tab "Add and take away" · titles "Make 10 to add", "Get to 10 to take away".
- U3: "Start at 8. Add 4 more. Did it go up or down?" · "Start at 12. Take away 4. Did it go up or down?" · titles "Add To", "Take From".
- U4: "Start at the bigger number: 7. Count on 6 to find the total." · "The total is 13. Take away the 6 green. The rest are orange." · "Lily has 8. Ben has 3. Match them up. Lily has 5 more. Ben has 5 fewer." · titles "Put together", "Part missing".
- U5: "3 + 5. Start at the bigger number, 5. Count on 3." · "8 + 5? Make 10 first. 8 + 2 = 10. Then add the 3." · caption on screen "Then add the rest." · "3 and 7 make 10. Add them first. Then add the 5." · "Get to 10 first. 13 − 3 = 10. Then take away 3 more." · label "Show", title/label "Get to 10".
- U6: "6 + 3 = 5 + 3? Add up each side. Are they the same?" · "7 + 2 is 9. 4 and how many more make 9?" · "= means the same as. No adding needed. 9 is the same as 9." · Look-here label "Explore: add up each side".
`english-check.cjs --grade 1` on the six units: 0% over the limit; the 14 flags are all older strings.

## 5. Verification
- `npx tsc --noEmit -p tsconfig.app.json`: pass.
- `npx eslint` on the 13 touched files: 0 errors (79 old react-refresh warnings).
- `npx vite build`: pass (only the old chunk-size warning).
- Test/unit imports: unchanged. Generators: none touched (Practice/Test untouched), so no brute-force run.
- **Browser: not done.** Owed at 820×1180 and ~300 px pair columns: the U2 swap + captions timing; the carousel's extra-tab play-once (U2/U4/U6, U5 row 1 then row 2, plus one MK and one MG1 pair with 3 tabs); U5 Look-here pausing; `ShrinkToFit` on TwoSides / Part missing (hop landings while scaled); U1 HopLine below 280 px.

## 6. Needs decision (Mr. Lee)
1. **C1-17:** OK the two Now-you-try exceptions to decision 1? Unit 4 → Now you try → the "Part missing?" picture for your own green/orange plays only when you tap its ▶️ Play (a number change shows "?" again); Unit 6 → Now you try → box mode waits for "Find it" (auto-play would show the box's answer). Every visit to those modes.
2. **C1-15 vs E1-06:** Unit 4 → Watch → Compare tab line now says "Lily has 5 more. Ben has 5 fewer." (your merged list asked for it), which states the gap before the picture finds it; every other Watch line now leaves the result to the picture. Keep, or change to "Match them up. How many more? How many fewer?"

## 7. Noticed, not fixed
- C1-08's first half: after row 2 starts, 4 Unit 5 pictures still loop at once.
- Tapping row 2's Play first still opens "Watch first" (build note).
- The ShrinkToFit scale makes `useHops` start points slightly short while scaled (they still land home); check by eye.
- KeepBreakFrames staged play: the strips/total still appear on the picture's own clock (~1.1 s after "10!"), so with a slow voice the "10 + 1 = 11" strip can show just before that caption is said.

## Mr. Lee (2026-12-03, after the fixes)
- C1-17: both Now-you-try exceptions OK (Unit 4 own part-missing plays on its own Play; Unit 6 box mode waits for Find it).
- E1-06: Compare tab line now asks: "Lily has 8. Ben has 3. Match them up. How many more? How many fewer?" (PutTogetherCompareWordProblems.tsx:257, applied by Claude).
