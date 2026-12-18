import { AngleScene } from "../apKit";
import { AnglePic, type NRay, type NWedge } from "./AngleNode";
import type { Scale } from "./angleGeometry";

/*
 * Protractor pictures (Units 2-4), shared by the units, their Tests and the Module
 * Test. How the scale is read (decision 5A, lead call): "Find the 0 on the black ray.
 * Count up from it": the tens first, then the small marks (MG7 "read a scale like a
 * clock"), then check against a right angle. Colors (6A): blue numbers inside (0 on
 * the right end), orange outside (0 on the left end), everywhere, Tests too; one
 * Watch step uses a one-color protractor.
 */

/*
 * Round 1, C1-05 / C1-16 (lead call: Mr. Lee away): the protractor the student reads or places is
 * drawn about 600 px wide (`BIG`), so 1° is about 4 px of rim at 820 wide, and its radius is
 * bigger next to its numbers (140, was 126), so "100" and "110" no longer run together. The
 * Watch keeps its old size (`WATCH`: the stage is 330 px wide, as before), so the pair of Watch
 * pictures and its tabs stay the same height.
 */
const R0 = 140;
export const RAY = R0 + 20;
const W0 = 358;
/** Zoom for pictures the student reads or places (Check, Practice, Tests, Now you try). */
export const BIG = 1.7;
/** Zoom for Watch steps (330 px wide, as before the round-1 change). */
export const WATCH = 330 / W0;
/**
 * The picture box for a protractor turned `rot` with rays at `dirs`: tall enough for
 * slanted setups (nothing clipped). `loose`: room below for a protractor that starts
 * off to the side (the student moves it). `zoom`: BIG (default) or WATCH.
 */
export function geomOf(rot: number, dirs: number[], loose = false, zoom = BIG) {
  const sin = (d: number) => Math.sin((d * Math.PI) / 180);
  let up = 0;
  let down = 0;
  for (let t = rot; t <= rot + 180; t += 5) {
    up = Math.max(up, (R0 + 18) * sin(t));
    down = Math.max(down, -(R0 + 4) * sin(t));
  }
  for (const d of dirs) {
    up = Math.max(up, RAY * sin(d));
    down = Math.max(down, -RAY * sin(d));
  }
  const cy = Math.round(8 + up);
  return { w: W0, h: Math.round(cy + Math.max(down, loose ? 80 : 10) + 8), cx: W0 / 2, cy, R: R0, zoom };
}
/** The flat picture box. */
export const PS = geomOf(0, [0, 180]);
/** The picture box for a measure setup. */
export const geomFor = (s: Setup, loose = false, zoom = BIG) => geomOf(s.rot, [baseOf(s), rayOf(s)], loose, zoom);

/** A measure setup: the protractor's turn, which numbers have their 0 on the black ray, the angle. */
export interface Setup {
  rot: number;
  scale: Scale;
  m: number;
}
/** The black ray's direction. */
export const baseOf = (s: Setup) => (s.scale === "inner" ? s.rot : s.rot + 180);
/** The violet ray's direction. */
export const rayOf = (s: Setup) => (s.scale === "inner" ? s.rot + s.m : s.rot + 180 - s.m);
/** The other numbers' reading at the violet ray (the wrong-scale trap). */
export const otherOf = (s: Setup) => 180 - s.m;
export const colorWord = (s: Scale) => (s === "inner" ? "blue" : "orange");
export const otherScale = (s: Scale): Scale => (s === "inner" ? "outer" : "inner");
/** The turn wedge, always the inside of the angle. */
export const wedgeOf = (s: Setup, label?: string, r = 30): NWedge => {
  const a = baseOf(s);
  const b = rayOf(s);
  return s.scale === "inner" ? { id: "t", from: a, sweep: s.m, r, label } : { id: "t", from: b, sweep: s.m, r, label };
};
export const raysOf = (s: Setup): NRay[] => [
  { id: "a", dir: baseOf(s), len: RAY },
  { id: "b", dir: rayOf(s), len: RAY, tone: "c" },
];
const tensText = (to: number) => {
  const t = Array.from({ length: to / 10 }, (_, i) => 10 * (i + 1));
  return t.length <= 6 ? t.join(", ") : `${t.slice(0, 3).join(", ")}, and on to ${to}`;
};
const onesText = (m: number) => {
  const t = Array.from({ length: m % 10 }, (_, i) => m - (m % 10) + i + 1);
  return t.length <= 4 ? t.join(", ") : `${t[0]}, ${t[1]}, and on to ${m}`;
};

