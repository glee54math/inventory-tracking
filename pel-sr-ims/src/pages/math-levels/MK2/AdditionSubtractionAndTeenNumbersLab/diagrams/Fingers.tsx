import { palette, diagramFont } from "../../../shared/lib/palette";
import { useCountAlong } from "./timing";

type Tone = "a" | "b" | "c";
const toneColor = (tone?: Tone) => (tone === "b" ? palette.b : tone === "c" ? palette.c : palette.a);

const HAND_W = 150;
const HAND_H = 120;
const LABEL_H = 20;
const FINGER_W = 22;
const FINGER_H = 70;
const FINGER_GAP = 8;

/** One hand: 5 fingers rising from a palm. The first `raised` are up, the last
 *  `gone` of those are drawn going down (faded), and `labels` numbers them. */
function Hand({ raised, gone, labels, color, goneColor, x, ring }: { raised: number; gone: number; labels: (number | null)[]; color: string; goneColor?: string; x: number; ring: boolean }) {
  const r = Math.max(0, Math.min(5, raised));
  return (
    <g transform={`translate(${x}, ${LABEL_H})`}>
      <rect x={0} y={HAND_H - 38} width={HAND_W} height={34} rx={14} fill={palette.grid} stroke={palette.line} strokeWidth={1.5} />
      {Array.from({ length: 5 }, (_, i) => {
        const up = i < r;
        const faded = up && i >= r - gone;
        const c = faded && goneColor ? goneColor : color;
        const fx = i * (FINGER_W + FINGER_GAP) + FINGER_GAP / 2;
        const fy = up ? HAND_H - 38 - FINGER_H : HAND_H - 38 - FINGER_H * 0.32;
        const fh = up ? FINGER_H : FINGER_H * 0.32;
        return (
          <g key={i}>
            <rect
              x={fx}
              y={fy}
              width={FINGER_W}
              height={fh}
              rx={FINGER_W / 2}
              fill={up ? c : "none"}
              fillOpacity={faded ? 0.18 : 1}
              stroke={faded ? c : up ? palette.paper : palette.line}
              strokeWidth={up ? 2 : 1.5}
              strokeDasharray={faded ? "3 3" : undefined}
            />
            {ring && up && !faded && <rect x={fx - 3} y={fy - 3} width={FINGER_W + 6} height={fh + 6} rx={FINGER_W / 2 + 3} fill="none" stroke={palette.c} strokeWidth={3} />}
            {labels[i] !== null && labels[i] !== undefined && (
              <text x={fx + FINGER_W / 2} y={fy - 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={palette.ink}>
                {labels[i]}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

export interface FingersProps {
  /** Fingers up on the first hand (0-5). */
  left: number;
  /** Fingers up on the second hand (0-5). */
  right?: number;
  toneLeft?: Tone;
  toneRight?: Tone;
  /** How many raised fingers are going down, counted from the last one up. */
  gone?: number;
  /** Number the fingers still up, one per second ("Show me"). */
  countAlong?: boolean;
  /** Number this many fingers at once (a demo driven from outside). */
  numbered?: number;
  /** Ring the fingers that are up, to point at them after a wrong try. */
  ring?: boolean;
  /** Draw the last raised finger on this hand faded: where the next finger goes. */
  ghostOn?: "left" | "right";
  /** The color of fingers going down (default: their hand's color). MK2 anim review C1-06: the taken part's color. */
  goneTone?: Tone;
  /**
   * Counting on (Mr. Lee 2026-12-01): with `countAlong`, the first this-many
   * fingers up are not counted; the last of them shows its number ("Start at
   * 3"), then the rest are numbered 4, 5 one per second.
   */
  countOnFrom?: number;
  /**
   * The finger that just went up is the last one up on this hand, and it is
   * counted last (MK2 anim C2-04: "1 more" when the second hand is full puts
   * the new finger on the first hand). Omit for the usual left-then-right order.
   */
  newestOn?: "left" | "right";
}

/** Fingers as a concrete picture of a count. Each group in a story gets its
 *  own hand and its own color, so the picture matches the words. */
export function Fingers({ left, right = 0, toneLeft = "a", toneRight = "b", gone = 0, countAlong = false, numbered, ring = false, ghostOn, goneTone, countOnFrom = 0, newestOn }: FingersProps) {
  const l = Math.max(0, Math.min(5, Math.round(left)));
  const r = Math.max(0, Math.min(5, Math.round(right)));
  const goneR = ghostOn ? (ghostOn === "right" ? 1 : 0) : Math.min(r, gone);
  const goneL = ghostOn ? (ghostOn === "left" ? 1 : 0) : Math.min(l, gone - goneR);
  const stillUp = l + r - goneL - goneR;
  const onFrom = Math.max(0, Math.min(stillUp, countOnFrom));
  const counted = useCountAlong(countAlong, stillUp - onFrom);
  const labelCount = countAlong ? onFrom + counted : (numbered ?? 0);

  // Counting order: left hand then right; with `newestOn`, that hand's last finger up goes last.
  const order: string[] = [];
  for (let i = 0; i < l - goneL; i++) order.push(`L${i}`);
  for (let i = 0; i < r - goneR; i++) order.push(`R${i}`);
  if (newestOn) {
    const key = newestOn === "left" ? `L${l - goneL - 1}` : `R${r - goneR - 1}`;
    const at = order.indexOf(key);
    if (at >= 0) order.push(...order.splice(at, 1));
  }
  const labelsFor = (raised: number, goneHere: number, hand: "L" | "R") =>
    Array.from({ length: 5 }, (_, i) => {
      if (i >= raised - goneHere) return null;
      const value = order.indexOf(`${hand}${i}`) + 1;
      // Counting on: the start finger keeps its number; the ones before it stay blank.
      if (countAlong && onFrom > 0 && value < onFrom) return null;
      return value <= labelCount ? value : null;
    });

  const width = HAND_W * 2 + 20;
  const height = HAND_H + LABEL_H;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${stillUp} finger${stillUp === 1 ? "" : "s"} up`}
      style={{ display: "block", width: "100%", maxWidth: width, height: "auto", fontFamily: diagramFont }}
    >
      <Hand raised={l} gone={goneL} labels={labelsFor(l, goneL, "L")} color={toneColor(toneLeft)} goneColor={goneTone && toneColor(goneTone)} x={0} ring={ring} />
      <Hand raised={r} gone={goneR} labels={labelsFor(r, goneR, "R")} color={toneColor(toneRight)} goneColor={goneTone && toneColor(goneTone)} x={HAND_W + 20} ring={ring} />
    </svg>
  );
}
