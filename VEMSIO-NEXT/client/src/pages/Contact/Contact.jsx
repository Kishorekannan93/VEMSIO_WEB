import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { published } from '../../data/services.js';
import { submitContactInquiry } from '../../services/contactService.js';
import './Contact.css';
import TestimonialRail from '../../components/TestimonialRail.jsx';

/* -------------------------------------------------------------------------- */
/*                                 Form State                                 */
/* -------------------------------------------------------------------------- */

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
  consent: false,
};

export function ContactForm() {
  const [form, setForm] = useState(initialFormState);
  const [status, setStatus] = useState({ kind: 'idle', message: '' });
  const [fieldErrors, setFieldErrors] = useState({});

  function update(event) {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setFieldErrors((current) => ({ ...current, [name]: '' }));
    if (status.kind !== 'idle') setStatus({ kind: 'idle', message: '' });
  }

  async function submit(event) {
    event.preventDefault();
    setStatus({ kind: 'loading', message: 'Submitting your enquiry…' });
    setFieldErrors({});
    try {
      const result = await submitContactInquiry(form);
      setStatus({ kind: 'success', message: `${result.message} Reference: ${result.reference}` });
      setForm(initialFormState);
    } catch (error) {
      setFieldErrors(
        Object.fromEntries((error.fields || []).map((item) => [item.field, item.message]))
      );
      const fallback = 'If the API is unavailable, email info@vemsio.com directly.';
      setStatus({
        kind: 'error',
        message: error.status
          ? `${error.message} ${fallback}`
          : `Unable to connect to the enquiry service. ${fallback}`,
      });
    }
  }

  const fieldError = (name) =>
    fieldErrors[name] && (
      <small id={`contact-${name}-error`} className="field-error">
        {fieldErrors[name]}
      </small>
    );
  const describeError = (name) => (fieldErrors[name] ? `contact-${name}-error` : undefined);

  return (
    <form onSubmit={submit}>
      <label htmlFor="contact-name">
        Name
        <input
          id="contact-name"
          name="name"
          value={form.name}
          onChange={update}
          autoComplete="name"
          required
          maxLength="100"
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={describeError('name')}
        />
        {fieldError('name')}
      </label>
      <label htmlFor="contact-email">
        Email
        <input
          id="contact-email"
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          autoComplete="email"
          required
          maxLength="254"
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={describeError('email')}
        />
        {fieldError('email')}
      </label>
      <label htmlFor="contact-phone">
        Mobile number
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={update}
          autoComplete="tel"
          required
          maxLength="30"
          aria-invalid={Boolean(fieldErrors.phone)}
          aria-describedby={describeError('phone')}
        />
        {fieldError('phone')}
      </label>
      <label htmlFor="contact-message">
        Comment or message
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={update}
          required
          minLength="10"
          maxLength="3000"
          rows="4"
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={describeError('message')}
        />
        {fieldError('message')}
      </label>
      <label className="consent-label">
        <input
          name="consent"
          type="checkbox"
          checked={form.consent}
          onChange={update}
          required
          aria-invalid={Boolean(fieldErrors.consent)}
        />
        I agree that VEMSIO may use these details to respond to my enquiry.
      </label>
      {fieldErrors.consent && <small className="field-error">{fieldErrors.consent}</small>}
      <button className="btn btn-primary" type="submit" disabled={status.kind === 'loading'}>
        {status.kind === 'loading' ? 'Submitting…' : 'Submit enquiry'}{' '}
        <span className="arrow">&#8599;</span>
      </button>
      <p className={`form-status ${status.kind}`} role="status" aria-live="polite">
        {status.message}
      </p>
      <p className="form-note">
        The site does not email or message you automatically. Your enquiry is saved only when
        MongoDB is configured and available.
      </p>
    </form>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Page Export                                 */
/* -------------------------------------------------------------------------- */

export default function Contact() {
  return (
    <article className="contact-page">
<section className="contact-main section">
        <div className="container contact-grid">
          <aside className="contact-details">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>
              Start a
              <br />
              <em>conversation.</em>
            </h2>
            <p className="contact-details-intro">
              Tell us what you are mapping, modelling or planning. The VEMSIO team can help clarify
              the next step.
            </p>
            <div className="contact-detail-list">
              <div className="contact-detail">
                <span className="contact-detail-icon">
                  <Mail size={17} />
                </span>
                <div>
                  <span>EMAIL</span>
                  {published.email.map((email) => (
                    <a key={email} href={`mailto:${email}`}>
                      {email}
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon">
                  <Phone size={17} />
                </span>
                <div>
                  <span>PHONE</span>
                  <a href="tel:+914447697335">
                    {published.phone}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon">
                  <MapPin size={17} />
                </span>
                <div>
                  <span>OFFICE</span>
                  <p>{published.address}</p>
                </div>
              </div>
            </div>
            <a
              className="contact-map-link"
              href="https://www.google.com/maps/search/?api=1&amp;query=5th+Floor+Gamma+Block+Alpha+City+SSPDL+Navalur+Chennai+Tamil+Nadu+600130"
              target="_blank"
              rel="noreferrer"
            >
              Open location in Maps <ArrowUpRight size={16} />
            </a>
          </aside>

          <div className="contact-form-wrap">
            <div className="contact-form-heading">
              <span className="eyebrow">MESSAGE VEMSIO</span>
              <h2>
                What are you
                <br />
                working on?
              </h2>
              <p>
                Your enquiry is submitted to the VEMSIO API and stored only when MongoDB is
                configured. If submissions are unavailable, the form will tell you.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="contact-location">
        <div className="container contact-location-grid">
          <div className="contact-location-copy">
            <span className="eyebrow">NAVALUR / CHENNAI</span>
            <h2>
              Good work begins
              <br />
              with a <em>clear point.</em>
            </h2>
            <p>{published.address}</p>
            <a
              className="btn btn-outline"
              href="https://www.google.com/maps/search/?api=1&amp;query=5th+Floor+Gamma+Block+Alpha+City+SSPDL+Navalur+Chennai+Tamil+Nadu+600130"
              target="_blank"
              rel="noreferrer"
            >
              Directions to the area <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="contact-map-art">
            <iframe
              className="contact-map-desktop"
              title="Map showing VEMSIO Mapping Solutions in Alpha City, Navalur, Chennai"
              src="https://www.google.com/maps?q=5th+Floor+Gamma+Block+Alpha+City+SSPDL+Navalur+Chennai+Tamil+Nadu+600130&amp;output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <iframe
              className="contact-map-mobile"
              title="Responsive street map of VEMSIO Mapping Solutions in Navalur, Chennai"
              src="https://www.openstreetmap.org/export/embed.html?bbox=80.218%2C12.825%2C80.24%2C12.847&amp;layer=mapnik&amp;marker=12.835742%2C80.22893"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="contact-map-mobile-visual" role="img" aria-label="Illustrated full-width location map of Alpha City, Navalur, Chennai">
              <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="600" height="400" fill="#eeeede" />
                <path d="M468 -20 C430 50 493 86 458 145 S475 250 444 420 L620 420 L620 -20Z" fill="#9dd8d7" />
                <path d="M0 70 C100 40 152 92 247 68 S370 82 470 45" fill="none" stroke="#d6d5c8" strokeWidth="18" />
                <path d="M-20 305 C80 250 142 332 234 272 S363 263 470 207" fill="none" stroke="#d6d5c8" strokeWidth="20" />
                <path d="M75 -20 C105 65 80 115 130 177 S161 300 190 420" fill="none" stroke="#d6d5c8" strokeWidth="22" />
                <path d="M315 -20 C280 68 344 116 306 176 S341 303 320 420" fill="none" stroke="#c5c1a9" strokeWidth="30" />
                <path d="M315 -20 C280 68 344 116 306 176 S341 303 320 420" fill="none" stroke="#fffdf3" strokeWidth="22" />
                <g fill="#d9e5d0" stroke="#c7d5c2" strokeWidth="2">
                  <path d="M20 120h62v45H20zM160 105h70v48h-70zM235 105h48v43h-48zM18 195h85v42H18zM188 194h78v47h-78zM365 100h57v57h-57zM363 295h70v52h-70zM30 350h80v35H30z" />
                  <path d="M210 20h55v34h-55zM350 20h64v39h-64zM215 326h67v38h-67zM115 270h56v42h-56z" />
                </g>
                <g fill="none" stroke="#fffdf7" strokeWidth="7" strokeLinecap="round">
                  <path d="M-10 130L460 112M-10 185L455 164M-10 250L450 224M-10 350L445 320" />
                  <path d="M47 -10L218 410M122 -10L276 410M240 -10L367 410M400 -10L425 410" />
                </g>
                <g fill="none" stroke="#d7cbaa" strokeWidth="2">
                  <path d="M-10 130L460 112M-10 185L455 164M-10 250L450 224M-10 350L445 320" />
                  <path d="M47 -10L218 410M122 -10L276 410M240 -10L367 410M400 -10L425 410" />
                </g>
                <g transform="translate(310 195)">
                  <circle r="29" fill="#08783c" opacity=".16" />
                  <path d="M0 22C-7 11-17 2-17-9a17 17 0 1 1 34 0c0 11-10 20-17 31Z" fill="#c94135" stroke="#fff" strokeWidth="4" />
                  <circle cy="-9" r="6" fill="#fff" />
                </g>
                <text x="350" y="195" fill="#163629" fontFamily="Arial,sans-serif" fontSize="15" fontWeight="700">VEMSIO · ALPHA CITY</text>
                <text x="67" y="282" fill="#65766c" fontFamily="Arial,sans-serif" fontSize="12" fontWeight="700" transform="rotate(-12 67 282)">NAVALUR MAIN ROAD</text>
                <text x="474" y="260" fill="#386c70" fontFamily="Arial,sans-serif" fontSize="12" fontWeight="700" transform="rotate(-82 474 260)">BACKWATER</text>
                <text x="27" y="28" fill="#738075" fontFamily="monospace" fontSize="10" letterSpacing="2">12.835742° N · 80.228930° E</text>
              </svg>
            </div>
            <span className="contact-map-caption">ALPHA CITY / NAVALUR / CHENNAI</span>
          </div>
        </div>
      </section>

      <TestimonialRail context='contact page visitors' />
    </article>
  );
}
