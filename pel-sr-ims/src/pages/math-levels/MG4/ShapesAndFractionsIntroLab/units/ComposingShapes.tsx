import { useEffect, useState } from "react";
import { ExploreCarousel } from "../../../shared/anim/ExploreCarousel";
import { ComposePlayer } from "../../../shared/anim/ShapePlayers";
import { recipeById } from "../../../shared/anim/ComposeShapes";
import { CheckSequence, PickCheck, TypeCheck } from "../../../shared/components/KCheck";
import { Toned } from "../../../shared/components/colorWords";
import { HalfCirclesPlayer, HousePlayer, TowerPlayer, TwoWaysPlayer } from "../diagrams/MovingPictures";
import { ShapeCanvas, ShapeTile, SHAPE_NAMES, type ShapeKind } from "../diagrams/ShapeTile";
import {
  CompositeShape,
  LoosePiece,
  COMPOSITE_TARGET_NAME,
  COMPOSITE_PIECES_LABEL,
  COMPOSITE_FAMILY,
  COMPOSITE_PIECE,
  COMPOSITE_PAIR,
  ALL_COMPOSITES,
  TWO_PIECE,
  PIECE_PLURAL,
  outsideSides,
  type CompositeKind,
  type PieceKind,
} from "../diagrams/CompositeShape";
import { SolidTower, SOLID_NAMES, type SolidKind } from "../diagrams/SolidIcon";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { Segmented } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { composingShapesTest } from "./ComposingShapesTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";

const TRAY_KINDS: ShapeKind[] = ["square", "rectangle", "triangle", "circle"];
const ALL_SOLID_KINDS: SolidKind[] = ["cube", "cone", "cylinder", "sphere"];
/** A tower's bottom: a solid something can sit on (anim review C1-22). */
const BOTTOM_SOLIDS: SolidKind[] = ["cube", "cylinder"];

const SAME_PIECES: CompositeKind[] = ALL_COMPOSITES.filter((k) => COMPOSITE_FAMILY[k] !== "different-combo");
const DIFFERENT_COMBO: CompositeKind[] = ALL_COMPOSITES.filter((k) => COMPOSITE_FAMILY[k] === "different-combo");

const multisetEq = (a: [string, string], b: [string, string]): boolean => (a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0]);
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
const showingMe = (help: VisualHelp | undefined, step: number) => !!help && help.step === step && help.showMe;

// ============================================================================
// CHECK FOR UNDERSTANDING — mandatory gate before Practice unlocks
// ============================================================================

// Rebuilt 2026-12-02 (Step 8, built while Mr. Lee was away): one question at a
// time (KCheck), 2 of 4 typed on the number pad, a follow-up step on the right,
// "Look here" on the 2nd miss, show it on the 3rd; the two-button pick has a
// twin (trap kept, answer on the button tapped wrong).
// Round 1 (anim review): only taught shapes (the door is gone: E1-01); choices
// said in the prompt; the house is a real square (C1-19); counts shown on
// "show" only (C1-02); Q3's follow-up names no answer (E1-02); Q4's tower is
// not the Explore tower (C1-23).

const LOOK = {
  outside: { target: "u2-outside", label: "Explore: count the outside", say: "Look here. Count only the outside sides." },
  // Two DIFFERENT shapes join (anim review round 2, C2-47): CFU Q1 and Q2 point at the house.
  house: { target: "u2-house", label: "Explore: a house", say: "Look here. A square and a triangle join." },
  // CFU Q2's own line: its answer is a rectangle and a triangle, so it names no square (anim review round 3, E3-50).
  tall: { target: "u2-house", label: "Explore: two different shapes join", say: "Look here. Two different shapes join. Look at the top. Look at the bottom." },
  join: { target: "u2-join", label: "Explore: shapes join", say: "Look here. Two shapes join to make a new shape." },
  ways: { target: "u2-ways", label: "Explore: the same rectangle, 2 ways", say: "Look here. Squares make a rectangle. Triangles make the same one." },
  tower: { target: "u2-tower", label: "Explore: a tower", say: "Look here. Watch the top one come down." },
};

