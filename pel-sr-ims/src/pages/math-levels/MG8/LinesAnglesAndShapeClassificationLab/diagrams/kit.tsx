import type { ComponentType, CSSProperties, ReactNode } from "react";
import { GeoScene, GeoSvg, type Pt } from "../../../shared/anim/GeoNodes";
import { reducedMotion } from "../../../shared/anim/timing";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { QA, QB, QC } from "../../../shared/engine/controls";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";

/*
 * MG8 Lines, Angles & Shape Classification: colors, words and picture pieces
 * (rebuilt 2026-12-17 from look-2026-12-11.md + mockup/index.html; every
 * decision card's Recommended option, Mr. Lee did not answer the mockup).
 *
 * Colors (decision 10A; words match the picture in Explore, Check and
 * Practice, never in Tests):
 *   - angle arcs, right-angle marks, the corner checker card and the gap
 *     strip VIOLET (tone c), as in MG5 / MG7;
 *   - sides of shapes and tick marks ORANGE (tone b, MG7); parallel marks are
 *     orange arrow marks;
 *   - Unit 2's two lines BLUE (tone a) and GREEN (lab color --lasc-green).
 * Words (decision 2A): "right angle" from Unit 1 on; Unit 1's Watch says once
 * "A right angle is a square corner." The checker keeps MG7's name, "corner
 * checker".
 *
 * Pieces are whole-stage SVG overlays on a GeoScene (shared GeoNodes), so the
 * shared step player slides and fades them between frames. `LScene.add`
 * puts one of this file's pieces (a ray, an angle arc, a checker card on an
 * angle, a gap strip, a fold) by its props; `LScene.mod` changes its props for
 * the next snap. Lab-local: Angles & Protractor (MG8) is being rebuilt at the
 * same time and draws its own rays, so nothing is promoted to shared yet.
 */

export const BLUE = palette.a;
export const ORANGE = palette.b;
export const VIOLET = palette.c;
export const INK = palette.ink;
export const GREEN = "var(--lasc-green, #15803d)";
export const SHAPE = "var(--lasc-shape, #dfe7f5)";
export const GRIDLINE = "var(--lasc-gridline, #b9c3d3)";
const GOOD = "#16a34a";
const BAD = "#dc2626";

/** Colored words (Explore / Check / Practice only, never Tests). */
export const A = ({ children }: { children: ReactNode }) => <QA>{children}</QA>;
export const B = ({ children }: { children: ReactNode }) => <QB>{children}</QB>;
export const C = ({ children }: { children: ReactNode }) => <QC>{children}</QC>;
export const G = ({ children }: { children: ReactNode }) => <QA color="var(--lasc-green-text, #166534)">{children}</QA>;

/**
 * What the voice says for a side or figure name: the letters apart, and "A"
 * spelled "eigh" so it is the letter, not the word "a" (round 2, E2-26:
 * "A B" was read "uh B"; lab-local, mathSpeech is unchanged).
 */
export const sayLetters = (n: string) =>
  n
    .split("")
    .map((c) => (c === "A" ? "eigh" : c))
    .join(" ");

/**
 * A side or figure name as plain text for a button or an answer chip (round 2,
 * E2-25 / C2-21): the letters with a hair space between them, so the chip
 * reads "AB" and the voice still says each letter. A plain-text button is
 * read with a stop after it (a picture button is not).
 */
export const HAIR = " ";
export const hairName = (n: string) => n.split("").join(HAIR);

/**
 * A side or figure name ("AB") whose letters the voice says apart ("eigh B")
 * (round 1, E1-02; round 2, E2-26; lab-local, mathSpeech is unchanged).
 */
export const Seg = ({ n }: { n: string }) => <span data-tts-say={sayLetters(n)}>{n}</span>;

/** Text on the stage. */
export const Say = ({ children, size = 18, color = INK }: { children: ReactNode; size?: number; color?: string }) => (
  <span style={{ display: "block", fontSize: size, fontWeight: 800, color, fontFamily: diagramFont, lineHeight: 1.2 }}>{children}</span>
);

export interface Built<K extends string> {
  frames: Frame[];
  at: Record<K, number>;
}

export const nums = (n: number, from = 1) => Array.from({ length: n }, (_, i) => i + from).join(", ");
export const PEOPLE = ["Ana", "Ben", "Kim", "Leo", "Maya", "Sam", "Luis", "Zoe"];
export const LETTERS = ["A", "B", "C", "D"];

// ---------------------------------------------------------------------------
// Small vector helpers (pixels)
// ---------------------------------------------------------------------------

