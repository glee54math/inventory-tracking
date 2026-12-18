import { moduleStars } from "../../../shared/engine/moduleStars";
import type { Unit } from "../../../shared/units/types";
import { drawIt, figureName, nearRight, shapeVertex, vertexName } from "./PointsLinesRaysAnglesTest";
import { drawQ as drawLinesQ, parSideQ, parallelQ, relationQ, rightQ as crossRightQ } from "./ParallelPerpendicularTest";
import { bothQ, byAnglesQ, countQ as triCountQ, equilateralQ, isoTooQ } from "./ClassifyingTrianglesTest";
import { everyQ, isTrapQ, nameQ, pairsQ } from "./ClassifyingQuadrilateralsTest";
import { countQ as symCountQ, drawQ as drawSymQ, foldQ, letterFoldQ } from "./LinesOfSymmetryTest";
import { distinctTest } from "./testKit";

// ---------- Module Test: Lines, Angles & Shape Classification ----------
// Rebuilt 2026-12-17: 25 questions, 5 from each unit's own Test bank (each a
// fresh draw), no repeats in a sitting. 9 Yes / No questions, each with its
// follow-up, in slots drawn again each sitting (4 or 5 Yes). Three drawing
// questions (graded on Done). Stars and passing follow
// shared/engine/moduleStars.ts.

export const MODULE_TEST_TOTAL = 25;

/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);

export const moduleTest: NonNullable<Unit["test"]> = {
  questions: distinctTest(
    [
      // Unit 1: Points, Lines, Rays & Angles
      (s) => figureName(s, "easy"),
      (s) => nearRight(s, 0),
      () => shapeVertex(),
      () => vertexName(),
      () => drawIt(),
      // Unit 2: Parallel & Perpendicular Lines
      (s) => parallelQ(s, 1, 1),
      (s) => crossRightQ(s, 2),
      () => parSideQ(),
      (s) => relationQ(s, "medium"),
      () => drawLinesQ(),
      // Unit 3: Classifying Triangles
      () => triCountQ(),
      () => bothQ(),
      (s) => equilateralQ(s, 3),
      (s) => byAnglesQ(s, false),
      (s) => isoTooQ(s, 4),
      // Unit 4: Classifying Quadrilaterals
      (s) => everyQ(s, 5),
      (s) => nameQ(s, ["rectangle", "rhombus", "square"], "hard"),
      (s) => isTrapQ(s, 6),
      (s) => pairsQ(s),
      (s) => nameQ(s, ["trapezoid", "parallelogram"], "medium"),
      // Unit 5: Lines of Symmetry
      (s) => foldQ(s, 7),
      (s) => symCountQ(s, "medium"),
      (s) => letterFoldQ(s, 8),
      () => drawSymQ(),
      (s) => symCountQ(s, "medium"),
    ],
    9
  ),
  // Passes at 5 stars.
  passScore: 23,
};
