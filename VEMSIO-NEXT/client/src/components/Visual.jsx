export default function Visual({
  label = 'SPATIAL DATA / 12 N 80 E',
  variant = '',
  src = '',
  alt = '',
  loading = 'lazy',
}) {
  return (
    <div
      className={`visual geo-visual ${src ? 'has-visual-image' : ''} ${variant}`}
      role="img"
      aria-label={`${label} geospatial visualization`}
    >
      {src && (
        <img
          className="visual-image"
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
      )}
      <div className="geo-terrain" />
      <div className="visual-scan" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
      </div>
      <div className="visual-ring" />
      <div className="visual-dot" />
      <span className="coord coord-a">12 49 N</span>
      <span className="coord coord-b">80 13 E</span>
      <span className="visual-label">{label}</span>
    </div>
  );
}
