import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { customStep, type CustomStep } from "../../shared/engine/types";
import { ReadAloud } from "../../shared/tts/ReadAloud";
import { clearLookHere, lookHere } from "../../shared/lib/lookHere";
import { useWatchMissLock } from "../../shared/anim/watchFirst";
import { sayText } from "../../shared/tts/speechEngine";
import { useTtsEnabled } from "../../shared/tts/ttsContext";
import { QuestionHead } from "../../shared/components/KCheck";
import type { ExploreTarget } from "../../shared/components/CfuPointers";
import { factorCount, factorList, factorPairs, pairCount, placeHint, plural, primeStopAt, randInt, smallFactor, stopAt } from "./lib/fmLogic";

/*
 * MG8 Factors, Multiples & Patterns: the factor-pair list, redesigned (Mr. Lee 2026-12-16/17,
 * stop-mockup + stop-mockup-v2 answers in _planning/reviews/MG8_FactorsMultiplesAndPatternsLab).
 *
 * The old board had three signs (✓ ✗ 🛑) and marked true lines wrong past "the stop" (60: 8 ✗, 9 ✗
 * and 10 × 6 = 60 are all true). Now:
 *   - Only ✓ and ✗. On ✓ the student types the other number. After Check the line shows the
 *     division ("60 ÷ 7 = 8 R 4"); the student never types it (Q4 "shown").
 *   - The student ends the list with "I found them all ✋" (Q1 "student"). It is right once every
 *     pair is found: stopping right at the last pair is fine (60: after Try 6; 94: after Try 2), with
 *     nothing more shown. Too early ("Not yet") is a miss.
 *   - Lines from the stop on (the other number already tried) are never wrong and cost no star (Q2).
 *     Their note says "7 is less than 8. You already tried 7." and the ✋ button glows, from the stop
 *     line itself (round 5, C5-08; it was one line late). The board ends
 *     itself on the first turned-around pair (60: 10 × 6) or 3 lines past the stop.
 *   - Then "n has ☐ factor pairs" and All factors: typed in order in boxes that grow (2 to start,
 *     one more each time the last is filled, up to the number of factors + 2). When the filled boxes
 *     reach the number of factors, "Leave extra boxes blank." pops up and Check glows (Q3). On a Test
 *     the tip shows from the start, with no glow, so it says nothing about the count (round 5, E5-04).
 *   - The prime list (Unit 3) is the same board, from Try 1 (1 × n) with the same ✋ button (Mr. Lee
 *     2026-12-17). A prime may be called any time after Try 1, to reward knowing a prime; a composite
 *     ends itself on its first factor besides 1, and ✋ before that is "Not yet". Then "So is n prime
 *     or composite?" is asked on the board.
 *   - No number line here: it stays in Explore (Mr. Lee Q3).
 *
 * Three uses: "check" (Explore's Check: own help ladder and Look here), "practice" (a custom step
 * with `selfHelp`: the widget shows its own help, the engine counts the misses for stars and
 * "Try one like it"), and "test" (no help: the student builds it and taps Done; `grade` checks it).
 * Help ladder on every part: the 1st miss says what is off (and Look here in the Check), the 2nd
 * miss on the same part gives Show me, which fills it in.
 */

export type ListMode = "pairs" | "prime";
export type ListUse = "practice" | "check" | "test";
type Sign = "y" | "n" | "";

interface Line {
  d: number;
  sign: Sign;
  other: string;
  tries: number;
  done: boolean;
  /** Filled in by Show me. */
  shown: boolean;
  msg: string;
  showOpen: boolean;
}

type End =
  | { how: "hand" } // ✋, right
  | { how: "turned"; d: number; q: number } // the first turned-around pair
  | { how: "cap" } // 3 lines past the stop
  | { how: "factor"; d: number; q: number }; // prime list: a factor (composite)

/** "60 ÷ 7 = 8 R 4", or "60 ÷ 6 = 10" (never R 0). */
export const divText = (n: number, d: number) => {
  const q = Math.floor(n / d);
  const r = n % d;
  return r ? `${n} ÷ ${d} = ${q} R ${r}` : `${n} ÷ ${d} = ${q}`;
};
/** The stop: the first try whose other number was already tried, or a square's middle pair (fmLogic D1). */
export const stopOf = (n: number, mode: ListMode) => (mode === "prime" ? primeStopAt(n) : stopAt(n));
/** The small number of the last factor pair (60: 6, for 6 × 10). ✋ is right from here on. */
export const lastPairOf = (n: number) => {
  const ps = factorPairs(n);
  return ps[ps.length - 1][0];
};
/** The lowest try ✋ is right after. */
const readyAt = (n: number, mode: ListMode) => (mode === "prime" ? (smallFactor(n) < n ? Infinity : 1) : lastPairOf(n));
const newLine = (d: number): Line => ({ d, sign: "", other: "", tries: 0, done: false, shown: false, msg: "", showOpen: false });
const PAST_CAP = 3;

