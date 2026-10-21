import { useId, useState } from 'react'

type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'
type View = 'Interior' | 'Exterior' | 'Window Only'

type Props = {
  color?: Color
  gridPattern?: Grid
  units?: 1 | 2 | 3
  view?: View
  showControls?: boolean
  leftOpening?: number
  rightOpening?: number
}

const finishes = {
  White: { main: '#f4f3ee', light: '#ffffff', dark: '#aeb3b3' },
  Beige: { main: '#c9b99b', light: '#e5d8c2', dark: '#8e806a' },
  Bronze: { main: '#514638', light: '#756755', dark: '#29241f' },
  Black: { main: '#25282b', light: '#50565a', dark: '#101315' },
}

export default function InteractiveSlidingWindow({
  color = 'White',
  gridPattern = 'None',
  units = 1,
  view = 'Interior',
  showControls = true,
  leftOpening: controlledLeftOpening,
  rightOpening: controlledRightOpening,
}: Props) {
  const [leftOpening, setLeftOpening] = useState(0)
  const [rightOpening, setRightOpening] = useState(0)
  const id = useId().replace(/:/g, '')
  const displayedLeftOpening = controlledLeftOpening ?? leftOpening
  const displayedRightOpening = controlledRightOpening ?? rightOpening
  const finish = finishes[color]

  const sceneW = 550
  const sceneH = 420
  const unitW = 220
  const unitH = 205
  const mullion = 12
  const totalW = units * unitW + (units - 1) * mullion
  const winX = (sceneW - totalW) / 2
  const winY = 100
  const noWall = view === 'Window Only'
  const wall = view === 'Exterior' ? '#c9bca9' : '#e9e0d3'

  const photo = view === 'Exterior'
    ? 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'
    : '/window-scenes/florida-garden.png'

  const isPrairie = gridPattern === 'Prairie' || gridPattern === 'Double Prairie'
  const [cols, rows] = gridPattern === 'None' || isPrairie
    ? [1, 1]
    : gridPattern.split('x').map(Number)

  const leftTravel = 97 * displayedLeftOpening / 100
  const rightTravel = 97 * displayedRightOpening / 100

  const drawGrids = (x: number, y: number, w: number, h: number) => {
    if (gridPattern === 'None') return null

    if (isPrairie) {
      return Array.from({
        length: gridPattern === 'Double Prairie' ? 2 : 1,
      }, (_, i) => {
        const offset = 14 + i * 13
        return (
          <g key={i} stroke={finish.main} strokeWidth="3">
            <line x1={x + offset} y1={y}
              x2={x + offset} y2={y + h} />
            <line x1={x + w - offset} y1={y}
              x2={x + w - offset} y2={y + h} />
            <line x1={x} y1={y + offset}
              x2={x + w} y2={y + offset} />
            <line x1={x} y1={y + h - offset}
              x2={x + w} y2={y + h - offset} />
          </g>
        )
      })
    }

    return (
      <g stroke={finish.main} strokeWidth="3">
        {Array.from({ length: cols - 1 }, (_, i) => (
          <line key={`v-${i}`}
            x1={x + w * (i + 1) / cols} y1={y}
            x2={x + w * (i + 1) / cols} y2={y + h} />
        ))}
        {Array.from({ length: rows - 1 }, (_, i) => (
          <line key={`h-${i}`}
            x1={x} y1={y + h * (i + 1) / rows}
            x2={x + w} y2={y + h * (i + 1) / rows} />
        ))}
      </g>
    )
  }

  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox={`0 0 ${sceneW} ${sceneH}`}
        width="100%"
        style={{ display: 'block', maxWidth: 1050 }}
        role="img"
        aria-label={`Interactive Sliding Window ${units} units`}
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
            <stop offset="0%" stopColor="#fff" stopOpacity=".19" />
            <stop offset="100%" stopColor="#91bdd0" stopOpacity=".10" />
          </linearGradient>
          <pattern id={`${id}-stucco`} width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="4" r="1" fill="#786f62" opacity=".15" />
            <circle cx="10" cy="9" r=".8" fill="#fff" opacity=".24" />
          </pattern>
        </defs>

        {!noWall && (
          <>
            <rect width={sceneW} height={sceneH} fill={`url(#${id}-wall)`} />
            {view === 'Exterior' && (
              <rect width={sceneW} height={sceneH} fill={`url(#${id}-stucco)`} />
            )}
            {view === 'Interior' && (
              <>
                <path d="M0 365 H550" stroke="#f8f4ed" strokeWidth="14" />
                <path d="M0 376 H550" stroke="#c5b8a6" strokeWidth="3" />
              </>
            )}
          </>
        )}

        <rect x={winX - 12} y={winY - 12}
          width={totalW + 24} height={unitH + 24}
          fill="#111" opacity=".10" />

        <rect x={winX - 10} y={winY - 10}
          width={totalW + 20} height={unitH + 20}
          fill={`url(#${id}-frame)`}
          stroke={finish.dark} strokeWidth="2" />

        {Array.from({ length: units }, (_, unit) => {
          const x = winX + unit * (unitW + mullion)
          const leftX = x + 13
          const rightX = x + 110
          const paneY = winY + 14
          const paneH = unitH - 28

          return (
            <g key={unit}>
              <defs>
                <clipPath id={`${id}-unit-${unit}`}>
                  <rect x={x + 7} y={winY + 7}
                    width={unitW - 14} height={unitH - 14} />
                </clipPath>
              </defs>

              <rect x={x} y={winY}
                width={unitW} height={unitH}
                fill={finish.main} />

              <g clipPath={`url(#${id}-unit-${unit})`}>
                <image href={photo}
                  x={x} y={winY}
                  width={unitW} height={unitH}
                  preserveAspectRatio="xMidYMid slice"
                />

                {noWall && (
                  <rect x={x} y={winY} width={unitW} height={unitH}
                    fill="#94bfd2" opacity=".45" />
                )}

                {/* Left sash moves behind the right sash */}
                <g transform={`translate(${leftTravel} 0)`}>
                  <rect x={leftX - 4} y={paneY - 4}
                    width="105" height={paneH + 8}
                    fill="rgba(175,210,225,.12)"
                    stroke={finish.main}
                    strokeWidth="8"
                  />

                  <rect x={leftX} y={paneY}
                    width="97" height={paneH}
                    fill={`url(#${id}-reflection)`}
                  />

                  {drawGrids(leftX, paneY, 97, paneH)}
                </g>

                {/* Right sash slides left */}
                <g transform={`translate(${-rightTravel} 0)`}>
                <rect x={rightX - 4} y={paneY - 4}
                  width="105" height={paneH + 8}
                  fill="rgba(175,210,225,.10)"
                  stroke={finish.main}
                  strokeWidth="8"
                />

                <rect x={rightX} y={paneY}
                  width="97" height={paneH}
                  fill={`url(#${id}-reflection)`}
                />

                {drawGrids(rightX, paneY, 97, paneH)}
                </g>
              </g>

              {/* Fixed exterior frame */}
              <rect x={x} y={winY}
                width={unitW} height={unitH}
                fill="none"
                stroke={`url(#${id}-frame)`}
                strokeWidth="13"
              />

              {/* Sliding track */}
              <rect x={x + 12} y={winY + unitH - 10}
                width={unitW - 24} height="4"
                fill={finish.dark}
                opacity=".35"
              />
            </g>
          )
        })}

        {Array.from({ length: units - 1 }, (_, i) => (
          <rect key={i}
            x={winX + unitW + i * (unitW + mullion)}
            y={winY - 4}
            width={mullion}
            height={unitH + 8}
            fill={`url(#${id}-frame)`}
          />
        ))}

        {!noWall && (
          <rect x={winX - 22} y={winY + unitH + 7}
            width={totalW + 44} height="12" rx="2"
            fill={`url(#${id}-frame)`}
            stroke={finish.dark} strokeWidth=".8"
          />
        )}

        <text x={sceneW / 2} y="400"
          textAnchor="middle" fontSize="15" fill="#514b44">
          {view === 'Interior' ? 'INTERIOR VIEW'
            : view === 'Exterior' ? 'EXTERIOR VIEW' : 'WINDOW ONLY'}
        </text>
      </svg>

      {showControls && <div style={{
        maxWidth: 650,
        margin: '0 auto 20px',
        padding: 20,
        background: '#fff',
        border: '1px solid #ddd',
        borderRadius: 10,
      }}>
        <div style={{ fontWeight: 600, marginBottom: 18 }}>
          Sliding Window Operation
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Left Sash</span>
            <span>{leftOpening}% Open</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={leftOpening}
            onChange={e => setLeftOpening(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Right Sash</span>
            <span>{rightOpening}% Open</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={rightOpening}
            onChange={e => setRightOpening(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            onClick={() => { setLeftOpening(0); setRightOpening(0) }}
            style={{ flex: 1, padding: 10, cursor: 'pointer' }}
          >
            Close Both
          </button>
          <button
            type="button"
            onClick={() => { setLeftOpening(100); setRightOpening(100) }}
            style={{ flex: 1, padding: 10, cursor: 'pointer' }}
          >
            Open Both
          </button>
        </div>
      </div>}
    </div>
  )
}
