import { BeforeAfter } from './before-after'

const TUNE = ['Type & kerning', 'Color & spacing', 'Hierarchy', 'Logo', 'Packaging', 'Site & print']

export function Story({ calendlyUrl, onSeeSprints }: { calendlyUrl: string; onSeeSprints: () => void }) {
  return (
    <>
      <section className="page y num" aria-labelledby="num-h">
        <h2 id="num-h" className="num-h">
          50<span> ms</span>
        </h2>
        <p className="y-line sans">That&apos;s how long your business gets.</p>
      </section>

      <section className="page y" aria-labelledby="proof-h">
        <div className="y-col">
          <h2 id="proof-h" className="y-eb">THE PROOF</h2>
          <BeforeAfter />
          <p className="y-line sm">Strangers scored it before. Strangers scored it after.</p>
        </div>
      </section>

      <section className="page y" aria-labelledby="tune-h">
        <div className="y-col">
          <h2 id="tune-h" className="y-eb">WHAT I TUNE</h2>
          <ul className="tiles">
            {TUNE.map((t) => (
              <li className="tile perf" key={t}>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="offer" className="page y" aria-labelledby="ways-h">
        <div className="y-col">
          <h2 id="ways-h" className="y-eb">TWO WAYS IN</h2>
          <div className="ways">
            <article className="way perf">
              <div className="way-in">
                <h3 className="way-h">Straighten the Picture</h3>
                <p className="way-m">1 HOUR · $144</p>
                <p className="way-p">Redlined review plus recording.</p>
                <a className="btn" href={calendlyUrl} target="_blank" rel="noopener noreferrer">BOOK</a>
              </div>
            </article>
            <article className="way perf">
              <div className="way-in">
                <h3 className="way-h">Fit &amp; Finish Sprint</h3>
                <p className="way-m">1, 3 OR 7 DAYS</p>
                <p className="way-p">I make the changes and build what&apos;s missing.</p>
                <a className="btn" href="#top" onClick={onSeeSprints}>SEE SPRINTS</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="page y" aria-labelledby="build-h">
        <div className="y-col">
          <h2 id="build-h" className="y-eb">I BUILD IT</h2>
          <article className="way perf solo">
            <div className="way-in">
              <p className="way-m">PROOF · KINDLE</p>
              <p className="way-q">They needed a proper Kindle file, so I researched it and built the tester.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="page y close-y" aria-labelledby="close-h">
        <h2 id="close-h" className="close-h">Could your product be the best?</h2>
        <a className="btn big" href={calendlyUrl} target="_blank" rel="noopener noreferrer">BOOK APPOINTMENT</a>
        <p className="close-s">Team effort. No convincing needed.</p>
      </section>
    </>
  )
}
