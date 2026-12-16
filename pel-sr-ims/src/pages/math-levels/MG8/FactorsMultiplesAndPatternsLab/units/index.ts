import { multiplesUnit } from "./Multiples";
import { factorPairsUnit } from "./FactorPairs";
import { primeCompositeUnit } from "./PrimeComposite";
import { numberShapePatternsUnit } from "./NumberShapePatterns";
import type { Unit } from "../../../shared/units/types";

// Mr. Lee 2026-12-13 (1/16A): Multiples, Factor Pairs, Prime or Composite, Number and Shape Patterns.
// The first build's units stay on disk, unlisted, as *Old.tsx.
export const units: Unit[] = [multiplesUnit, factorPairsUnit, primeCompositeUnit, numberShapePatternsUnit];
export type { Unit };
