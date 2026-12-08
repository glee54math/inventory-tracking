import { GeoScene } from "../../../shared/anim/GeoNodes";
import { pick } from "../../../shared/lib/math";
import { diagramFont } from "../../../shared/lib/palette";
import { INK, PART, Say, VIOLET, StageFr, bar, countInside, frLabel, fw, hideInside, many, nums, one, rectD, show, word, type Built } from "../../../shared/anim/FractionKit";

/*
 * Unit 5 pictures (Comparing Fractions, 3.NF.3d).
 *   - sameBottomFrames: same bottom number: count the parts.
 *   - sameTopFrames: same top number: lay one part on the other. More parts
 *     make smaller parts.
 *   - sameWholeFrames: two different wholes ("Sam says…"): stretch to the
 *     same whole, then compare.
 * Signs are the words' symbols >, =, <; each one is also said in words.
 */

export const W = 360;
export type Sign = ">" | "=" | "<";
export const signOf = (a: number, b: number): Sign => (a > b ? ">" : a < b ? "<" : "=");
export const signWord: Record<Sign, string> = { ">": "is greater than", "=": "is equal to", "<": "is less than" };

/** "3/8 < 5/8" on the stage (a box ☐ until the sign is found; `plain` for Tests). */
function Cmp({ a, b, s, plain }: { a: [number, number]; b: [number | string, number]; s: Sign | "☐"; plain?: boolean }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: diagramFont, fontWeight: 800, fontSize: 28, color: INK }}>
      <StageFr n={a[0]} d={a[1]} size={24} plain={plain} />
      <span style={{ color: plain ? INK : VIOLET, minWidth: 22, textAlign: "center" }}>{s}</span>
      <StageFr n={b[0]} d={b[1]} size={24} plain={plain} />
    </span>
  );
}

export interface CmpOpts {
  /** Plain (ink) fractions, for Tests (round 1 C1-27). */
  plain?: boolean;
  /** The fraction labels and the compare line stay hidden until the sign step (round 1 C1-06). */
  hideFr?: boolean;
  /** Write the compare line in the other order (the question's order; round 1 C1-15). */
  flip?: boolean;
}

const X = 20;
const BW = 250;

/** Same bottom number d: a / d in the first bar, b / d in the second. */
export function sameBottomFrames(a: number, b: number, d: number, o: CmpOpts = {}): Built<"ask" | "countA" | "countB" | "sign"> {
  const sc = new GeoScene(W, 230);
  const t = bar(sc, "t", X, 22, BW, 48, d, { blue: Array.from({ length: a }, (_, i) => i) });
  const u = bar(sc, "u", X, 104, BW, 48, d, { blue: Array.from({ length: b }, (_, i) => i) });
  frLabel(sc, "Ft", 318, 18, a, d, { size: 22, hide: !!o.hideFr, plain: o.plain });
  frLabel(sc, "Fu", 318, 100, b, d, { size: 22, hide: !!o.hideFr, plain: o.plain });
  sc.label("cmp", W / 2, 172, <Cmp a={[a, d]} b={[b, d]} s="☐" plain={o.plain} />, { hide: !!o.hideFr });
  const s = signOf(a, b);
  const ask = sc.snap(o.hideFr ? `Two bars in ${many(d)}. Compare the blue parts.` : `Compare ${fw(a, d)} and ${fw(b, d)}. Same bottom number.`);
  countInside(sc, t, Array.from({ length: a }, (_, i) => i), { delay: 300, step: 600 });
  const countA = sc.snap(`Count the blue parts in the first bar: ${nums(a)}. ${cap(fw(a, d))}.`);
  hideInside(sc, t);
  countInside(sc, u, Array.from({ length: b }, (_, i) => i), { delay: 300, step: 600 });
  const countB = sc.snap(`Count the blue parts in the second bar: ${nums(b)}. ${cap(fw(b, d))}.`);
  hideInside(sc, u);
  if (o.hideFr) ["Ft", "Fu"].forEach((id) => show(sc, id));
  sc.set("cmp", { node: <Cmp a={[a, d]} b={[b, d]} s={s} plain={o.plain} />, hide: false });
  // Round 3 E3-62: the Watch says the "more blue parts" line too (not for an equal pair).
  const sign = sc.snap(`The parts are the same size.${a === b ? "" : " More blue parts make a greater fraction."} ${cap(fw(a, d))} ${signWord[s]} ${fw(b, d)}.`);
  return { frames: sc.frames, at: { ask, countA, countB, sign } };
}

