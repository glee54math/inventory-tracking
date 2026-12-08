import { shuffle } from "../lib/math";

/*
 * Fact Warm-up (Mr. Lee 2026-12-06, MG7 Multiplication Foundations decision 10:
 * strategy steps every time in the units; memorizing facts is its own timed
 * drill beside them). Spec: _planning/reviews/MG7_MultiplicationFoundationsLab/
 * fact-warmup-spec.md. Shared so Division can use it for ÷ later; only
 * Multiplication turns it on now. No stars: a warm-up never changes progress,
 * mastery or Test scores (Honest stars).
 *
 * This file is plain logic: which facts to draw, the record saved per warm-up,
 * the local cache of the last 5, and the report's fact colors.
 */

/** A fact is "known" when it is right on the first try, faster than this, in each of its last 2 showings. */
export const FACT_KNOWN_MS = 3000;
/** Facts in one warm-up. */
export const WARMUP_COUNT = 10;
/** Wrong tries before the answer is shown. */
export const WARMUP_MAX_WRONG = 3;

/**
 * The operation (Mr. Lee 2026-12-06, Division answers: a ÷ warm-up and report
 * follow in Division). × now; ÷ is ready in the logic here but not turned on.
 * A ÷ item is shown as a ÷ b (a = the total, b = the divisor); its `fact` is
 * the matching × fact, so both operations share one fact grid.
 */
export type WarmupOp = "×" | "÷";
export const WARMUP_OPS: WarmupOp[] = ["×", "÷"];

/** The answer to a shown item. */
export const opAnswer = (op: WarmupOp, a: number, b: number) => (op === "÷" ? a / b : a * b);
/** "7 × 8" / "56 ÷ 8" */
export const opText = (op: WarmupOp, a: number, b: number) => `${a} ${op} ${b}`;
/** The order-free × fact behind a shown item. */
export const factOf = (op: WarmupOp, a: number, b: number) => (op === "÷" ? factKey(a / b, b) : factKey(a, b));

export interface WarmupItem {
  /** As shown. */
  a: number;
  b: number;
  /** Order-free key, small first: "6x8". */
  fact: string;
  /** 1 = right on the first try; 4 = shown after 3 wrong tries. */
  tries: number;
  /** false = the answer was shown. */
  right: boolean;
  /** Time on this fact (from showing to the right answer or the reveal). */
  ms: number;
  /** Wrong answers typed, in order. */
  typed: number[];
}

export interface WarmupRecord {
  op: WarmupOp;
  totalMs: number;
  /** false = the student closed it before the end. */
  finished: boolean;
  /** The clock paused at least once (the tab was hidden). */
  paused?: boolean;
  items: WarmupItem[];
}

/** A saved warm-up with its time (the local cache and the report). */
export interface DatedWarmup {
  at: number;
  rec: WarmupRecord;
}

export const factKey = (a: number, b: number) => `${Math.min(a, b)}x${Math.max(a, b)}`;
export const parseFact = (key: string): [number, number] => key.split("x").map(Number) as [number, number];

/**
 * The facts a student may get: every a × b (0–10) with a factor in `groups`
 * (e.g. [0, 1, 2, 5, 10]), plus `extra` facts (squares and their neighbors).
 */
export function factPool(groups: number[], extra: [number, number][] = []): string[] {
  const keys = new Set<string>();
  for (const g of groups) for (let b = 0; b <= 10; b++) keys.add(factKey(g, b));
  for (const [a, b] of extra) keys.add(factKey(a, b));
  return [...keys];
}

/** A fact to work on in a warm-up: missed, needed 2+ tries, or slow. */
export const needsWork = (it: WarmupItem) => !it.right || it.tries > 1 || it.ms >= FACT_KNOWN_MS;

/**
 * Draw a warm-up: no repeats, both orders. Facts missed or slow in the last
 * warm-ups come first (up to 4), then random facts from the pool.
 */
export function drawWarmup(pool: string[], recent: DatedWarmup[], count = WARMUP_COUNT, op: WarmupOp = "×"): { a: number; b: number }[] {
  const inPool = new Set(pool);
  const back: string[] = [];
  for (const w of [...recent].sort((x, y) => y.at - x.at)) {
    for (const it of w.rec.items) if (needsWork(it) && inPool.has(it.fact) && !back.includes(it.fact)) back.push(it.fact);
    if (back.length >= 4) break;
  }
  const picked = back.slice(0, Math.min(4, count));
  // Facts with a 0 or a 1 are quick: most draws have at most one of them.
  const rest = shuffle(pool.filter((k) => !picked.includes(k)));
  const quick = (k: string) => /^(0|1)x/.test(k);
  const ordered = [...rest.filter((k) => !quick(k)), ...rest.filter(quick)];
  const firstQuick = rest.find(quick);
  if (firstQuick && Math.random() < 0.5) ordered.unshift(firstQuick);
  for (const k of ordered) {
    if (picked.length >= count) break;
    if (!picked.includes(k)) picked.push(k);
  }
  return shuffle(picked).map((k) => {
    let [x, y] = parseFact(k);
    if (Math.random() < 0.5) [x, y] = [y, x];
    // ÷: the total ÷ one factor (never ÷ 0).
    if (op === "÷") return y === 0 ? { a: x * y, b: x || 1 } : { a: x * y, b: y };
    return { a: x, b: y };
  });
}