function ComposingShapesCheck({ onComplete }: { onComplete?: () => void }) {
  return (
    <CheckSequence
      onComplete={onComplete}
      items={[
        (done) => (
          <TypeCheck
            n={1}
            prompt={
              <>
                A square and a triangle make a house. How many outside <Toned tone="b">sides</Toned> does the house have?
              </>
            }
            answer={5}
            tone="b"
            picture={(m) => <CompositeShape kind="house-square-triangle" width={170} height={160} label="a house made of 2 shapes" outside={m === "show" || m === "done"} />}
            nudge="Count only the outside sides. Go around the house."
            why={{ 7: "The line inside is not an outside side.", 6: "Count only the outside sides.", 4: "Count the roof sides too.", 3: "Go all the way around." }}
            showText="1, 2, 3, 4, 5. The house has 5 outside sides."
            praise="Yes! 5 outside sides."
            look={LOOK.outside}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={2}
            prompt="Which two shapes make this tall house? A rectangle and a triangle? 2 rectangles? Or 2 triangles?"
            picture={<CompositeShape kind="tallhouse-rectangle-triangle" width={150} height={150} />}
            showPicture={<CompositeShape kind="tallhouse-rectangle-triangle" width={150} height={150} numbered />}
            options={[
              { id: "rt", label: "A rectangle and a triangle" },
              { id: "rr", label: "2 rectangles" },
              { id: "tt", label: "2 triangles" },
            ]}
            answer="rt"
            why={{ rr: "Look at the top part. It has 3 sides.", tt: "Look at the bottom part. It has 4 sides." }}
            showText="Part 1 is a rectangle. Part 2 is a triangle."
            praise="Yes! A rectangle and a triangle."
            look={LOOK.tall}
            onComplete={done}
          />
        ),
        (done) => (
          <TypeCheck
            n={3}
            prompt="How many triangles make this rectangle?"
            answer={4}
            tone="a"
            picture={(m) => <CompositeShape kind="rect-from-4-triangles" width={200} height={120} numbered={m === "show" || m === "done"} />}
            nudge="Count the triangles. Touch each one."
            why={{ 2: "Count again. Each square part has 2 triangles.", 3: "Count again. Touch each one." }}
            showText="1, 2, 3, 4. 4 triangles make this rectangle."
            praise="Yes! 4 triangles."
            look={LOOK.ways}
            then={[
              {
                prompt: "Ana made the second one with 2 squares. Is it the same rectangle?",
                answer: "yes",
                picture: () => (
                  <div className="control-row" style={{ gap: 12, alignItems: "center" }}>
                    <CompositeShape kind="rect-from-4-triangles" width={160} height={100} />
                    <CompositeShape kind="rect-from-squares" width={160} height={100} label="Ana's shape" />
                  </div>
                ),
                options: [
                  { id: "yes", label: "Yes" },
                  { id: "no", label: "No" },
                ],
                nudge: "Look at the outside. It is the same.",
                why: { no: "The outside is the same. Only the inside lines are new." },
                showText: "Same outside. It is the same rectangle. Ana made it a new way.",
                praise: "Yes! The same rectangle, made a new way.",
                look: LOOK.ways,
              },
            ]}
            onComplete={done}
          />
        ),
        (done) => (
          <PickCheck
            n={4}
            prompt="Look at this tower. Which solid is on top: the cone or the cube?"
            picture={<SolidTower solids={["cube", "cone"]} />}
            showPicture={<SolidTower solids={["cube", "cone"]} ringTop names />}
            options={[
              { id: "cone", label: "The cone" },
              { id: "cube", label: "The cube" },
            ]}
            answer="cone"
            why={{ cube: "The cube is on the bottom. Look at the top." }}
            showText="The cube is on the bottom. The cone is on top."
            praise="Yes! The cone is on top."
            look={LOOK.tower}
            // Twin: the same idea, the answer on the button tapped wrong (button 2).
            twin={{
              prompt: "Look at this tower. Which solid is on top: the cylinder or the sphere?",
              picture: <SolidTower solids={["cylinder", "sphere"]} />,
              showPicture: <SolidTower solids={["cylinder", "sphere"]} ringTop names />,
              options: [
                { id: "cylinder", label: "The cylinder" },
                { id: "sphere", label: "The sphere" },
              ],
              answer: "sphere",
              why: { cylinder: "The cylinder is on the bottom. Look at the top." },
              showText: "The cylinder is on the bottom. The sphere is on top.",
              praise: "Yes! The sphere is on top.",
            }}
            onComplete={done}
          />
        ),
      ]}
    />
  );
}

