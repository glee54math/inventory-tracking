/*
 * The scratch paper itself: tools + drawing canvas. Placement (tab, floating
 * card, bottom sheet) is PictureWithScratch's job; this works in any box with
 * a height.
 *
 * Drawing (iPad Safari + mouse): pointer events with touch-action: none,
 * coalesced events, only the first finger draws (palm rest), a finger is
 * ignored once an Apple Pencil was used, the canvas is scaled by
 * devicePixelRatio, and long-press callouts / text selection are blocked.
 * Strokes are kept in paper px; when the box shrinks so the ink no longer
 * fits, everything is drawn smaller (never cut off), and back to full size
 * when there is room again.
 */
import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import { ERASER_PX, PEN_PX, drawStrokes } from "./scratchInk";
import type { ScratchSession } from "./scratchSession";
import { SCRATCH_COLORS, type ScratchTools } from "./scratchTypes";
import { useToolbarState } from "./useScratchSession";

/** Room kept past the ink when fitting it in a smaller box (paper px). */
const FIT_MARGIN = 6;

function ScratchCanvas({ session, tools }: { session: ScratchSession; tools: ScratchTools }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const toolsRef = useRef(tools);
  toolsRef.current = tools;
  const view = useRef({ dpr: 1, scale: 1, w: 0, h: 0, raf: 0, pointer: null as number | null, rect: null as DOMRect | null, sawPen: false });

  const paint = useCallback(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const v = view.current;
    drawStrokes(ctx, session.visible(), session.live, v.dpr, v.scale);
  }, [session]);

  /** Size the backing store to the box and pick the scale that fits the ink. */
  const fit = useCallback(() => {
    const cv = ref.current;
    if (!cv) return;
    const v = view.current;
    const w = cv.clientWidth;
    const h = cv.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    if (Math.round(w * dpr) !== cv.width || Math.round(h * dpr) !== cv.height) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    v.dpr = dpr;
    v.w = w;
    v.h = h;
    if (v.pointer === null) {
      const ext = session.extent();
      v.scale = Math.min(1, ext.w ? w / (ext.w + FIT_MARGIN) : 1, ext.h ? h / (ext.h + FIT_MARGIN) : 1);
    }
    session.notePaper(w / v.scale, h / v.scale);
    paint();
  }, [session, paint]);

  // Redraw on resize (tab ↔ card ↔ sheet, rotation, the card's corner).
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ro = new ResizeObserver(() => fit());
    ro.observe(cv);
    fit();
    return () => ro.disconnect();
  }, [fit]);

  // Redraw when the strokes change (one frame at most).
  useEffect(() => {
    const v = view.current;
    let visibleBefore = session.visible().length;
    const off = session.subscribe(() => {
      const n = session.visible().length;
      // Clear all / Undo to an empty page: back to full size.
      if (n === 0 && visibleBefore > 0 && v.pointer === null) v.scale = 1;
      visibleBefore = n;
      if (v.raf) return;
      v.raf = requestAnimationFrame(() => {
        v.raf = 0;
        paint();
      });
    });
    return () => {
      off();
      cancelAnimationFrame(v.raf);
      v.raf = 0;
    };
  }, [session, paint]);

  // Pointer input (native listeners: coalesced events, passive: false).
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const v = view.current;
    const at = (e: PointerEvent): [number, number, number] => {
      const r = v.rect ?? cv.getBoundingClientRect();
      const p = e.pointerType === "pen" ? e.pressure || 0.5 : 0.5;
      return [(e.clientX - r.left) / v.scale, (e.clientY - r.top) / v.scale, p];
    };
    const down = (e: PointerEvent) => {
      e.stopPropagation();
      if (e.pointerType === "mouse" && e.button !== 0) return;
      // Palm rest: only the first touch draws; a finger is ignored once a Pencil was used.
      if (v.pointer !== null) return;
      if (e.pointerType === "pen") v.sawPen = true;
      else if (e.pointerType === "touch" && v.sawPen) return;
      e.preventDefault();
      try {
        cv.setPointerCapture(e.pointerId);
      } catch {
        /* already released */
      }
      v.pointer = e.pointerId;
      v.rect = cv.getBoundingClientRect();
      const t = toolsRef.current;
      const erase = t.mode === "eraser";
      session.begin(...at(e), { color: t.color, erase, size: (erase ? ERASER_PX : PEN_PX) / v.scale, input: e.pointerType || "mouse" });
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== v.pointer) return;
      e.preventDefault();
      const list = typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : [];
      session.add((list.length ? list : [e]).map(at));
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== v.pointer) return;
      v.pointer = null;
      v.rect = null;
      session.end();
    };
    const stop = (e: Event) => e.preventDefault();
    // iPad: no magnifier, callout or double-tap zoom on the paper.
    const touch = (e: TouchEvent) => e.cancelable && e.preventDefault();
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    cv.addEventListener("lostpointercapture", up);
    cv.addEventListener("contextmenu", stop);
    cv.addEventListener("touchstart", touch, { passive: false });
    cv.addEventListener("touchmove", touch, { passive: false });
    return () => {
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
      cv.removeEventListener("lostpointercapture", up);
      cv.removeEventListener("contextmenu", stop);
      cv.removeEventListener("touchstart", touch);
      cv.removeEventListener("touchmove", touch);
      // A stroke cut off by a move (tab → card) still counts.
      if (v.pointer !== null) {
        v.pointer = null;
        session.end();
      }
    };
  }, [session]);

  return <canvas ref={ref} className="scr-canvas" aria-label="Scratch paper. Draw here." />;
}

