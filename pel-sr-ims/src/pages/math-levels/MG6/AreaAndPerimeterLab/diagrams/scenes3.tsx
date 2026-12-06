import { A, O, C, G, Pk, AreaScene, BLUE, GREEN, GREEN_SOFT, GRIDLINE, INK, ORANGE, PINK, PINK_SOFT, VIOLET, rectPts, rectRows, runList, type Built } from "./apKit";

/*
 * Unit 3 (3.MD.7c) pictures: a rectangle is cut into two parts; each part
 * keeps all the rows; the parts' areas add up to the whole. Parts green and
 * pink (decision 5); a cut after 5 makes adding easy (rows of 5).
 */

const PLAIN = "var(--aap-plain, #f1f5f9)";
/** How strong a part's tint is before it is counted (the counted rows are full color). */
const TINT = 0.55;

export interface SplitOpts {
  /** The Watch's opening line: "Adding 7s is hard. Break the 7 apart." */
  hard?: boolean;
  /** The pink part's own side shows "?" (how many rows tall?). */
  pinkUnknown?: boolean;
  /** Leo's cut, drawn from the start: "short" (the pink part one row too short; then fixed) or "right". */
  drawn?: "short" | "right";
  /** Smaller cells (two pictures side by side). */
  maxW?: number;
  /** Round 1 (E1-09): the drawn student's name in the caption (default Leo); no pronoun. */
  name?: string;
}

/**
 * R rows of Cn cut after `cut`. Frames: ask, (leo: leoFix), cut, keep,
 * green, pink, sum, whole; still hint frames hintKeep, hintGreen, hintPink.
 */
