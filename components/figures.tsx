import type { ReactElement } from 'react';

/**
 * Drawn figures for projects that have no photographs in Hygraph.
 * Keyed by project slug. Inline SVG so the labels use the site typeface.
 */

function Node({
  x,
  y,
  height = 270,
  title,
  note = [],
}: {
  x: number;
  y: number;
  height?: number;
  title: string;
  note?: string[];
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="320" height={height} rx="6" className="figure_box" />
      <text x="30" y="76" className="figure_title">
        {title}
      </text>
      {note.map((line, i) => (
        <text key={line} x="30" y={136 + i * 42} className="figure_note">
          {line}
        </text>
      ))}
    </g>
  );
}

/** A short arrow; `d` draws the shaft and ends at the arrowhead's tip. */
function Arrow({ d, head, accent }: { d: string; head: string; accent?: boolean }) {
  return (
    <g className={accent ? 'figure_line figure_line--accent' : 'figure_line'}>
      <path d={d} />
      <path d={head} />
    </g>
  );
}

function ControlsFigure() {
  return (
    <svg
      viewBox="0 0 1600 900"
      className="figure"
      role="img"
      aria-label="Diagram: for each new site, a skill and Python scripts set up and check the monitoring servers and produce a record. The scripts’ results go back to the skill for verification. The record goes back to the skill to improve it, and on to commissioning."
    >
      <rect width="1600" height="900" className="figure_ground" />

      <Node x={85} y={190} title="New site" note={['Monitoring', 'servers to set up']} />
      <Arrow d="M413 325H447" head="M435 314 447 325 435 336" />
      <Node x={455} y={190} title="Skill" note={['Step by step', 'procedure Claude', 'follows']} />
      <Arrow d="M783 325H817" head="M805 314 817 325 805 336" />
      <Node x={825} y={190} title="Python scripts" note={['Set up and check', 'the servers']} />
      <Arrow d="M1153 325H1187" head="M1175 314 1187 325 1175 336" />
      <Node x={1195} y={190} title="Record" note={['What changed,', 'kept for each run']} />

      {/* The record feeds the skill */}
      <Arrow accent d="M1355 182V110H615V176" head="M603 162 615 176 627 162" />
      <text x="985" y="84" textAnchor="middle" className="figure_note figure_note--accent">
        The record goes back to the skill to improve it
      </text>

      {/* The scripts' results go back to the skill to be verified */}
      <Arrow accent d="M985 468V540H615V474" head="M603 488 615 474 627 488" />
      <text x="800" y="586" textAnchor="middle" className="figure_note figure_note--accent">
        Results go back to the skill for verification
      </text>

      {/* ...and the record carries on to commissioning */}
      <Arrow d="M1355 468V642" head="M1344 630 1355 642 1366 630" />
      <Node x={1195} y={650} height={120} title="Commissioning" />
    </svg>
  );
}

export const FIGURES: Partial<Record<string, () => ReactElement>> = {
  'data-center-controls': ControlsFigure,
};
