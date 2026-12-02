import { notFound } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import StickyCta from '../../components/StickyCta';
import Animations from '../../components/Animations';
import Breadcrumbs from '../../components/Breadcrumbs';
import ServiceCard from '../../components/ServiceCard';
import QuoteSection from '../../components/QuoteSection';
import GuideCards from '../../components/GuideCards';
import GoogleReviews from '../../components/GoogleReviews';
import AreasServed from '../../components/AreasServed';
import { WhyUs, HowItWorks, Reviews } from '../../components/Sections';
import { ArrowRight, Check, ServiceIcon } from '../../components/icons';
import { business, services, getService, currency, SITE_URL } from '../../lib/business';
import { getServiceContent } from '../../lib/services-content';
import { servicePageGraph } from '../../lib/jsonld';
import JsonLd from '../../components/seo/JsonLd';
import { guidesForService } from '../../lib/guides';
import { HowStrip } from '../../components/TrustSections';
import { PricingMatrix } from '../../components/PricingTable';
import { WhatsApp } from '../../components/icons';
import { WHATSAPP_CHAT_URL } from '../../lib/business';

// Pre-render one static page per service at build time.
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const svc = getService(slug);
  const content = getServiceContent(slug);
  if (!svc || !content) return {};

  const url = `${SITE_URL}/services/${slug}`;
  const title = `${svc.name} in ${business.address.city} | ${business.name}`;
  const description = content.metaDescription;

  // The per-service social image comes from ./opengraph-image.js (file
  // convention), which Next wires into both og:image and twitter:image.
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: 'en-AE',
      siteName: business.name,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const svc = getService(slug);
  const content = getServiceContent(slug);
  if (!svc || !content) notFound();

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);
  const guideList = guidesForService(slug).slice(0, 3);

  return (
    <>
      <JsonLd data={servicePageGraph(slug)} />
      <Header />
      <main>
        {/* Hero */}
        <section className="svc-hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container svc-hero-grid">
            <div className="svc-hero-copy">
              <Breadcrumbs
                items={[
                  { name: 'Home', href: '/' },
                  { name: 'Services', href: '/services' },
                  { name: svc.title, href: `/services/${slug}` },
                ]}
              />
              <span className="svc-badge">
                <ServiceIcon name={svc.icon} size={16} /> {content.serviceType}
              </span>
              <h1>
                {svc.name} in {business.address.city}
              </h1>
              <p className="section-lead">{content.subhead}</p>
              <div className="subpage-hero-cta">
                <a href="#quote" className="btn btn-primary btn-lg">
                  Get a free quote <ArrowRight />
                </a>
                <a href={WHATSAPP_CHAT_URL} className="btn btn-whatsapp btn-lg" target="_blank" rel="noopener noreferrer">
                  <WhatsApp size={19} /> WhatsApp Us
                </a>
                <a href={`tel:${business.telephone}`} className="btn btn-ghost btn-lg">
                  Call {business.telephoneDisplay}
                </a>
              </div>
              <ul className="hero-trust">
                <li>
                  <Check /> 100% Spotless Guarantee
                </li>
                <li>
                  <Check /> Insured &amp; bonded pros
                </li>
                <li>
                  <Check /> No contracts
                </li>
              </ul>
            </div>

            <aside className="svc-hero-card">
              <div className="svc-facts">
                <div className="svc-fact">
                  <span>Price</span>
                  <strong>{svc.price ? `Starting from ${currency.format(svc.price)}` : 'Custom quote'}</strong>
                </div>
                <div className="svc-fact">
                  <span>Availability</span>
                  <strong>{content.turnaround}</strong>
                </div>
                <div className="svc-fact">
                  <span>Supplies</span>
                  <strong>Eco-friendly, included</strong>
                </div>
                <div className="svc-fact">
                  <span>Guarantee</span>
                  <strong>Free re-clean in 24h</strong>
                </div>
              </div>
              <a href="#quote" className="btn btn-primary btn-block btn-lg">
                Book this service <ArrowRight />
              </a>
              <p className="qc-note">Flat price confirmed before you pay. Cancel free anytime.</p>
            </aside>
          </div>
        </section>

        {/* How we work strip */}
        <HowStrip />

        {/* Intro + what's included */}
        <section className="section svc-includes">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">What you get</span>
              <h2>What&apos;s Included in Our {svc.name} Service in Dubai?</h2>
              <p className="section-lead">{content.intro}</p>
            </div>
            <ul className="includes-grid">
              {content.includes.map((item) => (
                <li className="include-item reveal" key={item}>
                  <Check size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="ideal-for reveal">
              <span className="ideal-label">Ideal for:</span>
              <div className="chips">
                {content.idealFor.map((c) => (
                  <span className="chip" key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Price table, for services sold on the three plans */}
        {content.showPriceTable && (
          <section className="section price-by-size" id="prices">
            <div className="container">
              <div className="section-head reveal">
                <span className="kicker">Prices</span>
                <h2>{svc.name} Prices in Dubai by Unit Type</h2>
                <p className="section-lead">{content.priceTableLead}</p>
              </div>
              <div className="reveal">
                <PricingMatrix caption={`${svc.name} prices in Dubai by plan and unit type, in ${currency.code}`} />
              </div>
            </div>
          </section>
        )}

        <WhyUs />
        <HowItWorks />
        <Reviews />
        <GoogleReviews />

        {/* Service-specific FAQ */}
        <section className="section faq" id="faq">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">{svc.title} FAQ</span>
              <h2>Frequently Asked Questions About {svc.name} in Dubai</h2>
            </div>
            <div className="faq-list">
              {content.faqs.map((f) => (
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

        {/* Guides that cover this service */}
        {guideList.length > 0 && (
          <section className="section services">
            <div className="container">
              <div className="section-head reveal">
                <span className="kicker">Guides</span>
                <h2>Guides About {svc.name}</h2>
              </div>
              <GuideCards list={guideList} />
            </div>
          </section>
        )}

        {/* Related services */}
        <section className="section services related">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">More services</span>
              <h2>Explore Our Other Cleaning Services in Dubai</h2>
            </div>
            <div className="services-grid">
              {related.map((s) => (
                <ServiceCard s={s} key={s.slug} />
              ))}
            </div>
          </div>
        </section>

        <AreasServed />
        <QuoteSection />
      </main>
      <Footer />
      <StickyCta />
      <Animations />
    </>
  );
}
