import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CTA({
  title = 'Let us put your spatial data to work.',
  text = 'Talk with VEMSIO about your mapping requirements.',
  button = 'Start a conversation',
}) {
  return (
    <section className="container cta-wrap">
      <div className="cta-band">
        <div>
          <span className="eyebrow">NEXT STEP</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="btn btn-primary" to="/contact/">
          {button}
          <ArrowUpRight className="arrow" size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
