import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { GeoChecker, GeoCornerMarks, GeoStrip, GeoTicks, type Pt } from "../../../shared/anim/GeoNodes";
import { DotGridDraw, drawWhyText, type DrawBad } from "../../../shared/anim/DotGridDraw";
import { reducedMotion } from "../../../shared/anim/timing";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { QuestionHead, TypeCheck, card } from "../../../shared/components/KCheck";
import { StuckBox, useCfuPointers, type ExploreTarget } from "../../../shared/components/CfuPointers";
import { GeoPlay } from "../../../shared/anim/GeoCheck";
import { shuffle } from "../../../shared/lib/math";
import {
  B,
  C,
  GRIDLINE,
  INK,
  ORANGE,
  PAPER,
  RINGS,
  REGION_OF,
  REGION_SLOTS,
  SHAPE,
  VIOLET,
  countTrue,
  ellipseD,
  fitPts,
  kindOf,
  makeLook,
  pentaPts,
  regionAt,
  sameAsFirst,
  sideLens,
  squareCorners,
  type Kind,
  type Look,
  type Region,
} from "./qp";
import { H2, W2, changeSquareFrames, idPts } from "./scenes2";
import { MathText } from "../../../shared/components/MathText";

/*
 * MG7 Quadrilaterals & Partitioning: the student's tools (decisions 5, 6,
 * 10, 16). Each one checks each move and says why in a few words.
 *   - RingSort: tap a shape, then tap the ring it goes in (Unit 1).
 *   - QuadDraw: tap 4 dots (shared DotGridDraw); "Check my shape" lays the
 *     corner checker and the side strip on it and says what it found (Unit 2).
 *   - DrawCountCheck: Unit 2 Check question 4 (draw one, then count its
 *     square corners: the answer is the student's own shape).
 *   - CutGrid: tap grid-line pieces to cut; the parts fill in; any parts with
 *     the same number of squares are right, different shapes too (Unit 3).
 */

const sqAt = (pts: Pt[]) =>
  squareCorners(pts)
    .map((v, i) => (v ? i : -1))
    .filter((i) => i >= 0);

/** Lights 0 … n one at a time while `on` (all at once with reduced motion). */
function useCountUp(on: boolean, n: number, ms = 700, after = 0): number {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!on) {
      setK(0);
      return;
    }
    if (reducedMotion()) {
      setK(n);
      return;
    }
    const ts: number[] = [];
    for (let i = 1; i <= n; i++) ts.push(window.setTimeout(() => setK(i), after + i * ms));
    return () => ts.forEach((t) => window.clearTimeout(t));
  }, [on, n, ms, after]);
  return on ? k : 0;
}

// ---------------------------------------------------------------------------
// RingSort (Unit 1 Now you try)
// ---------------------------------------------------------------------------

interface SortItem {
  id: string;
  pts: Pt[];
  kind: Kind;
}

const SORT_LOOKS: Look[] = ["lopsided", "rectangle", "rhombus", "square", "trapezoid"];

function sortItems(): SortItem[] {
  const items: SortItem[] = SORT_LOOKS.map((look, i) => {
    const raw = makeLook(look);
    return { id: `s${i}`, pts: raw, kind: kindOf(raw) };
  });
  items.push({ id: "s5", pts: pentaPts(0, 0, 1), kind: "notQuad" });
  return shuffle(items);
}

/** Why that ring is wrong (a few words; never the answer). */
function ringWhy(item: SortItem, region: Region): string {
  const want = REGION_OF[item.kind];
  if (want === "out") return "Count its sides. A quadrilateral has 4.";
  if (region === "out") return "It has 4 sides. It goes inside the Quadrilaterals ring.";
  const sq = item.kind === "rectangle" || item.kind === "square";
  const same = item.kind === "rhombus" || item.kind === "square";
  if ((region === "rect" || region === "both") && !sq) return "Check its corners. Not all 4 are square.";
  if ((region === "rh" || region === "both") && !same) return "Check its sides. They are not all the same length.";
  if (sq && same) return "It has square corners and same-length sides. Find the place in both rings.";
  if (sq) return "It has 4 square corners. Find the Rectangles ring.";
  if (same) return "Its 4 sides are the same length. Find the Rhombuses ring.";
  return "Check its corners and its sides.";
}

