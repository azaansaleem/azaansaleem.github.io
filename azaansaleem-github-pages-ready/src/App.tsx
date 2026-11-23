import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  MoveUpRight,
  Sparkles,
  X,
} from 'lucide-react';

type RevealProps = { children: ReactNode; className?: string };

type Project = {
  title: string;
  type: string;
  description: string;
  accent: string;
  live?: string;
};

const projects: Project[] = [
  {
    title: 'Trade Oceanaire',
    type: 'Business Website',
    description: 'A professional website development project for Trade Oceanaire.',
    accent: 'ocean',
    live: 'https://tradeoceanaire.com/',
  },
];

const navItems = [
  ['Projects', 'projects'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Education', 'education'],
  ['Contact', 'contact'],
];

function Reveal({ children, className = '' }: RevealProps) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIntroVisible(false);
      document.documentElement.classList.add('reduced-motion');
    }
    const timer = window.setTimeout(() => setIntroVisible(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.14 },
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      {introVisible && (
        <div className="intro-screen" aria-label="Loading portfolio">
          <div className="intro-mark">AS<span>/</span></div>
          <p>AZAAN SALEEM</p>
          <button type="button" onClick={() => setIntroVisible(false)}>Skip intro</button>
        </div>
      )}

      <header className={`site-nav${scrolled ? ' scrolled' : ''}`}>
        <a href="#top" className="wordmark" onClick={closeMenu} aria-label="Azaan Saleem home">
          <span>AS</span><i>/</i>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a href={`#${id}`} key={id} onClick={closeMenu}>{label}</a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid" />
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> BCA student · aspiring developer</p>
            <h1 id="hero-title"><span>AZAAN</span><strong>SALEEM</strong></h1>
            <div className="hero-bottom">
              <p className="hero-intro">I build thoughtful digital experiences where code, creativity, and emerging technology meet.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">View my projects <ArrowUpRight size={17} /></a>
                <a className="button button-quiet" href="#contact">Get in touch <ArrowDown size={16} /></a>
              </div>
            </div>
          </div>
          <div className="portrait-stage" aria-hidden="true">
            <div className="portrait-halo" />
            <div className="portrait-label">01 <span>/</span> PROFILE</div>
            <img src="/images/Firefly_RemoveBackground.png" alt="" className="portrait" />
          </div>
          <div className="hero-meta"><span>PORTFOLIO / 2026</span><span>BASED IN INDIA</span></div>
          <a className="scroll-cue" href="#projects"><span>Scroll to explore</span><ArrowDown size={16} /></a>
        </section>

        <section className="intro-strip" aria-label="Introduction">
          <Reveal className="intro-strip-inner">
            <p>Curious by nature, precise by craft. I&apos;m learning, experimenting, and turning ideas into useful digital experiences.</p>
            <span className="line-mark" />
          </Reveal>
        </section>

        <section className="section projects-section" id="projects">
          <Reveal className="section-heading">
            <div><span className="section-kicker">01 / My Projects</span><h2>Things <em>I&apos;ve built.</em></h2></div>
            <p>One project. A growing body of work.<br />More experiments are on the way.</p>
          </Reveal>
          <div className="project-list">
            {projects.map((project, index) => (
              <Reveal className="project-card-wrap" key={project.title}>
                <article className={`project-card ${project.accent}`}>
                  <div className="project-preview">
                    <div className="preview-topbar"><span className="browser-dots"><i /><i /><i /></span><span className="preview-url">tradeoceanaire.com</span><ExternalLink size={14} /></div>
                    <div className="preview-content"><div className="preview-brand">trade<br /><b>oceanaire</b></div><div className="preview-rule" /><div className="preview-word">MOVE<br /><span>WITH PURPOSE.</span></div><div className="preview-corner">{String(index + 1).padStart(2, '0')} / 01</div></div>
                  </div>
                  <div className="project-details">
                    <div><span className="project-number">0{index + 1}</span><span className="project-type">{project.type}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <a className="text-link" href={project.live} target="_blank" rel="noreferrer">Live website <MoveUpRight size={16} /></a>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal className="project-note"><span>Next chapter</span><p>Have a project in mind?<br /><a href="#contact">Let&apos;s make it real <ArrowUpRight size={15} /></a></p></Reveal>
          </div>
        </section>

        <section className="section about-section" id="about">
          <Reveal className="section-heading compact"><div><span className="section-kicker">02 / About</span><h2>About <em>Me</em></h2></div><span className="ghost-number"></span></Reveal>
          <Reveal className="about-grid">
            <div className="about-lead"><span className="about-symbol">✳</span><p>I&apos;m Azaan, a second-year BCA student at Mahe Co-operative College (Palloor).</p></div>
            <div className="about-body"><p>I enjoy computers, technology, coding, and programming. I&apos;m also interested in artificial intelligence and modern technology.</p><p>I like exploring new tools, learning new things, and finding smarter ways to complete projects and work.</p></div>
          </Reveal>
        </section>

        <section className="section skills-section" id="skills">
          <Reveal className="section-heading compact"><div><span className="section-kicker">03 / My Skills</span><h2>My <em>Skills</em></h2></div><p>A practical toolkit, growing<br />one project at a time.</p></Reveal>
          <Reveal className="skills-grid">
            <div className="skill-group"><span className="skill-index">01</span><h3>Programming</h3><p>Familiar with</p><div className="skill-list"><span>Java</span><span>C++</span></div></div>
            <div className="skill-group"><span className="skill-index">02</span><h3>Web</h3><p>Learning & building with</p><div className="skill-list"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>React</span></div></div>
            <div className="skill-group"><span className="skill-index">03</span><h3>AI & tools</h3><p>Exploring</p><div className="skill-list"><span>OpenAI API</span><span>Google Gemini</span></div></div>
            <div className="skill-group"><span className="skill-index">04</span><h3>Dev tools</h3><p>Familiar with</p><div className="skill-list"><span>Git</span><span>VS Code</span></div></div>
          </Reveal>
        </section>

        <section className="section journey-section" id="education">
          <Reveal className="section-heading compact"><div><span className="section-kicker">04 / My Education</span><h2>My <em>Education</em></h2></div><GraduationCap size={38} strokeWidth={1} /></Reveal>
          <Reveal className="timeline"><div className="timeline-item"><span>Second Year</span><div><h3>Bachelor of Computer Applications (BCA)</h3><p>Mahe Co-operative College of Higher Education and Technology, Palloor.</p></div><i /></div></Reveal>
        </section>

        <section className="contact-section" id="contact">
          <Reveal className="contact-inner"><span className="section-kicker">05 / Contact</span><h2>Get in <em>Touch</em></h2><p>Have an idea, a question, or just want to say hello?</p><a className="contact-email" href="mailto:azaan.workmail@gmail.com">azaan.workmail@gmail.com <ArrowUpRight size={20} /></a><div className="social-links"><a href="mailto:azaan.workmail@gmail.com"><Mail size={17} /> Email</a><a href="https://www.linkedin.com/in/azaan-saleem" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href="https://github.com/azaansaleem" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <small>placeholder</small></a></div></Reveal>
        </section>
      </main>

      <footer><span>© 2026 Azaan Saleem</span><span>Designed & built with curiosity <Sparkles size={13} /></span><a href="#top" aria-label="Back to top"><ArrowUp size={16} /></a></footer>
    </div>
  );
}

export default App;
