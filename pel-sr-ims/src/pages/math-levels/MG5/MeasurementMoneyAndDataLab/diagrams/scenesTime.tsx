import { Scene } from "../../../shared/anim/StepFrameKit";
import { A, B, BLUE, ORANGE, VIOLET, ClockNode, Digital, Pic, Say, clockT, fivePos } from "./mmd";
import type { Built } from "./scenesLength";

/*
 * Unit 4 (time to 5 minutes) step-by-step pictures. Decision 2: "The short hand
 * is the hour hand. The long hand is the minute hand." once, then hour hand /
 * minute hand, with labels on the clock. Hands turn between steps (ClockNode).
 */

const CX = 104;
const CY = 112;
const R = 80;
const pad = (m: number) => String(m).padStart(2, "0");
export const timeText = (h: number, m: number) => `${h}:${pad(m)}`;
/** The voice says "5s" as "5 s": spoken words for a count by 5s. */
const fives = (list: number[]) => list.join(", ");

function clock(sc: Scene, t: number, o: { ring?: "hour" | "minute" | "face"; band?: number; dur?: number; tags?: boolean } = {}) {
  sc.txt("clk", CX, CY - R, <ClockNode R={R} t={t} {...o} />, { w: 2 * R });
}
function tags(sc: Scene, hide = false) {
  sc.txt("th", 268, 150, <Say size={13} color={BLUE}>hour hand (short)</Say>, { hide });
  sc.txt("tm", 268, 172, <Say size={13} color={ORANGE}>minute hand (long)</Say>, { hide });
}
const fiveLabel = (sc: Scene, k: number, delay = 0, tone: "b" | "plain" = "b") => {
  const p = fivePos(CX, CY, R, k);
  sc.txt(`f${k}`, p.x, p.y, <Say size={13} color={tone === "b" ? ORANGE : undefined}>{k * 5}</Say>, { delay });
};

/** "Count by 5s": h:00, the minute hand turns while the 5s are counted, then the hour. */
export function count5Frames(h: number, to: number): Built<"ask" | "hands" | "count" | "minutes" | "hour" | "time"> {
  const sc = new Scene(340, 232);
  const t0 = clockT(h, 0);
  clock(sc, t0);
  tags(sc, true);
  sc.txt("dg", 268, 70, <Digital>{`${h}:00`}</Digital>);
  const ask = sc.snap(`It is ${h} o'clock. The long hand is on 12.`, { work: `${h}:00` });
  sc.set("th", { hide: false });
  sc.set("tm", { hide: false });
  const hands = sc.snap(
    <>
      The short hand is the <A>hour hand</A>. The long hand is the <B>minute hand</B>.
    </>
  );
  const n = to / 5;
  const list: number[] = [];
  for (let k = 1; k <= n; k++) {
    fiveLabel(sc, k, k * 1000 - 300);
    list.push(k * 5);
  }
  clock(sc, t0 + to, { dur: n * 1000 });
  sc.set("dg", { node: <Digital>{`${h}:☐`}</Digital> });
  const count = sc.snap(`Count by 5s: ${fives(list)}.`, { speak: `Count by fives: ${fives(list)}.` });
  clock(sc, t0 + to, { ring: "minute" });
  const minutes = sc.snap(
    <>
      The <B>minute hand</B> is on {n}. That is <B>{`${to} minutes`}</B>.
    </>
  );
  clock(sc, t0 + to, { ring: "hour" });
  const hour = sc.snap(
    <>
      The <A>hour hand</A> is just past {h}. The hour is <A>{h}</A>.
    </>
  );
  clock(sc, t0 + to);
  sc.set("dg", { node: <Digital>{timeText(h, to)}</Digital> });
  const time = sc.snap(
    <>
      It is <A>{h}</A>:<B>{pad(to)}</B>.
    </>,
    {
      work: (
        <>
          <A>{h}</A>:<B>{pad(to)}</B>
        </>
      ),
    }
  );
  return { frames: sc.frames, at: { ask, hands, count, minutes, hour, time } };
}

const nextH = (h: number) => (h % 12) + 1;

