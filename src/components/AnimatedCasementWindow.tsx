import { useId } from 'react'

type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'
type View = 'Interior' | 'Exterior' | 'Window Only'

type Props = {
  color?: Color
  gridPattern?: Grid
  units?: 1 | 2 | 3
  view?: View
  opening?: number
}

const finishes = {
  White: { main: '#f4f3ee', light: '#ffffff', dark: '#aeb3b3' },
  Beige: { main: '#c9b99b', light: '#e5d8c2', dark: '#8e806a' },
  Bronze: { main: '#514638', light: '#756755', dark: '#29241f' },
  Black: { main: '#25282b', light: '#50565a', dark: '#101315' },
}

export default function AnimatedCasementWindow({
  color = 'White',
  gridPattern = 'None',
  units = 1,
  view = 'Interior',
  opening = 0,
}: Props) {
  const id = useId().replace(/:/g, '')
  const finish = finishes[color]
  const isPrairie = gridPattern === 'Prairie' || gridPattern === 'Double Prairie'
  const [cols, rows] = gridPattern === 'None' || isPrairie
    ? [1, 1]
    : gridPattern.split('x').map(Number)

  const sceneW = 850
  const sceneH = 510
  const unitW = 172
  const unitH = 298
  const mullion = 12
  const totalW = units * unitW + (units - 1) * mullion
  const winX = (sceneW - totalW) / 2
  const winY = 125
  const noWall = view === 'Window Only'
  const wall = view === 'Exterior' ? '#c9bca9' : '#e9e0d3'
  const photo = view === 'Exterior'
    ? 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'
    : '/window-scenes/florida-garden.png'

  const panes = Array.from({ length: units }, (_, unit) => {
    const x = winX + unit * (unitW + mullion)
    return {
      key: String(unit),
      x: x + 16,
      y: winY + 16,
      w: unitW - 32,
      h: unitH - 32,
    }
  })

  return (
    <svg
      viewBox={`0 0 ${sceneW} ${sceneH}`}
      width="100%"
      style={{ display: 'block', maxWidth: 1050 }}
      role="img"
      aria-label={`Casement Window ${units} units, ${color}, ${gridPattern}, ${view}`}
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
            <rect key={p.key} x={p.x} y={p.y} width={p.w} height={p.h} />
          ))}
        </clipPath>
        <pattern id={`${id}-stucco`} width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r="1" fill="#786f62" opacity=".15" />
          <circle cx="10" cy="9" r=".8" fill="#ffffff" opacity=".24" />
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
              <path d="M0 455 H850" stroke="#f8f4ed" strokeWidth="14" />
              <path d="M0 466 H850" stroke="#c5b8a6" strokeWidth="3" />
            </>
          )}
        </>
      )}

      <rect x={winX - 12} y={winY - 12}
        width={totalW + 24} height={unitH + 24}
        fill="#111111" opacity=".10" />

      <rect x={winX - 10} y={winY - 10}
        width={totalW + 20} height={unitH + 20}
        fill={`url(#${id}-frame)`}
        stroke={finish.dark} strokeWidth="2" />

      <rect x={winX} y={winY} width={totalW} height={unitH}
        fill={finish.main} />

      <g clipPath={`url(#${id}-glass)`}>
        <rect x={winX} y={winY} width={totalW} height={unitH}
          fill={view === 'Exterior' ? '#b6a18c' : '#94bfd2'} />
        {!noWall && (
          <image href={photo} x={winX} y={winY}
            width={totalW} height={unitH}
            preserveAspectRatio="xMidYMid slice" />
        )}
        <rect x={winX} y={winY} width={totalW} height={unitH}
          fill={`url(#${id}-reflection)`} />
      </g>

      {Array.from({ length: units }, (_, unit) => {
        const x = winX + unit * (unitW + mullion)
        const p = panes[unit]

        // Apertura hacia afuera: proyección de una hoja
        // que gira sobre su bisagra izquierda.
        const progress = Math.max(0, Math.min(1, opening / 100))
        const angle = progress * Math.PI / 2
        const projectedWidth = Math.max(5, (unitW - 16) * Math.cos(angle))
        const hingeX = x + 8
        const sashX = hingeX
        const sashY = winY + 8
        const sashH = unitH - 16

        const scaleX = projectedWidth / (unitW - 16)
        const depth = Math.sin(angle) * 18
        const outward = view === 'Interior' ? -1 : 1

        return (
          <g key={unit}>
            {/* Marco instalado: nunca se mueve */}
            <rect
              x={x}
              y={winY}
              width={unitW}
              height={unitH}
              fill="none"
              stroke={`url(#${id}-frame)`}
              strokeWidth="13"
            />

            {/* Profundidad de la abertura */}
            <rect
              x={x + 8}
              y={winY + 8}
              width={unitW - 16}
              height={unitH - 16}
              fill="none"
              stroke={finish.dark}
              strokeWidth="3"
              opacity={progress * 0.55}
            />

            {/* Hoja móvil completa */}
            <g
              transform={`translate(${sashX} ${outward * depth}) scale(${scaleX} 1) translate(${-sashX} 0)`}
            >
              <rect
                x={sashX}
                y={sashY}
                width={unitW - 16}
                height={sashH}
                fill={view === 'Exterior' ? '#b6a18c' : '#94bfd2'}
                fillOpacity={0.12}
                stroke={finish.light}
                strokeWidth="10"
              />

              {/* Reflejo del vidrio */}
              <rect
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                fill={`url(#${id}-reflection)`}
              />

              {/* Grids de la hoja */}
              {isPrairie ? (
                <g stroke={finish.main} strokeWidth="3">
                  {Array.from({
                    length: gridPattern === 'Double Prairie' ? 2 : 1
                  }, (_, i) => {
                    const offset = 14 + i * 13
                    return (
                      <g key={i}>
                        <line x1={p.x + offset} y1={p.y}
                          x2={p.x + offset} y2={p.y + p.h} />
                        <line x1={p.x + p.w - offset} y1={p.y}
                          x2={p.x + p.w - offset} y2={p.y + p.h} />
                        <line x1={p.x} y1={p.y + offset}
                          x2={p.x + p.w} y2={p.y + offset} />
                        <line x1={p.x} y1={p.y + p.h - offset}
                          x2={p.x + p.w} y2={p.y + p.h - offset} />
                      </g>
                    )
                  })}
                </g>
              ) : gridPattern !== 'None' ? (
                <g stroke={finish.main} strokeWidth="3">
                  {Array.from({ length: cols - 1 }, (_, i) => (
                    <line key={`v-${i}`}
                      x1={p.x + p.w * (i + 1) / cols}
                      y1={p.y}
                      x2={p.x + p.w * (i + 1) / cols}
                      y2={p.y + p.h}
                    />
                  ))}
                  {Array.from({ length: rows - 1 }, (_, i) => (
                    <line key={`h-${i}`}
                      x1={p.x}
                      y1={p.y + p.h * (i + 1) / rows}
                      x2={p.x + p.w}
                      y2={p.y + p.h * (i + 1) / rows}
                    />
                  ))}
                </g>
              ) : null}

              {/* Marco de la hoja móvil */}
              <rect
                x={sashX}
                y={sashY}
                width={unitW - 16}
                height={sashH}
                fill="none"
                stroke={finish.main}
                strokeWidth="9"
              />

              {/* Manija lateral sobre la hoja */}
              <rect
                x={x + unitW - 24}
                y={winY + unitH / 2 - 15}
                width="6"
                height="30"
                rx="2"
                fill={finish.dark}
                opacity=".7"
              />
            </g>

            {/* Manivela inferior fija */}
            <g opacity=".85">
              <circle
                cx={x + unitW / 2}
                cy={winY + unitH - 7}
                r="5"
                fill={finish.dark}
              />
              <line
                x1={x + unitW / 2}
                y1={winY + unitH - 7}
                x2={x + unitW / 2 + 16}
                y2={winY + unitH - 11}
                stroke={finish.dark}
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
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

      <text x={sceneW / 2} y="492"
        textAnchor="middle" fontSize="15" fill="#514b44">
        {view === 'Interior' ? 'INTERIOR VIEW'
          : view === 'Exterior' ? 'EXTERIOR VIEW' : 'WINDOW ONLY'}
      </text>
    </svg>
  )
}
