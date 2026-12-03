# MK4 Shapes: Explore moving pictures, build report (round 0, 2026-12-02)

Built from Mr. Lee's approved mockup (`AllLabs_ExploreAnimations/mockups/mk3-mk4/`, MK4
section) with the side-by-side rule (ExploreCarousel `layout="pair"`: both move at once, own
Play / Stop, voices take turns). Each unit's Explore opens with "Watch"; the old controls stay
under "Now you try.". "Watch first" is on in the MK4 shell (per student).

New file: `MK4/ShapesLab/diagrams/MovingPictures.tsx` (ComposePlayer, WalkPlayer,
CircleWalkPlayer, ChangePlayer, PositionPlayer, FacePlayer, StampPlayer). `slotPts` is now
exported from `ComposeShapes.tsx`. Nothing moved to shared/anim (MG4 can move these later).

## Per unit (MK4 → unit → Explore → Watch)
- **Unit 4:** left — 2 triangles start apart and turned, slide/turn into a dashed outline one
  at a time ("Slide one in." / "Turn it. Slide it in."), the outline closes violet: "2
  triangles make a rectangle." Right — 4 squares slide in, counted 1 … 4: "4 squares make a
  square." Look here: Q2 → left (new `u4-watch-tri`, "Look here. Watch the pieces fit."),
  Q3 → right from the first square (`u4-watch-sq`, "Look here. Count each small square.").
  Q1 sticks, Q4/Q5 cube, Q6 strip unchanged.
- **Unit 3:** left — a dot walks a hexagon; each side lights orange and is numbered (1 … 6),
  "6 sides."; then each corner turns violet and is numbered, "6 corners." Right — a dot goes
  round a circle: "Watch the dot go around." "Is there a corner?" "It is round all the way."
  Look here: Q1 (square sides) → hexagon from step 1; Q2 (triangle corners) → hexagon from the
  first corner step (8); Q3 → the circle. Q4 compare unchanged.
- **Unit 1:** left — a hexagon turns, grows, shrinks: "Still a hexagon." Right — a ball moves
  above, below, beside, in front of, behind a box; the last line is "The words tell where the
  ball is." Look here: Q1 → left; Q2 → left from "Make it big." (step 3); Q4 → right from "in
  front of" (step 3); Q5 → right from the start. Q3 unchanged.
- **Unit 2:** left — a cube; its front face glows, lifts off as a flat square: "The face is a
  square." "It is like a drawing." Right — a can presses on paper and leaves a circle: "A
  circle!" "It is like a drawing."

## Decisions beyond the mockup
- **Unit 4:** the mockup's "2 triangles make a square" is CFU Q2's answer, so the left example
  is 2 triangles → a rectangle; the right is 4 squares → a square (not Q3's 3).
- **Unit 3:** square (mockup) is Q1's shape, so the walk uses a hexagon (6), and the 2nd case
  is the circle (no corner count said, so Q3's 0 isn't given).
- **Unit 1:** a triangle (mockup) is Q1's twin's answer, so it is a hexagon ("Still a
  hexagon."), matching the existing u1-turn Look-here. The position example ends on a line
  that names no position (every position word is a Q4 / Q5 choice).
- **Unit 2 — for the reviewers / Mr. Lee:** the mockup's cube and can (circle) are CFU items
  (Q1's twin is cube vs square; Q4 asks if a circle is flat). I built them as approved but
  pointed no CFU "Look here" at them (Q1 / Q4 still open the triangle / cone spot). Options:
  keep; or switch the examples to a cone (its base lifts off as a circle) and a stamp of a
  triangle-faced shape — needs a decision.
- **Colors:** the captions color shape words like the picture (blue hexagon, orange sides,
  violet corners / total). The rest of MK4 is not colored yet ("uncolored = still owed"); a
  full color pass was not in this build.

Verify: `npx tsc --noEmit -p tsconfig.app.json` exit 0; eslint MK4 0 errors (70 existing
warnings); `vite build` passes. Not seen on screen or heard.
