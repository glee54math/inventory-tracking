# MK4 Shapes: Explore moving pictures, round 1 fixes (2026-12-02)

Applied from `anim-round-1-merged.md` (with details from `anim-round-1-curriculum.md` and
`anim-round-1-english.md`). Verification: `npx tsc --noEmit -p tsconfig.app.json` exit 0;
eslint on `MK4/ShapesLab` + glossary 0 errors (69 warnings, all fast-refresh / older);
`npx vite build` passes. Not seen on screen, not heard. No Test file imports the color helpers.

## Mr. Lee's decisions
| Decision | Status | Where |
|---|---|---|
| 1. "front", not "face" | Fixed | `diagrams/MovingPictures.tsx` FacePlayer: "Look at the front." / "The front is a square."; tab label "The front" (`units/FlatOrSolid.tsx` WatchFlat) |
| 2. Unit 2 keep + fix | Fixed | FacePlayer / StampPlayer (see C1-01..03, E1-02..05); no Look here added |
| 3. Color the parts only | Fixed | Units 1, 3, 4 (below); Unit 2 one blue + plain words; shape names plain everywhere |

## Fix list
| ID(s) | Status | Change · where |
|---|---|---|
| C1-01 | Fixed | StampPlayer: after "Lift it up." the mark slides onto a face-on paper card and scales from the oval to a true circle (rx 38 → 34, ry 10 → 34) before "A circle!". Can ends stay ellipses. `MovingPictures.tsx` StampPlayer |
| C1-02 | Fixed | Lifted front and stamp mark drawn in the cube's / can's blue (`palette.a`); a paper card shows "flat". Words plain (Toned removed) |
| C1-03 + E1-03 | Fixed | Cube: "A cube. It is solid." … "It is flat, like a drawing." Can: "A can. It is solid." … "A circle!" "It is flat, like a drawing." |
| E1-01 | Fixed | Decision 1 |
| E1-02 | Fixed | Say line "A cube is solid. Its front is flat, like a drawing." (`FlatOrSolid.tsx` WatchFlat) |
| E1-04 | Fixed | "You can pick it up." removed from the cube (no "can" next to "A can.") |
| E1-05 | Fixed | Say line "Press a can on paper. Lift it. See the flat shape?" |
| C1-09 | Fixed | ComposePlayer: start spots use each piece's turned bounding-box center (the turn pivots there); the two long triangles start side by side at (240, 100) and (322, 100), fully inside a 364 × 200 picture (corners checked: x 202–360, y 22–178) |
| C1-10 + E1-06 | Fixed | Squares: "Small squares." → "Count the small squares: 1 … 4" → "4 small squares make a big square." Triangles: first caption "Triangles." (no number) |
| C1-11 | Fixed | Triangles example: after the pieces join ("The triangles join."), the outline's 4 sides light orange one at a time with numbers, "Count the outside: 1 … 4", then "2 triangles make a rectangle." Names no Q2 choice |
| C1-12 + E1-07 | Fixed | Both triangle steps say "Turn it. Slide it in." |
| E1-08 | Fixed (closest) | One word: *join* (the merged list said "fit together"; *join* is the unit's taught word and CFU Q2's own word, so Q2 didn't need rewording). Say lines "Two triangles join. They make a big shape." / "Four small squares join. Count each one."; Look here "Look here. Watch the pieces join." and "Look here. Join the pieces." (`BuildingAndCombiningShapes.tsx` LOOK, WatchCompose). "They fit!" / "Turn it to fit" kept (a different idea, per E1-08) |
| C1-04 | Fixed | ChangePlayer: a rectangle tilts 45° (looks like a "new" shape), grows and shrinks still tilted: "A rectangle." "Turn it." "Still a rectangle." … Not a Q1 choice; Q3's count (3 squares) unchanged. Look-here start steps unchanged (step 3 "Make it big.") |
| C1-05 | Fixed | PositionPlayer: behind spot 0.9 × half up-left (about a third of the ball peeks out); one ball element slides everywhere, a copy of the box is drawn over it for "behind" (no jump) |
| C1-06 + E1-12 + E1-13 | Fixed | "ball" blue, "box" orange, the position word bold blue; "The ball is in front of the box. The ball hides part of the box."; last line "Where is the ball now? You say it."; say line "The ball moves. Where is it now?" |
| C1-07 + E1-10 | Fixed | CircleWalkPlayer: a violet dot glides round twice with no stops (one linear CSS transition per lap); "The circle is round all the way." (also the say line and the Now-you-try line in `SidesAndCorners.tsx`) |
| C1-08 | Fixed | A lit side is orange and a lit corner violet everywhere in MK4: `ShapeCountable` lights sides `palette.b` and numbers sides orange / corners violet whatever its `tone` (`diagrams/Shape2D.tsx`); Unit 3 Practice shapes no longer drawn violet (`pick(["a","b"])`). This also changes Unit 1's tap-the-square and Unit 4 Q2's show-it (now orange sides, matching the Watch outside count) |
| E1-09 | Fixed | WalkPlayer first count step speaks only "1." (`StepSay speak`) for sides and corners |
| E1-11 | Fixed | Say line "A dot walks around. Count each side once. Then count each corner." |
| C1-13 (colors) | Fixed | Decision 3, outside Tests: **Unit 3** "sides" orange, "corners" violet (with their numbers in the Watch) in Watch, CFU (prompts, nudges, why, show-it, praise), Explore lines and Practice (prompts, hints, explains, wrap-ups) via `sc()`. **Unit 1** "ball(s)" blue, "box" orange, sides / corners as Unit 3, in Watch, CFU Q4/Q5 (+ twins), Explore and Practice position + corner steps via `bb()`. **Unit 4** pieces / sticks in the picture's tone (blue in CFU, the problem's tone in Practice), sides orange, corners violet, via `partTones()`. **Unit 2** one blue, words plain (Watch `Toned` removed). Shape names plain everywhere (the made shape in the U4 Watch too). LAB_STATUS: colors not owed |
| E1-14 | Fixed | `_planning/Grade-K/ShapesLab/vocabulary.md` "Explore moving pictures" rows rewritten; new words row (*slide, turn, lift, press, paper, dot, join, outside*) |

## Docs
- `LAB_STATUS.md` MK4 row: "round 1 fixed"; colors done per decision (not owed).
- Glossary "Color-matched words": MK4 levels added.

## Noticed, not fixed
- Unit 4 Watch right ends "4 small squares make a big **square**" — Q2's answer word, but Q2's Look here opens the left (triangles) example only. Unchanged from the build.
- Unit 3 Explore compare and Practice `SideRows` still color each shape's sides by shape (A blue, B orange), not orange for all sides. A different picture idea (two rows); left for review.
- Unit 4 option labels ("Square", "Triangle", "Circle") and Unit 1 position buttons stay plain (buttons, not part words).
