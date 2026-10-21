import { useId, useState } from 'react'
import PhotographicCasementWindow from './PhotographicCasementWindow'

type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'
type View = 'Interior' | 'Exterior' | 'Window Only'
type Hinge = 'Left Hinge' | 'Right Hinge'

type Props = {
  color?: Color
  gridPattern?: Grid
  units?: 1 | 2 | 3
  view?: View
  hinge?: Hinge
  openingValue?: number
  onOpeningChange?: (value: number) => void
  showOperationControls?: boolean
}

const finishes = {
  White: { main: '#f4f3ee', light: '#ffffff', dark: '#aeb3b3' },
  Beige: { main: '#c9b99b', light: '#e5d8c2', dark: '#8e806a' },
  Bronze: { main: '#514638', light: '#756755', dark: '#29241f' },
  Black: { main: '#25282b', light: '#50565a', dark: '#101315' },
}

export default function InteractiveCasementWindow({
  color = 'White',
  gridPattern = 'None',
  units = 1,
  view = 'Interior',
  hinge = 'Left Hinge',
  openingValue,
  onOpeningChange,
  showOperationControls = true,
}: Props) {
  const [internalOpening, setInternalOpening] = useState(0)
  const opening = openingValue ?? internalOpening
  const setOpening = onOpeningChange ?? setInternalOpening
  const id = useId().replace(/:/g, '')
  const finish = finishes[color]

  const sceneW = 850
  const sceneH = 510
  const unitW = 172
  const unitH = 298
  const mullion = 12
  const totalW = units * unitW + (units - 1) * mullion
  const winX = (sceneW - totalW) / 2
  const winY = 125

  const progress = opening / 100
  const angle = progress * 88
  const hingeOnLeft = hinge === 'Left Hinge'
  const visualHingeLeft =
    view === 'Exterior' ? hingeOnLeft : !hingeOnLeft

  const isPrairie =
    gridPattern === 'Prairie' || gridPattern === 'Double Prairie'

  const [cols, rows] = gridPattern === 'None' || isPrairie
    ? [1, 1]
    : gridPattern.split('x').map(Number)

  const photo = view === 'Exterior'
    ? 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'
    : '/window-scenes/florida-garden.png'

  return (
    <div style={{ width: '100%' }}>
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1050,
        margin: '0 auto',
        overflow: 'hidden',
      }}>
        <PhotographicCasementWindow
          color={color}
          gridPattern={gridPattern}
          units={units}
          view={view}
        />

        {opening > 0 && (
          <svg
            viewBox={`0 0 ${sceneW} ${sceneH}`}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              overflow: 'visible',
            }}
            aria-hidden="true"
          >
            <defs>
              <clipPath id={`${id}-opening`}>
                {Array.from({ length: units }, (_, i) => (
                  <rect
                    key={i}
                    x={winX + i * (unitW + mullion) + 12}
                    y={winY + 12}
                    width={unitW - 24}
                    height={unitH - 24}
                  />
                ))}
              </clipPath>
            </defs>

            <g clipPath={`url(#${id}-opening)`}>
              <image
                href={photo}
                x={winX}
                y={winY}
                width={totalW}
                height={unitH}
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          </svg>
        )}

        {/* Casement crank handle — mounted on the fixed bottom frame */}
        {Array.from({ length: units }, (_, i) => {
          const x = winX + i * (unitW + mullion)
          const crankX = x + unitW / 2
          const crankY = winY + unitH - 5
          const turn = opening * 1.2

          return (
            <svg
              key={`crank-${i}`}
              viewBox={`0 0 ${sceneW} ${sceneH}`}
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                overflow: 'visible',
              }}
            >
              <g transform={`translate(${crankX} ${crankY})`}>
                <ellipse cx="0" cy="1" rx="14" ry="5"
                  fill="#333" opacity=".18" />
                <rect x="-9" y="-6" width="18" height="9" rx="3"
                  fill={finish.dark} />
                <ellipse cx="0" cy="-5" rx="7" ry="4"
                  fill={finish.light} stroke={finish.dark}
                  strokeWidth="1.5" />
                <g transform={`rotate(${turn})`}>
                  <path d="M0 -5 L18 -10"
                    stroke={finish.dark}
                    strokeWidth="5"
                    strokeLinecap="round" />
                  <rect x="15" y="-15" width="13" height="9" rx="4"
                    fill={finish.main}
                    stroke={finish.dark}
                    strokeWidth="1.5" />
                  <ellipse cx="22" cy="-11" rx="3" ry="2"
                    fill={finish.light} opacity=".8" />
                </g>
              </g>
            </svg>
          )
        })}

        {opening > 0 && Array.from({ length: units }, (_, i) => {
          const x = winX + i * (unitW + mullion)
          const left = (x + 8) / sceneW * 100
          const top = (winY + 8) / sceneH * 100
          const width = (unitW - 16) / sceneW * 100
          const height = (unitH - 16) / sceneH * 100

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${left}%`,
                top: `${top}%`,
                width: `${width}%`,
                height: `${height}%`,
                perspective: '900px',
                pointerEvents: 'none',
              }}
            >
              <div style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                transformOrigin: hingeOnLeft ? 'left center' : 'right center',
                transform: `translateX(${progress * (hingeOnLeft ? 15 : -15)}%) rotateY(${(view === 'Exterior' ? -angle : angle) * (hingeOnLeft ? 1 : -1)}deg)`,
                transformStyle: 'preserve-3d',
                transition: 'transform 180ms ease-out',
                boxSizing: 'border-box',
                border: `7px solid ${finish.main}`,
                boxShadow: `inset 0 0 0 2px ${finish.light}, 2px 2px 7px rgba(0,0,0,.25)`,
                background: 'rgba(160,205,220,.15)',
                backfaceVisibility: 'visible',
              }}>
                {/* 3D left and bottom sash faces */}

                {/* Espesor del lado izquierdo */}
                <div style={{
                  position: 'absolute',
                  top: -7,
                  left: -7,
                  width: 18,
                  height: 'calc(100% + 14px)',
                  background: `linear-gradient(90deg, ${finish.dark}, ${finish.main}, ${finish.light})`,
                  border: `1px solid ${finish.dark}`,
                  boxSizing: 'border-box',
                  transformOrigin: 'left center',
                  transform: 'rotateY(-90deg)',
                  backfaceVisibility: 'visible',
                }} />

                {/* Espesor del perfil inferior */}
                <div style={{
                  position: 'absolute',
                  left: -7,
                  bottom: -7,
                  width: 'calc(100% + 14px)',
                  height: 18,
                  background: `linear-gradient(180deg, ${finish.light}, ${finish.main}, ${finish.dark})`,
                  border: `1px solid ${finish.dark}`,
                  boxSizing: 'border-box',
                  transformOrigin: 'bottom center',
                  transform: 'rotateX(-90deg)',
                  backfaceVisibility: 'visible',
                }} />

                {/* 3D sash thickness: visible when the window is open */}
                <div style={{
                  position: 'absolute',
                  top: -7,
                  right: -7,
                  width: 18,
                  height: 'calc(100% + 14px)',
                  background: `linear-gradient(90deg, ${finish.dark}, ${finish.main}, ${finish.light})`,
                  border: `1px solid ${finish.dark}`,
                  boxSizing: 'border-box',
                  transformOrigin: 'right center',
                  transform: 'rotateY(90deg)',
                  backfaceVisibility: 'visible',
                }} />

                <div style={{
                  position: 'absolute',
                  left: -7,
                  top: -7,
                  width: 'calc(100% + 14px)',
                  height: 18,
                  background: `linear-gradient(180deg, ${finish.light}, ${finish.main}, ${finish.dark})`,
                  border: `1px solid ${finish.dark}`,
                  boxSizing: 'border-box',
                  transformOrigin: 'top center',
                  transform: 'rotateX(90deg)',
                  backfaceVisibility: 'visible',
                }} />

                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.015) 45%, rgba(110,175,200,.08))',
                  opacity: 0.55,
                }} />

                {isPrairie ? (
                  Array.from({
                    length: gridPattern === 'Double Prairie' ? 2 : 1,
                  }, (_, j) => {
                    const offset = 10 + j * 10
                    return (
                      <div key={j} style={{ position: 'absolute', inset: 0 }}>
                        {[offset, 100 - offset].map((v, k) => (
                          <div key={`v-${k}`} style={{
                            position: 'absolute',
                            left: `${v}%`,
                            top: 0,
                            height: '100%',
                            width: 3,
                            background: finish.main,
                          }} />
                        ))}
                        {[offset, 100 - offset].map((v, k) => (
                          <div key={`h-${k}`} style={{
                            position: 'absolute',
                            top: `${v}%`,
                            left: 0,
                            width: '100%',
                            height: 3,
                            background: finish.main,
                          }} />
                        ))}
                      </div>
                    )
                  })
                ) : gridPattern !== 'None' ? (
                  <>
                    {Array.from({ length: cols - 1 }, (_, j) => (
                      <div key={`v-${j}`} style={{
                        position: 'absolute',
                        left: `${100 * (j + 1) / cols}%`,
                        top: 0,
                        width: 3,
                        height: '100%',
                        background: finish.main,
                      }} />
                    ))}
                    {Array.from({ length: rows - 1 }, (_, j) => (
                      <div key={`h-${j}`} style={{
                        position: 'absolute',
                        top: `${100 * (j + 1) / rows}%`,
                        left: 0,
                        width: '100%',
                        height: 3,
                        background: finish.main,
                      }} />
                    ))}
                  </>
                ) : null}

                <div style={{
                  position: 'absolute',
                  ...(visualHingeLeft ? { right: -7 } : { left: -7 }),
                  top: '45%',
                  width: 7,
                  height: 28,
                  background: finish.dark,
                  borderRadius: 3,
                }} />
              </div>
            </div>
          )
        })}
      </div>
      {showOperationControls && (

      <div style={{
        maxWidth: 650,
        margin: '0 auto 20px',
        padding: 20,
        background: '#fff',
        border: '1px solid #ddd',
        borderRadius: 10,
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 12,
          fontWeight: 600,
        }}>
          <span>Casement Operation · {hinge}</span>
          <span>{opening}% Open</span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={opening}
          onChange={e => setOpening(Number(e.target.value))}
          style={{ width: '100%', cursor: 'pointer' }}
        />

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <button
            type="button"
            onClick={() => setOpening(0)}
            style={{ flex: 1, padding: 10, cursor: 'pointer' }}
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => setOpening(100)}
            style={{ flex: 1, padding: 10, cursor: 'pointer' }}
          >
            Open
          </button>
        </div>

        <div style={{
          marginTop: 12,
          fontSize: 12,
          color: '#777',
          textAlign: 'center',
        }}>
          Outward opening · {Math.round(angle)}°
        </div>
      </div>
      )}
    </div>
  )
}
