import React from 'react';

const SELECTED_WORK = [
  {
    name: 'UniGive',
    summary:
      'Co-building a peer-to-peer campus donation and item-request web platform to make sharing resources across college communities effortless.'
  },
  {
    name: 'Auraly',
    summary:
      'A cross-platform desktop utility that captures active media sessions and renders real-time, synchronized lyrics for music playing anywhere on the system.'
  },
  {
    name: 'LingoPop',
    summary:
      'A lightweight browser extension that translates selected webpage text on the fly into your configured default language without breaking reading flow.'
  },
  {
    name: 'Luminalab',
    summary:
      'A web-based digital library platform crafted for clean, distraction-free online reading.'
  },
  {
    name: 'Retail Object Detector',
    summary:
      'A Python and OpenCV computer vision prototype designed to identify items in real time and automate self-service checkout lists.'
  },
  {
    name: 'Offline AI Chat Archiver',
    summary:
      'A shortcut-driven browser extension that captures AI conversations and exports them as standalone, offline HTML files.'
  }
];

const CORE_STACK = [
  {
    label: 'Languages',
    items: ['Python', 'C++', 'Java', 'C', 'JavaScript', 'SQL', 'HTML/CSS']
  },
  {
    label: 'Tools & Ecosystem',
    items: ['Git', 'GitHub', 'Vite', 'OpenCV', 'Linux (VirtualBox)', 'Android Debug Bridge (ADB)', 'AWS']
  },
  {
    label: 'Certification',
    items: [
      'AWS Certified Cloud Practitioner (CLF-C02)',
      'HackerRank Skill Certifications (Python, Problem Solving, SQL, Java)'
    ]
  }
];

export function AboutSection() {
  return (
    <article className="about-page">
      {/* Intro / About */}
      <section className="about-block">
        <h1 className="section-title">About</h1>
        <p className="about-lead">
          I&rsquo;m Altamash Saifi, I study Computer Science and spend most of my time building small tools, web platforms, and experimental software that stay out of the way.
        </p>
        <p className="about-prose">
          I build fast, purposeful software designed to remove everyday friction without getting in the user&rsquo;s way. My approach to engineering is hands-on and minimal: I prefer low-dependency architectures, keyboard-first workflows, and clean, intentional interfaces that respect attention. Whether I&rsquo;m building web platforms, desktop utilities, browser extensions, or cloud-backed tools, I focus on shipping software that feels lightweight, offline-resilient, and genuinely useful.
        </p>
      </section>

      {/* Selected Work & Builds */}
      <section className="about-block">
        <h2 className="section-title">Selected Work <span className="section-amp">&amp;</span> Builds</h2>
        <div className="about-work-list">
          {SELECTED_WORK.map((item) => (
            <div key={item.name} className="about-work-item">
              <p className="about-prose">
                <strong className="about-work-name">{item.name}</strong> &mdash; {item.summary}
              </p>
            </div>
          ))}
        </div>
        <p className="about-prose about-collab-note">
          Alongside my own projects, I&rsquo;ve contributed to open-source workflows like{' '}
          <span className="about-work-name">deLance</span> (focused on building trust between freelancers and clients) and collaborated on product testing, bug hunting, and UX refinement for{' '}
          <a
            href="https://reicon.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="about-inline-link"
          >
            reicon.dev
          </a>
          .
        </p>
      </section>

      {/* Core Stack & Credentials */}
      <section className="about-block">
        <h2 className="section-title">Core Stack <span className="section-amp">&amp;</span> Credentials</h2>
        <div className="skills-container">
          {CORE_STACK.map((group) => (
            <div key={group.label} className="skill-row">
              <span className="skill-label">
                {group.label.includes(' & ') ? (
                  <>
                    {group.label.split(' & ')[0]} <span className="section-amp">&amp;</span> {group.label.split(' & ')[1]}
                  </>
                ) : group.label}
              </span>
              <div className="skill-items">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Off the Clock */}
      <section className="about-block">
        <h2 className="section-title">Off the Clock</h2>
        <p className="about-prose">
          I enjoy understanding how systems work from first principles&mdash;whether that means tinkering with 2-axis pen plotters, researching distraction-free hardware and low-level OS concepts, solving Rubik&rsquo;s cubes and KenKen logic puzzles, or mentally calculating the day of the week for any historical or future date using John Conway&rsquo;s Doomsday algorithm.
        </p>
        <p className="about-prose">
          Away from the terminal, I keep a disciplined rhythm: I start my mornings with a pre-7 AM run, practice foundational boxing drills, play a 10-hole harmonica (reading Jianpu numbered notation), and edit long-form and vertical videos in DaVinci Resolve and CapCut. When it&rsquo;s time to unwind, I follow Formula 1 and international football, spend hours swimming in the summer, explore art galleries and historic architecture, and hang out with my cat.
        </p>
      </section>
    </article>
  );
}
export default AboutSection;
