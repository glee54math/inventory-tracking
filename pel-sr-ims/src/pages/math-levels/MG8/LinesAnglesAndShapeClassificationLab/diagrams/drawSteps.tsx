import { useRef, useState, type ReactNode } from "react";
import { QuestionHead, card } from "../../../shared/components/KCheck";
import { StuckBox, useCfuPointers, type ExploreTarget } from "../../../shared/components/CfuPointers";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { GeoPlay } from "../../../shared/anim/GeoCheck";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import type { CustomStep } from "../../../shared/engine/types";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { TwoDotDraw, drawnText, parseDrawn, type DotGrid2, type Drawn2 } from "./draw";

/*
 * The drawing step in each place it is asked (decision 4A):
 *   - DrawCheck: a Check question (Check my drawing; 1st miss: the reason;
 *     2nd: Look here; 3rd: the Watch step plays here), then an optional typed
 *     follow-up about the student's own drawing.
 *   - drawPractice: a Practice custom step (a miss gives its reason and opens
 *     the usual help; changing the drawing clears it).
 *   - drawTest: a Test custom step (no feedback; graded on Done).
 * `judge` decides: right, or the reason it is not (said to the student).
 */

export type Judge = (d: Drawn2) => string | null;

export interface DrawSpec {
  grid: DotGrid2;
  mode: "line" | "figure";
  given?: (at: (i: number) => Pt) => ReactNode;
  names?: Record<number, string>;
  color?: string;
  dash?: boolean;
  label: string;
  /** null = right; otherwise the reason. */
  judge: Judge;
  /** Help drawn over a wrong drawing (e.g. the folded half, red). */
  overlay?: (d: Drawn2, at: (i: number) => Pt) => ReactNode;
}

export function DrawCheck({
  n,
  prompt,
  spec,
  look,
  show,
  showText,
  after,
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  spec: DrawSpec;
  look?: ExploreTarget;
  /** The worked picture after the 3rd miss. */
  show: { frames: Frame[]; from: number; to: number };
  showText: ReactNode;
  /** The follow-up about the student's own drawing (a TypeCheck), once it is right. */
  after?: (d: Drawn2, done: () => void) => ReactNode;
  onComplete?: () => void;
}) {
  const [d, setD] = useState<Drawn2>({ ids: [], arrows: [false, false] });
  const [msg, setMsg] = useState<ReactNode>(null);
  const [misses, setMisses] = useState(0);
  const [right, setRight] = useState<Drawn2 | null>(null);
  const ptr = useCfuPointers(look ? [{ key: "draw", to: look }] : [], { done: !!right, early: true });
  const lastKey = useRef("");
  if (right && after) return <>{after(right, () => onComplete?.())}</>;
  const check = () => {
    const why = spec.judge(d);
    const key = drawnText(d);
    if (key !== lastKey.current) {
      lastKey.current = key;
      ptr.record(() => !why, key);
    }
    if (!why) {
      setMsg(null);
      setRight(d);
      if (!after) onComplete?.();
      return;
    }
    setMsg(why);
    setMisses((m) => m + 1);
  };
  return (
    <div className="align-stack-wrap" style={card}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      <TwoDotDraw
        grid={spec.grid}
        mode={spec.mode}
        given={spec.given}
        names={spec.names}
        color={spec.color}
        dash={spec.dash}
        label={spec.label}
        locked={!!right}
        overlay={msg ? spec.overlay : undefined}
        onChange={(x) => {
          setD(x);
          setMsg(null);
        }}
      />
      {!right && (
        <div className="control-row">
          <button type="button" className="btn primary" disabled={d.ids.length < 2} onClick={check}>
            Check my drawing
          </button>
        </div>
      )}
      {msg && (
        <ReadAloud as="p" className="feedback bad" role="alert" style={{ margin: 0 }}>
          {msg}
        </ReadAloud>
      )}
      {right && (
        <ReadAloud as="p" className="feedback good" role="alert" style={{ margin: 0 }}>
          Yes! Your drawing works.
        </ReadAloud>
      )}
      {misses >= 3 && !right && (
        <div style={{ maxWidth: 360 }}>
          <ReadAloud as="p" style={{ margin: "4px 0", fontWeight: 700 }} autoPlayKey={`show-${misses}`}>
            {showText}
          </ReadAloud>
          <GeoPlay key={misses} frames={show.frames} from={show.from} to={show.to} />
        </div>
      )}
      <StuckBox pointers={ptr.pointers} goThere={ptr.goThere} early />
    </div>
  );
}

