import { useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { A11y, EffectFade, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import './AboutStory.css';

const chapters = [
  { eyebrow: 'THE VEMSIO STORY', title: <>A clearer view<br /><em>of the world.</em></>, copy: 'Every place carries information. VEMSIO brings imaging, measurement and geospatial technology together to make that information easier to understand and use.', image: '/images/survey-analysis.jpg', imageAlt: 'Survey mapping information layered over a real site', marker: 'SEE THE WHOLE PICTURE' },
  { eyebrow: 'CAPTURE WITH PURPOSE', title: <>Start with<br /><em>the real world.</em></>, copy: 'Aerial imagery, field surveys and laser scanning reveal different layers of a place. The right capture method begins with the question a project needs to answer.', image: '/images/photogrammetry-illustrative.jpg', imageAlt: 'Aerial imaging used to understand a project site', marker: 'IMAGING / SURVEY / LIDAR' },
  { eyebrow: 'MAKE THE DETAILS MEANINGFUL', title: <>From raw data<br /><em>to understanding.</em></>, copy: 'Processing and spatial analysis bring measurements into context. Patterns, relationships and site conditions become clearer when information is structured with care.', image: '/images/lidar-illustrative.jpg', imageAlt: 'Detailed spatial information from laser scanning', marker: 'PROCESS / INTERPRET / SHARE' },
  { eyebrow: 'BUILT AROUND COLLABORATION', title: <>Better decisions<br /><em>need perspective.</em></>, copy: 'Useful spatial information connects technical work with the people planning, designing and delivering projects. Different perspectives help move the work forward.', image: '/images/spatial-plan.jpg', imageAlt: 'Spatial plan connecting site information to decisions', marker: 'PEOPLE / KNOWLEDGE / PLACE' },
  { eyebrow: 'LOOKING AHEAD', title: <>See further.<br /><em>Move forward.</em></>, copy: 'Technology keeps changing how the world is captured and understood. We stay curious about what these tools can make possible for real project needs.', image: '/images/building-elevation.jpg', imageAlt: 'A built environment viewed through spatial information', marker: 'A CONTINUING CONVERSATION' },
];

export default function AboutStory() {
  const swiperRef = useRef(null);
  const [active, setActive] = useState(0);
  const chapter = chapters[active];

  return (
    <>
      <section className="about-video-hero" aria-labelledby="about-video-title">
        <video className="about-video-hero-media" autoPlay muted loop playsInline preload="metadata" poster="/images/photogrammetry-illustrative.jpg" aria-hidden="true">
          <source src="/images/video.mp4" type="video/mp4" />
        </video>
        <div className="about-video-hero-shade" aria-hidden="true" />
        <div className="about-video-hero-top"><span>VEMSIO / MAPPING SOLUTIONS</span><span>ABOUT THE COMPANY</span></div>
        <div className="about-video-hero-copy">
          <span className="about-video-hero-eyebrow">A DIFFERENT PERSPECTIVE</span>
          <h1 id="about-video-title">Mapping<br /><em>what matters.</em></h1>
          <p>We transform the physical world into meaningful geospatial information through imaging, measurement and technology.</p>
          <a href="#about-story" className="about-video-hero-link">Discover our story <ArrowDown size={17} /></a>
        </div>
        <div className="about-video-hero-bottom"><span>GEOSPATIAL INFORMATION / MAPPING SOLUTIONS</span><span>CHENNAI · INDIA</span></div>
        <span className="about-video-hero-scroll" aria-hidden="true"><i /> SCROLL TO EXPLORE</span>
      </section>

      <section className="about-story-slider" id="about-story" aria-label="VEMSIO company story">
        <div className="about-story-slider-heading" data-about-reveal>
          <div>
            <span className="about-section-eyebrow">THE VEMSIO STORY</span>
            <h2>Places tell stories.<br /><em>Explore every layer.</em></h2>
          </div>
          <p>Move through the ideas, tools and perspectives that shape our geospatial work.</p>
        </div>
        <div className="about-story-swiper-shell">
          <Swiper
            modules={[A11y, EffectFade, Keyboard]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={850}
            slidesPerView={1}
            keyboard={{ enabled: true, onlyInViewport: true }}
            allowTouchMove
            onSwiper={(swiper) => { swiperRef.current = swiper; }}
            onSlideChange={(swiper) => setActive(swiper.realIndex)}
            className="about-story-swiper"
            aria-label="VEMSIO story chapters"
          >
            {chapters.map((item, index) => (
              <SwiperSlide key={item.eyebrow}>
                <article className="about-story-slide">
                  <div className="about-story-slide-copy">
                    <span className="about-story-slide-index">{String(index + 1).padStart(2, '0')} <i /> 05</span>
                    <span className="about-section-eyebrow">{item.eyebrow}</span>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                    <span className="about-story-slide-marker"><i />{item.marker}</span>
                  </div>
                  <figure className="about-story-slide-visual">
                    <img src={item.image} alt={item.imageAlt} loading={index === 0 ? 'eager' : 'lazy'} />
                    <figcaption><span>VEMSIO / FIELD NOTES</span><span>{String(index + 1).padStart(2, '0')} — 05</span></figcaption>
                    <span className="about-story-slide-coordinate">12°49′ N<br />80°13′ E</span>
                  </figure>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="about-story-slider-controls">
            <div className="about-story-slider-progress" aria-label={`Chapter ${active + 1} of ${chapters.length}`}>
              <span>{String(active + 1).padStart(2, '0')}</span>
              <div><i style={{ transform: `scaleX(${(active + 1) / chapters.length})` }} /></div>
              <span>{String(chapters.length).padStart(2, '0')}</span>
            </div>
            <div className="about-story-slider-buttons">
              <button type="button" onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous story chapter"><ArrowLeft size={18} /></button>
              <button type="button" onClick={() => swiperRef.current?.slideNext()} aria-label="Next story chapter"><ArrowRight size={18} /></button>
            </div>
            <a className="about-story-slider-next" href="#about-capabilities">Explore our capabilities <ArrowUpRight size={16} /></a>
          </div>
          <span className="about-story-live-label" aria-live="polite">{chapter.eyebrow}</span>
        </div>
      </section>
    </>
  );
}

