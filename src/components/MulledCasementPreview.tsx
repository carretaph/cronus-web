import './cronus-live-designer.css'
// CRONUS LIVE DESIGNER: LOCAL V1
import { useState, useId, useEffect, useRef } from 'react'

type Unit = {
  id: string
  label: string
  productCategory: string
  configuration: string
  color: string
  interiorColor?: string
  exteriorColor?: string
  gridPattern: string
  width?: string
  height?: string
  grids?: string
  supplier?: string
  manufacturer?: string
  material?: string
  productLine?: string
  series?: string
  model?: string
  glassConstruction?: string
  gasFill?: string
  lowECoating?: string
  glassType?: string
  tinted?: string
  privacyGlass?: string
  tempered?: string
  screen?: string
  privacyGlassPattern?: string
}

type Props = {
  products: Unit[]
  openingNumber: string | number
  initialAlignment?: 'Top' | 'Bottom'
  onApply: (updates: Unit[], alignment: 'Top' | 'Bottom') => void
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
alignment,
}: {
  products: Unit[]
  side: Side
  opening: number
  selectedIds: string[]
alignment: 'Bottom' | 'Top'
}) {
  const rawId = useId().replace(/:/g, '')
  const count = products.length


  // CRONUS_CASEMENT_PROPORTIONS_V6
  const mullion = 16
  const padding = 25
  const top = 34

  const displayed =
    side === 'Interior' ? [...products].reverse() : products

  const dimension = (value: string | undefined, fallback: number) => {
    const n = parseFloat(String(value ?? ''))
    return Number.isFinite(n) && n > 0 ? n : fallback
  }

  const measurements = displayed.map(p => ({
    width: dimension(p.width, 36),
    height: dimension(p.height, 60),
  }))

  const tallest = Math.max(1, ...measurements.map(p => p.height))
  const factor = 350 / tallest

  const panels = measurements.map(p => ({
    width: p.width * factor,
    height: p.height * factor,
  }))

  const totalPanelHeight = Math.max(
    1, ...panels.map(p => p.height)
  )

  const positions: number[] = []
  let cursor = padding

  panels.forEach(p => {
    positions.push(cursor)
    cursor += p.width + mullion
  })

  const panelTop = (i: number) =>
    top + (alignment === 'Bottom'
      ? totalPanelHeight - panels[i].height
      : 0)

  const totalPanelWidth =
    panels.reduce((sum, p) => sum + p.width, 0) +
    Math.max(0, count - 1) * mullion

  const totalW = totalPanelWidth + padding * 2
  const totalH = totalPanelHeight + 95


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
          {count === 1 ? '1 window' : `${count} joined units`}
        </span>
      </div>

      <div className="px-3 py-5 sm:px-6">
        <svg
          viewBox={`0 0 ${totalW} ${totalH}`}
          className="mx-auto block w-full"
          style={{ maxWidth: count === 1 ? 340 : count === 2 ? 850 : 1120 }}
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
                  x={positions[i] + 13}
                  y={panelTop(i) + 13}
                  width={Math.max(1, panels[i].width - 26)}
                  height={Math.max(1, panels[i].height - 26)}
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
            height={totalPanelHeight + 20}
            fill="#B9B2A8"
            opacity=".28"
          />

          <g clipPath={`url(#${rawId}-glass-clip)`}>
            <image
              href={scene}
              x={padding}
              y={top}
              width={totalW - 2 * padding}
              height={totalPanelHeight}
              preserveAspectRatio="xMidYMid slice"
            />
          </g>

          {displayed.map((p, i) => {
            const x = positions[i]
              const panelW = panels[i].width
              const panelH = panels[i].height
              const top = panelTop(i)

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

                  {/* CRONUS_CASEMENT_PRIVACY_MOVING_SASH: effect follows the moving glass only. */}
{p.privacyGlass === 'Yes' && (() => {
                     const kind = p.privacyGlassPattern || 'Obscure (P516)'
                     const glassW = Math.max(1, sashWidth - 26)
                     const glassH = Math.max(1, sashHeight - 26)
                     const frost = kind === 'White Interlayer (Frost)'
                     return (
                       <g pointerEvents="none">
                         <rect x={13} y={13} width={glassW} height={glassH}
                           fill={frost ? '#F2F3F2' : '#D9E9EB'}
                           opacity={frost ? 0.91 : kind === 'Custom' ? 0.30 : 0.78} />
                         {kind === 'Rain' && Array.from({ length: 18 }, (_, j) => (
                           <path key={j}
                             d={`M${13 + j * glassW / 18} 13 q-4 28 0 56 t0 75 t0 90 t0 120`}
                             fill="none" stroke="#FFFFFF" strokeWidth="2" opacity=".24" />
                         ))}
                       </g>
                     )
                   })()}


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
              const x = positions[i] + panels[i].width

              return (
                <g key={i}>
                  <rect
                    x={x}
                    y={top - 2}
                    width={mullion}
                    height={totalPanelHeight + 4}
                    fill="#C8C2B8"
                    stroke="#89847C"
                    strokeWidth="1"
                  />
                  <line
                    x1={x + mullion / 2}
                    x2={x + mullion / 2}
                    y1={top}
                    y2={top + totalPanelHeight}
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
            height={totalPanelHeight + 8}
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
  initialAlignment = 'Bottom',
  onApply,
}: Props) {
  // CRONUS_TABS_V1 — presentation only; product values remain in component state.
  const [configTab, setConfigTab] = useState<'Dimensions' | 'Product' | 'Colors' | 'Glass' | 'Options'>('Product')
  const [units, setUnits] = useState<Unit[]>(() =>
    products.slice(0, 3).map(p => ({ ...p }))
  )

  const updateUnit = (id: string, field: keyof Unit, value: string) => {
    setUnits(previous =>
      previous.map(unit =>
        unit.id === id ? { ...unit, [field]: value } : unit
      )
    )
  }

  const tabConfigRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = tabConfigRef.current
    if (!root) return
    const products = Array.from(root.querySelectorAll<HTMLElement>('.cronus-tab-product'))
    const glasses = Array.from(root.querySelectorAll<HTMLElement>('.cronus-tab-glass'))
    products.forEach(product => { product.style.display = ['Product', 'Colors', 'Options'].includes(configTab) ? '' : 'none' })
    glasses.forEach(glass => { glass.style.display = ['Glass', 'Options'].includes(configTab) ? '' : 'none' })
    const classify = (label: HTMLElement, section: 'Product' | 'Glass') => {
      const text = (label.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase()
      if (/(interior finish|exterior finish|interior color|exterior color)/.test(text)) return 'Colors'
      if (/(grid pattern|grids|screen included|screen)/.test(text)) return 'Options'
      if (section === 'Glass') return 'Glass'
      return 'Product'
    }
    for (const [section, panels] of [['Product', products], ['Glass', glasses]] as const) {
      for (const panel of panels) {
      if (!panel) continue
      panel.querySelectorAll<HTMLElement>('label').forEach(label => {
        // Only filter outermost labels, never nested labels.
        if (label.parentElement?.closest('label')) return
        label.style.display = classify(label, section) === configTab ? '' : 'none'
      })
      }
    }
  }, [configTab, units])
  const [selection, setSelection] = useState('All')
  const [view, setView] = useState<
    'Interior' | 'Exterior' | 'Both'
  >('Both')
  const [opening, setOpening] = useState(45)
  const [alignment, setAlignment] =
    useState<'Bottom' | 'Top'>(initialAlignment)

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

  const sides: Side[] = ['Interior', 'Exterior']

  const buttonClass = (active: boolean) =>
    `rounded-lg border px-4 py-2 text-sm font-semibold transition ${
      active
        ? 'border-[#8E7854] bg-[#8E7854] text-white'
        : 'border-[#D8D4CB] bg-white text-[#514638] hover:bg-[#F4EFE4]'
    }`

  return (
    <div className="cronus-live-designer">
      <div className="cronus-live-header rounded-xl bg-[#F8F6F1] p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A8258]">
              Story Windows & Doors
            </p>
            <h3 className="mt-1 text-xl font-semibold text-[#333]">
              Opening {openingNumber} · {units.length === 1 ? 'Casement' : 'Mulled Casement'}
            </h3>
          </div>

          <span className="rounded-full border border-[#D8D4CB] bg-white px-4 py-2 text-xs font-medium text-[#777]">
            {units.length === 1 ? '1 window' : `${units.length} joined units`}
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

      <div className="cronus-live-operation rounded-xl border border-[#E6E1D8] bg-white px-5 py-4">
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


        
        {units.length > 1 && (
        <div className="rounded-xl border border-[#E6E1D8] bg-white px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#514638]">
                Window Alignment
              </p>
              <p className="text-xs text-[#888]">
                Choose alignment when window heights differ
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['Bottom', 'Top'] as const).map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setAlignment(option)}
                  className={buttonClass(alignment === option)}
                >
                  {option} Aligned
                </button>
              ))}
            </div>
          </div>
        </div>
        )}

