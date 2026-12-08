import type { ReactNode } from "react";
import { DotScene, arrayLayout, bagDotPos, bagSize, bagsLayout, pilePos, pileSize, type ArrayLayout } from "../../../shared/anim/DotFrames";
import type { Frame } from "../../../shared/anim/StepCheck";
import { palette } from "../../../shared/lib/palette";
import { A, C as Vi, Gn, O, Q, Rd } from "../dwWords";
import { DOTS, plural, round10, skipList, type DivPlan, type Thing } from "../dwLogic";

/*
 * MG7 Division & Word Problems: every moving picture (built 2026-12-06 from the
 * approved mockup's scenes, mockup/index.html, with Mr. Lee's answers). Each
 * builder returns a frame list for the shared step player plus the step index
 * of each named step (`at`), so the Watch, the Check show-its and Practice
 * Show me play the same steps (shared/anim/StepCheck.tsx).
 *
 * Pictures are dots, as in MG7 Multiplication (decision 2A: the same rows
 * picture as Unit 1): a loose pile is shared into bags one round at a time,
 * or bags are filled one at a time; arrays of dots are built a row at a time.
 * Colors (11A): bags / rows BLUE, how many in each ORANGE, the dots and the
 * total VIOLET, taken away RED with a slash, added GREEN, the unknown a dashed
 * grey "?" that takes its part's color when found. Division is met by doing it
 * first (1A): share or fill, skip count, then name ÷ once ("We write 12 ÷ 3 = 4").
 */

export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

const BLUE = palette.a;
const BLUE_S = palette.aSoft;
const ORANGE = palette.b;
const VIOLET = palette.c;
const VIOLET_S = palette.cSoft;
const PAPER = palette.paper;
const INK = palette.ink;
const MUTED = palette.muted;
const GREEN = "var(--qh, #16a34a)";
const GREEN_S = "var(--qh-soft, #dcfce7)";
const RED = "#dc2626";
const RED_S = "#fecaca";
const GREY = "#94a3b8";

/** Ms between two groups in a skip count (fast: by MG7 skip counts are known). */
const SKIP_MS = 520;
const DEAL_MS = 300;

const txt = (sc: DotScene, key: string, x: number, y: number, text: string, fill: string, size = 17, op = 0, anchor: "start" | "middle" | "end" = "middle") => sc.mark("t", key, { t: "t", x, y, text, fill, size, op, anchor });
const dot = (sc: DotScene, key: string, x: number, y: number, op = 1) => sc.mark("d", key, { t: "c", x, y, r: 6.5, fill: VIOLET_S, stroke: VIOLET, op });
const bag = (sc: DotScene, key: string, x: number, y: number, w: number, h: number, op = 1, stroke = BLUE) => sc.mark("b", key, { t: "r", x, y, w, h, rx: 14, fill: PAPER, stroke, sw: 2.5, op });
/** The unknown: a dashed grey box with "?" (centered on cx, top at y). */
function qbox(sc: DotScene, key: string, cx: number, y: number, op = 1, w = 30) {
  sc.mark("q", key, { t: "r", x: cx - w / 2, y, w, h: 24, rx: 6, stroke: GREY, sw: 2, dash: "5 4", fill: PAPER, op });
  // Its own text layer, always over the box.
  sc.mark("qt", `${key}t`, { t: "t", x: cx, y: y + 18, text: "?", fill: GREY, size: 17, op });
}
/** The unknown is found: the box takes its part's color and shows the number. */
function fillQ(sc: DotScene, key: string, value: number | string, color: string, delay = 0) {
  sc.m("q", key, { stroke: color, dash: undefined, op: 1, delay });
  sc.m("qt", `${key}t`, { text: String(value), fill: color, op: 1, delay });
}
/** Into / onto: "Share them equally into 3 bags" / "onto 3 plates" (round 1, E1-24). */
const intoW = (th: Thing) => (th.prep === "on" ? "onto" : "into");

// ===========================================================================
// Share equally: deal 1 to each bag, round by round (Units 1, 4)
// ===========================================================================

export type ShareAt = "start" | "given" | "round1" | "rounds" | "count" | "eq";

export interface ShareOpts {
  thing?: Thing;
  capStart?: ReactNode;
  workStart?: ReactNode;
  /** An extra step after the start (Unit 4 "12 = 3 × ?": "12 is the same as 3 groups of ?"). */
  given?: ReactNode;
  capEq?: ReactNode;
  workEq?: ReactNode;
  /** "We say 12 divided by 3." too (the first Watch example). */
  sayDiv?: boolean;
  /**
   * Round 1 (C1-15): the bags (and their "?") come in at the `given` step (or
   * the first round), so the asked picture is only the loose pile, the same
   * as the "make groups" picture's.
   */
  bagsLater?: boolean;
}

/**
 * N dots shared equally into G bags: the dots start in a loose pile, each round
 * gives 1 to every bag (the rounds skip count by G), then one bag is counted
 * and every "?" under a bag becomes the size. Then ÷ is named once.
 */
