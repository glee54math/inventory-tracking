import { whatDivisionMeans } from "./WhatDivisionMeans";
import { unknownFactor } from "./UnknownFactor";
import { factFluency } from "./FactFluency";
import { twoStepWordProblems } from "./TwoStepWordProblems";
import type { Unit } from "../../../shared/units/types";

// Mr. Lee 2026-12-09: the old Unit 4, Find the Missing Number (id determiningUnknown), is merged into unknownFactor.
export const units: Unit[] = [whatDivisionMeans, unknownFactor, factFluency, twoStepWordProblems];
export type { Unit };
