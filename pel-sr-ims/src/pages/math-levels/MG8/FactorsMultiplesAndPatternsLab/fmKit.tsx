import { useEffect, useRef, useState, type ReactNode } from "react";
import { LinesBoard, isBlank, lineCells, type WrittenLine } from "../../shared/components/StepLines";
import type { BoardCell, CellsStep, ChoiceStep, CustomStep, NumberStep, Problem, RatioStep, VisualHelp } from "../../shared/engine/types";
import { customStep, pointing } from "../../shared/engine/types";
import { HundredChart } from "../../shared/anim/HundredChart";
import { ShowMe } from "../../shared/anim/StepCheck";
import { sieveCountFrames } from "./diagrams/fmScenes";
import { nodeText } from "../../shared/engine/noRepeat";
import { ReadAloud } from "../../shared/tts/ReadAloud";
import { QuestionHead } from "../../shared/components/KCheck";
import { clearLookHere, lookHere } from "../../shared/lib/lookHere";
import { useWatchMissLock } from "../../shared/anim/watchFirst";
import { sayText } from "../../shared/tts/speechEngine";
import { useTtsEnabled } from "../../shared/tts/ttsContext";
import type { ExploreTarget } from "../../shared/components/CfuPointers";
import { stopReasons, type StopVersion } from "./listBoard";
import { placeHint, shuffled } from "./lib/fmLogic";

/*
 * MG8 Factors, Multiples & Patterns: small builders (written lines, sorts, Yes / No picks) and two
 * tap widgets (the primes to 20, the sieve). The factor-pair list itself is listBoard.tsx (stop
 * redesign, Mr. Lee 2026-12-17: only ✓ / ✗, no 🛑).
 */

// ============================================================================
// Boxes and the line text
// ============================================================================

const B = (id: string, answer: number, digits = 2, o: Partial<BoardCell> = {}): { blank: BoardCell } => ({ blank: { id, answer, digits, ...o } });

/** The text of a line with its boxes filled in. */
export const lineText = (l: WrittenLine) => l.bits.map((b) => (isBlank(b) ? (b.blank.signs ? b.blank.signs[b.blank.answer] : String(b.blank.answer)) : nodeText(b as ReactNode))).join("");

/** The list's stop in one line (hints, Key Ideas). Stop redesign (Mr. Lee 2026-12-17): see listBoard.tsx. */
export const STOP_RULE = "For each number, find the other number. When the other number is one you already tried, you have every pair.";

/** The sort as text (round 3, C3-03 + E3-01): "17: P, prime. 21: C, composite." An empty box: "empty". */
export const sortText = (nums: number[], picks: (number | string | null | undefined)[]) =>
  nums.map((v, i) => {
    const p = picks[i] === undefined || picks[i] === null || picks[i] === "" ? -1 : Number(picks[i]);
    return `${v}: ${p >= 0 && p < KIND_SAY.length - 1 ? KIND_SAY[p] : "empty"}.`;
  }).join(" ");

/**
 * One blank on one line where more than one number is right (round 1, C1-05 "Type a multiple of 7
 * that is even", C1-06 "n is also a multiple of ☐"): `ok` says which numbers count; `answer` is the
 * one Show me gives.
 */
export function anyOfStep(prompt: ReactNode, label: string, answer: number, ok: (v: number) => boolean, o: { hint: ReactNode; explain: ReactNode; why: (v: number) => string | null }): CellsStep {
  return linesStep(prompt, [{ label, bits: [B("any", answer, 3)] }], {
    hint: o.hint,
    explain: o.explain,
    accept: (vals) => vals[0] !== null && ok(vals[0]),
    diagnose: (vals) => (vals[0] === null ? null : o.why(vals[0])),
  });
}

