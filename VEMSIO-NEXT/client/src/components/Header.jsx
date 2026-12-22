import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/services.js';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const mobileButton = useRef(null);
  const servicesButton = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);
      if (mobileOpen || currentY < 80) setHidden(false);
      else if (currentY > lastScrollY.current + 8) setHidden(true);
      else if (currentY < lastScrollY.current - 8) setHidden(false);
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (mobileOpen) mobileButton.current?.focus();
      if (servicesOpen) servicesButton.current?.focus();
      setMobileOpen(false);
      setServicesOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, servicesOpen]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Vemsio home">
          <img src="/images/logo.png" alt="VEMSIO Mapping Solutions" />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/services/">Services</NavLink>
          <NavLink to="/about/">About</NavLink>
          <NavLink to="/products/">Products</NavLink>
          <NavLink to="/contact/">Contact</NavLink>
          <div className="services-menu">
            <button
              ref={servicesButton}
              type="button"
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              aria-controls="services-dropdown"
              onClick={() => setServicesOpen((value) => !value)}
            >
              Capabilities <span>&#8964;</span>
            </button>
            {servicesOpen && (
              <div className="services-dropdown" id="services-dropdown">
                {services.map((service) => (
                  <Link key={service.path} to={service.path}>
                    {service.name}
                    <span>&#8599;</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <Link className="header-cta" to="/contact/">
          Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
        </Link>

        <button
          ref={mobileButton}
          type="button"
          className="menu-toggle"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((value) => !value)}
        >
          <i />
          <i />
        </button>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/services/">Services overview</NavLink>
          <NavLink to="/about/">About</NavLink>
          <NavLink to="/products/">Products</NavLink>
          <NavLink to="/contact/">Contact</NavLink>
          {services.map((service) => (
            <NavLink key={service.path} to={service.path}>
              {service.name}
            </NavLink>
          ))}
          <Link className="mobile-nav-cta" to="/contact/">Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </nav>
      )}
    </header>
  );
}