export function MiniShape({ pts, size = 64, kind }: { pts: Pt[]; size?: number; kind: Kind }) {
  const p = fitPts(pts, size / 2, size / 2, size - 16);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden style={{ display: "block", overflow: "visible" }}>
      <polygon points={p.map((q) => q.join(",")).join(" ")} style={{ fill: SHAPE, stroke: INK, strokeWidth: 2 }} />
      {kind !== "notQuad" && (
        <>
          <GeoCornerMarks w={size} h={size} pts={p} at={sqAt(p)} lit={4} size={8} />
          <GeoTicks w={size} h={size} pts={p} lit={sameAsFirst(p).every(Boolean) ? 4 : 0} len={5} />
        </>
      )}
    </svg>
  );
}

export function RingSort({ onSorted }: { onSorted?: () => void }) {
  const [round, setRound] = useState(0);
  const items = useMemo(() => sortItems(), [round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [placed, setPlaced] = useState<Record<string, Region>>({});
  const [sel, setSel] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ good: boolean; text: ReactNode } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const left = items.filter((it) => !placed[it.id]);
  const doneAll = left.length === 0;
  const tapRing = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!sel || !svgRef.current) {
      if (!sel) setMsg({ good: false, text: "Tap a shape first." });
      return;
    }
    const r = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * RINGS.W;
    const y = ((e.clientY - r.top) / r.height) * RINGS.H;
    const region = regionAt(x, y);
    const item = items.find((it) => it.id === sel)!;
    if (REGION_OF[item.kind] === region) {
      const next = { ...placed, [item.id]: region };
      setPlaced(next);
      setSel(null);
      const all = items.every((it) => next[it.id]);
      setMsg({
        good: true,
        text: all ? (
          <>All sorted! A square goes in both rings.</>
        ) : region === "both" ? (
          <>
            Yes! <C>Square corners</C> and <B>same-length sides</B>: both rings.
          </>
        ) : region === "out" ? (
          <>Yes! It does not have 4 sides.</>
        ) : (
          <>Yes!</>
        ),
      });
      if (all) onSorted?.();
    } else setMsg({ good: false, text: ringWhy(item, region) });
  };
  const slotOf = (id: string): Pt => {
    const region = placed[id];
    const k = items.filter((it) => placed[it.id] === region).findIndex((it) => it.id === id);
    const slots = REGION_SLOTS[region];
    return slots[k % slots.length];
  };
  const { big, rect, rh } = RINGS;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="qp-tray" role="group" aria-label="Shapes to sort">
        {left.map((it, i) => (
          <button key={it.id} type="button" aria-pressed={sel === it.id} aria-label={`Shape ${i + 1}`} onClick={() => setSel(it.id)}>
            <MiniShape pts={it.pts} kind={it.kind} />
          </button>
        ))}
      </div>
      <svg ref={svgRef} className="qp-rings" viewBox={`0 0 ${RINGS.W} ${RINGS.H}`} role="img" aria-label="Rings: Quadrilaterals, Rectangles and Rhombuses" onClick={tapRing} style={{ cursor: sel ? "pointer" : "default" }}>
        <rect x={1} y={1} width={RINGS.W - 2} height={RINGS.H - 2} rx={14} style={{ fill: "var(--card, #fff)", stroke: "var(--line, #c9d0e2)", strokeWidth: 2, strokeDasharray: "6 5" }} />
        <path d={ellipseD(big.cx, big.cy, big.rx, big.ry)} style={{ fill: "none", stroke: INK, strokeWidth: 3 }} />
        <path d={ellipseD(rect.cx, rect.cy, rect.r, rect.r)} style={{ fill: "var(--qc-soft, #EADFFA)", fillOpacity: 0.35, stroke: VIOLET, strokeWidth: 4 }} />
        <path d={ellipseD(rh.cx, rh.cy, rh.r, rh.r)} style={{ fill: "var(--qb-soft, #FBEBCB)", fillOpacity: 0.35, stroke: ORANGE, strokeWidth: 4 }} />
        <text x={big.cx} y={30} textAnchor="middle" style={{ fontSize: 16, fontWeight: 800, fill: INK }}>
          Quadrilaterals: 4 sides
        </text>
        <text x={rect.cx - 30} y={72} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: VIOLET }}>
          Rectangles
        </text>
        <text x={rh.cx + 30} y={72} textAnchor="middle" style={{ fontSize: 15, fontWeight: 800, fill: ORANGE }}>
          Rhombuses
        </text>
        {items
          .filter((it) => placed[it.id])
          .map((it) => {
            const [x, y] = slotOf(it.id);
            return (
              <g key={it.id} transform={`translate(${x - 26} ${y - 26})`}>
                <MiniShape pts={it.pts} kind={it.kind} size={52} />
              </g>
            );
          })}
      </svg>
      {msg && (
        <ReadAloud as="p" className={`feedback ${msg.good ? "good" : "bad"}`} style={{ margin: 0 }} autoPlayKey={`${Object.keys(placed).length}|${sel}|${String(msg.text)}`}>
          {msg.text}
        </ReadAloud>
      )}
      {doneAll && (
        <div className="control-row">
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setRound((r) => r + 1);
              setPlaced({});
              setSel(null);
              setMsg(null);
            }}
          >
            Sort new shapes
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// QuadDraw (Unit 2 Now you try)
// ---------------------------------------------------------------------------