/** A plain cells step over a few written lines (Practice and Tests: sort, sums). */
export function linesStep(prompt: ReactNode, wl: WrittenLine[], o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; diagnose?: CellsStep["diagnose"]; accept?: CellsStep["accept"] }): CellsStep {
  return {
    accept: o.accept,
    kind: "cells",
    prompt,
    hint: o.hint,
    explain: o.explain,
    showMe: o.showMe,
    cells: wl.flatMap(lineCells),
    board: (cell) => <LinesBoard lines={wl} cell={cell} />,
    answerLabel: wl.map(lineText).join(" · "),
    diagnose: o.diagnose,
  };
}

// ============================================================================
// Prime, composite or neither (11A sort): sign boxes P / C / N
// ============================================================================

export const KIND_SIGNS = ["P", "C", "N"];
export const KIND_SAY = ["P, prime", "C, composite", "N, neither", "P, C or N"];
export const kindIx = (k: "prime" | "composite" | "neither") => (k === "prime" ? 0 : k === "composite" ? 1 : 2);

/** The sort lines: one number per line, a P / C / N box after it. */
export const sortLines = (nums: number[], kinds: ("prime" | "composite" | "neither")[], p = "s"): WrittenLine[] =>
  nums.map((v, i) => ({ label: String(v), bits: [{ blank: { id: `${p}${i}`, answer: kindIx(kinds[i]), signs: KIND_SIGNS, signSay: KIND_SAY } }] }));

// ============================================================================
// Tap widgets: the primes up to 20 (Check, re-check) and the sieve (Practice)
// ============================================================================

const SLASH: React.CSSProperties = { position: "absolute", left: 6, right: 6, top: "50%", height: 3, background: "var(--bad)", transform: "rotate(-35deg)", borderRadius: 2 };

/** A grid of number buttons, 5 to a row. `mode` "circle": picked ones are lit; "cross": picked ones get a red slash. */
export function TapGrid({ nums, picked, onToggle, mode, ring, locked, gone }: { nums: number[]; picked: number[]; onToggle: (v: number) => void; mode: "circle" | "cross"; ring?: number[]; locked?: boolean; gone?: number[] }) {
  return (
    <div className="fmp-tap-grid" role="group" aria-label={`Numbers ${nums[0]} to ${nums[nums.length - 1]}`}>
      {nums.map((v) => {
        const on = picked.includes(v);
        const out = gone?.includes(v);
        return (
          <button
            key={v}
            type="button"
            className={`tap-option${on && mode === "circle" ? " on" : ""}`}
            aria-pressed={on}
            aria-label={`${v}${out ? ", crossed out" : on ? (mode === "cross" ? ", crossed out" : ", picked") : ""}`}
            disabled={locked || out}
            onClick={() => onToggle(v)}
            style={{ position: "relative", outline: ring?.includes(v) ? "3px dashed var(--qc)" : undefined, outlineOffset: 2 }}
          >
            <span style={{ opacity: out ? 0.4 : 1 }}>{v}</span>
            {(out || (on && mode === "cross")) && <span aria-hidden style={SLASH} />}
          </button>
        );
      })}
    </div>
  );
}

const toggle = (xs: number[], v: number) => (xs.includes(v) ? xs.filter((x) => x !== v) : [...xs, v]);
const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every((v) => b.includes(v));

/**
 * A Check question: tap every number of a set (the primes up to 20). Help ladder as every Check: the
 * 1st miss says what is off and gives Look here; the 2nd gives Show me (the right ones outlined, then
 * the student taps them). A miss before the Watch was played greys the Check and plays Look here.
 * `then`: a follow-up shown once this part is right (it calls onComplete).
 */
