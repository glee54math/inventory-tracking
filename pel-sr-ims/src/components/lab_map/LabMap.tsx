// LabMap.tsx
// The lab map (Mr. Lee 2026-12-13): every math level's built labs on one page,
// scrolling down. Kindergarten (MK1–MK4) is at the top, then MG1–MG4, then one
// section per level from MG5 on. Lines show what each lab needs first; needs
// from 2+ sections up are chips on the card instead. Approved mockup:
// _planning/reviews/LabTree_2026-12-12/mockup-v2.
//
// Used in two places:
//   - Mr. Lee's level page (/levels/:levelId/files), with "Viewing as".
//   - The student portal (/student-practice/:level, the "standalone" labs mode).
// The layout is computed once for all levels (labMapLayout.ts), so a lab keeps
// its place for every student; a student's map is cut off after their level.
//
// Student-safe: no planning files or review data are imported here.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  LAB_BY_ID,
  labMapState,
  lockingNeeds,
  type LabInfo,
  type LabMapState,
  type LabStatusMap,
} from "../../utils/labOrder";
import { CARD_H, CARD_W, cardTopOffset, edgePath, placeRows } from "./labMapLayout";
import { getLabMapLayout, needName, sectionForLevel } from "./labMapData";
import "./LabMap.css";

export interface LabMapProps {
  /** null: no student. Every lab is open and has no badge. */
  statuses: LabStatusMap | null;
  /** Show every section up to the one holding this level. Omit to show all. */
  upToLevel?: string | null;
  /** The page opens scrolled to this level's section. */
  openAt?: string | null;
  /** The student's current level, for "Next up". Defaults to upToLevel. */
  currentLevel?: string | null;
  /** A finished, ready or opened lab was tapped (or any lab, with no student). */
  onOpen: (lab: LabInfo) => void;
  /** A locked lab was tapped. */
  onLocked: (lab: LabInfo, unmet: LabInfo[]) => void;
  /** Left of the bar, e.g. the back button. */
  barStart?: ReactNode;
  /** Right of the bar, e.g. "Viewing as". */
  barEnd?: ReactNode;
  /** Under the map, e.g. "Other practice". */
  footer?: ReactNode;
  /** Show the line-crossing count under the map (Mr. Lee). */
  showStats?: boolean;
  className?: string;
}

