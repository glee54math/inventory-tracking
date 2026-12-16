/*
 * One problem's scratch paper: its strokes, undo/clear history, counts and
 * checkpoints. Plain TypeScript (no React, no Firebase); the canvas reads it
 * and the save module copies it. A new session starts for every problemKey.
 */
import type { ScratchCheckpointInfo, ScratchColor, ScratchInfo, ScratchSaveReason, ScratchSnapshot, ScratchStroke } from "./scratchTypes";

type Action = { type: "stroke" } | { type: "clear" };

export class ScratchSession {
  readonly problemKey: string;
  info: ScratchInfo;
  readonly startedAt = Date.now();
  firstInkAt: number | null = null;
  lastInkAt: number | null = null;
  strokes: ScratchStroke[] = [];
  clears: number[] = [];
  undoCount = 0;
  eraseCount = 0;
  clearCount = 0;
  checkpoints: ScratchSnapshot["checkpoints"] = [];
  grid = false;
  paper = { w: 0, h: 0 };
  /** Firestore doc id, made on the first save so later saves update one doc. */
  docId: string | null = null;
  /** Bumps on every change; the saver skips a save when nothing changed. */
  version = 0;
  savedVersion = -1;
  savedEnded = false;
  /** Saves run one after another. */
  saving: Promise<unknown> = Promise.resolve();
  live: ScratchStroke | null = null;
  private actions: Action[] = [];
  private listeners = new Set<() => void>();

  constructor(problemKey: string, info: ScratchInfo) {
    this.problemKey = problemKey;
    this.info = info;
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private changed() {
    this.version++;
    this.listeners.forEach((fn) => fn());
  }

  /** The strokes on the paper now (after the last Clear all). */
  visible(): ScratchStroke[] {
    const from = this.clears.length ? this.clears[this.clears.length - 1] : 0;
    return this.strokes.slice(from);
  }

  canUndo(): boolean {
    return this.actions.length > 0;
  }

  /** Paper px the visible strokes reach (right and bottom edges). */
  extent(): { w: number; h: number } {
    let w = 0;
    let h = 0;
    for (const s of this.visible()) {
      const pad = s.size / 2;
      for (const p of s.pts) {
        if (p[0] + pad > w) w = p[0] + pad;
        if (p[1] + pad > h) h = p[1] + pad;
      }
    }
    return { w, h };
  }

  notePaper(w: number, h: number) {
    if (w > this.paper.w) this.paper.w = w;
    if (h > this.paper.h) this.paper.h = h;
  }

  begin(x: number, y: number, pressure: number, opts: { color: ScratchColor; erase: boolean; size: number; input: string }): ScratchStroke {
    const now = Date.now();
    const s: ScratchStroke = { ...opts, t0: now - this.startedAt, pts: [[x, y, pressure]], times: [0] };
    this.live = s;
    this.strokes.push(s);
    if (opts.erase) this.eraseCount++;
    if (this.firstInkAt === null) this.firstInkAt = now;
    this.lastInkAt = now;
    this.changed();
    return s;
  }

  add(points: [number, number, number][]) {
    const s = this.live;
    if (!s || !points.length) return;
    const t = Date.now() - this.startedAt - s.t0;
    for (const p of points) {
      s.pts.push(p);
      s.times.push(t);
    }
    this.lastInkAt = Date.now();
    this.changed();
  }

  end() {
    if (!this.live) return;
    this.live = null;
    this.actions.push({ type: "stroke" });
    this.lastInkAt = Date.now();
    this.changed();
  }

  undo() {
    if (this.live) return;
    const a = this.actions.pop();
    if (!a) return;
    if (a.type === "stroke") this.strokes.pop();
    else this.clears.pop();
    this.undoCount++;
    this.changed();
  }

  clear() {
    if (this.live || this.visible().length === 0) return;
    this.clears.push(this.strokes.length);
    this.actions.push({ type: "clear" });
    this.clearCount++;
    this.changed();
  }

  setGrid(on: boolean) {
    this.grid = on;
    this.changed();
  }

  checkpoint(c: ScratchCheckpointInfo) {
    this.checkpoints.push({ ...c, at: Date.now() - this.startedAt, strokes: this.visible().length });
    this.changed();
  }

  snapshot(): ScratchSnapshot {
    return {
      problemKey: this.problemKey,
      info: { ...this.info },
      startedAt: this.startedAt,
      firstInkAt: this.firstInkAt,
      lastInkAt: this.lastInkAt,
      strokes: this.strokes,
      clears: this.clears,
      undoCount: this.undoCount,
      eraseCount: this.eraseCount,
      clearCount: this.clearCount,
      checkpoints: this.checkpoints,
      grid: this.grid,
      paper: { ...this.paper },
    };
  }
}

/* ---------- markCheckpoint: the engine's one call ---------- */

interface LivePad {
  session: () => ScratchSession;
  save: (reason: ScratchSaveReason) => void;
}

const livePads = new Set<LivePad>();

/** Used by useScratchSession. */
export function registerLivePad(p: LivePad): () => void {
  livePads.add(p);
  return () => livePads.delete(p);
}

/**
 * Note a checked answer on the scratch paper on screen, and save it (if the
 * student drew on it). The engine calls this on every Check. With several pads
 * on screen, pass the problemKey of the one it belongs to.
 */
export function markCheckpoint(info: ScratchCheckpointInfo, problemKey?: string): void {
  livePads.forEach((p) => {
    const s = p.session();
    if (problemKey !== undefined && s.problemKey !== problemKey) return;
    s.checkpoint(info);
    p.save("checkpoint");
  });
}
