import { useState } from "react";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Toned } from "../../../shared/components/colorWords";
import { palette } from "../../../shared/lib/palette";
import { BentSidePlayer, OpenCornerPlayer, StillTrianglePlayer } from "../diagrams/MovingPictures";
import { ShapeCanvas, ShapeTile, SHAPE_NAMES, SHAPE_COLORS, SHAPE_COLOR_NAMES, RED, fitSize, type ShapeKind } from "../diagrams/ShapeTile";
// The stick builder is MK4's (Mr. Lee 2026-12-02, decision 4: 1.G.1 "build").
// Imported from MK4's folder, not moved: MK4 has uncommitted review work in it.
import { JoinBoard, JoinBuilder, BuiltShape, buildBalls, buildEdges, type Stick } from "../../../MK4/ShapesLab/diagrams/StickBuilder";
import { randInt, pick, shuffle } from "../../../shared/lib/math";
import { choice, customStep, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { Segmented, Stepper } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { definingAttributesTest } from "./DefiningAttributesTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { countAlongMs, useCountAlong } from "../../../shared/anim/shapeCountAlong";

const CATEGORIES: ShapeKind[] = ["triangle", "square", "rectangle", "circle"];
const ROTATIONS = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 210, 240, 270, 300, 330];

/** Help labels under a shape (anim review C1-11: square and rectangle labels differ). */
const SIDE_LABEL: Record<ShapeKind, string> = {
  triangle: "3 sides",
  square: "4 same sides",
  rectangle: "2 long, 2 short",
  trapezoid: "4 sides",
  circle: "no sides",
  halfCircle: "1 straight side",
  quarterCircle: "2 straight sides",
};

/** What makes each kind, said in help ("Squares have 4 sides, all the same."). */
const KIND_RULE: Record<ShapeKind, string> = {
  triangle: "Triangles have 3 straight sides. They are closed.",
  square: "Squares have 4 sides, all the same.",
  rectangle: "Rectangles have 2 long sides and 2 short sides.",
  trapezoid: "This shape has 4 straight sides.",
  circle: "Circles are round. They have no straight sides.",
  halfCircle: "",
  quarterCircle: "",
};

const randomColorIdx = () => randInt(0, SHAPE_COLORS.length - 1);
/** A random size that still fits a box of half-width `half` at any turn. */
const sizeIn = (kind: ShapeKind, half: number) => fitSize(kind, half, randInt(62, 100) / 100);

/** Help only on "Show me" (anim review C1-02: no count printed before Show me). */
const showingMe = (help: VisualHelp | undefined, step: number) => !!help && help.step === step && help.showMe;

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================

// Rebuilt 2026-12-02 (Step 8, built while Mr. Lee was away): one question at a
// time (KCheck), 2 of 4 typed on the number pad, a follow-up step on the right,
// "Look here" on the 2nd miss, show it on the 3rd; the two-button pick has a
// twin (trap kept, answer on the button tapped wrong). Sides are orange and
// corners violet, as in MK4; shape names stay plain.
// Round 1 (anim review): the question never names the shape it asks about
// (C1-10 / E1-08); choices are said in the prompt (E1-01 / E1-19); help
// pictures light only on "show" (C1-15); retry reasons are not questions (E1-24).

const LOOK = {
  turn: { target: "u1-turn", label: "Explore: turn it, still the same", say: "Look here. Turn it. It is still the same shape." },
  bent: { target: "u1-bent", label: "Explore: a side bends", say: "Look here. Look at each side." },
  open: { target: "u1-open", label: "Explore: a corner opens", say: "Look here. Look for a gap." },
};

const ink = palette.ink;
const Sides = (t = "sides") => <Toned tone="b">{t}</Toned>;
const SIDE_COUNT: Record<ShapeKind, number> = { triangle: 3, square: 4, rectangle: 4, trapezoid: 4, circle: 0, halfCircle: 1, quarterCircle: 2 };

type OddKind = "tri" | "bent" | "open" | "oval";
type Pt = [number, number];
/** The straight sides of each odd outline, in counting order (round 1 review C1-03). */
const ODD_SIDES: Record<OddKind, [Pt, Pt][]> = {
  tri: [
    [[50, 12], [88, 82]],
    [[88, 82], [12, 82]],
    [[12, 82], [50, 12]],
  ],
  // The bottom side bends: only 2 straight sides.
  bent: [
    [[50, 12], [88, 82]],
    [[12, 82], [50, 12]],
  ],
  // 3 straight sides, but a gap at the top.
  open: [
    [[88, 82], [12, 82]],
    [[12, 82], [50, 12]],
    [[62, 10], [88, 82]],
  ],
  oval: [],
};