/**
 * Moving pictures (2026-12-02, built while Mr. Lee was away; side by side):
 * 2 triangles slide and turn into a square (its outside sides counted) | the
 * same rectangle made 2 ways (2 squares, then 2 triangles: anim review C1-18);
 * tab: a cone comes down on a cylinder.
 */
function WatchBuild() {
  return (
    <ExploreCarousel
      label="Watch"
      layout="pair"
      pairLabel="Build shapes"
      examples={[
        {
          id: "tri",
          label: "Triangles",
          spot: LOOK.join.target,
          lookFrom: 1,
          say: "2 triangles turn and slide in. They join. Count the outside sides. 2 triangles make a square.",
          render: (p) => <ComposePlayer recipe={recipeById("trianglesToSquare")} {...p} />,
        },
        {
          id: "ways",
          label: "2 ways",
          spot: LOOK.ways.target,
          // The second half: the triangles make the same rectangle (TwoWaysPlayer: 100 + step).
          lookFrom: 101,
          say: "2 squares make a rectangle. 2 triangles make the same rectangle. One rectangle, 2 ways.",
          render: (p) => <TwoWaysPlayer {...p} />,
        },
        {
          id: "house",
          label: "A house",
          spot: LOOK.house.target,
          lookFrom: 0,
          // The outside count starts at step 4 (within ~5 s of a Look here).
          moreSpots: [{ spot: LOOK.outside.target, lookFrom: 4 }],
          say: "A square and a triangle. They join. A house. Count the outside sides. 5 outside sides.",
          render: (p) => <HousePlayer {...p} />,
        },
        {
          id: "halves",
          label: "Half circles",
          spot: "u2-halfcircles",
          lookFrom: 0,
          say: "2 half circles make a circle. 4 of these parts make a circle too.",
          render: (p) => <HalfCirclesPlayer {...p} />,
        },
        {
          id: "tower",
          label: "A tower",
          spot: LOOK.tower.target,
          lookFrom: 0,
          say: "A cone comes down on a cylinder. They make a tower.",
          render: (p) => <TowerPlayer {...p} />,
        },
      ]}
    />
  );
}

/** The sandbox's targets: one per name, and every pair that can make that name counts (2 squares OR 2 triangles make a rectangle). */
const SANDBOX_TARGETS = ["rectangle", "square", "house", "tall house"] as const;
type SandboxTarget = (typeof SANDBOX_TARGETS)[number];
const madeWith = (target: SandboxTarget, a: ShapeKind, b: ShapeKind): CompositeKind | undefined =>
  TWO_PIECE.find((k) => COMPOSITE_TARGET_NAME[k] === target && multisetEq([a, b], COMPOSITE_PAIR[k]!));

