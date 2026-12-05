import type { ReactNode } from "react";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { A, B, C, BLUE, ORANGE, VIOLET, ArcNode, BarLabel, NL_PAD, NumberLineNode, Say } from "./mmd";
import type { Built } from "./scenesLength";

/*
 * Unit 3 (length stories and the number line) step-by-step pictures.
 * Decision 6: jump the tens, then the ones, from the number you know, with the
 * same number sentence the student already writes when adding and subtracting.
 * Decision 1: in a cut-off story the whole bar is the starting length; the cut
 * part is INSIDE it (red slash, both numbers shown), and what is left is the rest.
 */

const nl = (sc: Scene, min: number, max: number, x0: number, y: number, extra: number[] = []) => {
  const px = Math.min(10, 300 / (max - min));
  sc.txt("nl", x0 + ((max - min) * px + NL_PAD * 2) / 2, y, <NumberLineNode min={min} max={max} px={px} extra={extra} />, { w: (max - min) * px + NL_PAD * 2 });
  return (v: number) => x0 + NL_PAD + (v - min) * px;
};
const small = (v: ReactNode, color?: string) => <Say size={13} color={color}>{v}</Say>;
/** "1 ten", "2 tens", "1 one", "5 ones" (round 1 MME1-03). */
export const tensWord = (t: number) => `${t} ${t === 1 ? "ten" : "tens"}`;
export const onesWord = (o: number) => `${o} ${o === 1 ? "one" : "ones"}`;

/** A bar with a label (cube + txt). */
function bar(sc: Scene, id: string, x: number, y: number, w: number, color: string, label: ReactNode, h = 24) {
  sc.put({ id, k: "cube", x, y, w, h, c: color });
  sc.txt(`${id}L`, x + w / 2, y + h / 2 - 8, <BarLabel>{label}</BarLabel>, { w });
}

/** Jumps from `from` by `size` (tens as separate steps, ones in one step), along the line `pos`. */
function jumper(sc: Scene, pos: (v: number) => number, ly: number, from: number, sign: 1 | -1) {
  let v = from;
  let k = 0;
  return {
    get v() {
      return v;
    },
    jump(size: number, delay = 0, label = true) {
      const to = v + sign * size;
      const x1 = pos(Math.min(v, to));
      const w = Math.abs(pos(to) - pos(v));
      sc.txt(`j${k}`, x1 + w / 2, ly - 12, <ArcNode w={w} color={ORANGE} />, { w, delay });
      if (label) sc.txt(`jl${k}`, x1 + w / 2, ly - 32, small(`${sign > 0 ? "+" : "−"}${size}`, ORANGE), { delay });
      k++;
      v = to;
      return v;
    },
  };
}

export type LineSteps = "story" | "eq" | "start" | "split" | "tens" | "ones" | "answer";

/**
 * Jumps on the number line for a + b (join) or a − b (cut): start at a, the
 * tens of b one jump at a time, then the ones. `at.tens` is the FIRST ten
 * jump; `tensEnd` the last. `bars` draws the story's bars above the line.
 */
function jumpsFrom(sc: Scene, pos: (v: number) => number, ly: number, a: number, b: number, sign: 1 | -1, marks: number[]) {
  const tens = Math.floor(b / 10);
  const ones = b % 10;
  const J = jumper(sc, pos, ly, a, sign);
  const steps: number[] = [];
  const landed: number[] = [];
  for (let t = 0; t < tens; t++) {
    const v = J.jump(10);
    sc.put({ id: "dot", k: "dot", x: pos(v) - 9, y: ly + 1, w: 18 });
    // A ten already has its number under the line (round 1 MMC1-24: no "40" twice).
    if (!marks.includes(v) && v % 10 !== 0) sc.txt(`lt${t}`, pos(v), ly + 36, small(v));
    landed.push(v);
    steps.push(sc.snap(`${sign > 0 ? "Jump" : "Jump back"} 10: ${v}.`));
  }
  const seq: number[] = [];
  for (let o = 0; o < ones; o++) seq.push(J.jump(1, o * 700, false));
  let onesStep = steps[steps.length - 1] ?? -1;
  if (ones > 0) {
    sc.set("dot", { x: pos(J.v) - 9, delay: Math.max(0, (ones - 1) * 700) });
    sc.txt("lo", pos(J.v), ly + 36, small(<C>{J.v}</C>), { delay: ones * 700 });
    onesStep = sc.snap(`${sign > 0 ? "Jump" : "Jump back"} ${onesWord(ones)}: ${seq.join(", ")}.`);
  }
  return { tensSteps: steps, onesStep, end: J.v, landed };
}

