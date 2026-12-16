/*
 * Drawing strokes on the canvas. perfect-freehand (MIT, ~3 KB) turns each
 * stroke's points into a smooth ink outline; finger and mouse strokes get
 * simulated pressure, Apple Pencil strokes use the real pressure.
 */
import { getStroke } from "perfect-freehand";
import { colorInfo, type ScratchStroke } from "./scratchTypes";

/** Ink width on screen (CSS px). */
export const PEN_PX = 4.5;
export const ERASER_PX = 26;

const avg = (a: number, b: number) => (a + b) / 2;

/** perfect-freehand's outline → a closed path with midpoint curves. */
function outlinePath(outline: number[][]): Path2D {
  const path = new Path2D();
  const n = outline.length;
  if (n < 2) return path;
  path.moveTo(outline[0][0], outline[0][1]);
  for (let i = 1; i < n; i++) {
    const a = outline[i];
    const b = outline[(i + 1) % n];
    path.quadraticCurveTo(a[0], a[1], avg(a[0], b[0]), avg(a[1], b[1]));
  }
  path.closePath();
  return path;
}

function strokePath(s: ScratchStroke, done: boolean): Path2D {
  const pen = s.input === "pen";
  const outline = getStroke(s.pts, {
    size: s.size,
    thinning: s.erase ? 0 : pen ? 0.6 : 0.3,
    smoothing: 0.5,
    streamline: 0.4,
    simulatePressure: !pen,
    last: done,
  });
  return outlinePath(outline);
}

/** Finished strokes never change, so their paths are made once. */
const cache = new WeakMap<ScratchStroke, Path2D>();

function pathOf(s: ScratchStroke, live: boolean): Path2D {
  if (live) return strokePath(s, false);
  let p = cache.get(s);
  if (!p) {
    p = strokePath(s, true);
    cache.set(s, p);
  }
  return p;
}

/**
 * Draw `strokes` on a canvas whose backing store is `dpr` times its CSS size,
 * at `scale` (paper px → CSS px). Eraser strokes cut through the ink, so the
 * paper (and its grid, which is the canvas background) shows through.
 */
export function drawStrokes(ctx: CanvasRenderingContext2D, strokes: ScratchStroke[], live: ScratchStroke | null, dpr: number, scale: number) {
  const { width, height } = ctx.canvas;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, width, height);
  ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
  for (const s of strokes) {
    const path = pathOf(s, s === live);
    if (s.erase) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "#000";
      ctx.fill(path);
      continue;
    }
    ctx.globalCompositeOperation = "source-over";
    const c = colorInfo(s.color);
    ctx.fillStyle = c.ink;
    ctx.fill(path);
    if ("outline" in c) {
      ctx.lineWidth = 1.1 / scale;
      ctx.lineJoin = "round";
      ctx.strokeStyle = c.outline;
      ctx.stroke(path);
    }
  }
  ctx.globalCompositeOperation = "source-over";
}
