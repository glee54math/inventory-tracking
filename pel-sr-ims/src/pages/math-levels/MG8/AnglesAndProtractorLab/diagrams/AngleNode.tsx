import { useEffect, useRef, useState } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { reducedMotion } from "../../../shared/anim/timing";
import { arcPath, dirPoint, protractorReading, toneColor, type Scale, type Tone } from "./angleGeometry";

/*
 * One angle picture for the whole lab (rebuilt 2026-12-17): rays from a vertex,
 * turn wedges, a protractor (any place, any turn), a clock dial, a dashed turn
 * circle, lettered dots and a right-angle checker card. Used three ways:
 *   - a Watch step: a StepFrameKit Scene `txt` piece whose props change frame by
 *     frame; FrameStage keeps it mounted, so rays, wedges and the protractor
 *     tween (about 0.8 s) from the last frame to the new one;
 *   - a still picture (Check, Practice, Tests): it mounts at its values, no tween;
 *   - inside ProtractorTool (the iPad tool), with handles drawn there.
 * Colors (decision 12A, Mr. Lee did not answer the mockup): the start ray black,
 * the turning ray and its wedge violet (tone c), right-angle marks violet; Unit 4
 * parts blue / orange, the whole violet. Protractor numbers blue (inside, 0 on
 * the right) and orange (outside, 0 on the left), decision 6A; `one` draws a
 * one-color protractor (one Watch step).
 * Reduced motion: no tween, no pops.
 */

export interface NRay {
  /** Tween key (default: its index). */
  id?: string;
  dir: number;
  len?: number;
  tone?: Tone;
  dash?: boolean;
  label?: string;
  /** A big dot on the tip (a ray the student turns). */
  dot?: boolean;
  /** Fade it (a ghost: where the hand started). */
  faint?: boolean;
}

export interface NWedge {
  id?: string;
  from: number;
  sweep: number;
  tone?: Tone;
  r?: number;
  label?: string;
  /** A right-angle mark instead of an arc (sweep 90). */
  square?: boolean;
  /** Shade the wedge (default true). */
  fill?: boolean;
  dash?: boolean;
  /** A violet outline ring (help after a miss). */
  ring?: boolean;
  /** Where the label sits (a direction; default: the middle of the arc). Round 2, C2-15: off a ray. */
  labelDir?: number;
  /** Round 3, C3-02 / C3-05: pop in after this many ms (count wedges one by one in a Watch / Show me). */
  delay?: number;
}

/** Highlight the numbers of one scale, counting up from its 0 (pops one by one). */
export interface NCount {
  scale: Scale;
  /** Count the tens up to this number (10, 20, …). */
  tens: number;
  /** Then count on by ones to this number. */
  ones?: number;
}

export interface NProt {
  /** The straight edge's right end (where the blue 0 is), degrees counter-clockwise. */
  rot: number;
  /** Offset of the center mark from the vertex (it slides on). */
  dx?: number;
  dy?: number;
  /** One color (a real protractor is usually one color). */
  one?: boolean;
  /** Ring this scale's 0. */
  zero?: Scale | null;
  count?: NCount | null;
  /** Ring the number where this ray direction crosses this scale. */
  read?: { scale: Scale; dir: number } | null;
  /** Ring the other scale's number there (the wrong-scale trap). */
  other?: { scale: Scale; dir: number } | null;
  /** Lettered dots just outside the curved edge, at protractor places 0-180. */
  marks?: { local: number; label: string; ring?: boolean }[];
  /** Ring the center mark (help: "put the center on the vertex"). */
  ringCenter?: boolean;
  faint?: boolean;
}

