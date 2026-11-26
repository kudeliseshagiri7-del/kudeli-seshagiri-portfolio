import React, { useEffect, useState } from "react"
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, Github, GraduationCap,
  Mail, Menu, Phone, X, ChevronRight, ExternalLink, Download, Sparkles
} from "lucide-react";

const baseUrl = import.meta.env.BASE_URL;

function InstallPwaButton() {
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handleInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };

    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
  }, []);

  if (!installPrompt) return null;

  const installApp = async () => {
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <button className="button button-secondary" type="button" onClick={installApp}>
      <Download size={16} /> Install App
    </button>
  );
}

const skills = [
  { name: "HTML", mark: "5", kind: "html", category: "Markup" },
  { name: "CSS", mark: "3", kind: "css", category: "Styling" },
  { name: "JavaScript", mark: "JS", kind: "javascript", category: "Programming" },
  { name: "React.js", mark: "R", kind: "react", category: "UI library" },
  { name: "Python", mark: "Py", kind: "python", category: "Programming" },
  { name: "SQL", mark: "DB", kind: "sql", category: "Database" },
  { name: "Git", mark: "Git", kind: "git", category: "Version control" },
  { name: "GitHub", mark: "GH", kind: "github", category: "Code hosting" }
];

const projects = [
  {
    number: "01",
    name: "Online Food Order Website",
    description: "A food-ordering interface with food cards, menu search, category matching and cart interaction.",
    tags: ["HTML", "CSS", "JavaScript"],
    art: "food",
    artLabel: "FOOD ORDER",
    url: "https://github.com/kudeliseshagiri7-del/online_food_order"
  },
  {
    number: "02",
    name: "Tribal Udaan",
    description: "A student learning and examination portal with learning resources, quizzes and progress-focused sections.",
    tags: ["HTML", "CSS", "JavaScript"],
    art: "learning",
    artLabel: "LEARN",
    url: "https://github.com/kudeliseshagiri7-del/TribalUdaan"
  },
  {
    number: "03",
    name: "Sunrisex",
    description: "A project from my GitHub portfolio. More project details will be added.",
    tags: ["GitHub Project"],
    art: "web",
    artLabel: "WEB PROJECT",
    url: "https://github.com/kudeliseshagiri7-del"
  }
];

