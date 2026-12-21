'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { revealEmail } from './actions'

type Panel = 'none' | 'work' | 'buy'

// TODO before launch: swap these for the real links
const CALENDLY_URL = 'https://calendly.com/'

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
  const [atContact, setAtContact] = useState(false)
  const [clock, setClock] = useState('--:--:--')
  const [robot, setRobot] = useState<'idle' | 'checking' | 'done'>('idle')
  const [email, setEmail] = useState('')

  useEffect(() => {
    setClock(mtClock())
    const t = setInterval(() => setClock(mtClock()), 1000)
    return () => clearInterval(t)
  }, [])

  const near = panel !== 'none' || atContact
  const toggle = (p: Panel) => setPanel((cur) => (cur === p ? 'none' : p))
  const go = (fn: () => void) => (e: MouseEvent) => {
    // keep the in-page anchor behaviour, plus run our state change
    fn()
    void e
  }

  return (
    <div className="root">
      <div className="stamp">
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

        <div className="pic">
          <div
            className={near ? 'sc far go' : 'sc far'}
            role="img"
            aria-label="A walled stone city with towers and a dome stands in the center of a snowy plain at dusk. A river and a stone bridge lie in front of it, a road lined with pines leads toward it, mountains rise behind, and a bright yellow light with long beams glows over the skyline."
          />
          <div className={near ? 'sc near go' : 'sc near'} aria-hidden="true" />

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
              const at = t.scrollTop > t.clientHeight * 0.4
              setAtContact((cur) => (cur === at ? cur : at))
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
                        Strangers form a first impression of your business in 50 milliseconds. I tune what they see first, then prove it with a before-and-after test.
                      </p>
                    </div>
                  )}

                  {panel === 'buy' && (
                    <div className="stack">
                      <a className="row" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                        <div className="rh"><span>MEETING</span><span className="dots" /><span>[FREE]</span></div>
                        <div className="rd">[30 minutes on a call. Pick a time on my Calendly.]</div>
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

                <div className="btns3">
                  <button className={panel === 'work' ? 'btn big on' : 'btn big'} type="button" onClick={() => toggle('work')}>WORK</button>
                  <button className={panel === 'buy' ? 'btn buy big on' : 'btn buy big'} type="button" onClick={() => toggle('buy')}>
                    {panel === 'buy' ? '→ BUY ←' : 'BUY'}
                  </button>
                  <button className="btn big" type="button">VIDEOS</button>
                  <a className="btn big" href="#contact">BOOK</a>
                </div>
                <div className="hop">HOUSE OF PONTO</div>
              </div>
            </section>

            <section className="page s">
              <div className="win sec">
                <div className="eb">01 - THE 50 MS</div>
                <h2 className="h2 goth">People judge the visual appeal of a page in 50 milliseconds, before they read a word.</h2>
                <p className="cite">(Lindgaard et al., 2006)</p>
                <p className="bd serif">Great products with weak presentation lose that moment every day.</p>
              </div>
            </section>

            <section className="page s">
              <div className="win sec">
                <div className="eb">02 WHAT I TUNE</div>
                <h2 className="h2">Type and kerning, spacing, color, hierarchy, logo, packaging, site, print, and the offer itself, so it says what you mean to the people you want.</h2>
              </div>
            </section>

            <section className="page s">
              <div className="win sec">
                <div className="eb">03 HOW IT WORKS</div>
                <div className="li">
                  <div className="lt">STRAIGHTEN THE PICTURE<span>One hour, $144</span></div>
                  <p className="bd">A redlined review of your work plus the recording.</p>
                </div>
                <div className="li">
                  <div className="lt">FIT &amp; FINISH SPRINT<span>1, 3 or 7 days</span></div>
                  <p className="bd">I make the changes, set up print, and build what&apos;s missing. The shorter the sprint, the higher the price.</p>
                </div>
                <p className="bd">Every job gets a before-and-after test with strangers.</p>
              </div>
            </section>

            <section className="page s">
              <div className="win sec">
                <div className="eb">04 I BUILD IT</div>
                <p className="bd">I&apos;m a creative technologist. If your idea needs a proper Kindle file, a tester, or a print setup, I research it, build it, and make sure it works.</p>
              </div>
            </section>

            <section className="page s">
              <div className="win sec">
                <div className="eb">05 WHO IT&apos;S FOR</div>
                <p className="bd">Founders who know their craft and want to work as a team. If you need convincing, I&apos;m not the one.</p>
              </div>
            </section>

            <section className="page s">
              <div className="win sec close">
                <h2 className="h2">Have you ever thought your product could be the best?</h2>
                <a className="btn buy big" href="#top" onClick={go(() => setPanel('buy'))}>BUY</a>
              </div>
            </section>

            <section id="contact" className="page">
              <div className="win form">
                <div className="eyebrow">COLTON PONTO</div>
                <h2 className="flabel">CONTACT INFO</h2>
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
                  <span className="robot-lbl">I AM NOT A ROBOT</span>
                  <span className="robot-tag" aria-hidden="true">PONTO<br />CHECK</span>
                </button>
                <div className="reveal" aria-live="polite">
                  {robot === 'done' && email ? (
                    <a className="mail" href={`mailto:${email}`}>{email}</a>
                  ) : (
                    <p className="demo">{robot === 'checking' ? 'VERIFYING...' : 'Tick the box to reveal my email.'}</p>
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
