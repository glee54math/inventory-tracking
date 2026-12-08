/*
 * "More Than One Way" (elapsed time, 3.MD.1): the ways, the number draws and
 * the "Why do you like it?" reasons. Pure logic, no pictures, so the unit, its
 * Test and the brute-force check all use the same numbers. Built 2026-12-07
 * from the approved mockup (_planning/reviews/MG7_TimeMeasurementAndDataLab/
 * mockup-elapsed/, answers 1A 2A 3A 4A 6A, 5 → A) and Mr. Lee's feedback the
 * same day: the student does BOTH ways, then says which they liked, and every
 * reason offered is TRUE for the way picked.
 *
 * Times are minutes since 12:00 (t = h * 60 + m), as in common.tsx.
 */

/** The five ways (Mr. Lee's note on decision 7: "about 6 ways of similar difficulty; keep them even"). */
export type WayId = "hour" | "hourFirst" | "past" | "tensOnes" | "nicePast";
export const WAY_IDS: WayId[] = ["hour", "hourFirst", "past", "tensOnes", "nicePast"];

/** Button names (grade 3 words; each fits on one button). */
export const WAY_NAME: Record<WayId, string> = {
  hour: "Get to the hour",
  hourFirst: "Jump 1 hour first",
  past: "Jump past, come back",
  tensOnes: "Tens, then ones",
  nicePast: "Jump past, come back",
};

/** One way worked out for a start s and an end e: two jumps, added or the second taken away. */
export interface Way {
  id: WayId;
  s: number;
  e: number;
  /** Where the first jump lands. */
  mid: number;
  /** The first jump (minutes). */
  a: number;
  /** The second jump (minutes, always positive; `back` says which way it goes). */
  b: number;
  /** The second jump goes back (take it away). */
  back: boolean;
  total: number;
}

const ceilHour = (t: number) => (t % 60 === 0 ? t + 60 : Math.ceil(t / 60) * 60);
const sameHour = (s: number, e: number) => Math.floor(s / 60) === Math.floor(e / 60);

/**
 * Jump past, come back never comes back more than 15 minutes (Mr. Lee 2026-12-08, rule page D2:
 * a bigger back jump should use another way; a draw may be a little forced so the quick way is learned).
 */
export const MAX_BACK = 15;

/** Can this way be used for s → e (two real jumps, each at least 1 minute)? */
export function wayFits(id: WayId, s: number, e: number): boolean {
  const d = e - s;
  if (d <= 0) return false;
  switch (id) {
    case "hour": {
      const H = ceilHour(s);
      return H < e && e - H < 60 && H - s >= 1;
    }
    case "hourFirst":
      return d > 60 && d < 120;
    case "past":
      return d < 60 && d > 0 && !sameHour(s, e) && e % 60 !== 0 && s + 60 - e <= MAX_BACK;
    case "tensOnes":
      return sameHour(s, e) && d >= 10 && d % 10 !== 0;
    case "nicePast": {
      const up = Math.ceil(d / 10) * 10;
      return sameHour(s, e) && d % 10 !== 0 && d > 10 && (s % 60) + up <= 59;
    }
  }
}

/** The jumps of a way (call `wayFits` first). */
export function wayOf(id: WayId, s: number, e: number): Way {
  const d = e - s;
  switch (id) {
    case "hour": {
      const H = ceilHour(s);
      return { id, s, e, mid: H, a: H - s, b: e - H, back: false, total: d };
    }
    case "hourFirst":
      return { id, s, e, mid: s + 60, a: 60, b: e - s - 60, back: false, total: d };
    case "past":
      return { id, s, e, mid: s + 60, a: 60, b: s + 60 - e, back: true, total: d };
    case "tensOnes": {
      const t = Math.floor(d / 10) * 10;
      return { id, s, e, mid: s + t, a: t, b: d - t, back: false, total: d };
    }
    case "nicePast": {
      const up = Math.ceil(d / 10) * 10;
      return { id, s, e, mid: s + up, a: up, b: up - d, back: true, total: d };
    }
  }
}

/** The way's result from its own jumps (the brute force checks it equals e − s). */
export const wayTotal = (w: Way) => (w.back ? w.a - w.b : w.a + w.b);

/** The way the "look at the minutes first" cue picks, and the other way it is compared with. */
export const PAIR: Record<WayId, WayId> = { hour: "past", hourFirst: "hour", past: "hour", tensOnes: "nicePast", nicePast: "tensOnes" };

const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const pickOf = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
/** "1 minute" / "9 minutes" (E6-01: a jump of 1 is singular). */
export const minutes = (n: number) => `${n} minute${n === 1 ? "" : "s"}`;

