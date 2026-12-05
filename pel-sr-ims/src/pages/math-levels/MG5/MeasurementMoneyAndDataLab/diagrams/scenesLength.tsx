import type { ReactNode } from "react";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { aOrAn, unitWord } from "../logic";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { A, B, C, BLUE, ORANGE, VIOLET, BarLabel, ClipNode, CmCubeNode, CountMark, Pic, RULER_H, RULER_PAD, RulerNode, Say } from "./mmd";

/*
 * Units 1 and 2 (length) step-by-step pictures (approved mockup; decision 7:
 * the "7 − 2 = 5" equation is ON the picture, not only spoken). Every builder
 * returns its frames and the index of each named step (`at`), so the Watch,
 * the Check (Look here / show-it) and Practice (Show me) name steps, not numbers.
 */

export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

const list = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i).join(", ");

/** An object bar (a cube piece) and its label (a txt piece). */
function obj(sc: Scene, id: string, x: number, y: number, w: number, color: string, label: ReactNode, h = 20) {
  sc.put({ id, k: "cube", x, y, w, h, c: color });
  // A short bar's label sits to its right, in dark text.
  if (w < 90)
    sc.txt(
      `${id}L`,
      x + w + 6 + 80,
      y + h / 2 - 8,
      <span style={{ display: "block", width: 160, textAlign: "left" }}>
        <BarLabel dark>{label}</BarLabel>
      </span>,
      { w: 160 }
    );
  else sc.txt(`${id}L`, x + w / 2, y + h / 2 - 8, <BarLabel>{label}</BarLabel>, { w });
}
function moveObj(sc: Scene, id: string, p: { x?: number; y?: number; w?: number }, h = 20) {
  const o = sc.get(id)!;
  const x = p.x ?? o.x;
  const y = p.y ?? o.y;
  const w = p.w ?? o.w ?? 0;
  sc.set(id, { x, y, w });
  sc.set(`${id}L`, { x: x + w / 2, y: y + h / 2 - 8, w });
}
/** A violet start / end mark. */
const mark = (sc: Scene, id: string, x: number, y: number, h: number, ring = true) => sc.put({ id, k: "cube", x: x - 1, y, w: 3, h, c: VIOLET, ring });

const U = 28; // px per inch on the 10-inch ruler
const RX = 8;
const Z = RX + RULER_PAD; // where 0 is

function ruler(sc: Scene, id: string, y: number, n: number, u: number, unit: string, hide = false) {
  const W = n * u + RULER_PAD * 2;
  sc.txt(id, RX + W / 2, y, <RulerNode n={n} u={u} unit={unit} />, { w: W, hide });
}

// ---------------------------------------------------------------------------
// Unit 1
// ---------------------------------------------------------------------------

/** "Line up at 0": the object slides to 0, the inches are counted, read the end. */
export function lineUpFrames(len: number, name: string, unit: "inches" | "centimeters" = "inches"): Built<"ask" | "line" | "count" | "end" | "len"> {
  const u = unit === "inches" ? U : 19;
  const n = unit === "inches" ? 10 : 15;
  const sc = new Scene(336, 142);
  const RY = 66;
  ruler(sc, "r", RY, n, u, unit);
  obj(sc, "o", Z + 2 * u, 6, len * u, BLUE, name);
  const ask = sc.snap(
    <>
      A <A>{name}</A>. How long is it?
    </>
  );
  moveObj(sc, "o", { x: Z, y: 40 });
  mark(sc, "m0", Z, 34, 32);
  const line = sc.snap("Line it up. Put the end at 0.", { work: "Start: 0" });
  for (let i = 1; i <= len; i++) sc.txt(`c${i}`, Z + (i - 0.5) * u, RY + RULER_H + 4, <CountMark n={i} color={BLUE} />, { delay: (i - 1) * 700 });
  const count = sc.snap(`Count the ${unit}: ${list(1, len)}.`);
  mark(sc, "m1", Z + len * u, 34, 32);
  const end = sc.snap(`It ends at ${len}. It starts at 0, so read the end.`, { work: `End: ${len}` });
  const len_ = sc.snap(
    <>
      The {name} is <A>{unitWord(len, unit)}</A> long.
    </>,
    { work: <A>{unitWord(len, unit)}</A> }
  );
  return { frames: sc.frames, at: { ask, line, count, end, len: len_ } };
}

