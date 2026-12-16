/*
 * Adds "🖼 Picture" / "✏️ Scratch paper" tabs to a lab's picture column
 * (Mr. Lee 2026-12-15, placement B + tear-out):
 *   - A quick tap on a tab switches tabs.
 *   - Press and hold the Scratch tab (~400 ms), then drag: it tears out as a
 *     floating card (move it by its top bar, resize it from the corner).
 *   - While dragging, a zone shows at the bottom of the screen; dropping there
 *     docks it as a bottom sheet (40% of the screen; drag its handle to resize).
 *   - "↩ Put back" (card or sheet), or a tap on the torn-out tab, returns it to
 *     the column.
 * The drawing stays for the whole problem; it is saved and cleared only when
 * scratch.problemKey changes. With no picture (Tests), only the Scratch tab
 * shows, and it opens/closes the paper in place.
 */
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { ScratchPad } from "./ScratchPad";
import type { ScratchStudent } from "./scratchSave";
import { DEFAULT_TOOLS, type ScratchInfo, type ScratchRecord, type ScratchTools } from "./scratchTypes";
import { useScratchSession } from "./useScratchSession";
import "./scratch.css";

export interface ScratchConfig {
  /** Changes on New problem / Next problem only (not on a new step). */
  problemKey: string;
  info: ScratchInfo;
  /** false = no scratch paper here (mental-math kinds; see scratchAllowed()). */
  enabled?: boolean;
  /** undefined = the signed-in student; null = never save. */
  student?: ScratchStudent | null;
  /** Gets each record as it is saved (demo page). */
  onRecord?: (rec: ScratchRecord) => void;
}

export interface PictureWithScratchProps {
  scratch?: ScratchConfig | null;
  /** The picture. Leave out when the column has no picture. */
  children?: ReactNode;
  /** When this changes to a new non-empty value (a "Look here" after a miss), the Picture tab comes back. */
  lookHereKey?: string | number | null;
  /**
   * What the floating card must not cover (CSS selector). Default: the picture
   * column's siblings, i.e. the question column (StepProblem: .problem-work;
   * Tests: the question text, choices and boxes).
   */
  avoid?: string;
  /**
   * Optional (2026-12-15, MG8 Factors pilot): the picture sits ABOVE the question here (Check cards,
   * Tests), so the paper in the column is as tall as the picture (at least 300 px) and the question
   * doesn't move down.
   */
  fitPicture?: boolean;
  /**
   * Optional (2026-12-15): remember where the paper is (card / sheet, its size) under this name, so
   * the next problem's pad opens in the same place even when the lab remounts the problem (Practice,
   * Tests). Leave out where several pads are on screen at once (Check cards).
   */
  rememberPlace?: string;
}

type Place = "tab" | "float" | "sheet";
interface Card {
  x: number;
  y: number;
  w: number;
  h: number;
}

const HOLD_MS = 400;
/** A finger that moves this far before the hold ends is not a hold. */
const HOLD_SLOP = 10;
/** Height of the bottom drop zone (px). */
const ZONE_H = 96;
const SHEET_FRAC = 0.4;
const CARD_MIN = { w: 280, h: 240 };
const SHEET_MIN = 180;
const EDGE = 8;

const vw = () => window.innerWidth;
const vh = () => window.innerHeight;

function clampCard(c: Card): Card {
  const w = Math.max(Math.min(c.w, vw() - 2 * EDGE), Math.min(CARD_MIN.w, vw() - 2 * EDGE));
  const h = Math.max(Math.min(c.h, vh() - 2 * EDGE), Math.min(CARD_MIN.h, vh() - 2 * EDGE));
  const x = Math.min(Math.max(c.x, EDGE), vw() - w - EDGE);
  const y = Math.min(Math.max(c.y, EDGE), vh() - h - EDGE);
  return { x, y, w, h };
}

