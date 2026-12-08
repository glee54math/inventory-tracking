import { Scene } from "../../../shared/anim/StepFrameKit";
import { ClockNode, Digital, clockT, fivePos, minutePos } from "../../../shared/anim/ClockNode";
import { A, B, C, BLUE, ORANGE, VIOLET, GREEN, Dot, Say, TimeSay, list, pad2, timeText, hr12, tText, upto, type Built } from "./kit";

/*
 * Unit 1 (time to the minute) and Unit 2 (elapsed time) step pictures.
 *   - Unit 1: count by 5s to the last number the minute hand has passed (or
 *     start at "the 6 is 30"), then count on by 1s on the small marks (decision 5).
 *     The hour hand near the next number is still this hour.
 *   - Unit 2: a time line (decision 4). Start at the time you know, jump to the
 *     next hour, then jump the rest. Small clocks sit at the ends.
 */

const CX = 104;
const CY = 118;
const R = 80;

function clock(sc: Scene, t: number, o: { ring?: "hour" | "minute" | "face"; band?: number; dur?: number } = {}) {
  sc.txt("clk", CX, CY - R, <ClockNode R={R} t={t} {...o} />, { w: 2 * R });
}
function tags(sc: Scene) {
  sc.txt("th", 272, 156, <Say size={13} color={BLUE}>short hand: hour</Say>);
  sc.txt("tm", 272, 178, <Say size={13} color={ORANGE}>long hand: minutes</Say>);
}
const fiveLabel = (sc: Scene, k: number, delay = 0) => {
  const p = fivePos(CX, CY, R, k);
  sc.txt(`f${k}`, p.x, p.y, <Say size={13} color={ORANGE}>{k * 5}</Say>, { delay });
};
const minuteDot = (sc: Scene, m: number, delay = 0, color: string = ORANGE) => {
  const p = minutePos(CX, CY, R, m);
  sc.txt(`d${m}`, p.x, p.y - 4, <Dot size={8} color={color} />, { delay });
};
const nextH = (h: number) => (h % 12) + 1;

/** How long a count of `n` numbers takes at one beat each (skip counts play fast). */
const beat = 650;

export type ReadKey = "ask" | "fives" | "ones" | "minutes" | "hour" | "time" | "make60" | "until" | "after";

/** Half the size of the jump-to-the-12 drawing (it sits on the clock, centered). */
const JR = R + 34;

/**
 * The jump from the minute hand (m) to the 12, just outside the clock, with
 * "+left" beside it in the answer color (minutes until the hour, Mr. Lee 2026-12-07).
 */
