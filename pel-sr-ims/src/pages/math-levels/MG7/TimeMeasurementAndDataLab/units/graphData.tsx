import { pick, shuffle } from "../../../shared/lib/math";
import type { TapBoardSpec } from "../../../shared/components/KCheck";
import { Col } from "../diagrams/kit";
import { ROW_COLORS, type Ico, type Row } from "../diagrams/graphScenes";
import { rnd } from "./common";

/*
 * Unit 5 data makers, shared by the unit and its Test (a separate file so the
 * Test does not import the unit file). Keys and scales of 2, 5 or 10; a half
 * picture or a halfway bar only for 2s and 10s (decision 8).
 * Round 1 (E1-04, E1-05, E1-10, E1-23): one picture per topic, always written
 * with its name ("Each apple 🍎 stands for 5 votes") so the voice says it;
 * never ⭐ (the reward star, Honest stars); no color topic.
 */

export const TOPICS: { what: string; names: string[]; ico: Ico }[] = [
  { what: "Fruit votes", names: ["Apples", "Pears", "Grapes", "Plums"], ico: { icon: "🍎", one: "apple", many: "apples" } },
  { what: "Pet votes", names: ["Cats", "Dogs", "Fish", "Birds"], ico: { icon: "🐾", one: "paw", many: "paws" } },
  { what: "Sport votes", names: ["Soccer", "Tennis", "Hockey", "Golf"], ico: { icon: "🏅", one: "medal", many: "medals" } },
  // "Cookies" is a row, so the cookie key names a row as the apple does (round 2, P-26).
  { what: "Snack votes", names: ["Popcorn", "Grapes", "Crackers", "Cookies"], ico: { icon: "🍪", one: "cookie", many: "cookies" } },
];

/** Topics for the picture-graph and bar-graph read slots of a Test: different row names, so the two never ask the same question (round 2, C2-36). */
export const PICTURE_TOPICS = [0, 3];
export const BAR_TOPICS = [1, 2];

/** A topic: its title, 3 row names and its picture (`only`: indexes into TOPICS). */
export function topic(only?: number[]): { what: string; names: string[]; ico: Ico } {
  const t = only ? TOPICS[pick(only)] : pick(TOPICS);
  return { what: t.what, names: shuffle(t.names).slice(0, 3), ico: t.ico };
}

/** Picture-graph rows: 3 rows of 1–6 pictures; a half only when the key is 2 or 10. */
export function pictureRows(key: number, names: string[] = topic().names): Row[] {
  return names.map((name) => ({ name, n: rnd(1, 6) + (key !== 5 && Math.random() < 0.25 ? 0.5 : 0) }));
}

/** Bar-graph rows by `scale`: up to 10 squares; halfway only for 2s and 10s. */
export function barRows(scale: number, names: string[] = topic().names): Row[] {
  const used = new Set<number>();
  return names.map((name) => {
    let v: number;
    do v = scale * rnd(1, 9) + (scale !== 5 && Math.random() < 0.25 ? scale / 2 : 0);
    while (used.has(v));
    used.add(v);
    return { name, n: v };
  });
}

export const rowTotal = (r: Row, key: number) => r.n * key;

/** Draw a graph on the tap board: a picture graph (key 2, 5 or 10) or a bar graph (each square 2, 5 or 10). */
export function drawSpec(barsWanted?: boolean): { spec: TapBoardSpec; rows: Row[]; values: number[]; key: number; bars: boolean; ico: Ico; what: string } {
  const bars = barsWanted ?? Math.random() < 0.5;
  const key = pick([2, 5, 10]);
  const t = topic();
  const names = t.names;
  const ico = t.ico;
  const counts = names.map(() => rnd(1, 7));
  const rows = names.map((name, i) => ({ name, n: counts[i] }));
  const values = counts.map((c) => c * key);
  const fixed = [true, false, false];
  const spec: TapBoardSpec = bars
    ? { kind: "bars", labels: rows.map((r, i) => <Col key={r.name} c={ROW_COLORS[i]}>{r.name}</Col>), names, answer: counts, colors: ROW_COLORS.slice(0, 3), scale: key, max: 8, fixed }
    : { kind: "bars", labels: rows.map((r, i) => <Col key={r.name} c={ROW_COLORS[i]}>{r.name}</Col>), names, answer: counts, icons: names.map(() => ico.icon), max: 8, fixed };
  return { spec, rows, values, key, bars, ico, what: t.what };
}


/**
 * Read a bar graph: "Lena says … Is she right?" (Yes half the time). Her wrong claims are the squares
 * counted (also on halfway bars) or one line off, so neither the size nor the bar decides it. The
 * follow-up asks the number she did not say (C1-02): on Yes, how many whole squares; on No, the votes.
 */
export function lenaClaim(yes: boolean): { scale: number; rows: Row[]; who: number; v: number; said: number; squaresSaid: boolean; what: string } {
  const scale = pick([2, 5, 10]);
  const t = topic();
  const rows = barRows(scale, t.names);
  const who = rnd(0, 2);
  const v = rows[who].n;
  const squaresSaid = !yes && Math.random() < 0.5;
  const said = yes ? v : squaresSaid ? Math.floor(v / scale) : v + (v - scale > 0 && Math.random() < 0.5 ? -scale : scale);
  return { scale, rows, who, v, said, squaresSaid, what: t.what };
}

/** Two steps on a bar graph (C1-03): bars A and B together, then compare with bar C (the longest). */
export function twoStepRows(): { scale: number; rows: Row[]; a: number; b: number; c: number; what: string } {
  for (;;) {
    const scale = pick([2, 5, 10]);
    const t = topic();
    const rows = barRows(scale, t.names);
    const order = [0, 1, 2].sort((x, y) => rows[x].n - rows[y].n);
    const [a, b, c] = shuffle(order.slice(0, 2)).concat(order[2]);
    const sum = rows[a].n + rows[b].n;
    if (sum > rows[c].n && sum - rows[c].n !== rows[a].n && sum - rows[c].n !== rows[b].n) return { scale, rows, a, b, c, what: t.what };
  }
}