/** Build a made shape from 2 pieces. Tap a shape, then tap a box (works with touch: C1-25); drag still works too. */
function ComposeSandbox() {
  const [target, setTarget] = useState<SandboxTarget>("rectangle");
  const [slot1, setSlot1] = useState<ShapeKind | null>(null);
  const [slot2, setSlot2] = useState<ShapeKind | null>(null);
  const [held, setHeld] = useState<ShapeKind | null>(null);

  useEffect(() => {
    setSlot1(null);
    setSlot2(null);
    setHeld(null);
  }, [target]);

  const filled = slot1 !== null && slot2 !== null;
  const made = filled ? madeWith(target, slot1, slot2) : undefined;
  const correct = !!made;

  const putInto = (which: 1 | 2) => {
    if (!held) return;
    if (which === 1) setSlot1(held);
    else setSlot2(held);
    setHeld(null);
  };

  const renderSlot = (which: 1 | 2) => {
    const filledKind = which === 1 ? slot1 : slot2;
    return (
      <button
        key={which}
        type="button"
        onClick={() => putInto(which)}
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => putInto(which)}
        aria-label={filledKind ? `Box ${which}: a ${SHAPE_NAMES[filledKind]}` : `Box ${which}: empty`}
        style={{
          width: 72,
          height: 72,
          border: `2px dashed ${correct ? "var(--good)" : "var(--line)"}`,
          borderRadius: "var(--radius-sm)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--card)",
          cursor: held ? "pointer" : "default",
        }}
      >
        {filledKind ? (
          <ShapeCanvas width={60} height={60} label={SHAPE_NAMES[filledKind]}>
            <ShapeTile kind={filledKind} cx={30} cy={30} size={18} />
          </ShapeCanvas>
        ) : (
          <span className="muted small">Put here</span>
        )}
      </button>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Segmented label="Build a" value={target} onChange={setTarget} options={SANDBOX_TARGETS.map((t) => ({ id: t, label: cap(t) }))} />
      <ReadAloud as="p" className="muted small">
        Tap a shape. Then tap a box. Make a {target}.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        {TRAY_KINDS.map((k) => (
          <button
            key={k}
            type="button"
            draggable
            onDragStart={() => setHeld(k)}
            onClick={() => setHeld(k)}
            aria-pressed={held === k}
            aria-label={`A ${SHAPE_NAMES[k]}`}
            style={{ background: "none", border: held === k ? "3px solid var(--ink)" : "2px solid transparent", borderRadius: 8, padding: 2, cursor: "pointer" }}
          >
            <ShapeCanvas width={56} height={56} label={SHAPE_NAMES[k]}>
              <ShapeTile kind={k} cx={28} cy={28} size={16} />
            </ShapeCanvas>
          </button>
        ))}
      </div>
      <div className="control-row" data-readaloud-part>{[1, 2].map((n) => renderSlot(n as 1 | 2))}</div>
      {filled && !correct && (
        <ReadAloud as="p" className="feedback bad" role="alert">
          Not yet. Tap a new shape. Then tap a box.
        </ReadAloud>
      )}
      {made && (
        <ReadAloud className="align-stack-wrap">
          <ReadAloud as="p" className="feedback good" role="alert">
            You made a {target}! {COMPOSITE_PIECES_LABEL[made]}.
          </ReadAloud>
          <CompositeShape kind={made} width={150} height={120} />
        </ReadAloud>
      )}
    </div>
  );
}

function SolidSandbox() {
  const [bottom, setBottom] = useState<SolidKind>("cube");
  const [top, setTop] = useState<SolidKind>("cone");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <ReadAloud as="p" className="muted small">
        Pick the bottom solid. Then pick the top one.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <Segmented label="Bottom" value={bottom} onChange={setBottom} options={BOTTOM_SOLIDS.map((k) => ({ id: k, label: SOLID_NAMES[k] }))} />
        <Segmented label="Top" value={top} onChange={setTop} options={ALL_SOLID_KINDS.map((k) => ({ id: k, label: SOLID_NAMES[k] }))} />
      </div>
      <SolidTower solids={[bottom, top]} />
      <ReadAloud as="p" className="muted small">
        A {SOLID_NAMES[top]} on a {SOLID_NAMES[bottom]}. They make a tower.
      </ReadAloud>
    </div>
  );
}

function Explore({ onIntroDone }: { onIntroDone?: () => void }) {
  const introActive = !!onIntroDone;
  const [showCheck, setShowCheck] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <WatchBuild />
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
      <ComposeSandbox />
      <SolidSandbox />
      {/* Below the picture, so students explore first, then check. */}
      {(introActive || showCheck) && <ComposingShapesCheck onComplete={onIntroDone} />}
    </div>
  );
}

