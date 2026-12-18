import { AngleScene } from "../apKit";
import { AnglePic, type NRay, type NWedge } from "./AngleNode";
import { WATCH, geomOf } from "./u2Scenes";

/*
 * Add angles and find missing angles (Unit 4, 4.MD.7). Colors (decision 12A, lead
 * call): the parts blue and orange, the whole violet (a bigger arc outside them).
 * The unknown is the letter n (decision 10A). Two parts always sit side by side and
 * share a ray; one Watch step shows overlapping angles (decision 11A).
 */

const L = 150;
/** The picture box for an angle split into parts (base at `b`, whole `w`). */
const geo = (b: number, w: number) => ({ ...geomOf(0, [b, b + w, b + w / 2], false, WATCH), R: 100 });

/** Rays and wedges for parts p1, p2 (and p3) from base b. `show`: which labels; `whole`: draw the whole arc. */
export function partsPic(b: number, parts: number[], o: { labels?: (string | null)[]; whole?: string | null; wholeArc?: boolean; square?: boolean; ring?: number; found?: boolean } = {}) {
  const tones = ["a", "b", "a"] as const; // a third part is blue again, on a smaller arc
  const rays: NRay[] = [{ id: "a", dir: b, len: L }];
  const wedges: NWedge[] = [];
  let at = b;
  parts.forEach((p, i) => {
    // Round 2, C2-15: an unknown third part (n) is drawn as a dashed orange outline, not blue like part 1.
    const unknown3 = i === 2 && o.labels?.[i] === "n";
    // Round 3, C3-06: once n is found (`found`), the third part keeps n's orange (filled, no dashes).
    wedges.push({ id: `p${i}`, from: at, sweep: p, tone: unknown3 || (i === 2 && o.found) ? "b" : tones[i], r: i === 2 ? 30 : 40, label: o.labels?.[i] ?? undefined, ring: o.ring === i, ...(unknown3 ? { dash: true, fill: false } : {}) });
    at += p;
    rays.push({ id: `r${i}`, dir: at, len: L });
  });
  const total = parts.reduce((s, p) => s + p, 0);
  // Round 2, C2-15: the whole's label moves off a ray (the label sits at the middle of the arc).
  const inner = parts.slice(0, -1).reduce<number[]>((acc, p) => [...acc, (acc[acc.length - 1] ?? b) + p], []);
  const mid = b + total / 2;
  const away = (d: number) => Math.min(...inner.map((x) => Math.abs(x - d)), 99);
  const labelDir = [mid, mid + 12, mid - 12, mid + 18, mid - 18, mid + 24, mid - 24].find((d) => d > b + 6 && d < b + total - 6 && away(d) >= 12) ?? mid;
  if (o.wholeArc || o.whole) wedges.push({ id: "whole", from: b, sweep: total, tone: "c", r: 88, fill: false, label: o.whole ?? undefined, square: o.square && total === 90, ...(labelDir !== undefined && labelDir !== mid ? { labelDir } : {}) });
  return { rays, wedges };
}

/** Two parts add up to the whole (Watch 1): 30° + 45° = 75°, then measured. */
export function addFrames(b: number, p1: number, p2: number) {
  const w = p1 + p2;
  const sc = new AngleScene({ ...geo(b, w), ...partsPic(b, [p1, p2]) });
  const ask = sc.snap("Two angles sit side by side. They share a ray.");
  const one = sc.snap(`The blue angle is ${p1}°.`, partsPic(b, [p1, p2], { labels: [`${p1}°`, null] }), { speak: `The blue angle is ${p1} degrees.` });
  const two = sc.snap(`The orange angle is ${p2}°.`, partsPic(b, [p1, p2], { labels: [`${p1}°`, `${p2}°`] }), { speak: `The orange angle is ${p2} degrees.` });
  const whole = sc.snap("Together they make one bigger angle: the whole.", partsPic(b, [p1, p2], { labels: [`${p1}°`, `${p2}°`], wholeArc: true }));
  // Round 2, E2-39: the equation is said once (the work line), not in the caption too.
  const add = sc.snap(`Add the parts. The whole is ${w}°.`, partsPic(b, [p1, p2], { labels: [`${p1}°`, `${p2}°`], whole: `${w}°` }), { work: `${p1} + ${p2} = ${w}`, speak: `Add the parts. The whole is ${w} degrees.` });
  const measure = sc.snap(`Measure the whole with a protractor: ${w}°. It matches.`, { ...partsPic(b, [p1, p2], { labels: [`${p1}°`, `${p2}°`], whole: `${w}°` }), prot: { rot: b, read: { scale: "inner", dir: w }, faint: true } }, { speak: `Measure the whole with a protractor: ${w} degrees. It matches.` });
  return { frames: sc.frames, at: { ask, one, two, whole, add, measure } };
}

