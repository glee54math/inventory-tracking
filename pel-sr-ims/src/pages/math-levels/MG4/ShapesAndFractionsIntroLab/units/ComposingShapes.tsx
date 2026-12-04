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
  buildMatch,
  type BuildPair,
  type CompositeKind,
  type PieceKind,
} from "../diagrams/CompositeShape";
export { buildMatch };
import { SolidTower, SOLID_NAMES, type SolidKind } from "../diagrams/SolidIcon";
import { pick, shuffle } from "../../../shared/lib/math";
import { choice, customStep, pointing, type Problem, type VisualHelp } from "../../../shared/engine/types";
import { countAlongMs } from "../../../shared/anim/shapeCountAlong";
import { Segmented } from "../../../shared/engine/controls";
import type { Unit } from "../../../shared/units/types";
import { composingShapesTest } from "./ComposingShapesTest";
import { ReadAloud } from "../../../shared/tts/ReadAloud";

const TRAY_KINDS: ShapeKind[] = ["square", "rectangle", "triangle", "circle"];
// The rectangular prism joins the solids (round 1 review C1-13, Mr. Lee 2026-12-03).
const ALL_SOLID_KINDS: SolidKind[] = ["cube", "cone", "cylinder", "sphere", "prism"];
/** A tower's bottom: a solid something can sit on (anim review C1-22). */
const BOTTOM_SOLIDS: SolidKind[] = ["cube", "cylinder", "prism"];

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
  join: { target: "u2-join", label: "Explore: shapes join", say: "Look here. 2 shapes join to make a new shape." },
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
            picture={(m) => <CompositeShape kind="house-square-triangle" width={170} height={160} label="a house made of 2 shapes" outside={m === "show" || m === "done"} countAlong={m === "show"} />}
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
            prompt="Which 2 shapes make this tall house?"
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
            picture={(m) => <CompositeShape kind="rect-from-4-triangles" width={200} height={120} numbered={m === "show" || m === "done"} countAlong={m === "show"} />}
            nudge="Count the triangles. Touch each one."
            why={{ 2: "Count again. There are more than 2.", 3: "Count again. Touch each one." }}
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
            prompt="Look at this tower. Which solid is on top?"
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
              prompt: "Look at this tower. Which solid is on top?",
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
 * tab: a cone comes down on a rectangular prism (round 2 review C2-02 / E2-25).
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
          // CFU Q1's "Look here" (round 1 review C1-10): the squares' rectangle closes (step 3) and its
          // 4 outside sides are counted. It teaches "only the outside" without the house's 5.
          moreSpots: [{ spot: LOOK.outside.target, lookFrom: 3 }],
          say: "2 squares make a rectangle. 2 triangles make the same rectangle. One rectangle, 2 ways.",
          render: (p) => <TwoWaysPlayer {...p} />,
        },
        {
          id: "house",
          label: "A house",
          spot: LOOK.house.target,
          lookFrom: 0,
          say: "A square and a triangle. They join. A house. Count the outside sides. 5 outside sides.",
          render: (p) => <HousePlayer {...p} />,
        },
        {
          id: "halves",
          label: "Half circles",
          spot: "u2-halfcircles",
          lookFrom: 0,
          say: "2 half circles make a circle. 4 of these parts make a circle too. 2 of these parts make a half circle.",
          render: (p) => <HalfCirclesPlayer {...p} />,
        },
        {
          id: "tower",
          label: "A tower",
          spot: LOOK.tower.target,
          lookFrom: 0,
          say: "A rectangular prism. A cone comes down on it. They make a tower.",
          render: (p) => <TowerPlayer {...p} />,
        },
      ]}
    />
  );
}

/** The sandbox's targets: one per name, and every pair that can make that name counts (2 squares OR 2 triangles make a rectangle). */
const SANDBOX_TARGETS = ["rectangle", "square", "house", "tall house"] as const;
type SandboxTarget = (typeof SANDBOX_TARGETS)[number];
// Round 3 review C3-04: the house also takes a rectangle body (a square is a rectangle too), as Practice's build does.
const madeWith = (target: SandboxTarget, a: ShapeKind, b: ShapeKind): CompositeKind | undefined =>
  target === "house"
    ? buildMatch("house-square-triangle", a, b)
    : TWO_PIECE.find((k) => COMPOSITE_TARGET_NAME[k] === target && multisetEq([a, b], COMPOSITE_PAIR[k]!));

