import { Scene } from "../../../shared/anim/StepFrameKit";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { MathText } from "../../../shared/components/MathText";
import { AngleScene } from "../apKit";
import { AngleNode, AnglePic, type NRay, type NWedge } from "./AngleNode";

/*
 * Unit 1 (Angles Are Turns) pictures, shared by the unit, its Test and the Module
 * Test. Clock turns (decision 2A: the MG7 minute hand), turns on a dashed circle,
 * two angles side by side (ray length), and k° angles filling a turn.
 */

/** Clock stage. */
export const CL = { w: 250, h: 230, cx: 125, cy: 115, R: 92 } as const;
/** Turn-on-a-circle stage. */
export const TN = { w: 240, h: 220, cx: 120, cy: 110, R: 80 } as const;
const HAND = 54;
const LEN = 96;

/** The minute hand's direction at clock number 12 / 3 / 6 / 9 (p = 0..3 quarters clockwise from 12; may pass 4). */
export const handDir = (p: number) => 90 - 90 * p;
export const CLOCK_NUM = [12, 3, 6, 9] as const;

/** A clockwise turn of the minute hand from quarter s to quarter s + q, as wedges. */
const clockWedge = (s: number, q: number): NWedge => ({ id: "t", from: handDir(s + q), sweep: 90 * q, r: 30 });

/**
 * The minute hand turns from 12 by q quarters (Check / Practice help): asked, the
 * quarters counted one by one ("1", "2", "3"), then each quarter labeled 90°.
 */
export function clockFrames(q: number, o: { start?: number } = {}) {
  const s0 = o.start ?? 0;
  const s = new AngleScene({ ...CL, clock: true, rays: [{ id: "hand", dir: handDir(s0), len: HAND, tone: "c" }] });
  const start = s.snap(`The minute hand starts at ${CLOCK_NUM[s0 % 4]}.`);
  const turned = s.snap(`It turns to ${CLOCK_NUM[(s0 + q) % 4]}.`, {
    rays: [
      { id: "start", dir: handDir(s0), len: HAND },
      { id: "hand", dir: handDir(s0 + q), len: HAND, tone: "c" },
    ],
    wedges: [clockWedge(s0, q)],
  });
  const quarters: NWedge[] = Array.from({ length: q }, (_, i) => ({ id: `q${i}`, from: handDir(s0 + i + 1), sweep: 90, r: 30 + (i % 2) * 8, label: String(i + 1), tone: i % 2 ? "a" : "c" }));
  const counted = s.snap(q === 1 ? "That is 1 of 4 equal turns." : `Count the quarter turns: ${Array.from({ length: q }, (_, i) => i + 1).join(", ")}.`, { wedges: quarters });
  const degs = s.snap(q === 1 ? "A full turn is 360°. 360 ÷ 4 = 90. A quarter turn is 90°." : `Each quarter turn is 90°. ${Array(q).fill(90).join(" + ")} = ${90 * q}.`, { wedges: quarters.map((w) => ({ ...w, label: "90°" })) }, {
    speak: q === 1 ? "A full turn is 360 degrees. 360 divided by 4 is 90. A quarter turn is 90 degrees." : `Each quarter turn is 90 degrees. ${Array(q).fill(90).join(" plus ")} is ${90 * q}.`,
  });
  // Round 2, C2-06: the rest of the full turn on the clock (Practice clock stories: "How many more degrees make a full turn?").
  const m = 90 * q;
  const restW: NWedge = { id: "r", from: handDir(s0), sweep: 360 - m, r: 52, tone: "b", dash: true, fill: false };
  const restAsk = s.snap(`The dashed orange turn goes on to ${CLOCK_NUM[s0 % 4]}. It finishes the full turn.`, { wedges: [{ ...clockWedge(s0, q), label: `${m}°` }, restW] });
  const restDone = s.snap(`360 − ${m} = ${360 - m}. It needs ${360 - m}° more.`, { wedges: [{ ...clockWedge(s0, q), label: `${m}°` }, { ...restW, label: `${360 - m}°` }] }, { speak: `360 minus ${m} is ${360 - m}. It needs ${360 - m} degrees more.` });
  return { frames: s.frames, at: { start, turned, counted, degs, restAsk, restDone } };
}

