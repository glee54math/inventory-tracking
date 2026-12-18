import { useState, type ReactNode } from "react";
import { card, QuestionHead, PictureBox } from "../../../shared/components/KCheck";
import { StuckBox, useCfuPointers, type ExploreTarget } from "../../../shared/components/CfuPointers";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { Show } from "../../../shared/anim/StepCheck";
import type { Frame } from "../../../shared/anim/BlockFramePlayer";
import { AngleScene, aN } from "../apKit";
import { AnglePic, type NRay, type NWedge } from "./AngleNode";
import { ProtractorTool, drawWhy, drawnMeasure } from "./ProtractorTool";
import { norm360 } from "./angleGeometry";
import { BIG, RAY, baseOf, colorWord, geomFor, geomOf, otherScale, rayOf, startFor, type Setup } from "./u2Scenes";

/*
 * Draw an angle (Unit 3, 4.MD.6 "sketch angles of specified measure"). The student
 * turns a violet ray by its big dot (or the ±1° buttons) on an iPad. Early problems
 * have the protractor on the black ray already; later ones ("place it yourself")
 * start it off to the side (4A, lead call). By-eye problems (90°, 180°) have no
 * protractor, a grid and a 5° snap.
 */

/** Protractor place (0-180, inner reading) of the ray for this setup. */
const localOf = (s: Setup) => (s.scale === "inner" ? s.m : 180 - s.m);

const tensText = (to: number) => {
  const t = Array.from({ length: to / 10 }, (_, i) => 10 * (i + 1));
  // Round 1 (C1-04): two tens then "and on", so a Check replay rarely prints the other color's reading (30 at 150°).
  return t.length <= 6 ? t.join(", ") : `${t.slice(0, 2).join(", ")}, and on to ${to}`;
};

/**
 * Draw an angle, step by step: the black ray; (place) the protractor slides on; find
 * the 0 on the black ray; count up; make a dot; (round 1, C1-17) the other color's
 * number at the dot is not the angle; take the protractor away and draw the ray
 * through the dot; check against a right angle.
 */
export function drawFrames(s: Setup, o: { place?: boolean; zoom?: number; dotLabel?: string } = {}) {
  const place = o.place !== false;
  const base: NRay = { id: "a", dir: baseOf(s), len: RAY };
  const sc = new AngleScene({ ...geomFor(s, place, o.zoom), rays: [base] });
  const st = startFor(s);
  // Round 2, E2-45: a slanted black ray is named "slanted" in the Watch (the word is on the vocabulary list).
  const slant = s.rot !== 0 ? " It is slanted." : "";
  const ask = sc.snap(`Draw ${aN(s.m)} ${s.m}° angle. Here is the black ray.${slant}`, { prot: place ? { ...st } : { rot: s.rot } }, { speak: `Draw ${aN(s.m)} ${s.m} degree angle. Here is the black ray.${slant}` });
  const on = place ? sc.snap("Put the center mark on the vertex. Put the straight edge on the black ray.", { prot: { rot: s.rot } }) : ask;
  const zero = sc.snap(`Find the 0 on the black ray. It is on the ${colorWord(s.scale)} numbers.`, { prot: { rot: s.rot, zero: s.scale } });
  const tens = Math.floor(s.m / 10) * 10;
  const ones = s.m % 10;
  const count = sc.snap(
    `Count up from it: ${tensText(tens)}${ones ? `, then ${ones} small marks to ${s.m}` : ""}.`,
    { prot: { rot: s.rot, zero: s.scale, count: { scale: s.scale, tens, ones: ones ? s.m : undefined } } }
  );
  // Round 2, C2-14: `dotLabel` letters the dot (a Check replay shows "dot D", as the question does).
  const dl = o.dotLabel ?? "";
  const dot = sc.snap(`Make a dot at ${s.m}.`, { prot: { rot: s.rot, marks: [{ local: localOf(s), label: dl, ring: true }] } });
  const oc = colorWord(otherScale(s.scale));
  const other = sc.snap(`The ${oc} number at the dot is ${180 - s.m}. The ${oc} numbers start at the other end, so ${180 - s.m} is not the angle.`, {
    prot: { rot: s.rot, marks: [{ local: localOf(s), label: dl }], other: { scale: otherScale(s.scale), dir: localOf(s) } },
  });
  const ray = sc.snap("Draw a ray from the vertex through the dot.", { prot: { rot: s.rot, marks: [{ local: localOf(s), label: dl }], faint: true }, rays: [base, { id: "b", dir: rayOf(s), len: RAY, tone: "c" }] });
  const r90: NRay = { id: "r90", dir: baseOf(s) + (s.scale === "inner" ? 90 : -90), len: RAY - 30, dash: true };
  const from = s.scale === "inner" ? baseOf(s) : rayOf(s);
  const check = sc.snap(
    s.m === 90 ? `It is a square corner: ${s.m}°.` : `Check: it is ${s.m < 90 ? "less" : "more"} than a right angle. ${s.m}° makes sense.`,
    { prot: null, rays: [base, { id: "b", dir: rayOf(s), len: RAY, tone: "c" }, ...(s.m === 90 ? [] : [r90])], wedges: [{ id: "t", from, sweep: s.m, r: 30, label: `${s.m}°` }] },
    { speak: s.m === 90 ? `It is a square corner: ${s.m} degrees.` : `Check: it is ${s.m < 90 ? "less" : "more"} than a right angle. ${s.m} degrees makes sense.` }
  );
  return { frames: sc.frames, at: { ask, on, zero, count, dot, other, ray, check } };
}

