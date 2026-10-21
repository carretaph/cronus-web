import { useState } from 'react'
import InteractiveDoubleHungWindow from './InteractiveDoubleHungWindow'

// DOUBLE_HUNG_ORIGINAL_ENGINE_V1

type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'

type Settings = {
  color: string
  interiorColor?: string
  exteriorColor?: string
  grids: string
  gridPattern: string
  width?: string
  height?: string
}

type Props = {
  initial: Settings
  onApply: (changes: Settings) => void
  initialWidth: string
  initialHeight: string
  onDimensionsChange?: (width: string, height: string) => void
}

const patterns: Grid[] = [
  'None', '2x2', '2x3', '3x2', '3x3',
  'Prairie', 'Double Prairie',
]


function supportedGrid(value: string): Grid | null {
  const normalized = value.trim().replace(/×/g, 'x').replace(/\s+/g, '').toLowerCase()
  return patterns.find(
    item => item.toLowerCase() === normalized
  ) ?? null
}


// DOUBLE_HUNG_TWO_TONE_V3
export default function PhotographicDoubleHungWindow({
  initial,
  onApply,
  initialWidth,
  initialHeight,
  onDimensionsChange,
}: Props) {
  type DisplayView = 'Interior' | 'Exterior' | 'Interior / Exterior'
  type ExteriorFinish = 'White' | 'Black' | 'Bronze'

  const [width, setWidth] = useState(initialWidth)
  const [height, setHeight] = useState(initialHeight)

  const numericWidth = Number(width)
  const numericHeight = Number(height)

  const validDimensions =
    width.trim() !== '' &&
    height.trim() !== '' &&
    Number.isFinite(numericWidth) &&
    Number.isFinite(numericHeight) &&
    numericWidth > 0 &&
    numericHeight > 0

  const updateWidth = (value: string) => {
    setWidth(value)
    onDimensionsChange?.(value, height)
  }

  const updateHeight = (value: string) => {
    setHeight(value)
    onDimensionsChange?.(width, value)
  }

  const [grids, setGrids] = useState(initial.grids || 'No')
  const [gridPattern, setGridPattern] = useState(supportedGrid(initial.gridPattern || '2x2') ?? initial.gridPattern ?? '2x2')
  const [view, setView] = useState<DisplayView>('Interior')
  const [finish, setFinish] = useState<ExteriorFinish>(
    (initial.exteriorColor ?? initial.color) === 'Black' ? 'Black'
    : (initial.exteriorColor ?? initial.color) === 'Bronze' ? 'Bronze'
    : 'White'
  )

  const [interiorColor, setInteriorColor] = useState<Color>(
    initial.interiorColor === 'Black' ? 'Black'
    : initial.interiorColor === 'Bronze' ? 'Bronze'
    : 'White'
  )
  const exteriorColor: Color = finish

  const visualGrid = grids === 'Yes'
    ? supportedGrid(gridPattern)
    : 'None'

  const selectClass =
    'mt-2 w-full rounded-xl border border-[#DDD9D0] bg-white p-3'

  const renderWindow = (
    side: 'Interior' | 'Exterior',
    controls: boolean
  ) => (
    <div className="min-w-0">
      {!controls && (
        <div className="mb-2 text-center text-sm font-semibold text-[#555555]">
          {side} — {side === 'Interior' ? interiorColor : exteriorColor}
        </div>
      )}
      <InteractiveDoubleHungWindow
        color={side === 'Interior' ? interiorColor : exteriorColor}
        gridPattern={visualGrid ?? 'None'}
        units={1}
        view={side}
        showControls={controls}
        windowWidth={validDimensions ? numericWidth : undefined}
        windowHeight={validDimensions ? numericHeight : undefined}
      />
    </div>
  )

  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <div className="mb-3 flex flex-wrap gap-2">
          {(['Interior', 'Exterior', 'Interior / Exterior'] as DisplayView[]).map(item => (
            <button
              key={item}
              type="button"
              onClick={() => setView(item)}
              className={
                'rounded-lg border px-4 py-2 text-sm ' +
                (view === item
                  ? 'border-[#8E7854] bg-[#8E7854] text-white'
                  : 'border-[#DDD9D0] bg-white text-[#555555]')
              }
            >
              {item}
            </button>
          ))}
        </div>

        <div className="min-h-[380px] overflow-hidden rounded-2xl bg-[#F5F4F1] p-2">
          {visualGrid === null ? (
            <div className="p-6 text-center text-sm text-[#777777]">
              The selected grid pattern cannot be previewed.
            </div>
          ) : view === 'Interior / Exterior' ? (
            <div className="grid grid-cols-2 gap-2">
              {renderWindow('Interior', false)}
              {renderWindow('Exterior', false)}
            </div>
          ) : (
            renderWindow(view, true)
          )}
        </div>

        <p className="mt-3 text-xs text-[#777777]">
          Two-tone finish comparison is visual only.
          Interior and exterior finishes are not yet saved separately.
        </p>
      </div>

      <div className="min-w-0 space-y-5">
        <div>
          <h3 className="text-lg font-semibold text-[#444444]">
            Customize Double Hung
          </h3>
        </div>

        {/* CRONUS_DIMENSION_PANEL_V4 */}
        <div className="rounded-xl border border-[#E8E5DE] p-3">
          <h4 className="mb-3 text-sm font-semibold text-[#444444]">
            Window Dimensions
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm text-[#555555]">
              Width (inches)
              <input
                type="number"
                min="0.125"
                step="any"
                value={width}
                onChange={e => updateWidth(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#DDD9D0] bg-white p-3"
              />
            </label>
            <label className="text-sm text-[#555555]">
              Height (inches)
              <input
                type="number"
                min="0.125"
                step="any"
                value={height}
                onChange={e => updateHeight(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#DDD9D0] bg-white p-3"
              />
            </label>
          </div>
          {!validDimensions && (
            <p className="mt-2 text-xs text-red-600">
              Enter valid dimensions before saving.
            </p>
          )}
        </div>

        <label className="block text-sm font-medium text-[#555555]">
          Interior Frame Finish
          <select
            value={interiorColor}
            onChange={e => setInteriorColor(e.target.value as Color)}
            className={selectClass}
          >
            <option value="White">White</option>
            <option value="Black">Black</option>
            <option value="Bronze">Bronze</option>
          </select>
        </label>

        <label className="block text-sm font-medium text-[#555555]">
          Exterior Frame Finish
          <select
            value={finish}
            onChange={e => setFinish(e.target.value as ExteriorFinish)}
            className={selectClass}
          >
            <option value="White">White</option>
            <option value="Black">Black</option>
            <option value="Bronze">Bronze</option>
          </select>
        </label>

        <div className="rounded-xl border border-[#E8E5DE] p-3 text-sm text-[#666666]">
          <div><strong>Interior:</strong> {interiorColor}</div>
          <div><strong>Exterior:</strong> {exteriorColor}</div>
        </div>

        <label className="block text-sm font-medium text-[#555555]">
          Grids
          <select
            value={grids}
            onChange={e => setGrids(e.target.value)}
            className={selectClass}
          >
            <option value="No">No Grids</option>
            <option value="Yes">With Grids</option>
          </select>
        </label>

        {grids === 'Yes' && (
          <label className="block text-sm font-medium text-[#555555]">
            Grid Pattern
            <select
              value={gridPattern}
              onChange={e => setGridPattern(e.target.value)}
              className={selectClass}
            >
              {gridPattern && !supportedGrid(gridPattern) && (
                <option value={gridPattern}>
                  {gridPattern} (not previewable)
                </option>
              )}
              {patterns.filter(item => item !== 'None').map(item => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
        )}

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          Two-tone finishes are preview-only. Confirm availability
          and pricing for the selected PGT series.
        </div>

        <button
          type="button"
          disabled={!validDimensions}
          onClick={() => validDimensions && onApply({
            width,
            height,
            color: exteriorColor,
            interiorColor,
            exteriorColor,
            grids,
            gridPattern: supportedGrid(gridPattern) ?? gridPattern,
          })}
          className="w-full rounded-xl bg-[#8E7854] px-5 py-3 font-semibold text-white hover:bg-[#756344]"
        >
          Save &amp; Apply to Quote
        </button>
      </div>
    </div>
  )
}
