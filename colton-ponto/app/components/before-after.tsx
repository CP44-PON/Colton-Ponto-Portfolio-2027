'use client'

import { useState } from 'react'

// TODO: replace with real stranger-test scores once you have them. Don't publish made-up numbers.
const SCORES = { before: '[—/10]', after: '[—/10]' }

export function BeforeAfter() {
  const [pos, setPos] = useState(50)

  return (
    <div className="ba perf">
      <div className="ba-frame" style={{ ['--pos' as string]: `${pos}%` }}>
        <img className="ba-before" src="/proof-before.png" alt="The old Squarespace site: a cream page with a text menu and three posters in a row." />
        <img className="ba-after" src="/proof-after.png" alt="The new Colton Ponto site: a pixel art city inside a postage stamp frame." />
        <div className="ba-line" aria-hidden="true" />
        <span className="ba-tag l">BEFORE {SCORES.before}</span>
        <span className="ba-tag r">AFTER {SCORES.after}</span>
        <input
          className="ba-range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare before and after"
        />
      </div>
    </div>
  )
}
