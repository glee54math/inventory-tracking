import { useRef, type ReactNode } from "react";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, pictureChoice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import type { Pt } from "../../../shared/anim/GeoNodes";
import { DotGridDraw, dotsText } from "../../../shared/anim/DotGridDraw";
import { NAMES, PEOPLE, countTrue, kindOf, sameAsFirst, squareCorners } from "../diagrams/qp";
import { LOOKALIKE, NONE, NONE_ODD, NOT_QUAD, RHOMBI, TURNED, TURNED_LOOKALIKE, UPRIGHT, UPRIGHT_SQ, dots, idPts, latticePts, plainGridFrames } from "../diagrams/scenes2";
import { MiniShape } from "../diagrams/tools";
import { distinctTest, keyed, yesNoStep } from "./testKit";

// ---------- Unit 2 Test: Draw One That Is None of These (3.G.1) ----------
// Rebuilt 2026-12-06 (decisions 6, 7; "Other calls" in decisions-2026-12-06.md):
// shapes on the dot grid with no marks (the dots are the check); every Yes /
// No has a follow-up; Yes / No slots half and half each sitting; one drawing
// question graded on Done (a Test custom step with `grade`; the dot grid in
// its quiet mode: no red marks, no reasons). Never the word "parallel".
// Self-contained (never imports the unit file).

const gridPic = (pts: Pt[], label: string) => {
  const f = plainGridFrames(pts);
  return still(f.frames, f.at.ask, label);
};
/** "1 square corner." / "2 square corners." (round 2, E2-36). */
const sqText = (k: number) => `${k} square ${k === 1 ? "corner" : "corners"}.`;
const key = (pts: Pt[]) => pts.map((p) => p.join(",")).join(" ");
const idPtsCR = (cr: [number, number][]) => dots(cr);

/** Someone wants a quadrilateral that is none of the 3 kinds: is it a quadrilateral? (follow-up: how many sides). */
export const isQuadGridQuestion = (yes: boolean): TestQuestion[] => {
  const pts = latticePts(yes ? NONE : NOT_QUAD, pick);
  const who = pick(PEOPLE);
  return keyed(
    [
      {
        visual: gridPic(pts, `${who}'s shape on dots`),
        difficulty: "easy",
        step: yesNoStep(yes, `${who} wants a quadrilateral that is none of the 3 kinds. Is ${who}'s shape a quadrilateral?`, yes ? "Yes. It has 4 sides." : `No. It has ${pts.length} sides.`),
        followUp: { kind: "number", prompt: "How many sides does it have?", hint: "", explain: `${pts.length} sides.`, answer: pts.length },
      },
    ],
    `isQuadGrid:${key(pts)}`
  );
};

/**
 * Someone says a shape is none of the 3 kinds. Right? (follow-up: square
 * corners). Round 1 (C1-11b): two slots, two lists that never overlap. Slot
 * "turned": a turned rectangle or square (No) or a lopsided / pointing-in
 * one (Yes). Slot "rhombus": a rhombus (No) or one with 1 or 2 square
 * corners (Yes).
 */
export const leoQuestion = (yes: boolean, slot: "turned" | "rhombus" = "turned"): TestQuestion[] => {
  // Yes lists split by count too: 0 square corners in the "turned" slot, 1 or 2 in the "rhombus" slot.
  const zero = NONE_ODD.filter((cr) => countTrue(squareCorners(idPtsCR(cr))) === 0);
  // Round 3 (C3-04): a "rhombus" slot Yes draws its count first (1 or 2 square corners, half
  // each); the 2-corner choices include the gallery's 2-square-corner look-alikes.
  const withCount = (n: number) => [...NONE_ODD, LOOKALIKE[0], LOOKALIKE[4]].filter((cr) => countTrue(squareCorners(idPtsCR(cr))) === n);
  const some = withCount(pick([1, 2]));
  const pts = latticePts(slot === "turned" ? (yes ? zero : TURNED) : yes ? some : RHOMBI, pick);
  const k = countTrue(squareCorners(pts));
  const who = pick(PEOPLE);
  return keyed(
    [
      {
        visual: gridPic(pts, `${who}'s shape on dots`),
        difficulty: yes ? "medium" : "hard",
        step: yesNoStep(yes, `${who} says this shape is none of the 3 kinds. Is ${who} right?`, yes ? "Yes." : slot === "turned" ? "No. It is turned, but it is still one of the kinds." : "No. It is a rhombus."),
        followUp: { kind: "number", prompt: "How many square corners does the shape have?", hint: "", explain: sqText(k), answer: k },
      },
    ],
    `leo:${key(pts)}`
  );
};

