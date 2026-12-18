import { useState } from "react";
import type { CustomStep } from "../../../shared/engine/types";

/*
 * A typed letter (round 3, C3-06, lead call 2026-12-17): "Which point is the
 * vertex? Type its letter." The student types one letter on the iPad keyboard
 * and taps Check. Upper or lower case both count. A wrong letter gets its own
 * reason line (`why`); the engine counts the try, as for a typed number.
 */

function LetterType({ answer, why, onDone, onWrong, onEdit }: { answer: string; why: (x: string) => string | null; onDone: (inputs?: string[]) => void; onWrong: (reason?: string) => void; onEdit: () => void }) {
  const [v, setV] = useState("");
  const [blank, setBlank] = useState(false);
  const check = () => {
    const x = v.trim().toUpperCase();
    if (!x) {
      setBlank(true);
      return;
    }
    if (x === answer) onDone([x]);
    else onWrong(why(x) ?? "Type a letter you see on the figure.");
  };
  return (
    <div className="answer-row lasc-letter-row">
      <input
        className="answer lasc-letter"
        type="text"
        maxLength={2}
        autoComplete="off"
        autoCapitalize="characters"
        autoCorrect="off"
        spellCheck={false}
        aria-label="letter"
        value={v}
        onChange={(e) => {
          setV(e.target.value.replace(/[^A-Za-z]/g, "").slice(0, 2));
          setBlank(false);
          onEdit();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") check();
        }}
      />
      <button type="button" className="btn primary" onClick={check}>
        Check
      </button>
      {blank && <span className="lasc-letter-blank">Type a letter first.</span>}
    </div>
  );
}

/** A Practice step answered by typing one letter (a point name). */
export function letterStep(base: Omit<CustomStep, "kind" | "render" | "resultText">, answer: string, why: (x: string) => string | null): CustomStep {
  return {
    ...base,
    kind: "custom",
    resultText: answer,
    render: (onDone, onWrong, onEdit) => <LetterType answer={answer} why={why} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
  };
}
