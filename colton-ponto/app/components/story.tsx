import { useEffect, useRef, useState } from 'react'

// Blackletter 5 on Jacquard 24's pixel grid: 12 px wide plus 1 px side bearings, 17 rows above the baseline, 5 below.
const FIVE = [
  '..#........#',
  '..##########',
  '..##########',
  '..###.......',
  '..###.......',
  '..###.......',
  '..###.......',
  '..###.####..',
  '..#########.',
  '..###...####',
  '..#.....####',
  '........####',
  '........####',
  '........####',
  '.......####.',
  '.##...####..',
  '###..####...',
  '########....',
  '.#####......',
  '..##........',
  '...##.......',
  '....###.....',
]

const FIVE_PATH = FIVE.flatMap((row, y) =>
  [...row.matchAll(/#+/g)].map((m) => `M${(m.index ?? 0) + 1} ${y}h${m[0].length}v1h-${m[0].length}z`),
).join('')

const PROJECTS = [
  {
    title: 'WEST Magazine',
    client: 'Westbank Real Estate',
    img: '/work-west.webp',
    alt: 'An open spread of WEST Magazine: a black and white portrait beside a photo of a pool under a timber lattice canopy.',
  },
  { title: 'Candid Coffee Roasters', client: '', img: '', alt: '' },
  { title: 'Grace & Stella', client: '', img: '', alt: '' },
  { title: 'Fun Stuff', client: '', img: '', alt: '' },
]

const TUNE_WIDE = ['Communicating with your customer', 'Telling the brand story and making sales']

const TUNE = ['Type & kerning', 'Color & spacing', 'Hierarchy', 'Logo', 'Packaging', 'Site & print']

const ELEVATE = [...TUNE_WIDE.map((t) => ({ t, wide: true })), ...TUNE.map((t) => ({ t, wide: false }))]

function Elevate() {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const section = ref.current
    const scroller = section?.closest<HTMLElement>('.scroll')
    if (!section || !scroller) return
    const update = () => {
      const travel = section.offsetHeight - scroller.clientHeight
      const progress = travel > 0 ? (scroller.scrollTop - section.offsetTop) / travel : 1
      const next = Math.max(0, Math.min(ELEVATE.length, Math.floor(progress * (ELEVATE.length + 1))))
      setShown(next)
    }
    update()
    scroller.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      scroller.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <section ref={ref} className="page y elevate" aria-labelledby="tune-h">
      <div className="elevate-stick">
        <div className="y-col">
          <h2 id="tune-h" className="y-eb goth xl">What I Elevate</h2>
          <ul className="tiles">
            {ELEVATE.map(({ t, wide }, i) => (
              <li className={`tile perf${wide ? ' wide' : ''}${i < shown ? ' on' : ''}`} key={t}>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Story({ calendlyUrl, onSeeSprints }: { calendlyUrl: string; onSeeSprints: () => void }) {
  return (
    <>
      <section className="page y num" aria-labelledby="num-h">
        <h2 id="num-h" className="num-h">
          Just <span className="vh">5</span>
          <svg className="five" viewBox="0 0 14 22" aria-hidden="true" focusable="false">
            <path d={FIVE_PATH} />
          </svg>
          0 milliseconds.
        </h2>
        <p className="y-line sans">(That&apos;s how long your business gets to make an impression.)</p>
        <a className="btn y-cta" href={calendlyUrl} target="_blank" rel="noopener noreferrer">Book to Elevate your brand</a>
      </section>

      <Elevate />

      <section className="page y" aria-labelledby="proof-h">
        <div className="y-col">
          <h2 id="proof-h" className="y-eb goth">Projects</h2>
          <ul className="projects">
            {PROJECTS.map((p) => (
              <li className="project perf" key={p.title}>
                <div className="project-img">
                  {p.img ? <img src={p.img} alt={p.alt} /> : <span aria-hidden="true">{p.title}</span>}
                </div>
                <h3 className="project-t">{p.title}</h3>
                {p.client && <p className="project-c">{p.client}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="offer" className="page y" aria-labelledby="ways-h">
        <div className="y-col">
          <h2 id="ways-h" className="y-eb goth">Work with Me</h2>
          <div className="ways">
            <article className="way perf">
              <div className="way-in">
                <h3 className="way-h">Art Direction</h3>
                <p className="way-m">1 HOUR · $144</p>
                <p className="way-p">1 hour meeting, with a bonus 30 mins if requested. Collab &amp; critique, work through an idea, refine a campaign.</p>
                <a className="btn" href={calendlyUrl} target="_blank" rel="noopener noreferrer">BOOK</a>
              </div>
            </article>
            <article className="way perf">
              <div className="way-in">
                <h3 className="way-h">Fit &amp; Finish Sprint</h3>
                <p className="way-m">1, 3 OR 7 DAYS</p>
                <p className="way-p">I make the changes and build what&apos;s missing. No months-long agency process: we research, prepare, and dive right into it.</p>
                <a className="btn" href="#top" onClick={onSeeSprints}>APPLY FOR A SPRINT</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="page y" aria-labelledby="build-h">
        <div className="y-col">
          <h2 id="build-h" className="y-eb goth">I Build It</h2>
          <div className="ways">
            <article className="way perf solo">
              <div className="way-in">
                <p className="way-m">PROOF · KINDLE</p>
                <p className="way-q">They needed a proper Kindle file, so I researched it and built the tester.</p>
              </div>
            </article>
            <article className="way perf solo">
              <div className="way-in">
                <p className="way-m">PROOF · DESIGN</p>
                <p className="way-q">500-page catalogues, monthly magazines, and branding systems.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="page y close-y" aria-labelledby="close-h">
        <h2 id="close-h" className="close-h">&ldquo;Could your product&hellip;
          <br />
          be the best?&rdquo;
        </h2>
        <a className="btn big" href={calendlyUrl} target="_blank" rel="noopener noreferrer">BOOK APPOINTMENT</a>
        <p className="close-s">Collaborative effort. No convincing needed.</p>
      </section>
    </>
  )
}
