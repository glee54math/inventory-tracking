import { useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ReadAloud } from "../tts/ReadAloud";
import { BLUE, DENOMS, INK, ORANGE, PART, PAPER, VIOLET, Fr, many, one, nParts } from "./FractionKit";

/*
 * Moved to shared 2026-12-06 (MG7 shared pieces, MG7_COORDINATION.md) from
 * MG6 Fractions Foundations' diagrams/tools.tsx, unchanged; MG6 imports it
 * from here. CSS names (`ff-tool-slot`) are kept.
 *
 * Hands-on tools for "Now you try" and the Practice steps that make the
 * student do the thing (curriculum fix: Unit 1 "shade" really shades, Unit 2
 * "partition" really makes the marks; built 2026-12-05).
 *   - Shade: pick how many equal parts, then tap parts to shade them.
 *   - MakeMarks: cut the space from 0 to 1 in half or in 3, again and again.
 *   - CutAgain: cut each part of a fraction again, then type the new top number.
 *   - TapMark: tap the mark where a fraction goes on a line already cut
 *     (round 1 fix C1-03: 3.NF.2 "place", 2026-12-05).
 */

const box = { display: "flex", flexDirection: "column" as const, gap: 10, alignItems: "flex-start" as const };

/** Why a shaded bar is not n / d yet (null when it is). */
export function shadeWhy(n: number, d: number, gotD: number, gotN: number): string | null {
  if (gotD !== d) return `Make ${d} equal parts. The bottom number is ${d}.`;
  if (gotN !== n) return gotN < n ? `Shade ${nParts(n)}. You have ${gotN}. The top number is ${n}.` : `Shade only ${nParts(n)}. You have ${gotN}. The top number is ${n}.`;
  return null;
}

/**
 * One bar (or `bars` bars) to shade. `ds`: the equal-part numbers to pick
 * from (a stepper); one number: fixed. `onCheck(d, shaded)`.
 */
export function Shade({ ds, bars = 1, onCheck, plain, label = "Check" }: { ds: number[]; bars?: number; onCheck: (d: number, shaded: number, on: boolean[]) => void; plain?: boolean; label?: string }) {
  const [di, setDi] = useState(0);
  const d = ds[di];
  const [on, setOn] = useState<boolean[]>(() => Array(bars * d).fill(false));
  const setD = (k: number) => {
    setDi(k);
    setOn(Array(bars * ds[k]).fill(false));
  };
  const count = on.filter(Boolean).length;
  return (
    <div style={box}>
      {ds.length > 1 && (
        <div className="control-row" style={{ alignItems: "center", gap: 10 }} data-readaloud-part>
          <span style={{ fontWeight: 800, color: plain ? INK : ORANGE }}>Equal parts:</span>
          <button type="button" className="btn ghost" aria-label="Fewer parts" disabled={di === 0} onClick={() => setD(di - 1)}>
            −
          </button>
          <span style={{ fontWeight: 800, fontSize: 24, minWidth: 28, textAlign: "center", color: plain ? INK : ORANGE }} aria-live="polite">
            {d}
          </span>
          <button type="button" className="btn ghost" aria-label="More parts" disabled={di === ds.length - 1} onClick={() => setD(di + 1)}>
            +
          </button>
        </div>
      )}
      {Array.from({ length: bars }, (_, bi) => (
        <div key={`${bi}-${d}`} role="group" aria-label={`Bar ${bi + 1} in ${d} parts`} style={{ display: "flex", width: "min(320px, 80vw)", height: 56, border: `3px solid ${INK}`, borderRadius: 4, overflow: "hidden" }}>
          {Array.from({ length: d }, (_, i) => {
            const k = bi * d + i;
            return (
              <button
                key={i}
                type="button"
                aria-pressed={on[k]}
                aria-label={`Part ${i + 1}`}
                onClick={() => setOn((o) => o.map((v, j) => (j === k ? !v : v)))}
                style={{ flex: 1, border: "none", borderLeft: i ? `3px solid ${plain ? INK : ORANGE}` : "none", background: on[k] ? PART : PAPER, cursor: "pointer", padding: 0, minWidth: 0 }}
              />
            );
          })}
        </div>
      ))}
      <button type="button" className="btn" onClick={() => onCheck(d, count, on)}>
        {label}
      </button>
    </div>
  );
}

/** How to cut 0 to 1 into d equal spaces. */
const HOW: Record<number, string> = {
  2: "Cut it in half.",
  3: "Cut it into 3.",
  4: "Cut it in half. Then cut each space in half.",
  6: "Cut it in half. Then cut each space into 3.",
  8: "Cut it in half. Then cut each space in half, 2 more times.",
};

/** Why a line is not cut into d spaces yet (round 1 C1-18: a cut that can't reach d says Start over and how). */
export function marksWhy(d: number, got: number): string | null {
  if (got === d) return null;
  if (got < d && d % got === 0) return `Cut more. You need ${d} equal spaces. You have ${got}.`;
  if (got < d) return `You have ${got} spaces. More cuts will not make ${d}. Tap Start over. ${HOW[d] ?? ""}`.trim();
  return `That is too many spaces. You need ${d}. Tap Start over.`;
}

