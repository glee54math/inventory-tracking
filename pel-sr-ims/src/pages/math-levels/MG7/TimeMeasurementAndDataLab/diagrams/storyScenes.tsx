import { Scene } from "../../../shared/anim/StepFrameKit";
import { A, B, C, BLUE, ORANGE, VIOLET, JUG, Pic, Say, list, upto, plural, type Built } from "./kit";

/** "1 liter", "3 liters" (every unit here ends in s; round 3, C3-46 + E3-46). */
const qty = (n: number, unit: string) => `${n} ${plural(n, unit.replace(/s$/, ""), unit)}`;

/*
 * Unit 4 (one-step word problems with mass and volume) step pictures.
 *   - Join / take away: a bar. Take away keeps both numbers and puts the red
 *     slash on the part taken (Mr. Lee's MG5 take-away rule); the jump starts
 *     at the known number (45 − 10 = 35, 35 − 8 = 27).
 *   - Equal groups: bags of the same mass, count by the mass.
 *   - Share equally (decision 1): "4 × ☐ = 20". Pour 1 liter in each jug and
 *     count by 4s; no ÷ sign.
 *   - Same units: grams and liters measure different things.
 * Blue = the amount we start with, orange = the part that joins or leaves,
 * violet = the answer.
 */

const X0 = 20;
const BW = 300;
const BY = 96;
const BH = 40;

/** A take-away bar: total, take `part` (red slash), jump 10s then the rest. */
export function takeFrames(total: number, part: number, unit: string, o: { icon?: string; volume?: boolean } = {}): Built<"ask" | "take" | "tens" | "ones" | "left"> {
  const sc = new Scene(340, 210);
  const per = BW / total;
  const keep = total - part;
  sc.put({ id: "bk", k: "cube", x: X0, y: BY, w: keep * per, h: BH, c: BLUE });
  sc.put({ id: "bp", k: "cube", x: X0 + keep * per, y: BY, w: part * per, h: BH, c: BLUE });
  sc.txt("tot", X0 + BW / 2, BY - 30, <Say size={16} color={BLUE}>{`${qty(total, unit)}`}</Say>);
  if (o.icon) sc.txt("ic", 300, 10, <Pic size={34}>{o.icon}</Pic>);
  const ask = sc.snap(
    <>
      Start with <A>{`${qty(total, unit)}`}</A>.
    </>
  );
  sc.set("bp", { c: ORANGE, slash: true });
  sc.txt("pt", X0 + keep * per + (part * per) / 2, BY + BH + 6, <Say size={15} color={ORANGE}>{`− ${part}`}</Say>);
  const take = sc.snap(
    <>
      Take away <B>{part}</B> {plural(part, unit.replace(/s$/, ""), unit)}: {total} − {part}.
    </>,
    { work: `${total} − ${part}` }
  );
  const tens = Math.floor(part / 10) * 10;
  const ones = part - tens;
  const t1 = sc.snap(tens ? `Start at ${total}. Take away ${tens}: ${total} − ${tens} = ${total - tens}.` : `Start at ${total}.`, { work: tens ? `${total} − ${tens} = ${total - tens}` : undefined });
  const t2 = sc.snap(ones ? `Then take away ${ones}: ${total - tens} − ${ones} = ${keep}.` : `${total - tens} is left.`, { work: ones ? `${total - tens} − ${ones} = ${keep}` : undefined });
  sc.txt("lf", X0 + (keep * per) / 2, BY + BH + 6, <Say size={16} color={VIOLET}>{`${qty(keep, unit)}`}</Say>);
  const left = sc.snap(
    <>
      <C>{`${qty(keep, unit)}`}</C> {keep === 1 ? "is" : "are"} left.{o.volume ? " How much water there is: its liquid volume." : null}
    </>,
    { beats: o.volume ? 3 : undefined, work: <C>{`${total} − ${part} = ${keep}`}</C> }
  );
  return { frames: sc.frames, at: { ask, take, tens: t1, ones: t2, left } };
}

/** A join bar: a + b. */
export function joinFrames(a: number, b: number, unit: string, o: { icon?: string } = {}): Built<"ask" | "join" | "sum"> {
  const sc = new Scene(340, 210);
  const per = BW / (a + b);
  sc.put({ id: "ba", k: "cube", x: X0, y: BY, w: a * per, h: BH, c: BLUE });
  sc.txt("la", X0 + (a * per) / 2, BY + BH + 6, <Say size={15} color={BLUE}>{`${qty(a, unit)}`}</Say>);
  if (o.icon) sc.txt("ic", 300, 10, <Pic size={34}>{o.icon}</Pic>);
  const ask = sc.snap(
    <>
      Start with <A>{`${qty(a, unit)}`}</A>.
    </>
  );
  sc.put({ id: "bb", k: "cube", x: X0 + a * per, y: BY, w: b * per, h: BH, c: ORANGE });
  sc.txt("lb", X0 + a * per + (b * per) / 2, BY + BH + 6, <Say size={15} color={ORANGE}>{`+ ${b}`}</Say>);
  const join = sc.snap(
    <>
      <B>{b}</B> more {plural(b, unit.replace(/s$/, ""), unit)} {b === 1 ? "joins" : "join"}. Put together: {a} + {b}.
    </>,
    { work: `${a} + ${b}` }
  );
  sc.txt("tot", X0 + BW / 2, BY - 30, <Say size={16} color={VIOLET}>{`${qty(a + b, unit)}`}</Say>);
  const sum = sc.snap(
    <>
      {a} + {b} = <C>{`${qty(a + b, unit)}`}</C>.
    </>,
    { work: <C>{`${a} + ${b} = ${a + b}`}</C> }
  );
  return { frames: sc.frames, at: { ask, join, sum } };
}

