# MK3 Measurement and Classifying: Explore moving pictures, build (2026-12-02)

Step 5 of the Explore animation plan. Built from Mr. Lee's approved mockup
(`AllLabs_ExploreAnimations/mockups/mk3-mk4/`, MK3 section). Every unit opens Explore with a
`ExploreCarousel layout="pair"` ("Watch"): two examples side by side, left then right, one voice
at a time; the old controls stay under "Now you try.".

Checks: `npx tsc --noEmit -p tsconfig.app.json` passes; eslint on MK3 + glossary 0 errors (13
fast-refresh warnings, the repo's usual kind); `npx vite build` passes. Not seen on screen or
heard. Nothing committed.

## Unit 1 · Long and Heavy (`units/DescribingHowObjectsAreMeasured.tsx`, `WatchScale`)
Player: `ScaleDropPlayer` (`diagrams/MovingPictures.tsx`). Left "🧱 heavy", right "🪶 light".
1. "A brick and some blocks." The brick and 2 blocks float over the pans; the beam is level.
2. "Put them on." Both drop onto the pans (~0.7 s).
3. "The brick goes down." The beam tips slowly (~1.1 s) to the brick's side.
4. "The brick is heavier." An arrow points down at it.
Feather: same steps, "The feather goes up." "The feather is lighter." (arrow points up).
Lines under the pictures: "The heavy side goes down." / "The light side goes up."
- Look here: `u1-down` (Q1, Q5) → the heavy example. Their 2nd miss is on a twin whose answer is
  "light", so the heavy example teaches reading the scale without saying "light".
  `u1-big`, `u1-same` stay on the tap-through scale examples; `u1-blocks` on the blocks try-it.
- Things: brick and feather (lab objects; not the CFU's balloon, rock, train, leaf, scarf).

## Unit 2 · Which Is Longer? Which Is Heavier? (`units/ComparingTwoObjectsDirectly.tsx`, `WatchCompare`)
Left "Rods" (`RodsPlayer`, Rod A 8 starting 3 blocks later, Rod B 6):
1. "Rod A and Rod B." 2. "Line up the starts." (Rod A slides back, ~0.9 s) 3. "Look at the extras."
(the 2 extra blocks ringed) 4–5. "Count the extras: 1, 2" (spoken "1." "2.") 6. "Rod A is longer."
Right "Scale" (`ScaleAddPlayer`, 3 blue vs 3 orange, +2 orange): "3 blue. 3 orange. The scale is
flat." "Add 1 orange." "Add 1 more." (tips more each time) "The orange side goes down." "The
orange side is heavier."
- Look here: `u2-rods` → rods from the end (lined up, extras counted, "Rod A is longer."), within
  ~1 s; `u2-extras` → rods from "Look at the extras." (~3.5 s to the count); `u2-slide` → rods from
  the start (the slide at ~2 s); `u2-scale` → scale from "Add 1 orange.".
- A rod stays ONE unbroken row (no gap after every 5): a gap would change its length.
- Numbers: 8/6, 2 extras, 3 vs 5: not the CFU's 7/4, 2/6, 3/6, its 3 extras or 4 blocks.

## Unit 3 · Sort and Count (`units/ClassifyingAndCountingByCategory.tsx`, `WatchSort`)
Player: `SortPlayer`. Left "By color" (3 red, 5 yellow), right "By shape" (2 circles, 3 triangles).
1. "Watch me sort. We sort by color." 2–9. each thing flies into its group, "Red." / "Yellow."
(colored). 10–17. "Count the red: 1 …" then "Count the yellow: 1 …" (newest number spoken; the
box name gains its count). 18. "Yellow has more." Shape: "Circle." / "Triangle.", "The triangles
have more." Groups sit in rows of 5.
- Look here: `u3-color` → by color; `u3-shape` → by shape; `u3-count` → by color from its first
  count; `u3-compare` (fewer) stays on the still red/yellow match-up.
- Things avoid every CFU item: no yellow square / red triangle (Q1 and its twin), no red circle /
  yellow square (Q5 and its twin). Counts 3, 5, 2, 3 are not the CFU's 6 and 4.

## Shell
`MK3_MeasurementAndClassifyingLab.tsx`: `<ExploreArea watchFirst={`MK3:${student}:${unit}`}>`, so
on a unit's first visit the Check waits until the left example has played once (per student).

## Shared / diagram changes
- `BalanceScale`: optional `tilt` (degrees, + = left down) and `lift` (px above each pan) so a player
  can tween them; `tiltFor` exported. Existing uses unchanged.
- `LengthBars`: optional `extraShown` (number only the first k extras). Existing uses unchanged.
- New `diagrams/MovingPictures.tsx` (ScaleDropPlayer, ScaleAddPlayer, RodsPlayer, SortPlayer,
  a small `useTween`). Nothing moved to shared/anim: the moving versions don't need it for MK3.
  When MG3 is built, move `LengthBars` + `RodsPlayer` and `SortPlayer` to shared/anim (MG3 Units 1
  and 4 reuse them).

## Decisions beyond the mockup
- Mockup's rock → brick (rock is a CFU answer). Each unit's 2nd example teaches a different case:
  light goes up; adding blocks tips the scale; sorting by shape.
- Rods and scale show Rod A longer / orange heavier, as the old Explore's Look-here states did:
  the 2nd miss is always on a twin whose answer is Rod B / blue, so the Look-here never shows the
  twin's answer. Up front, they name the same rod / side as Q1, Q3 and Q5's first pictures (on
  different rods and blocks). Reviewers: judge whether to drop the rod/side name from the last
  caption.
- Twins and finish-the-problem: every two-button CFU already had a twin; no partial-step CFUs.
- Color: captions color Rod A / Rod B, blue / orange and the item colors (red, yellow). Units were
  already colored outside the Tests in places; no Test changed.

## Docs
LAB_STATUS MK3 row (Review "Explore animations (in review, 2026-12-02)", Explore animation "Done…",
Side-by-side "Done (2026-12-02)"); glossary levels (Explore carousel, Side-by-side examples, Watch
first); `_planning/Grade-K/MeasurementAndClassifyingLab/vocabulary.md` new section.
