import type { ReactNode } from "react";
import { idStarts, type PicPlan } from "../../shared/anim/StepCheck";
import { BoardCheck, LinesBoard, type BoardCheckStep } from "../../shared/components/StepLines";
import { BoardSlot } from "../../shared/components/boardSlot";
import type { ExploreTarget } from "../../shared/components/CfuPointers";
import { customStep, type BoardCell, type BoardCellFn, type BoardView, type Problem, type Step } from "../../shared/engine/types";
import { boxFrames, matFrames, matPlans, type MatAt } from "./diagrams/mbScenes";
import { BoxBoard, ComparePick, HeadBoard, StackBoard, answerCells, boxCells, checkPic, hold, lineShow, lineSteps, linesBoard, planVisual, writtenLines, type LineMeta, type Way } from "./mbKit";
import { carryCount, placeW, work } from "./mbLogic";

/*
 * MG7 Multiplying Bigger Numbers: Check questions and Practice problems built
 * on a board, shared by the units (2026-12-11).
 */

const PL = ["ones", "tens", "hundreds", "thousands"];

type Part = { d: number; k: number; v: number };
/** Round 1, E1-03: "100 is 1 hundred. Find 1 × 4. The answer is that many hundreds." */
const boxHint = (p: Part, m: number) => (p.k ? `${p.v} is ${placeW(p.k, p.d)}. Find ${p.d} × ${m}. The answer is that many ${PL[p.k]}.` : `Use the times fact ${p.d} × ${m}.`);
const boxDiagnose = (p: Part, m: number, v: (number | null)[]) =>
  v[0] === p.d * m && p.k ? `${p.d} × ${m} = ${p.d * m}. So ${p.v} × ${m} is ${placeW(p.k, p.d * m)}.` : v[0] === p.v + m ? "Multiply. Do not add." : null;

/** Written steps of n × m with the place mat above (Unit 2; Compare ways). */
export function LinesMatCheck({ n, m, q, prompt, lookOf, onComplete }: { n: number; m: number; q: number; prompt?: string; lookOf?: (x: LineMeta) => ExploreTarget | undefined; onComplete?: () => void }) {
  const { lines, meta } = writtenLines(n, m);
  const { frames, at } = matFrames(n, m);
  const plans = matPlans(at, meta);
  const steps = lineSteps(n, m, lines, meta);
  return (
    <BoardCheck
      n={q}
      prompt={prompt ?? `${n} × ${m}. Fill in the written steps, one line at a time.`}
      board={linesBoard(lines)}
      // Round 3, E3-40: no step name in the tools (the line's row shows it, and the voice reads it there once).
      steps={steps.map((s, i) => ({ cells: s.cells, hint: meta[i].hint, show: lineShow(lines[i]), look: lookOf?.(meta[i]), diagnose: meta[i].diagnose }))}
      picture={(i, mode) => checkPic(frames, plans[i], { label: `${n} × ${m} on a place mat` })(mode)}
      onComplete={onComplete}
    />
  );
}

/** The box of n × m as a Check: each part, then "☐ + ☐ + ☐ = ☐". */
export function BoxCheck({ n, m, q, prompt, look, onComplete }: { n: number; m: number; q: number; prompt?: string; look?: ExploreTarget; onComplete?: () => void }) {
  const { frames, at } = boxFrames(n, m);
  const { parts, partCells, sumCells } = boxCells(n, m);
  const steps: BoardCheckStep[] = [];
  const plans: PicPlan[] = [];
  let prev = at.start;
  parts.forEach((p, i) => {
    const c = partCells[i];
    if (!c) return;
    steps.push({
      cells: [c],
      name: `Multiply the ${PL[p.k]} part: ${p.v} × ${m}.`,
      hint: boxHint(p, m),
      show: `Watch: ${p.v} × ${m} = ${p.v * m}.`,
      look,
      diagnose: (v) => boxDiagnose(p, m, v),
    });
    plans.push({ ask: prev, from: at.parts[i], to: at.parts[i], ring: idStarts(`bp${i}`) });
    prev = at.parts[i];
  });
  const vals = sumCells.slice(0, -1).map((c) => c.answer);
  steps.push({
    cells: sumCells,
    name: "Add the parts.",
    hint: "Copy each part's number. Then add them.",
    show: `Watch: ${vals.join(" + ")} = ${n * m}.`,
    look,
    diagnose: (v) => (v[v.length - 1] === Number(vals.join("")) ? "Add the parts. Do not write them side by side." : null),
  });
  plans.push({ ask: prev, from: at.sum, to: at.sum, ring: idStarts("bv") });
  return (
    <BoardCheck
      n={q}
      prompt={prompt ?? `${n} × ${m} with the box.`}
      board={(cell) => <BoxBoard n={n} m={m} cell={cell} />}
      steps={steps}
      picture={(i, mode) => checkPic(frames, plans[i], { label: `A box for ${n} × ${m}` })(mode)}
      onComplete={onComplete}
    />
  );
}