/** A small outline drawing (not a ShapeTile): a triangle, a bent-side triangle, an open triangle, or an oval. Labels name no answer (C1-04). */
export function OddShape({ kind, size = 100, lit = false, fill = palette.aSoft, turn = 0, countSides = false }: { kind: OddKind; size?: number; lit?: boolean; fill?: string; turn?: number; countSides?: boolean }) {
  const a = [50, 12];
  const b = [88, 82];
  const c = [12, 82];
  // Help (round 1 review C1-03): each straight side lights orange with its number, one per second;
  // then the bent side gets a dashed "not straight" mark, or the gap gets a ring. An oval is traced.
  const sides = ODD_SIDES[kind];
  const n = sides.length;
  const shown = useCountAlong(countSides, n + 1);
  const markOn = countSides && shown > n;
  return (
    <svg viewBox="0 0 100 100" width={size} style={{ maxWidth: "100%" }} role="img" aria-label="a shape">
      <g style={{ transform: `rotate(${turn}deg)`, transformOrigin: "50px 55px" }}>
        {kind === "tri" && <polygon points={`${a} ${b} ${c}`} style={{ fill, stroke: lit ? palette.b : ink, strokeWidth: lit ? 5 : 2.5, strokeLinejoin: "round" }} />}
        {kind === "bent" && <path d={`M ${a} L ${b} Q 50 104 ${c} Z`} style={{ fill, stroke: ink, strokeWidth: 2.5, strokeLinejoin: "round" }} />}
        {kind === "bent" && lit && <path d={`M ${b} Q 50 104 ${c}`} style={{ fill: "none", stroke: palette.b, strokeWidth: 5 }} />}
        {kind === "open" && (
          <>
            <polyline points={`${b} ${c} ${a}`} style={{ fill: "none", stroke: ink, strokeWidth: 2.5, strokeLinejoin: "round" }} />
            <line x1={62} y1={10} x2={b[0]} y2={b[1]} style={{ stroke: ink, strokeWidth: 2.5 }} />
            {lit && <circle cx={56} cy={12} r={10} style={{ fill: "none", stroke: palette.c, strokeWidth: 3, strokeDasharray: "4 3" }} />}
          </>
        )}
        {kind === "oval" && <ellipse cx={50} cy={52} rx={40} ry={24} style={{ fill, stroke: lit ? palette.b : ink, strokeWidth: lit ? 5 : 2.5 }} />}
        {countSides &&
          sides.map(([p, q], k) => {
            if (k >= shown) return null;
            const [mx, my] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
            // The number sits just inside the side and stays upright when the shape is turned.
            const dx = 50 - mx;
            const dy = 58 - my;
            const len = Math.hypot(dx, dy) || 1;
            const [tx, ty] = [mx + (dx / len) * 11, my + (dy / len) * 11 + 4];
            return (
              <g key={k}>
                <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} style={{ stroke: palette.b, strokeWidth: 5, strokeLinecap: "round" }} />
                <text x={tx} y={ty} textAnchor="middle" fontSize={12} fontWeight={800} transform={`rotate(${-turn} ${tx} ${ty - 4})`} style={{ fill: palette.b }}>
                  {k + 1}
                </text>
              </g>
            );
          })}
        {markOn && kind === "bent" && <path d={`M ${b} Q 50 104 ${c}`} style={{ fill: "none", stroke: palette.c, strokeWidth: 4, strokeDasharray: "5 4" }} />}
        {markOn && kind === "open" && <circle cx={56} cy={12} r={10} style={{ fill: "none", stroke: palette.c, strokeWidth: 3, strokeDasharray: "4 3" }} />}
        {markOn && kind === "oval" && <ellipse cx={50} cy={52} rx={40} ry={24} style={{ fill: "none", stroke: palette.b, strokeWidth: 4, strokeDasharray: "6 4" }} />}
      </g>
    </svg>
  );
}

