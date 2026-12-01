import type { ReactNode } from "react";
import { QA, QB, QC } from "../../../shared/engine/controls";

/*
 * Color-matched words (Mr. Lee 2026-12-01, from MG1 Unit 2; all labs): the
 * words and numbers for a part use the same color as that part in the
 * picture, in Explore, Check for Understanding and Practice. Never in a Test
 * (Tests stay plain, so don't import this from a *Test.tsx file).
 *
 * In this lab the sticks (tens) are blue (tone a) and the cubes (ones) are
 * orange (tone b), so "3 tens", "tens", "a ten", "sticks" are blue and
 * "6 ones", "ones", "cubes" are orange. "one" on its own ("one row") and
 * "ten" on its own ("ten more") are left plain: they aren't a part.
 */

type Tone = "a" | "b" | "c" | "good" | "plain";

const Toned = ({ tone, children }: { tone: Tone; children: ReactNode }) =>
  tone === "a" ? <QA>{children}</QA> : tone === "b" ? <QB>{children}</QB> : tone === "c" ? <QC>{children}</QC> : tone === "good" ? <span style={{ color: "var(--good)", fontWeight: 700 }}>{children}</span> : <>{children}</>;

// Group 1: a tens phrase. Group 2: a ones phrase. Group 3: a lone number (colored only if listed in `nums`).
const PART_RE = /\b((?:\d+|a|new) tens?|tens|(?:\d+ )?sticks?)\b|\b((?:\d+ )?ones|\d+ one|(?:\d+ )?cubes?)\b|\b(\d+)\b/gi;

/**
 * Colors the tens and ones words in a sentence. `tens` / `ones` override the
 * tone (e.g. Unit 4's moving ten is violet "c"; a taken-away ten is orange "b").
 * `nums` colors lone numbers too, e.g. `{ 30: "a", 6: "b" }` for "36 = 30 + 6".
 */
export function pv(text: string, opts: { tens?: Tone; ones?: Tone; nums?: Record<number, Tone> } = {}): ReactNode {
  const tensTone = opts.tens ?? "a";
  const onesTone = opts.ones ?? "b";
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  PART_RE.lastIndex = 0;
  while ((m = PART_RE.exec(text))) {
    const numTone = m[3] ? opts.nums?.[Number(m[3])] : undefined;
    if (m[3] && !numTone) continue;
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <Toned key={m.index} tone={numTone ?? (m[1] ? tensTone : onesTone)}>
        {m[0]}
      </Toned>
    );
    last = m.index + m[0].length;
  }
  if (out.length === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** "36 = 30 + 6" lines for `tens` tens and `ones` ones: the tens words and value blue, the ones words and value orange. */
export const pvTO = (text: string, tens: number, ones: number) => pv(text, { nums: { [tens * 10]: "a", [ones]: "b" } });

/** Colors whole numbers by tone ("36 and 63": 36 blue, 63 orange), for Unit 3 where each number has its own color. */
export function pvNums(text: string, tones: Record<number, Tone>): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  const re = /\b\d+\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const tone = tones[Number(m[0])];
    if (!tone) continue;
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <Toned key={m.index} tone={tone}>
        {m[0]}
      </Toned>
    );
    last = m.index + m[0].length;
  }
  if (out.length === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** A number sentence made of toned parts: eq([36, "=", [30, "a"], "+", [6, "b"]]) → "36 = 30 + 6" with 30 blue and 6 orange. */
export function eq(parts: (string | number | [string | number, Tone])[]): ReactNode {
  return (
    <>
      {parts.map((p, i) => {
        const sep = i === 0 || p === "." ? "" : " ";
        if (Array.isArray(p))
          return (
            <span key={i}>
              {sep}
              <Toned tone={p[1]}>{p[0]}</Toned>
            </span>
          );
        return (
          <span key={i}>
            {sep}
            {p}
          </span>
        );
      })}
    </>
  );
}