/** It looks like a rectangle: is it one? (follow-up: square corners). */
export const lookAlikeQuestion = (yes: boolean): TestQuestion[] => {
  const pts = latticePts(yes ? UPRIGHT : LOOKALIKE, pick);
  const k = countTrue(squareCorners(pts));
  return keyed(
    [
      {
        visual: gridPic(pts, "A shape on dots"),
        difficulty: yes ? "easy" : "medium",
        step: yesNoStep(yes, "Is this shape a rectangle?", yes ? "Yes. 4 square corners." : "No. Not all its corners are square."),
        followUp: { kind: "number", prompt: "How many square corners does it have?", hint: "", explain: sqText(k), answer: k },
      },
    ],
    `look:${key(pts)}`
  );
};

/** Are all 4 sides the same length? (a rhombus, a turned square, or none) (follow-up: square corners). */
export const sameSidesQuestion = (yes: boolean): TestQuestion[] => {
  const pts = latticePts(yes ? [...RHOMBI, ...TURNED.slice(3)] : NONE_ODD, pick);
  const k = countTrue(squareCorners(pts));
  const same = sameAsFirst(pts).every(Boolean);
  return keyed(
    [
      {
        visual: gridPic(pts, "A slanted shape on dots"),
        difficulty: "medium",
        step: yesNoStep(same, "Are all 4 sides of this shape the same length?", same ? "Yes." : "No."),
        followUp: { kind: "number", prompt: "How many square corners does it have?", hint: "", explain: sqText(k), answer: k },
      },
    ],
    `same:${key(pts)}`
  );
};

/** Draw one that is none of the 3 kinds (graded on Done; the grid gives no feedback). */
export const drawQuestion = (): TestQuestion[] => [
  {
    visual: null,
    difficulty: "hard",
    step: {
      kind: "custom",
      prompt: "Draw a quadrilateral that is none of the 3 kinds. Tap 4 dots. Then tap Done.",
      hint: "",
      explain: "4 sides; not all corners square; not all sides the same length.",
      resultText: "a quadrilateral that is none of the 3 kinds",
      grade: (inputs) => {
        const ids = (inputs[0] ?? "").split(",").filter(Boolean).map(Number);
        return ids.length === 4 && inputs[1] === "ok" && kindOf(idPts(ids)) === "none";
      },
      inputText: (inputs) => (inputs[1] === "ok" ? `4 dots: ${kindOf(idPts((inputs[0] ?? "").split(",").filter(Boolean).map(Number))) === "none" ? "none of the 3 kinds" : "one of the 3 kinds"}` : "not a shape"),
      render: (onDone) => <DrawDone onDone={onDone} />,
    },
  },
];

/** The quiet dot grid with a Done button (hands in the dots and whether they made a shape). */
function DrawDone({ onDone }: { onDone: (inputs?: string[]) => void }) {
  // What the grid holds now (kept across renders).
  const r = useRef<{ ids: number[]; ok: boolean }>({ ids: [], ok: false });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <DotGridDraw
        target={4}
        quiet
        className="qp-dotgrid"
        shapeFill="#eef2f7"
        onIds={(i) => {
          r.current = { ids: i, ok: false };
        }}
        onBuilt={(i) => {
          r.current = { ids: i, ok: true };
        }}
        onBad={() => {
          r.current.ok = false;
        }}
      />
      <div className="control-row">
        <button type="button" className="btn primary" onClick={() => onDone([dotsText(r.current.ids), r.current.ok ? "ok" : "bad"])}>
          Done
        </button>
      </div>
    </div>
  );
}

