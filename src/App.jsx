import React, { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
  GraduationCap,
  Mail,
  Menu,
  Phone,
  X,
  ChevronRight,
  ExternalLink,
  Download,
  Sparkles,
  MessagesSquare,
  Utensils,
  Globe,
  Landmark,
  Link as LinkIcon,
} from "lucide-react";

const baseUrl = import.meta.env.BASE_URL;

function InstallPwaButton({ label }) {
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
      <Download size={16} /> {label}
    </button>
  );
}

const Editor = import.meta.env.DEV ? React.lazy(() => import("./Editor.jsx")) : null;
const local = import.meta.env.DEV && ["localhost", "127.0.0.1"].includes(location.hostname);
const asset = (value) => (/^(https?:\/\/|data:)/i.test(value) ? value : baseUrl + value);
const number = (i) => String(i + 1).padStart(2, "0");
const linkFor = (c) =>
  c.type === "Email"
    ? "mailto:" + c.value
    : c.type === "Phone"
      ? "tel:" + c.value.replace(/[^+0-9]/g, "")
      : c.url;
const icons = { Email: Mail, Phone, GitHub: Github, Link: LinkIcon };
const external = { target: "_blank", rel: "noopener noreferrer" };

function Brand({ profile, onClick }) {
  return (
    <a className="brand" href="#home" onClick={onClick}>
      <span className="brand-mark">{profile.initials}</span>
      <span>
        {profile.name}
        <span className="brand-dot">.</span>
      </span>
    </a>
  );
}