/**
 * The whole and one part are known; the other part is n (Watch 2). `known` first
 * (blue), n second (orange). Way 1: count up from the part to the whole; way 2:
 * subtract. `hidden`: the whole is a right or straight angle (no number on it).
 */
export function missingFrames(b: number, whole: number, known: number, o: { hidden?: boolean } = {}) {
  const n = whole - known;
  const sq = o.hidden && whole === 90;
  const wl = o.hidden ? null : `${whole}°`;
  const sc = new AngleScene({ ...geo(b, whole), ...partsPic(b, [known, n], { labels: [`${known}°`, "n"], whole: wl, wholeArc: true, square: sq }) });
  const ask = sc.snap(
    o.hidden ? (whole === 90 ? `A right angle is split in two. One part is ${known}°. The other part is n.` : `A straight angle is split in two. One part is ${known}°. The other part is n.`) : `The whole angle is ${whole}°. One part is ${known}°. The other part is n.`,
    {},
    { speak: o.hidden ? `${whole === 90 ? "A right angle" : "A straight angle"} is split in two. One part is ${known} degrees. The other part is n.` : `The whole angle is ${whole} degrees. One part is ${known} degrees. The other part is n.` }
  );
  const hiddenStep = o.hidden
    ? sc.snap(whole === 90 ? "The square corner tells you the whole: 90°." : "A straight line tells you the whole: 180°.", partsPic(b, [known, n], { labels: [`${known}°`, "n"], whole: `${whole}°`, wholeArc: true, square: sq }), { speak: whole === 90 ? "The square corner tells you the whole: 90 degrees." : "A straight line tells you the whole: 180 degrees." })
    : ask;
  // Round 2, E2-39 / E2-45: "Write the equation." (the word every Unit 4 box uses); the equation is the work line.
  const eq = sc.snap("Write the equation.", partsPic(b, [known, n], { labels: [`${known}°`, "n"], whole: `${whole}°`, wholeArc: true, square: sq, ring: 1 }), { work: `${known} + n = ${whole}` });
  const nextTen = Math.ceil((known + 1) / 10) * 10;
  const countUp =
    nextTen < whole && known % 10 !== 0
      ? `Count up from ${known} to ${nextTen}: ${nextTen - known}. Then ${nextTen} to ${whole}: ${whole - nextTen}. ${nextTen - known} + ${whole - nextTen} = ${n}.`
      : `Count up from ${known} to ${whole} by tens: ${n}.`;
  const count = sc.snap(`One way: ${countUp}`);
  const sub = sc.snap(`Or subtract. So n = ${n}°.`, partsPic(b, [known, n], { labels: [`${known}°`, `${n}°`], whole: `${whole}°`, wholeArc: true, square: sq }), { work: `${whole} − ${known} = ${n}`, speak: `Or subtract. So n is ${n} degrees.` });
  return { frames: sc.frames, at: { ask, hidden: hiddenStep, eq, count, sub } };
}

/** Overlapping angles (decision 11A): one Watch step, no graded item. */
export function overlapFrames() {
  const sc = new AngleScene({
    ...geo(0, 110),
    rays: [
      { id: "a", dir: 0, len: L },
      { id: "m", dir: 40, len: L },
      { id: "n", dir: 70, len: L },
      { id: "e", dir: 110, len: L },
    ],
    wedges: [
      { id: "p0", from: 0, sweep: 70, tone: "a", r: 40, label: "70°" },
      { id: "p1", from: 40, sweep: 70, tone: "b", r: 62, label: "70°" },
    ],
  });
  const ask = sc.snap("These two angles are each 70°. They overlap: they share a piece.", {}, { speak: "These two angles are each 70 degrees. They overlap: they share a piece." });
  const whole = sc.snap("The whole is 110°, not 140°. Add parts only when they sit side by side and do not overlap.", { wedges: [{ id: "p0", from: 0, sweep: 70, tone: "a", r: 40, label: "70°" }, { id: "p1", from: 40, sweep: 70, tone: "b", r: 62, label: "70°" }, { id: "whole", from: 0, sweep: 110, tone: "c", r: 88, fill: false, label: "110°" }] }, { speak: "The whole is 110 degrees, not 140. Add parts only when they sit side by side and do not overlap." });
  return { frames: sc.frames, at: { ask, whole } };
}