export function splitFrames(
  R: number,
  Cn: number,
  cut: number,
  o: SplitOpts = {}
): Built<"ask" | "leoFix" | "cut" | "keep" | "green" | "pink" | "sum" | "whole" | "hintKeep" | "greenDone" | "plain" | "hintFive"> {
  const s = Math.max(18, Math.min(34, Math.floor((o.maxW ?? 220) / Cn), Math.floor(170 / R)));
  const x0 = 44;
  const y0 = 52;
  const W = Cn * s;
  const H = R * s;
  const pinkW = Cn - cut;
  const gTot = R * cut;
  const pTot = R * pinkW;
  const sc = new AreaScene(Math.max(x0 + W + 76, 290), y0 + H + 40, s);
  sc.rows("t", x0, y0, rectRows(R, Cn), { shown: true, fill: PLAIN, stroke: GRIDLINE, five: false });
  // Round 2 (C2-02): once the rectangle is cut, each part is tinted in its color
  // (no totals), so "the green part" is asked over green. Counted rows are brighter.
  sc.shape("tintG", { pts: rectPts(x0, y0, cut * s, H), fill: GREEN_SOFT, stroke: GREEN, sw: 3, op: 0 });
  sc.shape("tintP", { pts: rectPts(x0 + cut * s, y0, pinkW * s, H), fill: PINK_SOFT, stroke: PINK, sw: 3, op: 0 });
  sc.rows("g", x0, y0, rectRows(R, cut), { fill: GREEN_SOFT, stroke: GREEN, five: false });
  sc.rows("p", x0, y0, rectRows(R, pinkW, cut), { fill: PINK_SOFT, stroke: PINK, five: false });
  sc.box("box", x0, y0, W, H);
  sc.line("cut", { a: [x0 + cut * s, y0 - 8], b: [x0 + cut * s, y0 + H + 8], color: INK, sw: 4.5, drawn: false });
  sc.text("top", x0 + W / 2, y0 - 28, String(Cn), ORANGE, 19);
  sc.text("tg", x0 + (cut * s) / 2, y0 - 28, String(cut), GREEN, 19, true);
  sc.text("tp", x0 + cut * s + (pinkW * s) / 2, y0 - 28, String(pinkW), PINK, 19, true);
  sc.text("left", x0 - 16, y0 + H / 2 - 11, String(R), BLUE, 19);
  sc.text("right", x0 + W + 16, y0 + H / 2 - 11, String(R), BLUE, 19, true);
  if (o.pinkUnknown) {
    sc.shape("qBox", { pts: rectPts(x0 + W + 4, y0 + H / 2 - 15, 26, 30), fill: "#fff", stroke: VIOLET, sw: 2.5, dash: "5 4" });
    sc.text("qm", x0 + W + 17, y0 + H / 2 - 11, "?", VIOLET, 19);
  }
  sc.shape("ringL", { pts: rectPts(x0 - 30, y0 + H / 2 - 15, 28, 30), fill: "none", stroke: VIOLET, sw: 3, op: 0 });
  sc.shape("ringR", { pts: rectPts(x0 + W + 2, y0 + H / 2 - 15, 28, 30), fill: "none", stroke: VIOLET, sw: 3, op: 0 });
  // Round 2 (C2-03): a ring on the top, for the "rows of 5" hint before a cut.
  sc.shape("ringTop", { pts: rectPts(x0 + W / 2 - 18, y0 - 32, 36, 30), fill: "none", stroke: VIOLET, sw: 3, op: 0 });
  sc.runs("gr", x0 + W + 48, y0, Array.from({ length: R }, (_, k) => cut * (k + 1)), GREEN);
  sc.runs("pr", x0 + W + 48, y0, Array.from({ length: R }, (_, k) => pinkW * (k + 1)), PINK);
  sc.text("gT", x0 + (cut * s) / 2, y0 + H + 10, String(gTot), GREEN, 19, true);
  sc.text("pT", x0 + cut * s + (pinkW * s) / 2, y0 + H + 10, String(pTot), PINK, 19, true);
  sc.text("all", x0 + W / 2, 4, `${R * Cn} square units`, VIOLET, 18, true);
  // Leo's cut: green and the pink part (one row short, or right) are drawn from the start.
  const leo = !!o.drawn;
  if (o.drawn) {
    for (let k = 0; k < R; k++) sc.showRow("g", k);
    for (let k = 0; k < (o.drawn === "short" ? R - 1 : R); k++) sc.showRow("p", k);
    sc.g("cut", { drawn: true });
    sc.conceal("top");
    sc.reveal("tg").reveal("tp");
  }
  const ask = sc.snap(
    leo ? (
      <>
        {o.name ?? "Leo"} cut {R} rows of {Cn} after {cut}. Look at the <Pk>pink part</Pk>.
      </>
    ) : o.hard ? (
      <>
        <A>{R}</A> rows of <O>{Cn}</O>. Skip counting by {Cn}s is hard. Break the {Cn} apart.
      </>
    ) : (
      <>
        <A>{R}</A> rows of <O>{Cn}</O>. What is the <C>area</C>?
      </>
    )
  );
  let leoFix = ask;
  if (o.drawn) {
    if (o.drawn === "short") sc.showRow("p", R - 1, 400);
    sc.g("ringR", { op: 1 });
    sc.reveal("right");
    leoFix = sc.snap(
      o.drawn === "short" ? (
        <>
          The <Pk>pink part</Pk> needs all <A>{R}</A> rows too.
        </>
      ) : (
        <>
          The <Pk>pink part</Pk> has all <A>{R}</A> rows. It is right.
        </>
      )
    );
    sc.g("ringR", { op: 0 });
  }
  sc.g("cut", { drawn: true, delay: 300 });
  if (!leo) sc.g("tintG", { op: TINT }).g("tintP", { op: TINT });
  sc.conceal("top");
  sc.reveal("tg", 900).reveal("tp", 900);
  const cutK = sc.snap(
    <>
      <O>{Cn}</O> is <G>{cut}</G> and <Pk>{pinkW}</Pk>. Cut after <G>{cut}</G>.
    </>
  );
  if (o.pinkUnknown) sc.g("qBox", { op: 0 }).conceal("qm");
  sc.reveal("right");
  sc.g("ringL", { op: 1 }).g("ringR", { op: 1 });
  const keep = sc.snap(
    <>
      Both parts keep all <A>{R}</A> rows.
    </>
  );
  sc.g("ringL", { op: 0 }).g("ringR", { op: 0 });
  for (let k = 0; k < R; k++) {
    if (!leo) sc.showRow("g", k, 300 + k * 700);
    sc.reveal(`grrun${k}`, 300 + k * 700);
  }
  sc.reveal("gT", 300 + R * 700);
  const green = sc.snap(
    <>
      <G>Green</G>: {R} rows of {cut}. Skip count by {cut}s: {runList(cut, R)}.
    </>,
    { work: <><G>{R} rows of {cut} = {gTot}</G></> }
  );
  for (let k = 0; k < R; k++) {
    sc.conceal(`grrun${k}`);
    if (!leo) sc.showRow("p", k, 300 + k * 700);
    sc.reveal(`prrun${k}`, 300 + k * 700);
  }
  sc.reveal("pT", 300 + R * 700);
  const pink = sc.snap(
    <>
      <Pk>Pink</Pk>: {R} rows of {pinkW}. Skip count by {pinkW}s: {runList(pinkW, R)}.
    </>,
    { work: <><Pk>{R} rows of {pinkW} = {pTot}</Pk></> }
  );
  for (let k = 0; k < R; k++) sc.conceal(`prrun${k}`);
  sc.reveal("all");
  const sum = sc.snap(
    <>
      Add the parts: <G>{gTot}</G> + <Pk>{pTot}</Pk> = <C>{R * Cn}</C>.
    </>,
    { work: <><G>{gTot}</G> + <Pk>{pTot}</Pk> = <C>{R * Cn}</C></> }
  );
  const whole = sc.snap(
    <>
      Every square is still there. <A>{R}</A> × <O>{Cn}</O> = <C>{R * Cn}</C> square units.
    </>,
    { work: <><A>{R}</A> × <O>{Cn}</O> = <G>{gTot}</G> + <Pk>{pTot}</Pk> = <C>{R * Cn}</C></>, speak: `Every square is still there. ${R} times ${Cn} is ${R * Cn} square units.` }
  );
  // Still hint frame: both sides ringed, the parts colored.
  sc.conceal("all").conceal("gT").conceal("pT");
  sc.g("ringL", { op: 1 }).g("ringR", { op: 1 });
  const hintKeep = sc.snap("Each part keeps all the rows.");
  // Round 1 (M3): a still frame for asking the pink part: green counted (its
  // total, no running totals that could show the pink answer), pink not yet.
  sc.g("ringL", { op: 0 }).g("ringR", { op: 0 });
  if (!leo) for (let k = 0; k < R; k++) sc.hideRow("p", k);
  sc.reveal("gT");
  const greenDone = sc.snap("Green is done. Now the pink part.");
  // Round 2 (C2-03): the plain rectangle, not cut yet (the picture above a
  // "choose the cut" tap), and its hint: the top ringed and the first 5
  // squares of each row lit (rows of 5 are easy to add).
  for (let k = 0; k < R; k++) sc.hideRow("g", k).hideRow("p", k);
  sc.g("tintG", { op: 0 }).g("tintP", { op: 0 }).g("cut", { drawn: false });
  sc.conceal("gT").conceal("tg").conceal("tp").conceal("right").reveal("top");
  const plain = sc.snap(
    <>
      <A>{R}</A> rows of <O>{Cn}</O>. It is not cut yet.
    </>
  );
  // (Meant for a cut after 5: the green rows are the first 5 squares.)
  sc.g("ringTop", { op: 1 });
  for (let k = 0; k < R; k++) sc.showRow("g", k);
  const hintFive = sc.snap(
    <>
      Rows of <G>{cut}</G> are easy to add.
    </>
  );
  return { frames: sc.frames, at: { ask, leoFix, cut: cutK, keep, green, pink, sum, whole, hintKeep, greenDone, plain, hintFive } };
}

