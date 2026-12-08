import { Scene } from "../../../shared/anim/StepFrameKit";
import { B, C, ORANGE, VIOLET, INK, Pic, Say, list, upto, plural, type Built } from "./kit";

/*
 * Unit 5 (scaled picture graphs and bar graphs) step pictures. Each picture
 * or square stands for 2, 5 or 10 (decision 8): read the key, then skip count
 * along the row. A half picture only when each picture is 2 or 10; a bar
 * between labels only halfway. Bars go across, like the tap board students
 * draw on. Each row keeps its own color; the counts are violet.
 */

export const ROW_COLORS = ["#2f7fb8", "#d98a1f", "#16a34a", "#db2777"];

/** A graph picture with its spoken name (E1-04: an emoji alone is silent). */
export interface Ico {
  icon: string;
  one: string;
  many: string;
}

/** "apple 🍎" in a sentence: the word is read aloud, the picture is seen. */
export const IcoWord = ({ ico, n = 1 }: { ico: Ico; n?: number }) => (
  <>
    {n === 1 ? ico.one : ico.many} <span aria-hidden>{ico.icon}</span>
  </>
);

export interface Row {
  name: string;
  /** Pictures (picture graph; may end in .5) or the value (bar graph). */
  n: number;
}

const LX = 56; // labels end here
const PX = 76; // first picture / bar starts here
const PW = 30; // a picture's width
const RH = 40; // row height

/** A picture graph. `who` is the row we count; `cmp` a 2nd row to compare (`fewer`: say "fewer"). */
export function pictureGraphFrames(rows: Row[], ico: Ico, key: number, what: string, who: number, o: { cmp?: number; fewer?: boolean } = {}): Built<"ask" | "key" | "count" | "total" | "cmp" | "more"> {
  const icon = ico.icon;
  const H = 46 + rows.length * RH + 56;
  const sc = new Scene(340, H);
  const y = (i: number) => 40 + i * RH;
  sc.txt("title", 170, 4, <Say size={15}>{what}</Say>);
  rows.forEach((r, i) => {
    sc.txt(`n${i}`, LX - 22, y(i) + 8, <Say size={14} color={ROW_COLORS[i % 4]}>{r.name}</Say>);
    const whole = Math.floor(r.n);
    for (let k = 0; k < whole; k++) sc.txt(`p${i}_${k}`, PX + k * PW + PW / 2, y(i), <Pic size={24}>{icon}</Pic>);
    if (r.n > whole) sc.txt(`p${i}_h`, PX + whole * PW + PW / 2, y(i), <Pic size={24} half>{icon}</Pic>);
  });
  const ky = 46 + rows.length * RH + 10;
  const keyText = (color?: string) => (
    <span data-tts-say={`Key: each ${ico.one} is ${key} votes`}>
      <Say size={15} color={color}>{`Key: ${icon} = ${key} votes`}</Say>
    </span>
  );
  sc.txt("key", 170, ky, keyText());
  const ask = sc.snap(`A picture graph: ${what}.`);
  sc.set("key", { ring: true, node: keyText(ORANGE) });
  const keyF = sc.snap(
    <>
      Read the key first. Each <IcoWord ico={ico} /> stands for <B>{key}</B>.
    </>
  );
  const countRow = (i: number, tag: string) => {
    const r = rows[i];
    const whole = Math.floor(r.n);
    const half = r.n > whole;
    for (let k = 0; k < whole; k++) sc.txt(`${tag}${k}`, PX + k * PW + PW / 2, y(i) + 27, <Say size={11} color={VIOLET}>{(k + 1) * key}</Say>, { delay: k * 600 });
    if (half) sc.txt(`${tag}h`, PX + whole * PW + PW / 2, y(i) + 27, <Say size={11} color={VIOLET}>{`+${key / 2}`}</Say>, { delay: whole * 600 });
    const total = whole * key + (half ? key / 2 : 0);
    const said = half ? `Count by ${key}s: ${list(upto(key, whole))}. Half a picture is ${key / 2} more: ${total}.` : `Count by ${key}s: ${list(upto(key, whole))}.`;
    return { total, said, beats: 1 + (whole + (half ? 1 : 0)) * 0.6 };
  };
  const c1 = countRow(who, "c");
  sc.set(`n${who}`, { ring: true });
  const count = sc.snap(`${rows[who].name}: ${c1.said}`, { beats: c1.beats });
  sc.txt("tot", 300, y(who) + 4, <Say size={16} color={VIOLET}>{c1.total}</Say>);
  const total = sc.snap(
    <>
      {rows[who].name}: <C>{c1.total}</C>.
    </>,
    { work: <C>{`${rows[who].name}: ${c1.total}`}</C> }
  );
  let cmp = total;
  let more = total;
  if (o.cmp !== undefined) {
    const c2 = countRow(o.cmp, "d");
    sc.set(`n${o.cmp}`, { ring: true });
    cmp = sc.snap(`${rows[o.cmp].name}: ${c2.said}`, { beats: c2.beats });
    sc.txt("tot2", 300, y(o.cmp) + 4, <Say size={16} color={VIOLET}>{c2.total}</Say>);
    const big = Math.max(c1.total, c2.total);
    const small = Math.min(c1.total, c2.total);
    more = sc.snap(
      <>
        {big} − {small} = <C>{big - small}</C> {o.fewer ? "fewer" : "more"}.
      </>,
      { work: <C>{`${big} − ${small} = ${big - small}`}</C> }
    );
  }
  return { frames: sc.frames, at: { ask, key: keyF, count, total, cmp, more } };
}

