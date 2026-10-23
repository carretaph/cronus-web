
import { useId } from 'react'

type WindowProduct = {
  id: string
  configuration?: string
  productCategory: string
  color: string
  interiorColor?: string
  exteriorColor?: string
  grids: string
  gridPattern: string
  width: string
  height: string
}

type Props = {
  products: WindowProduct[]
  openingNumber: string
  alignment?: 'Top' | 'Bottom'
}

function getFinish(color: string) {
  const value = color.toLowerCase()
  if (value.includes('black')) return '#292b2d'
  if (value.includes('bronze')) return '#615344'
  if (value.includes('beige')) return '#d3c3a8'
  if (value.includes('almond')) return '#e0d5bf'
  if (value.includes('white')) return '#f4f3ee'
  return '#a6a6a6'
}

function UnitDrawing({
  product,
}: {
  product: WindowProduct
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')

  const category = product.productCategory
  const configuration = product.configuration || ''
  const finishName =
    product.exteriorColor || product.color || 'White'

  const frame = getFinish(finishName)
  const dark = ['#292b2d', '#615344'].includes(frame)
  const outline = dark ? '#202224' : '#9fa6a8'

  const slider = category === 'Sliding Window'
  const hung =
    category === 'Double Hung' ||
    category === 'Single Hung'
  const casement = category === 'Casement'
  const awning = category === 'Awning'
  const picture = category === 'Picture Window'

  const triple = slider && configuration.startsWith('XOX')

  const w = Number(product.width)
  const h = Number(product.height)

  const ratio =
    Number.isFinite(w) &&
    Number.isFinite(h) &&
    w > 0 &&
    h > 0
      ? Math.max(0.4, Math.min(2.5, w / h))
      : slider ? 1.6 : 0.7

  const frameH = 90
  const frameW = Math.max(30, Math.min(145, frameH * ratio))
  const inset = 5

  const match = (product.gridPattern || '')
    .match(/(\d+)\s*[x×]\s*(\d+)/i)

  const cols = match
    ? Math.max(1, Math.min(8, Number(match[1])))
    : 2

  const rows = match
    ? Math.max(1, Math.min(8, Number(match[2])))
    : 2

  const hasGrids =
    (product.grids || '').toLowerCase() === 'yes' &&
    (product.gridPattern || '').toLowerCase() !== 'none'

  const prairie = /prairie/i.test(product.gridPattern || '')

  const count = slider ? (triple ? 3 : 2) : hung ? 2 : 1

  const weights = triple
    ? configuration === 'XOX 1:2:1'
      ? [1, 2, 1]
      : [1, 1, 1]
    : Array(count).fill(1)

  const totalWeight = weights.reduce((a, b) => a + b, 0)
  const innerW = frameW - inset * 2
  const innerH = frameH - inset * 2

  const panes = weights.map((weight, i) => {
    if (slider) {
      const start = weights
        .slice(0, i)
        .reduce((a, b) => a + b, 0)

      return {
        x: inset + innerW * start / totalWeight,
        y: inset,
        w: innerW * weight / totalWeight,
        h: innerH,
      }
    }

    if (hung) {
      return {
        x: inset,
        y: inset + innerH * i / 2,
        w: innerW,
        h: innerH / 2,
      }
    }

    return {
      x: inset,
      y: inset,
      w: innerW,
      h: innerH,
    }
  })

  return (
    <svg
      viewBox={`-2 -2 ${frameW + 4} ${frameH + 4}`}
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`${category}, ${finishName}, ${configuration}`}
    >
      <defs>
        <linearGradient
          id={`${uid}-glass`}
          x1="0" y1="0" x2="1" y2="1"
        >
          <stop offset="0%" stopColor="#c5dce6" />
          <stop offset="55%" stopColor="#e8f3f7" />
          <stop offset="100%" stopColor="#9fbfcf" />
        </linearGradient>
      </defs>

      <rect
        x="0" y="0"
        width={frameW} height={frameH}
        rx="1.5"
        fill={frame}
        stroke={outline}
        strokeWidth="2"
      />

      {panes.map((pane, i) => (
        <g key={i}>
          <rect
            x={pane.x}
            y={pane.y}
            width={pane.w}
            height={pane.h}
            fill={`url(#${uid}-glass)`}
          />

          {hasGrids && match && (
            <g stroke={frame} strokeWidth="1.7">
              {Array.from({ length: cols - 1 }, (_, j) => (
                <line
                  key={`v${j}`}
                  x1={pane.x + pane.w * (j + 1) / cols}
                  x2={pane.x + pane.w * (j + 1) / cols}
                  y1={pane.y}
                  y2={pane.y + pane.h}
                />
              ))}

              {Array.from({ length: rows - 1 }, (_, j) => (
                <line
                  key={`h${j}`}
                  x1={pane.x}
                  x2={pane.x + pane.w}
                  y1={pane.y + pane.h * (j + 1) / rows}
                  y2={pane.y + pane.h * (j + 1) / rows}
                />
              ))}
            </g>
          )}

          {hasGrids && prairie && (
            <path
              d={`
                M ${pane.x + pane.w * .22} ${pane.y}
                V ${pane.y + pane.h}
                M ${pane.x + pane.w * .78} ${pane.y}
                V ${pane.y + pane.h}
                M ${pane.x} ${pane.y + pane.h * .22}
                H ${pane.x + pane.w}
                M ${pane.x} ${pane.y + pane.h * .78}
                H ${pane.x + pane.w}
              `}
              stroke={frame}
              strokeWidth="1.7"
              fill="none"
            />
          )}

          <rect
            x={pane.x}
            y={pane.y}
            width={pane.w}
            height={pane.h}
            fill="none"
            stroke={frame}
            strokeWidth={hung ? 3 : 4}
          />
        </g>
      ))}

      {casement && (
        <path
          d={configuration === 'Right Hinge'
            ? `M ${frameW - 8} 9
               L ${frameW * .65} ${frameH / 2}
               L ${frameW - 8} ${frameH - 9}`
            : `M 8 9
               L ${frameW * .35} ${frameH / 2}
               L 8 ${frameH - 9}`
          }
          stroke={outline}
          strokeWidth="1.5"
          fill="none"
        />
      )}

      {awning && (
        <path
          d={`M 8 8
              L ${frameW / 2} ${frameH * .35}
              L ${frameW - 8} 8`}
          stroke={outline}
          strokeWidth="1.5"
          fill="none"
        />
      )}

      {picture && (
        <rect
          x="8" y="8"
          width={frameW - 16}
          height={frameH - 16}
          fill="none"
          stroke={frame}
          strokeWidth="1"
        />
      )}
    </svg>
  )
}

