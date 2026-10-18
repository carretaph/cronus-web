import { useEffect, useId, useState } from 'react'

type View = 'Interior' | 'Exterior' | 'Door Only'
type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3'

const finishes: Record<Color, { main: string; light: string; dark: string }> = {
  White: { main: '#f2f1eb', light: '#ffffff', dark: '#a5a7a4' },
  Beige: { main: '#c8b69b', light: '#e3d4bc', dark: '#897762' },
  Bronze: { main: '#514638', light: '#756755', dark: '#29241f' },
  Black: { main: '#25282b', light: '#50565a', dark: '#101315' },
}

const layouts: Record<number, string[]> = {
  2: ['XO', 'OX', 'XX'],
  3: ['OXO', 'XOO', 'OOX', 'XXO', 'OXX', 'XXX'],
  4: ['OXXO', 'XXXX', 'OXXX', 'XXXO'],
}

export type PhotographicDoorChanges = {
  openingDirection?: string
  pgtDoorSeries?: string
  hardwareStyle?: string
  trackSystem?: number
  configuration?: string
  color?: 'White' | 'Bronze' | 'Black' | 'Almond'
  grids?: 'Yes' | 'No'
  gridPattern?: string
  hardwareFinish?: 'White' | 'Black' | 'Bronze' | 'Satin Nickel' | 'Oil-Rubbed Bronze'
  handleSet?: string
}

type PhotographicDoorProps = {
  initial?: {
    openingDirection?: string
    pgtDoorSeries?: string
    hardwareStyle?: string
    trackSystem?: number
    configuration: string
    color: string
    grids: string
    gridPattern: string
    hardwareFinish: string
    handleSet: string
  }
  onApply?: (changes: PhotographicDoorChanges) => void
}

