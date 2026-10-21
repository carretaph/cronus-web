
import { useState } from 'react'
import InteractiveCasementWindow from './InteractiveCasementWindow'

type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'
type Hinge = 'Left Hinge' | 'Right Hinge'
type View = 'Interior' | 'Exterior' | 'Interior / Exterior'

type Settings = {
  color: string
  interiorColor?: string
  exteriorColor?: string
  grids: string
  gridPattern: string
  configuration: string
}

type Props = {
  initial: Settings
  onApply: (settings: Settings) => void
}

const colors: Color[] = ['White', 'Black', 'Bronze', 'Beige']
const patterns: Grid[] = [
  'None', '2x2', '2x3', '3x2', '3x3', 'Prairie', 'Double Prairie'
]

const normalizeColor = (value?: string): Color =>
  colors.includes(value as Color) ? value as Color : 'White'

const normalizeGrid = (value?: string): Grid =>
  patterns.includes(value as Grid) ? value as Grid : 'None'

export default function CasementQuotePreview({ initial, onApply }: Props) {
  const [view, setView] = useState<View>('Interior')
  const [opening, setOpening] = useState(0)
  const [interior, setInterior] = useState<Color>(
    normalizeColor(initial.interiorColor || initial.color)
  )
  const [exterior, setExterior] = useState<Color>(
    normalizeColor(initial.exteriorColor || initial.color)
  )
  const [grid, setGrid] = useState<Grid>(
    normalizeGrid(initial.gridPattern)
  )
  const [hinge, setHinge] = useState<Hinge>(
    initial.configuration === 'Right Hinge' ? 'Right Hinge' : 'Left Hinge'
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['Interior', 'Exterior', 'Interior / Exterior'] as View[]).map(tab => (
          <button
            key={tab}
            type="button"
            onClick={() => setView(tab)}
            className="rounded-lg border px-4 py-2 text-sm font-medium"
            style={{
              background: view === tab ? '#8E7854' : 'white',
              color: view === tab ? 'white' : '#444',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,4fr)_minmax(260px,1fr)]">
        <div className="min-w-0 rounded-xl border bg-[#FAF9F6] p-2">
        <div className="flex items-center gap-2">
          <div className="w-[82px] shrink-0 self-center rounded-lg border border-[#DEDAD1] bg-white p-2 text-[#444444]">
            <h4 className="mb-2 text-[11px] font-semibold">OPEN</h4>
            <div className="mb-2 flex justify-between text-[10px] font-semibold">
              <span>Sash</span>
              <span>{opening}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={opening}
              onChange={e => setOpening(Number(e.target.value))}
              className="w-full cursor-pointer accent-[#8E7854]"
            />
            <button
              type="button"
              onClick={() => setOpening(100)}
              className="mt-2 w-full rounded border bg-[#FAF9F6] px-1 py-2 text-[10px]"
            >
              Open
            </button>
            <button
              type="button"
              onClick={() => setOpening(0)}
              className="mt-1 w-full rounded border bg-[#FAF9F6] px-1 py-2 text-[10px]"
            >
              Close
            </button>
          </div>

          <div className="min-w-0 flex-1">
          {view === 'Interior / Exterior' ? (
            <div className="grid gap-1 md:grid-cols-2">
              <div className="min-w-0">
                <p className="mb-2 text-center text-sm font-semibold">Interior</p>
                <InteractiveCasementWindow
                  openingValue={opening}
                  onOpeningChange={setOpening}
                  showOperationControls={false}
                  color={interior}
                  gridPattern={grid}
                  view="Interior"
                  hinge={hinge}
                />
              </div>
              <div className="min-w-0">
                <p className="mb-2 text-center text-sm font-semibold">Exterior</p>
                <InteractiveCasementWindow
                  openingValue={opening}
                  onOpeningChange={setOpening}
                  showOperationControls={false}
                  color={exterior}
                  gridPattern={grid}
                  view="Exterior"
                  hinge={hinge}
                />
              </div>
            </div>
          ) : (
            <InteractiveCasementWindow
                  openingValue={opening}
                  onOpeningChange={setOpening}
                  showOperationControls={false}
              color={view === 'Interior' ? interior : exterior}
              gridPattern={grid}
              view={view}
              hinge={hinge}
            />
          )}
        </div>
        </div>
        </div>

        <div className="space-y-5 rounded-xl border border-[#E4E0D7] bg-white p-5">
          <h3 className="text-lg font-semibold text-[#444444]">
            Customize Casement
          </h3>

          <label className="block text-sm font-medium">
            Configuration
            <select
              value={hinge}
              onChange={e => setHinge(e.target.value as Hinge)}
              className="mt-2 w-full rounded-lg border p-3"
            >
              <option>Left Hinge</option>
              <option>Right Hinge</option>
            </select>
          </label>

          <label className="block text-sm font-medium">
            Interior Frame Finish
            <select
              value={interior}
              onChange={e => setInterior(e.target.value as Color)}
              className="mt-2 w-full rounded-lg border p-3"
            >
              {colors.map(c => <option key={c}>{c}</option>)}
            </select>
          </label>

          <label className="block text-sm font-medium">
            Exterior Frame Finish
            <select
              value={exterior}
              onChange={e => setExterior(e.target.value as Color)}
              className="mt-2 w-full rounded-lg border p-3"
            >
              {colors.map(c => <option key={c}>{c}</option>)}
            </select>
          </label>

          <label className="block text-sm font-medium">
            Grid Pattern
            <select
              value={grid}
              onChange={e => setGrid(e.target.value as Grid)}
              className="mt-2 w-full rounded-lg border p-3"
            >
              {patterns.map(p => <option key={p}>{p}</option>)}
            </select>
          </label>

          <div className="rounded-lg bg-[#FAF9F6] p-3 text-xs text-[#666]">
            {hinge} · Interior: {interior} · Exterior: {exterior} · {grid}
          </div>

          <button
            type="button"
            onClick={() => onApply({
              color: exterior,
              interiorColor: interior,
              exteriorColor: exterior,
              grids: grid === 'None' ? 'No' : 'Yes',
              gridPattern: grid,
              configuration: hinge,
            })}
            className="w-full rounded-xl bg-[#8E7854] px-4 py-3 font-semibold text-white"
          >
            Save & Apply to Quote
          </button>



        </div>
      </div>
    </div>
  )
}