export interface ScratchPadProps {
  session: ScratchSession;
  tools: ScratchTools;
  onTools: (t: ScratchTools) => void;
  className?: string;
  style?: CSSProperties;
}

export function ScratchPad({ session, tools, onTools, className = "", style }: ScratchPadProps) {
  const { canUndo, canClear } = useToolbarState(session);
  const set = (p: Partial<ScratchTools>) => onTools({ ...tools, ...p });
  return (
    <div className={`scr-pad${tools.grid ? " scr-grid" : ""} ${className}`} style={style}>
      <div className="scr-tools" role="toolbar" aria-label="Scratch paper tools" data-tts-skip>
        <button type="button" className={`scr-tool${tools.mode === "pen" ? " on" : ""}`} aria-pressed={tools.mode === "pen"} onClick={() => set({ mode: "pen" })}>
          ✏️ Pen
        </button>
        <button type="button" className={`scr-tool${tools.mode === "eraser" ? " on" : ""}`} aria-pressed={tools.mode === "eraser"} onClick={() => set({ mode: "eraser" })}>
          🧽 Eraser
        </button>
        <span className="scr-swatches">
          {SCRATCH_COLORS.map((c) => (
            <button
              type="button"
              key={c.id}
              className={`scr-swatch${tools.mode === "pen" && tools.color === c.id ? " on" : ""}`}
              style={{ "--scr-ink": c.ink, "--scr-ink-edge": "outline" in c ? c.outline : c.ink } as CSSProperties}
              aria-label={c.label}
              aria-pressed={tools.mode === "pen" && tools.color === c.id}
              title={c.label}
              onClick={() => set({ mode: "pen", color: c.id })}
            />
          ))}
        </span>
        <button type="button" className="scr-tool" disabled={!canUndo} onClick={() => session.undo()}>
          ↶ Undo
        </button>
        <button type="button" className="scr-tool" disabled={!canClear} onClick={() => session.clear()}>
          🗑 Clear all
        </button>
        <button
          type="button"
          className={`scr-tool${tools.grid ? " on" : ""}`}
          aria-pressed={tools.grid}
          onClick={() => {
            session.setGrid(!tools.grid);
            set({ grid: !tools.grid });
          }}
        >
          ▦ Grid
        </button>
      </div>
      <ScratchCanvas session={session} tools={tools} />
    </div>
  );
}