/** Which shape is none of the 3 kinds? (marks on the small pictures). */
export const galleryQuestion = (): TestQuestion[] => {
  const none = latticePts(NONE, pick);
  const others = shuffle([latticePts(TURNED, pick), latticePts(RHOMBI, pick), latticePts(UPRIGHT, pick)]).slice(0, 2);
  const shapes = shuffle([{ pts: none, right: true }, ...others.map((p) => ({ pts: p, right: false }))]);
  const L = ["A", "B", "C"];
  const t = shapes.findIndex((s) => s.right);
  return keyed(
    [
      {
        visual: null,
        difficulty: "medium",
        step: pictureChoice(
          { prompt: "The marks show square corners and same-length sides. Which shape is none of the 3 kinds?", hint: "", explain: `Shape ${L[t]}.` },
          shapes.map((s, i) => [`Shape ${L[i]}`, <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><b>{L[i]}</b><MiniShape pts={s.pts} kind={kindOf(s.pts)} size={80} /></span>] as [string, ReactNode]),
          t
        ),
      },
    ],
    `gallery:${key(none)}`
  );
};

/** How many sides (a shape on dots, 3 to 5 sides). */
export const sidesGridQuestion = (): TestQuestion[] => {
  const pts = latticePts(pick([NOT_QUAD, NONE]), pick);
  return keyed([{ visual: gridPic(pts, "A shape on dots"), difficulty: "easy", step: { kind: "number", prompt: "How many sides does this shape have?", hint: "", explain: `${pts.length} sides.`, answer: pts.length } }], `sidesGrid:${key(pts)}`);
};

/**
 * What is it? (a shape on dots, no marks). Round 1: Practice's "only" choices
 * (C1-08 + E1-06, lead's call), and two slots whose lists and answers never
 * overlap (C1-11b): upright shapes (a rectangle only, or a look-alike: none of
 * the 3 kinds) or slanted ones (a turned square, or a rhombus only).
 * Round 2 (C2-08): each slot has 3 possible answers: the upright slot can be
 * an upright square, the slanted slot a turned look-alike (none of the 3 kinds).
 * `taken`: answers the other naming slot already used this sitting, so the two
 * slots never ask "What is it?" with the same answer.
 */
export const nameGridQuestion = (turned = false, taken?: Set<string>): TestQuestion[] => {
  // Round 3 (C3-04): the answer is picked first (evenly), then a shape with that answer. When
  // the other naming slot already used it, the pick moves to a free answer both slots can
  // have, so the answer only this slot has ("a rhombus only") is not favored (each about 1/3).
  const named = (list: [number, number][][]) =>
    list.map((cr) => {
      const k = kindOf(idPtsCR(cr));
      return { cr, right: k === "notQuad" ? NAMES.none : NAMES[k] };
    });
  const mine = named(turned ? [...TURNED.slice(3), ...RHOMBI, ...TURNED_LOOKALIKE] : [...UPRIGHT, ...LOOKALIKE, ...UPRIGHT_SQ]);
  const theirs = new Set(named(turned ? [...UPRIGHT, ...LOOKALIKE, ...UPRIGHT_SQ] : [...TURNED.slice(3), ...RHOMBI, ...TURNED_LOOKALIKE]).map((x) => x.right));
  const answers = [...new Set(mine.map((x) => x.right))];
  let right = pick(answers);
  if (taken?.has(`name:${right}`)) {
    const free = answers.filter((a) => !taken.has(`name:${a}`));
    const shared = free.filter((a) => theirs.has(a));
    right = pick(shared.length > 0 ? shared : free.length > 0 ? free : answers);
  }
  const shapes = mine;
  const pts = latticePts(shapes.filter((x) => x.right === right).map((x) => x.cr), pick);
  taken?.add(`name:${right}`);
  return keyed(
    [{ visual: gridPic(pts, "A shape on dots"), difficulty: "hard", step: choice({ prompt: "What is it?", hint: "", explain: right }, right, Object.values(NAMES).filter((x) => x !== right)) }],
    `nameGrid:${key(pts)}`
  );
};

export const drawingTest: Unit["test"] = {
  questions: distinctTest(
    [
      (s) => isQuadGridQuestion(s.yes(0)),
      (s) => leoQuestion(s.yes(1)),
      (s) => lookAlikeQuestion(s.yes(2)),
      () => drawQuestion(),
      (s) => sameSidesQuestion(s.yes(3)),
      () => galleryQuestion(),
      () => sidesGridQuestion(),
      (s) => nameGridQuestion(false, s.taken),
      (s) => leoQuestion(s.yes(4), "rhombus"),
      (s) => nameGridQuestion(true, s.taken),
    ],
    5
  ),
  passScore: 9,
};
