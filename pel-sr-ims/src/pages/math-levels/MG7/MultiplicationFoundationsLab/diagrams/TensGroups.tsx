import { Scene } from "../../../shared/anim/StepFrameKit";
import { BLUE, GREEN, VIOLET } from "../../../shared/anim/placeColors";
import { palette } from "../../../shared/lib/palette";
import { Digits, pv } from "../../../shared/components/placeWords";
import { hundredsW, isHardFact, tensW } from "../tensLogic";
import type { Frame } from "../../../shared/anim/StepCheck";

/*
 * Unit 6 (moved from MG6 Place Value, 2026-12-05): multiplying by tens with groups of ten-sticks (approved mockup
 * 2026-12-05, `multScene` / `missScene`). 6 × 70: 6 boxes of 7 tens; 6 × 7 = 42,
 * so 42 tens; 10 tens make 1 hundred (each bundle slides together and becomes
 * a big square); 42 tens = 4 hundreds and 2 tens = 420. Missing factor
 * (4 × ☐ = 280): break the hundreds into tens, then share the 28 tens into 4
 * equal groups. Tens blue, hundreds green, new / moved pieces and the answer
 * violet.
 */

const SW = 7;
const SH = 36;
const FS = 40;
const BOX_W = 124;
const BOX_H = 76;
const GAP_X = 132;

export interface MultAt {
  start: number;
  /** "70 is 7 tens. Count them." (each group says "7 tens"). */
  count: number;
  /** "6 × 7 = 42. That is 42 tens." */
  fact: number;
  /** 10 tens make 1 hundred (all the bundles, one after another). */
  hund: number;
  /** "42 tens = 4 hundreds and 2 tens = 420." */
  result: number;
  /** "6 × 5 = 30 already has a 0 …" (zeroFact). */
  zero?: number;
  end: number;
}

const stickX = (bx: number, c: number) => bx + 10 + c * 11 + (c >= 5 ? 8 : 0);

/**
 * g × (m tens). `zero`: add the "already ends in 0" step. `factWord`: the fact step also says
 * "6 × 7 = 42. That is a times fact." (the first Watch example; round 1, E1-21: the word is used later).
 */
