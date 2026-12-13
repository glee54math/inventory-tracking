// labMapLayout.ts
// Pure layout for the lab map (LabMap.tsx): one vertical map of every math level's
// built labs, in sections (MK1–MK4, MG1–MG4, then one per level from MG5 on).
// Ported from the approved mockup (_planning/reviews/LabTree_2026-12-12/mockup-v2,
// Mr. Lee 2026-12-13).
//
//   - Inside a section, labs sit in rows by depth: the longest path through needs
//     in the same section.
//   - Lines are drawn only for needs in the same section or the section directly
//     above. Needs from 2+ sections up become tags (chips) on the card.
//   - Inside a row, the lab meant to be done first sits highest; each later one
//     sits STAGGER px lower (intended order = level order, then LEVEL_SKILLS list
//     order). Mr. Lee 2026-12-13: shows parents that the lower foundations come first.
//   - Line crossings are kept low with a Sugiyama-style layout: dummy nodes on
//     lines that span more than one row, 40 alternating barycenter sweeps plus
//     adjacent swaps, keeping the best order by crossing count. Then each card is
//     pulled toward its neighbours, keeping order and spacing.
//
// The layout is computed once over ALL levels, so a lab has the same place for
// every student (a student's map is cut off after their current level). It is
// deterministic and depends only on the data, so it is memoized.
//
// Student-safe: no planning files or review data are imported here.

/** Card size and spacing (CSS px, before the map is scaled to fit). */
export const CARD_W = 212;
export const CARD_H = 112;
const DUMMY_W = 10;
const GAP = 22;
export const ROW_GAP = 74;
export const BAND_H = 64;
const PAD = 30;
const SECTION_TAIL = 6;
/** How far each later lab in a row sits below the one meant to be done first (Mr. Lee 2026-12-13). */
export const STAGGER = 22;

export interface MapLabInput {
  id: string;
  level: string;
  label: string;
  needs: string[];
}

export interface MapSection {
  key: string;
  title: string;
  sub: string;
  levels: string[];
}

interface Node {
  name: string;
  layer: number;
  w: number;
  dummy: boolean;
  up: string[];
  down: string[];
}

export interface MapEdge {
  from: string;
  to: string;
  /** Node names from `from` to `to`, with dummy nodes in between. */
  path: string[];
}

export interface LabMapLayout {
  /** Sections that hold at least one lab, top to bottom. */
  sections: MapSection[];
  /** Section index of each lab. */
  secOf: Record<string, number>;
  /** First row (layer) of each section, and its number of rows. */
  secStart: number[];
  secRows: number[];
  /** Node names per row, left to right (labs and dummy nodes). */
  layers: string[][];
  node: Record<string, Node>;
  /** Centre x of every node (labs and dummies). */
  x: Record<string, number>;
  width: number;
  edges: MapEdge[];
  /** Needs from 2+ sections up, shown as chips on the card. */
  tags: Record<string, string[]>;
  /** Labs in layout order (row by row, left to right). */
  order: string[];
  /** Steps down inside its row (0 = the lab to do first in that row). */
  stagger: Record<string, number>;
  /** Line crossings over the whole map, in plain list order and after the layout step. */
  crossingsBefore: number;
  crossingsAfter: number;
}

const levelBand = (level: string) =>
  /^MK/.test(level) ? "Kindergarten" : /^MG/.test(level) ? "Elementary" : /^MM/.test(level) ? "Middle School" : "High School";

/** MK1–MK4 and MG1–MG4 share a section each; every later level gets its own. */
export function buildSections(levelOrder: readonly string[]): MapSection[] {
  const k = levelOrder.filter((l) => /^MK\d$/.test(l));
  const g14 = levelOrder.filter((l) => /^MG[1-4]$/.test(l));
  const rest = levelOrder.filter((l) => !k.includes(l) && !g14.includes(l));
  const out: MapSection[] = [];
  if (k.length) out.push({ key: "K", title: `${k[0]}–${k[k.length - 1]}`, sub: "Kindergarten", levels: k });
  if (g14.length) out.push({ key: "G1-4", title: `${g14[0]}–${g14[g14.length - 1]}`, sub: "Elementary", levels: g14 });
  for (const l of rest) out.push({ key: l, title: l, sub: levelBand(l), levels: [l] });
  return out;
}

