import { useEffect, useRef, useState } from "react";
import "./styles.css";

/* ──────────────── tiny intersection-observer hook ──────────────── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ──────────────── data ──────────────── */
const SKILLS = [
  {
    category: "Frontend",
    icon: "⚛️",
    items: ["React.js, Redux, JavaScript (ES6+)", "HTML5, CSS3, MUI, Ant Design", "Micro Frontend Architecture"],
  },
  {
    category: "Backend",
    icon: "🔧",
    items: ["Node.js (learning & applying)", "REST API Design", "Authentication (JWT)"],
  },
  {
    category: "Databases",
    icon: "🗄️",
    items: ["MySQL (queries, joins, optimization)", "MongoDB (basic usage)"],
  },
  {
    category: "Testing & Tools",
    icon: "🧪",
    items: ["Playwright (UI automation)", "Git, GitLab CI/CD", "Vite, Webpack"],
  },
  {
    category: "AI / Modern Dev",
    icon: "🤖",
    items: ["LLM APIs (OpenAI, Google AI Studio)", "Prompt Engineering", "AI-assisted development (Vibe Coding)"],
  },
];

const PROJECTS = [
  {
    icon: "🔥",
    title: "ERP System (Enterprise Application)",
    description:
      "Developed a scalable ERP platform with modular architecture using Micro Frontends, enabling independent development and deployment of multiple modules.",
    contributions: [
      "Implemented reusable UI components improving development speed",
      "Optimized rendering and performance for large datasets",
      "Collaborated with backend and DB teams for API design",
    ],
    tech: "React.js · Redux · MUI · REST APIs",
    tag: "Enterprise",
  },
  {
    icon: "🤖",
    title: "AI Test Script Generator",
    description:
      "Building an AI-powered tool to generate UI automation test scripts based on user inputs and form structures.",
    contributions: [
      "Designed prompt workflows for structured test script generation",
      "Integrated LLM APIs for automation",
      "Focused on reducing manual QA effort",
    ],
    tech: "LLM APIs · JavaScript · Prompt Engineering",
    tag: "AI / Automation",
  },
  {
    icon: "🌐",
    title: "Career & Application Portal",
    description:
      "Developed a user-friendly portal for managing applications, including form submissions and tracking.",
    contributions: [
      "Built responsive UI with validation workflows",
      "Integrated secure payment gateway (BillDesk)",
      "Improved error handling and user experience",
    ],
    tech: "React.js · REST APIs",
    tag: "Web App",
  },
];

const IMPACT = [
  { stat: "40%", label: "Build time reduced via Vite + pnpm migration" },
  { stat: "3.5+", label: "Years of enterprise React development" },
  { stat: "MFE", label: "Micro Frontend architecture implementation" },
  { stat: "AI", label: "AI-assisted workflows integrated into dev process" },
];

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

