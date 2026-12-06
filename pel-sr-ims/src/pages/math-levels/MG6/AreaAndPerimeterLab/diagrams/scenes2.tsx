import { A, O, C, Rd, AreaScene, BLUE, BLUE_SOFT, INK, ORANGE, PAPER, RED, RUG, VIOLET, VIOLET_SOFT, cellFor, rectPts, rectRows, rowsOf, runList, type Built } from "./apKit";

/*
 * Unit 2 (3.MD.7a, 7b) pictures. Rows first (decision 1): the top side tells
 * how many squares fit in a row (orange), the side tells how many rows
 * (blue); the rows are skip counted (7, 14, 21: each row lights up as it is
 * counted), then named once: "3 rows of 7. We write 3 × 7." (Mr. Lee
 * 2026-12-05, rule page Q2). A missing side is found by skip counting until
 * the area is reached (no ÷ sign).
 */

export interface SidesOpts {
  /** The unit word: "units" (default), "feet", "meters", "centimeters". */
  unit?: string;
  /** Draw a rug under the squares (a real-world picture). */
  rug?: boolean;
  ask?: string;
  /** Teach "long" and "wide" once (round 1, E1-03): long is the top (across), wide is the side. */
  teachLW?: boolean;
}

const one = (unit: string) => (unit === "feet" ? "foot" : unit.replace(/s$/, ""));

/**
 * A rectangle with its sides labeled and no lines inside. Frames: ask, (rug:
 * one), topRow, rows, add, write, area; still hint frames hintTop, hintSide.
 */