export const unitv = (a: Pt, b: Pt): Pt => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
};
export const along = (a: Pt, b: Pt, d: number): Pt => {
  const u = unitv(a, b);
  return [b[0] + u[0] * d, b[1] + u[1] * d];
};
/** A point at `deg` (clockwise from the right, screen y down) and distance r from V. */
export const polar = (V: Pt, deg: number, r: number): Pt => [V[0] + r * Math.cos((deg * Math.PI) / 180), V[1] + r * Math.sin((deg * Math.PI) / 180)];
export const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export const centroid = (p: Pt[]): Pt => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];

/** Grid units to pixels. */
export const gridPx =
  (x0: number, y0: number, s: number) =>
  (p: Pt): Pt => [x0 + p[0] * s, y0 + p[1] * s];

const ease = () => (reducedMotion() ? "none" : "opacity .5s ease, transform .9s ease, stroke-dashoffset .8s ease, fill .5s ease, stroke .5s ease");

function arrowHead(tip: Pt, from: Pt, L = 15, W = 8): string {
  const u = unitv(from, tip);
  const bx = tip[0] - u[0] * L;
  const by = tip[1] - u[1] * L;
  return `${tip[0].toFixed(1)},${tip[1].toFixed(1)} ${(bx - u[1] * W).toFixed(1)},${(by + u[0] * W).toFixed(1)} ${(bx + u[1] * W).toFixed(1)},${(by - u[0] * W).toFixed(1)}`;
}

// ---------------------------------------------------------------------------
// Pieces (each is a whole-stage SVG; put them with LScene.add)
// ---------------------------------------------------------------------------

interface WH {
  w: number;
  h: number;
}

/**
 * A straight mark from a to b. `arrows` [at a, at b]: the mark keeps going
 * past that end (it grows `ext` px, then an arrowhead shows). `drawn` false:
 * not drawn yet (it draws itself when it turns true). `tf` / `origin`: turn
 * it (a ray that opens or closes).
 */
export function Fig({
  w,
  h,
  a,
  b,
  arrows = [false, false],
  ext = 44,
  color = INK,
  sw = 4,
  drawn = true,
  op = 1,
  dash,
  tf,
  origin,
}: WH & { a: Pt; b: Pt; arrows?: [boolean, boolean]; ext?: number; color?: string; sw?: number; drawn?: boolean; op?: number; dash?: boolean; tf?: string; origin?: Pt }) {
  const t = ease();
  const ea = along(b, a, ext);
  const eb = along(a, b, ext);
  const ea2 = along(b, a, ext - 10);
  const eb2 = along(a, b, ext - 10);
  const line = (p: Pt, q: Pt, on: boolean, delay?: string): ReactNode => (
    <line
      x1={p[0]}
      y1={p[1]}
      x2={q[0]}
      y2={q[1]}
      pathLength={1}
      style={{ stroke: color, strokeWidth: sw, strokeLinecap: "round", strokeDasharray: dash ? undefined : "1 1", strokeDashoffset: dash ? undefined : on ? 0 : 1, opacity: dash ? (on ? 1 : 0) : 1, transition: t, transitionDelay: delay }}
    />
  );
  return (
    <GeoSvg w={w} h={h}>
      <g style={{ opacity: op, transform: tf ?? "none", transformOrigin: origin ? `${origin[0]}px ${origin[1]}px` : undefined, transformBox: "view-box", transition: t }}>
        {dash ? <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: color, strokeWidth: sw, strokeDasharray: "9 7", opacity: drawn ? 1 : 0, transition: t }} /> : line(a, b, drawn)}
        {line(b, eb2, drawn && arrows[1], ".2s")}
        {line(a, ea2, drawn && arrows[0], ".2s")}
        <polygon points={arrowHead(eb, b)} style={{ fill: color, opacity: drawn && arrows[1] ? 1 : 0, transition: t, transitionDelay: ".6s" }} />
        <polygon points={arrowHead(ea, a)} style={{ fill: color, opacity: drawn && arrows[0] ? 1 : 0, transition: t, transitionDelay: ".6s" }} />
      </g>
    </GeoSvg>
  );
}

export interface PtMark {
  p: Pt;
  name?: string;
  /** Which way the name sits from the dot (default up). */
  dir?: Pt;
  /** A pulse ring on this point (an endpoint being counted, the vertex). */
  ring?: boolean;
  /** Hide this one (fades). */
  off?: boolean;
}

