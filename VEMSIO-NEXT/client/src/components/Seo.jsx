import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { services } from '../data/services.js';

const pages = {
  '/': {
    title: 'VEMSIO Mapping Solutions | Geospatial Services',
    description:
      'Geospatial mapping and spatial data services for imagery, LiDAR, 3D modelling, GIS and BIM.',
  },
  '/about/': {
    title: 'About VEMSIO | Mapping Solutions',
    description: 'Learn about VEMSIO Mapping Solutions and its geospatial services.',
  },
  '/services/': {
    title: 'Geospatial Services | VEMSIO Mapping Solutions',
    description:
      'Explore VEMSIO photogrammetry, LiDAR, TLS/MLS, 3D modelling, GIS and BIM/CAD services.',
  },
  '/products/': {
    title: 'Geospatial Deliverables | VEMSIO Mapping Solutions',
    description: 'Explore the output types described across VEMSIO geospatial services.',
  },
  '/contact/': {
    title: 'Contact VEMSIO Mapping Solutions',
    description: 'Contact VEMSIO in Chennai about mapping and geospatial services.',
  },
};

function upsertMeta(attribute, key, content) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const service = services.find((item) => item.path === pathname);
    const meta = service
      ? { title: `${service.name} | VEMSIO Mapping Solutions`, description: service.summary }
      : pages[pathname] || {
          title: 'Page not found | VEMSIO Mapping Solutions',
          description: 'The requested VEMSIO page could not be found.',
        };

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', `https://www.vemsio.com${pathname}`);
    upsertMeta('name', 'twitter:card', 'summary_large_image');

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://www.vemsio.com${pathname}`;
  }, [pathname]);

  return null;
}
