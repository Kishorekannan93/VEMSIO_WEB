import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { published, services } from '../data/services.js';

const directionsUrl = 'https://www.google.com/maps/search/?api=1&query=5th+Floor+Gamma+Block+Alpha+City+SSPDL+Navalur+Chennai+Tamil+Nadu+600130';

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container footer-container">
        <div className="footer-lead">
          <Link className="brand footer-brand" to="/" aria-label="VEMSIO home">
            <img src="/images/logo.png" alt="VEMSIO Mapping Solutions" />
          </Link>
          <p className="footer-manifesto">Spatial information prepared with care for real project decisions.</p>
        </div>

        <div className="footer-grid">
          <section className="footer-brand-column" aria-label="About VEMSIO">
            <span className="foot-label">VEMSIO MAPPING SOLUTIONS</span>
            <p className="footer-copy">{published.motto}</p>
            {published.email.map((email) => (
              <a className="footer-email" key={email} href={`mailto:${email}`}>
                {email}<ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </section>

          <nav className="footer-nav-column" aria-label="Explore VEMSIO">
            <span className="foot-label">EXPLORE</span>
            <Link to="/about/">About</Link>
            <Link to="/services/">Services</Link>
            <Link to="/products/">Products</Link>
            <Link to="/contact/">Contact</Link>
          </nav>

          <nav className="footer-nav-column footer-capabilities" aria-label="Mapping services">
            <span className="foot-label">CAPABILITIES</span>
            {services.map((service) => <Link key={service.path} to={service.path}>{service.name}</Link>)}
          </nav>

          <section className="footer-contact-column" aria-label="Contact information">
            <span className="foot-label">CONTACT &amp; LOCATION</span>
            <a className="footer-phone" href={`tel:${published.phone.replaceAll(' ', '')}`}>{published.phone}<ArrowUpRight size={15} aria-hidden="true" /></a>
            <p>{published.address}</p>
            <a className="footer-contact-link" href={directionsUrl} target="_blank" rel="noreferrer">
              Directions <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </section>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VEMSIO Mapping Solutions</span>
          <span>Chennai, India</span>
          <button className="footer-cookie-settings" type="button" onClick={() => window.dispatchEvent(new Event('vemsio:open-cookie-settings'))}>Cookie settings</button>
          <Link to="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