export default function MulledWindowThumbnail({
  products,
  openingNumber,
  alignment = 'Bottom',
}: Props) {
  const widths = products.map(product => {
    const value = Number(product.width)
    return Number.isFinite(value) && value > 0
      ? value
      : 36
  })

  const heights = products.map(product => {
    const value = Number(product.height)
    return Number.isFinite(value) && value > 0 ? value : 60
  })
  const maxHeight = Math.max(1, ...heights)


  return (
    <div
      className="flex h-full w-full items-stretch bg-[#F4F3EF] p-[3px]"
      role="img"
      aria-label={`Mulled opening ${openingNumber}, ${products.length} units`}
    >
      {products.map((product, index) => (
        <div
          key={product.id || index}
          className="flex h-full min-w-0 flex-col items-center"
          style={{
            flexGrow: widths[index],
            flexShrink: 1,
            flexBasis: 0,
            borderLeft: index > 0
              ? '3px solid #b8b5ad'
              : undefined,
          }}
        >
          <div
              className="flex min-h-0 w-full flex-1 justify-center"
              style={{
                alignItems: alignment === 'Top'
                  ? 'flex-start'
                  : 'flex-end'
              }}
            >
              <div
                className="min-h-0 w-full"
                style={{
                  height: `${(heights[index] / maxHeight) * 100}%`
                }}
              >
                <UnitDrawing product={product} />
              </div>
            </div>

          <span className="block w-full shrink-0 text-center text-[9px] font-bold leading-[14px] text-[#333333]">
            {openingNumber}{String.fromCharCode(65 + index)}
          </span>
        </div>
      ))}
    </div>
  )
}
