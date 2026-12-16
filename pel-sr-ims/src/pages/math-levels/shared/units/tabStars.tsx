/**
 * Stars on the Practice tabs (Mr. Lee, 2026-12-16, all labs; approved mockup:
 * _planning/reviews/TabStars_2026-12-16/mockup).
 *
 *   - Each kind of problem on a tab shows two small stars, one per clean Mixed
 *     solve of that kind (BUCKET_CLEAN_GOAL = 2). Outline = not yet. They sit
 *     beside the tab name; a tab with 2 or 3 kinds shows one pair per kind.
 *   - A tab with COUNT_AT (4) or more kinds shows one star and "kinds done/kinds"
 *     instead, e.g. "☆ 3/8" (★ once every kind is done); the pop-up has every
 *     pair (Mr. Lee 2026-12-16: 97 tabs hold 2–8 kinds, up to 16 stars).
 *   - Stars still come ONLY from Mixed, and Mixed stays random. These stars show
 *     the same saved counts the 5-star row is built from (bucketCleanCounts).
 *   - Tapping a tab's stars opens a small pop-up naming each kind.
 *   - Units with no requiredBuckets show no tab stars.
 *
 * Every lab shell's Practice bar uses <PracticeTypePicker> in place of a bare
 * <Segmented>. The look is in shared/styles/lab-base.css (`.tab-star`).
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { BUCKET_CLEAN_GOAL, bucketClean, type UnitProgress } from "../../../../hooks/useModuleProgress";
import { Segmented } from "../engine/controls";
import { MathText } from "../components/MathText";
import { ReadAloud } from "../tts/ReadAloud";
import { unitKinds, type KindSource, type UnitKind } from "./unitKinds";

/** Clean solves that count toward one kind's pair (0, 1 or 2). */
export const kindStars = (p: UnitProgress | undefined, bucket: string): number => Math.min(BUCKET_CLEAN_GOAL, bucketClean(p, bucket));

/** A tab with this many kinds or more shows a count, not pairs. */
export const COUNT_AT = 4;

/** "★ 3/8" for a crowded tab: kinds with both stars / kinds on the tab. */
function TabStarCount({ done, total }: { done: number; total: number }) {
  const prev = useRef(done);
  const [pop, setPop] = useState(false);
  useEffect(() => {
    if (done > prev.current) {
      setPop(true);
      const t = setTimeout(() => setPop(false), 900);
      prev.current = done;
      return () => clearTimeout(t);
    }
    prev.current = done;
  }, [done]);
  const all = done >= total;
  return (
    <span className="tab-star-count" aria-hidden="true">
      <span className={`tab-star ${all ? "on" : "off"}${pop ? " pop" : ""}`}>{all ? "★" : "☆"}</span>
      {done}/{total}
    </span>
  );
}