export function TapSetCheck({
  n,
  prompt,
  nums,
  answer,
  hint,
  show,
  praise,
  look,
  then,
  onComplete,
}: {
  n: number;
  prompt: ReactNode;
  nums: number[];
  answer: number[];
  hint: string;
  show: string;
  praise: string;
  look?: ExploreTarget;
  then?: (done: () => void) => ReactNode;
  onComplete?: () => void;
}) {
  const [picked, setPicked] = useState<number[]>([]);
  const [wrong, setWrong] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const [showOpen, setShowOpen] = useState(false);
  const [right, setRight] = useState(false);
  const missLock = useWatchMissLock();
  const tts = useTtsEnabled();
  const lit = useRef<string | null>(null);
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;
  useEffect(() => () => {
    if (lit.current) clearLookHere(lit.current);
  }, []);
  useEffect(() => {
    if (right && !then) doneRef.current?.();
  }, [right, then]);
  const goThere = (t: ExploreTarget) => {
    lit.current = t.target;
    lookHere(t.target);
  };
  const check = () => {
    if (sameSet(picked, answer)) {
      if (lit.current) clearLookHere(lit.current);
      setRight(true);
      setMsg(null);
      return;
    }
    const missed = answer.filter((v) => !picked.includes(v)).length;
    const extra = picked.filter((v) => !answer.includes(v));
    setWrong((w) => w + 1);
    setMsg(extra.length ? `${extra[0]} is not prime. ${hint}` : `${missed} more to find. ${hint}`);
    if (look && missLock()) goThere(look);
  };
  return (
    <div className="align-stack-wrap" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <QuestionHead n={n}>{prompt}</QuestionHead>
      <TapGrid
        nums={nums}
        picked={picked}
        mode="circle"
        ring={showOpen && !right ? answer : undefined}
        locked={right}
        onToggle={(v) => {
          setPicked((p) => toggle(p, v));
          setMsg(null);
        }}
      />
      {!right && (
        <div className="board-tools" data-readaloud-part>
          <button className="btn primary" type="button" disabled={!picked.length} onClick={check}>
            Check
          </button>
          {wrong >= 1 && look && (
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                if (tts) sayText(`tapset-look-${n}`, look.say ?? "Look here.");
                goThere(look);
              }}
            >
              👀 Look here
            </button>
          )}
          {wrong >= 2 && !showOpen && (
            <button type="button" className="btn primary show-me-btn" onClick={() => setShowOpen(true)}>
              🙋 Show me
            </button>
          )}
        </div>
      )}
      {!right && showOpen && (
        <ReadAloud as="p" className="feedback" role="alert" autoPlayKey={`tapset-show-${n}`}>
          {show} <span className="muted">Now tap them.</span>
        </ReadAloud>
      )}
      {!right && msg && !showOpen && (
        <ReadAloud as="p" className="feedback bad" role="alert" autoPlayKey={`tapset-${n}-${wrong}`}>
          {msg}
        </ReadAloud>
      )}
      {right && (
        <ReadAloud as="p" className="feedback good" role="status" autoPlayKey={`tapset-ok-${n}`}>
          {praise}
        </ReadAloud>
      )}
      {right && then?.(() => doneRef.current?.())}
    </div>
  );
}