/** A Practice drawing step's widget: draw, then "Check my drawing". */
function DrawPractice({ spec, onDone, onWrong, onEdit, keep }: { spec: DrawSpec; onDone: (inputs?: string[]) => void; onWrong: (reason?: string) => void; onEdit: () => void; keep: (d: Drawn2) => void }) {
  const [d, setD] = useState<Drawn2>({ ids: [], arrows: [false, false] });
  const [wrong, setWrong] = useState(false);
  const [ok, setOk] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <TwoDotDraw
        grid={spec.grid}
        mode={spec.mode}
        given={spec.given}
        names={spec.names}
        color={spec.color}
        dash={spec.dash}
        label={spec.label}
        locked={ok}
        overlay={wrong ? spec.overlay : undefined}
        onChange={(x) => {
          setD(x);
          if (wrong) {
            setWrong(false);
            onEdit();
          }
        }}
      />
      {!ok && (
        <div className="control-row">
          <button
            type="button"
            className="btn primary"
            disabled={d.ids.length < 2}
            onClick={() => {
              const why = spec.judge(d);
              if (why) {
                setWrong(true);
                onWrong(why);
              } else {
                setOk(true);
                keep(d);
                onDone([drawnText(d)]);
              }
            }}
          >
            Check my drawing
          </button>
        </div>
      )}
    </div>
  );
}

export function drawPractice(base: Omit<CustomStep, "kind" | "render" | "resultText">, spec: DrawSpec, resultText: string, keep: (d: Drawn2) => void = () => {}): CustomStep {
  return {
    ...base,
    kind: "custom",
    resultText,
    render: (onDone, onWrong, onEdit) => <DrawPractice spec={spec} onDone={onDone} onWrong={onWrong} onEdit={onEdit} keep={keep} />,
  };
}

/** The quiet grid with a Done button (a Test gives no feedback). */
function DrawDone({ spec, onDone, prev }: { spec: DrawSpec; onDone: (inputs?: string[]) => void; prev?: string[] }) {
  const r = useRef<Drawn2>(parseDrawn(prev?.[0]));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <TwoDotDraw
        grid={spec.grid}
        mode={spec.mode}
        given={spec.given}
        names={spec.names}
        color={spec.color}
        dash={spec.dash}
        label={spec.label}
        quiet
        start={prev?.[0] ? r.current : undefined}
        onChange={(x) => {
          r.current = x;
        }}
      />
      <div className="control-row">
        <button type="button" className="btn primary" onClick={() => onDone([drawnText(r.current)])}>
          Done
        </button>
      </div>
    </div>
  );
}

export function drawTest(prompt: ReactNode, spec: DrawSpec, resultText: string, explain: string): CustomStep {
  return {
    kind: "custom",
    prompt,
    hint: "",
    explain,
    resultText,
    grade: (inputs) => {
      const d = parseDrawn(inputs[0]);
      return d.ids.length === 2 && spec.judge(d) === null;
    },
    inputText: (inputs) => {
      const d = parseDrawn(inputs[0]);
      if (d.ids.length < 2) return "not drawn";
      return spec.judge(d) === null ? resultText : "a different drawing";
    },
    render: (onDone, _w, _e, prev) => <DrawDone spec={spec} onDone={onDone} prev={prev} />,
  };
}
