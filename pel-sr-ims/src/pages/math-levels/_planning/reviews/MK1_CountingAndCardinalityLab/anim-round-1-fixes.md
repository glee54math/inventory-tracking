# MK1 Explore moving pictures: round 1 fixes (2026-12-02)

## 1. Summary
All merged items applied, including Mr. Lee's 3 decisions. Fixed 21, partly fixed 1 (C1-03:
colored where the pictures have parts), skipped 0 Fix items, Needs decision 0. Not seen in a
browser or heard; no 10,000-trial generator run (generators unchanged except names / colors).

## 2. Items
| ID | Status | What changed | Where |
|---|---|---|---|
| C1-01 (decision 1) | Fixed | "Look here" on every MK1 CFU part. U1: count on / a new ten / count by tens → Watch examples (MK1's own CountOnCheck gained `look`). U2: count → "7" example; 6 vs 9, 5 vs 2 → look-alikes block; one fewer → try-it (new line "Tap − for one fewer. Count again."). U3: count → "9" example; moved → "9" from "Move them."; circle → "9" from "Count again."; one more → try-it. U4: same → "5 and 5"; count a group → try-it groups; FEWER → "3 and 6" from the extras; bigger number → "Just the numbers"; close MORE → "7 and 5" from the extras. Try-it starts changed: U3 8 → 10, U4 6/4 → 5/3. | `units/KCheck.tsx` (CountOnCheck look), each unit's `LOOK` |
| C1-02 (decision 2) | Fixed | U1 carousel adds "Start at 57" (58, 59, 60! A new ten., 61; frame blinks) and "Count by tens" (60 → 100). 57–61 and 60–100 avoid the Check's 30 / 50 / 21 / 39–41. | `diagrams/MovingPictures.tsx` CrossTenPlayer, TensPlayer; `CountingOnAndForward.tsx` WatchCarousel |
| E1-06, E1-07, E1-08 (decision 3) | Fixed | Older text rewritten to K English (see section 4). U4 sign spoken "is more than / is less than / is the same as" via `data-tts-say`. | U1–U4 Explore |
| E1-01 + C1-07 | Fixed | Counters move on "Move them."; "Still 9." after they land. | `MovingPictures.tsx` CountMovePlayer |
| C1-08 | Fixed | After the move to the circle: ringed start, "Count again. 1." … (half beats), "Stop where you started. Still 9." | CountMovePlayer |
| C1-05 | Fixed | Numeral 4 drawn top-down: `M30 8 L6 66 L56 66 M42 8 L42 92`. | `shared/anim/NumeralTrace.tsx` (MK1 only user) |
| C1-03 | Partly | U1 CFU prompts / feedback and all U1 Practice numbers colored like the picture (start in the dots' color, next number in the "?" color); U3 "one more" CFU + Practice colored (group blue, joining one orange; count-out: orange, "?" blue). U2 and the rest of U3 have one-color pictures: noted on LAB_STATUS as "no parts to color". | `CountingOnAndForward.tsx` withNumColors; `HowManyCardinality.tsx`; `units/KCheck.tsx` |
| C1-09 | Fixed | Player takes either order and equal. New examples "3 and 6" ("Group B has more." "Group A has FEWER." "6 is more than 3.") and "5 and 5" ("Every one has a partner." "They are the same." "5 = 5"). | CompareGroupsPlayer; U4 WatchCarousel |
| C1-10 | Fixed | Practice + Test line-up pictures and prompts say Group A / Group B (not Top / Bottom row); carousel extras dotted until counted, then filled. | `ComparingGroupsAndNumerals.tsx`, `ComparingGroupsAndNumeralsTest.tsx`, CompareGroupsPlayer |
| C1-11 | Fixed | Test's MatchingRows gap after every 5th counter. | `ComparingGroupsAndNumeralsTest.tsx` |
| C1-12 | Fixed | Count tags (7 / 5) at each row's end once lined up. | CompareGroupsPlayer |
| C1-13 | Fixed | SCATTER_B [214,104] → [214,92]; 6th spot [330,100] added (3 and 6 needs 6 B spots). | U4 |
| C1-14 + E1-11 | Fixed | FEWER show-it = lined-up rows: "Watch: line them up. Group B runs out first." | U4 Check |
| C1-04 | Fixed | Full ten-frame rings violet with "10!"; voice says "Every box is full!" (E1-03). | CountOnFramePlayer |
| C1-06 | Fixed | Counting ring in the counter's own soft color (blue / orange). | NumeralPlayer |
| E1-02 | Fixed | Key lines: U3 "Count them. The last number tells how many. 9 in all. Move them. Still 9."; U2 "Count them. 7. Then write the number: 7." / "Count them. Write 1 for the ten. Then 4. 14."; U1, U4 kept. | unit WatchCarousels |
| E1-03 | Fixed | Voice-only: U1 last step "Every box is full!"; U2 write step "Write 7." | MovingPictures |
| E1-04 | Fixed | Group names shown from the first picture (over each scattered group), slide to the rows. | CompareGroupsPlayer |
| E1-05 | Fixed | Shared Equation ">" now "is greater than" (matches mathSpeech); MK1 passes "is more than" labels. No other lab draws ">" / "<". | `shared/anim/Equation.tsx` |
| E1-09 | Fixed | "Find the group with fewer." | U4 Check |
| E1-10 | Fixed | "Group A has 9. Group B has 10. Count on from 9." | U4 Check |
| E1-12 | Fixed | Stray `</invoke>` removed; ">" note corrected; new rows. | `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md` |
| (out of lane) | Fixed | U2 teen: the first 10 counters are outlined on "Write 1 for the ten." | NumeralPlayer |

## 3. Changed files
- Shared: `shared/anim/NumeralTrace.tsx` (MK1 only), `shared/anim/Equation.tsx` (">" default label; no other lab uses ">"/"<").
- MK1: `diagrams/MovingPictures.tsx`, `diagrams/TenGroups.tsx` (public `callout` prop), `diagrams/index.ts`, `units/KCheck.tsx`, `units/CountingOnAndForward.tsx`, `units/WritingAndMatchingNumerals.tsx`, `units/HowManyCardinality.tsx`, `units/ComparingGroupsAndNumerals.tsx`, `units/ComparingGroupsAndNumeralsTest.tsx`.
- Docs: `_planning/reviews/LAB_STATUS.md` (MK1 row: pointer Done, animation cell), `admin-glossary/glossaryData.ts` (Look here CFU levels + MK1; carousel MK1 note), MK1 vocabulary.

## 4. New or rewritten student text
- U1 Watch: "Start at 57. Count on." "58." "59." "60! A new ten." "61." / "Start at 60. Count by tens." "70." … "100."; say lines "Start at 57. Count on: 58, 59, 60. A new ten! 61." / "Start at 60. Count by tens: 70, 80, 90, 100."
- U1 try-it: "Start at 0. Tap the button." / "23. That is 2 tens and 3 more." (or "20. That is 2 tens." / "7.") + "After 9 comes a new ten. 29, then 30."
- U2: "Count them. 7. Then write the number: 7." / "Count them. Write 1 for the ten. Then 4. 14." / try-it "7 counters. We write 7. We say seven." "Tap − for one fewer. Count again." / heading "Look-alikes. Some numbers look alike."
- U3 Watch: "Count again. 1." … "Stop where you started. Still 9."; say line with "The last number tells how many."; try-it "10 in all. That is the last number you said!" / "Pick a new way: Line, Grid, Circle. Count again. Still the same number!"
- U4 Watch: "Group B has more." "Group A has FEWER." "6 is more than 3." / "Every one has a partner." "They are the same."; try-it "Group A has 5. Group B has 3. Group A has more. Move them around. The numbers stay the same." / "Just the numbers." "5 is more than 3. Same as 5 dots and 3 dots."; Check "Watch: line them up. Group B runs out first." "Find the group with fewer." "Count on from 9."; Practice / Test "Which group has MORE?" "Look for the dotted circles. Group A has them. It has more." "How many MORE does Group A have than Group B?" "Line them up. The group that runs out first has fewer."
- Look-here lines (spoken): see each unit's `LOOK` object.

## 5. Verification
- `npx tsc --noEmit -p tsconfig.app.json`: pass.
- eslint on MK1, shared/anim, glossary: 0 errors (warnings as before).
- `npx vite build`: pass.
- Test import check: Test files import no color helper.
- `english-check.cjs --grade K`: no flags on new or rewritten lines; the flags left are older Practice lines (full review).
- Browser / speech / 10,000-trial runs: not done.

## 6. Noticed, not fixed
- Watch first in U3 now waits for the "9" example including the count-around (about 25 s with the voice). Putting "4" first would shorten it.
- U4 FEWER Look here (from the extras of "3 and 6") reaches "Group A has FEWER." in about 7 s, a bit over the ~5 s guide.
- U2 Q5 ("one fewer") points at the try-it, which needs the student to tap −; there is no moving example of one fewer.
- Older Practice text still over the K limits (english-check list), for MK1's full review.
