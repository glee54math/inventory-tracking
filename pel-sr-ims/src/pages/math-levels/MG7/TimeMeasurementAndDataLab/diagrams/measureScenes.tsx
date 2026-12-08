import type { ReactNode } from "react";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { reducedMotion } from "../../../shared/anim/timing";
import { diagramFont } from "../../../shared/lib/palette";
import { B, C, ORANGE, VIOLET, GREEN, INK, BOTTLE, BUCKET, Pic, Say, list, upto, plural, type Built } from "./kit";

/*
 * Unit 3 (liquid volume and mass) step pictures. Whole units only (decision 3):
 * skip count up to the last label the water or the needle passed, then count
 * on the small marks. Orange = the labels we count, violet = the reading.
 *   - A bucket with a scale up its side (liters), water up to a level.
 *   - A dial scale (kilograms or grams): a needle turns to the reading.
 */

const WATER = "var(--tmd-water, #7cc4f2)";

// ---------------------------------------------------------------------------
// The bucket.
// ---------------------------------------------------------------------------

const BX = 150;
const BW = 100;
const BTOP = 30;
const BBOT = 226;

/**
 * A bucket of `max` liters, labeled every `step`; water at `value`. `more`: two more frames for
 * "How many liters more than {more}?": ring the {more} mark, then count on from it to the water
 * one mark at a time (round 3, C3-44). Without it, `base` and `more` are the `read` frame.
 */
export function bucketFrames(max: number, step: number, value: number, o: { item?: string; more?: number } = {}): Built<"ask" | "labels" | "ones" | "read" | "base" | "more"> {
  const sc = new Scene(340, 250);
  const per = (BBOT - BTOP) / max;
  const y = (v: number) => BBOT - v * per;
  sc.put({ id: "water", k: "cube", x: BX, y: y(value), w: BW, h: value * per, c: WATER });
  sc.txt("pail", BX + BW / 2, BTOP - 6, <div style={{ width: BW + 6, height: BBOT - BTOP + 8, border: `3px solid ${INK}`, borderTop: "none", borderRadius: "0 0 14px 14px" }} />, { w: BW + 6 });
  for (let v = 1; v <= max; v++) {
    const big = v % step === 0;
    sc.put({ id: `mk${v}`, k: "cube", x: BX, y: y(v) - 1, w: big ? 26 : 12, h: 2, c: INK });
    if (big) sc.txt(`lb${v}`, BX - 22, y(v) - 9, <Say size={14}>{v}</Say>);
  }
  sc.txt("unit", BX - 22, BBOT + 4, <Say size={12} color="var(--muted)">liters</Say>);
  if (o.item) sc.txt("item", 290, 60, <Pic size={44}>{o.item}</Pic>);
  const ask = sc.snap("How many liters of water are in the bucket?");
  const k = Math.floor(value / step);
  const labs = upto(step, k);
  labs.forEach((v, i) => sc.set(`lb${v}`, { node: <Say size={14} color={ORANGE}>{v}</Say>, ring: true, delay: i * 650 }));
  const labels = sc.snap(k ? `Count by ${step}s up the side: ${list(labs)}.` : "The water is below the first label. Start at 0.", { beats: 1 + k * 0.7 });
  const last = k * step;
  const r = value - last;
  for (let i = 1; i <= r; i++) sc.txt(`d${i}`, BX + 20, y(last + i) - 5, <span style={{ display: "block", width: 10, height: 10, borderRadius: "50%", background: GREEN }} />, { delay: (i - 1) * 750 });
  const ones = sc.snap(
    r ? (
      <>
        Then count on the small marks by 1s: <B>{list(upto(1, r, last))}</B>.
      </>
    ) : (
      <>The water is right on the {last} line.</>
    ),
    { beats: 1 + r * 0.8 }
  );
  const lit = `${value} ${plural(value, "liter", "liters")}`;
  sc.txt("ans", 290, 140, <Say size={18} color={VIOLET}>{lit}</Say>);
  const read = sc.snap(
    <>
      The water is at {value}. <C>{lit}</C>.
    </>,
    { work: <C>{lit}</C> }
  );
  let base = read;
  let more = read;
  const n0 = o.more;
  if (n0 !== undefined && n0 < value) {
    sc.set(`mk${n0}`, { w: 26, c: ORANGE, ring: true });
    if (!sc.has(`lb${n0}`)) sc.txt(`lb${n0}`, BX - 22, y(n0) - 9, <Say size={14} color={ORANGE}>{n0}</Say>);
    base = sc.snap(<>Find {n0} on the side.</>);
    const on = upto(1, value - n0, n0);
    on.forEach((v, i) => sc.txt(`mo${v}`, BX + 34, y(v) - 9, <Say size={13} color={GREEN}>{v}</Say>, { delay: i * 750 }));
    const d = value - n0;
    const dl = `${d} more ${plural(d, "liter", "liters")}`;
    sc.txt("moreT", 290, 176, <Say size={16} color={VIOLET}>{dl}</Say>, { delay: on.length * 750 });
    more = sc.snap(
      <>
        Count on from {n0}: <B>{list(on)}</B>. <C>{dl}</C>.
      </>,
      { beats: 1.5 + on.length * 0.8, work: <C>{dl}</C> }
    );
  }
  return { frames: sc.frames, at: { ask, labels, ones, read, base, more } };
}