export interface AngleNodeProps {
  w: number;
  h: number;
  /** The vertex. */
  cx: number;
  cy: number;
  /** Protractor / clock / circle radius. */
  R?: number;
  rays?: NRay[];
  wedges?: NWedge[];
  prot?: NProt | null;
  /** A clock dial (12, 3, 6, 9) of radius R around the vertex. */
  clock?: boolean;
  /** A dashed circle of this radius with quarter-turn ticks. */
  circle?: number;
  /** 360 tiny ticks on that circle (one per degree). */
  tiny?: boolean;
  /** Where the circle's quarter ticks start (the base ray; default 0). */
  circleAt?: number;
  /** A right-angle checker card laid on the vertex along this direction. */
  checker?: number | null;
  /** Faint grid lines. */
  grid?: boolean;
  /** Free text labels (x, y in stage units). */
  notes?: { x: number; y: number; text: string; tone?: Tone; size?: number }[];
  /** A violet ring around the vertex dot. */
  ringVertex?: boolean;
  label?: string;
  /** Shrink to the column (a still picture); a Watch piece keeps its stage size. */
  fluid?: boolean;
  /** No tween (the iPad tool follows the finger). */
  instant?: boolean;
  /**
   * Draw the stage this many times bigger on screen (the viewBox is unchanged, so every line and
   * number grows together). Round 1, C1-05: protractor pictures the student reads or places are
   * drawn about 600 px wide (1° ≈ 4 px at 820 wide); Watch steps stay small (zoom < 1).
   */
  zoom?: number;
}

const TWEEN_MS = 800;
const easeIO = (k: number) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);

/** Tween a map of number lists from the last values to the new ones (keys new this frame jump). */
function useTweenMap(target: Record<string, number[]>, instant = false): Record<string, number[]> {
  const sig = instant ? "" : JSON.stringify(target);
  const [cur, setCur] = useState(target);
  const curRef = useRef(target);
  useEffect(() => {
    if (!sig) return;
    const to = JSON.parse(sig) as Record<string, number[]>;
    const from = curRef.current;
    if (reducedMotion()) {
      curRef.current = to;
      setCur(to);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / TWEEN_MS);
      const e = easeIO(k);
      const next: Record<string, number[]> = {};
      for (const key of Object.keys(to)) {
        const a = from[key];
        const b = to[key];
        next[key] = a && a.length === b.length ? b.map((v, i) => a[i] + (v - a[i]) * e) : b;
      }
      curRef.current = next;
      setCur(next);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sig]);
  return instant ? target : cur;
}

const RING = { stroke: palette.c, strokeWidth: 2.5, fill: "none" } as const;

/** One ray with an arrowhead (and a big dot to turn it by, when `dot`). */
export function Ray({ dir, len, tone, dash, label, dot, faint }: { dir: number; len: number; tone: Tone; dash?: boolean; label?: string; dot?: boolean; faint?: boolean }) {
  const tip = dirPoint(dir, len);
  const color = toneColor(tone);
  const a1 = dirPoint(dir + 150, 10);
  const a2 = dirPoint(dir - 150, 10);
  const lab = dirPoint(dir, len + 16);
  return (
    <g opacity={faint ? 0.35 : 1}>
      <line x1={0} y1={0} x2={tip.x} y2={tip.y} style={{ stroke: color }} strokeWidth={3.2} strokeLinecap="round" strokeDasharray={dash ? "7 6" : undefined} />
      <path d={`M ${tip.x} ${tip.y} l ${a1.x} ${a1.y} M ${tip.x} ${tip.y} l ${a2.x} ${a2.y}`} style={{ stroke: color }} strokeWidth={3.2} strokeLinecap="round" fill="none" />
      {dot && <circle cx={dirPoint(dir, len - 14).x} cy={dirPoint(dir, len - 14).y} r={11} style={{ fill: color }} opacity={0.4} />}
      {label && (
        <text x={lab.x} y={lab.y + 5} textAnchor="middle" fontSize={14} fontWeight={800} style={{ fill: color }}>
          {label}
        </text>
      )}
    </g>
  );
}

