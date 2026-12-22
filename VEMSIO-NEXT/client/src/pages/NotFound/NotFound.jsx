import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <section className="not-found">
        <div className="container">
          <span className="eyebrow">404 / UNMAPPED</span>
          <h1>
            This page isn’t
            <br />
            on the map.
          </h1>
          <p className="lead">The address may have changed or the page may not exist.</p>
          <Link className="btn btn-primary" to="/">
            Return home <span className="arrow">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
