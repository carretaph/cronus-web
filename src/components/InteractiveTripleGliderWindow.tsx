import { useId, useState } from 'react'

type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'
type View = 'Interior' | 'Exterior' | 'Window Only'
type Ratio = '1:1:1' | '1:2:1'

type Props = {
  color?: Color
  gridPattern?: Grid
  units?: 1 | 2 | 3
  view?: View
  ratio?: Ratio
  showControls?: boolean
}

const finishes = {
  White: { main: '#f4f3ee', light: '#ffffff', dark: '#aeb3b3' },
  Beige: { main: '#c9b99b', light: '#e5d8c2', dark: '#8e806a' },
  Bronze: { main: '#514638', light: '#756755', dark: '#29241f' },
  Black: { main: '#25282b', light: '#50565a', dark: '#101315' },
}

export default function InteractiveTripleGliderWindow({
  color = 'White',
  gridPattern = 'None',
  units = 1,
  view = 'Interior',
  ratio = '1:1:1',
  showControls = true,
}: Props) {
  const [leftOpening, setLeftOpening] = useState(0)
  const [rightOpening, setRightOpening] = useState(0)
  const id = useId().replace(/:/g, '')
  const finish = finishes[color]

  const sceneW = 950
  const sceneH = 560
  const unitW = 700
  const unitH = 360
  const mullion = 12
  const totalW = units * unitW + (units - 1) * mullion
  const winX = (sceneW - totalW) / 2
  const winY = 90
  const noWall = view === 'Window Only'
  const wall = view === 'Exterior' ? '#c9bca9' : '#e9e0d3'
  const photo = view === 'Exterior'
    ? 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'
    : '/window-scenes/florida-garden.png'

  const weights = ratio === '1:2:1' ? [1, 2, 1] : [1, 1, 1]
  const innerW = unitW - 20
  const totalWeight = weights.reduce((a, b) => a + b, 0)
  const widths = weights.map(w => innerW * w / totalWeight)

  const isPrairie = gridPattern === 'Prairie' || gridPattern === 'Double Prairie'
  const [cols, rows] = gridPattern === 'None' || isPrairie
    ? [1, 1]
    : gridPattern.split('x').map(Number)

  const drawGrids = (x: number, y: number, w: number, h: number) => {
    if (gridPattern === 'None') return null

    if (isPrairie) {
      return Array.from({
        length: gridPattern === 'Double Prairie' ? 2 : 1,
      }, (_, i) => {
        const offset = 10 + i * 9
        return (
          <g key={i} stroke={finish.main} strokeWidth="2.5">
            <line x1={x + offset} y1={y} x2={x + offset} y2={y + h} />
            <line x1={x + w - offset} y1={y} x2={x + w - offset} y2={y + h} />
            <line x1={x} y1={y + offset} x2={x + w} y2={y + offset} />
            <line x1={x} y1={y + h - offset} x2={x + w} y2={y + h - offset} />
          </g>
        )
      })
    }

    return (
      <g stroke={finish.main} strokeWidth="2.5">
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

  const drawSash = (
    x: number,
    y: number,
    w: number,
    h: number,
    key: string
  ) => (
    <g key={key}>
      <rect x={x} y={y} width={w} height={h}
        fill="rgba(165,205,225,.10)"
        stroke={finish.main} strokeWidth="7" />
      <rect x={x + 4} y={y + 4}
        width={Math.max(1, w - 8)} height={h - 8}
        fill={`url(#${id}-reflection)`} />
      {drawGrids(x + 4, y + 4, Math.max(1, w - 8), h - 8)}
    </g>
  )

  return (
    <div
      data-layout="TRIPLE_GLIDER_SIDE_LAYOUT_V1"
      style={{
        display: 'grid',
        gridTemplateColumns: showControls ? 'minmax(0, 7fr) minmax(260px, 3fr)' : 'minmax(0, 1fr)',
        gap: 20,
        alignItems: 'start',
        width: '100%',
      }}
    >
      <div style={{ minWidth: 0 }}>
      <svg
        viewBox={`0 0 ${sceneW} ${sceneH}`}
        width="100%"
        style={{ display: 'block', width: '100%' }}
        role="img"
        aria-label={`Triple Glider ${ratio}, ${units} units`}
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
            <stop offset="0%" stopColor="#fff" stopOpacity=".18" />
            <stop offset="100%" stopColor="#91bdd0" stopOpacity=".08" />
          </linearGradient>
        </defs>

        {!noWall && (
          <>
            <rect width={sceneW} height={sceneH} fill={`url(#${id}-wall)`} />
            {view === 'Interior' && (
              <>
                <path d="M0 455 H850" stroke="#f8f4ed" strokeWidth="14" />
                <path d="M0 466 H850" stroke="#c5b8a6" strokeWidth="3" />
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
          const y = winY + 12
          const h = unitH - 24
          const leftX = x + 10
          const centerX = leftX + widths[0]
          const rightX = centerX + widths[1]
          const leftTravel = widths[0] * leftOpening / 100
          const rightTravel = widths[2] * rightOpening / 100

          return (
            <g key={unit}>
              <defs>
                <clipPath id={`${id}-clip-${unit}`}>
                  <rect x={x + 7} y={winY + 7}
                    width={unitW - 14} height={unitH - 14} />
                </clipPath>
              </defs>

              <rect x={x} y={winY}
                width={unitW} height={unitH} fill={finish.main} />

              <g clipPath={`url(#${id}-clip-${unit})`}>
                <image href={photo}
                  x={x} y={winY}
                  width={unitW} height={unitH}
                  preserveAspectRatio="xMidYMid slice"
                />
                {noWall && (
                  <rect x={x} y={winY} width={unitW} height={unitH}
                    fill="#94bfd2" opacity=".4" />
                )}

                {/* Fixed center remains in front */}
                {drawSash(centerX, y, widths[1], h, 'center')}

                {/* Left sash moves toward the center */}
                <g transform={`translate(${leftTravel} 0)`}>
                  {drawSash(leftX, y, widths[0], h, 'left')}
                </g>

                {/* Right sash moves toward the center */}
                <g transform={`translate(${-rightTravel} 0)`}>
                  {drawSash(rightX, y, widths[2], h, 'right')}
                </g>
              </g>

              <rect x={x} y={winY}
                width={unitW} height={unitH}
                fill="none"
                stroke={`url(#${id}-frame)`}
                strokeWidth="13"
              />

              <rect x={x + 12} y={winY + unitH - 10}
                width={unitW - 24} height="4"
                fill={finish.dark} opacity=".35"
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
            fill={`url(#${id}-frame)`} />
        ))}

        {!noWall && (
          <rect x={winX - 22} y={winY + unitH + 7}
            width={totalW + 44} height="12" rx="2"
            fill={`url(#${id}-frame)`}
            stroke={finish.dark} strokeWidth=".8" />
        )}

        <text x={sceneW / 2} y="535"
          textAnchor="middle" fontSize="15" fill="#514b44">
          {view === 'Interior' ? 'INTERIOR VIEW'
            : view === 'Exterior' ? 'EXTERIOR VIEW' : 'WINDOW ONLY'}
        </text>
      </svg>
      </div>

      <div style={{
        width: '100%',
        display: showControls ? 'block' : 'none',
          margin: 0,
        padding: 20,
        background: '#fff',
        border: '1px solid #ddd',
        borderRadius: 10,
      }}>
        <div style={{ fontWeight: 600, marginBottom: 14 }}>
          Triple Glider Operation — {ratio}
        </div>

        <label style={{ display: 'block', marginBottom: 15 }}>
          <div>Left Panel — {leftOpening}% Open</div>
          <input type="range" min="0" max="100"
            value={leftOpening}
            onChange={e => setLeftOpening(Number(e.target.value))}
            style={{ width: '100%' }} />
        </label>

        <label style={{ display: 'block', marginBottom: 15 }}>
          <div>Right Panel — {rightOpening}% Open</div>
          <input type="range" min="0" max="100"
            value={rightOpening}
            onChange={e => setRightOpening(Number(e.target.value))}
            style={{ width: '100%' }} />
        </label>

        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button"
            onClick={() => { setLeftOpening(0); setRightOpening(0) }}
            style={{ flex: 1, padding: 10, cursor: 'pointer' }}>
            Close Both
          </button>
          <button type="button"
            onClick={() => { setLeftOpening(100); setRightOpening(100) }}
            style={{ flex: 1, padding: 10, cursor: 'pointer' }}>
            Open Both
          </button>
        </div>
      </div>
    </div>
  )
}
