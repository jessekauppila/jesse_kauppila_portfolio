import type { ReactElement } from 'react';

/**
 * Drawn figures for projects that have no photographs in Hygraph.
 * Keyed by project slug. Inline SVG so the labels use the site typeface.
 */

function Node({
  x,
  title,
  note,
}: {
  x: number;
  title: string;
  note: string[];
}) {
  return (
    <g transform={`translate(${x} 250)`}>
      <rect width="320" height="270" rx="6" className="figure_box" />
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

function Arrow({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 385)`} className="figure_line">
      <path d="M0 0H34" />
      <path d="M22 -11 34 0 22 11" />
    </g>
  );
}

function ControlsFigure() {
  return (
    <svg
      viewBox="0 0 1600 900"
      className="figure"
      role="img"
      aria-label="Diagram: for each new site, a skill and Python scripts set up the monitoring server, check the result, and keep a record of what changed."
    >
      <rect width="1600" height="900" className="figure_ground" />
      <Node x={85} title="New site" note={['Monitoring', 'servers to set up']} />
      <Arrow x={413} />
      <Node x={455} title="Skill" note={['Step by step', 'procedure Claude', 'follows']} />
      <Arrow x={783} />
      <Node x={825} title="Python scripts" note={['Set up and check', 'the servers']} />
      <Arrow x={1153} />
      <Node x={1195} title="Record" note={['What changed,', 'kept for each run']} />

      {/* The skill checks its own work as it goes */}
      <g className="figure_line figure_line--accent">
        <path d="M985 520V640H615V534" />
        <path d="M603 548 615 534 627 548" />
      </g>
      <text x="800" y="706" textAnchor="middle" className="figure_note figure_note--accent">
        Each skill checks its own work as it goes
      </text>
    </svg>
  );
}

export const FIGURES: Partial<Record<string, () => ReactElement>> = {
  'data-center-controls': ControlsFigure,
};