/** "9 and 15", "4, 6 and 8". */
const listAnd = (xs: number[]) => (xs.length < 2 ? String(xs[0]) : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** A sieve step (10C): tap to cross out every multiple of p in the range (not p itself). Earlier primes' crosses stay. */
export function sieveStep(lo: number, hi: number, p: number, before: number[]): CustomStep {
  const nums = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  // p = 1 (round 1, out-of-lane note: a window that starts at 1): cross out 1 itself.
  const want = p === 1 ? nums.filter((v) => v === 1) : nums.filter((v) => v !== p && v % p === 0 && !before.includes(v));
  const st = customStep(
    {
      // Round 1, C1-22 + E1-17: say "already crossed out" only when something is.
      // Round 2, E2-03 + E2-14: when p is on the chart, "Keep 2. Cross out the other multiples of 2." (the
      // Watch's words); "1 is already crossed out." when only 1 is.
      prompt:
        p === 1
          ? "Is 1 prime? If not, cross it out."
          : `${nums.includes(p) ? `Keep ${p}. Cross out the other multiples of ${p}.` : `Cross out the multiples of ${p}.`}${before.length === 1 && before[0] === 1 ? " 1 is already crossed out." : before.length ? " Some numbers are already crossed out." : ""}`,
      // E2-07: the definition first, then 1 = 1 × 1 (so "They" is not read as the two 1s).
      hint: p === 1 ? "A prime has just one factor pair: 1 and itself. They are different numbers. Now look at 1 = 1 × 1." : `Skip count by ${p}. ${want.length ? `The first one here is ${want[0]}.` : `Is every multiple of ${p} here crossed out already?`}`,
      // Round 3, E3-04 (hint above: its honest answer is the right action) + E3-05 (`want` is only what this step crosses out).
      explain: p === 1 ? "1 is not prime." : want.length ? `You crossed out ${listAnd(want)}.` : `No new multiples of ${p} here.`,
      showMe: p === 1 ? "Cross out 1. 1 is not prime." : want.length ? `Cross out ${want.join(", ")}.` : `Nothing new to cross out. Tap Check.`,
    },
    (onDone, onWrong, onEdit, prev) => <SieveTap nums={nums} before={before} want={want} p={p} start={prev?.[0] ? prev[0].split(",").map(Number) : []} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
    want.join(", ") || "none"
  );
  st.grade = (inputs) => sameSet((inputs[0] ?? "").split(",").filter(Boolean).map(Number), want);
  st.inputText = (inputs) => inputs[0] || "none";
  return st;
}

function SieveTap({ nums, before, want, p, start, onDone, onWrong, onEdit }: { nums: number[]; before: number[]; want: number[]; p: number; start: number[]; onDone: (inputs?: string[]) => void; onWrong: (reason?: string) => void; onEdit: () => void }) {
  const [picked, setPicked] = useState<number[]>(start);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <TapGrid
        nums={nums}
        picked={picked}
        gone={before}
        mode="cross"
        onToggle={(v) => {
          setPicked((x) => toggle(x, v));
          onEdit();
        }}
      />
      <div className="board-tools">
        <button
          type="button"
          className="btn primary"
          onClick={() => {
            if (sameSet(picked, want)) return onDone([picked.join(",")]);
            const extra = picked.find((v) => !want.includes(v));
            if (extra === p && p > 1) return onWrong(`${p} is prime. Keep it. Cross out only the other multiples.`);
            if (extra !== undefined) return onWrong(p === 1 ? `Keep ${extra}. Cross out only 1 here.` : `${extra} is not a multiple of ${p}.`);
            onWrong(p === 1 ? "1 is not prime. Cross it out." : `Some multiples of ${p} are not crossed out yet.`);
          }}
        >
          Check
        </button>
      </div>
    </div>
  );
}

/**
 * The sieve's picture column (round 4, items 10–12): the window's chart with every cross-out so far,
 * there in every state of the problem, so the question column never moves and the count step still
 * has the chart. A cross-out step's miss rings the first multiple still to cross (the hint's number);
 * its Show me crosses them. The count step's miss rings the numbers that are not crossed out
 * ("Count these."); its Show me counts them one by one.
 */
export function sieveVisual(lo: number, hi: number, primes: number[]) {
  const nums = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const wants: number[][] = [];
  let gone: number[] = [];
  for (const p of primes) {
    const want = p === 1 ? nums.filter((v) => v === 1) : nums.filter((v) => v !== p && v % p === 0 && !gone.includes(v));
    wants.push(want);
    gone = [...gone, ...want];
  }
  const left = nums.filter((v) => !gone.includes(v));
  const count = sieveCountFrames(lo, hi, gone);
  return (done: number, help?: VisualHelp): ReactNode => {
    const i = Math.min(help?.step ?? done, primes.length);
    const point = pointing(help, i) && !help?.showMe;
    const crossedUpTo = (k: number) => wants.slice(0, k).flat();
    const kept = (k: number) => primes.slice(0, k + 1).filter((p) => p > 1 && nums.includes(p));
    let body: ReactNode;
    let say = "The chart so far.";
    if (i >= primes.length) {
      // The count step (or finished): every cross-out.
      if (help?.showMe && help.step === primes.length) body = <ShowMe frames={count.frames} from={count.at.counts[0] ?? count.at.end} to={count.at.end} />;
      else {
        body = <HundredChart min={lo} max={hi} maxWidth={340} crossed={gone} circled={done > primes.length ? left : []} rings={point ? left : []} label={`A number chart from ${lo} to ${hi}`} />;
        if (point) say = "Count these: the numbers that are not crossed out.";
      }
    } else {
      const showing = !!help?.showMe && help.step === i;
      const crossed = crossedUpTo(showing ? i + 1 : i);
      const p = primes[i];
      const next = wants[i][0];
      body = <HundredChart min={lo} max={hi} maxWidth={340} crossed={crossed} circled={kept(i)} rings={point && next !== undefined ? [next] : []} label={`A number chart from ${lo} to ${hi}`} />;
      if (point && next !== undefined) say = p === 1 ? "Look at 1." : `Skip count by ${p}. Start here.`;
    }
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 340, maxWidth: "100%" }}>
        <p className="small" style={{ margin: 0, fontWeight: 700 }}>
          {say}
        </p>
        {body}
      </div>
    );
  };
}

