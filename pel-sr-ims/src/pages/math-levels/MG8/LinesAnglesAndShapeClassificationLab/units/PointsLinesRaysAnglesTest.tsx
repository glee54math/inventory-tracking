import { pick, shuffle } from "../../../shared/lib/math";
import { choice, type TestQuestion } from "../../../shared/engine/types";
import type { Unit } from "../../../shared/units/types";
import { still } from "../../../shared/anim/GeoCheck";
import { fitTaps, toolPic } from "../diagrams/tool";
import type { Pt } from "../../../shared/anim/GeoNodes";
import type { AngleType } from "../lib/geometry";
import { makeQuadWithRights, makeShapeWithOne } from "../lib/unit1Gen";
import {
  FIG_ENDS,
  FIG_NAME,
  LETTERS_FOR,
  NAME_PAIRS,
  angleDegFor,
  figureFrames,
  kindOfDeg,
  makeAngleSpec,
  makeFigSpec,
  namedAngleFrames,
  oneAngleFrames,
  shapeFrames,
  threeAnglesFrames,
  type FigKind,
} from "../diagrams/scenes1";
import { drawTest } from "../diagrams/drawSteps";
import { hairName } from "../diagrams/kit";
import { drawPoints, drawPrompt, figureDrawSpec } from "../diagrams/figDraw";
import { distinctTest, keyed, yesNoStep, type Sitting } from "./testKit";

// ---------- Unit 1 Test: Points, Lines, Rays & Angles (4.G.1) ----------
// Rebuilt 2026-12-17. 10 questions. The corner checker is a TOOL on every
// angle picture (round 1, C1-01, lead call): the student taps a corner to lay
// the card; it never shows ✓ / ✗ and never answers. Every Yes / No has a
// follow-up the Yes / No does not settle, Yes / No slots drawn half and
// half, no repeats in a sitting. Self-contained: it never imports the unit file.

type Diff = TestQuestion["difficulty"];
const FIG_CHOICE: Record<FigKind | "angle", string> = { segment: "a line segment", ray: "a ray", line: "a line", angle: "an angle" };
const KINDS: AngleType[] = ["acute", "right", "obtuse"];
export const kindPick = (prompt: string, kind: AngleType) =>
  choice(
    { prompt, hint: "", explain: `It is ${kind}.` },
    kind,
    KINDS.filter((k) => k !== kind)
  );

/** A figure: what is it? Kinds differ between slots in one sitting. */
export const figureName = (s: Sitting, difficulty: Diff): TestQuestion[] => {
  const left = (["segment", "ray", "line"] as FigKind[]).filter((k) => !s.taken.has(`fig:${k}`));
  const kind = pick(left.length ? left : (["segment", "ray", "line"] as FigKind[]));
  s.taken.add(`fig:${kind}`);
  const f = makeFigSpec(kind);
  const fr = figureFrames(f);
  return keyed(
    [
      {
        visual: still(fr.frames, fr.at.ask, "A figure"),
        difficulty,
        step: choice({ prompt: "What is this figure?", hint: "", explain: `It is ${FIG_CHOICE[kind]}.` }, FIG_CHOICE[kind], (["segment", "ray", "line", "angle"] as const).filter((k) => k !== kind).map((k) => FIG_CHOICE[k])),
      },
    ],
    `figName:${kind}:${f.names.join("")}:${f.deg}`
  );
};

export const endpoints = (s: Sitting): TestQuestion[] => {
  const left = (["segment", "ray", "line"] as FigKind[]).filter((k) => !s.taken.has(`fig:${k}`));
  const kind = pick(left.length ? left : (["segment", "ray", "line"] as FigKind[]));
  s.taken.add(`fig:${kind}`);
  const f = makeFigSpec(kind);
  const fr = figureFrames(f);
  const k = FIG_ENDS[kind];
  return keyed(
    [{ visual: still(fr.frames, fr.at.ask, "A figure"), difficulty: "easy", step: { kind: "number", prompt: "How many endpoints does this figure have?", hint: "", explain: `${k} ${k === 1 ? "endpoint" : "endpoints"}.`, answer: k } }],
    `figEnds:${kind}:${f.names.join("")}:${f.deg}`
  );
};

