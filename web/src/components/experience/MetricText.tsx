import { Fragment } from 'react';
import { experienceMetrics } from '../../content/experience';

const METRIC = new RegExp(`(${experienceMetrics.map((m) => m.replace(/[+]/g, '\\+')).join('|')})`);

/** Renders an experience point word for word, emphasising the CV metrics without changing them. */
export function MetricText({ text }: { text: string }) {
  return (
    <>
      {text.split(METRIC).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="fig font-bold text-accent-text print:text-black">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