/**
 * "8 of 10 right on the first try" and the facts to work on: the misses (or 2+
 * tries), then every fact at or over FACT_KNOWN_MS, slowest first. Empty when
 * every fact was right on the first try and fast (round 1, C1-26; lead's call
 * with Mr. Lee away: no fixed "slowest 2").
 */
export function warmupSummary(rec: WarmupRecord): { firstTry: number; workOn: WarmupItem[] } {
  const firstTry = rec.items.filter((it) => it.right && it.tries === 1).length;
  const missed = rec.items.filter((it) => !it.right || it.tries > 1);
  const slow = rec.items.filter((it) => !missed.includes(it) && it.ms >= FACT_KNOWN_MS).sort((x, y) => y.ms - x.ms);
  return { firstTry, workOn: [...missed, ...slow] };
}

/** The best finished total time, or null. */
export const bestTime = (list: DatedWarmup[]) => {
  const t = list.filter((w) => w.rec.finished).map((w) => w.rec.totalMs);
  return t.length ? Math.min(...t) : null;
};

/** "1:05" or "42 s" */
export function clock(ms: number): string {
  const s = Math.floor(ms / 1000);
  return s < 60 ? `${s} s` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * A time in words for the student's cards (round 1, E1-18: the voice reads
 * "42 s" as "42 ess" and "1:05" as a time of day): "42 seconds", "1 second",
 * "1 minute 5 seconds", "2 minutes". The teacher report keeps `clock`.
 */
export function clockWords(ms: number): string {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const r = s % 60;
  const sec = `${r} ${r === 1 ? "second" : "seconds"}`;
  if (!m) return sec;
  const min = `${m} ${m === 1 ? "minute" : "minutes"}`;
  return r ? `${min} ${sec}` : min;
}

// ---------------------------------------------------------------------------
// Local cache: the last 5 warm-ups (so "missed facts come back" and "best
// time" work offline, like useModuleProgress's local copy).
// ---------------------------------------------------------------------------

const cacheKey = (moduleId: string, student: string, op: WarmupOp) => `mathlab.factWarmup.${moduleId}.${student}${op === "÷" ? ".div" : ""}`;

export function loadLocalWarmups(moduleId: string, student: string, op: WarmupOp = "×"): DatedWarmup[] {
  try {
    const raw = localStorage.getItem(cacheKey(moduleId, student, op));
    const list = raw ? (JSON.parse(raw) as DatedWarmup[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveLocalWarmup(moduleId: string, student: string, rec: WarmupRecord): DatedWarmup[] {
  const list = [...loadLocalWarmups(moduleId, student, rec.op), { at: Date.now(), rec }].slice(-5);
  try {
    localStorage.setItem(cacheKey(moduleId, student, rec.op), JSON.stringify(list));
  } catch {
    /* storage full or blocked: the warm-up still works */
  }
  return list;
}

// ---------------------------------------------------------------------------
// The report's fact colors (Mr. Lee's board, pages/admin-fact-warmups/).
// ---------------------------------------------------------------------------

/** known = green, getting = yellow, work = red, none = grey (not seen yet). */
export type FactState = "known" | "getting" | "work" | "none";

export interface FactSeen {
  at: number;
  op: WarmupOp;
  a: number;
  b: number;
  tries: number;
  right: boolean;
  ms: number;
  typed: number[];
}

/** Every showing of each fact, oldest first (pass one operation's warm-ups). */
export function factHistory(list: DatedWarmup[]): Map<string, FactSeen[]> {
  const out = new Map<string, FactSeen[]>();
  for (const w of [...list].sort((x, y) => x.at - y.at))
    for (const it of w.rec.items) {
      const h = out.get(it.fact) ?? [];
      h.push({ at: w.at, op: w.rec.op ?? "×", a: it.a, b: it.b, tries: it.tries, right: it.right, ms: it.ms, typed: it.typed });
      out.set(it.fact, h);
    }
  return out;
}

/**
 * A fact's color from its showings:
 *   red: missed or 2+ tries in its last showing;
 *   green: right on the first try, under FACT_KNOWN_MS, in each of its last 2 showings;
 *   yellow: right on the first try, but slow or seen only once;
 *   grey: not seen.
 */
export function factState(seen: FactSeen[] | undefined): FactState {
  if (!seen?.length) return "none";
  const last = seen[seen.length - 1];
  if (!last.right || last.tries > 1) return "work";
  const two = seen.slice(-2);
  if (two.length === 2 && two.every((s) => s.right && s.tries === 1 && s.ms < FACT_KNOWN_MS)) return "known";
  return "getting";
}

/** Facts known out of 100 (ordered cells 1–10 × 1–10, so 6 × 8 and 8 × 6 both count). */
export function factsKnown(hist: Map<string, FactSeen[]>): number {
  let n = 0;
  for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) if (factState(hist.get(factKey(a, b))) === "known") n++;
  return n;
}