export function multFrames(g: number, m: number, o: { zero?: boolean; factWord?: boolean } = {}): { frames: Frame[]; at: MultAt } {
  const f = g * m;
  const Hn = Math.floor(f / 10);
  const Tn = f % 10;
  const rows = Math.ceil(g / 3);
  const fy = 8 + rows * (BOX_H + 6) + 4;
  const sc = new Scene(410, fy + FS + 54);
  const all: string[] = [];
  for (let i = 0; i < g; i++) {
    const bx = 8 + (i % 3) * GAP_X;
    const by = 8 + Math.floor(i / 3) * (BOX_H + 6);
    sc.put({ id: `bx${i}`, k: "slot", x: bx, y: by, w: BOX_W, h: BOX_H - 6, c: "#94a3b8" });
    sc.txt(`bl${i}`, bx + BOX_W / 2, by + SH + 12, <span style={{ color: BLUE }}>{m * 10}</span>, { size: 14, w: 80 });
    for (let c = 0; c < m; c++) {
      const id = `s${i}_${c}`;
      sc.put({ id, k: "stick", x: stickX(bx, c), y: by + 8, w: SW, h: SH, c: BLUE });
      all.push(id);
    }
  }
  sc.txt("big", 330, fy + FS + 14, <span style={{ color: BLUE }}>{tensW(f)}</span>, { size: 24, w: 140, hide: true });
  const at: Partial<MultAt> = {};
  at.start = sc.snap(`${g} × ${m * 10} means ${g} groups of ${m * 10}.`, { work: `${g} × ${m * 10}` });
  // Count the tens in the first group, one ring at a time (inside one step).
  for (let c = 0; c < m; c++) sc.set(`s0_${c}`, { ring: true, delay: 500 + c * 650 });
  for (let i = 0; i < g; i++) sc.set(`bl${i}`, { node: <span style={{ color: BLUE }}>{tensW(m)}</span> });
  const counts = Array.from({ length: m }, (_, c) => c + 1).join(", ");
  at.count = sc.snap(pv(`${m * 10} is ${tensW(m)}. Count them: ${counts}. Each group has ${tensW(m)}.`, { nums: { [m * 10]: "a" } }), {
    speak: `${m * 10} is ${tensW(m)}. Count them: ${counts}. Each group has ${tensW(m)}.`,
    beats: 2 + m * 0.6,
    work: pv(`${m * 10} = ${tensW(m)}`),
  });
  sc.set("big", { hide: false });
  // Round 2 (E2-34): the equation is never the subject of a sentence (spoken, "equals 42 is" runs together).
  at.fact = sc.snap(pv(`${g} groups of ${tensW(m)}. ${g} × ${m} = ${f}.${o.factWord ? ` That is a times fact. So ${tensW(f)}.` : ` That is ${tensW(f)}.`}`), { work: pv(`${g} × ${m} = ${f}, so ${tensW(f)}`) });
  // Every 10 tens slide together and become a big square (one bundle after another).
  for (let k = 0; k < Hn; k++) {
    const ten = all.slice(k * 10, k * 10 + 10);
    const x = 10 + k * 48;
    ten.forEach((id, j) => sc.set(id, { x: x + j * 3.3, y: fy, delay: k * 1400 }));
    sc.put({ id: `fl${k}`, k: "flat", x, y: fy, w: FS, h: FS, c: GREEN, delay: k * 1400 + 900 });
  }
  at.hund = Hn ? sc.snap(pv(Hn === 1 ? "10 tens make 1 hundred." : `10 tens make 1 hundred. ${hundredsW(Hn)}.`), { beats: 2 + Hn * 1.2, work: pv(hundredsW(Hn)) }) : at.fact;
  for (let k = 0; k < Hn * 10; k++) sc.drop(all[k]);
  all.slice(Hn * 10).forEach((id, j) => sc.set(id, { x: 10 + Hn * 48 + j * 11, y: fy + 2 }));
  sc.set("big", { node: <span style={{ color: VIOLET }}>= {f * 10}</span> });
  at.result = sc.snap(
    <>
      {pv(Hn ? `${f} tens = ${hundredsW(Hn)}${Tn ? ` and ${tensW(Tn)}` : ""} = ` : `${tensW(f)} = `)}
      <Digits n={f * 10} />.
    </>,
    { speak: Hn ? `${f} tens = ${hundredsW(Hn)}${Tn ? ` and ${tensW(Tn)}` : ""} = ${f * 10}.` : `${tensW(f)} = ${f * 10}.`, work: pv(`${tensW(f)} = ${f * 10}`) }
  );
  if (o.zero) at.zero = sc.snap(`${g} × ${m} = ${f}. ${f} already ends in 0. ${f} tens = ${f * 10}. ${f * 10} has two zeros.`);
  at.end = sc.snap(pv(`So ${g} × ${m * 10} = ${f * 10}.`, { nums: { [f * 10]: "c" } }), { work: `${g} × ${m * 10} = ${f * 10}` });
  return { frames: sc.frames, at: at as MultAt };
}

export interface MissAt {
  start: number;
  /** The hundreds break into tens. */
  breakH?: number;
  /** "280 is 28 tens." */
  tens: number;
  /** The tens are shared into the groups. */
  share: number;
  /** "7 tens in each group. 7 tens = 70." */
  each: number;
  end: number;
}