export function computeLabMapLayout(labs: MapLabInput[], levelOrder: readonly string[]): LabMapLayout {
  const LAB: Record<string, MapLabInput> = Object.fromEntries(labs.map((l) => [l.id, l]));
  const byLevel: Record<string, MapLabInput[]> = {};
  for (const l of labs) (byLevel[l.level] ||= []).push(l);

  const sections = buildSections(levelOrder).filter((s) => s.levels.some((l) => (byLevel[l] ?? []).length));
  const secOf: Record<string, number> = {};
  const ids: string[] = [];
  sections.forEach((s, i) =>
    s.levels.forEach((l) => {
      for (const lab of byLevel[l] ?? []) {
        secOf[lab.id] = i;
        ids.push(lab.id);
      }
    })
  );

  // Row inside a section = longest path from needs in the same section.
  const depth: Record<string, number> = {};
  const visiting = new Set<string>();
  const d = (id: string): number => {
    if (depth[id] !== undefined) return depth[id];
    if (visiting.has(id)) return 0; // a cycle in the needs: stop here
    visiting.add(id);
    const v = Math.max(0, ...LAB[id].needs.filter((n) => secOf[n] === secOf[id]).map((n) => d(n) + 1));
    visiting.delete(id);
    return (depth[id] = v);
  };
  ids.forEach(d);
  const secRows = sections.map((_, i) => 1 + Math.max(0, ...ids.filter((id) => secOf[id] === i).map((id) => depth[id])));
  const secStart: number[] = [];
  secRows.reduce((a, r, i) => ((secStart[i] = a), a + r), 0);
  const nLayers = sections.length ? secStart[sections.length - 1] + secRows[sections.length - 1] : 0;
  const layerOf = (id: string) => secStart[secOf[id]] + depth[id];

  // Lines; needs from 2+ sections up become tags.
  const edges: MapEdge[] = [];
  const tags: Record<string, string[]> = {};
  for (const id of ids)
    for (const n of LAB[id].needs) {
      if (secOf[n] === undefined) continue; // not a built lab
      if (secOf[id] - secOf[n] >= 2) {
        (tags[id] ||= []).push(n);
        continue;
      }
      if (layerOf(n) >= layerOf(id)) continue; // never draws upward
      edges.push({ from: n, to: id, path: [] });
    }

  // Nodes per row, with dummy nodes on long lines. Start in level order, then list order.
  const layers: string[][] = Array.from({ length: nLayers }, () => []);
  const node: Record<string, Node> = {};
  const add = (name: string, layer: number, dummy: boolean) => {
    node[name] = { name, layer, w: dummy ? DUMMY_W : CARD_W, dummy, up: [], down: [] };
    layers[layer].push(name);
  };
  ids.forEach((id) => add(id, layerOf(id), false));
  edges.forEach((e, k) => {
    let prev = e.from;
    e.path = [e.from];
    for (let L = layerOf(e.from) + 1; L < layerOf(e.to); L++) {
      const dn = `d${k}_${L}`;
      add(dn, L, true);
      node[prev].down.push(dn);
      node[dn].up.push(prev);
      e.path.push(dn);
      prev = dn;
    }
    node[prev].down.push(e.to);
    node[e.to].up.push(prev);
    e.path.push(e.to);
  });

  const pos = () => {
    const p: Record<string, number> = {};
    layers.forEach((ly) => ly.forEach((n, i) => (p[n] = i)));
    return p;
  };
  // Crossings between row L and row L+1.
  const crossBetween = (L: number, p: Record<string, number>) => {
    const segs: [number, number][] = [];
    for (const n of layers[L]) for (const m of node[n].down) segs.push([p[n], p[m]]);
    let c = 0;
    for (let i = 0; i < segs.length; i++)
      for (let j = i + 1; j < segs.length; j++) {
        const [a, b] = segs[i];
        const [x, y] = segs[j];
        if ((a - x) * (b - y) < 0) c++;
      }
    return c;
  };
  const crossings = () => {
    const p = pos();
    let c = 0;
    for (let L = 0; L < nLayers - 1; L++) c += crossBetween(L, p);
    return c;
  };
  // Swapping two nodes in row L only changes the crossings above and below row L.
  const localCrossings = (L: number) => {
    const p = pos();
    return (L > 0 ? crossBetween(L - 1, p) : 0) + (L < nLayers - 1 ? crossBetween(L, p) : 0);
  };

  const crossingsBefore = crossings();
  let best = layers.map((l) => [...l]);
  let bestC = crossingsBefore;
  const bary = (n: string, dir: "down" | "up", p: Record<string, number>) => {
    const nb = dir === "down" ? node[n].up : node[n].down;
    return nb.length ? nb.reduce((s, m) => s + p[m], 0) / nb.length : p[n];
  };
  for (let it = 0; it < 40; it++) {
    const dir = it % 2 ? "up" : "down";
    const range = dir === "down" ? [...Array(nLayers).keys()].slice(1) : [...Array(nLayers).keys()].reverse().slice(1);
    for (const L of range) {
      const p = pos();
      layers[L].sort((a, b) => bary(a, dir, p) - bary(b, dir, p) || p[a] - p[b]);
    }
    // Swap neighbours while it helps.
    for (let L = 0; L < nLayers; L++)
      for (let i = 0; i < layers[L].length - 1; i++) {
        const c0 = localCrossings(L);
        [layers[L][i], layers[L][i + 1]] = [layers[L][i + 1], layers[L][i]];
        if (localCrossings(L) >= c0) [layers[L][i], layers[L][i + 1]] = [layers[L][i + 1], layers[L][i]];
      }
    const c = crossings();
    if (c < bestC) {
      bestC = c;
      best = layers.map((l) => [...l]);
    }
  }
  best.forEach((l, i) => (layers[i] = l));

  // x: start packed and centred, then pull each node toward its neighbours,
  // keeping order and spacing.
  const x: Record<string, number> = {};
  const widthOf = (ly: string[]) => ly.reduce((s, n) => s + node[n].w, 0) + GAP * Math.max(0, ly.length - 1);
  const maxW = Math.max(0, ...layers.map(widthOf));
  layers.forEach((ly) => {
    let cx = (maxW - widthOf(ly)) / 2;
    for (const n of ly) {
      x[n] = cx + node[n].w / 2;
      cx += node[n].w + GAP;
    }
  });
  const sep = (a: string, b: string) => (node[a].w + node[b].w) / 2 + GAP;
  for (let it = 0; it < 30; it++) {
    const order = it % 2 ? [...layers.keys()].reverse() : [...layers.keys()];
    for (const L of order) {
      const ly = layers[L];
      const want = ly.map((n) => {
        const nb = [...node[n].up, ...node[n].down];
        return nb.length ? nb.reduce((s, m) => s + x[m], 0) / nb.length : x[n];
      });
      // Left to right at the wanted x, pushing right on overlap; then right to left pushing left.
      const a = want.slice();
      for (let i = 1; i < ly.length; i++) a[i] = Math.max(a[i], a[i - 1] + sep(ly[i - 1], ly[i]));
      const b = want.slice();
      for (let i = ly.length - 2; i >= 0; i--) b[i] = Math.min(b[i], b[i + 1] - sep(ly[i], ly[i + 1]));
      ly.forEach((n, i) => (x[n] = (a[i] + b[i]) / 2));
      for (let i = 1; i < ly.length; i++) x[ly[i]] = Math.max(x[ly[i]], x[ly[i - 1]] + sep(ly[i - 1], ly[i]));
    }
  }
  const names = Object.keys(x);
  const minX = names.length ? Math.min(...names.map((n) => x[n] - node[n].w / 2)) : 0;
  names.forEach((n) => (x[n] += PAD - minX));
  const width = names.length ? Math.max(...names.map((n) => x[n] + node[n].w / 2)) + PAD : 2 * PAD;

  const order = layers.flat().filter((n) => !node[n].dummy);

  // Intended order inside each row: level order, then list order (ids is in that order).
  const stagger: Record<string, number> = {};
  layers.forEach((ly) =>
    ly
      .filter((n) => !node[n].dummy)
      .sort((a, b) => ids.indexOf(a) - ids.indexOf(b))
      .forEach((n, i) => (stagger[n] = i))
  );

  return {
    sections,
    secOf,
    secStart,
    secRows,
    layers,
    node,
    x,
    width,
    edges,
    tags,
    order,
    stagger,
    crossingsBefore,
    crossingsAfter: bestC,
  };
}

