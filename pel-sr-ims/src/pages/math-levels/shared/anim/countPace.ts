import { getState } from "../tts/speechEngine";

// Count-along pace for moving pictures, matched to the read-aloud voice
// (about 1 second per item, after a short lead-in): the same pace MK1, MK2,
// MG1 and MK4 use. Moved from MG1's diagrams/timing.ts (2026-12-01) with
// BaseTenBlocks; MG1 re-exports it.
export const STEP_MS = { slow: 1300, normal: 1000, fast: 800 } as const;
export const LEAD_IN_MS = 1000;
/** Milliseconds per counted item at the student's read-aloud speed. */
export const countStepMs = () => STEP_MS[getState().speed];
/** How long a count-along of `items` takes (for Step.showMeHoldMs). */
export const countAlongMs = (items: number) => LEAD_IN_MS + Math.max(1, items) * countStepMs();
/** How long the "make a new ten" slide takes. */
export const BUNDLE_MS = 2200;