/**
 * By eye: a right angle (the corner checker) or a straight angle (a straight line). `more` (round 2,
 * C2-05; the 90° Watch only): then 2 right angles side by side, and right angles all the way around,
 * counted 1, 2 (3, 4) with no total named (the Check asks "A straight angle is ☐°" and "How many 90°
 * angles make a full turn?").
 */
export function benchFrames(base: number, want: 90 | 180, zoom = BIG, more = false) {
  const g = geomOf(0, [base, base + 90, base + 180, ...(more ? [base + 270] : [])], false, zoom);
  const a: NRay = { id: "a", dir: base, len: RAY };
  const sc = new AngleScene({ ...g, rays: [a, { id: "b", dir: base + 40, len: RAY, tone: "c", dot: true }], grid: true });
  const ask = sc.snap(want === 90 ? "Make a 90° angle by eye. No protractor." : "Make a 180° angle by eye.", {}, { speak: want === 90 ? "Make a 90 degree angle by eye. No protractor." : "Make a 180 degree angle by eye." });
  const turn = sc.snap(want === 90 ? "Turn the violet ray to make a square corner." : "Turn the violet ray past the square corner.", { rays: [a, { id: "b", dir: base + (want === 90 ? 90 : 120), len: RAY, tone: "c", dot: true }] });
  const done =
    want === 90
      ? sc.snap("Check it with a square corner card. It fits: 90°.", { checker: base, wedges: [{ id: "t", from: base, sweep: 90, r: 26, square: true }] }, { speak: "Check it with a square corner card. It fits: 90 degrees." })
      : sc.snap("Keep turning until the rays make one straight line: 180°. A straight angle.", { rays: [a, { id: "b", dir: base + 180, len: RAY, tone: "c", dot: true }], wedges: [{ id: "t", from: base, sweep: 180, r: 26, label: "180°" }] }, { speak: "Keep turning until the rays make one straight line: 180 degrees. A straight angle." });
  let two = done;
  let full = done;
  if (more && want === 90) {
    const b: NRay = { id: "b", dir: base + 90, len: RAY, tone: "c" };
    // Round 3, C3-02: each right angle is a big numbered wedge (blue / orange in turn) that pops in about
    // 1 s after the one before, and the caption counts them. No total is said (the Check asks it).
    const qw = (set: string, i: number): NWedge => ({ id: `${set}${i}`, from: base + 90 * i, sweep: 90, r: 50, tone: i % 2 ? "b" : "a", label: String(i + 1), delay: 900 + 1000 * i });
    two = sc.snap("Count the right angles: 1, 2. Side by side, they make one straight line, a straight angle.", { checker: null, rays: [a, b, { id: "c", dir: base + 180, len: RAY }], wedges: [0, 1].map((i) => qw("s", i)) });
    full = sc.snap("Count the right angles: 1, 2, 3, 4. They go all the way around, a full turn.", { rays: [a, b, { id: "c", dir: base + 180, len: RAY }, { id: "d", dir: base + 270, len: RAY }], wedges: [0, 1, 2, 3].map((i) => qw("f", i)) });
  }
  return { frames: sc.frames, at: { ask, turn, done, two, full } };
}

