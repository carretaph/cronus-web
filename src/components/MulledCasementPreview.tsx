import { useState, useId } from 'react'

type Unit = {
  id: string
  label: string
  productCategory: string
  configuration: string
  color: string
  interiorColor?: string
  exteriorColor?: string
  gridPattern: string
}

type Props = {
  products: Unit[]
  openingNumber: string | number
}

type Side = 'Interior' | 'Exterior'

const finishes: Record<string, {
  main: string
  light: string
  dark: string
}> = {
  White: {
    main: '#F4F3EE',
    light: '#FFFFFF',
    dark: '#ADB3B4',
  },
  Beige: {
    main: '#C9B99B',
    light: '#E8DDC9',
    dark: '#8E806A',
  },
  Bronze: {
    main: '#514638',
    light: '#796A56',
    dark: '#29241F',
  },
  Black: {
    main: '#25282B',
    light: '#53585C',
    dark: '#101315',
  },
}

function WindowAssembly({
  products,
  side,
  opening,
  selectedIds,
}: {
  products: Unit[]
  side: Side
  opening: number
  selectedIds: string[]
}) {
  const rawId = useId().replace(/:/g, '')
  const count = products.length

  const panelW = 230
  const panelH = 350
  const mullion = 16
  const padding = 25

  const totalW =
    count * panelW +
    (count - 1) * mullion +
    padding * 2

  const totalH = 445
  const top = 34

  const displayed =
    side === 'Interior'
      ? [...products].reverse()
      : products

  const scene =
    side === 'Interior'
      ? '/window-scenes/florida-garden.png'
      : 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E0D7] bg-white">
      <div className="flex items-center justify-between border-b border-[#E5E0D7] bg-[#F8F6F1] px-5 py-3">
        <span className="text-sm font-semibold text-[#514638]">
          {side} View
        </span>
        <span className="text-xs text-[#8E7854]">
          {count} joined units
        </span>
      </div>

      <div className="px-3 py-5 sm:px-6">
        <svg
          viewBox={`0 0 ${totalW} ${totalH}`}
          className="mx-auto block w-full"
          style={{ maxWidth: count === 2 ? 850 : 1120 }}
          role="img"
          aria-label={`${side} view of ${count} joined casement windows`}
        >
          <defs>
            <linearGradient id={`${rawId}-wall`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F1EEE8" />
              <stop offset="100%" stopColor="#DCD6CC" />
            </linearGradient>

            <linearGradient id={`${rawId}-glass`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".18" />
              <stop offset="100%" stopColor="#8EB6C5" stopOpacity=".18" />
            </linearGradient>

            <clipPath id={`${rawId}-glass-clip`}>
              {displayed.map((p, i) => (
                <rect
                  key={p.id}
                  x={padding + i * (panelW + mullion) + 13}
                  y={top + 13}
                  width={panelW - 26}
                  height={panelH - 26}
                />
              ))}
            </clipPath>
          </defs>

          <rect
            width={totalW}
            height={totalH}
            fill={`url(#${rawId}-wall)`}
          />

          <rect
            x={padding - 10}
            y={top - 10}
            width={totalW - 2 * padding + 20}
            height={panelH + 20}
            fill="#B9B2A8"
            opacity=".28"
          />

          <g clipPath={`url(#${rawId}-glass-clip)`}>
            <image
              href={scene}
              x={padding}
              y={top}
              width={totalW - 2 * padding}
              height={panelH}
              preserveAspectRatio="xMidYMid slice"
            />
          </g>

          {displayed.map((p, i) => {
            const x = padding + i * (panelW + mullion)

            const rawColor =
              side === 'Interior'
                ? p.interiorColor || p.color
                : p.exteriorColor || p.color

            const finish = finishes[rawColor] || finishes.White

            const hingeLeft = p.configuration === 'Left Hinge'
            const visualLeft =
              side === 'Exterior' ? hingeLeft : !hingeLeft

            const active = selectedIds.includes(p.id)
            const amount = active ? opening : 0

            const angle = amount * 0.82
            const scale = Math.max(
              0.15,
              Math.cos(angle * Math.PI / 180)
            )

            const sashWidth = panelW - 26
            const sashHeight = panelH - 26

            const sashX = visualLeft
              ? x + 13
              : x + 13 + sashWidth * (1 - scale)

            const patternMatch =
              p.gridPattern?.match(/^(\d)x(\d)$/)

            const cols = patternMatch
              ? Number(patternMatch[1])
              : 1

            const rows = patternMatch
              ? Number(patternMatch[2])
              : 1

            const prairie =
              p.gridPattern === 'Prairie' ||
              p.gridPattern === 'Double Prairie'

            return (
              <g key={p.id}>
                <rect
                  x={x}
                  y={top}
                  width={panelW}
                  height={panelH}
                  fill="none"
                  stroke={finish.dark}
                  strokeWidth="4"
                />

                <rect
                  x={x + 6}
                  y={top + 6}
                  width={panelW - 12}
                  height={panelH - 12}
                  fill="none"
                  stroke={finish.main}
                  strokeWidth="12"
                />

                <rect
                  x={x + 13}
                  y={top + 13}
                  width={sashWidth}
                  height={sashHeight}
                  fill={`url(#${rawId}-glass)`}
                />

                {amount > 0 && (
                  <rect
                    x={x + 13}
                    y={top + 13}
                    width={sashWidth}
                    height={sashHeight}
                    fill="#22292B"
                    opacity={amount / 350}
                  />
                )}

                <g
                  transform={`translate(${sashX} ${top + 13}) scale(${scale} 1)`}
                  style={{
                    transition: 'transform 160ms ease-out',
                  }}
                >
                  <rect
                    width={sashWidth}
                    height={sashHeight}
                    fill="rgba(200,220,230,.10)"
                    stroke={finish.dark}
                    strokeWidth="4"
                  />

                  <rect
                    x="6"
                    y="6"
                    width={sashWidth - 12}
                    height={sashHeight - 12}
                    fill="none"
                    stroke={finish.main}
                    strokeWidth="13"
                  />

                  {!prairie && Array.from(
                    { length: Math.max(0, cols - 1) },
                    (_, j) => (
                      <line
                        key={`v-${j}`}
                        x1={sashWidth * (j + 1) / cols}
                        x2={sashWidth * (j + 1) / cols}
                        y1="12"
                        y2={sashHeight - 12}
                        stroke={finish.main}
                        strokeWidth="5"
                      />
                    )
                  )}

                  {!prairie && Array.from(
                    { length: Math.max(0, rows - 1) },
                    (_, j) => (
                      <line
                        key={`h-${j}`}
                        x1="12"
                        x2={sashWidth - 12}
                        y1={sashHeight * (j + 1) / rows}
                        y2={sashHeight * (j + 1) / rows}
                        stroke={finish.main}
                        strokeWidth="5"
                      />
                    )
                  )}

                  {prairie && (
                    <>
                      {[38, sashWidth - 38].map(v => (
                        <line
                          key={`pv-${v}`}
                          x1={v}
                          x2={v}
                          y1="12"
                          y2={sashHeight - 12}
                          stroke={finish.main}
                          strokeWidth="5"
                        />
                      ))}

                      {[38, sashHeight - 38].map(v => (
                        <line
                          key={`ph-${v}`}
                          x1="12"
                          x2={sashWidth - 12}
                          y1={v}
                          y2={v}
                          stroke={finish.main}
                          strokeWidth="5"
                        />
                      ))}
                    </>
                  )}
                </g>

                <circle
                  cx={x + panelW / 2}
                  cy={top + panelH - 9}
                  r="5"
                  fill={finish.dark}
                />

                <text
                  x={x + panelW / 2}
                  y={totalH - 30}
                  textAnchor="middle"
                  fontSize="17"
                  fontWeight="600"
                  fill="#514638"
                >
                  {p.label}
                </text>

                <text
                  x={x + panelW / 2}
                  y={totalH - 10}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#77716A"
                >
                  {p.configuration}
                </text>
              </g>
            )
          })}

          {Array.from(
            { length: count - 1 },
            (_, i) => {
              const x =
                padding +
                (i + 1) * panelW +
                i * mullion

              return (
                <g key={i}>
                  <rect
                    x={x}
                    y={top - 2}
                    width={mullion}
                    height={panelH + 4}
                    fill="#C8C2B8"
                    stroke="#89847C"
                    strokeWidth="1"
                  />
                  <line
                    x1={x + mullion / 2}
                    x2={x + mullion / 2}
                    y1={top}
                    y2={top + panelH}
                    stroke="#FFFFFF"
                    strokeOpacity=".65"
                    strokeWidth="2"
                  />
                </g>
              )
            }
          )}

          <rect
            x={padding - 4}
            y={top - 4}
            width={totalW - 2 * padding + 8}
            height={panelH + 8}
            fill="none"
            stroke="#A9A49B"
            strokeWidth="7"
          />
        </svg>
      </div>
    </div>
  )
}