/** A protractor drawn flat (rot 0) at the origin; the caller turns and moves it. */
export function ProtractorBody({ R, one, zero, count, read, other, marks, ringCenter, rotNow, faint }: NProt & { R: number; rotNow: number }) {
  const inner = one ? palette.ink : palette.a;
  const outer = one ? palette.ink : palette.b;
  const lab = (L: number, rr: number) => dirPoint(L, rr);
  // Labels stay upright to the reader when the protractor is turned (counter-turn each number).
  const up = (x: number, y: number) => `rotate(${rotNow} ${x} ${y})`;
  const numPos = (scale: Scale, L: number) => lab(L, scale === "outer" ? R - 21 : R - 38);
  const localOf = (scale: Scale, v: number) => (scale === "inner" ? v : 180 - v);
  const counted: { L: number; v: number; i: number; ones?: boolean }[] = [];
  if (count) {
    for (let v = 10, i = 0; v <= count.tens; v += 10, i++) counted.push({ L: localOf(count.scale, v), v, i });
    if (count.ones !== undefined) for (let v = count.tens + 1, i = counted.length; v <= count.ones; v++, i++) counted.push({ L: localOf(count.scale, v), v, i, ones: true });
  }
  const ringNum = (scale: Scale, dirLocal: number, key: string, tone: "c" | "bad") => {
    const p = numPos(scale, dirLocal);
    return <circle key={key} cx={p.x} cy={p.y} r={10.5} style={{ stroke: tone === "c" ? palette.c : palette.bad }} strokeWidth={2.5} fill="none" />;
  };
  return (
    <g opacity={faint ? 0.45 : 1}>
      <path d={`${arcPath(0, 180, R)} Z`} style={{ fill: palette.aSoft, stroke: palette.muted }} fillOpacity={0.5} strokeWidth={1.5} />
      {Array.from({ length: 181 }, (_, L) => {
        const len = L % 10 === 0 ? 13 : L % 5 === 0 ? 8 : 4.5;
        const p0 = dirPoint(L, R);
        const p1 = dirPoint(L, R - len);
        return <line key={`t${L}`} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} style={{ stroke: palette.muted }} strokeWidth={L % 10 === 0 ? 1.3 : 0.7} />;
      })}
      {counted.map((c) => {
        const p = c.ones ? dirPoint(c.L, R - 6) : numPos(count!.scale, c.L);
        return (
          <circle
            key={`c${count!.scale}${c.v}`}
            className="ap-pop"
            style={{ animationDelay: `${c.i * 420}ms`, fill: palette.c }}
            cx={p.x}
            cy={p.y}
            r={c.ones ? 3.2 : 10}
            opacity={c.ones ? 0.9 : 0.25}
          />
        );
      })}
      {Array.from({ length: 19 }, (_, i) => {
        const L = i * 10;
        const { inner: vi, outer: vo } = protractorReading(0, L);
        const po = numPos("outer", L);
        const pi = numPos("inner", L);
        return (
          <g key={`l${L}`}>
            <text x={po.x} y={po.y + 3.4} transform={up(po.x, po.y)} textAnchor="middle" fontSize={9.8} letterSpacing={-0.3} fontWeight={700} style={{ fill: outer }}>
              {vo}
            </text>
            <text x={pi.x} y={pi.y + 3.3} transform={up(pi.x, pi.y)} textAnchor="middle" fontSize={9.3} letterSpacing={-0.3} fontWeight={700} style={{ fill: inner }}>
              {vi}
            </text>
          </g>
        );
      })}
      {count?.ones !== undefined && (() => {
        const p = dirPoint(localOf(count.scale, count.ones), R + 12);
        return (
          <text className="ap-pop" style={{ animationDelay: `${(counted.length - 1) * 420}ms`, fill: palette.c }} x={p.x} y={p.y + 4} transform={up(p.x, p.y)} textAnchor="middle" fontSize={13} fontWeight={800}>
            {count.ones}
          </text>
        );
      })()}
      {zero && ringNum(zero, zero === "inner" ? 0 : 180, "z", "c")}
      {read && ringNum(read.scale, read.dir, "r", "c")}
      {other && ringNum(other.scale, other.dir, "o", "bad")}
      {(marks ?? []).map((m) => {
        const p = dirPoint(m.local, R + 7);
        const t = dirPoint(m.local, R + 20);
        return (
          <g key={`m${m.label}`}>
            <circle cx={p.x} cy={p.y} r={4.5} style={{ fill: palette.c }} />
            {m.ring && <circle cx={t.x} cy={t.y} r={10} {...RING} />}
            <text x={t.x} y={t.y + 5} transform={up(t.x, t.y)} textAnchor="middle" fontSize={14} fontWeight={800} style={{ fill: palette.c }}>
              {m.label}
            </text>
          </g>
        );
      })}
      {/* the center mark: a short line up from the middle of the straight edge */}
      <line x1={0} y1={-12} x2={0} y2={0} style={{ stroke: palette.ink }} strokeWidth={1.6} />
      <circle cx={0} cy={0} r={2.6} style={{ fill: palette.ink }} />
      {ringCenter && <circle cx={0} cy={0} r={13} {...RING} />}
    </g>
  );
}

