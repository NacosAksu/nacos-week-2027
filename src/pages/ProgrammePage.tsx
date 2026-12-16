import React from 'react';
import { Link } from 'react-router-dom';
import { Programme } from '../components/Programme';
import { WeekCalendar } from '../components/WeekCalendar';
import { Speakers } from '../components/Speakers';
import { PhotoCarousel } from '../components/PhotoCarousel';

export const ProgrammePage: React.FC = () => {
  return (
    <div style={{ paddingTop: 'var(--space-2xl)' }}>
      {/* Overview Pillars with photography */}
      <Programme asPage />

      {/* Day-by-day calendar and the Conference Day running order */}
      <WeekCalendar />

      {/* Confirmed Keynotes & Voices */}
      <Speakers />

      {/* Archive Carousel */}
      <PhotoCarousel />

      {/* Registration Callout */}
      <section className="section" style={{ background: 'var(--brand-deep)', color: 'var(--brand-off)' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 className="h2" style={{ color: 'var(--brand-off)', margin: '0 0 var(--space-md)' }}>
            Register for NACOS Week 2027
          </h2>
          <p className="lead" style={{ margin: '0 auto var(--space-xl)', color: 'var(--color-on-forest-muted)', maxWidth: '640px' }}>
            Open to every student at Akwa Ibom State University, from any faculty.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn--signal">
              Register &rarr;
            </Link>
            <Link to="/faq" className="btn btn--outline" style={{ borderColor: 'var(--brand-soft)', color: 'var(--brand-off)' }}>
              Venue &amp; FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
