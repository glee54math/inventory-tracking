import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { FitWidth } from "../../../shared/anim/FitWidth";
import { reducedMotion } from "../../../shared/anim/timing";
import { MoneyNode, Say, VIOLET, GREEN, sizeOf, valueOf, type MoneyKind } from "./mmd";
import { SCATTER, rowX, sortMoney } from "./scenesMoney";

/*
 * Coins the student can move (Mr. Lee 2026-12-04, decision 8): press and hold
 * a coin, then drag it to group or line up the coins. When the student's total
 * is wrong, the picture slides the coins into order for them, biggest first
 * (`order`), as the help; `counts` then writes the running total under each
 * one, about one a second. Used in the Check, Practice and the Test (Test coins
 * show no values: `blank`). Bills are drawn too ($1, $5: real bills show their value).
 */

const W = 340;
const H = 150;
const HOLD_MS = 220;

interface Pt {
  x: number;
  y: number;
}

/** Where every piece goes when lined up: bills on the top row, coins under them (or one row of coins). */
export function orderedSpots(items: MoneyKind[]): Pt[] {
  const sorted = sortMoney(items.map((k, i) => ({ k, i })));
  const bills = sorted.filter((c) => c.k === "b1" || c.k === "b5");
  const coins = sorted.filter((c) => c.k !== "b1" && c.k !== "b5");
  const out: Pt[] = items.map(() => ({ x: 0, y: 0 }));
  if (bills.length) {
    bills.forEach((c, j) => (out[c.i] = { x: 52 + j * 76, y: 30 }));
    coins.forEach((c, j) => (out[c.i] = { x: rowX(j, 40), y: 100 }));
  } else coins.forEach((c, j) => (out[c.i] = { x: rowX(j), y: 62 }));
  return out;
}

/** Running totals under the lined-up pieces: dollars for bills, cents for coins. */
function runningLabels(items: MoneyKind[]): { i: number; text: string; color: string }[] {
  const sorted = sortMoney(items.map((k, i) => ({ k, i })));
  let d = 0;
  let c = 0;
  return sorted.map((p) => {
    if (p.k === "b1" || p.k === "b5") {
      d += valueOf(p.k) / 100;
      return { i: p.i, text: `$${d}`, color: GREEN };
    }
    c += valueOf(p.k);
    return { i: p.i, text: `${c}¢`, color: VIOLET };
  });
}

/**
 * `counts`: true labels every piece; "bills" labels only the bills (round 1
 * MMC1-05: a "How many dollars?" step must not print the cents total).
 */
