import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import CTA from '../../components/CTA.jsx';
import Visual from '../../components/Visual.jsx';
import { services } from '../../data/services.js';
import './BIMCAD.css';

/* -------------------------------------------------------------------------- */
/*                                 Page Data                                  */
/* -------------------------------------------------------------------------- */

const service = {
  number: '06',
  name: 'BIM / CAD',
  path: '/bimcad/',
  tag: 'BUILT ENVIRONMENT',
  summary: 'Scan-to-BIM and as-built model development for buildings and the built environment.',
  detail:
    'Published information describes as-built BIM models for surveyors, construction companies, architects and engineers, using tools including Revit, ReCap and AutoCAD.',
  visual: 'AS-BUILT MODEL',
  visualSrc: '/images/road-design-map.jpg',
  scene: 'bimcad',
  visualAlt: 'VEMSIO road design plan with measured road geometry and utility features',
  visualCredit: 'Road design drawing · supplied VEMSIO asset',
};

const workflowSteps = [
  [
    '01',
    'Survey and scan inputs',
    'Existing conditions are assembled from available survey and reality-capture data.',
  ],
  [
    '02',
    'As-built development',
    'Built-environment information is represented as an as-built BIM model.',
  ],
  [
    '03',
    'CAD and BIM outputs',
    'VEMSIO describes working with Revit, ReCap and AutoCAD for relevant workflows.',
  ],
];

const relatedServices = services.filter((item) => item.path !== service.path).slice(0, 3);

/* -------------------------------------------------------------------------- */
/*                                Page Export                                 */
/* -------------------------------------------------------------------------- */

export default function BIMCAD() {
  return (
    <article className="service-page service-page-bimcad">
      <section className="service-hero service-hero-bimcad">
        <div className="container service-hero-grid">
          <div className="service-hero-copy">
            <div className="service-breadcrumb">
              <Link to="/services/">Capabilities</Link>
              <span>/</span>
              <span>{service.number}</span>
            </div>
            <span className="eyebrow">{service.tag}</span>
            <h1>{service.name}</h1>
            <p className="lead">{service.summary}</p>
            <div className="service-hero-actions">
              <Link className="btn btn-primary" to="/contact/">
                Discuss this service <ArrowUpRight size={17} />
              </Link>
              <a className="text-link" href="#approach">
                Explore the approach <ArrowDownRight size={17} />
              </a>
            </div>
            <div className="service-hero-index">
              <span>VEMSIO / SPATIAL PRACTICE</span>
              <span>{service.number} — 06</span>
            </div>
          </div>
          <div className="service-hero-media">
            <Visual
              label={`${service.visual} / ${service.name}`}
              alt={service.visualAlt}
              src={service.visualSrc}
              loading="eager"
              variant="service-scene service-scene-bimcad visual-bimcad"
            />
            <div className="service-media-caption">
              <span>{service.visualCredit}</span>
              <span>FIG. {service.number}</span>
            </div>
            <div className="service-media-stamp">
              <span>SPATIAL</span>
              <b>{service.number}</b>
              <span>DATA</span>
            </div>
          </div>
        </div>
        <div className="service-hero-ruler">
          <span>12°49′ N</span>
          <i />
          <span>80°13′ E</span>
          <span>CHENNAI · INDIA</span>
        </div>
      </section>

      <section className="service-overview" id="approach">
        <div className="container service-overview-grid">
          <div className="service-overview-no">
            {service.number}
            <span> / 06</span>
          </div>
          <div>
            <span className="eyebrow">{service.visual}</span>
            <h2>
              See the detail.
              <br />
              <em>Understand the whole.</em>
            </h2>
          </div>
          <p>
            {service.detail} Project inputs, output formats and specifications are confirmed with
            VEMSIO for each requirement.
          </p>
        </div>
      </section>

      <section className="service-method service-method-bimcad">
        <div className="container service-method-grid">
          <div className="service-method-intro">
            <span className="eyebrow">A METHOD BUILT AROUND THE DATA</span>
            <h2>
              From field capture
              <br />
              to a clearer view.
            </h2>
            <p className="lead">{service.detail}</p>
            <Link className="under-link" to="/contact/">
              Discuss your scope <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="service-steps">
            {workflowSteps.map(([number, title, copy]) => (
              <article className="service-step" key={number}>
                <span className="service-step-no">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <ArrowDownRight className="step-arrow" size={20} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-related">
        <div className="container">
          <div className="related-heading">
            <div>
              <span className="eyebrow">CONNECTED DISCIPLINES</span>
              <h2>
                Keep the context
                <br />
                in view.
              </h2>
            </div>
            <Link className="text-link dark-link" to="/services/">
              All capabilities <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="related-links">
            {relatedServices.map((item, index) => (
              <Link to={item.path} key={item.path}>
                <span>
                  {String(services.indexOf(item) + 1).padStart(2, '0')} /{' '}
                  {item.tag.split(' / ')[1]}
                </span>
                <b>{item.name}</b>
                <i aria-hidden="true">↗</i>
                <small>0{index + 1}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title={`Talk with VEMSIO about ${service.name.toLowerCase()}.`}
        text="Share the place, data source or output you have in mind. We can discuss the project scope together."
        button="Start a conversation"
      />
    </article>
  );
}
