import type { ReactNode } from "react";
import { Toned, type WordTone } from "../../../shared/components/colorWords";
import { palette } from "../../../shared/lib/palette";

/*
 * Color-matched words for MG5 Place Value to 1000 (Mr. Lee 2026-12-03, look
 * report decision 1): hundreds GREEN, tens BLUE (tone a), ones ORANGE (tone b),
 * VIOLET (tone c) only for pieces that move or bundle. Words and digits use the
 * same colors as the blocks in Explore, Check for Understanding and Practice.
 * Never in a Test (don't import this from a *Test.tsx file).
 *
 * The shared tones are a/b/c only (shared/components/colorWords.tsx,
 * shared/engine/controls.tsx), so green is a lab-local tone "h" here: CSS
 * variables --qh / --qh-soft / --qh-text in MG5_PlaceValueTo1000Lab_styles.css.
 * To move to shared later as a 4th tone.
 */

/** Hundreds green (lab-local, see above). */
export const GREEN = "var(--qh, #16a34a)";
export const GREEN_SOFT = "var(--qh-soft, #dcfce7)";
export const BLUE = palette.a;
export const ORANGE = palette.b;
export const VIOLET = palette.c;

/**
 * The hundreds tone for shared parts that only type a/b/c (KCheck `tone`,
 * NumberStep `tone`, Stepper `tone`): they build the class name `q${tone}` /
 * `tone-${tone}`, and the lab stylesheet styles `qh` / `tone-h`. To move to
 * shared later.
 */
export const TONE_H = "h" as unknown as "a";

export type PvTone = WordTone | "h";

/** Green hundreds words (like QA/QB/QC). */
export const QH = ({ children }: { children: ReactNode }) => <span className="qh-text">{children}</span>;

/** A word or number in a place-value tone. */
export const T3 = ({ tone, children }: { tone: PvTone; children: ReactNode }) => (tone === "h" ? <QH>{children}</QH> : <Toned tone={tone}>{children}</Toned>);

// Group 1: hundreds words. Group 2: tens words. Group 3: ones words. Group 4: a lone number.
const PART_RE =
  /\b((?:\d+|a|new|\w+) hundreds?|hundreds|(?:\d+ )?(?:big )?squares?)\b|\b((?:\d+|a|new) tens?|tens|(?:\d+ )?sticks?)\b|\b((?:\d+ )?ones|\d+ one|(?:\d+ )?(?:small )?cubes?)\b|\b(\d+)\b/gi;
const NUM_WORDS = new Set(["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "a", "new"]);

/**
 * Colors the hundreds, tens and ones words in a sentence: "3 hundreds" and
 * "big squares" green, "4 tens" and "sticks" blue, "2 ones" and "cubes"
 * orange. `nums` colors lone numbers too ({ 300: "h", 40: "a", 2: "b" } for
 * "342 = 300 + 40 + 2"). `tens` / `ones` override a part's tone (violet "c"
 * for pieces that move).
 */
export function pv(text: string, opts: { nums?: Record<number, PvTone>; tens?: PvTone; ones?: PvTone; hundreds?: PvTone } = {}): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  PART_RE.lastIndex = 0;
  while ((m = PART_RE.exec(text))) {
    let tone: PvTone | undefined;
    if (m[1]) {
      // "\w+ hundred" only for number words ("three hundred"), not "the hundreds".
      const first = m[1].split(" ")[0].toLowerCase();
      if (m[1].includes(" hundred") && !/^\d+$/.test(first) && !NUM_WORDS.has(first)) {
        PART_RE.lastIndex = m.index + first.length;
        continue;
      }
      tone = opts.hundreds ?? "h";
    } else if (m[2]) tone = opts.tens ?? "a";
    else if (m[3]) tone = opts.ones ?? "b";
    else if (m[4]) tone = opts.nums?.[Number(m[4])];
    if (!tone) continue;
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <T3 key={m.index} tone={tone}>
        {m[0]}
      </T3>
    );
    last = m.index + m[0].length;
  }
  if (out.length === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** `pv` with a number's parts colored too: 342 → 300 green, 40 blue, 2 orange (0 parts skipped). */
export const pvN = (text: string, n: number, extra: Record<number, PvTone> = {}) => {
  const h = Math.floor(n / 100) * 100;
  const t = Math.floor((n % 100) / 10) * 10;
  const o = n % 10;
  const nums: Record<number, PvTone> = { ...extra };
  if (h > 0 && nums[h] === undefined) nums[h] = "h";
  if (t > 0 && nums[t] === undefined) nums[t] = "a";
  if (o > 0 && nums[o] === undefined) nums[o] = "b";
  return pv(text, { nums });
};

/** A 3-digit number with each digit in its place's color (342: 3 green, 4 blue, 2 orange). Other numbers stay plain. */
export function Digits({ n }: { n: number }) {
  if (n < 100 || n > 999) return <>{n}</>;
  const s = String(n);
  return (
    <span data-tts-say={s} style={{ fontVariantNumeric: "tabular-nums" }}>
      <QH>{s[0]}</QH>
      <Toned tone="a">{s[1]}</Toned>
      <Toned tone="b">{s[2]}</Toned>
    </span>
  );
}

/** Every 3-digit number in a sentence written with its digits colored by place. */
export function digitsIn(text: string): ReactNode {
  const parts = text.split(/\b(\d{3})\b/);
  if (parts.length === 1) return text;
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <Digits key={i} n={Number(p)} /> : p))}
    </>
  );
}

/** "Count by 5s" with the voice saying "fives" (the read-aloud voice says "5 s" otherwise). */
const BY_WORD: Record<number, string> = { 1: "ones", 2: "twos", 5: "fives", 10: "tens", 100: "hundreds" };
export const BySkip = ({ n }: { n: number }) => <span data-tts-say={BY_WORD[n] ?? `${n}s`}>{n === 1 ? "1s" : `${n}s`}</span>;
export const bySkipWord = (n: number) => BY_WORD[n] ?? `${n}s`;

/** Singular/plural: "1 hundred" / "3 hundreds" (plain strings; they live in logic.ts so Tests can use them too). */
export { hundredsW, tensW, onesW, isAre } from "../logic";
