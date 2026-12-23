import { useEffect, useRef, useState } from 'react'
import { ProjectWindow, type ProjectStory } from './project-window'
import { ThumbCycle } from './thumb-cycle'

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

const PROJECTS: { title: string; client: string; img: string; alt: string; zoom?: number; cycle?: boolean; story?: ProjectStory }[] = [
  {
    title: 'WEST Magazine',
    client: 'Westbank Real Estate',
    img: '/west/thumb.png',
    alt: 'The WEST Magazine cover up close: the WEST logo above a line drawing of a person reaching toward a bird.',
    story: {
      why: 'Westbank needed WEST to promote the new Kengo Kuma building, Alberni: a stunning, unique building, and a story of how East meets West.',
      result: 'The perfect highlight for the magazine’s release party at the Fairmont Pacific Rim, displaying East meets West and highlighting Kengo Kuma.',
      shots: [
        { src: '/west/cover.webp', alt: 'The WEST Magazine cover: a white cover with the WEST logo and a line drawing of a person reaching toward a bird.' },
        { src: '/west/kengo-opener.webp', alt: 'The Layers of Character opener on Kengo Kuma, with a full-page photo of the SunnyHills cypress lattice building.' },
        { src: '/west/kengo-spread.webp', alt: 'A Kengo Kuma spread with a black and white portrait and a rendering of a pool under a timber lattice canopy.' },
        { src: '/west/nsx-opener.webp', alt: 'The Singularity of Purpose opener on the 2017 Acura NSX, with a red NSX cornering on a race track.' },
        { src: '/west/nsx-spread.webp', alt: 'An NSX spread with a close-up of the red front end, the interior, and a red and yellow NSX side by side from above.' },
      ],
    },
  },
  {
    title: 'Candid Coffee Roasters',
    client: 'Packaging System',
    img: '/candid/old-school-cool.webp',
    zoom: 1.3,
    alt: 'Candid Coffee Roasters boxes in low light, with the red Old School Cool label in front.',
    story: {
      why: 'Candid needed a cohesive coffee labeling system that worked across everything from 250 g boxes up to 1–2.3 kg coffee bags.',
      result: 'A clean system that clearly displays the important info and gives each coffee its own character.',
      shots: [
        { src: '/candid/lineup.webp', alt: 'Three white Candid boxes in a row on a glossy table: olive Journeyman, red Old School Cool, and blue Espresso labels.' },
        { src: '/candid/journeyman.webp', alt: 'A stack of Candid boxes with the olive Journeyman label in front and the red and blue labels behind.' },
        { src: '/candid/old-school-cool.webp', alt: 'Candid boxes with the red Old School Cool label in front, lit by a strip of window light.' },
        { src: '/candid/flat-lay.webp', alt: 'An overhead view of the Espresso, Journeyman, and Old School Cool boxes laid at angles.' },
      ],
    },
  },
  {
    title: 'Grace & Stella',
    client: 'Packaging Design',
    img: '/grace-stella/combo-pack.webp',
    alt: 'Grace & Stella Under Eye Mask Combo Pack boxes in pastel pink, yellow, and blue waves, with gold, pink, and blue mask pouches fanned beside them.',
    story: {
      why: 'Grace & Stella needed this packaging to clearly show the updated Combo Pack and clamshell for sale at Costco.',
      result: 'High sales, and repeated requests from Costco for more seasonal items.',
      shots: [
        { src: '/grace-stella/combo-pack.webp', alt: 'Two Under Eye Mask Combo Pack boxes with pastel waves, beside fanned gold, pink, and blue mask pouches.' },
        { src: '/grace-stella/eye-glow-trio.webp', alt: 'The pink Eye Glow Trio blister card holding moisturizing, energizing, and illuminating eye mask pouches, with bilingual English and French copy.' },
        { src: '/grace-stella/holiday-pack.webp', alt: 'The limited edition holiday under eye masks card in pink with a red bow, ribbons, and gold sparkles around the three mask pouches.' },
      ],
    },
  },
  {
    title: 'Fun Stuff',
    client: 'Logos, Motion, Brand, +',
    img: '',
    alt: 'A rotating set of side projects: lettering, logos, game-style title cards, a helmet, cycling gear, and real estate print.',
    cycle: true,
    story: {
      why: 'Client logos, branding, and motion, mixed with personal design work: all the fun stuff I love doing.',
      result: 'Flexing my creativity to bring joy and results to clients.',
      shots: [
        { src: '/fun/back-when.webp', alt: '"Back When" lettering built as tall orange isometric blocks on a deep red background.' },
        { src: '/fun/dairy-1.webp', alt: 'All About Dairy pixel art title card for @hannasaysmoo, Level 1: Make some Cheese, with a pixel cow under a blue sky.', pixel: true },
        { src: '/fun/helmet-side.webp', alt: 'A black motorcycle helmet painted with blue and white zigzag stripes, sitting on a rusty barrel.' },
        { src: '/fun/bellevue-map.webp', alt: 'A Bellevue Village brochure spread with a neighbourhood amenities list and a navy map of St. Albert dotted with colored pins.' },
        { src: '/fun/liv-bottles.webp', alt: 'Two clear Liv water bottles with a purple Liv logo and coral triangle pattern, beside the flat label dieline.' },
        { src: '/fun/dairy-2.webp', alt: 'All About Dairy pixel art title card, Level 2: Ice Cream Scream!, set on a night sky with snow.', pixel: true },
        { src: '/fun/helmet-back.webp', alt: 'The back of the painted helmet, reading WIN WIN in white letters split by a blue starburst.' },
        { src: '/fun/giant-socks.webp', alt: 'Four pairs of patterned Giant cycling socks made with endur, in black, blue, and striped designs.' },
        { src: '/fun/bellevue-stationery.webp', alt: 'Bellevue Village letterhead with a circular BV monogram, beside a navy and cream registration card.' },
        { src: '/fun/dairy-3.webp', alt: 'All About Dairy pixel art title card, Level 3: How Milk is Made!, on a teal background.', pixel: true },
        { src: '/fun/escape.webp', alt: '"Escape" lettering stretched into streaking yellow and black lines across a red background.' },
        { src: '/fun/founders-logo.webp', alt: 'The Founders Block North wordmark in a refined serif, with Est. 2019 above.' },
        { src: '/fun/hype.webp', alt: '"HYPE" lettering for PlayThruCrew in purple, echoed by cyan, pink, green, and orange offset layers.' },
        { src: '/fun/good-news.webp', alt: '"Good News & Good News" in chunky orange and blue 3D letters on pale pink.' },
        { src: '/fun/homestead.webp', alt: 'The Homestead wordmark in white with an orange offset, over a dark photo of horses pulling a hay baler.' },
        { src: '/fun/old-oaths.webp', alt: '"Old Oaths" in glossy gold 3D letters casting long shadows on a deep blue background.' },
        { src: '/fun/crystal-ball.webp', alt: 'An illustrated crystal ball on a navy stand, glowing yellow with radiating lines.' },
        { src: '/fun/founders-stationery.webp', alt: 'Founders Block stationery: a letterhead, two business cards, and sage green envelopes.' },
        { src: '/fun/loyal-customer.webp', alt: '"I\'m such a loyal customer" in wavy green layered lettering on blush.' },
      ],
    },
  },
]