const TURN_WORDS: Record<number, string> = { 90: "a right angle", 180: "a straight angle", 270: "270°", 360: "a full turn" };

/**
 * Round 3, C3-05: Show me for a by-eye follow-up. The angle the student made (`want`), then `unit`° angles
 * laid side by side from the black ray until they fill `total`°, numbered and popping in one by one
 * (about 0.8 s each), then the count. `rest`: "How many more degrees make a full turn?" (the dashed rest).
 */
export function countFrames(base: number, want: 90 | 180, unit: number, total: number, o: { rest?: boolean } = {}) {
  const g = geomOf(0, [base, base + 90, base + 180, ...(total > 180 || o.rest ? [base + 270] : [])], false, BIG);
  const a: NRay = { id: "a", dir: base, len: RAY };
  const made: NRay = { id: "b", dir: base + want, len: RAY, tone: "c" };
  const sc = new AngleScene({ ...g, rays: [a, made], wedges: [{ id: "t", from: base, sweep: want, r: 30, label: `${want}°` }], grid: true });
  const ask = sc.snap(`This angle is ${want}°.`, {}, { speak: `This angle is ${want} degrees.` });
  if (o.rest) {
    const restW: NWedge = { id: "rest", from: base + want, sweep: 360 - want, r: 56, tone: "b", dash: true, fill: false };
    const restAsk = sc.snap("The dashed orange turn goes on to the black ray. It finishes the full turn.", { wedges: [{ id: "t", from: base, sweep: want, r: 30, label: `${want}°` }, restW] });
    const restDone = sc.snap(`360 − ${want} = ${360 - want}. It needs ${360 - want}° more.`, { wedges: [{ id: "t", from: base, sweep: want, r: 30, label: `${want}°` }, { ...restW, label: `${360 - want}°` }] }, { speak: `360 minus ${want} is ${360 - want}. It needs ${360 - want} degrees more.` });
    return { frames: sc.frames, at: { ask, count: restAsk, done: restDone } };
  }
  const n = total / unit;
  const nums = Array.from({ length: n }, (_, i) => i + 1);
  const ends = total > want ? [{ id: "e", dir: base + total, len: RAY, dash: true }] : [];
  const pieces: NWedge[] = nums.map((k, i) => ({ id: `u${i}`, from: base + unit * i, sweep: unit, r: unit < 30 ? 64 : 52, tone: i % 2 ? "b" : "a", label: String(k), delay: 600 + 800 * i }));
  const name = unit === 90 ? "right angles" : `${unit}° angles`;
  const count = sc.snap(`Put ${name} side by side to fill ${TURN_WORDS[total]}. Count them: ${nums.join(", ")}.`, { rays: [a, made, ...ends], wedges: pieces }, { speak: `Put ${unit === 90 ? "right angles" : `${unit} degree angles`} side by side to fill ${TURN_WORDS[total].replace("°", " degrees")}. Count them: ${nums.join(", ")}.` });
  const done = sc.snap(`That is ${n}.`);
  return { frames: sc.frames, at: { ask, count, done } };
}

/**
 * A pick-a-dot picture: the protractor on the black ray with lettered dots. No answer shown.
 * `zero` (round 1, C1-03): help after a wrong pick rings the 0 on the black ray (where to start
 * counting), never the right dot.
 */
