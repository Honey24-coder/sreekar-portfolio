import Admin from './Admin';
import GlobalCursor from './components/GlobalCursor';
import ReelsSection from './components/ReelsSection';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Menu,
  X,
  Instagram,
  Linkedin,
  Plus
} from 'lucide-react';

import Cursor from './components/Cursor';
import ProjectCard from './components/ProjectCard';
import ProjectPage from './ProjectPage';
import { projects, services } from './data';
import { loadPortfolioContent } from './lib/portfolioContent';

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const reveal = {
  hidden: { opacity: 0, y: 45 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }
};

// ABOUT PAGE CONTENT
const chapters = [
  {
    number: '01',
    label: 'THE BEGINNING',
    title: 'A love for visual storytelling.',
    text: "I'm Sreekar Raju, a photographer, videographer and editor based in Bangalore, India. I enjoy capturing people, places and experiences through visual storytelling.",
    note: 'Every frame has a feeling.'
  },
  {
    number: '02',
    label: 'PROFESSIONAL EXPERIENCE',
    title: 'Behind the camera at Zolostays.',
    text: 'I currently work with Zolostays / Z Scholar, covering college events, student activities, corporate events and promotional campaigns. My work includes photography, reels, BTS videos and post-production.',
    note: '1+ year of professional experience.'
  },
  {
    number: '03',
    label: 'EDUCATION & SKILLS',
    title: 'Always learning. Always creating.',
    text: 'I have a Bachelor of Computer Applications (BCA). My creative skills include event, portrait, candid, lifestyle and fashion photography, cinematic videography and video editing using Lightroom, Photoshop, Premiere Pro, CapCut and VN.',
    note: 'Creativity meets technical understanding.'
  },
  {
    number: '04',
    label: 'THE EQUIPMENT',
    title: 'Tools behind the frames.',
    text: 'I work with a Sony A7 IV / A7M4, Nikon D7200, Sony and Nikon lenses, iPhone 14 Pro and basic lighting and event photography equipment.',
    note: 'The right tool for every story.'
  }
];

const credits = [
  'Manipal Institute / University',
  'Nagarjuna College / University',
  'Zolostays / Z Scholar',
  'WISH',
  'Raghu Dixit — Live Performance',
  'DJ Fiktitious'
];

