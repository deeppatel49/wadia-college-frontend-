'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Phone,
  Play,
  Quote,
  Sparkles,
  X,
} from 'lucide-react';
import { navigationGroups, routeByKey, routeByPath, SITE_URL } from '../app/siteRoutes';

const COLLEGE_NAME = "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts";
const CAMPUS_NAME = `Vidyamandir Society's ${COLLEGE_NAME}`;
const BASE_PHOTO = '/uploads/seed/';
const VMS_LOGO = '/assets/vidyamandir-society-logo.png';
const committeeNames = [
  'SC/ST Cell',
  'Anti-Discrimination Cell',
  'Equal Opportunity Cell',
  'Anti-Ragging Cell',
  "Women's Development Cell",
  'Grievance Redressal Cell',
  'Psychology Cell',
  'SSIP',
  'Cyber Cell',
  'Cultural Committee',
  'Exam Committee',
];

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function parseJson(value, fallback = {}) {
  if (!value) return fallback;
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function plainText(value = '') {
  return String(value)
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/p>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function itemLabel(item) {
  return item?.title || item?.name || item?.post_title || item?.course_name || 'College resource';
}

function assetUrl(url, fallback = '') {
  if (!url) return fallback;
  return url;
}

function collegeLogoUrl(collegeInfo = {}) {
  const configured = String(collegeInfo.logo_url || '').trim();
  return configured && !configured.endsWith('/college-crest.jpg') ? configured : VMS_LOGO;
}

function slideImageUrl(value) {
  const image = String(value || '');
  const bundledSlide = image.match(/(?:^\/|\/|^)((?:hero-(?:aerial|facade|students)|campus-seminar|infra-library)\.jpg)$/i);
  return bundledSlide ? `/assets/${bundledSlide[1]}` : image || '/assets/hero-aerial.jpg';
}

function safePageUrl(value, fallback) {
  const url = String(value || '').trim();
  if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
  const legacyPaths = {
    '/academics': '/about/college',
    '/academics#courses': '/about/college/courses',
    '/academics#fees': '/about/college/fee-structure',
    '/about-trust': '/about/vidyamandir-trust',
    '/about-trust#history': '/about/vidyamandir-trust',
    '/about-trust#organogram': '/about/vidyamandir-trust',
    '/about-trust#trustees-message': '/about/vidyamandir-trust',
    '/about-college': '/about/college',
    '/about-college#principal-message': '/about/college/principals-message',
    '/about-college#idp': '/about/college/institutional-development-plan',
    '/about-college#prospectus': '/about/college/prospectus',
    '/staff': '/about/college/staff',
    '/student-corner#notices': '/student-corner/notices',
    '/student-corner#calendar': '/student-corner/academic-calendar',
    '/student-corner#syllabus': '/student-corner/syllabus',
    '/student-corner#exams': '/student-corner/examinations',
    '/student-corner#papers': '/student-corner/previous-exam-papers',
    '/student-corner#vnsgu': '/student-corner/vnsgu-links',
    '/campus-life': '/campus-life',
    '/naac#aqar': '/naac/aqar',
    '/naac#other-naac': '/naac/documents',
    '/naac#iqac': '/naac/iqac',
    '/committees': '/cells-and-committees',
    '/committees#womens-development-cell': '/cells-and-committees',
    '/committees#ssip': '/cells-and-committees',
    '/committees#grievance-redressal-cell': '/cells-and-committees',
    '/contact': '/contact-us',
    '/feedback': '/feedback-forms',
    '/magazine': '/vidya-e-magazine',
    '/iks': '/indian-knowledge-system',
    '/nss-sports#nss': '/nss',
    '/nss-sports#sports': '/sports',
    '/nirf-gsirf#nirf': '/nirf',
    '/nirf-gsirf#gsirf': '/gsirf',
    '/best-practices#journal': '/best-practices/wadia-research-journal',
    '/best-practices#library': '/best-practices/library-new-arrivals',
    '/best-practices#placement': '/best-practices/placement',
  };
  if (legacyPaths[url.toLowerCase()]) return legacyPaths[url.toLowerCase()];
  if (url.startsWith('/')) {
    const path = url.split(/[?#]/)[0];
    if (routeByPath.has(path)) return path;
  }
  return fallback;
}

function navigationForSite(items) {
  const activeItems = asArray(items).filter((item) =>
    item.is_active !== false &&
    Number(item.is_active) !== 0 &&
    item.parent_id !== null &&
    item.parent_id !== undefined
  );
  return navigationGroups.map((group) => ({
    ...group,
    items: group.items.map(([label, href]) => {
      const configured = activeItems.find((item) => safePageUrl(item.url, '') === href);
      return [configured?.label || label, href];
    }),
  }));
}

function Header({ collegeInfo = {}, contactInfo = {}, navigation = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const logo = collegeLogoUrl(collegeInfo);
  const menuGroups = navigationForSite(navigation);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="shell utility-inner">
          <span className="utility-motto">Learning. Leadership. Liberation.</span>
          <div className="utility-links">
            <a href={`mailto:${contactInfo.email || collegeInfo.top_email || 'office@zfwadiacollege.ac.in'}`}><Mail size={13} /> {contactInfo.email || collegeInfo.top_email || 'College office'}</a>
            <a href={`tel:${(contactInfo.phone || collegeInfo.top_phone || '').replace(/[^\d+]/g, '')}`}><Phone size={13} /> {contactInfo.phone || collegeInfo.top_phone || 'Contact office'}</a>
          </div>
        </div>
      </div>

      <div className="masthead">
        <div className="shell masthead-inner">
          <a className="brand" href="/" aria-label={`${COLLEGE_NAME} home`}>
            <img className="brand-mark" src={logo} alt="Vidyamandir Society logo" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = VMS_LOGO; }} />
            <span className="brand-copy">
              <strong>{COLLEGE_NAME}</strong>
            </span>
          </a>
          <a className="apply-button" href="https://gcas.gujgov.edu.in/" target="_blank" rel="noopener noreferrer">Admission Inquiry <ArrowUpRight size={15} /></a>
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      <nav className={`nav-bar ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        <div className="shell nav-inner">
          <a className="nav-home" href="/" onClick={() => setMenuOpen(false)}>Home</a>
          {menuGroups.map((group) => (
            <details className="nav-group" key={group.label}>
              <summary>{group.label}<ChevronDown size={13} /></summary>
              <div className="nav-dropdown">
                {group.items.map(([label, href]) => (
                  <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={13} /></a>
                ))}
              </div>
            </details>
          ))}
          <a className="nav-contact" href="/contact-us" onClick={() => setMenuOpen(false)}>Contact <ArrowUpRight size={13} /></a>
        </div>
      </nav>
    </header>
  );
}

function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span />{children}</div>;
}

function SectionHeading({ eyebrow, title, text, light = false, centered = false }) {
  return (
    <div className={`section-heading ${light ? 'heading-light' : ''} ${centered ? 'heading-centered' : ''}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ResourceCard({ item, icon: Icon = BookOpen, compact = false }) {
  const url = item.file_url || item.attachment_url || item.notification_pdf_url || item.url || '';
  const description = plainText(item.description || item.summary || item.subtitle || '');
  return (
    <article className={`resource-card ${compact ? 'resource-compact' : ''}`}>
      <div className="resource-icon"><Icon size={18} /></div>
      <div className="resource-copy">
        <h3>{itemLabel(item)}</h3>
        {item.academic_year && <span className="resource-year">{item.academic_year}</span>}
        {description && <p>{description}</p>}
      </div>
      {url ? (
        <a href={assetUrl(url)} target={url.startsWith('http') ? '_blank' : undefined} rel={url.startsWith('http') ? 'noreferrer' : undefined} className="resource-link" aria-label={`Open ${itemLabel(item)}`}>
          <ArrowUpRight size={17} />
        </a>
      ) : <span className="resource-link resource-pending" title="The college will add this resource"><ArrowRight size={16} /></span>}
    </article>
  );
}

function SectionFeature({ section, fallbackTitle, fallbackText, id }) {
  if (!section && !fallbackTitle) return null;
  const metadata = parseJson(section?.metadata_json, {});
  const title = section?.title || fallbackTitle;
  const description = plainText(section?.content_html || fallbackText || section?.subtitle || '');
  const image = section?.image_url;
  const milestones = Array.isArray(metadata.nodes) ? metadata.nodes : [];
  const levels = Array.isArray(metadata.levels) ? metadata.levels : [];
  const pillars = Array.isArray(metadata.pillars) ? metadata.pillars : [];
  return (
    <article id={id || section?.slug} className="feature-card">
      {image && <img className="feature-image" src={image} alt={title} loading="lazy" />}
      <div className="feature-body">
        <span className="card-kicker">{section?.subtitle || 'From our institution'}</span>
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        {milestones.length > 0 && <div className="affiliation-chart">{milestones.map((node, index) => <div className="affiliation-node" key={`${node.name}-${index}`}><small>{node.tier}</small><strong>{node.name}</strong><span>{node.badge}</span></div>)}</div>}
        {levels.length > 0 && <div className="organogram-list">{levels.map((level) => <div key={level.level}><small>LEVEL {level.level}</small><strong>{level.title}</strong><span>{asArray(level.members).join(' · ')}</span></div>)}</div>}
        {pillars.length > 0 && <ul className="feature-points">{pillars.map((pillar) => <li key={pillar}>{pillar}</li>)}</ul>}
        {(metadata.vision || asArray(metadata.mission).length > 0) && <div className="vision-list">{metadata.vision && <p><strong>Our vision</strong>{metadata.vision}</p>}{asArray(metadata.mission).length > 0 && <div><strong>Our mission</strong><ul>{metadata.mission.map((mission) => <li key={mission}>{mission}</li>)}</ul></div>}</div>}
        {metadata.author_name && <span className="feature-author">{metadata.author_name}{metadata.author_designation ? ` · ${metadata.author_designation}` : ''}</span>}
      </div>
    </article>
  );
}

function LeadershipMessages({ trusteeMessage, principalMessage }) {
  const messages = [
    {
      key: 'trustee-message',
      section: trusteeMessage,
      title: "Trustees' Message",
      author: 'Board of Trustees',
      designation: 'Vidyamandir Society, Surat',
      image: '/assets/leader-trustee.jpg',
      seedImageName: 'leader-trustee.jpg',
      href: '/about/vidyamandir-trust#trustee-message',
      className: 'leadership-message-trustees',
      fallbackText: 'Education is the truest foundation of women’s dignity and societal progress. Guided by Strishiksha Jagtaarini, we empower young women with knowledge, character, and self-reliance.',
    },
    {
      key: 'principal-message',
      section: principalMessage,
      title: "Principal's Message",
      author: 'Dr. Principal (I/C)',
      designation: "Principal, Z.F. Wadia Women's College & N.K. Jhota College",
      image: '/assets/leader-principal.jpg',
      seedImageName: 'leader-principal.jpg',
      href: '/about/college/principals-message',
      className: 'leadership-message-principal',
      fallbackText: 'At Z.F. Wadia Women’s College, we mentor every young woman to achieve academic distinction, critical inquiry, and professional readiness rooted in timeless ethical values.',
    },
  ];

  return (
    <section className="leadership-messages" aria-label="Messages from college leadership">
      <div className="leadership-message-grid">
        {messages.map((message) => {
          const metadata = parseJson(message.section?.metadata_json, {});
          const author = metadata.author_name || message.author;
          const description = plainText(metadata.quote_preview || message.section?.content_html || message.fallbackText);
          const excerpt = description.length > 230 ? `${description.slice(0, 227).trimEnd()}…` : description;
          const sectionImage = message.section?.image_url;
          const image = sectionImage?.endsWith(message.seedImageName) ? message.image : sectionImage || message.image;

          return (
            <article className={`leadership-message-card ${message.className}`} key={message.key}>
              <img
                className="leadership-message-photo"
                src={image}
                alt={`${author}, ${message.title}`}
                loading="lazy"
              />
              <h2 className="leadership-message-title">{message.section?.title || message.title}</h2>
              <p className="leadership-message-excerpt">{excerpt}</p>
              <a className="leadership-message-link" href={message.href}>
                Read More <ChevronRight size={17} aria-hidden="true" />
              </a>
              <p className="leadership-message-author">
                <strong>{author}</strong>
                <span>{metadata.author_designation || message.designation}</span>
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function CampusHero({ slides }) {
  const fallbackSlides = [
    { title: 'Campus facade', image_url: '/assets/hero-facade.jpg' },
    { title: 'Campus view', image_url: '/assets/hero-aerial.jpg' },
    { title: 'Students on campus', image_url: '/assets/hero-students.jpg' },
    { title: 'Campus seminar', image_url: '/assets/campus-seminar.jpg' },
    { title: 'College library', image_url: '/assets/infra-library.jpg' },
  ];
  const supplementarySlides = [
    { title: 'Campus seminar', image_url: '/assets/campus-seminar.jpg' },
    { title: 'College library', image_url: '/assets/infra-library.jpg' },
  ];
  const availableSlides = [...(slides.length ? slides : fallbackSlides), ...supplementarySlides]
    .filter((item, index, list) => list.findIndex((candidate) => slideImageUrl(candidate.image_url) === slideImageUrl(item.image_url)) === index)
    .slice(0, 5);
  const firstSlide = availableSlides.findIndex((item) => /hero-facade\.jpg$/i.test(slideImageUrl(item.image_url)));
  const [active, setActive] = useState(firstSlide >= 0 ? firstSlide : 0);

  useEffect(() => {
    if (availableSlides.length < 2) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % availableSlides.length), 5000);
    return () => window.clearInterval(timer);
  }, [availableSlides.length]);

  const change = (step) => setActive((current) => (current + step + availableSlides.length) % availableSlides.length);

  return (
    <section className="hero" id="home" aria-label="Welcome to the college">
      {availableSlides.map((item, index) => (
        <div key={`${item.title}-${index}`} className={`hero-photo ${index === active ? 'hero-photo-active' : ''}`} style={{ backgroundImage: `url("${slideImageUrl(item.image_url)}")` }} aria-hidden="true" />
      ))}
      <div className="shell hero-content hero-content-minimal">
        <div className="hero-identity">
          <h1 className="sr-only">Vidyamandir Society’s Z.F. Wadia Women’s College and N.K. Jhota College of Commerce and Arts</h1>
          <p className="hero-motto" lang="gu">સ્ત્રીશિક્ષા જગતારિણી</p>
        </div>
      </div>
      <div className="hero-controls">
        <div className="hero-arrows">
          <button type="button" onClick={() => change(-1)} aria-label="Previous slide"><ChevronLeft size={17} /></button>
          <button type="button" onClick={() => change(1)} aria-label="Next slide"><ChevronRight size={17} /></button>
        </div>
        <div className="hero-indicators" aria-label="Hero slides">
          {availableSlides.map((item, index) => <button key={item.title} onClick={() => setActive(index)} className={index === active ? 'active' : ''} aria-label={`Show slide ${index + 1}`} />)}
        </div>
      </div>
    </section>
  );
}

function LiveUpdateSlider({ items = [] }) {
  const [updates, setUpdates] = useState(items);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setUpdates(items);
    setActive(0);
  }, [items]);

  useEffect(() => {
    let mounted = true;
    const refreshUpdates = async () => {
      try {
        const response = await fetch('/api/public/notices', { cache: 'no-store' });
        if (!response.ok) throw new Error(`Notices request failed with HTTP ${response.status}.`);
        const data = await response.json();
        if (mounted) {
          setUpdates(asArray(data.items));
          setActive(0);
        }
      } catch (error) {
        if (mounted) console.error('[Website] Unable to refresh live notices:', error);
      }
    };

    refreshUpdates();
    const refreshTimer = window.setInterval(refreshUpdates, 60_000);
    return () => {
      mounted = false;
      window.clearInterval(refreshTimer);
    };
  }, []);

  useEffect(() => {
    if (updates.length < 2) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % updates.length), 5000);
    return () => window.clearInterval(timer);
  }, [updates.length]);

  const change = (step) => setActive((current) => (current + step + updates.length) % updates.length);
  return (
    <section className="live-update-strip" aria-label="Live college updates">
      <div className="shell live-update-inner">
        <span className="live-update-badge"><span className={`live-dot ${updates.length ? '' : 'live-dot-idle'}`} />{updates.length ? 'Live updates' : 'Notice board'}</span>
        {updates.length ? (
          <div className="live-update-viewport" aria-live="polite">
            <div className="live-update-track" style={{ transform: `translateX(-${active * 100}%)` }}>
              {updates.map((item, index) => {
                const href = item.attachment_url || item.external_url || '/student-corner/notices';
                const itemDate = item.notice_date ? new Date(`${item.notice_date}T00:00:00`) : null;
                const itemDateLabel = itemDate && !Number.isNaN(itemDate.valueOf())
                  ? itemDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
                  : 'Notice';
                return (
                  <a
                    className="live-update-slide"
                    href={href}
                    key={item.id || `${item.title}-${index}`}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    tabIndex={index === active ? 0 : -1}
                    aria-hidden={index !== active}
                  >
                    <time>{itemDateLabel}</time>
                    <span className="live-update-copy"><strong>{item.title}</strong><small>{item.summary || 'Read the college notice'}</small></span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="live-update-empty">No new notices right now. Check the notice board for college updates.</p>
        )}
        <div className="live-update-controls">
          {updates.length > 1 && (
            <>
              <button type="button" onClick={() => change(-1)} aria-label="Previous notice"><ChevronLeft size={17} /></button>
              <span>{active + 1} / {updates.length}</span>
              <button type="button" onClick={() => change(1)} aria-label="Next notice"><ChevronRight size={17} /></button>
            </>
          )}
          <a href="/student-corner/notices" aria-label="View all notices"><ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}

function NoticeCard({ items = [], title, icon: Icon = CalendarDays, accent = false, emptyText }) {
  return (
    <div className={`notice-column ${accent ? 'notice-accent' : ''}`}>
      <div className="column-heading"><span className="column-icon"><Icon size={15} /></span><h3>{title}</h3><span className="column-count">{String(items.length).padStart(2, '0')}</span></div>
      <div className="notice-list">
        {items.length ? items.slice(0, 4).map((item, index) => {
          const date = item.notice_date ? new Date(`${item.notice_date}T00:00:00`) : null;
          const dateLabel = date && !Number.isNaN(date.valueOf()) ? `${String(date.getDate()).padStart(2, '0')} ${date.toLocaleString('en', { month: 'short' })}` : 'Update';
          const href = item.attachment_url || item.external_url || '#notices';
          return (
            <a className="notice-item" href={href} key={item.id || `${item.title}-${index}`} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
              <span className="notice-date"><strong>{dateLabel.split(' ')[0]}</strong><small>{dateLabel.split(' ')[1] || 'NOW'}</small></span>
              <span className="notice-text"><strong>{item.title}</strong><small>{item.summary || item.category?.replaceAll('_', ' ') || 'College update'}</small></span>
              <ArrowUpRight className="notice-arrow" size={14} />
            </a>
          );
        }) : <p className="empty-note">{emptyText || 'Updates will be shared here by the college.'}</p>}
      </div>
      <a className="text-link" href="/student-corner/notices">View all updates <ArrowRight size={14} /></a>
    </div>
  );
}

function CampusGallerySlider({ images }) {
  const fallbackImages = [
    { title: 'Our campus', media_url: '/assets/hero-facade.jpg' },
    { title: 'Campus life', media_url: '/assets/campus-seminar.jpg' },
  ];
  const slides = images.length >= 2
    ? images
    : [
      ...images,
      ...fallbackImages.filter((fallback) => !images.some((image) =>
        slideImageUrl(image.thumbnail_url || image.media_url) === slideImageUrl(fallback.media_url)
      )).slice(0, 2 - images.length),
    ];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setActive(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  const change = (step) => setActive((current) => (current + step + slides.length) % slides.length);

  return (
    <div
      className="campus-carousel"
      aria-label="Campus photo slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className="campus-carousel-stage" aria-live="off">
        {slides.map((image, index) => (
          <a
            className={`campus-carousel-slide ${index === active ? 'campus-carousel-slide-active' : ''}`}
            href="/gallery"
            key={image.id || image.title}
            tabIndex={index === active ? 0 : -1}
            aria-hidden={index !== active}
          >
            <img src={slideImageUrl(image.thumbnail_url || image.media_url)} alt={image.title} loading="lazy" />
            <span className="campus-carousel-caption">
              <small>Campus moments</small>
              <strong>{image.title}</strong>
            </span>
          </a>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="campus-carousel-controls">
          <div className="campus-carousel-dots" aria-label="Choose a campus photo">
            {slides.map((image, index) => (
              <button
                type="button"
                key={image.id || image.title}
                className={index === active ? 'active' : ''}
                onClick={() => setActive(index)}
                aria-label={`Show photo ${index + 1}: ${image.title}`}
                aria-current={index === active ? 'true' : undefined}
              />
            ))}
          </div>
          <div className="campus-carousel-arrows">
            <button type="button" onClick={() => change(-1)} aria-label="Previous campus photo"><ChevronLeft size={17} /></button>
            <button type="button" onClick={() => change(1)} aria-label="Next campus photo"><ChevronRight size={17} /></button>
          </div>
        </div>
      )}
    </div>
  );
}

function NoticeGallery({ site }) {
  const notices = asArray(site.notices);
  const gallery = asArray(site.gallery);
  const student = notices.filter((item) => ['student_update', 'exam', 'live_notice', 'scholarship'].includes(item.category));
  const latest = notices.filter((item) => item.category === 'latest_update');
  const images = gallery.filter((item) => item.show_on_home_slider || item.category === 'Life at Campus').slice(0, 3);
  return (
    <section className="updates-section" id="notices">
      <div className="shell">
        <div className="updates-grid">
          <NoticeCard title="Student updates" items={student} icon={GraduationCap} emptyText="Academic notices, examination dates, and student services." />
          <NoticeCard title="Latest updates" items={latest} icon={Sparkles} accent emptyText="The latest news, events, and achievements from campus." />
          <div className="gallery-column">
            <div className="column-heading"><span className="column-icon"><ArrowUpRight size={15} /></span><h3>Campus moments</h3><a href="/gallery" aria-label="Explore the gallery"><ArrowUpRight size={16} /></a></div>
            <CampusGallerySlider images={images} />
            <a className="text-link" href="/gallery">See campus life <ArrowRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeFacilities({ gallery }) {
  const configuredFacilities = gallery.filter((item) =>
    item.show_in_infra && item.is_published !== false && item.media_type !== 'reel' && item.media_type !== 'video' && (item.thumbnail_url || item.media_url)
  );
  const fallbackFacilities = [
    { title: 'Laboratory', media_url: '/assets/facility-canteen.jpg' },
    { title: 'Auditorium', media_url: '/assets/facility-auditorium.jpg' },
    { title: 'Class Room', media_url: '/assets/facility-classrooms.jpg' },
    { title: 'Play Ground', media_url: '/assets/facility-sports-ground.jpg' },
    { title: 'Hostel', media_url: '/assets/facility-building.jpg' },
    { title: 'Campus', media_url: '/assets/facility-garden.jpg' },
  ];
  const facilities = [
    ...configuredFacilities,
    ...fallbackFacilities.filter((fallback) => !configuredFacilities.some((facility) =>
      slideImageUrl(facility.thumbnail_url || facility.media_url) === slideImageUrl(fallback.media_url)
    )),
  ].slice(0, 6);

  return (
    <section className="home-facilities-section" aria-labelledby="home-facilities-title">
      <div className="shell">
        <div className="home-facilities-heading">
          <span className="home-facilities-mark" aria-hidden="true"><Landmark size={17} /></span>
          <h2 id="home-facilities-title">Infrastructure &amp; Facilities</h2>
        </div>
        <div className="home-facilities-grid">
          {facilities.map((facility, index) => (
            <article className="home-facility-card" key={facility.id || `${facility.title}-${index}`} tabIndex={0}>
              <img src={slideImageUrl(facility.thumbnail_url || facility.media_url)} alt={facility.title} loading="lazy" />
              <span className="home-facility-label">
                <strong>{facility.title}</strong>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DocumentGroup({ title, documents = [], yearLabel, emptyText = 'Documents will be published by the college.' }) {
  return (
    <div className="document-group">
      <div className="document-group-heading"><h3>{title}</h3>{yearLabel && <span>{yearLabel}</span>}</div>
      {documents.length ? <div className="document-list">{documents.map((doc, index) => <ResourceCard key={doc.id || `${doc.title}-${index}`} item={doc} compact />)}</div> : <p className="empty-inline">{emptyText}</p>}
    </div>
  );
}

function ContentSection({ id, className = '', children, eyebrow, title, text, light = false }) {
  return (
    <section className={`content-section ${className}`} id={id}>
      <div className="shell">
        {title && <SectionHeading eyebrow={eyebrow} title={title} text={text} light={light} />}
        {children}
      </div>
    </section>
  );
}

function StaffDirectory({ staff }) {
  const categories = ['GIA', 'SFI', 'ADHOC', 'VISITING'];
  return (
    <ContentSection id="staff" className="section-tint" eyebrow="Our people" title="The people who make it possible" text="Teaching and non-teaching staff profiles, qualifications, experience, and scholarly contributions.">
      {staff.length ? (
        <div className="staff-grid">
          {staff.map((member, index) => (
            <article className="staff-card" key={member.id || member.name}>
              <div className="staff-avatar">{member.photo_url ? <img src={member.photo_url} alt={member.name} loading="lazy" /> : <span>{(member.name || 'Z').split(' ').slice(-1)[0].slice(0, 1)}</span>}</div>
              <div className="staff-details"><span className="staff-category">{member.staff_type === 'non_teaching' || member.category === 'NON_TEACHING' ? 'Non-teaching' : member.category || categories[index % categories.length]}</span><h3>{member.name}</h3><p>{member.designation || member.department}</p><small>{member.qualification || 'Staff profile'}</small><div className="staff-facts"><span>{member.department}</span>{member.experience_years && <span>{member.experience_years} {member.experience_type || 'experience'}</span>}{Number(member.books_published) > 0 && <span>{member.books_published} books published</span>}{Number(member.research_papers) > 0 && <span>{member.research_papers} research papers</span>}{(member.phd_guideship === true || ['yes', 'true'].includes(String(member.phd_guideship).toLowerCase()) || Number(member.phd_guideship) > 0) && <span>Ph.D. guide · {member.phd_students_count || 0} students</span>}</div></div>
            </article>
          ))}
        </div>
      ) : <EmptyState text="Staff profiles will be added by the college administration." />}
      <div className="category-pills">{categories.map((category) => <span key={category}>{category}</span>)}<span>Non-teaching</span></div>
    </ContentSection>
  );
}

function EmptyState({ text }) {
  return <div className="empty-state"><BookOpen size={22} /><p>{text}</p></div>;
}

function ContactForm({ contact }) {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setBusy(true);
    setStatus('');
    const values = Object.fromEntries(new FormData(formElement).entries());
    try {
      const response = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to send your message.');
      setStatus(result.message || 'Thank you. Your message has been received.');
      formElement.reset();
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row"><label>Your name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label></div>
      <div className="form-row"><label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label><label>Subject<input name="subject" required /></label></div>
      <label>Your message<textarea name="message" rows="4" required /></label>
      <button className="button button-gold" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send an enquiry'}<ArrowRight size={16} /></button>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}

function Footer({ settings, collegeInfo, contactInfo }) {
  const socials = asArray(settings.social_links).filter((item) => item.active !== false);
  const email = 'wadiacollegesurat@gmail.com';
  const phone = '02612478061';
  const address = 'Athwalines, Jawaharlal Nehru Marg, Surat -395001';
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-about">
          <a href="/" className="footer-brand"><img src={collegeLogoUrl(collegeInfo)} alt="" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = VMS_LOGO; }} /><span><strong>{COLLEGE_NAME}</strong></span></a>
          <p>{collegeInfo.motto || 'A community for learning, ambition, and possibility.'}</p>
          <div className="footer-socials">{socials.map((social) => <a href={social.url} key={social.platform} target="_blank" rel="noreferrer" aria-label={social.platform}>{social.platform.slice(0, 1)}</a>)}</div>
        </div>
        <div className="footer-column"><span className="footer-label">Explore</span><a href="/about/vidyamandir-trust">Our story</a><a href="/about/college/courses">Academics</a><a href="/student-corner">Student corner</a><a href="/campus-life">Campus life</a><a href="/achievements">Achievements</a></div>
        <div className="footer-column"><span className="footer-label">Resources</span><a href="/student-corner/academic-calendar">Academic calendar</a><a href="/naac">NAAC & IQAC</a><a href="/vidya-e-magazine">Vidya E-Magazine</a><a href="/recruitment">Recruitment</a></div>
        <div className="footer-column footer-contact"><span className="footer-label">Find us</span><p><MapPin size={15} />{address}</p><a href={`tel:${phone}`}><Phone size={15} />{phone}</a><a href={`mailto:${email}`}><Mail size={15} />{email}</a><small>{contactInfo.office_hours || ''}</small></div>
      </div>
      <div className="footer-bottom"><div className="shell"><span>© {new Date().getFullYear()} {collegeInfo.copyright_text || CAMPUS_NAME}. All rights reserved.</span><span>Vidyamandir Society · Surat, Gujarat</span></div></div>
    </footer>
  );
}

function SocialRail({ settings }) {
  const links = asArray(settings.social_links).filter((link) => link.active !== false).slice(0, 3);
  return <aside className="social-rail" aria-label="Social media">{links.map((link, index) => <a key={link.platform} href={link.url} target="_blank" rel="noreferrer" aria-label={link.platform} title={link.platform}>{index === 0 ? 'f' : index === 1 ? '◎' : '▶'}</a>)}</aside>;
}

function PageIntro({ route }) {
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: route.title, item: `${SITE_URL}${route.path}` },
  ];
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };
  return (
    <section className="page-intro">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
      <div className="shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{route.title}</span></nav>
        <Eyebrow>Vidyamandir Society · Surat</Eyebrow>
        <h1>{route.title}</h1>
        <p>{route.description}</p>
      </div>
    </section>
  );
}

function PageLinks({ links }) {
  return <div className="page-link-grid">{links.map(([label, href, text]) => <a className="page-link-card" key={href} href={href}><span><h3>{label}</h3><p>{text}</p></span><ArrowUpRight size={18} /></a>)}</div>;
}

function InfoFeature({ section, fallbackTitle, fallbackText, eyebrow }) {
  return (
    <ContentSection className="page-feature-section" eyebrow={eyebrow || 'College information'} title={section?.title || fallbackTitle} text={section?.subtitle || ''}>
      <div className="page-feature-content">
        {section?.image_url && <img src={section.image_url} alt={section.title || fallbackTitle} loading="lazy" />}
        <div><p>{plainText(section?.content_html || fallbackText)}</p></div>
      </div>
    </ContentSection>
  );
}

function CollegeWelcomePopup({ onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = dialogRef.current?.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!dialogRef.current.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocus instanceof HTMLElement && previousFocus !== document.body) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <div className="welcome-popup-backdrop" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section ref={dialogRef} className="welcome-popup" role="dialog" aria-modal="true" aria-labelledby="welcome-popup-title" aria-describedby="welcome-popup-motto">
        <button ref={closeButtonRef} className="welcome-popup-close" type="button" onClick={onClose} aria-label="Close welcome popup"><X size={19} /></button>
        <span className="welcome-popup-mark" aria-hidden="true"><GraduationCap size={27} /></span>
        <p className="welcome-popup-kicker">Welcome to Surat</p>
        <h2 id="welcome-popup-title">Z.F. Wadia Women's College <span>&amp;</span> N.K. Jhota College of Commerce and Arts</h2>
        <p id="welcome-popup-motto" className="welcome-popup-motto" lang="gu">સ્ત્રીશિક્ષા જગતારિણી</p>
        <p className="welcome-popup-trust">Vidyamandir Society · Surat, Gujarat</p>
        <button className="welcome-popup-action" type="button" onClick={onClose}>Explore the college <ArrowRight size={16} /></button>
      </section>
    </div>
  );
}

function CollegeSite({ pageKey = 'home', initialData = null }) {
  const [site, setSite] = useState(initialData);
  const [activeGallery, setActiveGallery] = useState(null);
  const [welcomePopupOpen, setWelcomePopupOpen] = useState(false);
  const closeWelcomePopup = useCallback(() => setWelcomePopupOpen(false), []);

  useEffect(() => {
    if (initialData) return undefined;
    let active = true;
    fetch('/api/public/website', { cache: 'no-store' })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'The content service is unavailable.');
        return data;
      })
      .then((data) => { if (active) setSite(data); })
      .catch((error) => { if (active) console.error('[Website] Unable to load college content:', error); });
    return () => { active = false; };
  }, [initialData]);

  useEffect(() => {
    const storageKey = 'wadia-college-welcome-popup-seen';
    try {
      const navigation = window.performance.getEntriesByType('navigation')[0];
      const isRefresh = navigation?.type === 'reload';
      if (isRefresh || !window.sessionStorage.getItem(storageKey)) {
        window.sessionStorage.setItem(storageKey, 'true');
        setWelcomePopupOpen(true);
      }
    } catch (error) {
      console.error('[Website] Unable to save welcome popup session state:', error);
      setWelcomePopupOpen(true);
    }
  }, []);

  const data = site || {};
  const settings = data.settings || {};
  const collegeInfo = settings.college_info || {};
  const contactInfo = settings.contact_info || {};
  const sections = asArray(data.sections);
  const documents = asArray(data.documents);
  const courses = asArray(data.courses);
  const fees = asArray(data.fees);
  const staff = asArray(data.staff);
  const committees = asArray(data.committees);
  const gallery = asArray(data.gallery);
  const notices = useMemo(() => asArray(data.notices), [data.notices]);
  const achievements = asArray(data.achievements);
  const recruitments = asArray(data.recruitments);
  const seminars = asArray(data.seminars);
  const libraryArrivals = asArray(data.libraryArrivals);
  const sectionBySlug = useMemo(() => new Map(sections.map((section) => [section.slug, section])), [sections]);
  const docs = (module) => documents.filter((item) => item.module === module);
  const socialLinks = asArray(settings.social_links).filter((item) => item.active !== false);
  const feedbackLinks = asArray(settings.feedback_links);
  const vnsguLinks = asArray(settings.vnsgu_links);
  const infrastructure = gallery.filter((item) => item.show_in_infra);
  const photos = gallery.filter((item) => item.is_published !== false && item.media_type !== 'reel' && item.media_type !== 'video');
  const exhibition = gallery.filter((item) => item.media_type === 'reel' || item.media_type === 'video');
  const bestPracticeSections = sections.filter((section) => ['best_practice', 'best-practice', 'best_practices'].includes(section.module));
  const route = routeByKey.get(pageKey);

  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setActiveGallery(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const normalizeName = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const matchedCommitteeIds = new Set();
  const expectedCommittees = committeeNames.map((name, index) => {
    const expected = normalizeName(name);
    const existing = committees.find((item) => {
      const actual = normalizeName(item.name);
      return actual === expected || actual.startsWith(expected) || expected.startsWith(actual);
    });
    if (existing) matchedCommitteeIds.add(existing.id || existing.slug || existing.name);
    return existing || { name, slug: `committee-${index}`, objectives: '' };
  });
  const committeeCards = [...expectedCommittees, ...committees.filter((item) => !matchedCommitteeIds.has(item.id || item.slug || item.name))];
  const practiceRouteLinks = [
    ['Competitive exam classes', '/best-practices/competitive-exam-classes', 'Competitive examination classes and preparation support.'],
    ['Finishing School', '/best-practices/finishing-school', 'Finishing School resources and student development initiatives.'],
    ['Wadia Research Journal', '/best-practices/wadia-research-journal', 'Display the journal cover page and index only.'],
    ['National Task Force for Mental Health', '/best-practices/mental-health', 'Mental health resources and campus support information.'],
    ['Library new arrivals', '/best-practices/library-new-arrivals', 'Recently added reading and reference material.'],
    ['Career-oriented seminars', '/best-practices/career-seminars', 'Career awareness sessions and professional guidance.'],
    ['Placement', '/best-practices/placement', 'Placement support and related opportunities.'],
    ['National Education Policy 2020', '/best-practices/nep-2020', 'Institutional resources about NEP 2020.'],
    ['Innovation Club', '/best-practices/innovation-club', 'Ideas, innovation, and student-led initiatives.'],
    ['Social media', '/best-practices/social-media', 'Official college social media accounts.'],
  ];
  const aboutLinks = navigationGroups[0].items;
  const studentLinks = navigationGroups[1].items.filter(([label]) => label !== 'Feedback Forms');
  const selectedPractice = {
    'competitive-exams': ['competitive-exam-classes', 'Competitive Examination Classes', 'Targeted mentoring and preparation support for competitive examinations.'],
    'finishing-school': ['finishing-school', 'Finishing School', 'Career readiness, communication, and practical employability skills.'],
    'research-journal': ['wadia-research-journal', 'Wadia Research Journal', 'Only the journal cover page and index are displayed here.'],
    'mental-health': ['mental-health', 'National Task Force for Mental Health', 'College information about the National Task Force for Mental Health.'],
    'library-arrivals': ['library-arrivals', 'Library — New Arrivals', 'Recently added reading and reference material from the college library.'],
    'career-seminars': ['career-seminars', 'Career-Oriented Seminars', 'Career awareness sessions, expert talks, and professional guidance.'],
    placement: ['placement', 'Placement', 'Placement support and career opportunities for students.'],
    nep: ['nep-2020', 'National Education Policy 2020', 'Institutional resources and updates on NEP-2020 implementation.'],
    'innovation-club': ['innovation-club', 'Innovation Club', 'Ideas, innovation, entrepreneurship, and student-led initiatives.'],
    'social-media': ['social-media', 'Social Media', 'Official college social media channels and updates.'],
  }[pageKey];
  const practiceSection = selectedPractice && bestPracticeSections.find((item) =>
    (item.slug || '').includes(selectedPractice[0]) || item.title?.toLowerCase().includes(selectedPractice[1].toLowerCase().split(' ')[0])
  );

  let pageContent = null;
  if (pageKey === 'home') {
    pageContent = (
      <>
        <LiveUpdateSlider items={notices} />
        <CampusHero slides={asArray(data.heroSlides)} />
        <section className="welcome-band">
          <div className="shell welcome-layout">
            <div className="welcome-mark" aria-hidden="true"><span className="welcome-mark-inner">ZM</span><span>V.S.</span></div>
            <div className="welcome-copy">
              <Eyebrow>Welcome to Z.F. Wadia</Eyebrow>
              <h2>Education that makes room for <em>every possibility.</em></h2>
              <p>A Vidyamandir Society institution advancing women’s education in Surat through learning, opportunity, and community.</p>
              <a className="inline-link" href="/about/vidyamandir-trust">Discover our story <ArrowUpRight size={15} /></a>
            </div>
            <div className="welcome-image">
              <img src="/assets/welcome-campus.jpg" alt="Historic campus building and lawn" fetchPriority="high" />
              <span className="image-caption"><Landmark size={14} /> A place to learn and belong</span>
            </div>
          </div>
        </section>
        <LeadershipMessages
          trusteeMessage={data.trusteeMessage || sectionBySlug.get('trustee-message')}
          principalMessage={data.principalMessage || sectionBySlug.get('principal-message')}
        />
        <NoticeGallery site={data} />
        <HomeFacilities gallery={gallery} />
        <ContentSection className="home-highlights" eyebrow="Explore the college" title="Everything you need to know" text="Find essential college information, academic resources, and campus updates.">
          <PageLinks links={[
            ['Academics', '/about/college/courses', 'Courses, fees, staff profiles, and the college prospectus.'],
            ['Student corner', '/student-corner', 'Calendars, syllabus, scholarships, exams, notices, and VNSGU links.'],
            ['Campus life', '/campus-life', 'Programmes, seminars, photographs, and reels.'],
            ['Quality & accreditation', '/naac', 'NAAC, IQAC, NIRF, and GSIRF resources.'],
          ]} />
        </ContentSection>
        <section className="home-cta"><div className="shell"><div><Eyebrow light>Begin your journey</Eyebrow><h2>Explore learning at Z.F. Wadia College.</h2></div><a className="button button-gold" href="/about/college/courses">View courses <ArrowUpRight size={16} /></a><a className="button button-ghost" href="/contact-us">Contact the college <ArrowRight size={16} /></a></div></section>
      </>
    );
  } else if (pageKey === 'trust') {
    pageContent = (
      <ContentSection className="trust-section" eyebrow="A story of purpose" title="A legacy shaped by learning" text="Vidyamandir Society’s commitment to women’s education and emancipation is at the heart of its institutional story.">
        <div className="trust-grid">
          {['trust-legacy', 'trust-history', 'trust-affiliations', 'trust-organogram'].map((slug, index) => (
            <SectionFeature key={slug} section={sectionBySlug.get(slug)} fallbackTitle={['Legacy', 'History', 'Affiliations', 'Organogram'][index]} fallbackText={index === 0 ? 'A pioneering commitment to female education and emancipation.' : 'Institutional information will be updated by the college.'} />
          ))}
        </div>
        <div className="trust-message"><div className="quote-mark"><Quote size={21} /></div><SectionFeature section={sectionBySlug.get('trustee-message')} fallbackTitle="A message from our Trustees" fallbackText="A message from the Vidyamandir Society Trustees will be shared here." /></div>
      </ContentSection>
    );
  } else if (pageKey === 'college') {
    pageContent = <ContentSection eyebrow="About the college" title="A community for learning and opportunity" text="Learn about the college, its vision and mission, courses, and academic community."><PageLinks links={aboutLinks.filter(([label]) => label !== 'Vidyamandir Trust')} /></ContentSection>;
  } else if (pageKey === 'vision') {
    pageContent = <InfoFeature section={sectionBySlug.get('college-vision-mission')} fallbackTitle="Our Vision and Mission" fallbackText="The college vision and mission guide its educational priorities and student community." />;
  } else if (pageKey === 'idp') {
    pageContent = <InfoFeature section={sectionBySlug.get('college-idp')} fallbackTitle="Institutional Development Plan" fallbackText="The Institutional Development Plan and priorities will be published by the college." />;
  } else if (pageKey === 'principal') {
    pageContent = <InfoFeature section={sectionBySlug.get('principal-message')} fallbackTitle="A message from the Principal" fallbackText="The Principal’s message will be shared here by the college." />;
  } else if (pageKey === 'courses') {
    pageContent = <ContentSection className="section-tint" eyebrow="Learning pathways" title="Courses offered" text="Explore the academic programmes offered by the college.">{courses.length ? <div className="course-grid">{courses.map((course, index) => <article className="course-card" key={course.id || course.name}><span className="course-index">{String(index + 1).padStart(2, '0')}</span><div className="course-meta">{course.level || 'Programme'} · {course.duration || 'Course details'}</div><h3>{course.name}</h3><p>{course.description || course.eligibility || course.stream}</p><a href="/student-corner/syllabus">View syllabus <ArrowUpRight size={15} /></a></article>)}</div> : <EmptyState text="Course details will be published by the college." />}<PageLinks links={[['Fee structure', '/about/college/fee-structure', 'Review published fee information.'], ['College prospectus', '/about/college/prospectus', 'Open the latest college prospectus.']]} /></ContentSection>;
  } else if (pageKey === 'fees') {
    pageContent = <ContentSection className="fees-section" eyebrow="Admissions information" title="Fee structure" text="Current fee information and official fee documents."><div className="fees-layout"><div className="fees-list">{fees.length ? fees.map((fee, index) => <article className="fee-row" key={fee.id || `${fee.course_name}-${index}`}><div><span>{fee.category || 'Course fee'} · {fee.academic_year || ''}</span><h3>{fee.course_name}</h3></div><strong>{fee.total_fee || 'View fee schedule'}</strong></article>) : <EmptyState text="Current fee structures will be published here." />}</div><DocumentGroup title="Fee structure documents" documents={docs('fee_structure')} /></div></ContentSection>;
  } else if (pageKey === 'staff') {
    pageContent = <StaffDirectory staff={staff} />;
  } else if (pageKey === 'prospectus') {
    pageContent = <ContentSection eyebrow="College information" title="College Prospectus" text="Download the published prospectus for institutional and academic information."><DocumentGroup title="College prospectus" documents={docs('prospectus')} emptyText="The latest college prospectus will be available here." /></ContentSection>;
  } else if (pageKey === 'student') {
    pageContent = <ContentSection eyebrow="For our students" title="Student Corner" text="Access the academic information and student resources listed by the college."><PageLinks links={studentLinks} /></ContentSection>;
  } else if (pageKey === 'calendar') {
    pageContent = <ContentSection eyebrow="Student Corner" title="Academic Calendars" text="Academic calendars for the years specified by the college."><div className="year-pills">{['2023–24', '2024–25', '2025–26'].map((year) => <span key={year}>{year}</span>)}</div><DocumentGroup title="Academic calendar documents" documents={docs('academic_calendar')} emptyText="Academic calendar documents will be published here." /></ContentSection>;
  } else if (pageKey === 'syllabus') {
    pageContent = <ContentSection eyebrow="Student Corner" title="Syllabus and CO–PO Mapping" text="Course and programme outcome mapping resources and syllabus documents."><DocumentGroup title="Syllabus & CO–PO mapping" documents={docs('syllabus')} emptyText="Syllabus and CO–PO mapping documents will be published here." /></ContentSection>;
  } else if (pageKey === 'scholarships') {
    const scholarshipNotices = notices.filter((item) => item.category === 'scholarship');
    pageContent = <ContentSection eyebrow="Student Corner" title="Scholarships" text="Scholarship notifications and student support information."><div className="resource-grid">{scholarshipNotices.map((item, index) => <ResourceCard key={item.id || index} item={{ ...item, file_url: item.attachment_url }} compact />)}</div>{!scholarshipNotices.length && <EmptyState text="Scholarship notifications and guidance will be updated here." />}</ContentSection>;
  } else if (pageKey === 'examinations') {
    pageContent = <ContentSection eyebrow="Student Corner" title="Examinations" text="Published examination notices, schedules, and student examination information."><DocumentGroup title="Examination notices" documents={notices.filter((item) => item.category === 'exam').map((item) => ({ ...item, file_url: item.attachment_url }))} emptyText="Examination notices will be published here." /></ContentSection>;
  } else if (pageKey === 'papers') {
    pageContent = <ContentSection eyebrow="Student Corner" title="Previous Examination Papers" text="Previous examination papers published for students."><DocumentGroup title="Previous examination papers" documents={docs('prev_exam_paper')} emptyText="Previous examination papers will be published here." /></ContentSection>;
  } else if (pageKey === 'notices') {
    pageContent = <ContentSection eyebrow="Student Corner" title="Live Notice Board" text="Current published notices and college updates."><div className="live-notices page-live-notices">{notices.map((notice, index) => <a href={notice.attachment_url || notice.external_url || '#'} className="live-notice" key={notice.id || index}><span className="live-date">{notice.notice_date || 'Update'}</span><strong>{notice.title}</strong><small>{notice.summary}</small><ArrowUpRight size={14} /></a>)}</div>{!notices.length && <EmptyState text="The latest notices will appear here." />}</ContentSection>;
  } else if (pageKey === 'vnsgu') {
    pageContent = <ContentSection eyebrow="Student Corner" title="Important VNSGU Links" text="Useful Veer Narmad South Gujarat University links for students."><div className="vnsgu-list page-vnsgu-list">{vnsguLinks.map((link, index) => <a key={link.title || index} href={link.url} target="_blank" rel="noreferrer">{link.title}<ArrowUpRight size={13} /></a>)}</div>{!vnsguLinks.length && <EmptyState text="Important university links will be added by the college." />}</ContentSection>;
  } else if (pageKey === 'campus') {
    pageContent = <ContentSection className="campus-life-section" eyebrow="Life at the campus" title="Programmes, seminars, and campus stories" text="Photographs and reels from college programmes, seminars, and student activities."><div className="campus-feature"><div className="campus-feature-copy"><span>Learning beyond lectures</span><h3>Curiosity has a place to grow here.</h3><p>Explore programmes, seminars, and shared campus experiences.</p><a className="inline-link" href="/gallery">Browse the gallery <ArrowUpRight size={15} /></a></div><div className="campus-feature-image"><img src={gallery.find((item) => item.category === 'Life at Campus')?.media_url || `${BASE_PHOTO}campus-seminar.jpg`} alt="A college campus programme" loading="lazy" /><span><Play size={14} fill="currentColor" /> Campus stories</span></div></div><div className="event-grid">{seminars.map((event, index) => <article className="event-card" key={event.id || index}><span>{event.event_date || event.event_type}</span><h3>{event.title}</h3><p>{plainText(event.description)}</p>{event.report_pdf_url && <a href={event.report_pdf_url}>Read event report <ArrowUpRight size={14} /></a>}</article>)}</div>{!!exhibition.length && <div className="reel-row">{exhibition.map((reel, index) => <a className="reel-card" href={reel.media_url} key={reel.id || index} target={reel.media_url?.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><img src={reel.thumbnail_url || `${BASE_PHOTO}campus-seminar.jpg`} alt={reel.title} loading="lazy" /><span className="reel-play"><Play size={17} fill="currentColor" /></span><strong>{reel.title}</strong></a>)}</div>}</ContentSection>;
  } else if (pageKey === 'feedback') {
    const audiences = ['Alumnae', 'Parents', 'Current Students'];
    const feedbackIds = ['alumnae', 'parents', 'students'];
    const feedbackCards = audiences.map((audience, index) => feedbackLinks.find((link) =>
      normalizeName(link.audience).includes(normalizeName(audience)) || normalizeName(link.id) === feedbackIds[index]
    ) || { audience, title: `${audience} feedback`, description: 'The college will provide the feedback form link.' });
    pageContent = <ContentSection eyebrow="We value your voice" title="Feedback Forms" text="Choose the feedback form for alumnae, parents, or current students."><div className="feedback-grid">{feedbackCards.map((link, index) => {
      let validGoogleForm = false;
      try {
        const formUrl = new URL(link.google_form_url || '');
        validGoogleForm = formUrl.protocol === 'https:' && ((formUrl.hostname === 'docs.google.com' && /^\/forms\/(?:d\/|d\/e\/).+/.test(formUrl.pathname)) || formUrl.hostname === 'forms.gle');
      } catch {
        validGoogleForm = false;
      }
      return <article className="feedback-card" key={link.id || link.audience}><span className="feedback-index">0{index + 1}</span><span className="feedback-audience">{link.audience || audiences[index]}</span><h3>{link.title || `${audiences[index]} feedback`}</h3><p>{link.description || 'Share your feedback with the college.'}</p>{validGoogleForm ? <a href={link.google_form_url} target="_blank" rel="noreferrer">{link.button_label || 'Open feedback form'}<ArrowUpRight size={15} /></a> : <span className="feedback-unavailable">Google Form link to be confirmed</span>}</article>;
    })}</div></ContentSection>;
  } else if (pageKey === 'nirf' || pageKey === 'gsirf') {
    const isNirf = pageKey === 'nirf';
    const module = isNirf ? 'nirf' : 'gsirf';
    pageContent = <ContentSection className="recognition-section" eyebrow="Quality & recognition" title={isNirf ? 'National Institutional Ranking Framework' : 'Gujarat State Institutional Rating Framework'} text={isNirf ? 'Institutional data and disclosures published for NIRF.' : 'View the college GSIRF certificate and related institutional information.'}><div className={`recognition-panel ${isNirf ? '' : 'recognition-panel-gold'}`}><div className="recognition-title"><span>{isNirf ? 'NIRF' : 'GSIRF'}</span><h3>{isNirf ? 'NIRF data' : 'GSIRF certificate'}</h3></div><DocumentGroup title={isNirf ? 'NIRF data and documents' : 'GSIRF certificate'} documents={docs(module)} /></div></ContentSection>;
  } else if (pageKey === 'magazine') {
    const magazineItems = docs('vidya_magazine');
    const years = ['2022–23', '2023–24', '2024–25', '2025–26'];
    pageContent = <ContentSection className="magazine-section" eyebrow="Stories from our community" title="Vidya — the college E-Magazine" text="Explore the published editions of Vidya."><div className="year-pills">{years.map((year) => <span key={year}>{year}</span>)}</div><div className="magazine-grid">{magazineItems.map((magazine, index) => <ResourceCard key={magazine.id || index} item={magazine} icon={BookOpen} />)}</div>{!magazineItems.length && <EmptyState text="Magazine editions will be published here." />}</ContentSection>;
  } else if (pageKey === 'naac') {
    pageContent = <ContentSection className="naac-section" eyebrow="Accreditation & quality assurance" title="NAAC & IQAC resources" text="Access quality assurance reports, institutional documents, and IQAC records."><PageLinks links={[[ 'AQAR reports · 2016–2024', '/naac/aqar', 'Annual Quality Assurance Reports from 2016 to 2024.'], ['Other NAAC documents', '/naac/documents', 'Additional NAAC-related institutional documents.'], ['IQAC records', '/naac/iqac', 'Agendas, minutes, and action-taken reports.']]} /></ContentSection>;
  } else if (pageKey === 'aqar' || pageKey === 'naac-documents' || pageKey === 'iqac') {
    const module = pageKey === 'aqar' ? 'naac_aqar' : pageKey === 'iqac' ? 'iqac' : 'naac_other';
    pageContent = <ContentSection className="naac-section" eyebrow="NAAC & IQAC" title={route?.title || 'Institutional documents'} text="Published institutional quality assurance documents.">{pageKey === 'aqar' && <div className="year-pills">{Array.from({ length: 9 }, (_, index) => String(2016 + index)).map((year) => <span key={year}>{year}</span>)}</div>}<DocumentGroup title={route?.title || 'Documents'} documents={docs(module)} emptyText="Documents will be published here by the college." /></ContentSection>;
  } else if (pageKey === 'best-practices') {
    pageContent = <ContentSection eyebrow="Beyond the classroom" title="Best Practices" text="Explore student support, academic enrichment, career initiatives, and institutional practices."><PageLinks links={practiceRouteLinks} /></ContentSection>;
  } else if (selectedPractice) {
    const [slug, title, description] = selectedPractice;
    const isJournal = pageKey === 'research-journal';
    const journalDocs = documents.filter((item) => {
      const label = `${item.title || ''} ${item.sub_category || ''}`.toLowerCase();
      return item.module === 'wadia_research_journal' && (label.includes('cover') || label.includes('index'));
    });
    pageContent = <ContentSection eyebrow="Best Practices" title={practiceSection?.title || title} text={practiceSection ? plainText(practiceSection.content_html || practiceSection.subtitle) : description}>
      {practiceSection?.image_url && <img className="practice-feature-image" src={practiceSection.image_url} alt={practiceSection.title || title} loading="lazy" />}
      {practiceSection?.content_html && <p className="practice-copy">{plainText(practiceSection.content_html)}</p>}
      {pageKey === 'library-arrivals' && <div className="arrival-list page-arrival-list">{libraryArrivals.map((book, index) => <span key={book.id || index}>{book.title}{book.author ? ` · ${book.author}` : ''}{book.publisher ? ` · ${book.publisher}` : ''}</span>)}</div>}
      {pageKey === 'career-seminars' && <div className="event-grid">{seminars.filter((event) => /career|placement|seminar/i.test(`${event.event_type} ${event.title}`)).map((event, index) => <article className="event-card" key={event.id || index}><span>{event.event_date || event.event_type}</span><h3>{event.title}</h3><p>{plainText(event.description)}</p></article>)}</div>}
      {pageKey === 'placement' && <DocumentGroup title="Placement resources" documents={documents.filter((item) => item.module === 'placement')} />}
      {pageKey === 'nep' && <DocumentGroup title="National Education Policy 2020 resources" documents={documents.filter((item) => item.module === 'nep_2020')} />}
      {pageKey === 'social-media' && <div className="practice-socials page-social-links">{socialLinks.map((link) => <a key={link.platform} href={link.url} target="_blank" rel="noreferrer">{link.platform}<ArrowUpRight size={13} /></a>)}</div>}
      {isJournal && <><p className="journal-note">Only the cover page and index are displayed for the Wadia Research Journal.</p><DocumentGroup title="Cover page and index" documents={journalDocs} emptyText="The journal cover page and index will be published here." /></>}
      {!practiceSection && !practiceRouteLinks.some(([, href]) => href === route?.path) && <EmptyState text="Information will be published here by the college." />}
    </ContentSection>;
  } else if (pageKey === 'committees') {
    pageContent = <ContentSection className="committee-section" eyebrow="Student support & governance" title="Cells and Committees" text="Institutional cells and committees that support student wellbeing, inclusion, safety, and campus life."><div className="committee-grid">{committeeCards.map((committee, index) => <article className="committee-card" key={committee.id || committee.slug}><span className="committee-index">{String(index + 1).padStart(2, '0')}</span><h3>{committee.name}</h3><p>{plainText(committee.objectives) || committee.category || 'Committee information and student support contacts will be published here.'}</p>{committee.coordinator_name && <small>Coordinator · {committee.coordinator_name}</small>}{committee.coordinator_email && <a href={`mailto:${committee.coordinator_email}`}>Contact coordinator <ArrowUpRight size={13} /></a>}</article>)}</div></ContentSection>;
  } else if (pageKey === 'nss' || pageKey === 'sports') {
    const isNss = pageKey === 'nss';
    const slug = isNss ? 'nss-overview' : 'sports-overview';
    const fallbackTitle = isNss ? 'National Service Scheme (NSS)' : 'Sports';
    pageContent = <InfoFeature section={sectionBySlug.get(slug)} fallbackTitle={fallbackTitle} fallbackText={isNss ? 'Information about the National Service Scheme, its programmes, and campus activities will be shared here.' : 'Information about sports and athletics at the college will be shared here.'} eyebrow="Campus life" />;
  } else if (pageKey === 'iks') {
    pageContent = <ContentSection eyebrow="Indian Knowledge System" title="Implementation of Indian Knowledge System" text="Syllabus, seminars, and Bhartiya Sanskruti Gyan Pariksha information."><DocumentGroup title="IKS syllabus" documents={docs('iks_syllabus')} /><DocumentGroup title="Bhartiya Sanskruti Gyan Pariksha" documents={docs('bhartiya_sanskruti_gyan_pariksha')} /><div className="event-grid">{seminars.filter((event) => /iks|knowledge/i.test(`${event.event_type} ${event.title}`)).map((event, index) => <article className="event-card" key={event.id || index}><span>{event.event_date || event.event_type}</span><h3>{event.title}</h3><p>{plainText(event.description)}</p></article>)}</div></ContentSection>;
  } else if (pageKey === 'recruitment') {
    pageContent = <ContentSection className="recruitment-section" eyebrow="Join our team" title="Recruitment" text="Current notifications for Junior Clerk and Senior Clerk positions."><div className="recruitment-list">{recruitments.length ? recruitments.map((job, index) => <article className="recruitment-card" key={job.id || index}><span className="job-type">{job.post_type || 'Recruitment'}</span><div><h3>{job.post_title}</h3><p>{job.qualification || job.description}</p><small>{job.last_date ? `Apply by ${job.last_date}` : job.status || 'See notification for details'}</small></div>{job.notification_pdf_url && <a className="button button-outline" href={job.notification_pdf_url} target="_blank" rel="noreferrer">View notice <ArrowUpRight size={14} /></a>}</article>) : ['Junior Clerk', 'Senior Clerk'].map((title) => <article className="recruitment-card" key={title}><span className="job-type">Recruitment</span><div><h3>{title}</h3><p>Recruitment notice and qualification details will be published here.</p></div><span className="coming-soon">Updates forthcoming</span></article>)}</div></ContentSection>;
  } else if (pageKey === 'gallery') {
    pageContent = <ContentSection className="gallery-section" eyebrow="A look around" title="College Gallery" text="Photographs of campus spaces, programmes, seminars, and events."><div className="photo-grid">{photos.map((photo, index) => <button className={`photo-tile photo-tile-${index % 5}`} key={photo.id || photo.title} onClick={() => setActiveGallery(photo)} aria-label={`View ${photo.title}`}><img src={photo.thumbnail_url || photo.media_url} alt={photo.title} loading="lazy" /><span className="photo-overlay"><small>{photo.category || 'Campus'}</small><strong>{photo.title}</strong><ArrowUpRight size={17} /></span></button>)}</div>{!photos.length && <EmptyState text="Campus photographs will be added by the college." />}<div className="facility-heading"><Eyebrow>Spaces that inspire</Eyebrow><h2>Infrastructure & facilities</h2></div><div className="infra-grid">{infrastructure.map((facility, index) => <a className={`infra-tile infra-tile-${index}`} href={facility.media_url} target="_blank" rel="noreferrer" key={facility.id || facility.title}><img src={facility.thumbnail_url || facility.media_url} alt={facility.title} loading="lazy" /><span className="infra-label"><strong>{facility.title}</strong><small>{facility.caption}</small></span></a>)}</div></ContentSection>;
  } else if (pageKey === 'achievements') {
    pageContent = <ContentSection className="achievement-section" eyebrow="Celebrating excellence" title="Achievements" text="Recognising achievements in examinations, competitions, and youth festivals.">{achievements.length ? <div className="achievement-grid">{achievements.map((achievement, index) => <article className="achievement-card" key={achievement.id || index}><span className="achievement-badge"><Award size={17} /></span><span className="achievement-type">{achievement.category || 'Achievement'} · {achievement.academic_year || ''}</span><h3>{achievement.title}</h3><p>{achievement.description}</p>{achievement.student_name && <strong>{achievement.student_name}</strong>}{achievement.award_rank && <small>{achievement.award_rank}</small>}</article>)}</div> : <EmptyState text="Student achievements in examinations, competitions, and youth festivals will be featured here." />}</ContentSection>;
  } else if (pageKey === 'contact') {
    pageContent = <ContentSection className="contact-section" eyebrow="We would love to hear from you" title="Contact the college" text="Contact the college for academic, administrative, admission, and general enquiries." light><div className="contact-layout"><div className="contact-details"><a href={`mailto:${contactInfo.email || collegeInfo.top_email || 'office@zfwadiacollege.ac.in'}`}><span><Mail size={18} /></span><div><small>Email us</small><strong>{contactInfo.email || collegeInfo.top_email || 'College office'}</strong></div></a><a href={`tel:${(contactInfo.phone || collegeInfo.top_phone || '').replace(/[^\d+]/g, '')}`}><span><Phone size={18} /></span><div><small>Call the office</small><strong>{contactInfo.phone || collegeInfo.top_phone || 'Contact the college'}</strong></div></a><div className="contact-address"><span><MapPin size={18} /></span><div><small>Visit us</small><strong>{contactInfo.address || 'Athwalines, Surat, Gujarat, India'}</strong>{contactInfo.office_hours && <small>{contactInfo.office_hours}</small>}</div></div>{contactInfo.map_embed_url && <a className="map-link" href={contactInfo.map_embed_url.replace('&output=embed', '')} target="_blank" rel="noreferrer">Open location map <ArrowUpRight size={14} /></a>}</div><ContactForm contact={contactInfo} /></div></ContentSection>;
  }

  return (
    <>
      <Header collegeInfo={collegeInfo} contactInfo={contactInfo} navigation={data.navigation} />
      <main>
        {pageKey !== 'home' && route && <PageIntro route={route} />}
        <div className={`site-page-content page-${pageKey}`}>{pageContent || <ContentSection title={route?.title || 'College information'}><EmptyState text="Information will be published here by the college." /></ContentSection>}</div>
      </main>
      <Footer settings={settings} collegeInfo={collegeInfo} contactInfo={contactInfo} />
      <SocialRail settings={settings} />
      {welcomePopupOpen && <CollegeWelcomePopup onClose={closeWelcomePopup} />}
      {activeGallery && <div className="lightbox" role="dialog" aria-modal="true" aria-label={activeGallery.title} onClick={() => setActiveGallery(null)}><button type="button" className="lightbox-close" onClick={() => setActiveGallery(null)} aria-label="Close image"><X size={22} /></button><figure onClick={(event) => event.stopPropagation()}><img src={activeGallery.media_url} alt={activeGallery.title} /><figcaption>{activeGallery.title}<small>{activeGallery.caption}</small></figcaption></figure></div>}
    </>
  );
}

export default CollegeSite;
