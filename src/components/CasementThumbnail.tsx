
import { useId } from 'react'

type Props = {
  configuration?: string
  color?: string
  interiorColor?: string
  exteriorColor?: string
  grids?: string
  gridPattern?: string
  width?: string | number
  height?: string | number
}

const palette: Record<string, string> = {
  White: '#f4f3ee',
  Black: '#292b2d',
  Bronze: '#615344',
  Beige: '#d3c3a8',
  Almond: '#e0d5bf',
  Custom: '#a6a6a6',
}

export default function CasementThumbnail({
  configuration = 'Left Hinge',
  color = 'White',
  interiorColor,
  exteriorColor,
  grids = 'No',
  gridPattern = 'None',
  width,
  height,
}: Props) {
  const uid = useId().replace(/:/g, '')

  const interior = interiorColor || 'White'
  const exterior = exteriorColor || color

  const w = Number(width)
  const h = Number(height)

  const ratio =
    Number.isFinite(w) &&
    Number.isFinite(h) &&
    w > 0 &&
    h > 0
      ? Math.max(0.45, Math.min(1.6, w / h))
      : 0.72

  const glassH = 76
  const glassW = Math.min(39, 57 * ratio)

  const match = gridPattern.match(/^(\d+)x(\d+)$/i)
  const cols = match ? Number(match[1]) : 1
  const rows = match ? Number(match[2]) : 1

  const hasGrids =
    grids === 'Yes' && gridPattern !== 'None'

  const prairie = /prairie/i.test(gridPattern)

  function windowView(
    side: 'Interior' | 'Exterior',
    finishName: string,
    centerX: number
  ) {
    const finish = palette[finishName] || palette.White
    const dark = finishName === 'White' ? '#92999c' : '#252525'

    const x = centerX - glassW / 2
    const y = 12

    const rightHinge = configuration === 'Right Hinge'
    const hingeRight =
      side === 'Interior' ? rightHinge : !rightHinge

    return (
      <g key={side}>
        <rect
          x={x - 5}
          y={y - 5}
          width={glassW + 10}
          height={glassH + 10}
          rx="1"
          fill={finish}
          stroke={dark}
          strokeWidth="1.4"
        />

        <rect
          x={x}
          y={y}
          width={glassW}
          height={glassH}
          fill={`url(#glass-${uid})`}
          stroke={finish}
          strokeWidth="3"
        />

        {hasGrids && match &&
          Array.from(
            { length: Math.max(0, cols - 1) },
            (_, i) => (
              <line
                key={`v-${i}`}
                x1={x + glassW * (i + 1) / cols}
                x2={x + glassW * (i + 1) / cols}
                y1={y + 2}
                y2={y + glassH - 2}
                stroke={finish}
                strokeWidth="1.8"
              />
            )
          )}

        {hasGrids && match &&
          Array.from(
            { length: Math.max(0, rows - 1) },
            (_, i) => (
              <line
                key={`h-${i}`}
                x1={x + 2}
                x2={x + glassW - 2}
                y1={y + glassH * (i + 1) / rows}
                y2={y + glassH * (i + 1) / rows}
                stroke={finish}
                strokeWidth="1.8"
              />
            )
          )}

        {hasGrids && prairie && (
          <path
            d={`
              M ${x + glassW * .22} ${y + 2}
              V ${y + glassH - 2}
              M ${x + glassW * .78} ${y + 2}
              V ${y + glassH - 2}
              M ${x + 2} ${y + glassH * .22}
              H ${x + glassW - 2}
              M ${x + 2} ${y + glassH * .78}
              H ${x + glassW - 2}
            `}
            stroke={finish}
            strokeWidth="1.8"
            fill="none"
          />
        )}

        <path
          d={hingeRight
            ? `M ${x + glassW - 3} ${y + 6}
               L ${x + glassW - 12} ${y + glassH / 2}
               L ${x + glassW - 3} ${y + glassH - 6}`
            : `M ${x + 3} ${y + 6}
               L ${x + 12} ${y + glassH / 2}
               L ${x + 3} ${y + glassH - 6}`
          }
          fill="none"
          stroke={dark}
          strokeWidth="1.1"
          opacity=".75"
        />

        <circle
          cx={hingeRight ? x + glassW - 2 : x + 2}
          cy={y + glassH / 2}
          r="2"
          fill={dark}
        />

        <rect
          x={x - 7}
          y={y + glassH + 5}
          width={glassW + 14}
          height="3"
          rx="1"
          fill="#c8c5bf"
        />

        <text
          x={centerX}
          y="107"
          textAnchor="middle"
          fontSize="9"
          fontWeight="600"
          fill="#555"
        >
          {side === 'Interior' ? 'INT.' : 'EXT.'}
        </text>
      </g>
    )
  }

  return (
    <svg
      viewBox="0 0 120 115"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`Casement ${configuration},
        interior ${interior}, exterior ${exterior},
        grids ${gridPattern}`}
    >
      <defs>
        <linearGradient
          id={`glass-${uid}`}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stopColor="#d4edf8" />
          <stop offset="65%" stopColor="#91c9e2" />
          <stop offset="100%" stopColor="#d8eff4" />
        </linearGradient>
      </defs>

      {windowView('Interior', interior, 32)}
      {windowView('Exterior', exterior, 88)}
    </svg>
  )
}
