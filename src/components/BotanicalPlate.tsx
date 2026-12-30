import type { SeasonalFlower } from '../data/sapaContent';

interface BotanicalPlateProps {
  flower: SeasonalFlower;
}

export function BotanicalPlate({ flower }: BotanicalPlateProps) {
  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border border-mist-line bg-[#f2f3ef]">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${flower.accentHex}, transparent 68%)`,
        }}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 280 210"
        className="relative h-full w-full max-w-[280px]"
        role="img"
        aria-label={`Minh họa thực vật ${flower.name}`}
      >
        <g stroke="#d1d6cf" strokeWidth="0.75" fill="none">
          <rect x="14" y="14" width="252" height="182" />
          <line x1="14" y1="168" x2="266" y2="168" />
        </g>

        {flower.id === 'do-quyen' && (
          <g transform="translate(140,104)">
            <path
              d="M -2 62 C -2 34, -8 12, 0 -8"
              stroke="#2f4539"
              strokeWidth="2.4"
              fill="none"
            />
            <path d="M -2 24 C -24 14, -38 -2, -52 -10" stroke="#2f4539" strokeWidth="1.8" fill="none" />
            <path d="M -1 16 C 22 6, 36 -8, 48 -18" stroke="#2f4539" strokeWidth="1.8" fill="none" />
            {[
              { x: -48, y: -6, r: -40 },
              { x: -24, y: 12, r: -25 },
              { x: 42, y: -12, r: 35 },
              { x: 24, y: 14, r: 22 },
            ].map((leaf, i) => (
              <ellipse
                key={i}
                cx={leaf.x}
                cy={leaf.y}
                rx="18"
                ry="7"
                transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
                fill="#2f4539"
                fillOpacity="0.18"
                stroke="#2f4539"
                strokeWidth="1.1"
              />
            ))}
            {[0, 72, 144, 216, 288].map((deg) => (
              <g key={deg} transform={`translate(0,-14) rotate(${deg})`}>
                <path
                  d="M 0 0 C -14 -12, -16 -36, 0 -42 C 16 -36, 14 -12, 0 0 Z"
                  fill={flower.accentHex}
                  fillOpacity="0.52"
                  stroke={flower.colorHex}
                  strokeWidth="1.2"
                />
              </g>
            ))}
            <circle cx="0" cy="-14" r="5" fill={flower.colorHex} />
            <circle cx="-3" cy="-21" r="1.4" fill="#f6f7f5" />
            <circle cx="4" cy="-18" r="1.4" fill="#f6f7f5" />
          </g>
        )}

        {flower.id === 'to-day' && (
          <g transform="translate(140,104)">
            <path
              d="M -66 56 C -30 28, 12 -6, 62 -46"
              stroke="#46332c"
              strokeWidth="2.8"
              fill="none"
            />
            <path
              d="M -18 20 C -26 -2, -30 -20, -24 -36"
              stroke="#46332c"
              strokeWidth="1.6"
              fill="none"
            />
            <path
              d="M 18 -8 C 30 4, 46 6, 56 4"
              stroke="#46332c"
              strokeWidth="1.4"
              fill="none"
            />
            {[
              { x: -24, y: -22, s: 0.9 },
              { x: 0, y: 2, s: 1.05 },
              { x: 30, y: -20, s: 0.85 },
              { x: 46, y: 2, s: 0.65 },
            ].map((pos, idx) => (
              <g key={idx} transform={`translate(${pos.x},${pos.y}) scale(${pos.s})`}>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="0"
                    cy="-12"
                    rx="7"
                    ry="11"
                    transform={`rotate(${deg})`}
                    fill={flower.accentHex}
                    fillOpacity="0.65"
                    stroke={flower.colorHex}
                    strokeWidth="1"
                  />
                ))}
                <circle cx="0" cy="0" r="3.2" fill={flower.colorHex} />
              </g>
            ))}
          </g>
        )}

        {flower.id === 'tam-giac-mach' && (
          <g transform="translate(140,114)">
            {[
              { dx: -38, h: 66 },
              { dx: -10, h: 86 },
              { dx: 18, h: 74 },
              { dx: 42, h: 58 },
            ].map((stem, idx) => (
              <g key={idx}>
                <path
                  d={`M ${stem.dx * 0.4} 52 Q ${stem.dx * 0.7} 10, ${stem.dx} ${52 - stem.h}`}
                  stroke="#3b4c42"
                  strokeWidth="1.4"
                  fill="none"
                />
                <polygon
                  points={`${stem.dx - 11},18 ${stem.dx},4 ${stem.dx + 11},18`}
                  fill="#3b4c42"
                  fillOpacity="0.2"
                  stroke="#3b4c42"
                  strokeWidth="0.9"
                />
                {[
                  { ox: 0, oy: 0 },
                  { ox: -9, oy: -6 },
                  { ox: 9, oy: -6 },
                  { ox: -4, oy: -13 },
                  { ox: 5, oy: -13 },
                ].map((dot, j) => (
                  <circle
                    key={j}
                    cx={stem.dx + dot.ox}
                    cy={52 - stem.h + dot.oy}
                    r="4.2"
                    fill={j % 2 === 0 ? flower.accentHex : '#f5ecee'}
                    stroke={flower.colorHex}
                    strokeWidth="0.95"
                  />
                ))}
              </g>
            ))}
          </g>
        )}

        {flower.id === 'cai-vang' && (
          <g transform="translate(140,112)">
            {[
              { dx: -32, top: -38 },
              { dx: 0, top: -54 },
              { dx: 30, top: -34 },
            ].map((stalk, idx) => (
              <g key={idx}>
                <path
                  d={`M ${stalk.dx * 0.35} 54 C ${stalk.dx * 0.5} 18, ${stalk.dx} -8, ${stalk.dx} ${stalk.top}`}
                  stroke="#334c3a"
                  strokeWidth="1.7"
                  fill="none"
                />
                {[
                  { ox: 0, oy: stalk.top },
                  { ox: -12, oy: stalk.top + 14 },
                  { ox: 12, oy: stalk.top + 16 },
                  { ox: -6, oy: stalk.top + 28 },
                ].map((bl, k) => (
                  <g key={k} transform={`translate(${stalk.dx + bl.ox},${bl.oy})`}>
                    {[0, 90, 180, 270].map((deg) => (
                      <ellipse
                        key={deg}
                        cx="0"
                        cy="-6"
                        rx="4.3"
                        ry="6.5"
                        transform={`rotate(${deg})`}
                        fill={flower.accentHex}
                        fillOpacity="0.82"
                        stroke={flower.colorHex}
                        strokeWidth="0.9"
                      />
                    ))}
                    <circle cx="0" cy="0" r="2" fill={flower.colorHex} />
                  </g>
                ))}
              </g>
            ))}
          </g>
        )}

        <text
          x="22"
          y="185"
          fill="#505d56"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {flower.seasonLabel} · {flower.months}
        </text>
        <text
          x="258"
          y="185"
          textAnchor="end"
          fill="#505d56"
          fontSize="9.5"
          fontFamily="Playfair Display, serif"
          fontStyle="italic"
        >
          Hoàng Liên Sơn
        </text>
      </svg>
    </div>
  );
}