/** "Put together": two ribbons end to end, then a + b on the number line (tens, then ones). */
export function joinFrames(a: number, b: number, story: ReactNode, unit = "centimeters"): Built<LineSteps | "tensEnd"> {
  const sc = new Scene(336, 204);
  const min = Math.floor(a / 10) * 10;
  const max = Math.ceil((a + b) / 10) * 10;
  const ly = 136;
  const s = Math.min(4, 300 / (a + b));
  bar(sc, "ba", 12, 8, a * s, BLUE, `${a}`);
  bar(sc, "bb", 12 + a * s + 20, 44, b * s, ORANGE, `${b}`);
  const pos = nl(sc, min, max, 4, ly, [a]);
  const story_ = sc.snap(story);
  sc.set("bb", { x: 12 + a * s, y: 8 });
  sc.set("bbL", { x: 12 + a * s + (b * s) / 2, y: 8 + 4 });
  const eq = sc.snap("Put them end to end.", {
    work: (
      <>
        <A>{a}</A> + <B>{b}</B> = ☐
      </>
    ),
  });
  sc.put({ id: "dot", k: "dot", x: pos(a) - 9, y: ly + 1, w: 18, ring: true });
  const start = sc.snap(
    <>
      Start at <A>{a}</A> on the number line.
    </>
  );
  const tens = Math.floor(b / 10);
  const ones = b % 10;
  const split = sc.snap(
    <>
      <B>{b}</B> is <B>{tensWord(tens)}</B> and <B>{onesWord(ones)}</B>.
    </>,
    {
      work: (
        <>
          <B>{b}</B> = <B>{tens * 10}</B> + <B>{ones}</B>
        </>
      ),
    }
  );
  const J = jumpsFrom(sc, pos, ly, a, b, 1, [a]);
  sc.txt("tot", 12 + ((a + b) * s) / 2, 36, small(<C>{`← ${a + b} ${unit} →`}</C>));
  const answer = sc.snap(
    <>
      {a} + {b} = <C>{a + b}</C>. Now it is <C>{`${a + b} ${unit}`}</C> long.
    </>,
    {
      work: (
        <>
          <A>{a}</A> + <B>{b}</B> = <C>{a + b}</C>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: { story: story_, eq, start, split, tens: J.tensSteps[0] ?? split, tensEnd: J.tensSteps[J.tensSteps.length - 1] ?? split, ones: J.onesStep, answer } };
}

/**
 * "Cut off" (decision 1): the whole bar is a long; the cut part b is the right
 * end of the SAME bar (orange, red slash), "a" over the whole bar and "b" on
 * the cut part. Then a − b on the number line: back the tens, then the ones.
 */
export function cutFrames(a: number, b: number, who = "Max", thing = "rope", unit = "inches"): Built<LineSteps | "tensEnd" | "parts"> {
  const sc = new Scene(336, 210);
  const min = Math.floor((a - b) / 10) * 10;
  const max = Math.ceil(a / 10) * 10;
  const ly = 142;
  const s = Math.min(4.4, 300 / a);
  const L = 12;
  const y = 30;
  sc.put({ id: "ba", k: "cube", x: L, y, w: a * s, h: 26, c: BLUE });
  sc.txt("whole", L + (a * s) / 2, 6, small(<A>{`← ${a} ${unit} →`}</A>));
  const pos = nl(sc, min, max, 4, ly, [a]);
  const story = sc.snap(
    <>
      A {thing} is <A>{a}</A> {unit} long. {who} cuts off <B>{b}</B> {unit}.
    </>
  );
  sc.put({ id: "bb", k: "cube", x: L + (a - b) * s, y, w: b * s, h: 26, c: ORANGE });
  sc.txt("bbL", L + (a - b) * s + (b * s) / 2, y + 5, <BarLabel>{b}</BarLabel>, { w: b * s });
  const part = sc.snap(
    <>
      The <B>{b}</B> is part of the {a}.
    </>
  );
  sc.set("bb", { slash: true });
  const eq = sc.snap(`${who} cuts off this part.`, {
    work: (
      <>
        <A>{a}</A> − <B>{b}</B> = ☐
      </>
    ),
  });
  sc.put({ id: "dot", k: "dot", x: pos(a) - 9, y: ly + 1, w: 18, ring: true });
  const start = sc.snap(
    <>
      Start at <A>{a}</A>. Jump back.
    </>
  );
  const tens = Math.floor(b / 10);
  const ones = b % 10;
  const split = sc.snap(
    <>
      <B>{b}</B> is <B>{tensWord(tens)}</B> and <B>{onesWord(ones)}</B>.
    </>,
    {
      work: (
        <>
          <B>{b}</B> = <B>{tens * 10}</B> + <B>{ones}</B>
        </>
      ),
    }
  );
  const J = jumpsFrom(sc, pos, ly, a, b, -1, [a]);
  sc.txt("left", L + ((a - b) * s) / 2, y + 5, <BarLabel>{`${a - b} left`}</BarLabel>, { w: (a - b) * s });
  const answer = sc.snap(
    <>
      {a} − {b} = <C>{a - b}</C>. <C>{`${a - b} ${unit}`}</C> are left.
    </>,
    {
      work: (
        <>
          <A>{a}</A> − <B>{b}</B> = <C>{a - b}</C>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: { story, parts: part, eq, start, split, tens: J.tensSteps[0] ?? split, tensEnd: J.tensSteps[J.tensSteps.length - 1] ?? split, ones: J.onesStep, answer } };
}

/**
 * "What was there first?": ? at the start; the part used (slashed) and the
 * part left make the whole. Put the parts back together: left + used.
 */
export function startUnknownFrames(left: number, used: number, who = "Jen", unit = "inches"): Built<LineSteps | "parts" | "tensEnd"> {
  const sc = new Scene(336, 210);
  const s = Math.min(6, 300 / (left + used));
  const ly = 142;
  const min = Math.floor(left / 10) * 10;
  const max = Math.ceil((left + used) / 10) * 10;
  bar(sc, "ba", 12, 34, left * s, BLUE, `${left} left`, 26);
  sc.put({ id: "bb", k: "cube", x: 12 + left * s, y: 34, w: used * s, h: 26, c: ORANGE, slash: true });
  sc.txt("bbL", 12 + left * s + (used * s) / 2, 39, <BarLabel>{`${used} used`}</BarLabel>, { w: used * s });
  sc.txt("q", 12 + ((left + used) * s) / 2, 6, <Say size={18} color={VIOLET}>← ? →</Say>);
  const pos = nl(sc, min, max, 4, ly, [left]);
  const story = sc.snap(
    <>
      {who} had some ribbon. She used <B>{used}</B> {unit}. <A>{left}</A> {unit} are left. How much did she have at first?
    </>
  );
  const parts = sc.snap(
    <>
      The part <A>left</A> and the part <B>used</B> make the whole ribbon.
    </>
  );
  const eq = sc.snap("Put them back together. Add.", {
    work: (
      <>
        <A>{left}</A> + <B>{used}</B> = ☐
      </>
    ),
  });
  sc.put({ id: "dot", k: "dot", x: pos(left) - 9, y: ly + 1, w: 18, ring: true });
  const start = sc.snap(
    <>
      Start at <A>{left}</A>.
    </>
  );
  const J = jumpsFrom(sc, pos, ly, left, used, 1, [left]);
  sc.set("q", { node: <Say size={18} color={VIOLET}>{`← ${left + used} →`}</Say> });
  const answer = sc.snap(
    <>
      She had <C>{`${left + used} ${unit}`}</C> at first.
    </>,
    {
      work: (
        <>
          <A>{left}</A> + <B>{used}</B> = <C>{left + used}</C>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: { story, parts, eq, start, split: start, tens: J.tensSteps[0] ?? start, tensEnd: J.tensSteps[J.tensSteps.length - 1] ?? start, ones: J.onesStep, answer } };
}

/**
 * "How much longer?" story: two bars lined up on the left; the extra part of
 * the longer bar is the "?". Then a − b on the number line (back the tens,
 * then the ones), the same jumps as a cut-off story.
 */
export function compareFrames(a: number, b: number, na = "rope", nb = "string", unit = "inches"): Built<LineSteps | "parts" | "tensEnd"> {
  const sc = new Scene(336, 214);
  const s = Math.min(4.4, 300 / a);
  const ly = 146;
  const min = Math.floor((a - b) / 10) * 10;
  const max = Math.ceil(a / 10) * 10;
  bar(sc, "ba", 12, 8, a * s, BLUE, `${na} ${a}`);
  bar(sc, "bb", 12, 42, b * s, ORANGE, `${nb} ${b}`);
  const pos = nl(sc, min, max, 4, ly, [a]);
  const story = sc.snap(
    <>
      The {na} is <A>{a}</A> {unit}. The {nb} is <B>{b}</B> {unit}. How much longer is the {na}?
    </>
  );
  sc.put({ id: "ex", k: "slot", x: 12 + b * s, y: 42, w: (a - b) * s, h: 24, c: VIOLET });
  sc.txt("exL", 12 + b * s + ((a - b) * s) / 2, 46, <Say size={14} color={VIOLET}>?</Say>, { w: (a - b) * s });
  const parts = sc.snap(
    <>
      The <C>extra part</C> is how much longer.
    </>
  );
  const eq = sc.snap("Start with the longer. Take away the shorter.", {
    work: (
      <>
        <A>{a}</A> − <B>{b}</B> = ☐
      </>
    ),
  });
  sc.put({ id: "dot", k: "dot", x: pos(a) - 9, y: ly + 1, w: 18, ring: true });
  const start = sc.snap(
    <>
      Start at <A>{a}</A>. Jump back.
    </>
  );
  const tens = Math.floor(b / 10);
  const ones = b % 10;
  const split = sc.snap(
    <>
      <B>{b}</B> is <B>{tensWord(tens)}</B> and <B>{onesWord(ones)}</B>.
    </>,
    {
      work: (
        <>
          <B>{b}</B> = <B>{tens * 10}</B> + <B>{ones}</B>
        </>
      ),
    }
  );
  const J = jumpsFrom(sc, pos, ly, a, b, -1, [a]);
  sc.set("exL", { node: <Say size={14} color={VIOLET}>{a - b}</Say> });
  const answer = sc.snap(
    <>
      {a} − {b} = <C>{a - b}</C>. The {na} is <C>{`${a - b} ${unit}`}</C> longer.
    </>,
    {
      work: (
        <>
          <A>{a}</A> − <B>{b}</B> = <C>{a - b}</C>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: { story, parts, eq, start, split, tens: J.tensSteps[0] ?? split, tensEnd: J.tensSteps[J.tensSteps.length - 1] ?? split, ones: J.onesStep, answer } };
}

/**
 * A dot on a 0–100 line with only 0, 50 and 100 written: count the big marks
 * by 10s to read it (round 1 MMC1-16: the dot may sit on a small middle mark,
 * a five: "30 and 5 more is 35"), then jump back by tens (and a 5).
 */
export function readLineFrames(at: number, back: number): Built<"ask" | "count" | "five" | "read" | "jumps" | "land"> {
  const sc = new Scene(336, 120);
  const ly = 60;
  const px = 3;
  sc.txt("nl", 4 + (100 * px + NL_PAD * 2) / 2, ly, <NumberLineNode min={0} max={100} px={px} only={[0, 50, 100]} />, { w: 100 * px + NL_PAD * 2 });
  const pos = (v: number) => 4 + NL_PAD + v * px;
  sc.put({ id: "dot", k: "dot", x: pos(at) - 9, y: ly + 1, w: 18 });
  const ask = sc.snap("What number is at the dot?");
  const tens = Math.floor(at / 10);
  const list = Array.from({ length: tens }, (_, k) => (k + 1) * 10).join(", ");
  for (let k = 1; k <= tens; k++) sc.txt(`c${k}`, pos(k * 10), ly - 22, small(k * 10, BLUE), { delay: (k - 1) * 600 });
  const count = sc.snap(`Count the big marks by 10s: ${list}.`, { speak: `Count the big marks by tens: ${list}.` });
  let five = count;
  if (at % 10 === 5) {
    sc.txt("c5", pos(at), ly - 22, small(at, VIOLET));
    five = sc.snap(`The small mark is halfway to the next ten. ${tens * 10} and 5 more is ${at}.`);
  }
  const read = sc.snap(
    <>
      The dot is at <A>{at}</A>.
    </>
  );
  for (let k = 1; k <= tens; k++) sc.drop(`c${k}`);
  sc.drop("c5");
  let v = at;
  const landed: number[] = [];
  const hops = [...Array.from({ length: Math.floor(back / 10) }, () => 10), ...(back % 10 ? [back % 10] : [])];
  hops.forEach((size, k) => {
    const to = v - size;
    sc.txt(`j${k}`, (pos(v) + pos(to)) / 2, ly - 12, <ArcNode w={pos(v) - pos(to)} color={ORANGE} />, { delay: k * 800 });
    v = to;
    landed.push(v);
  });
  sc.set("dot", { x: pos(v) - 9, delay: Math.max(0, (hops.length - 1) * 800) });
  const jumps = sc.snap(`Jump back ${back}: ${landed.join(", ")}.`);
  sc.txt("land", pos(v), ly + 21, small(<C>{v}</C>));
  const land = sc.snap(
    <>
      {at} − {back} = <C>{v}</C>.
    </>,
    {
      work: (
        <>
          {at} − {back} = <C>{v}</C>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: { ask, count, five, read, jumps, land } };
}

/** A number-line draw for "What number is at the dot?" (tens or fives) and a jump back that stays at 5 or more. */
export function readLineDraw(): { at: number; back: number } {
  // Round 3 MMC3-08: never land on the jump's own number (60, jump back 30), so typing it isn't right.
  for (;;) {
    const d = readLineDrawOnce();
    if (d.at !== 2 * d.back) return d;
  }
}
function readLineDrawOnce(): { at: number; back: number } {
  if (Math.random() < 0.5) {
    const at = 10 * (3 + Math.floor(Math.random() * 7));
    return { at, back: 10 * (1 + Math.floor(Math.random() * (at / 10 - 1))) };
  }
  const at = 10 * (3 + Math.floor(Math.random() * 7)) + 5;
  const back = 10 * (1 + Math.floor(Math.random() * (Math.floor(at / 10) - 1))) + (Math.random() < 0.5 ? 5 : 0);
  return { at, back };
}

/**
 * A missing part (round 1 MMC1-03 / MMC1-17): the whole length now and one
 * part are known; take the known part away to find the other one. "Zoe had
 * some ribbon. She got 18 more inches. Now she has 42." (`unknownFirst`: the
 * missing part was there first) or "Tia had 35 cm. Now she has 59. How much
 * did she get?" (the missing part came second). Then whole − known on the
 * number line: back the tens, then the ones.
 */
export function missingPartFrames(
  whole: number,
  known: number,
  story: ReactNode,
  o: { unknownFirst: boolean; knownLabel: string; unit?: string; answerCap: ReactNode }
): Built<LineSteps | "tensEnd" | "parts"> {
  const unit = o.unit ?? "inches";
  const sc = new Scene(336, 210);
  const min = Math.floor((whole - known) / 10) * 10;
  const max = Math.ceil(whole / 10) * 10;
  const ly = 142;
  const s = Math.min(4.4, 300 / whole);
  const L = 12;
  const y = 30;
  const kx = o.unknownFirst ? L + (whole - known) * s : L;
  const ux = o.unknownFirst ? L : L + known * s;
  sc.put({ id: "bk", k: "cube", x: kx, y, w: known * s, h: 26, c: ORANGE });
  sc.txt("bkL", kx + (known * s) / 2, y + 5, <BarLabel>{`${known} ${o.knownLabel}`}</BarLabel>, { w: known * s });
  sc.put({ id: "q", k: "slot", x: ux, y, w: (whole - known) * s, h: 26, c: VIOLET });
  sc.txt("qL", ux + ((whole - known) * s) / 2, y + 4, <Say size={16} color={VIOLET}>?</Say>, { w: (whole - known) * s });
  sc.txt("whole", L + (whole * s) / 2, 6, small(<A>{`← ${whole} ${unit} now →`}</A>));
  const pos = nl(sc, min, max, 4, ly, [whole]);
  const story_ = sc.snap(story);
  const parts = sc.snap(
    <>
      The <B>{known}</B> and the <C>?</C> make the <A>{whole}</A>.
    </>
  );
  const eq = sc.snap("Take away the part you know.", {
    work: (
      <>
        <A>{whole}</A> − <B>{known}</B> = ☐
      </>
    ),
  });
  sc.put({ id: "dot", k: "dot", x: pos(whole) - 9, y: ly + 1, w: 18, ring: true });
  const start = sc.snap(
    <>
      Start at <A>{whole}</A>. Jump back.
    </>
  );
  const tens = Math.floor(known / 10);
  const ones = known % 10;
  const split = sc.snap(
    <>
      <B>{known}</B> is <B>{tensWord(tens)}</B> and <B>{onesWord(ones)}</B>.
    </>,
    {
      work: (
        <>
          <B>{known}</B> = <B>{tens * 10}</B> + <B>{ones}</B>
        </>
      ),
    }
  );
  const J = jumpsFrom(sc, pos, ly, whole, known, -1, [whole]);
  sc.set("qL", { node: <Say size={15} color={VIOLET}>{whole - known}</Say> });
  const answer = sc.snap(o.answerCap, {
    work: (
      <>
        <A>{whole}</A> − <B>{known}</B> = <C>{whole - known}</C>
      </>
    ),
  });
  return { frames: sc.frames, at: { story: story_, parts, eq, start, split, tens: J.tensSteps[0] ?? split, tensEnd: J.tensSteps[J.tensSteps.length - 1] ?? split, ones: J.onesStep, answer } };
}

/** "Now you try": one still picture of start ± jump (tens, then ones) with every landing written. */
export function tryJumpFrames(start: number, jump: number, sign: 1 | -1) {
  const sc = new Scene(336, 110);
  const end = start + sign * jump;
  const lo = Math.max(0, Math.floor(Math.min(start, end) / 10) * 10);
  const hi = Math.min(100, Math.max(lo + 10, Math.ceil(Math.max(start, end) / 10) * 10));
  const ly = 56;
  const pos = nl(sc, lo, hi, 4, ly, [start]);
  sc.put({ id: "dot0", k: "slot", x: pos(start) - 7, y: ly - 4, w: 14, h: 14, c: BLUE });
  if (jump > 0) jumpsFrom(sc, pos, ly, start, jump, sign, [start]);
  sc.put({ id: "dot", k: "dot", x: pos(end) - 9, y: ly + 1, w: 18 });
  sc.snap("");
  return sc.frames;
}