// ---------------------------------------------------------------------------
// Vertical placement. Cards grow to fit their text (a locked card names its
// needs), so each row is as tall as its tallest card. Only y depends on that;
// the order and x never change.

export interface MapRows {
  /** Top of each section's band. */
  bandY: number[];
  /** Top and height of each row (layer). */
  rowY: number[];
  rowH: number[];
  height: number;
}

export function placeRows(layout: LabMapLayout, cardHeight: (id: string) => number, lastSection: number): MapRows {
  const bandY: number[] = [];
  const rowY: number[] = [];
  const rowH: number[] = [];
  let cy = 10;
  layout.sections.forEach((_, i) => {
    if (i > lastSection) return;
    bandY[i] = cy;
    cy += BAND_H;
    for (let r = 0; r < layout.secRows[i]; r++) {
      const L = layout.secStart[i] + r;
      const h = Math.max(CARD_H, ...layout.layers[L].filter((n) => !layout.node[n].dummy).map((n) => cardTopOffset(layout, n) + cardHeight(n)));
      rowY[L] = cy;
      rowH[L] = h;
      cy += h + ROW_GAP;
    }
    cy += SECTION_TAIL;
  });
  return { bandY, rowY, rowH, height: cy };
}

/** How far a card sits below its row's top (the stagger). */
export const cardTopOffset = (layout: LabMapLayout, id: string) => (layout.node[id]?.dummy ? 0 : (layout.stagger[id] ?? 0) * STAGGER);

