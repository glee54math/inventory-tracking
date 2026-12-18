import { useRef, useState, type ReactNode } from "react";
import { AngleNode, type NRay, type NWedge } from "./AngleNode";
import { angleBetween, norm360, pointerDir } from "./angleGeometry";
import { ReadAloud } from "../../../shared/tts/ReadAloud";

/*
 * The protractor on the iPad (decision 4A, Mr. Lee did not answer the mockup; lead call
 * 2026-12-17): drag the protractor's body to move it (it snaps onto the vertex when its
 * center mark is close), turn it by the round handle (it snaps onto a ray within 4°),
 * turn the violet ray by its big dot, and ±1° buttons for the ray. Only the handles take
 * the finger (`touch-action: none` on them alone), so the page still scrolls anywhere
 * else on the picture (the old lab blocked scrolling over the whole drawing).
 */

export interface ToolState {
  rot: number;
  dx: number;
  dy: number;
  /** The violet ray the student turns (draw tasks). */
  dir: number;
}

export interface ToolProps {
  w?: number;
  h?: number;
  cx?: number;
  cy?: number;
  R?: number;
  /** The angle's fixed rays. */
  rays: NRay[];
  wedges?: NWedge[];
  /** Where the protractor starts; null = no protractor (draw by eye). */
  start?: { rot: number; dx: number; dy: number } | null;
  /** Can the student move and turn the protractor? */
  movable?: boolean;
  /** A violet ray to turn (draw tasks): where it starts. */
  draw?: { start: number; snap?: number } | null;
  grid?: boolean;
  /** A dashed turn circle of this radius (Unit 1). */
  circle?: number;
  disabled?: boolean;
  onChange?: (s: ToolState) => void;
  /**
   * A drag ended (finger up) or a ±1° button was tapped. Clear old feedback here, not in
   * onChange: a line vanishing mid-drag can scroll the page under the finger.
   */
  onEnd?: () => void;
  /** Under the picture (the Check button). */
  children?: ReactNode;
  label?: string;
  /** Drawn this many times bigger on screen (AngleNode `zoom`; round 1, C1-05). */
  zoom?: number;
  /**
   * Round 1, C1-14: keeps the tool where the student left it (a Test question's own box, made
   * once per question): "Previous question" and back shows the protractor where it was.
   */
  memo?: { st?: ToolState };
}

const SNAP_CENTER = 18;
const SNAP_TURN = 4;
/** −180 < d ≤ 180. */
const wrap = (d: number) => {
  const r = norm360(d);
  return r > 180 ? r - 360 : r;
};

/** Is the protractor's center on the vertex and its straight edge on one of these rays? */
export const isPlaced = (s: { rot: number; dx: number; dy: number }, rayDirs: number[]) =>
  Math.abs(s.dx) < 0.5 && Math.abs(s.dy) < 0.5 && rayDirs.some((d) => Math.abs(wrap(s.rot - d)) < 0.5 || Math.abs(wrap(s.rot - d + 180)) < 0.5);

