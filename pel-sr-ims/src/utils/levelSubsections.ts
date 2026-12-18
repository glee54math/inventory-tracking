// levelSubsections.ts
// Maps each math level to the skill(s) available for practice.
//
// No page-range breakdown yet — that would require documenting exactly which
// pages within a level's 110 teach which skill, which doesn't exist yet (see
// MATH_TSX_STYLE_GUIDE.txt section 10). Until that documentation exists,
// eligibility is level-only: if a student has any homework assigned within a
// level, every skill listed for that level is available to them. Once real
// page-range breakdowns are written down, this can be extended with a
// `ranges: string[]` field per skill (matching the "1-10"/"71-80" format
// parseAssignment() already uses) without needing to change callers that
// only care about the level.
//
// Word-problem entries are deliberately NOT guessed here. A level only gets
// a "wordProblem" entry once its operation/number-range/topic has been
// decided in WORD_PROBLEM_TOPICS.txt (in src/pages/math-levels/) and
// promoted into this file — see that file for the authoring workflow. Until
// then, a level with only a "visual" entry simply won't offer word-problem
// practice.

interface LevelSkillBase {
  skillId: string; // stable id stored on ProblemDoc.skillId, used as the problemBank lookup key
  // Student-facing name shown when a level has more than one skill of the same
  // type to choose between (see PracticeSessionPage.tsx's skill picker — only
  // rendered when a mode's pool has >1 entry). Falls back to a humanized
  // skillId when omitted, so single-skill levels never need to set this.
  label?: string;
}

export interface VisualLevelSkill extends LevelSkillBase {
  type: "visual";
  // Identifies which component to dynamically import and mount. Every level's files live
  // under its own folder (src/pages/math-levels/{level}/), so componentFile is just the
  // bare filename within that folder (no extension) — ProblemRenderer builds the full
  // path as math-levels/{level}/{componentFile}.tsx. componentExport is the named export
  // (NOT the default Demo export — see MATH_TSX_STYLE_GUIDE.txt section 1). Stored
  // separately from skillId because, as-built, file name and export name don't follow one
  // derivable pattern (e.g. MG6_VerticalAddition.tsx exports `VerticalMath`).
  componentFile: string;
  componentExport: string;
  // Produces a fresh set of valid props for the component (e.g. { num1, num2 }). Called
  // client-side on mount and whenever the student asks for a new problem — no Firestore
  // read, no AI call. Visual problems are cheap to generate; only word problems are worth
  // caching (see problemBankService.ts).
  generateParams: () => Record<string, unknown>;
}

export interface WordProblemLevelSkill extends LevelSkillBase {
  type: "wordProblem";
  operation: "add" | "sub" | "mult" | "div";
  numberRange: { min: number; max: number };
  // Short scenario ideas (e.g. "sports team scores", "recipe scaling") promoted from
  // WORD_PROBLEM_TOPICS.txt. Not used by the client-side fallback generator — only read
  // by the Phase 4 seed script as prompt context for Claude-generated variety.
  topics?: string[];
}

export interface StandaloneLevelSkill extends LevelSkillBase {
  type: "standalone";
  // Same componentFile/componentExport meaning as VisualLevelSkill, but ProblemRenderer
  // mounts this component directly with NO injected props and NO wrapper buttons — it's
  // fully self-sufficient (owns its own Check/New-Problem/level-picker UI), unlike every
  // "visual" skill which expects generateParams()'s output as props plus an external
  // showFeedback toggle. Use this type when a component doesn't fit that contract (e.g.
  // it was authored as a complete standalone practice page, not a parameterized exercise).
  componentFile: string;
  componentExport: string;
}

export type LevelSkill = VisualLevelSkill | WordProblemLevelSkill | StandaloneLevelSkill;

