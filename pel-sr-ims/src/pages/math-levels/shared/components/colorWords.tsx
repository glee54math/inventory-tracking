import type { ReactNode } from "react";
import { QA, QB, QC } from "../engine/controls";

/*
 * Color-matched words (Mr. Lee 2026-12-01, from MG1 Unit 2; all labs): a
 * part's words and numbers use the same color as that part in the picture,
 * in Explore, Check for Understanding and Practice. Never in a Test (don't
 * import this from a *Test.tsx file). Moved here from MG1's colorWords
 * (numTones / eq) on 2026-12-01 for MK2; MG1 keeps its tens/ones helper (pv)
 * and re-exports these.
 */

export type WordTone = "a" | "b" | "c" | "h" | "k" | "good" | "plain";

/**
 * Hundreds green (tone "h"; MG5 Place Value to 1000, moved here 2026-12-03).
 * Styled by lab-base.css `.qh-text`; a lab may set --qh-text for dark mode.
 */
export const QH = ({ children }: { children: ReactNode }) => <span className="qh-text">{children}</span>;

/**
 * Thousands pink (tone "k"; added 2026-12-11, MG7 Multiplying Bigger Numbers; additive).
 * Styled by lab-base.css `.qk-text`.
 */
export const QK = ({ children }: { children: ReactNode }) => <span className="qk-text">{children}</span>;

export const Toned = ({ tone, children }: { tone: WordTone; children: ReactNode }) =>
  tone === "k" ? <QK>{children}</QK> : tone === "h" ? <QH>{children}</QH> : tone === "a" ? <QA>{children}</QA> : tone === "b" ? <QB>{children}</QB> : tone === "c" ? <QC>{children}</QC> : tone === "good" ? <span style={{ color: "var(--good)", fontWeight: 700 }}>{children}</span> : <>{children}</>;

/** Colors whole numbers by value ("36 and 63": 36 blue, 63 orange). Numbers not in `tones` stay plain. */
export function numTones(text: string, tones: Record<number, WordTone>): ReactNode {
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

/**
 * Colors numbers IN ORDER: each [value, tone] colors the next number in the
 * text equal to that value, so repeats work ("5 and 5 make 10" with
 * [[5, "a"], [5, "b"]]). When the list runs out it starts over, so one list
 * covers a sentence said twice ("4 and 2 make 6. 4 + 2 = 6.").
 */
export function seqTones(text: string, seq: [number, WordTone][]): ReactNode {
  if (seq.length === 0) return text;
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  const re = /\b\d+\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    let hit = -1;
    // The next expected value; if this number isn't it but starts the list again, restart.
    if (Number(m[0]) === seq[k % seq.length][0]) hit = k % seq.length;
    else if (Number(m[0]) === seq[0][0] && k % seq.length !== 0) hit = 0;
    // A line may skip ahead ("2 went away." names the taken number without the start;
    // MK2 anim review C1-07): take the next listed value that matches.
    else for (let j = (k % seq.length) + 1; j < seq.length && hit < 0; j++) if (Number(m[0]) === seq[j][0]) hit = j;
    if (hit < 0) continue;
    k = hit + 1;
    const tone = seq[hit][1];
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

/**
 * Colors whole words or numbers by text ("Mia has 5. Theo has 3." with
 * { Mia: "a", 5: "a", Theo: "b", 3: "b" }): names in a story in their row's
 * color, with their numbers (MK2 anim review C1-08, 2026-12-01). Every
 * match of a key is colored; "Mia's" colors the name.
 */
export function wordTones(text: string, tones: Record<string, WordTone>): ReactNode {
  const keys = Object.keys(tones).filter((k) => k !== "").sort((x, y) => y.length - x.length);
  if (keys.length === 0) return text;
  const escape = (k: string) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`\\b(${keys.map(escape).join("|")})\\b`, "g");
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <Toned key={m.index} tone={tones[m[1]]}>
        {m[1]}
      </Toned>
    );
    last = m.index + m[0].length;
  }
  if (out.length === 0) return text;
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** A number sentence made of toned parts: eq([36, "=", [30, "a"], "+", [6, "b"]]) → "36 = 30 + 6" with 30 blue and 6 orange. */
export function eq(parts: (string | number | [string | number, WordTone])[]): ReactNode {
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