/** Practice: the written steps with the place mat (Unit 2). `joined`: fading (11A). */
export function linesMatProblem(n: number, m: number, bucket: string, joined: boolean): Problem {
  const { lines, meta } = writtenLines(n, m, { joined });
  const { frames, at } = matFrames(n, m);
  const steps: Step[] = lineSteps(n, m, lines, meta);
  const plan = matPlans(at, meta);
  hold(steps, frames, plan);
  return {
    title: "Written steps",
    bucket,
    story: `${n} × ${m}. Fill in the written steps, one line at a time.`,
    steps,
    board: linesBoard(lines),
    visual: planVisual(frames, plan, { label: `${n} × ${m} on a place mat` }),
    wrapUp: `${n} × ${m} = ${n * m}.`,
  };
}

/** The box way's steps (Practice): each part, then "Add the parts". `pre`: an id prefix (Compare ways holds two boards). */
function boxSteps(n: number, m: number, pre = ""): { steps: Step[]; plan: PicPlan[]; frames: ReturnType<typeof boxFrames>["frames"]; vals: number[] } {
  const { frames, at } = boxFrames(n, m);
  const { parts, partCells, sumCells } = boxCells(n, m);
  const ids = (cs: BoardCell[]) => cs.map((c) => ({ ...c, id: pre + c.id }));
  const steps: Step[] = [];
  const plan: PicPlan[] = [];
  let prev = at.start;
  parts.forEach((p, i) => {
    const c = partCells[i];
    if (!c) return;
    steps.push({
      kind: "cells",
      prompt: `Multiply the ${PL[p.k]} part: ${p.v} × ${m}.`,
      hint: boxHint(p, m),
      // Round 2, E2-28: the Show me card says the fact once, then "The answer is …".
      explain: `${p.v} × ${m} = ${p.v * m}.`,
      cells: ids([c]),
      diagnose: (v) => boxDiagnose(p, m, v),
    });
    plan.push({ ask: prev, from: at.parts[i], to: at.parts[i], ring: idStarts(`bp${i}`), frames });
    prev = at.parts[i];
  });
  const vals = sumCells.slice(0, -1).map((c) => c.answer);
  steps.push({
    kind: "cells",
    prompt: "Add the parts.",
    hint: "Copy each part's number. Then add them.",
    explain: `${vals.join(" + ")} = ${n * m}.`,
    cells: ids(sumCells),
    answerLabel: String(n * m),
    diagnose: (v) => (v[v.length - 1] === Number(vals.join("")) ? "Add the parts. Do not write them side by side." : null),
  });
  plan.push({ ask: prev, from: at.sum, to: at.sum, ring: idStarts("bv"), frames });
  return { steps, plan, frames, vals };
}

/** Practice: the box way. */
export function boxProblem(n: number, m: number, bucket: string): Problem {
  const { steps, plan, frames, vals } = boxSteps(n, m);
  hold(steps, frames, plan);
  return {
    title: "The box",
    bucket,
    story: `${n} × ${m} with the box.`,
    steps,
    board: (cell) => <BoxBoard n={n} m={m} cell={cell} />,
    // A no-picture draw until help is needed (the board is the box).
    visual: planVisual(frames, plan, { words: true, label: `A box for ${n} × ${m}` }),
    wrapUp: `${n} × ${m} = ${vals.join(" + ")} = ${n * m}.`,
  };
}