/** Wide screens keep the unit list on the left: start the sheet right of it. */
function sheetLeftEdge(): number {
  const rail = document.querySelector(".lab-base .rail");
  if (!rail) return 0;
  const r = rail.getBoundingClientRect();
  return r.left <= 1 && r.height > vh() * 0.5 && r.right < vw() * 0.5 ? r.right : 0;
}

/** Follow one pointer on the window until it lifts. */
function follow(pointerId: number, onMove: (e: PointerEvent) => void, onUp: (e: PointerEvent, cancelled: boolean) => void): () => void {
  const move = (e: PointerEvent) => e.pointerId === pointerId && onMove(e);
  const up = (e: PointerEvent) => {
    if (e.pointerId !== pointerId) return;
    stop();
    onUp(e, e.type === "pointercancel");
  };
  const stop = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  return stop;
}

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}
const GAP = 10;
const overlaps = (c: Card, a: Box) => c.x < a.right && c.x + c.w > a.left && c.y < a.bottom && c.y + c.h > a.top;

/** The question column on screen (clipped to the screen), or null. */
function avoidBox(root: HTMLElement | null, selector?: string): Box | null {
  let els: Element[] = [];
  if (selector) els = [...document.querySelectorAll(selector)];
  else {
    const col = root?.closest(".problem-visual") ?? root;
    const parent = col?.parentElement;
    if (col && parent) els = [...parent.children].filter((e) => e !== col);
  }
  let box: Box | null = null;
  for (const el of els) {
    const r = el.getBoundingClientRect();
    const top = Math.max(r.top, 0);
    const bottom = Math.min(r.bottom, vh());
    if (r.width === 0 || bottom - top <= 0 || r.right <= 0 || r.left >= vw()) continue;
    box = box ? { left: Math.min(box.left, r.left), top: Math.min(box.top, top), right: Math.max(box.right, r.right), bottom: Math.max(box.bottom, bottom) } : { left: r.left, top, right: r.right, bottom };
  }
  return box;
}

/**
 * Keep the card off the question column (Mr. Lee: it must never cover the
 * question). Slides it beside, above or below the column (narrowing it if it
 * must), whichever moves it least. null = no room anywhere.
 */
function settleCard(c: Card, a: Box | null): Card | null {
  if (!a || !overlaps(c, a)) return c;
  const minX = sheetLeftEdge() + EDGE;
  const opts: Card[] = [];
  const leftRoom = a.left - GAP - minX;
  const rightRoom = vw() - EDGE - (a.right + GAP);
  const upRoom = a.top - GAP - EDGE;
  const downRoom = vh() - EDGE - (a.bottom + GAP);
  if (leftRoom >= CARD_MIN.w) {
    const w = Math.min(c.w, leftRoom);
    opts.push({ ...c, w, x: a.left - GAP - w });
  }
  if (rightRoom >= CARD_MIN.w) {
    const w = Math.min(c.w, rightRoom);
    opts.push({ ...c, w, x: a.right + GAP });
  }
  if (upRoom >= CARD_MIN.h) {
    const h = Math.min(c.h, upRoom);
    opts.push({ ...c, h, y: a.top - GAP - h });
  }
  if (downRoom >= CARD_MIN.h) {
    const h = Math.min(c.h, downRoom);
    opts.push({ ...c, h, y: a.bottom + GAP });
  }
  let best: Card | null = null;
  let cost = Infinity;
  for (const o of opts.map(clampCard)) {
    if (overlaps(o, a)) continue;
    const k = Math.abs(o.x - c.x) + Math.abs(o.y - c.y) + (c.w - o.w) + (c.h - o.h);
    if (k < cost) {
      cost = k;
      best = o;
    }
  }
  return best;
}

/** Where each remembered pad was (rememberPlace). */
interface PlaceMemory {
  place: Place;
  card: Card;
  sheetFrac: number;
  /** One column: the student put the paper back in the column, so the tab opens it there from now on. */
  inColumn: boolean;
}
const placeMemory = new Map<string, PlaceMemory>();

/** Only one pad is out (card or sheet) at a time: opening one puts the last one back. */
let outPad: { id: object; putAway: () => void } | null = null;