/** Not-nice minutes most of the time (:23, :41, :37), nice (0 or 5) about 1 in 4 (decision 7 note). */
const minute = (lo: number, hi: number, nice: boolean) => {
  for (;;) {
    const m = rnd(lo, hi);
    if ((m % 5 === 0) === nice) return m;
  }
};

/**
 * A start and end for which `best` is the quick way (the cue's pick).
 *   - tensOnes: same hour, the ones go up 1 to 5 (9:23 → 9:47: +20 +4).
 *   - nicePast: same hour, 8 or 9 ones, so jump to the next ten and come back 1 or 2 (9:23 → 9:51).
 *   - hourFirst: end minutes bigger, a trip of more than an hour (8:05 → 9:55: +1 hour +50).
 *   - past: end minutes 2 to 12 less than the start minutes (7:41 → 8:32: +1 hour −9).
 *   - hour: start close to the hour (:45 to :57), end minutes much smaller (2:52 → 3:14: +8 +14).
 * `nice` (optional): force nice minutes or not; by default 1 in 4 nice where the kind allows it.
 * Never nice for tensOnes (round 6, C6-07: way 2's step would copy way 1's back jump).
 * `hours` (optional): the start hour range, so two Test slots of one kind never draw the same trip (C6-11).
 * `pair` (Two ways): the cue's pair way must fit too. For "hour" that means a back jump of 13 to 15
 * (MAX_BACK); without `pair` an "hour" trip may have any bigger gap and is solved one way.
 * Round 6 (C6-06): no draw where the cue's way or its pair has two equal jumps, or a back jump
 * equal to the total (then the named slip "That is the back jump" would be the right answer).
 */
export function drawFor(best: WayId, niceIn?: boolean, hours: [number, number] = [1, 12], pair = false): { s: number; e: number; nice: boolean } {
  // A paired "hour" draw (back jump 13 to 15) has no nice-minute times that pass the checks below.
  const canNice = best !== "nicePast" && best !== "tensOnes" && !(pair && best === "hour");
  const nice = canNice && (niceIn ?? Math.random() < 0.25);
  for (let k = 0; k < 1000; k++) {
    const h = rnd(hours[0], hours[1]);
    let sm: number, em: number, s: number, e: number;
    if (best === "tensOnes") {
      sm = nice ? 5 * rnd(1, 6) : minute(2, 33, false);
      const d = 10 * rnd(1, 3) + (nice ? 5 : rnd(1, 4));
      em = sm + d;
      if (em > 58) continue;
      s = h * 60 + sm;
      e = h * 60 + em;
    } else if (best === "nicePast") {
      sm = minute(2, 30, false);
      const d = 10 * rnd(1, 3) + pickOf([8, 9]);
      em = sm + d;
      if (sm + Math.ceil(d / 10) * 10 > 59) continue;
      s = h * 60 + sm;
      e = h * 60 + em;
    } else if (best === "hourFirst") {
      sm = nice ? 5 * rnd(1, 6) : minute(2, 35, false);
      em = nice ? 5 * rnd(sm / 5 + 2, 11) : minute(sm + 10, 58, false);
      if (em > 58 || em - sm < 10) continue;
      s = h * 60 + sm;
      e = (h + 1) * 60 + em;
    } else if (best === "past") {
      sm = nice ? 5 * rnd(5, 11) : minute(16, 58, false);
      const back = nice ? 5 * rnd(1, 2) : rnd(2, 12);
      em = sm - back;
      if (em < 3 || (!nice && em % 5 === 0)) continue;
      s = h * 60 + sm;
      e = (h + 1) * 60 + em;
    } else {
      sm = nice ? 5 * rnd(9, 11) : minute(45, 57, false);
      // Paired (Two ways): come back 13 to 15 on the other way (MAX_BACK).
      em = pair ? sm - rnd(13, MAX_BACK) : nice ? 5 * rnd(1, 6) : minute(3, 30, false);
      if (pair && em % 5 === 0) continue;
      if (sm - em <= 12) continue;
      s = h * 60 + sm;
      e = (h + 1) * 60 + em;
    }
    if (!wayFits(best, s, e)) continue;
    const pairFits = wayFits(PAIR[best], s, e);
    if (pair && !pairFits) continue;
    if (!pairFits) return { s, e, nice };
    const wb = wayOf(best, s, e);
    const wp = wayOf(PAIR[best], s, e);
    if ([wb, wp].some((w) => w.a === w.b || (w.back && w.b === w.total))) continue;
    // Round 7 (C7-01): no jump of one way equals a jump of the other (apart from a whole hour),
    // so way 2's step never asks for a number way 1 already printed (either order).
    if ([wb.a, wb.b].some((x) => x !== 60 && (x === wp.a || x === wp.b))) continue;
    return { s, e, nice };
  }
  throw new Error(`drawFor(${best}) found no times`);
}

