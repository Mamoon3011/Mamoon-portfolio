import React from 'react';

const github = 'https://github.com/Mamoon3011';
const linkedin = 'https://www.linkedin.com/in/md-mamoon-rashid-24a5a9415';

const skills = [
  { title: 'Programming', items: ['Java', 'OOP', 'Collections', 'JavaScript'] },
  { title: 'Backend', items: ['Spring Boot', 'Spring Security', 'REST APIs', 'Microservices'] },
  { title: 'Frontend', items: ['React', 'HTML5', 'CSS3'] },
  { title: 'Database & Tools', items: ['MySQL', 'Redis', 'Kafka', 'Git', 'GitHub', 'Maven'] },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function App() {
  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#home"><span className="brand-mark">M</span> mamoon<span className="brand-dot">.</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href={linkedin} target="_blank" rel="noreferrer">Let's connect <Arrow /></a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
            <p className="intro">Hello, I'm</p>
            <h1>Md Mamoon<br /><span>Rashid.</span></h1>
            <h2>Java Full Stack Developer</h2>
            <p className="hero-text">I build practical web applications with Java, Spring Boot and React. I enjoy turning ideas into reliable, user-focused software.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/resume.pdf" download>Download Resume <span>↓</span></a>
              <a className="button button-secondary" href="#projects">Explore my work <Arrow /></a>
            </div>
            <div className="social-row">
              <a href={github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative developer code illustration">
            <div className="glow glow-one" /><div className="glow glow-two" />
            <div className="code-card">
              <div className="window-bar"><i /><i /><i /><span>developer.java</span></div>
              <div className="code-lines">
                <p><b>01</b> <span className="pink">public class</span> <span className="violet">Developer</span> {'{'}</p>
                <p><b>02</b> &nbsp; <span className="pink">String</span> name = <span className="green">"Mamoon"</span>;</p>
                <p><b>03</b> &nbsp; <span className="pink">String</span> role =</p>
                <p><b>04</b> &nbsp;&nbsp; <span className="green">"Java Full Stack"</span>;</p>
                <p><b>05</b> &nbsp; <span className="pink">boolean</span> learning = <span className="violet">true</span>;</p>
                <p><b>06</b> {'}'}</p>
              </div>
              <div className="code-footer"><span className="pulse" /> Building. Learning. Improving.</div>
            </div>
            <div className="floating-chip chip-java">☕ Java</div>
            <div className="floating-chip chip-spring">✳ Spring Boot</div>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="section-grid">
            <div><h2 className="section-title">Curious mind.<br /><em>Builder's mindset.</em></h2></div>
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

        <section className="section skills-section" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div>
          <div className="section-heading-row"><h2 className="section-title">Skills & <em>technologies.</em></h2><p>Tools I use to design, develop and improve applications.</p></div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-number">0{index + 1}</div>
                <h3>{group.title}</h3>
                <div className="tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading-row"><h2 className="section-title">Things I've <em>built.</em></h2><p>Hands-on projects where I put concepts into practice.</p></div>
          <div className="project-list">
            <article className="project-card">
              <div className="project-visual veyora-visual">
                <div className="mock-store">
                  <div className="mock-top"><span>VEYORA</span><span>DISCOVER&nbsp;&nbsp; STUDIO&nbsp;&nbsp; BAG</span></div>
                  <div className="mock-hero"><small>THE EVERYDAY EDIT</small><strong>Designed for<br />your everyday.</strong><span>Thoughtful essentials, made simple.</span></div>
                  <div className="mock-products"><i /><i /><i /></div>
                </div>
                <span className="visual-label">E-COMMERCE PLATFORM</span>
              </div>
              <div className="project-info">
                <div className="project-meta"><span>01 / FULL-STACK WEB APP</span><span>JAVA · REACT</span></div>
                <h3>Veyora <span>↗</span></h3>
                <p>A full-stack e-commerce application with customer and admin experiences. Includes product browsing, cart and order workflows, authentication, product details, reviews and payment integration.</p>
                <div className="project-tags"><span>Spring Boot</span><span>React</span><span>MySQL</span><span>Spring Security</span><span>Razorpay</span><span>Flyway</span></div>
                <div className="project-links"><a href="https://github.com/Mamoon3011" target="_blank" rel="noreferrer">GitHub profile <Arrow /></a><span className="private-note">Add the Veyora repository URL when published</span></div>
              </div>
            </article>
            <article className="project-card project-card-reverse">
              <div className="project-visual aurevia-visual">
                <div className="bank-ui">
                  <div className="bank-top"><span>AUREVIA <b>BANK</b></span><span>PERSONAL BANKING</span></div>
                  <div className="bank-balance"><small>AVAILABLE BALANCE</small><strong>₹ 84,250.00</strong><span>•••• &nbsp;•••• &nbsp;•••• &nbsp; 2048</span></div>
                  <div className="bank-actions"><i>↗<small>Transfer</small></i><i>＋<small>Add money</small></i><i>▤<small>History</small></i></div>
                  <div className="bank-activity"><span>Recent activity</span><i /><i /></div>
                </div>
                <span className="visual-label">BANKING APPLICATION</span>
              </div>
              <div className="project-info">
                <div className="project-meta"><span>02 / BACKEND & MICROSERVICES</span><span>JAVA · SPRING</span></div>
                <h3>Aurevia Bank <span>↗</span></h3>
                <p>A banking application built with Spring Boot microservices. Supports separate user and admin dashboards, account creation, money transfers, mock payments and transaction history through REST API integration.</p>
                <div className="project-tags"><span>Spring Boot</span><span>Microservices</span><span>Kafka</span><span>Redis</span><span>MySQL</span><span>REST APIs</span></div>
                <div className="project-links"><a href="https://github.com/Mamoon3011/Aurevia-Bank" target="_blank" rel="noreferrer">View on GitHub <Arrow /></a></div>
              </div>
            </article>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="section-kicker">04 / GET IN TOUCH</div>
          <div className="contact-content">
            <p className="eyebrow">HAVE AN OPPORTUNITY?</p>
            <h2>Let's build<br /><em>something meaningful.</em></h2>
            <p>I'm open to entry-level Java Developer and Java Full Stack Developer opportunities.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow /></a>
              <a className="button button-secondary" href={github} target="_blank" rel="noreferrer">Explore GitHub <Arrow /></a>
            </div>
          </div>
        </section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark">M</span> mamoon<span className="brand-dot">.</span></a><span>Designed & built by Md Mamoon Rashid</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
