// Word helpers for Unit 7 (Adding Ones to a Number) and its Test, copied from
// MG1/PlaceValueTo120Lab/units/words.ts (2026-11-28) when the unit moved here.
// This file imports nothing from any unit or test, so it can't create the
// unit <-> Test import cycle the builder warns about.

/** "1 ten" / "3 tens" (never "1 tens"). */
export const tensW = (n: number) => `${n} ten${n === 1 ? "" : "s"}`;
/** "1 one" / "4 ones" (never "1 ones"). */
export const onesW = (n: number) => `${n} one${n === 1 ? "" : "s"}`;

/** "10, 20, 30" — the numbers said counting `n` sticks by tens. */
export const countTens = (n: number) => Array.from({ length: n }, (_, i) => (i + 1) * 10).join(", ");
/** "1, 2, 3" — the numbers said counting `n` cubes. */
export const countOnes = (n: number) => Array.from({ length: n }, (_, i) => i + 1).join(", ");