function DefiningAttributesCheck({ onComplete }: { onComplete?: () => void }) {
  const sortShapes: { kind: OddKind; turn: number; fill: string; size: number }[] = [
    { kind: "tri", turn: 20, fill: RED, size: 90 },
    { kind: "open", turn: 0, fill: "none", size: 90 },
    { kind: "tri", turn: 180, fill: palette.bSoft, size: 70 },
    { kind: "bent", turn: 0, fill: palette.aSoft, size: 90 },
  ];
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                This shape is turned. How many straight {Sides()} does it have?
              </>
            }
            answer={4}
            tone="b"
            // The show-it counts the sides along, one per second (round 1 review C1-03).
            picture={(m) => (
              <ShapeCanvas width={150} height={150} label="a turned shape">
                <ShapeTile kind="rectangle" cx={75} cy={75} size={44} rotation={30} color={SHAPE_COLORS[2]} countSides={m === "show"} />
              </ShapeCanvas>
            )}
            nudge="Count each straight side. Go around the shape."
            why={{ 2: "Go all the way around.", 3: "Count again. Go all the way around." }}
            showText="1, 2, 3, 4. 4 straight sides."
            praise="Yes! 4 straight sides."
            look={LOOK.turn}
            then={[
              {
                prompt: "What shape is it?",
                answer: "rect",
                options: [
                  { id: "rect", label: "A rectangle" },
                  { id: "square", label: "A square" },
                  { id: "tri", label: "A triangle" },
                ],
                nudge: "Look at the sides. 2 long sides and 2 short sides.",
                why: { square: "A square has 4 sides, all the same. These are not.", tri: "A triangle has 3 sides. This one has 4." },
                showText: "4 straight sides. 2 long sides and 2 short sides. It is a rectangle.",
                praise: "Yes! It is still a rectangle.",
                look: LOOK.turn,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Is this shape a triangle?"
            picture={<OddShape kind="bent" size={130} />}
            showPicture={<OddShape kind="bent" size={130} lit />}
            options={[
              { id: "yes", label: "Yes" },
              { id: "no", label: "No" },
            ]}
            answer="no"
            why={{ yes: "Not yet. Look at each side." }}
            showText="One side is not straight. Not a triangle."
            praise="Right! One side is not straight. Not a triangle."
            look={LOOK.bent}
            // Twin: the trap kept (a triangle that is turned, big, a new color), the answer on the button tapped wrong ("Yes").
            twin={{
              prompt: "Is this shape a triangle?",
              picture: <OddShape kind="tri" size={140} turn={150} fill={RED} />,
              showPicture: <OddShape kind="tri" size={140} turn={150} fill={RED} lit />,
              options: [
                { id: "yes", label: "Yes" },
                { id: "no", label: "No" },
              ],
              answer: "yes",
              why: { no: "It is turned. Count the straight sides." },
              showText: "3 straight sides. It is closed. It is a triangle.",
              praise: "Yes! It is still a triangle.",
            }}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="How many of these shapes are triangles?"
            answer={2}
            tone="a"
            picture={(m) => (
              <div className="control-row" style={{ gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
                {sortShapes.map((p, k) => (
                  <div key={k} style={{ textAlign: "center" }}>
                    <OddShape kind={p.kind} size={p.size} turn={p.turn} fill={p.fill} lit={(m === "show" || m === "done") && p.kind !== "tri"} />
                  </div>
                ))}
              </div>
            )}
            nudge="Check each one. Count the straight sides. Look for a gap."
            why={{ 4: "Look again. Look for a gap. Look for a bent side.", 3: "Count again. Check each shape for 3 straight sides.", 1: "A turned triangle is still a triangle." }}
            showText="One is not closed. One has a bent side. 2 triangles."
            praise="Yes! 2 triangles."
            look={LOOK.open}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="What makes it a triangle?"
            picture={<OddShape kind="tri" size={110} turn={40} fill={RED} />}
            showPicture={<OddShape kind="tri" size={110} turn={40} fill={RED} lit />}
            options={[
              { id: "sides", label: "3 straight sides" },
              { id: "color", label: "Its color" },
              { id: "size", label: "Its size" },
            ]}
            answer="sides"
            why={{ color: "A triangle can be any color.", size: "A triangle can be big or small." }}
            // The rule names "closed" too, so an open 3-sided shape never fits it (round 1 review E1-02).
            showText="Color and size do not matter. 3 straight sides, closed. That makes a triangle."
            praise="Yes! 3 straight sides, closed. It is a triangle."
            look={LOOK.bent}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

/**
 * Moving pictures (2026-12-02, built while Mr. Lee was away; side by side):
 * still a triangle (sides counted, then turn / grow / red) | a side
 * bends ("They are not a triangle."); tab: a corner opens ("It is not closed.").
 */
function WatchShapes() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Triangle?"
      examples={[
        {
          id: "still",
          label: "Still a triangle",
          spot: LOOK.turn.target,
          lookFrom: 5,
          say: "Count the sides. 3 straight sides. Turn it. Make it big. Make it red. It is still a triangle.",
          render: (p) => <StillTrianglePlayer {...p} />,
        },
        {
          id: "bent",
          label: "A side bends",
          spot: LOOK.bent.target,
          lookFrom: 1,
          say: "One side bends. It is not straight. It is not a triangle.",
          render: (p) => <BentSidePlayer {...p} />,
        },
        {
          id: "open",
          label: "Not closed",
          spot: LOOK.open.target,
          lookFrom: 1,
          say: "One corner opens. There is a gap. It is not closed. It is not a triangle.",
          render: (p) => <OpenCornerPlayer {...p} />,
        },
      ]}
    />
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  const [kind, setKind] = useState<ShapeKind>("triangle");
  const [size, setSize] = useState(4);
  const [rotation, setRotation] = useState(0);
  const [colorIdx, setColorIdx] = useState(1);
  // The size control is 1–5; the shape always fits its box (C1-05).
  const drawSize = fitSize(kind, 80, 0.4 + size * 0.12);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <WatchShapes />
      <div className="control-row" data-readaloud-part>
        <ReadAloud as="p" style={{ margin: 0, fontWeight: 700 }}>
          Now you try.
        </ReadAloud>
        {!introActive && (
          <button
            type="button"
            className="btn ghost"
            style={showCheck ? { background: "var(--good-soft)", borderColor: "var(--good)" } : undefined}
            onClick={() => setShowCheck((v) => !v)}
          >
            Check for Understanding
          </button>
        )}
      </div>
      <Segmented label="Shape" value={kind} onChange={setKind} options={CATEGORIES.map((k) => ({ id: k, label: SHAPE_NAMES[k][0].toUpperCase() + SHAPE_NAMES[k].slice(1) }))} />
      <div className="control-row" data-readaloud-part>
        <Stepper label="Size" value={size} min={1} max={5} step={1} onChange={setSize} tone="a" />
        {/* No degree numbers on screen or in the voice (round 1 review E1-08). */}
        <button type="button" className="btn ghost" onClick={() => setRotation((r) => (r + 30) % 360)}>
          Turn it
        </button>
      </div>
      <div className="control-row" data-readaloud-part>
        {SHAPE_COLORS.map((c, i) => (
          <button
            key={c}
            type="button"
            aria-label={`Color: ${SHAPE_COLOR_NAMES[i]}`}
            onClick={() => setColorIdx(i)}
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: c,
              border: colorIdx === i ? "3px solid var(--ink)" : "2px solid var(--line)",
              cursor: "pointer",
            }}
          />
        ))}
      </div>
      <ShapeCanvas width={160} height={160} label={`A ${SHAPE_COLOR_NAMES[colorIdx]} ${SHAPE_NAMES[kind]}`}>
        <ShapeTile kind={kind} cx={80} cy={80} size={drawSize} rotation={rotation} color={SHAPE_COLORS[colorIdx]} />
      </ShapeCanvas>
      <ReadAloud as="p" className="muted small">
        A {SHAPE_NAMES[kind]} has {kind === "circle" ? "no straight sides" : <>{SIDE_COUNT[kind]} straight {Sides()}</>}. Make it big or small. Turn it. Pick a color. It is still a {SHAPE_NAMES[kind]}.
      </ReadAloud>
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <DefiningAttributesCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE — one ProblemType per bucket (grade-1 English, 2026-12-02)
// Round 1 (anim review C1-07, C1-08): every kind has a typed step, and no
// second step is always the same or given by the first. Help labels each
// shape on "Show me" only, so the count is never printed first (C1-02).
// ============================================================================

/** A help label under a shape (orange: sides). */
const SideLabel = ({ text }: { text: string }) => (
  <span className="small" style={{ fontWeight: 800 }}>
    <Toned tone="b">{text}</Toned>
  </span>
);

/** One drawn shape in a box: a ShapeTile, or an odd outline (open / bent / oval). */
type Drawn = { tile: ShapeKind; rotation: number; size: number; colorIdx: number } | { odd: OddKind; turn: number; colorIdx: number };
const labelOf = (d: Drawn): string => ("tile" in d ? SIDE_LABEL[d.tile] : d.odd === "open" ? "not closed" : d.odd === "bent" ? "a bent side" : d.odd === "oval" ? "no sides" : "3 sides");
/** `countSides` (help): the straight sides are counted along in the picture (round 1 review C1-03). */
function DrawnShape({ d, box, countSides = false, zeroMark = false }: { d: Drawn; box: number; countSides?: boolean; zeroMark?: boolean }) {
  if ("odd" in d) return <OddShape kind={d.odd} size={box} turn={d.turn} fill={d.odd === "open" ? "none" : SHAPE_COLORS[d.colorIdx]} countSides={countSides} />;
  return (
    <ShapeCanvas width={box} height={box} label="a shape">
      <ShapeTile kind={d.tile} cx={box / 2} cy={box / 2} size={d.size} rotation={d.rotation} color={SHAPE_COLORS[d.colorIdx]} countSides={countSides} zeroMark={zeroMark} />
    </ShapeCanvas>
  );
}

/**
 * A near-miss for step 2's "No" (never a square for a rectangle: C1-06), with
 * its own TRUE reason (anim review round 2, C2-35 / E2-37): a near-miss must
 * fail the rule the help says, so a circle's near-miss has straight sides (no
 * oval), and a rectangle's has 3 sides (no trapezoid: the lab has no words for
 * why a trapezoid is not a rectangle).
 */
function nearMiss(kind: ShapeKind, box: number): { d: Drawn; reason: string } {
  const colorIdx = randomColorIdx();
  const turn = pick(ROTATIONS);
  const tileOf = (tile: ShapeKind): Drawn => ({ tile, rotation: turn, size: sizeIn(tile, box / 2), colorIdx });
  if (kind === "triangle") {
    const odd = pick(["bent", "open"] as const);
    return {
      d: { odd, turn: pick([0, 20, -20]), colorIdx },
      reason: odd === "bent" ? "One side is not straight. It is not a triangle." : "It has a gap. It is not closed. It is not a triangle.",
    };
  }
  if (kind === "circle") {
    const tile = pick(["square", "triangle"] as ShapeKind[]);
    return { d: tileOf(tile), reason: "It has straight sides. A circle has no straight sides." };
  }
  if (kind === "square") return { d: tileOf("rectangle"), reason: "It has 2 long sides and 2 short sides. It is not a square." };
  return { d: tileOf("triangle"), reason: "It has 3 straight sides. A rectangle has 4 sides." };
}

function definingProblem(): Problem {
  const kind = pick(CATEGORIES);
  const rotation = pick(ROTATIONS);
  const colorIdx = randomColorIdx();
  const size = sizeIn(kind, 60);
  // Step 2: a new shape, the same kind (Yes) or a near-miss (No), 50/50, decided first.
  const yes = Math.random() < 0.5;
  let colorIdx2 = randomColorIdx();
  while (colorIdx2 === colorIdx) colorIdx2 = randomColorIdx();
  const miss = nearMiss(kind, 120);
  const second: Drawn = yes ? { tile: kind, rotation: pick(ROTATIONS.filter((r) => r !== rotation)), size: sizeIn(kind, 60), colorIdx: colorIdx2 } : miss.d;
  // A turned circle looks the same, so a circle's "Yes" says only size and color (E2-47).
  const changed = kind === "circle" ? "A new size and color." : "A new size, color, and turn.";
  const name = SHAPE_NAMES[kind];
  const n = SIDE_COUNT[kind];
  return {
    title: "What makes it?",
    bucket: "defining",
    story: `Look at this ${name}.`,
    visual: (done: number, help) => (
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ textAlign: "center" }}>
          {/* Show me counts the sides along in the picture (round 1 review C1-03). */}
          <ShapeCanvas width={120} height={120} label={`A ${name}`}>
            <ShapeTile kind={kind} cx={60} cy={60} size={size} rotation={rotation} color={SHAPE_COLORS[colorIdx]} countSides={showingMe(help, 0)} zeroMark={showingMe(help, 0)} />
          </ShapeCanvas>
          {done >= 1 && <SideLabel text={SIDE_LABEL[kind]} />}
        </div>
        {done >= 1 && (
          <div style={{ textAlign: "center" }}>
            <DrawnShape d={second} box={120} />
            {pointing(help, 1) && <SideLabel text={labelOf(second)} />}
          </div>
        )}
      </div>
    ),
    steps: [
      {
        kind: "number",
        prompt: <>How many straight {Sides()} does it have?</>,
        hint: kind === "circle" ? "Go all the way around. Is any part straight?" : "Go around the shape. Count each straight side once.",
        showMe: kind === "circle" ? "It is round. It has no straight sides. 0." : `Count the straight sides: ${Array.from({ length: n }, (_, k) => k + 1).join(", ")}.`,
        explain: kind === "circle" ? `A ${name} has no straight sides.` : `A ${name} has ${n} straight sides.`,
        answer: n,
        showMeHoldMs: countAlongMs(Math.max(1, n)),
      },
      choice(
        {
          prompt: `Look at the second shape. Is it a ${name} too?`,
          hint: "Look at the sides, not the color or the size.",
          showMe: yes ? `It has the same sides. ${KIND_RULE[kind]}` : `Look at the sides. ${miss.reason}`,
          explain: yes ? `Yes. It is a ${name}. ${changed}` : `No. ${miss.reason}`,
        },
        yes ? "Yes" : "No",
        [yes ? "No" : "Yes"]
      ),
    ],
    wrapUp: yes ? `Both are ${name}s. Size, color, and turn do not change the shape.` : `${miss.reason} Look at the sides, not the color.`,
  };
}

/**
 * Sam's claims, crossed with the truth so his words alone never decide it
 * (anim review C1-07): a side reason can be wrong (an open or bent shape),
 * a color / turn reason is always wrong.
 */
interface Claim {
  d: Drawn;
  name: string;
  claim: string;
  right: boolean;
  sides: number;
  why: string;
  /** Round 2 review E2-28: verdict, then the count, then the reason; at most 4 short sentences. */
  wrap: string;
}
function makeClaim(): Claim {
  const colorIdx = randomColorIdx();
  const color = SHAPE_COLOR_NAMES[colorIdx];
  const turn = pick(ROTATIONS.filter((r) => r !== 0));
  const tile = (k: ShapeKind): Drawn => ({ tile: k, rotation: turn, size: sizeIn(k, 60), colorIdx });
  // Round 1 review C1-02: no side count in Sam's words or in a `why` (step 1's explain), because step 2
  // asks for it; the count is said in the wrap-up instead.
  const cases: Claim[] = [
    { d: tile("triangle"), name: "triangle", claim: "This is not a triangle. It is turned.", right: false, sides: 3, why: "Turning does not change it. It is still a triangle.", wrap: "Sam is not right. It has 3 straight sides. Turning does not change it. It is still a triangle." },
    { d: { odd: "open", turn: 0, colorIdx }, name: "triangle", claim: "This is a triangle. Its sides are straight.", right: false, sides: 3, why: "It has a gap. It is not closed. It is not a triangle.", wrap: "Sam is not right. It has 3 straight sides. But it is not closed. It is not a triangle." },
    // Right claims are positive, so "Yes" never means "it is not" (anim review round 2, E2-40).
    { d: tile("square"), name: "square", claim: "This is a square. All its sides are the same.", right: true, sides: 4, why: "All its sides are the same. It is a square.", wrap: "Sam is right. It has 4 straight sides, all the same. It is a square." },
    { d: { odd: "bent", turn: 0, colorIdx }, name: "triangle", claim: "This is a triangle.", right: false, sides: 2, why: "One side is bent. It is not a triangle.", wrap: "Sam is not right. It has 2 straight sides. One side is bent. It is not a triangle." },
    { d: tile("circle"), name: "circle", claim: "This is a circle. It is round.", right: true, sides: 0, why: "It is round. It is a circle.", wrap: "Sam is right. It has no straight sides. It is round. It is a circle." },
    { d: tile("rectangle"), name: "rectangle", claim: `This is not a rectangle. It is ${color}, and it is turned.`, right: false, sides: 4, why: "It still has 2 long sides and 2 short sides. Color and turn do not change it.", wrap: "Sam is not right. It has 4 straight sides. 2 long, 2 short. It is a rectangle." },
    { d: tile("circle"), name: "circle", claim: `This is not a circle. It is ${color}.`, right: false, sides: 0, why: "It is round. Color does not change it.", wrap: "Sam is not right. It has no straight sides. It is round. It is a circle." }, // Turn and color words appear in right claims too, so no one word decides it (C3-51).
    { d: tile("triangle"), name: "triangle", claim: "This is a triangle. It is turned.", right: true, sides: 3, why: "It is turned. It is still a triangle.", wrap: "Sam is right. It has 3 straight sides. It is turned. It is still a triangle." },
    { d: tile("circle"), name: "circle", claim: `This is a circle. It is ${color}.`, right: true, sides: 0, why: "It is round. It is a circle. Color does not change it.", wrap: "Sam is right. It has no straight sides. It is round. It is a circle." },
    { d: tile("rectangle"), name: "rectangle", claim: `This is a square. It is ${color}.`, right: false, sides: 4, why: "It has 2 long sides and 2 short sides. It is a rectangle. Color does not make it a square.", wrap: "Sam is not right. It has 4 straight sides. 2 long, 2 short. It is a rectangle." },
  ];
  return pick(cases);
}

function nonDefiningTrapProblem(): Problem {
  const c = makeClaim();
  return {
    title: "Is that right?",
    // A "Sam is right" problem counts for "What makes it?", so the trap star always needs a wrong claim (C1-33).
    bucket: c.right ? "defining" : "nondefining-trap",
    story: `Sam says: "${c.claim}"`,
    // A wrong tap on step 1 counts the sides along in the picture, so the miss teaches; Show me on
    // step 2 counts them again (round 1 review C1-03).
    visual: (_done, help) => (
      <div style={{ textAlign: "center" }}>
        <DrawnShape d={c.d} box={120} countSides={pointing(help, 0) || showingMe(help, 1)} zeroMark={showingMe(help, 1)} />
        {showingMe(help, 1) && <SideLabel text={labelOf(c.d)} />}
      </div>
    ),
    steps: [
      choice(
        {
          prompt: "Is Sam right?",
          hint: "Look at the picture, not Sam's words. Look at each side.",
          showMe: c.right ? `Sam is right. ${c.why}` : `Sam is not right. ${c.why}`,
          explain: c.right ? `Yes. ${c.why}` : `No. ${c.why}`,
        },
        c.right ? "Yes" : "No",
        [c.right ? "No" : "Yes"]
      ),
      {
        kind: "number",
        prompt: <>How many straight {Sides()} does it have?</>,
        hint: c.sides === 0 ? "Go all the way around. Is any part straight?" : "Count each straight side once. A bent side is not straight.",
        showMe: c.sides === 0 ? "It is round. No straight sides. 0." : `Count the straight sides: ${Array.from({ length: c.sides }, (_, k) => k + 1).join(", ")}.`,
        explain: c.sides === 0 ? "It has no straight sides." : `It has ${c.sides} straight sides.`,
        answer: c.sides,
        showMeHoldMs: countAlongMs(Math.max(1, c.sides) + 1),
      },
    ],
    // The side count is said here, after step 2 (C1-02), right after the verdict (E2-28).
    wrapUp: c.wrap,
  };
}

const LETTERS = ["A", "B", "C", "D", "E"];
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);

