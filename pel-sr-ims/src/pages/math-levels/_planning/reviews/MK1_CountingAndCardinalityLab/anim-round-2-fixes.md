# MK1 Explore moving pictures, round 2 fixes (2026-12-02)

Fix list: `anim-round-2-merged.md`. Checks: `npx tsc --noEmit -p tsconfig.app.json` exit 0;
eslint on MK1, KCheck, glossary 0 errors (24 warnings, older); `npx vite build` OK. Nothing seen
in a browser or heard.

| ID(s) | Status | Where | What changed |
|---|---|---|---|
| E2-13 + C2-01 | Fixed | `units/CountingOnAndForward.tsx` try-it line, `LOOK.newTen` | "After 59 comes 60. A new ten!"; Look here "Look here. 59, then 60. A new ten!" |
| E2-14 (decision 1) | Fixed | `ComparingGroupsAndNumerals.tsx` Practice "Line them up", `ComparingGroupsAndNumeralsTest.tsx` matchingDiffQuestion | "Count the dotted circles. How many?"; show me "… That is 2 extras."; explain / wrap-up "Group A has 2 extras."; no "than", no − / =. Answers unchanged. |
| C2-04b (decision 2) | Fixed | U2 Q2 (6/9 → twin 1/7, answer 7, own look 1&7), U2 Q3 (5/2 → twin answer 2), U4 FEWER (7/4 → twin 3/8, answer Group A), U4 bigger (6/9 → twin 8/5), U4 9 vs 10 (→ twin 7 vs 6, answer Group A) | Shared `KCheck.tsx`: `PickTwin.look` (optional; default the question's look) so a twin can point at its own example. Twin answers avoid every Check answer. |
| C2-02 | Fixed | U1 Q4 | `look={LOOK.newTen}` (Start at 57 crosses a ten) |
| C2-03 | Fixed | U2 look-alike block | Each pair's tell always shown under it; three spots (6&9, 2&5, 1&7); a pointer opens its own pair (`useLookHereRequest`); Q3 → 2&5 "A 5 has a flat line on top." |
| C2-04 | Fixed | New `OneChangePlayer` (`diagrams/MovingPictures.tsx`) | U2 Watch "One fewer" (4 → 3) and U3 Watch "One more" (3 → 4); the pointers open them; the try-it spots no longer carry those pointers |
| C2-05 | Fixed | U3 carousel | "4" first (~17 s to Watch first); pointers still tied to "9" |
| C2-06 | Fixed | U3 move `lookFrom: 22`; U4 FEWER `lookFrom: 8` | key line within ~2–2.5 s of the play start |
| C2-07 | Fixed | U4 `LOOK.same` | "Look here. Line them up. Look for extras." |
| C2-08 | Fixed | U4 9 vs 10 | `look={LOOK.numbers}` |
| E2-15 | Fixed | Watch "5 and 5" caption, say line | "No extras." / "They are the same." |
| E2-16 | Fixed | U4 LOOK lines; U2 `LOOK.write`; U1 `LOOK.tens` | "Count the dots in one group." / "The short row has fewer." / "Count up. The later number is bigger." / "The long row has more." / "The last number tells how many." / "One more ten." |
| E2-17 | Fixed | U4 Just the numbers | sign span `role="img"` + `aria-label` = spoken words; line under it "Like 5 dots and 3 dots." (no repeat) |
| E2-18 | Fixed | U4 try-it | "Pick a new look. Still 5 and 3."; "They are the same." |
| E2-19 | Fixed | U2 try-it | "−" spoken "the take-away button" (`data-tts-say`) |
| E2-20 | Fixed | U4 Practice line-up | story "Look at the two rows."; hint "Find the dotted circles."; show me / explain without pronouns |
| E2-21 | Fixed | `CountMovePlayer` | start ring stays through "Stop where you started." |
| E2-22 | Fixed | U4 FEWER show-it | "Look. Group B runs out first." |
| E2-23 | Fixed | U1 try-it | "Start at 0. Tap Say the next number." |
| E2-24 | Fixed | `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md` | Unit 4 rows, look-alike row, new rows for one fewer / one more, the take-away button |
| C2-09 | Fixed | `TenGroups` new optional `blinkTone`; CrossTenPlayer `blinkTone="c"` | full ten blinks violet like "Start at 6" |
| C2-11 | Fixed | U4 `SCATTER_B` | `[330, 96]` |
| C2-12 | Fixed | U1 comment | says the frame labels print the decade chain |
| C2-13 | Skipped | — | reviewer: harmless, no change needed |

**Docs:** LAB_STATUS MK1 row (review, pointer and animation cells); glossary "Retry question
(twin)" levels add MK1 + `twin.look`, "Look here" MK1 note.

**Shared code:** `KCheck.tsx` `PickTwin.look` (opt-in; no other lab sets it); `TenGroups`
`blinkTone` (MK1-only component). MG1, MG2, MK2 behavior unchanged.

**Noticed, not fixed:** older Practice text over the K length limits (full MK1 review).