/** One angle: what kind? (acute or obtuse, far from right). */
export const oneKind = (s: Sitting, difficulty: Diff): TestQuestion[] => {
  const left = KINDS.filter((k) => !s.taken.has(`kind:${k}`));
  const kind = pick(left.length ? left : KINDS);
  s.taken.add(`kind:${kind}`);
  const sp = makeAngleSpec(angleDegFor(kind));
  const fr = oneAngleFrames(sp);
  return keyed([{ visual: toolPic(fr.frames, fr.at.ask, fr.spots, "An angle"), difficulty, step: kindPick("What kind of angle is this?", kind) }], `oneKind:${sp.deg}:${sp.base}:${sp.ccw}`);
};

/**
 * Almost a right angle, among 3 angles: is angle k a right angle (it is 90°
 * or 10 to 14° off)? Then the kind of an angle the Yes / No did not settle
 * (round 1, C1-02): after a Yes another angle, after a No angle k itself.
 */
export const nearRight = (s: Sitting, slot = 0): TestQuestion[] => {
  const yes = s.yes(slot);
  const k = pick([0, 1, 2]);
  const deg = yes ? 90 : angleDegFor(pick(["nearAcute", "nearObtuse"] as const));
  const degs = [0, 1, 2].map((i) => (i === k ? deg : Math.random() < 0.4 ? 90 : angleDegFor(pick(["acute", "obtuse"] as const))));
  const j = yes ? pick([0, 1, 2].filter((i) => i !== k)) : k;
  const jKind = kindOfDeg(degs[j]);
  const fr = threeAnglesFrames(degs);
  return keyed(
    [
      {
        visual: toolPic(fr.frames, fr.at.ask, fr.spots, "Angles 1, 2 and 3"),
        difficulty: "hard",
        step: yesNoStep(yes, `Is angle ${k + 1} a right angle?`, yes ? `Yes. Angle ${k + 1} is a square corner.` : `No. Angle ${k + 1} looks square, but the corner is not square.`),
        followUp: kindPick(`What kind of angle is angle ${j + 1}?`, jKind),
      },
    ],
    `near:${degs.join(",")}:${k}`
  );
};

/** Three angles: is angle k a right angle? Then how many right angles in all (0 to 3). */
export const threeAngles = (s: Sitting, slot = 1): TestQuestion[] => {
  const k = pick([0, 1, 2]);
  const yes = s.yes(slot);
  const kDeg = yes ? 90 : angleDegFor(pick(["acute", "obtuse", "nearAcute", "nearObtuse"] as const));
  const degs = [0, 1, 2].map((i) => (i === k ? kDeg : Math.random() < 0.5 ? 90 : angleDegFor(pick(["acute", "obtuse", "nearObtuse"] as const))));
  const n = degs.filter((d) => kindOfDeg(d) === "right").length;
  const fr = threeAnglesFrames(degs);
  return keyed(
    [
      {
        visual: toolPic(fr.frames, fr.at.ask, fr.spots, "Angles 1, 2 and 3"),
        difficulty: "medium",
        step: yesNoStep(yes, `Is angle ${k + 1} a right angle?`, yes ? `Yes. Angle ${k + 1} is a right angle.` : `No. Angle ${k + 1} is ${kindOfDeg(kDeg)}.`),
        followUp: { kind: "number", prompt: "How many of the 3 angles are right angles?", hint: "", explain: `${n} right ${n === 1 ? "angle" : "angles"}.`, answer: n },
      },
    ],
    `three:${degs.join(",")}:${k}`
  );
};

export const shapeSpec = () => {
  for (;;) {
    // Round 3 (C3-04): tap circles at least 44 px apart.
    const sp = fitTaps(() => (Math.random() < 0.6 ? makeQuadWithRights(pick([0, 1, 2] as const)) : makeShapeWithOne(pick(["obtuse", "right", "acute"] as AngleType[]), pick([3, 4] as const))), (x) => shapeFrames(x.pts).spots);
    const once = KINDS.filter((t) => sp.types.filter((x) => x === t).length === 1);
    if (once.length) return { pts: sp.pts as Pt[], types: sp.types, once };
  }
};
export const shapeKey = (pts: Pt[]) => pts.map((p) => p.join(",")).join(" ");

