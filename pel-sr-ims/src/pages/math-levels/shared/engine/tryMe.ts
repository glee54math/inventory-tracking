import { useEffect, type RefObject } from "react";

/**
 * "Try me" Explore buttons (user request 2026-11-28, option B; MG2 first;
 * moved to shared for every lab 2026-11-30). Turned on by wrapping Explore in
 * <ExploreArea> (shared/engine/ExploreArea.tsx); the look is in lab-base.css.
 * Every Explore action button gets the raised "try-btn" look; ONE button at a
 * time — the first visible, enabled one the student hasn't tapped yet — gets a
 * soft glow ("try-next"). Tapping it moves the glow on; once all are tried,
 * nothing glows. Tried ones get "try-done" (a small ✓ on outline buttons).
 *
 * Works on the DOM inside `root`, so no unit file changes are needed. Skipped:
 * the CFU card (`.align-stack-wrap`, `.align-drill`, `.intro-gate`), anything
 * marked `data-no-tryme`, the panel footer, and the "Check for Understanding"
 * toggle. `glow` false (grades 6+, Mr. Lee 2026-11-30): raised look only. No glow while a picture plays (a "⏹️ Stop"
 * button is showing) or with prefers-reduced-motion.
 * Section switches (round 3 C3-09, from MG2 Unit 5; any lab): a `Segmented`
 * inside an element marked `data-try-sections` joins the list. Its sections
 * get only the glow (no raised look, no ✓), and the open section counts as
 * tried, so the next section not opened yet glows, one glow at a time.
 * A button is "tried" by node (so ▶️ Play → ⏹️ Stop stays tried) or by its text
 * (so a re-mounted button with the same label stays tried). `resetKey` starts
 * the list over (a new unit).
 */
export function useTryMeButtons(root: RefObject<HTMLElement | null>, resetKey: unknown, glow = true) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const triedNodes = new WeakSet<Element>();
    const triedText = new Set<string>();
    const label = (b: Element) => (b.textContent ?? "").replace(/\s+/g, " ").trim();
    const SECTION = "[data-try-sections] .segmented button";
    const isSection = (b: Element) => b.matches(SECTION);
    const candidates = () =>
      [...el.querySelectorAll<HTMLButtonElement>(`button.btn, ${SECTION}`)].filter(
        (b) => !b.closest(".align-stack-wrap, .align-drill, .intro-gate, .panel-foot, [data-no-tryme]") && !/Check for Understanding/i.test(label(b)),
      );
    const triedSections = new Set<string>();
    const isTried = (b: Element) => (isSection(b) ? triedSections.has(label(b)) : triedNodes.has(b) || triedText.has(label(b)));

    let frame = 0;
    const update = () => {
      frame = 0;
      let next: HTMLButtonElement | null = null;
      for (const b of candidates()) {
        // The open section counts as tried (also when a "Look here" opened it).
        if (isSection(b) && b.getAttribute("aria-checked") === "true") triedSections.add(label(b));
        const done = isTried(b);
        if (!isSection(b)) {
          b.classList.add("try-btn");
          b.classList.toggle("try-done", done);
        }
        if (!done && !next && !b.disabled && b.offsetParent !== null) next = b;
      }
      // A picture is playing (its button reads "⏸️ Pause", or "⏹️ Stop" before 2026-12-04): no glow,
      // so it doesn't compete with the picture (MG2 Unit 7 step round 2, M7C2-02: Pause glowed).
      const playing = candidates().some((b) => b.offsetParent !== null && /⏹|⏸|\bStop\b|\bPause\b/.test(label(b)));
      for (const b of candidates()) b.classList.toggle("try-next", glow && !reduce && !playing && b === next);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const onClick = (e: Event) => {
      const b = (e.target as Element | null)?.closest?.(`button.try-btn, ${SECTION}`);
      if (!b || !el.contains(b)) return;
      if (isSection(b)) triedSections.add(label(b));
      else {
        triedNodes.add(b);
        triedText.add(label(b));
      }
      schedule();
    };
    el.addEventListener("click", onClick, true);
    // Only structure/text changes (not class changes), so toggling our classes can't loop.
    const mo = new MutationObserver(schedule);
    mo.observe(el, { childList: true, subtree: true, characterData: true, attributeFilter: ["disabled", "aria-checked"] });
    update();
    return () => {
      el.removeEventListener("click", onClick, true);
      mo.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      for (const b of el.querySelectorAll(".try-btn")) b.classList.remove("try-btn", "try-next", "try-done");
    };
  }, [root, resetKey, glow]);
}
