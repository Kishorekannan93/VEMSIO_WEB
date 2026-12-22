
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import CTA from '../../components/CTA.jsx';
import { services } from '../../data/services.js';
import './Services.css';

/* -------------------------------------------------------------------------- */
/*                               1. Hero Section                              */
/* -------------------------------------------------------------------------- */

function ServicesHero() {
  return (
    <section className="services-hero">
      <div className="container services-hero-grid">
        <div>
          <div className="service-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Capabilities</span>
          </div>

          <span className="eyebrow">VEMSIO / CAPABILITIES</span>

          <h1>
            Spatial services
            <br />
            for <em>real places.</em>
          </h1>

          <p className="lead">
            Six connected disciplines. One clearer view of the places, assets and
            infrastructure that shape our world.
          </p>

          <a className="text-link dark-link" href="#capability-index">
            View all six capabilities <ArrowDownRight size={16} />
          </a>
        </div>

        <div className="services-hero-art">
          <img
            src="/images/spatial-plan.jpg"
            alt="Surveyed road network with measured site details and GIS plan layers"
            fetchPriority="high"
          />

          <div className="services-art-overlay">
            <span>SPATIAL INFORMATION</span>
            <b>13°04′ N</b>
            <i>80°14′ E / INDIA</i>
          </div>

          <span className="services-hero-stamp">
            01—06
            <br />
            CAPABILITIES
          </span>
        </div>
      </div>

      <div className="services-hero-foot">
        <span>IMAGERY / POINT CLOUDS / MODELS</span>
        <span>VEMSIO MAPPING SOLUTIONS</span>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                         2. Capability Image Styles                        */
/* -------------------------------------------------------------------------- */

const capabilityStyles = `
  .services-feature-list {
    width: 100%;
    display: flex;
    flex-direction: column;
    border-top: 1px solid rgba(16, 34, 25, .15);
  }

  .services-feature-row {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) minmax(420px, 44%) 42px !important;
    grid-template-areas: "content visual arrow";
    align-items: center;
    gap: 36px;
    width: 100%;
    min-width: 0;
    min-height: 250px;
    padding: 30px 20px;
    box-sizing: border-box;
    overflow: hidden;
    border-bottom: 1px solid rgba(16, 34, 25, .15);
    color: #14271c;
    background: #fff;
    text-decoration: none;
    transition: background-color .35s ease, color .35s ease;
  }

  .services-feature-content {
    grid-area: content;
    min-width: 0;
    width: 100%;
  }

  .services-feature-eyebrow {
    display: block;
    margin-bottom: 10px;
    color: #087b46;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: .14em;
    line-height: 1.5;
  }

  .services-feature-content h3 {
    margin: 8px 0 12px;
    color: #14271c;
    font-size: clamp(28px, 2.5vw, 38px);
    font-weight: 650;
    line-height: 1.12;
    letter-spacing: -.045em;
  }

  .services-feature-content p {
    max-width: 620px;
    margin: 0;
    color: #64746a;
    font-size: 15px;
    line-height: 1.75;
  }

  .services-feature-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 16px;
    color: #087b46;
    font-size: 12px;
    font-weight: 800;
  }

  .services-feature-visual {
    grid-area: visual;
    position: relative;
    display: block;
    width: 100% !important;
    min-width: 0 !important;
    max-width: none !important;
    height: 220px;
    min-height: 220px;
    margin: 0 !important;
    padding: 0 !important;
    overflow: hidden;
    background: #e8eee9;
    border-radius: 3px;
  }

  .services-feature-visual img {
    position: absolute;
    inset: 0;
    display: block;
    width: 100% !important;
    max-width: none !important;
    min-width: 100% !important;
    height: 100% !important;
    min-height: 100% !important;
    max-height: none !important;
    object-fit: cover !important;
    object-position: center center !important;
    transition: transform .7s cubic-bezier(.2,.7,.2,1);
  }

  .services-feature-visual span {
    position: absolute;
    right: 12px;
    bottom: 12px;
    z-index: 2;
    max-width: calc(100% - 24px);
    padding: 8px 10px;
    overflow: hidden;
    color: #fff;
    background: rgba(5, 35, 22, .85);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: .1em;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .services-feature-arrow {
    grid-area: arrow;
    display: grid;
    place-items: center;
    justify-self: center;
    align-self: center;
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border: 1px solid rgba(16, 34, 25, .2);
    border-radius: 50%;
    color: #087b46;
    background: transparent;
    transition: all .3s ease;
  }

  /* Hover */

  .services-feature-row:hover,
  .services-feature-row:focus-visible {
    color: #fff;
    background: #073b26;
  }

  .services-feature-row:hover .services-feature-eyebrow,
  .services-feature-row:focus-visible .services-feature-eyebrow {
    color: #a9e7c1;
  }

  .services-feature-row:hover .services-feature-content h3,
  .services-feature-row:focus-visible .services-feature-content h3 {
    color: #fff;
  }

  .services-feature-row:hover .services-feature-content p,
  .services-feature-row:focus-visible .services-feature-content p {
    color: #dce9df;
  }

  .services-feature-row:hover .services-feature-link,
  .services-feature-row:focus-visible .services-feature-link {
    color: #b5ebc9;
  }

  .services-feature-row:hover .services-feature-visual img,
  .services-feature-row:focus-visible .services-feature-visual img {
    transform: scale(1.06);
  }

  .services-feature-row:hover .services-feature-arrow,
  .services-feature-row:focus-visible .services-feature-arrow {
    color: #073b26;
    background: #a9e7c1;
    border-color: #a9e7c1;
    transform: translate(2px, -2px);
  }

  /* Large desktop */

  @media (min-width: 1400px) {
    .services-feature-row {
      grid-template-columns: minmax(0, 1fr) minmax(520px, 44%) 42px !important;
      min-height: 270px;
      gap: 42px;
    }

    .services-feature-visual {
      height: 235px;
      min-height: 235px;
    }
  }

  /* Tablet */

  @media (min-width: 681px) and (max-width: 1100px) {
    .services-feature-row {
      grid-template-columns: minmax(0, 1fr) minmax(280px, 40%) 36px !important;
      gap: 22px;
      min-height: 210px;
      padding: 24px 12px;
    }

    .services-feature-visual {
      height: 165px;
      min-height: 165px;
    }

    .services-feature-content h3 {
      font-size: clamp(24px, 3vw, 32px);
    }

    .services-feature-content p {
      font-size: 13px;
    }

    .services-feature-arrow {
      width: 34px;
      height: 34px;
    }
  }

  /* Mobile */

  @media (max-width: 680px) {
    .services-feature-row {
      grid-template-columns: minmax(0, 1fr) 34px !important;
      grid-template-areas:
        "content arrow"
        "visual visual";
      gap: 0 12px;
      min-height: 0;
      padding: 23px 4px;
    }

    .services-feature-content {
      grid-area: content;
    }

    .services-feature-eyebrow {
      margin-bottom: 6px;
      font-size: 9px;
    }

    .services-feature-content h3 {
      margin: 7px 0 9px;
      font-size: clamp(24px, 6.5vw, 30px);
    }

    .services-feature-content p {
      font-size: 13px;
      line-height: 1.65;
    }

    .services-feature-link {
      margin-top: 11px;
      font-size: 11px;
    }

    .services-feature-visual {
      grid-area: visual;
      width: 100% !important;
      height: clamp(160px, 48vw, 230px);
      min-height: 0;
      margin-top: 17px !important;
    }

    .services-feature-arrow {
      grid-area: arrow;
      width: 32px;
      height: 32px;
    }
  }

  @media (max-width: 380px) {
    .services-feature-row {
      padding-block: 20px;
    }

    .services-feature-content h3 {
      font-size: 23px;
    }

    .services-feature-content p {
      font-size: 12px;
    }

    .services-feature-visual {
      height: 155px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .services-feature-row,
    .services-feature-visual img,
    .services-feature-arrow {
      transition: none;
    }
  }
`;

/* -------------------------------------------------------------------------- */
/*                            3. Capability Index                             */
/* -------------------------------------------------------------------------- */

function CapabilityIndex() {
  return (
    <section className="capability-index section" id="capability-index">
      <style>{capabilityStyles}</style>

      <div className="container">
        <div className="capability-index-heading">
          <div>
            <span className="eyebrow">THE PRACTICE</span>

            <h2>
              Choose a lens.
              <br />
              <em>Keep the context.</em>
            </h2>
          </div>

          <p className="lead">
            Explore the six service areas published by VEMSIO Mapping Solutions.
            Each page describes the source data, process and spatial outputs
            associated with that discipline.
          </p>
        </div>

        <div className="services-feature-list">
          {services.map((service) => (
            <Link
              className="services-feature-row"
              to={service.path}
              key={service.path}
            >
              <div className="services-feature-content">
                <span className="services-feature-eyebrow">
                  {service.tag.split(' / ')[1]}
                </span>

                <h3>{service.name}</h3>

                <p>{service.summary}</p>

                <span className="services-feature-link">
                  Discover this capability <ArrowUpRight size={15} />
                </span>
              </div>

              <figure className="services-feature-visual">
                <img
                  src={service.visualSrc}
                  alt={`${service.name} mapping visual`}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                  }}
                />

                <span>{service.visual}</span>
              </figure>

              <span className="services-feature-arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </Link>
          ))}
        </div>

        <p className="source-note capability-note">
          Service details summarize publicly available VEMSIO descriptions.
          Technical scope, inputs, accuracy and deliverables should be confirmed
          for each project.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                4. Page Export                              */
/* -------------------------------------------------------------------------- */

export default function Services() {
  return (
    <article className="services-page">
      <ServicesHero />
      <CapabilityIndex />

      <CTA
        title="A specific mapping challenge?"
        text="Tell us what you need to understand, map or model."
      />
    </article>
  );
}
