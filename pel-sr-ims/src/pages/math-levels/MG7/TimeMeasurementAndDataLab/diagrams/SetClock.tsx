import { useState, type ReactNode } from "react";
import { ClockNode } from "../../../shared/anim/ClockNode";
import { card, QuestionHead, PictureBox } from "../../../shared/components/KCheck";
import { StuckBox, useCfuPointers, type ExploreTarget } from "../../../shared/components/CfuPointers";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { Show } from "../../../shared/anim/StepCheck";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { hr12, timeText } from "./kit";

/*
 * Set the hands (Unit 1, 3.MD.1 "tell and write time"): the student turns the
 * clock with buttons. The minute buttons move both hands, as a real clock
 * does, so the hour hand ends a little past the hour. No digital readout (the
 * student reads the clock they made). Big buttons for an iPad.
 *
 *   - SetClock: the clock and its buttons, with a Check (Practice) or Done
 *     (Test) button.
 *   - SetClockCheck: a Check question (Look here after the 2nd miss, the
 *     show-it after the 3rd, as TypeCheck does).
 */

/** Minutes since 12:00 → [hour 1–12, minute 0–59]. */
export const readT = (t: number): [number, number] => {
  const x = ((t % 720) + 720) % 720;
  return [hr12(Math.floor(x / 60)), x % 60];
};

/** Why a set clock is wrong (null when right). */
export function setWhy(h: number, m: number, t: number): string | null {
  const [hh, mm] = readT(t);
  if (hh === h && mm === m) return null;
  if (mm === m) return `The minutes are right. Now tap + 1 hour or − 1 hour to get to ${h}.`;
  if (mm === h && hh === m) return "The long hand shows the minutes. The short hand shows the hour.";
  // Past the time: say which way to go (round 3, C3-45 + E3-45). Within an hour
  // of the time, compare the whole time (10:02 is past 9:11); else the minutes.
  const d = ((((t - ((h % 12) * 60 + m)) % 720) + 720 + 360) % 720) - 360;
  const near = Math.abs(d) < 60;
  const past = near ? d > 0 : mm > m;
  const close = near ? Math.abs(d) < 5 : Math.floor(mm / 5) === Math.floor(m / 5);
  // A whole number of 5s away: the 5s alone get there, so no "then tap 1". Past it, every move
  // goes back: − 5 while still past by 5 or more, then − 1 (a brute check of every clock).
  const fivesOnly = (mm - m) % 5 === 0;
  if (past) return close ? "Too far. Tap − 1 to go back." : fivesOnly ? "Too far. Tap − 5 to go back by 5s." : "Too far. Tap − 5 to go back by 5s. Then tap − 1.";
  if (close) return "Close! Count on by 1s on the small marks.";
  return fivesOnly ? "Tap + 5 to count by 5s." : "Tap + 5 to count by 5s. Then tap + 1.";
}

const btn: React.CSSProperties = { minWidth: 64, minHeight: 48, fontSize: 18, fontWeight: 800 };

export function SetClock({ start = 0, done, label, onCheck }: { start?: number; done?: boolean; label: string; onCheck: (t: number) => void }) {
  const [t, setT] = useState(start);
  const move = (d: number) => setT((x) => x + d);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
      <ClockNode R={96} t={t} dur={250} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontWeight: 800, color: "var(--qb)" }}>Minute hand</div>
        <div className="control-row" style={{ gap: 6 }}>
          <button type="button" className="btn ghost" style={btn} disabled={done} onClick={() => move(-5)} aria-label="Minute hand back 5">
            −5
          </button>
          <button type="button" className="btn ghost" style={btn} disabled={done} onClick={() => move(-1)} aria-label="Minute hand back 1">
            −1
          </button>
          <button type="button" className="btn ghost" style={btn} disabled={done} onClick={() => move(1)} aria-label="Minute hand forward 1">
            +1
          </button>
          <button type="button" className="btn ghost" style={btn} disabled={done} onClick={() => move(5)} aria-label="Minute hand forward 5">
            +5
          </button>
        </div>
        <div style={{ fontWeight: 800, color: "var(--qa)" }}>Hour hand</div>
        <div className="control-row" style={{ gap: 6 }}>
          <button type="button" className="btn ghost" style={btn} disabled={done} onClick={() => move(-60)} aria-label="Hour hand back 1 hour">
            − 1 hour
          </button>
          <button type="button" className="btn ghost" style={btn} disabled={done} onClick={() => move(60)} aria-label="Hour hand forward 1 hour">
            + 1 hour
          </button>
        </div>
        {!done && (
          <div className="control-row">
            <button type="button" className="btn primary" onClick={() => onCheck(t)}>
              {label}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** A Check question: set the hands to h:m. */
export function SetClockCheck({
  n,
  h,
  m,
  frames,
  from,
  to,
  look,
  praise,
  showText,
  onComplete,
}: {
  n: number;
  h: number;
  m: number;
  frames: Frame[];
  from: number;
  to: number;
  look: ExploreTarget;
  praise: ReactNode;
  showText: ReactNode;
  onComplete?: () => void;
}) {
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);
  const [why, setWhyText] = useState<string | null>(null);
  const ptr = useCfuPointers([{ key: "q", to: look }], { done, early: true });
  const showing = !done && wrong >= 3;
  const check = (t: number) => {
    const w = setWhy(h, m, t);
    ptr.record(() => !w, String(t));
    if (!w) {
      setDone(true);
      setWhyText(null);
      onComplete?.();
      return;
    }
    setWrong((k) => k + 1);
    setWhyText(w);
  };
  return (
    <div className="align-stack-wrap" style={card}>
      <QuestionHead n={n}>
        Show <b>{timeText(h, m)}</b> on the clock. Tap the buttons to move the hands. Then tap Check.
      </QuestionHead>
      {showing && (
        <PictureBox ring={false} ringKey={wrong}>
          <Show frames={frames} from={from} to={to} />
        </PictureBox>
      )}
      <SetClock start={0} done={done} label="Check" onCheck={check} />
      {(done || why) && (
        <ReadAloud as="p" className={`feedback ${done ? "good" : showing ? "" : "bad"}`} role="alert" autoPlayKey={`set|${done}|${wrong}`}>
          {done ? praise : showing ? <>{why} {showText}</> : why}
        </ReadAloud>
      )}
      <StuckBox {...ptr} early />
    </div>
  );
}

/** Practice / Test: the set-the-hands step as a custom step's widget (`prev`: the clock last handed in). */
export function SetClockInput({ h, m, test, prev, onDone, onWrong }: { h: number; m: number; test?: boolean; prev?: string; onDone: (inputs?: string[]) => void; onWrong?: (r?: string) => void }) {
  const start = prev && /^-?\d+$/.test(prev) ? Number(prev) : 0;
  return (
    <SetClock
      start={start}
      label={test ? "Done" : "Check"}
      onCheck={(t) => {
        if (test) return onDone([String(t)]);
        const w = setWhy(h, m, t);
        if (w) onWrong?.(w);
        else onDone([String(t)]);
      }}
    />
  );
}

/** CustomStep.grade for a set clock. */
export const setGrade = (h: number, m: number) => (inputs: string[]) => setWhy(h, m, Number(inputs[0] ?? 0)) === null && inputs[0] !== undefined;
/** The set clock as text, for the Test review. */
export const setText = (inputs: string[]) => {
  const [hh, mm] = readT(Number(inputs[0] ?? 0));
  return `a clock set to ${timeText(hh, mm)}`;
};