// ============================================================================
// Small builders
// ============================================================================

/** "34 ÷ 4 = ☐ R ☐" in two boxes; one box with nothing left over (never R 0, Mr. Lee 2026-12-12). */
export function rPair(n: number, d: number, o: { hint: ReactNode; explain?: ReactNode; showMe?: ReactNode; prompt?: string }): RatioStep | NumberStep {
  const q = Math.floor(n / d);
  const r = n % d;
  const explain = o.explain ?? (r ? `${n} ÷ ${d} = ${q} R ${r}.` : `${n} ÷ ${d} = ${q}.`);
  if (r === 0) return { kind: "number", prompt: o.prompt ?? `${n} ÷ ${d} = ☐`, answer: q, hint: o.hint, explain, showMe: o.showMe, tone: "c" };
  return {
    kind: "ratio",
    prompt: o.prompt ?? `${n} ÷ ${d} = ☐ R ☐`,
    answer: [q, r],
    frame: [`${n} ÷ ${d} = `, " R ", ""],
    tones: "none",
    hint: o.hint,
    explain,
    showMe: o.showMe,
    answerLabel: `${q} R ${r}`,
    diagnose: (a, b) => (b >= d ? `The remainder must be less than ${d}.` : a === r && b === q ? "Switch them. The remainder goes after R." : "Not yet. How many full groups? What is left over?"),
  };
}

/**
 * Maya's list (round 1, E1-23): her pairs on their own lines, so no sentence runs past 18 words
 * ("Maya listed the factor pairs of 60. / 1 and 60, / 2 and 30, … / Did Maya find them all?").
 */
export function mayaPrompt(who: string, n: number, shown: [number, number][], ask = true): ReactNode {
  return (
    <>
      {who} listed the factor pairs of {n}.
      <span style={{ display: "block", margin: "6px 0 6px 12px" }}>
        {shown.map(([a, b], i) => (
          <span key={a} style={{ display: "block" }}>
            {a} and {b}
            {i < shown.length - 1 ? "," : "."}
          </span>
        ))}
      </span>
      {ask && <>Did {who} find them all?</>}
    </>
  );
}

/** "1", "1 and 2", "1, 2 and 3", "1 to 7": the tries before the asked one (round 5, E5-10). */
export const triedText = (k: number) => (k === 1 ? "1" : k === 2 ? "1 and 2" : k === 3 ? "1, 2 and 3" : `1 to ${k}`);

/**
 * Round 7 (C7-05 + E7-01): the prime follow-up's lead states the math fact, true for every reader (on a
 * Test the student tried nothing): "2 and 3 are not factors of 11.", "2 to 6 are not factors of 47."
 */
export const notFactorsText = (s: number, n: number) => {
  const k = s - 1;
  if (k <= 2) return `2 is not a factor of ${n}.`;
  return `${k === 3 ? "2 and 3" : k === 4 ? "2, 3 and 4" : `2 to ${k}`} are not factors of ${n}.`;
};

/**
 * "Does Maya need to try 4?" story (round 5, E5-10): Maya is still listing, and the story says what she
 * tried ("She tried 1, 2 and 3. Her pairs so far:"), so the reasons' "already tried" has a source.
 */