{/* CRONUS_CASEMENT_MODERN_LAYOUT_V3 */}
        <div className="cronus-live-body">
          <div className="cronus-live-preview">
      <div className="cronus-live-views">
        {sides.map(side => (
          <WindowAssembly
            key={side}
            products={units}
            side={side}
            opening={opening}
            selectedIds={selectedIds}
              alignment={alignment}
          />
        ))}
      </div>
          </div>

          <aside ref={tabConfigRef} className={`cronus-live-config cronus-tab-${configTab.toLowerCase()}`}>
          {/* CRONUS_TABS_V1 */}
          <nav className="cronus-config-tabs" aria-label="Window configuration tabs">
            {(['Dimensions', 'Product', 'Colors', 'Glass', 'Options'] as const).map(tab => (
              <button key={tab} type="button" onClick={() => setConfigTab(tab)}
                aria-pressed={configTab === tab}
                className={configTab === tab ? 'cronus-config-tab active' : 'cronus-config-tab'}>
                {tab}
              </button>
            ))}
          </nav>
          {configTab === 'Dimensions' && (
            <p className="cronus-tab-hint">Window dimensions are available in the dimensions panel above. Select each window there to adjust its measurements.</p>
          )}

            <h4 className="mb-3 text-sm font-semibold text-[#514638]">
              WINDOW CONFIGURATION
            </h4>

              {/* CRONUS_CASEMENT_DH_DESIGN_V1 */}
              
              <p className="mb-4 text-xs text-[#888]">
                Configure each casement window independently.
                Product availability must be verified with PGT.
              </p>