/** "Not at 0": count the inches, "7 − 2 = 5" on the picture, slide to 0 to check (decision 7). */
export function notZeroFrames(s: number, e: number, name: string, unit: "inches" | "centimeters" = "inches"): Built<"start" | "end" | "count" | "len" | "slide"> {
  const u = unit === "inches" ? U : 19;
  const n = unit === "inches" ? 10 : 15;
  const sc = new Scene(336, 142);
  const RY = 66;
  const len = e - s;
  ruler(sc, "r", RY, n, u, unit);
  obj(sc, "o", Z + s * u, 40, len * u, BLUE, name);
  mark(sc, "m0", Z + s * u, 34, 32);
  const start = sc.snap(
    <>
      This <A>{name}</A> starts at {s}. It does not start at 0.
    </>,
    { work: `Start: ${s}` }
  );
  mark(sc, "m1", Z + e * u, 34, 32);
  const end = sc.snap(`It ends at ${e}. Is it ${unitWord(e, unit)} long?`, { work: `End: ${e}` });
  for (let i = 1; i <= len; i++) sc.txt(`c${i}`, Z + (s + i - 0.5) * u, RY + RULER_H + 4, <CountMark n={i} color={BLUE} />, { delay: (i - 1) * 700 });
  const count = sc.snap(`Count the ${unit}: ${list(1, len)}.`);
  sc.txt(
    "eq",
    272,
    4,
    <Say size={20}>
      {e} − {s} = <A>{len}</A>
    </Say>
  );
  const lenStep = sc.snap(
    <>
      It is <A>{unitWord(len, unit)}</A> long, not {e}.
    </>,
    {
      work: (
        <>
          {e} − {s} = <A>{len}</A>
        </>
      ),
    }
  );
  moveObj(sc, "o", { x: Z });
  sc.set("m0", { x: Z - 1 });
  sc.set("m1", { x: Z + len * u - 1 });
  for (let i = 1; i <= len; i++) sc.set(`c${i}`, { x: Z + (i - 0.5) * u });
  const slide = sc.snap(`Check: slide it to 0. It ends at ${len}.`, { work: <A>{unitWord(len, unit)}</A> });
  return { frames: sc.frames, at: { start, end, count, len: lenStep, slide } };
}

/**
 * "Guess, then measure": paper clips (or cubes) that are ABOUT 1 inch (1
 * centimeter) long, end to end, give a guess; then the ruler checks it. Round 1
 * MMC1-06: the pieces are drawn a little long or short (`clips` of them cover
 * the thing), so the guess is close to the measure, not the same number.
 * `big` adds the bed steps (feet, then meters with meter sticks; MMC1-11 /
 * MME1-11, Mr. Lee 2026-12-04: "A bed is about 6 feet long. That is about 2 meters.").
 */
