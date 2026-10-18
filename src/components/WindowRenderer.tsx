import { useId } from 'react'

type WindowRendererProps = {
  color?: 'White' | 'Beige' | 'Bronze' | 'Black'
  gridPattern?: 'None' | '2x2' | '2x3' | '3x2' | '3x3'
  units?: 1 | 2 | 3
}

export default function WindowRenderer({
  color = 'White',
  gridPattern = '3x3',
  units = 1,
}: WindowRendererProps) {
  const id = useId().replace(/:/g, '')
  const finishes = {
    White:  { frame: '#f5f5f2', highlight: '#ffffff', shadow: '#b4babd', grid: '#f8f8f6' },
    Beige:  { frame: '#c9b99b', highlight: '#e2d5bc', shadow: '#8e806a', grid: '#c9b99b' },
    Bronze: { frame: '#514638', highlight: '#756755', shadow: '#29241f', grid: '#514638' },
    Black:  { frame: '#25282b', highlight: '#50565a', shadow: '#101315', grid: '#292e32' },
  }
  const { frame, highlight, shadow, grid: gridColor } = finishes[color]

  const [cols, rows] = gridPattern === 'None'
    ? [1, 1]
    : gridPattern.split('x').map(Number)

  const unitWidth = 158
  const unitHeight = 264
  const mullion = 12
  const width = units * unitWidth + (units - 1) * mullion

  return (
    <svg
      viewBox={`0 0 ${width + 36} ${unitHeight + 36}`}
      width="100%"
      style={{ maxWidth: 700, display: 'block' }}
      role="img"
      aria-label={`${units} Double Hung, ${color}, ${gridPattern}`}
    >
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7297af" />
          <stop offset="35%" stopColor="#a9cad8" />
          <stop offset="70%" stopColor="#c7d9dc" />
          <stop offset="100%" stopColor="#718e8e" />
        </linearGradient>

        <linearGradient id={`${id}-reflection`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity=".28" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity=".04" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity=".12" />
        </linearGradient>

        <linearGradient id={`${id}-frame`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={highlight} />
          <stop offset="45%" stopColor={frame} />
          <stop offset="100%" stopColor={shadow} />
        </linearGradient>
      </defs>

      <rect
        x="12"
        y="12"
        width={width + 12}
        height={unitHeight + 12}
        rx="2"
        fill={shadow}
        opacity=".16"
      />

      {Array.from({ length: units }, (_, unit) => {
        const x = 18 + unit * (unitWidth + mullion)
        const y = 18
        const glassX = x + 13
        const glassWidth = unitWidth - 26
        const sashHeight = 110

        return (
          <g key={unit}>
            <rect
              x={x}
              y={y}
              width={unitWidth}
              height={unitHeight}
              fill={`url(#${id}-frame)`}
              stroke={shadow}
              strokeWidth="2"
            />

            <rect
              x={x + 5}
              y={y + 5}
              width={unitWidth - 10}
              height={unitHeight - 10}
              fill={shadow}
            />

            {[0, 1].map(sash => {
              const glassY = y + 13 + sash * 125

              return (
                <g key={sash}>
                  <rect
                    x={glassX}
                    y={glassY}
                    width={glassWidth}
                    height={sashHeight}
                    fill={`url(#${id}-glass)`}
                  />

                  <rect
                    x={glassX}
                    y={glassY}
                    width={glassWidth}
                    height={sashHeight}
                    fill={`url(#${id}-reflection)`}
                  />

                  {Array.from({ length: cols - 1 }, (_, i) => (
                    <line
                      key={`v-${i}`}
                      x1={glassX + (i + 1) * glassWidth / cols}
                      x2={glassX + (i + 1) * glassWidth / cols}
                      y1={glassY}
                      y2={glassY + sashHeight}
                      stroke={gridColor}
                      strokeWidth="5"
                    />
                  ))}

                  {Array.from({ length: rows - 1 }, (_, i) => (
                    <line
                      key={`h-${i}`}
                      x1={glassX}
                      x2={glassX + glassWidth}
                      y1={glassY + (i + 1) * sashHeight / rows}
                      y2={glassY + (i + 1) * sashHeight / rows}
                      stroke={gridColor}
                      strokeWidth="5"
                    />
                  ))}

                  <rect
                    x={glassX}
                    y={glassY}
                    width={glassWidth}
                    height={sashHeight}
                    fill="none"
                    stroke={highlight}
                    strokeWidth="3"
                  />

                  <rect
                    x={glassX + 2}
                    y={glassY + 2}
                    width={glassWidth - 4}
                    height={sashHeight - 4}
                    fill="none"
                    stroke={shadow}
                    strokeWidth="1.5"
                  />
                </g>
              )
            })}

            <rect
              x={x + 7}
              y={y + 123}
              width={unitWidth - 14}
              height="15"
              fill={`url(#${id}-frame)`}
              stroke={shadow}
              strokeWidth="1"
            />

            <rect
              x={x + 6}
              y={y + unitHeight - 9}
              width={unitWidth - 12}
              height="4"
              fill={highlight}
              opacity=".65"
            />
          </g>
        )
      })}

      {Array.from({ length: units - 1 }, (_, i) => {
        const x = 18 + (i + 1) * unitWidth + i * mullion

        return (
          <g key={`mullion-${i}`}>
            <rect
              x={x}
              y="18"
              width={mullion}
              height={unitHeight}
              fill={`url(#${id}-frame)`}
              stroke={shadow}
              strokeWidth="1"
            />
            <line
              x1={x + 3}
              x2={x + 3}
              y1="20"
              y2={unitHeight + 16}
              stroke={highlight}
              strokeWidth="1"
            />
          </g>
        )
      })}
    </svg>
  )
}