/** g × ☐ = total: break the hundreds into tens, share the tens into g groups. */
export function missFrames(g: number, total: number): { frames: Frame[]; at: MissAt } {
  const tens = total / 10;
  const each = tens / g;
  const Hn = Math.floor(tens / 10);
  const Tn = tens % 10;
  const PER = 20;
  const spot = (i: number) => {
    const c = i % PER;
    const r = Math.floor(i / PER);
    return [14 + c * 9 + Math.floor(c / 5) * 8, 8 + r * (SH + 8)];
  };
  const tenRows = Math.max(1, Math.ceil(tens / PER));
  const gy0 = 8 + Math.max(tenRows * (SH + 8), FS + 8) + 10;
  const gRows = Math.ceil(g / 3);
  const sc = new Scene(410, gy0 + gRows * (BOX_H + 6) + 6);
  const sticks: string[] = [];
  for (let k = 0; k < Hn; k++) sc.put({ id: `mf${k}`, k: "flat", x: 14 + k * 50, y: 8, w: FS, h: FS, c: GREEN });
  for (let j = 0; j < Tn; j++) {
    const id = `ms${j}`;
    sc.put({ id, k: "stick", x: 14 + Hn * 50 + j * 11, y: 10, w: SW, h: SH, c: BLUE });
    sticks.push(id);
  }
  const boxAt = (i: number) => [8 + (i % 3) * GAP_X, gy0 + Math.floor(i / 3) * (BOX_H + 6)];
  for (let i = 0; i < g; i++) {
    const [bx, by] = boxAt(i);
    sc.put({ id: `gx${i}`, k: "slot", x: bx, y: by, w: BOX_W, h: BOX_H - 6, c: "#94a3b8" });
    sc.txt(`gl${i}`, bx + BOX_W / 2, by + SH + 12, <span style={{ color: palette.muted }}>?</span>, { size: 16, w: 60 });
  }
  const at: Partial<MissAt> = {};
  at.start = sc.snap(`${g} × ☐ = ${total}. ${g} groups. ${total} in all.`, { speak: `${g} times what number equals ${total}? ${g} groups. ${total} in all.` });
  const order: string[] = [];
  if (Hn) {
    for (let k = 0; k < Hn; k++) {
      sc.drop(`mf${k}`);
      for (let j = 0; j < 10; j++) {
        const id = `mb${k}_${j}`;
        sc.put({ id, k: "stick", x: 14 + k * 50 + j * 3.3, y: 10, w: SW, h: SH, c: VIOLET });
        order.push(id);
      }
    }
    at.breakH = sc.snap(pv(`Break the hundreds. 1 hundred is 10 tens.`, { tens: "c" }));
  }
  order.push(...sticks);
  order.forEach((id, i) => {
    const [x, y] = spot(i);
    sc.set(id, { x, y });
  });
  at.tens = sc.snap(pv(`${total} is ${tens} tens.`), { work: pv(`${total} = ${tens} tens`) });
  for (let r = 0; r < each; r++)
    for (let i = 0; i < g; i++) {
      const id = order[r * g + i];
      const [bx, by] = boxAt(i);
      sc.set(id, { x: stickX(bx, r), y: by + 8, delay: r * 900 });
    }
  at.share = sc.snap(pv(`Share the tens. Put 1 ten in each group, again and again.`), { beats: 2 + each * 0.9, work: pv(`${tensW(each)} in each group`) });
  for (let i = 0; i < g; i++) sc.set(`gl${i}`, { node: <span style={{ color: VIOLET }}>{each * 10}</span> });
  at.each = sc.snap(pv(`${tensW(each)} in each group. ${tensW(each)} = ${each * 10}.`, { nums: { [each * 10]: "c" } }));
  at.end = sc.snap(pv(`So ${g} × ${each * 10} = ${total}.`, { nums: { [each * 10]: "c" } }), { work: `${g} × ${each * 10} = ${total}` });
  return { frames: sc.frames, at: at as MissAt };
}

/** The times facts (help in Explore and after a Practice miss; never on a Test). Both numbers 6 or more: orange. */
export function FactsTable({ mark }: { mark?: [number, number] }) {
  const nums = [2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <div className="mf-facts">
      <p className="small muted" style={{ margin: "0 0 6px" }}>
        Times facts. The orange ones are harder.
      </p>
      <table className="mf-facts-table">
        <thead>
          <tr>
            <th>×</th>
            {nums.map((n) => (
              <th key={n}>{n}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {nums.map((r) => (
            <tr key={r}>
              <th>{r}</th>
              {nums.map((c) => (
                <td key={c} className={[isHardFact(r, c) ? "hard" : "", mark && mark[0] === r && mark[1] === c ? "mark" : ""].join(" ").trim() || undefined}>
                  {r * c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