/** Why a typed factor list is off, and which box / which Try line to point at. Null: right. */
function listWhy(n: number, boxes: string[], tried: number[]): { msg: string; bad: number[]; row?: number } | null {
  const fs = factorList(n);
  const vals = boxes.map((b) => (b === "" ? null : Number(b)));
  const typed = vals.filter((v): v is number => v !== null);
  const at = (v: number, from = 0) => vals.findIndex((x, i) => i >= from && x === v);
  // The Try line a factor comes from (60: 10 comes from Try 6), if the student wrote it.
  const rowOf = (f: number) => {
    const d = Math.min(f, n / f);
    return tried.includes(d) ? d : undefined;
  };
  const bad = typed.find((v) => v === 0 || n % v !== 0);
  if (bad !== undefined) return { msg: `${bad} is not a factor of ${n}. ${n} ÷ ${bad} has something left over.`, bad: [at(bad)], row: tried.includes(bad) ? bad : undefined };
  const twice = typed.find((v, i) => typed.indexOf(v) !== i);
  if (twice !== undefined)
    return { msg: twice * twice === n ? `${twice} × ${twice} uses ${twice} twice. Write ${twice} only once.` : `${twice} is written twice. Write each factor only once.`, bad: [at(twice, at(twice) + 1)] };
  if (!typed.includes(1)) return { msg: `Start with 1. 1 × ${n} = ${n}, so 1 is a factor.`, bad: [], row: rowOf(1) };
  const outAt = typed.findIndex((v, i) => i > 0 && typed[i - 1] > v);
  if (outAt >= 0) {
    const a = typed[outAt - 1];
    const b = typed[outAt];
    return { msg: a === n ? `Write them from smallest to biggest. ${n} goes last.` : `Write them from smallest to biggest. ${b} comes before ${a}.`, bad: [at(a), at(b)] };
  }
  const missing = fs.filter((f) => !typed.includes(f));
  if (missing.length) {
    const small = fs.filter((f) => f * f <= n);
    if (typed.every((v) => small.includes(v)) && missing.every((m) => !small.includes(m)))
      return { msg: `You wrote the tries. Now add the other numbers. Each check ✓ line gives two factors.`, bad: [] };
    if (missing.length === 1 && missing[0] === n) return { msg: `End with ${n}. 1 × ${n} = ${n}, so ${n} is a factor.`, bad: [], row: rowOf(1) };
    const m = missing[0];
    const before = typed.filter((v) => v < m).pop();
    const after = typed.find((v) => v > m);
    return {
      msg: before !== undefined && after !== undefined ? `A factor is missing between ${before} and ${after}. Each check ✓ line gives two factors.` : `${n} has more factors. Look at each check ✓ line. Each one gives two factors.`,
      bad: [],
      row: rowOf(m),
    };
  }
  const lastFilled = vals.map((v) => v !== null).lastIndexOf(true);
  if (vals.some((v, i) => v === null && i < lastFilled)) return { msg: "Write the factors in the first boxes, with no empty box between them.", bad: [] };
  return null;
}

/** What a finished list hands over (Test: graded by `gradeList`; Practice and the Check: just "done"). */
interface Built {
  l: [number, Sign, string][];
  end: boolean;
  c: string;
  f: string[];
}
const parseBuilt = (raw?: string): Built | null => {
  if (!raw) return null;
  try {
    const b = JSON.parse(raw) as Built;
    return Array.isArray(b.l) && Array.isArray(b.f) ? b : null;
  } catch {
    return null;
  }
};

/** Test grading: every line true, the list reaches the last pair, the count, and every factor in order. */
export function gradeList(n: number, raw?: string): boolean {
  const b = parseBuilt(raw);
  if (!b || !b.end) return false;
  const lines = b.l.filter(([, s]) => s !== "");
  if (!lines.length) return false;
  for (let i = 0; i < lines.length; i++) {
    const [d, s, o] = lines[i];
    if (d !== i + 1) return false;
    const isF = n % d === 0;
    if ((s === "y") !== isF) return false;
    if (isF && Number(o) !== n / d) return false;
  }
  if (lines[lines.length - 1][0] < lastPairOf(n)) return false;
  if (Number(b.c) !== pairCount(n)) return false;
  const fs = factorList(n);
  const typed = b.f.filter((v) => v.trim() !== "").map(Number);
  const lastFilled = b.f.map((v) => v.trim() !== "").lastIndexOf(true);
  if (b.f.some((v, i) => v.trim() === "" && i < lastFilled)) return false;
  return typed.length === fs.length && typed.every((v, k) => v === fs[k]);
}

/** The Test review: what the student built, in words. */
export function builtText(n: number, raw?: string): string {
  const b = parseBuilt(raw);
  if (!b) return "(blank)";
  const out = b.l
    .filter(([, s]) => s !== "")
    .map(([d, s, o]) => (s === "y" ? `Try ${d}. Check ✓ ${d} × ${o || "☐"} = ${n}.` : `Try ${d}. Cross ✗.`));
  if (b.end) out.push("I found them all.");
  out.push(`${n} has ${b.c || "☐"} factor ${b.c === "1" ? "pair" : "pairs"}.`);
  out.push(`All factors: ${b.f.filter((v) => v.trim() !== "").join(", ") || "☐"}.`);
  return out.join(" ");
}

/** The right list, in words (the Test review's "Correct answer"; Practice's explain). */
export const listAnswer = (n: number) => `${factorPairs(n).map(([a, b]) => `${a} × ${b}`).join(", ")}. ${n} has ${plural(pairCount(n), "factor pair", "factor pairs")}. All factors: ${factorList(n).join(", ")}.`;

export interface ListLooks {
  line?: ExploreTarget;
  stop?: ExploreTarget;
  count?: ExploreTarget;
}

/**
 * The board. `onMiss`: a wrong try (Practice: counted by the engine). `onFinish`: the list (and, for
 * pairs, the count and All factors) is done; a Test hands over what was built.
 */
