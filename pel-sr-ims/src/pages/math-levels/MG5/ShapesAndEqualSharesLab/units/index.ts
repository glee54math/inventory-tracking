import { classifyingShapes } from "./ClassifyingShapesByAttributes";
import { partitioningRectangles } from "./PartitioningRectangles";
import { equalShares } from "./EqualSharesOfCirclesAndRectangles";
import type { Unit } from "../../../shared/units/types";

/** Order matters: name shapes by counting sides and angles (2.G.1), then cut
 *  a rectangle into rows and columns of same-size squares (2.G.2), then cut
 *  circles and rectangles into equal shares (2.G.3). "Same size" and "lay
 *  one part on the next one" carry from Unit 2 into Unit 3. */
export const units: Unit[] = [classifyingShapes, partitioningRectangles, equalShares];
export type { Unit };
