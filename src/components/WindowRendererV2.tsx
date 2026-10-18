import { useId } from 'react'

export type WindowType =
  | 'Double Hung'
  | 'Sliding Window'
  | 'Casement'
  | 'Awning'
  | 'Picture Window'

export type WindowColor = 'White' | 'Beige' | 'Bronze' | 'Black'
export type GridPattern = 'None' | '2x2' | '2x3' | '3x2' | '3x3'
export type WindowUnits = 1 | 2 | 3

type Props = {
  type?: WindowType
  color?: WindowColor
  gridPattern?: GridPattern
  units?: WindowUnits
  transparentGlass?: boolean
}

const finishes = {
  White: {
    frame: '#f5f5f2',
    light: '#ffffff',
    dark: '#b4babd',
  },
  Beige: {
    frame: '#c9b99b',
    light: '#e2d5bc',
    dark: '#8e806a',
  },
  Bronze: {
    frame: '#514638',
    light: '#756755',
    dark: '#29241f',
  },
  Black: {
    frame: '#25282b',
    light: '#50565a',
    dark: '#101315',
  },
}

export default function WindowRendererV2({
  type = 'Double Hung',
  color = 'White',
  gridPattern = 'None',
  units = 1,
  transparentGlass = false,
}: Props) {
  const id = useId().replace(/:/g, '')
  const finish = finishes[color]

  const [cols, rows] =
    gridPattern === 'None'
      ? [1, 1]
      : gridPattern.split('x').map(Number)

  const unitWidth = 160
  const unitHeight = 250
  const mullionWidth = 10
  const width = units * unitWidth + (units - 1) * mullionWidth

  function drawGlass(
    x: number,
    y: number,
    w: number,
    h: number,
    key: string,
  ) {
    return (
      <g key={key}>
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          fill={transparentGlass ? "rgba(170,210,225,.16)" : `url(#${id}-glass)`}
        />
        <path
          d={`M ${x} ${y + h * 0.58} L ${x + w * 0.6} ${y} H ${x + w * 0.8} L ${x} ${y + h * 0.85} Z`}
          fill="#ffffff"
          opacity=".10"
        />
        {Array.from({ length: cols - 1 }, (_, i) => {
          const gx = x + ((i + 1) * w) / cols
          return (
            <line
              key={`v-${i}`}
              x1={gx}
              x2={gx}
              y1={y}
              y2={y + h}
              stroke={finish.frame}
              strokeWidth="4"
            />
          )
        })}
        {Array.from({ length: rows - 1 }, (_, i) => {
          const gy = y + ((i + 1) * h) / rows
          return (
            <line
              key={`h-${i}`}
              x1={x}
              x2={x + w}
              y1={gy}
              y2={gy}
              stroke={finish.frame}
              strokeWidth="4"
            />
          )
        })}
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          fill="none"
          stroke={finish.dark}
          strokeWidth="2"
        />
      </g>
    )
  }

  function drawUnit(x: number, unit: number) {
    const y = 18
    const innerX = x + 12
    const innerY = y + 12
    const innerW = unitWidth - 24
    const innerH = unitHeight - 24

    return (
      <g key={unit}>
        <rect
          x={x}
          y={y}
          width={unitWidth}
          height={unitHeight}
          fill={`url(#${id}-frame)`}
          stroke={finish.dark}
          strokeWidth="2"
        />

        {type === 'Double Hung' ? (
          <>
            {drawGlass(innerX, innerY, innerW, 104, 'upper')}
            {drawGlass(innerX, innerY + 122, innerW, 104, 'lower')}
            <rect
              x={x + 6}
              y={y + 116}
              width={unitWidth - 12}
              height="12"
              fill={finish.frame}
              stroke={finish.dark}
            />
          </>
        ) : type === 'Sliding Window' ? (
          <>
            {drawGlass(innerX, innerY, 63, innerH, 'left')}
            {drawGlass(innerX + 73, innerY, 63, innerH, 'right')}
            <rect
              x={x + 75}
              y={innerY}
              width="10"
              height={innerH}
              fill={finish.frame}
              stroke={finish.dark}
            />
          </>
        ) : (
          <>
            {drawGlass(innerX, innerY, innerW, innerH, 'main')}
            {type === 'Casement' && (
              <g
                fill="none"
                stroke={finish.dark}
                strokeWidth="2"
                opacity=".65"
              >
                <path
                  d={`M ${innerX + innerW - 8} ${innerY + 12}
                     L ${innerX + 12} ${innerY + innerH / 2}
                     L ${innerX + innerW - 8} ${innerY + innerH - 12}`}
                  strokeDasharray="5 5"
                />
              </g>
            )}
            {type === 'Awning' && (
              <g
                fill="none"
                stroke={finish.dark}
                strokeWidth="2"
                opacity=".65"
              >
                <path
                  d={`M ${innerX + 12} ${innerY + 10}
                     L ${innerX + innerW / 2} ${innerY + innerH - 12}
                     L ${innerX + innerW - 12} ${innerY + 10}`}
                  strokeDasharray="5 5"
                />
              </g>
            )}
          </>
        )}
      </g>
    )
  }

  return (
    <svg
      viewBox={`0 0 ${width + 36} ${unitHeight + 36}`}
      width="100%"
      style={{ maxWidth: 750, display: 'block' }}
      role="img"
      aria-label={`${units} ${type}, ${color}, ${gridPattern}`}
    >
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7099b3" />
          <stop offset="50%" stopColor="#c0d9e2" />
          <stop offset="100%" stopColor="#799a94" />
        </linearGradient>
        <linearGradient id={`${id}-frame`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={finish.light} />
          <stop offset="50%" stopColor={finish.frame} />
          <stop offset="100%" stopColor={finish.dark} />
        </linearGradient>
      </defs>

      {Array.from({ length: units }, (_, i) =>
        drawUnit(18 + i * (unitWidth + mullionWidth), i),
      )}

      {Array.from({ length: units - 1 }, (_, i) => {
        const x = 18 + (i + 1) * unitWidth + i * mullionWidth
        return (
          <rect
            key={`mullion-${i}`}
            x={x}
            y="18"
            width={mullionWidth}
            height={unitHeight}
            fill={`url(#${id}-frame)`}
            stroke={finish.dark}
            strokeWidth="1"
          />
        )
      })}
    </svg>
  )
}