const ELEVATE = [
  'Strategic sales',
  'Communicate to your customer',
  'Tell your brand story',
  'How you serve',
  'Bring the vision to reality',
  '+ All the beautiful graphic design things',
].map((t) => ({ t, wide: true }))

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
  const [openProject, setOpenProject] = useState<number | null>(null)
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
            {PROJECTS.map((p, i) => {
              const inner = (
                <>
                  <span className="project-img" style={p.zoom ? ({ '--zoom': p.zoom } as React.CSSProperties) : undefined}>
                    {p.cycle && p.story ? (
                      <ThumbCycle shots={p.story.shots} label={p.alt} />
                    ) : p.img ? (
                      <img src={p.img} alt={p.alt} />
                    ) : (
                      <span aria-hidden="true">{p.title}</span>
                    )}
                  </span>
                  <span className="project-t">{p.title}</span>
                  {p.client && <span className="project-c">{p.client}</span>}
                </>
              )
              return (
                <li className="project perf" key={p.title}>
                  {p.story ? (
                    <button className="project-open" type="button" onClick={() => setOpenProject(i)} aria-haspopup="dialog">
                      {inner}
                      <span className="vh">Open project</span>
                    </button>
                  ) : (
                    inner
                  )}
                </li>
              )
            })}
          </ul>
          {openProject !== null && PROJECTS[openProject].story && (
            <ProjectWindow
              title={PROJECTS[openProject].title}
              client={PROJECTS[openProject].client}
              story={PROJECTS[openProject].story!}
              onClose={() => setOpenProject(null)}
            />
          )}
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
                <p className="way-p">We meet and build what&apos;s missing. No months-long agency process: we research, prepare, and dive right into it.</p>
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
