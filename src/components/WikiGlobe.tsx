/**
 * PLACEHOLDER — simplified puzzle-globe mark used in the hero "Featured Profile" slot.
 * TODO(client): swap for the official Wikipedia logo asset if brand-accurate artwork is wanted.
 */
export function WikiGlobe({ className = '' }: { className?: string }) {
  const marks: [number, number, string, number][] = [
    [30, 14, 'W', 11], [20, 26, 'Ω', 8], [41, 24, 'あ', 8], [27, 38, 'Ж', 9],
    [40, 40, 'ñ', 8], [16, 44, 'ß', 7], [32, 50, 'λ', 8], [46, 32, '字', 8],
  ]
  return (
    <svg aria-hidden viewBox="0 0 60 60" className={className}>
      <defs>
        <radialGradient id="wg" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#d9d9d9" />
          <stop offset="1" stopColor="#8d8d8d" />
        </radialGradient>
      </defs>
      <circle cx="30" cy="30" r="28" fill="url(#wg)" />
      <g fill="#3b3b3b" fontFamily="serif" textAnchor="middle" opacity="0.85">
        {marks.map(([x, y, ch, s]) => (
          <text key={ch} x={x} y={y} fontSize={s}>
            {ch}
          </text>
        ))}
      </g>
    </svg>
  )
}