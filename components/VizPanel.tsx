function contour(y0: number, amp: number, waves: number, phase = 0): string {
  const points: string[] = [];
  for (let x = -10; x <= 370; x += 12) {
    const y = y0 + Math.sin((x / 360) * waves * Math.PI * 2 + phase) * amp;
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M ${points.join(" L ")}`;
}

const FIELD_PATHS = [
  "M 12 780 L 48 702 L 92 640 L 128 520 L 164 430 L 198 310 L 236 214 L 268 148 L 312 78",
  "M 8 640 L 64 610 L 118 650 L 176 600 L 232 638 L 298 560 L 348 590",
  "M 20 420 L 86 390 L 140 430 L 196 360 L 250 400 L 320 330",
  "M 18 240 L 80 188 L 132 220 L 190 150 L 248 186 L 320 110",
];

const NODES = [
  [48, 702],
  [128, 520],
  [198, 310],
  [268, 148],
  [118, 650],
  [232, 638],
  [140, 430],
  [250, 400],
  [132, 220],
  [248, 186],
] as const;

const BOXES = [
  { x: 112, y: 488, label: "0.33" },
  { x: 184, y: 286, label: "0.41" },
  { x: 254, y: 126, label: "0.62" },
  { x: 70, y: 168, label: "0.18" },
  { x: 210, y: 612, label: "0.74" },
];

const SQUARES = [
  [72, 360],
  [160, 280],
  [248, 220],
  [96, 560],
  [220, 480],
  [40, 200],
  [300, 340],
] as const;

export function VizPanel({ variant = "field" }: { variant?: "field" | "contour" }) {
  const contours =
    variant === "contour"
      ? [180, 260, 340, 420, 500, 580, 660, 740].map((y, i) =>
          contour(y, 18 + (i % 3) * 6, 2.2 + (i % 2), i * 0.4),
        )
      : [120, 220, 520, 700].map((y, i) => contour(y, 12 + i * 3, 1.6, i));

  return (
    <div className="viz-pane chrome-viz" aria-hidden="true">
      <div className="viz-fallback" />
      <svg
        className="viz-svg"
        viewBox="0 0 360 920"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="viz-grain" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.7"
              numOctaves="3"
              seed="3"
              result="n"
            />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0.55  0 0 0 0 1  0 0 0 0 0.72  0 0 0 0.18 0"
            />
          </filter>
          <linearGradient id="viz-wash" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--viz-mint)" stopOpacity="0.2" />
            <stop offset="55%" stopColor="var(--viz-bg)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--viz-lilac)" stopOpacity="0.28" />
          </linearGradient>
          <pattern id="viz-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.2" cy="1.2" r="0.8" fill="var(--viz-mint)" opacity="0.38" />
          </pattern>
        </defs>
        <rect width="360" height="920" fill="var(--viz-bg)" />
        <rect width="360" height="920" fill="url(#viz-wash)" />
        <rect width="360" height="920" fill="url(#viz-dots)" />
        <rect width="360" height="920" filter="url(#viz-grain)" opacity="0.45" />

        {contours.map((d, index) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="var(--viz-mint)"
            strokeWidth={index % 3 === 0 ? 1.1 : 0.7}
            opacity={0.28 + (index % 4) * 0.08}
          />
        ))}

        {variant === "field"
          ? FIELD_PATHS.map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke="var(--viz-mint)"
                strokeWidth="1.35"
                strokeLinejoin="round"
                strokeLinecap="round"
                opacity="0.92"
              />
            ))
          : null}

        {variant === "field"
          ? NODES.map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="5.5" fill="none" stroke="var(--viz-mint)" strokeWidth="0.8" />
                <circle cx={x} cy={y} r="1.8" fill="var(--viz-mint)" />
              </g>
            ))
          : null}

        {variant === "contour" ? (
          <g fill="none" stroke="var(--viz-lilac)" strokeWidth="1.1" opacity="0.85">
            <circle cx="180" cy="360" r="78" />
            <circle cx="180" cy="360" r="48" />
            <circle cx="180" cy="360" r="22" />
            <line x1="180" y1="250" x2="180" y2="470" />
            <line x1="70" y1="360" x2="290" y2="360" />
            <rect x="172" y="352" width="16" height="16" fill="var(--viz-lilac)" stroke="none" />
          </g>
        ) : null}

        {SQUARES.map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="8"
            height="8"
            fill="var(--viz-lilac)"
            opacity="0.9"
          />
        ))}

        {BOXES.map((box) => (
          <g key={box.label}>
            <rect
              x={box.x}
              y={box.y}
              width="34"
              height="16"
              fill="var(--viz-bg)"
              stroke="var(--viz-mint)"
              strokeWidth="0.8"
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