// ============================================================================
// PRACTICE — one ProblemType per bucket (grade-1 English, 2026-12-02)
// Round 1 (anim review C1-16, C1-17): every kind has a typed step (how many
// pieces / how many outside sides), and no second step is always the same or
// given by the first. A miss thickens the piece lines; numbers come only on
// "Show me" (C1-02). Titles name no answer.
// ============================================================================

const PIECE_CHOICES: PieceKind[] = ["square", "triangle", "rectangle", "halfCircle"];

function samePiecesProblem(): Problem {
  const kind = pick(SAME_PIECES);
  const piece = COMPOSITE_PIECE[kind]!;
  const plural = PIECE_PLURAL[piece.kind];
  const target = COMPOSITE_TARGET_NAME[kind];
  // The round-cornered parts are shown by picture and number, never named (C2-39): count first, then a Yes/No.
  if (piece.kind === "quarterCircle") return quarterPartsProblem(kind);
  return {
    title: "Same pieces",
    bucket: "same-repeated",
    story: `Look at this ${target}. Its parts are all the same shape.`,
    visual: (done, help) => (
      <CompositeShape kind={kind} width={170} height={130} numbered={showingMe(help, 0) || showingMe(help, 1) || done >= 2} thick={pointing(help, 0) || pointing(help, 1)} />
    ),
    steps: [
      choice(
        {
          prompt: "What shape are the parts?",
          // A half circle has a curve, so counting sides doesn't name it (C3-55).
          hint: piece.kind === "halfCircle" ? "Look at one part. It is half of a circle." : "Look at one part. Count its sides.",
          showMe: `Look at the parts. They are ${plural}.`,
          explain: `${cap(plural)} make this ${target}.`,
        },
        cap(plural),
        // A square is a rectangle too, so "Rectangles" is never a wrong choice for squares (round 3).
        shuffle(PIECE_CHOICES.filter((k) => k !== piece.kind && !(piece.kind === "square" && k === "rectangle"))).slice(0, 2).map((k) => cap(PIECE_PLURAL[k]))
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many <Toned tone="a">{plural}</Toned> make it?
          </>
        ),
        hint: "Count the parts. Touch each one.",
        showMe: `Count the parts: ${Array.from({ length: piece.n }, (_, k) => k + 1).join(", ")}.`,
        explain: `${piece.n} ${plural} make this ${target}.`,
        answer: piece.n,
      },
    ],
    wrapUp: `${piece.n} ${plural} make this ${target}.`,
  };
}

/**
 * A circle from 4 equal round-cornered parts: typed count, then (C3-56, was an
 * always-No "Is each part a half circle?") how many make a half circle — 2.
 */
function quarterPartsProblem(kind: CompositeKind): Problem {
  return {
    title: "Same pieces",
    bucket: "same-repeated",
    story: "Look at this circle. Its parts are all the same shape.",
    visual: (done, help) => <CompositeShape kind={kind} width={170} height={130} numbered={showingMe(help, 0) || done >= 1} thick={pointing(help, 0) || pointing(help, 1)} />,
    steps: [
      {
        kind: "number",
        prompt: "How many parts make this circle?",
        hint: "Count the parts. Touch each one.",
        showMe: "Count the parts: 1, 2, 3, 4.",
        explain: "4 parts make this circle.",
        answer: 4,
      },
      {
        kind: "number",
        prompt: "How many of these parts make a half circle?",
        hint: "A half circle is half of the circle. Look at the top half.",
        showMe: "Look at the top half. Count the parts: 1, 2.",
        explain: "2 of these parts make a half circle.",
        answer: 2,
      },
    ],
    wrapUp: "4 of these parts make a circle. 2 of them make a half circle.",
  };
}

