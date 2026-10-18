import { useId } from 'react'

type Props = {
  color?: string
  grids?: string
  gridPattern?: string
  width?: string | number
  height?: string | number
}

export default function DoubleHungThumbnail({
  color = 'White',
  grids = 'No',
  gridPattern = '',
  width = '36',
  height = '60',
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const dimension = (value: string | number) => {
    const n = parseFloat(String(value))
    return Number.isFinite(n) && n > 0 ? n : null
  }

  const w = dimension(width)
  const h = dimension(height)
  const ratio = w && h ? Math.max(.35, Math.min(1.8, w / h)) : .6

  const frameH = 190
  const frameW = Math.max(80, Math.min(240, frameH * ratio))
  const x = (260 - frameW) / 2
  const y = 15
  const inset = 11
  const sx = x + inset
  const sw = frameW - inset * 2
  const sh = (frameH - inset * 2) / 2

  const c = color.toLowerCase()
  const frame =
    c.includes('black') ? '#292b2d' :
    c.includes('bronze') ? '#53483b' :
    c.includes('almond') ? '#d9cfb7' :
    c.includes('tan') ? '#c9b99d' :
    c.includes('clay') ? '#a99c8a' :
    c.includes('gray') || c.includes('grey') ? '#8b9093' :
    '#f7f7f4'

  const outline = c.includes('black') || c.includes('bronze')
    ? '#202224' : '#a9adae'

  const numbers = gridPattern.match(/\d+/g)?.map(Number) ?? []
  const cols = numbers[0] && numbers[0] <= 8 ? numbers[0] : 2
  const rows = numbers[1] && numbers[1] <= 8 ? numbers[1] : 2

  const gridLines = (top: number) => {
    if (grids.toLowerCase() !== 'yes') return null

    return (
      <g stroke={frame} strokeWidth="3">
        {Array.from({ length: Math.max(0, cols - 1) }, (_, i) => {
          const gx = sx + sw * (i + 1) / cols
          return <line key={`v${i}`} x1={gx} y1={top}
            x2={gx} y2={top + sh} />
        })}
        {Array.from({ length: Math.max(0, rows - 1) }, (_, i) => {
          const gy = top + sh * (i + 1) / rows
          return <line key={`h${i}`} x1={sx} y1={gy}
            x2={sx + sw} y2={gy} />
        })}
      </g>
    )
  }

  return (
    <svg viewBox="0 0 260 220" width="100%" height="100%"
      preserveAspectRatio="xMidYMid meet"
      role="img" aria-label="Double Hung window preview"
      style={{ display: 'block' }}>
      <defs>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c5dce6" />
          <stop offset="50%" stopColor="#e8f3f7" />
          <stop offset="100%" stopColor="#9fbfcf" />
        </linearGradient>
      </defs>
      <rect width="260" height="220" fill="#f4f5f5" />
      <rect x={x} y={y} width={frameW} height={frameH}
        fill={frame} stroke={outline} strokeWidth="2" rx="2" />

      {[0, 1].map(i => {
        const top = y + inset + i * sh
        return (
          <g key={i}>
            <rect x={sx} y={top} width={sw} height={sh}
              fill={`url(#${uid}-glass)`} />
            {gridLines(top)}
            <rect x={sx} y={top} width={sw} height={sh}
              fill="none" stroke={frame} strokeWidth="8" />
          </g>
        )
      })}

      <rect x={sx - 1} y={y + inset + sh - 5}
        width={sw + 2} height="10"
        fill={frame} stroke={outline} strokeWidth=".8" />

      {[.38, .62].map((fraction, i) => (
        <rect key={i} x={sx + sw * fraction - 5}
          y={y + inset + sh - 8}
          width="10" height="5" rx="2"
          fill="#90969a" stroke="#62676b" strokeWidth=".7" />
      ))}
    </svg>
  )
}
