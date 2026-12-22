import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Camera, Check, Globe2, Layers3, Mail, MapPin, Mountain, Phone, Ruler, Scan } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';
import AboutStory from './AboutStory.jsx';
import { A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

gsap.registerPlugin(ScrollTrigger);
const ASSETS = {
  hero: '/images/survey-analysis.jpg',
  aerial: '/images/photogrammetry-illustrative.jpg',
  lidar: '/images/lidar-illustrative.jpg',
  terrain: '/images/survey-analysis.jpg',
  mapping: '/images/spatial-plan.jpg',
  building: '/images/building-elevation.jpg',
  tls: '/images/tls-illustrative.jpg',
  road: '/images/road-design-map.jpg',
};

const services = [
  {
    id: 'aerial',
    number: '01',
    title: 'Aerial Imaging',
    subtitle: 'A wider perspective.',
    description:
      'Aerial imaging captures the world from a different perspective. High-resolution imagery helps reveal site conditions, infrastructure, land use and spatial relationships.',
    longDescription:
      'From project planning to documentation, aerial imaging creates a visual foundation for informed decisions. Carefully captured imagery supports mapping, inspection, monitoring and interpretation.',
    image: ASSETS.aerial,
    icon: Camera,
    capabilities: [
      'High-resolution aerial capture',
      'Site documentation',
      'Visual inspection',
      'Project monitoring',
    ],
  },
  {
    id: 'photogrammetry',
    number: '02',
    title: 'Photogrammetry',
    subtitle: 'Images into measurable data.',
    description:
      'Photogrammetry transforms overlapping images into accurate spatial information, orthomosaics and three-dimensional representations.',
    longDescription:
      'Image-based measurement helps teams interpret sites, understand terrain and document project conditions with a consistent spatial reference.',
    image: ASSETS.mapping,
    icon: Scan,
    capabilities: [
      'Orthomosaic generation',
      'Digital surface models',
      '3D reconstruction',
      'Terrain interpretation',
    ],
  },
  {
    id: 'lidar',
    number: '03',
    title: 'LiDAR Survey',
    subtitle: 'Capture the details.',
    description:
      'LiDAR technology captures detailed three-dimensional information from the built and natural environment.',
    longDescription:
      'Point cloud data supports measurement, modelling, inspection and spatial analysis across complex environments.',
    image: ASSETS.lidar,
    icon: Layers3,
    capabilities: [
      'Airborne LiDAR',
      'Terrestrial laser scanning',
      'Point cloud processing',
      '3D spatial datasets',
    ],
  },
  {
    id: 'survey',
    number: '04',
    title: 'Surveying',
    subtitle: 'Precision on the ground.',
    description:
      'Surveying establishes reliable spatial measurements that support planning, design, construction and documentation.',
    longDescription:
      'Survey data provides a dependable foundation for understanding site geometry, levels, boundaries and existing conditions.',
    image: ASSETS.terrain,
    icon: Ruler,
    capabilities: [
      'Topographic surveys',
      'Site measurements',
      'Control surveys',
      'As-built documentation',
    ],
  },
  {
    id: 'modelling',
    number: '05',
    title: '3D Modelling',
    subtitle: 'A clearer view of complexity.',
    description:
      'Three-dimensional modelling turns spatial information into visual representations that help teams understand real-world conditions.',
    longDescription:
      'Models can support visualisation, coordination, planning and communication throughout a project lifecycle.',
    image: ASSETS.building,
    icon: Mountain,
    capabilities: [
      '3D site modelling',
      'Building representation',
      'Terrain modelling',
      'Visual documentation',
    ],
  },
  {
    id: 'gis',
    number: '06',
    title: 'GIS & Spatial Data',
    subtitle: 'Information with context.',
    description:
      'GIS brings location-based information together to reveal relationships, patterns and insights.',
    longDescription:
      'Spatial datasets help organisations interpret information, communicate findings and make better-informed decisions.',
    image: ASSETS.road,
    icon: Globe2,
    capabilities: [
      'Spatial data management',
      'GIS mapping',
      'Data visualisation',
      'Geospatial analysis',
    ],
  },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);

    update();
    query.addEventListener?.('change', update);

    return () => query.removeEventListener?.('change', update);
  }, []);

  return reduced;
}

function useViewport() {
  const [viewport, setViewport] = useState({
    width: typeof window === 'undefined' ? 1280 : window.innerWidth,
    height: typeof window === 'undefined' ? 800 : window.innerHeight,
  });

  useEffect(() => {
    const update = () =>
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });

    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return viewport;
}