/** Each quick way about equally often (Mr. Lee's note on decision 7). */
export const anyBest = (): WayId => pickOf(WAY_IDS);

// ---------------------------------------------------------------------------
// "Why do you like it?" — only reasons that are TRUE for the way picked
// (Mr. Lee 2026-12-07: "I like addition" was offered for the "60 − 9" way).
// ---------------------------------------------------------------------------

export interface Reason {
  id: string;
  /** The button. */
  label: string;
  /** The reply: names the fact behind the reason. */
  reply: string;
}

/**
 * Every reason that is true for this way, then "I just like this way." (always true).
 * Round 6 (E6-02, E6-03): each label is a short "It …" sentence with its number inside
 * (no brackets, which the voice skips); at most 4 on screen ("It makes no new ten." goes
 * first, then "Its first jump is only …"); each reply names the fact its button named.
 * "nice" is not used (E6-06, lead's call): "an easy number" says it with known words.
 */
/** Both jumps have ones, and the ones add to less than 10 (round 8, E8-07). */
const noNewTen = (w: Way) => !w.back && w.a % 10 > 0 && w.b % 10 > 0 && (w.a % 10) + (w.b % 10) < 10;

export function reasonsFor(w: Way): Reason[] {
  const out: Reason[] = [];
  if (!w.back) out.push({ id: "adds", label: "It only adds.", reply: `Yes! ${w.a} + ${w.b}. This way only adds.` });
  if (w.back && w.b <= 12) out.push({ id: "small", label: `It takes away just ${w.b}.`, reply: `Yes! ${w.a} − ${w.b}. Taking away ${w.b} is easy.` });
  if (w.a === 60) out.push({ id: "hour", label: "It jumps a whole hour.", reply: "Yes! In 1 hour the minutes stay the same." });
  else if (w.a % 10 === 0) out.push({ id: "nice", label: `Its first jump is ${w.a}, an easy number.`, reply: `Yes! ${w.a} ends in 0. That makes the jump easy.` });
  // Round 8 (E8-07): "no new ten" only when both jumps have ones (adding 40 adds tens, so the line would confuse).
  if (noNewTen(w)) out.push({ id: "noTen", label: "It makes no new ten.", reply: `Yes! ${w.a} + ${w.b}. No new ten.` });
  // Round 8 (E8-08): not next to "an easy number" (two buttons about one jump).
  if (w.id === "hour" && w.a <= 15 && w.a % 10 !== 0) out.push({ id: "smallFirst", label: `Its first jump is only ${w.a}.`, reply: `Yes! The first jump is only ${minutes(w.a)}.` });
  // Round 8 (E8-09): the reply doesn't repeat the cue's "Same hour." (the cue then starts at the number).
  if (w.id === "tensOnes" || w.id === "nicePast") out.push({ id: "same", label: "Both times are in the same hour.", reply: "Yes! Both are in the same hour." });
  for (const drop of ["noTen", "smallFirst"]) {
    if (out.length < 4) break;
    const i = out.findIndex((r) => r.id === drop);
    if (i >= 0) out.splice(i, 1);
  }
  out.push({ id: "like", label: "I just like this way.", reply: "Good! Both ways are right." });
  return out;
}

/** Is a reason true for a way? (The brute force checks every offered reason with this, from the numbers alone.) */
export function reasonIsTrue(id: string, w: Way): boolean {
  switch (id) {
    case "adds":
      return !w.back;
    case "small":
      return w.back && w.b <= 12;
    case "hour":
      return w.a === 60;
    case "nice":
      return w.a % 10 === 0;
    case "noTen":
      return noNewTen(w);
    case "smallFirst":
      return w.id === "hour" && w.a <= 15;
    case "same":
      return sameHour(w.s, w.e);
    case "like":
      return true;
    default:
      return false;
  }
}

/**
 * The "look at the minutes first" cue, said gently after the reason (decision
 * 3A: taught, never graded). `picked` is the way the student liked ("other":
 * a way that isn't one of the two shown); `best` the cue's way. Never says the
 * picked way was wrong. Round 6 (E6-04, E6-07): the cue's words are the same on
 * every screen ("is more than", "is a little less than", "is a lot less than",
 * "Same hour"), and each way has one name.
 */