export function DotsStill({ s, dots, ring, zero }: { s: Setup; dots: { local: number; label: string }[]; ring?: string; zero?: boolean }) {
  return <AnglePic {...geomFor(s)} rays={[{ dir: baseOf(s), len: RAY }]} prot={{ rot: s.rot, zero: zero ? s.scale : null, marks: dots.map((d) => ({ ...d, ring: d.label === ring })) }} label="A protractor on a black ray, with lettered dots" />;
}

/** Four lettered dots: the right place, the other-numbers trap, and two near misses. */
export function dotsFor(s: Setup): { dots: { local: number; label: string }[]; right: string } {
  const want = localOf(s);
  const trap = 180 - want;
  const pool = [want + 10, want - 10, want + 20, want - 20, want + 30].filter((x) => x > 4 && x < 176 && Math.abs(x - trap) >= 8 && Math.abs(x - want) >= 8);
  const places = [want, ...(Math.abs(trap - want) >= 8 ? [trap] : []), ...pool].slice(0, 4).sort((x, y) => x - y);
  const letters = ["A", "B", "C", "D"];
  const dots = places.map((p, i) => ({ local: p, label: letters[i] }));
  return { dots, right: letters[places.indexOf(want)] };
}

/**
 * Where a protractor the student places starts (round 2, C2-11): flat and off to the right, so its
 * body never hangs down over the ±1° buttons (a tilted start dipped about 100 px below the vertex).
 * A slanted black ray (15°–40°) is never flat, so a flat protractor is never already on it.
 */
export const placeStart = (s: Setup) => (Math.abs(s.rot) >= 10 ? { rot: 0, dx: 40, dy: 0 } : startFor(s, 1, -25));

/** Where the student's violet ray starts: far enough from the answer, never on it. */
export const drawStart = (s: Setup) => norm360(baseOf(s) + (s.scale === "inner" ? 1 : -1) * (s.m > 100 ? 30 : 150));

/**
 * The draw tool for one setup. `mode`: "placed" (the protractor is on), "place" (it
 * starts off to the side), "eye" (no protractor, a grid, 5° snap).
 */
export function DrawTool({ s, mode, onChange, onEnd, children, disabled, start }: { s: Setup; mode: "placed" | "place" | "eye"; onChange?: (dir: number) => void; onEnd?: () => void; children?: ReactNode; disabled?: boolean; start?: number }) {
  const g = mode === "eye" ? geomOf(0, [baseOf(s), baseOf(s) + 90, baseOf(s) + 180]) : geomFor(s, mode === "place");
  return (
    <ProtractorTool
      {...g}
      rays={[{ id: "a", dir: baseOf(s), len: RAY }]}
      start={mode === "eye" ? null : mode === "placed" ? { rot: s.rot, dx: 0, dy: 0 } : placeStart(s)}
      movable={mode === "place"}
      draw={{ start: start ?? drawStart(s), snap: mode === "eye" ? 5 : 1 }}
      grid={mode === "eye"}
      disabled={disabled}
      onChange={(t) => onChange?.(t.dir)}
      onEnd={onEnd}
      label={mode === "eye" ? "A black ray and a violet ray to turn" : "A black ray, a protractor and a violet ray to turn"}
    >
      {children}
    </ProtractorTool>
  );
}

/** Practice / Test: the draw step's widget. Practice checks it (drawWhy); a Test hands it in. */
export function DrawInput({ s, mode, test, prev, onDone, onWrong, onEdit }: { s: Setup; mode: "placed" | "place" | "eye"; test?: boolean; prev?: string; onDone: (inputs?: string[]) => void; onWrong?: (r?: string) => void; onEdit?: () => void }) {
  const first = prev && /^-?\d+$/.test(prev) ? Number(prev) : drawStart(s);
  const [dir, setDir] = useState(first);
  return (
    <DrawTool s={s} mode={mode} start={first} onChange={setDir} onEnd={onEdit}>
      <div className="control-row" style={{ marginTop: 8 }}>
        <button
          type="button"
          className="btn primary"
          onClick={() => {
            if (test) return onDone([String(dir)]);
            const w = drawWhy(baseOf(s), dir, s.m, mode === "eye");
            if (w) onWrong?.(w);
            else onDone([String(dir)]);
          }}
        >
          {test ? "Done" : "Check"}
        </button>
      </div>
    </DrawTool>
  );
}