/**
 * Compare ways as a Practice type (round 1, A1; Mr. Lee 2026-12-11): the same
 * problem with the box, then the other way, both graded as normal work; then
 * the pick and a true reason (a custom step, never graded: no hint, no wrong
 * tries). Round 2, M4 (C2-03 / C2-06): every number way 1 made (each part,
 * the sum line, the total) shows "✓" while way 2 is worked, so way 2 can't be
 * copied or added from the screen; both ways show again for the pick.
 */
function compareProblem(o: {
  n: number;
  m: number;
  bucket: string;
  ways: [Way, Way];
  second: { steps: Step[]; plan: PicPlan[]; board: (cell: BoardCellFn, view: BoardView, first: number) => ReactNode };
}): Problem {
  const { n, m, ways } = o;
  const box = boxSteps(n, m, "x");
  const B = box.steps.length;
  const S = o.second.steps.length;
  const pickStep = customStep(
    { prompt: "Compare the two ways.", hint: "", explain: "Both ways give the same answer." },
    (onDone) => <ComparePick ways={ways} onDone={() => onDone()} />,
    "You picked a way."
  );
  pickStep.noHint = true;
  const steps: Step[] = [...box.steps, ...o.second.steps, pickStep];
  const plan: PicPlan[] = [...box.plan, ...o.second.plan];
  plan.push({ ...plan[plan.length - 1] });
  hold(steps, box.frames, plan);
  return {
    title: "Compare ways",
    bucket: o.bucket,
    story: `${n} × ${m}. Do it both ways. Way 1: ${ways[0].phrase}. Way 2: ${ways[1].phrase}.`,
    steps,
    board: (cell, view) => {
      const inSecond = !view.finished && view.step >= B && view.step < B + S;
      const boxCell = (id: string) => (inSecond ? <span className="board-cell filled" style={{ width: "4em" }} aria-label="done">✓</span> : cell(`x${id}`));
      return (
        <div className="mb-compare-board">
          <p className="mb-compare-name">{`Way 1: ${ways[0].name}`}</p>
          <BoxBoard n={n} m={m} cell={boxCell} />
          {!view.finished && view.step < B && <BoardSlot />}
          <p className="mb-compare-name">{`Way 2: ${ways[1].name}`}</p>
          {o.second.board(cell, view, B)}
        </div>
      );
    },
    visual: planVisual(box.frames, plan, { words: true, label: `${n} × ${m}` }),
    wrapUp: `${n} × ${m} = ${n * m}. Both ways give ${n * m}.`,
  };
}

/** Unit 2 Compare ways: the box, then the written steps (126 × 4 in Explore; new numbers in Practice). */
export function compareLinesProblem(n: number, m: number, ways: [Way, Way]): Problem {
  const { lines, meta } = writtenLines(n, m);
  const { frames, at } = matFrames(n, m);
  const w = (id: string) => `w${id}`;
  const steps: Step[] = lineSteps(n, m, lines, meta).map((st) => ({ ...st, cells: st.cells.map((c) => ({ ...c, id: w(c.id) })) }));
  const plan = matPlans(at, meta).map((p) => ({ ...p, frames }));
  return compareProblem({
    n,
    m,
    bucket: "compare",
    ways,
    second: {
      steps,
      plan,
      board: (cell, view, first) => <LinesBoard lines={lines} cell={(id) => cell(w(id))} now={view.finished ? lines.length : view.step - first} />,
    },
  });
}

/** Unit 3 Compare ways: the box, then stacked with the carries kept in your head (it opens with Stage B). */
export function compareStackProblem(n: number, m: number, ways: [Way, Way]): Problem {
  const { frames, at } = matFrames(n, m);
  const places = stackPlaceCells(n, m);
  const step: Step = {
    kind: "cells",
    prompt: `Stack it. Write the answer. ${keepCarries(n, m)}`,
    hint: stageBHint(n, m),
    showMe: places.map(({ w, last }) => writeShow(w, m, last)).join(" "),
    explain: "",
    cells: answerCells(n, m)
      .reverse()
      .map((c) => ({ ...c, id: `k${c.id}` })),
    answerLabel: String(n * m),
  };
  return compareProblem({
    n,
    m,
    bucket: "compare",
    ways,
    second: {
      steps: [step],
      plan: [{ ask: at.ba, from: at.mult[0], to: at.combine, frames }],
      board: (cell, view, first) => (
        <StackBoard n={n} m={m} cell={(id) => cell(`k${id}`)} carry={view.step === first && (view.wrong > 0 || view.showMe) ? "show" : "none"} />
      ),
    },
  });
}