/** What "Check my shape" found, in a few words. */
export function drawVerdict(pts: Pt[]): { ok: boolean; text: ReactNode } {
  const k = kindOf(pts);
  const n = countTrue(squareCorners(pts));
  if (k === "square")
    return {
      ok: false,
      text: (
        <>
          4 <C>square corners</C> and 4 <B>sides</B> the same length. It is a square. Tap Undo. Then tap a different dot.
        </>
      ),
    };
  if (k === "rectangle")
    return {
      ok: false,
      text: (
        <>
          4 <C>square corners</C>. It is a rectangle. Tap Undo. Then tap a different dot.
        </>
      ),
    };
  if (k === "rhombus")
    return {
      ok: false,
      text: (
        <>
          4 <B>sides</B> the same length. It is a rhombus. Tap Undo. Then tap a different dot.
        </>
      ),
    };
  return {
    ok: true,
    text: (
      <>
        {n} <C>square {n === 1 ? "corner" : "corners"}</C>. The <B>sides</B> are not all the same length. It is none of the 3 kinds!
      </>
    ),
  };
}

/** The checker, then the strip, laid on a drawn shape (over the dot grid). */
function CheckOverlay({ pts, run }: { pts: Pt[]; run: boolean }) {
  const a = useCountUp(run, 4, 650, 200);
  const b = useCountUp(run, 4, 650, 200 + 4 * 650 + 300);
  return (
    <>
      <GeoChecker w={W2} h={H2} pts={pts} lit={a} fits={squareCorners(pts)} cards={b === 0} size={24} />
      <GeoStrip w={W2} h={H2} pts={pts} lit={b} fits={sameAsFirst(pts)} len={sideLens(pts)[0]} />
    </>
  );
}

