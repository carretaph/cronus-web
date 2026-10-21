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
  windowWidth?: number
  windowHeight?: number
}

const finishes = {
  White: { main: '#f4f3ee', light: '#ffffff', dark: '#aeb3b3' },
  Beige: { main: '#c9b99b', light: '#e5d8c2', dark: '#8e806a' },
  Bronze: { main: '#514638', light: '#756755', dark: '#29241f' },
  Black: { main: '#25282b', light: '#50565a', dark: '#101315' },
}

export default function InteractiveDoubleHungWindow({
  color = 'White',
  gridPattern = 'None',
  units = 1,
  view = 'Interior',
  showControls = true,
  windowWidth,
  windowHeight,
}: Props) {
  const id = useId().replace(/:/g, '')
  const [lower, setLower] = useState(0)
  const [upper, setUpper] = useState(0)
  const [lowerTilt, setLowerTilt] = useState(0)
  const [upperTilt, setUpperTilt] = useState(0)

  const finish = finishes[color]
  // CRONUS_DIMENSIONAL_PREVIEW_V4
  const unitH = 298
  const validSize =
    windowWidth !== undefined &&
    windowHeight !== undefined &&
    Number.isFinite(windowWidth) &&
    Number.isFinite(windowHeight) &&
    windowWidth > 0 &&
    windowHeight > 0

  const unitW = validSize
    ? Math.max(75, Math.min(390, unitH * windowWidth / windowHeight))
    : 172
  const mullion = 12
  const sceneW = 850
  const sceneH = 510
  const totalW = units * unitW + (units - 1) * mullion
  const winX = (sceneW - totalW) / 2
  const winY = 70
  const photo = view === 'Exterior'
    ? 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'
    : '/window-scenes/florida-garden.png'
  const noWall = view === 'Window Only'
  const isPrairie = gridPattern === 'Prairie' || gridPattern === 'Double Prairie'
  const [cols, rows] = gridPattern === 'None' || isPrairie
    ? [1, 1] : gridPattern.split('x').map(Number)

  const tilting = lowerTilt > 0 || upperTilt > 0
  const sliding = lower > 0 || upper > 0

  const sash = (
    x: number, y: number, w: number, h: number,
    key: string, tilt: number
  ) => {
    const innerX = 6
    const innerY = 6
    const innerW = w - 12
    const innerH = h - 12
    const prairieCount = gridPattern === 'Double Prairie' ? 2 : 1

    return (
      <g key={key} transform={`translate(${x} ${y})`}>
        <g style={{
          transformBox: 'fill-box',
          transformOrigin: 'center bottom',
          transform: `perspective(650px) rotateX(${-tilt * 0.78}deg)`,
          transition: 'transform 160ms ease-out',
        }}>
          {/* Sash perimeter: visible frame with transparent center */}
          <rect width={w} height={h}
            fill="none"
            stroke={finish.main}
            strokeWidth="12" />
          <rect x="6" y="6"
            width={w - 12} height={h - 12}
            fill="none"
            stroke={finish.dark}
            strokeWidth="1.5" />
          <rect x={innerX} y={innerY}
            width={innerW} height={innerH}
            fill="none" />
          {/* Transparent glass: scenery remains fixed behind the sash. */}
          <rect x={innerX} y={innerY}
            width={innerW} height={innerH}
            fill="#ffffff" opacity=".10" />

          {isPrairie && Array.from({ length: prairieCount }, (_, i) => {
            const o = 13 + i * 13
            return (
              <g key={i} stroke={finish.main} strokeWidth="3">
                <line x1={innerX + o} y1={innerY}
                  x2={innerX + o} y2={innerY + innerH} />
                <line x1={innerX + innerW - o} y1={innerY}
                  x2={innerX + innerW - o} y2={innerY + innerH} />
                <line x1={innerX} y1={innerY + o}
                  x2={innerX + innerW} y2={innerY + o} />
                <line x1={innerX} y1={innerY + innerH - o}
                  x2={innerX + innerW} y2={innerY + innerH - o} />
              </g>
            )
          })}

          {!isPrairie && gridPattern !== 'None' && (
            <g stroke={finish.main} strokeWidth="4">
              {Array.from({ length: cols - 1 }, (_, i) => {
                const gx = innerX + innerW * (i + 1) / cols
                return <line key={`v${i}`} x1={gx} y1={innerY}
                  x2={gx} y2={innerY + innerH} />
              })}
              {Array.from({ length: rows - 1 }, (_, i) => {
                const gy = innerY + innerH * (i + 1) / rows
                return <line key={`h${i}`} x1={innerX} y1={gy}
                  x2={innerX + innerW} y2={gy} />
              })}
            </g>
          )}

          <rect x="5" y="5" width={w - 10} height={h - 10}
            fill="none" stroke={finish.light} strokeWidth="3" />
          <rect x="0" y="0" width={w} height="7"
            fill={finish.light} opacity=".75" />
          <rect x="0" y={h - 8} width={w} height="8"
            fill={finish.dark} opacity=".6" />
        </g>
      </g>
    )
  }

  const control = (
    label: string, value: number, setter: (v: number) => void,
    disabled: boolean
  ) => (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between',
        marginBottom: 6, fontSize: 13, fontWeight: 600 }}>
        <span>{label}</span><span>{value}%</span>
      </div>
      <input type="range" min="0" max="100" value={value}
        disabled={disabled}
        onChange={e => setter(Number(e.target.value))}
        style={{ width: '100%', maxWidth: 140, accentColor: '#8E7854' }} />
    </div>
  )

  const button = (label: string, action: () => void, disabled = false) => (
    <button type="button" onClick={action} disabled={disabled}
      style={{ padding: '9px 13px', cursor: disabled ? 'not-allowed' : 'pointer',
        borderRadius: 6, border: '1px solid #ccc',
        background: '#f8f8f8' }}>
      {label}
    </button>
  )
  // DOUBLE_HUNG_COMPACT_V4
  return (
    <div style={{ width: '100%' }}>
      <style>{`
        .dh-side-layout {
          display: grid;
          grid-template-columns: 90px minmax(0, 1fr) 90px;
          gap: 6px;
          align-items: center;
          width: 100%;
        }
        /* DOUBLE_HUNG_HIDE_VIEW_BAR_V1 */
          .dh-preview-only .dh-window-center svg {
            clip-path: inset(0 0 5% 0);
          }
          .dh-preview-only {
            grid-template-columns: minmax(0, 1fr) !important;
          }
          .dh-preview-only .dh-side-panel {
            display: none !important;
          }
          .dh-preview-only .dh-window-center {
            grid-column: 1 !important;
            grid-row: 1 !important;
          }
          .dh-side-panel {
          min-width: 0;
          padding: 6px;
          background: white;
          border: 1px solid #ddd;
          border-radius: 10px;
        }
        .dh-side-panel { font-size: 11px; }
        .dh-side-panel input[type="range"] {
          max-width: 76px;
        }
        .dh-window-center {
          min-width: 0;
        }
        @media (max-width: 760px) {
          .dh-side-layout {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .dh-window-center {
            grid-column: 1 / -1;
            grid-row: 1;
          }
        }
      `}</style>

      <div className={showControls ? "dh-side-layout" : "dh-side-layout dh-preview-only"}>
        <div className="dh-side-panel">
          <h4 style={{ fontSize: 11, margin: '0 0 10px' }}>OPEN</h4>

          {control('Lower', lower, setLower, tilting)}
          {control('Upper', upper, setUpper, tilting)}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {button('Both', () => {
              setLower(100)
              setUpper(100)
            }, tilting)}

            {button('Close', () => {
              setLower(0)
              setUpper(0)
            }, tilting)}
          </div>
        </div>

        <div className="dh-window-center">
<svg viewBox={`0 0 ${sceneW} ${sceneH}`} width="100%"
        style={{ display: 'block', maxWidth: 1050, margin: 'auto',
          overflow: 'visible' }}
        role="img"
        aria-label={`Interactive Double Hung ${units} units`}>
        <defs>
          <linearGradient id={`${id}-frame`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={finish.light} />
            <stop offset="55%" stopColor={finish.main} />
            <stop offset="100%" stopColor={finish.dark} />
          </linearGradient>
          <clipPath id={`${id}-opening`}>
            {Array.from({ length: units }, (_, i) => (
              <rect key={i}
                x={winX + i * (unitW + mullion) + 7}
                y={winY + 7} width={unitW - 14}
                height={unitH - 14} />
            ))}
          </clipPath>
        </defs>

        {!noWall && (
          <>
            <rect width={sceneW} height={sceneH}
              fill={view === 'Exterior' ? '#c9bca9' : '#e9e0d3'} />
            {view === 'Interior' && showControls && (
              <>
                <path d="M0 455 H850" stroke="#f8f4ed"
                  strokeWidth="14" />
                <path d="M0 466 H850" stroke="#c5b8a6"
                  strokeWidth="3" />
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
        <rect x={winX} y={winY} width={totalW} height={unitH}
          fill={finish.dark} />

        <g clipPath={`url(#${id}-opening)`}>
          <rect x={winX} y={winY} width={totalW} height={unitH}
            fill="#a5c6d3" />
          {!noWall && (
            <image href={photo} x={winX} y={winY}
              width={totalW} height={unitH}
              preserveAspectRatio="xMidYMid slice" />
          )}
        </g>

        {Array.from({ length: units }, (_, i) => {
          const x = winX + i * (unitW + mullion)
          const sx = x + 7
          const sashW = unitW - 14
        const sashH = unitH / 2
        const travel = unitH * 110 / 298

          return (
            <g key={i}>
              <rect x={x} y={winY} width={unitW} height={unitH}
                fill="none" stroke={`url(#${id}-frame)`}
                strokeWidth="13" />

              {/* Upper sash moves downward */}
              {sash(sx, winY + 7 + upper * travel / 100,
                sashW, sashH, `upper-${i}`, upperTilt)}

              {/* Lower sash moves upward */}
              {sash(sx, winY + 7 + unitH / 2 - lower * travel / 100,
                sashW, sashH, `lower-${i}`, lowerTilt)}

              <rect x={x + 5} y={winY + unitH / 2 - 6}
                width={unitW - 10} height="8"
                fill={`url(#${id}-frame)`}
                stroke={finish.dark} strokeWidth="1" />
            </g>
          )
        })}

        {Array.from({ length: units - 1 }, (_, i) => (
          <rect key={i}
            x={winX + unitW + i * (unitW + mullion)}
            y={winY - 2} width={mullion}
            height={unitH + 4}
            fill={`url(#${id}-frame)`}
            stroke={finish.dark} />
        ))}

        <rect x={winX - 23} y={winY + unitH + 11}
          width={totalW + 46} height="12" rx="2"
          fill={`url(#${id}-frame)`}
          stroke={finish.dark} />

        {showControls && (
          <text x="425" y="480" textAnchor="middle"
            fontSize="15" fill="#514a43">
            {view === 'Interior' ? 'INTERIOR VIEW'
              : view === 'Exterior' ? 'EXTERIOR VIEW' : 'WINDOW ONLY'}
          </text>
        )}
      </svg>
        </div>

        <div className="dh-side-panel">
          <h4 style={{ fontSize: 11, margin: '0 0 10px' }}>TILT</h4>

          {view === 'Interior' ? (
            <>
              {control('Lower',
                lowerTilt, setLowerTilt, sliding)}

              {control('Upper',
                upperTilt, setUpperTilt, sliding)}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {button('Both', () => {
                  setLowerTilt(100)
                  setUpperTilt(100)
                }, sliding)}

                {button('Reset', () => {
                  setUpperTilt(0)
                  setLowerTilt(0)
                })}
              </div>
            </>
          ) : (
            <p style={{ fontSize: 12, color: '#666' }}>
              Tilt controls available in Interior View.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
