import { useRef, useState, type ReactNode } from "react";
import { Segmented } from "../engine/controls";
import { ReadAloud } from "../tts/ReadAloud";
import { lookHereSpot, useLookHereRequest } from "../lib/lookHere";
import { PlayStopButton, usePlayer } from "./player";
import { SpeakSteps } from "./voice";
import { useWatchFirstSource } from "./watchFirst";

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
 *   clicking. They play one after the other (left, then right; one voice at
 *   a time) and loop as a pair; the one not playing holds its after picture
 *   (or its before picture until it has played). Examples after the first two
 *   (a 3rd+ that teaches a different idea) stay as tabs next to a tab for the
 *   pair (`pairLabel`). "Watch first" opens after the left one plays once.
 *   A 2nd example must serve a purpose (a different case, not a repeat).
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
  const p = usePlayer({ autoplay });
  const played = useRef(new Set<string>());
  const seen = useRef(false);
  const watched = useWatchFirstSource();
  const ex = examples[Math.min(index, examples.length - 1)];
  const pair = layout === "pair" && examples.length >= 2;
  const inPair = pair && index < 2;
  // A tap on the pair's tab plays left then right once (then holds).
  const pairOnce = useRef(false);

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
    go(i, true, start);
    p.playOnceAfterScroll();
  });

  const onFinished = () => {
    played.current.add(ex.id);
    watched();
    if (p.lookOnce) {
      if (pairOnce.current && index === 0) {
        // The pair's tab: the right one plays next, then both hold.
        pairOnce.current = false;
        return go(1);
      }
      pairOnce.current = false;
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
    }
    else p.stop();
  };

  const renderOne = (e: CarouselExample, i: number) => {
    const active = i === index;
    return (
      <>
        {/* Keyed by example and run: each new Play starts from the before picture. The one not
            playing (pair layout) keeps its after picture once it has played (keepEnd). */}
        <div key={`${e.id}-${p.run}`}>
          {e.render({
            playing: active && p.playing,
            keepEnd: active ? p.lookOnce : true,
            onFinished: active ? onFinished : () => {},
            startAt: active && fromLook ? lookStart : undefined,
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
      {(e.moreSpots ?? []).reduce<ReactNode>((acc, m) => <div {...lookHereSpot(m.spot)}>{acc}</div>, inner)}
    </div>
  );

  const body = (
    <>
      {/* Keyed by example and run: each example and each new Play starts from the before picture
          (two examples drawn by the same player must not share its step state). */}
      <div key={`${ex.id}-${p.run}`}>{ex.render({ playing: p.playing, keepEnd: p.lookOnce, onFinished, startAt: fromLook ? lookStart : undefined })}</div>
      {ex.say && (
        <ReadAloud as="p" className="muted small" data-look-here-key>
          {ex.say}
        </ReadAloud>
      )}
    </>
  );

  return (
    <div ref={p.rootRef} data-anim-carousel="" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="control-row" data-readaloud-part>
        {showTabs && pair && examples.length > 2 && (
          <Segmented
            label={label}
            value={inPair ? "__pair" : ex.id}
            onChange={(id) => {
              if (id === "__pair") {
                pairOnce.current = true;
                go(0);
              } else {
                pairOnce.current = false;
                go(examples.findIndex((e) => e.id === id));
              }
              p.playOnce();
            }}
            options={[
              { id: "__pair", label: pairLabel ?? `${examples[0].label} and ${examples[1].label}` },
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
        <PlayStopButton
          playing={p.playing}
          onClick={() => {
            setFromLook(false);
            pairOnce.current = false;
            // A pair starts again from its left example.
            if (!p.playing && inPair && index !== 0) go(0);
            p.toggle();
          }}
        />
      </div>
      {inPair ? (
        // Pair layout: both examples on screen, the 2nd to the right (wraps under when narrow).
        // Only the one playing talks (its own SpeakSteps), so the idle one never speaks on mount.
        <div>
          <div data-anim-pair="" style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-start" }}>
            {[0, 1].map((i) => (
              <div
                key={examples[i].id}
                style={{
                  flex: "1 1 300px",
                  minWidth: 0,
                  padding: 8,
                  borderRadius: 14,
                  border: `2px solid ${i === index && p.playing ? "rgba(124, 58, 237, 0.45)" : "transparent"}`,
                  transition: "border-color .3s ease",
                }}
              >
                <SpeakSteps on={i === index && p.speak}>{spotWrap(examples[i], renderOne(examples[i], i))}</SpeakSteps>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Keyed by example (not run), so a lit "Look here" spot never changes under the highlight. */
        <div key={ex.id} {...(ex.spot ? lookHereSpot(ex.spot) : {})} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <SpeakSteps on={p.speak}>{(ex.moreSpots ?? []).reduce<ReactNode>((inner, m) => <div {...lookHereSpot(m.spot)}>{inner}</div>, body)}</SpeakSteps>
        </div>
      )}
    </div>
  );
}
