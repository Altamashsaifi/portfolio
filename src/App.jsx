import React, { useState } from 'react';
import {
  IconGithub,
  IconLinkedin,
  IconMail,
  IconArrowUpRight,
  IconCopy,
  IconCheck
} from './components/Icons';

const PROJECTS = [
  {
    title: "UniGive",
    description: "Campus item-sharing web application enabling university students to borrow, exchange, and share hardware kits, textbooks, and equipment.",
    tags: ["Next.js", "React", "Node.js", "Tailwind CSS"],
    link: "https://github.com/altamash-saifi"
  },
  {
    title: "AI Chat Exporter",
    description: "Google Chrome extension that exports active AI chat sessions into cleanly formatted offline HTML and Markdown files with syntax highlighting.",
    tags: ["JavaScript", "Chrome Manifest V3", "Chrome APIs"],
    link: "https://github.com/altamash-saifi"
  },
  {
    title: "Real-Time Motion Detection",
    description: "Computer vision framework running live 60 FPS camera feeds for motion tracking, optical flow analysis, and YOLOv8 object classification.",
    tags: ["Python", "OpenCV", "YOLOv8", "NumPy"],
    link: "https://github.com/altamash-saifi"
  },
  {
    title: "NearChat",
    description: "Real-time localized messaging system built with WebSockets for zero-latency peer communication across local networks without cloud servers.",
    tags: ["React", "WebSockets", "Node.js", "Express"],
    link: "https://github.com/altamash-saifi"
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
  const [copied, setCopied] = useState(false);
  const email = "altamash.saifi.dev@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="layout">
      {/* Hero / Intro */}
      <section className="intro-section">
        <div className="profile-heading">
          <h1 className="name">Altamash Saifi</h1>
          <p className="role">aktu cse &apos;28 &middot; software developer &middot; full-stack &amp; systems</p>
        </div>

        {/* Single Short Paragraph in Curto Serif Italic */}
        <div className="bio-editorial">
          <p>
            Computer Science &amp; Engineering student at AKTU building full-stack web platforms, browser extensions, and computer vision systems with a focus on low-latency software and minimal design.
          </p>
        </div>

        {/* Quick Contact & Socials */}
        <div className="action-row">
          <button onClick={copyEmail} className="chip chip-action" title="Click to copy email address">
            {copied ? <IconCheck size={14} className="text-emerald" /> : <IconCopy size={14} />}
            <span>{copied ? "email copied!" : email}</span>
          </button>

          <a
            href="https://github.com/altamash-saifi"
            target="_blank"
            rel="noopener noreferrer"
            className="chip chip-link"
          >
            <IconGithub size={15} />
            <span>GitHub</span>
            <IconArrowUpRight size={13} className="chip-arrow" />
          </a>

          <a
            href="https://linkedin.com/in/altamash-saifi"
            target="_blank"
            rel="noopener noreferrer"
            className="chip chip-link"
          >
            <IconLinkedin size={15} />
            <span>LinkedIn</span>
            <IconArrowUpRight size={13} className="chip-arrow" />
          </a>
        </div>
      </section>

      {/* Projects */}
      <section className="content-section">
        <h2 className="section-title">Selected Projects</h2>
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
            >
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <IconArrowUpRight size={15} className="project-arrow" />
              </div>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="content-section">
        <h2 className="section-title">Education</h2>
        <div className="education-item">
          <div className="edu-top">
            <span className="edu-degree">B.Tech in Computer Science &amp; Engineering</span>
            <span className="edu-year">2024 — 2028</span>
          </div>
          <p className="edu-inst">Dr. A.P.J. Abdul Kalam Technical University (AKTU)</p>
          <p className="edu-desc">
            Core studies in algorithms, data structures, computer systems, and full-stack development.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="content-section">
        <h2 className="section-title">Skills &amp; Technologies</h2>
        <div className="skills-container">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.label} className="skill-row">
              <span className="skill-label">{cat.label}</span>
              <div className="skill-items">
                {cat.items.map(item => (
                  <span key={item} className="skill-pill">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Connect / Footer */}
      <footer className="footer-section">
        <div className="footer-content">
          <div>
            <p className="footer-lead">Let&apos;s connect</p>
            <p className="footer-sub">
              Open to engineering internships, technical collaborations, and interesting projects.
            </p>
          </div>
          <div className="footer-links">
            <a href={`mailto:${email}`} className="footer-link">
              <IconMail size={15} />
              <span>Email</span>
            </a>
            <a href="https://github.com/altamash-saifi" target="_blank" rel="noopener noreferrer" className="footer-link">
              <IconGithub size={15} />
              <span>GitHub</span>
            </a>
            <a href="https://linkedin.com/in/altamash-saifi" target="_blank" rel="noopener noreferrer" className="footer-link">
              <IconLinkedin size={15} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Altamash Saifi</span>
        </div>
      </footer>
    </div>
  );
}
export default App;
