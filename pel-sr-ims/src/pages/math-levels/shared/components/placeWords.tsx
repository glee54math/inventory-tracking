import type { ReactNode } from "react";
import { QH, QK, Toned, type WordTone } from "./colorWords";

/*
 * Place-colored words and digits (new shared file 2026-12-05, MG6 Place Value &
 * Fluency to 1000 build): hundreds GREEN (tone "h"), tens BLUE (tone a), ones
 * ORANGE (tone b), VIOLET (tone c) for pieces that move, are new or are broken
 * apart. Words and digits take the same colors as the blocks in Explore, the
 * Check and Practice. Never in a Test (no *Test.tsx imports this file).
 *
 * Copied from MG5 Extending's `diagrams/easColors.tsx` (itself a copy of MG5
 * Place Value's `pvColors.tsx`): this lab is the 3rd consumer, so the helpers
 * move here ("promote on the 2nd real consumer"). Both MG5 labs keep their own
 * copies for now and can import these later; nothing in them changes.
 */

export type PvTone = WordTone;

/** A word or number in a place tone. */
export const T3 = ({ tone, children }: { tone: PvTone; children: ReactNode }) => <Toned tone={tone}>{children}</Toned>;

/** Singular / plural place words: "1 hundred" / "3 hundreds". */
export const hundredsW = (n: number) => (n === 1 ? "1 hundred" : `${n} hundreds`);
export const tensW = (n: number) => (n === 1 ? "1 ten" : `${n} tens`);
export const onesW = (n: number) => (n === 1 ? "1 one" : `${n} ones`);
/** "1 thousand" / "2 thousands" (added 2026-12-11, MG7 Multiplying Bigger Numbers). */
export const thousandsW = (n: number) => (n === 1 ? "1 thousand" : `${n} thousands`);

// Group 1: hundreds words. Group 2: tens words. Group 3: ones words. Group 4: thousands words
// (added 2026-12-11, MG7 Multiplying Bigger Numbers; no earlier caller wrote "thousand", so their
// text is unchanged). Group 5: a lone number.
const PART_RE =
  /\b((?:\d+|a|new|\w+) hundreds?|hundreds|(?:\d+ )?(?:big )?squares?)\b|\b((?:\d+|a|new) tens?|tens|(?:\d+ )?sticks?)\b|\b((?:\d+ )?ones|\d+ one|(?:\d+ )?(?:small )?cubes?)\b|\b((?:\d+|a|new) thousands?|thousands)\b|\b(\d+)\b/gi;
const NUM_WORDS = new Set(["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "a", "new"]);

/**
 * Colors the hundreds, tens and ones words in a sentence: "3 hundreds" and
 * "big squares" green, "4 tens" and "sticks" blue, "2 ones" and "cubes"
 * orange. `nums` colors lone numbers too ({ 60: "a", 70: "a" }). `tens` /
 * `ones` / `hundreds` override a part's tone (violet "c" for pieces that move).
 */
export function pv(text: string, opts: { nums?: Record<number, PvTone>; tens?: PvTone; ones?: PvTone; hundreds?: PvTone; thousands?: PvTone } = {}): ReactNode {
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
    else if (m[4]) tone = opts.thousands ?? "k";
    else if (m[5]) tone = opts.nums?.[Number(m[5])];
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

/**
 * A 2- or 3-digit number with each digit in its place's color (342: 3 green,
 * 4 blue, 2 orange; 47: 4 blue, 7 orange). Other numbers stay plain. The voice
 * reads the whole number.
 */
export function Digits({ n, thousands = false }: { n: number; thousands?: boolean }) {
  // `thousands` (2026-12-11, MG7 Multiplying Bigger Numbers; opt-in): a 4-digit number gets its
  // thousands digit pink. Without it a number over 999 stays plain, as before (MG5 draws 1000 plain).
  if (n < 10 || n > (thousands ? 9999 : 999)) return <>{n}</>;
  const s = String(n);
  return (
    <span data-tts-say={s} style={{ fontVariantNumeric: "tabular-nums" }}>
      {s.length === 4 && <QK>{s[0]}</QK>}
      {s.length >= 3 && <QH>{s[s.length - 3]}</QH>}
      <Toned tone="a">{s[s.length - 2]}</Toned>
      <Toned tone="b">{s[s.length - 1]}</Toned>
    </span>
  );
}

/** "367 + 258" with every number's digits in place colors. */
export function DigitsSum({ nums, op = "+" }: { nums: number[]; op?: "+" | "−" }) {
  return (
    <>
      {nums.map((n, i) => (
        <span key={i}>
          {i > 0 && ` ${op} `}
          <Digits n={n} />
        </span>
      ))}
    </>
  );
}
