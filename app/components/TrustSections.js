import Link from 'next/link';
import { HOW_IT_WORKS_PATH, WHY_PATH, howWeWork, whoWeServe, whySetsApart } from '../lib/trust';
import { ArrowRight, TrustIcon } from './icons';

/* Home page trust layer. Copy comes from lib/trust.js. */

export function WhoWeServe() {
  return (
    <section className="section who" id="who-we-serve">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker">Who we serve</span>
          <h2>{whoWeServe.heading}</h2>
        </div>
        <div className="who-grid">
          {whoWeServe.cards.map((c) => (
            <Link href={c.href} className="who-card reveal" key={c.title}>
              <span className="trust-ic" aria-hidden="true">
                <TrustIcon name={c.icon} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <span className="who-link">
                {c.linkLabel} <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowWeWork() {
  return (
    <section className="section how-we-work" id="how-we-work">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker">How we work</span>
          <h2>{howWeWork.heading}</h2>
          <p className="section-lead">
            <Link href={HOW_IT_WORKS_PATH} className="head-link">
              {howWeWork.linkLabel} <ArrowRight size={15} />
            </Link>
          </p>
        </div>
        <ol className="timeline">
          {howWeWork.steps.map((s, i) => (
            <li className="timeline-step reveal" key={s.title}>
              <span className="timeline-num" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SetsApart() {
  return (
    <section className="section sets-apart" id="why-us">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker">Why us</span>
          <h2>{whySetsApart.heading}</h2>
          <p className="section-lead">
            <Link href={WHY_PATH} className="head-link">
              {whySetsApart.linkLabel} <ArrowRight size={15} />
            </Link>
          </p>
        </div>
        <div className="tiles">
          {whySetsApart.features.map((f) => (
            <div className="tile reveal" key={f.title}>
              <span className="trust-ic" aria-hidden="true">
                <TrustIcon name={f.icon} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Compact strip of the five step titles, used under the hero of service pages. */
export function HowStrip() {
  return (
    <section className="how-strip" aria-label="How we work">
      <div className="container">
        <ul className="how-strip-list">
          {howWeWork.steps.map((s) => (
            <li key={s.title}>
              <TrustIcon name={s.icon} size={18} /> {s.title}
            </li>
          ))}
        </ul>
        <Link href={HOW_IT_WORKS_PATH} className="head-link">
          {howWeWork.linkLabel} <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
