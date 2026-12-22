'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { revealEmail } from './actions'
import { Story } from './components/story'

type Panel = 'none' | 'work' | 'buy'
type Scene = 'hero' | 'mid' | 'contact'

// TODO before launch: swap these for the real links
// The Calendly slug says 30min but the event is booked as a 1 hour session.
const CALENDLY_URL = 'https://calendly.com/cp-coltonponto/30min'

const WORK = [
  ['01 BRAND SYSTEMS', '[YEAR]', '[Project name. One line on what you made and why it worked.]'],
  ['02 ART DIRECTION', '[YEAR]', '[Project name. One line on what you made and why it worked.]'],
  ['03 MOTION', '[YEAR]', '[Project name. One line on what you made and why it worked.]'],
  ['04 PRODUCT', '[YEAR]', '[Project name. One line on what you made and why it worked.]'],
]

function mtClock() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Edmonton',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    }).format(new Date())
  } catch {
    return '--:--:--'
  }
}

const I = {
  home: 'M2.5 8.5L8 3l5.5 5.5M4.5 7.5v6h7v-6M7 13.5v-3h2v3',
  work: 'M2.5 2.5h4.5v4.5H2.5zM9 2.5h4.5v4.5H9zM2.5 9h4.5v4.5H2.5zM9 9h4.5v4.5H9z',
  buy: 'M3.5 5.5h9l.5 8h-10zM6 7.5V4.5c0-1.5 1-2.5 2-2.5s2 1 2 2.5v3',
  mail: 'M2.5 4.5h11v8h-11zM2.5 5l5.5 4.5L13.5 5',
}
function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export default function Page() {
  const [panel, setPanel] = useState<Panel>('none')
  const [rail, setRail] = useState(false)
  const [scene, setScene] = useState<Scene>('hero')
  const [clock, setClock] = useState('--:--:--')
  const [robot, setRobot] = useState<'idle' | 'checking' | 'done'>('idle')
  const [email, setEmail] = useState('')

  useEffect(() => {
    setClock(mtClock())
    const t = setInterval(() => setClock(mtClock()), 1000)
    return () => clearInterval(t)
  }, [])

  const toggle = (p: Panel) => setPanel((cur) => (cur === p ? 'none' : p))
  const go = (fn: () => void) => (e: MouseEvent) => {
    // keep the in-page anchor behaviour, plus run our state change
    fn()
    void e
  }

  return (
    <div className="root">
      <div className="stamp perf">
        <div className={rail ? 'rail open' : 'rail'} aria-label="Menu">
          <button className="rb" type="button" onClick={() => setRail((r) => !r)} aria-expanded={rail} aria-label="Toggle menu" title="Menu">
            <svg className="i-menu" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4.5h12M2 8.5h12M2 12.5h12" /></svg>
            <svg className="i-close" viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 3.5L5 8l4.5 4.5M13 3.5L8.5 8l4.5 4.5" /></svg>
          </button>
          <a className="rb" href="#top" onClick={go(() => { setRail(false); setPanel('none') })} aria-label="Index" title="Index"><Icon d={I.home} /></a>
          <a className="rb" href="#top" onClick={go(() => { setPanel('work'); setRail(false) })} aria-label="Work" title="Work"><Icon d={I.work} /></a>
          <a className="rb" href="#top" onClick={go(() => { setPanel('buy'); setRail(false) })} aria-label="Buy" title="Buy"><Icon d={I.buy} /></a>
          <a className="rb" href="#contact" onClick={go(() => setRail(false))} aria-label="Contact" title="Contact"><Icon d={I.mail} /></a>
        </div>

        <div className={`pic at-${scene}`}>
          <div
            className="sc far"
            role="img"
            aria-label="A walled stone city with towers and a dome stands in the center of a snowy plain at dusk. A river and a stone bridge lie in front of it, a road lined with pines leads toward it, mountains rise behind, and a bright yellow light with long beams glows over the skyline."
          />
          <div className="sc near" aria-hidden="true" />
          <div className="wash" aria-hidden="true" />

          <aside className={rail ? 'drawer open' : 'drawer'} aria-label="Site menu">
            <div className="dr-head">
              <div className="dr-cp">C.P.</div>
              <div className="dr-hop">HOUSE OF PONTO</div>
            </div>
            <nav className="dr-nav" aria-label="Sections">
              <a className="rb" href="#top" onClick={go(() => { setRail(false); setPanel('none') })}><Icon d={I.home} />01 INDEX</a>
              <a className="rb" href="#top" onClick={go(() => { setPanel('work'); setRail(false) })}><Icon d={I.work} />02 WORK</a>
              <a className="rb buy" href="#top" onClick={go(() => { setPanel('buy'); setRail(false) })}><Icon d={I.buy} />03 BUY</a>
              <a className="rb" href="#contact" onClick={go(() => setRail(false))}><Icon d={I.mail} />04 CONTACT</a>
            </nav>
            <div className="dr-blk">
              <div className="dr-lbl">ABOUT</div>
              <p className="dr-txt">[Placeholder bio. Two or three short lines on who you are and what you make.]</p>
            </div>
            <div className="dr-blk">
              <div className="dr-lbl">STATUS</div>
              <p className="dr-txt">■ [Open for projects]</p>
            </div>
            <div className="dr-foot">© 2026 COLTON PONTO<br />[SOCIAL LINKS]</div>
          </aside>

          <main
            className="scroll"
            onScroll={(e) => {
              const t = e.currentTarget
              const contact = t.querySelector<HTMLElement>('#contact')
              const next: Scene =
                contact && t.scrollTop >= contact.offsetTop - t.clientHeight * 0.5
                  ? 'contact'
                  : t.scrollTop > t.clientHeight * 0.3
                    ? 'mid'
                    : 'hero'
              setScene((cur) => (cur === next ? cur : next))
            }}
          >
            <section id="top" className="page">
              <div className="win hero">
                <a className="lnk chip" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  <i />
                  <span>LIVE</span>
                  <span className="tab">{clock} MT</span>
                  <span>→ DESIGN HELP</span>
                </a>
                <h1 className="name">Colton Ponto</h1>
                <p className="ad">ART DIRECTION</p>

                <div className="mid">
                  {panel === 'none' && (
                    <div className="offer">
                      <div className="offer-h">You made something great. I make sure it looks it.</div>
                      <p className="offer-p">
                        Strangers form a first impression of your business in 50 milliseconds. I tune what they see first, clarify the vision, articulate it, and build it.
                      </p>
                    </div>
                  )}

                  {panel === 'buy' && (
                    <div className="stack">
                      <a className="row" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                        <div className="rh"><span>MEETING</span><span className="dots" /><span>[FREE]</span></div>
                        <div className="rd">[1 hour on a call. Pick a time on my Calendly.]</div>
                      </a>
                      <a className="row" href="#contact">
                        <div className="rh"><span>SPRINT</span><span className="dots" /><span>[$ PRICE]</span></div>
                        <div className="rd">[A short, focused design sprint. One outcome, fast.]</div>
                      </a>
                    </div>
                  )}

                  {panel === 'work' && (
                    <div className="stack tight">
                      {WORK.map(([title, year, line]) => (
                        <div className="row" style={{ cursor: 'default' }} key={title}>
                          <div className="rh sm"><span>{title}</span><span className="dots" /><span>{year}</span></div>
                          <div className="rd sm">{line}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="btns2">
                  <a className="btn buy big" href="#offer" onClick={go(() => setPanel('none'))}>WORK WITH ME</a>
                  <button className={panel === 'work' ? 'btn big on' : 'btn big'} type="button" onClick={() => toggle('work')} aria-pressed={panel === 'work'}>SEE THE WORK</button>
                </div>
                <div className="hop">HOUSE OF PONTO</div>
              </div>
            </section>

            <Story calendlyUrl={CALENDLY_URL} onSeeSprints={() => setPanel('buy')} />

            <section id="contact" className="page">
              <div className="win form">
                <div className="eyebrow">COLTON PONTO</div>
                <h2 className="flabel">CONTACT INFO</h2>
                <p className="demo">Tick the box to reveal my email.</p>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={robot === 'done'}
                  aria-busy={robot === 'checking'}
                  disabled={robot !== 'idle'}
                  className={`robot ${robot}`}
                  onClick={async () => {
                    setRobot('checking')
                    try {
                      setEmail(await revealEmail())
                      setRobot('done')
                    } catch {
                      setRobot('idle')
                    }
                  }}
                >
                  <span className="robot-box" aria-hidden="true">
                    {robot === 'done' ? (
                      <svg viewBox="0 0 16 16"><path d="M3 8.5l3 3 7-7" /></svg>
                    ) : robot === 'checking' ? (
                      <span className="robot-spin" />
                    ) : null}
                  </span>
                  <span className="robot-lbl">I AM NOT A ROBOT<small>TICK TO REVEAL CONTACT</small></span>
                  <span className="robot-tag" aria-hidden="true">PONTO<br />CHECK</span>
                </button>
                <div className="reveal" aria-live="polite">
                  {robot === 'done' && email ? (
                    <a className="mail" href={`mailto:${email}`}>{email}</a>
                  ) : (
                    robot === 'checking' && <p className="demo">VERIFYING...</p>
                  )}
                </div>
                <a className="lnk" href="#top" style={{ textAlign: 'center' }}>↑ BACK TO TOP</a>
              </div>
            </section>
          </main>
        </div>

        <div className="foot">
          <span>COLTON PONTO · ART DIRECTION</span>
          <span>ALTA · CANADA · 2026</span>
        </div>
      </div>
    </div>
  )
}
