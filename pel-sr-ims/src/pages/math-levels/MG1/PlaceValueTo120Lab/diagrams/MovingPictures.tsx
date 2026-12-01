import type { ReactNode } from "react";
import { palette, diagramFont } from "../../../shared/lib/palette";
import { useSteps } from "../../../shared/anim/timing";
import { Equation, ensureStyle, TONE, type EqTerm } from "../../../shared/anim/Equation";
import { StepSay } from "../../../shared/anim/voice";
import { BaseTenBlocks, TensStick } from "./BaseTenBlocks";
import { HundredChart } from "./HundredChart";
import { countStepMs } from "./timing";
import { onesW, tensW } from "../units/words";
import { QA, QB, QC } from "../../../shared/engine/controls";
import { eq, pv, pvNums } from "./colorWords";

/*
 * MG1 Place Value to 120: Explore moving pictures (Mr. Lee 2026-12-01,
 * "Step 2" of the Explore animation plan, _planning/reviews/AllLabs_ExploreAnimations/).
 * Each player is one example of an ExploreCarousel (shared/anim): it takes
 * `playing` / `keepEnd` / `onFinished` and moves before → action → after,
 * about one item a second (the read-aloud pace), picture first, then the
 * number sentence. Step -1 is the "before" picture (stopped).
 *
 *   - BuildPlayer (Unit 2): sticks slide in "10, 20", then cubes "21 … 24",
 *     then "24 = 2 tens + 4 ones" and "24 = 20 + 4".
 *   - TenMovePlayer (Unit 4): the marker slides down (10 more) or up (10 less)
 *     one row while a stick comes in or is taken away; the ones stay the same.
 *   - TakeTensPlayer (Unit 4): 5 tens, take away 2 tens, 3 tens are left;
 *     "5 tens − 2 tens = 3 tens" turns into "50 − 20 = 30".
 *   - ComparePlayer (Unit 3): the tens pair off one to one, the extra sticks
 *     glow (same tens: then the ones pair off), then the sign turns its open
 *     side to the bigger number.
 *   - CountHopPlayer (Unit 1): a marker hops one box at a time across a row
 *     end ("Next row.") and past 100.
 *
 * Step captions are read aloud as they appear (Mr. Lee 2026-12-01, anim
 * review C1-01; shared/anim/voice StepSay), not by "Read all" (they are
 * aria-hidden). The carousel's `say` line is the tab's summary.
 */

export interface PlayerProps {
  playing: boolean;
  keepEnd: boolean;
  onFinished: () => void;
}

/** A wait that matches the read-aloud speed (about 1 s per item). */
const beat = (k = 1) => () => Math.round(countStepMs() * k);

const GLOW_STYLE_ID = "pv120-moving-style";
const GLOW_CSS = `
@keyframes pv120Glow { 50% { opacity: .35; } }
.pv120-glow { animation: pv120Glow 1.1s ease-in-out infinite; }
@keyframes pv120TurnLt { from { transform: rotate(90deg); } to { transform: rotate(0deg); } }
@keyframes pv120TurnGt { from { transform: rotate(-90deg); } to { transform: rotate(0deg); } }
.pv120-turn-lt { animation: pv120TurnLt .9s ease-in-out both; }
.pv120-turn-gt { animation: pv120TurnGt .9s ease-in-out both; }
@media (prefers-reduced-motion: reduce) { .pv120-glow, .pv120-turn-lt, .pv120-turn-gt { animation: none; } }
`;
function ensureMovingStyle() {
  ensureStyle();
  if (typeof document === "undefined" || document.getElementById(GLOW_STYLE_ID)) return;
  const el = document.createElement("style");
  el.id = GLOW_STYLE_ID;
  el.textContent = GLOW_CSS;
  document.head.appendChild(el);
}

/** The caption under a moving picture (what is happening now; read aloud as it changes, shared/anim/voice). */
function Caption({ children }: { children: ReactNode }) {
  return <StepSay style={{ marginTop: 6 }}>{children}</StepSay>;
}

