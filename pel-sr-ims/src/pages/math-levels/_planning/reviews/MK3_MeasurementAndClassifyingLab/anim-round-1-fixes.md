# MK3 Explore moving pictures, round 1 fixes (2026-12-02)

Applied from `anim-round-1-merged.md`. Checks: `npx tsc --noEmit -p tsconfig.app.json` passes,
eslint 0 errors (warnings only, as before), `vite build` passes. Nothing seen on screen or heard.

| ID(s) | Result | Where | What changed |
|---|---|---|---|
| Decision 3 (pair: both move, voice takes turns) | Fixed | `shared/anim/ExploreCarousel.tsx` | `layout="pair"` now gives each side its own player and its own ▶️ Play / ⏹️ Stop; both autoplay and loop. A `turn` decides whose captions are spoken: left first; when the left finishes a pass, the right starts over and talks; after one turn each both loop quietly. A side's Play, the pair's tab or a Look here gives that side the voice (Look here: `lookFrom` on that side). The talking side is outlined. Watch first = the left's first pass (or a Look-here play of either). Each side's `rootRef` keeps quiet-on-tap. Reduced motion: no autoplay. Non-pair carousels unchanged (`p` player, autoplay only when not pair). MK1 (4 units, all `layout="pair"`): no code change needed; same props, Look-here spots/`lookFrom`/`moreSpots` still found by the same lookup. |
| C1-02 | Fixed | `ComparingTwoObjectsDirectly.tsx` RODS; `MovingPictures.tsx` RodsPlayer `offB` | A 8, B 6, Rod B starts 3 later (sticks out past A); the slide changes the answer. |
| C1-01 | Fixed | `MovingPictures.tsx` RodsPlayer, ScaleAddPlayer | Last captions "This rod goes past. It is longer." (longer rod ringed) and "This side goes down." / "It is heavier." |
| E1-01 (decision 1) | Fixed | RodsPlayer | "Slide them together." |
| C1-05, C1-06 (decision 2) | Fixed | `DescribingHowObjectsAreMeasured.tsx` (`useLookCount`, `LookCountSay`) | Look here on `u1-blocks` counts the blocks under the thing one a second (spoken, newest number only), then "6 blocks. It is long."; on `u1-same` the flat scale's right side is counted, then "The hammer is as heavy as 4 blocks." Starts after the scroll and the Look-here line. Tapping another picture / scale example stops it. |
| C1-07 | Fixed | Unit 1 LOOK.up, Q1 and Q5 twins | Twins' `look` → the feather example (`u1-up`), "Look here. See which side goes up." |
| C1-10, E1-05 | Fixed | SortPlayer | Drawn like SortedBins: grey box, "Red (5)" once counted, shape icons on Circles / Triangles, numbers outlined in ink, current group outlined. |
| C1-11 | Fixed (unverified on device) | SortPlayer | Now an SVG with a viewBox, scales to its column. |
| E1-02 | Fixed | Unit 2 rods key line | "Slide them together. Count the extras. This rod goes past. It is longer." |
| E1-03 | Fixed | ScaleAddPlayer | "3 blue blocks. 3 orange blocks. The scale is flat." / "Add 1 orange block." |
| E1-04 | Fixed | SortPlayer | Landing caption keyed per landing, so "Yellow." twice in a row is spoken both times. |
| C1-12 | Fixed | Unit 3 BY_COLOR | Red 5 (squares) / yellow 3: "Red has more." |
| E1-06, E1-07 | Fixed | Unit 3 | "Sort by color."; "the red ones / the yellow ones". |
| E1-08 | Fixed | Unit 1 heavy example line | "This is a scale. The heavy side goes down." |
| C1-09 | Fixed | ScaleDropPlayer | "blocks" orange. |
| E1-09 | Fixed | `_planning/Grade-K/MeasurementAndClassifyingLab/vocabulary.md` | Rows updated; Look-here count row added. |
| C1-13 | Fixed | comments | Sort comments corrected. |
| C1-14 | No change needed | — | Both pair pictures now move, so "idle side" no longer exists. |
| C1-03 | Skipped | — | Pre-existing, optional (Q4 pointer shows sliding). |
| C1-04 | No change | — | Rods stay one unbroken row (reviewer agreed). |
| C1-08 | Skipped | — | Optional. |

Docs: builder rule "Side-by-side examples" (both move, voice takes turns; Look-here last caption
names no choice), glossary "Side-by-side examples", LAB_STATUS MK3 row.

Noticed, not fixed: after a Look-here count in Unit 1, the counted line stays until another picture
or example is tapped (by design); the pair's two loops drift apart in time after the voice turns end
(each loops at its own length).