/** n bags (or jugs) of `each`: count by `each`. */
export function groupsFrames(n: number, each: number, unit: string, icon = "🛍️"): Built<"ask" | "count" | "total"> {
  const sc = new Scene(340, 200);
  const gap = Math.min(60, 300 / n);
  const x = (i: number) => 20 + gap / 2 + i * gap;
  for (let i = 0; i < n; i++) {
    sc.txt(`g${i}`, x(i), 40, <Pic size={Math.min(34, gap - 6)}>{icon}</Pic>);
    sc.txt(`e${i}`, x(i), 82, <Say size={12} color={ORANGE}>{`${each}`}</Say>);
  }
  sc.txt("u", 170, 8, <Say size={13} color={ORANGE}>{`${qty(each, unit)} each`}</Say>);
  const ask = sc.snap(
    <>
      {n} {icon === JUG ? "jugs" : "bags"}. <B>{`${qty(each, unit)}`}</B> in each.
    </>
  );
  for (let i = 0; i < n; i++) sc.txt(`c${i}`, x(i), 112, <Say size={14} color={VIOLET}>{(i + 1) * each}</Say>, { delay: i * 600 });
  const count = sc.snap(`Equal groups. Count by ${each}s, one number for each: ${list(upto(each, n))}.`, { beats: 1 + n * 0.6, work: `${n} × ${each}` });
  sc.txt("tot", 170, 150, <Say size={18} color={VIOLET}>{`${n} × ${each} = ${qty(n * each, unit)}`}</Say>);
  const total = sc.snap(
    <>
      {n} × {each} = <C>{`${qty(n * each, unit)}`}</C>.
    </>,
    { work: <C>{`${n} × ${each} = ${n * each}`}</C> }
  );
  return { frames: sc.frames, at: { ask, count, total } };
}

/**
 * Share `total` liters into n jugs: pour 1 in each, count by n; "n × ☐ = total".
 * `quiet` (Practice and the Check, Mr. Lee 2026-12-07, grade 3 and up): no "n × ☐ = total" on the
 * stage until the answer, so the student finds the equation from the story. The Watch keeps it (the model).
 */
export function shareFrames(n: number, total: number, unit: string, o: { quiet?: boolean } = {}): Built<"ask" | "pour" | "count" | "each"> {
  const sc = new Scene(340, 210);
  const each = total / n;
  const gap = Math.min(64, 300 / n);
  const x = (i: number) => 20 + gap / 2 + i * gap;
  for (let i = 0; i < n; i++) {
    sc.txt(`j${i}`, x(i), 44, <Pic size={Math.min(34, gap - 6)}>{JUG}</Pic>);
    sc.txt(`n${i}`, x(i), 86, <Say size={14} color={ORANGE}>0</Say>);
  }
  if (!o.quiet) sc.txt("eq", 170, 6, <Say size={17}>{`${n} × ☐ = ${total}`}</Say>);
  const ask = sc.snap(
    <>
      Pour <A>{`${qty(total, unit)}`}</A> into {n} jugs, the same amount in each. {n} × ☐ = {total}.
    </>
  );
  for (let i = 0; i < n; i++) sc.set(`n${i}`, { node: <Say size={14} color={ORANGE}>1</Say> });
  sc.txt("r1", 170, 124, <Say size={14}>{`1 in each jug: ${qty(n, unit)}`}</Say>);
  const pour = sc.snap(`Pour 1 ${unit === "liters" ? "liter" : "kilogram"} in each jug. That is ${qty(n, unit)}.`);
  sc.drop("r1");
  for (let i = 0; i < n; i++) sc.set(`n${i}`, { node: <Say size={14} color={ORANGE}>{each}</Say> });
  const counts = upto(n, each);
  sc.txt("cnt", 170, 124, <Say size={14} color={VIOLET}>{list(counts)}</Say>);
  const count = sc.snap(`Count by ${n}s to ${total}: ${list(counts)}. You said ${each} numbers. Each jug gets ${qty(each, unit)}.`, { beats: 1 + each * 0.6 });
  sc.txt("eq", 170, 6, <Say size={17} color={VIOLET}>{`${n} × ${each} = ${total}`}</Say>);
  const eachF = sc.snap(
    <>
      {n} × <C>{each}</C> = {total}. <C>{`${qty(each, unit)}`}</C> in each jug.
    </>,
    { work: <C>{`${n} × ${each} = ${total}`}</C> }
  );
  return { frames: sc.frames, at: { ask, pour, count, each: eachF } };
}

