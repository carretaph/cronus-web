import { useId } from 'react'

export type SpecialtyShape =
  | 'Full Circle'
  | 'Half Circle'
  | 'Quarter Circle'
  | 'Arch'
  | 'Eyebrow'
  | 'Gothic Arch'
  | 'Triangle'
  | 'Trapezoid'
  | 'Peak Pentagon'
  | 'Oval'
  | 'Quadrafoil'
  | 'Custom Shape'

export type SpecialtyColor = 'White' | 'Beige' | 'Bronze' | 'Black'
export type SpecialtyGrid = 'None' | '2x2' | '2x3' | '3x2' | '3x3'

type Props = {
  shape?: SpecialtyShape
  color?: SpecialtyColor
  gridPattern?: SpecialtyGrid
  mirrored?: boolean
  transparentGlass?: boolean
  view?: 'Interior' | 'Exterior' | 'Window Only'
}

const finishes = {
  White:  { frame: '#f5f5f2', light: '#ffffff', dark: '#a8afb4' },
  Beige:  { frame: '#c9b99b', light: '#e2d5bc', dark: '#8e806a' },
  Bronze: { frame: '#514638', light: '#756755', dark: '#29241f' },
  Black:  { frame: '#25282b', light: '#50565a', dark: '#101315' },
}

const paths: Record<SpecialtyShape, string> = {
  'Full Circle':
    'M 150 30 A 120 120 0 1 1 149.99 30 Z',
  'Half Circle':
    'M 30 240 L 30 150 A 120 120 0 0 1 270 150 L 270 240 Z',
  'Quarter Circle':
    'M 30 270 L 30 30 A 240 240 0 0 1 270 270 Z',
  'Arch':
    'M 30 270 L 30 130 A 120 100 0 0 1 270 130 L 270 270 Z',
  'Eyebrow':
    'M 30 270 L 30 110 Q 150 35 270 110 L 270 270 Z',
  'Gothic Arch':
    'M 30 270 L 30 130 Q 80 55 150 30 Q 220 55 270 130 L 270 270 Z',
  'Triangle':
    'M 150 30 L 270 270 L 30 270 Z',
  'Trapezoid':
    'M 100 30 L 270 30 L 270 270 L 30 270 Z',
  'Peak Pentagon':
    'M 30 270 L 30 115 L 150 30 L 270 115 L 270 270 Z',
  'Oval':
    'M 150 30 A 95 120 0 1 1 149.99 30 Z',
  'Quadrafoil':
    'M 150 45 C 185 15 215 55 210 90 C 245 85 285 115 255 150 C 285 185 245 215 210 210 C 215 245 185 285 150 255 C 115 285 85 245 90 210 C 55 215 15 185 45 150 C 15 115 55 85 90 90 C 85 55 115 15 150 45 Z',
  'Custom Shape':
    'M 30 270 L 30 100 L 95 30 L 215 50 L 270 140 L 270 270 Z',
}

export default function PhotographicSpecialtyWindow({
  shape = 'Arch',
  color = 'White',
  gridPattern = 'None',
  mirrored = false,
  transparentGlass = false,
  view = 'Interior',
}: Props) {
  const id = useId().replace(/:/g, '')
  const finish = finishes[color]
  const path = paths[shape]

  const [cols, rows] = gridPattern === 'None'
    ? [1, 1]
    : gridPattern.split('x').map(Number)

  const gridLines = []

  for (let i = 1; i < cols; i++) {
    const x = 30 + (240 * i) / cols
    gridLines.push(
      <line
        key={`v${i}`}
        x1={x}
        x2={x}
        y1="20"
        y2="280"
        stroke={finish.frame}
        strokeWidth="6"
      />
    )
  }

  for (let i = 1; i < rows; i++) {
    const y = 30 + (240 * i) / rows
    gridLines.push(
      <line
        key={`h${i}`}
        x1="20"
        x2="280"
        y1={y}
        y2={y}
        stroke={finish.frame}
        strokeWidth="6"
      />
    )
  }

  return (
    <svg
      viewBox="0 0 300 300"
      width="100%"
      style={{ maxWidth: 430, display: 'block' }}
      role="img"
      aria-label={`${shape}, ${color}, ${gridPattern}`}
    >
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#729bb5" />
          <stop offset="48%" stopColor="#c4dce5" />
          <stop offset="100%" stopColor="#7d9d98" />
        </linearGradient>

        <linearGradient id={`${id}-frame`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={finish.light} />
          <stop offset="50%" stopColor={finish.frame} />
          <stop offset="100%" stopColor={finish.dark} />
        </linearGradient>

        <clipPath id={`${id}-clip`}>
          <path d={path} />
        </clipPath>
      </defs>


      <g transform={mirrored ? 'translate(300 0) scale(-1 1)' : undefined}>
          <g clipPath={`url(#${id}-clip)`}>
            <image
              href={
                  view === 'Interior'
                    ? '/window-scenes/florida-garden.png'
                    : view === 'Exterior'
                      ? 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'
                      : ''
                }
              x="0"
              y="0"
              width="300"
              height="300"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
        <path
          d={path}
          fill={transparentGlass ? "rgba(255,255,255,.05)" : "rgba(255,255,255,.08)"}
        />

        <g clipPath={`url(#${id}-clip)`}>
          <path
            d="M 0 200 L 210 0 L 260 0 L 0 260 Z"
            fill="#ffffff"
            opacity=".12"
          />
          {gridLines}
        </g>

        <path
          d={path}
          fill="none"
          stroke={finish.dark}
          strokeWidth="20"
          strokeLinejoin="round"
        />

        <path
          d={path}
          fill="none"
          stroke={`url(#${id}-frame)`}
          strokeWidth="14"
          strokeLinejoin="round"
        />

        <path
          d={path}
          fill="none"
          stroke={finish.light}
          strokeWidth="2"
          strokeLinejoin="round"
          opacity=".65"
        />
      </g>
    </svg>
  )
}