export function cueLine(picked: WayId | "other", best: WayId, s: number, e: number, afterSame = false): string {
  const sm = s % 60;
  const em = e % 60;
  const d = e - s;
  // Round 8 (E8-09): after the "Both times are in the same hour." reason, the cue starts at the number.
  const same = afterSame ? "" : "Same hour. ";
  const fact: Record<WayId, string> = {
    past: `${em} is a little less than ${sm}`,
    hourFirst: `${em} is more than ${sm}`,
    hour: `${em} is a lot less than ${sm}`,
    // Round 7 (E7-01) and round 8 (L8-01, lead's call): a fact that tells the two same-hour ways apart,
    // in the same shape as "28 is close to 30". A Tens, then ones trip has 1 to 4 ones (drawFor), so
    // "24 is close to 20" is true for every draw (the brute force checks it).
    tensOnes: `${same}${d} is close to ${Math.floor(d / 10) * 10}`,
    nicePast: `${same}${d} is close to ${Math.ceil(d / 10) * 10}`,
  };
  const verb: Record<WayId, string> = {
    past: "jumping past and coming back",
    hourFirst: "jumping 1 hour first",
    hour: "getting to the hour",
    tensOnes: "adding tens, then ones",
    nicePast: "jumping past and coming back",
  };
  return picked === best ? `${fact[best]}. So ${verb[best]} worked well.` : `${fact[best]}. So ${verb[best]} is quick here too.`;
}

/** "Look at the minutes first" for a hint (3A): what the minutes say for these times, in the Key Idea's words. */
export function cueHint(s: number, e: number): string {
  const sm = s % 60;
  const em = e % 60;
  if (sameHour(s, e)) return `Look at the minutes first. Same hour: ${sm} to ${em}. Use only the minutes.`;
  if (em > sm) return `Look at the minutes first. ${em} is more than ${sm}. Jump 1 hour first.`;
  if (sm - em <= 12) return `Look at the minutes first. ${em} is a little less than ${sm}. Jump 1 hour, then come back.`;
  return `Look at the minutes first. ${em} is a lot less than ${sm}. Get to the hour.`;
}

/** The way the cue picks for any s → e (for the any-way kind's help). */
export function cueWay(s: number, e: number): WayId {
  const sm = s % 60;
  const em = e % 60;
  if (sameHour(s, e)) return (e - s) % 10 >= 8 && wayFits("nicePast", s, e) ? "nicePast" : wayFits("tensOnes", s, e) ? "tensOnes" : "nicePast";
  if (em > sm && wayFits("hourFirst", s, e)) return "hourFirst";
  if (sm - em <= 12 && wayFits("past", s, e)) return "past";
  return "hour";
}

// ---------------------------------------------------------------------------
// Mia's way (Practice, Unit 3 Test, Module Test). Round 6 (C6-03, E6-10): the
// words never decide Yes / No. Her second move is always written "then to
// {end}" (never "came back"), and her claim is "She added her two jumps." or
// "She took the second jump away from the first." (round 7, E7-04), each right about half the time. The student
// must see from the times whether the second jump went back.
// ---------------------------------------------------------------------------

const clock = (t: number) => {
  const h = ((((Math.floor(t / 60) - 1) % 12) + 12) % 12) + 1;
  const m = ((t % 60) + 60) % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
};

/** Mia's trip: `yes` decides the answer; half the draws come back (take away is right), half go forward (add is right). */
export function miaDraw(yes: boolean): { w: Way; add: boolean } {
  const back = Math.random() < 0.5;
  const id: WayId = back ? pickOf<WayId>(["past", "nicePast"]) : pickOf<WayId>(["hour", "hourFirst", "tensOnes"]);
  const { s, e } = drawFor(id);
  const w = wayOf(id, s, e);
  // Right: a back way takes away, a forward way adds. Wrong: the other one.
  const add = yes ? !w.back : w.back;
  return { w, add };
}

/** Mia's moves in words (4 sentences with the trip line; never a total, never "came back"). */
export function miaWords(w: Way, add: boolean): string {
  const to = w.a === 60 ? `jumped 1 hour to ${clock(w.mid)}` : w.id === "hour" ? `jumped to ${clock(w.mid)}` : `jumped ${w.a} minutes to ${clock(w.mid)}`;
  return `To find how long, Mia ${to}, then to ${clock(w.e)}. ${add ? "She added her two jumps." : "She took the second jump away from the first."}`;
}

/** Is Mia right? (a back way must take away, a forward way must add). */
export const miaRight = (w: Way, add: boolean) => add === !w.back;

/** The "100 minutes in an hour" slip: subtract the times as numbers (7:15 − 6:40 → 75). */
export const asNumbers = (s: number, e: number) => Math.floor(e / 60) * 100 + (e % 60) - (Math.floor(s / 60) * 100 + (s % 60));