/**
 * A turn of m° from base b on a dashed circle (Practice / Test). Frames: asked (no
 * numbers), the quarter lines counted, each quarter labeled, the rest of the full turn
 * dashed, then labeled.
 */
export function turnFrames(b: number, m: number) {
  const base: NRay = { id: "a", dir: b, len: LEN };
  const turn: NRay = { id: "b", dir: b + m, len: LEN, tone: "c" };
  const s = new AngleScene({ ...TN, circle: 70, circleAt: b, rays: [base, turn], wedges: [{ id: "t", from: b, sweep: m, r: 32 }] });
  const ask = s.snap("Look at the turn from the black ray to the violet ray.");
  const q = Math.floor(m / 90);
  const quarterRays: NRay[] = Array.from({ length: Math.min(3, Math.max(0, Math.ceil(m / 90) - 1)) }, (_, i) => ({ id: `d${i}`, dir: b + 90 * (i + 1), len: 80, dash: true, faint: true }));
  const quarters: NWedge[] = Array.from({ length: q }, (_, i) => ({ id: `q${i}`, from: b + 90 * i, sweep: 90, r: 30 + (i % 2) * 8, tone: i % 2 ? "a" : "c", label: String(i + 1) }));
  const extra = m - 90 * q;
  const rest: NWedge[] = extra > 0 ? [{ id: "x", from: b + 90 * q, sweep: extra, r: 30 + (q % 2) * 8, tone: q % 2 ? "a" : "c" }] : [];
  const counted = s.snap(q ? `Count the quarter turns: ${Array.from({ length: q }, (_, i) => i + 1).join(", ")}.` : "It is less than a quarter turn.", { rays: [base, ...quarterRays, turn], wedges: [...quarters, ...rest] });
  const labeled = s.snap(q && !extra ? `Each quarter turn is 90°. That makes ${m}°.` : `The angle is ${m}°.`, { wedges: [...quarters.map((w) => ({ ...w, label: "90°" })), ...rest.map((w) => ({ ...w, label: `${extra}°` }))] }, {
    speak: q && !extra ? `Each quarter turn is 90 degrees. That makes ${m} degrees.` : `The angle is ${m} degrees.`,
  });
  const restW: NWedge = { id: "r", from: b + m, sweep: 360 - m, r: 52, tone: "b", dash: true, fill: false };
  const restAsk = s.snap("The dashed orange turn finishes the full turn.", { wedges: [{ id: "t", from: b, sweep: m, r: 32, label: `${m}°` }, restW] }, { speak: "The dashed orange turn finishes the full turn." });
  const restDone = s.snap(`360 − ${m} = ${360 - m}. It needs ${360 - m}° more.`, { wedges: [{ id: "t", from: b, sweep: m, r: 32, label: `${m}°` }, { ...restW, label: `${360 - m}°` }] }, { speak: `360 minus ${m} is ${360 - m}. It needs ${360 - m} degrees more.` });
  return { frames: s.frames, at: { ask, counted, labeled, restAsk, restDone } };
}

/** A still turn of m° from base b (no numbers), for Tests. */
export function TurnStill({ b, m, label }: { b: number; m: number; label?: string }) {
  return <AnglePic {...TN} circle={70} circleAt={b} rays={[{ dir: b, len: LEN }, { dir: b + m, len: LEN, tone: "c" }]} wedges={[{ from: b, sweep: m, r: 32, label }]} label="A turn from the black ray to the violet ray" />;
}

/** Two angles side by side ("Angle A", "Angle B"). */
export interface PairAngle {
  base: number;
  m: number;
  len: number;
}
const PW = 170;
const PH = 190;
const pairNode = (x: PairAngle, o: { len?: number; label?: string; ring?: boolean } = {}) => (
  <AngleNode
    w={PW}
    h={PH - 24}
    cx={PW / 2}
    cy={(PH - 24) / 2}
    rays={[
      { id: "a", dir: x.base, len: o.len ?? x.len },
      { id: "b", dir: x.base + x.m, len: o.len ?? x.len, tone: "c" },
    ]}
    wedges={[{ id: "t", from: x.base, sweep: x.m, r: 22, label: o.label, ring: o.ring }]}
    label="An angle"
  />
);
const cap = (t: string) => <div style={{ fontWeight: 800, fontSize: 17, textAlign: "center" }}>{t}</div>;

