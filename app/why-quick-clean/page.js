import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StickyCta from '../components/StickyCta';
import Animations from '../components/Animations';
import Breadcrumbs from '../components/Breadcrumbs';
import QuoteSection from '../components/QuoteSection';
import JsonLd from '../components/seo/JsonLd';
import { ArrowRight, TrustIcon, WhatsApp } from '../components/icons';
import { brandedTitle, business, shareImages, SITE_URL, WHATSAPP_CHAT_URL } from '../lib/business';
import { HOW_IT_WORKS_PATH, WHY_PATH, hero, howWeWork, whyPage as page, whySetsApart } from '../lib/trust';
import { whyPageGraph } from '../lib/jsonld';

const url = `${SITE_URL}${WHY_PATH}`;
const title = brandedTitle(page.metaTitle);

export const metadata = {
  title: { absolute: title },
  description: page.metaDescription,
  alternates: { canonical: url },
  openGraph: { title, description: page.metaDescription, url, type: 'website', locale: 'en-AE', siteName: business.name, images: shareImages },
  twitter: { card: 'summary_large_image', title, description: page.metaDescription, images: shareImages },
};

export default function WhyQuickCleanPage() {
  return (
    <>
      <JsonLd data={whyPageGraph()} />
      <Header />
      <main>
        <section className="subpage-hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container">
            <Breadcrumbs
              items={[
                { name: 'Home', href: '/' },
                { name: 'Why Quick Clean', href: WHY_PATH },
              ]}
            />
            <span className="kicker">Why us</span>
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
            <div className="long-steps">
              {whySetsApart.features.map((f) => (
                <article className="long-step reveal" key={f.title}>
                  <div className="long-step-head">
                    <span className="trust-ic" aria-hidden="true">
                      <TrustIcon name={f.icon} />
                    </span>
                    <h2>{f.title}</h2>
                  </div>
                  <div className="prose">
                    {f.long.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {f.examples && (
                      <>
                        <h3 className="wishlist-title">{page.wishlistHeading}</h3>
                        <ul className="wishlist">
                          {f.examples.map((e) => (
                            <li key={e}>{e}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <p className="guides-all reveal">
              <Link href={HOW_IT_WORKS_PATH} className="btn btn-ghost">
                {howWeWork.linkLabel} <ArrowRight />
              </Link>
            </p>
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