export function QuadDraw() {
  const [round, setRound] = useState(0);
  const [ids, setIds] = useState<number[] | null>(null);
  const [bad, setBad] = useState<DrawBad | null>(null);
  const [checking, setChecking] = useState(false);
  const pts = ids ? idPts(ids) : null;
  const verdict = pts && checking ? drawVerdict(pts) : null;
  // The verdict waits for the checker and the strip (8 lays).
  const [said, setSaid] = useState(false);
  useEffect(() => {
    if (!checking) {
      setSaid(false);
      return;
    }
    const t = window.setTimeout(() => setSaid(true), reducedMotion() ? 0 : 200 + 8 * 650 + 600);
    return () => window.clearTimeout(t);
  }, [checking]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <DotGridDraw
        key={round}
        target={4}
        className="qp-dotgrid"
        shapeFill={SHAPE}
        onBuilt={(i) => {
          setIds(i);
          setBad(null);
        }}
        onBad={(b) => setBad(b)}
        onEdit={() => {
          setIds(null);
          setBad(null);
          setChecking(false);
        }}
        overlay={(p) => (checking ? <CheckOverlay pts={p} run={checking} /> : null)}
      />
      {bad && (
        <ReadAloud as="p" className="feedback bad" role="alert" style={{ margin: 0 }}>
          {drawWhyText(bad)}
        </ReadAloud>
      )}
      {ids && !checking && (
        <div className="control-row">
          <button type="button" className="btn primary" onClick={() => setChecking(true)}>
            Check my shape
          </button>
        </div>
      )}
      {verdict && said && (
        <ReadAloud as="p" className={`feedback ${verdict.ok ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
          {verdict.text}
        </ReadAloud>
      )}
      {verdict?.ok && said && (
        <div className="control-row">
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setRound((r) => r + 1);
              setIds(null);
              setChecking(false);
            }}
          >
            Draw another one
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// DrawCountCheck (Unit 2 Check question 4)
// ---------------------------------------------------------------------------

/** The student's own shape on the grid, by Check mode. */
const dotsKey = (ids: number[], round: number) => `${round}:${ids.join(",")}`;

export function OwnShape({ ids, mode }: { ids: number[]; mode: "ask" | "wrong" | "show" | "done" }) {
  return (
    <DotGridDraw
      target={4}
      start={ids}
      locked
      showTarget={false}
      className="qp-dotgrid"
      shapeFill={SHAPE}
      overlay={(p) =>
        mode === "show" ? (
          <ShowChecker pts={p} />
        ) : mode === "done" ? (
          <GeoCornerMarks w={W2} h={H2} pts={p} at={sqAt(p)} lit={4} />
        ) : mode === "wrong" ? (
          <GeoChecker w={W2} h={H2} pts={p} lit={1} fits={squareCorners(p)} size={24} />
        ) : null
      }
    />
  );
}
function ShowChecker({ pts }: { pts: Pt[] }) {
  const k = useCountUp(true, 4, 700, 200);
  return <GeoChecker w={W2} h={H2} pts={pts} lit={k} fits={squareCorners(pts)} size={24} />;
}

export function DrawCountCheck({ n, look, onComplete }: { n: number; look?: ExploreTarget; onComplete?: () => void }) {
  const [ids, setIds] = useState<number[] | null>(null);
  const [msg, setMsg] = useState<ReactNode>(null);
  const [round, setRound] = useState(0);
  // Round 1 (C1-14): shapes drawn that were one of the 3 kinds. After the
  // 2nd, "Look here" points at Watch "Change a square"; after the 3rd, that
  // move plays here.
  const [kinds, setKinds] = useState(0);
  const ptr = useCfuPointers(look ? [{ key: "draw", to: look }] : [], { done: !!ids, early: true });
  const move = useMemo(() => changeSquareFrames(), []);
  if (ids) {
    const pts = idPts(ids);
    const k = countTrue(squareCorners(pts));
    return (
      <TypeCheck
        n={n}
        prompt={
          <>
            Good! It is none of the 3 kinds. How many <C>square corners</C> does your shape have?
          </>
        }
        answer={k}
        tone="c"
        picture={(m) => <OwnShape ids={ids} mode={m} />}
        nudge="Lay the corner checker on each corner. Count the corners where it fits."
        why={{ 4: "A shape with 4 square corners is a rectangle. Check each corner again." }}
        showText={
          <>
            Watch the <C>corner checker</C>. It fits {k} {k === 1 ? "corner" : "corners"}.
          </>
        }
        praise={
          <>
            Yes! Your shape has {k} <C>square {k === 1 ? "corner" : "corners"}</C>.
          </>
        }
        look={look}
        onComplete={onComplete}
      />
    );
  }
  return (
    <div className="align-stack-wrap" style={card}>
      <QuestionHead n={n}>Draw a quadrilateral that is none of the 3 kinds. Tap 4 dots.</QuestionHead>
      <DotGridDraw
        key={round}
        target={4}
        className="qp-dotgrid"
        shapeFill={SHAPE}
        onBuilt={(i) => {
          const v = drawVerdict(idPts(i));
          ptr.record(() => v.ok, dotsKey(i, round));
          if (v.ok) setIds(i);
          else {
            setMsg(v.text);
            setKinds((k) => k + 1);
          }
        }}
        onBad={(b) => setMsg(drawWhyText(b))}
        onEdit={() => setMsg(null)}
      />
      {msg && (
        <ReadAloud as="p" className="feedback bad" role="alert" style={{ margin: 0 }}>
          {msg}
        </ReadAloud>
      )}
      {kinds >= 3 && (
        <div aria-label="Watch: start with a square, move one dot" style={{ maxWidth: W2 + 40 }}>
          <ReadAloud as="p" style={{ margin: "4px 0", fontWeight: 700 }} autoPlayKey={`move-${kinds}`}>
            Watch: start with a square. Move one corner dot.
          </ReadAloud>
          <GeoPlay key={kinds} frames={move.frames} from={move.at.move} to={move.at.none} />
        </div>
      )}
      <StuckBox pointers={ptr.pointers} goThere={ptr.goThere} early />
      {msg && (
        <div className="control-row">
          <button type="button" className="btn ghost" onClick={() => (setRound((r) => r + 1), setMsg(null))}>
            Start over
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// CutGrid (Unit 3 Now you try, Practice, Test)
// ---------------------------------------------------------------------------

/** Cut keys: "v,r,c" = the line right of square (r, c); "h,r,c" = the line under it. */
export const cutsText = (cuts: Set<string>) => [...cuts].sort().join(";");
export const parseCuts = (s: string | undefined) => new Set((s ?? "").split(";").filter(Boolean));

/** The parts the cuts make (flood fill); `part[r][c]`, and each part's size. */
export function cutParts(rows: number, cols: number, cuts: Set<string>): { part: number[][]; sizes: number[] } {
  const part = Array.from({ length: rows }, () => Array.from({ length: cols }, () => -1));
  const sizes: number[] = [];
  for (let r0 = 0; r0 < rows; r0++)
    for (let c0 = 0; c0 < cols; c0++) {
      if (part[r0][c0] >= 0) continue;
      const k = sizes.length;
      sizes.push(0);
      const stack: [number, number][] = [[r0, c0]];
      part[r0][c0] = k;
      while (stack.length) {
        const [r, c] = stack.pop()!;
        sizes[k]++;
        const go = (rr: number, cc: number, key: string) => {
          if (rr < 0 || cc < 0 || rr >= rows || cc >= cols || part[rr][cc] >= 0 || cuts.has(key)) return;
          part[rr][cc] = k;
          stack.push([rr, cc]);
        };
        go(r, c + 1, `v,${r},${c}`);
        go(r, c - 1, `v,${r},${c - 1}`);
        go(r + 1, c, `h,${r},${c}`);
        go(r - 1, c, `h,${r - 1},${c}`);
      }
    }
  return { part, sizes };
}

/** Right when there are `target` parts and they all have the same number of squares. */
export function cutsOk(rows: number, cols: number, target: number, cuts: Set<string>): { ok: boolean; why: string } {
  const { sizes } = cutParts(rows, cols, cuts);
  // Round 1 (C1-17): a line that stops short cuts nothing.
  if (sizes.length === 1) return { ok: false, why: cuts.size ? "A cut goes all the way across. Finish your line." : "Tap the lines to cut." };
  if (sizes.length !== target) return { ok: false, why: `You have ${sizes.length} parts. Cut it into ${target} parts.` };
  if (sizes.some((s) => s !== sizes[0])) return { ok: false, why: `The parts have ${sizes.join(", ")} squares. Make each part the same number of squares.` };
  return { ok: true, why: "" };
}

const PART_FILLS = ["var(--qa-soft, #DCE4FB)", "var(--qb-soft, #FBEBCB)", "var(--qc-soft, #EADFFA)", "#dcfce7", "#fde2e7", "#fef3c7"];

export function CutGrid({
  rows,
  cols,
  target,
  quiet = false,
  start,
  label = "Check my parts",
  onCheck,
  onEdit,
}: {
  rows: number;
  cols: number;
  target: number;
  /** A Test: no counts, no colors, no reasons; the button hands in the cuts. */
  quiet?: boolean;
  start?: string;
  label?: string;
  onCheck: (ok: boolean, why: string, text: string) => void;
  onEdit?: () => void;
}) {
  const s = Math.min(52, Math.floor(300 / cols));
  const x0 = 20;
  const y0 = 20;
  const W = x0 * 2 + cols * s;
  const H = y0 * 2 + rows * s;
  const [cuts, setCuts] = useState<Set<string>>(() => parseCuts(start));
  const { part, sizes } = cutParts(rows, cols, cuts);
  const toggle = (key: string) => {
    const next = new Set(cuts);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setCuts(next);
    onEdit?.();
  };
  const segs: { key: string; x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * s;
      const y = y0 + r * s;
      if (c < cols - 1) segs.push({ key: `v,${r},${c}`, x1: x + s, y1: y, x2: x + s, y2: y + s });
      if (r < rows - 1) segs.push({ key: `h,${r},${c}`, x1: x, y1: y + s, x2: x + s, y2: y + s });
    }
  // A part's count sits in its first square.
  const firstCell = sizes.map((_, k) => {
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (part[r][c] === k) return [r, c];
    return [0, 0];
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
      <svg className="qp-cutgrid" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`A rectangle of ${rows * cols} squares. ${sizes.length} ${sizes.length === 1 ? "part" : "parts"}.`} style={{ maxWidth: W + 20 }}>
        {part.map((row, r) =>
          row.map((k, c) => (
            <rect key={`${r}_${c}`} x={x0 + c * s} y={y0 + r * s} width={s} height={s} style={{ fill: quiet ? (k % 2 ? "#eef2f7" : PAPER) : sizes.length > 1 ? PART_FILLS[k % PART_FILLS.length] : PAPER, stroke: "none" }} />
          ))
        )}
        {segs.map((g) => (
          <g key={g.key} onClick={() => toggle(g.key)} style={{ cursor: "pointer" }}>
            <line x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} style={{ stroke: "transparent", strokeWidth: 22 }} />
            <line
              x1={g.x1}
              y1={g.y1}
              x2={g.x2}
              y2={g.y2}
              style={{ stroke: cuts.has(g.key) ? (quiet ? INK : ORANGE) : GRIDLINE, strokeWidth: cuts.has(g.key) ? 6 : 1.5, strokeLinecap: "round", strokeDasharray: cuts.has(g.key) ? undefined : "5 4" }}
            />
          </g>
        ))}
        <rect x={x0} y={y0} width={cols * s} height={rows * s} style={{ fill: "none", stroke: quiet ? INK : VIOLET, strokeWidth: 4, pointerEvents: "none" }} />
        {!quiet &&
          sizes.length > 1 &&
          sizes.map((n, k) => (
            <text key={k} x={x0 + (firstCell[k][1] + 0.5) * s} y={y0 + (firstCell[k][0] + 0.5) * s + 7} textAnchor="middle" style={{ fontSize: 20, fontWeight: 800, fill: INK, pointerEvents: "none" }}>
              {n}
            </text>
          ))}
      </svg>
      <span aria-hidden style={{ fontSize: 15, fontWeight: 800, color: INK }}>
        {sizes.length} {sizes.length === 1 ? "part" : "parts"}
      </span>
      <div className="control-row" style={{ gap: 8 }}>
        <button
          type="button"
          className="btn primary"
          onClick={() => {
            const r = cutsOk(rows, cols, target, cuts);
            onCheck(r.ok, r.why, cutsText(cuts));
          }}
        >
          {label}
        </button>
        <button
          type="button"
          className="btn ghost"
          disabled={cuts.size === 0}
          onClick={() => {
            setCuts(new Set());
            onEdit?.();
          }}
        >
          Start over
        </button>
      </div>
    </div>
  );
}

/** Unit 3 Now you try: cut a 3 × 4 rectangle into 4 equal parts (any shapes). */
export function CutTry() {
  const [round, setRound] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [target, setTarget] = useState(4);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="choices" role="group" aria-label="Parts" data-readaloud-part style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {[2, 3, 4, 6].map((k) => (
          <button
            key={k}
            type="button"
            className="choice"
            aria-pressed={target === k}
            onClick={() => {
              setTarget(k);
              setRound((r) => r + 1);
              setMsg(null);
            }}
          >
            {k} parts
          </button>
        ))}
      </div>
      <CutGrid
        key={`${round}-${target}`}
        rows={3}
        cols={4}
        target={target}
        onCheck={(ok, why) => setMsg({ ok, text: ok ? `Yes! ${target} parts with ${12 / target} squares each. Each part is 1/${target} of the area.` : why })}
        onEdit={() => setMsg(null)}
      />
      {msg && (
        <ReadAloud as="p" className={`feedback ${msg.ok ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
          <MathText>{msg.text}</MathText>
        </ReadAloud>
      )}
      {msg?.ok && (
        <div className="control-row">
          <button type="button" className="btn ghost" onClick={() => (setRound((r) => r + 1), setMsg(null))}>
            Cut another way
          </button>
        </div>
      )}
    </div>
  );
}

