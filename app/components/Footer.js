import Link from 'next/link';
import { business, formatAddress, hoursRows } from '../lib/business';
import { AREAS_HUB_PATH, areaPath, featuredAreas } from '../lib/areas';
import { hasReviews, rating } from '../lib/social-proof';
import { Logo, Stars } from './icons';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo-link" aria-label="Quick Clean home">
            <Logo light />
          </Link>
          <p>Spotless homes and offices, guaranteed. Vetted pros, flat pricing, zero hassle.</p>
          {rating && (
            <div className="footer-rating">
              <Stars size={13} decorative /> {rating.value}/{rating.best} from{' '}
              {rating.count.toLocaleString()}+ customers
            </div>
          )}
          <address className="footer-address">
            {business.legalName}
            <br />
            {formatAddress()}
          </address>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <Link href="/services/residential-cleaning">Residential</Link>
          <Link href="/services/holiday-home-cleaning">Holiday home and Airbnb</Link>
          <Link href="/services/deep-cleaning">Deep cleaning</Link>
          <Link href="/services/move-in-move-out-cleaning">Move in / out</Link>
          <Link href="/services/office-commercial-cleaning">Office &amp; commercial</Link>

            <Link href="/services/carpet-upholstery-cleaning">
              Carpet &amp; Upholstery
            </Link>

            <Link href="/services/window-glass-cleaning">
              Window &amp; glass
              </Link>
              
          <Link href="/services">All services</Link>
        </div>

        <div className="footer-col">
          <h4>Areas we serve</h4>
          {featuredAreas()
            .slice(0, 8)
            .map((a) => (
              <Link href={areaPath(a.slug)} key={a.slug}>
                {a.name}
              </Link>
            ))}
          <Link href={AREAS_HUB_PATH}>All areas</Link>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link href="/about">About us</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/why-quick-clean">Why Quick Clean</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/guides">Cleaning guides</Link>
          <Link href="/contact">Contact</Link>
          {hasReviews && <Link href="/#reviews">Reviews</Link>}
          <Link href="/#faq">FAQ</Link>
        </div>

        <div className="footer-col footer-contact">
          <h4>Get in touch</h4>
          <a href={`tel:${business.telephone}`}>{business.telephoneDisplay}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <div className="footer-hours" aria-label="Opening hours">
            {hoursRows().map((r) => (
              <span key={r.days}>
                {r.days}: {r.hours}
              </span>
            ))}
          </div>
          <a href="#quote" className="btn btn-primary btn-sm">
            Get a free quote
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {year} {business.legalName}. All rights reserved.
        </span>
  </div> 
    </footer>
  );
}