/** A door opening (story Watch): 25° then 40° more. */
export function doorFrames() {
  const sc = new AngleScene({ ...geo(0, 65), rays: [{ id: "a", dir: 0, len: L }, { id: "d", dir: 0, len: L, tone: "c", dot: true }] });
  const ask = sc.snap("Look down at a shut door from above. It lies on the black ray.");
  const one = sc.snap("It opens 25°.", { rays: [{ id: "a", dir: 0, len: L }, { id: "g", dir: 25, len: L, faint: true }, { id: "d", dir: 25, len: L, tone: "c", dot: true }], wedges: [{ id: "p0", from: 0, sweep: 25, tone: "a", r: 40, label: "25°" }] }, { speak: "It opens 25 degrees." });
  const two = sc.snap("Then it opens 40° more.", { rays: [{ id: "a", dir: 0, len: L }, { id: "g", dir: 25, len: L, faint: true }, { id: "d", dir: 65, len: L, tone: "c", dot: true }], wedges: [{ id: "p0", from: 0, sweep: 25, tone: "a", r: 40, label: "25°" }, { id: "p1", from: 25, sweep: 40, tone: "b", r: 40, label: "40°" }] }, { speak: "Then it opens 40 degrees more." });
  const add = sc.snap("Add the two pushes. Now the door is open 65°.", { wedges: [{ id: "p0", from: 0, sweep: 25, tone: "a", r: 40, label: "25°" }, { id: "p1", from: 25, sweep: 40, tone: "b", r: 40, label: "40°" }, { id: "whole", from: 0, sweep: 65, tone: "c", r: 88, fill: false, label: "65°" }] }, { work: "25 + 40 = 65", speak: "Add the two pushes. Now the door is open 65 degrees." });
  return { frames: sc.frames, at: { ask, one, two, add } };
}

/**
 * Three parts side by side (round 1, C1-22: Show me has a picture). `findWhole`: add all three,
 * then the rest of a straight angle; else the whole `W` and two parts are known: add the two
 * parts you know, then take them away from the whole (n is the third part).
 */
export function threeFrames(b: number, parts: [number, number, number], findWhole: boolean, W: number) {
  const [p1, p2, p3] = parts;
  const sum = p1 + p2 + p3;
  const lab = (third: string) => [`${p1}°`, `${p2}°`, third];
  const sc = new AngleScene({ ...geo(b, sum), ...partsPic(b, parts, { labels: lab(findWhole ? `${p3}°` : "n"), whole: findWhole ? null : `${W}°`, wholeArc: !findWhole }) });
  if (findWhole) {
    const ask = sc.snap("Three angles sit side by side.");
    const total = sc.snap(`Add all three parts. The whole is ${sum}°.`, partsPic(b, parts, { labels: lab(`${p3}°`), whole: `${sum}°` }), {
      work: `${p1} + ${p2} + ${p3} = ${sum}`,
      speak: `Add all three parts. The whole is ${sum} degrees.`,
    });
    const restW: NWedge = { id: "rest", from: b + sum, sweep: 180 - sum, r: 60, tone: "b", dash: true, fill: false };
    const rest = sc.snap(`A straight angle is 180°. Take the whole away from 180.`, { wedges: [...partsPic(b, parts, { labels: lab(`${p3}°`), whole: `${sum}°` }).wedges, { ...restW, label: `${180 - sum}°` }] }, {
      work: `180 − ${sum} = ${180 - sum}`,
      speak: "A straight angle is 180 degrees. Take the whole away from 180.",
    });
    return { frames: sc.frames, at: { ask, first: total, second: rest } };
  }
  const ask = sc.snap(`The whole is ${W}°. Two parts are ${p1}° and ${p2}°. The third part is n.`, {}, { speak: `The whole is ${W} degrees. Two parts are ${p1} degrees and ${p2} degrees. The third part is n.` });
  const known = sc.snap("Add the two parts you know.", partsPic(b, parts, { labels: lab("n"), whole: `${W}°`, wholeArc: true, ring: 0 }), { work: `${p1} + ${p2} = ${p1 + p2}` });
  const sub = sc.snap(`Take them away from the whole. So n = ${p3}°.`, partsPic(b, parts, { labels: lab(`${p3}°`), whole: `${W}°`, wholeArc: true, found: true }), {
    work: `${W} − ${p1 + p2} = ${p3}`,
    speak: `Take them away from the whole. So n is ${p3} degrees.`,
  });
  return { frames: sc.frames, at: { ask, first: known, second: sub } };
}

/** A still: parts with labels (null = no number, "n" = unknown), the whole label or none. */
export function PartsStill({ b = 0, parts, labels, whole, square, label = "An angle split into parts" }: { b?: number; parts: number[]; labels: (string | null)[]; whole?: string | null; square?: boolean; label?: string }) {
  const total = parts.reduce((s, p) => s + p, 0);
  return <AnglePic {...geo(b, total)} {...partsPic(b, parts, { labels, whole: whole ?? null, wholeArc: whole !== undefined, square })} label={label} />;
}
