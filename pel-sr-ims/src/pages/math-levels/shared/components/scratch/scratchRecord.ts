/*
 * Builds the saved scratch paper record from a session snapshot. Pure (no
 * Firebase, no DOM), so scratchRecord.test.ts can run it in Node:
 *   node --experimental-strip-types src/pages/math-levels/shared/components/scratch/scratchRecord.test.ts
 */
import type { ScratchRecord, ScratchSaveReason, ScratchSnapshot } from "./scratchTypes";

/** Points kept per record at most (Firestore documents max out at 1 MiB). */
export const MAX_POINTS = 20000;
/** Problem text is cut to this many characters. */
export const MAX_TEXT = 600;

/** Whole px; drops a point that lands on the same whole px as the one before. */
function compactPoints(pts: [number, number, number][], every: number): number[] {
  const out: number[] = [];
  let lx = NaN;
  let ly = NaN;
  for (let i = 0; i < pts.length; i++) {
    const last = i === pts.length - 1;
    if (!last && i % every !== 0) continue;
    const x = Math.round(pts[i][0]);
    const y = Math.round(pts[i][1]);
    if (x === lx && y === ly) continue;
    out.push(x, y);
    lx = x;
    ly = y;
  }
  return out;
}

/** True when the student drew at least one pen stroke on this pad. */
export function scratchUsed(s: ScratchSnapshot): boolean {
  return s.strokes.some((k) => !k.erase) || s.clearCount > 0 || s.undoCount > 0;
}

export function buildScratchRecord(s: ScratchSnapshot, reason: ScratchSaveReason, now: number, ended: boolean): ScratchRecord {
  const total = s.strokes.reduce((n, k) => n + k.pts.length, 0);
  const every = total > MAX_POINTS ? Math.ceil(total / MAX_POINTS) : 1;
  const strokes = s.strokes.map((k) => {
    const out: ScratchRecord["strokes"][number] = {
      c: k.color,
      w: Math.round(k.size * 10) / 10,
      t: Math.round(k.t0),
      d: Math.round(k.times.length ? k.times[k.times.length - 1] : 0),
      p: compactPoints(k.pts, every),
    };
    if (k.erase) out.e = 1;
    return out;
  });
  const text = s.info.problemText.replace(/\s+/g, " ").trim();
  return {
    v: 1,
    level: s.info.level,
    labId: s.info.labId,
    unit: s.info.unit,
    kind: s.info.kind,
    part: s.info.part,
    problemText: text.length > MAX_TEXT ? `${text.slice(0, MAX_TEXT - 1)}…` : text,
    problemKey: s.problemKey,
    startedAt: s.startedAt,
    firstInkAt: s.firstInkAt,
    lastInkAt: s.lastInkAt,
    savedAt: now,
    endedAt: ended ? now : null,
    reason,
    undoCount: s.undoCount,
    eraseCount: s.eraseCount,
    clearCount: s.clearCount,
    clears: [...s.clears],
    strokeCount: strokes.length,
    pointCount: strokes.reduce((n, k) => n + k.p.length / 2, 0),
    thinned: every > 1,
    grid: s.grid,
    paper: { w: Math.round(s.paper.w), h: Math.round(s.paper.h) },
    inputs: [...new Set(s.strokes.map((k) => k.input))].sort(),
    strokes,
    checkpoints: s.checkpoints.map((c) => ({ ...c, at: Math.round(c.at) })),
  };
}
