/*
 * Scratch paper types (Mr. Lee 2026-12-15; review folder
 * _planning/reviews/ScratchPad_2026-12-15/). No imports on purpose: the record
 * builder test runs this file straight in Node.
 */

/** Where the problem is shown. */
export type ScratchPart = "practice" | "check" | "test";

/** What a saved pad is about. Strings only, never a student name. */
export interface ScratchInfo {
  /** Level code, e.g. "MG8". */
  level: string;
  /** The lab's module id (the same id its progress saves under). */
  labId: string;
  /** Unit id. */
  unit: string;
  /** Problem kind / Practice bucket id ("countPairs"), or a Test question kind. */
  kind: string;
  part: ScratchPart;
  /** The problem as plain text (title + story + first step), for the teacher. */
  problemText: string;
}

/**
 * The per-kind flag a lab sets on a problem kind (later: a field on the
 * engine's Practice kind / Test question type). Mental-math kinds turn the pad
 * off: `{ mentalMath: true }` or `{ scratch: false }`. Default: on.
 */
export interface ScratchKindFlag {
  scratch?: boolean;
  mentalMath?: boolean;
  /** Optional (2026-12-15, MG8 Factors pilot): the kind name saved with the pad (e.g. "count", "isFactor"). */
  kind?: string;
}

/** True when a kind may show scratch paper. */
export const scratchAllowed = (flag: ScratchKindFlag | null | undefined): boolean => flag?.scratch !== false && flag?.mentalMath !== true;

/** Pen colors (Mr. Lee 2026-12-15: black + the rainbow + pink). */
export const SCRATCH_COLORS = [
  { id: "black", label: "Black", ink: "#1f2937" },
  { id: "red", label: "Red", ink: "#dc2626" },
  { id: "orange", label: "Orange", ink: "#ea580c" },
  // Yellow is drawn with a dark gold outline so it stays readable on the paper.
  { id: "yellow", label: "Yellow", ink: "#facc15", outline: "#a16207" },
  { id: "green", label: "Green", ink: "#16a34a" },
  { id: "blue", label: "Blue", ink: "#2563eb" },
  { id: "purple", label: "Purple", ink: "#7c3aed" },
  { id: "pink", label: "Pink", ink: "#db2777" },
] as const;

export type ScratchColor = (typeof SCRATCH_COLORS)[number]["id"];

export type ScratchMode = "pen" | "eraser";

/** The tool choices; they stay the same across tab / card / sheet and new problems. */
export interface ScratchTools {
  mode: ScratchMode;
  color: ScratchColor;
  grid: boolean;
}

export const DEFAULT_TOOLS: ScratchTools = { mode: "pen", color: "black", grid: false };

export const colorInfo = (id: ScratchColor) => SCRATCH_COLORS.find((c) => c.id === id) ?? SCRATCH_COLORS[0];

/** One stroke, in CSS px of the paper (scale 1). */
export interface ScratchStroke {
  color: ScratchColor;
  erase: boolean;
  /** Ink width in paper px. */
  size: number;
  /** "touch" | "mouse" | "pen". */
  input: string;
  /** ms after the pad started. */
  t0: number;
  /** [x, y, pressure] in paper px. */
  pts: [number, number, number][];
  /** ms after t0, one per point. */
  times: number[];
}

/** A checked answer, from markCheckpoint(). */
export interface ScratchCheckpointInfo {
  /** Step number (1-based) or Test question number. */
  step: number;
  right: boolean;
  /** Optional short label ("Show me", "retry"…). */
  note?: string;
}

export interface ScratchCheckpoint extends ScratchCheckpointInfo {
  /** ms after the pad started. */
  at: number;
  /** Strokes on the paper at that moment. */
  strokes: number;
}

/** Everything the record builder needs (a plain copy of the session). */
export interface ScratchSnapshot {
  problemKey: string;
  info: ScratchInfo;
  startedAt: number;
  firstInkAt: number | null;
  lastInkAt: number | null;
  /** Every stroke drawn, oldest first (undone strokes are removed). */
  strokes: ScratchStroke[];
  /** Clear all happened when the stroke list was this long (oldest first). */
  clears: number[];
  undoCount: number;
  eraseCount: number;
  clearCount: number;
  checkpoints: ScratchCheckpoint[];
  grid: boolean;
  /** Largest paper size seen (CSS px), so a viewer can size its canvas. */
  paper: { w: number; h: number };
}

/** Why a save happened. "problem" = New/Next problem; "leave" = the unit closed. */
export type ScratchSaveReason = "problem" | "leave" | "hide" | "checkpoint";

/** The saved Firestore record (one per used pad). See scratchRecord.ts. */
export interface ScratchRecord {
  v: 1;
  level: string;
  labId: string;
  unit: string;
  kind: string;
  part: ScratchPart;
  problemText: string;
  problemKey: string;
  /** Epoch ms. */
  startedAt: number;
  firstInkAt: number | null;
  lastInkAt: number | null;
  /** Epoch ms of this save. */
  savedAt: number;
  /** Set when the problem changed or the unit closed. */
  endedAt: number | null;
  reason: ScratchSaveReason;
  undoCount: number;
  eraseCount: number;
  clearCount: number;
  /** Stroke indexes where Clear all happened (strokes before it were wiped). */
  clears: number[];
  strokeCount: number;
  pointCount: number;
  /** True when some points were dropped to fit (very long pads). */
  thinned: boolean;
  grid: boolean;
  paper: { w: number; h: number };
  inputs: string[];
  /**
   * c = color id, e = 1 for eraser, w = width (px), t = start (ms after
   * startedAt), d = duration (ms), p = flat [x0, y0, x1, y1, …] whole CSS px.
   * (Firestore can't store arrays of arrays, so points are flat.)
   */
  strokes: { c: string; e?: 1; w: number; t: number; d: number; p: number[] }[];
  checkpoints: ScratchCheckpoint[];
}
