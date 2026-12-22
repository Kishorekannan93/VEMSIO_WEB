import { useEffect, useState } from 'react';
import { ArrowUpRight, Bot, ChevronRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import './FloatingSupport.css';

const whatsappUrl = 'https://wa.me/914447697335?text=Hello%20VEMSIO%2C%20I%27d%20like%20to%20discuss%20a%20project.';

export default function FloatingSupport() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <aside className="floating-support" aria-label="VEMSIO help and WhatsApp">
      {open && (
        <section className="support-panel" id="vemsio-support-panel" aria-label="VEMSIO project guide">
          <div className="support-panel-head">
            <span className="support-bot-face" aria-hidden="true"><Bot size={22} /></span>
            <div><b>VEMSIO project guide</b><span>Here to point you in the right direction</span></div>
            <button className="support-close" type="button" aria-label="Close help panel" onClick={() => setOpen(false)}><X size={18} /></button>
          </div>
          <p>What are you looking to explore?</p>
          <nav className="support-quick-links" aria-label="Helpful pages">
            <Link to="/services/" onClick={() => setOpen(false)}>Mapping services <ChevronRight size={16} /></Link>
            <Link to="/products/" onClick={() => setOpen(false)}>Products and outputs <ChevronRight size={16} /></Link>
            <Link to="/contact/" onClick={() => setOpen(false)}>Talk about a project <ChevronRight size={16} /></Link>
          </nav>
          <a className="support-whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer">
            <span className="whatsapp-mark" aria-hidden="true">W</span> Continue on WhatsApp <ArrowUpRight size={15} />
          </a>
          <small>This guide shares site links. WhatsApp opens a separate conversation.</small>
        </section>
      )}
      <a className="whatsapp-fab" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Contact VEMSIO on WhatsApp" title="Chat with VEMSIO on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2a12.4 12.4 0 0 0-10.6 18.8L4 28l6.2-1.6A12.4 12.4 0 1 0 16 3.2Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M11.2 9.8c-.4-.9-.8-.9-1.2-.9h-1c-.3 0-.8.1-1.1.6-.4.5-1.5 1.5-1.5 3.7s1.5 4.2 1.7 4.5c.2.3 2.9 4.6 7.1 6.2 3.5 1.3 4.2 1 5 .9.8-.1 2.5-1 2.8-2 .4-1 .4-1.8.2-2-.2-.2-.5-.3-1-.5l-2.9-1.4c-.4-.1-.7-.2-1 .3-.3.5-1.1 1.4-1.4 1.7-.3.3-.5.4-1 .1-.5-.2-2-.7-3.8-2.3-1.4-1.2-2.3-2.7-2.6-3.2-.3-.5 0-.7.2-.9l.7-.8c.2-.3.3-.5.5-.8.1-.3 0-.6-.1-.8l-1.3-3.1Z" fill="currentColor" transform="translate(3 2) scale(.8)"/></svg>
      </a>
      <button className={`support-fab ${open ? 'is-open' : ''}`} type="button" aria-label={open ? 'Close VEMSIO help' : 'Open VEMSIO help'} aria-expanded={open} aria-controls="vemsio-support-panel" onClick={() => setOpen((value) => !value)}>
        {open ? <X size={21} /> : <><Bot size={22} /><i aria-hidden="true" /></>}
      </button>
    </aside>
  );
}