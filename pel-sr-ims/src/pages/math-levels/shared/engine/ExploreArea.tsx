import { useRef, type ReactNode } from "react";
import { useTryMeButtons } from "./tryMe";

/**
 * Wrap every lab's Explore in this (Mr. Lee 2026-11-30, all lab-base labs).
 * It turns on the shared "try me" Explore buttons (shared/engine/tryMe.ts;
 * look in shared/styles/lab-base.css): raised buttons that press down, a ✓ on
 * tried outline buttons, and a soft glow on the next untried one.
 * `glow`: true for K–5 (MK1–MK4, MG1–MG10), false for grades 6+ (MG11, MM1),
 * which get the raised look only. `resetKey` starts the "tried" list over.
 */
export function ExploreArea({ resetKey, glow = true, children }: { resetKey: unknown; glow?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useTryMeButtons(ref, resetKey, glow);
  return <div ref={ref}>{children}</div>;
}
