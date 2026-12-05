import type { ReactNode } from "react";
import { Scene } from "../../../shared/anim/StepFrameKit";
import { A, C, BLUE, ORANGE, VIOLET, GREEN, PINK, CardNode, NL_PAD, NumberLineNode, Pic, Say, XNode } from "./mmd";
import type { Built } from "./scenesLength";
import { plural } from "../logic";

/*
 * Unit 6 (line plots and graphs) step-by-step pictures. A line plot gets one X
 * per measurement; picture graphs and bar graphs count by 1s (decision 10: the
 * one count-by-2 bar graph is a Practice challenge only). Rows of 5 with a gap
 * (chunk by 5). "How many more": line up, count on past the shorter bar.
 */

const xsWord = (n: number) => (n === 1 ? "X" : "X's");
const xsSay = (n: number) => (n === 1 ? "X" : "Xs");

/** "Make a line plot": each card's X flies above its number and stacks. `focus`: the stack to count. */
export function linePlotFrames(
  data: number[],
  lo: number,
  hi: number,
  o: { focus?: number; compare?: [number, number]; thing?: string; plotted?: boolean } = {}
): Built<"ask" | "place" | "focus" | "all" | "compare"> & { stack: Record<number, number> } {
  const thing = o.thing ?? "pencil";
  const sc = new Scene(340, 230);
  const px = Math.min(56, 300 / (hi - lo));
  const ly = 168;
  const x0 = 10;
  const pos = (v: number) => x0 + NL_PAD + (v - lo) * px;
  const cardXY = (i: number) => ({ x: 34 + (i % 5) * 46 + (i >= 5 ? 0 : 0), y: 4 + Math.floor(i / 5) * 34 });
  // Round 1 MME1-10: "5 in." on the cards; the first caption teaches "in." (the voice says "inches").
  data.forEach((v, i) => sc.txt(`cd${i}`, cardXY(i).x, cardXY(i).y, <CardNode>{`${v} in.`}</CardNode>, { w: 40, hide: !!o.plotted }));
  sc.txt("nl", x0 + ((hi - lo) * px + NL_PAD * 2) / 2, ly, <NumberLineNode min={lo} max={hi} px={px} extra={Array.from({ length: hi - lo + 1 }, (_, k) => lo + k)} />, { w: (hi - lo) * px + NL_PAD * 2 });
  sc.txt("un", x0 + ((hi - lo) * px) / 2 + NL_PAD, ly + 42, <Say size={12} color="#64748b">{`${thing} length (inches)`}</Say>);
  const stack: Record<number, number> = {};
  const spot: { x: number; y: number }[] = data.map((v) => {
    stack[v] = (stack[v] || 0) + 1;
    return { x: pos(v), y: ly - 6 - stack[v] * 22 };
  });
  data.forEach((_, i) => {
    const c = cardXY(i);
    sc.txt(`x${i}`, o.plotted ? spot[i].x : c.x, o.plotted ? spot[i].y : c.y + 3, <XNode />, { hide: !o.plotted });
  });
  const ask = o.plotted
    ? sc.snap("Here is a line plot.")
    : // Round 2 MME2-20: the caption and the voice say the same sentences.
      sc.snap(`We measured ${data.length} ${plural(thing)}. The cards say "in." That is short for inches.`, { speak: `We measured ${data.length} ${plural(thing)}. The cards say I N. That is short for inches.` });
  let place = ask;
  if (!o.plotted) {
    data.forEach((_, i) => {
      sc.set(`x${i}`, { hide: false, x: spot[i].x, y: spot[i].y, delay: i * 900 });
      sc.set(`cd${i}`, { hide: true, delay: i * 900 + 500 });
    });
    place = sc.snap(`Each ${thing} gets 1 X above its length: ${data.join(", ")}.`);
  }
  const top = o.focus ?? +Object.keys(stack).sort((p, q) => stack[+q] - stack[+p])[0];
  const cnt = stack[top] ?? 0;
  sc.put({ id: "bx", k: "slot", x: pos(top) - 18, y: ly - 10 - cnt * 22, w: 36, h: cnt * 22 + 6, c: VIOLET });
  const focus = sc.snap(
    <>
      <A>{`${cnt} ${xsWord(cnt)}`}</A> above {top}. {cnt} {cnt === 1 ? `${thing} is` : `${plural(thing)} are`} {top} inches long.
    </>,
    { speak: `${cnt} ${xsSay(cnt)} above ${top}. ${cnt} ${cnt === 1 ? `${thing} is` : `${plural(thing)} are`} ${top} inches long.` }
  );
  sc.drop("bx");
  const all = sc.snap(
    <>
      {data.length} {plural(thing)}. <A>{`${data.length} X's`}</A>. Each <A>X</A> is 1 {thing}.
    </>,
    { speak: `${data.length} ${plural(thing)}. ${data.length} Xs. Each X is 1 ${thing}.`, work: <><A>{`${data.length} X's`}</A> = {data.length} {plural(thing)}</> }
  );
  let compare = all;
  if (o.compare) {
    const [p, q] = o.compare;
    const a = stack[p] ?? 0;
    const b = stack[q] ?? 0;
    const [big, small] = a >= b ? [p, q] : [q, p];
    const sb = stack[small] ?? 0;
    const bb = stack[big] ?? 0;
    sc.put({ id: "cx", k: "slot", x: pos(big) - 18, y: ly - 10 - bb * 22, w: 36, h: (bb - sb) * 22 + 4, c: VIOLET });
    compare = sc.snap(`${bb} above ${big}. ${sb} above ${small}. Start at ${sb}: ${Array.from({ length: bb - sb }, (_, k) => sb + k + 1).join(", ")}. ${bb - sb} more ${xsWord(bb - sb)}.`, {
      work: (
        <>
          {bb} − {sb} = <C>{bb - sb}</C>
        </>
      ),
    });
  }
  return { frames: sc.frames, at: { ask, place, focus, all, compare }, stack };
}