export function guessFrames(
  len: number,
  name: string,
  unit: "inches" | "centimeters" = "inches",
  big = true,
  clips = len
): Built<"ask" | "guess" | "measure" | "check" | "big" | "meter"> {
  const inch = unit === "inches";
  const u = inch ? U : 19;
  const n = inch ? 10 : 15;
  const sc = new Scene(big ? 410 : 336, big ? 176 : 150);
  obj(sc, "o", Z, 24, len * u, BLUE, name);
  const cu = (len * u) / clips;
  const piece = () => (inch ? <ClipNode u={cu} /> : <CmCubeNode u={cu} />);
  sc.txt("k1", Z + cu / 2, 52, piece(), { w: cu });
  const pieceWord = inch ? "paper clip" : "cube";
  const ask = sc.snap(
    <>
      A <A>{name}</A>. A {inch ? "paper clip is about 1 inch" : "cube is about 1 centimeter"} long.
    </>
  );
  for (let i = 2; i <= clips; i++) sc.txt(`k${i}`, Z + (i - 0.5) * cu, 52, piece(), { w: cu, delay: (i - 2) * 700 });
  const guess = sc.snap(`About ${clips} ${clips === 1 ? pieceWord : `${pieceWord}s`}. Guess: about ${unitWord(clips, unit)}.`, { work: `Guess: about ${unitWord(clips, unit)}` });
  for (let i = 1; i <= clips; i++) sc.set(`k${i}`, { hide: true });
  ruler(sc, "r", 52, n, u, unit);
  const measure = sc.snap("Now measure. Line it up at 0.");
  mark(sc, "m1", Z + len * u, 18, 34);
  const check = sc.snap(
    <>
      It ends at {len}. <A>{unitWord(len, unit)}</A>. {clips === len ? "Good guess!" : "The guess was close!"}
    </>,
    { work: <>Measure: <A>{unitWord(len, unit)}</A></> }
  );
  let bigStep = check;
  let meter = check;
  if (big) {
    sc.set("o", { hide: true }).set("oL", { hide: true }).set("r", { hide: true }).set("m1", { hide: true });
    // Round 2 MMC2-07 / MME2-05: drawn to scale. The bed is BED px long (6 feet); the tape
    // runs from its head to its foot; a meter is BED / 1.83 px, so the 2nd stick runs a
    // little past the foot ("almost 2 sticks"). The words never say "2 meter sticks".
    const BED = 280;
    const bx = 205 - BED / 2;
    const M = Math.round(BED / 1.83);
    sc.txt("bed", 205, 8, <BedNode w={BED} />, { w: BED });
    sc.txt("tape", 205, 78, <TapeNode w={BED} />, { w: BED });
    sc.txt("bedT", 205, 100, <Say size={15}>about 6 feet</Say>);
    bigStep = sc.snap("A bed is too big for a ruler. Use a measuring tape. A bed is about 6 feet long.", { work: "A bed: about 6 feet" });
    sc.set("tape", { hide: true }).set("bedT", { hide: true });
    sc.txt("ms1", bx + M / 2, 80, <MeterStickNode w={M} />, { w: M });
    sc.txt("ms2", bx + M + M / 2, 80, <MeterStickNode w={M} />, { w: M, delay: 700 });
    sc.txt("msT", 205, 130, <Say size={15}>almost 2 sticks: about 2 meters</Say>, { delay: 1200 });
    meter = sc.snap("Each stick is 1 meter long. The bed is almost 2 sticks long. That is about 2 meters.", { work: "A bed: about 6 feet, about 2 meters" });
  }
  return { frames: sc.frames, at: { ask, guess, measure, check, big: bigStep, meter } };
}

/** A bed from the side (head on the left), `w` px long: drawn to scale with the tape and meter sticks. */
function BedNode({ w }: { w: number }) {
  return (
    <svg width={w} height={62} style={{ display: "block" }} aria-hidden>
      <rect x={1} y={4} width={12} height={56} rx={3} fill="#92400e" />
      <rect x={w - 11} y={26} width={10} height={34} rx={3} fill="#92400e" />
      <rect x={10} y={30} width={w - 20} height={18} rx={4} fill="#93c5fd" stroke="#1d4ed8" />
      <rect x={16} y={20} width={44} height={13} rx={6} fill="#f8fafc" stroke="#94a3b8" />
      <rect x={10} y={46} width={w - 20} height={6} fill="#92400e" />
    </svg>
  );
}

/** A measuring tape (a long yellow strip with marks). */
function TapeNode({ w }: { w: number }) {
  const marks = Array.from({ length: Math.floor(w / 12) }, (_, i) => i * 12 + 6);
  return (
    <svg width={w} height={16} style={{ display: "block" }} aria-hidden>
      <rect x={0.5} y={0.5} width={w - 1} height={15} rx={3} fill="#fde047" stroke="#a16207" />
      {marks.map((x) => (
        <line key={x} x1={x} y1={0} x2={x} y2={x % 60 === 6 ? 10 : 5} stroke="#78350f" strokeWidth={1} />
      ))}
    </svg>
  );
}

