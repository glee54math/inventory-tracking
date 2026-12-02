import { useRef, useState, type ReactNode } from "react";
import { Segmented } from "../engine/controls";
import { ReadAloud } from "../tts/ReadAloud";
import { lookHereSpot, useLookHereRequest } from "../lib/lookHere";
import { PlayStopButton, usePlayer } from "./player";
import { SpeakSteps } from "./voice";
import { useWatchFirstSource } from "./watchFirst";
import { reducedMotion } from "./timing";

/*
 * ExploreCarousel (2026-12-01): the K–5 Explore "watch it happen" pattern in
 * one piece. A few examples play one after another on their own (before →
 * action → after, ~1 s per item), with ▶️ Play / ⏹️ Stop and tabs to pick
 * one. Built from MG2's carousels (Units 3, 4, 7); MG2 itself uses the same
 * `usePlayer` engine directly because its tabs are two-level.
 *
 *   <ExploreCarousel
 *     label="Example"
 *     examples={[
 *       { id: "36", label: "36", spot: "pv-build",
 *         say: "3 tens and 6 ones make 36.",
 *         render: ({ playing, keepEnd, onFinished }) => (
 *           <BuildPlayer n={36} playing={playing} keepEnd={keepEnd} onFinished={onFinished} />
 *         ) },
 *       …
 *     ]}
 *     onSeen={() => setSeen(true)}   // gate the Check until one full play
 *   />
 *
 * - The render's player must call `onFinished` once its after picture has
 *   held (useSteps' onFinished does this). It is keyed per example and run,
 *   so every Play starts from the before picture.
 * - `spot`: a CFU "Look here" id. The carousel jumps to that example, waits
 *   for the scroll, plays it once and holds the end (no moving on).
 * - `onSeen`: called once, when every example has played through (or a
 *   Look-here play finished). Use it for "gate buttons until seen".
 * - Reduced motion: no autoplay; Play shows each example's after picture.
 * - Step captions (StepSay) are read aloud while it plays (2026-12-01);
 *   after one full pass of the autoplay loop, or as soon as the student taps
 *   anything outside the carousel (round 2, C2-01), it goes quiet until the
 *   student taps Play, a tab or a "Look here". A Look-here play waits for
 *   the "Look here" line to finish first (C2-02).
 * - "Watch first": the first example that plays through opens the Check
 *   (shared/anim/watchFirst.tsx; only if the shell turned it on).
 * - Tapping a tab plays that example once and holds its end (MG1 C1-10).
 * - `lookFrom` (optional): a Look-here play of that example starts at this
 *   step (passed to render as `startAt`), so it reaches the spot its line
 *   names within a few seconds (MK2 anim C1-10). Play and tabs still start
 *   from the before picture.
 * - `moreSpots` (optional, opt-in; MK2 anim2 round 2, Mr. Lee 2026-12-02):
 *   more "Look here" ids on the same example, each with its own start step
 *   (e.g. "who has more" from the start, "count the extras" from the ring).
 * - Buttons use the shared look (lab-base.css); nothing to style per lab.
 * - `layout="pair"` (opt-in; Mr. Lee 2026-12-02, MK1/MK3/MK4 mockup review;
 *   all animated labs): the first two examples sit SIDE BY SIDE (the 2nd to
 *   the right of the 1st, like the CFU follow-up column; they wrap under on
 *   a narrow screen) instead of behind a tab, so students see more with less
 *   clicking. Examples after the first two (a 3rd+ that teaches a different
 *   idea) stay as tabs next to a tab for the pair (`pairLabel`). A 2nd
 *   example must serve a purpose (a different case, not a repeat).
 *   Both pictures MOVE AT THE SAME TIME, each with its own ▶️ Play / ⏹️ Stop
 *   (Mr. Lee 2026-12-02, MK3 anim review); only the VOICE takes turns, like
 *   a queue: the left picture's captions are spoken first, then it is the
 *   right's turn and the right picture starts over, so its voice and motion
 *   line up. A picture whose turn hasn't come keeps moving and shows its
 *   captions on screen, silently. After one turn each, both keep looping
 *   quietly (like the single carousel's one spoken pass). Its own Play, the
 *   pair's tab or a "Look here" gives a picture the voice again. "Watch
 *   first" opens after the left one plays once (or a Look-here play of
 *   either). Reduced motion: no autoplay; each Play shows that picture's
 *   after picture.
 *
 *     <ExploreCarousel layout="pair" pairLabel="6 and 57" examples={[left, right, byTens]} />
 */