export function sidesFrames(R: number, Cn: number, o: SidesOpts = {}): Built<"ask" | "lw" | "one" | "topRow" | "rows" | "add" | "write" | "area" | "hintTop" | "hintSide"> {
  const unit = o.unit ?? "units";
  const s = cellFor(R, Cn, 230, 160);
  const x0 = unit === "units" ? 40 : 66;
  const y0 = 40;
  const sc = new AreaScene(Math.max(x0 + Cn * s + 80, 300), y0 + R * s + 24, s);
  if (o.rug) sc.box("rug", x0 - 6, y0 - 6, Cn * s + 12, R * s + 12, { fill: RUG, stroke: "#b45309", sw: 2 });
  else sc.box("bg", x0, y0, Cn * s, R * s, { fill: PAPER, sw: 0 });
  sc.rows("t", x0, y0, rectRows(R, Cn), { fill: o.rug ? "rgba(201,214,250,.85)" : BLUE_SOFT });
  sc.box("box", x0, y0, Cn * s, R * s);
  const topTxt = unit === "units" ? `${Cn} units` : `${Cn} ${unit}`;
  const sideTxt = unit === "units" ? `${R}` : `${R} ${unit}`;
  sc.text("top", x0 + (Cn * s) / 2, y0 - 26, topTxt, ORANGE, 17);
  sc.text("left", x0 - (unit === "units" ? 16 : 34), y0 + (R * s) / 2 - 11, sideTxt, BLUE, 17);
  sc.shape("ringTop", { pts: rectPts(x0 + (Cn * s) / 2 - 46, y0 - 30, 92, 26), fill: "none", stroke: VIOLET, sw: 3, op: 0 });
  sc.shape("ringSide", { pts: rectPts(x0 - (unit === "units" ? 32 : 66), y0 + (R * s) / 2 - 15, unit === "units" ? 32 : 64, 30), fill: "none", stroke: VIOLET, sw: 3, op: 0 });
  sc.shape("oneRing", { pts: rectPts(x0, y0, s, s), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  sc.text("oneL", x0 + Cn * s + 40, y0 + 2, `1 square ${one(unit)}`, VIOLET, 13, true);
  sc.runs("t", x0 + Cn * s + 30, y0, Array.from({ length: R }, (_, k) => Cn * (k + 1)));
  const askK = sc.snap(
    o.ask ??
      (unit === "units" ? (
        <>
          This rectangle is <O>{Cn} units</O> long and <A>{R} units</A> wide. What is its area?
        </>
      ) : (
        <>
          It is <O>
            {Cn} {unit}
          </O>{" "}
          long and <A>
            {R} {unit}
          </A>{" "}
          wide. How much space does it cover?
        </>
      ))
  );
  let lwK = askK;
  if (o.teachLW) {
    sc.g("ringTop", { op: 1 }).g("ringSide", { op: 1 });
    lwK = sc.snap(
      <>
        The top is <O>
          {Cn} {unit}
        </O>{" "}
        long. The side is <A>
          {R} {unit}
        </A>{" "}
        wide.
      </>
    );
    sc.g("ringTop", { op: 0 }).g("ringSide", { op: 0 });
  }
  let oneK = askK;
  if (unit !== "units") {
    sc.showRow("t", 0);
    sc.g("oneRing", { op: 1 });
    sc.reveal("oneL");
    oneK = sc.snap(
      <>
        Use squares that are 1 {one(unit)} on each side. Each one is 1 <A>square {one(unit)}</A>.
      </>
    );
    sc.g("oneRing", { op: 0 });
    sc.conceal("oneL");
  }
  sc.showRow("t", 0);
  sc.g("ringTop", { op: 1 });
  const topRow = sc.snap(
    <>
      The top side is <O>{Cn}</O>. So <O>{Cn}</O> squares fit in each <A>row</A>.
    </>
  );
  sc.g("ringTop", { op: 0 }).g("ringSide", { op: 1 });
  for (let r = 1; r < R; r++) sc.showRow("t", r, 300 + (r - 1) * 600);
  const rows = sc.snap(
    <>
      The side is <A>{R}</A>. So there are <A>{R}</A> rows.
    </>
  );
  sc.g("ringSide", { op: 0 });
  // Decision 2026-12-05 (rule page Q2): skip count the rows first. Each row
  // lights up (violet, like its count) as its running count shows.
  for (let r = 0; r < R; r++) {
    sc.g(`tr${r}`, { fill: VIOLET_SOFT, stroke: VIOLET, delay: 400 + r * 900 });
    sc.reveal(`trun${r}`, 400 + r * 900);
  }
  const add = sc.snap(
    <>
      Skip count the <A>rows</A> by {Cn}s: {runList(Cn, R)}.
    </>,
    { work: <>{runList(Cn, R - 1)}{R > 1 ? ", " : ""}<C>{R * Cn}</C></> }
  );
  const write = sc.snap(
    <>
      <A>{R}</A> rows of <O>{Cn}</O>. We write <A>{R}</A> × <O>{Cn}</O>.
    </>,
    { work: <><A>{R}</A> × <O>{Cn}</O></>, speak: `${R} rows of ${Cn}. We write ${R} times ${Cn}.` }
  );
  const area = sc.snap(
    <>
      <A>{R}</A> × <O>{Cn}</O> = <C>{R * Cn}</C>. The <C>area</C> is <C>{R * Cn}</C> square {unit}.
    </>,
    { work: <><A>{R}</A> × <O>{Cn}</O> = <C>{R * Cn}</C></> }
  );
  // Still hint frames: nothing inside, one side ringed (the rows back to blue).
  const rowFill = o.rug ? "rgba(201,214,250,.85)" : BLUE_SOFT;
  for (let r = 0; r < R; r++) {
    sc.g(`tr${r}`, { fill: rowFill, stroke: BLUE });
    sc.hideRow("t", r);
    sc.conceal(`trun${r}`);
  }
  sc.g("ringTop", { op: 1 });
  const hintTop = sc.snap("Look at the top side.");
  sc.g("ringTop", { op: 0 }).g("ringSide", { op: 1 });
  sc.showRow("t", 0);
  const hintSide = sc.snap("Look at the side.");
  return { frames: sc.frames, at: { ask: askK, lw: lwK, one: oneK, topRow, rows, add, write, area, hintTop, hintSide } };
}

/**
 * "Add the sides?" (Check Q3's show-it): the sides added make a few squares
 * along the top and the side, with gaps; then the rows of the top fill it.
 */
export function addSidesTrapFrames(R: number, Cn: number): Built<"ask" | "trap" | "fill"> {
  const s = cellFor(R, Cn, 230, 160);
  const x0 = 40;
  const y0 = 40;
  const sc = new AreaScene(Math.max(x0 + Cn * s + 80, 300), y0 + R * s + 24, s);
  sc.box("bg", x0, y0, Cn * s, R * s, { fill: PAPER, sw: 0 });
  sc.rows("top", x0, y0, [{ c0: 0, n: Cn }]);
  sc.rows("side", x0, y0 + s, Array.from({ length: R - 1 }, () => ({ c0: 0, n: 1 })));
  sc.rows("t", x0, y0, rectRows(R, Cn));
  sc.box("box", x0, y0, Cn * s, R * s);
  sc.text("top", x0 + (Cn * s) / 2, y0 - 26, `${Cn} units`, ORANGE, 17);
  sc.text("left", x0 - 16, y0 + (R * s) / 2 - 11, String(R), BLUE, 17);
  sc.text("gaps", x0 + (Cn * s) / 2 + s / 2, y0 + (R * s) / 2 - 4, "Gaps!", RED, 20, true);
  sc.runs("t", x0 + Cn * s + 30, y0, Array.from({ length: R }, (_, k) => Cn * (k + 1)));
  const ask = sc.snap("How do we find the area?");
  sc.showRow("top", 0, 200);
  for (let r = 0; r < R - 1; r++) sc.showRow("side", r, 600 + r * 300);
  sc.reveal("gaps", 1200 + R * 300);
  const trap = sc.snap(
    <>
      {R} + {Cn} = {R + Cn} squares. They do not cover it. <Rd>Gaps!</Rd>
    </>,
    { speak: `${R} plus ${Cn} is ${R + Cn} squares. They do not cover it. Gaps!` }
  );
  sc.conceal("gaps");
  sc.hideRow("top", 0);
  for (let r = 0; r < R - 1; r++) sc.hideRow("side", r);
  for (let r = 0; r < R; r++) {
    sc.showRow("t", r, 300 + r * 800);
    sc.reveal(`trun${r}`, 300 + r * 800);
  }
  const fill = sc.snap(
    <>
      Skip count the <A>rows</A> by {Cn}s: {runList(Cn, R)}.
    </>,
    { work: <>{runList(Cn, R - 1)}{R > 1 ? ", " : ""}<C>{R * Cn}</C></> }
  );
  return { frames: sc.frames, at: { ask, trap, fill } };
}

/**
 * A missing side: the area and the top are given, the side is "?". Rows are
 * added until the area is reached; the number of rows is the side. Nothing
 * inside is drawn while asked (no lines, no marks: the picture must not
 * print the answer).
 */
export function missingSideFrames(area: number, Cn: number, o: { unit?: string; bare?: boolean } = {}): Built<"ask" | "row1" | "rows" | "answer" | "write" | "len"> {
  const unit = o.unit ?? "units";
  const R = area / Cn;
  const s = cellFor(R, Cn, 230, 160);
  const x0 = 64;
  const y0 = 64;
  const sc = new AreaScene(Math.max(x0 + Cn * s + 80, 300), y0 + R * s + 24, s);
  sc.box("bg", x0, y0, Cn * s, R * s, { fill: PAPER, sw: 0 });
  sc.rows("t", x0, y0, rectRows(R, Cn));
  sc.box("box", x0, y0, Cn * s, R * s);
  sc.text("areaL", x0 + (Cn * s) / 2, 4, `Area: ${area} square ${unit}`, VIOLET, 16);
  sc.text("top", x0 + (Cn * s) / 2, y0 - 26, unit === "units" ? String(Cn) : `${Cn} ${unit}`, ORANGE, 17);
  sc.shape("q", { pts: rectPts(x0 - 46, y0 + (R * s) / 2 - 16, 34, 32), fill: "#fff", stroke: VIOLET, sw: 2.5, dash: "5 4" });
  sc.text("qm", x0 - 29, y0 + (R * s) / 2 - 12, "?", VIOLET, 20);
  sc.text("side", x0 - 29, y0 + (R * s) / 2 - 12, String(R), BLUE, 20, true);
  for (let r = 0; r < R; r++) sc.text(`rn${r}`, x0 + s / 2, y0 + r * s + s / 2 - 10, String(r + 1), BLUE, 15, true);
  sc.runs("t", x0 + Cn * s + 30, y0, Array.from({ length: R }, (_, k) => Cn * (k + 1)));
  const ask = sc.snap(
    <>
      The <C>area</C> is <C>{area}</C> square {unit}. The top is <O>{Cn}</O>. How long is the side?
    </>
  );
  sc.showRow("t", 0);
  sc.reveal("trun0", 400);
  const row1 = sc.snap(
    <>
      <O>{Cn}</O> squares fit in each <A>row</A>. One row is {Cn}.
    </>
  );
  for (let r = 1; r < R; r++) {
    sc.showRow("t", r, 300 + (r - 1) * 900);
    sc.reveal(`trun${r}`, 500 + (r - 1) * 900);
  }
  const rows = sc.snap(
    <>
      Skip count by {Cn}s until you reach <C>{area}</C>: {runList(Cn, R)}.
    </>
  );
  for (let r = 0; r < R; r++) sc.reveal(`rn${r}`, 300 + r * 500);
  sc.conceal("qm");
  sc.reveal("side", 300 + R * 500);
  sc.g("q", { stroke: BLUE });
  const answer = sc.snap(
    <>
      That is <A>{R}</A> rows. The side is <A>{R}</A>
      {o.bare ? "" : ` ${unit} long`}.
    </>
  );
  const write = sc.snap(
    <>
      <A>{R}</A> × <O>{Cn}</O> = <C>{area}</C>.
    </>,
    { work: <><A>{R}</A> × <O>{Cn}</O> = <C>{area}</C></>, speak: `${R} times ${Cn} is ${area}.` }
  );
  // `bare` (round 1, C1-22 rule): the unit waits for the unit pick; this last frame says it.
  const len = o.bare
    ? sc.snap(
        <>
          A side is a length: <A>{R}</A> {unit}.
        </>
      )
    : write;
  return { frames: sc.frames, at: { ask, row1, rows, answer, write, len } };
}

/** A covered rectangle with no labels (for "which sentence matches?"). */
export function tiledFrames(R: number, Cn: number): Built<"ask"> {
  const s = cellFor(R, Cn, 230, 160);
  const x0 = 20;
  const y0 = 16;
  const sc = new AreaScene(Math.max(x0 + Cn * s + 30, 240), y0 + R * s + 16, s);
  sc.rows("t", x0, y0, rectRows(R, Cn), { shown: true });
  sc.box("box", x0, y0, Cn * s, R * s, { stroke: INK });
  const ask = sc.snap("");
  return { frames: sc.frames, at: { ask } };
}

/**
 * "1 unit longer" (round 1, C1-10): R rows of Cn and one more square in each
 * row (a violet column). Frames: ask (the new column drawn in, no totals),
 * old (the old rectangle ringed), add (R more), area.
 */
export function moreColFrames(R: number, Cn: number): Built<"ask" | "old" | "add" | "area"> {
  const s = cellFor(R, Cn + 1, 240, 170);
  const x0 = 40;
  const y0 = 40;
  const sc = new AreaScene(Math.max(x0 + (Cn + 1) * s + 80, 300), y0 + R * s + 40, s);
  sc.rows("t", x0, y0, rectRows(R, Cn), { shown: true });
  sc.rows("n", x0, y0, rectRows(R, 1, Cn), { shown: true, fill: VIOLET_SOFT, stroke: VIOLET, five: false });
  // Decision 6: the thicker 5-line also sits between the old rows and the new square when Cn is 5.
  if (Cn === 5) for (let k = 0; k < R; k++) sc.line(`nf${k}`, { a: [x0 + 5 * s, y0 + k * s], b: [x0 + 5 * s, y0 + (k + 1) * s], color: "var(--aap-five, #1e3a8a)", sw: 3.5 });
  sc.box("box", x0, y0, (Cn + 1) * s, R * s);
  sc.text("top", x0 + ((Cn + 1) * s) / 2, y0 - 26, `${Cn + 1} units`, ORANGE, 17);
  sc.text("left", x0 - 16, y0 + (R * s) / 2 - 11, String(R), BLUE, 17);
  sc.shape("oldRing", { pts: rectPts(x0 - 3, y0 - 3, Cn * s + 6, R * s + 6), fill: "none", stroke: BLUE, sw: 4, op: 0 });
  sc.shape("newRing", { pts: rectPts(x0 + Cn * s - 1, y0 - 3, s + 4, R * s + 6), fill: "none", stroke: VIOLET, sw: 4, op: 0 });
  sc.text("old", x0 + (Cn * s) / 2, y0 + R * s + 10, String(R * Cn), VIOLET, 18, true);
  sc.text("new", x0 + (Cn + 1) * s + 40, y0 + (R * s) / 2 - 11, `${R} more`, VIOLET, 16, true);
  sc.text("cap", x0 + ((Cn + 1) * s) / 2, 4, `${R * (Cn + 1)} square units`, VIOLET, 17, true);
  const ask = sc.snap(
    <>
      1 unit longer: each <A>row</A> gets 1 more square.
    </>
  );
  sc.g("oldRing", { op: 1 });
  sc.reveal("old", 400);
  const old = sc.snap(
    <>
      Before: {rowsOf(R, Cn)} = <C>{R * Cn}</C>.
    </>
  );
  sc.g("oldRing", { op: 0 }).g("newRing", { op: 1 });
  sc.reveal("new", 400);
  const add = sc.snap(
    <>
      {R} <A>rows</A>, 1 more in each: {R} more. {R * Cn} + {R} = <C>{R * (Cn + 1)}</C>.
    </>,
    { work: <>{R * Cn} + {R} = <C>{R * (Cn + 1)}</C></> }
  );
  sc.g("newRing", { op: 0 });
  sc.reveal("cap");
  const area = sc.snap(
    <>
      {rowsOf(R, Cn + 1)}. The <C>area</C> is now <C>{R * (Cn + 1)}</C> square units.
    </>
  );
  return { frames: sc.frames, at: { ask, old, add, area } };
}