// ---------------------------------------------------------------------------
// The dial scale.
// ---------------------------------------------------------------------------

/** The dial's radius: 140 keeps 8 px between marks on a 0–50 dial (C1-20). */
const DR = 140;

/**
 * A dial from 0 to `max` over half a circle. Labels every `step` (lit orange
 * up to `lit`), marks every `minor`, `dots` lights marks green. The needle
 * turns to `value` (the stage keeps the node, so it turns between steps).
 */
export function DialNode({ max, step, minor, value, lit = 0, dots = [], unit, item, hideUnit }: { max: number; step: number; minor: number; value: number; lit?: number; dots?: number[]; unit: string; item?: string; hideUnit?: boolean }) {
  const W = 2 * DR + 40;
  const H = DR + 46;
  const cx = W / 2;
  const cy = DR + 20;
  const ang = (v: number) => Math.PI * (1 - v / max); // 0 → left, max → right
  const pt = (v: number, r: number) => ({ x: cx + r * Math.cos(ang(v)), y: cy - r * Math.sin(ang(v)) });
  const marks: ReactNode[] = [];
  // Labels are drawn over the needle (a white edge keeps each number readable, C1-20).
  const labels: ReactNode[] = [];
  for (let v = 0; v <= max; v += minor) {
    const big = v % step === 0;
    const a = pt(v, DR - 4);
    const b = pt(v, DR - (big ? 18 : 10));
    marks.push(<line key={`m${v}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={INK} strokeWidth={big ? 2.5 : 1.2} />);
    if (big) {
      const p0 = pt(v, DR - 34);
      // The labels at the two ends sit a little higher, off the base line.
      const p = v === 0 || v === max ? { x: p0.x + (v === 0 ? 4 : -4), y: p0.y - 14 } : p0;
      const on = v > 0 && v <= lit;
      labels.push(
        <text key={`l${v}`} x={p.x} y={p.y + 5} fontSize={15} textAnchor="middle" fontWeight={800} fill={on ? ORANGE : INK} stroke="#fff" strokeWidth={4} paintOrder="stroke" fontFamily={diagramFont}>
          {v}
        </text>
      );
      if (on) labels.push(<circle key={`r${v}`} cx={p.x} cy={p.y} r={15} fill="none" stroke={ORANGE} strokeWidth={2.5} />);
    }
  }
  for (const v of dots) {
    const p = pt(v, DR - 14);
    marks.push(<circle key={`d${v}`} cx={p.x} cy={p.y} r={4} fill={GREEN} stroke="#fff" strokeWidth={1.5} />);
  }
  const deg = (180 * value) / max - 90;
  return (
    <div style={{ position: "relative", width: W, height: H }} role="img" aria-label={hideUnit ? "A scale" : `A scale from 0 to ${max} ${unit}`}>
      {item && (
        <div style={{ position: "absolute", left: cx - 24, top: -44 }}>
          <Pic size={40}>{item}</Pic>
        </div>
      )}
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d={`M${cx - DR} ${cy} A ${DR} ${DR} 0 0 1 ${cx + DR} ${cy} Z`} fill="#fff" stroke="#334155" strokeWidth={3} />
        {marks}
        {/* The unit word is left off when a question asks for the unit (round 2, C2-26). */}
        {!hideUnit && (
          <text x={cx} y={cy + 20} fontSize={12} textAnchor="middle" fontWeight={700} fill="#64748b" fontFamily={diagramFont}>
            {unit}
          </text>
        )}
      </svg>
      <div
        style={{
          position: "absolute",
          left: cx - 2.5,
          top: cy - (DR - 22),
          width: 5,
          height: DR - 22,
          background: "#dc2626",
          borderRadius: 3,
          transformOrigin: "50% 100%",
          transform: `rotate(${deg}deg)`,
          transition: reducedMotion() ? "none" : "transform 1.2s ease",
        }}
      />
      <div style={{ position: "absolute", left: cx - 7, top: cy - 7, width: 14, height: 14, borderRadius: "50%", background: "#1e293b" }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }} aria-hidden>
        {labels}
      </svg>
    </div>
  );
}

export interface DialSpec {
  max: number;
  step: number;
  minor: number;
  unit: "kilograms" | "grams";
}

export const KG20: DialSpec = { max: 20, step: 5, minor: 1, unit: "kilograms" };
export const KG50: DialSpec = { max: 50, step: 10, minor: 1, unit: "kilograms" };
export const G500: DialSpec = { max: 500, step: 100, minor: 10, unit: "grams" };

/** Read a dial scale: labels by `step`, then count on the marks. `hideUnit`: the ask frame has no unit word (a "Which unit?" question, C2-26). */
export function dialFrames(d: DialSpec, value: number, o: { item?: string; mass?: boolean; hideUnit?: boolean } = {}): Built<"ask" | "labels" | "ones" | "read"> {
  const sc = new Scene(340, 270);
  const node = (lit: number, dots: number[], v = value, hideUnit = false) => <DialNode max={d.max} step={d.step} minor={d.minor} value={v} lit={lit} dots={dots} unit={d.unit} item={o.item} hideUnit={hideUnit} />;
  sc.txt("dial", 170, 52, node(0, [], value, !!o.hideUnit), { w: 2 * DR + 40 });
  const ask = sc.snap(o.hideUnit ? "How heavy is it?" : `How many ${d.unit}?`);
  const k = Math.floor(value / d.step);
  const last = k * d.step;
  sc.set("dial", { node: node(last, []) });
  const labs = upto(d.step, k);
  const labels = sc.snap(k ? `The red needle points to how heavy it is. Count by ${d.step}s on the labels: ${list(labs)}.` : "The red needle points to how heavy it is. It is before the first label. Start at 0.", { beats: 2 + k * 0.7 });
  const r = (value - last) / d.minor;
  const steps = upto(d.minor, r, last);
  sc.set("dial", { node: node(last, steps) });
  const ones = sc.snap(
    r ? (
      <>
        Then count on the small marks by {d.minor}s: <B>{list(steps)}</B>.
      </>
    ) : (
      <>The needle is right on {last}.</>
    ),
    { beats: 1 + r * 0.6 }
  );
  // "1 kilogram", not "1 kilograms" (round 3, C3-46 + E3-46).
  const amt = `${value} ${plural(value, d.unit.slice(0, -1), d.unit)}`;
  sc.txt("ans", 170, 246, <Say size={18} color={VIOLET}>{amt}</Say>);
  const read = sc.snap(
    <>
      The needle is at {value}. <C>{amt}</C>.{o.mass ? " How heavy something is: its mass." : null}
    </>,
    { work: <C>{amt}</C> }
  );
  return { frames: sc.frames, at: { ask, labels, ones, read } };
}

/**
 * Which unit? Grams for light things, kilograms for heavy things, liters for how much a container holds.
 * `thing`: a first frame with only the thing's picture, so the unit can be picked without the rule card
 * (as on the Test; the card comes after a miss, C2-34). Without it, `thing` is the first card frame.
 * `o.kgTag: false` leaves off the bottle's "about 1 kilogram" (a Show me before "About how many
 * kilograms is the bottle?", E3-43). `o.big`: one more frame `est`, a big thing next to the bucket
 * (an estimate's Show me, C3-44); without it `est` is the `l` frame.
 */
export function unitsFrames(thing?: { icon: string; name: string }, o: { kgTag?: boolean; big?: { icon: string; name: string; about: string } } = {}): Built<"thing" | "g" | "kg" | "l" | "est"> {
  const sc = new Scene(340, 220);
  let thingF = 0;
  if (thing) {
    sc.txt("thing", 170, 50, <Pic size={72}>{thing.icon}</Pic>);
    thingF = sc.snap(`${thing.name[0].toUpperCase()}${thing.name.slice(1)}.`);
    sc.drop("thing");
  }
  sc.txt("clip", 60, 30, <Pic size={44}>📎</Pic>);
  sc.txt("clipT", 60, 90, <Say size={14}>about 1 gram</Say>);
  const g = sc.snap(
    <>
      A paper clip is about <B>1 gram</B>. Light things: <B>grams</B>.
    </>
  );
  sc.txt("bottle", 170, 30, <Pic size={44}>{BOTTLE}</Pic>);
  sc.txt("bottleT", 170, 90, <Say size={14}>holds 1 liter</Say>);
  const kgTag = o.kgTag !== false;
  if (kgTag) sc.txt("bottleK", 170, 108, <Say size={14}>about 1 kilogram</Say>);
  const kg = sc.snap(
    kgTag ? (
      <>
        A big bottle holds 1 liter of water. On a scale it is about <B>1 kilogram</B>. Heavy things: <B>kilograms</B>.
      </>
    ) : (
      <>
        A big bottle of water is heavy. Heavy things: <B>kilograms</B>.
      </>
    ),
    { beats: kgTag ? 3 : 2 }
  );
  sc.txt("pail", 280, 30, <Pic size={44}>{BUCKET}</Pic>);
  sc.txt("pailT", 280, 90, <Say size={14}>holds 10 liters</Say>);
  sc.txt("rule", 170, 146, <Say size={15} color={VIOLET}>How heavy? grams or kilograms.</Say>);
  sc.txt("rule2", 170, 170, <Say size={15} color={VIOLET}>How much it holds? liters.</Say>);
  const l = sc.snap(
    <>
      How much a bucket <C>holds</C>: <C>liters</C>. How <C>heavy</C> something is: grams or kilograms.
    </>
  );
  let est = l;
  if (o.big) {
    for (const id of ["clip", "clipT", "bottle", "bottleT", "bottleK", "rule", "rule2"]) if (sc.has(id)) sc.drop(id);
    sc.set("pail", { x: 80, ring: true });
    sc.set("pailT", { x: 80 });
    sc.txt("big", 250, 24, <Pic size={72}>{o.big.icon}</Pic>, { delay: 400 });
    sc.txt("bigT", 250, 110, <Say size={15} color={VIOLET}>{`holds ${o.big.about}`}</Say>, { delay: 1400 });
    est = sc.snap(
      <>
        A bucket holds 10 liters. {o.big.name[0].toUpperCase()}
        {o.big.name.slice(1)} holds much more: <C>{o.big.about}</C>.
      </>,
      { beats: 3 }
    );
  }
  return { frames: sc.frames, at: { thing: thing ? thingF : g, g, kg, l, est } };
}