/** "Almost the next hour" (3:50): 6 is 30, count on by 5s; the hour hand is near 4 but the hour is still 3; then it gets to 4. */
export function almostFrames(h: number, m: number): Built<"ask" | "minuteOn" | "six" | "count" | "near" | "time" | "later"> {
  const sc = new Scene(340, 232);
  const t = clockT(h, m);
  clock(sc, t);
  tags(sc);
  sc.txt("dg", 268, 70, <Digital>☐:☐</Digital>);
  const ask = sc.snap("What time is it?");
  clock(sc, t, { ring: "minute" });
  const minuteOn = sc.snap(
    <>
      The <B>minute hand</B> is on {m / 5}.
    </>
  );
  clock(sc, t);
  fiveLabel(sc, 6);
  const six = sc.snap(
    <>
      The 6 is <B>30 minutes</B>.
    </>
  );
  const list: number[] = [];
  for (let k = 7; k <= m / 5; k++) {
    fiveLabel(sc, k, (k - 7) * 900);
    list.push(k * 5);
  }
  sc.set("dg", { node: <Digital>{`☐:${pad(m)}`}</Digital> });
  const count = sc.snap(`Count on by 5s: ${fives(list)}.`, { speak: `Count on by fives: ${fives(list)}.`, work: <B>{`${m} minutes`}</B> });
  clock(sc, t, { ring: "hour", band: h % 12 });
  const near = sc.snap(
    <>
      The <A>hour hand</A> is near {nextH(h)}. It is not at {nextH(h)} yet.
    </>
  );
  clock(sc, t);
  sc.set("dg", { node: <Digital>{timeText(h, m)}</Digital> });
  const time = sc.snap(
    <>
      The hour is still <A>{h}</A>. It is <A>{h}</A>:<B>{pad(m)}</B>.
    </>,
    {
      work: (
        <>
          <A>{h}</A>:<B>{pad(m)}</B>
        </>
      ),
    }
  );
  clock(sc, clockT(h, 60), { dur: 2400 });
  sc.set("dg", { node: <Digital>{`${nextH(h)}:00`}</Digital> });
  const later = sc.snap(
    <>
      {60 - m} minutes later, the <A>hour hand</A> gets to {nextH(h)}. It is {nextH(h)}:00.
    </>,
    { work: `${nextH(h)}:00` }
  );
  return { frames: sc.frames, at: { ask, minuteOn, six, count, near, time, later } };
}

/**
 * Read a clock (Check and Practice): count by 5s to the minute hand, then the
 * hour (just past / between / near the next one, still this hour).
 */
