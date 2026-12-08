import { whatMultiplicationMeans } from "./WhatMultiplicationMeans";
import { propertiesOfMultiplication } from "./PropertiesOfMultiplication";
import { multiplicationWordProblems } from "./MultiplicationWordProblems";
import { oneDigitFactsFluency } from "./OneDigitFactsFluency";
import { patternsInTheTable } from "./PatternsInTheTable";
import { multiplyMultiplesOfTen } from "./MultiplyingByMultiplesOfTen";
import type { Unit } from "../../../shared/units/types";

/** Unit order (Mr. Lee 2026-12-06, decision 3A): What × Means → Word Problems →
 *  Turn It and Break It Apart → Facts → Patterns → Multiplying by Tens. The ids
 *  are the saved-progress keys and never change. Unit 6, Multiplying by Tens
 *  (3.NBT.3), moved here from MG6 Place Value on 2026-12-05 (Q3): last. */
export const units: Unit[] = [whatMultiplicationMeans, multiplicationWordProblems, propertiesOfMultiplication, oneDigitFactsFluency, patternsInTheTable, multiplyMultiplesOfTen];
export type { Unit };
