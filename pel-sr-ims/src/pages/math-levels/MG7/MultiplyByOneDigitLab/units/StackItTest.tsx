import type { TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { distinctQ } from "../mbKit";
import { stackQ } from "../mbTest";
import { drawStack } from "../mbLogic";

// ---------- end-of-unit test: Stack It ----------
// 10 questions. Answer row only, no carry boxes (Tests). One question is
// 4-digit × 1 (7A). No colors.

export const stackTwoEasyQ = (): TestQuestion[] => stackQ(...drawStack("bTwoDigit"), "easy");
export const stackTwoQ = (): TestQuestion[] => stackQ(...drawStack("bTwoDigit"), "medium");
export const stackThreeQ = (): TestQuestion[] => stackQ(...drawStack("bThreeDigit"), "medium");
export const stackThreeHardQ = (): TestQuestion[] => stackQ(...drawStack("bThreeDigit"), "hard");
export const stackZeroQ = (): TestQuestion[] => stackQ(...drawStack("aZeroMiddle"), "hard");
export const stackFourQ = (): TestQuestion[] => stackQ(...drawStack("bFourDigit"), "hard");
// Round 1, C1-18: Unit 3 Practice has no "Is it right?" type, so its Test has no claim question (was zeroClaimQ).
export const stackZeroMediumQ = (): TestQuestion[] => stackQ(...drawStack("aZeroMiddle"), "medium");

export const stackItTest: NonNullable<Unit["test"]> = {
  questions: distinctQ([stackTwoEasyQ, stackTwoQ, stackThreeQ, stackZeroQ, stackZeroMediumQ, stackThreeQ, stackFourQ, stackThreeHardQ, stackTwoQ, stackThreeHardQ]),
  passScore: 9,
};
