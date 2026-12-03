# While Mr. Lee was away (2026-12-02): what was done and what needs his OK

Nothing below is committed. Type check (`npx tsc --noEmit -p tsconfig.app.json`) and
`vite build` pass after every step. Nothing has been seen on screen or heard.

## Done
| Lab | What | Reviews | Summary |
|---|---|---|---|
| MK4 Shapes | Explore moving pictures (side by side), colors on parts | 2 rounds (round 2 had no Majors) | `MK4_ShapesLab/anim-summary.md` |
| MK2, MG1 | Side-by-side retrofit of the Explore carousels | 1 review + fixes | `AllLabs_ExploreAnimations/side-by-side-retrofit-review.md` |
| MG3 Measurement, Time and Data | Explore moving pictures, CFU rebuilt one at a time, early-learner shell, Try one like it, Practice/Test rewritten (grade 1) | 3 rounds | `MG3_MeasurementTimeAndDataLab/anim-summary.md` |
| MG4 Shapes and Fractions Intro | Same as MG3 | 3 rounds | `MG4_ShapesAndFractionsIntroLab/anim-summary.md` |
| MG2 Unit 7 | Side-by-side: the two ways (Fill the ten · Ones first) next to each other | self-check + fix | `AllLabs_ExploreAnimations/side-by-side-MG2-U7.md` |

Shared pieces moved/added: MK3 rods + sort players, MK4 shapes and compose player → `shared/anim`;
new `FitWidth`, `ClockPlayer`, `MeasurePlayers`, `ShapePlayers`; ExploreCarousel pair: the other
side waits during a Look here.

## Mr. Lee's answers (2026-12-03), built
1. MK4 Unit 2 wording OK. The flat shape that lifts off is orange (cube front, can end, its words);
   the "Now you try" picks are linked (square/rectangle → cube, circle → sphere, triangle → cone,
   hexagon keeps the solid; a solid brings its flat shape back) and cycle one pair every 3.5 s
   when idle (wait 15 s after a tap).
2. Look here plays only its own picture: OK as built.
3. MK2 Unit 4: right example is "? + 2 = 10" ("Start at the number you know"). Check starts
   changed so no answer is on screen: 6, 7, 3 / 3, 9, 4 (no 1 or 2). "Now you try" starts at 5.
4. MG2 Unit 7: Ones first shows "30 + 13" inside the Keep box (tens under the sticks, ones under
   the frames, counting up as they hop in). 34 + 5 and 36 + 4 (and "Your numbers" like them)
   show one picture with "Both ways are the same here"; only new-ten-with-ones-left problems
   show the pair.

## Decisions waiting for your OK (each is easy to undo)
1. **MK4 Unit 2:** "It is flat, like a drawing." → "The square / circle is flat, like a drawing."
   (`MK4_ShapesLab/anim-round-2-merged.md`)
2. **Side-by-side, all labs:** during a "Look here", the other picture waits at its start
   (exception to "both move"), because the silent side showed Check answers in 3 places.
   MK2 Unit 4 pair is now 5 · 1. (`side-by-side-retrofit-review.md`, Decisions)
3. **MG3:** 6 builder picks + 18 review decisions (short/long hand, "Finish the time: 11:☐",
   block rods "How many blocks longer?", no "marks", count-on "in all" + fewer, Hearts,
   plainer unit titles, Practice/Test rewrite…). Full list: `MG3…/anim-summary.md`.
4. **MG2 Unit 7:** the pair is the two ways for one problem; tapping a problem tab starts both sides. (`side-by-side-MG2-U7.md`)
5. **MG4:** 10 builder picks + review decisions ("part" + "We also say quarters", half circles
   kept by picture without "quarter circle", stick-build step, "same shape two ways", no
   NOT questions…). Full list: `MG4…/anim-summary.md`.
6. **Rule proposals** from every round (builder + English guidelines), listed in each summary.

## Still open
- Real iPad / screenshot / speech checks for MK4, MG3, MG4 and the side-by-side pairs
  (some pair pictures may still stack in their column: MK2 fill-to-10, MK2 teen numbers,
  MG1 ten more/less).
- MG4 build step still has clay balls on the corners (a free grid needs new builder code).
- Other labs' shells still say "Complete the activity above…".
- MG2 Units 1–6 onto the shared carousel (then side by side).
- Commits: MK4, side-by-side retrofit, MG3, MG4 (and MG2 Unit 7) — say the word.
