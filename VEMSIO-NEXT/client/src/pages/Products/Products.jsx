import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { A11y, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import CTA from '../../components/CTA.jsx';
import './Products.css';
import { photoArchive } from './photoArchive.js';

/* -------------------------------------------------------------------------- */
/*                                 Page Data                                  */
/* -------------------------------------------------------------------------- */

const outputs = [
  {
    service: 'Photogrammetry',
    title: 'Orthophotos & orthomosaics',
    text: 'Aerial triangulation, stereo compilation and elevation products from aerial, satellite and UAV imagery.',
    href: '/photogrammetry/',
    image: '/images/photogrammetry-illustrative.jpg',
    note: 'Illustrative visualization',
  },
  {
    service: 'LiDAR',
    title: 'Classified point clouds',
    text: 'LiDAR processing, bare-earth surfaces, feature extraction and breakline work described in the service overview.',
    href: '/lidar-processing/',
    image: '/images/lidar-illustrative.jpg',
    note: 'Illustrative visualization',
  },
  {
    service: 'TLS / MLS',
    title: 'High-resolution 3D data',
    text: 'Mobile and terrestrial scanning data prepared for mapping, classification and 3D representation.',
    href: '/tlsmls/',
    image: '/images/tls-illustrative.jpg',
    note: 'Illustrative visualization',
  },
  {
    service: '3D Modeling',
    title: 'Reality models & meshes',
    text: '3D models and spatial information for GIS/CAD workflows and 3D city model integration.',
    href: '/3d-modeling/',
    image: '/images/building-elevation.jpg',
    note: 'Supplied technical visual',
  },
  {
    service: 'GIS',
    title: 'Digital vector extraction',
    text: 'Vector data prepared to ASPRS or client specifications using project-specific procedures.',
    href: '/gis/',
    image: '/images/spatial-plan.jpg',
    note: 'Supplied technical visual',
  },
  {
    service: 'BIM / CAD',
    title: 'As-built BIM & CAD models',
    text: 'Building documentation for survey, construction, architecture and engineering workflows.',
    href: '/bimcad/',
    image: '/images/road-design-map.jpg',
    note: 'Supplied technical visual',
  },
];

/* -------------------------------------------------------------------------- */
/*                               1. Hero Section                              */
/* -------------------------------------------------------------------------- */

function ProductsHero() {
  return (
    <section className="products-hero">
      <div className="container products-hero-grid">
        <div className="products-hero-copy">
          <div className="service-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Products</span>
          </div>
          <span className="eyebrow">VEMSIO / DELIVERABLES</span>
          <h1>
            Spatial outputs,
            <br />
            <em>made useful.</em>
          </h1>
          <p className="lead">Explore how aerial imagery, LiDAR, scanning and built-environment data become maps, models and clear spatial outputs for the real work ahead.</p>
          <Link className="btn btn-primary" to="/services/">
            Explore services <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="products-hero-preview">
          <img
            src="/images/building-elevation.jpg"
            alt="Supplied building elevation drawing with measured dimensions"
          />
          <div>
            <span>SUPPLIED TECHNICAL VISUAL</span>
            <span>VEMSIO MAPPING SOLUTIONS</span>
          </div>
        </div>
      </div>
      <div className="products-hero-foot">
        <span>SERVICE OUTPUTS</span>
        <span>06 / PUBLISHED SERVICE AREAS</span>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
function ImageMosaic() {
  const [active, setActive] = useState(-1);
  const items = photoArchive;
  useEffect(() => {
    if (active < 0) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActive(-1);
      if (event.key === 'ArrowRight') setActive((index) => (index + 1) % items.length);
      if (event.key === 'ArrowLeft') setActive((index) => (index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, items.length]);
  return (
    <section className="product-mosaic-section section">
      <div className="container">
        <header className="product-mosaic-heading">
          <div><span className="eyebrow">THE SPATIAL ARCHIVE / 50 PHOTOGRAPHS</span><h2>Many details.<br /><em>One wider picture.</em></h2></div>
          <p>Explore a curated online collection of aerial sites, urban infrastructure and construction in progress. Open any photograph for a closer look.</p>
        </header>
        <div className="product-mosaic" aria-label="50-image geospatial photo collage">
          {items.map((item, index) => (
            <button className={`product-mosaic-item mosaic-shape-${index % 9}`} type="button" key={item.src} onClick={() => setActive(index)} aria-label={`Open ${item.label}`}>
              <img src={item.src} alt={item.label} loading="lazy" decoding="async" /><span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
      {active >= 0 && (
        <div className="mosaic-lightbox" role="dialog" aria-modal="true" aria-label="Expanded gallery image" onClick={() => setActive(-1)}>
          <button className="mosaic-close" type="button" aria-label="Close image" onClick={() => setActive(-1)}>×</button>
          <button className="mosaic-previous" type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setActive((active - 1 + items.length) % items.length); }}>‹</button>
          <figure onClick={(event) => event.stopPropagation()}><img src={items[active].src} alt={items[active].label} /><figcaption><span><a href={items[active].href} target="_blank" rel="noreferrer">Photo: {items[active].credit}</a> | {items[active].label}</span><span>{String(active + 1).padStart(2, '0')} / {items.length}</span></figcaption></figure>
          <button className="mosaic-next" type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setActive((active + 1) % items.length); }}>›</button>
        </div>
      )}
    </section>
  );
}
/*                           2. Deliverables List                             */
/* -------------------------------------------------------------------------- */

function DeliverablesSection() {
  const galleryImages = [
    '/images/gallery-aerial-construction.jpg', '/images/gallery-urban-survey.jpg',
    '/images/gallery-site-detail.jpg', '/images/building-elevation.jpg',
    '/images/spatial-plan.jpg', '/images/road-design-map.jpg',
  ];
  const imageCredits = [
    'Aerial construction survey · Guillherme Schneider / Unsplash',
    'Urban site overview · Eduard Delputte / Unsplash',
    'Construction detail · Justin Biv / Unsplash',
    'Illustrative VEMSIO building elevation', 'Supplied spatial plan illustration',
    'Supplied road design illustration',
  ];
  const imageSources = [
    'https://unsplash.com/photos/aerial-photography-of-construction-site-CJK1s0Cd0fU',
    'https://unsplash.com/photos/aerial-view-of-construction-site-between-buildings-shCuG0EOZnE',
    'https://unsplash.com/photos/construction-site-with-heavy-machinery-and-debris-NRMB6Omz46c',
  ];
  return (
    <section className="product-section section">
      <div className="container">
        <header className="product-section-heading">
          <div>
            <span className="eyebrow">WHAT CAN BE DELIVERED</span>
            <h2>From captured data<br /><em>to usable outputs.</em></h2>
          </div>
          <p className="lead">
            Explore six connected service areas, from aerial imagery and point clouds to measured
            buildings and mapped assets. Each output is prepared around the project data,
            specifications and decisions it needs to support.
          </p>
        </header>
        <div className="product-gallery" aria-label="Geospatial work and output gallery">
          <Swiper modules={[A11y, Navigation]} slidesPerView={1} spaceBetween={20} loop speed={720}
            navigation={{ prevEl: '.gallery-prev', nextEl: '.gallery-next' }}
            a11y={{ enabled: true, prevSlideMessage: 'Previous gallery image', nextSlideMessage: 'Next gallery image' }}
            breakpoints={{ 760: { slidesPerView: 1, spaceBetween: 0 } }}>
            {outputs.map((item, index) => (
              <SwiperSlide key={item.service}>
                <article className="product-gallery-slide">
                  <div className="product-gallery-photo">
                    <img src={galleryImages[index]} alt={`${item.service}: ${item.title}`} loading={index === 0 ? 'eager' : 'lazy'} />
                    <span className="gallery-photo-label">FIELD NOTE / 0{index + 1}</span>
                    {index < imageSources.length ? (
                      <a className="gallery-image-credit" href={imageSources[index]} target="_blank" rel="noreferrer">{imageCredits[index]}</a>
                    ) : <span className="gallery-image-credit">{imageCredits[index]}</span>}
                  </div>
                  <div className="product-gallery-caption">
                    <span className="deliverable-index">0{index + 1} / {item.service}</span>
                    <h3>{item.title}</h3><p>{item.text}</p>
                    <Link to={item.href} aria-label={`View ${item.service} details`}>Explore this capability <ArrowRight size={17} /></Link>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="product-gallery-controls">
            <button className="gallery-prev" type="button" aria-label="Previous image"><ArrowLeft size={19} /></button>
            <span>DRAG OR SWIPE TO EXPLORE / 06</span>
            <button className="gallery-next" type="button" aria-label="Next image"><ArrowRight size={19} /></button>
          </div>
        </div>
        <p className="source-note">The first three photographs are editorial images from Unsplash, credited above and used under its Unsplash License. These images illustrate geospatial contexts and are not VEMSIO client projects. Other images are supplied service illustrations.</p>
      </div>
    </section>
  );
}
/*                                Page Export                                 */
/* -------------------------------------------------------------------------- */

export default function Products() {
  return (
    <article className="products-page deliverables-page">
      <ProductsHero />

      <DeliverablesSection />
      <ImageMosaic />
      <CTA
        title="Need a specific output?"
        text="Talk with VEMSIO about the data, specification and intended use for your project."
      />
    </article>
  );
}
