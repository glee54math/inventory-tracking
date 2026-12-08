import { Scene } from "../../../shared/anim/StepFrameKit";
import type { TapBoardSpec } from "../../../shared/components/KCheck";
import { A, B, C, BLUE, ORANGE, VIOLET, GREEN, INK, Len, LenLabel, Say, inchWord, lenWords, plural, type Built } from "./kit";
import { pick } from "../../../shared/lib/math";

/*
 * Unit 6 (line plots with lengths in fourths of an inch) step pictures.
 * Decision 10: count the fourths after the whole number; the middle mark is
 * "2 fourths, the same as 1 half"; marks show small stacked fractions in the
 * Watch, Check and Practice (Test marks: whole numbers only). Decision 11:
 * X's. Decision 12: "fourth inch", with one Watch line "We also say a
 * quarter inch." Blue = the whole inches, orange = the fourths, violet = the
 * length or the count of X's.
 */

const CRAYON = "var(--tmd-crayon, #e0569b)";
const RX = 24; // the ruler's 0
const IN = 60; // 1 inch on the stage
const RY = 108; // the ruler's top

const xq = (q: number) => RX + (q * IN) / 4;

/**
 * Measure a crayon `q` fourths long on an inch ruler (0 to 5). `mid`: two frames right after `line`
 * for "Is the crayon {w} and 1 half inches long?": light the middle mark, then say whether the
 * crayon ends on it. They count no fourths and give no length (the follow-up asks it; round 3,
 * English note on U6). Without `mid`, `mid` and `midEnd` are the `line` frame.
 */
export function measureFrames(q: number, o: { half?: boolean; mid?: boolean } = {}): Built<"ask" | "line" | "mid" | "midEnd" | "past" | "parts" | "count" | "name" | "half"> {
  const sc = new Scene(340, 230);
  const w = Math.floor(q / 4);
  sc.put({ id: "rul", k: "cube", x: RX - 8, y: RY, w: 5 * IN + 16, h: 46, c: "#fef3c7" });
  for (let k = 0; k <= 20; k++) {
    const whole = k % 4 === 0;
    sc.put({ id: `t${k}`, k: "cube", x: xq(k) - 1, y: RY, w: 2, h: whole ? 22 : k % 2 === 0 ? 15 : 10, c: INK });
    if (whole) sc.txt(`w${k / 4}`, xq(k), RY + 24, <Say size={15}>{k / 4}</Say>);
  }
  sc.txt("inch", RX + 5 * IN - 10, RY + 46, <Say size={11} color="var(--muted)">inches</Say>);
  sc.put({ id: "cr", k: "cube", x: RX + 14, y: RY - 34, w: (q * IN) / 4, h: 24, c: CRAYON });
  const ask = sc.snap("How long is the crayon?");
  sc.set("cr", { x: RX });
  sc.put({ id: "z", k: "cube", x: RX - 1, y: RY - 40, w: 2, h: 40, c: VIOLET });
  const line = sc.snap(
    <>
      Line up the end of the crayon with <A>0</A>.
    </>
  );
  sc.drop("z");
  let mid = line;
  let midEnd = line;
  if (o.mid) {
    const m = 4 * w + 2;
    sc.set(`t${m}`, { ring: true, c: VIOLET });
    sc.txt("mm", xq(m), RY + 50, <Say size={12} color={VIOLET}>middle mark</Say>);
    mid = sc.snap(
      <>
        Find the middle mark between {w} and {w + 1}. It is 1 half.
      </>
    );
    sc.set("cr", { ring: true });
    midEnd = sc.snap(q === m ? "The crayon ends on the middle mark." : "The crayon does not end on the middle mark.");
    sc.drop("mm");
    sc.set(`t${m}`, { c: INK });
  }
  sc.set(`w${w}`, { ring: true, node: <Say size={15} color={BLUE}>{w}</Say> });
  sc.put({ id: "pw", k: "cube", x: xq(4 * w) - 1, y: RY - 40, w: 2, h: 40, c: BLUE });
  const past = sc.snap(
    <>
      The crayon goes past <A>{w}</A>. It is not up to {w + 1}.
    </>,
    { work: <A>{`past ${w}`}</A> }
  );
  for (let k = 1; k <= 3; k++) {
    sc.set(`t${4 * w + k}`, { ring: true, c: ORANGE });
    sc.txt(`f${k}`, xq(4 * w + k), RY + 50, <LenLabel q={k} color={ORANGE} size={11} />);
  }
  const parts = sc.snap(
    <>
      Each inch has <B>4 equal parts</B>: fourths. 1 fourth inch: we also say a quarter inch.
    </>,
    { speak: "Each inch has 4 equal parts: fourths. 1 fourth inch: we also say a quarter inch." }
  );
  const r = q - 4 * w;
  for (let k = 1; k <= r; k++) sc.txt(`d${k}`, xq(4 * w + k), RY - 8, <span style={{ display: "block", width: 10, height: 10, borderRadius: "50%", background: GREEN }} />, { delay: (k - 1) * 800 });
  const count = sc.snap(
    r ? (
      <>
        Count the fourths past {w}: <B>{["", "1 fourth", "1, 2 fourths", "1, 2, 3 fourths"][r]}</B>.
      </>
    ) : (
      <>The crayon ends right on {w}.</>
    ),
    { beats: 1 + r * 0.8 }
  );
  sc.txt("len", 250, 30, <Say size={22} color={VIOLET}><Len q={q} /> inches</Say>);
  const name = sc.snap(
    <>
      <A>{w}</A> and <B>{r} {plural(r, "fourth", "fourths")}</B>: <C><Len q={q} /> inches</C>.
    </>,
    { speak: `${lenWords(q)} inches.`, work: <C><Len q={q} /> inches</C> }
  );
  let half = name;
  if (o.half) {
    sc.set(`t${4 * w + 2}`, { ring: true, c: VIOLET });
    sc.txt("hm", 170, 194, <Say size={14} color={VIOLET}><Len q={4 * w + 2} /> is the same mark as {w} and 1 half</Say>);
    half = sc.snap(
      <>
        The middle mark is <B>2 fourths</B>, the same as <C>1 half</C>. 1 fourth and 3 fourths are not the middle.
      </>,
      { speak: `The middle mark is 2 fourths, the same as 1 half. 1 fourth and 3 fourths are not the middle.` }
    );
  }
  return { frames: sc.frames, at: { ask, line, mid, midEnd, past, parts, count, name, half } };
}

