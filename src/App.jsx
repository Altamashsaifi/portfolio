import React, { useState, useLayoutEffect, useEffect, useRef } from 'react';
import {
  IconGithub,
  IconLinkedin,
  IconX,
  IconMail,
  IconArrowUpRight,
  IconAtSign,
  IconPlus,
  LogoMark
} from './components/Icons';
import { AboutSection } from './components/AboutSection';
import { BooksSection } from './components/BooksSection';
import { MoviesSection } from './components/MoviesSection';
import { StoneSection } from './components/StoneSection';

const getViewFromLocation = () => {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase();
  if (path === '/stone' || hash === 'stone') return 'stone';
  if (path === '/about' || hash === 'about') return 'about';
  if (path === '/books' || hash === 'books') return 'books';
  if (path === '/movies' || hash === 'movies') return 'movies';
  return 'home';
};

const formatISTTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date());

const PROJECTS = [
  {
    id: "unigive",
    title: "UniGive",
    subtitle: "Verified Campus Peer-to-Peer Redistribution System",
    description: "Intra-university academic exchange network built for verified campus accounts to redistribute textbooks, drafting tools, lab coats, electronics, and hostel gear via free giveaways, barters, or campus pricing.",
    highlights: [
      "Post-owner availability controls (AVAILABLE, RESERVED, CLAIMED) alongside seeker wishlists",
      "Direct item banner contact via WhatsApp, phone, Instagram, and institutional email",
      "Supabase PostgreSQL with Row Level Security, Storage, and Express REST services"
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Express"],
    repoUrl: "https://github.com/Altamashsaifi/UniGive",
    liveUrl: "https://unigive-campus.vercel.app"
  },
  {
    id: "auraly",
    title: "Auraly",
    subtitle: "Windows Taskbar Real-Time Lyrics Overlay",
    description: "Lightweight desktop overlay for Windows 10 & 11 anchored directly onto the taskbar. Hooks into Windows System Media Transport Controls (GSMTC) via WinRT to detect active tracks from Spotify, Apple Music, browsers, and media players, displaying live synced .lrc lyrics.",
    highlights: [
      "System-wide media session tracking via WinRT GSMTC hooks",
      "Real-time synchronized .lrc lyric fetching and parsing powered by LRCLIB",
      "Transparent PyQt6 taskbar overlay with adaptive light/dark styling and minimal footprint"
    ],
    tags: ["Python", "PyQt6", "WinRT / winsdk", "pywin32", "LRCLIB"],
    repoUrl: "https://github.com/Altamashsaifi/Auraly"
  },
  {
    id: "lingopop",
    title: "LingoPop",
    subtitle: "Manifest V3 Chrome Extension for Instant Translation",
    description: "Chrome extension for instant inline text translation and English dictionary lookups on standard webpages, Chrome's native PDF reader, and protected browser pages without copy-pasting or switching tabs.",
    highlights: [
      "Floating inline selection badge with slide-out translation panel and dark/light themes",
      "Context-menu translation inside native PDFs, built-in read-aloud TTS, and searchable history",
      "Automatic English dictionary drawer with phonetics, parts of speech, and usage examples"
    ],
    tags: ["JavaScript", "Manifest V3", "Chrome APIs", "Google Translate API", "Free Dictionary API"],
    repoUrl: "https://github.com/Altamashsaifi/LingoPop"
  },
  {
    id: "luminalab",
    title: "LuminaLab*",
    subtitle: "AI-Powered Digital Library (In Development)",
    description: "Digital library platform where users can search, filter by category, and read text or image-based books, paired with an admin dashboard that uses Gemini AI to extract and generate book metadata from uploaded content.",
    highlights: [
      "Reader view with category filtering, live search, and support for text and image-based books",
      "Admin dashboard supporting manual entry or Gemini AI metadata extraction from book snippets",
      "Role-based user/admin session switching with local library persistence"
    ],
    tags: ["React", "TypeScript", "Vite", "Gemini AI"],
    repoUrl: "https://github.com/Altamashsaifi/luminalab"
  }
];

const SKILL_CATEGORIES = [
  {
    label: "Languages",
    items: ["C / C++", "Java", "Python", "JavaScript (ES6+)", "HTML5", "CSS3"]
  },
  {
    label: "Web & Systems",
    items: ["React", "Next.js", "Node.js", "Express", "WebSockets", "Manifest V3 APIs", "REST APIs"]
  },
  {
    label: "Tools & Platforms",
    items: ["Git", "GitHub", "Linux / Bash", "OpenCV", "YOLOv8", "VS Code", "ADB & Scrcpy"]
  }
];

export function App() {
  const email = "altutamish786@gmail.com";
  const [view, setView] = useState(getViewFromLocation);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [isSocialOpen, setIsSocialOpen] = useState(false);
  const [istTime, setIstTime] = useState(formatISTTime);
  const [stackOffsets] = useState(() =>
    PROJECTS.map((_, index) => {
      const side = index % 2 === 0 ? -1 : 1;
      const y = Number(
        (index % 2 === 0 ? -(3 + Math.random() * 7) : 5 + Math.random() * 9).toFixed(1)
      );
      const rot = Number((side * (2.4 + Math.random() * 4.2)).toFixed(2));
      return { y, rot };
    })
  );
  const heroNameRef = useRef(null);
  const topBarNameRef = useRef(null);
  const nameOriginRectRef = useRef(null);
  const socialMenuRef = useRef(null);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIstTime(formatISTTime());
    }, 15000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const syncViewFromLocation = () => {
      setView(getViewFromLocation());
    };
    window.addEventListener('popstate', syncViewFromLocation);
    window.addEventListener('hashchange', syncViewFromLocation);
    return () => {
      window.removeEventListener('popstate', syncViewFromLocation);
      window.removeEventListener('hashchange', syncViewFromLocation);
    };
  }, []);

  useEffect(() => {
    document.title =
      view === 'stone'
        ? 'Stone'
        : 'Altamash Saifi — Software Developer';
    if (view === 'stone') {
      document
        .querySelectorAll('meta[property^="og:image"], meta[name^="twitter:image"]')
        .forEach((node) => node.remove());
    }
  }, [view]);

  useEffect(() => {
    if (!isSocialOpen) return;
    const handlePointerDown = (e) => {
      if (socialMenuRef.current && !socialMenuRef.current.contains(e.target)) {
        setIsSocialOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isSocialOpen]);

  const selectedProject = PROJECTS.find((p) => p.id === selectedProjectId) || null;

  const handleProjectClick = (id) => {
    setSelectedProjectId((prev) => (prev === id ? null : id));
  };

  const openSubpage = (targetView) => {
    if (heroNameRef.current) {
      nameOriginRectRef.current = heroNameRef.current.getBoundingClientRect();
    }
    setView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useLayoutEffect(() => {
    const isSub = view !== 'home';
    const el = isSub ? topBarNameRef.current : heroNameRef.current;
    const originRect = nameOriginRectRef.current;
    nameOriginRectRef.current = null;

    if (!el || !originRect) return;

    const targetRect = el.getBoundingClientRect();
    const dx = originRect.left - targetRect.left;
    const dy = isSub
      ? Math.max(48, originRect.top - targetRect.top)
      : Math.min(-48, originRect.top - targetRect.top);
    const startScale = isSub
      ? Math.min(1.85, Math.max(1.25, (originRect.height * 0.45) / Math.max(1, targetRect.height)))
      : Math.max(0.32, Math.min(0.62, originRect.height / Math.max(1, targetRect.height * 0.55)));

    el.style.transition = 'none';
    el.style.transformOrigin = 'top left';
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${startScale})`;
    el.style.opacity = '0.78';

    el.getBoundingClientRect();

    const rafId = requestAnimationFrame(() => {
      el.style.transition = 'transform 0.56s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.36s ease';
      el.style.transform = 'translate3d(0, 0, 0) scale(1)';
      el.style.opacity = '1';
    });

    return () => cancelAnimationFrame(rafId);
  }, [view]);

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/');
    }
    if (view !== 'home') {
      if (topBarNameRef.current) {
        nameOriginRectRef.current = topBarNameRef.current.getBoundingClientRect();
      }
      setView('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSubpage = view !== 'home';

  return (
    <div id="top" className="page-shell">
      {/* Top Bar: Logo Left (+ single-line name on subpages), Social Icons Right */}
      <header className={`top-bar ${isSubpage ? 'is-about' : ''}`}>
        <div className="top-bar-left">
          <a
            href="Home"
            className="logo-link"
            aria-label="Altamash Saifi"
            title="Altamash Saifi"
            onClick={handleLogoClick}
          >
            <LogoMark size={55} />
          </a>

          {isSubpage && (
            <span ref={topBarNameRef} className="top-bar-name">Altamash Saifi</span>
          )}
        </div>

        <div ref={socialMenuRef} className="social-actions">
          <button
            type="button"
            className={`mobile-social-toggle ${isSocialOpen ? 'is-open' : ''}`}
            onClick={() => setIsSocialOpen((prev) => !prev)}
            aria-expanded={isSocialOpen}
            aria-label="Toggle social links"
          >
            {isSocialOpen ? (
              <IconPlus size={20} className="social-toggle-close" />
            ) : (
              <IconAtSign size={20} />
            )}
          </button>

          <div className={`social-icons-row ${isSocialOpen ? 'is-open' : ''}`}>
            <a
              href={`mailto:${email}`}
              className="social-icon-btn"
              aria-label="Email altutamish786@gmail.com"
              title="Email"
              onClick={() => setIsSocialOpen(false)}
            >
              <IconMail size={20} />
            </a>

            <a
              href="https://github.com/altamashsaifi"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub profile"
              title="GitHub"
              onClick={() => setIsSocialOpen(false)}
            >
              <IconGithub size={20} />
            </a>

            <a
              href="https://x.com/BAltutamish"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="X (Twitter) profile"
              title="X (Twitter)"
              onClick={() => setIsSocialOpen(false)}
            >
              <IconX size={18} />
            </a>

            <a
              href="https://linkedin.com/in/altamashsaifi"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              onClick={() => setIsSocialOpen(false)}
            >
              <IconLinkedin size={20} />
            </a>
          </div>
        </div>
      </header>

      <main className="layout">
        {view === 'about' ? (
          <AboutSection />
        ) : view === 'books' ? (
          <BooksSection />
        ) : view === 'movies' ? (
          <MoviesSection />
        ) : view === 'stone' ? (
          <StoneSection />
        ) : (
          <div className="home-view">
            {/* Hero / Intro */}
            <section className="intro-section">
              <div className="profile-heading">
                <h1 ref={heroNameRef} className="name">
                  <button
                    type="button"
                    onClick={() => openSubpage('about')}
                    className="name-btn"
                  >
                    Altamash Saifi
                  </button>
                </h1>
                <p className="role">comp-sci &apos;28</p>
              </div>

              {/* Single Short Paragraph in Curto Serif Italic */}
              <div className="bio-editorial">
                <p>
                  CS undergrad building products, tools, and random experiments with a focus on low-latency performance and minimal design&mdash;when I&apos;m not shipping code, I&apos;m usually logging{' '}
                  <button
                    type="button"
                    onClick={() => openSubpage('books')}
                    className="inline-page-trigger"
                  >
                    books
                  </button>{' '}
                  or{' '}
                  <button
                    type="button"
                    onClick={() => openSubpage('movies')}
                    className="inline-page-trigger"
                  >
                    movies
                  </button>
                  .
                </p>
              </div>
            </section>

            {/* Projects */}
            <section className="content-section">
              <h2 className="section-title">Projects</h2>
              <div className="projects-layout">
                <div className="projects-stack">
                  {PROJECTS.map((project, index) => {
                    const isActive = selectedProjectId === project.id;
                    const offset = stackOffsets[index];
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => handleProjectClick(project.id)}
                        aria-expanded={isActive}
                        style={{
                          zIndex: isActive ? 20 : index + 1,
                          '--card-y': `${offset.y}px`,
                          '--card-rot': `${offset.rot}deg`
                        }}
                        className={`project-card ${isActive ? 'is-active' : ''}`}
                      >
                        <span className="project-title">{project.title}</span>
                      </button>
                    );
                  })}
                </div>

                {selectedProject && (
                  <div
                    key={selectedProject.id}
                    className="project-detail-card"
                    role="region"
                    aria-label={`${selectedProject.title} details`}
                  >
                    <div className="project-detail-header">
                      <div>
                        <h3 className="project-detail-title">{selectedProject.title}</h3>
                        <p className="project-detail-subtitle">{selectedProject.subtitle}</p>
                      </div>

                      <div className="project-detail-actions">
                        {selectedProject.liveUrl && (
                          <a
                            href={selectedProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn"
                          >
                            <span>Live</span>
                            <IconArrowUpRight size={14} />
                          </a>
                        )}
                        <a
                          href={selectedProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-btn"
                        >
                          <IconGithub size={14} />
                          <span>GitHub</span>
                          <IconArrowUpRight size={14} />
                        </a>
                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(null)}
                          className="project-close-btn"
                          aria-label="Close project details"
                          title="Close"
                        >
                          &times;
                        </button>
                      </div>
                    </div>

                    <p className="project-desc">{selectedProject.description}</p>

                    <ul className="project-highlights">
                      {selectedProject.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="project-tags">
                      {selectedProject.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Skills */}
            <section className="content-section">
              <h2 className="section-title">Skills <span className="section-amp">&amp;</span> Technologies</h2>
              <div className="skills-container">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.label} className="skill-row">
                    <span className="skill-label">
                      {cat.label.includes(' & ') ? (
                        <>
                          {cat.label.split(' & ')[0]} <span className="section-amp">&amp;</span> {cat.label.split(' & ')[1]}
                        </>
                      ) : cat.label}
                    </span>
                    <div className="skill-items">
                      {cat.items.map(item => (
                        <span key={item} className="skill-pill">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

      </main>

      {/* Connect / Footer */}
      <footer className={`footer-shell ${view === 'books' || view === 'movies' || view === 'stone' ? 'is-compact' : ''}`}>
        {view !== 'books' && view !== 'movies' && view !== 'stone' && (
          <div className="footer-section">
            <div className="footer-inner">
              <p className="footer-lead">Let&apos;s connect</p>
              <p className="footer-sub">
                Open to engineering internships, technical collaborations, and interesting projects.
              </p>
              <div className="footer-bottom">
                <span>&copy; {new Date().getFullYear()} Altamash Saifi</span>
              </div>
            </div>
          </div>
        )}

        <div className="presence-status" aria-label={`India, ${istTime} IST`}>
          <span>IN &bull; {istTime} IST</span>
        </div>
      </footer>
    </div>
  );
}
export default App;
