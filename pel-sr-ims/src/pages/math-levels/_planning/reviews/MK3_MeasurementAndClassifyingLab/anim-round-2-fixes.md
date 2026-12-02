# MK3 Explore moving pictures, round 2 fixes (2026-12-02)

Source: `anim-round-2-merged.md`. Checks: `npx tsc --noEmit -p tsconfig.app.json` exit 0;
eslint on shared/anim and MK3: 0 errors (34 warnings, existing); `npx vite build` passes.
Nothing seen on screen or heard.

| ID(s) | Status | Where | What changed |
|---|---|---|---|
| C2-15 | Fixed | `MK3/.../units/ClassifyingAndCountingByCategory.tsx` BY_COLOR | Red = 4 squares + 1 circle (5), yellow = circle, triangle, circle (3); circles land in both groups, so shape doesn't tell the group. Still "Red has more." Comment: no example sorts a Check's item by the SAME rule. |
| C2-16 | Fixed | `shared/anim/player.tsx` (tap listener) | A tap anywhere inside a `[data-anim-pair]` counts as inside for both sides: replaying the left no longer silences the right's turn (MK1 and MK3). Taps outside the pair still hush both. |
| C2-17 | Fixed | `shared/anim/ExploreCarousel.tsx` | Reduced motion: a side's Play, the pair tab, and the single carousel's Play use `playOnce` (show the after picture and hold it); a finished side stops instead of restarting. |
| C2-18 + E2-10 | Fixed | `MK3/.../units/DescribingHowObjectsAreMeasured.tsx` `LookCountSay` | "Count the blocks." is shown, not spoken (the Look-here line says it). Each number is spoken alone ("1." … "6."), the last one too, then one step later the line ("6 blocks. It is long." / "The hammer is as heavy as 4 blocks."). |
| C2-19 | Skipped | — | Per merged list (Mr. Lee's approved sides; captions name no choice). |
| E2-11 | Fixed | `ComparingTwoObjectsDirectly.tsx` rods `say` | "Slide the rods together. Count the extras. The longer rod goes past." |
| E2-12 | Fixed | same file, try-it line | "Slide them together. Then count the extra blocks." |
| C2-20 | Fixed | `ExploreCarousel.tsx` Look-here pair branch | A Look here into the pair starts the other side again (quietly) if it was stopped, e.g. after MK1 Unit 1's "Count by tens" tab. Not with reduced motion. |
| C2-21 | Fixed | `ExploreCarousel.tsx` `onSideFinished` | Watch first also opens after any pass heard with the voice (e.g. the right side played through by itself). |
| C2-22 | Fixed | `DescribingHowObjectsAreMeasured.tsx` WatchScale comment; `_planning/Grade-K/MeasurementAndClassifyingLab/vocabulary.md` | Comment now says the twins open the feather example. The count row moved back into its table and describes the spoken count. |
| C2-23 | Fixed | `MK3/.../diagrams/MovingPictures.tsx` SortPlayer | Count numbers 12 → 16 (outlined). |
| C2-24 | Fixed | `ComparingTwoObjectsDirectly.tsx` RODS | Rod B starts 4 later (sticks out 2 past Rod A before the slide). |

MK1 re-check (code read): MK1's pairs use the same shared code with no prop changes; C2-16, C2-17, C2-20, C2-21 apply to them as to MK3 (C2-20 is MK1 Unit 1's case).