export function mayaStopPrompt(who: string, v: StopVersion, ask = true): ReactNode {
  return (
    <>
      {who} is listing the factor pairs of {v.n}. She tried {triedText(v.next - 1)}. Her pairs so far:
      <span style={{ display: "block", margin: "6px 0 6px 12px" }}>
        {v.found.map(([a, b], i) => (
          <span key={a} style={{ display: "block" }}>
            {a} and {b}
            {i < v.found.length - 1 ? "," : "."}
          </span>
        ))}
      </span>
      {ask && <>Does {who} need to try {v.next}?</>}
    </>
  );
}

/** Unit 3's stop story (round 5, C5-01/C5-02): "Ben is checking if 53 is prime. He tried 1 to 7. So far, the only pair is 1 × 53." */
export const benStopPrompt = (who: string, v: StopVersion, ask = true) =>
  `${who} is checking if ${v.n} is prime. He tried ${triedText(v.next - 1)}. So far, the only pair is 1 × ${v.n}.${ask ? ` Does ${who} need to try ${v.next}?` : ""}`;

/** "60 ÷ 7 = 8 R 4", or "60 ÷ 6 = 10" (never R 0). */
export const divOf = (n: number, d: number) => (n % d ? `${n} ÷ ${d} = ${Math.floor(n / d)} R ${n % d}` : `${n} ÷ ${d} = ${n / d}`);

/**
 * "n ÷ d = ☐ R ☐" (one box when nothing is left over), with a line for each common slip (round 5,
 * wrong-answer walk): one group too many or too few, a remainder too big, the remainder off.
 */
export function divStep(n: number, d: number, prompt: string, hint: ReactNode): RatioStep | NumberStep {
  const q = Math.floor(n / d);
  const r = n % d;
  const share = q > 10 ? ` ${placeHint(n, d)}` : "";
  const why = (x: number, y: number): string | null => {
    if (x * d + y === n && y >= d) return `The remainder must be less than ${d}. One more group of ${d} still fits.`;
    if (x * d > n) return `${d} × ${x} = ${d * x}. That is more than ${n}.`;
    if (x === q && y !== r) return `${d} × ${q} = ${d * q}. Count on from ${d * q} to ${n}.`;
    if (x < q) return `${d} × ${x} = ${d * x}. One more group of ${d} still fits.`;
    return null;
  };
  const explain = `${divOf(n, d)}.`;
  if (r === 0) return { kind: "number", prompt: `${prompt} ${n} ÷ ${d} = ☐`, answer: q, hint: <>{hint}{share}</>, explain, tone: "c", diagnose: (v: number) => why(v, 0) };
  return {
    kind: "ratio",
    prompt: `${prompt} ${n} ÷ ${d} = ☐ R ☐`,
    answer: [q, r],
    frame: [`${n} ÷ ${d} = `, " R ", ""],
    tones: "none",
    hint: <>{hint}{share}</>,
    explain,
    answerLabel: `${q} R ${r}`,
    diagnose: (a, b) => why(a, b) ?? (a === r && b === q ? "Switch them. The remainder goes after R." : null),
  };
}

/**
 * The stop question in Practice and the Checks (round 6, C6-01 option B + E6-02): the decision first,
 * then the reason, then the typed division as the check that shows it. "Does Maya need to try 6?"
 * (Yes / No, each wrong tap with its own line), "Why?" (the 4 reasons; 2 and 3 never true), then
 * "Check it: 72 ÷ 6 = ☐". Nothing before the typed check prints its answer. Same order on the Tests,
 * which stop after "Why?".
 */
