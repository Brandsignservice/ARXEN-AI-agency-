import React, { useId } from 'react'
import { useIntro } from '../hooks'

// The ARXEN mark as inline SVG, traced from the official artwork: two chevrons
// built from straight links joined by eight ring nodes. It takes its colour
// from the surrounding text (`currentColor`), so it works on any background.

// [x, y, outer radius, hole radius]
const nodes = [
  [360, 72, 56.8, 25.4],
  [218.5, 271, 47, 21.4],
  [501.5, 271, 47, 21.4],
  [360, 327.5, 47.2, 21.4],
  [61.5, 539.5, 47, 21.3],
  [658.5, 539.5, 47, 21.3],
  [154, 607.5, 46, 19.7],
  [566, 607.5, 46, 19.7],
]

// [path, stroke width, order in the draw-in animation]
const links = [
  ['M356.4 69.5 L217.8 270.5', 49.6, 0],
  ['M363.6 69.5 L502.2 270.5', 49.6, 0],
  ['M223.7 274 L53.7 535', 47.8, 1],
  ['M496.3 274 L666.3 535', 47.8, 1],
  ['M352.8 322.2 L149 603.8', 50.9, 1],
  ['M367.2 322.2 L571 603.8', 50.9, 1],
  ['M58.2 544 L150.4 612.3', 31.7, 2],
  ['M661.8 544 L569.6 612.3', 31.7, 2],
]

// Which animation step each node appears on (apex first, feet last).
const nodeStep = [0, 1, 1, 1, 2, 2, 3, 3]

export default function LogoMark({ animate = false, className = '', title }) {
  const maskId = `arxen-holes-${useId().replace(/:/g, '')}`
  const drawn = useIntro()
  return (
    <svg
      className={`mark ${animate ? 'is-animated' : ''} ${drawn ? 'is-drawn' : ''} ${className}`}
      viewBox="0 0 720 670"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="670">
          <rect width="720" height="670" fill="#fff" />
          {nodes.map(([x, y, , hole], i) => (
            <circle key={i} cx={x} cy={y} r={hole} fill="#000" />
          ))}
        </mask>
      </defs>
      {/* Shows through the top node on hover. */}
      <circle className="mark-core" cx={nodes[0][0]} cy={nodes[0][1]} r={nodes[0][3] + 1} />
      <g mask={`url(#${maskId})`}>
        {links.map(([d, width, step], i) => (
          <path key={i} className="mark-link" d={d} strokeWidth={width} pathLength="1" style={{ '--step': step }} />
        ))}
        {nodes.map(([x, y, radius], i) => (
          <circle key={i} className="mark-node" cx={x} cy={y} r={radius} style={{ '--step': nodeStep[i] }} />
        ))}
      </g>
    </svg>
  )
}
