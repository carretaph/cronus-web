import { useId } from 'react'

type Props = {
  configuration: string
  color: string
  grids: string
  gridPattern: string
  width?: string
  height?: string
  hardwareStyle?: string
  hardwareFinish?: string
  openingDirection?: string
}

const palette: Record<string, { frame: string; highlight: string }> = {
  White: { frame: '#e9e8e3', highlight: '#ffffff' },
  Almond: { frame: '#c8b69b', highlight: '#e7d8bf' },
  Beige: { frame: '#c8b69b', highlight: '#e7d8bf' },
  Bronze: { frame: '#514638', highlight: '#887967' },
  Black: { frame: '#25282b', highlight: '#5a6065' },
}

const layouts: Record<number, string[]> = {
  2: ['XO', 'OX', 'XX'],
  3: ['OXO', 'XOO', 'OOX', 'XXO', 'OXX', 'XXX'],
  4: ['OXXO', 'XXXX', 'OXXX', 'XXXO'],
}

export default function SlidingDoorThumbnail({
  configuration,
  color,
  grids,
  gridPattern,
  width,
  height,
  openingDirection = 'Slide Right',
  hardwareStyle = 'Raised',
  hardwareFinish = 'Satin Nickel',
}: Props) {
  const uid = useId().replace(/:/g, '')
  const selected = /^[OX]{2,4}$/.test(configuration)
    && layouts[configuration.length]?.includes(configuration)
    ? configuration
    : configuration === '3 Panels'
      ? 'OXO'
      : configuration === '4 Panels'
        ? 'OXXO'
        : 'XO'


  // SGD_THUMBNAIL_HARDWARE_V2
  const hardwarePalette: Record<string, {
    base: string
    light: string
    dark: string
  }> = {
    White: { base: '#f0efeb', light: '#ffffff', dark: '#a5a39d' },
    Black: { base: '#252525', light: '#666666', dark: '#101010' },
    Bronze: { base: '#453329', light: '#8a6651', dark: '#241914' },
    'Oil-Rubbed Bronze': {
      base: '#453329', light: '#8a6651', dark: '#241914'
    },
    'Satin Nickel': {
      base: '#a6a7a3', light: '#f0f1ee', dark: '#62666a'
    },
  }

  const metal = hardwarePalette[hardwareFinish]
    ?? hardwarePalette['Satin Nickel']


  // SGD_HANDLE_MATCH_PHOTO_V1
  // Geometría proporcional al visor fotográfico PGT.
  const drawHandle = (handleX: number, handleY: number) => {
    const scale = 0.47
    const baseW = 16 * scale
    const baseH = 72 * scale

    const handleFill = hardwareFinish === 'Satin Nickel'
      ? `url(#${uid}-hardware)`
      : metal.base

    return (
      <g>
        <rect
          x={handleX - baseW / 2}
          y={handleY - baseH / 2}
          width={baseW}
          height={baseH}
          rx={
            hardwareStyle === 'Curved' ? 4 :
            hardwareStyle === 'Modern' ||
            hardwareStyle === 'Contemporary' ? 1 : 2.5
          }
          fill={handleFill}
          stroke="#333"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />

        {hardwareStyle === 'Recessed' ? (
          <rect
            x={handleX - 1.4}
            y={handleY - 12}
            width="2.8"
            height="24"
            rx="1.4"
            fill={metal.dark}
          />
        ) : (
          <>
            <rect
              x={handleX - 1.4}
              y={handleY - 12.7}
              width="2.8"
              height="25.4"
              rx={
                hardwareStyle === 'Modern' ||
                hardwareStyle === 'Contemporary' ? 0.5 : 1.4
              }
              fill={metal.dark}
            />

            {hardwareStyle === 'Curved' && (
              <path
                d={`M ${handleX} ${handleY - 12}
                    Q ${handleX + 7} ${handleY}
                      ${handleX} ${handleY + 12}`}
                fill="none"
                stroke={handleFill}
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}

            {hardwareStyle === 'Beveled' && (
              <>
                <path
                  d={`M ${handleX - 3.76} ${handleY - 13.63}
                      L ${handleX + 3.76} ${handleY - 16.92}`}
                  stroke="#fff"
                  strokeOpacity="0.75"
                  strokeWidth="1"
                />
                <path
                  d={`M ${handleX - 3.76} ${handleY + 13.63}
                      L ${handleX + 3.76} ${handleY + 16.92}`}
                  stroke="#fff"
                  strokeOpacity="0.75"
                  strokeWidth="1"
                />
              </>
            )}

            {hardwareStyle === 'Raised' && (
              <rect
                x={handleX - 2.35}
                y={handleY - 9.87}
                width="4.7"
                height="19.74"
                rx="2.35"
                fill="none"
                stroke={handleFill}
                strokeWidth="1.4"
              />
            )}
          </>
        )}
      </g>
    )
  }


  const finish = palette[color] ?? palette.White
  const panelCount = selected.length


  // SGD_PHOTO_HANDLE_POSITION_V1
  // Misma lógica de ubicación utilizada en Preview Door.
  const getHandlePosition = (i: number) => {
    if (selected[i] !== 'X') return null

    const count = selected.length
    const midpoint = count / 2

    let showHandle = true
    let handleOnRight = false

    if (openingDirection === 'Bi-Parting') {
      const leftGroup = i < midpoint
      const rightGroup = i >= midpoint

      showHandle =
        (leftGroup && i === Math.ceil(midpoint) - 1) ||
        (rightGroup && i === Math.floor(midpoint))

      handleOnRight = leftGroup
    } else if (openingDirection === 'Stack Left') {
      showHandle = i === selected.lastIndexOf('X')
      handleOnRight = true
    } else {
      showHandle = i === selected.indexOf('X')
      handleOnRight = false
    }

    // Excepciones idénticas a Preview Door.
    if (selected === 'XXX') {
      showHandle = i === 0 || i === 2
      handleOnRight = i === 2
    }

    if (selected === 'OOX') {
      showHandle = i === 2
      handleOnRight = true
    }

    if (selected === 'XO') {
      handleOnRight = false
    } else if (selected === 'OX') {
      handleOnRight = true
    }

    if (!showHandle) return null

    return handleOnRight ? 'right' : 'left'
  }

  const numericWidth = Number(width)
  const numericHeight = Number(height)

  const ratio = numericWidth > 0 && numericHeight > 0
    ? Math.max(0.75, Math.min(3.5, numericWidth / numericHeight))
    : 1.7

  const drawingHeight = 180
  const drawingWidth = drawingHeight * ratio
  const panelWidth = drawingWidth / panelCount

  const pattern = grids === 'Yes'
    ? gridPattern.replace(/\s/g, '')
    : ''

  const match = /^([23])x([23])$/.exec(pattern)
  const columns = match ? Number(match[1]) : 0
  const rows = match ? Number(match[2]) : 0

  return (
    <svg
      viewBox={`0 0 ${drawingWidth + 36} ${drawingHeight + 36}`}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`${selected} sliding glass door, ${color}, ${gridPattern}`}
    >
      <defs>
          <linearGradient
            id={`${uid}-hardware`}
            x1="0%" y1="0%" x2="100%" y2="0%"
          >
            <stop offset="0%" stopColor={metal.dark} />
            <stop offset="35%" stopColor={metal.light} />
            <stop offset="70%" stopColor={metal.base} />
            <stop offset="100%" stopColor={metal.dark} />
          </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d6e9ec" />
          <stop offset="45%" stopColor="#a9c8d0" />
          <stop offset="100%" stopColor="#e7eff0" />
        </linearGradient>
        <linearGradient id={`${uid}-frame`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={finish.highlight} />
          <stop offset="100%" stopColor={finish.frame} />
        </linearGradient>
      </defs>

      <g transform="translate(18 18)">
        <rect
          width={drawingWidth}
          height={drawingHeight}
          fill={`url(#${uid}-frame)`}
          stroke={finish.frame}
          strokeWidth="4"
        />

        {Array.from({ length: panelCount }, (_, i) => {
          const x = i * panelWidth + 5
          const w = panelWidth - 10
          const h = drawingHeight - 12

          return (
            <g key={i}>
              <rect
                x={x}
                y="6"
                width={w}
                height={h}
                fill={`url(#${uid}-glass)`}
                stroke={finish.frame}
                strokeWidth="5"
              />

              <path
                d={`M ${x + 8} 14 L ${x + w * 0.55} 14
                    L ${x + 8} ${h * 0.7} Z`}
                fill="#ffffff"
                opacity="0.17"
              />

              {columns > 0 && Array.from(
                { length: columns - 1 },
                (_, n) => (
                  <line
                    key={`v-${n}`}
                    x1={x + w * (n + 1) / columns}
                    x2={x + w * (n + 1) / columns}
                    y1="9"
                    y2={h + 3}
                    stroke={finish.frame}
                    strokeWidth="3"
                  />
                )
              )}

              {rows > 0 && Array.from(
                { length: rows - 1 },
                (_, n) => (
                  <line
                    key={`h-${n}`}
                    x1={x + 2}
                    x2={x + w - 2}
                    y1={6 + h * (n + 1) / rows}
                    y2={6 + h * (n + 1) / rows}
                    stroke={finish.frame}
                    strokeWidth="3"
                  />
                )
              )}

              {getHandlePosition(i) !== null && drawHandle(
                  getHandlePosition(i) === 'right'
                    ? x + w - 7
                    : x + 7,
                  drawingHeight * 0.43 + 12
                )}
            </g>
          )
        })}

        <rect
          x="0"
          y={drawingHeight - 5}
          width={drawingWidth}
          height="5"
          fill={finish.frame}
        />
      </g>
    </svg>
  )
}