export interface Cat {
  name: string;
  icon: string;
  n: number;
}
export const CAT_COLORS = [BLUE, ORANGE, GREEN, PINK];
export const CAT_TONES = ["a", "b", "h", "pink"] as const;

/**
 * Round 2 MMC2-01: a row whose name is a color word wears that color (label, bar,
 * numbers, tap board), never a position color ("Red" was drawn blue). Yellow is a
 * dark yellow so it can be read on white and on paper. Other rows: CAT_COLORS by position.
 */
const COLOR_WORDS: Record<string, string> = { Red: "#dc2626", Blue: "#2563eb", Green: "#16a34a", Yellow: "#ca8a04" };
export const catColor = (c: { name: string }, r: number): string => COLOR_WORDS[c.name] ?? CAT_COLORS[r % CAT_COLORS.length];
/** Every row's color, in order (for a TapBoardSpec's `colors`). */
export const catColors = (cats: { name: string }[]): string[] => cats.map((c, r) => catColor(c, r));

const CELL = 26;
const GX = 78;
// Round 1 MMC1-22: a number scale is evenly spaced (no gap after 5); picture rows keep their gap (gitem).
const gpos = (i: number) => GX + i * CELL;
const gitem = (j: number) => GX + j * CELL + (j >= 5 ? 8 : 0);

/** An axis of numbers 0 … n under a graph (counting by `by`). */
function axis(sc: Scene, y: number, n: number, by = 1, delay = 0) {
  for (let i = 0; i <= n; i++) sc.txt(`ax${i}`, gpos(i), y, <Say size={12} color="#334155">{i * by}</Say>, { delay: delay + i * 60 });
  sc.put({ id: "axl", k: "cube", x: GX, y: y - 3, w: gpos(n) - GX, h: 2, c: "#334155" });
}

/** A graph row's name in the row's color. */
const nameNode = (name: string, color: string): ReactNode => <Say size={14} color={color}>{name}</Say>;

