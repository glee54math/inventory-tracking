import { breakApartTwoDigit } from "./BreakApartTwoDigit";
import { breakApartThreeDigit } from "./BreakApartThreeDigit";
import { stackIt } from "./StackIt";
import { inYourHead } from "./InYourHead";
import { storiesAboutRight } from "./StoriesAboutRight";
import type { Unit } from "../../../shared/units/types";

/** Unit order (Mr. Lee 2026-12-11, decision 2A). The ids are the saved-progress keys and never change. */
export const units: Unit[] = [breakApartTwoDigit, breakApartThreeDigit, stackIt, inYourHead, storiesAboutRight];
export type { Unit };