/** A line from 0 to 1 to cut into equal spaces (halves and thirds, again and again). */
export function MakeMarks({ onCheck, plain, label = "Check" }: { onCheck: (spaces: number) => void; plain?: boolean; label?: string }) {
  const [s, setS] = useState(1);
  const x0 = 24;
  const x1 = 296;
  const y = 40;
  return (
    <div style={box}>
      <svg width={320} height={78} viewBox="0 0 320 78" role="img" aria-label={`A line from 0 to 1 in ${s} equal ${s === 1 ? "space" : "spaces"}`} style={{ maxWidth: "100%" }}>
        <line x1={x0 - 10} y1={y} x2={x1 + 10} y2={y} stroke={INK} strokeWidth={3} />
        {Array.from({ length: s + 1 }, (_, k) => {
          const x = x0 + ((x1 - x0) * k) / s;
          const end = k === 0 || k === s;
          return <line key={`${s}-${k}`} x1={x} y1={y - (end ? 14 : 10)} x2={x} y2={y + (end ? 14 : 10)} stroke={end ? INK : plain ? INK : ORANGE} strokeWidth={end ? 3 : 3.5} />;
        })}
        <text x={x0} y={y + 34} textAnchor="middle" style={{ fontWeight: 800, fontSize: 18, fill: INK }}>
          0
        </text>
        <text x={x1} y={y + 34} textAnchor="middle" style={{ fontWeight: 800, fontSize: 18, fill: INK }}>
          1
        </text>
      </svg>
      <div className="control-row" style={{ gap: 8, flexWrap: "wrap" }}>
        <button type="button" className="btn ghost" disabled={s * 2 > 8} onClick={() => setS(s * 2)}>
          Cut each space in half
        </button>
        <button type="button" className="btn ghost" disabled={s * 3 > 8} onClick={() => setS(s * 3)}>
          Cut each space into 3
        </button>
        <button type="button" className="btn ghost" disabled={s === 1} onClick={() => setS(1)}>
          Start over
        </button>
        <button type="button" className="btn" onClick={() => onCheck(s)}>
          {label}
        </button>
      </div>
    </div>
  );
}

