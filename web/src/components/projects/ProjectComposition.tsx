import type { CSSProperties } from 'react';
import type { ProjectTheme } from '../../content/projects';

const v = (vars: Record<string, string>) => vars as CSSProperties;
const faces = () => Array.from({ length: 6 }, (_, i) => <span key={i} />);

// P4: a small honeycomb (x, y in px; prism height; opacity of the top face).
const HEXES: [number, number, number, number][] = [
  [28, 0, 18, 0.25], [84, 0, 34, 0.35], [140, 0, 14, 0.2],
  [0, 48, 26, 0.3], [56, 48, 52, 0.55], [112, 48, 30, 0.35], [168, 48, 12, 0.2],
  [28, 96, 20, 0.25], [84, 96, 38, 0.4], [140, 96, 16, 0.2],
];
// P6: a 10 × 6 field of dots lifted by a sine wave; front rows brighter.
const DOTS = Array.from({ length: 60 }, (_, i) => {
  const c = i % 10, r = Math.floor(i / 10);
  return { left: c * 28, top: r * 30, z: (Math.sin(c * 0.75 + r * 0.9) * 22).toFixed(1), o: (0.35 + (r / 5) * 0.65).toFixed(2) };
});

/**
 * One abstract 3D composition per project (DESIGN.md §12D, Q21), in the single accent
 * colour. Decorative only: nothing resembles an interface, chart or logo.
 */
export function ProjectComposition({ variant }: { variant: ProjectTheme }) {
  switch (variant) {
    case 1:
      return <div className="comp comp--1"><span /><span /><span /></div>;
    case 2:
      return (
        <div className="comp comp--2">
          <span /><span /><span />
          <i style={{ left: -5, top: 90 }} /><i style={{ right: 20, top: 20 }} /><i style={{ left: 120, bottom: 4 }} />
        </div>
      );
    case 3:
      return (
        <div className="comp comp--3">
          <div className="cube" style={v({ '--s': '72px', '--x': '-78px', '--y': '-30px', '--d': '0px' })}>{faces()}</div>
          <div className="cube" style={v({ '--s': '46px', '--x': '16px', '--y': '-72px', '--d': '40px' })}>{faces()}</div>
          <div className="cube" style={v({ '--s': '30px', '--x': '20px', '--y': '10px', '--d': '-30px' })}>{faces()}</div>
        </div>
      );
    case 4:
      return (
        <div className="comp comp--4">
          {HEXES.map(([x, y, h, a]) => (
            <div key={`${x}-${y}`} className="hex" style={v({ '--x': `${x}px`, '--y': `${y}px`, '--h': `${h}px`, '--a': String(a) })}>
              <span /><span />
            </div>
          ))}
        </div>
      );
    case 5:
      return <div className="comp comp--5"><span /><span /><span /><span /></div>;
    case 6:
      return (
        <div className="comp comp--6">
          {DOTS.map((d, i) => (
            <i key={i} style={v({ left: `${d.left}px`, top: `${d.top}px`, '--z': `${d.z}px`, '--o': d.o })} />
          ))}
        </div>
      );
  }
}
