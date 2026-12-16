import React, { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ReadAloud } from "../tts/ReadAloud";
import { MathText, spokenFraction, useStackedFractions } from "../components/MathText";

/**
 * Quantity words, colored to match the diagrams. `color` overrides the default
 * qa/qb/qc-text color — use it when a scene's own wording names a real color
 * (e.g. "red apples") so the text and the diagram agree instead of the text
 * defaulting to whichever of qa/qb/qc happens to be assigned to that quantity.
 * The qa/qb/qc-text class still supplies font-weight; the inline style only
 * overrides color, since inline style wins over a class for the same property.
 */
export const QA = ({ children, color }: { children: React.ReactNode; color?: string }) => (
  <span className="qa-text" style={color ? { color } : undefined}><MathText>{children}</MathText></span>
);
export const QB = ({ children, color }: { children: React.ReactNode; color?: string }) => (
  <span className="qb-text" style={color ? { color } : undefined}><MathText>{children}</MathText></span>
);
export const QC = ({ children, color }: { children: React.ReactNode; color?: string }) => (
  <span className="qc-text" style={color ? { color } : undefined}><MathText>{children}</MathText></span>
);

/**
 * A fraction typeset the "regular" way — numerator stacked over denominator
 * with a dividing line — instead of as a slash string like "2/3". Inherits
 * color/weight from an ancestor like QA/QB, since it sets neither itself.
 */
export const Frac = ({ n, d }: { n: React.ReactNode; d: React.ReactNode }) => {
  const plain = typeof n !== "object" && typeof d !== "object";
  // Labs with <StackedFractions> (MG10): screen readers say "3 over 4", and a
  // fraction with a typed box inside keeps the box reachable (no label over it).
  const stacked = useStackedFractions();
  const label = stacked ? (plain ? spokenFraction(String(n), String(d)) : undefined) : `${n}/${d}`;
  return (
    // data-tts-say: read-aloud says "3 fourths" instead of "34".
    <span className="frac" role={stacked && !plain ? undefined : "math"} aria-label={label} data-tts-say={plain ? `${n}/${d}` : undefined}>
      <span className="frac-n">{n}</span>
      <span className="frac-d">{d}</span>
    </span>
  );
};

/**
 * Renders a quotient as a plain whole number when it reduces to one, instead
 * of a stacked fraction with denominator 1 (which would read oddly, e.g.
 * "6 over 1"). Promoted here after this exact function showed up verbatim a
 * third time (FractionDivision.tsx and FractionDivisionTest.tsx both had
 * their own copy) — every caller now imports this instead of redeclaring it.
 */
export const Quotient = ({ n, d }: { n: number; d: number }) => (d === 1 ? <>{n}</> : <Frac n={n} d={d} />);

export interface StepperProps {
  label: React.ReactNode;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  tone?: "a" | "b" | "c";
}

/** − value + control. */
export function Stepper({ label, value, min, max, step = 1, onChange, tone }: StepperProps) {
  const clamp = (v: number) => Math.min(max, Math.max(min, Math.round(v * 1000) / 1000));
  return (
    <div className={`stepper ${tone ? "tone-" + tone : ""}`} data-readaloud-part>
      <span className="stepper-label">{label}</span>
      <div className="stepper-ctl">
        <button aria-label="decrease" data-tts-skip disabled={value <= min} onClick={() => onChange(clamp(value - step))}>
          −
        </button>
        <output>{value}</output>
        <button aria-label="increase" data-tts-skip disabled={value >= max} onClick={() => onChange(clamp(value + step))}>
          +
        </button>
      </div>
    </div>
  );
}

export interface SliderProps {
  label: React.ReactNode;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  display?: string;
}

export function Slider({ label, value, min, max, step = 1, onChange, display }: SliderProps) {
  return (
    <label className="slider" data-readaloud-part>
      <span className="stepper-label">
        <MathText>{label}</MathText> <b>{display !== undefined ? <MathText>{display}</MathText> : value}</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

/**
 * A picker for small sets of options (presets, contexts). The highlighted
 * background is one element that slides between buttons on selection, rather
 * than each button drawing its own "on" background — options are rarely the
 * same width (e.g. "Add" vs "Multiply"), so the indicator's position/width
 * are measured off the actual selected button's DOM rect rather than assumed
 * from a fraction of the container (which only works for equal-width items).
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  disabled,
}: {
  /** `after`: shown after the name (the Practice tab stars). `ariaLabel` replaces the spoken name. */
  options: { id: T; label: string; after?: ReactNode; ariaLabel?: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  /** Gray out every option except the selected one. */
  disabled?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  // Measure top/height too: a long tab bar wraps onto 2+ rows, and an
  // indicator pinned to the track's full height turned into a tall oval
  // behind the selected tab (Mr. Lee 2026-12-16, MG7 Patterns).
  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const active = track?.querySelector<HTMLButtonElement>('button[aria-checked="true"]');
      if (track && active) setIndicator({ left: active.offsetLeft, top: active.offsetTop, width: active.offsetWidth, height: active.offsetHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    const ro = typeof ResizeObserver !== "undefined" && trackRef.current ? new ResizeObserver(measure) : null;
    if (ro && trackRef.current) ro.observe(trackRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, [value, options]);

  return (
    <div className="segmented" role="radiogroup" aria-label={label} ref={trackRef} data-readaloud-part>
      {indicator && <span className="segmented-indicator" style={{ transform: `translate(${indicator.left}px, ${indicator.top}px)`, width: indicator.width, height: indicator.height }} aria-hidden="true" />}
      {options.map((o) => (
        <button key={o.id} role="radio" aria-checked={o.id === value} className={o.id === value ? "on" : ""} disabled={disabled && o.id !== value} onClick={() => onChange(o.id)} aria-label={o.ariaLabel}>
          <MathText>{o.label}</MathText>
          {o.after}
        </button>
      ))}
    </div>
  );
}

/** A sentence card that states a relationship in words. */
export function Says({ children }: { children: React.ReactNode }) {
  return (
    <ReadAloud as="p" className="says">
      <MathText>{children}</MathText>
    </ReadAloud>
  );
}

/** Picks a "nice" tick step so an axis has about `target` ticks. */
export const niceStep = (max: number, target = 8): number => {
  const raw = max / target;
  const pow = Math.pow(10, Math.floor(Math.log10(raw || 1)));
  for (const m of [1, 2, 5, 10]) if (raw <= m * pow) return m * pow;
  return 10 * pow;
};

/** Rounds an axis maximum up to a whole number of ticks. */
export const niceMax = (max: number, step: number): number => Math.ceil((max * 1.08) / step) * step;