// ============================================================================
// The stack (Unit 3)
// ============================================================================

const PLACE_CAP = ["Ones", "Tens", "Hundreds", "Thousands"];

/** The cells each place writes on a stack: its answer digit and the carry over the next place (the last place writes its whole total). */
function stackPlaceCells(n: number, m: number) {
  const ws = work(n, m);
  const ans = answerCells(n, m);
  return ws.map((w) => {
    const last = w.k === ws.length - 1;
    const cells: BoardCell[] = last ? ans.slice(w.k).reverse() : [ans[w.k], { id: `c${w.k + 1}`, answer: w.carryOut, tone: "c", digits: 1 }];
    return { w, last, cells };
  });
}

/** Mat frames for each place of a stack or a head problem (multiply, add the carry, rewrite). */
function placePlans(at: MatAt, L: number): PicPlan[] {
  const out: PicPlan[] = [];
  let prev = at.ba;
  for (let k = 0; k < L; k++) {
    const to = k < L - 1 ? at.rewrite[k] : (at.add[k] ?? at.mult[k]);
    out.push({ ask: prev, from: at.mult[k], to, ring: idStarts(`md${k}`, `ch${k}`) });
    prev = to;
  }
  return out;
}

// Round 1, E1-04 / C1-20: the step name and the hint use the same words ("one digit", "the last digit", "the rest").
const writeName = (w: { k: number; carryOut: number }, last: boolean) => (last ? `${PLACE_CAP[w.k]}: write all of it.` : `${PLACE_CAP[w.k]}: write one digit. Carry the rest to the ${PL[w.k + 1]}.`);
const writeHint = (w: { k: number; d: number; carryIn: number }, m: number, last: boolean) =>
  `${w.d} × ${m}${w.carryIn ? " + the carry" : ""}. ${last ? "Write all of it." : "Write the last digit of that number here. Carry the rest. Nothing to carry? Carry 0."}`;
// Round 2, E2-32: "Carry 0." when nothing carries (as the hint says).
const writeShow = (w: { d: number; prod: number; carryIn: number; total: number; write: number; carryOut: number }, m: number, last: boolean) =>
  `${w.d} × ${m} = ${w.prod}.${w.carryIn ? ` ${w.prod} + ${w.carryIn} = ${w.total}.` : ""} ${last ? `Write ${w.total}.` : w.carryOut ? `Write the ${w.write}. Carry the ${w.carryOut}.` : `Write the ${w.write}. Carry 0.`}`;
/**
 * Round 2, E2-28 / round 3, E3-42: a place's answer for "The answer is …": "2. Carry the 4" ("2. Keep 4"), so
 * the Show me card says the fact (`placeFact`), then the move once, answer last ("The answer is 2. Carry the 4.").
 */
const placeAnswer = (w: { total: number; write: number; carryOut: number }, last: boolean, keep = false) =>
  last ? String(w.total) : keep ? `${w.write}. Keep ${w.carryOut}` : w.carryOut ? `${w.write}. Carry the ${w.carryOut}` : `${w.write}. Carry 0`;
/** Round 3, E3-42: the fact only ("7 × 6 = 42." / "3 × 6 = 18. 18 + 4 = 22."), for a place step's Show me card. */
const placeFact = (w: { d: number; prod: number; carryIn: number; total: number }, m: number) => `${w.d} × ${m} = ${w.prod}.${w.carryIn ? ` ${w.prod} + ${w.carryIn} = ${w.total}.` : ""}`;
/** Round 2, E2-33: "carry" when there is one carry, "carries" when there are more. */
const keepCarries = (n: number, m: number) => (carryCount(n, m) === 1 ? "Keep the carry in your head." : "Keep the carries in your head.");
const stageBHint = (n: number, m: number) =>
  `Start at the ones. Multiply each digit. Add the carry from the place on its right. ${carryCount(n, m) === 1 ? "The carry is on top now." : "The carries are on top now."}`;

