import { useId } from 'react'

type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'
type View = 'Interior' | 'Exterior' | 'Window Only'

type Props = {
  color?: Color
  gridPattern?: Grid
  units?: 1 | 2 | 3
  view?: View
}

const finishes = {
  White:  { main: '#f4f3ee', light: '#ffffff', dark: '#aeb3b3' },
  Beige:  { main: '#c9b99b', light: '#e5d8c2', dark: '#8e806a' },
  Bronze: { main: '#514638', light: '#756755', dark: '#29241f' },
  Black:  { main: '#25282b', light: '#50565a', dark: '#101315' },
}

const garden = '/window-scenes/florida-garden.png'
const livingRoom =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'

export default function PhotographicDoubleHung({
  color = 'White',
  gridPattern = 'None',
  units = 1,
  view = 'Interior',
}: Props) {
  const id = useId().replace(/:/g, '')
  const finish = finishes[color]

  const isPrairie = gridPattern === 'Prairie' || gridPattern === 'Double Prairie'
  const [cols, rows] =
    gridPattern === 'None' || isPrairie
      ? [1, 1]
      : gridPattern.split('x').map(Number)

  const unitW = 172
  const unitH = 298
  const mullion = 12
  const totalW = units * unitW + (units - 1) * mullion

  const sceneW = 850
  const sceneH = 510
  const winX = (sceneW - totalW) / 2
  const winY = 70

  const photo = view === 'Exterior' ? livingRoom : garden
  const wall = view === 'Exterior' ? '#c9bca9' : '#e9e0d3'
  const noWall = view === 'Window Only'

  const panes = Array.from({ length: units }, (_, unit) => {
    const x = winX + unit * (unitW + mullion)
    const gx = x + 14

    return [0, 1].map(sash => ({
      key: `${unit}-${sash}`,
      x: gx,
      y: winY + 14 + sash * 141,
      w: unitW - 28,
      h: 127,
    }))
  }).flat()

  return (
    <svg
      viewBox={`0 0 ${sceneW} ${sceneH}`}
      width="100%"
      style={{ display: 'block', maxWidth: 1050 }}
      role="img"
      aria-label={`Double Hung ${units} units, ${color}, ${gridPattern}, ${view}`}
    >
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={wall} />
          <stop offset="100%" stopColor={view === 'Exterior' ? '#aa9d8a' : '#d9cebd'} />
        </linearGradient>

        <linearGradient id={`${id}-frame`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={finish.light} />
          <stop offset="55%" stopColor={finish.main} />
          <stop offset="100%" stopColor={finish.dark} />
        </linearGradient>

        <linearGradient id={`${id}-reflection`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity=".19" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity=".02" />
          <stop offset="100%" stopColor="#91bdd0" stopOpacity=".10" />
        </linearGradient>

        <clipPath id={`${id}-glass`}>
          {panes.map(p => (
            <rect
              key={p.key}
              x={p.x}
              y={p.y}
              width={p.w}
              height={p.h}
            />
          ))}
        </clipPath>

        <pattern
          id={`${id}-stucco`}
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3" cy="4" r="1" fill="#786f62" opacity=".15" />
          <circle cx="10" cy="9" r=".8" fill="#ffffff" opacity=".24" />
        </pattern>
      </defs>

      {!noWall && (
        <>
          <rect
            width={sceneW}
            height={sceneH}
            fill={`url(#${id}-wall)`}
          />
          {view === 'Exterior' && (
            <rect
              width={sceneW}
              height={sceneH}
              fill={`url(#${id}-stucco)`}
            />
          )}
          {view === 'Interior' && (
            <>
              <path
                d="M0 455 H850"
                stroke="#f8f4ed"
                strokeWidth="14"
              />
              <path
                d="M0 466 H850"
                stroke="#c5b8a6"
                strokeWidth="3"
              />
            </>
          )}
        </>
      )}

      <rect
        x={winX - 12}
        y={winY - 12}
        width={totalW + 24}
        height={unitH + 24}
        fill="#111111"
        opacity=".10"
      />

      <rect
        x={winX - 10}
        y={winY - 10}
        width={totalW + 20}
        height={unitH + 20}
        fill={`url(#${id}-frame)`}
        stroke={finish.dark}
        strokeWidth="2"
      />

      <rect
        x={winX}
        y={winY}
        width={totalW}
        height={unitH}
        fill={finish.main}
      />

      {/* La fotografía existe únicamente dentro de los cristales. */}
      <g clipPath={`url(#${id}-glass)`}>
        <rect
          x={winX}
          y={winY}
          width={totalW}
          height={unitH}
          fill={view === 'Exterior' ? '#b6a18c' : '#94bfd2'}
        />
        {!noWall && (
          <image
            href={photo}
            x={winX}
            y={winY}
            width={totalW}
            height={unitH}
            preserveAspectRatio="xMidYMid slice"
          />
        )}
        <rect
          x={winX}
          y={winY}
          width={totalW}
          height={unitH}
          fill={`url(#${id}-reflection)`}
        />
      </g>

      {Array.from({ length: units }, (_, unit) => {
        const x = winX + unit * (unitW + mullion)

        return (
          <g key={unit}>
            <rect
              x={x}
              y={winY}
              width={unitW}
              height={unitH}
              fill="none"
              stroke={`url(#${id}-frame)`}
              strokeWidth="13"
            />

            {[0, 1].map(sash => {
              const p = panes[unit * 2 + sash]

              return (
                <g key={sash}>
                  <rect
                    x={p.x}
                    y={p.y}
                    width={p.w}
                    height={p.h}
                    fill="none"
                    stroke={finish.main}
                    strokeWidth="2"
                  />

                  {isPrairie && (
                    <g>
                      {Array.from(
                        { length: gridPattern === 'Double Prairie' ? 2 : 1 },
                        (_, i) => {
                          const offset = 14 + i * 13
                          const lineColor = finish.main

                          return (
                            <g key={`prairie-${i}`}>
                              <line
                                x1={p.x + offset}
                                y1={p.y}
                                x2={p.x + offset}
                                y2={p.y + p.h}
                                stroke={lineColor}
                                strokeWidth="3"
                              />
                              <line
                                x1={p.x + p.w - offset}
                                y1={p.y}
                                x2={p.x + p.w - offset}
                                y2={p.y + p.h}
                                stroke={lineColor}
                                strokeWidth="3"
                              />
                              <line
                                x1={p.x}
                                y1={p.y + offset}
                                x2={p.x + p.w}
                                y2={p.y + offset}
                                stroke={lineColor}
                                strokeWidth="3"
                              />
                              <line
                                x1={p.x}
                                y1={p.y + p.h - offset}
                                x2={p.x + p.w}
                                y2={p.y + p.h - offset}
                                stroke={lineColor}
                                strokeWidth="3"
                              />
                            </g>
                          )
                        }
                      )}
                    </g>
                  )}

                  {Array.from({ length: cols - 1 }, (_, i) => {
                    const gx = p.x + ((i + 1) * p.w) / cols
                    return (
                      <g key={`v${i}`}>
                        <line
                          x1={gx}
                          x2={gx}
                          y1={p.y}
                          y2={p.y + p.h}
                          stroke={finish.dark}
                          strokeWidth="6"
                        />
                        <line
                          x1={gx}
                          x2={gx}
                          y1={p.y}
                          y2={p.y + p.h}
                          stroke={finish.main}
                          strokeWidth="4"
                        />
                      </g>
                    )
                  })}

                  {Array.from({ length: rows - 1 }, (_, i) => {
                    const gy = p.y + ((i + 1) * p.h) / rows
                    return (
                      <g key={`h${i}`}>
                        <line
                          x1={p.x}
                          x2={p.x + p.w}
                          y1={gy}
                          y2={gy}
                          stroke={finish.dark}
                          strokeWidth="6"
                        />
                        <line
                          x1={p.x}
                          x2={p.x + p.w}
                          y1={gy}
                          y2={gy}
                          stroke={finish.main}
                          strokeWidth="4"
                        />
                      </g>
                    )
                  })}
                </g>
              )
            })}

            <rect
              x={x + 5}
              y={winY + 143}
              width={unitW - 10}
              height="13"
              fill={`url(#${id}-frame)`}
              stroke={finish.dark}
              strokeWidth="1.5"
            />
          </g>
        )
      })}


      {Array.from({ length: units - 1 }, (_, i) => {
        const x = winX + (i + 1) * unitW + i * mullion
        return (
          <rect
            key={i}
            x={x}
            y={winY - 2}
            width={mullion}
            height={unitH + 4}
            fill={`url(#${id}-frame)`}
            stroke={finish.dark}
            strokeWidth="1"
          />
        )
      })}

      <rect
        x={winX - 23}
        y={winY + unitH + 11}
        width={totalW + 46}
        height="12"
        rx="2"
        fill={`url(#${id}-frame)`}
        stroke={finish.dark}
        strokeWidth="1"
      />

      <text
        x="425"
        y="480"
        fontSize="15"
        textAnchor="middle"
        fill={noWall ? '#555' : '#514a43'}
      >
        {view === 'Interior'
          ? 'INTERIOR VIEW'
          : view === 'Exterior'
            ? 'EXTERIOR VIEW'
            : 'WINDOW ONLY'}
      </text>
    </svg>
  )
}