function differentComboProblem(): Problem {
  const kind = pick(DIFFERENT_COMBO);
  const others = shuffle(TWO_PIECE.filter((k) => k !== kind && COMPOSITE_PIECES_LABEL[k] !== COMPOSITE_PIECES_LABEL[kind]))
    .map((k) => COMPOSITE_PIECES_LABEL[k])
    .filter((l, i, a) => a.indexOf(l) === i)
    .slice(0, 2);
  const target = COMPOSITE_TARGET_NAME[kind];
  const sides = outsideSides(kind);
  return {
    title: "Mixed pieces",
    bucket: "different-combo",
    story: `Look at this ${target}. 2 shapes make it.`,
    visual: (done, help) => (
      <CompositeShape
        kind={kind}
        width={170}
        height={140}
        numbered={showingMe(help, 0) || done >= 1}
        thick={pointing(help, 0)}
        outside={showingMe(help, 1) || done >= 2}
      />
    ),
    steps: [
      choice(
        {
          prompt: `Which two shapes make this ${target}?`,
          hint: "Look at the line inside. It shows the 2 parts.",
          showMe: `Look at part 1 and part 2. ${COMPOSITE_PIECES_LABEL[kind]}.`,
          explain: `${COMPOSITE_PIECES_LABEL[kind]} make this ${target}.`,
        },
        COMPOSITE_PIECES_LABEL[kind],
        others
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many outside <Toned tone="b">sides</Toned> does the {target} have?
          </>
        ),
        hint: "Count only the outside sides. Go all the way around.",
        showMe: `Count the outside sides: ${Array.from({ length: sides }, (_, k) => k + 1).join(", ")}.`,
        explain: `The ${target} has ${sides} outside sides.`,
        answer: sides,
      },
    ],
    wrapUp: `${COMPOSITE_PIECES_LABEL[kind]} make this ${target}. It has ${sides} outside sides.`,
  };
}

/** Pairs that can NOT make a made shape (a "No" for "Can these 2 shapes make it?"). */
function noPair(kind: CompositeKind): [PieceKind | "circle", PieceKind | "circle"] {
  const t = COMPOSITE_TARGET_NAME[kind];
  if (t === "rectangle") return pick([["square", "triangle"], ["circle", "square"]] as [PieceKind | "circle", PieceKind | "circle"][]);
  if (t === "square") return pick([["rectangle", "triangle"], ["circle", "triangle"]] as [PieceKind | "circle", PieceKind | "circle"][]);
  return pick([["square", "square"], ["circle", "triangle"]] as [PieceKind | "circle", PieceKind | "circle"][]);
}

function decomposeProblem(): Problem {
  const kind = pick(TWO_PIECE);
  const yes = Math.random() < 0.5;
  const pair = yes ? COMPOSITE_PAIR[kind]! : noPair(kind);
  // The long rectangle is made of LONG triangles: draw those, not the square-corner ones (C2-42a).
  const loose = (p: PieceKind | "circle") => (kind === "rect-from-triangles" && p === "triangle" ? "wideTriangle" : p);
  const target = COMPOSITE_TARGET_NAME[kind];
  const sides = outsideSides(kind);
  return {
    title: "Can they make it?",
    bucket: "decompose",
    story: `Here is a ${target}. Here are 2 shapes.`,
    visual: (done, help) => (
      <div className="control-row" style={{ gap: 14, alignItems: "center" }}>
        <CompositeShape kind={kind} width={170} height={130} noInside={done < 1 && !showingMe(help, 0)} numbered={done >= 1 || showingMe(help, 0)} outside={showingMe(help, 1) || done >= 2} />
        <div style={{ display: "flex", gap: 6 }}>
          <LoosePiece kind={loose(pair[0])} />
          <LoosePiece kind={loose(pair[1])} />
        </div>
      </div>
    ),
    steps: [
      choice(
        {
          prompt: `Can these 2 shapes make the ${target}?`,
          hint: "Look at the 2 shapes. Can they fill it with no gaps?",
          showMe: `${COMPOSITE_PIECES_LABEL[kind]} make the ${target}.`,
          explain: yes ? `Yes. ${COMPOSITE_PIECES_LABEL[kind]} make the ${target}.` : `No. ${COMPOSITE_PIECES_LABEL[kind]} make the ${target}.`,
        },
        yes ? "Yes" : "No",
        [yes ? "No" : "Yes"]
      ),
      {
        kind: "number",
        prompt: (
          <>
            How many outside <Toned tone="b">sides</Toned> does the {target} have?
          </>
        ),
        hint: "Count only the outside sides. Go all the way around.",
        showMe: `Count the outside sides: ${Array.from({ length: sides }, (_, k) => k + 1).join(", ")}.`,
        explain: `The ${target} has ${sides} outside sides.`,
        answer: sides,
      },
    ],
    wrapUp: `${COMPOSITE_PIECES_LABEL[kind]} make the ${target}. It has ${sides} outside sides.`,
  };
}

