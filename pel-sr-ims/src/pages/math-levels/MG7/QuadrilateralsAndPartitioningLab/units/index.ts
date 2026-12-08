import { attributesOfQuadrilaterals } from "./AttributesOfQuadrilaterals";
import { drawingNonExamples } from "./DrawingNonExamples";
import { partitioningEqualAreas } from "./PartitioningEqualAreas";
import type { Unit } from "../../../shared/units/types";

/** Order matters: check sides and corners and name the kinds first, then draw
 *  one that is none of the kinds (which needs those checks), then cut shapes
 *  into equal areas (3.G.2; "check it, don't trust the look" again). Unit ids
 *  are unchanged (rebuilt 2026-12-06), so saved stars stay. */
export const units: Unit[] = [attributesOfQuadrilaterals, drawingNonExamples, partitioningEqualAreas];
export type { Unit };
