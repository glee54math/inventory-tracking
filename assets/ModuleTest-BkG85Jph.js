const r=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { drawIt, figureName, nearRight, shapeVertex, vertexName } from "./PointsLinesRaysAnglesTest";\r
import { drawQ as drawLinesQ, parSideQ, parallelQ, relationQ, rightQ as crossRightQ } from "./ParallelPerpendicularTest";\r
import { bothQ, byAnglesQ, countQ as triCountQ, equilateralQ, isoTooQ } from "./ClassifyingTrianglesTest";\r
import { everyQ, isTrapQ, nameQ, pairsQ } from "./ClassifyingQuadrilateralsTest";\r
import { countQ as symCountQ, drawQ as drawSymQ, foldQ, letterFoldQ } from "./LinesOfSymmetryTest";\r
import { distinctTest } from "./testKit";\r
\r
// ---------- Module Test: Lines, Angles & Shape Classification ----------\r
// Rebuilt 2026-12-17: 25 questions, 5 from each unit's own Test bank (each a\r
// fresh draw), no repeats in a sitting. 9 Yes / No questions, each with its\r
// follow-up, in slots drawn again each sitting (4 or 5 Yes). Three drawing\r
// questions (graded on Done). Stars and passing follow\r
// shared/engine/moduleStars.ts.\r
\r
export const MODULE_TEST_TOTAL = 25;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinctTest(\r
    [\r
      // Unit 1: Points, Lines, Rays & Angles\r
      (s) => figureName(s, "easy"),\r
      (s) => nearRight(s, 0),\r
      () => shapeVertex(),\r
      () => vertexName(),\r
      () => drawIt(),\r
      // Unit 2: Parallel & Perpendicular Lines\r
      (s) => parallelQ(s, 1, 1),\r
      (s) => crossRightQ(s, 2),\r
      () => parSideQ(),\r
      (s) => relationQ(s, "medium"),\r
      () => drawLinesQ(),\r
      // Unit 3: Classifying Triangles\r
      () => triCountQ(),\r
      () => bothQ(),\r
      (s) => equilateralQ(s, 3),\r
      (s) => byAnglesQ(s, false),\r
      (s) => isoTooQ(s, 4),\r
      // Unit 4: Classifying Quadrilaterals\r
      (s) => everyQ(s, 5),\r
      (s) => nameQ(s, ["rectangle", "rhombus", "square"], "hard"),\r
      (s) => isTrapQ(s, 6),\r
      (s) => pairsQ(s),\r
      (s) => nameQ(s, ["trapezoid", "parallelogram"], "medium"),\r
      // Unit 5: Lines of Symmetry\r
      (s) => foldQ(s, 7),\r
      (s) => symCountQ(s, "medium"),\r
      (s) => letterFoldQ(s, 8),\r
      () => drawSymQ(),\r
      (s) => symCountQ(s, "medium"),\r
    ],\r
    9\r
  ),\r
  // Passes at 5 stars.\r
  passScore: 23,\r
};\r
`;export{r as default};
