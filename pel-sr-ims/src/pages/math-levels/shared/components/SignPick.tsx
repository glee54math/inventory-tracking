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
  says,
  clearable,
  "aria-label": ariaLabel,
}: {
  choices: string[];
  value: string;
  onChange: (v: string) => void;
  style?: CSSProperties;
  locked?: boolean;
  /**
   * Optional (MG8 Factors, Multiples & Patterns, 2026-12-13; additive): the spoken words for each
   * choice (["yes, a factor", "no, not a factor"] for ✓ / ✗), and says[choices.length] for the empty
   * picker (default "sign,"). Pickers without it read as before.
   */
  says?: string[];
  /**
   * Optional (MG8 Factors round 2, C2-01; additive): a picked sign can be taken back. Tapping the
   * picked sign clears it (the empty picker comes back), for a box that may stay empty (a Test line
   * past the stop). Pickers without it reopen the choices on a tap, as before.
   */
  clearable?: boolean;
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
        aria-label={`${ariaLabel ?? "Sign"}: ${says?.[Number(value)] ?? choices[Number(value)]}${locked ? "" : clearable ? ". Tap to clear." : ". Tap to change."}`}
        data-tts-say={says?.[Number(value)]}
        disabled={locked}
        onClick={() => (clearable ? onChange("") : setOpen(true))}
      >
        <MathText>{choices[Number(value)]}</MathText>
      </button>
    );
  }
  // Round 4 (E4-51, MG7 Division): an empty picker is read as one short word, so the row reads
  // "blank, sign, blank, sign, blank equals n", not every sign's name. The buttons show the choices.
  return (
    <span className="sign-pick" role="radiogroup" aria-label={ariaLabel} data-tts-say={says?.[choices.length] ? `${says[choices.length]},` : "sign,"}>
      {choices.map((c, k) => (
        <span
          key={k}
          role="radio"
          tabIndex={0}
          aria-checked={String(k) === value}
          aria-label={says?.[k]}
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