/**
 * SVG path of one line, from the bottom of the needed lab to the top of the lab,
 * plus its arrowhead. Inside a row the line runs straight down (under its own
 * card, or through the gap a dummy node keeps free); it bends only in the gaps
 * between rows, so it never runs through a card.
 */
export function edgePath(
  layout: LabMapLayout,
  rows: MapRows,
  e: MapEdge,
  cardHeight: (id: string) => number
): { d: string; arrow: string } {
  const { node, x } = layout;
  const first = e.path[0];
  const L0 = node[first].layer;
  let cx = x[first];
  let cy = rows.rowY[L0] + cardTopOffset(layout, first) + cardHeight(first);
  let d = `M${cx},${cy}`;
  // Down to the bottom of the source row.
  const rowBottom0 = rows.rowY[L0] + rows.rowH[L0];
  if (rowBottom0 > cy) {
    d += ` L${cx},${rowBottom0}`;
    cy = rowBottom0;
  }
  for (let i = 1; i < e.path.length; i++) {
    const n = e.path[i];
    const L = node[n].layer;
    const nx = x[n];
    const last = i === e.path.length - 1;
    const top = rows.rowY[L] + (last ? cardTopOffset(layout, n) : 0);
    const m = (cy + rows.rowY[L]) / 2;
    d += ` C${cx},${m} ${nx},${m} ${nx},${top}`;
    cx = nx;
    cy = top;
    if (!last) {
      // A dummy: straight down through the row.
      cy = rows.rowY[L] + rows.rowH[L];
      d += ` L${cx},${cy}`;
    }
  }
  const arrow = `M${cx - 6},${cy - 8} L${cx},${cy} L${cx + 6},${cy - 8}`;
  return { d, arrow };
}