<div className={`grid grid-cols-1 gap-4 ${units.length === 2 ? 'md:grid-cols-2' : units.length === 3 ? 'md:grid-cols-2 xl:grid-cols-3' : ''}`}>
                

                {units.map((unit, index) => {
                  const letter = String.fromCharCode(65 + index)

                  const inputClass =
                    "mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"

                  const setField = (field: keyof Unit, value: string) =>
                    updateUnit(unit.id, field, value)

                  const selectField = (
                    field: keyof Unit,
                    label: string,
                    values: string[],
                    fallback = ""
                  ) => {
                    const current = String(unit[field] || fallback)
                    const choices = Array.from(
                      new Set([...values, ...(current && !values.includes(current) ? [current] : [])])
                    )

                    return (
                      <label className="block text-xs font-medium text-[#555]">
                        {label}
                        <select
                          value={current}
                          onChange={e => setField(field, e.target.value)}
                          className={inputClass}
                        >
                          {choices.map(value => (
                            <option key={value} value={value}>
                              {value || "Select"}
                            </option>
                          ))}
                        </select>
                      </label>
                    )
                  }

                  return (
                    <div
                      key={unit.id}
                      className="rounded-xl border border-[#E5E0D7] bg-white p-4"
                    >
                      <h5 className="mb-4 text-base font-semibold text-[#514638]">
                        Window {letter}
                      </h5>

                      <div className="mb-4 grid grid-cols-2 gap-3">
                        {(["width", "height"] as const).map(field => (
                          <label
                            key={field}
                            className="text-xs font-medium text-[#555]"
                          >
                            {field === "width" ? "Width" : "Height"} (in)
                            <input
                              type="number"
                              min="0.125"
                              step="any"
                              value={unit[field] || ""}
                              onChange={e => setField(field, e.target.value)}
                              className={inputClass}
                            />
                          </label>
                        ))}
                      </div>

                      <div className="cronus-tab-product rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] p-3">
                        <h6 className="mb-3 text-sm font-semibold text-[#514638]">
                          PRODUCT CONFIGURATION
                        </h6>

                        <div className="grid gap-3">
                          {selectField(
                            "model",
                            "PGT Casement Product",
                            ["", "CA5440", "CA5540"]
                          )}

                          {unit.model === "CA5440" && (
                            <p className="text-xs text-[#777]">
                              EnergyVue 5400 — Non-Impact Vinyl
                            </p>
                          )}

                          {unit.model === "CA5540" && (
                            <p className="text-xs text-[#777]">
                              WinGuard Vinyl 5500 — Impact
                            </p>
                          )}

                          {selectField(
                            "configuration",
                            "Hinge Configuration",
                            ["Left Hinge", "Right Hinge"],
                            "Left Hinge"
                          )}

                          <div className="grid grid-cols-2 gap-3">
                            {selectField(
                              "interiorColor",
                              "Interior Finish",
                              ["White", "Bronze", "Black", "Almond", "Beige", "Custom"],
                              unit.color || "White"
                            )}

                            {selectField(
                              "exteriorColor",
                              "Exterior Finish",
                              ["White", "Bronze", "Black", "Almond", "Beige", "Custom"],
                              unit.color || "White"
                            )}
                          </div>

                          {selectField(
                            "grids",
                            "Grids",
                            ["No", "Yes"],
                            "No"
                          )}

                          {unit.grids === "Yes" &&
                            selectField(
                              "gridPattern",
                              "Grid Pattern",
                              ["2x2", "2x3", "3x2", "3x3", "Prairie", "Double Prairie"],
                              "2x2"
                            )}
                        </div>
                      </div>

                      <div className="cronus-tab-glass mt-4 rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] p-3">
                        <h6 className="mb-3 text-sm font-semibold text-[#514638]">
                          GLASS &amp; SAFETY
                        </h6>

                        <div className="grid gap-3">
                          {selectField(
                            "glassConstruction",
                            "Glass Construction",
                            [
                              "Not specified",
                              "Single Pane",
                              "Double Pane",
                              "Laminated Insulating",
                              "Triple Pane"
                            ],
                            "Not specified"
                          )}

                          {selectField(
                            "gasFill",
                            "Gas Fill",
                            ["Not specified", "Air", "Argon"],
                            "Not specified"
                          )}

                          {selectField(
                            "lowECoating",
                            "Low-E Coating",
                            [
                              "Not specified",
                              "None",
                              "EnergyShield",
                              "EnergyShield Max",
                              "Solar Control Low-E2"
                            ],
                            "Not specified"
                          )}

                          {selectField(
                            "glassType",
                            "Glass Package",
                            ["Clear", "Low-E", "Tinted", "Laminated", "Other"],
                            "Clear"
                          )}

                          {([
                            ["tinted", "Tinted Glass"],
                            ["privacyGlass", "Privacy Glass"],
                            ["tempered", "Tempered Glass"],
                            ["screen", "Screen Included"]
                          ] as const).map(([field, label]) => (
                            <label
                              key={field}
                              className="flex items-center justify-between rounded-lg border border-[#E5E0D7] bg-white p-3 text-xs font-medium text-[#514638]"
                            >
                              {label}
                              <input
                                type="checkbox"
                                checked={unit[field] === "Yes"}
                                onChange={e =>
                                  setField(field, e.target.checked ? "Yes" : "No")
                                }
                                className="h-4 w-4 accent-[#8E7854]"
                              />
                            </label>
                          ))}

                          {unit.privacyGlass === "Yes" && (
                            <div className="cronus-privacy-gallery rounded-xl border border-[#C9B99B] bg-white p-3">
                              <p className="mb-2 text-xs font-semibold text-[#514638]">Privacy Glass Pattern</p>
                              <div className="grid grid-cols-2 gap-2">
                                {([
                                  ["Obscure (P516)", "obscure"],
                                  ["White Interlayer (Frost)", "frost"],
                                  ["Obscure + White Interlayer", "combo"],
                                  ["Textured Glass (Confirm Pattern)", "texture"],
                                  ["Custom / Special Order", "custom"],
                                ] as const).map(([name, kind]) => {
                                  const active = (unit.privacyGlassPattern || "Obscure (P516)") === name
                                  return (
                                    <button key={name} type="button"
                                      onClick={() => setField("privacyGlassPattern", name)}
                                      aria-pressed={active}
                                      className={'rounded-lg border-2 p-2 text-left ' + (active ? 'border-[#8E7854] bg-[#F8F6F1]' : 'border-[#E5E0D7] bg-white')}>
                                      {(kind === 'obscure' || kind === 'frost') ? (
                                        <img src={kind === "frost" ? "/window-glass/pgt-white-interlayer-frost.png" : "/window-glass/pgt-obscure-p516.png"} alt="Obscure P516 glass sample"
                                          className="mb-2 h-[80px] w-full rounded object-cover"
                                          onError={e => { e.currentTarget.style.display = 'none' }} />
                                      ) : (
                                        <svg viewBox="0 0 140 80" className="mb-2 w-full rounded" role="img" aria-label={name + ' sample'}>
                                          <rect width="140" height="80" fill="#BDD5DA" />
                                          
                                          {kind === 'texture' && Array.from({length: 14}, (_, i) => (
                                            <path key={i} d={`M${i * 11} 0 q-6 20 0 40 t0 40`} fill="none" stroke="#fff" strokeWidth="3" opacity=".75" />
                                          ))}
                                          {kind === 'custom' && <text x="70" y="49" textAnchor="middle" fontSize="28" fill="#54676B">?</text>}
                                        </svg>
                                      )}
                                      <span className="text-[11px] font-semibold text-[#514638]">{active ? '✓ ' : ''}{name}</span>
                                    </button>
                                  )
                                })}
                              </div>
                              <p className="mt-2 text-[11px] text-[#888]">P516: supplied product photo. Other samples illustrative; verify availability by series.</p>
                            </div>
                          )}
                        </div>

                        <p className="mt-3 text-[11px] leading-relaxed text-[#8E7854]">
                          Verify finish, glazing and screen availability
                          for the selected PGT model before ordering.
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
</aside>
        </div>


      <p className="text-center text-xs text-[#999]">
        Architectural preview · Individual product settings are preserved.
      </p>
      <button
        type="button"
        disabled={!units.every(unit =>
            Number(unit.width) > 0 &&
            Number(unit.height) > 0 &&
            Number.isFinite(Number(unit.width)) &&
            Number.isFinite(Number(unit.height))
          )}
          onClick={() => onApply(units.map(unit => ({
            ...unit,
            ...(unit.model === 'CA5440'
              ? {
                  supplier: 'ABC Supply',
                  manufacturer: 'PGT',
                  material: 'Vinyl',
                  productLine: 'EnergyVue',
                  series: '5400'
                }
              : unit.model === 'CA5540'
                ? {
                    supplier: 'ABC Supply',
                    manufacturer: 'PGT',
                    material: 'Vinyl',
                    productLine: 'WinGuard Vinyl',
                    series: '5500'
                  }
                : {})
          })), alignment)}
        className="w-full rounded-xl bg-[#8E7854] px-5 py-4 font-semibold text-white hover:bg-[#756344]"
      >
        Save &amp; Apply to Quote
      </button>
    </div>
  )
}