/** A Check on a stack. `carry`: "cells" (carry written, one place at a time) or "none" (the answer row at once; a miss shows the carries). */
export function StackCheck({ n, m, q, carry, prompt, look, onComplete }: { n: number; m: number; q: number; carry: "cells" | "none"; prompt?: string; look?: ExploreTarget; onComplete?: () => void }) {
  const { frames, at } = matFrames(n, m);
  const places = stackPlaceCells(n, m);
  const plans = placePlans(at, places.length);
  const steps: BoardCheckStep[] =
    carry === "cells"
      ? places.map(({ w, last, cells }) => ({
          cells,
          name: writeName(w, last),
          hint: writeHint(w, m, last),
          show: `Watch: ${writeShow(w, m, last)}`,
          look,
          diagnose: (v) => (!last && v[0] === w.total ? "Write only the last digit here. Carry the rest." : !last && v[0] === w.carryOut && v[1] === w.write && w.write !== w.carryOut ? "The last digit goes below. The carry goes on top." : null),
        }))
      : [
          {
            cells: answerCells(n, m).reverse(),
            name: `Write the answer. ${keepCarries(n, m)}`,
            hint: stageBHint(n, m),
            show: `Watch: ${places.map(({ w, last }) => writeShow(w, m, last)).join(" ")}`,
            look,
          },
        ];
  return (
    <BoardCheck
      n={q}
      prompt={prompt ?? `Stack it. ${n} × ${m}.`}
      board={(cell, view) => <StackBoard n={n} m={m} cell={cell} carry={carry === "cells" ? "cells" : view.wrong > 0 ? "show" : "none"} nowPlace={carry === "cells" && !view.finished ? view.step : undefined} />}
      steps={steps}
      picture={(i, mode) =>
        carry === "cells" ? checkPic(frames, plans[i], { words: true, label: `${n} × ${m} on a place mat` })(mode) : checkPic(frames, { ask: at.ba, from: at.mult[0], to: at.combine }, { words: true, label: `${n} × ${m} on a place mat` })(mode)
      }
      onComplete={onComplete}
    />
  );
}

/**
 * Practice on a stack. Stage A (carry written): `side` (early Practice, 5A):
 * each fact on the side first ("8 × 4 + the carry = ☐"), then where to write
 * it. Stage B (no carry written): the answer row only; a miss brings the
 * carries back as help (that problem is not clean).
 */
