import { useLayoutEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { Scene, type SnapOpts } from "../../shared/anim/StepFrameKit";
import type { Frame } from "../../shared/anim/BlockFramePlayer";
import { Still } from "../../shared/anim/StepCheck";
import { StepCarousel, badgeStyle, frameStageSize, itemStyle, listStyle, type StepExample } from "../../shared/anim/StepFramePlayer";
import type { ChoiceStep, NumberStep, Step } from "../../shared/engine/types";
import { AngleNode, type AngleNodeProps } from "./diagrams/AngleNode";

/*
 * MG8 Angles & Protractor kit (rebuilt 2026-12-17). Shared by the units, their
 * Tests and the Module Test (a third module, so a unit and its Test never import
 * each other). The Check / Practice picture helpers come from MG7 Multiplying
 * Bigger Numbers' mbKit (checkPic, planVisual, hold, num, yesNo, YN, claimRight),
 * as MG8 Factors does.
 */

export { checkPic, planVisual, hold, num, yesNo, YN, claimRight, tagQ, distinctQ } from "../../MG7/MultiplyByOneDigitLab/mbKit";

/**
 * A Watch / Check picture built step by step: one AngleNode on a Scene stage; each
 * `snap` changes its props (rays turn, wedges grow, the protractor slides) and records
 * one step with its caption.
 */
export class AngleScene {
  private sc: Scene;
  p: AngleNodeProps;
  constructor(base: AngleNodeProps) {
    const z = base.zoom ?? 1;
    this.sc = new Scene(Math.round(base.w * z), Math.round(base.h * z));
    this.p = base;
  }
  get frames(): Frame[] {
    return this.sc.frames;
  }
  /** Change the picture (patch) and record a step. Returns its index. */
  snap(cap: ReactNode, patch: Partial<AngleNodeProps> = {}, o: SnapOpts = {}): number {
    this.p = { ...this.p, ...patch };
    const W = Math.round(this.p.w * (this.p.zoom ?? 1));
    this.sc.txt("pic", W / 2, 0, <AngleNode {...this.p} />, { w: W });
    return this.sc.snap(cap, o);
  }
}

/** One frame still. */
export const still = (frames: Frame[], k: number, label = "Picture") => <Still frames={frames} k={k} label={label} />;

/** A pick step with its own reasons for wrong picks (ChoiceStep.why, by choice index). */
export function pick(prompt: ReactNode, choices: string[], correct: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; why?: Record<number, string> }): ChoiceStep {
  return { kind: "choice", prompt, choices, correct, hint: o.hint, explain: o.explain, showMe: o.showMe, why: o.why };
}

/** A typed degrees step (the box says °). */
export function deg(prompt: ReactNode, answer: number, o: { hint: ReactNode; explain: ReactNode; showMe?: ReactNode; tone?: "a" | "b" | "c"; diagnose?: (v: number) => string | null }): NumberStep {
  return { kind: "number", prompt, answer, suffix: "°", hint: o.hint, explain: o.explain, showMe: o.showMe, tone: o.tone ?? "c", diagnose: o.diagnose };
}

