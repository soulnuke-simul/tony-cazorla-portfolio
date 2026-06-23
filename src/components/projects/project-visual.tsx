const visualPaths = [
  "M18 48h20V28h18v34h20V18h18v45",
  "M14 58l18-18 16 10 18-28 24 18",
  "M20 24h22v22H20zm38 18h22v22H58zM36 62h16",
];

export function ProjectVisual({ index = 0 }: { index?: number }) {
  const path = visualPaths[index % visualPaths.length] ?? visualPaths[0];

  return (
    <div className="project-visual" aria-hidden="true">
      <svg viewBox="0 0 108 80" fill="none" role="presentation">
        <defs>
          <linearGradient
            id={`visual-gradient-${index}`}
            x1="12"
            y1="16"
            x2="96"
            y2="70"
          >
            <stop stopColor="#a855f7" />
            <stop offset="0.52" stopColor="#6366f1" />
            <stop offset="1" stopColor="#18c8ff" />
          </linearGradient>
        </defs>
        <path
          d="M8 16H100M8 40H100M8 64H100M28 8V72M54 8V72M80 8V72"
          stroke="white"
          strokeOpacity="0.07"
        />
        <path
          d={path}
          stroke={`url(#visual-gradient-${index})`}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[18, 40, 62, 84].map((x, dotIndex) => (
          <circle
            key={x}
            cx={x}
            cy={22 + ((index + dotIndex) % 3) * 17}
            r="2.2"
            fill={dotIndex % 2 ? "#18c8ff" : "#a855f7"}
          />
        ))}
      </svg>
    </div>
  );
}