/**
 * The tray of shapes and the 2 boxes: tap a shape, then tap a box (works with
 * touch: C1-25); drag still works too. Shared by the Explore sandbox and the
 * Practice build step (round 1 review C1-06).
 */
function TrayAndBoxes({ slots, held, onHold, onPut, good }: { slots: (ShapeKind | null)[]; held: ShapeKind | null; onHold: (k: ShapeKind) => void; onPut: (box: number) => void; good: boolean }) {
  return (
    <>
      <div className="control-row" data-readaloud-part>
        {TRAY_KINDS.map((k) => (
          <button
            key={k}
            type="button"
            draggable
            onDragStart={() => onHold(k)}
            onClick={() => onHold(k)}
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
      <div className="control-row" data-readaloud-part>
        {slots.map((filledKind, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onPut(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onPut(i)}
            aria-label={filledKind ? `Box ${i + 1}: a ${SHAPE_NAMES[filledKind]}` : `Box ${i + 1}: empty`}
            style={{
              width: 72,
              height: 72,
              border: `2px dashed ${good ? "var(--good)" : "var(--line)"}`,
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
        ))}
      </div>
    </>
  );
}

/** Build a made shape from 2 pieces (Explore: free play, no grade). */
function ComposeSandbox() {
  const [target, setTarget] = useState<SandboxTarget>("rectangle");
  const [slots, setSlots] = useState<(ShapeKind | null)[]>([null, null]);
  const [held, setHeld] = useState<ShapeKind | null>(null);

  useEffect(() => {
    setSlots([null, null]);
    setHeld(null);
  }, [target]);

  const [slot1, slot2] = slots;
  const filled = slot1 !== null && slot2 !== null;
  const made = filled ? madeWith(target, slot1, slot2) : undefined;
  const correct = !!made;

  const putInto = (box: number) => {
    if (!held) return;
    setSlots((old) => old.map((k, i) => (i === box ? held : k)));
    setHeld(null);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Segmented label="Build a" value={target} onChange={setTarget} options={SANDBOX_TARGETS.map((t) => ({ id: t, label: cap(t) }))} />
      <ReadAloud as="p" className="muted small">
        Tap a shape. Then tap a box. Make a {target}.
      </ReadAloud>
      <TrayAndBoxes slots={slots} held={held} onHold={setHeld} onPut={putInto} good={correct} />
      {filled && !correct && (
        <ReadAloud as="p" className="feedback bad" role="alert">
          Not yet. Tap a new shape. Then tap a box.
        </ReadAloud>
      )}
      {made && (
        <ReadAloud className="align-stack-wrap">
          <ReadAloud as="p" className="feedback good" role="alert">
            You made a {target}! {pairLabel([slot1!, slot2!])}.
          </ReadAloud>
          <CompositeShape kind={made} width={150} height={120} />
        </ReadAloud>
      )}
    </div>
  );
}

function SolidSandbox() {
  const [bottom, setBottom] = useState<SolidKind>("prism"); // round 2 review E2-25: opens on the new solid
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

// ---------------------------------------------------------------------------
// The build step (round 1 review C1-06, Mr. Lee 2026-12-03): "Same parts" and
// "Different parts" start with a graded build from the sandbox's builder:
// the outline is drawn with no inside lines, the student taps a shape, then a
// box. Round 2 review C2-01: EVERY pair that really fills the outline counts,
// under the lab's rule that a square is a rectangle too (C1-08):
//   any rectangle or square outline: 2 triangles (corner to corner), 2 rectangles;
//   the long rectangles (2:1, 3:1, 4:1): a square + a rectangle;
//   the 2:1 rectangle: 2 squares; a square outline: never 2 squares;
//   the house: a square or a rectangle body; the tall house: only a rectangle body.
// After the build the picture keeps the TARGET's outline (never switches to
// another made shape); it shows the student's own parts when that drawing exists.
// ---------------------------------------------------------------------------

type Pair = BuildPair;
/** "2 triangles" / "A square and a rectangle". */
const pairLabel = ([a, b]: Pair) => (a === b ? `2 ${SHAPE_NAMES[a]}s` : `A ${SHAPE_NAMES[a]} and a ${SHAPE_NAMES[b]}`);
/** Does this pair differ from the target's own 2 parts? */
const otherPair = (target: CompositeKind, p: Pair) => !COMPOSITE_PAIR[target] || !multisetEq(p, COMPOSITE_PAIR[target]!);
/** What the student built, kept between the build step and the lines after it. */
interface BuildRecord {
  drawn: CompositeKind | null;
  pair: Pair | null;
}
/**
 * Read at render time, after the build: "You made it!" plus, for another true pair, "(pair) make it too."
 * Round 3 review C3-03: before any build (Show me prints this line too) it says nothing, never praise.
 */
function BuiltLine({ rec, target }: { rec: BuildRecord; target: CompositeKind }) {
  if (!rec.pair) return null;
  const extra = otherPair(target, rec.pair) ? ` ${pairLabel(rec.pair)} make it too.` : "";
  return <>{`You made it!${extra}`}</>;
}

const lower = (t: string) => t[0].toLowerCase() + t.slice(1);
/**
 * The build problems' wrap-up (round 3 review C3-01, C3-02 / E3-34): it names the pair the student
 * built and says "same" / "different" only when that is true. When the picture shows other parts
 * than the ones built (no drawing exists for that pair), it says so: "2 triangles make it too. This
 * one has 2 rectangles." so the screen never names parts that are not drawn.
 */
function BuildWrap({ rec, kind, outside }: { rec: BuildRecord; kind: CompositeKind; outside?: number }) {
  const target = COMPOSITE_TARGET_NAME[kind];
  const drawn = rec.drawn ?? kind;
  const drawnPair = COMPOSITE_PAIR[drawn] as Pair;
  const pair = rec.pair ?? drawnPair;
  const sides = outside ? ` It has ${outside} outside sides.` : "";
  if (!multisetEq(pair, drawnPair)) return <>{`${pairLabel(pair)} make it too. This one has ${lower(pairLabel(drawnPair))}.${sides}`}</>;
  const kindLine = pair[0] === pair[1] ? " Both parts are the same shape." : " They are different shapes.";
  return <>{`${pairLabel(pair)} make this ${target}.${kindLine}${sides}`}</>;
}

/** The graded build: a wrong pair is a wrong try ("Not yet. These 2 do not fit."); changing a box clears it. */
function PieceBuilder({ target, rec, onDone, onWrong, onEdit }: { target: CompositeKind; rec: BuildRecord; onDone: () => void; onWrong: (reason?: string) => void; onEdit: () => void }) {
  const [slots, setSlots] = useState<(ShapeKind | null)[]>([null, null]);
  const [held, setHeld] = useState<ShapeKind | null>(null);
  const [made, setMade] = useState(false);
  const putInto = (box: number) => {
    if (!held || made) return;
    const next = slots.map((k, i) => (i === box ? held : k));
    setSlots(next);
    setHeld(null);
    onEdit();
    if (next[0] && next[1]) {
      const k = buildMatch(target, next[0], next[1]);
      if (k) {
        setMade(true);
        rec.drawn = k;
        rec.pair = [next[0], next[1]];
        onDone();
      } else onWrong("Not yet. These 2 do not fit.");
    }
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <TrayAndBoxes slots={slots} held={held} onHold={(k) => !made && setHeld(k)} onPut={putInto} good={made} />
    </div>
  );
}

/**
 * Step 1 of "Same parts" / "Different parts": build the pictured shape. The
 * picture (`buildPicture`) shows the outline; a miss draws its inside line
 * dashed; Show me shows the parts, numbered one by one.
 */
function buildStep(target: CompositeKind, rec: BuildRecord) {
  const name = COMPOSITE_TARGET_NAME[target];
  return customStep(
    {
      prompt: `Make this ${name}. Tap a shape, then a box.`,
      // Round 2 review E2-32: a statement, and "big shape" for the outline.
      hint: "Look at the big shape. Find 2 shapes that fill it.",
      // Round 3 review C3-03: Show me says what it shows.
      showMe: `Watch. ${COMPOSITE_PIECES_LABEL[target]} make the ${name}. Count the parts: 1, 2.`,
      explain: <BuiltLine rec={rec} target={target} />,
      showMeHoldMs: countAlongMs(2),
    },
    (onDone, onWrong, onEdit) => <PieceBuilder target={target} rec={rec} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
    // Show me prints "The answer is …": name the parts, not "Made" (round 3 review C3-03).
    lower(COMPOSITE_PIECES_LABEL[target])
  );
}

/** The build problems' picture before the build is done (or on its Show me). */
function buildPicture(target: CompositeKind, help: VisualHelp | undefined) {
  if (showingMe(help, 0)) return <CompositeShape kind={target} width={170} height={130} numbered countAlong label="the shape to make, with its parts" />;
  return <CompositeShape kind={target} width={170} height={130} noInside dashInside={pointing(help, 0)} label="the shape to make" />;
}

/** "Same parts": a build when the made shape has 2 parts; otherwise (3 or 4 parts, curved parts) name the parts, then count them. */
function samePiecesProblem(): Problem {
  const kind = pick(SAME_PIECES);
  if (TWO_PIECE.includes(kind)) return sameBuildProblem(kind);
  const piece = COMPOSITE_PIECE[kind]!;
  const plural = PIECE_PLURAL[piece.kind];
  const target = COMPOSITE_TARGET_NAME[kind];
  // The round-cornered parts are shown by picture and number, never named (C2-39): count first, then a Yes/No.
  if (piece.kind === "quarterCircle") return quarterPartsProblem(kind);
  return {
    title: "Same parts",
    bucket: "same-repeated",
    story: `Look at this ${target}. Its parts are all the same shape.`,
    visual: (done, help) => (
      <CompositeShape
        kind={kind}
        width={170}
        height={130}
        numbered={showingMe(help, 0) || showingMe(help, 1) || done >= 2}
        countAlong={showingMe(help, 1)}
        thick={pointing(help, 0) || pointing(help, 1)}
      />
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
        showMeHoldMs: countAlongMs(piece.n),
      },
    ],
    wrapUp: `${piece.n} ${plural} make this ${target}.`,
  };
}

/** "Same parts", 2 parts: build it (C1-06), then count its parts. */
function sameBuildProblem(kind: CompositeKind): Problem {
  const target = COMPOSITE_TARGET_NAME[kind];
  const rec: BuildRecord = { drawn: null, pair: null };
  return {
    title: "Same parts",
    bucket: "same-repeated",
    // Round 3 review C3-02 / E3-34: the story does not limit the pair (every true fit counts, C2-01);
    // the wrap-up names what was built. No "2": step 2 asks the count.
    story: `Look at this ${target}. You will build it.`,
    visual: (done, help) =>
      done < 1 || showingMe(help, 0) ? (
        buildPicture(kind, help)
      ) : (
        <CompositeShape kind={rec.drawn ?? kind} width={170} height={130} numbered={showingMe(help, 1) || done >= 2} countAlong={showingMe(help, 1)} thick={pointing(help, 1)} />
      ),
    steps: [
      buildStep(kind, rec),
      // The typed count stays (Mr. Lee 2026-12-03).
      {
        kind: "number",
        prompt: "How many parts make it?",
        hint: "Count the parts. Touch each one.",
        showMe: "Count the parts: 1, 2.",
        explain: `2 parts make this ${target}.`,
        answer: 2,
        showMeHoldMs: countAlongMs(2),
      },
    ],
    wrapUp: <BuildWrap rec={rec} kind={kind} />,
  };
}

/**
 * A circle from 4 equal round-cornered parts: typed count, then (C3-56, was an
 * always-No "Is each part a half circle?") how many make a half circle — 2.
 * Round 1 review C1-09: a miss rings the top half; Show me numbers only its 2 parts, 1 and 2.
 */
function quarterPartsProblem(kind: CompositeKind): Problem {
  // The circle's parts: 0 top right, 1 bottom right, 2 bottom left, 3 top left. The top half is 3 and 0.
  const TOP: number[] = [3, 0];
  return {
    title: "Same parts",
    bucket: "same-repeated",
    story: "Look at this circle. Its parts are all the same shape.",
    visual: (done, help) => {
      const showTop = showingMe(help, 1) || done >= 2;
      return (
        <CompositeShape
          kind={kind}
          width={170}
          height={130}
          numbered={showingMe(help, 0) || (done >= 1 && !pointing(help, 1) && !showTop)}
          countAlong={showingMe(help, 0) || showingMe(help, 1)}
          numberOnly={showTop ? TOP : undefined}
          ringPieces={pointing(help, 1) || showTop ? TOP : undefined}
          thick={pointing(help, 0)}
        />
      );
    },
    steps: [
      {
        kind: "number",
        prompt: "How many parts make this circle?",
        hint: "Count the parts. Touch each one.",
        showMe: "Count the parts: 1, 2, 3, 4.",
        explain: "4 parts make this circle.",
        answer: 4,
        showMeHoldMs: countAlongMs(4),
      },
      {
        kind: "number",
        prompt: "How many of these parts make a half circle?",
        hint: "A half circle is half of the circle. Look at the top half.",
        showMe: "Look at the top half. Count its parts: 1, 2.",
        explain: "2 of these parts make a half circle.",
        answer: 2,
        showMeHoldMs: countAlongMs(2),
      },
    ],
    wrapUp: "4 of these parts make a circle. 2 of them make a half circle.",
  };
}

/** "Different parts": build the house / tall house / long rectangle (C1-06), then count its outside sides. */
function differentComboProblem(): Problem {
  const kind = pick(DIFFERENT_COMBO);
  const target = COMPOSITE_TARGET_NAME[kind];
  const rec: BuildRecord = { drawn: null, pair: null };
  // Both houses have 5 outside sides, so the count is right whichever body was used.
  const sides = outsideSides(kind);
  return {
    title: "Different parts",
    bucket: "different-combo",
    // Round 3 review C3-02 / E3-34: the story does not limit the pair; the wrap-up names what was built.
    story: `Look at this ${target}. You will build it with 2 shapes.`,
    visual: (done, help) =>
      done < 1 || showingMe(help, 0) ? (
        buildPicture(kind, help)
      ) : (
        <CompositeShape kind={rec.drawn ?? kind} width={170} height={130} outside={showingMe(help, 1) || done >= 2} countAlong={showingMe(help, 1)} thick={pointing(help, 1) && !showingMe(help, 1)} />
      ),
    steps: [
      buildStep(kind, rec),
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
        showMeHoldMs: countAlongMs(sides),
      },
    ],
    wrapUp: <BuildWrap rec={rec} kind={kind} outside={sides} />,
  };
}

/**
 * "2 ways" (round 1 review C1-07, Mr. Lee 2026-12-03): two made shapes side by
 * side. Half the time the same outline made a new way (Yes), half the time a
 * different outline (No; round 2 review C2-03, was 2 in 3 Yes). Then a typed count of the second one's parts. A
 * miss lays the first one's outline over the second (as the "2 ways" Watch does).
 */
const TWO_WAYS_GROUPS: { name: string; same: CompositeKind[]; other: CompositeKind[] }[] = [
  { name: "rectangle", same: ["rect-from-squares", "rect-from-triangles", "rect-from-4-triangles"], other: ["rect-from-3-squares", "rect-from-square-rectangle", "rect-from-rectangles"] },
  { name: "square", same: ["square-from-triangles", "square-from-rectangles", "square-from-4-squares"], other: ["rect-from-squares", "rect-from-4-triangles"] },
];
function twoWaysProblem(): Problem {
  const g = pick(TWO_WAYS_GROUPS);
  const same = Math.random() < 0.5;
  const first = pick(g.same);
  const second = same ? pick(g.same.filter((k) => k !== first)) : pick(g.other);
  const n = build2Count(second);
  const W = 150;
  const H = 96;
  const tag = (t: string) => (
    <ReadAloud as="p" className="muted small" style={{ margin: 0 }}>
      {t}
    </ReadAloud>
  );
  return {
    // The kind is "2 ways"; the title has no "2", which the typed count often is.
    title: "Is it the same?",
    bucket: "two-ways",
    story: `Look at Ana's shapes. The first one is a ${g.name}.`,
    visual: (done, help) => (
      <div className="control-row" style={{ gap: 12, alignItems: "flex-end" }} data-readaloud-part>
        <div style={{ textAlign: "center" }}>
          <CompositeShape kind={first} width={W} height={H} label="the first shape" />
          {tag("First")}
        </div>
        <div style={{ textAlign: "center" }}>
          <CompositeShape
            kind={second}
            width={W}
            height={H}
            label="the second shape"
            ghost={pointing(help, 0) ? first : undefined}
            numbered={showingMe(help, 1) || done >= 2}
            countAlong={showingMe(help, 1)}
            thick={pointing(help, 1) && !showingMe(help, 1)}
          />
          {tag("Second")}
        </div>
      </div>
    ),
    steps: [
      choice(
        {
          prompt: `Is the second one the same ${g.name}?`,
          hint: "Look at the outside, not the lines inside.",
          // Round 2 review E2-27: in the square group the other shape is a rectangle, so name it.
          explain: same
            ? `Yes. The same outside. It is the same ${g.name}, made a new way.`
            : g.name === "square"
              ? "No. The outside is not the same. The second one is a rectangle."
              : "No. The outside is not the same. It is a different rectangle.",
        },
        same ? "Yes" : "No",
        [same ? "No" : "Yes"]
      ),
      {
        kind: "number",
        prompt: "How many parts make the second one?",
        hint: "Count the parts of the second one. Touch each one.",
        showMe: `Count the parts: ${Array.from({ length: n }, (_, k) => k + 1).join(", ")}.`,
        explain: `${n} parts make the second one.`,
        answer: n,
        showMeHoldMs: countAlongMs(n),
      },
    ],
    wrapUp: same
      ? `The same ${g.name}, made 2 ways. The second one has ${n} parts.`
      : g.name === "square"
        ? `The second one is a rectangle, not a square. It has ${n} parts.`
        : `A different rectangle. The second one has ${n} parts.`,
  };
}
/** How many parts a made shape has. */
const build2Count = (k: CompositeKind) => COMPOSITE_PIECE[k]?.n ?? 2;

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
  const label = COMPOSITE_PIECES_LABEL[kind];
  return {
    title: "Can they make it?",
    bucket: "decompose",
    story: `Here is a ${target}. Here are 2 shapes.`,
    // A wrong tap draws the inside line dashed with the 2 parts lightly numbered, so the miss teaches
    // (round 1 review C1-18); Show me on the count numbers the outside sides one by one (C1-17).
    visual: (done, help) => (
      <div className="control-row" style={{ gap: 14, alignItems: "center" }}>
        <CompositeShape
          kind={kind}
          width={170}
          height={130}
          noInside={done < 1 && !showingMe(help, 0)}
          dashInside={done < 1 && pointing(help, 0)}
          numbered={done >= 1 || showingMe(help, 0)}
          outside={showingMe(help, 1) || done >= 2}
          countAlong={showingMe(help, 1)}
        />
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
          hint: "Put them on the shape. Look for gaps.",
          // "No." first names the 2 shapes on screen, then the pair that works (round 1 review E1-11).
          showMe: yes ? `${label} make the ${target}.` : `These 2 do not fit. ${label} make the ${target}.`,
          explain: yes ? `Yes. ${label} make the ${target}.` : `No. These 2 do not fit. ${label} make the ${target}.`,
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
        showMeHoldMs: countAlongMs(sides),
      },
    ],
    wrapUp: `${label} make the ${target}. It has ${sides} outside sides.`,
  };
}

/** The graded tower build (round 1 review C1-06): tap the bottom solid, then the next one up. Each tap is checked. */
function TowerBuilder({ target, onDone, onWrong, onEdit }: { target: SolidKind[]; onDone: () => void; onWrong: (reason?: string) => void; onEdit: () => void }) {
  const [built, setBuilt] = useState<SolidKind[]>([]);
  const finished = built.length === target.length;
  const tap = (k: SolidKind) => {
    if (finished) return;
    onEdit();
    if (k !== target[built.length]) {
      onWrong(built.length === 0 ? "Not yet. Look at the bottom one." : "Not yet. Look at the next one up.");
      return;
    }
    const next = [...built, k];
    setBuilt(next);
    if (next.length === target.length) onDone();
  };
  return (
    <div className="control-row" style={{ gap: 14, alignItems: "flex-end", flexWrap: "wrap" }}>
      <div className="control-row" data-readaloud-part style={{ flexWrap: "wrap" }}>
        {ALL_SOLID_KINDS.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => tap(k)}
            aria-label={`A ${SOLID_NAMES[k]}`}
            style={{ background: "none", border: "2px solid var(--line)", borderRadius: 8, padding: 2, cursor: "pointer" }}
          >
            <SolidTower solids={[k]} width={56} height={52} label={SOLID_NAMES[k]} />
          </button>
        ))}
      </div>
      <div style={{ minWidth: 90, minHeight: 90, border: "2px dashed var(--line)", borderRadius: "var(--radius-sm)", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
        {built.length > 0 ? <SolidTower solids={built} width={90} height={built.length * 45} label="your tower" /> : <span className="muted small">Your tower</span>}
      </div>
    </div>
  );
}

/**
 * A tower of 2 or 3 solids (anim review round 2, C2-41: a typed step). The
 * bottom one or two are a cube, cylinder or rectangular prism (C1-22, C1-13);
 * the top is any other solid. Round 1 review C1-06: then build the same tower.
 */
function solidTowerProblem(): Problem {
  const n = Math.random() < 0.5 ? 2 : 3;
  const bottoms: SolidKind[] = Array.from({ length: n - 1 }, () => pick(BOTTOM_SOLIDS));
  const under = bottoms[bottoms.length - 1];
  const top = pick(ALL_SOLID_KINDS.filter((k) => k !== under));
  const solids = [...bottoms, top];
  const order = solids.map((k) => `the ${SOLID_NAMES[k]}`).join(", then ");
  return {
    title: "Towers",
    bucket: "3d",
    story: "Some solids make this tower.",
    // A miss rings the top solid; Show me writes "top" and "bottom" beside them (C1-21).
    // Count help (C3-57): a miss outlines each solid; Show me numbers them from the bottom.
    visual: (_done, help) => (
      <SolidTower
        solids={solids}
        height={n === 3 ? 200 : 150}
        ringTop={pointing(help, 1)}
        names={showingMe(help, 1)}
        outlined={pointing(help, 0) || pointing(help, 2)}
        numbers={showingMe(help, 0) || showingMe(help, 2)}
        label={`a tower of ${n} solids`}
      />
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
      customStep(
        {
          prompt: "Build this tower. Tap the bottom solid first.",
          hint: "Start at the bottom. Then go up.",
          showMe: `Tap ${order}.`,
          // Round 3 review C3-03: Show me prints this line and "The answer is …", so no praise and no "Built".
          explain: "Bottom first, then up. That makes this tower.",
        },
        (onDone, onWrong, onEdit) => <TowerBuilder target={solids} onDone={onDone} onWrong={onWrong} onEdit={onEdit} />,
        order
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
    // "Same parts" / "Different parts": one word for one idea (round 1 review E1-10).
    { label: "Same parts", make: samePiecesProblem, buckets: ["same-repeated"] },
    { label: "Different parts", make: differentComboProblem, buckets: ["different-combo"] },
    // The CFU's "the same rectangle, 2 ways" trap gets its own kind (round 1 review C1-07).
    { label: "2 ways", make: twoWaysProblem, buckets: ["two-ways"] },
    { label: "Can they make it?", make: decomposeProblem, buckets: ["decompose"] },
    { label: "Towers", make: solidTowerProblem, buckets: ["3d"] },
  ],
  requiredBuckets: ["same-repeated", "different-combo", "two-ways", "decompose", "3d"],
  test: composingShapesTest,
};
