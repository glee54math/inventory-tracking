/**
 * The Explore panel's "Try practice problems" button (every lab shell).
 * `nudge` (from usePracticeNudge): a soft glow plus a short buzz every few
 * seconds, so a student who passed the Check knows to move on (Mr. Lee
 * 2026-12-07). The look is in shared/styles/lab-base.css (`.practice-nudge`);
 * with prefers-reduced-motion it is a still glow, no buzz.
 */
export function TryPracticeButton({ onClick, nudge }: { onClick: () => void; nudge: boolean }) {
  return (
    <button className={`btn primary try-practice${nudge ? " practice-nudge" : ""}`} onClick={onClick}>
      Try practice problems
    </button>
  );
}