/** "Now you try" (Unit 4): cut each part of n / d again, then type the new top number. */
export function CutAgain({ n, d }: { n: number; d: number }) {
  const [k, setK] = useState(1);
  const [typed, setTyped] = useState("");
  const [fb, setFb] = useState<{ good: boolean; text: ReactNode } | null>(null);
  const parts = d * k;
  const cut = (j: number) => {
    setK(j);
    setTyped("");
    setFb(null);
  };
  const check = () => {
    const v = Number(typed);
    if (v === n * k) setFb({ good: true, text: <>Yes! {n * k} {many(parts)}. Same amount, more parts. They are equivalent.</> });
    else if (v === n) setFb({ good: false, text: <>Count the small blue parts. You cut each blue part {k === 2 ? "in half" : `into ${k}`}.</> });
    else setFb({ good: false, text: <>Count the small blue parts again.</> });
  };
  return (
    <div style={box}>
      <div role="img" aria-label={`A bar in ${parts} equal parts, ${n * k} blue`} style={{ display: "flex", width: "min(320px, 80vw)", height: 56, border: `3px solid ${INK}`, borderRadius: 4, overflow: "hidden" }}>
        {Array.from({ length: parts }, (_, i) => (
          <div key={`${k}-${i}`} style={{ flex: 1, background: i < n * k ? PART : PAPER, borderLeft: i ? `${i % k === 0 ? 4 : 2}px solid ${ORANGE}` : "none" }} />
        ))}
      </div>
      <div className="control-row" style={{ gap: 8, flexWrap: "wrap" }}>
        {/* Round 1 C1-02 / E1-07: a cut that would leave 2, 3, 4, 6, 8 is grayed out (no twelfths or sixteenths). */}
        {[2, 3, 4].map((j) => (
          <button key={j} type="button" className="btn ghost" aria-pressed={k === j} disabled={!(DENOMS as readonly number[]).includes(d * j)} onClick={() => cut(j)}>
            {j === 2 ? "Cut each part in half" : `Cut each part into ${j}`}
          </button>
        ))}
        <button type="button" className="btn ghost" disabled={k === 1} onClick={() => cut(1)}>
          Start over
        </button>
      </div>
      {k > 1 && (
        <div className="control-row" style={{ alignItems: "center", gap: 10 }}>
          <Fr n={n} d={d} />
          <span style={{ fontWeight: 800, fontSize: 22 }}>=</span>
          <span className="frac-entry-stack" style={{ display: "inline-flex", flexDirection: "column", alignItems: "center" }}>
            <input
              className="answer qa"
              inputMode="numeric"
              aria-label="Top number"
              value={typed}
              maxLength={2}
              style={{ width: 56, textAlign: "center" }}
              onChange={(e) => setTyped(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && typed && check()}
            />
            <span style={{ display: "block", width: 56, borderBottom: `3px solid ${INK}`, margin: "3px 0" }} />
            <span style={{ fontWeight: 800, fontSize: 22, color: ORANGE }}>{parts}</span>
          </span>
          <button type="button" className="btn" disabled={!typed} onClick={check}>
            Check
          </button>
        </div>
      )}
      {k === 1 && (
        <ReadAloud as="p" style={{ margin: 0, color: VIOLET, fontWeight: 700 }}>
          Pick a cut. It cuts each {one(d)} again.
        </ReadAloud>
      )}
      {fb && (
        <ReadAloud as="p" className={`feedback ${fb.good ? "good" : "bad"}`} role="alert" style={{ margin: 0 }}>
          {fb.text}
        </ReadAloud>
      )}
    </div>
  );
}

/**
 * A line from 0 to 1, already cut into d equal spaces: tap the mark where a
 * fraction goes, then Check (`label` "Done" in a Test). The tapped mark gets
 * the blue dot. `start`: a mark tapped before (Test "Previous question").
 */
export function TapMark({ d, onCheck, plain, label = "Check", start }: { d: number; onCheck: (k: number) => void; plain?: boolean; label?: string; start?: number }) {
  const [k, setK] = useState<number | null>(start ?? null);
  // Round 3 C3-01: the line runs closer to the edges (was 24 to 296), so the tap zones are wider.
  const x0 = 16;
  const x1 = 304;
  const y = 44;
  const X = (j: number) => x0 + ((x1 - x0) * j) / d;
  const gap = (x1 - x0) / d;
  return (
    <div style={box}>
      {/* Round 2 C2-10: drawn up to 560 px wide (viewBox unchanged), so each eighth's tap zone is about 60 px on an iPad. */}
      <svg viewBox="0 0 320 84" role="group" aria-label={`A line from 0 to 1 in ${d} equal spaces. Tap a mark.`} style={{ width: "min(560px, 92vw)", maxWidth: "100%", height: "auto", touchAction: "manipulation" }}>
        <line x1={x0 - 10} y1={y} x2={x1 + 10} y2={y} stroke={INK} strokeWidth={3} />
        {Array.from({ length: d + 1 }, (_, j) => {
          const end = j === 0 || j === d;
          return <line key={j} x1={X(j)} y1={y - (end ? 14 : 10)} x2={X(j)} y2={y + (end ? 14 : 10)} stroke={end || plain ? INK : ORANGE} strokeWidth={end ? 3 : 3.5} />;
        })}
        {k !== null && <circle cx={X(k)} cy={y} r={9} fill={BLUE} stroke="#fff" strokeWidth={2} />}
        {Array.from({ length: d - 1 }, (_, i) => i + 1).map((j) => (
          <rect
            key={`t${j}`}
            x={X(j) - gap / 2}
            y={y - 30}
            width={gap}
            height={60}
            fill="transparent"
            role="button"
            aria-label={`Mark ${j}`}
            aria-pressed={k === j}
            style={{ cursor: "pointer" }}
            onClick={() => setK(j)}
          />
        ))}
        <text x={x0} y={y + 36} textAnchor="middle" style={{ fontWeight: 800, fontSize: 18, fill: INK }}>
          0
        </text>
        <text x={x1} y={y + 36} textAnchor="middle" style={{ fontWeight: 800, fontSize: 18, fill: INK }}>
          1
        </text>
      </svg>
      <button type="button" className="btn" disabled={k === null} onClick={() => k !== null && onCheck(k)}>
        {label}
      </button>
    </div>
  );
}

/**
 * Round 3 C3-01 / C3-02: a Practice tap tool drawn in the picture box (the wide
 * column), not inside the step card, so its marks stay at least 44 px wide on
 * an iPad held either way. The problem's picture renders `<ToolSlot>` (an empty
 * spot); the step's `render` wraps the tool in `<InSlot>`, which moves it there
 * (a portal), so the engine's onDone / onWrong still work. If the spot is not
 * on screen, the tool stays in the step card.
 */
export interface Slot {
  get: () => HTMLElement | null;
  set: (el: HTMLElement | null) => void;
  subscribe: (f: () => void) => () => void;
}
export function makeSlot(): Slot {
  let el: HTMLElement | null = null;
  const subs = new Set<() => void>();
  return {
    get: () => el,
    set: (n) => {
      if (n === el) return;
      el = n;
      subs.forEach((f) => f());
    },
    subscribe: (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
  };
}
export function ToolSlot({ slot }: { slot: Slot }) {
  return <div ref={slot.set} className="ff-tool-slot" style={{ width: "100%" }} />;
}
export function InSlot({ slot, children }: { slot: Slot; children: ReactNode }) {
  const el = useSyncExternalStore(slot.subscribe, slot.get);
  return el ? createPortal(children, el) : <>{children}</>;
}