/** A meter stick (a long wooden strip; "1 meter" on it). */
function MeterStickNode({ w }: { w: number }) {
  return (
    <svg width={w} height={22} style={{ display: "block" }} aria-hidden>
      <rect x={0.5} y={0.5} width={w - 1} height={21} rx={3} fill="#fef3c7" stroke="#b45309" />
      <text x={w / 2} y={15} fontSize={12} fontWeight={800} textAnchor="middle" fill="#78350f">
        1 meter
      </text>
    </svg>
  );
}

/** A big or small thing for "which unit?" / "about how long?" (a picture with a "?"). */
export function thingFrames(glyph: string, label: string): Frame[] {
  const sc = new Scene(240, 120);
  sc.txt("t", 120, 6, <Pic size={72}>{glyph}</Pic>);
  sc.txt("l", 120, 92, <Say size={15}>{label}</Say>);
  sc.snap(label);
  return sc.frames;
}

// ---------------------------------------------------------------------------
// Unit 2
// ---------------------------------------------------------------------------

/** "Same pencil, two units": inches, then about how many centimeters (decision 5: "about"). */
export function twoUnitsFrames(inches: number, name = "pencil"): Built<"ask" | "inches" | "cmRuler" | "cm" | "units" | "more"> {
  const ui = 40;
  const uc = 40 / 2.54;
  const cm = Math.round(inches * 2.54);
  const sc = new Scene(336, 170);
  ruler(sc, "r1", 50, 7, ui, "inches");
  ruler(sc, "r2", 112, 18, uc, "centimeters", true);
  obj(sc, "o", Z, 26, inches * ui, "#475569", name);
  const ask = sc.snap(
    <>
      A {name} on an <A>inch</A> ruler. It starts at 0.
    </>
  );
  mark(sc, "m1", Z + inches * ui, 22, 30);
  const inchStep = sc.snap(
    <>
      It ends at {inches}. <A>{`${inches} inches`}</A>.
    </>,
    { work: <A>{`${inches} inches`}</A> }
  );
  sc.set("r2", { hide: false });
  const cmRuler = sc.snap(
    <>
      Now use a <B>centimeter</B> ruler. Same {name}.
    </>
  );
  sc.set("m1", { h: 92, ring: true });
  const cmStep = sc.snap(
    <>
      It ends near {cm}. About <B>{`${cm} centimeters`}</B>.
    </>,
    { work: <>About <B>{`${cm} centimeters`}</B></> }
  );
  sc.put({ id: "bi", k: "slot", x: Z, y: 50, w: ui, h: 16, c: BLUE });
  sc.put({ id: "bc", k: "slot", x: Z, y: 112, w: uc, h: 16, c: ORANGE });
  const units = sc.snap(
    <>
      <A>1 inch</A>. <B>1 centimeter</B>. A centimeter is smaller.
    </>
  );
  const more = sc.snap("Smaller units? You need more of them.", {
    work: (
      <>
        <A>{`${inches} inches`}</A> is about <B>{`${cm} centimeters`}</B>
      </>
    ),
  });
  return { frames: sc.frames, at: { ask, inches: inchStep, cmRuler, cm: cmStep, units, more } };
}