export const shapeRights = (): TestQuestion[] => {
  const sp = shapeSpec();
  const fr = shapeFrames(sp.pts);
  const n = sp.types.filter((t) => t === "right").length;
  return keyed(
    [{ visual: toolPic(fr.frames, fr.at.ask, fr.spots, "A shape with named corners"), difficulty: "medium", step: { kind: "number", prompt: "How many right angles does this shape have?", hint: "", explain: `${n} right ${n === 1 ? "angle" : "angles"}.`, answer: n } }],
    `shapeR:${shapeKey(sp.pts)}`
  );
};

export const shapeVertex = (): TestQuestion[] => {
  const sp = shapeSpec();
  const t = pick(sp.once);
  const target = sp.types.indexOf(t);
  const fr = shapeFrames(sp.pts);
  const names = LETTERS_FOR(sp.pts.length);
  return keyed(
    [
      {
        visual: toolPic(fr.frames, fr.at.ask, fr.spots, "A shape with named corners"),
        difficulty: "medium",
        step: choice({ prompt: `At which vertex is the ${t} angle?`, hint: "", explain: `The angle at ${names[target]} is ${t}.` }, names[target], names.filter((x) => x !== names[target])),
      },
    ],
    `shapeV:${shapeKey(sp.pts)}:${t}`
  );
};

const ANGLE_NAMES: [string, string, string][] = [
  ["A", "B", "C"],
  ["P", "Q", "R"],
  ["X", "Y", "Z"],
  ["D", "E", "F"],
  ["K", "L", "M"],
];
export const vertexName = (): TestQuestion[] => {
  const names = pick(ANGLE_NAMES);
  const shown = shuffle([0, 1, 2]).map((k) => names[k]) as [string, string, string];
  const sp = { ...makeAngleSpec(angleDegFor(pick(["acute", "right", "obtuse"] as const))), names: shown };
  const fr = namedAngleFrames(sp);
  return keyed(
    [{ visual: still(fr.frames, fr.at.ask, "An angle with 3 named points"), difficulty: "easy", step: choice({ prompt: "Which point is the vertex of this angle?", hint: "", explain: `${shown[1]} is the vertex.` }, shown[1], [shown[0], shown[2]]) }],
    `vertex:${shown.join("")}:${sp.deg}`
  );
};

export const drawIt = (): TestQuestion[] => {
  const kind = pick(["segment", "ray", "line"] as FigKind[]);
  const n = pick(NAME_PAIRS);
  const { p, q } = drawPoints();
  const spec = figureDrawSpec(kind, p, q, n);
  return keyed(
    // Round 2 (E2-33): "line segment", never "segment" alone; names spoken letter by letter (hair space).
    [{ visual: null, difficulty: "hard", step: drawTest(<>{drawPrompt(kind, n)} Tap the 2 dots, then add any arrows.</>, spec, `${FIG_NAME[kind]} ${hairName(n.join(""))}`, kind === "segment" ? "A line segment has no arrows." : kind === "ray" ? `Ray ${hairName(n.join(""))} has one arrow, past ${n[1]}.` : "A line has an arrow at each end.") }],
    `draw:${kind}:${n.join("")}:${p}:${q}`
  );
};


export const pointsLinesRaysAnglesTest: Unit["test"] = {
  questions: distinctTest(
    [
      (s) => figureName(s, "easy"),
      (s) => endpoints(s),
      (s) => oneKind(s, "easy"),
      (s) => nearRight(s),
      (s) => threeAngles(s),
      () => shapeRights(),
      () => shapeVertex(),
      () => vertexName(),
      () => drawIt(),
      (s) => oneKind(s, "medium"),
    ],
    2
  ),
  passScore: 9,
};