/** The line plot's marks from `from` to `to` (in fourths). */
const PX0 = 30;

/**
 * A line plot of lengths (in fourths) from `from` to `to`: X's come in one
 * at a time. `who` (a length) gets its X's counted; `cmp` a 2nd length.
 * `wholeOnly`: the marks show whole numbers only (a Test).
 */
export function plotFrames(data: number[], from: number, to: number, o: { who?: number; cmp?: number; all?: boolean; wholeOnly?: boolean; quick?: boolean } = {}): Built<"ask" | "xs" | "count" | "cmp" | "more" | "all"> {
  const n = to - from;
  const step = Math.min(36, 290 / n);
  const x = (q: number) => PX0 + (q - from) * step;
  const counts = new Map<number, number>();
  data.forEach((q) => counts.set(q, (counts.get(q) ?? 0) + 1));
  const top = Math.max(...counts.values());
  const AY = 40 + top * 24 + 10;
  const sc = new Scene(Math.max(340, x(to) + 30), AY + 76);
  sc.put({ id: "ax", k: "cube", x: PX0 - 12, y: AY, w: n * step + 24, h: 3, c: INK });
  for (let q = from; q <= to; q++) {
    sc.put({ id: `tk${q}`, k: "cube", x: x(q) - 1, y: AY - 5, w: 2, h: 12, c: INK });
    if (q % 4 === 0 || !o.wholeOnly) sc.txt(`lb${q}`, x(q), AY + 10, <LenLabel q={q} size={11} />);
  }
  // Whole-number labels only: Look here / Show me still light the asked mark's stacked label (C1-06).
  const label = (q: number) => {
    if (!sc.has(`lb${q}`)) sc.txt(`lb${q}`, x(q), AY + 10, <LenLabel q={q} size={11} color={VIOLET} />);
    sc.set(`lb${q}`, { ring: true });
  };
  sc.txt("axt", x(from) + (n * step) / 2, AY + 48, <Say size={12} color="var(--muted)">crayon length (inches)</Say>);
  const ask = sc.snap("A line plot of crayon lengths. Each X is 1 crayon.");
  const seen = new Map<number, number>();
  data.forEach((q, i) => {
    const k = seen.get(q) ?? 0;
    seen.set(q, k + 1);
    sc.txt(`x${i}`, x(q), AY - 26 - k * 24, <Say size={20} color={BLUE}>✕</Say>, { delay: o.quick ? 0 : i * 350 });
  });
  const xs = sc.snap("Put an X above each crayon's length.", { beats: 1 + data.length * 0.35 });
  const ring = (q: number) => data.forEach((d, i) => d === q && sc.set(`x${i}`, { ring: true, node: <Say size={20} color={VIOLET}>✕</Say> }));
  let count = xs;
  if (o.who !== undefined) {
    ring(o.who);
    label(o.who);
    const c = counts.get(o.who) ?? 0;
    count = sc.snap(
      <>
        <C>{c}</C> {c === 1 ? "crayon is" : "crayons are"} <Len q={o.who} /> {inchWord(o.who)} long.
      </>,
      { speak: `${c} ${c === 1 ? "crayon is" : "crayons are"} ${lenWords(o.who)} ${inchWord(o.who)} long.` }
    );
  }
  let cmp = count;
  let more = count;
  if (o.who !== undefined && o.cmp !== undefined) {
    ring(o.cmp);
    label(o.cmp);
    const c2 = counts.get(o.cmp) ?? 0;
    cmp = sc.snap(
      <>
        <C>{c2}</C> {c2 === 1 ? "crayon is" : "crayons are"} <Len q={o.cmp} /> {inchWord(o.cmp)} long.
      </>,
      { speak: `${c2} ${c2 === 1 ? "crayon is" : "crayons are"} ${lenWords(o.cmp)} ${inchWord(o.cmp)} long.` }
    );
    const a = counts.get(o.who) ?? 0;
    more = sc.snap(
      <>
        {Math.max(a, c2)} − {Math.min(a, c2)} = <C>{Math.abs(a - c2)}</C> more.
      </>,
      { work: <C>{`${Math.max(a, c2)} − ${Math.min(a, c2)} = ${Math.abs(a - c2)}`}</C> }
    );
  }
  let all = more;
  if (o.all) {
    data.forEach((_, i) => sc.set(`x${i}`, { node: <Say size={20} color={VIOLET}>✕</Say> }));
    all = sc.snap(
      <>
        Count every X: <C>{data.length}</C> crayons in all.
      </>
    );
  }
  return { frames: sc.frames, at: { ask, xs, count, cmp, more, all } };
}