/**
 * The sort row. `ringOrder` (Show me, round 1 review E1-03): ring these shapes
 * one per second, as the voice counts them ("A, C, D. 3 squares."), so the
 * help works by picture and voice, not by reading the labels.
 */
function SortPics({ pieces, box, labels, ringOrder }: { pieces: Drawn[]; box: number; labels: boolean; ringOrder?: number[] }) {
  const shown = useCountAlong(!!ringOrder, ringOrder?.length ?? 0);
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {pieces.map((p, i) => {
        const at = ringOrder ? ringOrder.indexOf(i) : -1;
        const ringed = at >= 0 && at < shown;
        return (
          <div
            key={i}
            style={{
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              borderRadius: 12,
              border: `3px solid ${ringed ? palette.c : "transparent"}`,
            }}
          >
            <DrawnShape d={p} box={box} />
            <b>{LETTERS[i]}</b>
            {labels && <SideLabel text={labelOf(p)} />}
          </div>
        );
      })}
    </div>
  );
}

function sortProblem(): Problem {
  const targetKind = pick(CATEGORIES);
  // A square is a rectangle too, so a rectangle sort never has a square as the odd one (C1-06).
  const okOther = (k: ShapeKind) => k !== targetKind && !(targetKind === "rectangle" && k === "square");
  const otherKind = pick(CATEGORIES.filter(okOther));
  // 1 or 2 shapes are not the target, so the count is 4 or 3. A second odd one is a third kind, or
  // (for triangles) an open or bent triangle, so "closed" is practiced too (C1-09).
  const twoOdd = targetKind === "triangle" ? Math.random() < 0.75 : Math.random() < 0.5;
  const slots = shuffle([0, 1, 2, 3, 4]);
  const otherAt = slots[0];
  const secondAt = twoOdd ? slots[1] : -1;
  const thirdKind = pick(CATEGORIES.filter((k) => okOther(k) && k !== otherKind));
  const useOddDrawing = targetKind === "triangle" && Math.random() < 0.6;
  const box = 84;
  const pieces: Drawn[] = Array.from({ length: 5 }, (_, i) => {
    const colorIdx = randomColorIdx();
    if (i === secondAt && useOddDrawing) return { odd: pick(["open", "bent"] as const), turn: pick([0, 20, -20]), colorIdx };
    const k = i === otherAt ? otherKind : i === secondAt ? thirdKind : targetKind;
    return { tile: k, rotation: pick(ROTATIONS), size: sizeIn(k, box / 2), colorIdx };
  });
  const count = twoOdd ? 3 : 4;
  // Wrong picks: target-kind letters, plus the second odd one (a near trap).
  const targetIdx = [0, 1, 2, 3, 4].filter((i) => i !== otherAt && i !== secondAt);
  const targetLetters = targetIdx.map((i) => LETTERS[i]);
  const decoys = shuffle(twoOdd ? [LETTERS[secondAt], ...targetLetters] : targetLetters).slice(0, 2);
  const name = SHAPE_NAMES[targetKind];
  const otherName = SHAPE_NAMES[otherKind];
  return {
    title: "Sort the shapes",
    bucket: "sort",
    story: "Look at shapes A to E. They look different.",
    visual: (_done, help) => <SortPics pieces={pieces} box={box} labels={pointing(help, 0) || pointing(help, 1)} ringOrder={showingMe(help, 0) ? targetIdx : undefined} />,
    steps: [
      {
        kind: "number",
        prompt: `How many are ${name}s?`,
        hint: "Look at the sides of each one. Not the size or color.",
        // Said aloud and acted out: the shapes are ringed as their letters are said (E1-03).
        showMe: `${KIND_RULE[targetKind]} Count the ${name}s: ${targetLetters.join(", ")}. ${count} ${name}s.`,
        explain: `${count} are ${name}s.`,
        answer: count,
        showMeHoldMs: countAlongMs(count),
      },
      // Positive: name the other kind (anim review E1-11: no NOT questions).
      choice(
        {
          // "Which one is a rectangle?" among squares would make the squares right too (C1-06): name it by its sides.
          prompt: otherKind === "rectangle" ? "Which one has 2 long sides and 2 short sides?" : `Which one is a ${otherName}?`,
          hint: `${KIND_RULE[otherKind]} Find it.`,
          explain: `Shape ${LETTERS[otherAt]} is a ${otherName}.`,
        },
        LETTERS[otherAt],
        decoys
      ),
    ],
    wrapUp: `${count} are ${name}s. Shape ${LETTERS[otherAt]} is a ${otherName}.${twoOdd ? ` Shape ${LETTERS[secondAt]} is not a ${name}.` : ""}`,
  };
}

