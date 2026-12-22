import { useEffect, useState } from 'react';

const STORAGE_KEY = 'vemsio-cookie-preferences';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) setVisible(true);
      else setAnalytics(Boolean(JSON.parse(stored).analytics));
    } catch {
      setVisible(true);
    }
    const openSettings = () => { setManage(true); setVisible(true); };
    window.addEventListener('vemsio:open-cookie-settings', openSettings);
    return () => window.removeEventListener('vemsio:open-cookie-settings', openSettings);
  }, []);

  function save(allowAnalytics) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ essential: true, analytics: allowAnalytics }));
    } catch {
      // The notice can still be dismissed if storage is unavailable.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-consent" aria-label="Cookie preferences">
      <div className="cookie-consent-copy">
        <span className="cookie-consent-label">YOUR PRIVACY</span>
        <h2>Cookie preferences</h2>
        <p>We store your preference locally. Optional analytics are not currently active on this site.</p>
      </div>
      {manage && (
        <div className="cookie-preference-options">
          <p><strong>Necessary storage</strong><span>Always on. Remembers this choice.</span></p>
          <label><input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} /> Optional analytics <span>Off unless you choose it.</span></label>
        </div>
      )}
      <div className="cookie-consent-actions">
        {manage ? (
          <button className="cookie-button cookie-button-primary" type="button" onClick={() => save(analytics)}>Save preferences</button>
        ) : (
          <>
            <button className="cookie-button cookie-button-primary" type="button" onClick={() => save(true)}>Accept all</button>
            <button className="cookie-button" type="button" onClick={() => save(false)}>Reject optional</button>
            <button className="cookie-manage-button" type="button" onClick={() => setManage(true)}>Manage preferences</button>
          </>
        )}
      </div>
    </aside>
  );
}
