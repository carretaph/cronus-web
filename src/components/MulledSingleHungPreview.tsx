// CRONUS_DH_SH_CONTROLS_BOTTOM_V4
// CRONUS_DH_SH_GRID_FIX_V3
// CRONUS_DH_SH_LAYOUT_FIX_V2
import './cronus-live-designer.css'
// CRONUS LIVE DESIGNER: LOCAL V1
// CRONUS_SH_PRICE_ENGINE_V2
// CRONUS_SH_PRICE_ENGINE_V1
import type { ApiProductPrice } from '../services/pricingApi'
// CRONUS_SH_DESIGNER_MATCH_DH_V1
// CRONUS_DH_SINGLE_LABELS_V4
// CRONUS_DH_COMPACT_LAYOUT_V2
// CRONUS_MULLED_THREE_UNITS_V1
import { useId, useState } from 'react'

type Unit = {
  supplier?: string
  manufacturer?: string
  material?: string
  productLine?: string
  catalogProductId?: string
  series?: string
  model?: string
  id: string
  label: string
  productCategory: string
  width: string
  height: string
  color: string
  interiorColor?: string
  exteriorColor?: string
  grids: string
  gridPattern: string
  glassType: 'Clear' | 'Low-E' | 'Tinted' | 'Laminated' | 'Other'
  tinted: 'Yes' | 'No'
  privacyGlass: 'Yes' | 'No'
  tempered: 'Yes' | 'No'
  screen: 'Yes' | 'No'
  privacyGlassPattern?: string
  glassConstruction?: string
  gasFill?: string
  lowECoating?: string
}

type Props = {
  pricingProducts?: ApiProductPrice[]
  products: Unit[]
  openingNumber: string | number
  onApply: (updates: {
  supplier?: string
  manufacturer?: string
  material?: string
  productLine?: string
  catalogProductId?: string
  series?: string
  model?: string
    id: string
    width: string
    height: string
    color: string
    interiorColor?: string
    exteriorColor?: string
    grids: string
    gridPattern: string

    glassType: 'Clear' | 'Low-E' | 'Tinted' | 'Laminated' | 'Other'
    tinted: 'Yes' | 'No'
    privacyGlass: 'Yes' | 'No'
    tempered: 'Yes' | 'No'
    screen: 'Yes' | 'No'

    privacyGlassPattern?: string
    glassConstruction?: string
    gasFill?: string
    lowECoating?: string
  }[], alignment: 'Top' | 'Bottom') => void
  initialAlignment?: 'Top' | 'Bottom'
}

type Side = 'Interior' | 'Exterior'
type View = Side | 'Both'

const finishes: Record<string, {
  main: string
  light: string
  dark: string
}> = {
  White: { main: '#F4F3EE', light: '#FFFFFF', dark: '#ADB3B4' },
  Beige: { main: '#C9B99B', light: '#E8DDC9', dark: '#8E806A' },
  Bronze: { main: '#514638', light: '#796A56', dark: '#29241F' },
  Black: { main: '#25282B', light: '#53585C', dark: '#101315' },
}

