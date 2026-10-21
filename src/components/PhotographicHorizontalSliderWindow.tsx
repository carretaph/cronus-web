import { useState } from 'react'
import InteractiveSlidingWindow from './InteractiveSlidingWindow'

type Color = 'White' | 'Black' | 'Bronze'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'
type View = 'Interior' | 'Exterior' | 'Interior / Exterior'

type Settings = {
  color: string
  interiorColor?: string
  exteriorColor?: string
  grids: string
  gridPattern: string
}

type Props = {
  initial: Settings
  onApply: (changes: Settings) => void
}

const patterns: Grid[] = [
  'None', '2x2', '2x3', '3x2', '3x3',
  'Prairie', 'Double Prairie',
]

function supportedGrid(value: string): Grid | null {
  const normalized = value.trim().replace(/×/g, 'x').replace(/\\s+/g, '').toLowerCase()
  return patterns.find(item => item.toLowerCase() === normalized) ?? null
}

function supportedColor(value?: string): Color {
  return value === 'Black' || value === 'Bronze' ? value : 'White'
}

export default function PhotographicHorizontalSliderWindow({
  initial,
  onApply,
}: Props) {
  const [view, setView] = useState<View>('Interior')
  const [leftOpening, setLeftOpening] = useState(0)
  const [rightOpening, setRightOpening] = useState(0)
  const [interiorColor, setInteriorColor] = useState<Color>(
    supportedColor(initial.interiorColor)
  )
  const [exteriorColor, setExteriorColor] = useState<Color>(
    supportedColor(initial.exteriorColor ?? initial.color)
  )
  const [grids, setGrids] = useState(initial.grids || 'No')
  const [gridPattern, setGridPattern] = useState(
    supportedGrid(initial.gridPattern || '2x2') ?? initial.gridPattern ?? '2x2'
  )

  const visualGrid = grids === 'Yes'
    ? supportedGrid(gridPattern)
    : 'None'

  const selectClass =
    'mt-2 w-full rounded-xl border border-[#DDD9D0] bg-white p-3'

  const renderWindow = (side: 'Interior' | 'Exterior') => (
    <div className="min-w-0">
      {view === 'Interior / Exterior' && (
        <div className="mb-2 text-center text-sm font-semibold text-[#555555]">
          {side} — {side === 'Interior' ? interiorColor : exteriorColor}
        </div>
      )}
      <InteractiveSlidingWindow
        color={side === 'Interior' ? interiorColor : exteriorColor}
        gridPattern={visualGrid ?? 'None'}
        units={1}
        view={side}
        showControls={false}
        leftOpening={leftOpening}
        rightOpening={rightOpening}
      />
    </div>
  )

  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <div className="mb-3 flex flex-wrap gap-2">
          {(['Interior', 'Exterior', 'Interior / Exterior'] as View[]).map(item => (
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
              {renderWindow('Interior')}
              {renderWindow('Exterior')}
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_190px]">
              {renderWindow(view)}
              <div className="space-y-3 self-center">
                {([
                  ['Left Sash', leftOpening, setLeftOpening],
                  ['Right Sash', rightOpening, setRightOpening],
                ] as const).map(([label, value, setter]) => (
                  <div key={label} className="rounded-xl border bg-white p-3">
                    <div className="mb-2 flex justify-between gap-2 text-xs font-semibold">
                      <span>{label}</span>
                      <span>{value}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={event => setter(Number(event.target.value))}
                      className="w-full accent-[#8E7854]"
                      aria-label={label}
                    />
                    <div className="mt-3 grid grid-cols-3 gap-1">
                      {[0, 50, 100].map(amount => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => setter(amount)}
                          className="rounded border px-1 py-2 text-xs hover:bg-[#F4F1EB]"
                        >
                          {amount === 0 ? 'Close' : amount === 100 ? 'Open' : '50%'}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-2">
                  <button type="button"
                    onClick={() => { setLeftOpening(0); setRightOpening(0) }}
                    className="rounded-lg border bg-white p-2 text-xs">
                    Close Both
                  </button>
                  <button type="button"
                    onClick={() => { setLeftOpening(100); setRightOpening(100) }}
                    className="rounded-lg border bg-white p-2 text-xs">
                    Open Both
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="min-w-0 space-y-5">
        <h3 className="text-lg font-semibold text-[#444444]">
          Customize Horizontal Slider
        </h3>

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
            value={exteriorColor}
            onChange={e => setExteriorColor(e.target.value as Color)}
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

        <p className="text-xs text-[#777777]">
          Preview shows a two-panel slider. Confirm finish availability
          and pricing for the selected manufacturer and series.
        </p>

        <button
          type="button"
          onClick={() => onApply({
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