const navItems = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"],
  ["Projects", "projects"], ["Experience", "experience"],
  ["Education", "education"], ["Contact", "contact"]
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark">KS</span>
          <span>Kudeli Seshagiri<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${open ? "nav-open" : ""}`} id="primary-navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's Talk <ArrowUpRight size={15} /></a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-anchor" id="home">
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <span className="availability"><span className="availability-dot" /> FRONTEND DEVELOPER</span>
          <p className="hero-kicker">Hello, I'm</p>
          <h1>Kudeli<br /><span>Seshagiri.</span></h1>
          <h2>Frontend Developer</h2>
          <p className="hero-description">
            Passionate about web development, Python programming and modern technologies.
            I enjoy building clean, responsive and user-friendly digital experiences.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore My Work <ArrowUpRight size={17} /></a>
            <a className="button button-secondary" href="#contact">Contact Me <ChevronRight size={17} /></a>
            <a className="button button-secondary" href={`${baseUrl}resume.pdf`} download="Kudeli_Seshagiri_Resume.pdf"><Download size={16} /> Download Resume</a>
            <a className="button button-secondary" href="https://github.com/kudeliseshagiri7-del/kudeli-seshagiri-portfolio/releases/latest/download/kudeli-seshagiri-portfolio.apk"><Download size={16} /> Download Android App</a>
            <InstallPwaButton />
          </div>
          <div className="hero-social">
            <a href="https://github.com/kudeliseshagiri7-del" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            <a href="mailto:kudeliseshagiri@gmail.com"><Mail size={18} /> Email</a>
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="photo-halo"></div>
          <div className="photo-frame">
            <img src={`${baseUrl}profile.jpg`} alt="Portrait of Kudeli Seshagiri" fetchpriority="high" decoding="async" />
          </div>
          <div className="floating-card floating-top"><Sparkles size={17} /><span>Always learning</span></div>
          <div className="floating-card floating-bottom"><Code2 size={18} /><span>Building for the web</span></div>
          <div className="visual-caption">DESIGN · DEVELOP · LEARN</div>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></a>
    </section>
  );
}

function About() {
  return (
    <section className="section section-anchor" id="about">
      <div className="container about-grid">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious mind.<br /><span className="blue-text">Creative builder.</span></>} />
        <div className="about-content reveal">
          <p className="lead">I'm Kudeli Seshagiri, a Frontend Developer interested in creating useful and engaging web experiences.</p>
          <p>I'm passionate about web development, Python programming and modern technologies. I enjoy learning new tools, improving my skills and turning ideas into practical projects.</p>
          <div className="about-visual" aria-hidden="true">
            <div className="about-visual-orbit"><span>KS</span></div>
            <div className="about-visual-chart"><i /><i /><i /><i /><i /></div>
            <span className="about-visual-label">IDEAS INTO DIGITAL EXPERIENCES</span>
          </div>
          <div className="about-facts">
            <div><span className="fact-label">EDUCATION</span><strong>Degree &amp; PG (B.Com)</strong></div>
            <div><span className="fact-label">FOCUS</span><strong>Frontend Development</strong></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-soft section-anchor" id="skills">
      <div className="container">
        <SectionHeading eyebrow="WHAT I WORK WITH" title={<>My <span className="blue-text">Skills</span></>} text="Technologies and tools I have learned and work with." />
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div className={`skill-card skill-card-${skill.kind} reveal`} key={skill.name}>
              <span className="skill-index">0{i + 1}</span>
              <div className={`skill-art skill-art-${skill.kind}`} aria-hidden="true"><span>{skill.mark}</span></div>
              <div className="skill-copy"><strong>{skill.name}</strong><span>{skill.category}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section section-anchor" id="projects">
      <div className="container">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Projects I've <span className="blue-text">Worked On</span></>} text="A selection of projects from my development work." />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.number}>
              <div className={`project-art project-art-${project.art}`} aria-hidden="true">
                <div className="project-art-window">
                  <span className="project-art-window-bar"><i /><i /><i /></span>
                  <span className="project-art-window-lines"><i /><i /><i /></span>
                </div>
                <span className="project-art-orb" />
                <span className="project-art-label">{project.artLabel}</span>
              </div>
              <div className="project-top"><span>{project.number} / PROJECT</span><span className="project-icon"><Code2 size={21} /></span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="tag-row">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
              <a className="project-link" href={project.url} target="_blank" rel="noreferrer">View Project <ExternalLink size={15} /></a>
            </article>
          ))}
        </div>
        <p className="project-note">Explore more of my work on GitHub.</p>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section section-soft section-anchor" id="experience">
      <div className="container">
        <SectionHeading eyebrow="MY JOURNEY" title={<>Work <span className="blue-text">Experience</span></>} />
        <div className="timeline-card reveal">
          <div className="timeline-icon"><BriefcaseBusiness size={23} /></div>
          <div className="timeline-main">
            <span className="timeline-date">15 OCT 2024 — 27 AUG 2026</span>
            <h3>Tehsil Associate</h3>
            <p className="company">SBI General Insurance</p>
            <p className="timeline-description">Professional experience as a Tehsil Associate.</p>
          </div>
          <div className="timeline-visual" aria-hidden="true">
            <span className="timeline-visual-label">CAREER JOURNEY</span>
            <div className="timeline-visual-bars"><i /><i /><i /><i /><i /></div>
            <span className="timeline-visual-years">2024 — 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section section-anchor" id="education">
      <div className="container">
        <SectionHeading eyebrow="ACADEMIC BACKGROUND" title={<>My <span className="blue-text">Education</span></>} />
        <div className="education-grid">
          <div className="education-card education-card-masters reveal">
            <div className="education-icon"><GraduationCap size={25} /></div>
            <div>
              <h3>Master of Commerce (M.Com)</h3>
              <p>Andhra University · April 2022</p>
              <p>Dr. V.S. Krishna Government Degree College (Autonomous), Visakhapatnam</p>
              <p>CGPA: 7.18 / 10 · First Class with Distinction</p>
            </div>
          </div>
          <div className="education-card education-card-bachelors reveal">
            <div className="education-icon"><GraduationCap size={25} /></div>
            <div>
              <h3>Bachelor of Commerce (B.Com)</h3>
              <p>Andhra University · 2020</p>
              <p>Dr. V.S. Krishna Government Degree College (Autonomous), Visakhapatnam</p>
              <p>CGPA: 8.74 / 10</p>
            </div>
          </div>
        </div>
        <div className="training-card reveal">
          <div className="training-copy">
            <span className="eyebrow">PROFESSIONAL TRAINING</span>
            <h3>Full Stack Python &amp; AI Development</h3>
            <p>Conducted by ITDA Paderu · Training delivered by Datapro Institute</p>
            <span className="training-status">Currently pursuing</span>
          </div>
          <div className="training-art" aria-hidden="true"><span>AI</span><i /><i /><i /></div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section section-anchor" id="contact">
      <div className="container contact-grid">
        <div className="reveal">
          <span className="eyebrow eyebrow-light">LET'S CONNECT</span>
          <h2>Have a project<br />in <span>mind?</span></h2>
          <p>I'm always interested in connecting, learning and discussing new opportunities.</p>
          <a className="button button-white" href="mailto:kudeliseshagiri@gmail.com">Send Me an Email <ArrowUpRight size={17} /></a>
        </div>
        <div className="contact-details reveal">
          <a href="mailto:kudeliseshagiri@gmail.com"><span className="contact-icon"><Mail size={19} /></span><span><small>EMAIL</small><strong>kudeliseshagiri@gmail.com</strong></span><ArrowUpRight size={17} /></a>
          <a href="tel:9494085166"><span className="contact-icon"><Phone size={19} /></span><span><small>PHONE</small><strong>+91 9494085166</strong></span><ArrowUpRight size={17} /></a>
          <a href="https://github.com/kudeliseshagiri7-del" target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={19} /></span><span><small>GITHUB</small><strong>kudeliseshagiri7-del</strong></span><ArrowUpRight size={17} /></a>
          <a href="https://www.linkedin.com/in/kudeli-seshagiri-164160250" target="_blank" rel="noreferrer"><span className="contact-icon"><ExternalLink size={19} /></span><span><small>LINKEDIN</small><strong>Kudeli Seshagiri</strong></span><ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a className="brand footer-brand" href="#home"><span className="brand-mark">KS</span><span>Kudeli Seshagiri<span className="brand-dot">.</span></span></a><span>Designed &amp; built with care.</span><a href="#home" className="back-top">Back to top ↑</a></div></footer>;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
