import { useEffect, useState } from 'react';
import { A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { appConfig } from '../config/app.js';
import 'swiper/css';
import './TeamCarousel.css';

const demoProfiles = [
  { id: 'team-leadership', name: 'Arun Mehta', role: 'Project Director', bio: 'Leads survey planning, client coordination and delivery quality across aerial mapping, scanning and engineering data projects.', image: '/uploads/team/team-leadership.jpg', demo: true },
  { id: 'team-field-operations', name: 'Priya Nair', role: 'Survey Engineer', bio: 'Plans and captures field observations with GNSS, total station, UAV and terrestrial scanning workflows for dependable project data.', image: '/uploads/team/team-field-operations.jpg', demo: true },
  { id: 'team-spatial-delivery', name: 'Karthik Raman', role: 'GIS Specialist', bio: 'Transforms imagery, measurements and point clouds into practical maps, models and clear project-ready spatial information.', image: '/uploads/team/team-spatial-delivery.jpg', demo: true },
];

export default function TeamCarousel({ variant = 'about' }) {
  const [profiles, setProfiles] = useState(demoProfiles);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${appConfig.apiBaseUrl}/team`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Team API unavailable'); return response.json(); })
      .then(data => setProfiles(Array.isArray(data.team) && data.team.length ? data.team : demoProfiles))
      .catch(error => { if (error.name !== 'AbortError') setProfiles(demoProfiles); })
      .finally(() => { if (!controller.signal.aborted) setLoaded(true); });
    return () => controller.abort();
  }, []);
  return (
    <section className={`team-section team-section-${variant}`} id={variant === 'about' ? 'about-team' : 'home-team'}>
      <div className="team-section-heading">
        <div><span className="about-section-eyebrow">THE PEOPLE BEHIND THE WORK</span><h2>Knowledge moves<br /><em>through people.</em></h2></div>
        <p>Meet the people and disciplines that support VEMSIO projects. Profiles and images can be updated from the team admin page.</p>
      </div>
      {profiles.length ? <Swiper modules={[A11y, Autoplay]} slidesPerView={1.08} spaceBetween={14} loop={profiles.length > 1} speed={650} autoplay={profiles.length > 1 ? { delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true } : false} breakpoints={{ 600: { slidesPerView: 2 }, 1020: { slidesPerView: 3 } }} className="team-profile-swiper" aria-label="VEMSIO team profiles">
        {profiles.map((person, index) => <SwiperSlide key={person.id}><article className="team-profile-card"><figure><img src={person.image} alt={`${person.name}, ${person.role}`} loading={index === 0 ? 'eager' : 'lazy'} /><span>{person.demo ? 'ILLUSTRATIVE STOCK PORTRAIT' : person.role}</span></figure><div className="team-profile-copy"><small>{person.demo ? 'SAMPLE PROFILE' : 'VEMSIO TEAM'} / {String(index + 1).padStart(2, '0')}</small><h3>{person.name}</h3><strong>{person.role}</strong><p>{person.bio}</p></div></article></SwiperSlide>)}
      </Swiper> : loaded ? <p className="team-profiles-empty">Team profiles will appear here when added from the admin page.</p> : null}
    </section>
  );
}