export default function MulledCasementPreview({
  products,
  openingNumber,
}: Props) {
  const units = products.slice(0, 3)

  const [selection, setSelection] = useState('All')
  const [view, setView] = useState<
    'Interior' | 'Exterior' | 'Both'
  >('Both')
  const [opening, setOpening] = useState(0)

  const allLabel =
    units.length === 2 ? 'Both' : 'All'

  const selectedIds =
    selection === 'All'
      ? units.map(p => p.id)
      : units
          .filter(
            (_, i) =>
              String.fromCharCode(65 + i) === selection
          )
          .map(p => p.id)

  const sides: Side[] =
    view === 'Both'
      ? ['Interior', 'Exterior']
      : [view]

  const buttonClass = (active: boolean) =>
    `rounded-lg border px-4 py-2 text-sm font-semibold transition ${
      active
        ? 'border-[#8E7854] bg-[#8E7854] text-white'
        : 'border-[#D8D4CB] bg-white text-[#514638] hover:bg-[#F4EFE4]'
    }`

  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-[#F8F6F1] p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A8258]">
              Story Windows & Doors
            </p>
            <h3 className="mt-1 text-xl font-semibold text-[#333]">
              Opening {openingNumber} · Mulled Casement
            </h3>
          </div>

          <span className="rounded-full border border-[#D8D4CB] bg-white px-4 py-2 text-xs font-medium text-[#777]">
            {units.length} joined units
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold uppercase tracking-wide text-[#777]">
              Operate
            </span>

            {units.map((p, i) => {
              const letter = String.fromCharCode(65 + i)
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelection(letter)}
                  className={buttonClass(selection === letter)}
                >
                  {letter}
                </button>
              )
            })}

            <button
              type="button"
              onClick={() => setSelection('All')}
              className={buttonClass(selection === 'All')}
            >
              {allLabel}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['Interior', 'Exterior', 'Both'] as const).map(side => (
              <button
                key={side}
                type="button"
                onClick={() => setView(side)}
                className={buttonClass(view === side)}
              >
                {side === 'Both' ? 'Both Views' : side}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#E6E1D8] bg-white px-5 py-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-[#514638]">
            Casement Opening
          </span>
          <span className="text-lg font-bold text-[#8E7854]">
            {opening}%
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpening(0)}
            className="rounded-lg border px-3 py-2 text-sm"
          >
            Close
          </button>

          <input
            type="range"
            min={0}
            max={100}
            value={opening}
            onChange={e => setOpening(Number(e.target.value))}
            aria-label="Casement opening"
            className="min-w-0 flex-1 accent-[#8E7854]"
          />

          <button
            type="button"
            onClick={() => setOpening(100)}
            className="rounded-lg bg-[#8E7854] px-3 py-2 text-sm text-white"
          >
            Open
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {sides.map(side => (
          <WindowAssembly
            key={side}
            products={units}
            side={side}
            opening={opening}
            selectedIds={selectedIds}
          />
        ))}
      </div>

      <p className="text-center text-xs text-[#999]">
        Architectural preview · Individual product settings are preserved.
      </p>
    </div>
  )
}