export function shareScene(N: number, G: number, o: ShareOpts = {}): Built<ShareAt> {
  const S = N / G;
  const th = o.thing ?? DOTS;
  const ps = pileSize(N);
  const top = 30 + ps.h + 30;
  const lay = bagsLayout(G, S, { top, minW: 330 });
  const sc = new DotScene(lay.W, lay.H + 6);
  const bagOp = o.bagsLater ? 0 : 1;
  for (let g = 0; g < G; g++) {
    const b = lay.bag(g);
    bag(sc, `bag${g}`, b.x, b.y, lay.bw, lay.bh, bagOp);
    qbox(sc, `q${g}`, b.x + lay.bw / 2, b.y + lay.bh + 6, bagOp);
  }
  const showBags = () => {
    for (let g = 0; g < G; g++) sc.m("b", `bag${g}`, { op: 1, delay: g * 150 }).m("q", `q${g}`, { op: 1, delay: g * 150 }).m("qt", `q${g}t`, { op: 1, delay: g * 150 });
  };
  const pile = pilePos(N, (lay.W - ps.w) / 2 + 8, 30);
  // The k-th dot dealt is taken from the end of the pile.
  for (let k = 0; k < N; k++) dot(sc, `d${k}`, pile[N - 1 - k].x, pile[N - 1 - k].y);
  txt(sc, "tot", 12, 22, `${N}`, VIOLET, 17, 1, "start");
  txt(sc, "run", lay.W - 10, 22, "", VIOLET, 17, 0, "end");
  const at: Partial<Record<ShareAt, number>> = {};
  at.start = sc.snap(
    o.capStart ?? (
      <>
        <Vi>{plural(N, th.one, th.many)}</Vi>. Share them equally {intoW(th)} <A>{plural(G, th.box, th.boxes)}</A>.
      </>
    ),
    { work: o.workStart }
  );
  if (o.bagsLater && o.given) showBags();
  at.given = o.given ? sc.snap(o.given, { work: o.workStart }) : at.start;
  if (o.bagsLater && !o.given) showBags();
  const list: number[] = [];
  for (let r = 0; r < S; r++) {
    for (let g = 0; g < G; g++) {
      const spot = lay.dots(g)[r];
      sc.m("d", `d${r * G + g}`, { x: spot.x, y: spot.y, delay: g * DEAL_MS });
    }
    list.push((r + 1) * G);
    sc.m("t", "run", { text: `${(r + 1) * G} shared`, op: 1, delay: G * DEAL_MS });
    const lastRound = r === S - 1;
    if (r === 0) {
      at.round1 = sc.snap(
        <>
          Give 1 to each {th.box}. One round uses <A>{G}</A>.
        </>,
        { work: <Vi>{G}</Vi> }
      );
      continue;
    }
    const k = sc.snap(
      lastRound ? (
        <>
          Again, 1 more {th.prep} each. <Vi>{list.join(", ")}</Vi>. All <Vi>{N}</Vi> are {th.prep} the {th.boxes}.
        </>
      ) : (
        <>
          Again, 1 more {th.prep} each {th.box}: <Vi>{list.join(", ")}</Vi>.
        </>
      ),
      { work: <Vi>{list.join(", ")}</Vi>, speak: lastRound ? `${(r + 1) * G}. All ${N} are ${th.prep} the ${th.boxes}.` : r === 1 ? `Again, 1 more ${th.prep} each ${th.box}. ${(r + 1) * G}.` : `${(r + 1) * G}.` }
    );
    if (lastRound) at.rounds = k;
  }
  if (at.rounds === undefined) at.rounds = at.round1!;
  sc.m("b", "bag0", { stroke: ORANGE, sw: 4 });
  for (let g = 0; g < G; g++) fillQ(sc, `q${g}`, S, ORANGE, 300 + g * 200);
  at.count = sc.snap(
    <>
      Count one {th.box}: <O>{S}</O>. Each {th.box} has <O>{S}</O>.
    </>
  );
  sc.m("b", "bag0", { stroke: BLUE, sw: 2.5 });
  at.eq = sc.snap(
    o.capEq ?? (
      <>
        <Vi>{N}</Vi> shared into <A>{G}</A> equal groups is <O>{S}</O> in each. We write <Vi>{N}</Vi> ÷ <A>{G}</A> = <O>{S}</O>.{o.sayDiv ? ` We say ${N} divided by ${G}.` : ""}
      </>
    ),
    {
      // Round 1 (E1-16): "We write 12 ÷ 3 = 4" is heard as "12 divided by 3" too; name the sign instead.
      speak: o.sayDiv && !o.capEq ? `${N} shared into ${G} equal groups is ${S} in each. We write it with the division sign. We say ${N} divided by ${G}.` : undefined,
      work: o.workEq ?? (
        <>
          <Vi>{N}</Vi> ÷ <A>{G}</A> = <O>{S}</O>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: at as Record<ShareAt, number> };
}

// ===========================================================================
// Make groups of S: fill a bag, then the next (Units 1, 4)
// ===========================================================================

export type GroupAt = "start" | "fill1" | "fill" | "count" | "eq";

export interface GroupOpts {
  thing?: Thing;
  capStart?: ReactNode;
  workStart?: ReactNode;
  capEq?: ReactNode;
  workEq?: ReactNode;
}

/**
 * N dots put S in each bag: one bag fills, then the rest (a running count over
 * each bag skip counts by S), then the bags are counted and ÷ is named once.
 */
export function groupScene(N: number, S: number, o: GroupOpts = {}): Built<GroupAt> {
  const G = N / S;
  const th = o.thing ?? DOTS;
  const ps = pileSize(N);
  const top = 30 + ps.h + 34;
  const lay = bagsLayout(G, S, { top, minW: 330 });
  const sc = new DotScene(lay.W, lay.H + 6);
  for (let g = 0; g < G; g++) {
    const b = lay.bag(g);
    bag(sc, `bag${g}`, b.x, b.y, lay.bw, lay.bh, 0);
    txt(sc, `bn${g}`, b.x + lay.bw / 2, b.y + lay.bh + 22, String(g + 1), BLUE, 17);
  }
  const pile = pilePos(N, (lay.W - ps.w) / 2 + 8, 30);
  for (let k = 0; k < N; k++) dot(sc, `d${k}`, pile[N - 1 - k].x, pile[N - 1 - k].y);
  for (let g = 0; g < G; g++) {
    const b = lay.bag(g);
    txt(sc, `run${g}`, b.x + lay.bw / 2, b.y - 8, String(S * (g + 1)), VIOLET, 16);
  }
  txt(sc, "tot", 12, 22, `${N}`, VIOLET, 17, 1, "start");
  const at: Partial<Record<GroupAt, number>> = {};
  at.start = sc.snap(
    o.capStart ?? (
      <>
        <Vi>{plural(N, th.one, th.many)}</Vi>. Put <O>{S}</O> {th.prep} each {th.box}. How many <A>{th.boxes}</A>?
      </>
    ),
    { work: o.workStart }
  );
  const fillBag = (g: number, delay: number) => {
    sc.m("b", `bag${g}`, { op: 1, delay });
    lay.dots(g).forEach((p, k) => sc.m("d", `d${g * S + k}`, { x: p.x, y: p.y, delay: delay + k * 140 }));
    sc.m("t", `run${g}`, { op: 1, delay: delay + S * 140 });
  };
  fillBag(0, 0);
  at.fill1 = sc.snap(
    <>
      Fill a {th.box} with <O>{S}</O>.
    </>,
    { work: <Vi>{S}</Vi> }
  );
  for (let g = 1; g < G; g++) fillBag(g, (g - 1) * (SKIP_MS + S * 60));
  at.fill = sc.snap(
    <>
      Fill the next {G - 1 === 1 ? th.box : th.boxes}: <Vi>{skipList(S, G)}</Vi>. No {th.many} are left.
    </>,
    { work: <Vi>{skipList(S, G)}</Vi>, speak: `Fill the next ${G - 1 === 1 ? th.box : th.boxes}. ${skipList(S, G - 1, S)}. No ${th.many} are left.` }
  );
  for (let g = 0; g < G; g++) sc.m("t", `bn${g}`, { op: 1, delay: g * 300 });
  at.count = sc.snap(
    <>
      Count the {th.boxes}: <A>{plural(G, th.box, th.boxes)}</A>.
    </>
  );
  at.eq = sc.snap(
    o.capEq ?? (
      <>
        <Vi>{N}</Vi> in groups of <O>{S}</O> is <A>{G}</A> groups. We write <Vi>{N}</Vi> ÷ <O>{S}</O> = <A>{G}</A>.
      </>
    ),
    {
      work: o.workEq ?? (
        <>
          <Vi>{N}</Vi> ÷ <O>{S}</O> = <A>{G}</A>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: at as Record<GroupAt, number> };
}

// ===========================================================================
// Arrays built a row at a time (Units 1, 2)
// ===========================================================================

export type RowsAt = "start" | "think" | "row1" | "rows" | "count" | "eq" | "other" | "flip" | "extra";

export interface RowsOpts {
  noun?: string;
  capStart?: ReactNode;
  workStart?: ReactNode;
  /** Unit 2: "32 ÷ 8 = ?" turns into "? × 8 = 32" (decision 2A). */
  think?: boolean;
  /** Unit 2 Watch (round 1, E1-15): the think step also says "The numbers we multiply are called factors." */
  factorLine?: boolean;
  /** Read the array the other way after (Unit 1 tab). */
  flip?: boolean;
  /**
   * Round 1 (C1-04): a frame after `eq` with the rows counted but the orange
   * "C in each row" label and the running totals hidden, to ask "The other
   * way: N ÷ R = ☐" on (Practice and Check only, not the Watch).
   */
  other?: boolean;
  /** Round 2 (C2-29): the `other` frame's own caption and work line (Unit 2 "Check Ana's answer"). */
  otherCap?: { cap: ReactNode; work?: ReactNode };
  /**
   * Round 3 (C3-41): room for one more row under the R rows (Unit 2 "Is it
   * right?" when the claim is one row too many). "room" only makes the room, so
   * the asked picture is the same size; "show" adds one more frame after `rows`,
   * `extra`: a dashed row of C and its running total (the frames after it are
   * as before, so `other` and `rows` can still be asked on). Both builds pass
   * it, so the two pictures line up.
   */
  extraRow?: "room" | "show";
  /**
   * Round 1 (C1-08): the asked number is how many in each row, so the orange
   * "C in each row" label stays hidden until it is found. Default: the label
   * shows from the start (the story gives it). Round 2 (C2-28): the pile is
   * dealt into the R rows round by round (1 to each row per round, as
   * `shareScene`): `start` the pile and the R rows, `row1` the first round,
   * `rows` all the rounds, `count` one row counted ("C in each row"), `eq`.
   */
  eachUnknown?: boolean;
  capEq?: ReactNode;
}

const spFor = (R: number, C: number, room = 220) => Math.max(15, Math.min(26, Math.floor(room / Math.max(R, C, 1))));

/**
 * The array's dots. `pile`: each dot starts in a loose pile at the top (round 1,
 * C1-01: the asked picture shows the N dots to work from); else hidden just
 * above its spot. The k-th dot placed (row by row) is taken from the end of the pile.
 */
function putRows(sc: DotScene, lay: ArrayLayout, R: number, C: number, shown: boolean, pile?: { x: number; y: number }[], dealt = false) {
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      const p = lay.at(r, c);
      // `dealt`: placed column by column (1 to each row per round), still taken from the end of the pile.
      const q = pile && !shown ? pile[R * C - 1 - (dealt ? c * R + r : r * C + c)] : null;
      sc.mark("d", `d${r}_${c}`, { t: "c", x: q ? q.x : p.x, y: q ? q.y : shown ? p.y : p.y - 14, r: Math.min(7, lay.sp * 0.3), fill: VIOLET_S, stroke: VIOLET, op: shown || q ? 1 : 0 });
    }
}
const rowKeys = (r: number, C: number) => Array.from({ length: C }, (_, c) => `d${r}_${c}`);
function rowFrame(sc: DotScene, lay: ArrayLayout, R: number, C: number) {
  const xL = lay.at(0, 0).x - lay.sp / 2 - 5;
  const xR = lay.right(C - 1) + 5;
  for (let r = 0; r < R; r++) {
    const y = lay.at(r, 0).y;
    sc.mark("b", `ring${r}`, { t: "r", x: xL, y: y - lay.sp / 2 + 2, w: xR - xL, h: lay.sp - 4, rx: (lay.sp - 4) / 2, stroke: BLUE, sw: 2.5, op: 0 });
    txt(sc, `rt${r}`, xR + 10, y + 6, String(C * (r + 1)), VIOLET, 16, 0, "start");
    txt(sc, `rn${r}`, xL - 8, y + 5, String(r + 1), BLUE, 15, 0, "end");
  }
  txt(sc, "top", (lay.at(0, 0).x + lay.at(0, C - 1).x) / 2, lay.y0 - lay.sp / 2 - 10, `${C} in each row`, ORANGE, 15);
  return { xL, xR };
}
/** Round 1 (C1-04): rows counted, the "in each row" label and running totals hidden. */
function hideEach(sc: DotScene, R: number) {
  sc.m("t", "top", { op: 0 });
  for (let r = 0; r < R; r++) sc.m("t", `rt${r}`, { op: 0 }).m("t", `rn${r}`, { op: 1, text: String(r + 1) }).m("b", `ring${r}`, { op: 1, stroke: BLUE });
}

/** N dots in rows of C: rows are made from the pile one at a time (skip count), then the rows are counted. */
export function rowsScene(N: number, C: number, o: RowsOpts = {}): Built<RowsAt> {
  const R = N / C;
  const Rl = o.extraRow ? R + 1 : R;
  const sp = spFor(Rl, C);
  const ps = pileSize(N);
  const lay = arrayLayout(Rl, C, { sp, left: 64, right: 84, top: 30 + ps.h + 44, bottom: 24 });
  const sc = new DotScene(lay.W, lay.H);
  rowFrame(sc, lay, R, C);
  putRows(sc, lay, R, C, false, pilePos(N, (lay.W - ps.w) / 2 + 8, 30), !!o.eachUnknown);
  txt(sc, "tot", 12, 22, `${N}`, VIOLET, 17, 1, "start");
  if (!o.eachUnknown) sc.m("t", "top", { op: 1 });
  const noun = o.noun ?? "dots";
  const at: Partial<Record<RowsAt, number>> = {};
  if (o.eachUnknown) {
    // Round 2 (C2-28): deal the pile into the R rows, 1 to each row per round.
    for (let r = 0; r < R; r++) sc.m("b", `ring${r}`, { op: 1 }).m("t", `rn${r}`, { op: 1 });
    txt(sc, "run", lay.W - 10, 22, "", VIOLET, 17, 0, "end");
    at.start = sc.snap(
      o.capStart ?? (
        <>
          <Vi>
            {N} {noun}
          </Vi>{" "}
          in <A>{plural(R, "row")}</A>. How many in each row?
        </>
      ),
      { work: o.workStart }
    );
    at.think = at.start;
    const list: number[] = [];
    for (let c = 0; c < C; c++) {
      for (let r = 0; r < R; r++) sc.m("d", `d${r}_${c}`, { x: lay.at(r, c).x, y: lay.at(r, c).y, op: 1, delay: r * DEAL_MS });
      list.push((c + 1) * R);
      sc.m("t", "run", { text: `${(c + 1) * R} shared`, op: 1, delay: R * DEAL_MS });
      if (c === 0) {
        at.row1 = sc.snap(
          <>
            Give 1 to each row. One round uses <A>{R}</A>.
          </>,
          { work: <Vi>{R}</Vi> }
        );
        continue;
      }
      const last = c === C - 1;
      const k = sc.snap(
        last ? (
          <>
            Again, 1 more in each row. <Vi>{list.join(", ")}</Vi>. All <Vi>{N}</Vi> are in the rows.
          </>
        ) : (
          <>
            Again, 1 more in each row: <Vi>{list.join(", ")}</Vi>.
          </>
        ),
        { work: <Vi>{list.join(", ")}</Vi>, speak: last ? `${(c + 1) * R}. All ${N} are in the rows.` : c === 1 ? `Again, 1 more in each row. ${(c + 1) * R}.` : `${(c + 1) * R}.` }
      );
      if (last) at.rows = k;
    }
    if (at.rows === undefined) at.rows = at.row1!;
    sc.m("b", "ring0", { stroke: ORANGE, sw: 4 }).m("t", "top", { op: 1 });
    at.count = sc.snap(
      <>
        Count one row: <O>{C}</O> in each row.
      </>
    );
    sc.m("b", "ring0", { stroke: BLUE, sw: 2.5 });
    at.eq = sc.snap(
      o.capEq ?? (
        <>
          <Vi>{N}</Vi> in <A>{plural(R, "row")}</A> is <O>{C}</O> in each row. We write <Vi>{N}</Vi> ÷ <A>{R}</A> = <O>{C}</O>.
        </>
      ),
      {
        work: (
          <>
            <Vi>{N}</Vi> ÷ <A>{R}</A> = <O>{C}</O>
          </>
        ),
      }
    );
    at.other = at.flip = at.extra = at.eq;
    return { frames: sc.frames, at: at as Record<RowsAt, number> };
  }
  at.start = sc.snap(
    o.capStart ?? (
      <>
        <Vi>
          {N} {noun}
        </Vi>
        . <O>{C}</O> in each row. How many <A>rows</A>?
      </>
    ),
    { work: o.workStart }
  );
  if (o.think) {
    at.think = sc.snap(
      <>
        Think: what times <O>{C}</O> is <Vi>{N}</Vi>? <Q /> × <O>{C}</O> = <Vi>{N}</Vi>.{o.factorLine ? " The numbers we multiply are called factors." : ""}
      </>,
      {
        work: (
          <>
            <Q /> × <O>{C}</O> = <Vi>{N}</Vi>
          </>
        ),
        speak: `Think: what number times ${C} is ${N}?${o.factorLine ? " The numbers we multiply are called factors." : ""}`,
      }
    );
  } else at.think = at.start;
  sc.ms("d", rowKeys(0, C), (_, c) => ({ x: lay.at(0, c).x, y: lay.at(0, c).y, op: 1, delay: c * 50 }));
  sc.m("t", "rt0", { op: 1, delay: C * 50 }).m("t", "top", { op: 1 });
  at.row1 = sc.snap(
    <>
      Put <O>{C}</O> in a row: <Vi>{C}</Vi>.
    </>
  );
  for (let r = 1; r < R; r++) {
    sc.ms("d", rowKeys(r, C), (_, c) => ({ x: lay.at(r, c).x, y: lay.at(r, c).y, op: 1, delay: (r - 1) * SKIP_MS + c * 30 }));
    sc.m("t", `rt${r}`, { op: 1, delay: (r - 1) * SKIP_MS + C * 30 });
  }
  at.rows = sc.snap(
    <>
      Skip count by <O>{C}s</O>: <Vi>{skipList(C, R)}</Vi>.
    </>,
    { work: <Vi>{skipList(C, R)}</Vi> }
  );
  if (o.extraRow) {
    // Round 3 (C3-41): one more row, dashed, with its running total.
    const y = lay.at(R, 0).y;
    const xL = lay.at(0, 0).x - lay.sp / 2 - 5;
    const xR = lay.right(C - 1) + 5;
    sc.mark("b", "xring", { t: "r", x: xL, y: y - lay.sp / 2 + 2, w: xR - xL, h: lay.sp - 4, rx: (lay.sp - 4) / 2, stroke: VIOLET, sw: 2, dash: "5 4", op: 0 });
    for (let c = 0; c < C; c++) sc.mark("d", `x_${c}`, { t: "c", x: lay.at(R, c).x, y, r: Math.min(7, lay.sp * 0.3), fill: PAPER, stroke: VIOLET, op: 0 });
    txt(sc, "xrt", xR + 10, y + 6, String(C * (R + 1)), VIOLET, 16, 0, "start");
    if (o.extraRow === "show") {
      sc.m("b", "xring", { op: 1 }).m("t", "xrt", { op: 1, delay: C * 50 });
      for (let c = 0; c < C; c++) sc.m("d", `x_${c}`, { op: 1, delay: c * 50 });
      at.extra = sc.snap(
        <>
          One more row of <O>{C}</O>: <Vi>{C * (R + 1)}</Vi>.
        </>,
        { work: <Vi>{skipList(C, R + 1)}</Vi> }
      );
      // Gone again for the frames after it (their own build has the same frames from here on).
      sc.m("b", "xring", { op: 0 }).m("t", "xrt", { op: 0 });
      for (let c = 0; c < C; c++) sc.m("d", `x_${c}`, { op: 0 });
    }
  }
  for (let r = 0; r < R; r++) sc.m("t", `rn${r}`, { op: 1, delay: r * 300 }).m("b", `ring${r}`, { op: 1, delay: r * 300 });
  at.count = sc.snap(
    <>
      Count the rows: <A>{plural(R, "row")}</A>.
    </>
  );
  at.eq = sc.snap(
    o.capEq ??
      (o.think ? (
        <>
          <A>{R}</A> × <O>{C}</O> = <Vi>{N}</Vi>. So <Vi>{N}</Vi> ÷ <O>{C}</O> = <A>{R}</A>.
        </>
      ) : (
        <>
          <Vi>{N}</Vi> in rows of <O>{C}</O> is <A>{plural(R, "row")}</A>. We write <Vi>{N}</Vi> ÷ <O>{C}</O> = <A>{R}</A>.
        </>
      )),
    {
      work: (
        <>
          <Vi>{N}</Vi> ÷ <O>{C}</O> = <A>{R}</A>
        </>
      ),
    }
  );
  if (o.other) {
    hideEach(sc, R);
    at.other = o.otherCap
      ? sc.snap(o.otherCap.cap, { work: o.otherCap.work })
      : sc.snap(
          <>
            The other way: <Vi>{N}</Vi> in <A>{plural(R, "row")}</A>. How many in each row?
          </>,
          { work: <><Vi>{N}</Vi> ÷ <A>{R}</A> = <Q /></> }
        );
  } else at.other = at.eq;
  if (o.flip) {
    for (let r = 0; r < R; r++) sc.m("b", `ring${r}`, { op: r === 0 ? 1 : 0, stroke: r === 0 ? ORANGE : BLUE }).m("t", `rt${r}`, { op: 0 });
    sc.m("t", "top", { op: 1 });
    at.flip = sc.snap(
      <>
        The other way: <Vi>{N}</Vi> in <A>{plural(R, "row")}</A> is <O>{C}</O> in each row. <Vi>{N}</Vi> ÷ <A>{R}</A> = <O>{C}</O>.
      </>,
      {
        work: (
          <>
            <Vi>{N}</Vi> ÷ <A>{R}</A> = <O>{C}</O>
          </>
        ),
      }
    );
  } else at.flip = at.eq;
  if (at.extra === undefined) at.extra = at.flip;
  return { frames: sc.frames, at: at as Record<RowsAt, number> };
}

// ===========================================================================
// One picture, four facts (Unit 2); the small triangle at the end (2A)
// ===========================================================================

export type FourAt = "start" | "rows" | "cols" | "share" | "bare" | "groups" | "tri";

/**
 * Round 3 (C3-37): `o.bare` adds a frame before `groups` with the share ring and
 * label gone and nothing counted, so a "Rows of C: how many rows?" Show me starts
 * from it (not from the `share` frame, which prints the next step's answer).
 * Without it `bare` is the `share` frame and the frames are unchanged.
 */
export function fourFactsScene(R: number, C: number, o: { bare?: boolean } = {}): Built<FourAt> {
  const N = R * C;
  const sp = spFor(R, C, 200);
  const lay = arrayLayout(R, C, { sp, left: 56, right: 150, top: 44, bottom: 24 });
  const sc = new DotScene(lay.W, Math.max(lay.H, 160));
  const { xR } = rowFrame(sc, lay, R, C);
  for (let c = 0; c < C; c++) {
    const x = lay.at(0, c).x;
    sc.mark("b", `col${c}`, { t: "r", x: x - sp / 2 + 2, y: lay.y0 - sp / 2 - 2, w: sp - 4, h: lay.bottom(R - 1) - lay.y0 + sp / 2 + 4, rx: (sp - 4) / 2, stroke: ORANGE, sw: 2.2, op: 0 });
  }
  putRows(sc, lay, R, C, true);
  // The small triangle (a summary at the end).
  const tx = xR + 70;
  const ty = lay.y0 + 4;
  const pts: [number, number][] = [
    [tx, ty],
    [tx - 34, ty + 62],
    [tx + 34, ty + 62],
  ];
  [
    [0, 1],
    [1, 2],
    [2, 0],
  ].forEach(([i, j], k) => sc.mark("l", `tl${k}`, { t: "l", x1: pts[i][0], y1: pts[i][1], x2: pts[j][0], y2: pts[j][1], stroke: GREY, sw: 2, op: 0 }));
  const vals: [number, string, string][] = [
    [N, VIOLET, VIOLET_S],
    [R, BLUE, BLUE_S],
    [C, ORANGE, palette.bSoft],
  ];
  vals.forEach(([v, col, soft], k) => {
    sc.mark("q", `tc${k}`, { t: "c", x: pts[k][0], y: pts[k][1], r: 16, fill: soft, stroke: col, sw: 2.5, op: 0 });
    sc.mark("tt", `tt${k}`, { t: "t", x: pts[k][0], y: pts[k][1] + 6, text: String(v), fill: INK, size: 15, op: 0 });
  });
  const at: Partial<Record<FourAt, number>> = {};
  at.start = sc.snap(
    <>
      <Vi>{N} dots</Vi> in an array.
    </>
  );
  for (let r = 0; r < R; r++) sc.m("b", `ring${r}`, { op: 1, delay: r * 300 }).m("t", `rn${r}`, { op: 1, delay: r * 300 });
  at.rows = sc.snap(
    <>
      <A>{plural(R, "row")}</A> of <O>{C}</O>. <A>{R}</A> × <O>{C}</O> = <Vi>{N}</Vi>.
    </>,
    { work: <><A>{R}</A> × <O>{C}</O> = <Vi>{N}</Vi></> }
  );
  for (let r = 0; r < R; r++) sc.m("b", `ring${r}`, { op: 0 }).m("t", `rn${r}`, { op: 0 });
  for (let c = 0; c < C; c++) sc.m("b", `col${c}`, { op: 1, delay: c * 140 });
  at.cols = sc.snap(
    <>
      Turn it: <O>{C}</O> columns of <A>{R}</A>. <O>{C}</O> × <A>{R}</A> = <Vi>{N}</Vi>.
    </>,
    { work: <><O>{C}</O> × <A>{R}</A> = <Vi>{N}</Vi></> }
  );
  for (let c = 0; c < C; c++) sc.m("b", `col${c}`, { op: 0 });
  sc.m("b", "ring0", { op: 1, stroke: ORANGE }).m("t", "top", { op: 1 });
  at.share = sc.snap(
    <>
      Share <Vi>{N}</Vi> into <A>{plural(R, "row")}</A>: <O>{C}</O> in each row. <Vi>{N}</Vi> ÷ <A>{R}</A> = <O>{C}</O>.
    </>,
    { work: <><Vi>{N}</Vi> ÷ <A>{R}</A> = <O>{C}</O></> }
  );
  sc.m("b", "ring0", { op: 0, stroke: BLUE }).m("t", "top", { op: 0 });
  if (o.bare) {
    at.bare = sc.snap(
      <>
        Rows of <O>{C}</O>. How many rows?
      </>
    );
  } else at.bare = at.share;
  for (let r = 0; r < R; r++) sc.m("b", `ring${r}`, { op: 1, delay: r * 300 }).m("t", `rn${r}`, { op: 1, delay: r * 300 });
  at.groups = sc.snap(
    <>
      Rows of <O>{C}</O>: <A>{plural(R, "row")}</A>. <Vi>{N}</Vi> ÷ <O>{C}</O> = <A>{R}</A>.
    </>,
    { work: <><Vi>{N}</Vi> ÷ <O>{C}</O> = <A>{R}</A></> }
  );
  for (let k = 0; k < 3; k++) sc.m("l", `tl${k}`, { op: 1 }).m("q", `tc${k}`, { op: 1, delay: k * 250 }).m("tt", `tt${k}`, { op: 1, delay: k * 250 });
  at.tri = sc.snap(
    <>
      One picture, four facts. They use the same 3 numbers: <A>{R}</A>, <O>{C}</O> and <Vi>{N}</Vi>.
    </>,
    { work: <>{R} × {C}, {C} × {R}, {N} ÷ {R}, {N} ÷ {C}</> }
  );
  return { frames: sc.frames, at: at as Record<FourAt, number> };
}

// ===========================================================================
// Division facts by a fact you know (Unit 3; Units 2–4 help pictures)
// ===========================================================================

export type DivAt = "ask" | "row1" | "known" | "on" | "count" | "eq" | "other";

/**
 * N ÷ C = R as R rows of C (think "? × C = N"), by the strategy in
 * dwLogic.divPlan: skip count (small facts, 5s, 10s), double (÷ 2), start from
 * 5 rows and count on (R 6–8), start from 10 rows and take 1 away (R 9), 10 rows
 * (R 10), all in 1 group (÷ 1), nothing to share (0 ÷ C). Never re-counts from 1.
 */
/**
 * Round 1: `row1` (C1-01) is one row and the orange "C in each row" label (the
 * first step is asked on it; nothing on it prints a step's answer); `other`
 * (C1-04, option) is a last frame with the rows counted and the label and
 * running totals hidden, to ask "The other way" on.
 */
export function divFactScene(p: DivPlan, o: { other?: boolean } = {}): Built<DivAt> {
  const { N, C, R } = p;
  const at: Partial<Record<DivAt, number>> = {};
  const workQ = (
    <>
      <Vi>{N}</Vi> ÷ <O>{C}</O> = <Q />
    </>
  );
  const workDone = (
    <>
      <Vi>{N}</Vi> ÷ <O>{C}</O> = <A>{R}</A>
    </>
  );
  if (p.kind === "zero" || p.kind === "one") {
    const G = p.kind === "zero" ? C : 1;
    const each = p.kind === "zero" ? 0 : N;
    const { w: bw, h: bh } = bagSize(Math.max(each, 1));
    const gap = 16;
    const W = Math.max(320, G * bw + (G + 1) * gap);
    const x0 = (W - (G * bw + (G - 1) * gap)) / 2;
    const ps = pileSize(Math.max(N, 1));
    const top = 30 + ps.h + 26;
    const sc = new DotScene(W, top + bh + 44);
    for (let g = 0; g < G; g++) {
      bag(sc, `bag${g}`, x0 + g * (bw + gap), top, bw, bh);
      qbox(sc, `q${g}`, x0 + g * (bw + gap) + bw / 2, top + bh + 6);
    }
    const pile = pilePos(N, (W - ps.w) / 2 + 8, 30);
    for (let k = 0; k < N; k++) dot(sc, `d${k}`, pile[k].x, pile[k].y);
    if (N === 0) txt(sc, "none", W / 2, 46, "nothing to share", MUTED, 15, 1);
    at.ask = sc.snap(
      p.kind === "zero" ? (
        <>
          Nothing to share. Share <Vi>0</Vi> into <A>{plural(C, "group")}</A>.
        </>
      ) : (
        <>
          <Vi>{N}</Vi> to share into <A>1 group</A>.
        </>
      ),
      { work: workQ }
    );
    if (p.kind === "one") {
      const spots = bagDotPos(x0, top, bw, bh, N);
      for (let k = 0; k < N; k++) sc.m("d", `d${k}`, { x: spots[k].x, y: spots[k].y, delay: k * 120 });
    }
    for (let g = 0; g < G; g++) fillQ(sc, `q${g}`, each, ORANGE, p.kind === "one" ? N * 120 : g * 200);
    at.row1 = at.ask;
    at.known = at.on = at.count = sc.snap(
      p.kind === "zero" ? (
        <>
          Nothing to share. <O>0</O> in each group.
        </>
      ) : (
        <>
          All <Vi>{N}</Vi> go in the 1 group.
        </>
      )
    );
    at.eq = sc.snap(
      p.kind === "zero" ? (
        <>
          0 ÷ {C} = <O>0</O>.
        </>
      ) : (
        <>
          {N} ÷ 1 = <O>{N}</O>.
        </>
      ),
      { work: p.kind === "zero" ? <>0 ÷ <A>{C}</A> = <O>0</O></> : <><Vi>{N}</Vi> ÷ <A>1</A> = <O>{N}</O></> }
    );
    at.other = at.eq;
    return { frames: sc.frames, at: at as Record<DivAt, number> };
  }
  const rows = p.kind === "fromTen" ? 10 : R;
  const sp = spFor(rows, C, 210);
  const lay = arrayLayout(rows, C, { sp, left: 64, right: 132, top: 40, bottom: 26 });
  const sc = new DotScene(lay.W, lay.H);
  const { xL, xR } = rowFrame(sc, lay, rows, C);
  putRows(sc, lay, rows, C, false);
  const yOf = (r: number) => lay.at(r, 0).y;
  const side = (key: string, y: number, text: string, color: string) => txt(sc, key, xR + 44, y, text, color, 15, 0, "start");
  const blockRing = (key: string, r0: number, r1: number, color: string) => sc.mark("b", key, { t: "r", x: xL + 2, y: yOf(r0) - sp / 2 - 1, w: xR - xL - 4, h: yOf(r1 - 1) - yOf(r0) + sp + 2, rx: 8, stroke: color, sw: 3, op: 0 });
  const showRows = (r0: number, r1: number, each: number, base = 0) => {
    for (let r = r0; r < r1; r++) {
      sc.ms("d", rowKeys(r, C), (_, c) => ({ y: lay.at(r, c).y, op: 1, delay: base + (r - r0) * each + c * 25 }));
    }
  };
  at.ask = sc.snap(
    <>
      <Vi>{N}</Vi> ÷ <O>{C}</O>. Think: <Q /> × <O>{C}</O> = <Vi>{N}</Vi>.
    </>,
    { work: workQ, speak: `${N} divided by ${C}. Think: what number times ${C} is ${N}?` }
  );
  sc.ms("d", rowKeys(0, C), (_, c) => ({ y: lay.at(0, c).y, op: 1, delay: c * 40 }));
  sc.m("t", "rt0", { op: 1, delay: C * 40 }).m("t", "top", { op: 1 });
  at.row1 = sc.snap(
    <>
      Rows of <O>{C}</O>. One row is <Vi>{C}</Vi>.
    </>,
    { work: workQ }
  );
  if (p.kind === "fromFive") {
    blockRing("five", 0, 5, BLUE);
    side("lfive", (yOf(0) + yOf(4)) / 2 + 5, `5 × ${C} = ${5 * C}`, BLUE);
    showRows(0, 5, 90);
    sc.m("b", "five", { op: 1, delay: 600 }).m("t", "lfive", { op: 1, delay: 600 }).m("t", "rt4", { op: 1, delay: 600 }).m("t", "top", { op: 1 });
    at.known = sc.snap(
      <>
        Start with a fact you know: <A>5</A> × <O>{C}</O> = <Vi>{5 * C}</Vi>.
      </>,
      { work: <><A>5</A> × <O>{C}</O> = <Vi>{5 * C}</Vi></> }
    );
    showRows(5, R, SKIP_MS);
    for (let r = 5; r < R; r++) sc.m("t", `rt${r}`, { op: 1, delay: (r - 5) * SKIP_MS + C * 25 });
    at.on = sc.snap(
      <>
        Count on by <O>{C}s</O>: <Vi>{skipList(C, R - 5, 5 * C)}</Vi>.
      </>,
      { work: <Vi>{[5 * C, ...Array.from({ length: R - 5 }, (_, i) => 5 * C + C * (i + 1))].join(", ")}</Vi> }
    );
    for (let r = 5; r < R; r++) sc.m("t", `rn${r}`, { op: 1, text: `+${r - 4}`, delay: (r - 5) * 300 });
    at.count = sc.snap(
      <>
        <A>5</A> rows and <A>{R - 5}</A> more: <A>{plural(R, "row")}</A>.
      </>,
      { work: <><A>5</A> + <A>{R - 5}</A> = <A>{R}</A></> }
    );
  } else if (p.kind === "fromTen") {
    blockRing("ten", 0, 10, BLUE);
    side("lten", (yOf(0) + yOf(9)) / 2 + 5, `10 × ${C} = ${10 * C}`, BLUE);
    showRows(0, 10, 70);
    sc.m("b", "ten", { op: 1, delay: 800 }).m("t", "lten", { op: 1, delay: 800 }).m("t", "top", { op: 1 });
    at.known = sc.snap(
      <>
        Start with 10 rows: <A>10</A> × <O>{C}</O> = <Vi>{10 * C}</Vi>.
      </>,
      { work: <><A>10</A> × <O>{C}</O> = <Vi>{10 * C}</Vi></> }
    );
    sc.mark("l", "slash", { t: "l", x1: xL - 4, y1: yOf(9) + 8, x2: xR + 4, y2: yOf(9) - 8, stroke: RED, sw: 4, drawn: false });
    sc.m("l", "slash", { drawn: true }).ms("d", rowKeys(9, C), { fill: RED_S, stroke: RED });
    side("lless", yOf(9) + 5, `− ${C} = ${N}`, RED);
    sc.m("t", "lless", { op: 1 }).m("b", "ten", { op: 0 });
    at.on = sc.snap(
      <>
        Take away <Rd>1 row of {C}</Rd>: <Vi>{N}</Vi>.
      </>,
      { work: <>{10 * C} − <Rd>{C}</Rd> = <Vi>{N}</Vi></> }
    );
    for (let r = 0; r < 9; r++) sc.m("t", `rn${r}`, { op: 1, delay: r * 120 });
    at.count = sc.snap(
      <>
        10 rows take away 1 row: <A>9 rows</A>.
      </>,
      { work: <>10 − 1 = <A>9</A></> }
    );
  } else {
    // skip, two, tenRows: the rows come in, skip counting
    showRows(0, R, p.kind === "tenRows" ? 140 : SKIP_MS);
    for (let r = 0; r < R; r++) sc.m("t", `rt${r}`, { op: 1, delay: r * (p.kind === "tenRows" ? 140 : SKIP_MS) + C * 25 });
    sc.m("t", "top", { op: 1 });
    at.known = at.on = sc.snap(
      p.kind === "two" ? (
        <>
          Rows of <O>2</O>: <Vi>{skipList(2, R)}</Vi>. That is double <A>{R}</A>: {R} + {R} = <Vi>{N}</Vi>.
        </>
      ) : p.kind === "tenRows" ? (
        <>
          Rows of <O>{C}</O>. 10 rows of {C} is {C} tens: <Vi>{N}</Vi>.
        </>
      ) : (
        <>
          Skip count by <O>{C}s</O>: <Vi>{skipList(C, R)}</Vi>.
        </>
      ),
      { work: <Vi>{p.kind === "tenRows" ? `${N}` : skipList(C, R)}</Vi> }
    );
    for (let r = 0; r < R; r++) sc.m("t", `rn${r}`, { op: 1, delay: r * 200 });
    at.count = sc.snap(
      <>
        Count the rows: <A>{plural(R, "row")}</A>.
      </>
    );
  }
  at.eq = sc.snap(
    <>
      <A>{R}</A> × <O>{C}</O> = <Vi>{N}</Vi>. So <Vi>{N}</Vi> ÷ <O>{C}</O> = <A>{R}</A>.
    </>,
    { work: workDone }
  );
  if (o.other) {
    sc.m("t", "lfive", { op: 0 }).m("b", "five", { op: 0 }).m("t", "lten", { op: 0 }).m("t", "lless", { op: 0 });
    hideEach(sc, R);
    at.other = sc.snap(
      <>
        The other way: <Vi>{N}</Vi> in <A>{plural(R, "row")}</A>. How many in each row?
      </>,
      { work: <><Vi>{N}</Vi> ÷ <A>{R}</A> = <Q /></> }
    );
  } else at.other = at.eq;
  return { frames: sc.frames, at: at as Record<DivAt, number> };
}

// ===========================================================================
// 1 and 0 (Unit 3, decision 6A: 0 ÷ n and n ÷ 1; never ÷ 0)
// ===========================================================================

export type OneZeroAt = "start" | "one" | "zero0" | "zero";

export function oneZeroScene(n: number, plates: number, th: Thing): Built<OneZeroAt> {
  const W = 400;
  const one = bagSize(n);
  const small = bagSize(1);
  const top = 86;
  const H = top + Math.max(one.h, small.h) + 74;
  const sc = new DotScene(W, H);
  const lx = 100 - one.w / 2;
  bag(sc, "L", lx, top, one.w, one.h);
  qbox(sc, "qL", 100, top + one.h + 6);
  // The right half (x 212–388) holds every empty plate.
  const gap = 8;
  const sw = Math.min(small.w, (176 - (plates - 1) * gap) / plates);
  const rx0 = 300 - (plates * sw + (plates - 1) * gap) / 2;
  for (let g = 0; g < plates; g++) {
    bag(sc, `R${g}`, rx0 + g * (sw + gap), top, sw, small.h, 0.3);
    qbox(sc, `qR${g}`, rx0 + g * (sw + gap) + sw / 2, top + small.h + 6, 0.3, 26);
  }
  sc.mark("l", "mid", { t: "l", x1: 200, y1: 12, x2: 200, y2: H - 10, stroke: GREY, sw: 2, op: 1 });
  const pile = pilePos(n, 100 - pileSize(n).w / 2 + 8, 48);
  for (let k = 0; k < n; k++) dot(sc, `d${k}`, pile[k].x, pile[k].y);
  txt(sc, "tagL", 100, 26, `${n} ${th.many}, 1 ${th.box}`, INK, 14, 1);
  txt(sc, "tagR", 300, 26, `0 ${th.many}, ${plates} ${th.boxes}`, INK, 14, 0.35);
  txt(sc, "eL", 100, H - 12, `${n} ÷ 1 = ${n}`, INK, 17);
  txt(sc, "eR", 300, H - 12, `0 ÷ ${plates} = 0`, INK, 17);
  const at: Partial<Record<OneZeroAt, number>> = {};
  at.start = sc.snap(
    <>
      <Vi>{plural(n, th.one, th.many)}</Vi>. Share them {intoW(th)} <A>1 {th.box}</A>.
    </>
  );
  const spots = bagDotPos(lx, top, one.w, one.h, n);
  for (let k = 0; k < n; k++) sc.m("d", `d${k}`, { x: spots[k].x, y: spots[k].y, delay: k * 160 });
  fillQ(sc, "qL", n, ORANGE, n * 160);
  sc.m("t", "eL", { op: 1, delay: n * 160 + 200 });
  at.one = sc.snap(
    <>
      All {n} go {th.prep} the 1 {th.box}. <O>{n}</O> {th.prep} it. {n} ÷ 1 = <O>{n}</O>.
    </>
  );
  sc.m("t", "tagR", { op: 1 });
  for (let g = 0; g < plates; g++) sc.m("b", `R${g}`, { op: 1, delay: g * 150 }).m("q", `qR${g}`, { op: 1, delay: g * 150 }).m("qt", `qR${g}t`, { op: 1, delay: g * 150 });
  at.zero0 = sc.snap(
    <>
      <Vi>0 {th.many}</Vi>. Share them {intoW(th)} <A>{plural(plates, th.box, th.boxes)}</A>.
    </>
  );
  for (let g = 0; g < plates; g++) fillQ(sc, `qR${g}`, 0, ORANGE, g * 200);
  sc.m("t", "eR", { op: 1, delay: plates * 200 });
  at.zero = sc.snap(
    <>
      Nothing to share. <O>0</O> {th.prep} each {th.box}. 0 ÷ {plates} = <O>0</O>.
    </>
  );
  return { frames: sc.frames, at: at as Record<OneZeroAt, number> };
}

// ===========================================================================
// Close facts: one more row is one more (Unit 3)
// ===========================================================================

export type CloseAt = "start" | "row1" | "rows" | "f1" | "more" | "f2" | "more2" | "f3";

/**
 * Round 1: `row1` (C1-01) is the first row and the "C in each row" label (step 1
 * is asked on it); `again` (C1-02) adds one more row again (P = M + C) for the
 * follow-up "One more row again: P ÷ C = ☐".
 */
export function closeScene(C: number, R: number, o: { again?: boolean } = {}): Built<CloseAt> {
  const N = C * R;
  const M = N + C;
  const rowsAll = R + (o.again ? 2 : 1);
  const sp = spFor(rowsAll, C, 200);
  const lay = arrayLayout(rowsAll, C, { sp, left: 64, right: 96, top: 40, bottom: 24 });
  const sc = new DotScene(lay.W, lay.H);
  rowFrame(sc, lay, rowsAll, C);
  putRows(sc, lay, rowsAll, C, false);
  const at: Partial<Record<CloseAt, number>> = {};
  at.start = sc.snap(
    <>
      <Vi>{N}</Vi> ÷ <O>{C}</O>. Rows of <O>{C}</O> until <Vi>{N}</Vi>.
    </>,
    { work: <><Vi>{N}</Vi> ÷ <O>{C}</O> = <Q /></> }
  );
  sc.ms("d", rowKeys(0, C), (_, c) => ({ y: lay.at(0, c).y, op: 1, delay: c * 40 }));
  sc.m("t", "rt0", { op: 1, delay: C * 40 }).m("t", "top", { op: 1 });
  at.row1 = sc.snap(
    <>
      Rows of <O>{C}</O>. One row is <Vi>{C}</Vi>.
    </>,
    { work: <><Vi>{N}</Vi> ÷ <O>{C}</O> = <Q /></> }
  );
  for (let r = 1; r < R; r++) {
    sc.ms("d", rowKeys(r, C), (_, c) => ({ y: lay.at(r, c).y, op: 1, delay: (r - 1) * SKIP_MS + c * 25 }));
    sc.m("t", `rt${r}`, { op: 1, delay: (r - 1) * SKIP_MS + C * 25 });
  }
  at.rows = sc.snap(
    <>
      Skip count by <O>{C}s</O>: <Vi>{skipList(C, R)}</Vi>.
    </>,
    { work: <Vi>{skipList(C, R)}</Vi> }
  );
  for (let r = 0; r < R; r++) sc.m("t", `rn${r}`, { op: 1, delay: r * 150 });
  at.f1 = sc.snap(
    <>
      <A>{plural(R, "row")}</A>. <Vi>{N}</Vi> ÷ <O>{C}</O> = <A>{R}</A>.
    </>,
    { work: <><Vi>{N}</Vi> ÷ <O>{C}</O> = <A>{R}</A></> }
  );
  sc.ms("d", rowKeys(R, C), (_, c) => ({ y: lay.at(R, c).y, op: 1, delay: c * 40 }));
  sc.m("t", `rt${R}`, { op: 1, delay: C * 40 }).m("b", `ring${R}`, { op: 1, stroke: ORANGE });
  at.more = sc.snap(
    <>
      One more row of <O>{C}</O>: <Vi>{M}</Vi>.
    </>,
    { work: <>{N} + <O>{C}</O> = <Vi>{M}</Vi></> }
  );
  sc.m("t", `rn${R}`, { op: 1 });
  at.f2 = sc.snap(
    <>
      <Vi>{M}</Vi> ÷ <O>{C}</O> = <A>{R + 1}</A>. One more <O>{C}</O> is one more row.
    </>,
    { work: <><Vi>{M}</Vi> ÷ <O>{C}</O> = <A>{R + 1}</A></> }
  );
  if (o.again) {
    const P = M + C;
    sc.m("b", `ring${R}`, { stroke: BLUE });
    sc.ms("d", rowKeys(R + 1, C), (_, c) => ({ y: lay.at(R + 1, c).y, op: 1, delay: c * 40 }));
    sc.m("t", `rt${R + 1}`, { op: 1, delay: C * 40 }).m("b", `ring${R + 1}`, { op: 1, stroke: ORANGE });
    at.more2 = sc.snap(
      <>
        One more row of <O>{C}</O> again: <Vi>{P}</Vi>.
      </>,
      { work: <>{M} + <O>{C}</O> = <Vi>{P}</Vi></> }
    );
    sc.m("t", `rn${R + 1}`, { op: 1 });
    at.f3 = sc.snap(
      <>
        <Vi>{P}</Vi> ÷ <O>{C}</O> = <A>{R + 2}</A>.
      </>,
      { work: <><Vi>{P}</Vi> ÷ <O>{C}</O> = <A>{R + 2}</A></> }
    );
  } else at.more2 = at.f3 = at.f2;
  return { frames: sc.frames, at: at as Record<CloseAt, number> };
}

// ===========================================================================
// The total is missing: ? ÷ G = S (Unit 4)
// ===========================================================================

export type TotalAt = "start" | "fill" | "total" | "eq";

export function totalScene(G: number, S: number, o: { thing?: Thing; capStart?: ReactNode } = {}): Built<TotalAt> {
  const N = G * S;
  const th = o.thing ?? DOTS;
  const lay = bagsLayout(G, S, { top: 70, minW: 330 });
  const sc = new DotScene(lay.W, lay.H + 4);
  for (let g = 0; g < G; g++) {
    const b = lay.bag(g);
    bag(sc, `bag${g}`, b.x, b.y, lay.bw, lay.bh);
    txt(sc, `in${g}`, b.x + lay.bw / 2, b.y + lay.bh + 20, String(S), ORANGE, 15, 1);
    lay.dots(g).forEach((p, k) => dot(sc, `d${g}_${k}`, p.x, p.y - 20, 0));
    txt(sc, `run${g}`, b.x + lay.bw / 2, b.y - 8, String(S * (g + 1)), VIOLET, 16);
  }
  txt(sc, "allL", lay.W / 2 - 26, 30, "In all:", MUTED, 15, 1, "end");
  qbox(sc, "qt", lay.W / 2 + 4, 12, 1, 40);
  const at: Partial<Record<TotalAt, number>> = {};
  at.start = sc.snap(
    o.capStart ?? (
      <>
        <Q /> ÷ <A>{G}</A> = <O>{S}</O>. <A>{plural(G, th.box, th.boxes)}</A>, <O>{S}</O> {th.prep} each. How many in all?
      </>
    ),
    { work: <><Q /> ÷ <A>{G}</A> = <O>{S}</O></>, speak: `What number divided by ${G} equals ${S}? ${plural(G, th.box, th.boxes)}, ${S} ${th.prep} each. How many in all?` }
  );
  for (let g = 0; g < G; g++) {
    lay.dots(g).forEach((p, k) => sc.m("d", `d${g}_${k}`, { y: p.y, op: 1, delay: g * SKIP_MS + k * 40 }));
    sc.m("t", `run${g}`, { op: 1, delay: g * SKIP_MS + S * 40 });
  }
  at.fill = sc.snap(
    <>
      <O>{S}</O> {th.prep} each {th.box}. Skip count by <O>{S}s</O>: <Vi>{skipList(S, G)}</Vi>.
    </>,
    { work: <Vi>{skipList(S, G)}</Vi> }
  );
  fillQ(sc, "qt", N, VIOLET);
  at.total = sc.snap(
    <>
      <Vi>{N}</Vi> in all. The <Q /> is <Vi>{N}</Vi>.
    </>,
    { speak: `${N} in all. The missing number is ${N}.` }
  );
  at.eq = sc.snap(
    <>
      <Vi>{N}</Vi> ÷ <A>{G}</A> = <O>{S}</O>. To find the total, multiply: <A>{G}</A> × <O>{S}</O> = <Vi>{N}</Vi>.
    </>,
    { work: <><Vi>{N}</Vi> ÷ <A>{G}</A> = <O>{S}</O></> }
  );
  return { frames: sc.frames, at: at as Record<TotalAt, number> };
}

// ===========================================================================
// Two steps in time order (Unit 5): packs, then take away (red slash) or add
// (green). One equation for the whole story (8B: "6 × 8 − 19 = s").
// ===========================================================================

export type TwoAt = "start" | "eq" | "skip" | "total" | "change" | "end";

export interface TwoStepOpts {
  G: number;
  S: number;
  c: number;
  op: "−" | "+";
  /** "packs" / "bags" … and the things in them. */
  pack: [string, string];
  many: string;
  letter: string;
  story?: ReactNode;
  /**
   * No "One equation" frame. Mr. Lee 2026-12-08 (rule B2, no printed
   * computation): then no frame before step 2 writes the whole equation either.
   * Step 1's frames show only G × S under the caption, and step 2's caption
   * names the change in words ("Step 2: take away 21."), so a show-it played
   * after a right answer never prints the computation of a step still to come.
   */
  noEqStep?: boolean;
}

/**
 * bagsLayout with fewer bags in a row (at most `per`), so a story picture with a
 * column of answer boxes beside it stays big enough in a side-by-side Watch.
 */
function bagsGrid(G: number, N: number, o: { top: number; minW: number; per: number }) {
  const sp = 17;
  const { w: bw, h: bh } = bagSize(N, sp);
  const per = Math.min(o.per, Math.max(1, G));
  const rows = Math.ceil(Math.max(1, G) / per);
  const gap = 16;
  const rowH = bh + 44;
  const W = Math.max(o.minW, per * bw + (per + 1) * gap);
  const x0 = (W - (per * bw + (per - 1) * gap)) / 2;
  const H = o.top + rows * rowH;
  const bagAt = (i: number) => ({ x: x0 + (i % per) * (bw + gap), y: o.top + Math.floor(i / per) * rowH });
  return { W, H, bw, bh, bag: bagAt, dots: (i: number) => bagDotPos(bagAt(i).x, bagAt(i).y, bw, bh, N, sp) };
}

export function twoStepScene(o: TwoStepOpts): Built<TwoAt> {
  const { G, S, c, op, letter } = o;
  const T = G * S;
  const L = op === "−" ? T - c : T + c;
  const lay = bagsGrid(G, S, { top: 34, minW: 260, per: G <= 4 ? G : Math.ceil(G / 2) });
  const addBag = op === "+" ? bagSize(Math.min(c, 30)) : null;
  const H = lay.H + (addBag ? addBag.h + 30 : 0);
  const RX = lay.W + 14;
  const sc = new DotScene(RX + 108, Math.max(H, 170));
  const keys: string[] = [];
  for (let g = 0; g < G; g++) {
    const b = lay.bag(g);
    bag(sc, `bag${g}`, b.x, b.y, lay.bw, lay.bh);
    lay.dots(g).forEach((p, k) => {
      dot(sc, `d${g}_${k}`, p.x, p.y);
      keys.push(`d${g}_${k}`);
    });
    txt(sc, `run${g}`, b.x + lay.bw / 2, b.y - 8, String(S * (g + 1)), VIOLET, 15);
  }
  txt(sc, "lab1", RX, 34, "In all", MUTED, 14, 1, "start");
  qbox(sc, "qa", RX + 30, 42, 1, 44);
  txt(sc, "lab2", RX, 104, op === "−" ? "Left" : "Now", MUTED, 14, 1, "start");
  qbox(sc, "ql", RX + 30, 112, 1, 44);
  // Round 1 (E1-13): no letter on the picture when the story names none.
  if (letter) txt(sc, "lab2b", RX + 58, 129, `= ${letter}`, MUTED, 14, 1, "start");
  // Taken: the last c dots get a red slash. Added: a green bag of c.
  const taken = op === "−" ? keys.slice(keys.length - c) : [];
  if (op === "−") {
    taken.forEach((k) => {
      const m = sc.at("d", k);
      if (m && m.t === "c") sc.mark("l", `x${k}`, { t: "l", x1: m.x - 7, y1: m.y + 7, x2: m.x + 7, y2: m.y - 7, stroke: RED, sw: 2.6, drawn: false, op: 0 });
    });
  } else if (addBag) {
    const ax = (lay.W - addBag.w) / 2;
    const ay = lay.H + 16;
    sc.mark("b", "add", { t: "r", x: ax, y: ay, w: addBag.w, h: addBag.h, rx: 14, fill: PAPER, stroke: GREEN, sw: 2.5, op: 0, dash: "6 4" });
    bagDotPos(ax, ay, addBag.w, addBag.h, Math.min(c, 30)).forEach((p, k) => sc.mark("d", `g${k}`, { t: "c", x: p.x, y: p.y, r: 6.5, fill: GREEN_S, stroke: GREEN, op: 0 }));
  }
  const eqNode = (
    <>
      <A>{G}</A> × <O>{S}</O> {op} {op === "−" ? <Rd>{c}</Rd> : <Gn>{c}</Gn>}
      {letter ? <> = {letter}</> : null}
    </>
  );
  // Rule B2: without an equation step, step 1's frames show step 1 only; step 2's show the change in words.
  const quiet = !!o.noEqStep;
  const oneNode = (
    <>
      <A>{G}</A> × <O>{S}</O>
    </>
  );
  const stepWork = quiet ? oneNode : eqNode;
  const at: Partial<Record<TwoAt, number>> = {};
  at.start = sc.snap(o.story ?? <>{G} {o.pack[1]}. {S} {o.many} in each.</>);
  at.eq = o.noEqStep
    ? at.start
    : sc.snap(
        <>
          One equation for the whole story: <A>{G}</A> × <O>{S}</O> {op} {op === "−" ? <Rd>{c}</Rd> : <Gn>{c}</Gn>} = {letter}.
        </>,
        { work: eqNode }
      );
  for (let g = 0; g < G; g++) sc.m("t", `run${g}`, { op: 1, delay: 200 + g * SKIP_MS }).m("b", `bag${g}`, { stroke: VIOLET, sw: 3, delay: 200 + g * SKIP_MS });
  at.skip = sc.snap(
    <>
      Skip count the {o.pack[1]} by <O>{S}s</O>: <Vi>{skipList(S, G)}</Vi>.
    </>,
    { work: stepWork }
  );
  for (let g = 0; g < G; g++) sc.m("b", `bag${g}`, { stroke: BLUE, sw: 2.5 });
  fillQ(sc, "qa", T, VIOLET);
  at.total = sc.snap(
    <>
      Step 1: <A>{G}</A> × <O>{S}</O> = <Vi>{T}</Vi> in all.
    </>,
    { work: stepWork }
  );
  if (op === "−") {
    taken.forEach((k, i) => {
      sc.m("d", k, { fill: RED_S, stroke: RED, delay: Math.min(i * 60, 1600) });
      sc.m("l", `x${k}`, { drawn: true, op: 1, delay: Math.min(i * 60, 1600) });
    });
    at.change = sc.snap(
      quiet ? (
        <>
          Step 2: take away <Rd>{c}</Rd>.
        </>
      ) : (
        <>
          Step 2: take away <Rd>{c}</Rd>. <Vi>{T}</Vi> − <Rd>{c}</Rd>.
        </>
      ),
      { work: quiet ? undefined : eqNode }
    );
  } else {
    sc.m("b", "add", { op: 1 });
    for (let k = 0; k < Math.min(c, 30); k++) sc.m("d", `g${k}`, { op: 1, delay: Math.min(k * 80, 1600) });
    at.change = sc.snap(
      quiet ? (
        <>
          Step 2: add <Gn>{c}</Gn> more.
        </>
      ) : (
        <>
          Step 2: add <Gn>{c}</Gn> more. <Vi>{T}</Vi> + <Gn>{c}</Gn>.
        </>
      ),
      { work: quiet ? undefined : eqNode }
    );
  }
  fillQ(sc, "ql", L, VIOLET);
  at.end = sc.snap(
    <>
      {T} {op} {c} = <Vi>{L}</Vi>.{letter ? <> So {letter} = <Vi>{L}</Vi>.</> : null}
    </>,
    {
      work: letter ? (
        <>
          {letter} = <Vi>{L}</Vi>
        </>
      ) : (
        <>
          {T} {op} {c} = <Vi>{L}</Vi>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: at as Record<TwoAt, number> };
}

// ===========================================================================
// Share, then share again (Unit 5 tab): N ÷ G ÷ F = f
// ===========================================================================

export type TwiceAt = "start" | "eq" | "share" | "step1" | "friends" | "end";

/**
 * `build` (Mr. Lee 2026-12-08, rule B2): the student writes the equation in the
 * Check, so the frames before step 2 show only N ÷ G under the caption, never
 * the whole equation (a right-answer replay would print the next sign).
 */
export function shareTwiceScene(N: number, G: number, F: number, th: Thing, letter = "n", o: { build?: boolean } = {}): Built<TwiceAt> {
  const S = N / G;
  const L = S / F;
  const ps = pileSize(N);
  const top = 30 + ps.h + 28;
  const lay = bagsLayout(G, S, { top, minW: 340 });
  const fb = bagSize(L);
  const fy = lay.H + 22;
  const fgap = 24;
  const fx0 = (lay.W - (F * fb.w + (F - 1) * fgap)) / 2;
  const sc = new DotScene(lay.W, fy + fb.h + 40);
  for (let g = 0; g < G; g++) {
    const b = lay.bag(g);
    bag(sc, `bag${g}`, b.x, b.y, lay.bw, lay.bh);
    qbox(sc, `q${g}`, b.x + lay.bw / 2, b.y + lay.bh + 6);
  }
  for (let f = 0; f < F; f++) {
    bag(sc, `fr${f}`, fx0 + f * (fb.w + fgap), fy, fb.w, fb.h, 0, BLUE);
    qbox(sc, `fq${f}`, fx0 + f * (fb.w + fgap) + fb.w / 2, fy + fb.h + 6, 0);
  }
  txt(sc, "frt", fx0 - 10, fy + fb.h / 2 + 5, "friends", BLUE, 14, 0, "end");
  const pile = pilePos(N, (lay.W - ps.w) / 2 + 8, 30);
  for (let k = 0; k < N; k++) dot(sc, `d${k}`, pile[N - 1 - k].x, pile[N - 1 - k].y);
  const at: Partial<Record<TwiceAt, number>> = {};
  at.start = sc.snap(
    <>
      <Vi>{plural(N, th.one, th.many)}</Vi>. Share them equally {intoW(th)} <A>{plural(G, th.box, th.boxes)}</A>.
    </>
  );
  const eqNode = (
    <>
      <Vi>{N}</Vi> ÷ <A>{G}</A> ÷ <A>{F}</A> = {letter}
    </>
  );
  const firstWork = o.build ? (
    <>
      <Vi>{N}</Vi> ÷ <A>{G}</A>
    </>
  ) : (
    eqNode
  );
  // `build`: no "One equation" frame (the student writes it).
  at.eq = o.build
    ? at.start
    : sc.snap(
        <>
          Then <A>{F} friends</A> share 1 {th.box}. One equation: <Vi>{N}</Vi> ÷ <A>{G}</A> ÷ <A>{F}</A> = {letter}.
        </>,
        { work: eqNode }
      );
  for (let k = 0; k < N; k++) {
    const g = k % G;
    const r = Math.floor(k / G);
    const spot = lay.dots(g)[r];
    sc.m("d", `d${k}`, { x: spot.x, y: spot.y, delay: r * (G * 90 + 200) + g * 90 });
  }
  at.share = sc.snap(
    <>
      Each round uses <A>{G}</A>: <Vi>{skipList(G, S)}</Vi>.
    </>,
    { work: firstWork }
  );
  for (let g = 0; g < G; g++) fillQ(sc, `q${g}`, S, ORANGE, g * 150);
  at.step1 = sc.snap(
    <>
      Step 1: <O>{S}</O> {th.prep} each {th.box}. <Vi>{N}</Vi> ÷ <A>{G}</A> = <O>{S}</O>.
    </>,
    { work: firstWork }
  );
  sc.m("b", "bag0", { stroke: ORANGE, sw: 4 }).m("t", "frt", { op: 1 });
  for (let f = 0; f < F; f++) sc.m("b", `fr${f}`, { op: 1 }).m("q", `fq${f}`, { op: 1 }).m("qt", `fq${f}t`, { op: 1 });
  at.friends = sc.snap(
    <>
      Step 2: <A>{F} friends</A> share 1 {th.box} of <O>{S}</O>.
    </>,
    { work: eqNode }
  );
  // Bag 0 holds the dots dealt first in each round: k = r * G.
  for (let r = 0; r < S; r++) {
    const f = r % F;
    const spotIdx = Math.floor(r / F);
    const p = bagDotPos(fx0 + f * (fb.w + fgap), fy, fb.w, fb.h, L)[spotIdx];
    sc.m("d", `d${r * G}`, { x: p.x, y: p.y, delay: r * 260 });
  }
  for (let f = 0; f < F; f++) fillQ(sc, `fq${f}`, L, ORANGE, S * 260);
  sc.m("b", "bag0", { stroke: BLUE, sw: 2.5 });
  at.end = sc.snap(
    <>
      <O>{L}</O> each. <O>{S}</O> ÷ <A>{F}</A> = <O>{L}</O>. So {letter} = <O>{L}</O>.
    </>,
    { work: <>{letter} = <O>{L}</O></> }
  );
  return { frames: sc.frames, at: at as Record<TwiceAt, number> };
}

// ===========================================================================
// Is it about right? (Unit 5, decision 9A): round to the nearest ten
// ===========================================================================

export type EstAt = "start" | "r1" | "r2" | "est" | "ok" | "claim";

export interface EstOpts {
  T: number;
  c: number;
  /** Someone's answer to judge: "Jay: 48". Optional. `why` (optional): how they got it (round 2: Practice asks it, so it is left out there). */
  claim?: { who: string; value: number; why?: string };
  /** Show the real answer as "L ✓" (the Watch); off in a Check that asks for it. */
  showAnswer?: boolean;
  capStart?: ReactNode;
}

export function estimateScene(o: EstOpts): Built<EstAt> {
  const { T, c } = o;
  const L = T - c;
  const R1 = round10(T);
  const R2 = round10(c);
  const E = R1 - R2;
  // Round 3 (C3-38): the line reaches every mark it may show, an "added" claim (T + c) too.
  const max = Math.ceil((Math.max(T, R1, o.claim?.value ?? 0) + 6) / 10) * 10;
  const W = 400;
  const X = (v: number) => 24 + (v * (W - 48)) / max;
  // A label under the line near the right edge ends there (C3-38: "Zoe: 96 ✗" was cut to "Zo").
  const under = (key: string, v: number, text: string, fill: string) => {
    const x = X(v);
    const half = text.length * 4.5;
    if (x + half > W - 4) txt(sc, key, W - 4, y + 50, text, fill, 15, 0, "end");
    else txt(sc, key, x, y + 50, text, fill, 15, 0);
  };
  const y = 104;
  const sc = new DotScene(W, 170);
  sc.mark("l", "ax", { t: "l", x1: X(0) - 6, y1: y, x2: X(max) + 6, y2: y, stroke: INK, sw: 3 });
  for (let v = 0; v <= max; v += 5) {
    const big = v % 10 === 0;
    sc.mark("l", `tk${v}`, { t: "l", x1: X(v), y1: y - (big ? 9 : 5), x2: X(v), y2: y + (big ? 9 : 5), stroke: INK, sw: big ? 2.4 : 1.4 });
    if (big) txt(sc, `n${v}`, X(v), y + 28, String(v), MUTED, 13, 1);
  }
  sc.mark("l", "back", { t: "l", x1: X(R1), y1: y - 22, x2: X(E), y2: y - 22, stroke: RED, sw: 3, drawn: false, op: 0 });
  txt(sc, "backT", (X(R1) + X(E)) / 2, y - 30, `− ${R2}`, RED, 15);
  sc.mark("d", "m", { t: "c", x: X(T), y, r: 8, fill: VIOLET, stroke: VIOLET, op: 1 });
  txt(sc, "mt", X(T), y - 14, String(T), VIOLET, 15, 1);
  sc.mark("b", "ring", { t: "r", x: X(E) - 13, y: y - 13, w: 26, h: 26, rx: 13, stroke: VIOLET, sw: 3, op: 0 });
  txt(sc, "r2t", W - 8, 22, `${c} is about ${R2}`, RED, 15, 0, "end");
  sc.mark("d", "ok", { t: "c", x: X(L), y, r: 7, fill: GREEN, stroke: GREEN, op: 0 });
  under("okt", L, `${L} ✓`, GREEN);
  if (o.claim) {
    sc.mark("d", "cl", { t: "c", x: X(o.claim.value), y, r: 7, fill: RED, stroke: RED, op: 0 });
    under("clt", o.claim.value, `${o.claim.who}: ${o.claim.value} ✗`, RED);
  }
  const at: Partial<Record<EstAt, number>> = {};
  // Round 1 (E1-01, option A): "round" is a dealing turn in this lab; rounding says "the nearest ten".
  at.start = sc.snap(o.capStart ?? <>Is the answer about right? Find the nearest ten for each number.</>);
  sc.m("d", "m", { x: X(R1) }).m("t", "mt", { x: X(R1), text: `about ${R1}` });
  at.r1 = sc.snap(
    <>
      <Vi>{T}</Vi> is about <Vi>{R1}</Vi>.
    </>
  );
  sc.m("t", "r2t", { op: 1 });
  at.r2 = sc.snap(
    <>
      <Rd>{c}</Rd> is about <Rd>{R2}</Rd>.
    </>
  );
  sc.m("l", "back", { drawn: true, op: 1 }).m("t", "backT", { op: 1 });
  sc.m("d", "m", { x: X(E), delay: 500 }).m("t", "mt", { x: X(E), text: `about ${E}`, delay: 500 }).m("b", "ring", { op: 1, delay: 700 });
  at.est = sc.snap(
    <>
      {R1} − {R2} = <Vi>{E}</Vi>. The answer is about <Vi>{E}</Vi>.
    </>,
    { work: <>{R1} − {R2} = {E}</> }
  );
  if (o.showAnswer) {
    sc.m("d", "ok", { op: 1 }).m("t", "okt", { op: 1 });
    at.ok = sc.snap(
      <>
        <Gn>{L}</Gn> is close to {E}. It makes sense.
      </>
    );
  } else at.ok = at.est;
  if (o.claim) {
    sc.m("d", "cl", { op: 1 }).m("t", "clt", { op: 1 });
    at.claim = sc.snap(
      <>
        {o.claim.who} says <Rd>{o.claim.value}</Rd>. That is far from {E}.{o.claim.why ? ` ${o.claim.why}` : ""}
      </>
    );
  } else at.claim = at.ok;
  return { frames: sc.frames, at: at as Record<EstAt, number> };
}