export interface CarouselExample {
  id: string;
  /** The tab's text. */
  label: string;
  /** Optional "Look here" spot id for this example. */
  spot?: string;
  /** What the example says under the picture (read aloud; the Look-here key line). */
  say?: ReactNode;
  /** Optional: the step a "Look here" play of this example starts at (see above). */
  lookFrom?: number;
  /** Optional: more "Look here" ids on this example, each with its own start step. */
  moreSpots?: { spot: string; lookFrom?: number }[];
  render: (p: { playing: boolean; keepEnd: boolean; onFinished: () => void; startAt?: number }) => ReactNode;
}

export function ExploreCarousel({
  examples,
  label = "Example",
  autoplay = true,
  loop = true,
  showTabs = true,
  layout = "tabs",
  pairLabel,
  onSeen,
  onChange,
}: {
  examples: CarouselExample[];
  /** The tabs' name (read aloud). */
  label?: string;
  /** Start playing on its own (K–5 default). */
  autoplay?: boolean;
  /** After the last example, start again from the first (else stop). */
  loop?: boolean;
  showTabs?: boolean;
  /** "pair": the first two examples side by side (see above). Default "tabs". */
  layout?: "tabs" | "pair";
  /** The pair's tab label when there are more examples (default "A and B" from the two labels). */
  pairLabel?: string;
  onSeen?: () => void;
  /** Tells the page which example is showing (e.g. to change a line elsewhere). */
  onChange?: (id: string) => void;
}) {
  const [index, setIndex] = useState(0);
  // While the current play came from a "Look here": the step it starts at (`lookFrom`).
  const [fromLook, setFromLook] = useState(false);
  const [lookStart, setLookStart] = useState<number | undefined>(undefined);
  const pair = layout === "pair" && examples.length >= 2;
  // Single view (tabs layout, or a pair layout's 3rd+ tab).
  const p = usePlayer({ autoplay: autoplay && !pair });
  // Pair view: each side its own player (both move at once); `turn` = whose captions are spoken.
  const L = usePlayer({ autoplay: autoplay && pair });
  const R = usePlayer({ autoplay: autoplay && pair });
  const [turn, setTurn] = useState<0 | 1 | null>(0);
  const [sideLook, setSideLook] = useState<{
    side: 0 | 1;
    start?: number;
  } | null>(null);
  const played = useRef(new Set<string>());
  // Reduced motion: the pair tab played both sides once; the left's end hands the voice to the
  // right (MK3 anim review round 3, C3-26).
  const pairTabOnce = useRef(false);
  const seen = useRef(false);
  const watched = useWatchFirstSource();
  const ex = examples[Math.min(index, examples.length - 1)];
  const inPair = pair && index < 2;

  const go = (i: number, look = false, start?: number) => {
    setFromLook(look);
    setLookStart(start);
    setIndex(i);
    onChange?.(examples[i].id);
  };
  const markSeen = () => {
    if (seen.current) return;
    seen.current = true;
    onSeen?.();
  };

  useLookHereRequest((id) => {
    let i = examples.findIndex((e) => e.spot === id);
    let start = i >= 0 ? examples[i].lookFrom : undefined;
    if (i < 0) {
      i = examples.findIndex((e) => e.moreSpots?.some((m) => m.spot === id));
      if (i < 0) return;
      start = examples[i].moreSpots!.find((m) => m.spot === id)!.lookFrom;
    }
    if (pair && i < 2) {
      // Pair: that side plays once from `lookFrom` with the voice; the other keeps moving quietly.
      const side = i as 0 | 1;
      pairTabOnce.current = false;
      go(0);
      setSideLook({ side, start });
      setTurn(side);
      p.stop();
      (side === 0 ? L : R).playOnceAfterScroll();
      // Both move: if the other side was stopped (e.g. after a 3rd tab), start it again, quietly
      // (the turn is the looked-at side). Not with reduced motion (MK3 anim review round 2, C2-20).
      const other = side === 0 ? R : L;
      if (!other.playing && !reducedMotion()) other.play();
      return;
    }
    go(i, true, start);
    p.playOnceAfterScroll();
  });

  /** A pair side finished one pass (its picture holds its end briefly, then starts over). */
  const onSideFinished = (side: 0 | 1) => {
    const me = side === 0 ? L : R;
    played.current.add(examples[side].id);
    // Watch first: the left's first pass, a Look-here pass, or any pass heard with the voice (C2-21).
    if (side === 0 || me.lookOnce || turn === side) watched();
    if (played.current.has(examples[0].id) && played.current.has(examples[1].id)) markSeen();
    if (me.lookOnce) {
      // A Look-here (or tab) play: hold the end; the voice is done for now.
      me.stop();
      if (side === 0 && turn === 0 && pairTabOnce.current) {
        // Reduced motion, back on the pair tab: the right's turn to talk (C3-26).
        pairTabOnce.current = false;
        setTurn(1);
        R.playOnce();
        return;
      }
      if (turn === side) setTurn(null);
      return;
    }
    // Reduced motion: show the after picture once and hold it, never a before/after loop (C2-17).
    if (loop && !reducedMotion()) me.bump();
    else me.stop();
    if (turn === 0 && side === 0) {
      // The left's captions are done: the right's turn. Start it over so voice and motion line up.
      // If the left was talking, the right talks too, even after an earlier outside tap hushed it;
      // if the left was hushed (the student is in the Check), the right stays quiet (C3-27).
      setTurn(1);
      if (L.speak) R.play();
      else if (R.playing) R.bump();
    } else if (turn === side) setTurn(null);
  };
  /** A side's own Play / Stop: Play starts that side over and gives it the voice. */
  const toggleSide = (side: 0 | 1) => {
    const me = side === 0 ? L : R;
    pairTabOnce.current = false;
    if (sideLook?.side === side) setSideLook(null);
    if (me.playing) {
      me.stop();
      if (turn === side) setTurn(null);
    } else {
      setTurn(side);
      // Reduced motion: one play that holds its after picture (C2-17).
      if (reducedMotion()) me.playOnce();
      else me.play();
    }
  };

  const onFinished = () => {
    played.current.add(ex.id);
    watched();
    if (p.lookOnce) {
      markSeen();
      return p.stop();
    }
    if (played.current.size >= examples.length) markSeen();
    if (index < examples.length - 1) go(index + 1);
    else if (loop) {
      // Back to the first (a new run, so a one-example carousel starts over too).
      // One full pass has been heard: keep moving, stop talking.
      go(0);
      p.bump();
      p.hush();
    } else p.stop();
  };

  const renderSide = (side: 0 | 1) => {
    const e = examples[side];
    const me = side === 0 ? L : R;
    const look = sideLook?.side === side ? sideLook.start : undefined;
    return (
      <>
        <div className="control-row">
          <PlayStopButton playing={me.playing} onClick={() => toggleSide(side)} />
        </div>
        {/* Keyed by example and run: each new Play (and each loop) starts from the before picture. */}
        <div key={`${e.id}-${me.run}`}>
          {e.render({
            playing: me.playing,
            keepEnd: me.lookOnce,
            onFinished: () => onSideFinished(side),
            startAt: look,
          })}
        </div>
        {e.say && (
          <ReadAloud as="p" className="muted small" data-look-here-key>
            {e.say}
          </ReadAloud>
        )}
      </>
    );
  };
  const spotWrap = (e: CarouselExample, inner: ReactNode) => (
    <div key={e.id} {...(e.spot ? lookHereSpot(e.spot) : {})} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {(e.moreSpots ?? []).reduce<ReactNode>(
        (acc, m) => (
          <div {...lookHereSpot(m.spot)}>{acc}</div>
        ),
        inner,
      )}
    </div>
  );

  const body = (
    <>
      {/* Keyed by example and run: each example and each new Play starts from the before picture
          (two examples drawn by the same player must not share its step state). */}
      <div key={`${ex.id}-${p.run}`}>
        {ex.render({
          playing: p.playing,
          keepEnd: p.lookOnce,
          onFinished,
          startAt: fromLook ? lookStart : undefined,
        })}
      </div>
      {ex.say && (
        <ReadAloud as="p" className="muted small" data-look-here-key>
          {ex.say}
        </ReadAloud>
      )}
    </>
  );

  return (
    <div ref={p.rootRef} data-anim-carousel="" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {(!inPair || (showTabs && examples.length > 2)) && (
        <div className="control-row" data-readaloud-part>
          {showTabs && pair && examples.length > 2 && (
            <Segmented
              label={label}
              value={inPair ? "__pair" : ex.id}
              onChange={(id) => {
                if (id === "__pair") {
                  // Back to the pair: both start over, the left talks first.
                  go(0);
                  setSideLook(null);
                  setTurn(0);
                  if (reducedMotion()) {
                    pairTabOnce.current = true;
                    L.playOnce();
                    R.playOnce();
                  } else {
                    L.play();
                    R.play();
                  }
                  p.stop();
                } else {
                  L.stop();
                  R.stop();
                  go(examples.findIndex((e) => e.id === id));
                  p.playOnce();
                }
              }}
              options={[
                {
                  id: "__pair",
                  label: pairLabel ?? `${examples[0].label} and ${examples[1].label}`,
                },
                ...examples.slice(2).map((e) => ({ id: e.id, label: e.label })),
              ]}
            />
          )}
          {showTabs && !pair && examples.length > 1 && (
            <Segmented
              label={label}
              value={ex.id}
              onChange={(id) => {
                go(examples.findIndex((e) => e.id === id));
                p.playOnce();
              }}
              options={examples.map((e) => ({ id: e.id, label: e.label }))}
            />
          )}
          {!inPair && (
            <PlayStopButton
              playing={p.playing}
              onClick={() => {
                setFromLook(false);
                // Reduced motion: one play that holds its after picture, no loop (C2-17).
                if (!p.playing && reducedMotion()) p.playOnce();
                else p.toggle();
              }}
            />
          )}
        </div>
      )}
      {inPair ? (
        // Pair layout: both examples on screen, the 2nd to the right (wraps under when narrow).
        // Both move; only the side whose turn it is talks (its own SpeakSteps). The talking side is outlined.
        <div>
          <div
            data-anim-pair=""
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 18,
              alignItems: "flex-start",
            }}
          >
            {([0, 1] as const).map((i) => {
              const me = i === 0 ? L : R;
              const talking = turn === i && me.speak;
              return (
                <div
                  key={examples[i].id}
                  ref={me.rootRef}
                  style={{
                    flex: "1 1 300px",
                    minWidth: 0,
                    padding: 8,
                    borderRadius: 14,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    border: `2px solid ${talking ? "rgba(124, 58, 237, 0.45)" : "transparent"}`,
                    transition: "border-color .3s ease",
                  }}
                >
                  <SpeakSteps on={talking}>{spotWrap(examples[i], renderSide(i))}</SpeakSteps>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Keyed by example (not run), so a lit "Look here" spot never changes under the highlight. */
        <div key={ex.id} {...(ex.spot ? lookHereSpot(ex.spot) : {})} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <SpeakSteps on={p.speak}>
            {(ex.moreSpots ?? []).reduce<ReactNode>(
              (inner, m) => (
                <div {...lookHereSpot(m.spot)}>{inner}</div>
              ),
              body,
            )}
          </SpeakSteps>
        </div>
      )}
    </div>
  );
}
