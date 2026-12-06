import { whatMultiplicationMeans } from "./WhatMultiplicationMeans";
import { propertiesOfMultiplication } from "./PropertiesOfMultiplication";
import { multiplicationWordProblems } from "./MultiplicationWordProblems";
import { oneDigitFactsFluency } from "./OneDigitFactsFluency";
import { patternsInTheTable } from "./PatternsInTheTable";
import { multiplyMultiplesOfTen } from "./MultiplyingByMultiplesOfTen";
import type { Unit } from "../../../shared/units/types";

/** Unit 6, Multiplying by Tens (3.NBT.3), moved here from MG6 Place Value on
 *  2026-12-05 (Mr. Lee, Q3): last, after the times facts. Its id is unchanged. */
export const units: Unit[] = [whatMultiplicationMeans, propertiesOfMultiplication, multiplicationWordProblems, oneDigitFactsFluency, patternsInTheTable, multiplyMultiplesOfTen];
export type { Unit };