/** CustomStep.grade for a drawing. */
export const drawGrade = (s: Setup) => (inputs: string[]) => inputs[0] !== undefined && drawnMeasure(baseOf(s), Number(inputs[0])) === s.m;
/** The drawing as text, for the Test review. */
export const drawText = (s: Setup) => (inputs: string[]) => (inputs[0] === undefined ? "no angle" : `an angle of ${drawnMeasure(baseOf(s), Number(inputs[0]))}°`);

/** A Check question: draw an angle (Look here after the 2nd miss, the show-it after the 3rd, as TypeCheck does). */
export function DrawCheck({ n, s, mode, frames, from, to, look, praise, showText, onComplete }: { n: number; s: Setup; mode: "placed" | "place" | "eye"; frames: Frame[]; from: number; to: number; look: ExploreTarget; praise: ReactNode; showText: ReactNode; onComplete?: () => void }) {
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);
  const [why, setWhyText] = useState<string | null>(null);
  const [dir, setDir] = useState(drawStart(s));
  const ptr = useCfuPointers([{ key: "q", to: look }], { done });
  const showing = !done && wrong >= 3;
  const check = () => {
    const w = drawWhy(baseOf(s), dir, s.m, mode === "eye");
    ptr.record(() => !w, String(dir));
    if (!w) {
      setDone(true);
      setWhyText(null);
      onComplete?.();
      return;
    }
    setWrong((k) => k + 1);
    setWhyText(w);
  };
  return (
    <div className="align-stack-wrap" style={card}>
      <QuestionHead n={n}>
        Draw {aN(s.m)} <b>{s.m}°</b> angle. {mode === "place" ? "First put the protractor on. Then turn" : "Turn"} the violet ray by its big dot. Then tap Check.
      </QuestionHead>
      <DrawTool s={s} mode={mode} disabled={done} onChange={setDir} onEnd={() => setWhyText(null)}>
        {!done && (
          <div className="control-row" style={{ marginTop: 8 }}>
            <button type="button" className="btn primary" onClick={check}>
              Check
            </button>
          </div>
        )}
      </DrawTool>
      {(done || why) && (
        <ReadAloud as="p" className={`feedback ${done ? "good" : showing ? "" : "bad"}`} role="alert" autoPlayKey={`draw|${done}|${wrong}`}>
          {done ? praise : showing ? <>{why} {showText}</> : why}
        </ReadAloud>
      )}
      {/* Round 1, C1-18: the show-it sits under the tool, so the tool never moves under the finger. */}
      {showing && (
        <PictureBox ring={false} ringKey={wrong}>
          <Show frames={frames} from={from} to={to} />
        </PictureBox>
      )}
      <StuckBox {...ptr} />
    </div>
  );
}

/** Three small angles side by side, lettered (Check: which one is 90°?). */
export function ThreeAngles({ ms, base = 0 }: { ms: number[]; base?: number }) {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }} role="img" aria-label="Three angles: A, B and C">
      {ms.map((m, i) => (
        <div key={i} style={{ textAlign: "center", width: 120 }}>
          <AnglePic w={120} h={100} cx={30} cy={84} R={60} rays={[{ dir: base, len: 80 }, { dir: base + m, len: 80, tone: "c" }]} wedges={[{ from: base, sweep: m, r: 18 }]} label={`Angle ${"ABC"[i]}`} />
          <div style={{ fontWeight: 800, fontSize: 18 }}>{"ABC"[i]}</div>
        </div>
      ))}
    </div>
  );
}
