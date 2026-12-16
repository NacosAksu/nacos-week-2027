import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { Squiggle, Arrow } from './Hero';
import { ImageSlot } from './ImageSlot';

// asPage: this section opens its own page, so its heading is the page's h1
export const Programme: React.FC<{ asPage?: boolean }> = ({ asPage = false }) => {
  const Heading = asPage ? 'h1' : 'h2';
  const { programme } = siteConfig;

  // In calendar order. photo is the image path without ".jpg"; each has a "-800" copy beside it.
  const events = [
    {
      name: 'Hackathon',
      photo: '/assets/photos/pillar-hackathon',
      photoLabel: 'Hackathon teams at work',
      photoW: '1600',
      when: programme.hackathon,
      text: 'Teams of 3 to 5 spend four weeks building against briefs from sector partners in the 4 tracks. One finalist per track pitches on Conference Day.',
      to: '/hackathon'
    },
    {
      name: 'Football Tournament',
      photo: '/assets/photos/pillar-football',
      photoLabel: 'Football tournament',
      photoW: '1080',
      when: programme.football,
      text: 'The week\'s biggest crowd. Knockout rounds from Monday, then the final and a female final or exhibition match, with trophy, medals and MVP.'
    },
    {
      name: 'Fashion & Pageantry',
      photo: '/assets/photos/pillar-fashion',
      photoLabel: 'Fashion & Pageantry runway',
      photoW: '1600',
      when: programme.fashion,
      text: 'One evening show: a runway for student designers, then the pageant finale and the crowning of the Royal Council of NACOS AKSU.'
    },
    {
      name: 'Dinner & Award Night',
      photo: '/assets/photos/pillar-dinner',
      photoLabel: 'Dinner & Award Night',
      photoW: '1600',
      when: programme.dinner,
      text: 'A ticketed, dress-code dinner with awards and entertainment, honouring students, partners and patrons.'
    },
    {
      name: 'Tech Conference Day',
      photo: '/assets/photos/pillar-conference',
      photoLabel: 'Tech Conference stage',
      photoW: '1600',
      when: programme.conference,
      text: 'The last day of the week: a keynote, sector panels, a Women in Tech panel, the hackathon finals and the closing ceremony.'
    },
    {
      name: 'Trade Fair',
      photo: '/assets/carousel/slide-09',
      photoLabel: 'Students at a sponsor\'s booth',
      photoW: '1600',
      when: programme.tradeFair,
      text: 'Sponsors, tech startups, student vendors and a Tech Corner of hackathon projects, open all day outside the Conference Day venue.',
      to: '/booth',
      toLabel: 'Book a booth'
    }
  ];

  return (
    <section className="tf-section" id="programme" aria-labelledby="programme-title">
      <div className="wrap">
        <header className="tf-head">
          <div>
            <p className="tf-eyebrow"><Squiggle /> What&apos;s on</p>
            <Heading id="programme-title" className="tf-title">Six events. One week.</Heading>
          </div>
          <div className="tf-head__side">
            <p className="tf-head__lead">
              A hackathon, a football tournament, fashion and pageantry, an awards dinner, a tech conference and a trade fair.
            </p>
            {!asPage && <Link to="/programme" className="tf-link"><Arrow /> Full programme</Link>}
          </div>
        </header>

        <ul className="tf-cards">
          {events.map((e, i) => (
            <li className="tf-card" key={e.name}>
              <div className="tf-card__top">
                <h3 className="tf-card__title">{e.name}</h3>
                <span className="tf-card__n">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <ImageSlot
                src={`${e.photo}.jpg`}
                srcSet={`${e.photo}-800.jpg 800w, ${e.photo}.jpg ${e.photoW}w`}
                sizes="(max-width: 639px) 100vw, (max-width: 999px) 50vw, 33vw"
                label={e.photoLabel}
                className="tf-card__photo"
              />
              <div className="tf-card__foot">
                <p className="tf-card__when">{e.when}</p>
                <p className="tf-card__text">{e.text}</p>
                {e.to && (
                  <Link to={e.to} className="tf-link"><Arrow /> {e.toLabel ?? 'How it works'}</Link>
                )}
              </div>
            </li>
          ))}
          <li className="tf-card tf-card--dark">
            <div className="tf-card__top">
              <h3 className="tf-card__title">Want to be involved?</h3>
              <Squiggle />
            </div>
            <div className="tf-card__foot">
              <Link to="/partner" className="tf-pill tf-pill--white"><Arrow /> Partner with us</Link>
              <Link to="/volunteer" className="tf-link tf-link--light">Or join the volunteer crew</Link>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