export function stopSteps(v: StopVersion, who: string, o: { kind: "pairs" | "prime" }): (ChoiceStep | RatioStep | NumberStep)[] {
  const t = v.next;
  const n = v.n;
  const he = o.kind === "pairs" ? "she" : "he";
  const reasons = stopReasons(v, who);
  const order = shuffled([0, 1, 2, 3]);
  const right = v.yes ? 1 : 0;
  const find = `Find ${n} ÷ ${t}.`;
  // Round 7 (E7-02): a wrong-tap line names the slip in a short statement; the 💡 hint asks the question,
  // so the two never open with the same words. (C7-01) The Yes lines carry the stop idea ("not done
  // yet", "keep going"), never "try it because it is a factor".
  const yn: ChoiceStep = {
    kind: "choice",
    prompt: `Does ${who} need to try ${t}?`,
    choices: ["Yes", "No"],
    correct: v.yes ? 0 : 1,
    hint: `${find} Is the other number bigger than ${t}, or one ${who} already tried?`,
    // Only the decision: the reason is the next step.
    explain: v.yes ? `Yes! ${who} must keep going. ${he === "she" ? "She" : "He"} needs to try ${t}.` : `Right! ${who} does not need to try ${t}.`,
    why: v.yes ? { 1: `No means ${who} already has every pair. Check the other number for ${t} first.` } : { 0: `Yes means ${who} is not done. Check the other number for ${t} first.` },
  };
  const byReason: Record<number, string> = {
    2: `${who} can stop once the other number is less than the number tried.`,
    3: `The other number is ${t} only when ${t} × ${t} = ${n}. Is it?`,
    [1 - right]: v.yes ? `Less means ${who} is done. Divide to check.` : `Bigger means ${who} is not done. Divide to check.`,
  };
  const whyStep: ChoiceStep = {
    kind: "choice",
    prompt: "Why?",
    choices: order.map((k) => reasons[k]),
    correct: order.indexOf(right),
    hint: `${find} Is the other number bigger than ${t}, or less?`,
    explain: v.yes
      ? `Yes! ${who} has not reached a try where the other number is one ${he} already tried. So ${he} must keep going: try ${t}.`
      : o.kind === "prime"
        ? `Yes! ${who} can stop. 1 × ${n} is the only pair.`
        : `Yes! Every pair from here is one ${who} already has, turned around.`,
    why: Object.fromEntries(order.map((k, i) => [i, byReason[k]]).filter(([, w]) => w !== undefined)),
  };
  const typed = divStep(n, t, "Check it:", n % t ? `How many groups of ${t} fit in ${n}? What is left over?` : `How many groups of ${t} make ${n}?`);
  return [yn, whyStep, typed];
}

/**
 * Retry after help (round 6, C6-06): a problem can name the maker that draws another one like it (the
 * stop question → another stop question, not any draw of its tab). The shell's "Try one like it" uses it.
 */
const likeMakers = new WeakMap<object, { make: () => Problem; name: string }>();
/** Round 7 (C7-06): makers by name, so a retry owed across a page reload (kept by name) still draws the same kind. */
const likeByName = new Map<string, () => Problem>();
export const withLike = (p: Problem, make: () => Problem, name: string): Problem => {
  likeMakers.set(p, { make, name });
  likeByName.set(name, make);
  return p;
};
/** Called at module load by a unit, so the name is known before any problem of that kind is drawn. */
export const registerLike = (name: string, make: () => Problem) => likeByName.set(name, make);
export const likeMakerOf = (p: Problem | null | undefined) => (p ? likeMakers.get(p)?.make : undefined);
export const likeNameOf = (p: Problem | null | undefined) => (p ? likeMakers.get(p)?.name : undefined);
export const likeMakerNamed = (name: string | undefined) => (name ? likeByName.get(name) : undefined);

/** A pick step with words (odd / even, prime / composite / neither, factor / multiple). */
export function pickStep(prompt: ReactNode, choices: string[], correct: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; why?: Record<number, string> }): ChoiceStep {
  return { kind: "choice", prompt, choices, correct, hint: o.hint, explain: o.explain, showMe: o.showMe, why: o.why };
}

/** Round 4, item 26: a wrong choice's own message (shared opt-in `ChoiceStep.why`), on any choice step. */
export const withWhy = (st: ChoiceStep, why: Record<number, string>): ChoiceStep => ({ ...st, why });