export function readTimeFrames(h: number, m: number, plus = 0): Built<"ask" | "count" | "minutes" | "hour" | "time" | "plus"> {
  const sc = new Scene(340, 232);
  const t = clockT(h, m);
  clock(sc, t);
  tags(sc);
  sc.txt("dg", 268, 70, <Digital>☐:☐</Digital>);
  const ask = sc.snap("What time is it?");
  const list: number[] = [];
  for (let k = 1; k <= m / 5; k++) {
    fiveLabel(sc, k, (k - 1) * 700);
    list.push(k * 5);
  }
  clock(sc, t, { ring: "minute" });
  const count = sc.snap(m === 0 ? "The minute hand is on 12. That is 0 minutes." : `Count by 5s: ${fives(list)}.`, { speak: m === 0 ? undefined : `Count by fives: ${fives(list)}.` });
  sc.set("dg", { node: <Digital>{`☐:${pad(m)}`}</Digital> });
  const minutes = sc.snap(
    <>
      The <B>minute hand</B> is on {m === 0 ? 12 : m / 5}. That is <B>{`${m} minutes`}</B>.
    </>,
    { work: <B>{`${m} minutes`}</B> }
  );
  clock(sc, t, { ring: "hour", band: m >= 40 ? h % 12 : undefined });
  const hour = sc.snap(
    m === 0 ? (
      <>
        The <A>hour hand</A> is on {h}. The hour is <A>{h}</A>.
      </>
    ) : m >= 40 ? (
      <>
        The <A>hour hand</A> is near {nextH(h)}, but not there yet. The hour is <A>{h}</A>.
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
  clock(sc, t);
  sc.set("dg", { node: <Digital>{timeText(h, m)}</Digital> });
  const time = sc.snap(
    <>
      It is <A>{h}</A>:<B>{pad(m)}</B>.
    </>,
    {
      work: (
        <>
          <A>{h}</A>:<B>{pad(m)}</B>
        </>
      ),
    }
  );
  let plusStep = time;
  if (plus > 0) {
    const t2 = t + plus;
    const h2 = Math.floor(t2 / 60) % 12 || 12;
    const m2 = t2 % 60;
    clock(sc, t2, { dur: 1800 });
    sc.set("dg", { node: <Digital>{timeText(h2, m2)}</Digital> });
    plusStep = sc.snap(`${plus} minutes later: ${timeText(h2, m2)}.`, { work: timeText(h2, m2) });
  }
  return { frames: sc.frames, at: { ask, count, minutes, hour, time, plus: plusStep } };
}

/** "a.m. or p.m.": the same 7:15 on a day strip, breakfast (a.m.) and dinner (p.m.). */
export function amPmFrames(h = 7, m = 15, am = { icon: "🥣", sky: "☀️", what: "Breakfast" }, pm = { icon: "🍝", sky: "🌙", what: "Dinner" }): Built<"ask" | "am" | "pm" | "rule"> {
  const sc = new Scene(340, 240);
  const cx = 84;
  const cy = 84;
  const r = 70;
  sc.txt("clk", cx, cy - r, <ClockNode R={r} t={clockT(h, m)} />, { w: 2 * r });
  const sx = 10;
  const sw = 320;
  const at = (hrs: number) => sx + (sw * hrs) / 24;
  sc.txt(
    "strip",
    sx + sw / 2,
    186,
    <svg width={sw} height={22} style={{ display: "block" }} aria-hidden>
      <defs>
        <linearGradient id="mmd-day" x1="0" x2="1">
          <stop offset="0" stopColor="#1e293b" />
          <stop offset=".5" stopColor="#fde68a" />
          <stop offset="1" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <rect width={sw} height={22} rx={6} fill="url(#mmd-day)" />
      <line x1={sw / 2} y1={0} x2={sw / 2} y2={22} stroke="#92400e" strokeWidth={2} />
    </svg>,
    { w: sw }
  );
  sc.txt("l1", at(6), 212, <Say size={13}>a.m. (morning)</Say>);
  sc.txt("l2", at(18), 212, <Say size={13}>p.m. (after noon)</Say>);
  sc.txt("l3", at(12), 166, <Say size={12} color="#92400e">12 noon</Say>);
  sc.txt("dg", 255, 80, <Digital>{timeText(h, m)}</Digital>);
  // Round 2 MME2-15: p.m. is the afternoon too, not only night.
  const ask = sc.snap(`The clock says ${timeText(h, m)}. Is it before noon or after noon?`);
  sc.txt("mk", at(h + m / 60), 164, <Say size={18} color={VIOLET}>▼</Say>);
  sc.txt("i1", 228, 8, <Pic size={40}>{am.icon}</Pic>);
  sc.txt("i2", 290, 8, <Pic size={40}>{am.sky}</Pic>);
  sc.set("dg", { node: <Digital>{`${timeText(h, m)} a.m.`}</Digital> });
  const amStep = sc.snap(`${am.what} is at ${timeText(h, m)}. Before noon is a.m.`, { work: `${timeText(h, m)} a.m.` });
  sc.set("mk", { x: at(h + 12 + m / 60) });
  sc.drop("i1").drop("i2");
  sc.txt("i3", 228, 8, <Pic size={40}>{pm.icon}</Pic>);
  sc.txt("i4", 290, 8, <Pic size={40}>{pm.sky}</Pic>);
  sc.set("dg", { node: <Digital>{`${timeText(h, m)} p.m.`}</Digital> });
  const pmStep = sc.snap(`${pm.what} is at ${timeText(h, m)}. After noon is p.m.`, { work: `${timeText(h, m)} p.m.` });
  const rule = sc.snap("Same clock. What you are doing tells a.m. or p.m.");
  return { frames: sc.frames, at: { ask, am: amStep, pm: pmStep, rule } };
}

/**
 * One a.m. / p.m. picture (Check, Practice): the clock, an activity, and on
 * "show" the day strip with its spot. `readFirst` (round 1 MMC1-09): the
 * digital time starts blank (the student reads the clock first) and a `time`
 * step writes it.
 */
export function amPmOneFrames(h: number, m: number, icon: string, pm: boolean, readFirst = false): Built<"ask" | "time" | "show"> {
  const sc = new Scene(340, 240);
  sc.txt("clk", 84, 14, <ClockNode R={70} t={clockT(h, m)} />, { w: 140 });
  sc.txt("i", 255, 10, <Pic size={56}>{icon}</Pic>);
  sc.txt("dg", 255, 90, <Digital>{readFirst ? "☐:☐" : timeText(h, m)}</Digital>);
  const ask = sc.snap(readFirst ? "What time is it?" : "a.m. or p.m.?");
  let time = ask;
  if (readFirst) {
    sc.set("dg", { node: <Digital>{timeText(h, m)}</Digital> });
    time = sc.snap(`It is ${timeText(h, m)}. a.m. or p.m.?`);
  }
  const sx = 10;
  const sw = 320;
  const at = (hrs: number) => sx + (sw * hrs) / 24;
  sc.txt(
    "strip",
    sx + sw / 2,
    186,
    <svg width={sw} height={22} style={{ display: "block" }} aria-hidden>
      <defs>
        <linearGradient id="mmd-day1" x1="0" x2="1">
          <stop offset="0" stopColor="#1e293b" />
          <stop offset=".5" stopColor="#fde68a" />
          <stop offset="1" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <rect width={sw} height={22} rx={6} fill="url(#mmd-day1)" />
      <line x1={sw / 2} y1={0} x2={sw / 2} y2={22} stroke="#92400e" strokeWidth={2} />
    </svg>,
    { w: sw }
  );
  sc.txt("l1", at(6), 212, <Say size={13}>a.m.</Say>);
  sc.txt("l2", at(18), 212, <Say size={13}>p.m.</Say>);
  sc.txt("l3", at(12), 166, <Say size={12} color="#92400e">12 noon</Say>);
  sc.txt("mk", at(h + (pm ? 12 : 0) + m / 60), 164, <Say size={18} color={VIOLET}>▼</Say>);
  sc.set("dg", { node: <Digital>{`${timeText(h, m)} ${pm ? "p.m." : "a.m."}`}</Digital> });
  const show = sc.snap(pm ? "After noon is p.m." : "Before noon is a.m.");
  return { frames: sc.frames, at: { ask, time, show } };
}

/**
 * "10 minutes later" (2:55 → 3:00 → 3:05): the minute hand moves 5 at a time
 * across the hour; then "60 minutes = 1 hour" and "30 minutes = half an hour".
 */
export function laterFrames(h: number, m: number, add: number, facts = true): Built<"ask" | "first" | "turn" | "last" | "hour" | "half"> {
  const sc = new Scene(340, 232);
  let t = clockT(h, m);
  clock(sc, t);
  tags(sc);
  sc.txt("dg", 268, 70, <Digital>{timeText(h, m)}</Digital>);
  const ask = sc.snap(`It is ${timeText(h, m)}. What time is it ${add} minutes later?`, { work: timeText(h, m) });
  const steps: number[] = [];
  // Round 1 MMC1-04: the step where the new hour starts (h:00), so the hour
  // question can stop there and the minutes question starts from it.
  let turn = -1;
  for (let k = 1; k <= add / 5; k++) {
    t += 5;
    const hh = Math.floor(t / 60) % 12 || 12;
    const mm = t % 60;
    const p = fivePos(CX, CY, R, (mm / 5) || 12);
    sc.txt(`p${k}`, p.x, p.y, <Say size={13} color={ORANGE}>+5</Say>, { delay: 900 });
    clock(sc, t);
    sc.set("dg", { node: <Digital>{timeText(hh, mm)}</Digital> });
    const last = k === add / 5;
    if (mm === 0) turn = sc.frames.length;
    steps.push(
      sc.snap(mm === 0 ? `5 minutes later: ${timeText(hh, mm)}. A new hour!` : `5 more minutes: ${timeText(hh, mm)}.`, {
        work: last ? `${timeText(h, m)} + ${add} minutes = ${timeText(hh, mm)}` : timeText(hh, mm),
      })
    );
  }
  let hour = steps[steps.length - 1];
  let half = hour;
  if (facts) {
    clock(sc, t, { ring: "face" });
    hour = sc.snap(
      <>
        All the way around is <B>60 minutes</B>. That is 1 hour.
      </>,
      { work: "60 minutes = 1 hour" }
    );
    clock(sc, t);
    half = sc.snap(
      <>
        Halfway around is <B>30 minutes</B>. That is half an hour.
      </>,
      { work: "30 minutes = half an hour" }
    );
  }
  const lastStep = steps[steps.length - 1];
  return { frames: sc.frames, at: { ask, first: steps[0], turn: turn < 0 ? lastStep : turn, last: lastStep, hour, half } };
}