function Assembly({
  units,
  side,
  selected,
  operations,
  alignment,
}: {
  units: Unit[]
  side: Side
  selected: string
  alignment: 'Top' | 'Bottom'
  operations: Record<string, {
    lower: number
    lowerTilt: number
  }>
}) {
  const rawId = useId().replace(/:/g, '')
  const displayed = side === 'Interior' ? [...units].reverse() : units
  const mullion = 14
  // Single-window previews use a tighter canvas and larger drawing scale.
  // Mulled 2/3-unit layouts retain their original geometry.
  const single = displayed.length === 1
  const sceneW = single ? 600 : 850
  const sceneH = 490
  const maxH = single ? 400 : 320
  const maxW = single ? 540 : 690

  const sizes = displayed.map(unit => ({
    w: Math.max(1, Number(unit.width) || 36),
    h: Math.max(1, Number(unit.height) || 60),
  }))

  const scale = Math.min(
    maxH / Math.max(...sizes.map(size => size.h)),
    (maxW - mullion * (displayed.length - 1)) /
      sizes.reduce((total, size) => total + size.w, 0),
  )

  const widths = sizes.map(size => size.w * scale)
  const heights = sizes.map(size => size.h * scale)
  const totalW = widths.reduce((a, b) => a + b, 0) +
    mullion * (displayed.length - 1)

  const startX = (sceneW - totalW) / 2
  const bottomY = single ? 435 : 385

  const scene = side === 'Interior'
    ? '/window-scenes/florida-garden.png'
    : 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'

  let cursor = startX

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E0D7] bg-white">
      <div className="flex justify-between border-b border-[#E5E0D7] bg-[#F8F6F1] px-5 py-3">
        <span className="text-sm font-semibold text-[#514638]">{side} View</span>
        <span className="text-xs text-[#8E7854]">{units.length === 1 ? '1 window' : `${units.length} joined units`}</span>
      </div>
      <svg
        viewBox={`0 0 ${sceneW} ${sceneH}`}
        className="block w-full"
        role="img"
        aria-label={`Mulled Single Hung ${side} view`}
      >
        <rect width={sceneW} height={sceneH}
          fill={side === 'Interior' ? '#e9e0d3' : '#c9bca9'} />
        {side === 'Interior' && (
          <>
            <path d="M0 455 H850" stroke="#f8f4ed" strokeWidth="14" />
            <path d="M0 466 H850" stroke="#c5b8a6" strokeWidth="3" />
          </>
        )}
        <defs>
          {displayed.map(unit => (
            <linearGradient key={unit.id}
              id={`${rawId}-frame-${unit.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={
                (finishes[side === 'Interior'
                  ? unit.interiorColor || unit.color
                  : unit.exteriorColor || unit.color] || finishes.White).light
              } />
              <stop offset="55%" stopColor={
                (finishes[side === 'Interior'
                  ? unit.interiorColor || unit.color
                  : unit.exteriorColor || unit.color] || finishes.White).main
              } />
              <stop offset="100%" stopColor={
                (finishes[side === 'Interior'
                  ? unit.interiorColor || unit.color
                  : unit.exteriorColor || unit.color] || finishes.White).dark
              } />
            </linearGradient>
          ))}
        </defs>
        {displayed.map((unit, index) => {
          const x = cursor
          const w = widths[index]
          const h = heights[index]
          const y = alignment === 'Top'
            ? bottomY - Math.max(...heights)
            : bottomY - h
          cursor += w + mullion

          const finish = finishes[
            side === 'Interior'
              ? unit.interiorColor || unit.color
              : unit.exteriorColor || unit.color
          ] || finishes.White

          const frame = `url(#${rawId}-frame-${unit.id})`
          const originalIndex = units.findIndex(p => p.id === unit.id)
          const letter = String.fromCharCode(65 + originalIndex)
          const dimmed = selected !== 'All' && selected !== letter
          const grid = unit.grids === 'Yes' ? unit.gridPattern : 'None'
          const prairie = grid === 'Prairie' || grid === 'Double Prairie'
          const parts = /^\d+x\d+$/.test(grid)
            ? grid.split('x').map(Number)
            : [1, 1]
          const cols = Math.max(1, Math.min(5, parts[0]))
          const rows = Math.max(1, Math.min(5, parts[1]))

          // CRONUS_MULLED_OPEN_TILT_V2
          const operation = operations[unit.id] || {
            lower: 0,
            lowerTilt: 0,
          }

          const sash = (
            top: number,
            key: string,
            tilt: number,
          ) => {
            const sashH = h / 2
            const ix = x + 12
            const iy = top + 5
            const iw = Math.max(2, w - 24)
            const ih = Math.max(2, sashH - 10)
            const prairieCount = grid === 'Double Prairie' ? 2 : 1

            return (
              <g
                key={key}
                style={{
                  transformBox: 'fill-box',
                  transformOrigin: 'center bottom',
                  transform: `perspective(650px) rotateX(${-tilt * 0.78}deg)`,
                  transition: 'transform 160ms ease-out',
                }}
              >
                <rect x={x + 7} y={top} width={w - 14}
                  height={sashH} fill="none"
                  stroke={frame} strokeWidth="10" />
                {!prairie && Array.from(
                  { length: cols - 1 }, (_, i) => (
                    <line key={`v-${i}`}
                      x1={ix + iw * (i + 1) / cols}
                      x2={ix + iw * (i + 1) / cols}
                      y1={iy} y2={iy + ih}
                      stroke={finish.main} strokeWidth="3" />
                  ),
                )}
                {!prairie && Array.from(
                  { length: rows - 1 }, (_, i) => (
                    <line key={`h-${i}`}
                      x1={ix} x2={ix + iw}
                      y1={iy + ih * (i + 1) / rows}
                      y2={iy + ih * (i + 1) / rows}
                      stroke={finish.main} strokeWidth="3" />
                  ),
                )}
                {prairie && Array.from(
                  { length: prairieCount }, (_, i) => (
                    <g key={i} stroke={finish.main} strokeWidth="3">
                      <line x1={ix + 16 * (i + 1)}
                        x2={ix + 16 * (i + 1)}
                        y1={iy} y2={iy + ih} />
                      <line x1={ix + iw - 16 * (i + 1)}
                        x2={ix + iw - 16 * (i + 1)}
                        y1={iy} y2={iy + ih} />
                      <line x1={ix} x2={ix + iw}
                        y1={iy + 16 * (i + 1)}
                        y2={iy + 16 * (i + 1)} />
                      <line x1={ix} x2={ix + iw}
                        y1={iy + ih - 16 * (i + 1)}
                        y2={iy + ih - 16 * (i + 1)} />
                    </g>
                  ),
                )}
              </g>
            )
          }

          return (
            <g key={unit.id} opacity={dimmed ? 0.35 : 1}>
              <rect x={x - 5} y={y - 5} width={w + 10}
                height={h + 10} fill="#111" opacity=".12" />
              <svg x={x + 7} y={y + 7}
                width={Math.max(1, w - 14)}
                height={Math.max(1, h - 14)}
                viewBox="0 0 300 400"
                preserveAspectRatio="xMidYMid slice">

                {/* CRONUS_PRIVACY_VISUAL_V2 */}
                <defs>
                  <filter
                    id={`${rawId}-privacy-${unit.id}-${side}`}
                    x="-15%" y="-15%" width="130%" height="130%"
                  >
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.045 0.065"
                      numOctaves="2"
                      seed="8"
                      result="noise"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="noise"
                      scale="17"
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                    <feGaussianBlur stdDeviation="5" />
                  </filter>
                </defs>

                <image
                  href={scene}
                  width="300"
                  height="400"
                  preserveAspectRatio="xMidYMid slice"
                  filter={
                    unit.privacyGlass === 'Yes' &&
                    (unit.privacyGlassPattern ||
                      'Obscure (P516)') !== 'Custom'
                      ? `url(#${rawId}-privacy-${unit.id}-${side})`
                      : undefined
                  }
                />


{unit.privacyGlass === 'Yes' && (
                  <>
                    <rect
                      width="300"
                      height="400"
                      fill={
                        unit.privacyGlassPattern ===
                        'White Interlayer (Frost)'
                          ? '#F2F3F2'
                          : '#D9E9EB'
                      }
                      opacity={
                        unit.privacyGlassPattern ===
                        'White Interlayer (Frost)'
                          ? 0.85
                          : unit.privacyGlassPattern === 'Custom'
                            ? 0.12
                            : 0.28
                      }
                    />

                    {unit.privacyGlassPattern === 'Rain' &&
                      Array.from({ length: 30 }, (_, i) => (
                        <path
                          key={i}
                          d={`M${i * 12 - 12} 0
                              q-9 35 0 70
                              t0 90 t0 100 t0 140`}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="3"
                          opacity=".42"
                        />
                      ))
                    }
                  </>
                )}

              </svg>
              <rect x={x} y={y} width={w} height={h}
                fill="none" stroke={frame} strokeWidth="13" />
              {sash(
                y + 7,
                'upper',
                0,
              )}
              {sash(
                y + h / 2 - operation.lower * h * 0.36 / 100,
                'lower',
                operation.lowerTilt,
              )}
              <rect x={x + 5} y={y + h / 2 - 4}
                width={Math.max(1, w - 10)} height="8"
                fill={frame} stroke={finish.dark} strokeWidth="1" />
              <text x={x + w / 2} y={bottomY + 25}
                textAnchor="middle" fontSize="16"
                fontWeight="600" fill="#514638">
                {letter}
              </text>
              <text x={x + w / 2} y={bottomY + 43}
                textAnchor="middle" fontSize="12" fill="#777">
                {unit.width}" × {unit.height}"
              </text>
            </g>
          )
        })}
        <text x={sceneW / 2} y="474" textAnchor="middle"
          fontSize="12" fill="#514a43">
          {side.toUpperCase()} VIEW
        </text>
      </svg>
    </div>
  )
}