export function stackProblem(n: number, m: number, bucket: string, o: { stage: "A" | "B"; side: boolean }): Problem {
  const { frames, at } = matFrames(n, m);
  const places = stackPlaceCells(n, m);
  const pp = placePlans(at, places.length);
  const steps: Step[] = [];
  const plan: PicPlan[] = [];
  const sideIds: string[] = [];
  // Which place each step is on (to outline it on the stack).
  const stepPlace: number[] = [];
  if (o.stage === "A") {
    places.forEach(({ w, last, cells }) => {
      if (o.side) {
        const id = `s${w.k}`;
        sideIds.push(id);
        steps.push({
          kind: "cells",
          prompt: `${PLACE_CAP[w.k]}: ${w.d} × ${m}${w.carryIn ? " + the carry" : ""} = ☐`,
          hint: w.carryIn ? `Find ${w.d} × ${m}. Then add the small carry on top.` : `Use the times fact ${w.d} × ${m}.`,
          explain: `${w.d} × ${m}${w.carryIn ? ` + ${w.carryIn}` : ""} = ${w.total}.`,
          cells: [{ id, answer: w.total, digits: 2 }],
          diagnose: (v) => (w.carryIn && v[0] === w.prod ? "Add the carry too." : v[0] === w.d + m ? "Multiply. Do not add." : null),
        });
        plan.push({ ...pp[w.k], to: w.k ? (at.add[w.k] ?? at.mult[w.k]) : at.mult[0] });
        stepPlace.push(w.k);
      }
      steps.push({
        kind: "cells",
        prompt: writeName(w, last),
        hint: writeHint(w, m, last),
        explain: placeFact(w, m),
        answerLabel: placeAnswer(w, last),
        cells,
        diagnose: (v) => (!last && v[0] === w.total ? "Write only the last digit here. Carry the rest." : !last && v[0] === w.carryOut && v[1] === w.write && w.write !== w.carryOut ? "The last digit goes below. The carry goes on top." : null),
      });
      plan.push(pp[w.k]);
      stepPlace.push(w.k);
    });
  } else {
    steps.push({
      kind: "cells",
      prompt: `Write the answer. ${keepCarries(n, m)}`,
      hint: stageBHint(n, m),
      showMe: places.map(({ w, last }) => writeShow(w, m, last)).join(" "),
      explain: "",
      cells: answerCells(n, m).reverse(),
      answerLabel: String(n * m),
    });
    plan.push({ ask: at.ba, from: at.mult[0], to: at.combine });
  }
  hold(steps, frames, plan);
  const side = (cell: BoardCellFn) =>
    sideIds.length ? (
      <div className="mb-side-facts">
        {places.map(({ w }) => (
          <p key={w.k} className="wl-line">
            {PLACE_CAP[w.k]}: {w.d} × {m}
            {w.carryIn ? " + the carry" : ""} = {cell(`s${w.k}`)}
          </p>
        ))}
      </div>
    ) : null;
  return {
    title: o.stage === "A" ? "Carry written" : "Carry in your head",
    bucket,
    story: o.stage === "A" ? `Stack it. ${n} × ${m}. Write each carry on top.` : `Stack it. ${n} × ${m}. ${keepCarries(n, m)}`,
    steps,
    board: (cell, view) => (
      <StackBoard
        n={n}
        m={m}
        cell={cell}
        carry={o.stage === "A" ? "cells" : view.wrong > 0 || view.showMe ? "show" : "none"}
        nowPlace={o.stage === "A" && !view.finished ? stepPlace[view.step] : undefined}
        side={side(cell)}
      />
    ),
    visual: planVisual(frames, plan, { words: true, label: `${n} × ${m} on a place mat` }),
    wrapUp: `${n} × ${m} = ${n * m}.`,
  };
}

// ============================================================================
// In your head (Unit 4)
// ============================================================================

/** The cells each place writes in your head: its answer digit and what you keep (the last place writes all of it). */
function headPlaceCells(n: number, m: number) {
  const ws = work(n, m);
  const ans = answerCells(n, m);
  return ws.map((w) => {
    const last = w.k === ws.length - 1;
    const cells: BoardCell[] = last ? ans.slice(w.k).reverse() : [ans[w.k], { id: `h${w.k + 1}`, answer: w.carryOut, tone: "c", digits: 1 }];
    return { w, last, cells };
  });
}
const headName = (w: { k: number }, last: boolean) => (last ? `${PLACE_CAP[w.k]}: write all of it.` : `${PLACE_CAP[w.k]}: write one digit. Keep the rest in your head.`);
// Round 1: facts are written digit × multiplier, as in Units 1–3 ("8 × 6"); "the last digit" and "the rest" (E1-04).
const headHint = (w: { k: number; d: number; carryIn: number }, m: number, last: boolean) =>
  `${w.d} × ${m}${w.carryIn ? " + what you kept" : ""}. ${last ? "Write all of it." : "Write the last digit. Keep the rest in your head. Nothing to keep? Keep 0."}`;
const headShow = (w: { d: number; prod: number; carryIn: number; total: number; write: number; carryOut: number }, m: number, last: boolean) =>
  `${w.d} × ${m} = ${w.prod}.${w.carryIn ? ` ${w.prod} + ${w.carryIn} = ${w.total}.` : ""} ${last ? `Write ${w.total}.` : `Write ${w.write}. Keep ${w.carryOut}.`}`;

