import { useCallback, useEffect, useRef, type ReactNode, type RefObject } from "react";
import { useTryMeButtons } from "./tryMe";
import { WatchFirstProvider } from "../anim/watchFirst";
import { SpeakSteps, useResetSpoken } from "../anim/voice";
import { KEEP_VOICE } from "../anim/player";
import { useLookHereRequest } from "../lib/lookHere";

/**
 * Wrap every lab's Explore in this (Mr. Lee 2026-11-30, all lab-base labs).
 * It turns on the shared "try me" Explore buttons (shared/engine/tryMe.ts;
 * look in shared/styles/lab-base.css): raised buttons that press down, a ✓ on
 * tried outline buttons, and a soft glow on the next untried one.
 * `glow`: true for K–5 (MK1–MK4, MG1–MG10), false for grades 6+ (MG11, MM1),
 * which get the raised look only. `resetKey` starts the "tried" list over.
 *
 * Also (Mr. Lee 2026-12-01):
 *  - Moving pictures that loop on their own here say each step caption once
 *    (shared/anim/voice.tsx; a carousel or Play button turns it on fully).
 *    Only ONE of them talks (round 2, C2-03): at first the top picture; after
 *    a tap, the picture the student is using (the first caption inside the
 *    smallest box around the tap that has one). A tap in the Check, or one
 *    that isn't near any picture, quiets them all. A CFU "Look here" makes
 *    the looked-at picture the one that talks and lets it say its captions
 *    again (C2-04).
 *  - `watchFirst` (K–5, a "lab:student:unit" key): on a unit's first visit
 *    the Check waits until the Explore picture has played once
 *    (shared/anim/watchFirst.tsx). Leave it out for no wait.
 */
export function ExploreArea({ resetKey, glow = true, watchFirst, children }: { resetKey: unknown; glow?: boolean; watchFirst?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useTryMeButtons(ref, resetKey, glow);
  // The box whose first caption may talk: "top" = the whole area (its top picture); null = nobody.
  const owner = useRef<Element | "top" | null>("top");
  useEffect(() => {
    owner.current = "top";
  }, [resetKey]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    // A real tap (`click`), not the start of a scroll (round 3, C3-02); read-aloud controls never move the voice (C3-01).
    const onTap = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || t.closest(KEEP_VOICE)) return;
      if (t.closest("[data-no-anim-voice]")) {
        owner.current = null;
        return;
      }
      for (let n: Element | null = t; n && n !== root; n = n.parentElement) {
        if (n.matches("[data-step-say]") || n.querySelector("[data-step-say]")) {
          owner.current = n;
          return;
        }
      }
      owner.current = null;
    };
    root.addEventListener("click", onTap, true);
    return () => root.removeEventListener("click", onTap, true);
  }, []);

  const isOwner = useCallback((el: Element | null) => {
    const root = ref.current;
    let box = owner.current;
    if (!el || !root || box === null) return false;
    // "top", or a box that was redrawn away: the area's top picture.
    if (box === "top" || !box.isConnected) box = root;
    const first = box.matches("[data-step-say]") ? box : box.querySelector("[data-step-say]");
    return first === el;
  }, []);

  const body = (
    <SpeakSteps on mode="once" resetKey={resetKey} owner={isOwner}>
      <LookHereVoice owner={owner} root={ref} />
      <div ref={ref}>{children}</div>
    </SpeakSteps>
  );
  return watchFirst ? <WatchFirstProvider storageKey={watchFirst}>{body}</WatchFirstProvider> : body;
}

/** A CFU "Look here" makes the looked-at picture the one that talks, and lets it talk again (C2-04). */
function LookHereVoice({ owner, root }: { owner: { current: Element | "top" | null }; root: RefObject<HTMLDivElement | null> }) {
  const reset = useResetSpoken();
  useLookHereRequest((id) => {
    // The spot may render a moment later (the Explore switches mode first).
    window.setTimeout(() => {
      const spot = root.current?.querySelector(`[data-look-here="${id}"]`);
      if (spot) {
        owner.current = spot;
        reset();
      }
    }, 60);
  });
  return null;
}