export default function PhotographicSlidingGlassDoor({
  initial,
  onApply,
}: PhotographicDoorProps = {}) {
  const uid = useId().replace(/:/g, '')
  const requestedConfig = initial?.configuration ?? 'XO'
  const initialConfig =
    /^[OX]{2,4}$/.test(requestedConfig) &&
    (layouts[requestedConfig.length] ?? []).includes(requestedConfig)
      ? requestedConfig
      : requestedConfig === '3 Panels'
        ? 'OXO'
        : requestedConfig === '4 Panels'
          ? 'OXXO'
          : 'XO'

  const initialColor: Color =
    initial?.color === 'Almond' ? 'Beige'
      : initial?.color === 'Bronze' ? 'Bronze'
      : initial?.color === 'Black' ? 'Black'
      : 'White'

  const normalizedGrid =
    initial?.grids === 'Yes'
      ? initial.gridPattern.replace(/\s/g, '')
      : 'None'

  const initialGrid: Grid =
    ['2x2', '2x3', '3x2', '3x3'].includes(normalizedGrid)
      ? normalizedGrid as Grid
      : 'None'

  const [panels, setPanels] = useState(initialConfig.length)
  const [configuration, setConfiguration] = useState(initialConfig)
  const [color, setColor] = useState<Color>(initialColor)
  const [grid, setGrid] = useState<Grid>(initialGrid)
  const [view, setView] = useState<View>('Interior')
  const [showOperation, setShowOperation] = useState(true)
  const [doorOpen, setDoorOpen] = useState(false)
  const [demoStep, setDemoStep] = useState(-1)
  const demoActive = configuration === 'XXX' && demoStep >= 0

  useEffect(() => {
    if (!demoActive) return

    const timer = window.setTimeout(() => {
      setDemoStep(step => step === 4 ? -1 : step + 1)
    }, demoStep === 1 || demoStep === 3 ? 1800 : 1100)

    return () => window.clearTimeout(timer)
  }, [demoActive, demoStep])
  const [openingDirection, setOpeningDirection] = useState<
    'Stack Left' | 'Stack Right' | 'Bi-Parting'
  >(
    initial?.openingDirection === 'Stack Left' ||
    initial?.openingDirection === 'Stack Right' ||
    initial?.openingDirection === 'Bi-Parting'
      ? initial.openingDirection
      : 'Bi-Parting'
  )

  const [showHandleGallery, setShowHandleGallery] = useState(false)
  const [pgtSeries, setPgtSeries] = useState<'standard' | 'ns'>(
    initial?.pgtDoorSeries === 'ns' ? 'ns' : 'standard'
  )
  const [hardwareStyle, setHardwareStyle] = useState(
    initial?.hardwareStyle || initial?.handleSet || 'Raised'
  )
  const [hardwareFinish, setHardwareFinish] = useState(
    ['White', 'Black', 'Satin Nickel', 'Oil-Rubbed Bronze'].includes(
      initial?.hardwareFinish ?? ''
    )
      ? initial!.hardwareFinish
      : initial?.hardwareFinish === 'Bronze'
        ? 'Oil-Rubbed Bronze'
        : 'White'
  )

  // PGT_HARDWARE_VALIDATION_V2
  // Restricción identificada para la serie NS.
  // Otras combinaciones requieren verificación con PGT.
  const hardwareCombinationValid = !(
    pgtSeries === 'ns' &&
    hardwareStyle === 'Modern' &&
    hardwareFinish === 'Satin Nickel'
  )

  const hardwareColors: Record<string, string> = {
    White: '#f5f4ef',
    Black: '#252525',
    Beige: '#c6b59b',
    'Satin Nickel': '#a6a7a3',
    'Oil-Rubbed Bronze': '#453329',
  }

  const finish = finishes[color]
  const width = 850
  const height = 510
  const doorW = panels === 2 ? 400 : panels === 3 ? 510 : 620
  const doorH = 355
  const doorX = (width - doorW) / 2
  const doorY = 65
  const panelW = doorW / panels
  const noWall = view === 'Door Only'
  const photo = view === 'Exterior'
    ? 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'
    : '/window-scenes/florida-garden.png'

  const directions =
    configuration === 'XXXX' || configuration === 'XXX'
      ? ['Stack Left', 'Stack Right', 'Bi-Parting']
      : configuration === 'OXO'
        ? ['Stack Left', 'Stack Right']
        : configuration === 'OXXO' || configuration === 'XX'
          ? ['Bi-Parting']
          : configuration === 'XO'
            ? ['Slide Right']
            : configuration === 'OX'
              ? ['Slide Left']
              : configuration.startsWith('X')
                ? ['Stack Right']
                : ['Stack Left']

  const selectedDirection = directions.includes(openingDirection)
    ? openingDirection
    : directions[0]

  const trackCount =
    configuration === 'XXXX' && selectedDirection !== 'Bi-Parting'
      ? 4
      : configuration === 'XXX' && selectedDirection !== 'Bi-Parting'
        ? 3
        : 2

  const canAnimate =
    configuration === 'XO' ||
    configuration === 'OX' ||
    configuration === 'OXO' ||
    configuration === 'XOO' ||
    configuration === 'OOX' ||
    configuration === 'XXO' ||
    configuration === 'OXX' ||
    configuration === 'XX' ||
    configuration === 'OXXO' ||
    configuration === 'XXX' ||
    configuration === 'XXXX' ||
    configuration === 'OXXX' ||
    configuration === 'XXXO'

  const getPanelOffset = (i: number) => {
    if (demoActive) {
      if (demoStep === 1) {
        return (panels - 1 - i) * panelW * 0.94
      }
      if (demoStep === 3) {
        return -i * panelW * 0.94
      }
      return 0
    }

    if (!doorOpen || !canAnimate) return 0

    if (
      configuration === 'XXXX' &&
      selectedDirection === 'Bi-Parting'
    ) {
      // Dos hojas se apilan a cada extremo.
      if (i === 0) return 0
      if (i === 1) return -panelW * 0.94
      if (i === 2) return panelW * 0.94
      if (i === 3) return 0
    }

    if (
      (configuration === 'XXX' || configuration === 'XXXX') &&
      selectedDirection === 'Stack Left'
    ) {
      // Los paneles se apilan sobre el primer panel.
      return -i * panelW * 0.94
    }

    if (
      (configuration === 'XXX' || configuration === 'XXXX') &&
      selectedDirection === 'Stack Right'
    ) {
      // Los paneles se apilan sobre el último panel.
      return (panels - 1 - i) * panelW * 0.94
    }

    if (configuration === 'OXO' && i === 1) {
      // El panel central se desliza sobre uno de los fijos.
      return selectedDirection === 'Stack Left'
        ? -panelW * 0.88
        : panelW * 0.88
    }

    if (configuration === 'XXO') {
      // Dos hojas móviles se apilan sobre el fijo derecho.
      if (i === 0) return panelW * 1.76
      if (i === 1) return panelW * 0.88
    }

    if (configuration === 'OXX') {
      // Dos hojas móviles se apilan sobre el fijo izquierdo.
      if (i === 1) return -panelW * 0.88
      if (i === 2) return -panelW * 1.76
    }

    if (configuration === 'OOX' && i === 2) {
      return -panelW * 0.88
    }

    if (configuration === 'XOO' && i === 0) {
      // El panel izquierdo se desliza sobre el fijo central.
      return panelW * 0.88
    }

    if (configuration === 'XO' && i === 0) {
      return panelW * 0.88
    }

    if (configuration === 'OX' && i === 1) {
      return -panelW * 0.88
    }

    if (configuration === 'XX') {
      // Los paneles se deslizan uno hacia el otro.
      // Permanecen dentro del marco.
      if (i === 0) return panelW * 0.88
      if (i === 1) return -panelW * 0.88
    }

    if (configuration === 'OXXX') {
      if (i === 1) return -panelW * 0.94
      if (i === 2) return -panelW * 1.88
      if (i === 3) return -panelW * 2.82
    }

    if (configuration === 'XXXO') {
      if (i === 0) return panelW * 2.82
      if (i === 1) return panelW * 1.88
      if (i === 2) return panelW * 0.94
    }

    if (configuration === 'OXXO') {
      if (i === 1) return -panelW * 0.88
      if (i === 2) return panelW * 0.88
    }

    return 0
  }

  const applyToQuote = () => {
    if (!onApply) return
    if (!hardwareCombinationValid) return

    const changes: PhotographicDoorChanges = {}

    if (!initial || configuration !== initialConfig) {
      changes.configuration = configuration
    }

    if (!initial || color !== initialColor) {
      changes.color = color === 'Beige' ? 'Almond' : color
    }

    if (!initial || grid !== initialGrid) {
      changes.grids = grid === 'None' ? 'No' : 'Yes'
      if (grid !== 'None') {
        changes.gridPattern = grid.replace('x', ' x ')
      }
    }

    const initialFinish =
      initial?.hardwareFinish === 'Bronze'
        ? 'Oil-Rubbed Bronze'
        : initial?.hardwareFinish ?? 'White'

    if (!initial || hardwareFinish !== initialFinish) {
      changes.hardwareFinish =
        hardwareFinish === 'Beige'
          ? 'White'
          : hardwareFinish as PhotographicDoorChanges['hardwareFinish']
    }

    if (!initial || hardwareStyle !== (initial.handleSet || 'Raised')) {
      changes.handleSet = hardwareStyle
    }

    if (!initial || selectedDirection !== initial.openingDirection) {
      changes.openingDirection = selectedDirection
    }

    if (!initial || pgtSeries !== (initial.pgtDoorSeries || 'standard')) {
      changes.pgtDoorSeries = pgtSeries
    }

    if (!initial || hardwareStyle !== (initial.hardwareStyle || initial.handleSet || 'Raised')) {
      changes.hardwareStyle = hardwareStyle
    }

    if (!initial || trackCount !== initial.trackSystem) {
      changes.trackSystem = trackCount
    }

    onApply(changes)
  }

  const selectPanels = (n: number) => {
    setDoorOpen(false)
    setDemoStep(-1)
    setPanels(n)
    setConfiguration(layouts[n][0])
  }

  const gridLines = (x: number, y: number, w: number, h: number) => {
    if (grid === 'None') return null
    const [cols, rows] = grid.split('x').map(Number)
    return (
      <g stroke={finish.main} strokeWidth="5">
        {Array.from({ length: cols - 1 }, (_, i) => (
          <line key={'v' + i}
            x1={x + w * (i + 1) / cols}
            x2={x + w * (i + 1) / cols}
            y1={y} y2={y + h} />
        ))}
        {Array.from({ length: rows - 1 }, (_, i) => (
          <line key={'h' + i}
            x1={x} x2={x + w}
            y1={y + h * (i + 1) / rows}
            y2={y + h * (i + 1) / rows} />
        ))}
      </g>
    )
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', color: '#292929' }}>
      {onApply && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
          <button
            type="button"
            onClick={applyToQuote}
            disabled={!hardwareCombinationValid}
            title={!hardwareCombinationValid
              ? 'Select a compatible hardware finish'
              : 'Apply specifications to quote'}
            style={{
              background: '#8E7854',
              color: '#fff',
              border: 0,
              borderRadius: 8,
              padding: '12px 22px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Save & Apply to Quote
          </button>
        </div>
      )}
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: 12,
        padding: 16, background: '#f5f5f5',
        borderRadius: 10, marginBottom: 16,
      }}>
        <label>Panels{' '}
          <select value={panels}
            onChange={e => selectPanels(Number(e.target.value))}>
            {[2, 3, 4].map(n =>
              <option key={n} value={n}>{n} Panels</option>)}
          </select>
        </label>

        <label>Configuration{' '}
          <select value={configuration}
            onChange={e => {
              setDoorOpen(false)
              setDemoStep(-1)
              setConfiguration(e.target.value)
            }}>
            {layouts[panels].map(c =>
              <option key={c} value={c}>{c}</option>)}
          </select>
        </label>

        <label>Opening Direction{' '}
          <select
            value={selectedDirection}
            onChange={e => setOpeningDirection(
              e.target.value as
                'Stack Left' | 'Stack Right' | 'Bi-Parting'
            )}
          >
            {directions.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </label>

        <label>Track System{' '}
          <select value={trackCount} disabled>
            <option value={2}>2 Tracks</option>
            <option value={3}>3 Tracks</option>
            <option value={4}>4 Tracks</option>
          </select>
        </label>


        {configuration !== 'XXX' && (
        <button
          type="button"
          disabled={!canAnimate || demoActive}
          onClick={() => setDoorOpen(v => !v)}
          style={{
            padding: '7px 16px',
            borderRadius: 6,
            border: '1px solid #999',
            background: canAnimate ? '#ffffff' : '#dddddd',
            cursor: canAnimate ? 'pointer' : 'not-allowed',
            fontWeight: 600,
          }}
        >
          {doorOpen ? 'Close Door' : 'Open Door'}
        </button>
        )}

        {configuration === 'XXX' && (
          <button
            type="button"
            disabled={demoActive}
            onClick={() => {
              setDoorOpen(false)
              setDemoStep(0)
            }}
            style={{
              padding: '7px 16px',
              borderRadius: 6,
              border: '1px solid #777',
              background: demoActive ? '#ddd' : '#fff',
              cursor: demoActive ? 'not-allowed' : 'pointer',
              fontWeight: 600,
            }}
          >
            {demoActive ? 'Playing Demo...' : 'Play Both Directions'}
          </button>
        )}

        <label>Color{' '}
          <select value={color}
            onChange={e => setColor(e.target.value as Color)}>
            {Object.keys(finishes).map(c =>
              <option key={c}>{c}</option>)}
          </select>
        </label>

        <label>Grids{' '}
          <select value={grid}
            onChange={e => setGrid(e.target.value as Grid)}>
            {(['None', '2x2', '2x3', '3x2', '3x3'] as Grid[])
              .map(g => <option key={g}>{g}</option>)}
          </select>
        </label>

        <label>View{' '}
          <select value={view}
            onChange={e => setView(e.target.value as View)}>
            {(['Interior', 'Exterior', 'Door Only'] as View[])
              .map(v => <option key={v}>{v}</option>)}
          </select>
        </label>

        <label>
          <input type="checkbox" checked={showOperation}
            onChange={e => setShowOperation(e.target.checked)} />
          {' '}Show X / O
        </label>
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 16,
        padding: 16,
        marginBottom: 16,
        background: '#ffffff',
        border: '2px solid #555',
        borderRadius: 10,
      }}>
        <strong>Hardware & Finishes</strong>

        <label>PGT Door Series{' '}
          <select
            value={pgtSeries}
            onChange={e => {
              const next = e.target.value as 'standard' | 'ns'
              setPgtSeries(next)
              setHardwareStyle('Raised')
              setShowHandleGallery(false)
            }}
          >
            <option value="standard">
              SGD5570 / SGD5470
            </option>
            <option value="ns">
              SGD5570NS / SGD5470NS
            </option>
          </select>
        </label>

        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setShowHandleGallery(v => !v)}
            aria-expanded={showHandleGallery}
            style={{
              padding: '8px 14px',
              background: '#fff',
              border: '1px solid #888',
              borderRadius: 6,
              cursor: 'pointer',
            }}
          >
            Handle Style: {hardwareStyle} {showHandleGallery ? '▲' : '▼'}
          </button>

          {showHandleGallery && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              zIndex: 30,
              width: 370,
              maxWidth: '85vw',
              padding: 14,
              marginTop: 6,
              background: '#fff',
              border: '1px solid #bbb',
              borderRadius: 10,
              boxShadow: '0 8px 25px rgba(0,0,0,.18)',
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}>
                <strong>Choose Handle Style</strong>
                <button
                  type="button"
                  onClick={() => setShowHandleGallery(false)}
                  aria-label="Close gallery"
                >
                  ✕
                </button>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 10,
              }}>
                {(pgtSeries === 'standard'
                  ? ['Raised', 'Contemporary', 'Curved']
                  : ['Raised', 'Recessed', 'Modern', 'Beveled']
                ).map(style => (
                  <button
                    type="button"
                    key={style}
                    onClick={() => {
                      setHardwareStyle(style)
                      setShowHandleGallery(false)
                    }}
                    style={{
                      padding: 10,
                      border: hardwareStyle === style
                        ? '2px solid #333'
                        : '1px solid #ddd',
                      borderRadius: 8,
                      background: '#fafafa',
                      cursor: 'pointer',
                    }}
                  >
                    {['Raised', 'Contemporary', 'Curved'].includes(style) ? (
                      <img
                        src={`/hardware/${style.toLowerCase()}.png`}
                        alt={`PGT ${style} handle`}
                        style={{
                          width: '100%',
                          height: 125,
                          objectFit: 'contain',
                        }}
                      />
                    ) : (
                      <div style={{
                        height: 125,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#f0f0f0',
                        color: '#777',
                        fontSize: 12,
                      }}>
                        Photo pending
                      </div>
                    )}
                    <div style={{ fontWeight: 600 }}>{style}</div>
                    <div style={{ fontSize: 11, color: '#666' }}>
                      {style === 'Raised' ? 'Standard' : 'Optional'}
                    </div>
                  </button>
                ))}
              </div>

              <p style={{
                fontSize: 11,
                color: '#777',
                marginBottom: 0,
              }}>
                Illustrative previews. Confirm availability by PGT series.
              </p>
            </div>
          )}
        </div>

        <label>Hardware Finish{' '}
          <select
            value={hardwareFinish}
            onChange={e => setHardwareFinish(e.target.value)}
          >
            {Object.keys(hardwareColors).map(f => (
              <option
                  key={f}
                  value={f}
                  disabled={
                    pgtSeries === 'ns' &&
                    hardwareStyle === 'Modern' &&
                    f === 'Satin Nickel'
                  }
                >
                  {f}
                  {pgtSeries === 'ns' &&
                   hardwareStyle === 'Modern' &&
                   f === 'Satin Nickel'
                    ? ' (Unavailable)'
                    : ''}
                </option>
            ))}
          </select>
        </label>

          {!hardwareCombinationValid && (
            <div role="alert" style={{
              padding: 10,
              borderRadius: 6,
              border: '1px solid #d69b42',
              background: '#fff5df',
              color: '#714800',
              fontSize: 12,
              maxWidth: 300,
            }}>
              Modern handle with Satin Nickel finish is not
              available for the selected NS series.
              Please choose another finish.
            </div>
          )}


        <span style={{
          display: 'inline-block',
          width: 28,
          height: 28,
          borderRadius: 5,
          border: '1px solid #777',
          background: hardwareColors[hardwareFinish],
        }} />
      </div>

      <svg viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', display: 'block',
          background: noWall ? '#92979c' : '#e9e0d3',
          borderRadius: 10 }}>
        <defs>
          {/* PGT_SATIN_NICKEL_GRADIENT */}
          <linearGradient
            id={`${uid}-satin-nickel`}
            x1="0%" y1="0%" x2="100%" y2="0%"
          >
            <stop offset="0%" stopColor="#62666a" />
            <stop offset="15%" stopColor="#a4a9ad" />
            <stop offset="35%" stopColor="#f0f1ee" />
            <stop offset="52%" stopColor="#b7bbbe" />
            <stop offset="75%" stopColor="#d9dcdd" />
            <stop offset="100%" stopColor="#676c70" />
          </linearGradient>

          <linearGradient id={`${uid}-frame`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={finish.light} />
            <stop offset="55%" stopColor={finish.main} />
            <stop offset="100%" stopColor={finish.dark} />
          </linearGradient>
          <clipPath id={`${uid}-glass`}>
            <rect
              x={doorX + 12}
              y={doorY + 12}
              width={doorW - 24}
              height={doorH - 24}
            />
          </clipPath>
        </defs>

        {!noWall && (
          <>
            <rect width={width} height={height}
              fill={view === 'Exterior' ? '#c9bca9' : '#e9e0d3'} />
            {view === 'Interior' && (
              <>
                <path d="M0 445 H850" stroke="#faf8f3" strokeWidth="14" />
                <path d="M0 455 H850" stroke="#c6bdb0" strokeWidth="2" />
              </>
            )}
          </>
        )}

        <rect x={doorX - 9} y={doorY - 9}
          width={doorW + 18} height={doorH + 18}
          fill={`url(#${uid}-frame)`} stroke={finish.dark}
          strokeWidth="2" />

        <g clipPath={`url(#${uid}-glass)`}>
          <rect x={doorX} y={doorY}
            width={doorW} height={doorH}
            fill={noWall ? '#aebdc3' : '#9bbdca'} />
          {!noWall && (
            <image href={photo}
              x={doorX} y={doorY}
              width={doorW} height={doorH}
              preserveAspectRatio="xMidYMid slice" />
          )}
        </g>

        <g>
        {Array.from({ length: panels }, (_, i) => {
          const x = doorX + i * panelW
          const movable = configuration[i] === 'X'
          const offset = getPanelOffset(i)

          return (
            <g
              key={i}
              style={{
                transform: `translateX(${offset}px)`,
                transition: 'transform 850ms ease-in-out',
              }}
            >
              <rect x={x + 3} y={doorY + 3}
                width={panelW - 6} height={doorH - 6}
                fill="none" stroke={`url(#${uid}-frame)`}
                strokeWidth="15" />

              {gridLines(x + 12, doorY + 12,
                panelW - 24, doorH - 24)}

              {movable && (() => {
                const count = configuration.length
                const midpoint = count / 2

                let showHandle = true
                let handleOnRight = false

                if (selectedDirection === 'Bi-Parting') {
                  const leftGroup = i < midpoint
                  const rightGroup = i >= midpoint

                  showHandle =
                    (leftGroup && i === Math.ceil(midpoint) - 1) ||
                    (rightGroup && i === Math.floor(midpoint))

                  handleOnRight = leftGroup
                } else if (selectedDirection === 'Stack Left') {
                  showHandle = i === configuration.lastIndexOf('X')
                  handleOnRight = true
                } else {
                  showHandle = i === configuration.indexOf('X')
                  handleOnRight = false
                }

                if (configuration === 'XXX') {
                  showHandle = i === 0 || i === 2
                  handleOnRight = i === 2
                }

                if (configuration === 'OOX') {
                  showHandle = i === 2
                  handleOnRight = true
                }

                if (configuration === 'XO') {
                  handleOnRight = false
                } else if (configuration === 'OX') {
                  handleOnRight = true
                }

                if (!showHandle) return null

                const handleX = handleOnRight
                  ? x + panelW - 23
                  : x + 15

                return (
                  <g>
                      {/* PGT_HANDLE_RENDER_V2 */}
                      <rect
                        x={handleX - 4}
                        y={doorY + doorH / 2 - 36}
                        width="16"
                        height="72"
                        rx={
                          hardwareStyle === 'Curved' ? 8 :
                          hardwareStyle === 'Modern' ||
                          hardwareStyle === 'Contemporary' ? 2 : 5
                        }
                        fill={(hardwareFinish === 'Satin Nickel' ? `url(#${uid}-satin-nickel)` : hardwareColors[hardwareFinish])}
                        stroke="#333"
                        strokeOpacity="0.55"
                        strokeWidth="1.5"
                      />

                      {hardwareStyle === 'Recessed' ? (
                        <rect
                          x={handleX + 1}
                          y={doorY + doorH / 2 - 25}
                          width="6"
                          height="50"
                          rx="3"
                          fill={finish.dark}
                          opacity="0.85"
                        />
                      ) : (
                        <>
                          <rect
                            x={handleX + 1}
                            y={doorY + doorH / 2 - 27}
                            width="6"
                            height="54"
                            rx={
                              hardwareStyle === 'Contemporary' ||
                              hardwareStyle === 'Modern' ? 1 : 3
                            }
                            fill={finish.dark}
                            opacity="0.9"
                          />

                          {hardwareStyle === 'Curved' && (
                            <path
                              d={`M ${handleX + 4} ${doorY + doorH / 2 - 25}
                                  Q ${handleX + 18} ${doorY + doorH / 2}
                                    ${handleX + 4} ${doorY + doorH / 2 + 25}`}
                              fill="none"
                              stroke={(hardwareFinish === 'Satin Nickel' ? `url(#${uid}-satin-nickel)` : hardwareColors[hardwareFinish])}
                              strokeWidth="4"
                              strokeLinecap="round"
                            />
                          )}

                          {hardwareStyle === 'Beveled' && (
                            <>
                              <path
                                d={`M ${handleX - 4} ${doorY + doorH / 2 - 29}
                                    L ${handleX + 12} ${doorY + doorH / 2 - 36}`}
                                stroke="#fff"
                                strokeOpacity="0.75"
                                strokeWidth="2"
                              />
                              <path
                                d={`M ${handleX - 4} ${doorY + doorH / 2 + 29}
                                    L ${handleX + 12} ${doorY + doorH / 2 + 36}`}
                                stroke="#fff"
                                strokeOpacity="0.75"
                                strokeWidth="2"
                              />
                            </>
                          )}

                          {hardwareStyle === 'Raised' && (
                            <rect
                              x={handleX - 1}
                              y={doorY + doorH / 2 - 21}
                              width="10"
                              height="42"
                              rx="5"
                              fill="none"
                              stroke={(hardwareFinish === 'Satin Nickel' ? `url(#${uid}-satin-nickel)` : hardwareColors[hardwareFinish])}
                              strokeWidth="3"
                            />
                          )}
                        </>
                      )}
                    </g>
                )
              })()}

              {showOperation && (
                <g>
                  <rect
                    x={x + panelW / 2 - 17}
                    y={doorY + doorH + 23}
                    width="34" height="30" rx="5"
                    fill="#ffffff" stroke="#b6b6b6" />
                  <text x={x + panelW / 2}
                    y={doorY + doorH + 45}
                    textAnchor="middle"
                    fontSize="19" fontWeight="bold"
                    fill="#333">
                    {configuration[i]}
                  </text>
                </g>
              )}
            </g>
          )
        })}

        </g>

        {/* Visual track system: conceptual representation */}
        <g>
          <rect
            x={doorX - 14}
            y={doorY + doorH + 5}
            width={doorW + 28}
            height={Math.max(14, trackCount * 5 + 5)}
            fill={finish.dark}
            opacity="0.8"
            rx="2"
          />

          {Array.from({ length: trackCount }, (_, track) => {
            const trackY = doorY + doorH + 8 + track * 5

            return (
              <g key={track}>
                <line
                  x1={doorX - 12}
                  y1={trackY}
                  x2={doorX + doorW + 12}
                  y2={trackY}
                  stroke={finish.light}
                  strokeWidth="2"
                />
                <line
                  x1={doorX - 12}
                  y1={trackY + 2}
                  x2={doorX + doorW + 12}
                  y2={trackY + 2}
                  stroke="#171717"
                  strokeWidth="1"
                  opacity="0.55"
                />
              </g>
            )
          })}
        </g>

        <text x={width / 2} y="495"
          textAnchor="middle" fontSize="15"
          fill={noWall ? '#fff' : '#514b44'}>
          {view.toUpperCase()} — {panels} PANEL {configuration}
          {' — '}{selectedDirection}{' — '}{trackCount} TRACKS
        </text>
      </svg>
    </div>
  )
}