/** A right-angle checker card (MG7's corner checker look) on the vertex, one edge along `dir`. */
function Checker({ dir }: { dir: number }) {
  const s = 46;
  return (
    <g transform={`rotate(${-dir})`}>
      <rect x={0} y={-s} width={s} height={s} rx={3} style={{ fill: palette.cSoft, stroke: palette.c }} strokeWidth={2} strokeDasharray="5 3" opacity={0.85} />
      <path d={`M 12 0 L 12 -12 L 0 -12`} fill="none" style={{ stroke: palette.c }} strokeWidth={2.2} />
    </g>
  );
}

export function AngleNode(props: AngleNodeProps) {
  const { w, h, cx, cy, R = 120, rays = [], wedges = [], prot = null, clock, circle, tiny, circleAt = 0, checker = null, grid, notes = [], ringVertex, label = "An angle", fluid, instant, zoom = 1 } = props;
  const target: Record<string, number[]> = {};
  rays.forEach((r, i) => (target[`r:${r.id ?? i}`] = [r.dir, r.len ?? R + 22]));
  wedges.forEach((wd, i) => (target[`w:${wd.id ?? i}`] = [wd.from, wd.sweep]));
  if (prot) target.p = [prot.rot, prot.dx ?? 0, prot.dy ?? 0];
  if (checker !== null) target.k = [checker];
  const cur = useTweenMap(target, instant);
  const val = (key: string) => cur[key] ?? target[key];

  return (
    <svg
      width={fluid ? "100%" : w * zoom}
      height={fluid ? undefined : h * zoom}
      viewBox={`0 0 ${w} ${h}`}
      style={{ display: "block", overflow: "visible", fontFamily: diagramFont, ...(fluid ? { maxWidth: w * zoom, height: "auto" } : {}) }}
      role="img"
      aria-label={label}
    >
      {grid && (
        <g style={{ stroke: palette.grid }} strokeWidth={1}>
          {Array.from({ length: Math.ceil(w / 20) + 1 }, (_, i) => (
            <line key={`gx${i}`} x1={(cx % 20) + i * 20} y1={0} x2={(cx % 20) + i * 20} y2={h} />
          ))}
          {Array.from({ length: Math.ceil(h / 20) + 1 }, (_, i) => (
            <line key={`gy${i}`} x1={0} y1={(cy % 20) + i * 20} x2={w} y2={(cy % 20) + i * 20} />
          ))}
        </g>
      )}
      <g transform={`translate(${cx} ${cy})`}>
        {clock && (
          <g>
            <circle cx={0} cy={0} r={R} style={{ fill: palette.paper, stroke: palette.ink }} strokeWidth={3} />
            {Array.from({ length: 12 }, (_, k) => {
              const p0 = dirPoint(90 - k * 30, R - 3);
              const p1 = dirPoint(90 - k * 30, R - (k % 3 === 0 ? 13 : 8));
              return <line key={k} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} style={{ stroke: palette.ink }} strokeWidth={k % 3 === 0 ? 2.5 : 1.4} />;
            })}
            {[12, 3, 6, 9].map((n, k) => {
              const p = dirPoint(90 - k * 90, R - 25);
              return (
                <text key={n} x={p.x} y={p.y + 7} textAnchor="middle" fontSize={20} fontWeight={800} style={{ fill: palette.ink }}>
                  {n}
                </text>
              );
            })}
          </g>
        )}
        {circle !== undefined && (
          <g>
            <circle cx={0} cy={0} r={circle} fill="none" style={{ stroke: palette.muted }} strokeWidth={1.5} strokeDasharray="4 4" />
            {tiny &&
              Array.from({ length: 360 }, (_, d) => {
                const p0 = dirPoint(d, circle - 4);
                const p1 = dirPoint(d, circle + 4);
                return <line key={d} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} style={{ stroke: palette.muted }} strokeWidth={0.5} />;
              })}
            {[0, 90, 180, 270].map((q) => circleAt + q).map((d) => {
              const p0 = dirPoint(d, circle - 7);
              const p1 = dirPoint(d, circle + 7);
              return <line key={d} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} style={{ stroke: palette.ink }} strokeWidth={2} />;
            })}
          </g>
        )}
        {wedges.map((wd, i) => {
          const [from, sweep] = val(`w:${wd.id ?? i}`);
          const color = toneColor(wd.tone ?? "c");
          const r = wd.r ?? 34;
          if (wd.square) {
            const s = 15;
            const p1 = dirPoint(from, s);
            const p3 = dirPoint(from + 90, s);
            const p2 = { x: p1.x + p3.x, y: p1.y + p3.y };
            const mid = dirPoint(from + 45, s * 1.41 + 15);
            return (
              <g key={`w${wd.id ?? i}`}>
                <path d={`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y}`} fill="none" style={{ stroke: color }} strokeWidth={2.8} />
                {wd.ring && <circle cx={p2.x / 2} cy={p2.y / 2} r={20} {...RING} />}
                {wd.label && (
                  <text x={mid.x} y={mid.y + 5} textAnchor="middle" fontSize={15} fontWeight={800} style={{ fill: color }}>
                    {wd.label}
                  </text>
                )}
              </g>
            );
          }
          if (sweep < 0.2) return null;
          const mid = dirPoint(wd.labelDir ?? from + sweep / 2, r + 17);
          return (
            <g key={`w${wd.id ?? i}`} className={wd.delay !== undefined ? "ap-pop" : undefined} style={wd.delay !== undefined ? { animationDelay: `${wd.delay}ms` } : undefined}>
              {wd.fill !== false && <path d={arcPath(from, sweep, r, true)} style={{ fill: color }} opacity={0.2} />}
              <path d={arcPath(from, sweep, r)} fill="none" style={{ stroke: color }} strokeWidth={2.8} strokeDasharray={wd.dash ? "5 4" : undefined} />
              {wd.ring && <path d={arcPath(from, sweep, r + 6)} {...RING} strokeWidth={5} opacity={0.6} />}
              {wd.label && (
                <text x={mid.x} y={mid.y + 5} textAnchor="middle" fontSize={15} fontWeight={800} style={{ fill: color }}>
                  {wd.label}
                </text>
              )}
            </g>
          );
        })}
        {checker !== null && <Checker dir={val("k")[0]} />}
        {prot && (() => {
          const [rot, dx, dy] = val("p");
          return (
            <g transform={`translate(${dx} ${dy}) rotate(${-rot})`}>
              <ProtractorBody {...prot} R={R} rotNow={rot} />
            </g>
          );
        })()}
        {rays.map((r, i) => {
          const [dir, len] = val(`r:${r.id ?? i}`);
          return <Ray key={`r${r.id ?? i}`} dir={dir} len={len} tone={r.tone ?? "ink"} dash={r.dash} label={r.label} dot={r.dot} faint={r.faint} />;
        })}
        <circle cx={0} cy={0} r={4.6} style={{ fill: palette.ink }} />
        {ringVertex && <circle cx={0} cy={0} r={13} {...RING} />}
      </g>
      {notes.map((n, i) => (
        <text key={`n${i}`} x={n.x} y={n.y} textAnchor="middle" fontSize={n.size ?? 15} fontWeight={800} style={{ fill: toneColor(n.tone ?? "ink") }}>
          {n.text}
        </text>
      ))}
    </svg>
  );
}

/** A still angle picture that shrinks to its column (Check, Practice, Tests). */
export const AnglePic = (props: AngleNodeProps) => <AngleNode {...props} fluid />;
