const r=`import { moduleStars } from "../../../shared/engine/moduleStars";\r
import type { Unit } from "../../../shared/units/types";\r
import { distinctQ } from "../mbKit";\r
import { forgotCarryQ, linesCarryQ } from "./BreakApartTwoDigitTest";\r
import { boxThreeQ, linesTwoCarriesQ } from "./BreakApartThreeDigitTest";\r
import { stackFourQ, stackThreeQ, stackZeroQ } from "./StackItTest";\r
import { headOverQ, headTwoQ, sideBySideQ } from "./InYourHeadTest";\r
import { aboutRightQ, rowsStoryQ } from "./StoriesAboutRightTest";\r
\r
// ---------- cumulative end-of-module test: Multiplying Bigger Numbers ----------\r
// 12 questions mixed from all 5 units, drawn from the units' own Test\r
// generators (no Key Idea, no hints, no colors, no carry boxes, no break-apart\r
// printed). The written-steps questions show the full step template (12A);\r
// one question is 4-digit × 1 stacked (7A).\r
\r
// Hand-maintained: keep in sync with the \`questions\` array below.\r
export const MODULE_TEST_TOTAL = 12;\r
\r
/** 0–5 stars. The rule for every lab is in shared/engine/moduleStars.ts. */\r
export const moduleTestStars = (score: number): number => moduleStars(score, MODULE_TEST_TOTAL);\r
\r
export const moduleTest: NonNullable<Unit["test"]> = {\r
  questions: distinctQ([\r
    // Break Apart Tens and Ones\r
    linesCarryQ,\r
    forgotCarryQ,\r
    // Break Apart Bigger Numbers (round 1, C1-18: its claim question moved to Unit 1's, which Practice teaches)\r
    linesTwoCarriesQ,\r
    boxThreeQ,\r
    // Stack It\r
    stackThreeQ,\r
    stackZeroQ,\r
    stackFourQ,\r
    // In Your Head\r
    headTwoQ,\r
    sideBySideQ,\r
    headOverQ,\r
    // Stories and Is It About Right?\r
    rowsStoryQ,\r
    aboutRightQ,\r
  ]),\r
  // Passes at 5 stars (11 of 12 is over 90%).\r
  passScore: 11,\r
};\r
`;export{r as default};
