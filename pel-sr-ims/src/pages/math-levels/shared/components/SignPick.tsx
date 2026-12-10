import { useState, type CSSProperties } from "react";
import { MathText } from "./MathText";

/**
 * One sign blank of a one-line equation (SentenceStep layout "equation"; MG7
 * Division Unit 5, Mr. Lee 2026-12-09). Empty: a small 2 × 2 of sign buttons,
 * so the line stays one equation wide. Picked: folds to the sign alone, the
 * size of a written sign; tap it to choose again. `value` is the picked
 * choice's index, as a string ("" = none). `locked`: given by the hint.
 */
export function SignPick({
  choices,
  value,
  onChange,
  style,
  locked,
  "aria-label": ariaLabel,
}: {
  choices: string[];
  value: string;
  onChange: (v: string) => void;
  style?: CSSProperties;
  locked?: boolean;
  "aria-label"?: string;
}) {
  const [open, setOpen] = useState(false);
  const picked = value !== "" && choices[Number(value)] !== undefined;
  if (picked && (!open || locked)) {
    return (
      <button
        type="button"
        className={`sign-pick-done${locked ? " given" : ""}`}
        style={style}
        aria-label={`${ariaLabel ?? "Sign"}: ${choices[Number(value)]}${locked ? "" : ". Tap to change."}`}
        disabled={locked}
        onClick={() => setOpen(true)}
      >
        <MathText>{choices[Number(value)]}</MathText>
      </button>
    );
  }
  // Round 4 (E4-51, MG7 Division): an empty picker is read as one short word, so the row reads
  // "blank, sign, blank, sign, blank equals n", not every sign's name. The buttons show the choices.
  return (
    <span className="sign-pick" role="radiogroup" aria-label={ariaLabel} data-tts-say="sign,">
      {choices.map((c, k) => (
        <span
          key={k}
          role="radio"
          tabIndex={0}
          aria-checked={String(k) === value}
          className={`sign-pick-option${String(k) === value ? " on" : ""}`}
          onClick={() => {
            onChange(String(k));
            setOpen(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onChange(String(k));
              setOpen(false);
            }
          }}
        >
          <MathText>{c}</MathText>
        </span>
      ))}
    </span>
  );
}