type BuildTarget = "square" | "rectangle" | "triangle";
const BUILD_ASK: Record<BuildTarget, string> = {
  triangle: "a triangle",
  square: "a square",
  rectangle: "a rectangle",
};
/** The shape named by its sides, so the student builds from the attribute (anim review round 2, C2-40). */
const BUILD_BY_SIDES: Record<BuildTarget, string> = {
  // Short sentences, all alike (anim review round 3, E3-49).
  triangle: "Build a shape. It has 3 straight sides.",
  square: "Build a shape. It has 4 sides, all the same.",
  rectangle: "Build a shape. It has 2 long sides and 2 short sides.",
};

/** The sticks make one closed loop: every ball used has 2 sticks, and they all join up. */
function closedLoop(sticks: Stick[]): boolean {
  const deg = new Map<number, number>();
  for (const [a, b] of sticks) {
    deg.set(a, (deg.get(a) ?? 0) + 1);
    deg.set(b, (deg.get(b) ?? 0) + 1);
  }
  if ([...deg.values()].some((d) => d !== 2) || sticks.length !== deg.size) return false;
  const seen = new Set<number>([sticks[0][0]]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const [a, b] of sticks) {
      if (seen.has(a) !== seen.has(b)) {
        seen.add(a);
        seen.add(b);
        grew = true;
      }
    }
  }
  return seen.size === deg.size;
}

