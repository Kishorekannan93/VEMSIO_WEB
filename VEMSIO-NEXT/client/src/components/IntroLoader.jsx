import { useEffect, useState } from 'react';
import './IntroLoader.css';

const letters = [...'VEMSIO'];

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return undefined;
    let closeTimer;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const introTimer = window.setTimeout(() => {
      setLeaving(true);
      closeTimer = window.setTimeout(() => setVisible(false), reducedMotion ? 80 : 500);
    }, reducedMotion ? 250 : 1900);
    return () => {
      window.clearTimeout(introTimer);
      window.clearTimeout(closeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  const skip = () => {
    setLeaving(true);
    window.setTimeout(() => setVisible(false), 180);
  };

  return (
    <div className={'intro-loader' + (leaving ? ' is-leaving' : '')} role='status' aria-label='VEMSIO is loading'>
      <div className='intro-brand' aria-hidden='true'>
        {letters.map((letter, index) => (
          <span key={letter + index} style={{ '--letter-index': index }}>{letter}</span>
        ))}
        <i />
      </div>
      <p className='intro-caption'>Mapping the world with precision</p>
      <div className='loader-orbit' aria-hidden='true'>
        <span className='loader-orbit-core' />
        {Array.from({ length: 10 }, (_, index) => (
          <i key={index} style={{ '--dot-angle': `${index * 36}deg`, '--dot-delay': `${index * -0.12}s` }} />
        ))}
      </div>
      <div className='intro-progress' aria-hidden='true'><span /></div>
      <button className='intro-skip' type='button' onClick={skip}>Skip intro <span aria-hidden='true'>↗</span></button>
    </div>
  );
}