/** A words-and-numbers line ("24 = 2 tens + 4 ones") in the parts' colors; pops in when it first shows. */
function WordLine({ parts }: { parts: { text: string; tone?: "a" | "b" | "c" }[] }) {
  return (
    <div className="atf-pop" role="img" aria-label={parts.map((p) => p.text).join(" ")} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, fontSize: 28, fontWeight: 900, lineHeight: 1.1 }}>
      {parts.map((p, i) => (
        <span key={i} style={{ color: p.tone ? TONE[p.tone] : palette.muted }}>
          {p.text}
        </span>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 2: build a number from sticks and cubes
// ---------------------------------------------------------------------------

/** Build `tens` tens and `ones` ones: sticks slide in (10, 20…), then cubes (count on), then the two number sentences. */
export function BuildPlayer({ tens, ones, playing, keepEnd, onFinished }: PlayerProps & { tens: number; ones: number }) {
  ensureMovingStyle();
  const n = tens * 10 + ones;
  const zeroStep = ones === 0 ? 1 : 0;
  const line1 = tens + ones + zeroStep;
  const line2 = line1 + 1;
  const count = line2 + 1;
  const i = useSteps({ count, waitOf: (k) => (k >= line1 ? countStepMs() * 2 : countStepMs()), playing, onFinished, keepEnd, reduceJump: true });
  const shownTens = Math.max(0, Math.min(tens, i + 1));
  const shownOnes = Math.max(0, Math.min(ones, i + 1 - tens));
  const say =
    i < 0
      ? `Let's build ${n}.`
      : i < tens
        ? `${(i + 1) * 10}`
        : i < tens + ones
          ? `${i + 1 - tens + tens * 10}`
          : zeroStep && i === tens
            ? "No cubes. 0 ones."
            : i === line1
              ? `${n} is ${tensW(tens)} and ${onesW(ones)}.`
              : `${n} = ${tens * 10} + ${ones}.`;
  return (
    <div data-tts-skip>
      {/* 0 ones (anim review C1-06): from the "No cubes" step the empty ones spot is ringed
          (a dashed box); its room is kept from the start so nothing grows. */}
      <BaseTenBlocks
        tens={shownTens}
        ones={shownOnes}
        tenTone="a"
        oneTone="b"
        labels={{ tens: "value", ones: "total" }}
        room={{ tens, ones: Math.max(ones, zeroStep) }}
        ring={zeroStep && i >= tens ? "ones" : undefined}
        enter
      />
      {/* Color-matched words (Mr. Lee 2026-12-01): the tens counted in blue like the sticks, the ones in orange like the cubes. */}
      <Caption>{i < 0 ? say : i < tens ? <QA>{say}</QA> : i < tens + ones ? <QB>{say}</QB> : i === line2 ? eq([[n, "c"], "=", [tens * 10, "a"], "+", [ones, "b"], "."]) : pv(say)}</Caption>
      <div style={{ minHeight: 84, display: "flex", flexDirection: "column", gap: 6 }}>
        {i >= line1 && (
          <WordLine
            parts={[
              { text: String(n), tone: "c" },
              { text: "=" },
              { text: tensW(tens), tone: "a" },
              { text: "+" },
              { text: onesW(ones), tone: "b" },
            ]}
          />
        )}
        {i >= line2 && <Equation terms={[{ n, tone: "c" }, "=", { n: tens * 10, tone: "a", found: true }, "+", { n: ones, tone: "b", found: true }]} />}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 4: 10 more / 10 less (one row down / up) and taking away tens
// ---------------------------------------------------------------------------

/** The chart rows around two numbers (a row above and below), within 1-120. */
const rowsAround = (x: number, y: number) => {
  const lo = Math.floor((Math.min(x, y) - 1) / 10) * 10 + 1;
  const hi = Math.ceil(Math.max(x, y) / 10) * 10;
  return { min: Math.max(1, lo - 10), max: Math.min(120, hi + 10) };
};

interface MoveStep {
  /** Where the marker is. */
  at: number;
  /** Sticks drawn, and how many of the last ones are crossed out. */
  sticks: number;
  crossed: number;
  /** The end cell is marked, the cubes ringed ("the ones stay the same"), the equation done. */
  end: boolean;
  ringOnes: boolean;
  eq: boolean;
  say: string;
}

const ROWS_WORD = ["", "one row", "two rows", "three rows"];

function moveSteps(start: number, dir: "more" | "less", tens: number): MoveStep[] {
  const t = Math.floor(start / 10);
  const o = start % 10;
  const end = dir === "more" ? start + 10 * tens : start - 10 * tens;
  const base = { at: start, sticks: t, crossed: 0, end: false, ringOnes: false, eq: false };
  const out: MoveStep[] = [{ ...base, say: `${start} is ${tensW(t)} and ${onesW(o)}.` }];
  if (dir === "more" && tens === 1) {
    out.push({ ...base, at: end, sticks: t + 1, say: "10 more. Go down one row. 1 more stick." });
  } else if (dir === "more") {
    // Adding tens (anim review C1-02): one row and one stick at a time.
    out.push({ ...base, say: `Add ${tensW(tens)}. Go down ${ROWS_WORD[tens]}.` });
    for (let k = 1; k <= tens; k++) out.push({ ...base, at: start + 10 * k, sticks: t + k, say: `${start + 10 * k}. 1 more stick.` });
  } else {
    out.push({ ...base, at: end, crossed: tens, say: tens === 1 ? "10 less. Go up one row. Take away 1 stick." : `${tensW(tens)} less. Go up ${ROWS_WORD[tens]}.` });
  }
  const last = out[out.length - 1];
  const after = { ...last, at: end, sticks: dir === "more" ? t + tens : t - tens, crossed: 0, end: true };
  out.push({ ...after, ringOnes: true, say: `${end}. The ones stay the same.` });
  out.push({ ...after, ringOnes: true, eq: true, say: `${start} ${dir === "more" ? "+" : "−"} ${10 * tens} = ${end}.` });
  return out;
}

/**
 * 10 more (`dir` "more"): the marker slides DOWN one row, a stick slides into
 * the blocks. 10 less: the marker slides UP one row, a stick is crossed out,
 * then taken away. `tens` > 1 (adding tens, anim review C1-02): one row and
 * one stick at a time. The ones stay the same (the cubes are ringed, C1-07).
 * Then "46 + 10 = 56". Colors (C1-11): the start is blue like its sticks and
 * cell; the moving ten is violet like the "10" and the hop arrow; the end is
 * green, like its cell (not orange like the cubes).
 */
export function TenMovePlayer({ start, dir, tens = 1, playing, keepEnd, onFinished }: PlayerProps & { start: number; dir: "more" | "less"; tens?: number }) {
  ensureMovingStyle();
  const steps = moveSteps(start, dir, tens);
  const end = dir === "more" ? start + 10 * tens : start - 10 * tens;
  const t = Math.floor(start / 10);
  const o = start % 10;
  const i = useSteps({ count: steps.length, waitOf: beat(2), playing, onFinished, keepEnd, reduceJump: true });
  // Step 0 rings the start (anim review C1-14: Play does something at once).
  const st = steps[Math.max(0, i)];
  const { min, max } = rowsAround(start, end);
  const violet = palette.c;
  const terms: EqTerm[] = [
    { n: start, tone: "a" },
    dir === "more" ? "+" : "−",
    { n: 10 * tens, tone: "c" },
    "=",
    st.eq ? { sign: String(end), color: palette.good, found: true } : { sign: "?", unknown: true },
  ];
  return (
    <div data-tts-skip>
      <Equation terms={terms} label={`${start} ${dir === "more" ? "plus" : "minus"} ${10 * tens} equals ${st.eq ? end : "what number"}`} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
        <div style={{ flex: "1 1 300px", minWidth: 0 }}>
          <HundredChart
            min={min}
            max={max}
            marks={[{ n: start, tone: "a" }, ...(st.end ? [{ n: end, tone: "good" as const }] : [])]}
            hop={st.at !== start ? { from: start, to: st.at } : undefined}
            token={i >= 0 ? st.at : undefined}
          />
        </div>
        <div style={{ flex: "0 1 220px", minWidth: 160 }}>
          <BaseTenBlocks
            tens={st.sticks}
            ones={o}
            tenTone="a"
            oneTone="b"
            takeTens={st.crossed}
            ring={st.ringOnes ? "ones" : i === 0 ? "tens" : undefined}
            room={{ tens: Math.max(t, t + (dir === "more" ? tens : 0)), ones: o }}
            enter={dir === "more" ? { tensFrom: t } : undefined}
            // The moving ten(s): violet like the "10".
            stickColor={(k) => (dir === "more" ? (k >= t ? violet : undefined) : k >= st.sticks - st.crossed && st.crossed > 0 ? violet : undefined)}
          />
        </div>
      </div>
      {/* Color-matched words (Mr. Lee 2026-12-01): the start's tens and ones like its blocks, the
          moving ten(s) violet like the moving sticks, the equation like the one above. */}
      <StepSay style={{ marginTop: 6 }}>
        {i <= 0 || st.say.includes("stay the same")
          ? pv(st.say)
          : st.eq
            ? pv(st.say, { nums: { [start]: "a", [10 * tens]: "c", [end]: "good" } })
            : pv(st.say, { tens: "c" })}
      </StepSay>
    </div>
  );
}

/**
 * Take away tens: 5 sticks (10 … 50), the 2 to take turn violet and are crossed
 * out, then gone; 3 tens are left; "5 tens − 2 tens = 3 tens", then
 * "50 − 20 = 30". Colors (anim review C1-11, round 3 C3-03): what is taken is
 * violet like "2 tens" (as the "10 less" stick; orange means ones in this
 * lab); what is left is blue like "3 tens".
 */
export function TakeTensPlayer({ tens, take, playing, keepEnd, onFinished }: PlayerProps & { tens: number; take: number }) {
  ensureMovingStyle();
  const left = tens - take;
  const i = useSteps({ count: 5, waitOf: beat(2), playing, onFinished, keepEnd, reduceJump: true });
  const s = Math.max(0, i);
  const say = [
    `${tensW(tens)}. That is ${tens * 10}.`,
    `Take away ${tensW(take)}.`,
    `${tensW(left)} ${left === 1 ? "is" : "are"} left. ${Array.from({ length: left }, (_, k) => (k + 1) * 10).join(", ")}.`,
    `${tensW(tens)} − ${tensW(take)} = ${tensW(left)}.`,
    `${tens * 10} − ${take * 10} = ${left * 10}.`,
  ][s];
  return (
    <div data-tts-skip>
      <BaseTenBlocks
        tens={s >= 2 ? left : tens}
        ones={0}
        tenTone="a"
        takeTens={s === 1 ? take : 0}
        // Step 0 rings the sticks (C1-14); the tens to take away turn violet (C1-11, C3-03).
        ring={i === 0 ? "tens" : undefined}
        stickColor={(k) => (s === 1 && k >= left ? palette.c : undefined)}
        labels={{ tens: "value" }}
        room={{ tens, ones: 0 }}
      />
      {/* Color-matched words (Mr. Lee 2026-12-01): what is left blue, what is taken violet, as in the picture (C3-03). */}
      <StepSay style={{ marginTop: 6 }}>
        {s === 0 ? (
          pv(say, { nums: { [tens * 10]: "a" } })
        ) : s === 1 ? (
          pv(say, { tens: "c" })
        ) : s === 3 ? (
          <>
            <QA>{tensW(tens)}</QA> − <QC>{tensW(take)}</QC> = <QA>{tensW(left)}</QA>.
          </>
        ) : s === 4 ? (
          pv(say, { nums: { [tens * 10]: "a", [take * 10]: "c", [left * 10]: "a" } })
        ) : (
          pv(say)
        )}
      </StepSay>
      <div style={{ minHeight: 84, display: "flex", flexDirection: "column", gap: 6 }}>
        {s >= 3 && (
          <WordLine
            parts={[
              { text: tensW(tens), tone: "a" },
              { text: "−" },
              { text: tensW(take), tone: "c" },
              { text: "=" },
              { text: tensW(left), tone: "a" },
            ]}
          />
        )}
        {s >= 4 && <Equation terms={[{ n: tens * 10, tone: "a", found: true }, "−", { n: take * 10, tone: "c", found: true }, "=", { n: left * 10, tone: "a", found: true }]} />}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 3: compare two numbers (tens first, then ones)
// ---------------------------------------------------------------------------

interface CompareStep {
  pairT: number;
  pairO: number;
  glow: "tens" | "ones" | null;
  sign: boolean;
  say: string;
  wait: number;
}

function compareSteps(a: number, b: number): CompareStep[] {
  const [tA, oA, tB, oB] = [Math.floor(a / 10), a % 10, Math.floor(b / 10), b % 10];
  const big = Math.max(a, b);
  const out: CompareStep[] = [];
  const base = { pairT: 0, pairO: 0, glow: null, sign: false } as const;
  out.push({ ...base, say: a === b ? `${a} and ${b}. Is one bigger?` : `${a} and ${b}. Which is bigger?`, wait: 1.5 });
  const minT = Math.min(tA, tB);
  // One beat per pair (anim review C1-18); "Look at" says what to watch (E1-04).
  for (let k = 1; k <= minT; k++) out.push({ ...base, pairT: k, say: "Look at the tens.", wait: 1 });
  let last: CompareStep = { ...base, pairT: minT, say: "", wait: 1 };
  if (tA !== tB) {
    last = { ...last, glow: "tens", say: `${big} has more tens. ${big} is bigger.`, wait: 2.2 };
    out.push(last);
    // The trap (anim review C1-05): the smaller number can have more ones. Ring them, say why they don't decide.
    const small = Math.min(a, b);
    if (small % 10 > big % 10) out.push({ ...last, glow: "ones", say: `${small} has more ones. But ${big} has more tens.`, wait: 2.2 });
  } else {
    out.push({ ...last, say: "Same tens.", wait: 1.6 });
    const minO = Math.min(oA, oB);
    for (let k = 1; k <= minO; k++) out.push({ ...last, pairO: k, say: "Look at the ones.", wait: 1 });
    last = { ...last, pairO: minO };
    last = oA !== oB ? { ...last, glow: "ones", say: `${big} has more ones. ${big} is bigger.`, wait: 2.2 } : { ...last, say: "Same ones too. They are the same.", wait: 2 };
    out.push(last);
  }
  out.push({ ...last, sign: true, say: a === b ? "Same number. Use the = sign." : "The open side faces the bigger number.", wait: 2 });
  out.push({ ...last, sign: true, say: a < b ? `${a} is less than ${b}.` : a > b ? `${a} is greater than ${b}.` : `${a} is equal to ${b}.`, wait: 2 });
  return out;
}

const C_ROD_W = 22;
const C_ROD_H = 130;
const C_PITCH = 32;
const C_ONE = 20;
const C_ONE_PITCH = 26;
const C_LABEL_W = 62;
// Chunk by 5 (Mr. Lee 2026-12-01): one row per number keeps the pairs lined up,
// so instead of a second row there is a wider gap after every 5 sticks or cubes.
const C_CHUNK = 12;
const chunk = (k: number) => Math.floor(k / 5) * C_CHUNK;

/**
 * Two numbers as rows of sticks and cubes, one above the other. The tens pair
 * off one to one (a green band joins each pair); the extra sticks glow. With
 * the same tens, the ones pair off next. Then the sign turns its open side
 * toward the bigger number: "36 < 63".
 */
export function ComparePlayer({ a, b, playing, keepEnd, onFinished }: PlayerProps & { a: number; b: number }) {
  ensureMovingStyle();
  const steps = compareSteps(a, b);
  const i = useSteps({ count: steps.length, waitOf: (k) => Math.round(steps[k].wait * countStepMs()), playing, onFinished, keepEnd, reduceJump: true });
  const st = steps[Math.max(0, i)];
  const rows = [
    { n: a, t: Math.floor(a / 10), o: a % 10, tone: "a" as const },
    { n: b, t: Math.floor(b / 10), o: b % 10, tone: "b" as const },
  ];
  const maxT = Math.max(rows[0].t, rows[1].t);
  const maxO = Math.max(rows[0].o, rows[1].o, 1);
  const cubeX0 = C_LABEL_W + maxT * C_PITCH + chunk(Math.max(0, maxT - 1)) + 18;
  const width = cubeX0 + maxO * C_ONE_PITCH + chunk(Math.max(0, maxO - 1)) + 10;
  const rowY = [12, 12 + C_ROD_H + 34];
  const height = rowY[1] + C_ROD_H + 12;
  const stickX = (k: number) => C_LABEL_W + k * C_PITCH + chunk(k);
  const cubeX = (k: number) => cubeX0 + k * C_ONE_PITCH + chunk(k);
  const cubeY = (r: number) => rowY[r] + C_ROD_H - C_ONE;
  const minT = Math.min(rows[0].t, rows[1].t);
  const minO = Math.min(rows[0].o, rows[1].o);
  const color = (tone: "a" | "b") => (tone === "a" ? palette.a : palette.b);
  const sign = a < b ? "<" : a > b ? ">" : "=";
  return (
    <div data-tts-skip>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${a} and ${b} as sticks and cubes`} style={{ display: "block", width: "100%", maxWidth: width * 1.2, height: "auto", fontFamily: diagramFont }}>
        {/* Matched pairs: a green band joins the two sticks (or cubes). */}
        {Array.from({ length: st.pairT }, (_, k) => (
          <rect key={`pt${k}`} className="atf-fade" x={stickX(k) - 4} y={rowY[0] - 4} width={C_ROD_W + 8} height={rowY[1] + C_ROD_H + 8 - rowY[0]} rx={8} style={{ fill: palette.goodSoft }} />
        ))}
        {Array.from({ length: st.pairO }, (_, k) => (
          <rect key={`po${k}`} className="atf-fade" x={cubeX(k) - 3} y={cubeY(0) - 3} width={C_ONE + 6} height={cubeY(1) + C_ONE + 6 - cubeY(0)} rx={6} style={{ fill: palette.goodSoft }} />
        ))}
        {rows.map((r, ri) => (
          <g key={ri}>
            <text x={6} y={rowY[ri] + C_ROD_H / 2 + 10} fontSize={28} fontWeight={900} style={{ fill: color(r.tone) }}>
              {r.n}
            </text>
            {Array.from({ length: r.t }, (_, k) => (
              <TensStick key={`s${k}`} x={stickX(k)} y={rowY[ri]} color={color(r.tone)} />
            ))}
            {Array.from({ length: r.o }, (_, k) => (
              <rect key={`c${k}`} x={cubeX(k)} y={cubeY(ri)} width={C_ONE} height={C_ONE} rx={4} style={{ fill: color(r.tone), stroke: palette.paper }} strokeWidth={1.5} />
            ))}
            {/* The extras (no partner) glow. */}
            {st.glow === "tens" && r.t > minT && (
              <rect className="pv120-glow" x={stickX(minT) - 5} y={rowY[ri] - 5} width={stickX(r.t - 1) - stickX(minT) + C_ROD_W + 10} height={C_ROD_H + 10} rx={8} fill="none" style={{ stroke: palette.good }} strokeWidth={4} />
            )}
            {st.glow === "ones" && r.o > minO && (
              <rect className="pv120-glow" x={cubeX(minO) - 4} y={cubeY(ri) - 4} width={cubeX(r.o - 1) - cubeX(minO) + C_ONE + 8} height={C_ONE + 8} rx={6} fill="none" style={{ stroke: palette.good }} strokeWidth={3.5} />
            )}
          </g>
        ))}
      </svg>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 40, fontWeight: 900, lineHeight: 1, marginTop: 8 }} role="img" aria-label={st.sign ? `${a} ${sign} ${b}` : `${a} what ${b}`}>
        <span style={{ color: palette.a }}>{a}</span>
        {st.sign ? (
          sign === "=" ? (
            <span className="atf-pop" style={{ color: palette.c, display: "inline-block" }}>
              =
            </span>
          ) : (
            // The real "<" or ">" glyph turns from pointing up to face the bigger number. With no
            // animation (reduced motion) it is still the right sign (anim review C1-04).
            <span className={sign === "<" ? "pv120-turn-lt" : "pv120-turn-gt"} style={{ color: palette.c, display: "inline-block" }}>
              {sign}
            </span>
          )
        ) : (
          <span style={{ display: "inline-grid", placeItems: "center", minWidth: 50, height: 50, border: `3px dashed ${palette.muted}`, borderRadius: 10, color: palette.muted, fontSize: 30 }}>?</span>
        )}
        <span style={{ color: palette.b }}>{b}</span>
      </div>
      {/* Each number in its own color, like its row of blocks (Mr. Lee 2026-12-01). */}
      <Caption>{a !== b ? pvNums(st.say, { [a]: "a", [b]: "b" }) : st.say}</Caption>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Unit 1: count on, one box at a time
// ---------------------------------------------------------------------------

/** A marker hops from `from` to `to`, one box a second; past a row end it says "Next row." The boxes not counted yet are faint. */
export function CountHopPlayer({ from, to, min, max, playing, keepEnd, onFinished }: PlayerProps & { from: number; to: number; min: number; max: number }) {
  ensureMovingStyle();
  const count = to - from + 1;
  const i = useSteps({ count, waitOf: () => countStepMs(), playing, onFinished, keepEnd, reduceJump: true });
  const at = from + Math.max(0, i);
  const say = i <= 0 ? `Start at ${from}.` : (at - 1) % 10 === 0 ? `${at}. Next row.` : `${at}.`;
  return (
    <div data-tts-skip>
      <HundredChart
        min={min}
        max={max}
        upTo={at}
        // Before Play nothing is marked; step 0 puts the marker on the start (anim review C1-14).
        token={i >= 0 ? at : undefined}
        marks={i < 0 ? [] : Array.from({ length: at - from + 1 }, (_, k) => ({ n: from + k, tone: k === 0 ? ("a" as const) : ("b" as const) }))}
      />
      <Caption>{say}</Caption>
    </div>
  );
}