export const LEVEL_SKILLS: Record<string, LevelSkill[]> = {
  MG6: [
    {
      type: "visual",
      skillId: "TwoDigitVisualAddition",
      componentFile: "MG6_TwoDigitVisualAddition",
      componentExport: "TwoDigitVisualAddition",
      generateParams: () => ({
        num1: Math.floor(Math.random() * 90) + 10, // 2-digit (10-99)
        num2: Math.floor(Math.random() * 90) + 10, // 2-digit (10-99)
      }),
    },
    {
      type: "visual",
      skillId: "VerticalAdditionSubtraction",
      componentFile: "MG6_VerticalAddition",
      componentExport: "VerticalMath",
      generateParams: () => {
        const a = Math.floor(Math.random() * 90) + 10; // 2-digit (10-99)
        const b = Math.floor(Math.random() * 90) + 10; // 2-digit (10-99)
        if (Math.random() < 0.5) {
          return { nums: [a, b, a + b], operation: "add", numOfDigitsMissing: 2 };
        }
        const [big, small] = a >= b ? [a, b] : [b, a];
        return { nums: [big, small, big - small], operation: "sub", numOfDigitsMissing: 2 };
      },
    },
    {
      type: "standalone",
      skillId: "BarModel",
      componentFile: "MG6_BarModel",
      componentExport: "BarModelPractice",
    },
    // NumberLine (MG6.tsx) intentionally not wired in — it has no showFeedback/
    // correctAnswer props at all (it's an open-ended drag-and-explore tool, not a
    // checkable exercise), so it doesn't fit ProblemRenderer's "check answer" pattern.
    // Revisit once it either gains a gradable mode or ProblemRenderer supports a
    // non-gradable exploration mode.
    {
      type: "standalone",
      skillId: "PlaceValueAndFluencyTo1000Lab",
      // Title from Mr. Lee 2026-12-05 (rule page Q7); file names and ids keep the old name.
      label: "Round, Add, and Subtract within 1,000",
      componentFile: "MG6_PlaceValueAndFluencyTo1000Lab",
      componentExport: "PlaceValueAndFluencyTo1000Lab",
    },
    {
      type: "standalone",
      skillId: "FractionsFoundationsLab",
      label: "Fractions Foundations",
      componentFile: "MG6_FractionsFoundationsLab",
      componentExport: "FractionsFoundationsLab",
    },
    {
      type: "standalone",
      skillId: "AreaAndPerimeterLab",
      label: "Area & Perimeter",
      componentFile: "MG6_AreaAndPerimeterLab",
      componentExport: "AreaAndPerimeterLab",
    },
  ],
  MG7: [
    {
      type: "standalone",
      skillId: "MultiplicationFoundationsLab",
      label: "Multiplication Foundations",
      componentFile: "MG7_MultiplicationFoundationsLab",
      componentExport: "MultiplicationFoundationsLab",
    },
    {
      type: "standalone",
      skillId: "DivisionAndWordProblemsLab",
      label: "Division & Word Problems",
      componentFile: "MG7_DivisionAndWordProblemsLab",
      componentExport: "DivisionAndWordProblemsLab",
    },
    // The old "Nx1 Digit Multiplication" practice tool (MG7_Nx1DigitMultiplication.tsx, a "visual"
    // skill) was taken off this list on 2026-12-11: "Multiplying Bigger Numbers" (last below)
    // replaces it. Its files are kept until Mr. Lee decides.
    // No wordProblem entry yet — MG7 isn't in WORD_PROBLEM_TOPICS.txt as "ready" yet.
    {
      type: "standalone",
      skillId: "QuadrilateralsAndPartitioningLab",
      label: "Quadrilaterals & Equal Parts",
      componentFile: "MG7_QuadrilateralsAndPartitioningLab",
      componentExport: "QuadrilateralsAndPartitioningLab",
    },
    {
      type: "standalone",
      skillId: "TimeMeasurementAndDataLab",
      label: "Time, Measurement & Data",
      componentFile: "MG7_TimeMeasurementAndDataLab",
      componentExport: "TimeMeasurementAndDataLab",
    },
    {
      type: "standalone",
      skillId: "MultiplyByOneDigitLab",
      label: "Multiplying Bigger Numbers",
      componentFile: "MG7_MultiplyByOneDigitLab",
      componentExport: "MultiplyByOneDigitLab",
    },
  ],
  MG10: [
    {
      type: "standalone",
      skillId: "AddingAndSubtractingFractionsLab",
      label: "Adding & Subtracting Fractions",
      componentFile: "MG10_AddingAndSubtractingFractionsLab",
      componentExport: "AddingAndSubtractingFractionsLab",
    },
    {
      type: "standalone",
      skillId: "NumericalExpressionsAndPatternsLab",
      label: "Expressions & Patterns",
      componentFile: "MG10_NumericalExpressionsAndPatternsLab",
      componentExport: "NumericalExpressionsAndPatternsLab",
    },
    {
      type: "standalone",
      skillId: "WholeNumberAndDecimalOperationsLab",
      label: "Decimal Place Value & Rounding",
      componentFile: "MG10_WholeNumberAndDecimalOperationsLab",
      componentExport: "WholeNumberAndDecimalOperationsLab",
    },
  ],
  MG11: [
    {
      type: "standalone",
      skillId: "PowersOfTen",
      label: "Powers of Ten",
      componentFile: "MG11_PowersOfTen",
      componentExport: "PowersOf10Practice",
    },
    {
      type: "standalone",
      skillId: "MultDivFractionLab",
      label: "Fractions, Decimals & Factors",
      componentFile: "MG11_MultDivFractionLab",
      componentExport: "MultDivFractionLab",
    },
    {
      type: "standalone",
      skillId: "GeometryLab",
      label: "Geometry Lab",
      componentFile: "MG11_GeometryLab",
      componentExport: "GeometryLab",
    },
  ],
  MM1: [
    {
      type: "standalone",
      skillId: "RatioLab",
      componentFile: "MM1_RatioLab",
      componentExport: "RatioLab",
    },
    {
      type: "standalone",
      skillId: "NegativeNumbersLab",
      label: "Negative Numbers",
      componentFile: "MM1_NegativeNumbersLab",
      componentExport: "NegativeNumbersLab",
    },
    {
      type: "standalone",
      skillId: "ExponentsAndExpressionsLab",
      label: "Exponents & Expressions",
      componentFile: "MM1_ExponentsAndExpressionsLab",
      componentExport: "ExponentsAndExpressionsLab",
    },
  ],
  MG8: [
    {
      type: "standalone",
      skillId: "OneDigitDivisionLab",
      label: "Dividing Bigger Numbers",
      componentFile: "MG8_OneDigitDivisionLab",
      componentExport: "OneDigitDivisionLab",
    },
    {
      type: "standalone",
      skillId: "MultiplicativeComparisonAndWordProblemsLab",
      label: "Multiplicative Comparison & Word Problems",
      componentFile: "MG8_MultiplicativeComparisonAndWordProblemsLab",
      componentExport: "MultiplicativeComparisonAndWordProblemsLab",
    },
    {
      type: "standalone",
      skillId: "FactorsMultiplesAndPatternsLab",
      label: "Factors, Multiples & Patterns",
      componentFile: "MG8_FactorsMultiplesAndPatternsLab",
      componentExport: "FactorsMultiplesAndPatternsLab",
    },
    // Lines before Angles (MG8 Angles & Protractor decision 1A, lead call 2026-12-17): the Lines lab
    // names rays, angles and right / acute / obtuse; this lab adds degrees.
    {
      type: "standalone",
      skillId: "LinesAnglesAndShapeClassificationLab",
      label: "Lines, Angles & Shape Classification",
      componentFile: "MG8_LinesAnglesAndShapeClassificationLab",
      componentExport: "LinesAnglesAndShapeClassificationLab",
    },
    {
      type: "standalone",
      skillId: "AnglesAndProtractorLab",
      label: "Angles & Protractor",
      componentFile: "MG8_AnglesAndProtractorLab",
      componentExport: "AnglesAndProtractorLab",
    },
  ],
  // Order = intended order (the lab map's in-row stagger reads it): Mr. Lee 2026-12-13,
  // Multi-Digit Multiplication before Two-Digit Division.
  MG9: [
    {
      type: "standalone",
      skillId: "MultiDigitMultiplicationLab",
      label: "Multi-Digit Multiplication",
      componentFile: "MG9_MultiDigitMultiplicationLab",
      componentExport: "MultiDigitMultiplicationLab",
    },
    {
      type: "standalone",
      skillId: "TwoDigitDivisionLab",
      label: "Two-Digit Division",
      componentFile: "MG9_TwoDigitDivisionLab",
      componentExport: "TwoDigitDivisionLab",
    },
    {
      type: "standalone",
      skillId: "IntroToFractionsLab",
      label: "Introduction To Fractions",
      componentFile: "MG9_IntroToFractionsLab",
      componentExport: "IntroToFractionsLab",
    },
    {
      type: "standalone",
      skillId: "FractionOperationsLab",
      label: "Fraction Operations",
      componentFile: "MG9_FractionOperationsLab",
      componentExport: "FractionOperationsLab",
    },
    {
      type: "standalone",
      skillId: "DecimalsLab",
      label: "Decimals",
      componentFile: "MG9_DecimalsLab",
      componentExport: "DecimalsLab",
    },
    {
      type: "standalone",
      skillId: "MeasurementConversionAndWordProblemsLab",
      label: "Measurement Conversion & Word Problems",
      componentFile: "MG9_MeasurementConversionAndWordProblemsLab",
      componentExport: "MeasurementConversionAndWordProblemsLab",
    },
  ],
  MK1: [
    {
      type: "standalone",
      skillId: "CountingAndCardinalityLab",
      label: "Counting & Cardinality",
      componentFile: "MK1_CountingAndCardinalityLab",
      componentExport: "CountingAndCardinalityLab",
    },
  ],
  MK2: [
    {
      type: "standalone",
      skillId: "AdditionSubtractionAndTeenNumbersLab",
      label: "Addition, Subtraction & Teen Numbers",
      componentFile: "MK2_AdditionSubtractionAndTeenNumbersLab",
      componentExport: "AdditionSubtractionAndTeenNumbersLab",
    },
  ],
  MG1: [
    {
      type: "standalone",
      skillId: "PlaceValueTo120Lab",
      label: "Place Value to 120",
      // Was MG2_PlaceValueTo120Lab until 2026-11-28 (see utils/labRenames.ts).
      componentFile: "MG1_PlaceValueTo120Lab",
      componentExport: "PlaceValueTo120Lab",
    },
  ],
  MK3: [
    {
      type: "standalone",
      skillId: "MeasurementAndClassifyingLab",
      label: "Measurement & Classifying",
      componentFile: "MK3_MeasurementAndClassifyingLab",
      componentExport: "MeasurementAndClassifyingLab",
    },
  ],
  MG3: [
    {
      type: "standalone",
      skillId: "MeasurementTimeAndDataLab",
      label: "Measurement, Time & Data",
      componentFile: "MG3_MeasurementTimeAndDataLab",
      componentExport: "MeasurementTimeAndDataLab",
    },
  ],
  MK4: [
    {
      type: "standalone",
      skillId: "ShapesLab",
      label: "Shapes Lab",
      componentFile: "MK4_ShapesLab",
      componentExport: "ShapesLab",
    },
  ],
  MG2: [
    {
      type: "standalone",
      skillId: "additionSubtractionWithin20",
      // Shown name since 2026-11-29 (MG2 Unit 7 review, user decision); ids below unchanged.
      label: "Add, Take Away, and Make 10",
      // Was MG1_AdditionAndSubtractionWithin20Lab until 2026-11-28 (see utils/labRenames.ts).
      componentFile: "MG2_AdditionAndSubtractionWithin20Lab",
      componentExport: "AdditionAndSubtractionWithin20Lab",
    },
  ],
  MG4: [
    {
      type: "standalone",
      skillId: "ShapesAndFractionsIntroLab",
      label: "Shapes & Fractions",
      componentFile: "MG4_ShapesAndFractionsIntroLab",
      componentExport: "ShapesAndFractionsIntroLab",
    },
  ],
  MG5: [
    {
      type: "standalone",
      skillId: "EvenOddAndArraysLab",
      label: "Even/Odd & Arrays",
      componentFile: "MG5_EvenOddAndArraysLab",
      componentExport: "EvenOddAndArraysLab",
    },
    {
      type: "standalone",
      skillId: "ShapesAndEqualSharesLab",
      label: "Shapes & Equal Shares",
      componentFile: "MG5_ShapesAndEqualSharesLab",
      componentExport: "ShapesAndEqualSharesLab",
    },
    {
      type: "standalone",
      skillId: "PlaceValueTo1000Lab",
      label: "Place Value to 1000",
      componentFile: "MG5_PlaceValueTo1000Lab",
      componentExport: "PlaceValueTo1000Lab",
    },
    {
      type: "standalone",
      skillId: "ExtendingAdditionAndSubtractionLab",
      label: "Extending Addition & Subtraction",
      componentFile: "MG5_ExtendingAdditionAndSubtractionLab",
      componentExport: "ExtendingAdditionAndSubtractionLab",
    },
    {
      type: "standalone",
      skillId: "MeasurementMoneyAndDataLab",
      label: "Measurement, Money & Data",
      componentFile: "MG5_MeasurementMoneyAndDataLab",
      componentExport: "MeasurementMoneyAndDataLab",
    },
  ],
};