/** "How much longer?": two objects lined up at 0; start at the shorter end and count on. */
export function longerFrames(a: number, b: number, na = "pencil", nb = "crayon", unit: "inches" | "centimeters" = "inches"): Built<"ask" | "ends" | "extra" | "count" | "diff"> {
  const u = unit === "inches" ? U : 19;
  const n = unit === "inches" ? 10 : 15;
  const sc = new Scene(336, 152);
  const RY = 80;
  ruler(sc, "r", RY, n, u, unit);
  obj(sc, "oa", Z, 20, a * u, BLUE, na);
  obj(sc, "ob", Z, 48, b * u, ORANGE, nb);
  mark(sc, "m0", Z, 16, 62);
  const ask = sc.snap(
    <>
      {aOrAn(na) === "an" ? "An" : "A"} <A>{na}</A> and {aOrAn(nb)} <B>{nb}</B>. Both start at 0.
    </>
  );
  mark(sc, "mb", Z + b * u, 44, 34, false);
  mark(sc, "ma", Z + a * u, 16, 62, false);
  const ends = sc.snap(
    <>
      The <B>{nb}</B> ends at {b}. The <A>{na}</A> ends at {a}.
    </>
  );
  sc.put({ id: "ex", k: "slot", x: Z + b * u, y: 14, w: (a - b) * u, h: 30, c: VIOLET });
  const extra = sc.snap(
    <>
      Look at the extra part of the <A>{na}</A>.
    </>
  );
  sc.txt(`s${b}`, Z + b * u, RY + RULER_H + 4, <CountMark n={b} color={ORANGE} />);
  for (let i = b + 1; i <= a; i++) sc.txt(`s${i}`, Z + i * u, RY + RULER_H + 4, <CountMark n={i} color={BLUE} />, { delay: (i - b) * 700 });
  const count = sc.snap(`Start at ${b}. Count on: ${list(b + 1, a)}.`);
  const diff = sc.snap(
    <>
      That is {a - b} more. The <A>{na}</A> is <C>{`${a - b} ${unit}`}</C> longer.
    </>,
    {
      work: (
        <>
          {a} − {b} = <C>{a - b}</C>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: { ask, ends, extra, count, diff } };
}

export interface TrapSide {
  who: string;
  n: number;
  unit: "inches" | "feet" | "centimeters" | "meters";
}
const IN: Record<TrapSide["unit"], number> = { inches: 1, feet: 12, centimeters: 1 / 2.54, meters: 100 / 2.54 };

/**
 * "Look at the units": two numbers with different units. The bigger number is
 * not always longer; the bars are drawn to scale. `facts` adds "1 foot is 12
 * inches. 1 meter is 100 centimeters." (the Watch tab).
 */
export function unitsTrapFrames(l: TrapSide, r: TrapSide, facts = false): Built<"ask" | "units" | "bars" | "rule" | "facts" | "both"> {
  const sc = new Scene(336, 172);
  const li = l.n * IN[l.unit];
  const ri = r.n * IN[r.unit];
  const s = 250 / Math.max(li, ri);
  sc.txt("na", 90, 6, <Say size={26} color={ORANGE}>{`${l.who}: ${l.n}`}</Say>);
  sc.txt("nr", 240, 6, <Say size={26} color={BLUE}>{`${r.who}: ${r.n}`}</Say>);
  const ask = sc.snap(
    <>
      <B>{l.who}'s</B> stick is {l.n}. <A>{r.who}'s</A> stick is {r.n}. Whose is longer?
    </>
  );
  sc.txt("ua", 90, 42, <Say size={15} color={ORANGE}>{l.unit}</Say>);
  sc.txt("ur", 240, 42, <Say size={15} color={BLUE}>{r.unit}</Say>, { delay: 400 });
  const units = sc.snap(
    <>
      Look at the units: <B>{unitWord(l.n, l.unit)}</B>. <A>{unitWord(r.n, r.unit)}</A>.
    </>
  );
  // Round 1 MME1-10: the whole unit word on the bars (no "ft", "cm" for the voice or the student).
  obj(sc, "ba", 20, 82, Math.max(8, li * s), ORANGE, `${l.who}: ${unitWord(l.n, l.unit)}`, 22);
  obj(sc, "bl", 20, 114, Math.max(8, ri * s), BLUE, `${r.who}: ${unitWord(r.n, r.unit)}`, 22);
  sc.put({ id: "m0", k: "cube", x: 18, y: 76, w: 3, h: 66, c: VIOLET });
  const winner = li > ri ? l : r;
  const bars = sc.snap(<>Line them up. {winner === l ? <B>{`${l.who}'s`}</B> : <A>{`${r.who}'s`}</A>} stick is longer!</>);
  const rule = sc.snap("A bigger number is not always longer. Check the units first.");
  let factsStep = rule;
  let both = rule;
  if (facts) {
    factsStep = sc.snap("1 foot is 12 inches. 1 meter is 100 centimeters.", { work: "1 foot = 12 inches · 1 meter = 100 centimeters" });
    // Round 1 MMC1-02: the smaller unit can win too. Check the units, then compare.
    both = sc.snap("So 20 inches is longer than 1 foot. 20 is more than 12.", { work: "20 inches > 1 foot (12 inches)" });
  }
  return { frames: sc.frames, at: { ask, units, bars, rule, facts: factsStep, both } };
}