// ABOUT STORY PAGE
function AboutStory({ onBack }) {
  return (
    <div className="about-story-page">

      <section className="about-story-hero">
        <div className="about-story-hero-top">
          <button className="about-back" onClick={onBack}>
            <ArrowLeft size={15} /> BACK TO HOME
          </button>
          <span>ABOUT / SR®</span>
        </div>

        <p className="eyebrow">THE PERSON BEHIND THE PERSPECTIVE</p>

        <div className="about-giant-title">
          <span>SREEKAR</span>
          <span className="about-giant-second">
            <em>RAJU.</em><sup>®</sup>
          </span>
        </div>

        <div className="about-hero-bottom">
          <span>PHOTOGRAPHER / FILMMAKER / EDITOR</span>
          <span>SCROLL TO KNOW THE STORY ↓</span>
        </div>
      </section>

      <section className="about-story-intro">
        <div className="about-intro-index">
          <span>01 / INTRODUCTION</span>
          <span>INDIA — AVAILABLE WORLDWIDE</span>
        </div>

        <h2>
          NOT JUST WHAT
          <br />
          I <em>SEE.</em>
          <br />
          IT’S HOW I <em>FEEL.</em>
        </h2>

        <p>Visual storytelling, one frame at a time.</p>
      </section>

      <section className="about-scroll-story">
        <div className="about-sticky-visual">
          <div className="about-sticky-frame">
            <img
              src="/images/portraits/sreekar.jpg"
              alt="Sreekar Raju"
            />
            <span className="about-image-label">
              SREEKAR RAJU — BEHIND THE LENS
            </span>
          </div>
        </div>

        <div className="about-chapters">
          {chapters.map(chapter => (
            <motion.article
              className="about-chapter"
              key={chapter.number}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <div className="about-chapter-top">
                <span>{chapter.number} / 04</span>
                <span>{chapter.label}</span>
              </div>

              <h3>{chapter.title}</h3>
              <p>{chapter.text}</p>

              <div className="about-chapter-note">
                ✳ {chapter.note}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="about-services-band">
        <div className="about-band-heading">
          <p className="eyebrow">THE TOOLS OF MY TRADE</p>
          <h2>
            THREE WAYS
            <br />
            TO TELL A <em>STORY.</em>
          </h2>
        </div>

        <div className="about-skill-list">
          {[
            [
              '01',
              'Photography',
              'Still frames that hold a feeling, a person or a fleeting moment.'
            ],
            [
              '02',
              'Cinematography',
              'Movement, atmosphere and moments unfolding in real time.'
            ],
            [
              '03',
              'Video Editing',
              'Shaping raw footage into a story with rhythm and intention.'
            ]
          ].map(([number, title, description]) => (
            <motion.div
              className="about-skill"
              key={number}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="about-credits-section">
        <div className="about-credits-heading">
          <p className="eyebrow">PEOPLE, PLACES & EXPERIENCES</p>
          <h2>
            GOOD STORIES
            <br />
            ARE NEVER
            <br />
            <em>MADE ALONE.</em>
          </h2>
        </div>

        <div className="about-credits-content">
          <p>
            A few experiences and names that have been part of my
            creative journey.
          </p>

          <div className="about-credit-list">
            {credits.map((credit, i) => (
              <motion.div
                className="about-credit-row"
                key={credit}
                variants={reveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <span>0{i + 1}</span>
                <strong>{credit}</strong>
                <ArrowUpRight size={17} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-philosophy">
        <p>MY CREATIVE PHILOSOPHY</p>

        <h2>
          EVERY FRAME
          <br />
          HAS A <em>STORY.</em>
        </h2>

        <p>
          I want to create visuals that make you pause, feel something
          and remember the moment.
        </p>
      </section>

      <section className="about-connect">
        <p className="eyebrow">THE NEXT STORY COULD BE OURS</p>

        <h2>
          LET’S MAKE
          <br />
          <em>SOMETHING</em>
          <br />
          MEANINGFUL.
        </h2>

        <a href="mailto:Sreekarraju46@gmail.com">
          SREEKARRAJU46@GMAIL.COM ↗
        </a>

        <div className="about-social-links">
          <a
            href="https://www.instagram.com/tranceofthemind02/"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={17} />
            INSTAGRAM
            <ArrowUpRight size={14} />
          </a>

          <a
            href="https://www.linkedin.com/in/sreekar-raju-411045243/"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={17} />
            LINKEDIN
            <ArrowUpRight size={14} />
          </a>
        </div>

        <button className="about-back" onClick={onBack}>
          <ArrowLeft size={15} /> BACK TO HOME
        </button>
      </section>

    </div>
  );
}

// PULL CORD THEME SWITCH
function PullCord({ darkMode, onToggle }) {
  const [angle, setAngle] = useState(0);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const distance = event.clientX - center;

    setAngle(Math.max(-18, Math.min(18, distance * 0.35)));
  };

  return (
    <div
      className="pull-cord"
      onPointerMove={handleMove}
      onPointerLeave={() => setAngle(0)}
    >
      <div
        className="pull-cord-line"
        style={{ transform: `rotate(${angle}deg)` }}
      >
        <span className="pull-cord-string" />

        <button
          className="pull-cord-handle"
          onClick={onToggle}
          aria-label={
            darkMode ? 'Switch to day mode' : 'Switch to night mode'
          }
          title="Pull to change theme"
        />
      </div>
    </div>
  );
}

// MAIN APP
export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [portfolioProjects, setPortfolioProjects] = useState(projects);

useEffect(() => {
  loadPortfolioContent(projects).then(setPortfolioProjects);
}, []);
  const [showAboutPage, setShowAboutPage] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('ALL WORK');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const roles = [
    'PHOTOGRAPHER',
    'CINEMATOGRAPHER',
    'VIDEO EDITOR'
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  // HERO ROLE ANIMATION
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex(current => (current + 1) % roles.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  // THEME
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('portfolio-theme') !== 'light';
  });

  const toggleTheme = () => {
    setDarkMode(prev => {
      const next = !prev;
      localStorage.setItem(
        'portfolio-theme',
        next ? 'dark' : 'light'
      );
      return next;
    });
  };

  // NAVIGATION
  const navigateToSection = (sectionId) => {
    setSelectedProject(null);
    setShowAboutPage(false);
    setMenuOpen(false);

    window.setTimeout(() => {
      if (sectionId === 'home') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 150);
  };

  // ABOUT PAGE NAVIGATION
  const openAboutPage = () => {
    setMenuOpen(false);
    setSelectedProject(null);
    setShowAboutPage(true);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // PROJECT FILTERS
 const filtered =
  activeFilter === 'ALL WORK'
    ? portfolioProjects
    : portfolioProjects.filter(
        p =>
          p.type === activeFilter ||
          (activeFilter === 'FILM' &&
            p.type === 'CINEMATOGRAPHY')
      );

  const visibleProjects = showAllProjects
    ? filtered
    : filtered.slice(0, 6);
if (window.location.pathname === '/admin') {
  return <Admin />;
}
  return (
    <div className={`site-shell ${darkMode ? 'dark-theme' : 'light-theme'}`}>
      <Cursor />
      <div className="grain" />

      {/* HEADER */}
      <header className="topbar reference-topbar">
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateToSection('home');
          }}
        >
          SR<span>®</span>
        </a>

        <nav className="reference-nav" aria-label="Main navigation">
          <button onClick={() => navigateToSection('home')}>
            Home
          </button>

          <button onClick={() => navigateToSection('work')}>
            Selected work
          </button>

          <button onClick={openAboutPage}>
            My story
          </button>

          <button onClick={() => navigateToSection('contact')}>
            Contact
          </button>
        </nav>

        <div className="header-actions">
          <span className="availability-pill">
            <i /> Available for projects
          </span>

          <PullCord
            darkMode={darkMode}
            onToggle={toggleTheme}
          />

          <button
            className="menu-trigger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span>
              <Menu size={17} />
            </span>
          </button>
        </div>
      </header>

      {/* FULL SCREEN MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menu-screen"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{
              duration: 0.65,
              ease: [0.76, 0, 0.24, 1]
            }}
          >
            <button
              className="menu-close"
              onClick={() => setMenuOpen(false)}
            >
              <X /> CLOSE
            </button>

            <nav className="menu-links">
              {['HOME', 'SELECTED WORK', 'ABOUT', 'CONTACT'].map(
                (item, i) => (
                  <button
                    key={item}
                    onClick={() => {
                      if (i === 2) {
                        openAboutPage();
                      } else {
                        const destinations = [
                          'home',
                          'work',
                          'about',
                          'contact'
                        ];

                        navigateToSection(destinations[i]);
                      }
                    }}
                  >
                    <span>0{i + 1}</span>
                    {item}
                    <ArrowUpRight />
                  </button>
                )
              )}
            </nav>

            <p className="menu-foot">
              SREEKAR RAJU® — VISUAL STORYTELLER
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PAGE CONTENT */}
      <main>

        {/* PROJECT DETAIL PAGE */}
        {selectedProject ? (

          <ProjectPage
            project={selectedProject}
            onBack={() => navigateToSection('work')}
          />

        /* ABOUT PAGE */
        ) : showAboutPage ? (

          <AboutStory
            onBack={() => navigateToSection('home')}
          />

        /* HOMEPAGE */
        ) : (

          <>

            {/* HERO */}
            <section className="hero reference-hero" id="home">
              <div className="hero-copy">

                <motion.p
                  className="hero-kicker"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <span className="status-dot" />
                  INDEPENDENT VISUAL STORYTELLER
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                >
                  Hi, I'm
                  <br />
                  <span>Sreekar.</span>
                </motion.h1>

                <div className="role-card">
                  <span className="role-card-pin pin-one" />
                  <span className="role-card-pin pin-two" />

                  <AnimatePresence mode="wait">
                    <motion.strong
                      key={roles[roleIndex]}
                      initial={{
                        opacity: 0,
                        y: 18,
                        rotateX: -35
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        rotateX: 0
                      }}
                      exit={{
                        opacity: 0,
                        y: -15,
                        rotateX: 30
                      }}
                      transition={{ duration: 0.35 }}
                    >
                      {roles[roleIndex]}
                    </motion.strong>
                  </AnimatePresence>

                  <small>0{roleIndex + 1} / 03</small>
                </div>

                <p className="hero-description">
                  I turn real moments into visuals that stay with you —
                  from the first frame to the final cut.
                </p>

                <div className="hero-actions">
                  <button
                    className="hero-button hero-button-light"
                    onClick={() => setContactOpen(true)}
                  >
                    Hire me
                    <span>
                      <ArrowUpRight size={17} />
                    </span>
                  </button>

                  <button
                    className="hero-button hero-button-outline"
                    onClick={() => navigateToSection('work')}
                  >
                    See my work
                    <ArrowDown size={15} />
                  </button>
                </div>

                <div className="hero-location">
                  BASED IN INDIA
                  <span>·</span>
                  AVAILABLE WORLDWIDE
                </div>
              </div>

              <div className="hero-portrait-wrap">
                <div className="portrait-glow" />

                <div className="portrait-frame">
                  <img
                    src="/images/portraits/sreekar.jpg"
                    alt="Sreekar Raju"
                  />
                </div>

                <div className="portrait-caption">
                  BEHIND THE LENS <span>— SR / 001</span>
                </div>

                <div className="ability-chip">
                  <span className="ability-dot" />
                  STILL + MOTION
                </div>
              </div>

              <div className="hanging-light" aria-hidden="true">
                <span />
              </div>

              <div className="hero-bottom reference-hero-bottom">
                <span>
                  PHOTOGRAPHY / CINEMATOGRAPHY / EDITING
                </span>
                <span>SCROLL TO EXPLORE ↓</span>
              </div>
            </section>

            {/* INTRO */}
            <section className="intro section-pad">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <p className="eyebrow">
                  A LITTLE ABOUT WHAT I DO <span>✳</span>
                </p>

                <h2>
                  I DON’T JUST
                  <br />
                  CAPTURE <em>moments.</em>
                  <br />
                  I CREATE <em>FEELINGS.</em>
                </h2>
              </motion.div>

              <div className="intro-aside">
                <p>
                  From the first frame to the final cut, I bring stories
                  to life through photography, moving images and
                  intentional editing.
                </p>

                <button
                  className="text-link"
                  onClick={openAboutPage}
                >
                  MORE ABOUT ME <ArrowUpRight size={17} />
                </button>
              </div>
            </section>

            {/* SELECTED WORK */}
            <section className="work section-pad" id="work">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">SELECTED CREATIONS</p>
                  <h2>
                    MY WORK<span>.</span>
                  </h2>
                </div>

                <p className="work-count">
                  {filtered.length} PROJECTS
                </p>
              </div>

              <div className="filter-row">
                {[
                  'ALL WORK',
                  'PHOTOGRAPHY',
                  'CINEMATOGRAPHY',
                  'FILM'
                ].map(filter => (
                  <button
                    key={filter}
                    className={
                      activeFilter === filter ? 'active' : ''
                    }
                    onClick={() => {
                      setActiveFilter(filter);
                      setShowAllProjects(false);
                    }}
                  >
                    {filter === 'ALL WORK'
                      ? 'ALL PROJECTS'
                      : filter}
                  </button>
                ))}
              </div>

              <div className="project-grid">
                {visibleProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id || project.title}
                    project={project}
                    index={index}
                    onOpen={setSelectedProject}
                  />
                ))}
              </div>

              {filtered.length > 6 && (
                <div className="show-projects-wrap">
                  <button
                    className="show-projects-btn"
                    onClick={() =>
                      setShowAllProjects(!showAllProjects)
                    }
                  >
                    {showAllProjects
                      ? 'SHOW LESS'
                      : 'SHOW ALL PROJECTS'}

                    <ArrowUpRight size={18} />
                  </button>
                </div>
              )}
                       </section>

            {/* REELS & MOTION */}
            <ReelsSection />

            {/* MANIFESTO */}
            <section className="manifesto">
              <div className="manifesto-image">
                <img
                  src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85"
                  alt="Night sky over mountains"
                />
              </div>

              <div className="manifesto-content">
                <p className="eyebrow">
                  MY CREATIVE PHILOSOPHY
                </p>

                <h2>
                  MAKE IT
                  <br />
                  <em>MEAN</em>
                  <br />
                  SOMETHING.
                </h2>

                <p className="manifesto-copy">
                  The best visuals don't ask for attention. They earn it.
                  I chase honest moments, beautiful imperfections and the
                  kind of details you remember long after the screen goes dark.
                </p>

                <span className="manifesto-mark">SR®</span>
              </div>
            </section>

            {/* SERVICES */}
            <section className="services section-pad">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">
                    WHAT I BRING TO THE FRAME
                  </p>
                  <h2>
                    THE <em>CRAFT.</em>
                  </h2>
                </div>

                <span className="work-count">01—03</span>
              </div>

              <div className="service-list">
                {services.map(s => (
                  <div className="service-row" key={s.n}>
                    <span className="service-n">{s.n}</span>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <Plus className="service-plus" />
                  </div>
                ))}
              </div>
            </section>

            {/* ABOUT PREVIEW */}
            <section className="about section-pad" id="about">
              <div className="about-image">
                <img
                  src="/images/portraits/sreekar.jpg"
                  alt="Sreekar Raju"
                />
                <span>BEHIND THE LENS — SR</span>
              </div>

              <div className="about-copy">
                <p className="eyebrow">
                  THE PERSON BEHIND THE PERSPECTIVE
                </p>

                <h2>
                  HEY, I'M
                  <br />
                  <em>SREEKAR.</em>
                </h2>

                <p className="about-text">
                  A photographer, videographer and editor with a love
                  for visual storytelling. I believe every project has
                  a pulse — my job is to find it, frame it and bring it to life.
                </p>

                <p className="about-text muted">
                  Whether it's a quiet portrait, a fast-moving event
                  or a brand film, I approach every frame with curiosity
                  and intention.
                </p>

                <button
                  className="round-link"
                  onClick={openAboutPage}
                >
                  MORE ABOUT ME
                  <br />
                  <ArrowUpRight />
                </button>
              </div>
            </section>

            {/* CONTACT */}
            <section className="contact section-pad" id="contact">
              <p className="eyebrow">
                HAVE A STORY IN MIND?
              </p>

              <h2>
                LET'S MAKE
                <br />
                <em>IT REAL.</em>
              </h2>

              <button
                className="contact-cta"
                onClick={() => setContactOpen(true)}
              >
                START A PROJECT <ArrowUpRight />
              </button>

              <div className="contact-orbit">
                SR®<span>✳</span>
              </div>
            </section>

          </>
        )}

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateToSection('home');
          }}
        >
          SR<span>®</span>
        </a>

        <p>
          © {new Date().getFullYear()} SREEKAR RAJU. ALL RIGHTS RESERVED.
        </p>

        <div className="footer-socials">
          <a
            href="https://www.instagram.com/tranceofthemind02/"
            target="_blank"
            rel="noreferrer"
          >
            INSTAGRAM <Instagram size={14} />
          </a>

          <a
            href="https://www.linkedin.com/in/sreekar-raju-411045243/"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN <Linkedin size={14} />
          </a>
        </div>

        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: 'smooth'
            })
          }
        >
          BACK TO TOP ↑
        </button>
      </footer>

      {/* CONTACT MODAL */}
      <AnimatePresence>
        {contactOpen && (
          <motion.div
            className="contact-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="contact-panel"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
            >
              <button
                className="modal-close"
                onClick={() => setContactOpen(false)}
              >
                <X /> CLOSE
              </button>

              <p className="eyebrow">
                LET'S GET THE CONVERSATION STARTED
              </p>

              <h2>
                YOUR IDEA.
                <br />
                <em>MY LENS.</em>
              </h2>

              <p className="modal-copy">
                Tell me a little about what you're planning.
                I'll get back to you as soon as possible.
              </p>

              
<div className="contact-options">

  <a
    className="email-link"
    href="mailto:Sreekarraju46@gmail.com?subject=Let's%20create%20something"
  >
    EMAIL ME <ArrowUpRight />
  </a>

  <a
    className="email-link"
    href="https://wa.me/916360980360"
    target="_blank"
    rel="noopener noreferrer"
  >
    WHATSAPP <ArrowUpRight />
  </a>

  <a
    className="email-link"
    href="https://ig.me/m/tranceofthemind02"
    target="_blank"
    rel="noopener noreferrer"
  >
    INSTAGRAM DM <ArrowUpRight />
  </a>

</div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