/* ──────────────── components ──────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`topbar${scrolled ? " topbar--scrolled" : ""}`}>
      <div className="topbar-inner">
        <div className="nav-brand">Adarsh<span className="brand-dot">.</span></div>
        <div className={`nav-menu${menuOpen ? " nav-menu--open" : ""}`}>
          {NAV_LINKS.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {l}
            </a>
          ))}
        </div>
        <button
          className={`hamburger${menuOpen ? " hamburger--open" : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <header className="hero-section" id="home">
      <div className="hero-bg-glow glow-1" />
      <div className="hero-bg-glow glow-2" />
      <div className="hero-bg-glow glow-3" />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="eyebrow-dot" />
            Software Engineer · Full Stack · AI-Augmented Development
          </p>
          <h1 className="hero-headline">
            Hi, I'm <span className="highlight">Adarsh P</span>
          </h1>
          <p className="hero-tagline">
            Building scalable web applications with modern architecture and AI-driven workflows.
          </p>
          <p className="hero-intro">
            3.5+ years of experience building enterprise-grade applications with React, now expanding
            into full stack systems and AI-powered development.
          </p>
          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary" id="cta-view-projects">
              View Projects
            </a>
            <a href="/resume.pdf" className="btn btn-ghost" id="cta-download-resume" download>
              Download Resume
            </a>
            <a href="#contact" className="btn btn-outline" id="cta-contact">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-card-wrap">
          <div className="hero-card glass-card">
            <p className="card-chip">⚡ Key Impact</p>
            <div className="hero-stats">
              {IMPACT.map((item) => (
                <div className="hero-stat" key={item.stat}>
                  <strong>{item.stat}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function AboutSection() {
  const [ref, visible] = useReveal();
  return (
    <section className={`section about-section reveal${visible ? " revealed" : ""}`} id="about" ref={ref}>
      <div className="section-label">About Me</div>
      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a <strong>Software Engineer</strong> with 3.5+ years of experience working on enterprise
            applications, primarily in the ERP domain. I specialize in building scalable and performant
            frontend systems using React.js, with strong exposure to Micro Frontend architecture.
          </p>
          <p>
            Over time, I've expanded my skillset beyond frontend development into backend systems, API
            design, and database interactions. I actively collaborate with backend, database, and product
            teams to deliver complete, production-ready solutions.
          </p>
          <p>
            Recently, I've been integrating <strong>AI into my workflow</strong> — using LLMs and modern
            development tools to automate repetitive tasks, improve productivity, and build smarter systems.
          </p>
          <p>
            I aim to evolve into an engineer who not only builds features but <strong>designs systems that scale</strong>.
          </p>
        </div>
        <div className="about-chips">
          <div className="about-chip">📍 Bangalore, India</div>
          <div className="about-chip">🏢 IOLITE Technologies</div>
          <div className="about-chip">⏳ 3.5+ Years Experience</div>
          <div className="about-chip">⚛️ React.js Specialist</div>
          <div className="about-chip">🧩 Micro Frontends</div>
          <div className="about-chip">🤖 AI-Augmented Dev</div>
          <div className="about-chip">🎓 MCA (Pursuing)</div>
          <div className="about-chip">📬 Open to Opportunities</div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const [ref, visible] = useReveal();
  return (
    <section className={`section skills-section reveal${visible ? " revealed" : ""}`} id="skills" ref={ref}>
      <div className="section-label">Skills &amp; Technologies</div>
      <div className="skills-grid">
        {SKILLS.map((s) => (
          <div className="skill-card glass-card" key={s.category}>
            <div className="skill-card-header">
              <span className="skill-icon">{s.icon}</span>
              <h3>{s.category}</h3>
            </div>
            <ul>
              {s.items.map((item) => (
                <li key={item}>
                  <span className="skill-bullet" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [ref, visible] = useReveal();
  return (
    <article
      className={`project-card glass-card reveal${visible ? " revealed" : ""}`}
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="project-top">
        <span className="project-icon">{project.icon}</span>
        <span className="project-tag">{project.tag}</span>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>
      <ul className="project-list">
        {project.contributions.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <div className="project-footer">
        <div className="project-tech-row">
          {project.tech.split(" · ").map((t) => (
            <span className="tech-badge" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectsSection() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-label">Projects</div>
      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  const [ref, visible] = useReveal();
  return (
    <section className={`section experience-section reveal${visible ? " revealed" : ""}`} id="experience" ref={ref}>
      <div className="section-label">Professional Experience</div>
      <div className="exp-card glass-card">
        <div className="exp-header">
          <div>
            <h3 className="exp-title">Software Engineer</h3>
            <p className="exp-company">IOLITE Technologies Pvt Ltd</p>
          </div>
          <span className="exp-duration">May 2022 – Present</span>
        </div>
        <ul className="exp-list">
          <li>Built and maintained scalable enterprise applications using React.js and Redux</li>
          <li>Implemented Micro Frontend architecture for modular scalability</li>
          <li>Collaborated with backend and database teams to design and integrate APIs</li>
          <li>Worked closely with requirement teams to translate business needs into technical solutions</li>
          <li>Reduced build time by <strong>40%</strong> by migrating to Vite and pnpm</li>
          <li>Developed UI automation scripts using Playwright</li>
          <li>Participated in Scrum ceremonies and supported team coordination</li>
        </ul>
      </div>
    </section>
  );
}

function ImpactSection() {
  const [ref, visible] = useReveal();
  return (
    <section className={`section impact-section reveal${visible ? " revealed" : ""}`} id="impact" ref={ref}>
      <div className="section-label">Key Impact</div>
      <div className="impact-grid">
        {IMPACT.map((item) => (
          <div className="impact-tile glass-card" key={item.stat}>
            <strong className="impact-stat">{item.stat}</strong>
            <span className="impact-label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function PhilosophySection() {
  const [ref, visible] = useReveal();
  return (
    <section className={`section philosophy-section reveal${visible ? " revealed" : ""}`} id="philosophy" ref={ref}>
      <div className="philosophy-inner glass-card">
        <div className="philosophy-icon">🧠</div>
        <h2 className="philosophy-title">Engineering Philosophy</h2>
        <blockquote className="philosophy-quote">
          I believe in building systems that are not just functional, but <em>scalable, maintainable, and user-focused</em>.
          My goal is to continuously evolve from writing code to designing systems that solve real-world problems efficiently.
        </blockquote>
      </div>
    </section>
  );
}

function ContactSection() {
  const [ref, visible] = useReveal();
  return (
    <section className={`section contact-section reveal${visible ? " revealed" : ""}`} id="contact" ref={ref}>
      <div className="section-label">Let's Connect</div>
      <div className="contact-card glass-card">
        <h2 className="contact-title">Open to new opportunities &amp; collaborations.</h2>
        <p className="contact-sub">
          Whether you're building something exciting or just want to connect — feel free to reach out.
        </p>
        <div className="contact-ctas">
          <a
            href="mailto:adarshpuliyullathil@gmail.com"
            className="btn btn-primary"
            id="contact-email"
          >
            📧 Email Me
          </a>
          <a
            href="https://wa.me/919633882920"
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp"
            id="contact-whatsapp"
          >
            💬 Chat on WhatsApp
          </a>
          <a
            href="https://www.linkedin.com/in/adarsh-puliyullathil"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
            id="contact-linkedin"
          >
            💼 LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>Built with React · Deployed on Firebase</p>
        <p>Designed &amp; developed by <strong>Adarsh P</strong></p>
      </div>
    </footer>
  );
}

/* ──────────────── App ──────────────── */
export default function App() {
  return (
    <div className="page-shell">
      <Navbar />
      <HeroSection />
      <main className="main-content">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ImpactSection />
        <PhilosophySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
