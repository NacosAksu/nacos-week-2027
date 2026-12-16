import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { Squiggle, Arrow } from './Hero';

// Phases and dates from the Activity Structures doc. Dates before Conference Day (Fri 26 Feb) are proposed.
const steps = [
  { name: 'Registration', text: 'Opens by 4 January 2027. Form a team of 3 to 5, pick a track and send a one-line problem statement.' },
  { name: 'Kick-off', text: 'Saturday 23 January: problem briefs from each sector partner, the rules, the judging criteria and your mentors.' },
  { name: 'Four-week build', text: 'Discovery, build, test and polish, with weekly check-ins in an FCIT lab and a mentor review each week. Final demo, pitch deck and code are due Saturday 20 February.' },
  { name: 'Finals', text: 'The judges pick one finalist per track. On Conference Day, Friday 26 February, each finalist pitches for 5 minutes and takes 3 minutes of questions. Winners are announced on the day.' },
  { name: 'Incubation', text: 'Winning teams become the first incubation cohort at the FCIT Tech Hub, turning projects into ventures.' }
];

// asPage: this section opens its own page, so its heading is the page's h1
export const Hackathon: React.FC<{ asPage?: boolean }> = ({ asPage = false }) => {
  const Heading = asPage ? 'h1' : 'h2';
  const { links } = siteConfig;

  return (
    <section className="tf-section tf-dark" id="hackathon" aria-labelledby="hack-title">
      <div className="wrap">
        <div className="tf-agenda__top">
          <p className="tf-eyebrow"><Squiggle /> 23 Jan to 26 Feb 2027</p>
          <Heading id="hack-title" className="tf-title">Hackathon</Heading>
          <p className="tf-agenda__mark">Confluence</p>
        </div>

        <p className="tf-statement tf-statement--sm">
          <span className="tf-dim">Student teams build software against briefs set by sector partners. </span>
          Four weeks of building with mentors, ending in live finalist pitches on Conference Day.
        </p>

        <ol className="tf-agenda">
          {steps.map((s, i) => (
            <li key={s.name}>
              <span className="tf-agenda__n">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="tf-agenda__name">{s.name}</h3>
              <p className="tf-agenda__text"><Squiggle /> {s.text}</p>
            </li>
          ))}
        </ol>

        <ul className="tf-facts">
          <li><span>Tracks</span>Energy, Finance, Oil &amp; Gas, Medicine</li>
          <li><span>Judging, 100 points</span>Relevance to the track 25, technical execution 25, innovation 20, feasibility and impact 20, pitch 10</li>
          <li><span>Safeguard</span>Students keep full ownership of their intellectual property</li>
        </ul>

        <div className="tf-actions">
          {links.hackathonRegister ? (
            <a href={links.hackathonRegister} className="tf-pill"><Arrow /> Register for the hackathon</a>
          ) : (
            // No separate hackathon portal yet: the main form has a Hackathon option
            <Link to="/register" className="tf-pill"><Arrow /> Register your interest</Link>
          )}
          {!asPage && <Link to="/hackathon" className="tf-link tf-link--light">Hackathon details</Link>}
        </div>
      </div>
    </section>
  );
};
