import type { ReactNode } from 'react'

export type ViewSide = 'Interior' | 'Exterior'

type Props = {
  viewSide: ViewSide
  showBackground: boolean
  children: ReactNode
}

export default function WindowScene({
  viewSide,
  showBackground,
  children,
}: Props) {
  if (!showBackground) {
    return (
      <div style={{
        width: '100%',
        minHeight: 390,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#e9e5dd',
        borderRadius: 12,
        padding: 24,
        boxSizing: 'border-box',
      }}>
        {children}
      </div>
    )
  }

  const interior = viewSide === 'Interior'

  return (
    <div style={{
      width: '100%',
      minHeight: 430,
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 12,
      background: interior ? '#eee9df' : '#d6c9b5',
      padding: '45px 55px',
      boxSizing: 'border-box',
    }}>
      <svg
        viewBox="0 0 900 520"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
      >
        <defs>
          <linearGradient id="sceneSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#80b9dd" />
            <stop offset="100%" stopColor="#d8edf5" />
          </linearGradient>
          <linearGradient id="sceneGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#81ad68" />
            <stop offset="100%" stopColor="#477b47" />
          </linearGradient>
          <pattern
            id="sceneStucco"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <rect width="14" height="14" fill="#d6c9b5" />
            <circle cx="3" cy="5" r="1" fill="#bdb09d" opacity=".4" />
            <circle cx="10" cy="11" r=".8" fill="#f2e9d9" opacity=".6" />
          </pattern>
        </defs>

        <rect width="900" height="520" fill="url(#sceneSky)" />
        <circle cx="710" cy="95" r="38" fill="#fff8d6" opacity=".8" />

        <path
          d="M0 335 Q160 290 330 340 T650 320 T900 330 V520 H0Z"
          fill="#91b89a"
        />
        <rect y="355" width="900" height="165" fill="url(#sceneGrass)" />

        {[
          { x: 115, y: 270, s: 1.1 },
          { x: 720, y: 270, s: 1.25 },
          { x: 820, y: 320, s: .75 },
        ].map((tree, i) => (
          <g
            key={i}
            transform={`translate(${tree.x} ${tree.y}) scale(${tree.s})`}
          >
            <path
              d="M-7 90 L-5 0 L6 0 L9 90Z"
              fill="#77523b"
            />
            <circle cx="-28" cy="-10" r="44" fill="#477b48" />
            <circle cx="22" cy="-25" r="48" fill="#4d8a50" />
            <circle cx="-4" cy="-55" r="50" fill="#609b59" />
            <circle cx="-12" cy="-60" r="24" fill="#86b86d" opacity=".65" />
          </g>
        ))}

        {!interior && (
          <>
            <rect
              width="900"
              height="520"
              fill="url(#sceneStucco)"
              opacity=".35"
            />
            <path
              d="M0 470 H900"
              stroke="#b5a793"
              strokeWidth="8"
            />
          </>
        )}
      </svg>

      <div style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: 760,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 335,
        filter: 'drop-shadow(5px 8px 8px rgba(0,0,0,.25))',
      }}>
        {children}
      </div>

      <div style={{
        position: 'absolute',
        bottom: 12,
        right: 16,
        zIndex: 2,
        fontSize: 12,
        color: '#333',
        background: 'rgba(255,255,255,.8)',
        padding: '5px 9px',
        borderRadius: 5,
      }}>
        {interior ? 'Interior View' : 'Exterior View'}
      </div>
    </div>
  )
}
