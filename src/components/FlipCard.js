import { useEffect, useId, useRef, useState } from "react";

/*
 * A card that flips on click to reveal its detail side.
 *
 * Layout note: both faces sit in the same CSS grid cell (see .card__face),
 * so the card is always as tall as its taller side. Nothing is clipped and
 * no height has to be measured in JavaScript.
 *
 * Accessibility notes:
 *  - The whole front is one button, so the card is reachable by keyboard and
 *    announced as expandable via aria-expanded / aria-controls.
 *  - The face that is turned away is marked `inert`, which takes it out of
 *    the tab order and the accessibility tree. Without this, the links on the
 *    back stay focusable while invisible.
 *  - Focus follows the flip, so a keyboard user is never left on a face that
 *    has just rotated out of view.
 */
function FlipCard({ label, front, back, className = "" }) {
  const [flipped, setFlipped] = useState(false);
  const detailsId = useId();
  const frontButton = useRef(null);
  const backButton = useRef(null);
  const hasInteracted = useRef(false);

  useEffect(() => {
    if (!hasInteracted.current) return;
    const target = flipped ? backButton.current : frontButton.current;
    target?.focus({ preventScroll: true });
  }, [flipped]);

  const flip = (next) => {
    hasInteracted.current = true;
    setFlipped(next);
  };

  // React 18 renders `inert` only as a string attribute; undefined removes it.
  const inertIf = (condition) => (condition ? "" : undefined);

  return (
    <div className={`card ${flipped ? "is-flipped" : ""} ${className}`.trim()}>
      <div className="card__inner">
        <div className="card__face card__face--front" inert={inertIf(flipped)}>
          {front}

          <button
            type="button"
            ref={frontButton}
            className="card__toggle"
            aria-expanded={flipped}
            aria-controls={detailsId}
            aria-label={`${label}: show details`}
            onClick={() => flip(true)}
          >
            <span className="card__hint">
              Details
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M5 12h13M13 6.5 18.5 12 13 17.5" />
              </svg>
            </span>
          </button>
        </div>

        <div
          className="card__face card__face--back"
          id={detailsId}
          inert={inertIf(!flipped)}
        >
          {back}

          <button
            type="button"
            ref={backButton}
            className="card__back-btn"
            aria-label={`${label}: back`}
            onClick={() => flip(false)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M19 12H6M11 6.5 5.5 12 11 17.5" />
            </svg>
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default FlipCard;