function Navbar({ data }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const n = data.navigation;
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <Brand profile={data.profile} onClick={close} />
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="primary-navigation" className={"nav-links " + (open ? "nav-open" : "")}>
          {["home", "about", "skills", "projects", "experience", "education", "contact"].map(
            (id) =>
              n[id] && (
                <a key={id} href={"#" + id} onClick={close}>
                  {n[id]}
                </a>
              ),
          )}
          {n.talk && (
            <a className="nav-contact" href="#contact" onClick={close}>
              {n.talk}
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}

function Hero({ data }) {
  const { profile: p, navigation: n, contact } = data;
  const [first, ...last] = p.name.trim().split(/\s+/);
  return (
    <section className="hero section-anchor" id="home">
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          {p.badge && (
            <span className="availability">
              <span className="availability-dot" />
              {p.badge}
            </span>
          )}
          <p className="hero-kicker">{p.greeting}</p>
          <h1>
            {first} {last.length > 0 && <br />}
            <span>{last.join(" ")}.</span>
          </h1>
          <h2>{p.title}</h2>
          <p className="hero-description">{p.introduction}</p>
          <div className="hero-actions">
            {n.work && (
              <a className="button button-primary" href="#projects">
                {n.work}
                <ArrowUpRight size={17} />
              </a>
            )}
            {p.resume && n.resumeButton && (
              <a
                className="button button-secondary"
                href={asset(p.resume)}
                download={p.name.replace(/\s+/g, "_") + "_Resume.pdf"}
              >
                <Download size={16} />
                {n.resumeButton}
              </a>
            )}
            {n.message && (
              <a className="button button-secondary" href="#contact">
                {n.message}
                <ChevronRight size={17} />
              </a>
            )}
            {n.install && <InstallPwaButton label={n.install} />}
          </div>
          <div className="hero-social">
            {contact.items
              .filter((c) => ["GitHub", "Email"].includes(c.type))
              .map((c, i) => {
                const Icon = icons[c.type];
                return (
                  <a key={i} href={linkFor(c)} {...(c.type === "GitHub" ? external : {})}>
                    <Icon size={17} />
                    {c.label}
                  </a>
                );
              })}
            {p.androidUrl && n.androidButton && (
              <a href={p.androidUrl}>
                <Download size={16} />
                {n.androidButton}
              </a>
            )}
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="photo-halo" />
          <div className="photo-frame">
            {p.photo ? (
              <img src={asset(p.photo)} alt={"Portrait of " + p.name} fetchpriority="high" />
            ) : (
              p.initials
            )}
          </div>
          {p.topCaption && (
            <div className="floating-card floating-top">
              <Sparkles size={17} />
              {p.topCaption}
            </div>
          )}
          {p.bottomCaption && (
            <div className="floating-card floating-bottom">
              <Code2 size={18} />
              {p.bottomCaption}
            </div>
          )}
          <div className="visual-caption">{p.caption}</div>
        </div>
      </div>
      {n.scroll && (
        <a className="scroll-cue" href="#about">
          {n.scroll}
          <ArrowDown size={16} />
        </a>
      )}
    </section>
  );
}

function Heading({ section: s, about = false }) {
  return (
    <div className="section-heading reveal">
      {s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
      <h2>
        {s.title} {about && <br />}
        <span className="blue-text">{s.highlight}</span>
      </h2>
      {!about && s.description && <p>{s.description}</p>}
    </div>
  );
}

function Section({ id, section, children }) {
  return (
    <section id={id} className="section section-anchor">
      <div className="container">
        <Heading section={section} />
        {children}
      </div>
    </section>
  );
}

function About({ data: { profile, about: s } }) {
  return (
    <section className="section section-anchor" id="about">
      <div className="container about-grid">
        <Heading section={s} about />
        <div className="about-content reveal">
          <p className="lead">{s.lead}</p>
          <p>{s.description}</p>
          <div className="about-visual" aria-hidden="true">
            <div className="about-visual-orbit">
              <span>{profile.initials}</span>
            </div>
            <div className="about-visual-chart">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className="about-visual-label">{s.caption}</span>
          </div>
          <div className="about-facts">
            {s.facts.map((fact, i) => (
              <div key={i}>
                <span className="fact-label">{fact.label}</span>
                <strong>{fact.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills({ section }) {
  return (
    <Section id="skills" section={section}>
      <div className="skills-grid">
        {section.items.map((s, i) => (
          <div className="skill-card reveal" key={i}>
            <span className="skill-index">{number(i)}</span>
            <div className={"skill-art skill-art-" + s.kind} aria-hidden="true">
              <span>{s.mark || s.name.slice(0, 2)}</span>
            </div>
            <div className="skill-copy">
              <strong>{s.name}</strong>
              <span>{s.category}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const projectIcons = { chat: MessagesSquare, food: Utensils, learning: GraduationCap, web: Globe };
function Projects({ data: { projects: s, contact } }) {
  const github = contact.items.find((c) => c.type === "GitHub");
  return (
    <Section id="projects" section={s}>
      <div className="projects-grid">
        {s.items.map((p, i) => {
          const Icon = projectIcons[p.art] || Globe;
          return (
            <article key={i} className="project-card reveal">
              <div className={"project-art project-art-" + p.art} aria-hidden="true">
                {p.image ? (
                  <img src={asset(p.image)} alt="" />
                ) : (
                  <>
                    <div className="project-symbol">
                      <Icon strokeWidth={1.6} size={45} />
                    </div>
                    <span className="project-art-label">{p.artLabel}</span>
                    {p.art === "chat" && <Landmark className="project-watermark" size={155} />}
                  </>
                )}
              </div>
              <div className="project-top">
                <span>
                  {number(i)} / {s.projectLabel}
                </span>
              </div>
              <h3>{p.name}</h3>
              {p.description && <p>{p.description}</p>}
              <div className="tag-row">
                {p.tags
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean)
                  .map((t, j) => (
                    <span className="tag" key={j}>
                      {t}
                    </span>
                  ))}
              </div>
              <div className="project-actions">
                {p.url && (
                  <a className="project-link" href={p.url} {...external}>
                    {s.websiteLabel}
                    <ExternalLink size={15} />
                  </a>
                )}
                {p.codeUrl && (
                  <a className="project-link" href={p.codeUrl} {...external}>
                    <Github size={15} />
                    {s.codeLabel}
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {github && s.note && (
        <a className="project-note" href={github.url} {...external}>
          {s.note}
          <ArrowUpRight size={15} />
        </a>
      )}
    </Section>
  );
}

function Experience({ section }) {
  return (
    <Section id="experience" section={section}>
      {section.items.map((job, i) => (
        <div className="timeline-card reveal" key={i}>
          <div className="timeline-icon">
            <BriefcaseBusiness size={23} />
          </div>
          <div className="timeline-main">
            <span className="timeline-date">{job.dates}</span>
            <h3>{job.role}</h3>
            <p className="company">{job.company}</p>
            <p className="timeline-description">{job.description}</p>
          </div>
          <div className="timeline-visual" aria-hidden="true">
            <span className="timeline-visual-label">{job.caption}</span>
            <div className="timeline-visual-bars">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className="timeline-visual-years">{job.years}</span>
          </div>
        </div>
      ))}
    </Section>
  );
}

function Education({ data: { education, training } }) {
  return (
    <Section id="education" section={education}>
      <div className="education-grid">
        {education.items.map((degree, i) => (
          <div className="education-card reveal" key={i}>
            <div className="education-icon">
              <GraduationCap size={25} />
            </div>
            <div>
              <h3>{degree.degree}</h3>
              <p>{degree.dates}</p>
              <p>{degree.institution}</p>
              <p>{degree.grade}</p>
            </div>
          </div>
        ))}
      </div>
      {training.items.map((course, i) => (
        <div className="training-card reveal" key={i}>
          <div className="training-copy">
            <span className="eyebrow">{course.eyebrow}</span>
            <h3>{course.name}</h3>
            <p>{course.description}</p>
            {course.status && <span className="training-status">{course.status}</span>}
          </div>
          <div className="training-art" aria-hidden="true">
            <span>{course.mark}</span>
            <i />
            <i />
            <i />
          </div>
        </div>
      ))}
    </Section>
  );
}

function Contact({ section: s }) {
  const email = s.items.find((c) => c.type === "Email");
  return (
    <section className="section contact-section section-anchor" id="contact">
      <div className="container contact-grid">
        <div className="reveal">
          <span className="eyebrow eyebrow-light">{s.eyebrow}</span>
          <h2>
            {s.title}
            <br />
            <span>{s.highlight}</span>
          </h2>
          <p>{s.description}</p>
          {email && s.emailButton && (
            <a className="button button-white" href={linkFor(email)}>
              {s.emailButton}
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
        <div className="contact-details reveal">
          {s.items.map((c, i) => {
            const Icon = icons[c.type] || LinkIcon;
            return (
              <a key={i} href={linkFor(c)} {...(["GitHub", "Link"].includes(c.type) ? external : {})}>
                <span className="contact-icon">
                  <Icon size={19} />
                </span>
                <span>
                  <small>{c.label}</small>
                  <strong>{c.value}</strong>
                </span>
                <ArrowUpRight size={17} />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function App({ initial }) {
  const [data, setData] = useState(initial);
  const { profile, navigation: n } = data;
  useEffect(() => {
    document.title = profile.name + " | " + profile.title;
    document.querySelector('meta[name="description"]').content = profile.introduction;
  }, [profile]);
  return (
    <>
      <Navbar data={data} />
      <main>
        <Hero data={data} />
        <About data={data} />
        <Skills section={data.skills} />
        <Projects data={data} />
        <Experience section={data.experience} />
        <Education data={data} />
        {data.extra.items.map((s, i) => (
          <Section id={"section-" + i} section={s} key={i}>
            {s.url && (
              <a className="project-link" href={s.url} {...external}>
                {s.label || s.url}
                <ExternalLink size={16} />
              </a>
            )}
          </Section>
        ))}
        <Contact section={data.contact} />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <Brand profile={profile} />
          <span>{n.footer}</span>
          <a href="#home" className="back-top">
            {n.back}
          </a>
        </div>
      </footer>
      {local && (
        <React.Suspense fallback={null}>
          <Editor saved={data} onSave={setData} />
        </React.Suspense>
      )}
    </>
  );
}