/** "Picture graph to bar graph": pictures in rows (gap after 5); each row's bar grows to the same number on a scale of 1s. */
export function picToBarFrames(cats: Cat[]): Built<"ask" | "bars" | "barGraph" | "read"> {
  const rowY = (r: number) => 12 + r * 36;
  const sc = new Scene(350, 30 + cats.length * 36 + 40);
  const max = Math.max(...cats.map((c) => c.n));
  cats.forEach((c, r) => {
    sc.txt(`nm${r}`, 38, rowY(r) + 4, nameNode(c.name, catColor(cats[r], r)));
    sc.put({ id: `bar${r}`, k: "cube", x: GX, y: rowY(r) + 2, w: 0, h: 24, c: catColor(cats[r], r) });
    for (let j = 0; j < c.n; j++) sc.txt(`i${r}_${j}`, gitem(j) + 13, rowY(r), <Pic>{c.icon}</Pic>);
  });
  const ask = sc.snap("A picture graph. Each picture is 1 pet.");
  cats.forEach((c, r) => sc.set(`bar${r}`, { w: gpos(c.n) - GX, delay: r * 900 }));
  const bars = sc.snap("Make a bar for each row.");
  cats.forEach((c, r) => {
    for (let j = 0; j < c.n; j++) sc.set(`i${r}_${j}`, { hide: true });
  });
  axis(sc, rowY(cats.length) + 6, max + 1);
  const barGraph = sc.snap("Now it is a bar graph. The numbers are at the bottom.");
  cats.forEach((c, r) => sc.txt(`v${r}`, gpos(c.n) + 14, rowY(r) + 4, <Say size={15} color={catColor(cats[r], r)}>{c.n}</Say>, { delay: r * 800 }));
  // Round 3 MME3-04: the caption shows "Read the end of each bar." too, as the voice says it.
  const read = sc.snap(
    <>
      Read the end of each bar.{" "}
      {cats.map((c, r) => (
        <span key={r}>
          <span style={{ color: catColor(cats[r], r), fontWeight: 700 }}>{c.name}</span> {c.n}.{" "}
        </span>
      ))}
    </>,
    { speak: `Read the end of each bar. ${cats.map((c) => `${c.name} ${c.n}.`).join(" ")}` }
  );
  return { frames: sc.frames, at: { ask, bars, barGraph, read } };
}

/**
 * A bar graph (scale of 1s, or 2s for the Practice challenge) for reading,
 * "how many more" (count on past the shorter bar) and "in all" (put the bars end to end).
 */
export function barGraphFrames(
  cats: Cat[],
  o: { more?: [number, number]; inAll?: [number, number]; by?: 1 | 2; noValues?: boolean } = {}
): Built<"ask" | "read" | "moreAsk" | "moreLook" | "moreCount" | "more" | "allAsk" | "allJoin" | "allCount" | "all"> {
  const by = o.by ?? 1;
  const rowY = (r: number) => 12 + r * 40;
  const max = Math.max(...cats.map((c) => c.n));
  const top = Math.ceil((max + (o.inAll ? cats[o.inAll[1]].n : 0)) / by) + 1;
  const sc = new Scene(360, 30 + cats.length * 40 + 30);
  const w = (n: number) => gpos(n / by) - GX;
  cats.forEach((c, r) => {
    sc.txt(`nm${r}`, 38, rowY(r) + 4, nameNode(c.name, catColor(cats[r], r)));
    sc.put({ id: `bar${r}`, k: "cube", x: GX, y: rowY(r) + 2, w: w(c.n), h: 24, c: catColor(cats[r], r) });
  });
  axis(sc, rowY(cats.length) + 4, Math.min(top, 10), by);
  const ask = sc.snap(by === 2 ? "This bar graph counts by 2s." : "A bar graph. Read the end of each bar.", { speak: by === 2 ? "This bar graph counts by twos." : undefined });
  cats.forEach((c, r) => sc.txt(`v${r}`, GX + w(c.n) + 14, rowY(r) + 4, <Say size={15} color={catColor(cats[r], r)}>{c.n}</Say>, { delay: r * 700 }));
  const read = sc.snap(cats.map((c) => `${c.name} ${c.n}.`).join(" "));
  cats.forEach((_, r) => sc.drop(`v${r}`));
  const at = { ask, read, moreAsk: read, moreLook: read, moreCount: read, more: read, allAsk: read, allJoin: read, allCount: read, all: read };
  if (o.more) {
    const [p, q] = o.more;
    const big = cats[p];
    const small = cats[q];
    at.moreAsk = sc.snap(
      <>
        How many more <span style={{ color: catColor(cats[p], p), fontWeight: 700 }}>{big.name.toLowerCase()}</span> than <span style={{ color: catColor(cats[q], q), fontWeight: 700 }}>{small.name.toLowerCase()}</span>?
      </>
    );
    sc.put({ id: "gd", k: "cube", x: GX + w(small.n) - 1, y: rowY(Math.min(p, q)), w: 3, h: rowY(Math.max(p, q)) + 28 - rowY(Math.min(p, q)), c: VIOLET });
    sc.put({ id: "ex", k: "slot", x: GX + w(small.n), y: rowY(p) - 2, w: w(big.n) - w(small.n), h: 32, c: VIOLET });
    at.moreLook = sc.snap(
      <>
        Look past the end of the <span style={{ color: catColor(cats[q], q), fontWeight: 700 }}>{small.name.toLowerCase()}</span> bar.
      </>
    );
    const seq: number[] = [];
    for (let v = small.n + by; v <= big.n; v += by) seq.push(v);
    seq.forEach((v, i) => sc.txt(`m${v}`, GX + w(v) - 13, rowY(p) + 5, <Say size={13} color="#fff">{v}</Say>, { delay: i * 700 }));
    at.moreCount = sc.snap(`Start at ${small.n}. Count on: ${seq.join(", ")}.`);
    at.more = sc.snap(
      <>
        <C>{`${big.n - small.n} more`}</C>.
      </>,
      {
        work: (
          <>
            {big.n} − {small.n} = <C>{big.n - small.n}</C>
          </>
        ),
      }
    );
    sc.drop("gd").drop("ex");
    seq.forEach((v) => sc.drop(`m${v}`));
  }
  if (o.inAll) {
    const [p, q] = o.inAll;
    const a = cats[p];
    const b = cats[q];
    sc.put({ id: "copy", k: "cube", x: GX, y: rowY(q) + 2, w: w(b.n), h: 24, c: catColor(cats[q], q) });
    at.allAsk = sc.snap(
      <>
        <span style={{ color: catColor(cats[p], p), fontWeight: 700 }}>{a.name}</span> and <span style={{ color: catColor(cats[q], q), fontWeight: 700 }}>{b.name.toLowerCase()}</span> in all?
      </>
    );
    sc.set("copy", { x: GX + w(a.n), y: rowY(p) + 2 });
    at.allJoin = sc.snap("Put the bars end to end.");
    const seq: number[] = [];
    for (let v = a.n + by; v <= a.n + b.n; v += by) seq.push(v);
    seq.forEach((v, i) => sc.txt(`n${v}`, GX + w(v) - 13, rowY(p) + 5, <Say size={13} color="#fff">{v}</Say>, { delay: i * 700 }));
    at.allCount = sc.snap(`Start at ${a.n}. Count on: ${seq.join(", ")}.`);
    at.all = sc.snap(
      <>
        <C>{a.n + b.n}</C> in all.
      </>,
      {
        work: (
          <>
            {a.n} + {b.n} = <C>{a.n + b.n}</C>
          </>
        ),
      }
    );
  }
  return { frames: sc.frames, at };
}