/**
 * "Does the row end with a whole picture or half a picture?" (U5 Check Q3, round 3, C3-41): the row
 * is drawn with only its whole pictures and a "?" spot, so the picture does not answer the question.
 * Count by the key along the whole pictures, then the half picture goes in the spot. No "+half"
 * label: how many half a picture is comes in the next question.
 */
export function halfEndFrames(name: string, whole: number, votes: number, ico: Ico, key: number, what: string): Built<"ask" | "count" | "half"> {
  const sc = new Scene(340, 46 + RH + 56);
  const y0 = 40;
  sc.txt("title", 170, 4, <Say size={15}>{what}</Say>);
  sc.txt("n0", LX - 22, y0 + 8, <Say size={14} color={ROW_COLORS[0]}>{name}</Say>);
  for (let k = 0; k < whole; k++) sc.txt(`p0_${k}`, PX + k * PW + PW / 2, y0, <Pic size={24}>{ico.icon}</Pic>);
  const spot = PX + whole * PW + PW / 2;
  sc.txt("q", spot, y0 - 2, <span style={{ display: "block", width: 26, height: 28, border: `2px dashed ${ORANGE}`, borderRadius: 6, textAlign: "center", lineHeight: "26px", fontWeight: 900, color: ORANGE }}>?</span>);
  const ky = 46 + RH + 10;
  sc.txt("key", 170, ky, <span data-tts-say={`Key: each ${ico.one} is ${key} votes`}><Say size={15}>{`Key: ${ico.icon} = ${key} votes`}</Say></span>);
  const ask = sc.snap(`${name} got ${votes} votes. How does the row end?`);
  for (let k = 0; k < whole; k++) sc.txt(`c${k}`, PX + k * PW + PW / 2, y0 + 27, <Say size={11} color={VIOLET}>{(k + 1) * key}</Say>, { delay: k * 600 });
  sc.set("n0", { ring: true });
  const count = sc.snap(`Count by ${key}s: ${list(upto(key, whole))}. ${votes} is past ${whole * key}, but not up to ${(whole + 1) * key}.`, { beats: 2 + whole * 0.6 });
  sc.drop("q");
  sc.txt(`p0_h`, spot, y0, <Pic size={24} half>{ico.icon}</Pic>, { ring: true });
  const half = sc.snap(<>Not a whole {ico.one} more. The row ends with <C>half a {ico.one}</C>.</>, { beats: 2 });
  return { frames: sc.frames, at: { ask, count, half } };
}

const CW = 24; // a square's width on a bar graph

/**
 * A bar graph (bars go across), each square = `scale`. `who`: the bar we read; `cmp`: a 2nd bar.
 * `two` (two steps, 3.MD.3, C1-03): put `who` and `cmp` together, then read bar `two` and compare
 * it with the total. `fewer`: say "fewer".
 */