/**
 * Every build with the named sides counts (anim review round 3, C3-53): any
 * closed loop of 3 sticks is a triangle. A closed loop that isn't the shape
 * hears a true reason, not "There is a gap."
 */
const buildJudge = (target: BuildTarget) => (sticks: Stick[]): "ok" | string | null => {
  if (!closedLoop(sticks)) return null;
  if (target === "triangle" && sticks.length === 3) return "ok";
  return closedWrong(target, sticks);
};
function closedWrong(target: BuildTarget, sticks: Stick[]): string | null {
  // The exact corner loop is right: let the usual check say so.
  const needed = buildEdges(target);
  const exact = needed.length === sticks.length && needed.every((n) => sticks.some((s) => s[0] === n[0] && s[1] === n[1]));
  return exact ? null : "It is closed. Look at the sides.";
}

/**
 * Build a shape with sticks (anim review C1-08, Mr. Lee decision 4 while
 * away: 1.G.1 "build" is done, not just picked). MK4's stick builder: tap a
 * clay ball, then another, to add a stick. Then a typed count.
 */
function buildProblem(): Problem {
  const target = pick(["square", "rectangle", "triangle"] as BuildTarget[]);
  const balls = buildBalls(target);
  const needed = buildEdges(target);
  const n = needed.length;
  return {
    title: "Build a shape",
    bucket: "build",
    story: "Use sticks.",
    visual: (done, help) => {
      if (done === 0 && pointing(help, 0)) return <JoinBoard balls={balls} sticks={[]} guide={needed} label="where the sticks go" maxWidth={220} />;
      if (done === 0) return null;
      // A miss or Show me on the name pick counts the sticks along (C1-04).
      return <BuiltShape kind={target} countAlong={showingMe(help, 0) || pointing(help, 1)} />;
    },
    steps: [
      customStep(
        {
          prompt: `${BUILD_BY_SIDES[target]} Close it all the way around.`,
          hint: "Join ball to ball, all the way around.",
          showMe: "Join each ball to the next one. Go all the way around.",
          explain: "You built it!",
          // "Got it" waits for the stick count-along (as in MK4).
          showMeHoldMs: countAlongMs(n),
        },
        (onDone, onWrong, onEdit) => <JoinBuilder balls={balls} needed={needed} judge={buildJudge(target)} onDone={onDone} onWrong={onWrong} onEdit={onEdit} doneText="You built it!" maxWidth={220} />,
        "Built"
      ),
      // Round 1 review C1-04: a name pick, not "How many sticks?" (the prompt already says the count).
      // It links the sides to the name. A square is a rectangle too, so "A rectangle" is never a wrong
      // button for a square (the lab's one category rule, C1-08).
      choice(
        {
          prompt: "What shape did you build?",
          hint: "Count the sides. Look at how long they are.",
          showMe: `Count the sticks: ${Array.from({ length: n }, (_, k) => k + 1).join(", ")}. ${KIND_RULE[target]}`,
          explain: `It is ${BUILD_ASK[target]}. ${KIND_RULE[target]}`,
          showMeHoldMs: countAlongMs(n),
        },
        cap(BUILD_ASK[target]),
        shuffle(target === "square" ? ["A triangle", "A circle"] : target === "rectangle" ? ["A square", "A triangle"] : ["A square", "A rectangle"])
      ),
    ],
    wrapUp: `You built ${BUILD_ASK[target]} with ${n} sticks. It has ${n} straight sides.`,
  };
}