/** The measured cards in a row (the picture over a tap-to-place line plot). */
export function cardsRow(data: number[]): ReactNode {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center" }} role="img" aria-label={`Cards: ${data.join(", ")} inches`} data-tts-skip>
      {data.map((v, i) => (
        <span key={i} style={{ marginRight: (i + 1) % 5 === 0 ? 8 : 0 }}>
          <CardNode>{`${v} in.`}</CardNode>
        </span>
      ))}
    </div>
  );
}

/** A picture graph (rows of pictures, gap after 5), counted row by row (Check, Practice, Test). */
export function picGraphFrames(cats: Cat[], each = "1 animal"): Built<"ask" | "count" | "done"> {
  const rowY = (r: number) => 12 + r * 36;
  const sc = new Scene(350, 24 + cats.length * 36 + 26);
  cats.forEach((c, r) => {
    sc.txt(`nm${r}`, 38, rowY(r) + 4, nameNode(c.name, catColor(cats[r], r)));
    for (let j = 0; j < c.n; j++) sc.txt(`i${r}_${j}`, gitem(j) + 13, rowY(r), <Pic>{c.icon}</Pic>);
  });
  sc.txt("key", 175, rowY(cats.length) + 4, <Say size={12} color="#64748b">{`Each picture is ${each}.`}</Say>);
  const ask = sc.snap(`A picture graph. Each picture is ${each}.`);
  cats.forEach((c, r) => {
    for (let j = 0; j < c.n; j++) sc.txt(`c${r}_${j}`, gitem(j) + 13, rowY(r) + 24, <Say size={10} color={catColor(cats[r], r)}>{j + 1}</Say>, { delay: (j + r * 2) * 300 });
  });
  const count = sc.snap(cats.map((c) => `${c.name}: ${c.n}.`).join(" "));
  const done = count;
  return { frames: sc.frames, at: { ask, count, done } };
}