/** Random flat or slanted setups (`slant`: the protractor turned up to 40°). */
export function setupFor(m: number, o: { scale?: Scale; slant?: boolean } = {}): Setup {
  const scale = o.scale ?? (Math.random() < 0.5 ? "inner" : "outer");
  let rot = 0;
  if (o.slant) do rot = Math.round((Math.random() * 80 - 40) / 5) * 5;
  while (Math.abs(rot) < 15);
  return { rot, scale, m };
}

/**
 * Measure an angle, step by step: the angle; the protractor slides onto the vertex;
 * turns onto the black ray; find its 0; count the tens, then the small marks; read
 * it; check it against a right angle; (`other`) name the other number there.
 */
export function measureFrames(s: Setup, o: { one?: boolean; place?: boolean; other?: boolean; from?: { dx: number; dy: number; rot: number }; vs90?: boolean; zoom?: number } = {}) {
  const place = o.place !== false;
  const a = new AngleScene({ ...geomFor(s, place, o.zoom), rays: raysOf(s), wedges: [wedgeOf(s)] });
  const deg = (n: number) => `${n}°`;
  const say = (n: number) => `${n} degrees`;
  const from = o.from ?? startFor(s);
  const angle = a.snap(place ? "Here is the angle and a protractor." : "The protractor is on the angle.", { prot: place ? { rot: from.rot, dx: from.dx, dy: from.dy, one: o.one } : { rot: s.rot, one: o.one } });
  const r90: NRay = { id: "r90", dir: baseOf(s) + (s.scale === "inner" ? 90 : -90), len: RAY - 30, dash: true };
  const kind = s.m < 90 ? "less" : "more";
  // Round 1, C1-04: "smaller or bigger than a right angle?" is decided with no reading on screen.
  const vs90 = o.vs90 ? a.snap(`The dashed ray makes a right angle. The violet ray ${s.m < 90 ? "does not reach it" : "goes past it"}.`, { rays: [...raysOf(s), r90] }) : angle;
  let slide = angle;
  let turn = angle;
  if (place) {
    slide = a.snap("Put the center mark on the vertex.", { prot: { rot: from.rot, dx: 0, dy: 0, one: o.one, ringCenter: true }, ringVertex: true });
    turn = a.snap("Turn it so its straight edge lies on the black ray.", { prot: { rot: s.rot, dx: 0, dy: 0, one: o.one }, ringVertex: false });
  }
  const zero = a.snap(o.one ? "Find the 0 on the black ray." : `Find the 0 on the black ray. It is on the ${colorWord(s.scale)} numbers.`, { prot: { rot: s.rot, one: o.one, zero: s.scale }, rays: raysOf(s) });
  const tens = Math.floor(s.m / 10) * 10;
  const count = tens
    ? a.snap(`Count up from it by tens: ${tensText(tens)}.`, { prot: { rot: s.rot, one: o.one, zero: s.scale, count: { scale: s.scale, tens } } })
    : zero;
  // Round 2, E2-46: "Then" only when tens were counted first (an angle under 10°).
  const ones = s.m % 10 ? a.snap(`${tens ? "Then count" : "Count"} the small marks: ${onesText(s.m)}.`, { prot: { rot: s.rot, one: o.one, zero: s.scale, count: { scale: s.scale, tens, ones: s.m } } }) : count;
  const read = a.snap(`The violet ray crosses ${s.m}. The angle is ${deg(s.m)}.`, { prot: { rot: s.rot, one: o.one, read: { scale: s.scale, dir: s.scale === "inner" ? s.m : 180 - s.m } }, wedges: [wedgeOf(s, deg(s.m))] }, { speak: `The violet ray crosses ${s.m}. The angle is ${say(s.m)}.` });
  const check = s.m === 90 ? read : a.snap(`Check: it is ${kind} than a right angle. ${deg(s.m)} makes sense.`, { rays: [...raysOf(s), r90] }, { speak: `Check: it is ${kind} than a right angle. ${say(s.m)} makes sense.` });
  let other = check;
  if (o.other)
    other = a.snap(`The ${colorWord(otherScale(s.scale))} number there is ${otherOf(s)}. Those numbers do not start at the black ray.`, { prot: { rot: s.rot, one: o.one, read: { scale: s.scale, dir: s.scale === "inner" ? s.m : 180 - s.m }, other: { scale: otherScale(s.scale), dir: s.scale === "inner" ? s.m : 180 - s.m } } });
  return { frames: a.frames, at: { angle, vs90, slide, turn, zero, count, ones, read, check, other } };
}

