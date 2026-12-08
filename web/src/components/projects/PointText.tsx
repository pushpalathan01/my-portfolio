import { Fragment } from 'react';
import { VisuallyHidden } from '../ui/VisuallyHidden';

// CV figures such as "~35%" or "~40–60%".
const FIGURE = /~(\d+(?:–\d+)?%)/g;

/**
 * Renders a CV point word for word. Figures are highlighted in the accent colour; the "~" is
 * shown on screen and read as "approximately" by screen readers (BRD §15.1).
 */
export function PointText({ text }: { text: string }) {
  const parts = text.split(FIGURE);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="fig font-bold text-accent-text">
            <span aria-hidden="true">~</span>
            <VisuallyHidden>approximately </VisuallyHidden>
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