/** Static snapshot for the cover page's preview carousel. */
function Preview() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <ShapeCanvas width={90} height={90} label="A small blue triangle">
        <ShapeTile kind="triangle" cx={45} cy={48} size={30} rotation={0} color={SHAPE_COLORS[1]} />
      </ShapeCanvas>
      <ShapeCanvas width={90} height={90} label="A large red triangle, rotated">
        <ShapeTile kind="triangle" cx={45} cy={45} size={38} rotation={110} color={SHAPE_COLORS[0]} />
      </ShapeCanvas>
    </div>
  );
}

export const definingAttributes: Unit = {
  id: "definingAttributes",
  title: "What Makes a Shape",
  goal: "Sides and corners make a shape. Color, size, and turn do not.",
  standard: "1.G.1",
  keyIdea: (
    <>
      <p>The sides and corners make a shape. A triangle has 3 straight sides. It is closed.</p>
      <p>Color, size, and turn do not change the shape.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "What makes it?", make: definingProblem, buckets: ["defining"] },
    { label: "Is that right?", make: nonDefiningTrapProblem, buckets: ["nondefining-trap"] },
    { label: "Sort", make: sortProblem, buckets: ["sort"] },
    { label: "Build a shape", make: buildProblem, buckets: ["build"] },
  ],
  requiredBuckets: ["defining", "nondefining-trap", "sort", "build"],
  test: definingAttributesTest,
};
