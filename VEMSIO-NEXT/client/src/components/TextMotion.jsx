import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const revealSelectors = [
  'h1', '.products-hero-copy', '.products-hero-preview', '.product-section-heading',
  '.deliverable', '.product-gallery-slide', '.product-gallery-controls', '.services-hero-grid', '.capability-index-heading', '.capability-row',
  '.service-hero-grid', '.service-overview-grid', '.service-method-grid', '.service-step',
  '.service-related', '.contact-details', '.contact-form-wrap', '.contact-location-copy',
  '.contact-map-art', '.about-video-hero-copy', '.about-story-slider-heading', '.about-story-slide',
  '.about-principle-row', '.about-service-card', '.about-team-empty', '.cta-band',
  '.footer-lead', '.footer-grid', '.footer-bottom',
].join(', ');

export default function TextMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    const roots = [document.querySelector('#main'), document.querySelector('#site-footer')].filter(Boolean);
    if (!roots.length) return undefined;
    const revealAll = () => roots.forEach((root) => root.querySelectorAll(revealSelectors).forEach((element) => element.classList.add('vemsio-text-visible')));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      roots.forEach((root) => root.querySelectorAll(revealSelectors).forEach((element) => element.classList.add('vemsio-text-visible')));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('vemsio-text-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px 16% 0px' });
    const track = (element) => {
      if (!element.matches?.(revealSelectors) || element.classList.contains('vemsio-text-observed')) return;
      element.classList.add('vemsio-text-observed');
      const rect = element.getBoundingClientRect();
      if (rect.bottom > -80 && rect.top < window.innerHeight * 1.35) observer.observe(element);
      else element.classList.add('vemsio-text-visible');
    };
    const observe = (scope) => {
      if (scope.nodeType !== Node.ELEMENT_NODE) return;
      track(scope);
      scope.querySelectorAll?.(revealSelectors).forEach(track);
    };
    roots.forEach(observe);
    const mutations = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach(observe)));
    roots.forEach((root) => mutations.observe(root, { childList: true, subtree: true }));
    const safetyTimer = window.setTimeout(revealAll, 1400);
    return () => { window.clearTimeout(safetyTimer); mutations.disconnect(); observer.disconnect(); };
  }, [pathname]);
  return null;
}
