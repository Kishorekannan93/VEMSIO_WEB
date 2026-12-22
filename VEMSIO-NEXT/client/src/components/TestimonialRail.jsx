import { A11y, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import './TestimonialRail.css';

const samples = [
  'Clear spatial outputs make it easier to understand site conditions and communicate the next step.',
  'A well-prepared map brings measurements, features and project context into one useful view.',
  'Reliable mapping information helps our project team move from field data to practical decisions.',
];

export default function TestimonialRail({ context = 'project teams' }) {
  return (
    <section className="testimonial-rail" aria-label="Sample testimonial carousel">
      <div className="testimonial-rail-heading">
        <div>
          <span className="eyebrow">DEMO CONTENT · SAMPLE FEEDBACK</span>
          <h2>Clear information.<br /><em>Confident next steps.</em></h2>
        </div>
        <p>These example quotes are placeholders for approved VEMSIO client feedback.</p>
      </div>
      <Swiper
        modules={[A11y, Autoplay]}
        slidesPerView={1}
        spaceBetween={16}
        loop
        speed={650}
        autoplay={{ delay: 4800, disableOnInteraction: false, pauseOnMouseEnter: true }}
        breakpoints={{ 760: { slidesPerView: 2 }, 1120: { slidesPerView: 3 } }}
        className="testimonial-rail-swiper"
        aria-label={`Sample feedback from ${context}`}
      >
        {samples.map((quote, index) => (
          <SwiperSlide key={quote}>
            <article className="testimonial-sample-card">
              <span className="testimonial-sample-index">SAMPLE / {String(index + 1).padStart(2, '0')}</span>
              <div className="testimonial-sample-rating" role="img" aria-label="Illustrative five star demo rating">
                <span aria-hidden="true">{'\u2605\u2605\u2605\u2605\u2605'}</span><small>DEMO RATING</small>
              </div>
              <blockquote>“{quote}”</blockquote>
              <div><strong>Project team</strong><span>Illustrative demo copy · no client attribution</span></div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
