import { useState } from "react";

/**
 * Should the "Try practice problems" button glow and buzz? (Mr. Lee 2026-12-07, all labs.)
 * Yes once the Check for Understanding is passed (`passed`), until the student
 * opens Practice (by that button or the Practice tab) during this visit to the
 * unit. A later visit to a unit whose Check is already passed glows again until
 * Practice is opened: the nudge is about moving on, and a returning student
 * may need it too. The shell's UnitView is keyed by unit, so the "opened" mark
 * starts over when the student comes back to the unit.
 */
export function usePracticeNudge(tab: string, passed: boolean): boolean {
  const [opened, setOpened] = useState(false);
  if (tab === "practice" && !opened) setOpened(true);
  return passed && !opened;
}