/** Named points (dots with letters). */
/** `gap`: how far each name sits from its dot (round 1, C1-15: about 40 px on pictures with the corner checker, so its ✓ / ✗ sits between the corner and its letter). */
export function Pts({ w, h, pts, color = INK, r = 6.5, tf, origin, gap = 22 }: WH & { pts: PtMark[]; color?: string; r?: number; tf?: string; origin?: Pt; gap?: number }) {
  const t = ease();
  return (
    <GeoSvg w={w} h={h}>
      <g style={{ transform: tf ?? "none", transformOrigin: origin ? `${origin[0]}px ${origin[1]}px` : undefined, transformBox: "view-box", transition: t }}>
        {pts.map((m, i) => {
          const d = m.dir ?? [0, -1];
          const L = Math.hypot(d[0], d[1]) || 1;
          return (
            <g key={i} style={{ opacity: m.off ? 0 : 1, transition: t }}>
              {m.ring && <circle cx={m.p[0]} cy={m.p[1]} r={r + 9} style={{ fill: "none", stroke: VIOLET, strokeWidth: 3.5, strokeDasharray: "5 4" }} />}
              <circle cx={m.p[0]} cy={m.p[1]} r={r} style={{ fill: color }} />
              {m.name && (
                <text x={m.p[0] + (d[0] / L) * gap} y={m.p[1] + (d[1] / L) * gap + 7} textAnchor="middle" style={{ fontSize: 20, fontWeight: 800, fill: INK, fontFamily: diagramFont }}>
                  {m.name}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </GeoSvg>
  );
}

/** The smaller opening between V→p1 and V→p2, as a violet wedge. */
export function arcPath(V: Pt, p1: Pt, p2: Pt, r: number): string {
  const a1 = Math.atan2(p1[1] - V[1], p1[0] - V[0]);
  let d = Math.atan2(p2[1] - V[1], p2[0] - V[0]) - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  let path = `M ${V[0].toFixed(1)} ${V[1].toFixed(1)}`;
  for (let k = 0; k <= 16; k++) {
    const t = a1 + (d * k) / 16;
    path += ` L ${(V[0] + r * Math.cos(t)).toFixed(1)} ${(V[1] + r * Math.sin(t)).toFixed(1)}`;
  }
  return `${path} Z`;
}

export function Arc({ w, h, V, p1, p2, r = 30, on = true, color = VIOLET }: WH & { V: Pt; p1: Pt; p2: Pt; r?: number; on?: boolean; color?: string }) {
  return (
    <GeoSvg w={w} h={h}>
      <path d={arcPath(V, p1, p2, r)} style={{ fill: color, fillOpacity: 0.35, stroke: color, strokeWidth: 2, opacity: on ? 1 : 0, transition: ease() }} />
    </GeoSvg>
  );
}

/** The small violet square that marks a right angle at V (between V→p1 and V→p2). */
export function RMark({ w, h, V, p1, p2, size = 16, on = true, color = VIOLET }: WH & { V: Pt; p1: Pt; p2: Pt; size?: number; on?: boolean; color?: string }) {
  const u = unitv(V, p1);
  const v = unitv(V, p2);
  const q1: Pt = [V[0] + u[0] * size, V[1] + u[1] * size];
  const q2: Pt = [V[0] + (u[0] + v[0]) * size, V[1] + (u[1] + v[1]) * size];
  const q3: Pt = [V[0] + v[0] * size, V[1] + v[1] * size];
  return (
    <GeoSvg w={w} h={h}>
      <polyline points={[q1, q2, q3].map((q) => q.map((x) => x.toFixed(1)).join(",")).join(" ")} style={{ fill: "none", stroke: color, strokeWidth: 3.5, strokeLinejoin: "round", opacity: on ? 1 : 0, transition: ease() }} />
    </GeoSvg>
  );
}

/**
 * The corner checker laid on ONE angle: a square card with one edge along
 * V→alongPt, on the side of V→towardPt. The other ray lands inside the card
 * (acute), on its edge (right) or outside it (obtuse). ✓ when it fits.
 */
export function ACard({ w, h, V, alongPt, towardPt, size = 48, on = true, fits, verdict = true, color = VIOLET }: WH & { V: Pt; alongPt: Pt; towardPt: Pt; size?: number; on?: boolean; fits: boolean; verdict?: boolean; color?: string }) {
  const u = unitv(V, alongPt);
  let n: Pt = [-u[1], u[0]];
  if (n[0] * (towardPt[0] - V[0]) + n[1] * (towardPt[1] - V[1]) < 0) n = [-n[0], -n[1]];
  const card: Pt[] = [V, [V[0] + u[0] * size, V[1] + u[1] * size], [V[0] + (u[0] + n[0]) * size, V[1] + (u[1] + n[1]) * size], [V[0] + n[0] * size, V[1] + n[1] * size]];
  const vx = V[0] + (u[0] + n[0]) * (size + 16);
  const vy = V[1] + (u[1] + n[1]) * (size + 16);
  const t = ease();
  return (
    <GeoSvg w={w} h={h}>
      <polygon points={card.map((q) => q.map((x) => x.toFixed(1)).join(",")).join(" ")} style={{ fill: color, fillOpacity: 0.25, stroke: color, strokeWidth: 2.5, strokeLinejoin: "round", opacity: on ? 1 : 0, transition: t }} />
      {verdict && (
        <text x={vx} y={vy + 9} textAnchor="middle" style={{ fontSize: 26, fontWeight: 900, fill: fits ? GOOD : BAD, opacity: on ? 1 : 0, transition: t, transitionDelay: on && !reducedMotion() ? ".45s" : undefined }}>
          {fits ? "✓" : "✗"}
        </text>
      )}
    </GeoSvg>
  );
}

/** The gap strip: a violet bar from a to b (how far apart two lines are), with its length in squares. */
export function Gap({ w, h, a, b, label, on = true, color = VIOLET, side = 1 }: WH & { a: Pt; b: Pt; label?: ReactNode; on?: boolean; color?: string; side?: 1 | -1 }) {
  const m = mid(a, b);
  const u = unitv(a, b);
  const n: Pt = [-u[1] * side, u[0] * side];
  const t = ease();
  return (
    <GeoSvg w={w} h={h}>
      <g style={{ opacity: on ? 1 : 0, transition: t }}>
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: color, strokeWidth: 9, strokeOpacity: 0.7, strokeLinecap: "butt" }} />
        <line x1={a[0] - n[0] * 9} y1={a[1] - n[1] * 9} x2={a[0] + n[0] * 9} y2={a[1] + n[1] * 9} style={{ stroke: color, strokeWidth: 3 }} />
        <line x1={b[0] - n[0] * 9} y1={b[1] - n[1] * 9} x2={b[0] + n[0] * 9} y2={b[1] + n[1] * 9} style={{ stroke: color, strokeWidth: 3 }} />
        {label !== undefined && (
          <text x={m[0] + n[0] * 22} y={m[1] + n[1] * 22 + 7} textAnchor="middle" style={{ fontSize: 20, fontWeight: 900, fill: color, fontFamily: diagramFont }}>
            {label}
          </text>
        )}
      </g>
    </GeoSvg>
  );
}

/** Parallel marks: small orange arrowheads in the middle of each segment (`n` per segment: 1 or 2). */
export function PMarks({ w, h, segs, n = 1, on = true, color = ORANGE }: WH & { segs: [Pt, Pt][]; n?: number; on?: boolean; color?: string }) {
  return (
    <GeoSvg w={w} h={h}>
      <g style={{ opacity: on ? 1 : 0, transition: ease() }}>
        {segs.map(([a, b], i) => {
          const u = unitv(a, b);
          const m = mid(a, b);
          return Array.from({ length: n }, (_, k) => {
            const off = (k - (n - 1) / 2) * 10;
            const tip: Pt = [m[0] + u[0] * (off + 6), m[1] + u[1] * (off + 6)];
            const back: Pt = [tip[0] - u[0] * 10, tip[1] - u[1] * 10];
            const p1: Pt = [back[0] - u[1] * 7, back[1] + u[0] * 7];
            const p2: Pt = [back[0] + u[1] * 7, back[1] - u[0] * 7];
            return <polyline key={`${i}_${k}`} points={`${p1[0]},${p1[1]} ${tip[0]},${tip[1]} ${p2[0]},${p2[1]}`} style={{ fill: "none", stroke: color, strokeWidth: 3.5, strokeLinejoin: "round", strokeLinecap: "round" }} />;
          });
        })}
      </g>
    </GeoSvg>
  );
}

/** Square grid lines (clear enough to count squares on). */
export function SqGrid({ w, h, x0, y0, cols, rows, s, on = true }: WH & { x0: number; y0: number; cols: number; rows: number; s: number; on?: boolean }) {
  const lines: ReactNode[] = [];
  for (let c = 0; c <= cols; c++) lines.push(<line key={`v${c}`} x1={x0 + c * s} y1={y0} x2={x0 + c * s} y2={y0 + rows * s} />);
  for (let r = 0; r <= rows; r++) lines.push(<line key={`h${r}`} x1={x0} y1={y0 + r * s} x2={x0 + cols * s} y2={y0 + r * s} />);
  return (
    <GeoSvg w={w} h={h}>
      <g style={{ stroke: GRIDLINE, strokeWidth: 1.2, opacity: on ? 1 : 0, transition: ease() }}>{lines}</g>
    </GeoSvg>
  );
}

/** Words on the stage (SVG). */
export function Words({ w, h, x, y, text, color = INK, size = 18, on = true, anchor = "middle" }: WH & { x: number; y: number; text: ReactNode; color?: string; size?: number; on?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <GeoSvg w={w} h={h}>
      <text x={x} y={y} textAnchor={anchor} style={{ fontSize: size, fontWeight: 800, fill: color, fontFamily: diagramFont, opacity: on ? 1 : 0, transition: ease() }}>
        {text}
      </text>
    </GeoSvg>
  );
}

/** A big ✓ or ✗ on the stage. */
export function Mark({ w, h, x, y, ok, on = true }: WH & { x: number; y: number; ok: boolean; on?: boolean }) {
  return (
    <GeoSvg w={w} h={h}>
      <text x={x} y={y + 10} textAnchor="middle" style={{ fontSize: 30, fontWeight: 900, fill: ok ? GOOD : BAD, opacity: on ? 1 : 0, transition: ease() }}>
        {ok ? "✓" : "✗"}
      </text>
    </GeoSvg>
  );
}

/**
 * One half of a shape (its points `pts`, already cut at the fold line) that
 * folds over the line through L0 at `deg` (clockwise from the right): s = 1
 * flat, s = −1 folded over. The fold is a flip across the line (rotate the
 * line flat, scale −1 across it, rotate back), so the step player's CSS
 * transition plays it as a fold.
 */
export function FoldPart({ w, h, pts, L0, deg, s = 1, fill = SHAPE, stroke = INK, op = 1, dash }: WH & { pts: Pt[]; L0: Pt; deg: number; s?: number; fill?: string; stroke?: string; op?: number; dash?: boolean }) {
  const style: CSSProperties = {
    transform: `rotate(${deg}deg) scaleY(${s}) rotate(${-deg}deg)`,
    transformOrigin: `${L0[0]}px ${L0[1]}px`,
    transformBox: "view-box",
    transition: reducedMotion() ? "none" : "transform 1.2s ease, opacity .5s ease, fill .5s ease, stroke .5s ease",
    opacity: op,
  };
  return (
    <GeoSvg w={w} h={h}>
      <g style={style}>
        <polygon points={pts.map((q) => q.map((x) => x.toFixed(1)).join(",")).join(" ")} strokeDasharray={dash ? "7 5" : undefined} style={{ fill, fillOpacity: 0.85, stroke, strokeWidth: 3, strokeLinejoin: "round", transition: reducedMotion() ? "none" : "fill .5s ease, stroke .5s ease" }} />
      </g>
    </GeoSvg>
  );
}

// ---------------------------------------------------------------------------
// The scene: a GeoScene that also holds this file's pieces
// ---------------------------------------------------------------------------

type Props = Record<string, unknown>;

export class LScene extends GeoScene {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private mine = new Map<string, { Comp: ComponentType<any>; p: Props }>();
  private ver2 = 0;
  private paint(id: string): this {
    const m = this.mine.get(id);
    if (!m) return this;
    const Comp = m.Comp;
    return this.put({ id, k: "txt", x: this.W / 2, y: 0, w: this.W, node: <Comp w={this.W} h={this.H} {...m.p} />, c: `L${++this.ver2}`, hide: false });
  }
  /** Put one of this lab's pieces (Fig, Pts, Arc, RMark, ACard, Gap, PMarks, SqGrid, Words, Mark, FoldPart). */
  add<P extends object>(id: string, Comp: ComponentType<P & WH>, p: P): this {
    this.mine.set(id, { Comp, p: p as Props });
    return this.paint(id);
  }
  /** Change a piece's props for the next snap. */
  mod(id: string, patch: Props): this {
    const m = this.mine.get(id);
    if (!m) return this;
    m.p = { ...m.p, ...patch };
    return this.paint(id);
  }
  /** Read a piece's props. */
  pp(id: string): Props | undefined {
    return this.mine.get(id)?.p;
  }
  drop(id: string): this {
    this.mine.delete(id);
    return super.drop(id);
  }
}
