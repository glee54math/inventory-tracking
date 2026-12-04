import type { CSSProperties, ReactNode } from "react";
import { palette } from "../lib/palette";
import { useRun, type Run } from "./timing";
import { countStepMs } from "./countPace";
import { StepSay } from "./voice";
import { FitWidth } from "./FitWidth";
import { VIOLET } from "./placeColors";

/*
 * A moving picture drawn as a list of frames (MG5 Place Value to 1000, built
 * 2026-12-03 from the approved mockup's frame lists,
 * _planning/reviews/MG5_PlaceValueTo1000Lab/mockup/index.html). Each frame lists
 * every piece on a fixed stage (a flat, stick, cube, dashed spot, label, number
 * line tick or hop marker) with its place and color; a piece that is in two
 * frames slides / changes color between them (CSS transitions), so 10 cubes
 * can stack into a stick and 10 sticks can push together into a flat. Each
 * frame has a spoken caption (StepSay: counts say only the newest number) and
 * an optional line under it (a place chart or the number sentence).
 *
 * Plays like every carousel player: `playing` / `keepEnd` / `onFinished` /
 * `startAt` from ExploreCarousel (Explore pace), or `run` "once" / "end" for a
 * CFU show-it or Practice Show me (faster, shared SHOW_SPEED). Reduced motion:
 * the last frame. The stage shrinks to its column (FitWidth).
 *
 * Moved to shared/anim 2026-12-03 (was MG5/PlaceValueTo1000Lab/diagrams/FramePlayer.tsx);
 * grades 2+ labs with base-ten pictures (MG5 Extending Add & Subtract next).
 */

export type PieceKind = "flat" | "stick" | "cube" | "slot" | "txt" | "line" | "tick" | "dot";

export interface Piece {
  id: string;
  k: PieceKind;
  x: number;
  y: number;
  w?: number;
  h?: number;
  /** Fill color (flat, stick, cube), or the dashed color (slot). */
  c?: string;
  hide?: boolean;
  /** A violet "look at this" ring. */
  ring?: boolean;
  /**
   * A red slash across the piece: it is taken away (Mr. Lee 2026-12-04, MG5
   * Extending: take-away pictures slash the piece in BOTH rows, nothing slides away).
   */
  slash?: boolean;
  /** Text pieces: what to draw (centered on x). */
  node?: ReactNode;
  size?: number;
}

export interface Frame {
  pieces: Piece[];
  /** The caption (read aloud). */
  cap: ReactNode;
  /** Optional spoken words when the caption's text isn't what to say. */
  speak?: string;
  /** Optional line under the caption (place chart, number sentence). */
  line?: ReactNode;
  /** How long this frame stays, in counting beats (about 1 s each). Default 1.4. */
  beats?: number;
  /**
   * The written-work line this step adds ("Ones: 12 − 7 = 5"), shown with the
   * caption in a step list (StepFramePlayer, 2026-12-04).
   */
  work?: ReactNode;
}

const TRANSITION = "left .8s ease, top .8s ease, width .6s ease, height .6s ease, background-color .5s ease, border-color .5s ease, box-shadow .4s ease, opacity .5s ease";