function ImageFrame({ src, alt, className = '', position = 'center' }) {
  return (
    <div className={`about-image-frame ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

function Principles() {
  const principles = [
    {
      number: '01',
      title: 'Clarity',
      description:
        'Information should be understandable, useful and presented with purpose.',
    },
    {
      number: '02',
      title: 'Precision',
      description:
        'Measurements and spatial information deserve careful attention to detail.',
    },
    {
      number: '03',
      title: 'Collaboration',
      description:
        'Better outcomes grow from shared knowledge and clear communication.',
    },
    {
      number: '04',
      title: 'Perspective',
      description:
        'Looking at a challenge from the right angle can change what becomes possible.',
    },
  ];

  return (
    <section className="about-principles">
      <div className="about-principles-intro">
        <span className="about-section-eyebrow">WHAT GUIDES OUR WORK</span>
        <h2>
          The thinking
          <br />
          <em>behind the work.</em>
        </h2>
        <p>
          Good geospatial work is more than collecting information. It is
          about understanding what matters and making that information useful.
        </p>
      </div>

      <div className="about-principles-list">
        {principles.map((item) => (
          <article key={item.number} className="about-principle-row">
            <span>{item.number}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <ArrowUpRight size={18} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Capabilities() {
  const [activeService, setActiveService] = useState(null);

  return (
    <section className="about-capabilities" id="about-capabilities">
      <div className="about-capabilities-heading">
        <div>
          <span className="about-section-eyebrow">OUR CAPABILITIES</span>
          <h2>
            A connected view
            <br />
            <em>of the world.</em>
          </h2>
        </div>
        <p>
          Explore the disciplines that turn real-world environments into
          useful spatial information.
        </p>
      </div>

      <div className="about-service-grid">
        {services.map((service) => {
          const Icon = service.icon;
          const isActive = activeService?.id === service.id;

          return (
            <article
              className={`about-service-card ${isActive ? 'is-active' : ''}`}
              key={service.id}
            >
              <button
                type="button"
                className="about-service-card-button"
                onClick={() =>
                  setActiveService(isActive ? null : service)
                }
                aria-expanded={isActive}
              >
                <div className="about-service-image">
                  <img src={service.image} alt={service.title} />
                  <span className="about-service-number">
                    {service.number}
                  </span>
                </div>

                <div className="about-service-info">
                  <div className="about-service-title-row">
                    <Icon size={19} />
                    <ArrowUpRight size={17} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.subtitle}</p>
                </div>
              </button>

              {isActive && (
                <div className="about-service-expanded">
                  <p>{service.longDescription}</p>
                  <ul>
                    {service.capabilities.map((capability) => (
                      <li key={capability}>
                        <Check size={14} />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

const demoTeam = [
  { role: 'Project leadership', detail: 'Project planning, coordination and client communication.', image: '/images/gallery/unsplash-36.jpg', alt: 'Construction team at work, illustrative stock image' },
  { role: 'Field operations', detail: 'Survey capture and field data collection for spatial projects.', image: '/images/gallery/unsplash-37.jpg', alt: 'Worker carrying out a task on site, illustrative stock image' },
  { role: 'Spatial delivery', detail: 'Mapping, point-cloud processing and geospatial deliverables.', image: '/images/gallery/unsplash-39.jpg', alt: 'Construction worker inspecting a site, illustrative stock image' },
];

function Team() {
  return (
    <section className="about-team" id="about-team">
      <div className="about-team-heading">
        <div>
          <span className="about-section-eyebrow">THE PEOPLE BEHIND THE WORK</span>
          <h2>Knowledge moves<br /><em>through people.</em></h2>
        </div>
        <p>Leadership, field operations and technical expertise work together to support geospatial projects. These role cards use stock visuals for the demo; the live VEMSIO site does not publish verified employee profiles.</p>
      </div>
      <Swiper
        modules={[A11y, Autoplay]}
        slidesPerView={1.08}
        spaceBetween={14}
        loop
        speed={650}
        autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
        breakpoints={{ 600: { slidesPerView: 2 }, 1020: { slidesPerView: 3 } }}
        className="about-team-swiper"
        aria-label="Illustrative VEMSIO team roles"
      >
        {demoTeam.map((person, index) => (
          <SwiperSlide key={person.role}>
            <article className="about-team-card">
              <figure><img src={person.image} alt={person.alt} loading={index === 0 ? 'eager' : 'lazy'} /><span>DEMO VISUAL · NOT A VEMSIO STAFF PHOTO</span></figure>
              <div className="about-team-card-copy"><small>ROLE / {String(index + 1).padStart(2, '0')}</small><h3>{person.role}</h3><p>{person.detail}</p></div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
function Contact() {
  return (
    <section className="about-contact">
      <div className="about-contact-heading">
        <span className="about-section-eyebrow">HAVE A PROJECT IN MIND?</span>
        <h2>
          Letâ€™s see
          <br />
          <em>whatâ€™s possible.</em>
        </h2>
      </div>

      <div className="about-contact-content">
        <p>
          Tell us what you are working on. Letâ€™s explore how geospatial
          information can help you move forward.
        </p>

        <Link to="/contact/" className="about-primary-button">
          Start a conversation <ArrowUpRight size={18} />
        </Link>

        <Link to="/contact/" className="about-visit-link">Book a visit <ArrowUpRight size={17} /></Link>
        <div className="about-contact-details">
          <a href="mailto:info@vemsio.com">
            <Mail size={16} />
            info@vemsio.com
          </a>
          <a href="tel:+914447697335">
            <Phone size={16} />
            +91 4447697335
          </a>
          <span>
            <MapPin size={16} />
            Chennai, Tamil Nadu, India
          </span>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  const root = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!root.current || reducedMotion) return undefined;
    const context = gsap.context(() => {
      gsap.utils.toArray('[data-about-reveal]').forEach((element) => {
        const items = element.querySelectorAll('h2, h3, p, .about-experience-step-number, .about-experience-marker');
        gsap.from(items.length ? items : element, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: element, start: 'top 82%', once: true },
        });
      });
    }, root);
    return () => context.revert();
  }, [reducedMotion]);

  return (
    <main className="about-page" ref={root}>
      <AboutStory />
      <section className="about-facts" aria-label="VEMSIO company figures">
        <span className="about-section-eyebrow">VEMSIO / COMPANY PROFILE</span>
        <div className="about-facts-grid">
          <article><strong>20+</strong><span>Years of experience</span></article>
          <article><strong>1,000+</strong><span>Projects completed</span></article>
          <article><strong>Professional</strong><span>Geospatial services</span></article>
        </div>
        <small>Figures published on VEMSIO's official About page.</small>
      </section>
      <div data-about-reveal><Principles /></div>
      <div data-about-reveal><Capabilities /></div>
      <div data-about-reveal><Team /></div>
      <Contact />
    </main>
  );
}
