import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { Squiggle } from './Hero';

// From "NACOS Week 2027 Confluence: Activity Structures". Only Conference Day is decided;
// mark a row fixed only when the committee confirms it.
const days = [
  {
    date: 'Sat 23 Jan to Sat 20 Feb',
    fixed: false,
    what: 'Innovation Hackathon: the four-week build',
    where: 'Online, with weekly check-ins in an FCIT lab'
  },
  {
    date: 'Mon 22 Feb',
    fixed: false,
    what: 'Opening Ceremony at 10:00, then the football quarter-finals',
    where: 'AKSU mini stadium'
  },
  {
    date: 'Tue 23 Feb',
    fixed: false,
    what: 'Football semi-finals, then Fashion Week and Pageantry in the evening',
    where: 'AKSU mini stadium, then Alchemy Lounge'
  },
  {
    date: 'Wed 24 Feb',
    fixed: false,
    what: 'Football final in the morning, then the Dinner and Award Night',
    where: 'AKSU mini stadium, then Alchemy Lounge'
  },
  {
    date: 'Thu 25 Feb',
    fixed: false,
    what: 'No events',
    where: ''
  },
  {
    date: 'Fri 26 Feb',
    fixed: true,
    what: 'Conference Day, the hackathon finals and the closing ceremony, with the Trade Fair all day',
    where: 'University Conference Centre, with the fair outside'
  }
];

const runOfShow: [time: string, segment: string][] = [
  ['8:30', 'Arrival, registration and accreditation'],
  ['9:30', 'Opening prayer, anthems and recognition of guests'],
  ['9:50', 'Welcome address by the President'],
  ['10:00', 'Remarks by the Dean of FCIT and the Vice-Chancellor or a representative'],
  ['10:20', 'Keynote: Confluence, computing across sectors'],
  ['11:00', 'Panel: Computing in Energy and Oil and Gas'],
  ['11:50', 'Panel: Computing in Finance and Medicine'],
  ['12:40', 'Break, networking and a visit to the Trade Fair'],
  ['13:30', 'Women in Tech panel'],
  ['14:20', 'Talk: Tech, law and the young founder'],
  ['14:50', 'Hackathon finalist pitches'],
  ['15:30', 'Sponsor showcase'],
  ['15:50', 'Hackathon winners announced and prizes presented'],
  ['16:05', 'Technical programme report'],
  ['16:20', 'Closing remarks, vote of thanks, formal close of NACOS Week 2027 and group photograph']
];

export const WeekCalendar: React.FC = () => (
  <section className="tf-section tf-dark" id="calendar" aria-labelledby="calendar-title">
    <div className="wrap">
      <div className="tf-agenda__top">
        <p className="tf-eyebrow"><Squiggle /> Calendar</p>
        <h2 id="calendar-title" className="tf-title">The week, day by day</h2>
        <p className="tf-agenda__mark">{siteConfig.event.datesLabel}</p>
      </div>

      <ol className="tf-agenda tf-agenda--dates">
        {days.map((d) => (
          <li key={d.date}>
            <span className="tf-agenda__n">
              {d.date}
              <small className={d.fixed ? 'is-fixed' : undefined}>{d.fixed ? 'Confirmed' : 'Proposed'}</small>
            </span>
            <h3 className="tf-agenda__name">{d.what}</h3>
            {d.where && <p className="tf-agenda__text"><Squiggle /> {d.where}</p>}
          </li>
        ))}
      </ol>
      <p className="tf-agenda__note">{siteConfig.event.datesNote} Venues are being confirmed with the university.</p>

      <h3 className="tf-agenda__sub">Conference Day, Friday 26 February</h3>
      <ol className="tf-agenda tf-agenda--dates tf-agenda--compact">
        {runOfShow.map(([time, segment]) => (
          <li key={time}>
            <span className="tf-agenda__n">{time}</span>
            <p className="tf-agenda__name">{segment}</p>
          </li>
        ))}
      </ol>
      <p className="tf-agenda__note">Proposed running order. Speakers and times may change.</p>
    </div>
  </section>
);
