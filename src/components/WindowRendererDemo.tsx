import { useState } from 'react'
import WindowScene, { type ViewSide } from './WindowScene'
import WindowRendererV2, {
  type WindowType,
  type WindowColor,
  type GridPattern,
  type WindowUnits,
} from './WindowRendererV2'
import SpecialtyWindowRenderer, {
  type SpecialtyShape,
} from './SpecialtyWindowRenderer'

const shapes: SpecialtyShape[] = [
  'Full Circle',
  'Half Circle',
  'Quarter Circle',
  'Arch',
  'Eyebrow',
  'Gothic Arch',
  'Triangle',
  'Trapezoid',
  'Peak Pentagon',
  'Oval',
  'Quadrafoil',
  'Custom Shape',
]

const types: WindowType[] = [
  'Double Hung',
  'Sliding Window',
  'Casement',
  'Awning',
  'Picture Window',
]

export default function WindowRendererDemo() {
  const [category, setCategory] = useState<'Standard' | 'Specialty'>('Standard')
  const [type, setType] = useState<WindowType>('Double Hung')
  const [shape, setShape] = useState<SpecialtyShape>('Arch')
  const [color, setColor] = useState<WindowColor>('White')
  const [gridPattern, setGridPattern] = useState<GridPattern>('None')
  const [units, setUnits] = useState<WindowUnits>(1)
  const [mirrored, setMirrored] = useState(false)
  const [viewSide, setViewSide] = useState<ViewSide>('Interior')
  const [showBackground, setShowBackground] = useState(true)

  const specialty = category === 'Specialty'

  return (
    <div style={{
      maxWidth: 1000,
      margin: '35px auto',
      padding: 25,
      fontFamily: 'Arial, sans-serif',
    }}>
      <h1>Story Windows & Doors</h1>
      <h2>Window Configurator — Test</h2>

      <div style={{
        display: 'flex',
        gap: 18,
        flexWrap: 'wrap',
        marginBottom: 25,
      }}>
        <label>
          Category{' '}
          <select
            value={category}
            onChange={e => setCategory(e.target.value as 'Standard' | 'Specialty')}
          >
            <option value="Standard">Standard Windows</option>
            <option value="Specialty">Specialty / Architectural</option>
          </select>
        </label>

        <label>
          View From{' '}
          <select
            value={viewSide}
            onChange={e => setViewSide(e.target.value as ViewSide)}
          >
            <option value="Interior">Interior View</option>
            <option value="Exterior">Exterior View</option>
          </select>
        </label>

        <label>
          <input
            type="checkbox"
            checked={showBackground}
            onChange={e => setShowBackground(e.target.checked)}
          />
          Show Background
        </label>

        {specialty ? (
          <label>
            Shape{' '}
            <select
              value={shape}
              onChange={e => setShape(e.target.value as SpecialtyShape)}
            >
              {shapes.map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        ) : (
          <label>
            Window Type{' '}
            <select
              value={type}
              onChange={e => setType(e.target.value as WindowType)}
            >
              {types.map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        )}

        <label>
          Color{' '}
          <select
            value={color}
            onChange={e => setColor(e.target.value as WindowColor)}
          >
            <option>White</option>
            <option>Beige</option>
            <option>Bronze</option>
            <option>Black</option>
          </select>
        </label>

        <label>
          Grids{' '}
          <select
            value={gridPattern}
            onChange={e => setGridPattern(e.target.value as GridPattern)}
          >
            <option value="None">No Grids</option>
            <option value="2x2">2×2</option>
            <option value="2x3">2×3</option>
            <option value="3x2">3×2</option>
            <option value="3x3">3×3</option>
          </select>
        </label>

        {specialty ? (
          <label>
            <input
              type="checkbox"
              checked={mirrored}
              onChange={e => setMirrored(e.target.checked)}
            />
            Mirror Shape
          </label>
        ) : (
          <label>
            Units{' '}
            <select
              value={units}
              onChange={e => setUnits(Number(e.target.value) as WindowUnits)}
            >
              <option value="1">1 Unit</option>
              <option value="2">2 Units Mulled</option>
              <option value="3">3 Units Mulled</option>
            </select>
          </label>
        )}
      </div>

      <WindowScene
        viewSide={viewSide}
        showBackground={showBackground}
      >
        {specialty ? (
          <SpecialtyWindowRenderer
            shape={shape}
            color={color}
            gridPattern={gridPattern}
            mirrored={mirrored}
            transparentGlass={showBackground}
          />
        ) : (
          <WindowRendererV2
            type={type}
            color={color}
            gridPattern={gridPattern}
            units={units}
            transparentGlass={showBackground}
          />
        )}
      </WindowScene>

      <p style={{ marginTop: 20 }}>
        {specialty
          ? `${shape} | ${color} | ${gridPattern}`
          : `${type} | ${units} Unit(s) | ${color} | ${gridPattern}`}
      </p>

      {specialty && (
        <p style={{ color: '#666', fontSize: 13 }}>
          Visual preview only. Manufacturer availability and
          production specifications must be verified.
        </p>
      )}
    </div>
  )
}