/** One column (the picture above the question): the tab opens the bottom sheet (Mr. Lee 2026-12-15). */
const oneColumn = () => typeof window !== "undefined" && window.matchMedia("(max-width: 1040px)").matches;

function hasContent(n: ReactNode): boolean {
  return n !== null && n !== undefined && n !== false && n !== "" && !(Array.isArray(n) && n.every((k) => !hasContent(k)));
}

export function PictureWithScratch({ scratch, children, lookHereKey, avoid, fitPicture, rememberPlace }: PictureWithScratchProps) {
  if (!scratch || scratch.enabled === false) return <>{children}</>;
  return (
    <ScratchColumn config={scratch} lookHereKey={lookHereKey} avoid={avoid} fitPicture={fitPicture} rememberPlace={rememberPlace}>
      {children}
    </ScratchColumn>
  );
}

function ScratchColumn({
  config,
  children,
  lookHereKey,
  avoid,
  fitPicture,
  rememberPlace,
}: {
  config: ScratchConfig;
  children?: ReactNode;
  lookHereKey?: string | number | null;
  avoid?: string;
  fitPicture?: boolean;
  rememberPlace?: string;
}) {
  const session = useScratchSession({ problemKey: config.problemKey, info: config.info, student: config.student, onRecord: config.onRecord });
  const hasPicture = hasContent(children);
  const [mem] = useState<PlaceMemory | undefined>(() => (rememberPlace ? placeMemory.get(rememberPlace) : undefined));
  const [place, setPlace] = useState<Place>(() => mem?.place ?? "tab");
  const [tab, setTab] = useState<"picture" | "scratch">("picture");
  const [tools, setTools] = useState<ScratchTools>(DEFAULT_TOOLS);
  const [card, setCard] = useState<Card>(() => mem?.card ?? { x: 0, y: 0, w: 400, h: 380 });
  const [sheetFrac, setSheetFrac] = useState(() => mem?.sheetFrac ?? SHEET_FRAC);
  const inColumn = useRef(mem?.inColumn ?? false);
  const me = useRef({});
  const [sheetLeft, setSheetLeft] = useState(0);
  const [lifting, setLifting] = useState(false);
  const [drag, setDrag] = useState<null | { over: boolean }>(null);
  const [settling, setSettling] = useState(false);
  const [picH, setPicH] = useState(0);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const picRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef(card);
  cardRef.current = card;
  const placeRef = useRef(place);
  placeRef.current = place;
  const suppressClick = useRef(false);
  const stopGesture = useRef<(() => void) | null>(null);

  // The card and sheet go in the lab's root (its colors and lab-base styles apply).
  useLayoutEffect(() => {
    setHost(rootRef.current?.closest<HTMLElement>(".lab-base") ?? document.body);
  }, []);

  // A new problem keeps the grid choice, and shows its new picture first
  // (the scratch paper is one tap away; a torn-out card or sheet stays out).
  const firstSession = useRef(session);
  useEffect(() => {
    session.grid = tools.grid;
    if (session !== firstSession.current) setTab("picture");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the pad changes
  }, [session]);

  // After a miss, "Look here" points at the picture: show it.
  const lastLook = useRef(lookHereKey);
  useEffect(() => {
    if (lookHereKey === lastLook.current) return;
    lastLook.current = lookHereKey;
    if (lookHereKey !== null && lookHereKey !== undefined && lookHereKey !== 0 && lookHereKey !== "" && hasPicture) setTab("picture");
  }, [lookHereKey, hasPicture]);

  // Keep the scratch pane as tall as the picture was (nothing jumps).
  useEffect(() => {
    const el = picRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (el.offsetParent) setPicH(el.offsetHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /** Put the card where it covers no question; false when there is no such spot. */
  const settle = (c: Card, animate: boolean): boolean => {
    const next = settleCard(clampCard(c), avoidBox(rootRef.current, avoid));
    if (!next) return false;
    if (animate && (next.x !== c.x || next.y !== c.y || next.w !== c.w || next.h !== c.h)) {
      setSettling(true);
      window.setTimeout(() => setSettling(false), 260);
    }
    cardRef.current = next;
    setCard(next);
    return true;
  };
  const settleRef = useRef(settle);
  settleRef.current = settle;

  // Rotation / window size / scrolling: keep the card on screen and off the
  // question (checked when scrolling stops); line the sheet up.
  useEffect(() => {
    let t = 0;
    const later = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        setSheetLeft(sheetLeftEdge());
        if (placeRef.current === "float" && !stopGesture.current) settleRef.current(cardRef.current, true);
      }, 250);
    };
    window.addEventListener("resize", later);
    window.addEventListener("scroll", later, true);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", later);
      window.removeEventListener("scroll", later, true);
    };
  }, []);

  // rememberPlace: keep where the paper is for the next problem's pad.
  useEffect(() => {
    if (rememberPlace) placeMemory.set(rememberPlace, { place, card, sheetFrac, inColumn: inColumn.current });
  }, [rememberPlace, place, card, sheetFrac]);

  // Only one pad out at a time (several Check cards each have one).
  useEffect(() => {
    if (place === "tab") {
      if (outPad?.id === me.current) outPad = null;
      return;
    }
    if (outPad && outPad.id !== me.current) outPad.putAway();
    outPad = {
      id: me.current,
      putAway: () => {
        setPlace("tab");
        setTab("picture");
      },
    };
  }, [place]);
  useEffect(
    () => () => {
      if (outPad?.id === me.current) outPad = null;
    },
    []
  );

  // Stop any drag in progress when this unmounts.
  useEffect(() => () => stopGesture.current?.(), []);

  const sheetH = Math.max(SHEET_MIN, Math.round(vh() * sheetFrac));

  // Bottom sheet: room under the page so every question can scroll above it;
  // the read-aloud bar moves up; a focused box under the sheet scrolls into view.
  useEffect(() => {
    if (place !== "sheet") return;
    const root = document.documentElement;
    const body = document.body;
    const before = body.style.paddingBottom;
    body.style.paddingBottom = `${sheetH}px`;
    root.style.setProperty("--scr-sheet-h", `${sheetH}px`);
    root.classList.add("scr-sheet-open");
    setSheetLeft(sheetLeftEdge());
    const onFocus = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || !t.matches?.("input, textarea, select") || t.closest(".scr-sheet")) return;
      const r = t.getBoundingClientRect();
      const limit = vh() - sheetH - 16;
      if (r.bottom > limit) window.scrollBy({ top: r.bottom - limit + 8, behavior: "smooth" });
    };
    document.addEventListener("focusin", onFocus);
    return () => {
      body.style.paddingBottom = before;
      root.style.removeProperty("--scr-sheet-h");
      root.classList.remove("scr-sheet-open");
      document.removeEventListener("focusin", onFocus);
    };
  }, [place, sheetH]);

  // When the sheet opens, the question the student is on moves above it.
  const sheetHRef = useRef(sheetH);
  sheetHRef.current = sheetH;
  useEffect(() => {
    if (place !== "sheet") return;
    const sheetH = sheetHRef.current;
    const col = rootRef.current?.closest(".problem-visual") ?? rootRef.current;
    const scope = avoid ? null : col?.parentElement;
    const target =
      (avoid ? document.querySelector(avoid) : null) ??
      [...(scope?.children ?? [])].filter((e) => e !== col).map((e) => e.querySelector(".step.active, .test-question, input:not([disabled])")).find(Boolean) ??
      null;
    if (target) {
      const r = target.getBoundingClientRect();
      const limit = vh() - sheetH - 16;
      if (r.bottom > limit && r.top > 0) window.scrollBy({ top: Math.min(r.bottom - limit, r.top - 8), behavior: "smooth" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- avoid is a fixed prop
  }, [place]);

  const putBack = () => {
    // One column: the student chose the column, so the tab opens it there from now on.
    if (oneColumn()) inColumn.current = true;
    setPlace("tab");
    setTab("scratch");
  };
  /** The Scratch tab opens the paper: in the column, or (one column, by default) as the bottom sheet. */
  const openScratch = () => {
    if (oneColumn() && !inColumn.current) setPlace("sheet");
    else setTab("scratch");
  };

  /** Move the card with a pointer (from a tear-out or its top bar); the bottom zone docks it. */
  const dragCard = (pointerId: number, ox: number, oy: number) => {
    setDrag({ over: false });
    stopGesture.current = follow(
      pointerId,
      (e) => {
        const c = cardRef.current;
        setCard(clampCard({ ...c, x: e.clientX - ox, y: e.clientY - oy }));
        const over = e.clientY > vh() - ZONE_H;
        setDrag((d) => (d && d.over === over ? d : { over }));
      },
      (e, cancelled) => {
        stopGesture.current = null;
        setDrag(null);
        if (!cancelled && e.clientY > vh() - ZONE_H) setPlace("sheet");
        // Dropped on the question: slide it clear; no room anywhere → dock at the bottom.
        else if (!settleRef.current(cardRef.current, true)) setPlace("sheet");
      }
    );
  };

  // Scratch tab: tap = switch; hold + drag = tear out.
  const onTabDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    suppressClick.current = false;
    if (place !== "tab" || (e.pointerType === "mouse" && e.button !== 0)) return;
    if (e.pointerType === "mouse") e.preventDefault(); // no text selection
    const x0 = e.clientX;
    const y0 = e.clientY;
    const g = { armed: false, torn: false };
    const timer = window.setTimeout(() => {
      g.armed = true;
      setLifting(true);
    }, HOLD_MS);
    stopGesture.current?.();
    stopGesture.current = follow(
      e.pointerId,
      (ev) => {
        const dist = Math.hypot(ev.clientX - x0, ev.clientY - y0);
        if (!g.armed) {
          if (dist > HOLD_SLOP) {
            window.clearTimeout(timer);
            stopGesture.current?.();
            stopGesture.current = null;
          }
          return;
        }
        if (g.torn || dist < 6) return;
        // Tear out: the card's top bar lands under the finger.
        g.torn = true;
        suppressClick.current = true;
        setLifting(false);
        const w = Math.min(400, vw() - 2 * EDGE);
        const h = Math.min(400, Math.round(vh() * 0.55));
        const ox = Math.min(w / 2, 120);
        const oy = 22;
        setCard(clampCard({ x: ev.clientX - ox, y: ev.clientY - oy, w, h }));
        cardRef.current = clampCard({ x: ev.clientX - ox, y: ev.clientY - oy, w, h });
        setPlace("float");
        stopGesture.current?.();
        dragCard(ev.pointerId, ox, oy);
      },
      () => {
        window.clearTimeout(timer);
        stopGesture.current = null;
        setLifting(false);
        if (g.armed && !g.torn) {
          // A long press without a drag is still a tap on the tab.
          suppressClick.current = true;
          openScratch();
        }
      }
    );
  };

  const onTabClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (place !== "tab") return putBack();
    if (tab === "scratch" && !hasPicture) setTab("picture");
    else openScratch();
  };

  const onBarDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button") || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    stopGesture.current?.();
    dragCard(e.pointerId, e.clientX - card.x, e.clientY - card.y);
  };

  const onResizeDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const start = { ...card, px: e.clientX, py: e.clientY };
    stopGesture.current?.();
    stopGesture.current = follow(
      e.pointerId,
      (ev) => {
        const w = Math.min(Math.max(CARD_MIN.w, start.w + ev.clientX - start.px), vw() - start.x - EDGE);
        const h = Math.min(Math.max(CARD_MIN.h, start.h + ev.clientY - start.py), vh() - start.y - EDGE);
        const next = clampCard({ x: start.x, y: start.y, w, h });
        cardRef.current = next;
        setCard(next);
      },
      () => {
        stopGesture.current = null;
        settleRef.current(cardRef.current, true);
      }
    );
  };

  const onSheetHandleDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button") || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    stopGesture.current?.();
    stopGesture.current = follow(
      e.pointerId,
      (ev) => {
        const h = Math.min(Math.max(SHEET_MIN, vh() - ev.clientY), vh() * 0.8);
        setSheetFrac(h / vh());
      },
      () => {
        stopGesture.current = null;
      }
    );
  };

  const showInColumn = place === "tab" && tab === "scratch";
  // One column (picture above the question): keep the paper short so the question stays near.
  const stacked = oneColumn();
  // fitPicture (Check cards, Tests): as tall as the picture, so the question below doesn't move.
  const colH = fitPicture ? Math.max(picH, 300) : Math.max(picH, stacked ? 340 : Math.min(520, vh() - 200));
  const pad = <ScratchPad session={session} tools={tools} onTools={setTools} />;
  const out = place !== "tab";

  return (
    <div className={`scr-col${showInColumn ? " scr-col-open" : ""}`} ref={rootRef}>
      <div className="scr-tabs" role="tablist" aria-label="Picture or scratch paper" data-tts-skip>
        {hasPicture && (
          <button type="button" role="tab" aria-selected={!showInColumn} className={`scr-tab${!showInColumn ? " on" : ""}`} onClick={() => setTab("picture")}>
            🖼 Picture
          </button>
        )}
        <button
          type="button"
          role="tab"
          aria-selected={showInColumn}
          className={`scr-tab scr-tab-scratch${showInColumn ? " on" : ""}${out ? " out" : ""}${lifting ? " lifting" : ""}`}
          title={out ? "Put the scratch paper back here" : "Tap to draw. Hold and drag to pull it out."}
          onPointerDown={onTabDown}
          onClick={onTabClick}
          onContextMenu={(e) => e.preventDefault()}
        >
          ✏️ Scratch paper{out ? " ↩" : ""}
          {!out && <span className="scr-tab-grip" aria-hidden />}
        </button>
      </div>
      <div ref={picRef} className="scr-picture" style={showInColumn || !hasPicture ? { display: "none" } : undefined}>
        {children}
      </div>
      {showInColumn && (
        <div className="scr-in-col" style={{ height: colH }}>
          {pad}
        </div>
      )}
      {host &&
        place === "float" &&
        createPortal(
          <div className={`scr-card${drag ? " dragging" : ""}${settling ? " settling" : ""}`} style={{ left: card.x, top: card.y, width: card.w, height: card.h }} data-numpad-avoid data-tts-skip>
            <div className="scr-bar" onPointerDown={onBarDown}>
              <span className="scr-bar-title">✏️ Scratch paper</span>
              <span className="scr-bar-grip" aria-hidden />
              <button type="button" className="scr-tool" onClick={() => setPlace("sheet")} title="Dock it at the bottom">
                ⤓ Bottom
              </button>
              <button type="button" className="scr-tool" onClick={putBack}>
                ↩ Put back
              </button>
            </div>
            {pad}
            <div className="scr-resize" onPointerDown={onResizeDown} aria-label="Resize" role="separator" />
          </div>,
          host
        )}
      {host &&
        place === "sheet" &&
        createPortal(
          <div className="scr-sheet" style={{ height: sheetH, left: sheetLeft }} data-numpad-avoid data-tts-skip>
            <div className="scr-bar scr-sheet-bar" onPointerDown={onSheetHandleDown}>
              <span className="scr-bar-title">✏️ Scratch paper</span>
              <span className="scr-sheet-handle" aria-hidden />
              <button type="button" className="scr-tool" onClick={putBack}>
                ↩ Put back
              </button>
            </div>
            {pad}
          </div>,
          host
        )}
      {host &&
        drag &&
        createPortal(
          <div className={`scr-snap${drag.over ? " on" : ""}`} style={{ height: ZONE_H }} aria-hidden>
            {drag.over ? "Let go to dock it at the bottom" : "Drag here to dock it at the bottom"}
          </div>,
          host
        )}
    </div>
  );
}
