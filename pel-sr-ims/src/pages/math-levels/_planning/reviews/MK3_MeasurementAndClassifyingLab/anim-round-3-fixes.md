# MK3 Explore moving pictures, round 3 (final) fixes (2026-12-02)

Polish only (round 3: 0 Blocker, 0 Major, 0 Minor). No further review round.

| ID | Status | Where | Change |
|---|---|---|---|
| E3-13 + C3-25 | Fixed | `DescribingHowObjectsAreMeasured.tsx:33` | The flat-scale Look-here line is now "Look here. See the flat scale. Count the blocks.", so "count" is heard before the silent first caption; the count picture keeps its own timer (no voice/picture drift). vocabulary.md row updated. |
| E3-14 | Fixed | `ComparingTwoObjectsDirectly.tsx` (Now you try) | The "Slide them together. Then count the extra blocks." line shows only before the rods are together (or the ring line when one goes past); hidden when they are together and the same. |
| C3-26 | Fixed | `shared/anim/ExploreCarousel.tsx` | Reduced motion, back to the pair tab: a `pairTabOnce` flag hands the voice to the right after the left's single play (`R.playOnce()`), cleared by Look here or a side's own Play. Affects MK1 (3 units with a 3rd tab). |
| C3-27 | Fixed | `shared/anim/ExploreCarousel.tsx` hand-off | If the left was talking at its end (`L.speak`), the right restarts with its voice on (`R.play()`); if the left was hushed (student in the Check), the right restarts quietly (`R.bump()`). |

MK1 re-check (code read): its 4 pair units pass no new props; Look-here `lookFrom` / `moreSpots` go through the unchanged side-look path, which now clears `pairTabOnce`.

Verification: `npx tsc --noEmit -p tsconfig.app.json` passes; eslint on changed files 0 errors; `npx vite build` passes. Nothing seen on screen or heard.