/** The head cloud shows the box of the step being worked on (or the last one kept). */
const cloudId = (places: { w: { k: number }; last: boolean }[], stepPlace: number[], step: number) => {
  const k = stepPlace[Math.min(step, stepPlace.length - 1)];
  const p = places[k];
  if (p && !p.last) return `h${k + 1}`;
  return places.length > 1 ? `h${places.length - 1}` : null;
};

/** A Check in your head (cloud): one place at a time. */
export function HeadCheck({ n, m, q, prompt, look, onComplete }: { n: number; m: number; q: number; prompt?: string; look?: ExploreTarget; onComplete?: () => void }) {
  const { frames, at } = matFrames(n, m);
  const places = headPlaceCells(n, m);
  const plans = placePlans(at, places.length);
  const stepPlace = places.map((p) => p.w.k);
  return (
    <BoardCheck
      n={q}
      prompt={prompt ?? `In your head: ${n} × ${m}.`}
      board={(cell, view) => <HeadBoard n={n} m={m} cell={cell} cloud={cloudId(places, stepPlace, view.step)} />}
      steps={places.map(({ w, last, cells }) => ({ cells, name: headName(w, last), hint: headHint(w, m, last), show: `Watch: ${headShow(w, m, last)}`, look }))}
      picture={(i, mode) => checkPic(frames, plans[i], { words: true, label: `${n} × ${m} on a place mat` })(mode)}
      onComplete={onComplete}
    />
  );
}

/** Practice in your head (6A): early, each fact on the side first; later, the head cloud only. Answer boxes fill right to left. */
export function headProblem(n: number, m: number, bucket: string, o: { side: boolean }): Problem {
  const { frames, at } = matFrames(n, m);
  const places = headPlaceCells(n, m);
  const pp = placePlans(at, places.length);
  const steps: Step[] = [];
  const plan: PicPlan[] = [];
  const stepPlace: number[] = [];
  places.forEach(({ w, last, cells }) => {
    if (o.side) {
      steps.push({
        kind: "cells",
        prompt: `${PLACE_CAP[w.k]}: ${w.d} × ${m}${w.carryIn ? " + what you kept" : ""} = ☐`,
        hint: w.carryIn ? `Find ${w.d} × ${m}. Then add what you kept in your head.` : `Use the times fact ${w.d} × ${m}.`,
        explain: `${w.d} × ${m}${w.carryIn ? ` + ${w.carryIn}` : ""} = ${w.total}.`,
        cells: [{ id: `s${w.k}`, answer: w.total, digits: 2 }],
        diagnose: (v) => (w.carryIn && v[0] === w.prod ? "Add what you kept too." : v[0] === w.d + m ? "Multiply. Do not add." : null),
      });
      plan.push({ ...pp[w.k], to: w.k ? (at.add[w.k] ?? at.mult[w.k]) : at.mult[0] });
      stepPlace.push(w.k);
    }
    steps.push({
      kind: "cells",
      prompt: headName(w, last),
      hint: headHint(w, m, last),
      explain: placeFact(w, m),
      answerLabel: placeAnswer(w, last, true),
      cells,
      diagnose: (v) => (!last && v[0] === w.total ? "Write one digit. Keep the rest in your head." : null),
    });
    plan.push(pp[w.k]);
    stepPlace.push(w.k);
  });
  hold(steps, frames, plan);
  return {
    title: "In your head",
    bucket,
    story: `In your head: ${n} × ${m}. Start at the ones.`,
    steps,
    board: (cell, view) => (
      <HeadBoard
        n={n}
        m={m}
        cell={cell}
        cloud={cloudId(places, stepPlace, view.step)}
        side={
          o.side ? (
            <div className="mb-side-facts">
              {places.map(({ w }) => (
                <p key={w.k} className="wl-line">
                  {PLACE_CAP[w.k]}: {w.d} × {m}
                  {w.carryIn ? " + what you kept" : ""} = {cell(`s${w.k}`)}
                </p>
              ))}
            </div>
          ) : undefined
        }
      />
    ),
    visual: planVisual(frames, plan, { words: true, label: `${n} × ${m} on a place mat` }),
    wrapUp: `${n} × ${m} = ${n * m}.`,
  };
}