export function ProtractorTool({ w = 320, h = 200, cx = 160, cy = 170, R = 120, rays, wedges = [], start = null, movable = true, draw = null, grid, circle, disabled, onChange, onEnd, children, label = "An angle and a protractor", zoom = 1, memo }: ToolProps) {
  const [st, setSt] = useState<ToolState>(() => memo?.st ?? { rot: start?.rot ?? 0, dx: start?.dx ?? 0, dy: start?.dy ?? 0, dir: draw?.start ?? 90 });
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ kind: "body" | "turn" | "ray"; ox: number; oy: number } | null>(null);
  const snapDirs = [...rays.map((r) => r.dir)];

  const set = (next: ToolState) => {
    setSt(next);
    if (memo) memo.st = next;
    onChange?.(next);
  };
  const toLocal = (e: React.PointerEvent) => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x - cx, y: p.y - cy };
  };
  const down = (kind: "body" | "turn" | "ray") => (e: React.PointerEvent) => {
    if (disabled) return;
    const p = toLocal(e);
    if (!p) return;
    e.preventDefault();
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    drag.current = { kind, ox: p.x - st.dx, oy: p.y - st.dy };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const p = toLocal(e);
    if (!p) return;
    if (d.kind === "body") {
      let dx = Math.max(-cx + 10, Math.min(w - cx - 10, p.x - d.ox));
      let dy = Math.max(-cy + 10, Math.min(h - cy + 30, p.y - d.oy));
      if (Math.hypot(dx, dy) < SNAP_CENTER) {
        dx = 0;
        dy = 0;
      }
      set({ ...st, dx, dy });
    } else if (d.kind === "turn") {
      let rot = Math.round(pointerDir(p.x - st.dx, p.y - st.dy) - 90);
      for (const r of snapDirs) {
        if (Math.abs(wrap(rot - r)) <= SNAP_TURN) rot = r;
        else if (Math.abs(wrap(rot - r + 180)) <= SNAP_TURN) rot = r - 180;
      }
      set({ ...st, rot: wrap(rot) });
    } else {
      const snap = draw?.snap ?? 1;
      const dir = norm360(Math.round(pointerDir(p.x, p.y) / snap) * snap);
      set({ ...st, dir });
    }
  };
  const up = () => {
    if (drag.current) onEnd?.();
    drag.current = null;
  };

  const shown: NRay[] = [...rays, ...(draw ? [{ id: "draw", dir: st.dir, tone: "c" as const, dot: !disabled }] : [])];
  // The turn handle: a round knob just past the top of the curved edge.
  const knob = { x: st.dx + (R + 16) * Math.cos(((st.rot + 90) * Math.PI) / 180), y: st.dy - (R + 16) * Math.sin(((st.rot + 90) * Math.PI) / 180) };
  const rayDot = { x: (R + 8) * Math.cos((st.dir * Math.PI) / 180), y: -(R + 8) * Math.sin((st.dir * Math.PI) / 180) };
  const hit = { touchAction: "none" as const, pointerEvents: "auto" as const, cursor: disabled ? "default" : "grab" };
  const turnRay = (d: number) => {
    set({ ...st, dir: norm360(st.dir + d) });
    onEnd?.();
  };

  return (
    <div className="ap-tool" data-no-tryme>
      <div style={{ position: "relative", width: "100%", maxWidth: w * zoom }}>
        <AngleNode w={w} h={h} cx={cx} cy={cy} R={R} rays={shown} wedges={wedges} prot={start ? { rot: st.rot, dx: st.dx, dy: st.dy } : null} grid={grid} circle={circle} fluid instant label={label} zoom={zoom} />
        <svg
          ref={svgRef}
          viewBox={`0 0 ${w} ${h}`}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" }}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          aria-hidden
        >
          <g transform={`translate(${cx} ${cy})`}>
            {start && movable && (
              <>
                <path
                  d={`M ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0 Z`}
                  transform={`translate(${st.dx} ${st.dy}) rotate(${-st.rot})`}
                  fill="transparent"
                  style={hit}
                  onPointerDown={down("body")}
                  onPointerMove={move}
                  onPointerUp={up}
                />
                <circle cx={knob.x} cy={knob.y} r={15} style={{ ...hit, fill: "var(--qc-soft, #eadffa)", stroke: "var(--qc, #8a4fd8)" }} strokeWidth={2.5} onPointerDown={down("turn")} onPointerMove={move} onPointerUp={up} />
                <text x={knob.x} y={knob.y + 5} textAnchor="middle" fontSize={15} fontWeight={800} style={{ fill: "var(--qc, #8a4fd8)", pointerEvents: "none" }}>
                  ⟲
                </text>
              </>
            )}
            {draw && !disabled && <circle cx={rayDot.x} cy={rayDot.y} r={20} fill="transparent" style={hit} onPointerDown={down("ray")} onPointerMove={move} onPointerUp={up} />}
          </g>
        </svg>
      </div>
      {draw && !disabled && (
        <div className="control-row" style={{ gap: 6, marginTop: 6 }}>
          <span style={{ fontWeight: 700, color: "var(--qc-text, #6a35b0)" }}>Violet ray:</span>
          <button type="button" className="btn ghost" aria-label="Turn the violet ray back 1 degree" onClick={() => turnRay(-1)}>
            −1°
          </button>
          <button type="button" className="btn ghost" aria-label="Turn the violet ray on 1 degree" onClick={() => turnRay(1)}>
            +1°
          </button>
        </div>
      )}
      {start && movable && !disabled && (
        <ReadAloud as="p" className="muted small" style={{ margin: "4px 0 0" }}>
          Drag the protractor to move it. Turn it with the round ⟲ handle.
        </ReadAloud>
      )}
      {children}
    </div>
  );
}

/** The angle a drawn ray makes with the base ray, in whole degrees (0-180). */
export const drawnMeasure = (base: number, dir: number) => Math.round(angleBetween(base, dir));

/**
 * What went wrong with a drawing (null = right). Round 1: by eye says which way to turn (C1-15);
 * a straight angle is "one straight line", never "line it up with the black ray" (that is 0°, E1-22);
 * off by exactly 10 is a tens slip (C1-21).
 */
export function drawWhy(base: number, dir: number, want: number, byEye = false): string | null {
  const m = drawnMeasure(base, dir);
  if (m === want) return null;
  if (byEye)
    return want === 180
      ? "Your angle is not a straight line yet. Turn the violet ray until the two rays make one straight line."
      : `That is not a square corner yet. ${m < 90 ? (90 - m > 20 ? "Turn the violet ray more." : "Turn the violet ray a little more.") : m - 90 > 20 ? "Turn the violet ray back." : "Turn the violet ray back a little."} Use the grid lines.`;
  if (m === 180 - want) return `Your angle is ${m}°. You counted from the 0 on the other side. Find the 0 on the black ray and count up from it.`;
  if (Math.abs(m - want) === 10) return `Your angle is ${m}°. Count the tens again.`;
  if (Math.abs(m - want) < 10) return `Your angle is ${m}°. Count the small marks again. Each small mark is 1°.`;
  return `Your angle is ${m}°. Find the 0 on the black ray. Count up by tens, then the small marks to ${want}.`;
}