export function getSkillsForLevel(level: string): LevelSkill[] {
  return LEVEL_SKILLS[level] ?? [];
}

/**
 * Lab order: the "needs" list for every standalone lab (keyed by componentFile).
 * A lab's needs are the labs a student should finish first. A lab is finished
 * when its Module Test is passed, or when Mr. Lee marks it finished with his PIN
 * (see utils/labOrder.ts). Needs only NUDGE: a student can always open any lab.
 * Labs not listed here need nothing first. Needs can point to a lab in an
 * earlier level. Within a level, LEVEL_SKILLS' order is the suggested order.
 *
 * The same order decides which labs count as "earlier" for the vocabulary
 * lists (_planning/Grade-x/{Lab}/vocabulary.md): a lab's needs, and theirs.
 *
 * Every id must be a standalone lab's componentFile (practice tools like
 * MG6_TwoDigitVisualAddition are "visual" skills, not labs).
 *
 * DRAFT 2026-11-18 (Claude, from the standards each lab covers) — Mr. Lee to
 * review on the All Levels page's "Lab order & vocabulary" board.
 */
export const LAB_NEEDS: Record<string, string[]> = {
  // Kindergarten
  MK2_AdditionSubtractionAndTeenNumbersLab: ["MK1_CountingAndCardinalityLab"],
  MK3_MeasurementAndClassifyingLab: ["MK1_CountingAndCardinalityLab"],
  MK4_ShapesLab: ["MK1_CountingAndCardinalityLab"],
  // 1st grade
  // MG1 and MG2 swapped on 2026-11-28 (Mr. Lee): Place Value to 120 comes
  // first (its 4 units need only MK1/MK2), then Addition and Subtraction
  // Within 20, whose new Unit 7 (38 + 5, making a new ten) needs tens and ones.
  MG1_PlaceValueTo120Lab: ["MK2_AdditionSubtractionAndTeenNumbersLab"],
  MG2_AdditionAndSubtractionWithin20Lab: ["MG1_PlaceValueTo120Lab"],
  MG3_MeasurementTimeAndDataLab: ["MK3_MeasurementAndClassifyingLab", "MG2_AdditionAndSubtractionWithin20Lab"],
  MG4_ShapesAndFractionsIntroLab: ["MK4_ShapesLab"],
  // 2nd grade
  // Place Value to 1000 also needs Addition and Subtraction Within 20: it used
  // to get it through Place Value to 120, and its skip counting adds 5s and 10s.
  MG5_PlaceValueTo1000Lab: ["MG1_PlaceValueTo120Lab", "MG2_AdditionAndSubtractionWithin20Lab"],
  MG5_ExtendingAdditionAndSubtractionLab: ["MG5_PlaceValueTo1000Lab", "MG2_AdditionAndSubtractionWithin20Lab"],
  MG5_EvenOddAndArraysLab: ["MG2_AdditionAndSubtractionWithin20Lab"],
  MG5_MeasurementMoneyAndDataLab: ["MG3_MeasurementTimeAndDataLab", "MG5_ExtendingAdditionAndSubtractionLab"],
  MG5_ShapesAndEqualSharesLab: ["MG4_ShapesAndFractionsIntroLab"],
  // 3rd grade
  MG6_PlaceValueAndFluencyTo1000Lab: ["MG5_PlaceValueTo1000Lab", "MG5_ExtendingAdditionAndSubtractionLab"],
  MG6_AreaAndPerimeterLab: ["MG5_EvenOddAndArraysLab", "MG5_MeasurementMoneyAndDataLab"],
  MG6_FractionsFoundationsLab: ["MG5_ShapesAndEqualSharesLab"],
  MG6_BarModel: ["MG5_ExtendingAdditionAndSubtractionLab"],
  // Its last unit, Multiplying by Tens (6 × 70 = 42 tens = 420), moved in from
  // MG6 Place Value on 2026-12-05 (Q3) and uses tens and hundreds from it.
  MG7_MultiplicationFoundationsLab: ["MG5_EvenOddAndArraysLab", "MG6_PlaceValueAndFluencyTo1000Lab", "MG5_MeasurementMoneyAndDataLab"],
  MG7_DivisionAndWordProblemsLab: ["MG7_MultiplicationFoundationsLab"],
  MG7_QuadrilateralsAndPartitioningLab: ["MG5_ShapesAndEqualSharesLab", "MG6_FractionsFoundationsLab", "MG6_AreaAndPerimeterLab"],
  MG7_TimeMeasurementAndDataLab: ["MG5_MeasurementMoneyAndDataLab", "MG7_MultiplicationFoundationsLab", "MG6_FractionsFoundationsLab"],
  MG7_MultiplyByOneDigitLab: ["MG7_MultiplicationFoundationsLab", "MG6_PlaceValueAndFluencyTo1000Lab", "MG6_AreaAndPerimeterLab"],
  // 4th grade
  MG8_FactorsMultiplesAndPatternsLab: ["MG7_MultiplicationFoundationsLab", "MG7_DivisionAndWordProblemsLab", "MG8_OneDigitDivisionLab"],
  MG8_MultiplicativeComparisonAndWordProblemsLab: ["MG7_DivisionAndWordProblemsLab", "MG8_OneDigitDivisionLab"],
  MG8_OneDigitDivisionLab: ["MG7_DivisionAndWordProblemsLab", "MG6_PlaceValueAndFluencyTo1000Lab", "MG7_MultiplyByOneDigitLab"],
  MG8_LinesAnglesAndShapeClassificationLab: ["MG7_QuadrilateralsAndPartitioningLab"],
  MG8_AnglesAndProtractorLab: ["MG8_LinesAnglesAndShapeClassificationLab"],
  MG9_IntroToFractionsLab: ["MG6_FractionsFoundationsLab", "MG8_FactorsMultiplesAndPatternsLab"],
  MG9_FractionOperationsLab: ["MG9_IntroToFractionsLab"],
  MG9_DecimalsLab: ["MG9_IntroToFractionsLab"],
  MG9_MultiDigitMultiplicationLab: ["MG7_MultiplicationFoundationsLab", "MG6_PlaceValueAndFluencyTo1000Lab", "MG7_MultiplyByOneDigitLab"],
  MG9_TwoDigitDivisionLab: ["MG8_OneDigitDivisionLab"],
  MG9_MeasurementConversionAndWordProblemsLab: ["MG7_TimeMeasurementAndDataLab", "MG8_MultiplicativeComparisonAndWordProblemsLab"],
  // 5th grade
  MG10_AddingAndSubtractingFractionsLab: ["MG9_FractionOperationsLab"],
  MG10_NumericalExpressionsAndPatternsLab: ["MG8_FactorsMultiplesAndPatternsLab", "MG9_MultiDigitMultiplicationLab"],
  MG10_WholeNumberAndDecimalOperationsLab: ["MG9_DecimalsLab", "MG9_MultiDigitMultiplicationLab", "MG9_TwoDigitDivisionLab"],
  MG11_MultDivFractionLab: ["MG10_AddingAndSubtractingFractionsLab"],
  MG11_PowersOfTen: ["MG10_WholeNumberAndDecimalOperationsLab"],
  MG11_GeometryLab: ["MG8_LinesAnglesAndShapeClassificationLab"],
  // 6th grade
  MM1_RatioLab: ["MG11_MultDivFractionLab"],
  MM1_NegativeNumbersLab: ["MG11_GeometryLab"],
  MM1_ExponentsAndExpressionsLab: ["MG10_NumericalExpressionsAndPatternsLab", "MG11_PowersOfTen"],
};
