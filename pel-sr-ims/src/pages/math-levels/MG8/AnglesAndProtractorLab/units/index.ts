import { anglesAreTurns } from "./AnglesAreTurns";
import { measureWithAProtractor } from "./MeasureWithAProtractor";
import { drawAnAngle } from "./DrawAnAngle";
import { addAndFindAngles } from "./AddAndFindAngles";
import type { Unit } from "../../../shared/units/types";

export const units: Unit[] = [anglesAreTurns, measureWithAProtractor, drawAnAngle, addAndFindAngles];
export type { Unit };
