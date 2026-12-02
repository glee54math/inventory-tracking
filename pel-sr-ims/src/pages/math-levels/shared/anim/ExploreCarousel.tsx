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
        {showTabs && examples.length > 1 && (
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
            p.toggle();
          }}
        />
      </div>
      {/* Keyed by example (not run), so a lit "Look here" spot never changes under the highlight. */}
      <div key={ex.id} {...(ex.spot ? lookHereSpot(ex.spot) : {})} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <SpeakSteps on={p.speak}>{(ex.moreSpots ?? []).reduce<ReactNode>((inner, m) => <div {...lookHereSpot(m.spot)}>{inner}</div>, body)}</SpeakSteps>
      </div>
    </div>
  );
}
