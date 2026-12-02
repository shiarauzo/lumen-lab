type Point = { x: number; y: number };

const TRACKS: Point[][] = [
  [
    { x: 8, y: 430 },
    { x: 70, y: 390 },
    { x: 110, y: 300 },
    { x: 150, y: 210 },
    { x: 168, y: 140 },
    { x: 210, y: 90 },
    { x: 248, y: 58 },
  ],
  [
    { x: 8, y: 430 },
    { x: 78, y: 448 },
    { x: 128, y: 520 },
    { x: 150, y: 610 },
    { x: 198, y: 700 },
    { x: 230, y: 790 },
    { x: 268, y: 860 },
  ],
  [
    { x: 40, y: 360 },
    { x: 95, y: 340 },
    { x: 148, y: 368 },
    { x: 200, y: 330 },
    { x: 252, y: 352 },
    { x: 310, y: 300 },
  ],
  [
    { x: 30, y: 500 },
    { x: 88, y: 560 },
    { x: 140, y: 548 },
    { x: 188, y: 610 },
    { x: 240, y: 590 },
    { x: 300, y: 640 },
  ],
  [
    { x: 18, y: 250 },
    { x: 72, y: 220 },
    { x: 120, y: 160 },
    { x: 176, y: 188 },
    { x: 230, y: 130 },
  ],
];

const BOXES: { x: number; y: number; label: string }[] = [
  { x: 52, y: 168, label: "0.24" },
  { x: 118, y: 88, label: "0.36" },
  { x: 198, y: 48, label: "0.44" },
  { x: 96, y: 300, label: "0.33" },
  { x: 168, y: 248, label: "0.31" },
  { x: 236, y: 198, label: "0.17" },
  { x: 70, y: 520, label: "0.67" },
  { x: 154, y: 640, label: "0.74" },
  { x: 228, y: 720, label: "0.07" },
  { x: 188, y: 430, label: "0.41" },
];

const SQUARES: Point[] = [
  { x: 64, y: 210 },
  { x: 132, y: 150 },
  { x: 186, y: 96 },
  { x: 108, y: 360 },
  { x: 176, y: 318 },
  { x: 248, y: 268 },
  { x: 92, y: 480 },
  { x: 160, y: 560 },
  { x: 220, y: 640 },
  { x: 280, y: 320 },
  { x: 40, y: 600 },
];

function toPath(points: Point[]): string {
  return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
}

export function VizPanel() {
  return (
    <div className="viz-pane chrome-viz" aria-hidden="true">
      <div className="viz-fallback" />
      <svg
        className="viz-svg"
        viewBox="0 0 360 920"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="360" height="920" fill="var(--viz-bg)" />
        {TRACKS.map((track, index) => (
          <g key={index}>
            <path
              d={toPath(track)}
              fill="none"
              stroke="var(--viz-mint)"
              strokeWidth="1.35"
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity="0.92"
            />
            {track.map((point, pointIndex) => (
              <circle
                key={pointIndex}
                cx={point.x}
                cy={point.y}
                r={pointIndex === 0 ? 2.4 : 1.7}
                fill="var(--viz-mint)"
              />
            ))}
          </g>
        ))}
        {SQUARES.map((square, index) => (
          <rect
            key={index}
            x={square.x}
            y={square.y}
            width="9"
            height="9"
            fill="var(--viz-lilac)"
            opacity="0.92"
          />
        ))}
        {BOXES.map((box) => (
          <g key={`${box.x}-${box.y}`}>
            <rect
              x={box.x}
              y={box.y}
              width="34"
              height="16"
              fill="var(--viz-bg)"
              stroke="var(--viz-mint)"
              strokeWidth="0.8"
              opacity="0.92"
            />
            <text
              x={box.x + 17}
              y={box.y + 11.5}
              textAnchor="middle"
              fill="var(--viz-mint)"
              fontSize="8"
              fontFamily="var(--font-ibm-mono), ui-monospace, monospace"
            >
              {box.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="viz-strip">
        lumen lab / slit 04 / 555.2 nm / track b / flux 0.91 / collimator / path 12
        / iris / sample n / 0.33 / 0.74 / lab notebook
      </p>
    </div>
  );
}