/** One kind's pair of small stars. The star that just filled pops. */
export function TabStarPair({ n }: { n: number }) {
  const prev = useRef(n);
  const [pop, setPop] = useState<number | null>(null);
  useEffect(() => {
    if (n > prev.current) {
      setPop(n - 1);
      const t = setTimeout(() => setPop(null), 900);
      prev.current = n;
      return () => clearTimeout(t);
    }
    prev.current = n;
  }, [n]);
  return (
    <span className="tab-star-pair" aria-hidden="true">
      {Array.from({ length: BUCKET_CLEAN_GOAL }, (_, i) => (
        <span key={i} className={`tab-star ${i < n ? "on" : "off"}${pop === i ? " pop" : ""}`}>
          {i < n ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}

type TypeValue = "mix" | number;

export function PracticeTypePicker({
  unit,
  progress,
  value,
  onChange,
  disabled,
  mixLabel = "Mixed",
  hideTab,
}: {
  unit: KindSource & { id: string };
  progress: UnitProgress | undefined;
  value: TypeValue;
  onChange: (v: TypeValue) => void;
  disabled?: boolean;
  /** The Mixed tab's name ("All types" in the MG10 labs). */
  mixLabel?: string;
  /** Tabs to leave out (e.g. kinds not unlocked yet). */
  hideTab?: (tabIndex: number) => boolean;
}) {
  const kinds = useMemo(() => unitKinds(unit), [unit]);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pop, setPop] = useState<{ tab: number; left: number; top: number } | null>(null);

  useEffect(() => setPop(null), [unit.id]);
  useEffect(() => {
    if (!pop) return;
    const close = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest?.(".tab-stars-pop, .tab-stars")) setPop(null);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setPop(null);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [pop]);

  const openPop = (tab: number, el: HTMLElement) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const w = wrap.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const left = Math.max(0, Math.min(r.left - w.left, w.width - 260));
    setPop((cur) => (cur?.tab === tab ? null : { tab, left, top: r.bottom - w.top + 6 }));
  };

  type TabOption = { id: string; label: string; after?: ReactNode; ariaLabel?: string };
  const tabOption = (p: KindSource["problems"][number], i: number): TabOption => {
    const ks = kinds.filter((k) => k.tabIndex === i);
    if (ks.length === 0) return { id: String(i), label: p.label };
    const got = ks.reduce((a, k) => a + kindStars(progress, k.bucket), 0);
    const total = ks.length * BUCKET_CLEAN_GOAL;
    const counted = ks.length >= COUNT_AT;
    const kindsDone = ks.filter((k) => kindStars(progress, k.bucket) >= BUCKET_CLEAN_GOAL).length;
    return {
      id: String(i),
      label: p.label,
      ariaLabel: counted ? `${p.label}, ${kindsDone} of ${ks.length} kinds done` : `${p.label}, ${got} of ${total} stars`,
      after: (
        <span
          className="tab-stars"
          title="Which stars are these?"
          onClick={(e) => {
            // Tapping the stars opens the names; it doesn't switch tabs.
            e.stopPropagation();
            openPop(i, e.currentTarget);
          }}
        >
          {counted ? (
            <TabStarCount done={kindsDone} total={ks.length} />
          ) : (
            ks.map((k) => <TabStarPair key={k.bucket} n={kindStars(progress, k.bucket)} />)
          )}
        </span>
      ),
    };
  };
  const options: TabOption[] = [
    { id: "mix", label: mixLabel },
    ...unit.problems.flatMap((p, i) => (hideTab?.(i) ? [] : [tabOption(p, i)])),
  ];

  const popKinds: UnitKind[] = pop ? kinds.filter((k) => k.tabIndex === pop.tab) : [];
  return (
    <div className="tab-stars-wrap" ref={wrapRef}>
      <Segmented
        label="Problem type"
        value={value === "mix" ? "mix" : String(value)}
        onChange={(id) => onChange(id === "mix" ? "mix" : Number(id))}
        disabled={disabled}
        options={options}
      />
      {pop && popKinds.length > 0 && (
        // The frame is a plain box: a read-aloud block sets its own position, so it sits inside.
        <div className="tab-stars-pop" role="dialog" aria-label="Stars for this tab" style={{ left: pop.left, top: pop.top }}>
          <button type="button" className="tab-stars-pop-x" aria-label="Close" onClick={() => setPop(null)}>
            ×
          </button>
          <ReadAloud>
            {popKinds.length === 1 ? (
              <div className="tab-stars-pop-row tab-stars-pop-title">
                <span>
                  <MathText>{unit.problems[pop.tab].label}</MathText>
                </span>
                <TabStarPair n={kindStars(progress, popKinds[0].bucket)} />
              </div>
            ) : (
              <>
                <div className="tab-stars-pop-title">
                  <MathText>{unit.problems[pop.tab].label}</MathText>
                </div>
                {popKinds.map((k) => (
                  <div key={k.bucket} className="tab-stars-pop-row">
                    <span>
                      <MathText>{k.name}</MathText>
                    </span>
                    <TabStarPair n={kindStars(progress, k.bucket)} />
                  </div>
                ))}
              </>
            )}
            <p className="muted small">Each ★ is a Mixed problem you solved with no help.</p>
          </ReadAloud>
        </div>
      )}
    </div>
  );
}