function JumpArc({ from }: { from: number }) {
  const left = 60 - from;
  const c = JR;
  const ra = R + 7;
  const at = (mm: number, r: number) => [c + r * Math.sin((mm * Math.PI) / 30), c - r * Math.cos((mm * Math.PI) / 30)];
  const [x1, y1] = at(from, ra);
  const [x2, y2] = at(60, ra);
  const [mx, ly] = at((from + 60) / 2, R + 28);
  // Keep "+N" left of the "60" label at the 12 (a short jump, 7:56, would put it on top of it).
  const lx = Math.min(mx, c - 34);
  return (
    <svg width={2 * JR} height={2 * JR} style={{ display: "block", pointerEvents: "none", overflow: "visible" }} aria-hidden>
      <defs>
        <marker id={`jumpHead${from}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill={VIOLET} />
        </marker>
      </defs>
      <path d={`M${x1} ${y1} A${ra} ${ra} 0 0 1 ${x2} ${y2}`} fill="none" stroke={VIOLET} strokeWidth={4} strokeLinecap="round" markerEnd={`url(#jumpHead${from})`} />
      <text x={lx} y={ly + 6} textAnchor="middle" fontSize={18} fontWeight={800} fill={VIOLET} fontFamily="inherit">
        +{left}
      </text>
    </svg>
  );
}

/**
 * Read a clock to the minute: count by 5s (or "the 6 is 30, then on by 5s"),
 * then on by 1s, then the hour. `until`: one more step counting on to the
 * next hour (near the hour: "Is it 8 o'clock yet?"). `after`: then the minute
 * hand sweeps past the 12 to that many minutes after the next hour (the Yes
 * side of "Is it past 3 o'clock?", C1-16).
 */
export function readFrames(h: number, m: number, o: { six?: boolean; until?: boolean; after?: number } = {}): Built<ReadKey> {
  const sc = new Scene(340, 240);
  const t = clockT(h, m);
  clock(sc, t);
  tags(sc);
  sc.txt("dg", 272, 66, <Digital>☐:☐</Digital>);
  const ask = sc.snap("What time is it?");
  const k = Math.floor(m / 5);
  let fives: number;
  if (k === 0) {
    clock(sc, t, { ring: "minute" });
    fives = sc.snap(
      <>
        The <B>minute hand</B> is just past 12. Start at 0.
      </>
    );
  } else if (o.six && k >= 6) {
    fiveLabel(sc, 6);
    for (let j = 7; j <= k; j++) fiveLabel(sc, j, (j - 6) * beat);
    clock(sc, t, { ring: "minute" });
    const on = upto(5, k - 6, 30);
    fives = sc.snap(on.length ? `The 6 is 30. Count on by 5s: ${list(on)}.` : "The 6 is 30.", { speak: on.length ? `The 6 is 30. Count on by fives: ${list(on)}.` : undefined, beats: 1 + on.length * 0.7 });
  } else {
    for (let j = 1; j <= k; j++) fiveLabel(sc, j, (j - 1) * beat);
    clock(sc, t, { ring: "minute" });
    const l = upto(5, k);
    fives = sc.snap(`Count by 5s: ${list(l)}.`, { speak: `Count by fives: ${list(l)}.`, beats: 1 + k * 0.7 });
  }
  const r = m - 5 * k;
  for (let i = 1; i <= r; i++) minuteDot(sc, 5 * k + i, (i - 1) * 800);
  clock(sc, t);
  const ones = sc.snap(
    r === 0 ? (
      <>
        The <B>minute hand</B> is right on the {k === 0 ? 12 : k}.
      </>
    ) : (
      <>
        Then count on by 1s on the small marks: <B>{list(upto(1, r, 5 * k))}</B>.
      </>
    ),
    { beats: 1 + r * 0.8 }
  );
  sc.set("dg", { node: <Digital>{`☐:${pad2(m)}`}</Digital> });
  const minutes = sc.snap(
    <>
      That is <B>{m} minutes</B>.
    </>,
    { work: <B>{`${m} minutes`}</B> }
  );
  clock(sc, t, { ring: "hour", band: m >= 40 ? h % 12 : undefined });
  const hour = sc.snap(
    m >= 40 ? (
      <>
        The <A>hour hand</A> is near {nextH(h)}, but not there yet. The hour is still <A>{h}</A>.
      </>
    ) : m <= 15 ? (
      <>
        The <A>hour hand</A> is just past {h}. The hour is <A>{h}</A>.
      </>
    ) : (
      <>
        The <A>hour hand</A> is between {h} and {nextH(h)}. The hour is <A>{h}</A>.
      </>
    )
  );
  // Count on to the 12 BEFORE the digital box shows the time, so "What time is
  // it now?" is never asked over its answer (round 3, C3-40).
  // Minutes until the hour = make 60 (Mr. Lee 2026-12-07): an hour is 60
  // minutes, so 52 + ☐ = 60. First the equation under the clock, then the
  // jump to the 12 labelled "+8"; counting the small marks is only the check.
  let make60 = hour;
  let until = hour;
  if (o.until) {
    const left = 60 - m;
    clock(sc, t);
    if (!sc.has("f12")) fiveLabel(sc, 12);
    sc.txt("eq60", 272, 204, <Say size={17}>{m} + ☐ = 60</Say>);
    make60 = sc.snap(
      <>
        An hour is 60 minutes. The 12 is 60. {m} + ☐ = 60.
      </>,
      { speak: `An hour is 60 minutes. The 12 is 60. ${m} plus what makes 60?`, beats: 2 }
    );
    sc.txt("jump", CX, CY - JR, <JumpArc from={m} />);
    sc.set("eq60", {
      node: (
        <Say size={17}>
          {m} + <span style={{ color: VIOLET }}>{left}</span> = 60
        </Say>
      ),
    });
    for (let i = 1; i <= left; i++) minuteDot(sc, m + i, 900 + (i - 1) * 250, GREEN);
    until = sc.snap(
      <>
        {m} + <C>{left}</C> = 60. <C>{left} more minutes</C> to {nextH(h)}:00. Check: {left} small {left === 1 ? "mark" : "marks"}.
      </>,
      { speak: `${m} plus ${left} is 60. ${left} more ${left === 1 ? "minute" : "minutes"} to ${nextH(h)} o'clock. Check: ${left} small ${left === 1 ? "mark" : "marks"}.`, beats: 3 + left * 0.25, work: <C>{`${m} + ${left} = 60`}</C> }
    );
  }
  clock(sc, t);
  sc.set("dg", { node: <Digital>{timeText(h, m)}</Digital> });
  const time = sc.snap(
    <>
      It is <TimeSay h={h} m={m} />.
    </>,
    { work: <TimeSay h={h} m={m} /> }
  );
  let after = time;
  if (o.after) {
    const H = nextH(h);
    sc.drop("jump");
    sc.drop("eq60");
    clock(sc, clockT(H, o.after), { dur: 1600, ring: "minute" });
    sc.set("dg", { node: <Digital>{timeText(H, o.after)}</Digital> });
    after = sc.snap(
      <>
        Now the <B>minute hand</B> is past the 12. It is past {H} o'clock. It is <TimeSay h={H} m={o.after} />.
      </>,
      { beats: 2.5, work: <TimeSay h={H} m={o.after} /> }
    );
  }
  return { frames: sc.frames, at: { ask, fives, ones, minutes, hour, time, make60, until, after } };
}

export type SetKey = "ask" | "fives" | "ones" | "hour";

/** Set the hands: from h:00 the minute hand turns (by 5s, then 1s); the hour hand moves a little. */
export function setFrames(h: number, m: number): Built<SetKey> {
  const sc = new Scene(340, 240);
  const t0 = clockT(h, 0);
  clock(sc, t0);
  tags(sc);
  sc.txt("dg", 272, 66, <Digital>{timeText(h, m)}</Digital>);
  const ask = sc.snap(`Show ${timeText(h, m)} on the clock. Start at ${h} o'clock.`);
  const k = Math.floor(m / 5);
  for (let j = 1; j <= k; j++) fiveLabel(sc, j, (j - 1) * beat);
  clock(sc, t0 + 5 * k, { dur: Math.max(600, k * beat), ring: "minute" });
  const fives = sc.snap(k ? `Turn the minute hand. Count by 5s: ${list(upto(5, k))}.` : "The minutes are less than 5. Stay near the 12.", { speak: k ? `Turn the minute hand. Count by fives: ${list(upto(5, k))}.` : undefined, beats: 1 + k * 0.7 });
  const r = m - 5 * k;
  for (let i = 1; i <= r; i++) minuteDot(sc, 5 * k + i, (i - 1) * 800);
  clock(sc, t0 + m, { dur: Math.max(600, r * 800), ring: "minute" });
  const ones = sc.snap(r ? `Then count on by 1s: ${list(upto(1, r, 5 * k))}.` : `Stop on the ${k}.`, { beats: 1 + r * 0.8 });
  clock(sc, t0 + m, { ring: "hour" });
  const hour = sc.snap(
    <>
      The <A>hour hand</A> moved a little, {m >= 40 ? `near ${nextH(h)}` : `past ${h}`}. It is <TimeSay h={h} m={m} />.
    </>,
    { work: <TimeSay h={h} m={m} /> }
  );
  return { frames: sc.frames, at: { ask, fives, ones, hour } };
}

// ---------------------------------------------------------------------------
// Unit 2: the time line.
// ---------------------------------------------------------------------------

const INK_TAG = "#334155";
const TL_X0 = 34;
const TL_W = 300;
const TL_Y = 120;

/** A jump arc over the time line, with its label. */
function Arc({ w, label, color, back }: { w: number; label: string; color: string; back?: boolean }) {
  const h = Math.min(40, Math.max(22, w / 3));
  return (
    <div style={{ position: "relative", width: w, height: h + 22 }}>
      <span style={{ position: "absolute", left: 0, right: 0, top: 0, textAlign: "center", color, fontSize: 15, fontWeight: 900 }}>{label}</span>
      <svg width={w} height={h + 4} style={{ position: "absolute", left: 0, top: 20, overflow: "visible" }} aria-hidden>
        <path d={`M2 ${h} Q ${w / 2} ${-h * 0.6} ${w - 2} ${h}`} fill="none" stroke={color} strokeWidth={3} />
        {back ? <path d={`M2 ${h} l 2 -10 M2 ${h} l 10 -3`} stroke={color} strokeWidth={3} fill="none" /> : <path d={`M${w - 2} ${h} l -2 -10 M${w - 2} ${h} l -10 -3`} stroke={color} strokeWidth={3} fill="none" />}
      </svg>
    </div>
  );
}

const TimeTag = ({ t, color, show = true }: { t: number; color: string; show?: boolean }) => (
  <span style={{ display: "block", padding: "2px 6px", borderRadius: 8, border: `2px solid ${color}`, background: "#fff", color, fontSize: 15, fontWeight: 900 }}>{show ? tText(t) : "?"}</span>
);

export type LineKey = "ask" | "hourJump" | "rest" | "total";

/**
 * Elapsed time on a time line. `kind`:
 *   - "end": start and how long known → the end time (jump forward).
 *   - "long": start and end known → how long (jump to the hour, then the rest).
 *   - "start": end and how long known → the start time (jump back).
 * Times are minutes since 12:00 (t). The jump goes through the hour between
 * them (when the two times are in the same hour there is one jump).
 */
export function lineFrames(kind: "end" | "long" | "start", start: number, end: number, o: { story?: string; elapsed?: boolean; note?: string } = {}): Built<LineKey> {
  const sc = new Scene(360, 230);
  const span = end - start;
  const hourT = Math.ceil(start / 60) * 60 === start ? start + 60 : Math.ceil(start / 60) * 60;
  const through = hourT < end;
  const x = (t: number) => TL_X0 + ((t - start) / span) * TL_W;
  sc.put({ id: "tl", k: "line", x: TL_X0 - 14, y: TL_Y, w: TL_W + 28 });
  sc.put({ id: "tk0", k: "tick", x: x(start) - 1, y: TL_Y - 6, h: 16 });
  sc.put({ id: "tk1", k: "tick", x: x(end) - 1, y: TL_Y - 6, h: 16 });
  const known0 = kind !== "start";
  const known1 = kind !== "end";
  sc.txt("c0", x(start), 164, <ClockNode R={28} t={known0 ? start : end} />, { w: 56, hide: !known0 });
  sc.txt("c1", x(end), 164, <ClockNode R={28} t={known1 ? end : start} />, { w: 56, hide: !known1 });
  sc.txt("t0", x(start), 134, <TimeTag t={start} color={known0 ? BLUE : VIOLET} show={known0} />);
  sc.txt("t1", x(end), 134, <TimeTag t={end} color={known1 ? BLUE : VIOLET} show={known1} />);
  const ask = sc.snap(
    kind === "end" ? (
      <>
        Start at <A>{tText(start)}</A>. Jump <B>{span} minutes</B>.
      </>
    ) : kind === "long" ? (
      <>
        Start at <A>{tText(start)}</A>. Stop at <A>{tText(end)}</A>.
      </>
    ) : (
      <>
        It ends at <A>{tText(end)}</A>. Jump back <B>{span} minutes</B>.
      </>
    ),
    { speak: o.story }
  );
  // Jump 1: from the time we know to the hour (back from the end in "start").
  const a = kind === "start" ? (Math.floor(end / 60) * 60 === end ? end - 60 : Math.floor(end / 60) * 60) : hourT;
  const viaHour = kind === "start" ? a > start : through;
  let hourJump: number;
  if (viaHour) {
    sc.put({ id: "tkh", k: "tick", x: x(a) - 1, y: TL_Y - 6, h: 16 });
    sc.txt("th", x(a), 134, <TimeTag t={a} color={INK_TAG} />);
    if (kind === "start") {
      const w = x(end) - x(a);
      sc.txt("j1", (x(a) + x(end)) / 2, TL_Y - 62, <Arc w={w} label={`− ${end - a}`} color={ORANGE} back />, { w });
      hourJump = sc.snap(
        <>
          Jump back to the hour: <A>{tText(end)}</A> back <B>{end - a} minutes</B> is {tText(a)}.
        </>,
        { work: <B>{`${tText(end)}, back ${end - a} minutes: ${tText(a)}`}</B> }
      );
    } else {
      const w = x(a) - x(start);
      sc.txt("j1", (x(start) + x(a)) / 2, TL_Y - 62, <Arc w={w} label={`+ ${a - start}`} color={ORANGE} />, { w });
      hourJump = sc.snap(
        <>
          Jump to the hour: <A>{tText(start)}</A> to {tText(a)} is <B>{a - start} minutes</B>.
        </>,
        { work: <B>{`${a - start} minutes to ${tText(a)}`}</B> }
      );
    }
  } else {
    hourJump = sc.snap("Both times are in the same hour. Jump once.");
  }
  // Jump 2: the rest.
  let rest: number;
  if (kind === "start") {
    const from = viaHour ? a : end;
    const back = from - start;
    const w = x(from) - x(start);
    sc.txt("j2", (x(start) + x(from)) / 2, TL_Y - 62, <Arc w={w} label={`− ${back}`} color={ORANGE} back />, { w });
    rest = sc.snap(
      viaHour ? (
        <>
          Jump back the rest: <B>{span} − {span - back} = {back}</B>. Back {back} more minutes.
        </>
      ) : (
        <>
          Jump back <B>{back} minutes</B>.
        </>
      ),
      { work: <B>{`− ${back}`}</B> }
    );
  } else {
    const from = viaHour ? a : start;
    const more = end - from;
    const w = x(end) - x(from);
    sc.txt("j2", (x(from) + x(end)) / 2, TL_Y - 62, <Arc w={w} label={`+ ${more}`} color={ORANGE} />, { w });
    rest =
      kind === "end" && !viaHour
        ? sc.snap(
            <>
              Jump <B>{more} minutes</B>.
            </>,
            { work: <B>{`+ ${more}`}</B> }
          )
        : kind === "end"
        ? sc.snap(
            <>
              Jump the rest: <B>{span} − {span - more} = {more}</B>. {tText(from)} and {more} more minutes.
            </>,
            { work: <B>{`+ ${more}`}</B> }
          )
        : sc.snap(
            <>
              Then jump to <A>{tText(end)}</A>: <B>{more} minutes</B>.
            </>,
            { work: <B>{`+ ${more}`}</B> }
          );
  }
  // The clock at the unknown end shows only with the answer, not on the frame that asks it (round 2, C2-31).
  if (kind === "end") {
    sc.set("t1", { node: <TimeTag t={end} color={VIOLET} /> });
    sc.set("c1", { hide: false, node: <ClockNode R={28} t={end} /> });
  }
  if (kind === "start") {
    sc.set("t0", { node: <TimeTag t={start} color={VIOLET} /> });
    sc.set("c0", { hide: false, node: <ClockNode R={28} t={start} /> });
  }
  if (kind === "long") sc.txt("sum", 180, 14, <Say size={18} color={VIOLET}>{viaHour ? `${a - start} + ${end - a} = ${span} minutes` : `${span} minutes`}</Say>);
  const total = sc.snap(
    kind === "end" ? (
      <>
        It ends at <C>{tText(end)}</C>.
      </>
    ) : kind === "start" ? (
      <>
        It started at <C>{tText(start)}</C>.
      </>
    ) : (
      <>
        {viaHour ? (
          <>
            <B>{a - start}</B> + <B>{end - a}</B> ={" "}
          </>
        ) : null}
        <C>{span} minutes</C>.{o.elapsed ? " That is how much time passed. We call it elapsed time." : null}
        {o.note ? ` ${o.note}` : null}
      </>
    ),
    { beats: o.elapsed ? 3 : o.note ? 2 : undefined, work: <C>{kind === "end" ? tText(end) : kind === "start" ? tText(start) : `${span} minutes`}</C> }
  );
  return { frames: sc.frames, at: { ask, hourJump, rest, total } };
}

// ---------------------------------------------------------------------------
// More Than One Way (2026-12-07, approved mockup-elapsed): the same time line,
// with any two jumps. A jump forward arcs over the line ("+ 1 hour", "+ 19");
// a jump back curves under it ("− 9"), so it never crosses the big jump.
// Blue = the times we know, orange = the jumps, violet = the answer.
// ---------------------------------------------------------------------------

/** What a ways picture needs (a `Way` from units/waysLogic.ts, kept structural so this file has no unit import). */
export interface WayJumps {
  id: string;
  s: number;
  e: number;
  mid: number;
  a: number;
  b: number;
  back: boolean;
  total: number;
}

const WY = 96;
const WX0 = 36;
const WW = 288;

/** A jump back: curves under the line from right to left, label under it. */
function BackArc({ w, label, color }: { w: number; label: string; color: string }) {
  const h = 26;
  return (
    <div style={{ position: "relative", width: w, height: h + 26 }}>
      <svg width={w} height={h + 4} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} aria-hidden>
        <path d={`M${w - 2} 2 Q ${w / 2} ${h * 1.9} 2 2`} fill="none" stroke={color} strokeWidth={3} />
        <path d={`M2 2 l 2 10 M2 2 l 10 3`} stroke={color} strokeWidth={3} fill="none" />
      </svg>
      <span style={{ position: "absolute", left: -20, right: -20, top: h + 4, textAlign: "center", color, fontSize: 15, fontWeight: 900 }}>{label}</span>
    </div>
  );
}

export type WayKey = "ask" | "cue" | "same" | "j1" | "dir" | "j2" | "total";

/** "1 minute" / "9 minutes" (round 6, E6-01). */
const mins = (n: number) => `${n} minute${n === 1 ? "" : "s"}`;

/**
 * One way on a time line. `kind` "long": start and end known, how long? "end":
 * start and how long known, the end time is the answer (its tag shows "?" and
 * its clock comes in with the answer). `cue`: a "Look at the minutes first"
 * step after the ask (Watch only, decision 3A). The total frame writes the
 * way's number sentence over the line (only there: no printed sum before the
 * student finds it, grade 3 rule).
 * Round 6 (C6-01, C6-02): `decide` adds a frame a Yes / No show-it can END on,
 * so a right-answer replay never shows the follow-up's number:
 *   - "same": after the ask, both times ringed, "Both are after 4:00 and before 5:00."
 *   - "dir": after jump 1, the second jump drawn with "?" ("− ?" back, "+ ?" forward).
 * Without it `at.same` is the ask frame and `at.dir` the j1 frame (no new frames).
 */
export function waysFrames(w: WayJumps, o: { kind?: "long" | "end"; cue?: string; story?: string; decide?: "same" | "dir" } = {}): Built<WayKey> {
  const kind = o.kind ?? "long";
  const sc = new Scene(360, 262);
  const pts = [...new Set([w.s, w.mid, w.e])].sort((p, q) => p - q);
  // Proportional, but no two marks closer than 58 px (an open number line).
  let pos = pts.map((p) => ((p - pts[0]) / (pts[pts.length - 1] - pts[0])) * WW);
  for (let it = 0; it < 4; it++) {
    const g = pos.slice(1).map((p, i) => Math.max(p - pos[i], 58));
    const sum = g.reduce((x, y) => x + y, 0);
    pos = [0];
    g.forEach((x) => pos.push(pos[pos.length - 1] + (x * WW) / sum));
  }
  const x = (t: number) => WX0 + pos[pts.indexOf(t)];
  const endKnown = kind === "long";
  sc.put({ id: "tl", k: "line", x: WX0 - 16, y: WY, w: WW + 32 });
  sc.put({ id: "tk0", k: "tick", x: x(w.s) - 1, y: WY - 6, h: 16 });
  sc.put({ id: "tk1", k: "tick", x: x(w.e) - 1, y: WY - 6, h: 16 });
  sc.txt("t0", x(w.s), WY + 62, <TimeTag t={w.s} color={BLUE} />);
  sc.txt("t1", x(w.e), WY + 62, <TimeTag t={w.e} color={endKnown ? BLUE : VIOLET} show={endKnown} />);
  sc.txt("c0", x(w.s), WY + 92, <ClockNode R={28} t={w.s} />, { w: 56 });
  sc.txt("c1", x(w.e), WY + 92, <ClockNode R={28} t={w.e} />, { w: 56, hide: !endKnown });
  const len = w.total;
  const ask = sc.snap(
    endKnown ? (
      <>
        Start at <A>{tText(w.s)}</A>. Stop at <A>{tText(w.e)}</A>.
      </>
    ) : (
      <>
        Start at <A>{tText(w.s)}</A>. Jump <B>{len} minutes</B>.
      </>
    ),
    { speak: o.story }
  );
  const cue = o.cue ? sc.snap(o.cue) : ask;
  let same = ask;
  if (o.decide === "same") {
    const h0 = Math.floor(w.s / 60);
    sc.set("t0", { ring: true });
    sc.set("t1", { ring: true });
    same = sc.snap(
      <>
        Both are after {hr12(h0)}:00 and before {hr12(h0 + 1)}:00. No hour to get to.
      </>
    );
  }
  // Jump 1 (always forward): to the hour, 1 hour, or a nice number of minutes.
  sc.put({ id: "tkm", k: "tick", x: x(w.mid) - 1, y: WY - 6, h: 16 });
  sc.txt("tm", x(w.mid), WY + 62, <TimeTag t={w.mid} color={INK_TAG} />);
  const w1 = x(w.mid) - x(w.s);
  const h1 = Math.min(40, Math.max(22, w1 / 3));
  const lab1 = w.a === 60 && w.id !== "tensOnes" && w.id !== "nicePast" ? "+ 1 hour" : `+ ${w.a}`;
  sc.txt("j1", (x(w.s) + x(w.mid)) / 2, WY - 2 - (h1 + 20), <Arc w={w1} label={lab1} color={ORANGE} />, { w: w1 });
  const sm = w.s % 60;
  const j1 = sc.snap(
    w.id === "hour" ? (
      <>
        Get to the hour. {sm} + <B>{w.a}</B> = 60. That is <B>{mins(w.a)}</B>.
      </>
    ) : w.a === 60 ? (
      <>
        Jump 1 hour: <A>{tText(w.s)}</A> to {tText(w.mid)}. That is <B>60 minutes</B>.
      </>
    ) : w.id === "nicePast" ? (
      <>
        {/* Round 8 (C8-03 / E8-05): the Watch says why the jump is easy (it ends in 0). */}
        Same hour. Jump <B>{w.a}</B>: <A>{tText(w.s)}</A> to {tText(w.mid)}. {w.a} ends in 0, so it is easy.
      </>
    ) : (
      <>
        Same hour. Jump <B>{w.a}</B>: <A>{tText(w.s)}</A> to {tText(w.mid)}.
      </>
    ),
    { work: <B>{w.a === 60 ? "+ 1 hour" : `+ ${w.a}`}</B> }
  );
  // Round 6 (C6-01): the second jump's way (back or forward) before its number.
  let dir = j1;
  if (o.decide === "dir") {
    if (w.back) {
      const w2 = x(w.mid) - x(w.e);
      sc.txt("j2", (x(w.e) + x(w.mid)) / 2, WY + 4, <BackArc w={w2} label="− ?" color={ORANGE} />, { w: w2 });
    } else {
      const w2 = x(w.e) - x(w.mid);
      const h2 = Math.min(40, Math.max(22, w2 / 3));
      sc.txt("j2", (x(w.mid) + x(w.e)) / 2, WY - 2 - (h2 + 20), <Arc w={w2} label="+ ?" color={ORANGE} />, { w: w2 });
    }
    dir = sc.snap(
      w.back ? (
        <>
          {tText(w.mid)} is past <A>{tText(w.e)}</A>. So the second jump comes back. Coming back takes away.
        </>
      ) : (
        <>
          <A>{tText(w.e)}</A> is after {tText(w.mid)}. Both jumps go forward. Forward jumps add.
        </>
      )
    );
  }
  // Jump 2: on to the end, or back to it.
  if (w.back) {
    const w2 = x(w.mid) - x(w.e);
    sc.txt("j2", (x(w.e) + x(w.mid)) / 2, WY + 4, <BackArc w={w2} label={`− ${w.b}`} color={ORANGE} />, { w: w2 });
  } else {
    const w2 = x(w.e) - x(w.mid);
    const h2 = Math.min(40, Math.max(22, w2 / 3));
    sc.txt("j2", (x(w.mid) + x(w.e)) / 2, WY - 2 - (h2 + 20), <Arc w={w2} label={`+ ${w.b}`} color={ORANGE} />, { w: w2 });
  }
  const j2 = sc.snap(
    w.back ? (
      kind === "end" ? (
        <>
          {len} is {w.b} less than {w.a}. Come back <B>{mins(w.b)}</B>.
        </>
      ) : (
        <>
          {tText(w.mid)} is past <A>{tText(w.e)}</A>. Come back <B>{mins(w.b)}</B>.
        </>
      )
    ) : w.id === "hour" ? (
      <>
        Then the rest. {tText(w.mid)} to <A>{tText(w.e)}</A> is <B>{mins(w.b)}</B>.
      </>
    ) : (
      <>
        Then jump <B>{w.b}</B> more {w.b === 1 ? "minute" : "minutes"} to {endKnown ? <A>{tText(w.e)}</A> : "the end"}.
      </>
    ),
    { work: <B>{`${w.back ? "−" : "+"} ${w.b}`}</B> }
  );
  if (!endKnown) {
    sc.set("t1", { node: <TimeTag t={w.e} color={VIOLET} /> });
    sc.set("c1", { hide: false });
  }
  const sentence = `${w.a} ${w.back ? "−" : "+"} ${w.b} = ${len} minutes`;
  if (endKnown) sc.txt("sum", 180, 2, <Say size={18} color={VIOLET}>{sentence}</Say>);
  const total = sc.snap(
    endKnown ? (
      <>
        <B>{w.a}</B> {w.back ? "−" : "+"} <B>{w.b}</B> = <C>{len} minutes</C>.
      </>
    ) : (
      <>
        It ends at <C>{tText(w.e)}</C>.
      </>
    ),
    { work: <C>{endKnown ? `${len} minutes` : tText(w.e)}</C> }
  );
  return { frames: sc.frames, at: { ask, cue, same, j1, dir, j2, total } };
}

/** "1 hour = 60 minutes": the minute hand goes all the way around once. */
export function hourFrames(h: number): Built<"ask" | "around" | "sixty"> {
  const sc = new Scene(340, 240);
  const t0 = clockT(h, 0);
  clock(sc, t0);
  tags(sc);
  sc.txt("dg", 272, 66, <Digital>{`${h}:00`}</Digital>);
  const ask = sc.snap(`It is ${h}:00. How long until ${hr12(h + 1)}:00?`);
  for (let j = 1; j <= 12; j++) fiveLabel(sc, j, (j - 1) * 450);
  clock(sc, t0 + 60, { dur: 12 * 450, ring: "minute" });
  sc.set("dg", { node: <Digital>{`${hr12(h + 1)}:00`}</Digital> });
  const around = sc.snap(`The minute hand goes all the way around. Count by 5s: ${list(upto(5, 12))}.`, { speak: `The minute hand goes all the way around. Count by fives: ${list(upto(5, 12))}.`, beats: 7 });
  clock(sc, t0 + 60, { ring: "hour" });
  const sixty = sc.snap(
    <>
      The <A>hour hand</A> moved to {hr12(h + 1)}. <C>1 hour = 60 minutes</C>. Not 100.
    </>,
    { work: <C>1 hour = 60 minutes</C> }
  );
  return { frames: sc.frames, at: { ask, around, sixty } };
}
