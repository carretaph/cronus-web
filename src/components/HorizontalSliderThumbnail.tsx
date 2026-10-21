type Props = {
  color?: string
  interiorColor?: string
  exteriorColor?: string
  grids?: string
  gridPattern?: string
  width?: string
  height?: string
}

const finishes: Record<string, string> = {
  White: '#f4f3ee',
  Black: '#25282b',
  Bronze: '#514638',
  Beige: '#c9b99b',
  Almond: '#e8dac3',
}

export default function HorizontalSliderThumbnail({
  color = 'White',
  interiorColor,
  exteriorColor,
  grids = 'No',
  gridPattern = '2x2',
}: Props) {
  const inside = finishes[interiorColor ?? color] ?? finishes.White
  const outside = finishes[exteriorColor ?? color] ?? finishes.White
  const twoTone = inside !== outside
  const normalized = gridPattern.trim().replace(/×/g, 'x').replace(/\\s+/g, '')
  const [cols, rows] = normalized.split('x').map(Number)
  const regular = Number.isInteger(cols) && Number.isInteger(rows) &&
    cols >= 2 && rows >= 2 && cols <= 6 && rows <= 6
  const prairie = /prairie/i.test(normalized)

  function windowDrawing(finish: string, x: number, w: number) {
    const pad = 7
    const sashW = (w - pad * 2) / 2
    const glassY = 20
    const glassH = 58
    return (
      <g>
        <rect x={x} y="12" width={w} height="74" rx="2"
          fill={finish} stroke="#888" strokeWidth="1" />
        {[0, 1].map(side => {
          const sx = x + pad + side * sashW
          return (
            <g key={side}>
              <rect x={sx} y={glassY} width={sashW} height={glassH}
                fill="#9ac7d5" stroke={finish} strokeWidth="4" />
              {grids === 'Yes' && regular && (
                <g stroke={finish} strokeWidth="1.6">
                  {Array.from({ length: cols - 1 }, (_, i) => (
                    <line key={'c' + i}
                      x1={sx + sashW * (i + 1) / cols} y1={glassY}
                      x2={sx + sashW * (i + 1) / cols} y2={glassY + glassH} />
                  ))}
                  {Array.from({ length: rows - 1 }, (_, i) => (
                    <line key={'r' + i}
                      x1={sx} y1={glassY + glassH * (i + 1) / rows}
                      x2={sx + sashW} y2={glassY + glassH * (i + 1) / rows} />
                  ))}
                </g>
              )}
              {grids === 'Yes' && prairie && (
                <g stroke={finish} strokeWidth="1.6">
                  {[9, sashW - 9].map((offset, i) => (
                    <line key={'v' + i} x1={sx + offset} y1={glassY}
                      x2={sx + offset} y2={glassY + glassH} />
                  ))}
                  {[9, glassH - 9].map((offset, i) => (
                    <line key={'h' + i} x1={sx} y1={glassY + offset}
                      x2={sx + sashW} y2={glassY + offset} />
                  ))}
                </g>
              )}
            </g>
          )
        })}
        <rect x={x + w / 2 - 3} y="16" width="6" height="66"
          fill={finish} stroke="#777" strokeWidth=".5" />
      </g>
    )
  }

  return (
    <svg viewBox="0 0 160 100" width="100%" height="100%"
      role="img" aria-label="Configured horizontal slider thumbnail"
      preserveAspectRatio="xMidYMid meet">
      <rect width="160" height="100" fill="#f2f0eb" />
      {twoTone ? (
        <>
          {windowDrawing(inside, 5, 71)}
          {windowDrawing(outside, 84, 71)}
          <text x="40" y="96" textAnchor="middle" fontSize="8" fill="#555">INT.</text>
          <text x="120" y="96" textAnchor="middle" fontSize="8" fill="#555">EXT.</text>
        </>
      ) : windowDrawing(outside, 20, 120)}
    </svg>
  )
}