export const randInt = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
export const pickOne = <T,>(a: readonly T[]): T => a[Math.floor(Math.random() * a.length)];
export const coin = (p = 0.5) => Math.random() < p;
export function shuffled<T>(a: readonly T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/** A choice step's answers, shuffled, with the right one's index. */
export function choicesOf(right: string, wrong: string[]): { choices: string[]; correct: number } {
  const choices = shuffled([right, ...wrong.filter((w) => w !== right)]);
  return { choices, correct: choices.indexOf(right) };
}

/** Acute / right / obtuse / straight by degrees (0-180). */
export const kindOf = (m: number): "acute" | "right" | "obtuse" | "straight" => (m < 90 ? "acute" : m === 90 ? "right" : m < 180 ? "obtuse" : "straight");

/** Names for stories (never the student's). One checker per unit, one name, one role. */
export const CHECKER = { u1: "Kai", u2: "Jo", u3: "Mia", u4: "Sam" } as const;

/** "a" or "an" before a number said with a vowel sound: an 8°, an 11°, an 18°, an 80°–89° angle (round 1, E1-03). */
export const aN = (m: number) => (m === 8 || m === 11 || m === 18 || (m >= 80 && m <= 89) ? "an" : "a");
/** The same, capitalized (starts a sentence). */
export const AN = (m: number) => (aN(m) === "an" ? "An" : "A");

/** Spoken form of "n°" (the voice reads ° as "degrees"; 1° needs "degree"). */
export const degWords = (n: number) => (n === 1 ? "1 degree" : `${n} degrees`);

/** Steps with no picture help keep `hold` happy (no Show me animation to wait for). */
export const noHold = (steps: Step[]) => steps;

/**
 * Sam's wrong n for "part k + n = whole w" (round 1, C1-07: several real slips, each about a third
 * of the wrong claims): "added" (w + k, bigger than the whole), "tens" (a counting slip, n ± 10),
 * "copied" (the part you know). A slip that would be right is never used.
 */
export function samSlip(k: number, w: number): { x: number; slip: "added" | "tens" | "copied" } {
  const n = w - k;
  const slip = pickOne(["added", "tens", "copied"] as const);
  if (slip === "tens") {
    const opts = [n + 10, n - 10].filter((v) => v > 0 && v !== k && v < w);
    if (opts.length) return { x: pickOne(opts), slip };
  }
  if (slip === "copied" && k !== n) return { x: k, slip };
  return { x: w + k, slip: "added" };
}
/**
 * Stories with their verb forms stored (round 1, E1-28 / E1-29): "A door opens …", "did it open".
 * Round 2, E2-38: a door swings in pushes, not turns, and opens only up to about 110°.
 */
export const STORY_THINGS = [
  { name: "A door", verb: "opens", base: "open", part: "push", parts: "pushes" },
  { name: "A sprinkler", verb: "turns", base: "turn", part: "turn", parts: "turns" },
  { name: "A spinner arrow", verb: "turns", base: "turn", part: "turn", parts: "turns" },
] as const;
/** A story thing for a total turn of `total`°: the door only when it opens 110° or less. */
export const storyThing = (total: number) => pickOne(total <= 110 ? STORY_THINGS : STORY_THINGS.slice(1));

/**
 * The Watch (round 2, C2-07, lab-local; replaces the round-1 C1-06 fix that hid the earlier step
 * cards). Every step card stays on screen, as the shared player promises, and nothing below the
 * Watch moves while it plays: the box is as tall as the tallest finished example from the start.
 * The finished step lists are laid out in a hidden copy (the same list styles) at each example's
 * column width; the picture, buttons and title heights are measured from the live columns.
 */
export function WatchCarousel(props: ComponentProps<typeof StepCarousel>) {
  return (
    <HoldHeight examples={props.examples} pair={(props.layout ?? "pair") === "pair"}>
      <StepCarousel {...props} />
    </HoldHeight>
  );
}

const PAIR_GAP = 18;
const PAIR_BASIS = 320;
const TABS_GAP = 10;
const LABEL_GAP = 8;

function HoldHeight({ children, examples, pair }: { children: ReactNode; examples: StepExample[]; pair: boolean }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  // The examples are built inline on each render: measure again only when they really change.
  const exRef = useRef(examples);
  exRef.current = examples;
  const exKey = examples.map((e) => `${e.id}:${e.frames.length}`).join("|");
  useLayoutEffect(() => {
    const examples = exRef.current;
    const o = outer.current;
    const i = inner.current;
    const g = ghost.current;
    if (!o || !i || !g || typeof ResizeObserver === "undefined") return;
    let max = 0;
    let width = o.clientWidth;
    let chrome = 0;
    let labelH = 0;
    let edge = 20;
    const stage = examples.map((e) => frameStageSize(e.frames));
    const measure = () => {
      if (Math.abs(o.clientWidth - width) > 1) {
        width = o.clientWidth;
        max = 0;
        chrome = 0;
      }
      const carousel = i.querySelector<HTMLElement>("[data-anim-carousel]");
      const row = i.querySelector<HTMLElement>("[data-anim-pair]");
      const real = Math.ceil(i.getBoundingClientRect().height);
      let est = 0;
      if (carousel && row) {
        const C = row.clientWidth;
        const cols = Array.from(row.children).filter((c): c is HTMLElement => c instanceof HTMLElement && c.hasAttribute("data-watch-ex"));
        // The parts of a column that are not the picture or the list (padding, buttons, bar, gaps).
        for (const col of cols) {
          const ol = col.querySelector("ol");
          const fit = col.querySelector<HTMLElement>(".fit-width");
          if (!ol || !fit) continue;
          const lab = col.children.length > 1 ? (col.children[0] as HTMLElement) : null;
          if (lab) labelH = Math.max(labelH, lab.offsetHeight);
          edge = col.offsetWidth - ol.clientWidth;
          chrome = Math.max(chrome, col.offsetHeight - fit.offsetHeight - ol.offsetHeight - (lab ? lab.offsetHeight + LABEL_GAP : 0));
        }
        if (chrome > 0) {
          const side = C >= 2 * PAIR_BASIS + PAIR_GAP;
          const colH = (k: number) => {
            const inPair = pair && k < 2;
            const colW = inPair && side ? (C - PAIR_GAP) / 2 : C;
            const W = Math.max(50, colW - edge);
            const gl = g.children[k] as HTMLElement | undefined;
            if (!gl) return 0;
            gl.style.width = `${W}px`;
            const st = stage[k];
            const stageH = Math.ceil(st.height * Math.min(1, W / st.width));
            // + 2: the current step's card has a 2 px border (the others 1 px).
            return chrome + stageH + gl.offsetHeight + 2 + (inPair ? labelH + LABEL_GAP : 0);
          };
          const views: number[] = [];
          if (pair && examples.length >= 2) {
            const a = colH(0);
            const b = colH(1);
            views.push(side ? Math.max(a, b) : a + PAIR_GAP + b);
            for (let k = 2; k < examples.length; k++) views.push(colH(k));
          } else examples.forEach((_, k) => views.push(colH(k)));
          const tabs = carousel.firstElementChild !== row ? (carousel.firstElementChild as HTMLElement).offsetHeight + TABS_GAP : 0;
          // + 4: a little room for rounding (sub-pixel text lines), so nothing below ever moves.
          est = tabs + Math.max(...views) + 4;
        }
      }
      // The real height always counts. A new estimate counts only past the 4 px room, so a
      // 1 px rounding change while the steps play never nudges what is below.
      if (real > max) max = real;
      if (est > max + 4 || (max === 0 && est > 0)) max = Math.max(max, est);
      o.style.minHeight = `${max}px`;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(i);
    ro.observe(o);
    measure();
    return () => ro.disconnect();
  }, [exKey, pair]);
  return (
    <div ref={outer} className="ap-hold" style={{ position: "relative" }}>
      <div ref={inner}>{children}</div>
      {/* The finished step lists, laid out out of sight (never read, never tapped). */}
      <div ref={ghost} aria-hidden data-tts-skip style={{ position: "absolute", left: 0, top: 0, height: 0, overflow: "hidden", visibility: "hidden", pointerEvents: "none" }}>
        {examples.map((e) => (
          <ol key={e.id} style={listStyle}>
            {e.frames.map((fr, k) => (
              <li key={k} style={itemStyle(false)}>
                <span style={badgeStyle(false)}>{k + 1}</span>
                <span style={{ flex: 1 }}>
                  {fr.cap}
                  {fr.work && <span style={{ display: "block", fontWeight: 800 }}>{fr.work}</span>}
                </span>
                <span className="btn ghost" style={{ flex: "none", padding: "2px 8px", minHeight: 0, fontSize: 14 }}>
                  🔊
                </span>
              </li>
            ))}
          </ol>
        ))}
      </div>
    </div>
  );
}
