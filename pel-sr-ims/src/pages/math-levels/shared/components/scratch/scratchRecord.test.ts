/*
 * Unit tests for the scratch paper record builder (no browser, no Firebase):
 *   node --experimental-strip-types src/pages/math-levels/shared/components/scratch/scratchRecord.test.ts
 * Not part of the app build (nothing imports it).
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAX_POINTS, MAX_TEXT, buildScratchRecord, scratchUsed } from "./scratchRecord.ts";
import type { ScratchSnapshot, ScratchStroke } from "./scratchTypes.ts";

const stroke = (over: Partial<ScratchStroke> = {}): ScratchStroke => ({
  color: "black",
  erase: false,
  size: 4.5,
  input: "touch",
  t0: 1200,
  pts: [
    [10.4, 20.6, 0.5],
    [10.2, 20.9, 0.5], // same whole px as the first: dropped
    [15.7, 25.2, 0.5],
  ],
  times: [0, 16, 48],
  ...over,
});

const snap = (over: Partial<ScratchSnapshot> = {}): ScratchSnapshot => ({
  problemKey: "fp-84-1",
  info: { level: "MG8", labId: "MG8_Factors", unit: "factor-pairs", kind: "countPairs", part: "practice", problemText: "  Factor pairs of 84.\n How many   factor pairs? " },
  startedAt: 1_000_000,
  firstInkAt: 1_001_200,
  lastInkAt: 1_001_300,
  strokes: [stroke()],
  clears: [],
  undoCount: 0,
  eraseCount: 0,
  clearCount: 0,
  checkpoints: [],
  grid: false,
  paper: { w: 480.4, h: 360.6 },
  ...over,
});

test("an untouched pad is not used; one stroke is", () => {
  assert.equal(scratchUsed(snap({ strokes: [] })), false);
  assert.equal(scratchUsed(snap({ strokes: [stroke({ erase: true })] })), false);
  assert.equal(scratchUsed(snap()), true);
});

test("record carries the lab, problem, times and counts; no name fields", () => {
  const rec = buildScratchRecord(snap({ undoCount: 2, eraseCount: 1, clearCount: 1, clears: [1], grid: true }), "problem", 1_005_000, true);
  assert.equal(rec.v, 1);
  assert.equal(rec.level, "MG8");
  assert.equal(rec.labId, "MG8_Factors");
  assert.equal(rec.unit, "factor-pairs");
  assert.equal(rec.kind, "countPairs");
  assert.equal(rec.part, "practice");
  assert.equal(rec.problemText, "Factor pairs of 84. How many factor pairs?");
  assert.equal(rec.startedAt, 1_000_000);
  assert.equal(rec.savedAt, 1_005_000);
  assert.equal(rec.endedAt, 1_005_000);
  assert.equal(rec.reason, "problem");
  assert.deepEqual([rec.undoCount, rec.eraseCount, rec.clearCount], [2, 1, 1]);
  assert.deepEqual(rec.clears, [1]);
  assert.equal(rec.grid, true);
  assert.deepEqual(rec.paper, { w: 480, h: 361 });
  assert.deepEqual(rec.inputs, ["touch"]);
  for (const k of Object.keys(rec)) assert.ok(!/name|student|email/i.test(k), `unexpected field ${k}`);
});

test("strokes are compact: whole px, flat, repeats dropped, eraser flagged", () => {
  const rec = buildScratchRecord(snap({ strokes: [stroke(), stroke({ erase: true, color: "black", size: 26 })] }), "checkpoint", 1_002_000, false);
  assert.equal(rec.endedAt, null);
  assert.deepEqual(rec.strokes[0], { c: "black", w: 4.5, t: 1200, d: 48, p: [10, 21, 16, 25] });
  assert.equal(rec.strokes[1].e, 1);
  assert.equal(rec.strokeCount, 2);
  assert.equal(rec.pointCount, 4);
  assert.equal(rec.thinned, false);
  // Firestore: no arrays directly inside arrays.
  for (const s of rec.strokes) assert.ok(s.p.every((n) => typeof n === "number"));
});

test("very long pads are thinned under the point cap and keep each stroke's last point", () => {
  const pts: [number, number, number][] = Array.from({ length: MAX_POINTS * 3 }, (_, i) => [i % 500, Math.floor(i / 500), 0.5]);
  const rec = buildScratchRecord(snap({ strokes: [stroke({ pts, times: pts.map((_, i) => i) })] }), "hide", 2_000_000, false);
  assert.equal(rec.thinned, true);
  assert.ok(rec.pointCount <= MAX_POINTS + 1, `pointCount ${rec.pointCount}`);
  const p = rec.strokes[0].p;
  assert.deepEqual(p.slice(-2), [pts[pts.length - 1][0], pts[pts.length - 1][1]]);
  assert.ok(JSON.stringify(rec).length < 900_000, "fits a Firestore document");
});

test("long problem text is cut; checkpoints keep step and right/wrong", () => {
  const rec = buildScratchRecord(
    snap({ info: { ...snap().info, problemText: "x".repeat(MAX_TEXT + 50) }, checkpoints: [{ step: 1, right: false, at: 1500.6, strokes: 1 }, { step: 1, right: true, at: 3000, strokes: 2 }] }),
    "checkpoint",
    1_004_000,
    false
  );
  assert.equal(rec.problemText.length, MAX_TEXT);
  assert.deepEqual(rec.checkpoints, [
    { step: 1, right: false, at: 1501, strokes: 1 },
    { step: 1, right: true, at: 3000, strokes: 2 },
  ]);
});