export function FactorListBoard({
  n,
  mode,
  use,
  looks,
  prev,
  onMiss,
  onFinish,
}: {
  n: number;
  mode: ListMode;
  use: ListUse;
  looks?: ListLooks;
  prev?: string;
  onMiss?: () => void;
  onFinish: (built?: string) => void;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const test = use === "test";
  const stop = stopOf(n, mode);
  const nf = factorCount(n);
  const [maxBoxes] = useState(() => nf + (test ? randInt(2, 4) : 2));
  const saved = test ? parseBuilt(prev) : null;
  const [lines, setLines] = useState<Line[]>(() =>
    saved && saved.l.length ? saved.l.map(([d, s, o]) => ({ ...newLine(d), sign: s, other: o })) : [newLine(1)]
  );
  const [end, setEnd] = useState<End | null>(() => (saved?.end ? { how: "hand" } : null));
  const [handTries, setHandTries] = useState(0);
  const [handMsg, setHandMsg] = useState<{ text: string; show: boolean } | null>(null);
  const [count, setCount] = useState(saved?.c ?? "");
  const [countTries, setCountTries] = useState(0);
  const [countMsg, setCountMsg] = useState<string | null>(null);
  const [countDone, setCountDone] = useState(false);
  const [countShown, setCountShown] = useState(false);
  const [boxes, setBoxes] = useState<string[]>(() => (saved?.f.length ? saved.f : ["", ""]));
  const [listTries, setListTries] = useState(0);
  const [listMsg, setListMsg] = useState<string | null>(null);
  const [listBad, setListBad] = useState<number[]>([]);
  const [listDone, setListDone] = useState(false);
  const [listShown, setListShown] = useState(false);
  const [lookRow, setLookRow] = useState<number | null>(null);
  /** After a Show me on All factors: the student taps "Got it" before the step ends (as the engine's Show me). */
  const [listAck, setListAck] = useState(false);
  /** The prime list: "So is n prime or composite?" on the board, so the list stays in sight. */
  const [kindPick, setKindPick] = useState<"" | "prime" | "composite">("");
  const [kindTries, setKindTries] = useState(0);
  const [kindMsg, setKindMsg] = useState<string | null>(null);
  const missLock = useWatchMissLock();
  const tts = useTtsEnabled();
  const lit = useRef<string | null>(null);
  const finished = useRef(false);
  /** The Check only: the Explore spot the last miss points at ("👀 Look here" button). */
  const [lookAt, setLookAt] = useState<ExploreTarget | null>(null);

  useEffect(() => () => {
    if (lit.current) clearLookHere(lit.current);
  }, []);

  const miss = () => onMiss?.();
  /** The Check only: point at the Explore spot (skip-then-miss lock, as every Check). */
  const look = (t?: ExploreTarget) => {
    if (use !== "check" || !t) return;
    setLookAt(t);
    if (missLock()) {
      lit.current = t.target;
      lookHere(t.target);
    }
  };
  const rowSpot = (d: number) => `fl-${uid}-${d}`;
  /** Outline a Try line on this board (factor-list help). */
  const pointRow = (d?: number) => {
    setLookRow(d ?? null);
    if (d !== undefined) requestAnimationFrame(() => document.querySelector(`[data-fl-row="${rowSpot(d)}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  };

  const lastDone = [...lines].reverse().find((l) => l.done);
  // Round 5, C5-08: from the stop line itself (the other number is less than the try), not one line
  // later. A square's middle pair (7 × 7) is not "less than", and a turned pair ends the board.
  const pastStop = !!lastDone && lastDone.d >= stop && Math.floor(n / lastDone.d) < lastDone.d;

  const finish = (built?: string) => {
    if (finished.current) return;
    finished.current = true;
    if (lit.current) clearLookHere(lit.current);
    onFinish(built);
  };

  // ------------------------------------------------------------------ lines
  const patchLine = (i: number, p: Partial<Line>) => setLines((ls) => ls.map((l, k) => (k === i ? { ...l, ...p } : l)));

  /** After a line is done (Practice / Check): end the board, or open the next line. */
  const afterLine = (l: Line) => {
    const q = Math.floor(n / l.d);
    const isF = n % l.d === 0;
    if (mode === "prime" && isF && l.d > 1) return setEnd({ how: "factor", d: l.d, q });
    if (mode === "pairs" && isF && q < l.d) return setEnd({ how: "turned", d: l.d, q });
    if (l.d >= stop + PAST_CAP) return setEnd({ how: "cap" });
    setLines((ls) => [...ls, newLine(l.d + 1)]);
  };

  const checkLine = (i: number) => {
    const l = lines[i];
    const { d } = l;
    const q = Math.floor(n / d);
    const isF = n % d === 0;
    const past = q > 10 && d > 1 ? ` ${placeHint(n, d)}` : "";
    if (!l.sign) return patchLine(i, { msg: "Tap check ✓ or cross ✗." });
    if (l.sign === "y" && l.other === "") return patchLine(i, { msg: `Type the other number: ${d} × ☐ = ${n}.` });
    let msg: string | null = null;
    if ((l.sign === "y") !== isF) msg = `Find ${n} ÷ ${d}. Is anything left over?${past}`;
    else if (isF && Number(l.other) !== q) {
      const v = Number(l.other);
      msg = `${d} × ${v} = ${d * v}. That is ${d * v > n ? "more" : "less"} than ${n}. How many groups of ${d} make ${n}?${past}`;
    }
    if (msg) {
      miss();
      patchLine(i, { tries: l.tries + 1, msg });
      if (l.tries === 0) look(looks?.line);
      return;
    }
    const done = { ...l, done: true, msg: "" };
    patchLine(i, { done: true, msg: "" });
    setHandMsg(null);
    afterLine(done);
  };

  const showLine = (i: number) => {
    const l = lines[i];
    const { d } = l;
    const q = Math.floor(n / d);
    const isF = n % d === 0;
    const text = isF ? `${d} × ${q} = ${n}. Nothing is left over, so ${d} is a factor. Check ✓.` : `${divText(n, d)}. Something is left over, so ${d} is not a factor. Cross ✗.`;
    const done: Line = { ...l, sign: isF ? "y" : "n", other: isF ? String(q) : "", done: true, shown: true, showOpen: true, msg: text };
    setLines((ls) => ls.map((x, k) => (k === i ? done : x)));
    afterLine(done);
  };

  const pick = (i: number, s: Sign) => {
    if (lines[i].done) return;
    patchLine(i, { sign: s, msg: "", other: s === "y" ? lines[i].other : "" });
    if (s === "y") requestAnimationFrame(() => document.querySelector<HTMLInputElement>(`[data-fl-other="${uid}-${lines[i].d}"]`)?.focus());
  };

  // Test: the next line shows once this one has a sign (and, on ✓, the other number).
  useEffect(() => {
    if (!test || end) return;
    const l = lines[lines.length - 1];
    const filled = l.sign === "n" || (l.sign === "y" && l.other !== "");
    if (!filled) return;
    // 3 lines past the stop: no more lines (the student taps ✋).
    if (l.d >= stop + PAST_CAP) return;
    setLines((ls) => [...ls, newLine(l.d + 1)]);
  }, [lines, test, end, stop]);

  // ------------------------------------------------------------------ ✋
  const hand = () => {
    if (test) {
      setLines((ls) => ls.filter((l) => l.sign !== ""));
      return setEnd({ how: "hand" });
    }
    if (!lastDone) return;
    const d = lastDone.d;
    if (d >= readyAt(n, mode)) {
      setLines((ls) => ls.filter((l) => l.done));
      setHandMsg(null);
      return setEnd({ how: "hand" });
    }
    const q = Math.floor(n / d);
    const tries = handTries + 1;
    setHandTries(tries);
    miss();
    if (tries === 1) look(looks?.stop);
    const could = mode === "prime" ? "be a factor" : "make a new pair";
    // Try 1 always makes 1 × n, so the usual "n ÷ 1 = n" reason reads oddly there. Round 5: "a bigger
    // number", not "a bigger try" (E5-12); the 1st miss drops "Keep going: try 2." under the open
    // Try 2 line (E5-17), and Show me keeps it.
    if (d === 1) {
      setHandMsg({ text: tries >= 2 ? `Show me: 1 × ${n} is one pair. A bigger number could still ${could}. Keep going: try 2.` : `Not yet. 1 × ${n} is one pair. A bigger number could still ${could}.`, show: tries >= 2 });
      return;
    }
    setHandMsg(
      tries >= 2
        ? { text: `Show me: ${divText(n, d)}. ${q} is bigger than ${d}, so a bigger number could still ${could}. Keep going: try ${d + 1}.`, show: true }
        : { text: `Not yet. ${divText(n, d)}. ${q} is bigger than ${d}, so a bigger number could still ${could}.`, show: false }
    );
  };

  // ------------------------------------------------------------------ count
  const pairs = factorPairs(n);
  const c = pairs.length;
  const turnedLine = lines.find((l) => l.done && n % l.d === 0 && n / l.d < l.d);
  const checkCount = () => {
    if (count === "") return setCountMsg("Type how many.");
    const v = Number(count);
    if (v === c) {
      setCountDone(true);
      setCountMsg(null);
      return;
    }
    miss();
    const tries = countTries + 1;
    setCountTries(tries);
    if (tries === 1) look(looks?.count);
    if (tries >= 2) {
      setCount(String(c));
      setCountDone(true);
      setCountShown(true);
      setCountMsg(`Show me: count the pairs. ${pairs.map(([a, b]) => `${a} × ${b}`).join(", ")}. That is ${c}.`);
      return;
    }
    setCountMsg(
      turnedLine && v === c + 1
        ? `${turnedLine.d} × ${n / turnedLine.d} is ${n / turnedLine.d} × ${turnedLine.d} turned around. Count that pair once.`
        : v === nf && v !== c
          ? "That is the number of factors. Count the pairs: the check ✓ lines."
          : "Count the check ✓ lines. Each one is a factor pair."
    );
  };

  // ------------------------------------------------------------------ All factors
  const filled = boxes.filter((b) => b !== "").length;
  const setBox = (k: number, v: string) => {
    const clean = v.replace(/\D/g, "").slice(0, 3);
    setListMsg(null);
    setListBad((b) => b.filter((x) => x !== k));
    pointRow(undefined);
    setBoxes((bs) => {
      const next = bs.map((x, j) => (j === k ? clean : x));
      // A new box shows each time the last one is filled, up to the most allowed.
      if (next[next.length - 1] !== "" && next.length < maxBoxes) next.push("");
      return next;
    });
  };
  const checkAll = () => {
    if (!filled) return setListMsg("Type the factors, smallest to biggest.");
    const tried = lines.filter((l) => l.done || (test && l.sign !== "")).map((l) => l.d);
    const why = listWhy(n, boxes, tried);
    if (!why) {
      setListDone(true);
      setListMsg(null);
      setListBad([]);
      pointRow(undefined);
      return;
    }
    miss();
    const tries = listTries + 1;
    setListTries(tries);
    if (tries === 1) look(looks?.count);
    if (tries >= 2) {
      const fs = factorList(n);
      setBoxes(fs.map(String));
      setListShown(true);
      setListDone(true);
      setListBad([]);
      pointRow(undefined);
      // Round 5, E5-09: no "going down / going up" (in this lab "up" means bigger numbers).
      setListMsg(`Show me: first the check ✓ tries, from the top line down. Then their other numbers, from the bottom line up. ${fs.join(", ")}.`);
      return;
    }
    setListMsg(why.msg);
    setListBad(why.bad.filter((k) => k >= 0));
    pointRow(why.row);
  };

  // Practice and the Check: done once the list (pairs: the count and the factors; prime: prime or
  // composite) are right. After a Show me the student taps "Got it" first, so the answer stays in sight.
  const kindRight = mode === "prime" && kindPick !== "" && kindPick === (smallFactor(n) < n ? "composite" : "prime");
  useEffect(() => {
    if (test || !end) return;
    if (mode === "prime" ? kindRight : listDone && (!listShown || listAck)) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [end, listDone, listShown, listAck, kindRight, mode, test]);

  const pickKind = (k: "prime" | "composite") => {
    const want = smallFactor(n) < n ? "composite" : "prime";
    if (k === want) {
      setKindMsg(null);
      setKindPick(k);
      return;
    }
    miss();
    setKindTries((t) => t + 1);
    const f = smallFactor(n);
    // A wrong tap keeps the question: say why, then answer again (two-button rule).
    setKindMsg(want === "composite" ? `${f} is a factor of ${n}: ${f} × ${n / f} = ${n}. A factor besides 1 and ${n} means composite.` : `${n} has just one factor pair: 1 × ${n}. That means prime.`);
  };

  const built = (): string => JSON.stringify({ l: lines.filter((l) => l.sign !== "").map((l) => [l.d, l.sign, l.other]), end: !!end, c: count, f: boxes } satisfies Built);

  // ------------------------------------------------------------------ view
  const say = (key: string, text: string) => tts && sayText(key, text);
  const endText = (): ReactNode => {
    if (!end || test) return null;
    if (end.how === "factor") return <>{end.d} is a factor: {end.d} × {end.q} = {n}.</>;
    if (end.how === "turned")
      return (
        <>
          {end.d} × {end.q} is {end.q} × {end.d} turned around. You already have it, so <b>you found them all!</b>
        </>
      );
    const s = stop;
    const sq = s * s === n;
    const why = sq ? `${s} × ${s} = ${n}. The other factor is ${s} itself.` : `${divText(n, s)}. ${Math.floor(n / s)} was already tried.`;
    // Mr. Lee 2026-12-17: stopping right at the last pair (before the stop) just ends the list.
    if (end.how === "hand" && lastDone && lastDone.d < s) return <b>You found them all!</b>;
    // Round 6, E6-04: a prime has no pairs "from here" to turn around; say we can stop, and what we found.
    if (mode === "prime") return <>{why} You can stop. <b>You found no factor besides 1.</b></>;
    return (
      <>
        {why} Every pair from here is one you already have, turned around. <b>You found them all!</b>
      </>
    );
  };

  return (
    <div className="fl-board">
      <div className="wl-board">
        {lines.map((l, i) => {
          const isCur = !end && i === lines.length - 1;
          const q = Math.floor(n / l.d);
          const locked = test ? !!end : l.done || !isCur;
          // Round 5, C5-08: on the stop line itself (>=), not one line late.
          const pastNote = !test && l.done && l.d >= stop && q < l.d && !(n % l.d === 0 && mode === "pairs");
          return (
            <div key={l.d}>
              <div
                className={`wl-row fl-row${isCur && !test ? " now" : ""}${lookRow === l.d ? " fl-look" : ""}`}
                data-fl-row={rowSpot(l.d)}
              >
                <span className="wl-label">Try {l.d}.</span>
                <span className="wl-line">
                  <button type="button" className={`tap-option fl-sign${l.sign === "y" ? " on" : ""}${l.shown && l.sign === "y" ? " fl-shown" : ""}`} aria-pressed={l.sign === "y"} aria-label={`Try ${l.d}: check, a factor`} disabled={locked} onClick={() => pick(i, test && l.sign === "y" ? "" : "y")}>
                    ✓
                  </button>
                  <button type="button" className={`tap-option fl-sign${l.sign === "n" ? " on" : ""}${l.shown && l.sign === "n" ? " fl-shown" : ""}`} aria-pressed={l.sign === "n"} aria-label={`Try ${l.d}: cross, not a factor`} disabled={locked} onClick={() => pick(i, test && l.sign === "n" ? "" : "n")}>
                    ✗
                  </button>
                  {l.sign === "y" ? (
                    <>
                      <span>{l.d} ×</span>
                      {locked ? (
                        <span className={`board-cell filled${l.shown ? " revealed" : ""}`} style={{ width: "2.6em" }}>
                          {l.other || "☐"}
                        </span>
                      ) : (
                        <input
                          data-fl-other={`${uid}-${l.d}`}
                          className="answer board-input"
                          inputMode="numeric"
                          aria-label={`Try ${l.d}: the other number`}
                          style={{ width: "2.6em" }}
                          value={l.other}
                          onChange={(e) => patchLine(i, { other: e.target.value.replace(/\D/g, "").slice(0, 3), msg: "" })}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !test) checkLine(i);
                          }}
                        />
                      )}
                      <span>= {n}</span>
                    </>
                  ) : (
                    <span className="fl-muted">
                      {l.d} × ☐ = {n}
                    </span>
                  )}
                  {isCur && !test && !l.done && (
                    <button type="button" className="btn primary fl-check" onClick={() => checkLine(i)}>
                      Check
                    </button>
                  )}
                  {!test && l.done && <span className={`fl-div${pastNote ? " past" : ""}`}>{divText(n, l.d)}</span>}
                </span>
              </div>
              {pastNote && (
                <p className="fl-note past">
                  {q} is less than {l.d}. You already tried {q}.
                </p>
              )}
              {!test && l.msg && (
                <ReadAloud as="p" className={`feedback fl-msg${l.shown ? "" : " bad"}`} role="alert" autoPlayKey={`fl-${uid}-${l.d}-${l.tries}-${l.shown}`}>
                  {l.msg}
                </ReadAloud>
              )}
              {!test && !l.done && l.tries >= 2 && (
                <div className="board-tools fl-tools">
                  <button type="button" className="btn primary show-me-btn" onClick={() => showLine(i)}>
                    🙋 Show me
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!end && (
        <div className="board-tools fl-tools">
          <button type="button" className={`btn ghost fl-hand${pastStop ? " nudge-glow" : ""}`} disabled={test ? !lines.some((l) => l.sign !== "") : !lastDone} onClick={hand}>
            I found them all ✋
          </button>
          {pastStop && !test && <span className="fl-muted">You can stop. The other number is less than the number you tried.</span>}
        </div>
      )}
      {!test && handMsg && !end && (
        <ReadAloud as="p" className={`feedback${handMsg.show ? "" : " bad"}`} role="alert" autoPlayKey={`fl-hand-${uid}-${handTries}`}>
          {handMsg.text}
        </ReadAloud>
      )}

      {end && !test && (
        <ReadAloud as="p" className="feedback good fl-end" role="status" autoPlayKey={`fl-end-${uid}`}>
          {endText()}
        </ReadAloud>
      )}

      {end && mode === "prime" && !test && (
        <div className="fl-part">
          <p className="fl-ask">So is {n} prime or composite?</p>
          <div className="fl-tools">
            {(["prime", "composite"] as const).map((k) => (
              <button key={k} type="button" className={`tap-option${kindPick === k ? " on" : ""}`} disabled={kindRight} onClick={() => pickKind(k)}>
                {k}
              </button>
            ))}
          </div>
          {kindMsg && (
            <ReadAloud as="p" className="feedback fl-msg bad" role="alert" autoPlayKey={`fl-kind-${uid}-${kindTries}`}>
              ✗ {kindMsg}
            </ReadAloud>
          )}
        </div>
      )}

      {end && mode === "pairs" && (
        <div className="fl-part">
          <div className="wl-row">
            <span className="wl-label">Count.</span>
            <span className="wl-line">
              {n} has{" "}
              {countDone && !test ? (
                <span className={`board-cell filled${countShown ? " revealed" : ""}`} style={{ width: "2em" }}>
                  {count}
                </span>
              ) : (
                <input
                  className="answer board-input"
                  inputMode="numeric"
                  aria-label="How many factor pairs"
                  style={{ width: "2em" }}
                  value={count}
                  onChange={(e) => {
                    setCount(e.target.value.replace(/\D/g, "").slice(0, 2));
                    setCountMsg(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !test) checkCount();
                  }}
                />
              )}{" "}
              {/* Round 5, E5-08: grammar wins next to the blank ("97 has ☐ factor pair."). */}
              factor {c === 1 ? "pair" : "pairs"}.
              {!test && !countDone && (
                <button type="button" className="btn primary fl-check" onClick={checkCount}>
                  Check
                </button>
              )}
            </span>
          </div>
          {!test && countMsg && (
            <ReadAloud as="p" className={`feedback fl-msg${countShown ? "" : " bad"}`} role="alert" autoPlayKey={`fl-cnt-${uid}-${countTries}`}>
              {countMsg}
            </ReadAloud>
          )}
        </div>
      )}

      {end && mode === "pairs" && (test || countDone) && (
        <div className="fl-part">
          <div className="wl-row">
            <span className="wl-label">All factors.</span>
            <span className="wl-line fl-boxes">
              {boxes.map((v, k) => (
                <span key={k} className="fl-box-wrap">
                  {k > 0 && <span>,</span>}
                  {listDone && !test ? (
                    <span className={`board-cell filled${listShown ? " revealed" : ""}`} style={{ width: "2.6em" }}>
                      {v}
                    </span>
                  ) : (
                    <input
                      className={`answer board-input fl-box${listBad.includes(k) ? " fl-bad" : ""}`}
                      placeholder=" "
                      inputMode="numeric"
                      aria-label={`Factor ${k + 1}`}
                      style={{ width: "2.6em" }}
                      value={v}
                      onChange={(e) => setBox(k, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key !== "Enter") return;
                        const nx = (e.currentTarget.closest(".fl-boxes")?.querySelectorAll("input")[k + 1] as HTMLInputElement | undefined) ?? null;
                        if (nx) nx.focus();
                        else if (!test) checkAll();
                      }}
                    />
                  )}
                </span>
              ))}
              {/* Round 5, E5-04: a Test shows the tip from the start (no glow), so it gives away no count. */}
              {(test || (!listDone && filled >= nf && boxes.length > nf)) && <span className="fl-tip">Leave extra boxes blank.</span>}
            </span>
          </div>
          {!test && !listDone && (
            <div className="board-tools fl-tools">
              <button type="button" className={`btn primary${filled >= nf ? " nudge-glow" : ""}`} onClick={checkAll}>
                Check
              </button>
            </div>
          )}
          {!test && listMsg && (
            <ReadAloud as="p" className={`feedback fl-msg${listShown ? "" : " bad"}`} role="alert" autoPlayKey={`fl-all-${uid}-${listTries}`}>
              {listMsg}
            </ReadAloud>
          )}
          {!test && listShown && !listAck && (
            <div className="board-tools fl-tools">
              <button type="button" className="btn primary big" onClick={() => setListAck(true)}>
                Got it
              </button>
            </div>
          )}
        </div>
      )}

      {test && end && (
        <div className="board-tools fl-tools">
          {mode === "pairs" && (
            <button type="button" className="btn ghost" onClick={() => setEnd(null)}>
              ← Change the list
            </button>
          )}
          <button type="button" className="btn primary" disabled={mode === "pairs" && count === ""} onClick={() => onFinish(built())}>
            Done
          </button>
        </div>
      )}
      {use === "check" && lookAt && !finished.current && (
        <div className="board-tools fl-tools">
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              say(`fl-look-${uid}`, lookAt.say ?? "Look here.");
              lit.current = lookAt.target;
              lookHere(lookAt.target);
            }}
          >
            👀 Look here
          </button>
        </div>
      )}
    </div>
  );
}

/** The prime list's last line (the done step's explain, under "n is prime"). */
const primeLine = (n: number) => {
  const f = smallFactor(n);
  return f < n ? `${f} × ${n / f} = ${n}.` : `The only factor pair is 1 × ${n}.`;
};

/** Practice: the list as one step (the widget gives its own help; the engine counts the misses). */
export function listStep(n: number, mode: ListMode, prompt: ReactNode): CustomStep {
  const st = customStep(
    {
      prompt,
      // Round 5, E5-03: the prime hint names the number.
      hint: mode === "prime" ? `Try 1, 2, 3 and so on. A factor besides 1 and ${n} means composite. Only 1 × ${n} means prime.` : "Try 1, 2, 3 and so on. On a check ✓ line, type the other number. When the other number is one you already tried, you have every pair.",
      // The done step shows the chip (resultText) and this line; they never repeat each other.
      explain: mode === "prime" ? primeLine(n) : listAnswer(n),
    },
    (onDone, onWrong) => <FactorListBoard n={n} mode={mode} use="practice" onMiss={() => onWrong()} onFinish={() => onDone()} />,
    mode === "prime" ? `${n} is ${smallFactor(n) < n ? "composite" : "prime"}` : plural(pairCount(n), "factor pair", "factor pairs")
  );
  return { ...st, selfHelp: true };
}

/** A Test's whole list: no help; the student builds it and taps Done. */
export function listTestStep(n: number, prompt: ReactNode): CustomStep {
  return {
    ...customStep(
      { prompt, hint: "", explain: listAnswer(n) },
      (onDone, _w, _e, prev) => <FactorListBoard n={n} mode="pairs" use="test" prev={prev?.[0]} onFinish={(b) => onDone(b ? [b] : undefined)} />,
      listAnswer(n)
    ),
    grade: (inputs) => gradeList(n, inputs[0]),
    inputText: (inputs) => builtText(n, inputs[0]),
  };
}

/** The Test's whole-list directions. */
// Round 5, E5-06: the button's name gets a frame ("tap the hand button: I found them all"). Round 6,
// E6-11: the check ✓ line sentence in the same words as Practice.
export const wholeListPrompt = (n: number) => `Find every factor pair of ${n}. Try 1, 2, 3 and so on. Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. When you have every pair, tap the hand button: I found them all. Then tap Done.`;

/** The Check: the list with its own help ladder and Look here, then praise. */
export function FactorListCheck({ n, num, prompt, looks, praise, onComplete }: { n: number; num: number; prompt: ReactNode; looks: ListLooks; praise: ReactNode; onComplete?: () => void }) {
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;
  return (
    <div className="align-stack-wrap" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      <FactorListBoard
        n={num}
        mode="pairs"
        use="check"
        looks={looks}
        onFinish={() => {
          setDone(true);
          doneRef.current?.();
        }}
      />
      {done && (
        <ReadAloud as="p" className="feedback good" role="status" autoPlayKey={`fl-check-ok-${n}`}>
          {praise}
        </ReadAloud>
      )}
    </div>
  );
}

// ============================================================================
// "Does Maya need to try 5?" (Mr. Lee 2026-12-16, stop-mockup Q5 + v2 Q4): the stop, asked on its own,
// now that the board no longer grades it. A Yes/No, then a reason (both must be right on a Test).
// "No" versions: every pair is found and the next try's other number is less than it (24 after 4 × 6:
// try 5). "Yes" versions: the asked try IS a factor and makes a new pair (36 after 3 × 12: try 4), and
// no try before it was skipped (round 6, E6-01: 72@5 became 72@6, so "Yes" is true for every reader).
// Round 7 (C7-01 option A): in Unit 3 a Yes try may also be a non-factor of a composite, while its other
// number is still bigger ("Ben is not done yet"); Unit 2's Yes tries are all factors.
// The reasons print no computation (rule: no printed computation, grades 3+).
// ============================================================================

export interface StopVersion {
  n: number;
  /** The pairs found so far, in order. */
  found: [number, number][];
  next: number;
  yes: boolean;
}
const upTo = (n: number, d: number) => factorPairs(n).filter(([a]) => a <= d);
// Round 7, C7-02: t's parity no longer gives the answer (Yes at 4, 6, 5, 7; No at 5, 7, 6, 8).
export const STOP_VERSIONS: StopVersion[] = [
  { n: 24, found: upTo(24, 4), next: 5, yes: false },
  { n: 30, found: upTo(30, 5), next: 6, yes: false },
  { n: 48, found: upTo(48, 6), next: 7, yes: false },
  { n: 60, found: upTo(60, 7), next: 8, yes: false },
  { n: 36, found: upTo(36, 3), next: 4, yes: true },
  { n: 60, found: upTo(60, 5), next: 6, yes: true },
  { n: 45, found: upTo(45, 4), next: 5, yes: true },
  { n: 63, found: upTo(63, 6), next: 7, yes: true },
];
/**
 * The reasons, in a fixed order the caller shuffles: 0 right for No, 1 right for Yes, 2 and 3 never
 * right (`isFairVersion`, checked by script). Round 6 (E6-02): "is", not "would be", and "for 5" says
 * which other number. Round 7 (C7-01): the Yes reason is the stop idea ("… is not done yet"), true
 * whether or not t is a factor. `who` "We" gets "have" / "are" (the Unit 3 Check).
 */
export const stopReasons = (v: StopVersion, who: string) => {
  const has = who === "We" ? "have" : "has";
  const is = who === "We" ? "are" : "is";
  const t = v.next;
  return [
    `The other number for ${t} is less than ${t}. ${who} already ${has} every pair.`,
    `The other number for ${t} is bigger than ${t}. ${who} ${is} not done yet.`,
    `${who} must try every number up to ${v.n}.`,
    `The other number for ${t} is ${t} too.`,
  ];
};
/**
 * Every reason true or false as it should be. No: the other number is less than next. Yes: the other
 * number is bigger than next, and no factor between the last found pair and next was skipped (so "So
 * far, the only pair is 1 × 35" is true). Round 7 (C7-01, option A): a Yes try need not be a factor,
 * but then the number is composite (a prime is never a Yes) and, for an odd number, the try is odd
 * (so "an odd number has no even factor" never makes Yes false).
 */
export const isFairVersion = (v: StopVersion) => {
  const q = Math.floor(v.n / v.next);
  const last = v.found[v.found.length - 1][0];
  const skipped = factorPairs(v.n).some(([a]) => a > last && a < v.next);
  if (skipped || v.next >= v.n || q === v.next) return false;
  if (!v.yes) return q < v.next;
  if (q <= v.next) return false;
  if (v.n % v.next === 0) return true;
  return smallFactor(v.n) < v.n && (v.n % 2 === 0 || v.next % 2 === 1);
};

/**
 * Unit 3 (round 6, E6-01 + C6-01; round 7, C7-01 option A): "Ben is checking if 53 is prime. He tried 1
 * to 7. Does Ben need to try 8?" No: a prime at its stop line (the other number is less, so 1 × n is
 * the only pair). No is true for every reader, also one who already knows 53 is prime. Yes: an odd
 * composite at an odd try up to its first factor besides 1, while the other number is still bigger
 * (35@3, 35@5, 77@5, 91@7). Ben is not done yet, factor or not. A prime never gets a Yes.
 */
export function primeStopVersions(primes: number[], composites: number[]): { no: StopVersion[]; yes: StopVersion[] } {
  const no: StopVersion[] = [];
  const yes: StopVersion[] = [];
  for (const n of primes) {
    const s = primeStopAt(n);
    if (smallFactor(n) === n && s >= 4) no.push({ n, found: [[1, n]], next: s, yes: false });
  }
  for (const n of composites) {
    const f = smallFactor(n);
    // 49 (7 × 7) is left out by isFairVersion: its other number is 7 itself.
    if (n % 2 === 1 && f < n) for (let t = 3; t <= f; t += 2) yes.push({ n, found: [[1, n]], next: t, yes: true });
  }
  return { no: no.filter(isFairVersion), yes: yes.filter(isFairVersion) };
}

/**
 * Round 7 (C7-01): draw a Unit 3 stop version so the asked try alone, or its parity, gives the answer at
 * most about 62% of the time (brute-forced). Yes: try 3 a quarter, 5 half, 7 a quarter; No: try 5 half,
 * 7 a quarter, the rest (4, 6, 8, 9, 10) a quarter. Inside a try, factor and not-a-factor take turns
 * where both exist, so "Yes when it is a factor" is not the rule either.
 */
const YES_TRY: [number, number][] = [[3, 0.25], [5, 0.5], [7, 0.25]];
const NO_TRY: [number, number][] = [[5, 0.5], [7, 0.25], [0, 0.25]];
const weighted = (w: [number, number][]) => {
  let r = Math.random();
  for (const [t, p] of w) {
    if (r < p) return t;
    r -= p;
  }
  return w[w.length - 1][0];
};
const anyOf = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
export function drawPrimeStop(pool: { no: StopVersion[]; yes: StopVersion[] }, yes: boolean): StopVersion {
  const t = weighted(yes ? YES_TRY : NO_TRY);
  const list = yes ? pool.yes : pool.no;
  const at = list.filter((v) => (t === 0 ? ![5, 7].includes(v.next) : v.next === t));
  if (at.length === 0) return anyOf(list);
  if (!yes) return anyOf(at);
  const fac = at.filter((v) => v.n % v.next === 0);
  const not = at.filter((v) => v.n % v.next !== 0);
  return anyOf(fac.length && not.length ? (Math.random() < 0.5 ? fac : not) : at);
}