const cap = (t: string) => `${t[0].toUpperCase()}${t.slice(1)}`;

/** Same top number n: n / d1 in the first bar, n / d2 in the second (the same whole). */
export function sameTopFrames(n: number, d1: number, d2: number, o: CmpOpts = {}): Built<"ask" | "cover" | "lay" | "sign"> {
  const sc = new GeoScene(W, 240);
  bar(sc, "t", X, 30, BW, 48, d1, { blue: Array.from({ length: n }, (_, i) => i) });
  const u = bar(sc, "u", X, 120, BW, 48, d2, { blue: Array.from({ length: n }, (_, i) => i) });
  frLabel(sc, "Ft", 318, 26, n, d1, { size: 22, hide: false, plain: o.plain });
  frLabel(sc, "Fu", 318, 116, n, d2, { size: 22, hide: false, plain: o.plain });
  const L: [number, number] = o.flip ? [n, d2] : [n, d1];
  const Rt: [number, number] = o.flip ? [n, d1] : [n, d2];
  sc.label("cmp", W / 2, 186, <Cmp a={L} b={Rt} s="☐" plain={o.plain} />, { hide: false });
  const w1 = BW / d1;
  const w2 = BW / d2;
  // One bottom part, dashed, that lifts onto the first top part.
  sc.shape("copy", { d: rectD(X, 120, w2, 48), fill: "rgba(91,130,232,.3)", stroke: VIOLET, sw: 4, dash: "7 5", op: 0, tf: "translate(0px, 0px)" });
  sc.line("end", { a: [X + w1, 22], b: [X + w1, 176], color: VIOLET, sw: 3, drawn: false });
  word(sc, "part", X + w1 / 2, 6, `1 ${one(d1)}`, { size: 14, color: VIOLET });
  const s = signOf(Rt[1], L[1]);
  const ask = sc.snap(`Compare ${fw(...L)} and ${fw(...Rt)}. Same top number.`);
  let cover = ask;
  if (d1 !== d2 && Math.max(d1, d2) % Math.min(d1, d2) === 0 && d1 < d2) {
    sc.g("end", { drawn: true, delay: 300 });
    show(sc, "part");
    const c = d2 / d1;
    countInside(sc, u, Array.from({ length: c }, (_, i) => i), { delay: 900, step: 600 });
    cover = sc.snap(`${c} ${many(d2)} cover 1 ${one(d1)}: ${nums(c)}.`);
    hideInside(sc, u);
    sc.g("end", { drawn: false });
    sc.set("part", { hide: true });
  }
  sc.g("copy", { op: 1, tf: "translate(0px, -90px)", delay: 300, ms: 900 });
  const lay =
    d1 === d2
      ? sc.snap(`Lay 1 ${one(d2)} on 1 ${one(d1)}. It fits. The parts are the same size.`)
      : sc.snap(
          d1 < d2
            ? `Lay 1 ${one(d2)} on 1 ${one(d1)}. It covers only part. More equal parts make smaller parts.`
            : `Lay 1 ${one(d2)} on 1 ${one(d1)}. It is too big. Fewer equal parts make bigger parts.`
        );
  sc.set("cmp", { node: <Cmp a={L} b={Rt} s={s} plain={o.plain} /> });
  const sign = sc.snap(
    d1 === d2
      ? `Same parts, same count. ${cap(fw(...L))} ${signWord[s]} ${fw(...Rt)}.`
      : `${n === 1 ? `1 ${one(d1)}` : `Each ${one(d1)}`} is ${d1 < d2 ? "bigger" : "smaller"}. ${cap(fw(...L))} ${signWord[s]} ${fw(...Rt)}.`
  );
  return { frames: sc.frames, at: { ask, cover, lay, sign } };
}

/**
 * Two wholes: 1 / dTop of the first bar (full size) and 1 / dBot of the second
 * bar, `botW` wide. When `botW` is the full width, the wholes are the same size
 * (round 1 C1-05: the picture can be trusted); otherwise stretch the second bar
 * to the first bar's size, then compare.
 */
