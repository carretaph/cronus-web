import { useId, useState } from 'react'
import PhotographicAwningWindow from './PhotographicAwningWindow'

type Color = 'White' | 'Beige' | 'Bronze' | 'Black'
type Grid = 'None' | '2x2' | '2x3' | '3x2' | '3x3' | 'Prairie' | 'Double Prairie'
type View = 'Interior' | 'Exterior' | 'Window Only'

type Props = {
  color?: Color
  gridPattern?: Grid
  units?: 1 | 2 | 3
  view?: View
}

const finishes = {
  White: { main: '#f4f3ee', light: '#ffffff', dark: '#aeb3b3' },
  Beige: { main: '#c9b99b', light: '#e5d8c2', dark: '#8e806a' },
  Bronze: { main: '#514638', light: '#756755', dark: '#29241f' },
  Black: { main: '#25282b', light: '#50565a', dark: '#101315' },
}

export default function InteractiveAwningWindow({
  color = 'White',
  gridPattern = 'None',
  units = 1,
  view = 'Interior',
}: Props) {
  const [opening, setOpening] = useState(0)
  const id = useId().replace(/:/g, '')
  const finish = finishes[color]

  const sceneW = 850
  const sceneH = 510
  const unitW = 220
  const unitH = 165
  const mullion = 12
  const totalW = units * unitW + (units - 1) * mullion
  const winX = (sceneW - totalW) / 2
  const winY = 145

  const progress = opening / 100
  const angle = progress * 65
  const photo = view === 'Exterior'
    ? 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85'
    : '/window-scenes/florida-garden.png'

  const isPrairie = gridPattern === 'Prairie' || gridPattern === 'Double Prairie'
  const [cols, rows] = gridPattern === 'None' || isPrairie
    ? [1, 1]
    : gridPattern.split('x').map(Number)

  return (
    <div style={{ width: '100%' }}>
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 1050,
        margin: '0 auto',
        overflow: 'visible',
      }}>
        <PhotographicAwningWindow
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
            }}
          >
            <defs>
              <clipPath id={`${id}-openings`}>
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
            <g clipPath={`url(#${id}-openings)`}>
              <image href={photo}
                x={winX} y={winY}
                width={totalW} height={unitH}
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          </svg>
        )}


        {/* Awning crank handle — interior view only */}
        {view === 'Interior' && (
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
            {Array.from({ length: units }, (_, i) => {
              const x = winX + i * (unitW + mullion)

              return (
                <g key={i}>
                  {/* Crank base */}
                  <rect
                    x={x + unitW / 2 - 17}
                    y={winY + unitH + 1}
                    width="34"
                    height="9"
                    rx="4"
                    fill={finish.main}
                    stroke={finish.dark}
                    strokeWidth="1.5"
                  />

                  {/* Crank shaft */}
                  <line
                    x1={x + unitW / 2}
                    y1={winY + unitH + 6}
                    x2={x + unitW / 2 + 17}
                    y2={winY + unitH + 15}
                    stroke="#8b9092"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />

                  {/* Crank grip */}
                  <rect
                    x={x + unitW / 2 + 12}
                    y={winY + unitH + 11}
                    width="20"
                    height="7"
                    rx="3.5"
                    fill={finish.dark}
                    stroke={finish.light}
                    strokeWidth="1"
                    transform={`rotate(25 ${x + unitW / 2 + 22} ${winY + unitH + 14})`}
                  />
                </g>
              )
            })}
          </svg>
        )}

        {opening > 0 && Array.from({ length: units }, (_, i) => {
          const x = winX + i * (unitW + mullion)
          const left = (x + 9) / sceneW * 100
          const top = (winY + 9) / sceneH * 100
          const width = (unitW - 18) / sceneW * 100
          const height = (unitH - 18) / sceneH * 100

          return (
            <div key={i} style={{
              position: 'absolute',
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
              perspective: '900px',
              pointerEvents: 'none',
            }}>
              <div style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                boxSizing: 'border-box',
                border: `7px solid ${finish.main}`,
                background: 'rgba(160,205,220,.16)',
                boxShadow: `inset 0 0 0 2px ${finish.light}, 0 7px 15px rgba(0,0,0,.18)`,
                transformOrigin: 'center top',
                transform: `rotateX(${view === 'Exterior' ? angle : -angle}deg)`,
                transformStyle: 'preserve-3d',
                transition: 'transform 180ms ease-out',
              }}>
                {/* Depth of bottom sash */}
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
                }} />

                {/* Depth of top sash */}
                <div style={{
                  position: 'absolute',
                  left: -7,
                  top: -7,
                  width: 'calc(100% + 14px)',
                  height: 18,
                  background: finish.dark,
                  transformOrigin: 'top center',
                  transform: 'rotateX(90deg)',
                }} />

                {/* Left edge */}
                <div style={{
                  position: 'absolute',
                  left: -7,
                  top: -7,
                  width: 18,
                  height: 'calc(100% + 14px)',
                  background: finish.dark,
                  transformOrigin: 'left center',
                  transform: 'rotateY(-90deg)',
                }} />

                {/* Right edge */}
                <div style={{
                  position: 'absolute',
                  right: -7,
                  top: -7,
                  width: 18,
                  height: 'calc(100% + 14px)',
                  background: finish.main,
                  transformOrigin: 'right center',
                  transform: 'rotateY(90deg)',
                }} />

                {/* Glass reflection */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(255,255,255,.20), rgba(255,255,255,.02) 50%, rgba(110,175,200,.10))',
                }} />

                {isPrairie && Array.from({
                  length: gridPattern === 'Double Prairie' ? 2 : 1,
                }, (_, j) => {
                  const offset = 12 + j * 12
                  return (
                    <div key={j}>
                      <div style={{
                        position: 'absolute',
                        left: offset,
                        top: 0,
                        bottom: 0,
                        width: 3,
                        background: finish.main,
                      }} />
                      <div style={{
                        position: 'absolute',
                        right: offset,
                        top: 0,
                        bottom: 0,
                        width: 3,
                        background: finish.main,
                      }} />
                      <div style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        top: offset,
                        height: 3,
                        background: finish.main,
                      }} />
                      <div style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: offset,
                        height: 3,
                        background: finish.main,
                      }} />
                    </div>
                  )
                })}

                {!isPrairie && gridPattern !== 'None' && (
                  <>
                    {Array.from({ length: cols - 1 }, (_, j) => (
                      <div key={`v-${j}`} style={{
                        position: 'absolute',
                        left: `${(j + 1) * 100 / cols}%`,
                        top: 0,
                        bottom: 0,
                        width: 3,
                        background: finish.main,
                      }} />
                    ))}
                    {Array.from({ length: rows - 1 }, (_, j) => (
                      <div key={`h-${j}`} style={{
                        position: 'absolute',
                        top: `${(j + 1) * 100 / rows}%`,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: finish.main,
                      }} />
                    ))}
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>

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
          fontWeight: 600,
          marginBottom: 12,
        }}>
          <span>Awning Window Operation</span>
          <span>{opening}% Open</span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={opening}
          onChange={e => setOpening(Number(e.target.value))}
          style={{ width: '100%' }}
        />

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <button type="button"
            onClick={() => setOpening(0)}
            style={{ flex: 1, padding: 10, cursor: 'pointer' }}>
            Close
          </button>
          <button type="button"
            onClick={() => setOpening(100)}
            style={{ flex: 1, padding: 10, cursor: 'pointer' }}>
            Open
          </button>
        </div>

        <div style={{
          marginTop: 10,
          fontSize: 12,
          color: '#666',
          textAlign: 'center',
        }}>
          Top-hinged outward opening · {Math.round(angle)}°
        </div>
      </div>
    </div>
  )
}