export function barGraphFrames(rows: Row[], scale: number, what: string, who: number, o: { cmp?: number; two?: number; grow?: boolean; squares?: boolean; fewer?: boolean } = {}): Built<"ask" | "axis" | "read" | "value" | "cmp" | "sum" | "two" | "more"> {
  const max = Math.max(6, Math.ceil(Math.max(...rows.map((r) => r.n)) / scale) + 1);
  const H = 46 + rows.length * RH + 54;
  const sc = new Scene(Math.max(340, PX + max * CW + 44), H);
  const y = (i: number) => 40 + i * RH;
  const ax = 46 + rows.length * RH;
  sc.txt("title", 170, 4, <Say size={15}>{what}</Say>);
  for (let j = 0; j <= max; j++) {
    sc.put({ id: `gl${j}`, k: "cube", x: PX + j * CW, y: 36, w: 1, h: ax - 36, c: "#cbd5e1" });
    sc.txt(`ax${j}`, PX + j * CW, ax + 4, <Say size={11}>{j * scale}</Say>);
  }
  sc.put({ id: "axis", k: "cube", x: PX, y: ax, w: max * CW, h: 2, c: INK });
  rows.forEach((r, i) => {
    sc.txt(`n${i}`, LX - 22, y(i) + 8, <Say size={14} color={ROW_COLORS[i % 4]}>{r.name}</Say>);
    sc.put({ id: `bar${i}`, k: "cube", x: PX, y: y(i), w: o.grow ? 0 : (r.n / scale) * CW, h: RH - 12, c: ROW_COLORS[i % 4] });
  });
  const ask = sc.snap(`A bar graph: ${what}.`);
  if (o.grow) {
    rows.forEach((r, i) => sc.set(`bar${i}`, { w: (r.n / scale) * CW }));
  }
  for (let j = 1; j <= 3; j++) sc.set(`ax${j}`, { ring: true, node: <Say size={11} color={ORANGE}>{j * scale}</Say> });
  const axis = sc.snap(
    <>
      Each square is <B>{scale}</B>, not 1. The numbers count by {scale}s.
    </>
  );
  const readBar = (i: number) => {
    const v = rows[i].n;
    const k = Math.floor(v / scale);
    for (let j = 1; j <= k; j++) sc.set(`ax${j}`, { node: <Say size={11} color={ORANGE}>{j * scale}</Say>, delay: (j - 1) * 500 });
    sc.set(`bar${i}`, { ring: true });
    sc.set(`n${i}`, { ring: true });
    const half = v - k * scale;
    return { said: half ? `Count by ${scale}s: ${list(upto(scale, k))}. Then halfway to ${(k + 1) * scale}: ${v}.` : `Count by ${scale}s to the end of the bar: ${list(upto(scale, k))}.`, beats: 1 + k * 0.5 };
  };
  const r1 = readBar(who);
  const read = sc.snap(`${rows[who].name}: ${r1.said}`, { beats: r1.beats });
  sc.txt("val", PX + (rows[who].n / scale) * CW + 18, y(who) + 4, <Say size={15} color={VIOLET}>{rows[who].n}</Say>);
  // Whole squares and a half, never "3.5 squares" or "1 squares" (round 2, E2-31).
  const whole = Math.floor(rows[who].n / scale);
  const halfSq = rows[who].n % scale !== 0;
  const value = sc.snap(
    o.squares ? (
      <>
        {halfSq ? `${whole} whole ${plural(whole, "square", "squares")} and half a square. Each square is ${scale}.` : `${whole} ${plural(whole, "square", "squares")}, but each is ${scale}.`} {rows[who].name}: <C>{rows[who].n}</C>.
      </>
    ) : (
      <>
        {rows[who].name}: <C>{rows[who].n}</C>.
      </>
    ),
    { work: <C>{`${rows[who].name}: ${rows[who].n}`}</C> }
  );
  let cmp = value;
  let more = value;
  let sum = value;
  let two = value;
  if (o.cmp !== undefined) {
    const r2 = readBar(o.cmp);
    cmp = sc.snap(`${rows[o.cmp].name}: ${r2.said}`, { beats: r2.beats });
    sc.txt("val2", PX + (rows[o.cmp].n / scale) * CW + 18, y(o.cmp) + 4, <Say size={15} color={VIOLET}>{rows[o.cmp].n}</Say>);
    let a = rows[who].n;
    const b = rows[o.cmp].n;
    if (o.two !== undefined) {
      const c = rows[o.two].n;
      sc.txt("sum", 170, ax + 26, <Say size={15} color={VIOLET}>{`${rows[who].name} + ${rows[o.cmp].name} = ${a + b}`}</Say>);
      sum = sc.snap(
        <>
          Put them together: {a} + {b} = <C>{a + b}</C>.
        </>,
        { work: <C>{`${a} + ${b} = ${a + b}`}</C> }
      );
      const r3 = readBar(o.two);
      two = sc.snap(`${rows[o.two].name}: ${r3.said}`, { beats: r3.beats });
      sc.txt("val3", PX + (c / scale) * CW + 18, y(o.two) + 4, <Say size={15} color={VIOLET}>{c}</Say>);
      a = a + b;
      more = sc.snap(
        <>
          {Math.max(a, c)} − {Math.min(a, c)} = <C>{Math.abs(a - c)}</C> more.
        </>,
        { work: <C>{`${Math.max(a, c)} − ${Math.min(a, c)} = ${Math.abs(a - c)}`}</C> }
      );
    } else
      more = sc.snap(
        <>
          {Math.max(a, b)} − {Math.min(a, b)} = <C>{Math.abs(a - b)}</C> {o.fewer ? "fewer" : "more"}.
        </>,
        { work: <C>{`${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`}</C> }
      );
  }
  return { frames: sc.frames, at: { ask, axis, read, value, cmp, sum, two, more } };
}
