// LockedLabDialog.tsx
// Tapping a locked lab on the lab map: "Finish A, B first." and a Teacher button.
// After Mr. Lee's PIN (TEACHER_PIN, the same client-side check as before), it offers:
//   - "Open this lab only": stays open for this student until he takes it back
//     (setTeacherOpened; take it back in TeacherLabPanel).
//   - "Mark [need] finished": one button per unmet need (setTeacherFinished).

import { useState } from "react";
import { TEACHER_PIN, setTeacherFinished, setTeacherOpened, type LabInfo } from "../../utils/labOrder";
import { needName } from "./labMapData";
import "./LabMap.css";

export default function LockedLabDialog({
  lab,
  unmet,
  location,
  studentId,
  studentName,
  startAtPin = false,
  onChanged,
  onClose,
}: {
  lab: LabInfo;
  unmet: LabInfo[];
  location?: string | null;
  studentId?: string | null;
  /** Shown in Mr. Lee's choices, e.g. "Open … for Ava?" */
  studentName?: string;
  /** Mr. Lee's own page: go straight to the PIN. */
  startAtPin?: boolean;
  /** After a change is saved (reload the statuses). */
  onChanged: () => void | Promise<void>;
  onClose: () => void;
}) {
  const [step, setStep] = useState<"why" | "pin" | "choose">(startAtPin ? "pin" : "why");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const canSave = !!location && !!studentId;

  const submitPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === TEACHER_PIN) {
      setStep("choose");
      setError("");
    } else {
      setError("Incorrect PIN.");
      setPin("");
    }
  };

  const run = async (save: () => Promise<void>) => {
    if (!canSave) return;
    setBusy(true);
    setError("");
    try {
      await save();
      await onChanged();
      onClose();
    } catch {
      setError("Couldn't save. Check the connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="lmap-dlg-back" role="dialog" aria-modal="true" aria-label={`${lab.label} is locked`} onClick={onClose}>
      <div className="lmap-dlg" onClick={(e) => e.stopPropagation()}>
        {step === "why" && (
          <>
            <div className="lmap-dlg-lock" aria-hidden="true">
              🔒
            </div>
            <h3>{lab.label}</h3>
            <p>Finish these labs first:</p>
            <div className="lmap-dlg-needs">
              {unmet.map((n) => (
                <span key={n.id}>{needName(n, lab)}</span>
              ))}
            </div>
            <div className="lmap-dlg-row">
              <button type="button" className="lmap-btn link" onClick={() => setStep("pin")}>
                Teacher
              </button>
              <button type="button" className="lmap-btn primary" onClick={onClose}>
                OK
              </button>
            </div>
          </>
        )}

        {step === "pin" && (
          <form onSubmit={submitPin}>
            <h3>Teacher</h3>
            <p>Enter your PIN to open {lab.label}.</p>
            <input
              className="lmap-pin"
              type="password"
              inputMode="numeric"
              autoFocus
              value={pin}
              onChange={(e) => {
                setPin(e.target.value.replace(/\D/g, "").slice(0, 4));
                setError("");
              }}
              maxLength={4}
              placeholder="••••"
              aria-label="PIN"
            />
            {error && <p className="lmap-err">{error}</p>}
            <div className="lmap-dlg-row">
              <button type="button" className="lmap-btn" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="lmap-btn primary" disabled={pin.length !== 4}>
                Unlock
              </button>
            </div>
          </form>
        )}

        {step === "choose" && (
          <>
            <h3>
              Open {lab.label}
              {studentName ? ` for ${studentName}` : ""}?
            </h3>
            <p>
              Not finished yet:{" "}
              {unmet.map((n, k) => (
                <span key={n.id}>
                  {k > 0 && ", "}
                  <b>{needName(n)}</b>
                </span>
              ))}
              .
            </p>
            {!canSave && <p className="lmap-err">No student is picked, so nothing can be saved.</p>}
            <button
              type="button"
              className="lmap-choice"
              disabled={busy || !canSave}
              onClick={() => run(() => setTeacherOpened(location!, studentId!, lab.id, true))}
            >
              <b>Open this lab only</b>
              <span>It stays open until you take it back. The earlier labs stay not finished.</span>
            </button>
            {unmet.map((n) => (
              <button
                key={n.id}
                type="button"
                className="lmap-choice"
                disabled={busy || !canSave}
                onClick={() => run(() => setTeacherFinished(location!, studentId!, n.id, true))}
              >
                <b>Mark {needName(n)} finished</b>
                <span>Labs that only needed it open too.</span>
              </button>
            ))}
            {error && <p className="lmap-err">{error}</p>}
            <div className="lmap-dlg-row">
              <span />
              <button type="button" className="lmap-btn" onClick={onClose} disabled={busy}>
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