export default function MulledSingleHungPreview({
  products,
  openingNumber,
  initialAlignment = 'Bottom',
  onApply,
  pricingProducts = [],
}: Props) {
  const [units, setUnits] = useState<Unit[]>(() =>
    products.slice(0, 3).map(p => ({ ...p })),
  )
  const shCatalog = pricingProducts.filter(item =>
    item.active &&
    item.category.trim().toLowerCase() === 'window' &&
    item.name.trim().toLowerCase() === 'single hung'
  )

  const manufacturers = Array.from(new Set(
    ['PGT', ...shCatalog.map(item => item.manufacturer.trim()).filter(Boolean)]
  )).sort((a, b) =>
    a === 'PGT' ? -1 : b === 'PGT' ? 1 : a.localeCompare(b)
  )

  const updateCatalogSelection = (
    id: string,
    changes: Partial<Unit>,
  ) => {
    setUnits(current => current.map(item =>
      item.id === id ? { ...item, ...changes } : item
    ))
  }

  const [view, setView] = useState<View>('Both')
  const [selected, setSelected] = useState('All')
  const [alignment, setAlignment] = useState<'Top' | 'Bottom'>(initialAlignment)

  type Operation = {
    lower: number
    lowerTilt: number
  }

  const emptyOperation = (): Operation => ({
    lower: 0,
    lowerTilt: 0,
  })

  const [operations, setOperations] = useState<
    Record<string, Operation>
  >({})

  const changeOperation = (
    field: keyof Operation,
    value: number,
  ) => {
    const targets = units.filter((_, index) =>
      selected === 'All' ||
      selected === String.fromCharCode(65 + index)
    )

    setOperations(current => {
      const next = { ...current }
      for (const unit of targets) {
        next[unit.id] = {
          ...(current[unit.id] || emptyOperation()),
          [field]: value,
        }
      }
      return next
    })
  }

  const resetOperations = () => {
    const targets = units.filter((_, index) =>
      selected === 'All' ||
      selected === String.fromCharCode(65 + index)
    )

    setOperations(current => {
      const next = { ...current }
      for (const unit of targets) {
        next[unit.id] = emptyOperation()
      }
      return next
    })
  }

  const valid = units.every(unit =>
    unit.width.trim() !== '' &&
    unit.height.trim() !== '' &&
    Number.isFinite(Number(unit.width)) &&
    Number.isFinite(Number(unit.height)) &&
    Number(unit.width) > 0 &&
    Number(unit.height) > 0,
  )

  const update = (id: string, field: 'width' | 'height', value: string) =>
    setUnits(current => current.map(unit =>
      unit.id === id ? { ...unit, [field]: value } : unit,
    ))

  const buttonClass = (active: boolean) =>
    `rounded-lg border px-4 py-2 text-sm font-semibold transition ${
      active
        ? 'border-[#8E7854] bg-[#8E7854] text-white'
        : 'border-[#D8D4CB] bg-white text-[#514638] hover:bg-[#F4EFE4]'
    }`

  const sides: Side[] = ['Interior', 'Exterior']

  return (
    <div className="cronus-live-designer">
      <div className="cronus-live-header rounded-xl bg-[#F8F6F1] p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9A8258]">
          Story Windows & Doors
        </p>
        <h3 className="mt-1 text-xl font-semibold text-[#333]">
          Opening #{openingNumber} · {units.length === 1 ? 'Single Hung' : `Mulled Single Hung ${units.length === 3 ? 'A+B+C' : 'A+B'}`}
        </h3>
        <div className="mt-5 flex flex-wrap justify-between gap-3">
          <div className="flex gap-2">
            {units.length > 1 && ['A', 'B', 'C', 'All'].filter(item => item !== 'C' || units.length === 3).map(item => (
              <button key={item} type="button"
                onClick={() => setSelected(item)}
                className={buttonClass(selected === item)}>
                {item === 'All' ? (units.length === 3 ? 'All 3 Units' : 'Both Units') : item}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {(['Interior', 'Exterior', 'Both'] as const).map(item => (
              <button key={item} type="button"
                onClick={() => setView(item)}
                className={buttonClass(view === item)}>
                {item === 'Both' ? 'Both Views' : item}
              </button>
            ))}
          </div>
        </div>
      </div>


      {units.length > 1 && (
      <div className="rounded-xl border border-[#E6E1D8] bg-white px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#514638]">Window Alignment</p>
            <p className="text-xs text-[#888]">Choose alignment when window heights differ</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['Bottom', 'Top'] as const).map(option => (
              <button key={option} type="button"
                onClick={() => setAlignment(option)}
                className={buttonClass(alignment === option)}>
                {option} Aligned
              </button>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* CRONUS_MULLED_SIDE_CONTROLS_V1 */}
      <div className="cronus-live-body" data-layout="CRONUS_DH_FULL_WIDTH_LAYOUT_V1">
        {/* CRONUS_DH_SIDE_OPERATION_V3 */}
        <div className="cronus-live-inner">
          <div className="cronus-live-preview">
            <div className="cronus-live-views">
              {sides.map(side => (
                <Assembly key={side} units={units}
                  side={side} selected={selected}
                  operations={operations} alignment={alignment} />
              ))}
            </div>
          </div>
        </div>
        <aside className="cronus-live-config">
      {/* CRONUS_COMPACT_DIMENSIONS_V4 */}
{/* CRONUS_COMPACT_DIMENSIONS_V3 */}
      <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-3 sm:max-w-[620px]">
        {units.map((unit, index) => (
          <div key={unit.id}
            className="min-w-0 rounded-lg border border-[#E5E0D7] bg-white px-3 py-2">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-[#514638]">
                Window {String.fromCharCode(65 + index)}
              </h4>
              <span className="truncate text-[11px] text-[#888]">
                {unit.productCategory}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(['width', 'height'] as const).map(field => (
                <label key={field} className="min-w-0 text-xs text-[#555]">
                  {field === 'width' ? 'Width' : 'Height'} (in)
                  <input type="number" min="0.125" step="any"
                    value={unit[field]}
                    onChange={e => update(unit.id, field, e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white px-2 py-1.5 text-sm" />
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>





          {/* CRONUS_DESIGN_SAVE_V2 */}
          <div className="mb-4 rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] p-4">
            <h4 className="mb-1 text-base font-semibold text-[#514638]">
              WINDOW CONFIGURATION
            </h4>
            <p className="mb-4 text-xs text-[#888]">
              Configure each window independently. The selector above controls the opening animation.
            </p>

            <div className={`grid grid-cols-1 gap-4 ${units.length === 2 ? 'md:grid-cols-2' : units.length === 3 ? 'md:grid-cols-2 xl:grid-cols-3' : ''}`}>
            {units.map((unit, index) => {
              const letter = String.fromCharCode(65 + index)

              const setDesign = (
                field: 'interiorColor' | 'exteriorColor' |
                  'grids' | 'gridPattern' |
                  'glassType' | 'tinted' | 'privacyGlass' |
                  'tempered' | 'screen' | 'privacyGlassPattern' | 'glassConstruction' | 'gasFill' | 'lowECoating' | 'supplier' | 'manufacturer' | 'material' | 'productLine' | 'series' | 'model',
                value: string,
              ) => {
                setUnits(current => current.map(item =>
                  item.id === unit.id
                    ? { ...item, [field]: value }
                    : item
                ))
              }

              return (
                <div key={unit.id}
                  className="min-w-0 rounded-xl border border-[#E5E0D7] bg-white p-4">
                  <h5 className="mb-3 font-semibold text-[#514638]">
                    Window {letter}
                  </h5>

                  <div className="grid grid-cols-1 gap-3">

                    {/* CRONUS_DH_PRODUCT_CONFIGURATION_V2 */}
                    <div className="rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] p-3">
                      <h6 className="mb-3 text-sm font-semibold text-[#514638]">
                        PRODUCT CONFIGURATION
                      </h6>

                      <div className="grid grid-cols-2 gap-3">
                        {(() => {
                          const preferredManufacturer =
                            manufacturers.includes(unit.manufacturer || '')
                              ? unit.manufacturer!
                              : manufacturers.includes('PGT')
                                ? 'PGT'
                                : manufacturers[0] || ''

                          const manufacturerProducts = shCatalog.filter(item =>
                            item.manufacturer === preferredManufacturer
                          )

                          const suppliers = Array.from(new Set(
                            ['ABC Supply', ...manufacturerProducts.map(item => item.supplier)]
                          )).sort()

                          const preferredSupplier =
                            suppliers.includes(unit.supplier || '')
                              ? unit.supplier!
                              : suppliers[0] || ''

                          const matchingProducts = manufacturerProducts.filter(
                            item => item.supplier === preferredSupplier
                          )

                          const chosenProduct = matchingProducts.find(
                            item => String(item.id) === unit.catalogProductId
                          ) || (!unit.catalogProductId && matchingProducts.filter(
                            item => item.name === unit.productLine &&
                              item.material === unit.material
                          ).length === 1
                            ? matchingProducts.find(item =>
                                item.name === unit.productLine &&
                                item.material === unit.material)
                            : undefined)

                          return (
                            <>
                              <label className="text-xs font-medium text-[#555]">
                                Supplier
                                <select
                                  value={preferredSupplier}
                                  disabled={!suppliers.length}
                                  onChange={e => {
                                    const supplier = e.target.value
                                    const match = manufacturerProducts.find(
                                      item => item.supplier === supplier
                                    )
                                    updateCatalogSelection(unit.id, {
                                      manufacturer: preferredManufacturer,
                                      supplier,
                                      material: match?.material || unit.material,
                                      productLine: '',
                                      catalogProductId: '',
                                    })
                                  }}
                                  className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                                >
                                  {!suppliers.length && (
                                    <option value="">No supplier available</option>
                                  )}
                                  {suppliers.map(value => (
                                    <option key={value} value={value}>
                                      {value}
                                    </option>
                                  ))}
                                </select>
                              </label>

                              <label className="text-xs font-medium text-[#555]">
                                Manufacturer
                                <select
                                  value={preferredManufacturer}
                                  disabled={!manufacturers.length}
                                  onChange={e => {
                                    const manufacturer = e.target.value
                                    const options = shCatalog.filter(
                                      item => item.manufacturer === manufacturer
                                    )
                                    const supplier = options[0]?.supplier || ''
                                    updateCatalogSelection(unit.id, {
                                      manufacturer,
                                      supplier,
                                      material: options[0]?.material || unit.material,
                                      productLine: '',
                                      catalogProductId: '',
                                    })
                                  }}
                                  className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                                >
                                  {!manufacturers.length && (
                                    <option value="">No active SH products</option>
                                  )}
                                  {manufacturers.map(value => (
                                    <option key={value} value={value}>
                                      {value}
                                    </option>
                                  ))}
                                </select>
                              </label>

                              <label className="sm:col-span-2 text-xs font-medium text-[#555]">
                                PGT Product Line
                                <select
                                  value={
                                    unit.series === 'EnergyVue 5400' ||
                                    unit.series === 'WinGuard Vinyl 5500'
                                      ? unit.series
                                      : ''
                                  }
                                  onChange={e => {
                                    const series = e.target.value
                                    setUnits(current => current.map(item =>
                                      item.id === unit.id
                                        ? {
                                            ...item,
                                            series,
                                            model: series === 'EnergyVue 5400' ? 'SH5400' : '',
                                            catalogProductId: '',
                                          }
                                        : item
                                    ))
                                  }}
                                  className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                                >
                                  <option value="">Select PGT product line</option>
                                  <option value="EnergyVue 5400">
                                    EnergyVue 5400 — Non-Impact
                                  </option>
                                  <option value="WinGuard Vinyl 5500">
                                    WinGuard Vinyl 5500 — Impact
                                  </option>
                                </select>
                              </label>

                              <label hidden className="text-xs font-medium text-[#555]">
                                Price Engine Product
                                <select
                                  value={chosenProduct ? String(chosenProduct.id) : ''}
                                  disabled={!matchingProducts.length}
                                  onChange={e => {
                                    const match = matchingProducts.find(
                                      item => String(item.id) === e.target.value
                                    )
                                    updateCatalogSelection(unit.id, {
                                      manufacturer: preferredManufacturer,
                                      supplier: preferredSupplier,
                                      productLine: match?.name || '',
                                      catalogProductId: match ? String(match.id) : '',
                                      material: match?.material || unit.material,
                                    })
                                  }}
                                  className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                                >
                                  <option value="">Select catalog product</option>
                                  {matchingProducts.map((item, index) => (
                                    <option
                                      key={`${item.id ?? index}-${item.name}`}
                                      value={String(item.id)}
                                    >
                                      #{item.id} — {item.name} — {item.material} — {item.configuration}
                                    </option>
                                  ))}
                                </select>
                              </label>

                              <label className="text-xs font-medium text-[#555]">
                                Material
                                <input
                                  value={chosenProduct?.material ||
                                    matchingProducts[0]?.material ||
                                    unit.material || ''}
                                  readOnly
                                  className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                                />
                              </label>
<label className="text-xs font-medium text-[#555]">
          PGT Product Code
          <input
            value={unit.model || ''}
            onChange={e => setDesign('model', e.target.value)}
            placeholder="Enter verified SH model"
            className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
          />
          <span className="mt-1 block text-[11px] text-[#888]">
            Verify model and availability with the supplier.
          </span>
        </label>

                              
                            </>
                          )
                        })()}

                        
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-3">
                    {([
                      ['interiorColor', 'Interior Finish'],
                      ['exteriorColor', 'Exterior Finish'],
                    ] as const).map(([field, label]) => (
                      <label key={field}
                        className="text-xs font-medium text-[#555]">
                        {label}
                        <select
                          value={unit[field] || unit.color}
                          onChange={e =>
                            setDesign(field, e.target.value)
                          }
                          className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                        >
                          {Array.from(new Set([
                            'White', 'Bronze', 'Black', 'Almond', 'Custom',
                            ...(unit[field] === 'Beige' ? ['Beige'] : []),
                          ])).map(color => (
                            <option key={color} value={color}>
                              {color}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                      </div>

                    <label className="text-xs font-medium text-[#555]">
                      Grids
                      <select
                        value={unit.grids}
                        onChange={e =>
                          setDesign('grids', e.target.value)
                        }
                        className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                      >
                        <option value="No">No Grids</option>
                        <option value="Yes">With Grids</option>
                      </select>
                    </label>

                    {unit.grids === 'Yes' && (
                      <label className="text-xs font-medium text-[#555]">
                        Grid Pattern
                        <select
                          value={unit.gridPattern || '2x2'}
                          onChange={e =>
                            setDesign('gridPattern', e.target.value)
                          }
                          className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                        >
                          {[
                            '2x2', '2x3', '3x2', '3x3',
                            'Prairie', 'Double Prairie',
                          ].map(pattern => (
                            <option key={pattern} value={pattern}>
                              {pattern}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}

                    </div>

                    {/* CRONUS_GLASS_SCREEN_V1 */}
                    <div className="mt-4 rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] p-3">
                      <h6 className="mb-3 text-sm font-semibold text-[#514638]">
                        GLASS &amp; SAFETY
                      </h6>


                      {/* CRONUS_GLASS_CONFIGURATION_V2 */}
                      <div className="mb-4 space-y-3 rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] p-3">
                        <h6 className="text-xs font-bold text-[#514638]">
                          GLASS CONFIGURATION
                        </h6>

                        <label className="block text-xs font-medium text-[#555]">
                          Glass Construction
                          <select
                            value={unit.glassConstruction || 'Double Pane'}
                            onChange={e =>
                              setDesign('glassConstruction', e.target.value)
                            }
                            className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                          >
                            <option value="Not specified">Not specified</option>
                            <option value="Single Pane">Single Pane</option>
                            <option value="Double Pane">Double Pane / Insulating Glass</option>
                            <option value="Laminated Insulating">Laminated Insulating</option>
                            <option value="Triple Pane">Triple Pane — Verify Availability</option>
                          </select>
                        </label>

                        <label className="block text-xs font-medium text-[#555]">
                          Gas Fill
                          <select
                            value={unit.gasFill || 'Argon'}
                            onChange={e =>
                              setDesign('gasFill', e.target.value)
                            }
                            className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                          >
                            <option value="Not specified">Not specified</option>
                            <option value="Air">Air</option>
                            <option value="Argon">Argon</option>
                          </select>
                        </label>

                        <label className="block text-xs font-medium text-[#555]">
                          Low-E Coating
                          <select
                            value={unit.lowECoating || 'Not specified'}
                            onChange={e =>
                              setDesign('lowECoating', e.target.value)
                            }
                            className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                          >
                            <option value="Not specified">Not specified</option>
                            <option value="None">None</option>
                            <option value="EnergyShield">EnergyShield</option>
                            <option value="EnergyShield Max">EnergyShield Max</option>
                            <option value="Solar Control Low-E2">Solar Control Low-E2</option>
                          </select>
                        </label>

                        <p className="text-[11px] leading-relaxed text-[#8E7854]">
                          Verify availability and compatibility with the
                          selected manufacturer, series and model.
                          Triple Pane availability at PGT is unconfirmed.
                        </p>
                      </div>

                      <label className="block text-xs font-medium text-[#555]">
                        Glass Package
                        <select
                          value={unit.glassType}
                          onChange={e =>
                            setDesign('glassType', e.target.value)
                          }
                          className="mt-1 w-full rounded-lg border border-[#DDD9D0] bg-white p-2 text-sm"
                        >
                          {[
                            'Clear', 'Low-E', 'Tinted',
                            'Laminated', 'Other',
                          ].map(value => (
                            <option key={value} value={value}>
                              {value}
                            </option>
                          ))}
                        </select>
                      </label>

                      <div className="mt-3 grid gap-2">
                        {([
                          ['tinted', 'Tinted Glass'],
                          ['privacyGlass', 'Privacy Glass'],
                          ['tempered', 'Tempered Glass'],
                          ['screen', 'Screen Included'],
                        ] as const).map(([field, title]) => (
                          <label key={field}
                            className="flex items-center justify-between gap-3 rounded-lg border border-[#E5E0D7] bg-[#FAF9F6] px-3 py-3">
                            <span className="text-xs font-medium text-[#514638]">
                              {title}
                            </span>
                            <input
                              type="checkbox"
                              checked={unit[field] === 'Yes'}
                              onChange={e =>
                                setDesign(
                                  field,
                                  e.target.checked ? 'Yes' : 'No',
                                )
                              }
                              className="h-4 w-4 accent-[#8E7854]"
                            />
                          </label>
                        ))}

                    {/* CRONUS_PRIVACY_GALLERY_FIX_V4 */}
{/* CRONUS_PRIVACY_GALLERY_V1 */}
                    {unit.privacyGlass === 'Yes' && (
                      <div className="mt-4 w-full rounded-xl border-2 border-[#C9B99B] bg-white p-3 shadow-sm">
                        <h6 className="mb-1 text-sm font-semibold text-[#514638]">
                          Privacy Glass Pattern
                        </h6>
                        <p className="mb-3 text-xs text-[#888]">
                          Choose the glass texture for this window.
                        </p>

                        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                          {([
                            ['Obscure (P516)', 'obscure'],
                            ['White Interlayer (Frost)', 'frost'],
                            ['Rain', 'rain'],
                            ['Custom', 'custom'],
                          ] as const).map(([name, kind]) => {
                            const active =
                              (unit.privacyGlassPattern ||
                                'Obscure (P516)') === name

                            return (
                              <button
                                key={name}
                                type="button"
                                onClick={() =>
                                  setDesign('privacyGlassPattern', name)
                                }
                                className={
                                  'overflow-hidden rounded-xl border-2 p-2 text-left transition ' +
                                  (active
                                    ? 'border-[#8E7854] bg-[#F8F6F1]'
                                    : 'border-[#E5E0D7] bg-white hover:border-[#C9B99B]')
                                }
                              >

                                <>
                                  {kind === 'obscure' &&
                                  (
                                    <img
                                      src="/window-glass/pgt-obscure-p516.webp"
                                      alt="PGT Obscure P516 glass sample"
                                      className="mb-2 block h-[86px] w-full rounded-lg object-cover"
                                      onError={e => {
                                        e.currentTarget.style.display = 'none'
                                      }}
                                    />
                                  )}

                                  {kind !== 'obscure' && (
                                    <svg
                                      viewBox="0 0 140 86"
                                      className="mb-2 block w-full rounded-lg"
                                      role="img"
                                      aria-label={name + ' illustrative sample'}
                                    >
                                      <rect
                                        width="140"
                                        height="86"
                                        fill={
                                          kind === 'frost'
                                            ? '#E9EBEB'
                                            : '#BDD5DA'
                                        }
                                      />

                                      {kind === 'frost' && (
                                        <rect
                                          width="140"
                                          height="86"
                                          fill="#FFFFFF"
                                          opacity=".38"
                                        />
                                      )}

                                      {kind === 'rain' &&
                                        Array.from({length: 14}, (_, i) => (
                                          <path
                                            key={i}
                                            d={`M${i * 11} 0 q-6 20 0 42 t0 44`}
                                            fill="none"
                                            stroke="#FFFFFF"
                                            strokeWidth="3"
                                            opacity=".75"
                                          />
                                        ))
                                      }

                                      {kind === 'custom' && (
                                        <text
                                          x="70"
                                          y="53"
                                          fontSize="32"
                                          textAnchor="middle"
                                          fill="#54676B"
                                        >
                                          ?
                                        </text>
                                      )}
                                    </svg>
                                  )}
                                </>


                                <span className="block text-xs font-semibold text-[#514638]">
                                  {active ? '✓ ' : ''}{name}
                                </span>

                                {(kind === 'rain' || kind === 'custom') && (
                                  <span className="mt-1 block text-[10px] text-[#9A8258]">
                                    Verify availability
                                  </span>
                                )}
                              </button>
                            )
                          })}
                        </div>

                        <p className="mt-3 text-[11px] leading-4 text-[#888]">
                          Illustrative samples, not manufacturer photographs.
                          Availability depends on product series.
                        </p>
                      </div>
                    )}



                      </div>
                    </div>


                  </div>
                </div>
              )
            })}
            </div>
          </div>




          {!valid && (
            <p className="text-sm text-red-600">Enter valid Width and Height values for all windows.</p>
          )}
        </aside>
      </div>


      <button type="button" disabled={!valid}
        onClick={() => onApply(units.map(unit => ({
          id: unit.id,
            ...(() => {
              const manufacturer = shCatalog.some(item =>
                item.manufacturer === unit.manufacturer)
                ? unit.manufacturer
                : manufacturers[0] || unit.manufacturer

              const manufacturerProducts = shCatalog.filter(item =>
                item.manufacturer === manufacturer)

              const supplier = manufacturerProducts.some(item =>
                item.supplier === unit.supplier)
                ? unit.supplier
                : manufacturerProducts[0]?.supplier || unit.supplier

              const options = manufacturerProducts.filter(item =>
                item.supplier === supplier)

              const match = options.find(item =>
                String(item.id) === unit.catalogProductId)
                || (!unit.catalogProductId && options.filter(item =>
                  item.name === unit.productLine &&
                  item.material === unit.material).length === 1
                  ? options.find(item =>
                      item.name === unit.productLine &&
                      item.material === unit.material)
                  : undefined)

              return {
                supplier: match?.supplier || supplier,
                manufacturer: match?.manufacturer || manufacturer,
                material: match?.material || unit.material || 'Vinyl',
                productLine: match?.name || '',
                catalogProductId: match ? String(match.id) : '',
              }
            })(),
            series: unit.series || '',
            model: unit.model || '',

          width: unit.width,
          height: unit.height,
            color: unit.color,
            interiorColor: unit.interiorColor,
            exteriorColor: unit.exteriorColor,
            grids: unit.grids,
            gridPattern: unit.grids === 'Yes'
              ? (unit.gridPattern || '2x2')
              : '',


            glassType: unit.glassType,
            tinted: unit.tinted,
            privacyGlass: unit.privacyGlass,
            tempered: unit.tempered,
            screen: unit.screen,

            privacyGlassPattern:
              unit.privacyGlass === 'Yes'
                ? (unit.privacyGlassPattern || 'Obscure (P516)')
                : '',
            glassConstruction: unit.glassConstruction || 'Double Pane',
            gasFill: unit.gasFill || 'Argon',
            lowECoating: unit.lowECoating || 'Not specified',
          })), alignment)}
        className="w-full rounded-xl bg-[#8E7854] px-5 py-4 font-semibold text-white hover:bg-[#756344] disabled:opacity-40">
        Save &amp; Apply to Quote
      </button>
      <div className="cronus-live-operation-section">
          <div className="min-w-0">
<div className="sticky top-3 rounded-xl border border-[#E5E0D7] bg-[#FAF9F6] p-3">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-base font-semibold text-[#514638]">
              Single Hung — LOWER SASH OPEN / TILT
            </h4>
            <p className="mt-1 text-xs text-[#888]">
              {units.length === 1 ? 'Control the opening and tilt of this window.' : units.length === 3 ? 'Select A, B, C, or All 3 Units above to control each window.' : 'Select A, B, or Both Units above to control each window.'}
            </p>
          </div>
          <button type="button"
            onClick={resetOperations}
            className="rounded-lg border border-[#D8D4CB] bg-white px-4 py-2 text-sm font-semibold text-[#514638]">
            Reset
          </button>
        </div>

        <div className="grid gap-3">
          {([
            ['lower', 'Lower Sash — OPEN'],

            ['lowerTilt', 'Lower Sash — TILT'],

          ] as const).map(([field, title]) => {
            const selectedUnit = units.find((_, index) =>
              selected === 'All' ||
              selected === String.fromCharCode(65 + index)
            )

            const value = selectedUnit
              ? (operations[selectedUnit.id] || {
                  lower: 0,
                  lowerTilt: 0,
                })[field]
              : 0

            return (
              <div key={field} className="rounded-xl bg-white p-4">
                <div className="mb-3 flex justify-between gap-3">
                  <span className="text-sm font-semibold text-[#514638]">
                    {title}
                  </span>
                  <span className="text-sm font-semibold text-[#8E7854]">
                    {value}%
                  </span>
                </div>
                <input type="range"
                  min={0}
                  max={100}
                  value={value}
                  onChange={event =>
                    changeOperation(field, Number(event.target.value))
                  }
                  className="w-full accent-[#8E7854]"
                />
                <div className="mt-3 flex gap-2">
                  <button type="button"
                    onClick={() => changeOperation(field, 0)}
                    className="rounded-lg border px-3 py-2 text-xs">
                    Close
                  </button>
                  <button type="button"
                    onClick={() => changeOperation(field, 100)}
                    className="rounded-lg bg-[#8E7854] px-3 py-2 text-xs text-white">
                    {field.includes('Tilt') ? 'Tilt' : 'Open'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
          </div>

</div>

    </div>
  )
}