/** The same rectangle cut two ways, side by side: both make the same area. */
export function twoCutsFrames(R: number, Cn: number, cutA: number, cutB: number): Built<"ask" | "one" | "two" | "same"> {
  const s = Math.max(14, Math.min(24, Math.floor(130 / Cn), Math.floor(130 / R)));
  const W = Cn * s;
  const H = R * s;
  const xA = 16;
  const xB = xA + W + 46;
  const y0 = 30;
  const sc = new AreaScene(xB + W + 20, y0 + H + 40, s);
  const part = (id: string, x: number, cut: number, label: string) => {
    sc.text(`${id}L`, x + W / 2, 4, label, INK, 16);
    sc.rows(`${id}g`, x, y0, rectRows(R, cut), { shown: true, fill: GREEN_SOFT, stroke: GREEN, five: false });
    sc.rows(`${id}p`, x, y0, rectRows(R, Cn - cut, cut), { shown: true, fill: PINK_SOFT, stroke: PINK, five: false });
    sc.box(`${id}box`, x, y0, W, H);
    sc.line(`${id}cut`, { a: [x + cut * s, y0 - 6], b: [x + cut * s, y0 + H + 6], color: INK, sw: 4 });
    sc.text(`${id}gT`, x + (cut * s) / 2, y0 + H + 8, String(R * cut), GREEN, 16, true);
    sc.text(`${id}pT`, x + cut * s + ((Cn - cut) * s) / 2, y0 + H + 8, String(R * (Cn - cut)), PINK, 16, true);
  };
  part("a", xA, cutA, "Cut 1");
  part("b", xB, cutB, "Cut 2");
  const ask = sc.snap(
    <>
      Here is one rectangle, {R} rows of {Cn}. We cut it two ways.
    </>
  );
  sc.reveal("agT", 300).reveal("apT", 900);
  const one = sc.snap(
    <>
      Cut 1: <G>{R * cutA}</G> + <Pk>{R * (Cn - cutA)}</Pk> = <C>{R * Cn}</C>.
    </>
  );
  sc.reveal("bgT", 300).reveal("bpT", 900);
  const two = sc.snap(
    <>
      Cut 2: <G>{R * cutB}</G> + <Pk>{R * (Cn - cutB)}</Pk> = <C>{R * Cn}</C>.
    </>
  );
  const same = sc.snap(
    <>
      Both make <C>{R * Cn}</C>. The parts always add up to the whole.
    </>
  );
  return { frames: sc.frames, at: { ask, one, two, same } };
}