function pieceStyle(p: Piece, shown: boolean): CSSProperties {
  const base: CSSProperties = {
    position: "absolute",
    left: p.x,
    top: p.y,
    boxSizing: "border-box",
    transition: TRANSITION,
    opacity: shown && !p.hide ? 1 : 0,
    boxShadow: p.ring ? `0 0 0 3px var(--card, #fff), 0 0 0 6px ${VIOLET}` : "none",
  };
  const w = p.w ?? 0;
  const h = p.h ?? 0;
  switch (p.k) {
    case "flat":
      return {
        ...base,
        width: w,
        height: h,
        backgroundColor: p.c,
        border: "1px solid rgba(0,0,0,.25)",
        borderRadius: 3,
        backgroundImage: "linear-gradient(rgba(255,255,255,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.45) 1px, transparent 1px)",
        backgroundSize: "10% 10%",
      };
    case "stick":
      return {
        ...base,
        width: w,
        height: h,
        backgroundColor: p.c,
        border: "1px solid rgba(0,0,0,.25)",
        borderRadius: 2,
        backgroundImage: "linear-gradient(rgba(255,255,255,.55) 1px, transparent 1px)",
        backgroundSize: "100% 10%",
      };
    case "cube":
      return { ...base, width: w, height: h, backgroundColor: p.c, border: "1px solid rgba(0,0,0,.25)", borderRadius: 2 };
    case "slot":
      return { ...base, width: w, height: h, border: `3px dashed ${p.c ?? palette.muted}`, borderRadius: 6 };
    case "txt":
      return { ...base, transform: "translateX(-50%)", whiteSpace: "nowrap", fontWeight: 800, fontSize: p.size ?? 18, lineHeight: 1.1, color: palette.ink };
    case "line":
      return { ...base, width: w, height: 3, backgroundColor: palette.ink };
    case "tick":
      return { ...base, width: 2, height: h || 14, backgroundColor: palette.ink };
    case "dot":
      return { ...base, width: w || 18, height: w || 18, borderRadius: "50%", backgroundColor: VIOLET };
  }
}

/** One frame-list picture (see above). */
export function FramePlayer({
  frames,
  width,
  height,
  playing,
  keepEnd,
  onFinished,
  startAt,
  run = "once",
}: {
  frames: Frame[];
  width: number;
  height: number;
  playing?: boolean;
  keepEnd?: boolean;
  onFinished?: () => void;
  startAt?: number;
  /** Without `playing` (CFU show-it / Show me): "once" plays faster and holds the end; "end" shows the end. */
  run?: Run;
  compact?: boolean;
}) {
  const i = useRun({
    count: frames.length,
    waitOf: (k) => Math.round((frames[k].beats ?? 1.4) * countStepMs()),
    run,
    playing,
    onFinished,
    keepEnd,
    startAt,
  });
  const f = Math.max(0, Math.min(frames.length - 1, i));
  const frame = frames[f];

  return (
    <div data-tts-skip style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <FrameStage frames={frames} f={f} width={width} height={height} />
      <StepSay speak={frame.speak}>{frame.cap}</StepSay>
      <div style={{ minHeight: 44, display: "flex", alignItems: "center" }}>{frame.line}</div>
    </div>
  );
}

/** The red slash drawn over a taken-away piece (also used by still pictures). */
export const SLASH_STYLE: CSSProperties = {
  position: "absolute",
  inset: -3,
  pointerEvents: "none",
  background: "linear-gradient(to top right, transparent 43%, #dc2626 43%, #dc2626 57%, transparent 57%)",
};

/**
 * The stage of a frame list at frame `f` (2026-12-04: shared by FramePlayer and
 * StepFramePlayer). Every piece that appears in any frame stays mounted, so it
 * can slide between frames; a piece missing from this frame keeps its last place
 * and fades out. `fast`: short transitions (going back a step).
 */
export function FrameStage({ frames, f, width, height, fast }: { frames: Frame[]; f: number; width: number; height: number; fast?: boolean }) {
  const frame = frames[Math.max(0, Math.min(frames.length - 1, f))];
  const order: string[] = [];
  const lastSeen = new Map<string, Piece>();
  frames.forEach((fr, k) =>
    fr.pieces.forEach((p) => {
      if (!lastSeen.has(p.id)) order.push(p.id);
      if (k <= f || !lastSeen.has(p.id)) lastSeen.set(p.id, p);
    })
  );
  const now = new Map(frame.pieces.map((p) => [p.id, p]));
  return (
    <FitWidth width={width} height={height}>
      <div style={{ position: "relative", width, height }}>
        {order.map((id) => {
          const p = now.get(id) ?? lastSeen.get(id)!;
          const st = pieceStyle(p, now.has(id));
          return (
            <div key={id} style={fast ? { ...st, transitionDuration: ".3s" } : st}>
              {p.k === "txt" ? p.node : null}
              {p.k !== "txt" && <div style={{ ...SLASH_STYLE, opacity: p.slash && now.has(id) ? 1 : 0, transition: "opacity .5s ease" }} />}
            </div>
          );
        })}
      </div>
    </FitWidth>
  );
}
