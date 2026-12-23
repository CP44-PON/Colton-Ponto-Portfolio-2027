'use client'

import { useEffect, useState } from 'react'
import type { Shot } from './project-window'

const HOLD_MS = 3500

export function ThumbCycle({ shots, label }: { shots: Shot[]; label: string }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setActive((n) => (n + 1) % shots.length), HOLD_MS)
    return () => window.clearInterval(id)
  }, [shots.length])

  return (
    <span className="cycle" role="img" aria-label={label}>
      {shots.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt=""
          className={`${i === active ? 'on' : ''}${s.pixel ? ' px' : ''}`}
          loading={i === 0 ? 'eager' : 'lazy'}
        />
      ))}
    </span>
  )
}