/**
 * Plot data built from chosen counts (MG7 Time round 1, C1-06/C1-07): the
 * asked length `who` gets `lo`–`hi` X's; with `cmp`, a 2nd length gets fewer
 * (the difference is 1–3, picked first, so no answer is over 40%); `others`
 * more lengths get 1–2 X's each. `whole`: the asked length is a whole inch
 * (true), a fourth mark (false) or either.
 */
export function plotPlan(from: number, to: number, o: { lo?: number; hi?: number; cmp?: boolean; others?: [number, number]; whole?: boolean } = {}): { data: number[]; who: number; cmp: number } {
  const marks = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const whoMarks = o.whole === undefined ? marks : marks.filter((q) => (q % 4 === 0) === o.whole);
  const who = pick(whoMarks);
  let cWho: number;
  let cCmp = 0;
  let cmp = -1;
  if (o.cmp) {
    const d = 1 + Math.floor(Math.random() * 3);
    cCmp = 1 + Math.floor(Math.random() * (5 - d));
    cWho = cCmp + d;
    cmp = pick(marks.filter((q) => q !== who));
  } else {
    const lo = o.lo ?? 2;
    const hi = o.hi ?? 5;
    cWho = lo + Math.floor(Math.random() * (hi - lo + 1));
  }
  const [oLo, oHi] = o.others ?? [2, 3];
  const rest = marks.filter((q) => q !== who && q !== cmp).sort(() => Math.random() - 0.5);
  const nOthers = oLo + Math.floor(Math.random() * (oHi - oLo + 1));
  const data: number[] = [];
  for (let i = 0; i < cWho; i++) data.push(who);
  for (let i = 0; i < cCmp; i++) data.push(cmp);
  rest.slice(0, nOthers).forEach((q) => {
    const c = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < c; i++) data.push(q);
  });
  return { data: data.sort((a, b) => a - b), who, cmp };
}

/** Lengths for a plot: `k` crayons between `from` and `to` (fourths), at most 4 at one length. */
export function plotData(k: number, from: number, to: number): number[] {
  for (;;) {
    const d = Array.from({ length: k }, () => from + Math.floor(Math.random() * (to - from + 1)));
    const c = new Map<number, number>();
    d.forEach((q) => c.set(q, (c.get(q) ?? 0) + 1));
    if (Math.max(...c.values()) <= 4 && c.size >= 3) return d.sort((a, b) => a - b);
  }
}

/** The crayon cards (lengths to plot), stacked fractions. */
export function Cards({ data }: { data: number[] }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} role="img" aria-label={`Crayon lengths: ${data.map((q) => lenWords(q)).join(", ")} inches`}>
      {data.map((q, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 8px", border: `2px solid ${CRAYON}`, borderRadius: 8, background: "#fff", fontWeight: 800 }}>
          🖍️ <Len q={q} />
        </span>
      ))}
    </div>
  );
}

/** A tap board for a line plot from `from` to `to` (fourths), stacked labels. */
export function plotSpec(data: number[], from: number, to: number, wholeOnly = false): TapBoardSpec {
  const qs = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  return {
    kind: "plot",
    labels: qs.map((q) => (wholeOnly && q % 4 ? "" : <LenLabel key={q} q={q} size={11} />)),
    names: qs.map((q) => lenWords(q)),
    answer: qs.map((q) => data.filter((d) => d === q).length),
    max: 5,
    axisTitle: "crayon length (inches)",
  };
}