export function CoinTray({ items, blank, order, counts, label = "Coins" }: { items: MoneyKind[]; blank?: boolean; order?: boolean; counts?: boolean | "bills"; label?: string }) {
  const start = (): Pt[] => items.map((k, i) => ({ x: SCATTER[i % SCATTER.length][0] + (k === "b1" || k === "b5" ? 0 : 0), y: SCATTER[i % SCATTER.length][1] }));
  const [pos, setPos] = useState<Pt[]>(start);
  const [lifted, setLifted] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const hold = useRef<{ t: number; i: number; id: number; dx: number; dy: number } | null>(null);
  // Round 1 MMC1-27: the finger's last spot, kept from pointerdown, so the coin
  // jumps to the finger when the hold fires (moves during the hold are not lost).
  const last = useRef<Pt | null>(null);
  const key = items.join(",");

  // New coins: start over from the pile.
  const [shownKey, setShownKey] = useState(key);
  if (shownKey !== key) {
    setShownKey(key);
    setPos(start());
  }
  // Help: slide into order (biggest first). Leaving help keeps the student's order.
  const [wasOrder, setWasOrder] = useState(!!order);
  if (!!order !== wasOrder) {
    setWasOrder(!!order);
    if (order) setPos(orderedSpots(items));
  }

  const toStage = (e: { clientX: number; clientY: number }): Pt => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return { x: 0, y: 0 };
    const s = r.width / W || 1;
    return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s };
  };

  /** Put piece `i` under the finger at stage point `p`. */
  const follow = (i: number, p: Pt) => {
    const hd = hold.current;
    if (!hd) return;
    const { w, h } = sizeOf(items[i]);
    setPos((ps) => ps.map((q, j) => (j === i ? { x: Math.max(w / 2, Math.min(W - w / 2, p.x - hd.dx)), y: Math.max(h / 2, Math.min(H - h / 2, p.y - hd.dy)) } : q)));
  };

  useEffect(() => {
    if (lifted === null) return;
    const move = (e: PointerEvent) => {
      if (!hold.current || e.pointerId !== hold.current.id) return;
      e.preventDefault();
      last.current = toStage(e);
      follow(lifted, last.current);
    };
    const up = () => {
      hold.current = null;
      setLifted(null);
    };
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    // items is keyed by `key`; toStage and follow read refs only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lifted, key]);

  const down = (i: number) => (e: RPointerEvent<HTMLDivElement>) => {
    const p = toStage(e);
    const id = e.pointerId;
    const dx = p.x - pos[i].x;
    const dy = p.y - pos[i].y;
    if (hold.current) window.clearTimeout(hold.current.t);
    last.current = p;
    const t = window.setTimeout(() => {
      if (hold.current?.i !== i) return;
      setLifted(i);
      if (last.current) follow(i, last.current);
    }, HOLD_MS);
    hold.current = { t, i, id, dx, dy };
  };
  /** Moves before the window listener is on (during the hold, and right after it fires). */
  const moveOn = (i: number) => (e: RPointerEvent<HTMLDivElement>) => {
    if (!hold.current || hold.current.i !== i || e.pointerId !== hold.current.id) return;
    last.current = toStage(e);
    if (lifted === i) follow(i, last.current);
  };
  const cancelHold = () => {
    if (hold.current && lifted === null) {
      window.clearTimeout(hold.current.t);
      hold.current = null;
    }
  };

  const labels = counts ? runningLabels(items).filter((l) => counts === true || items[l.i] === "b1" || items[l.i] === "b5") : [];
  const still = reducedMotion();
  return (
    <div className="mmd-coin-tray" data-coin-tray="" role="img" aria-label={label}>
      <FitWidth width={W} height={H}>
        <div ref={stageRef} style={{ position: "relative", width: W, height: H, borderRadius: 12, background: "var(--grid, #f1f5f9)" }}>
          {items.map((k, i) => {
            const { w, h } = sizeOf(k);
            return (
              <div
                key={i}
                data-coin={i}
                onPointerDown={down(i)}
                onPointerMove={moveOn(i)}
                onPointerUp={cancelHold}
                onPointerLeave={cancelHold}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                  position: "absolute",
                  left: pos[i].x - w / 2,
                  top: pos[i].y - h / 2,
                  width: w,
                  height: h,
                  touchAction: "none",
                  userSelect: "none",
                  WebkitUserSelect: "none",
                  WebkitTouchCallout: "none",
                  cursor: lifted === i ? "grabbing" : "grab",
                  zIndex: lifted === i ? 5 : 1,
                  transform: lifted === i ? "scale(1.15)" : "none",
                  filter: lifted === i ? "drop-shadow(0 4px 6px rgba(0,0,0,.35))" : "none",
                  transition: lifted === i || still ? "transform .15s ease" : "left .8s ease, top .8s ease, transform .15s ease",
                }}
              >
                <MoneyNode kind={k} blank={blank} />
              </div>
            );
          })}
          {labels.map((l, j) => (
            <div
              key={`l${l.i}`}
              className="mmd-fade-in"
              style={{ position: "absolute", left: pos[l.i].x, top: pos[l.i].y + sizeOf(items[l.i]).h / 2 + 2, transform: "translateX(-50%)", animationDelay: still ? "0s" : `${800 + j * 700}ms` }}
            >
              <Say size={14} color={l.color}>
                {l.text}
              </Say>
            </div>
          ))}
        </div>
      </FitWidth>
    </div>
  );
}

/** About how long a CoinTray's ordered count takes (Practice showMeHoldMs). */
export const trayCountMs = (n: number) => 800 + n * 700 + 400;