/** Where a protractor the student moves starts: off to one side, turned a little. */
export function startFor(s: Setup, side = -1, tilt = 25) {
  return { rot: s.rot + tilt * (side < 0 ? 1 : -1), dx: 40 * side, dy: 0 };
}

/** A still protractor picture: placed (default), or off to the side (`away`). No answer printed. */
export function MeasureStill({ s, away, one }: { s: Setup; away?: boolean; one?: boolean }) {
  return (
    <AnglePic
      {...geomFor(s, away)}
      rays={raysOf(s)}
      wedges={[wedgeOf(s)]}
      prot={away ? null : { rot: s.rot, one }}
      label="An angle with a protractor on it"
    />
  );
}

/**
 * Neither ray on 0 (two rays read on the blue numbers at a and b, a < b). Way 1: turn
 * the protractor so its 0 sits on the black ray, then count up. Way 2: read both rays'
 * numbers and subtract. (Compare ways, decision 7A.)
 */
export function neitherFrames(a: number, b: number, zoom = BIG) {
  const rays: NRay[] = [
    { id: "a", dir: a, len: RAY },
    { id: "b", dir: b, len: RAY, tone: "c" },
  ];
  const m = b - a;
  const sc = new AngleScene({ ...neitherGeom(a, b, zoom), rays, wedges: [{ id: "t", from: a, sweep: m, r: 30 }], prot: { rot: 0 } });
  const ask = sc.snap("The black ray is not on a 0.");
  const turn = sc.snap("Way 1: turn the protractor so its 0 sits on the black ray.", { prot: { rot: a, zero: "inner" } });
  const tens = Math.floor(m / 10) * 10;
  const count = sc.snap(`Count up from the 0: ${tensText(tens)}${m % 10 ? `, then ${onesText(m)}` : ""}.`, { prot: { rot: a, zero: "inner", count: { scale: "inner", tens, ones: m % 10 ? m : undefined } } });
  const way1 = sc.snap(`The angle is ${m}°.`, { prot: { rot: a, read: { scale: "inner", dir: m } }, wedges: [{ id: "t", from: a, sweep: m, r: 30, label: `${m}°` }] }, { speak: `The angle is ${m} degrees.` });
  const back = sc.snap("Way 2: leave the protractor where it was.", { prot: { rot: 0 }, wedges: [{ id: "t", from: a, sweep: m, r: 30 }] });
  const readA = sc.snap(`Read the blue number at the black ray: ${a}.`, { prot: { rot: 0, read: { scale: "inner", dir: a } } });
  const readB = sc.snap(`Read the blue number at the violet ray: ${b}.`, { prot: { rot: 0, read: { scale: "inner", dir: b } } });
  // Round 2, E2-39: the equation is said once (in the work line), not in the caption too.
  const sub = sc.snap(`Subtract. The angle is ${m}°. Both ways give ${m}°.`, { wedges: [{ id: "t", from: a, sweep: m, r: 30, label: `${m}°` }] }, { work: `${b} − ${a} = ${m}`, speak: `Subtract. The angle is ${m} degrees. Both ways give ${m} degrees.` });
  return { frames: sc.frames, at: { ask, turn, count, way1, back, readA, readB, sub } };
}

/** The picture box for "neither ray on 0": room for the protractor turned onto the black ray. */
export const neitherGeom = (a: number, b: number, zoom = BIG) => geomOf(a, [a, b], false, zoom);

/** Neither ray on 0, still (Tests). */
export function NeitherStill({ a, b }: { a: number; b: number }) {
  return (
    <AnglePic
      {...PS}
      rays={[
        { dir: a, len: RAY },
        { dir: b, len: RAY, tone: "c" },
      ]}
      wedges={[{ from: a, sweep: b - a, r: 30 }]}
      prot={{ rot: 0 }}
      label="An angle on a protractor. The black ray is not on 0."
    />
  );
}

/** Two rays a < b for "neither ray on 0" (both on the blue numbers, 10-170, the angle 25-120). */
export function neitherPair(): [number, number] {
  for (;;) {
    const a = 10 + Math.floor(Math.random() * 12) * 5;
    const m = 25 + Math.floor(Math.random() * 20) * 5;
    const b = a + m;
    if (b <= 170) return [a, b];
  }
}

