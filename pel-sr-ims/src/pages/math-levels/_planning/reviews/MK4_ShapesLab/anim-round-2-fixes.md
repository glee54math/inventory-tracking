# MK4 Explore moving pictures, round 2 fixes (2026-12-02, final round)

Merged list: `anim-round-2-merged.md`. Round 2 had no Majors, so the reviews stop here.
Checks: `npx tsc --noEmit -p tsconfig.app.json` exit 0; eslint on MK4 0 errors; `npx vite build`
passes. Nothing seen on screen or heard.

| ID(s) | Status | Where | What changed |
|---|---|---|---|
| E2-15 | Fixed | `diagrams/MovingPictures.tsx` (triangles say) | "Turn one. Slide it in." / "Turn the other one. Slide it in." (two different captions, so the second is spoken too) |
| E2-16 | Fixed (decided while Mr. Lee was away) | `MovingPictures.tsx` cube / can say | "The square is flat, like a drawing." / "The circle is flat, like a drawing." |
| E2-17 | Fixed | `MovingPictures.tsx` | "Count the outside sides: 1 … 4" with *sides* orange |
| C2-01 + E2-18 | Fixed | `diagrams/StickBuilder.tsx` JoinBoard, `diagrams/CubeFrameBuilder.tsx`, `units/BuildingAndCombiningShapes.tsx` (Practice tone) | A counted / lit stick is orange (a side); the corner ball stays violet. Practice sticks (build2D / build3D) always blue; compose pieces blue or orange, never violet |
| C2-02 | Fixed | `diagrams/Shape2D.tsx` SideRows, SideSticks, RowIcon | Every stick orange, every corner dot violet, the small row shape in ink (Explore compare and Practice "Two shapes" / "all the sides the same") |
| C2-03 | Fixed | `units/NamingShapesAndPositions.tsx` tap-the-square | Heading and the 4 lines colored with `bb()` (sides orange, corners violet) |
| E2-19 | Fixed | `MovingPictures.tsx` PositionPlayer | Position word bold, plain color |
| E2-20 | Fixed | `units/BuildingAndCombiningShapes.tsx` Explore line + unit goal | "Join shapes." |
| C2-04 | Fixed | `MovingPictures.tsx` PositionPlayer | Going behind: the ball slides out to the left of the box first, the covering box fades in, then the ball slides behind (no passing through). Reduced motion: end picture |
| C2-05 | Fixed | `diagrams/Shape2D.tsx` ShapeGlyph count-along | Corner numbers violet |
| vocabulary | Fixed | `_planning/Grade-K/ShapesLab/vocabulary.md` | Rows updated for the new wording |

Docs: LAB_STATUS MK4 row (Review "Explore animations (2 rounds, 2026-12-02)").
