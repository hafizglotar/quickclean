import Header from '../components/Header';
import Footer from '../components/Footer';
import StickyCta from '../components/StickyCta';
import Animations from '../components/Animations';
import Breadcrumbs from '../components/Breadcrumbs';
import QuoteSection from '../components/QuoteSection';
import JsonLd from '../components/seo/JsonLd';
import { ArrowRight, TrustIcon, WhatsApp } from '../components/icons';
import { brandedTitle, business, shareImages, SITE_URL, WHATSAPP_CHAT_URL } from '../lib/business';
import { HOW_IT_WORKS_PATH, hero, howItWorksPage as page, howWeWork } from '../lib/trust';
import { howItWorksPageGraph } from '../lib/jsonld';

const url = `${SITE_URL}${HOW_IT_WORKS_PATH}`;
const title = brandedTitle(page.metaTitle);

export const metadata = {
  title: { absolute: title },
  description: page.metaDescription,
  alternates: { canonical: url },
  openGraph: { title, description: page.metaDescription, url, type: 'website', locale: 'en-AE', siteName: business.name, images: shareImages },
  twitter: { card: 'summary_large_image', title, description: page.metaDescription, images: shareImages },
};

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={howItWorksPageGraph()} />
      <Header />
      <main>
        <section className="subpage-hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'How it works', href: HOW_IT_WORKS_PATH },
              ]}
            />
            <span className="kicker">How it works</span>
            <h1>{page.title}</h1>
            <p className="section-lead">{page.lead}</p>
            <div className="subpage-hero-cta">
              <a href="#quote" className="btn btn-primary btn-lg">
                {hero.primaryCta} <ArrowRight />
              </a>
              <a href={WHATSAPP_CHAT_URL} className="btn btn-whatsapp btn-lg" target="_blank" rel="noopener noreferrer">
                <WhatsApp size={19} /> {hero.whatsappCta}
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <ol className="long-steps">
              {howWeWork.steps.map((s, i) => (
                <li className="long-step reveal" key={s.title}>
                  <div className="long-step-head">
                    <span className="timeline-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="trust-ic" aria-hidden="true">
                      <TrustIcon name={s.icon} />
                    </span>
                    <h2>{s.title}</h2>
                  </div>
                  <div className="prose">
                    {s.long.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section on-the-day">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">On the day</span>
              <h2>{page.onTheDay.heading}</h2>
              <p className="section-lead">{page.onTheDay.intro}</p>
            </div>
            <ol className="day-list reveal">
              {page.onTheDay.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section faq" id="faq">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">FAQ</span>
              <h2>Questions About How We Work</h2>
            </div>
            <div className="faq-list">
              {page.faqs.map((f) => (
                <details className="faq-item" key={f.q}>
                  <summary>
                    {f.q}
                    <span className="faq-icon" aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <QuoteSection />
      </main>
      <Footer />
      <StickyCta />
      <Animations />
    </>
  );
}
