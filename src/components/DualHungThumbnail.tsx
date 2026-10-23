import { useId } from 'react'
import DoubleHungThumbnail from './DoubleHungThumbnail'

type Props = {
  productCategory?: 'Single Hung' | 'Double Hung'
  color?: string
  interiorColor?: string
  exteriorColor?: string
  grids?: string
  gridPattern?: string
  width?: string | number
  height?: string | number
}

function WindowDrawing({
  color,
  grids,
  gridPattern,
  width,
  height,
}: {
  color: string
  grids: string
  gridPattern: string
  width: string | number
  height: string | number
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const w = parseFloat(String(width))
  const h = parseFloat(String(height))
  const ratio = Number.isFinite(w) && Number.isFinite(h) && h > 0
    ? Math.max(0.35, Math.min(1.8, w / h))
    : 0.6

  const frameH = 100
  const frameW = Math.max(35, Math.min(110, frameH * ratio))
  const c = color.toLowerCase()

  const frame = c.includes('black') ? '#292b2d'
    : c.includes('bronze') ? '#53483b'
    : c.includes('almond') ? '#d9cfb7'
    : '#f7f7f4'

  const outline = c.includes('black') || c.includes('bronze')
    ? '#202224'
    : '#a9adae'

  const inset = 6
  const sashH = (frameH - inset * 2) / 2
  const sashW = frameW - inset * 2
  const numbers = gridPattern.match(/(\d+)\s*[x×]\s*(\d+)/i)
  const cols = numbers ? Math.min(8, Math.max(1, Number(numbers[1]))) : 2
  const rows = numbers ? Math.min(8, Math.max(1, Number(numbers[2]))) : 2

  return (
    <svg
      viewBox={`-2 -2 ${frameW + 4} ${frameH + 4}`}
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`${color} window`}
    >
      <defs>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c5dce6" />
          <stop offset="50%" stopColor="#e8f3f7" />
          <stop offset="100%" stopColor="#9fbfcf" />
        </linearGradient>
      </defs>

      <rect
        x="0" y="0" width={frameW} height={frameH}
        rx="2" fill={frame} stroke={outline} strokeWidth="2"
      />

      {[0, 1].map(i => {
        const y = inset + i * sashH
        return (
          <g key={i}>
            <rect
              x={inset} y={y}
              width={sashW} height={sashH}
              fill={`url(#${uid}-glass)`}
            />
            {grids.toLowerCase() === 'yes' && (
              <g stroke={frame} strokeWidth="2">
                {Array.from({ length: cols - 1 }, (_, j) => (
                  <line
                    key={`v${j}`}
                    x1={inset + sashW * (j + 1) / cols}
                    x2={inset + sashW * (j + 1) / cols}
                    y1={y} y2={y + sashH}
                  />
                ))}
                {Array.from({ length: rows - 1 }, (_, j) => (
                  <line
                    key={`h${j}`}
                    x1={inset}
                    x2={inset + sashW}
                    y1={y + sashH * (j + 1) / rows}
                    y2={y + sashH * (j + 1) / rows}
                  />
                ))}
              </g>
            )}
            <rect
              x={inset} y={y}
              width={sashW} height={sashH}
              fill="none" stroke={frame} strokeWidth="5"
            />
          </g>
        )
      })}

      <rect
        x={inset - 1}
        y={inset + sashH - 3}
        width={sashW + 2}
        height="6"
        fill={frame}
      />
    </svg>
  )
}

export default function DualHungThumbnail({
  productCategory = 'Double Hung',
  color = 'White',
  interiorColor,
  exteriorColor,
  grids = 'No',
  gridPattern = '',
  width = '36',
  height = '60',
}: Props) {
  const inside = interiorColor ?? 'White'
  const outside = exteriorColor ?? color
  const shared = { grids, gridPattern, width, height }

  if (inside.toLowerCase() === outside.toLowerCase()) {
    return (
      <div className="h-full w-full" aria-label={`${productCategory} thumbnail`}>
        <DoubleHungThumbnail color={outside} {...shared} />
      </div>
    )
  }

  return (
    <div
      className="grid h-full w-full grid-cols-2 items-center gap-1 px-1 py-1"
      aria-label={`${productCategory}: interior ${inside}, exterior ${outside}`}
    >
      {[
        { label: 'INT.', finish: inside },
        { label: 'EXT.', finish: outside },
      ].map(({ label, finish }) => (
        <div
          key={label}
          className="flex h-full min-h-0 min-w-0 flex-col items-center justify-center"
        >
          <div className="flex min-h-0 w-full flex-1 items-center justify-center">
            <WindowDrawing color={finish} {...shared} />
          </div>
          <span
            className="mt-0.5 block w-full shrink-0 text-center font-bold text-[#444444]"
            style={{ fontSize: '9px', lineHeight: '11px' }}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}
