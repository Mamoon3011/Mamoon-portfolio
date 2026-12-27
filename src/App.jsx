import React, { useEffect, useMemo, useState } from 'react';

const github = 'https://github.com/Mamoon3011';
const linkedin = 'https://www.linkedin.com/in/md-mamoon-rashid-24a5a941';
const leetcodeProfile = import.meta.env.VITE_LEETCODE_PROFILE_URL || '';
const contactEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '';

const skills = [
  { title: 'Programming', items: ['Java', 'OOP', 'Collections', 'JavaScript'] },
  { title: 'Backend', items: ['Spring Boot', 'Spring Security', 'REST APIs', 'Microservices'] },
  { title: 'Frontend', items: ['React', 'HTML5', 'CSS3'] },
  { title: 'Database & Tools', items: ['MySQL', 'Redis', 'Kafka', 'Git', 'GitHub', 'Maven'] },
  { title: 'AI & Developer Tools', items: ['ChatGPT', 'Claude', 'GitHub Copilot'] },
];

const projects = [
  {
    id: 'veyora',
    number: '01',
    title: 'Veyora',
    category: 'Full-stack e-commerce',
    filters: ['Full Stack', 'E-commerce'],
    summary: 'A full-stack e-commerce application combining a customer shopping experience with a role-restricted administration interface.',
    tags: ['Java 21', 'Spring Boot', 'React', 'MySQL', 'Spring Security', 'JWT', 'Flyway', 'Razorpay'],
    repo: 'https://github.com/Mamoon3011/Veyora',
    className: 'veyora-visual',
    facts: [
      'Customer registration and sign-in, product browsing, shopping cart, order placement and order history.',
      'Administrator workflows for products, categories, inventory and order statuses.',
      'Product ratings and customer reviews.',
      'Persistent payment-attempt records to support reconciliation, eligible payment recovery and refund administration.',
    ],
    architecture: ['React + Vite frontend', 'Spring Boot REST API', 'Spring Security + JWT', 'Spring Data JPA / Hibernate', 'MySQL + Flyway migrations'],
    note: 'Razorpay is optional and disabled by default. The repository supports test-mode payments when configured with your own test credentials; this portfolio project is not a production payment service.',
  },
  {
    id: 'aurevia',
    number: '02',
    title: 'Aurevia Bank',
    category: 'Microservices banking demo',
    filters: ['Full Stack', 'Microservices'],
    summary: 'A local banking demonstration built with six Spring Boot microservices and a React interface, connected through an API Gateway.',
    tags: ['Java 17', 'Spring Boot', 'React', 'MySQL', 'Kafka', 'Redis', 'REST APIs', 'Maven'],
    repo: 'https://github.com/Mamoon3011/Aurevia-Bank',
    className: 'aurevia-visual',
    facts: [
      'Account creation, account lookup, balance viewing and account block/unblock controls.',
      'Money transfers, transaction status polling, transaction lookup and account transaction history.',
      'OTP-based transaction verification and a fraud-detection workflow.',
      'Mock payment order creation with success/failure simulation.',
    ],
    architecture: ['React + Vite frontend', 'API Gateway', 'Account / Transaction / Payment services', 'Fraud Detection / Notification services', 'Kafka + Redis + per-service MySQL databases'],
    note: 'Payments are mock-only and do not contact Razorpay or transfer real money. Notifications are written to the service console; this is a local demo, not a production banking application.',
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function ProjectVisual({ project }) {
  if (project.id === 'veyora') {
    return (
      <div className={`project-visual ${project.className}`} aria-label="Illustration of the Veyora e-commerce interface">
        <div className="mock-store">
          <div className="mock-top"><span>VEYORA</span><span>DISCOVER&nbsp;&nbsp; STUDIO&nbsp;&nbsp; BAG</span></div>
          <div className="mock-hero"><small>THE EVERYDAY EDIT</small><strong>Designed for<br />your everyday.</strong><span>Thoughtful essentials, made simple.</span></div>
          <div className="mock-products"><i /><i /><i /></div>
        </div>
        <span className="visual-label">E-COMMERCE PLATFORM</span>
      </div>
    );
  }

  return (
    <div className={`project-visual ${project.className}`} aria-label="Illustration of the Aurevia Bank dashboard">
      <div className="bank-ui">
        <div className="bank-top"><span>AUREVIA <b>BANK</b></span><span>LOCAL DEMO</span></div>
        <div className="bank-balance"><small>ACCOUNT OVERVIEW</small><strong>Banking dashboard</strong><span>ACCOUNTS · TRANSFERS · HISTORY</span></div>
        <div className="bank-actions"><i>↗<small>Transfer</small></i><i>＋<small>Accounts</small></i><i>▤<small>History</small></i></div>
        <div className="bank-activity"><span>Service activity</span><i /><i /></div>
      </div>
      <span className="visual-label">MICROSERVICES BANKING DEMO</span>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('portfolio-theme') || 'dark';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [githubData, setGithubData] = useState({ user: null, repositories: [], loading: true, error: false });
  const [contactState, setContactState] = useState({ status: 'idle', message: '' });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGithub() {
      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [userResponse, reposResponse] = await Promise.all([
          fetch('https://api.github.com/users/Mamoon3011', { headers, signal: controller.signal }),
          fetch('https://api.github.com/users/Mamoon3011/repos?sort=updated&per_page=100', { headers, signal: controller.signal }),
        ]);
        if (!userResponse.ok || !reposResponse.ok) throw new Error('GitHub public API is temporarily unavailable.');
        const [user, repositories] = await Promise.all([userResponse.json(), reposResponse.json()]);
        const preferred = ['Veyora', 'Aurevia-Bank'];
        const sorted = repositories
          .filter((repo) => !repo.fork)
          .sort((a, b) => {
            const aPriority = preferred.indexOf(a.name);
            const bPriority = preferred.indexOf(b.name);
            if (aPriority !== -1 || bPriority !== -1) {
              if (aPriority === -1) return 1;
              if (bPriority === -1) return -1;
              return aPriority - bPriority;
            }
            return new Date(b.updated_at) - new Date(a.updated_at);
          })
          .slice(0, 6);
        setGithubData({ user, repositories: sorted, loading: false, error: false });
      } catch (error) {
        if (error.name !== 'AbortError') {
          setGithubData({ user: null, repositories: [], loading: false, error: true });
        }
      }
    }

    loadGithub();
    return () => controller.abort();
  }, []);

  const visibleProjects = useMemo(
    () => projects.filter((project) => activeFilter === 'All' || project.filters.includes(activeFilter)),
    [activeFilter]
  );

  async function handleContactSubmit(event) {
    event.preventDefault();
    if (!contactEndpoint) {
      setContactState({
        status: 'error',
        message: 'The form needs a Formspree endpoint before it can deliver messages. You can still contact me through LinkedIn.',
      });
      return;
    }

    setContactState({ status: 'sending', message: 'Sending your message…' });
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        body: new FormData(event.currentTarget),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('The message could not be sent. Please try again or use LinkedIn.');
      event.currentTarget.reset();
      setContactState({ status: 'success', message: 'Thanks! Your message has been sent.' });
    } catch (error) {
      setContactState({ status: 'error', message: error.message || 'Something went wrong. Please try again.' });
    }
  }

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`nav ${mobileMenuOpen ? 'nav-menu-open' : ''}`}>
        <a className="brand" href="#home" onClick={closeMobileMenu} aria-label="Mamoon Rashid home"><span className="brand-mark">M</span> mamoon<span className="brand-dot">.</span></a>
        <nav className={mobileMenuOpen ? 'nav-links nav-links-open' : 'nav-links'} aria-label="Main navigation">
          <a href="#about" onClick={closeMobileMenu}>About</a>
          <a href="#skills" onClick={closeMobileMenu}>Skills</a>
          <a href="#projects" onClick={closeMobileMenu}>Projects</a>
          <a href="#education" onClick={closeMobileMenu}>Education</a>
          <a href="#contact" onClick={closeMobileMenu}>Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title="Toggle color theme">
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
          <a className="nav-cta" href={linkedin} target="_blank" rel="noreferrer">Let's connect <Arrow /></a>
          <button className="mobile-menu-toggle" type="button" aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="hero section" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
            <p className="intro">Hello, I'm</p>
            <h1 id="hero-title">Md Mamoon<br /><span>Rashid.</span></h1>
            <h2>Java Full Stack Developer</h2>
            <p className="hero-text">I build practical web applications with Java, Spring Boot and React. I enjoy turning ideas into reliable, user-focused software.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/resume.pdf" download>Download Resume <span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href="#projects">Explore my work <Arrow /></a>
            </div>
            <div className="social-row" aria-label="Social profiles">
              <a href={github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            </div>
          </div>
          <div className="hero-art profile-art" aria-label="Portrait of Md Mamoon Rashid">
            <div className="profile-halo halo-one" /><div className="profile-halo halo-two" />
            <div className="profile-orbit orbit-a" /><div className="profile-orbit orbit-b" />
            <div className="profile-photo-wrap">
              <img className="profile-photo" src="/profile.jpg" alt="Portrait of Md Mamoon Rashid" width="330" height="370" fetchPriority="high" />
              <span className="photo-corner corner-top" /><span className="photo-corner corner-bottom" />
            </div>
            <div className="floating-chip chip-java">☕ Java</div>
            <div className="floating-chip chip-spring">✳ Spring Boot</div>
            <div className="floating-chip chip-react">⚛ React</div>
            <div className="profile-caption"><span className="pulse" /> AVAILABLE FOR OPPORTUNITIES</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="section-grid">
            <div><h2 className="section-title" id="about-title">Curious mind.<br /><em>Builder's mindset.</em></h2></div>
            <div className="about-copy">
              <p className="lead">I'm a Computer Science graduate with a B.Tech in Artificial Intelligence and Machine Learning, focused on Java full-stack development.</p>
              <p>I work with Java, Spring Boot, REST APIs, React and MySQL to build end-to-end applications. Through my projects, I've explored backend services, authentication, database integration, product workflows and payment integration.</p>
              <p>I'm looking for an opportunity to contribute, learn from experienced engineers and grow as a software developer.</p>
              <a className="text-link" href={linkedin} target="_blank" rel="noreferrer">More about me on LinkedIn <Arrow /></a>
            </div>
          </div>
          <div className="stat-strip">
            <div><strong>01</strong><span>Full-stack focus</span></div>
            <div><strong>02</strong><span>Featured projects</span></div>
            <div><strong>∞</strong><span>Curiosity to learn</span></div>
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="section-kicker">02 / TOOLKIT</div>
          <div className="section-heading-row"><h2 className="section-title" id="skills-title">Skills & <em>technologies.</em></h2><p>Tools I use to design, develop and improve applications.</p></div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-number">0{index + 1}</div>
                <h3>{group.title}</h3>
                <div className="tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading-row"><h2 className="section-title" id="projects-title">Things I've <em>built.</em></h2><p>Explore the applications, architecture and engineering decisions behind each project.</p></div>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {['All', 'Full Stack', 'E-commerce', 'Microservices'].map((filter) => (
              <button type="button" className={activeFilter === filter ? 'filter-button active' : 'filter-button'} aria-pressed={activeFilter === filter} key={filter} onClick={() => setActiveFilter(filter)}>{filter}</button>
            ))}
          </div>
          <div className="project-list">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <ProjectVisual project={project} />
                <div className="project-info">
                  <div className="project-meta"><span>{project.number} / {project.category.toUpperCase()}</span><span>JAVA · REACT</span></div>
                  <h3>{project.title} <span aria-hidden="true">↗</span></h3>
                  <p>{project.summary}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-links"><a href={project.repo} target="_blank" rel="noreferrer">View source on GitHub <Arrow /></a></div>
                  <details className="case-study">
                    <summary>Explore project case study <span aria-hidden="true">＋</span></summary>
                    <div className="case-study-content">
                      <h4>Key features</h4>
                      <ul>{project.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
                      <h4>Application architecture</h4>
                      <div className="architecture-flow">{project.architecture.map((part, index) => <React.Fragment key={part}><span>{part}</span>{index < project.architecture.length - 1 && <b aria-hidden="true">↓</b>}</React.Fragment>)}</div>
                      <h4>Technology stack</h4>
                      <p>{project.tags.join(' · ')}</p>
                      <p className="project-caveat">{project.note}</p>
                      <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">Read the repository documentation <Arrow /></a>
                    </div>
                  </details>
                </div>
              </article>
            ))}
            {visibleProjects.length === 0 && <p className="empty-state">No projects match this filter yet.</p>}
          </div>
        </section>

        <section className="section github-section" id="github-activity" aria-labelledby="github-title">
          <div className="section-kicker">04 / OPEN SOURCE & ACTIVITY</div>
          <div className="section-heading-row"><h2 className="section-title" id="github-title">My GitHub <em>space.</em></h2><p>Public repositories and contribution activity, loaded from GitHub.</p></div>
          <div className="github-overview">
            <div className="github-profile-card">
              <div className="github-avatar">M</div>
              <div><h3>Md Mamoon Rashid</h3><p>@Mamoon3011</p><a className="text-link" href={github} target="_blank" rel="noreferrer">Open GitHub profile <Arrow /></a></div>
            </div>
            <div className="github-stats" aria-live="polite">
              <div><strong>{githubData.loading ? '…' : githubData.user?.public_repos ?? '—'}</strong><span>Public repositories</span></div>
              <div><strong>{githubData.loading ? '…' : githubData.user?.followers ?? '—'}</strong><span>Followers</span></div>
              <div><strong>{githubData.loading ? '…' : githubData.user?.following ?? '—'}</strong><span>Following</span></div>
            </div>
          </div>
          <div className="contribution-panel">
            <div><h3>Contribution activity</h3><p>GitHub contribution history for Mamoon3011.</p></div>
            <a href={github} target="_blank" rel="noreferrer" aria-label="View GitHub contribution activity">
              <img src="https://ghchart.rshah.org/8b6cf0/Mamoon3011" alt="GitHub contribution calendar for Mamoon3011" loading="lazy" />
            </a>
          </div>
          <div className="repo-heading"><h3>Recent public repositories</h3><a href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">See all repositories <Arrow /></a></div>
          {githubData.loading && <p className="muted-message" role="status">Loading public repositories from GitHub…</p>}
          {githubData.error && <p className="muted-message" role="status">GitHub activity could not be loaded right now. Visit the GitHub profile to see repositories and activity.</p>}
          {!githubData.loading && githubData.repositories.length > 0 && (
            <div className="repo-grid">
              {githubData.repositories.map((repo) => (
                <a className="repo-card" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}>
                  <div className="repo-card-top"><strong>{repo.name}</strong><Arrow /></div>
                  <p>{repo.description || 'Public repository by Mamoon Rashid.'}</p>
                  <div className="repo-meta">{repo.language && <span>{repo.language}</span>}<span>★ {repo.stargazers_count}</span><span>⑂ {repo.forks_count}</span></div>
                </a>
              ))}
            </div>
          )}
        </section>

        <section className="section leetcode-section" id="leetcode" aria-labelledby="leetcode-title">
          <div className="section-kicker">05 / PROBLEM SOLVING</div>
          <div className="leetcode-panel">
            <div className="leetcode-mark" aria-hidden="true">LC</div>
            <div className="leetcode-copy">
              <h2 id="leetcode-title">LeetCode <em>profile.</em></h2>
              <p>Problem-solving practice is part of my developer journey. Connect my public LeetCode profile to show verified progress and stats here.</p>
              {leetcodeProfile ? (
                <a className="button button-primary" href={leetcodeProfile} target="_blank" rel="noreferrer">View LeetCode profile <Arrow /></a>
              ) : (
                <div className="profile-pending"><span>Profile link not connected yet</span><a className="text-link" href="https://leetcode.com/" target="_blank" rel="noreferrer">Open LeetCode <Arrow /></a></div>
              )}
            </div>
          </div>
        </section>

        <section className="section education-section" id="education" aria-labelledby="education-title">
          <div className="section-kicker">06 / EDUCATION & DEVELOPMENT</div>
          <div className="section-heading-row"><h2 className="section-title" id="education-title">Learning is <em>ongoing.</em></h2><p>Academic foundation, continued learning and professional development.</p></div>
          <div className="education-grid">
            <article className="education-card">
              <span className="education-icon" aria-hidden="true">✦</span>
              <p className="card-kicker">2022 — 2026</p>
              <h3>B.Tech — Artificial Intelligence & Machine Learning</h3>
              <p>Maulana Azad College of Engineering and Technology, Patna</p>
              <div className="education-result"><strong>7.66</strong><span>CGPA</span></div>
            </article>
            <article className="education-card certification-card">
              <span className="education-icon" aria-hidden="true">⌁</span>
              <p className="card-kicker">CERTIFICATIONS & TRAINING</p>
              <h3>Professional learning</h3>
              <p>Verified certificate names and issuing organizations have not been added to this portfolio yet.</p>
              <span className="certificate-note">Certificate details can be added when available.</span>
            </article>
          </div>
        </section>

        <section className="section resume-section" id="resume" aria-labelledby="resume-title">
          <div className="resume-heading">
            <div><div className="section-kicker">07 / RESUME</div><h2 className="section-title" id="resume-title">A closer look at <em>my profile.</em></h2></div>
            <div className="resume-actions">
              <a className="button button-primary" href="/resume.pdf" target="_blank" rel="noreferrer">Open resume <Arrow /></a>
              <a className="button button-secondary" href="/resume.pdf" download>Download PDF ↓</a>
            </div>
          </div>
          <details className="resume-preview">
            <summary>Preview resume here <span aria-hidden="true">＋</span></summary>
            <div className="resume-frame-wrap">
              <iframe src="/resume.pdf#view=FitH" title="Resume of Md Mamoon Rashid" loading="lazy" />
            </div>
          </details>
        </section>

        <section className="contact-section section" id="contact" aria-labelledby="contact-title">
          <div className="section-kicker">08 / GET IN TOUCH</div>
          <div className="contact-layout">
            <div className="contact-content">
              <p className="eyebrow">HAVE AN OPPORTUNITY?</p>
              <h2 id="contact-title">Let's build<br /><em>something meaningful.</em></h2>
              <p>I'm open to entry-level Java Developer and Java Full Stack Developer opportunities.</p>
              <div className="contact-actions">
                <a className="button button-primary" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow /></a>
                <a className="button button-secondary" href={github} target="_blank" rel="noreferrer">Explore GitHub <Arrow /></a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-heading"><h3>Send a message</h3><p>Share a role, project or opportunity.</p></div>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Jane Smith" required maxLength="80" />
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="jane@example.com" required maxLength="120" />
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" placeholder="Tell me a little about the opportunity…" rows="4" required minLength="10" maxLength="3000" />
              <button className="button button-primary form-submit" type="submit" disabled={contactState.status === 'sending'}>{contactState.status === 'sending' ? 'Sending…' : 'Send message'} <Arrow /></button>
              {contactState.message && <p className={`form-feedback ${contactState.status}`} role="status" aria-live="polite">{contactState.message}</p>}
              {!contactEndpoint && <p className="form-setup-note">The form UI is ready. Message delivery needs a Formspree endpoint in the Vercel environment settings.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home"><span className="brand-mark">M</span> mamoon<span className="brand-dot">.</span></a>
        <span>Designed & built by Md Mamoon Rashid</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
