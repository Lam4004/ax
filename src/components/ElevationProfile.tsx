import { useState } from 'react';
import { ELEVATION_STOPS, type ElevationStop } from '../data/sapaContent';

export function ElevationProfile() {
  const [activeId, setActiveId] = useState<string>(ELEVATION_STOPS[2].id);
  const activeStop: ElevationStop =
    ELEVATION_STOPS.find((stop) => stop.id === activeId) ?? ELEVATION_STOPS[0];

  return (
    <div className="border-t border-b border-mist-line py-10">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wider text-ink-muted">
            Mặt cắt địa hình Hoàng Liên Sơn
          </p>
          <h3 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
            Từ thung lũng sương mù tới đỉnh cao Đông Dương
          </h3>
        </div>
        <div
          className="flex flex-wrap items-center gap-1 rounded-sm bg-mist-soft p-1"
          role="tablist"
          aria-label="Chọn điểm độ cao Sa Pa"
        >
          {ELEVATION_STOPS.map((stop) => {
            const isSelected = stop.id === activeStop.id;
            return (
              <button
                key={stop.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(stop.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-pine text-mist'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {stop.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden border border-mist-line bg-[#eef1ec] p-4 sm:p-6">
            <svg
              viewBox="0 0 780 300"
              className="h-auto w-full"
              role="img"
              aria-label="Biểu đồ mặt cắt độ cao giữa thị trấn Sa Pa, đèo Ô Quy Hồ và đỉnh Fansipan"
            >
              <defs>
                <linearGradient id="mountainFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e352e" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#13231e" stopOpacity="0.03" />
                </linearGradient>
                <linearGradient id="mistBand" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[
                { label: '3.000 m', y: 66 },
                { label: '2.000 m', y: 158 },
                { label: '1.500 m', y: 215 },
              ].map((line) => (
                <g key={line.label}>
                  <line
                    x1="64"
                    y1={line.y}
                    x2="754"
                    y2={line.y}
                    stroke="#c9d0c8"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <text
                    x="10"
                    y={line.y + 4}
                    fill="#505d56"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {line.label}
                  </text>
                </g>
              ))}

              <path
                d="M 64 268 L 110 245 Q 145 225 170 215 Q 230 198 290 212 Q 350 185 410 158 Q 470 132 515 168 Q 578 122 650 56 Q 700 94 754 155 L 754 268 Z"
                fill="url(#mountainFill)"
              />
              <path
                d="M 64 268 L 110 245 Q 145 225 170 215 Q 230 198 290 212 Q 350 185 410 158 Q 470 132 515 168 Q 578 122 650 56 Q 700 94 754 155"
                fill="none"
                stroke="#13231e"
                strokeWidth="2.2"
              />

              <rect x="64" y="138" width="690" height="22" fill="url(#mistBand)" opacity="0.5" />

              {ELEVATION_STOPS.map((stop) => {
                const isSelected = stop.id === activeStop.id;
                return (
                  <g
                    key={stop.id}
                    className="cursor-pointer"
                    onClick={() => setActiveId(stop.id)}
                  >
                    <line
                      x1={stop.cx}
                      y1={stop.cy}
                      x2={stop.cx}
                      y2="268"
                      stroke={isSelected ? '#9a6b26' : '#9ca7a0'}
                      strokeWidth={isSelected ? 1.6 : 1}
                      strokeDasharray={isSelected ? 'none' : '3 3'}
                    />
                    <circle
                      cx={stop.cx}
                      cy={stop.cy}
                      r={isSelected ? 11 : 7}
                      fill={isSelected ? '#9a6b26' : '#f6f7f5'}
                      fillOpacity={isSelected ? 0.2 : 1}
                      stroke={isSelected ? '#9a6b26' : '#13231e'}
                      strokeWidth={isSelected ? 2 : 1.5}
                    />
                    <circle
                      cx={stop.cx}
                      cy={stop.cy}
                      r={isSelected ? 4.5 : 3}
                      fill={isSelected ? '#9a6b26' : '#13231e'}
                    />
                    <text
                      x={stop.cx}
                      y={stop.cy - 20}
                      textAnchor="middle"
                      fill={isSelected ? '#13231e' : '#505d56'}
                      fontSize="12"
                      fontWeight={isSelected ? '600' : '500'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {stop.label}
                    </text>
                    <text
                      x={stop.cx}
                      y="286"
                      textAnchor="middle"
                      fill="#505d56"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {stop.altitudeDisplay}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-4">
          <p className="font-mono text-xs tabular-nums text-ochre">
            Độ cao · {activeStop.altitudeDisplay}
          </p>
          <h4 className="mt-2 font-serif text-3xl font-medium text-ink">
            {activeStop.label}
          </h4>
          <p className="mt-2 text-xs font-medium text-ink-muted">
            {activeStop.climate}
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-ink-muted">
            {activeStop.summary}
          </p>
          <div className="mt-6 border-t border-mist-line pt-4 text-xs text-ink-muted">
            Chọn từng điểm mốc trên biểu đồ để đối chiếu độ cao và đặc điểm khí hậu của Sa Pa.
          </div>
        </div>
      </div>
    </div>
  );
}