/**
 * Angle A and Angle B (ray length): asked; help rings both turns; the rays are made the
 * same length; the measures are written.
 */
export function pairFrames(A: PairAngle, B: PairAngle) {
  const s = new Scene(2 * PW + 20, PH);
  const put = (a: { len?: number; label?: string; ring?: boolean }, b: { len?: number; label?: string; ring?: boolean }) => {
    s.txt("A", PW / 2, 0, pairNode(A, a), { w: PW });
    s.txt("B", PW + 20 + PW / 2, 0, pairNode(B, b), { w: PW });
    s.txt("ca", PW / 2, PH - 24, cap("Angle A"), { w: PW });
    s.txt("cb", PW + 20 + PW / 2, PH - 24, cap("Angle B"), { w: PW });
  };
  put({}, {});
  const ask = s.snap("Look at the turn between the rays, not the tips.");
  put({ ring: true }, { ring: true });
  const ring = s.snap("Look at the turn between the rays. Do not look at how far apart the tips are.");
  const L = 60;
  put({ len: L, ring: true }, { len: L, ring: true });
  const same = s.snap("Make all the rays the same length. Now compare the turns.");
  put({ len: L, label: `${A.m}°` }, { len: L, label: `${B.m}°` });
  const labeled = s.snap(`Angle A is ${A.m}°. Angle B is ${B.m}°.`, { speak: `Angle A is ${A.m} degrees. Angle B is ${B.m} degrees.` });
  return { frames: s.frames as Frame[], at: { ask, ring, same, labeled } };
}

/** The pair, still (Tests). */
export function PairStill({ A, B }: { A: PairAngle; B: PairAngle }) {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }} role="img" aria-label="Angle A and Angle B">
      {[A, B].map((x, i) => (
        <div key={i} style={{ width: PW, maxWidth: "45%" }}>
          <AnglePic w={PW} h={PH - 24} cx={PW / 2} cy={(PH - 24) / 2} rays={[{ dir: x.base, len: x.len }, { dir: x.base + x.m, len: x.len, tone: "c" }]} wedges={[{ from: x.base, sweep: x.m, r: 22 }]} />
          {cap(i ? "Angle B" : "Angle A")}
        </div>
      ))}
    </div>
  );
}

/** A k° angle, then copies of it filling a quarter / half / three-quarter / full turn (one-degree angles). */
export function fillFrames(k: number, turn: 90 | 180 | 270 | 360) {
  const s = new AngleScene({ ...TN, circle: 70, rays: [{ id: "a", dir: 0, len: LEN }, { id: "b", dir: k, len: LEN, tone: "c" }], wedges: [{ id: "t", from: 0, sweep: k, r: 40, label: k >= 10 ? `${k}°` : undefined }] });
  const ask = s.snap(k === 1 ? "This angle is 1°. It is very thin." : `This angle is ${k}°.`, {}, { speak: `This angle is ${degWordsLocal(k)}.` });
  const n = turn / k;
  const many = n > 24;
  const copies: NWedge[] = many ? [{ id: "f", from: 0, sweep: turn, r: 40, tone: "c" }] : Array.from({ length: n }, (_, i) => ({ id: `c${i}`, from: i * k, sweep: k, r: 40, tone: i % 2 ? "a" : "c" }));
  const turnName = turn === 90 ? "a quarter turn" : turn === 180 ? "a half turn" : turn === 270 ? "a three-quarter turn" : "a full turn";
  const fill = s.snap(`Fill ${turnName} with ${k}° angles.`, { rays: [{ id: "a", dir: 0, len: LEN }, { id: "b", dir: turn, len: LEN, tone: "c" }], wedges: copies }, { speak: `Fill ${turnName} with ${k} degree angles.` });
  const count = s.snap(<MathText>{`${turn} ÷ ${k} = ${n}. ${n} angles of ${k}° fill ${turnName}.`}</MathText>, { notes: [{ x: TN.w - 30, y: 24, text: `${n}`, tone: "c", size: 20 }] }, { speak: `${turn} divided by ${k} is ${n}. ${n} angles of ${degWordsLocal(k)} fill ${turnName}.` });
  return { frames: s.frames, at: { ask, fill, count } };
}
const degWordsLocal = (n: number) => (n === 1 ? "1 degree" : `${n} degrees`);