/**
 * Compare two amounts (C1-04): two bars. Start at the smaller one (the known number) and jump up to
 * the bigger one; the jump is the difference.
 */
export function compareFrames(big: number, small: number, unit: string, names: [string, string], icons: [string, string]): Built<"ask" | "jump" | "diff"> {
  const sc = new Scene(340, 230);
  const per = (BW - 40) / big;
  const XL = X0 + 40;
  sc.txt("i0", X0 + 14, 46, <Pic size={28}>{icons[0]}</Pic>);
  sc.txt("i1", X0 + 14, 132, <Pic size={28}>{icons[1]}</Pic>);
  sc.put({ id: "b0", k: "cube", x: XL, y: 48, w: big * per, h: 34, c: BLUE });
  sc.put({ id: "b1", k: "cube", x: XL, y: 134, w: small * per, h: 34, c: BLUE });
  sc.txt("l0", XL + (big * per) / 2, 22, <Say size={14} color={BLUE}>{`${names[0]}: ${qty(big, unit)}`}</Say>);
  sc.txt("l1", XL + (small * per) / 2, 176, <Say size={14} color={BLUE}>{`${names[1]}: ${qty(small, unit)}`}</Say>);
  const ask = sc.snap(`${names[0]}: ${qty(big, unit)}. ${names[1]}: ${qty(small, unit)}.`);
  sc.put({ id: "bj", k: "cube", x: XL + small * per, y: 134, w: (big - small) * per, h: 34, c: ORANGE });
  sc.txt("lj", XL + small * per + ((big - small) * per) / 2, 108, <Say size={15} color={ORANGE}>?</Say>);
  const jump = sc.snap(
    <>
      Start at the smaller one, <A>{small}</A>. Jump up to {big}. {small} + ☐ = {big}.
    </>,
    { work: `${small} + ☐ = ${big}` }
  );
  sc.set("lj", { node: <Say size={16} color={VIOLET}>{big - small}</Say> });
  const diff = sc.snap(
    <>
      The jump is <C>{`${qty(big - small, unit)}`}</C>. {big} − {small} = {big - small}.
    </>,
    { work: <C>{`${big} − ${small} = ${big - small}`}</C> }
  );
  return { frames: sc.frames, at: { ask, jump, diff } };
}

/** Same units? grams and liters measure different things. `then`: one more frame with two amounts in the same unit, added (C1-16). */
export function unitsTrapFrames(a: number, au: string, aIcon: string, b: number, bu: string, bIcon: string, then?: { a: number; b: number; unit: string; icons: [string, string] }): Built<"ask" | "units" | "why" | "same"> {
  const sc = new Scene(340, 190);
  sc.txt("ia", 90, 20, <Pic size={44}>{aIcon}</Pic>);
  sc.txt("la", 90, 80, <Say size={16} color={BLUE}>{`${qty(a, au)}`}</Say>);
  sc.txt("ib", 250, 20, <Pic size={44}>{bIcon}</Pic>);
  sc.txt("lb", 250, 80, <Say size={16} color={ORANGE}>{`${qty(b, bu)}`}</Say>);
  const ask = sc.snap(`${qty(a, au)} and ${qty(b, bu)}.`);
  const same = au === bu;
  sc.set("la", { ring: true });
  sc.set("lb", { ring: true });
  // "How much it holds" is kept for containers (Unit 3); here the liters are milk, water or juice (round 2, E2-34).
  const LITERS = "Liters tell how much milk, water or juice";
  const units = sc.snap(same ? `Both are ${au}. The same unit.` : `${au === "grams" || au === "kilograms" ? "Grams and kilograms tell how heavy" : LITERS}. ${bu === "liters" ? LITERS : "Grams and kilograms tell how heavy"}.`);
  sc.txt("why", 170, 130, <Say size={16} color={VIOLET}>{same ? `${a} + ${b} = ${qty(a + b, au)}` : "Different units: do not add."}</Say>);
  const why = sc.snap(same ? `Same unit: add them. ${a} + ${b} = ${qty(a + b, au)}.` : "They measure different things. We cannot add them.");
  let sameF = why;
  if (then) {
    sc.set("ia", { node: <Pic size={44}>{then.icons[0]}</Pic> });
    sc.set("ib", { node: <Pic size={44}>{then.icons[1]}</Pic> });
    sc.set("la", { node: <Say size={16} color={BLUE}>{`${qty(then.a, then.unit)}`}</Say> });
    sc.set("lb", { node: <Say size={16} color={ORANGE}>{`${qty(then.b, then.unit)}`}</Say> });
    sc.set("why", { node: <Say size={16} color={VIOLET}>{`${then.a} + ${then.b} = ${qty(then.a + then.b, then.unit)}`}</Say> });
    sameF = sc.snap(`Now ${qty(then.a, then.unit)} and ${qty(then.b, then.unit)}. The same unit: add them. ${qty(then.a + then.b, then.unit)}.`, { beats: 3 });
  }
  return { frames: sc.frames, at: { ask, units, why, same: sameF } };
}
