/*
 * ==========================================================================
 * SCRATCH PAPER (README)  ·  Mr. Lee's decisions 2026-12-15
 * Review folder: _planning/reviews/ScratchPad_2026-12-15/ (mockup, answers,
 * build.md with the integration steps). Demo: /dev/scratch-paper (dev server).
 * ==========================================================================
 *
 * WHAT: a drawing pad for side work in Practice, Check for Understanding and
 * Tests. Finger (iPad Safari), Apple Pencil or mouse. Not graded.
 *
 * USE IT: wrap the picture column's contents.
 *
 *   <div className="problem-visual">
 *     <PictureWithScratch
 *       scratch={{
 *         problemKey,                 // changes on New/Next problem ONLY
 *         info: { level: "MG8", labId: MODULE_ID, unit: unit.id,
 *                 kind: bucket.id, part: "practice", problemText },
 *         enabled: scratchAllowed(kind),   // off for mental-math kinds
 *       }}
 *       lookHereKey={wrongTries}       // a miss shows the Picture tab again
 *     >
 *       {picture}
 *     </PictureWithScratch>
 *   </div>
 *
 *   and on every Check:  markCheckpoint({ step: i + 1, right })
 *
 * IN THE ENGINE (2026-12-15, pilot MG8 Factors Units 2–3): a lab shell turns it on by wrapping a
 * place in <ScratchScope.Provider> (scratchScope.ts). StepProblem (Practice), the Check cards
 * (KCheck TypeCheck / PickCheck, StepLines BoardCheck) and UnitTestView then add the tabs, unless
 * the kind is mental math (ProblemType.scratch / Problem.scratch / TestQuestion.scratch / the
 * Check's `scratch` prop = { mentalMath: true }). No scope = exactly as before.
 *
 * PLACES: a "✏️ Scratch paper" tab next to "🖼 Picture" in the column; hold
 * the tab ~400 ms and drag to tear it out as a floating card (move by its top
 * bar, resize from the corner); drop the card on the bottom zone to dock it as
 * a 40% bottom sheet (drag its bar to resize). "↩ Put back" returns it.
 * The card and sheet sit under the number pad (z 60) and the read-aloud bar,
 * and are marked data-numpad-avoid so the floating pad picks a clear spot. The
 * sheet adds room under the page so every question can scroll above it.
 *
 * TOOLS: pen, eraser, undo (also undoes Clear all), clear all, grid paper;
 * colors black (default), red, orange, yellow (gold outline), green, blue,
 * purple, pink.
 *
 * CLEARS: only when problemKey changes (saved first). Steps inside a problem
 * keep the drawing.
 *
 * SAVES (scratchSave.ts): one Firestore doc per used pad, under the student's
 * `students` doc id (never a name), on problem change, unit leave, page hide
 * and every markCheckpoint(). No student = no save. Firestore rules needed:
 * see the note at the top of scratchSave.ts (not deployed).
 *
 * FILES
 *   PictureWithScratch.tsx  tabs + tear-out card + bottom sheet (the wrapper)
 *   ScratchPad.tsx          tools + canvas (pointer input, DPR, palm rest)
 *   scratchInk.ts           stroke drawing (perfect-freehand)
 *   scratchSession.ts       one problem's strokes/undo/counts + markCheckpoint
 *   useScratchSession.ts    problemKey → new session; save on leave/hide
 *   scratchRecord.ts        pure record builder (+ scratchRecord.test.ts)
 *   scratchSave.ts          Firestore write + rules note
 *   scratchTypes.ts         types, colors, the per-kind flag
 *   scratch.css             layout (buttons are in shared/styles/lab-base.css)
 */
export { PictureWithScratch, type PictureWithScratchProps, type ScratchConfig } from "./PictureWithScratch";
export { ScratchPad } from "./ScratchPad";
export { markCheckpoint, ScratchSession } from "./scratchSession";
export { saveScratch, SCRATCH_COLLECTION, type ScratchStudent } from "./scratchSave";
export { buildScratchRecord, scratchUsed } from "./scratchRecord";
export { useScratchSession } from "./useScratchSession";
export { ScratchScope, useScratchScope, scopeAllows, scopeConfig, scratchText, useCheckScratch, CheckPadKey, type ScratchScopeValue, type CheckScratch } from "./scratchScope";
export {
  SCRATCH_COLORS,
  DEFAULT_TOOLS,
  type ScratchTools,
  type ScratchMode,
  scratchAllowed,
  type ScratchColor,
  type ScratchInfo,
  type ScratchKindFlag,
  type ScratchPart,
  type ScratchRecord,
  type ScratchCheckpointInfo,
} from "./scratchTypes";