export function sameWholeFrames(dTop: number, dBot: number, botW: number, o: { sam?: string } & CmpOpts = {}): Built<"ask" | "stretch" | "cover" | "sign"> {
  const sc = new GeoScene(W, 230);
  const same = Math.abs(botW - BW) < 1;
  bar(sc, "t", X, 30, BW, 48, dTop, { blue: [0] });
  bar(sc, "u", X, 120, botW, 48, dBot, { blue: [0] });
  // The full-width outline the stretched bar ends with (C2-06).
  sc.shape("uO2", { d: rectD(X, 120, BW, 48), fill: "none", stroke: INK, sw: 3, op: 0 });
  frLabel(sc, "Ft", 318, 26, 1, dTop, { size: 22, hide: false, plain: o.plain });
  frLabel(sc, "Fu", 318, 116, 1, dBot, { size: 22, hide: false, plain: o.plain });
  word(sc, "big", X + BW / 2, 4, same ? "1 whole" : "a big whole", { size: 14, color: VIOLET, hide: false });
  word(sc, "small", Math.max(X + botW / 2, X + 52), 94, same ? "1 whole, the same size" : "a small whole", { size: 14, color: VIOLET, hide: false });
  const L: [number, number] = o.flip ? [1, dBot] : [1, dTop];
  const Rt: [number, number] = o.flip ? [1, dTop] : [1, dBot];
  sc.label("cmp", W / 2, 186, <Cmp a={L} b={Rt} s="☐" plain={o.plain} />, { hide: false });
  // Round 3 C3-04: the cover pieces (drawn on the same whole, after the stretch).
  const a = Math.min(dTop, dBot);
  const b = Math.max(dTop, dBot);
  const c = b / a;
  const cv = a !== b && b % a === 0;
  if (cv) {
    sc.line("cvEnd", { a: [X + BW / a, 22], b: [X + BW / a, 176], color: VIOLET, sw: 3, drawn: false });
    for (let i = 0; i < c; i++) sc.label(`cv${i}`, X + ((i + 0.5) * BW) / b, (dTop === b ? 30 : 120) + 48 / 2 - 11, <Say size={18} color={INK}>{i + 1}</Say>, { hide: true });
  }
  // Round 2 E2-41: name the fractions (never a pictured piece) and ask last.
  const ask = sc.snap(o.sam ?? `The wholes are not the same size. Which is bigger, ${fw(1, L[1])} or ${fw(1, Rt[1])}?`);
  let stretch: number;
  if (same) {
    sc.set("small", { hide: true });
    sc.set("big", { node: <Say size={14} color={VIOLET}>the same whole</Say> });
    stretch = sc.snap("The wholes are the same size. Compare the blue parts.");
  } else {
    // Round 2 C2-06: only the parts (no outline) stretch. The cuts slide to
    // their new places, and the outline is drawn again at full width, so the
    // lines never get thicker as the bar grows.
    const k = BW / botW;
    const tf = `scale(${k.toFixed(3)}, 1)`;
    for (let i = 0; i < dBot; i++) sc.g(`up${i}`, { tf, origin: [X, 120], ms: 1100 });
    for (let i = 1; i < dBot; i++) sc.g(`uc${i}`, { tf: `translate(${((i * (BW - botW)) / dBot).toFixed(1)}px, 0px)` });
    sc.g("uO", { op: 0 });
    sc.g("uO2", { op: 1, delay: 1100 });
    sc.set("small", { hide: true });
    sc.set("big", { node: <Say size={14} color={VIOLET}>the same whole</Say> });
    stretch = sc.snap("Make the wholes the same size. Stretch the small bar.");
  }
  // Round 3 C3-04: on the same whole, a violet line down from the end of 1
  // bigger part, and the smaller parts under it numbered 1, 2, … (like the
  // "Same top number" cover). Only when one bottom number is a multiple of the other.
  let cover = stretch;
  if (cv) {
    sc.g("cvEnd", { drawn: true, delay: 300 });
    for (let i = 0; i < c; i++) sc.set(`cv${i}`, { hide: false, delay: 900 + i * 600 });
    cover = sc.snap(`${c} ${many(b)} cover 1 ${one(a)}: ${nums(c)}.`);
    for (let i = 0; i < c; i++) sc.set(`cv${i}`, { hide: true });
    sc.g("cvEnd", { drawn: false });
  }
  const s = signOf(Rt[1], L[1]);
  sc.set("cmp", { node: <Cmp a={L} b={Rt} s={s} plain={o.plain} /> });
  const sign = sc.snap(`On the same whole, 1 ${one(L[1])} ${signWord[s]} 1 ${one(Rt[1])}. Compare on the same whole.`);
  return { frames: sc.frames, at: { ask, stretch, cover, sign } };
}

