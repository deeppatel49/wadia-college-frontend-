export interface NewsEventItem {
  id: number;
  type: 'news' | 'event';
  title: string;
  date: string;
  description: string;
  content: string[];
  image: string;
  department: string;
  readTimeOrDuration: string;
  locationOrAuthor: string;
}

export const newsEvents: NewsEventItem[] = [
  {
    id: 0,
    type: 'news',
    title: 'New Computer Lab Inaugurated',
    date: 'Jan 15, 2026',
    description: 'State-of-the-art computer lab with 100+ systems inaugurated by the Gujarat Education Minister.',
    content: [
      "The Vidyamandir Society celebrated a major academic milestone with the official inauguration of its brand-new, state-of-the-art computer laboratory. The ribbon-cutting ceremony was led by the Gujarat Education Minister, who lauded the institution's commitment to bridging the digital divide and offering modern, high-tech training to female students.",
      "The newly constructed laboratory is equipped with over 100 high-performance computer terminals running the latest software suites, fully air-conditioned interiors, high-speed dedicated fiber internet, and interactive digital projector screens. The facility is designed to support the expanding syllabus of our computer applications and digital vocational streams, including fashion design CAD and basic programming modules.",
      "During the inaugural address, the college administration announced that the lab will be open from 8:00 AM to 6:00 PM on weekdays, allowing students ample opportunity for self-study, digital research, and hands-on skill enhancement."
    ],
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80',
    department: 'Computer Science & IT',
    readTimeOrDuration: '3 min read',
    locationOrAuthor: 'Dr. Neha Shah (IT Director)'
  },
  {
    id: 1,
    type: 'event',
    title: 'Annual Cultural Festival "Utsav"',
    date: 'Feb 20-22, 2026',
    description: 'Three days of music, dance, drama, and art performances by our talented students.',
    content: [
      "Our campus is gearing up to host the highly anticipated three-day annual youth cultural festival, 'Utsav 2026'. The festival is scheduled to run from February 20 to 22, promising a vibrant showcase of talent, art, music, and regional heritage.",
      "Events will feature classical dance presentations, street plays (Nukkad Natak), fine arts exhibits, rangoli showcases, and an inter-college debate tournament. Over 30 neighboring colleges have registered to participate in the competitive categories, with panels of esteemed artists and performers invited to judge the events.",
      "The final evening of the festival will host a celebrity musical performance and the grand awards gala, where the college president will honor outstanding students for their academic, sports, and cultural achievements throughout the year."
    ],
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80',
    department: 'Cultural Committee',
    readTimeOrDuration: '3 Days Event',
    locationOrAuthor: 'Main Campus Auditorium & Grounds'
  },
  {
    id: 2,
    type: 'news',
    title: 'Placement Drive Success',
    date: 'Jan 10, 2026',
    description: '50+ final year students placed in top MNCs and banks with packages up to 8 LPA.',
    content: [
      "The Career Placement Cell is proud to announce the highly successful conclusion of its phase-one recruitment drive. Over 50 final-year students from the Commerce, Arts, and Vocational Streams have already secured job offers from top-tier national and multinational corporations.",
      "Prominent recruiters participating in this year's drive included Tata Consultancy Services (TCS), HDFC Bank, ICICI Bank, Infosys, and local financial advisory firms. The highest annual package offered touched 8 LPA, with the average package seeing a 15% increase compared to last year's placements.",
      "The Placement Officer congratulated the students and attributed this success to the rigorous pre-placement preparation program run by the college, which included regular mock interviews, aptitude test sessions, resume-building workshops, and communication masterclasses."
    ],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&q=80',
    department: 'Placement Cell',
    readTimeOrDuration: '4 min read',
    locationOrAuthor: 'Prof. Anil Mehta (Placement Head)'
  },
  {
    id: 3,
    type: 'event',
    title: 'Career Counseling Workshop',
    date: 'Feb 5, 2026',
    description: 'Expert guidance on career options in commerce, arts, management, and vocational fields.',
    content: [
      "To help students navigate the complex landscape of post-graduation opportunities, the college is organizing a comprehensive Career Counseling & Guidance Workshop on February 5, 2026.",
      "The event will feature keynote speeches by renowned career counseling experts, corporate HR heads, and successful alumni. Interactive breakout sessions will cover fields such as banking and finance, public administration (civil services preparation), postgraduate studies, law, and creative vocational careers in fashion and beauty.",
      "Individual counseling desks will also be set up, allowing students to have one-on-one sessions with professional counselors to resolve queries regarding course selections, exam preparations, and internship options."
    ],
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80',
    department: 'Admissions & Counseling Desk',
    readTimeOrDuration: '10:00 AM - 4:00 PM',
    locationOrAuthor: 'Block B Seminar Hall'
  }
];
