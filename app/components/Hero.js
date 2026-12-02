import { rating } from '../lib/social-proof';
import { WHATSAPP_CHAT_URL } from '../lib/business';
import { hero } from '../lib/trust';
import { ArrowRight, Check, ShieldCheck, Stars, WhatsApp } from './icons';
import PriceCalculator from './PriceCalculator';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow reveal-hero">
            {rating ? (
              <>
                <Stars size={13} decorative /> Rated {rating.value}/{rating.best} by{' '}
                {rating.count.toLocaleString()}+ customers
              </>
            ) : (
              <>
                <ShieldCheck size={13} /> 100% Spotless Guarantee · Insured &amp; bonded
              </>
            )}
          </span>
          <h1 className="hero-title">
            <span className="reveal-hero-line">
              Professional House Cleaning Services in Dubai
            </span>
          </h1>
          <p className="hero-sub reveal-hero">{hero.sub}</p>
          <div className="hero-cta reveal-hero">
            <a href="#quote" className="btn btn-primary btn-lg">
              {hero.primaryCta} <ArrowRight />
            </a>
            <a href={WHATSAPP_CHAT_URL} className="btn btn-whatsapp btn-lg" target="_blank" rel="noopener noreferrer">
              <WhatsApp size={19} /> {hero.whatsappCta}
            </a>
          </div>
          {/* Trust bar */}
          <ul className="trust-pills reveal-hero" id="trust" aria-label="Why customers choose Quick Clean">
            {hero.pills.map((pill) => (
              <li key={pill}>
                <Check size={14} /> {pill}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-card reveal-hero">
          <PriceCalculator />
        </div>
      </div>
    </section>
  );
}
