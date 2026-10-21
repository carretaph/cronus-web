import { useId } from 'react'

type Props = {
  configuration?: string
  color?: string
  interiorColor?: string
  exteriorColor?: string
  grids?: string
  gridPattern?: string
  width?: string
  height?: string
}

export default function TripleGliderThumbnail({
  configuration = 'XOX 1:1:1',
  color = 'White',
  interiorColor,
  exteriorColor,
  grids = 'No',
  gridPattern = '',
  width,
  height,
}: Props) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const finish = (exteriorColor || color).toLowerCase()
  const frame = finish.includes('black') ? '#292b2d'
    : finish.includes('bronze') ? '#53483b'
    : finish.includes('beige') || finish.includes('almond') ? '#d5c7aa'
    : '#f7f7f4'
  const outline = finish.includes('black') || finish.includes('bronze')
    ? '#202224' : '#a9adae'

  const weights = configuration === 'XOX 1:2:1'
    ? [1, 2, 1] : [1, 1, 1]

  const parsedW = Number.parseFloat(width || '')
  const parsedH = Number.parseFloat(height || '')
  const aspect = Number.isFinite(parsedW) && Number.isFinite(parsedH) && parsedH > 0
    ? Math.max(0.8, Math.min(2.8, parsedW / parsedH))
    : 1.7

  const frameH = 68
  const frameW = Math.max(65, Math.min(132, frameH * aspect))
  const inset = 5
  const usableW = frameW - inset * 2
  const usableH = frameH - inset * 2
  const total = weights.reduce((a, b) => a + b, 0)
  const widths = weights.map(weight => usableW * weight / total)

  const match = gridPattern.match(/(\d+)\s*[x×]\s*(\d+)/i)
  const cols = match ? Math.max(1, Math.min(8, Number(match[1]))) : 2
  const rows = match ? Math.max(1, Math.min(8, Number(match[2]))) : 2
  const hasGrids = grids.toLowerCase() === 'yes'

  const prairie = /prairie/i.test(gridPattern)
  const doublePrairie = /double prairie/i.test(gridPattern)

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F3EF] p-1">
      <svg
        viewBox={`-3 -3 ${frameW + 6} ${frameH + 6}`}
        className="block min-h-0 w-full flex-1"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`Triple Glider ${configuration}, ${interiorColor || color} interior, ${exteriorColor || color} exterior`}
      >
        <defs>
          <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c5dce6" />
            <stop offset="55%" stopColor="#e8f3f7" />
            <stop offset="100%" stopColor="#9fbfcf" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width={frameW} height={frameH}
          rx="1.5" fill={frame} stroke={outline} strokeWidth="2" />

        {widths.map((panelW, i) => {
          const x = inset + widths.slice(0, i).reduce((a, b) => a + b, 0)
          const y = inset

          return (
            <g key={i}>
              <rect x={x} y={y} width={panelW} height={usableH}
                fill={`url(#${id}-glass)`} />

              {hasGrids && (
                <g stroke={frame} strokeWidth="1.5">
                  {prairie ? (
                    Array.from({ length: doublePrairie ? 2 : 1 }, (_, j) => {
                      const offset = Math.min(6 + j * 5, panelW / 3, usableH / 3)
                      return (
                        <g key={j}>
                          <line x1={x + offset} x2={x + offset} y1={y} y2={y + usableH} />
                          <line x1={x + panelW - offset} x2={x + panelW - offset} y1={y} y2={y + usableH} />
                          <line x1={x} x2={x + panelW} y1={y + offset} y2={y + offset} />
                          <line x1={x} x2={x + panelW} y1={y + usableH - offset} y2={y + usableH - offset} />
                        </g>
                      )
                    })
                  ) : (
                    <>
                      {Array.from({ length: cols - 1 }, (_, j) => (
                        <line key={`v${j}`}
                          x1={x + panelW * (j + 1) / cols}
                          x2={x + panelW * (j + 1) / cols}
                          y1={y} y2={y + usableH} />
                      ))}
                      {Array.from({ length: rows - 1 }, (_, j) => (
                        <line key={`h${j}`}
                          x1={x} x2={x + panelW}
                          y1={y + usableH * (j + 1) / rows}
                          y2={y + usableH * (j + 1) / rows} />
                      ))}
                    </>
                  )}
                </g>
              )}

              <rect x={x} y={y} width={panelW} height={usableH}
                fill="none" stroke={frame} strokeWidth="3.5" />
            </g>
          )
        })}
      </svg>
      <span className="shrink-0 text-[9px] font-semibold leading-[12px] text-[#555555]">
        {configuration}
      </span>
    </div>
  )
}
