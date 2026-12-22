
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { photoArchive } from '../Products/photoArchive.js';
import TestimonialRail from '../../components/TestimonialRail.jsx';
import TeamCarousel from '../../components/TeamCarousel.jsx';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ScanLine,
  Map,
  Layers3,
  Building2,
  Camera,
  Database,
} from 'lucide-react';

import { services } from '../../data/services.js';
import './Home.css';

/* -------------------------------------------------------------------------- */
/*                              Scroll Reveal                                 */
/* -------------------------------------------------------------------------- */

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      '.home-page [data-reveal]'
    );

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => {
        element.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px',
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}

/* -------------------------------------------------------------------------- */
/*                                  Hero                                      */
/* -------------------------------------------------------------------------- */

function HomeHero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = true;
    const syncPlayback = () => {
      if (motionPreference.matches || document.hidden || !inView) video.pause();
      else video.play().catch(() => {});
    };
    const visibilityObserver = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          syncPlayback();
        }, { threshold: 0.01 })
      : null;
    visibilityObserver?.observe(video);
    syncPlayback();
    motionPreference.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      motionPreference.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
      visibilityObserver?.disconnect();
      video.pause();
    };
  }, []);

  return (
    <section className="home-hero">
      <video
        ref={videoRef}
        className="home-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/spatial-plan.jpg"
        aria-hidden="true"
      >
        <source src="/images/video2.mp4" type="video/mp4" />
      </video>

      <div className="home-hero-overlay" />

      <div className="home-hero-content container">
        <div className="home-hero-copy">
          <span className="home-eyebrow hero-eyebrow">
            GEOSPATIAL MAPPING Â· CHENNAI, INDIA
          </span>

          <h1>
            See the world
            <br />
            <span>in new detail.</span>
          </h1>
          <p>
            Transforming complex geospatial data into meaningful insights through advanced mapping, precision technology, and intelligent digital solutions. We help businesses see beyond boundaries and make smarter decisions.
          </p>
          <p>
            From aerial imagery and LiDAR to GIS, 3D modelling and BIM/CAD, VEMSIO turns site data into clear information for confident project decisions.
          </p>

          <div className="home-hero-actions">
            <Link to="/services/" className="home-button home-button-light">
              Explore capabilities
              <ArrowUpRight size={18} />
            </Link>

            <Link to="/about/" className="home-hero-link">
              Discover VEMSIO
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="home-hero-bottom">
          <span>GEOSPATIAL INTELLIGENCE</span>
          <span>CAPTURE Â· PROCESS Â· DELIVER</span>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Introduction                                   */
/* -------------------------------------------------------------------------- */

function Introduction() {
  return (
    <section className="home-introduction home-section">
      <div className="container home-intro-layout">
        <div className="home-intro-heading" data-reveal>
          <span className="home-eyebrow">ABOUT VEMSIO</span>

          <h2>
            Grounded in data.
            <br />
            <span>Built for clarity.</span>
          </h2>
        </div>

        <div className="home-intro-content" data-reveal>
          <p className="home-lead">
            VEMSIO Mapping Solutions works across geospatial data,
            image-based mapping and built-environment information.
          </p>

          <p>
            Our service areas bring together aerial imagery,
            photogrammetry, LiDAR, terrestrial scanning, 3D modelling,
            GIS and BIM/CAD workflows.
          </p>

          <p>
            These capabilities support the preparation of spatial
            information for engineering, construction, infrastructure
            and other real-world applications.
          </p>

          <Link to="/about/" className="home-inline-link">
            More about VEMSIO <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Services                                  */
/* -------------------------------------------------------------------------- */

function ServicesSection() {
  return (
    <section className="home-services home-section">
      <div className="container">
        <div className="home-section-heading" data-reveal>
          <div>
            <span className="home-eyebrow">OUR CAPABILITIES</span>

            <h2>
              Spatial expertise,
              <br />
              <span>made tangible.</span>
            </h2>
          </div>

          <div className="home-heading-description">
            <p>
              Six connected service areas covering the capture,
              processing and modelling of spatial information.
            </p>

            <Link to="/services/" className="home-inline-link">
              View all capabilities <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="home-service-list">
          {services.map((service, index) => (
            <Link
              to={service.path}
              className="home-service-row"
              key={service.path}
              data-reveal
              style={{ '--reveal-delay': `${index * 70}ms` }}
            >
              <div className="home-service-number">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="home-service-image">
                <img
                  src={service.visualSrc}
                  alt={service.visualAlt || service.name}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="home-service-information">
                <span className="home-eyebrow">{service.tag}</span>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
              </div>

              <div className="home-service-action">
                <span>Explore service</span>
                <ArrowUpRight size={21} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Spatial Section                               */
/* -------------------------------------------------------------------------- */

function SpatialSection() {
  return (
    <section className="home-spatial home-section">
      <div className="container home-spatial-layout">
        <div className="home-spatial-copy" data-reveal>
          <span className="home-eyebrow">FROM CAPTURE TO CONTEXT</span>

          <h2>
            Make complex
            <br />
            spatial data
            <br />
            <span>usable.</span>
          </h2>

          <p className="home-lead">
            Every dataset reveals a different part of a place.
            Aerial imagery provides an overview, point clouds
            capture physical detail, and spatial models bring
            information together.
          </p>

          <p>
            VEMSIO's capabilities cover these different data forms
            and their preparation for practical project use.
          </p>

          <Link to="/products/" className="home-button home-button-green">
            Explore visual index <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="home-spatial-gallery" data-reveal>
          <figure className="home-spatial-main">
            <img
              src="/images/survey-analysis.jpg"
              alt="Aerial survey and spatial analysis"
              loading="lazy"
            />

            <figcaption>
              <span>01 / SURVEY ANALYSIS</span>
              <span>ORTHO + ELEVATION</span>
            </figcaption>
          </figure>

          <figure className="home-spatial-secondary">
            <img
              src="/images/spatial-plan.jpg"
              alt="Spatial plan and mapped site details"
              loading="lazy"
            />

            <figcaption>
              <span>02 / SPATIAL PLAN</span>
              <span>VECTOR CONTEXT</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Workflow                                  */
/* -------------------------------------------------------------------------- */

const workflow = [
  {
    number: '01',
    icon: Camera,
    title: 'Data capture',
    description:
      'Work with aerial imagery, LiDAR, terrestrial scanning and other relevant source data.',
  },
  {
    number: '02',
    icon: Database,
    title: 'Data processing',
    description:
      'Process, classify and organise source information into usable spatial datasets.',
  },
  {
    number: '03',
    icon: Layers3,
    title: 'Modelling and extraction',
    description:
      'Develop mapped features, elevation information, 3D models and project-specific outputs.',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Project delivery',
    description:
      'Prepare spatial deliverables according to the agreed project requirements and formats.',
  },
];

function WorkflowSection() {
  return (
    <section className="home-workflow home-section">
      <div className="container">
        <div className="home-workflow-heading" data-reveal>
          <span className="home-eyebrow">HOW WE WORK</span>

          <h2>
            From source data
            <br />
            <span>to useful information.</span>
          </h2>

          <p className="home-lead">
            A connected approach to spatial data preparation,
            processing and delivery.
          </p>
        </div>

        <div className="home-workflow-list">
          {workflow.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                className="home-workflow-item"
                key={step.number}
                data-reveal
                style={{ '--reveal-delay': `${index * 80}ms` }}
              >
                <div className="home-workflow-icon">
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <span className="home-workflow-number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Industries                                  */
/* -------------------------------------------------------------------------- */

const industries = [
  {
    icon: Building2,
    title: 'Engineering & Construction',
    description:
      'Spatial information and built-environment data for project planning and documentation.',
  },
  {
    icon: Map,
    title: 'Transport & Infrastructure',
    description:
      'Mapping and spatial datasets for roads, corridors and infrastructure-related applications.',
  },
  {
    icon: ScanLine,
    title: 'Energy & Utilities',
    description:
      'Geospatial data processing and mapped information for utility and asset-related work.',
  },
  {
    icon: Layers3,
    title: 'Environment & Land',
    description:
      'Aerial imagery, elevation information and spatial data for land and environmental applications.',
  },
];

function IndustrySection() {
  return (
    <section className="home-industries home-section">
      <div className="container">
        <div className="home-section-heading" data-reveal>
          <div>
            <span className="home-eyebrow">APPLICATION AREAS</span>

            <h2>
              Spatial data for
              <br />
              <span>real-world work.</span>
            </h2>
          </div>

          <p className="home-heading-description">
            Geospatial information has a role across many sectors.
            The right data and deliverables depend on each project's
            requirements.
          </p>
        </div>

        <div className="home-industry-list">
          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <article
                className="home-industry-item"
                key={industry.title}
                data-reveal
                style={{ '--reveal-delay': `${index * 70}ms` }}
              >
                <Icon size={27} strokeWidth={1.4} />

                <div>
                  <h3>{industry.title}</h3>
                  <p>{industry.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Why VEMSIO                                  */
/* -------------------------------------------------------------------------- */

const principles = [
  {
    number: '01',
    title: 'Purposeful data',
    description:
      'Mapping outputs shaped around defined project requirements.',
  },
  {
    number: '02',
    title: 'Multiple methods',
    description:
      'Imagery, LiDAR, terrestrial scanning and spatial modelling.',
  },
  {
    number: '03',
    title: 'Quality-focused delivery',
    description:
      'Spatial information prepared with attention to the agreed scope and deliverables.',
  },
];

function WhyVemsio() {
  return (
    <section className="home-why home-section">
      <div className="container home-why-layout">
        <div className="home-why-copy" data-reveal>
          <span className="home-eyebrow">WHY VEMSIO</span>

          <h2>
            Accuracy is a
            <br />
            <span>way of working.</span>
          </h2>

          <p className="home-lead">
            VEMSIO's stated commitment is to provide value,
            exceptional quality and meet requirements right
            the first time.
          </p>

          <Link to="/about/" className="home-inline-link">
            Know more about us <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="home-principles" data-reveal>
          {principles.map((item) => (
            <article className="home-principle" key={item.number}>
              <span>{item.number}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <ArrowUpRight size={19} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Visual Gallery                                */
/* -------------------------------------------------------------------------- */

function VisualGallery() {
  const homePhotos = photoArchive.slice(0, 8);
  return (
    <section className="home-gallery home-section">
      <div className="container home-gallery-layout">
        <div className="home-gallery-copy" data-reveal>
          <span className="home-eyebrow">THE VISUAL INDEX</span>
          <h2>Read a place<br />through its layers.</h2>
          <p>Explore a moving preview of VEMSIO-related spatial imagery, technical mapping and built-environment visuals.</p>
          <Link to="/products/" className="home-inline-link">View all 50 gallery images <ArrowUpRight size={17} /></Link>
        </div>
        <div className="home-gallery-images" data-reveal>
          <Swiper
            modules={[A11y, Autoplay]}
            slidesPerView={1.08}
            spaceBetween={14}
            loop
            speed={700}
            autoplay={{ delay: 3200, disableOnInteraction: false, pauseOnMouseEnter: true }}
            breakpoints={{ 560: { slidesPerView: 1.5 }, 900: { slidesPerView: 1.3 } }}
            className="home-gallery-swiper"
            aria-label="Preview of the VEMSIO visual gallery"
          >
            {homePhotos.map((photo, index) => (
              <SwiperSlide key={photo.src}>
                <Link className="home-gallery-slide" to="/products/" aria-label={`View all product gallery images. Preview: ${photo.label}`}>
                  <img src={photo.src} alt={photo.label} loading={index < 2 ? 'eager' : 'lazy'} />
                  <span className="home-gallery-number">VISUAL / {String(index + 1).padStart(2, '0')}</span>
                  <span className="home-gallery-caption">{photo.label}<small>Photo: {photo.credit} Â· View full gallery</small></span>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Contact Banner                                */
/* -------------------------------------------------------------------------- */

function HomeContact() {
  return (
    <section className="home-contact">
      <div className="container home-contact-inner" data-reveal>
        <div>
          <span className="home-eyebrow">NEXT STEP</span>

          <h2>
            Have a place
            <br />
            in mind?
          </h2>

          <p>
            Start a conversation about your geospatial mapping needs.
          </p>
        </div>

        <Link to="/contact/" className="home-button home-button-light">
          Start a conversation <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Home Page                                   */
/* -------------------------------------------------------------------------- */

export default function Home() {
  useScrollReveal();

  return (
    <article className="home-page">
      <HomeHero />
      <Introduction />
      <ServicesSection />
      <SpatialSection />
      <WorkflowSection />
      <IndustrySection />
      <WhyVemsio />
      <VisualGallery />
      <HomeContact />
      <TestimonialRail context='Home visitors' />
      <TeamCarousel variant="home" />

    </article>
  );
}