/**
 * One "Sam says…" draw (round 1 C1-05 / E1-01; shared by Practice and the Test
 * so they stay the same). 1 / a is the bigger part (b = 2a, 3a or 4a).
 *   - Sam's claim names the fractions ("Sam says 1/3 is bigger than 1/2"),
 *     never a pictured piece. `samRight` is decided first (half and half).
 *   - About 40% of draws have same-size wholes (the picture can be trusted).
 *     The other draws are half honest (the bigger part also looks bigger) and
 *     half a trick (the bigger part sits on a small bar and looks smaller).
 *   - Cover counts b / a: 2 in 40% of draws, 3 in 30%, 4 in 30%.
 */
const SAM_PAIRS: [number, number][] = [
  [2, 4],
  [2, 4],
  [3, 6],
  [4, 8],
  [2, 6],
  [2, 6],
  [2, 6],
  [2, 8],
  [2, 8],
  [2, 8],
];
export type SamKind = "same" | "honest" | "trick";
export function samDraw(samRight: boolean) {
  const [a, b] = pick(SAM_PAIRS);
  const bigger = Math.random() < 0.5;
  const named = samRight === bigger ? a : b;
  const other = named === a ? b : a;
  const r = Math.random();
  const kind: SamKind = r < 0.4 ? "same" : r < 0.7 ? "honest" : "trick";
  let dTop: number;
  let dBot: number;
  let botW: number;
  if (kind === "same") {
    [dTop, dBot] = Math.random() < 0.5 ? [a, b] : [b, a];
    botW = BW;
  } else if (kind === "honest") {
    [dTop, dBot] = [a, b];
    botW = Math.round(0.7 * BW);
  } else {
    [dTop, dBot] = [b, a];
    botW = Math.round((0.7 * BW * a) / b);
  }
  const claim = `Sam says ${fw(1, named)} is ${bigger ? "bigger" : "smaller"} than ${fw(1, other)}.`;
  return { a, b, named, other, bigger, kind, dTop, dBot, botW, claim };
}

/**
 * "n / d < ? / d" (round 2 C2-08, Unit 5 Check Q4): a bar in d parts with n
 * blue; the show-it shades 1 more part, then 1 more ("3 sixths is more than
 * 2 sixths"), so a bigger fraction is seen.
 */
export function moreThanFrames(n: number, d: number): Built<"ask" | "more" | "more2"> {
  const sc = new GeoScene(W, 200);
  bar(sc, "t", X, 40, BW, 56, d, { blue: Array.from({ length: n }, (_, i) => i) });
  frLabel(sc, "Ft", 318, 36, n, d, { size: 24, hide: false });
  sc.label("cmp", W / 2, 130, <Cmp a={[n, d]} b={["?", d]} s="<" />, { hide: false });
  const ask = sc.snap(`${cap(fw(n, d))} is blue. Which fractions are more than ${fw(n, d)}?`);
  sc.g(`tp${n}`, { fill: PART, delay: 300 });
  sc.set("Ft", { node: <StageFr n={n + 1} d={d} size={24} /> });
  sc.set("cmp", { node: <Cmp a={[n, d]} b={[n + 1, d]} s="<" /> });
  const more = sc.snap(`Shade 1 more part. ${cap(fw(n + 1, d))} is more than ${fw(n, d)}.`);
  let more2 = more;
  if (n + 2 <= d) {
    sc.g(`tp${n + 1}`, { fill: PART, delay: 300 });
    sc.set("Ft", { node: <StageFr n={n + 2} d={d} size={24} /> });
    sc.set("cmp", { node: <Cmp a={[n, d]} b={[n + 2, d]} s="<" /> });
    more2 = sc.snap(`Shade 1 more. ${cap(fw(n + 2, d))} is more too.`);
  }
  return { frames: sc.frames, at: { ask, more, more2 } };
}