/**
 * A tower of 2 or 3 solids (anim review round 2, C2-41: a typed step). The
 * bottom one or two are a cube or cylinder (C1-22); the top is any other solid.
 */
function solidTowerProblem(): Problem {
  const n = Math.random() < 0.5 ? 2 : 3;
  const bottoms: SolidKind[] = Array.from({ length: n - 1 }, () => pick(BOTTOM_SOLIDS));
  const under = bottoms[bottoms.length - 1];
  const top = pick(ALL_SOLID_KINDS.filter((k) => k !== under));
  const solids = [...bottoms, top];
  return {
    title: "Towers",
    bucket: "3d",
    story: "Some solids make this tower.",
    // A miss rings the top solid; Show me writes "top" and "bottom" beside them (C1-21).
    // Count help (C3-57): a miss outlines each solid; Show me numbers them from the bottom.
    visual: (_done, help) => (
      <SolidTower solids={solids} height={n === 3 ? 200 : 150} ringTop={pointing(help, 1)} names={showingMe(help, 1)} outlined={pointing(help, 0)} numbers={showingMe(help, 0)} label={`a tower of ${n} solids`} />
    ),
    steps: [
      {
        kind: "number",
        prompt: "How many solids make this tower?",
        hint: "Count the solids. Start at the bottom.",
        showMe: `Count them from the bottom: ${Array.from({ length: n }, (_, k) => k + 1).join(", ")}.`,
        explain: `${n} solids make this tower.`,
        answer: n,
      },
      choice(
        {
          prompt: "Which solid is on top?",
          hint: "Look at the top part.",
          showMe: `The top one is a ${SOLID_NAMES[top]}.`,
          explain: `A ${SOLID_NAMES[top]} is on top.`,
        },
        `A ${SOLID_NAMES[top]}`,
        shuffle(ALL_SOLID_KINDS.filter((k) => k !== top)).slice(0, 2).map((k) => `A ${SOLID_NAMES[k]}`)
      ),
    ],
    wrapUp: `${n} solids make the tower. A ${SOLID_NAMES[top]} is on top.`,
  };
}

/** Static snapshot for the cover page's preview carousel. */
function Preview() {
  return <CompositeShape kind="house-square-triangle" width={130} height={120} />;
}

export const composingShapes: Unit = {
  id: "composingShapes",
  title: "Build Shapes",
  goal: "Join shapes to make a new shape. Take a shape apart.",
  standard: "1.G.2",
  keyIdea: (
    <>
      <p>Shapes join to make a new shape. 2 squares make a rectangle.</p>
      <p>You can make a shape in 2 ways. 2 triangles make the same rectangle.</p>
      <p>2 half circles make a circle.</p>
    </>
  ),
  Explore,
  preview: Preview,
  requiresIntro: true,
  problems: [
    { label: "Same pieces", make: samePiecesProblem, buckets: ["same-repeated"] },
    { label: "Mixed pieces", make: differentComboProblem, buckets: ["different-combo"] },
    { label: "Can they make it?", make: decomposeProblem, buckets: ["decompose"] },
    { label: "Towers", make: solidTowerProblem, buckets: ["3d"] },
  ],
  requiredBuckets: ["same-repeated", "different-combo", "decompose", "3d"],
  test: composingShapesTest,
};
