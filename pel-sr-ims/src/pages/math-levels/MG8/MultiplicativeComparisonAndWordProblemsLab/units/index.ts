import { timesAsMany } from "./TimesAsMany";
import { timesOrMore } from "./TimesOrMore";
import { multistepStories } from "./MultistepStories";
import { remaindersInStories } from "./RemaindersInStories";
import type { Unit } from "../../../shared/units/types";

/**
 * Unit order (rebuilt 2026-12-12, Mr. Lee 11A). New ids (new units, new saved-progress keys).
 * The old units (ComparisonEquations, MultVsAddComparison, MultistepWordProblems,
 * InterpretingRemainders) stay on disk, unlinked.
 */
export const units: Unit[] = [timesAsMany, timesOrMore, multistepStories, remaindersInStories];
export type { Unit };