export default function LabMap({
  statuses,
  upToLevel,
  openAt,
  currentLevel,
  onOpen,
  onLocked,
  barStart,
  barEnd,
  footer,
  showStats,
  className,
}: LabMapProps) {
  const layout = getLabMapLayout();
  const lastSec = sectionForLevel(layout, upToLevel);
  const shownSecs = layout.sections.slice(0, lastSec + 1);
  const isShown = useCallback((id: string) => layout.secOf[id] <= lastSec, [layout, lastSec]);
  const noStudent = statuses === null;

  // ---- card heights (cards grow to fit their text) ----
  const cardEls = useRef(new Map<string, HTMLDivElement>());
  const [heights, setHeights] = useState<Record<string, number>>({});
  const measure = useCallback(() => {
    let changed = false;
    const next: Record<string, number> = {};
    cardEls.current.forEach((el, id) => {
      next[id] = el.offsetHeight;
    });
    setHeights((prev) => {
      for (const id of Object.keys(next)) if (prev[id] !== next[id]) changed = true;
      return changed ? { ...prev, ...next } : prev;
    });
  }, []);
  useLayoutEffect(measure);
  useEffect(() => {
    document.fonts?.ready.then(measure).catch(() => {});
    // A card can change size without this component re-rendering (fonts, zoom).
    const ro = new ResizeObserver(() => measure());
    cardEls.current.forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  });
  const cardH = useCallback((id: string) => heights[id] ?? CARD_H, [heights]);

  const rows = useMemo(() => placeRows(layout, cardH, lastSec), [layout, cardH, lastSec]);

  // ---- what is shown, and its horizontal extent (the map is cropped to it) ----
  const edges = useMemo(() => layout.edges.filter((e) => isShown(e.to)), [layout, isShown]);
  const { offsetX, width } = useMemo(() => {
    const names = new Set<string>(layout.order.filter(isShown));
    edges.forEach((e) => e.path.forEach((n) => names.add(n)));
    let lo = Infinity;
    let hi = -Infinity;
    names.forEach((n) => {
      lo = Math.min(lo, layout.x[n] - layout.node[n].w / 2);
      hi = Math.max(hi, layout.x[n] + layout.node[n].w / 2);
    });
    const pad = 30;
    return { offsetX: pad - lo, width: hi - lo + 2 * pad };
  }, [layout, edges, isShown]);
  const height = rows.height;

  // ---- fit the width ----
  const scroller = useRef<HTMLDivElement>(null);
  const [avail, setAvail] = useState(0);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const update = () => setAvail(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const scale = avail > 0 ? Math.min(1, (avail - 4) / width) : 1;

  // ---- states ----
  const stateOf = useCallback(
    (id: string): LabMapState => (statuses ? labMapState(id, statuses) : "ready"),
    [statuses]
  );
  const nextUpId = useMemo(() => {
    if (!statuses) return null;
    const cur = sectionForLevel(layout, currentLevel ?? upToLevel);
    const order = layout.order.filter(isShown);
    return (
      order.find((id) => layout.secOf[id] === cur && stateOf(id) === "ready") ?? order.find((id) => stateOf(id) === "ready") ?? null
    );
  }, [statuses, layout, currentLevel, upToLevel, isShown, stateOf]);

  // ---- scrolling: open at a section, and name the section scrolled to ----
  const [curSec, setCurSec] = useState(0);
  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    let cur = 0;
    rows.bandY.forEach((b, i) => {
      if (b * scale <= el.scrollTop + 120) cur = i;
    });
    // Scrolled to the bottom: the last section whose heading is in view (a short
    // last section can't scroll up to the top).
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2)
      rows.bandY.forEach((b, i) => {
        if (b * scale < el.scrollTop + el.clientHeight - 80) cur = Math.max(cur, i);
      });
    setCurSec(cur);
  }, [rows, scale]);

  const openSec = Math.min(lastSec, sectionForLevel(layout, openAt ?? upToLevel));
  const pendingOpen = useRef(true);
  const openKey = `${openSec}|${lastSec}`;
  useEffect(() => {
    pendingOpen.current = true;
    // Cards finish measuring in the first few frames; after that the user owns the scroll.
    const t = window.setTimeout(() => (pendingOpen.current = false), 1200);
    return () => window.clearTimeout(t);
  }, [openKey]);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el || !pendingOpen.current || avail === 0) return;
    el.scrollTop = Math.max(0, (rows.bandY[openSec] ?? 0) * scale - 4);
    onScroll();
  }, [rows, scale, openSec, avail, onScroll, openKey]);
  const stopOpening = () => (pendingOpen.current = false);

  const jump = (i: number) => {
    pendingOpen.current = false;
    scroller.current?.scrollTo({ top: Math.max(0, rows.bandY[i] * scale - 4), behavior: "smooth" });
  };

  // ---- hover: light up a lab's lines, dim unrelated labs ----
  const [hover, setHover] = useState<string | null>(null);
  const near = useMemo(() => {
    if (!hover) return null;
    return new Set([hover, ...(LAB_BY_ID[hover]?.needs ?? []), ...layout.order.filter((id) => LAB_BY_ID[id]?.needs.includes(hover))]);
  }, [hover, layout]);

  const tap = (id: string) => {
    const lab = LAB_BY_ID[id];
    if (!lab) return;
    if (statuses && stateOf(id) === "locked") onLocked(lab, lockingNeeds(id, statuses));
    else onOpen(lab);
  };

  const here = shownSecs[Math.min(curSec, shownSecs.length - 1)];
  const shownLabs = layout.order.filter(isShown);
  const tagCount = Object.entries(layout.tags)
    .filter(([id]) => isShown(id))
    .reduce((s, [, v]) => s + v.length, 0);

  return (
    <div className={`lmap ${className ?? ""}`}>
      <div className="lmap-bar">
        {barStart}
        {here && (
          <div className="lmap-here" aria-live="polite">
            {here.title}
            <small>Math · {here.sub}</small>
          </div>
        )}
        <nav className="lmap-jump" aria-label="Jump to a level">
          {shownSecs.map((s, i) => (
            <button key={s.key} type="button" className={i === curSec ? "on" : ""} onClick={() => jump(i)}>
              {s.title}
            </button>
          ))}
        </nav>
        {barEnd && <div className="lmap-bar-end">{barEnd}</div>}
      </div>
      <div className="lmap-legend">
        {noStudent ? (
          <span>Tap a lab to open it. A line shows what a lab needs first.</span>
        ) : (
          <>
            <span>
              <i className="lmap-dot lmap-dot--done" />
              Finished
            </span>
            <span>
              <i className="lmap-dot lmap-dot--ready" />
              Ready
            </span>
            <span>
              <i className="lmap-dot lmap-dot--lock" />
              Locked
            </span>
            <span>
              <i className="lmap-dot lmap-dot--opened" />
              Opened by Mr. Lee
            </span>
            <span>Green line: that lab is finished</span>
          </>
        )}
      </div>
      <div
        className="lmap-scroller"
        ref={scroller}
        onScroll={onScroll}
        onWheel={stopOpening}
        onTouchStart={stopOpening}
        onPointerDown={stopOpening}
      >
        <div className="lmap-sizer" style={{ width: width * scale, height: height * scale }}>
          <div className="lmap-canvas" style={{ width, height, transform: `scale(${scale})` }}>
            {shownSecs.map((s, i) => {
              const top = rows.bandY[i];
              const bottom = i + 1 < shownSecs.length ? rows.bandY[i + 1] : height;
              const n = shownLabs.filter((id) => layout.secOf[id] === i).length;
              return (
                <div key={s.key}>
                  <div className={`lmap-secbg${i % 2 ? " alt" : ""}`} style={{ top, height: bottom - top - 4 }} />
                  <div className="lmap-band" style={{ top, height: 64 }}>
                    <span className="lmap-band-t">{s.title}</span>
                    <span className="lmap-band-s">
                      {s.sub} · {n === 1 ? "1 lab" : `${n} labs`}
                    </span>
                    <hr />
                  </div>
                </div>
              );
            })}
            <svg className="lmap-lines" width={width} height={height} aria-hidden="true">
              <g transform={`translate(${offsetX},0)`}>
                {edges.map((e) => {
                  const { d, arrow } = edgePath(layout, rows, e, cardH);
                  const met = noStudent || !!statuses?.[e.from]?.finished;
                  const lit = hover ? e.from === hover || e.to === hover : null;
                  const cls = `lmap-line${met ? " met" : ""}${lit === true ? " lit" : lit === false ? " faded" : ""}`;
                  return (
                    <g key={`${e.from}>${e.to}`} className={cls} data-edge={`${e.from}>${e.to}`}>
                      <path d={d} />
                      <path d={arrow} />
                    </g>
                  );
                })}
              </g>
            </svg>
            {shownLabs.map((id) => {
              const lab = LAB_BY_ID[id];
              const L = layout.node[id].layer;
              const st = stateOf(id);
              const isNext = id === nextUpId;
              const unmet = st === "locked" && statuses ? lockingNeeds(id, statuses) : [];
              const tags = layout.tags[id] ?? [];
              const dim = near && !near.has(id);
              return (
                <div
                  key={id}
                  ref={(el) => {
                    if (el) cardEls.current.set(id, el);
                    else cardEls.current.delete(id);
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${lab.level} ${lab.label}${noStudent ? "" : `, ${st === "locked" ? "locked" : st}`}`}
                  className={`lmap-lab lmap-lab--${noStudent ? "plain" : st}${isNext ? " next" : ""}${dim ? " dim" : ""}`}
                  style={{ left: layout.x[id] + offsetX - CARD_W / 2, top: rows.rowY[L] + cardTopOffset(layout, id), width: CARD_W, minHeight: CARD_H }}
                  onClick={() => tap(id)}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      tap(id);
                    }
                  }}
                  // Mouse only: on an iPad a tap would leave the map dimmed.
                  onPointerEnter={(ev) => ev.pointerType === "mouse" && setHover(id)}
                  onPointerLeave={(ev) => ev.pointerType === "mouse" && setHover(null)}
                >
                  <span className="lmap-lv">{lab.level}</span>
                  <h4>{lab.label}</h4>
                  {!noStudent && <StateBadge state={st} next={isNext} />}
                  {unmet.length > 0 && (
                    <div className="lmap-needs">
                      Finish{" "}
                      {unmet.map((n, k) => (
                        <span key={n.id}>
                          {k > 0 && ", "}
                          <b>{needName(n, lab)}</b>
                        </span>
                      ))}{" "}
                      first.
                    </div>
                  )}
                  {tags.length > 0 && (
                    <div className="lmap-chips">
                      {tags.map((t) => {
                        const need = LAB_BY_ID[t];
                        const done = noStudent || !!statuses?.[t]?.finished;
                        return (
                          <span key={t} className={`lmap-chip ${done ? "ok" : "no"}`}>
                            {need.level} {need.label}
                            {noStudent ? "" : done ? " ✓" : " ✗"}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        {footer}
      </div>
      {showStats && (
        <div className="lmap-stat">
          <span>
            Showing <b>{shownSecs.length}</b> sections · <b>{shownLabs.length}</b> labs
          </span>
          <span>
            Line crossings on the full map: <b>{layout.crossingsAfter}</b> after the layout step (<b>{layout.crossingsBefore}</b> in
            plain list order)
          </span>
          <span>
            <b>{tagCount}</b> needs from 2+ levels up shown as tags
          </span>
        </div>
      )}
    </div>
  );
}

function StateBadge({ state, next }: { state: LabMapState; next: boolean }) {
  if (state === "finished") return <span className="lmap-badge b-done">✓ Finished</span>;
  if (state === "locked") return <span className="lmap-badge b-lock">🔒 Locked</span>;
  if (state === "opened") return <span className="lmap-badge b-opened">🔓 Opened by Mr. Lee</span>;
  return next ? <span className="lmap-badge b-next">★ Next up</span> : <span className="lmap-badge b-ready">Ready</span>;
}
