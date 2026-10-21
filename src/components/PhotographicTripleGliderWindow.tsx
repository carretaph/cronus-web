import { useState } from 'react'
import InteractiveTripleGliderWindow from './InteractiveTripleGliderWindow'

type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'
type View = 'Interior' | 'Exterior' | 'Interior / Exterior'
type Ratio = '1:1:1' | '1:2:1'

type Settings = {
  color: string
  interiorColor?: string
  exteriorColor?: string
  grids: string
  gridPattern: string
}

type Props = {
  initial: Settings
  ratio: Ratio
  onApply: (changes: Settings) => void
}

const colors: Color[] = ['White', 'Black', 'Bronze', 'Beige']

const patterns: Grid[] = [
  'None',
  '2x2',
  '2x3',
  '3x2',
  '3x3',
  'Prairie',
  'Double Prairie',
]

function validColor(value?: string): Color {
  return colors.includes(value as Color)
    ? value as Color
    : 'White'
}

function validGrid(value?: string): Grid | null {
  const normalized = (value ?? '')
    .trim()
    .replace(/×/g, 'x')
    .replace(/\s+/g, '')
    .toLowerCase()

  return patterns.find(
    p => p.toLowerCase() === normalized
  ) ?? null
}

export default function PhotographicTripleGliderWindow({
  initial,
  ratio,
  onApply,
}: Props) {
  const [view, setView] = useState<View>('Interior')

  const [inside, setInside] = useState<Color>(
    validColor(initial.interiorColor ?? initial.color)
  )

  const [outside, setOutside] = useState<Color>(
    validColor(initial.exteriorColor ?? initial.color)
  )

  const [grids, setGrids] = useState(
    initial.grids === 'Yes' ? 'Yes' : 'No'
  )

  const [pattern, setPattern] = useState(
    validGrid(initial.gridPattern) ??
    initial.gridPattern ??
    '2x2'
  )

  const visualGrid: Grid | null =
    grids === 'Yes'
      ? validGrid(pattern)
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
          {side} — {side === 'Interior' ? inside : outside}
        </div>
      )}

      <InteractiveTripleGliderWindow
        color={side === 'Interior' ? inside : outside}
        gridPattern={visualGrid ?? 'None'}
        ratio={ratio}
        units={1}
        view={side}
        showControls={controls}
      />
    </div>
  )

  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">

      <div className="min-w-0">

        <div className="mb-3 flex flex-wrap gap-2">
          {(
            [
              'Interior',
              'Exterior',
              'Interior / Exterior',
            ] as View[]
          ).map(item => (
            <button
              key={item}
              type="button"
              onClick={() => setView(item)}
              className={
                'rounded-lg border px-4 py-2 text-sm ' +
                (
                  view === item
                    ? 'border-[#8E7854] bg-[#8E7854] text-white'
                    : 'border-[#DDD9D0] bg-white text-[#555555]'
                )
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
          Two-tone finishes are visual representations.
          Confirm product availability and pricing for the selected series.
        </p>

      </div>

      <div className="min-w-0 space-y-5">

        <h3 className="text-lg font-semibold text-[#444444]">
          Customize Triple Glider
        </h3>

        <div className="rounded-xl border border-[#E8E5DE] p-3 text-sm text-[#666666]">
          Configuration: <strong>XOX {ratio}</strong>
        </div>

        <label className="block text-sm font-medium text-[#555555]">
          Interior Frame Finish

          <select
            value={inside}
            onChange={event =>
              setInside(event.target.value as Color)
            }
            className={selectClass}
          >
            {colors.map(color => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-[#555555]">
          Exterior Frame Finish

          <select
            value={outside}
            onChange={event =>
              setOutside(event.target.value as Color)
            }
            className={selectClass}
          >
            {colors.map(color => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </label>

        <div className="rounded-xl border border-[#E8E5DE] p-3 text-sm text-[#666666]">
          <div>
            <strong>Interior:</strong> {inside}
          </div>
          <div>
            <strong>Exterior:</strong> {outside}
          </div>
        </div>

        <label className="block text-sm font-medium text-[#555555]">
          Grids

          <select
            value={grids}
            onChange={event =>
              setGrids(event.target.value)
            }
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
              value={pattern}
              onChange={event =>
                setPattern(event.target.value)
              }
              className={selectClass}
            >
              {pattern && !validGrid(pattern) && (
                <option value={pattern}>
                  {pattern} (not previewable)
                </option>
              )}

              {patterns
                .filter(p => p !== 'None')
                .map(p => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
            </select>
          </label>
        )}

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          Confirm two-tone finish availability and pricing
          for the selected PGT series.
        </div>

        <button
          type="button"
          onClick={() =>
            onApply({
              color: outside,
              interiorColor: inside,
              exteriorColor: outside,
              grids,
              gridPattern: validGrid(pattern) ?? pattern,
            })
          }
          className="w-full rounded-xl bg-[#8E7854] px-5 py-3 font-semibold text-white hover:bg-[#756344]"
        >
          Save &amp; Apply to Quote
        </button>

      </div>
    </div>
  )
}
