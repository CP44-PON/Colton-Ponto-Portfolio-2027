'use client'

import { useEffect, useRef } from 'react'

export type Shot = { src: string; alt: string; pixel?: boolean }
export type ProjectStory = { why: string; result: string; shots: Shot[] }

export function ProjectWindow({
  title,
  client,
  story,
  onClose,
}: {
  title: string
  client: string
  story: ProjectStory
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="pw"
      aria-labelledby="pw-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      <div className="pw-win">
        <div className="pw-bar">
          <button className="pw-x" type="button" onClick={() => ref.current?.close()} aria-label="Close window">
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M1 1l10 10M11 1L1 11" />
            </svg>
          </button>
          <h2 id="pw-title" className="pw-title">
            {title}
          </h2>
        </div>
        <div className="pw-body">
          <div className="pw-head">
            <p className="pw-client">{client}</p>
            <div className="pw-cols">
              <section>
                <h3 className="pw-h">The Why</h3>
                <p className="pw-p">{story.why}</p>
              </section>
              <section>
                <h3 className="pw-h">The Result</h3>
                <p className="pw-p">{story.result}</p>
              </section>
            </div>
          </div>
          <ul className="pw-shots">
            {story.shots.map((s) => (
              <li key={s.src}>
                <img src={s.src} alt={s.alt} loading="lazy" className={s.pixel ? 'px' : undefined} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  )
}
