function App() {
  return (
    <div className="page-shell">
      <nav className="topbar">
        <div className="nav-brand">Adarsh P</div>
        <div className="nav-menu">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero-section" id="home">
        <div className="hero-grid">
          <div className="hero-copy-block">
            <p className="hero-label">Software Engineer (SDE-2) | Full Stack | Distributed Systems | AI-Enabled</p>
            <h1>Adarsh P</h1>
            <p className="hero-copy">
              Bangalore, India | 📞 +91 9633882920 | ✉️ adarshpuliyullathil@gmail.com
            </p>
            <p className="hero-copy">
              Software Engineer with 4 years of experience designing and building scalable, production-grade systems across frontend and backend. Strong expertise in React.js, Node.js, and distributed system fundamentals, with hands-on experience in database optimization, API design, and cloud deployment.
            </p>
            <div className="button-group">
              <a href="#projects" className="button button-primary">View Projects</a>
              <a href="#contact" className="button button-secondary">Download Resume</a>
            </div>
          </div>
          <div className="hero-panel">
            <div className="hero-panel-card">
              <span className="panel-label">AI & Systems</span>
              <h2>Designing systems that scale</h2>
              <p>
                Modern development is about building with speed, collaboration, and automation.
                I combine React expertise with AI-assisted workflows to deliver robust production experiences.
              </p>
              <div className="panel-metrics">
                <div>
                  <strong>40%</strong>
                  <span>faster builds</span>
                </div>
                <div>
                  <strong>4y</strong>
                  <span>enterprise development</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        <section className="section about-section" id="about">
          <div className="section-header">
            <span>About Me</span>
          </div>
          <div className="section-copy">
            <p>
              Software Engineer with 4 years of experience designing and building scalable, production-grade systems across frontend and backend. Strong expertise in React.js, Node.js, and distributed system fundamentals, with hands-on experience in database optimization, API design, and cloud deployment.
            </p>
            <p>
              Proven ability to own end-to-end features, improve system performance, and build scalable architectures. Experienced in leveraging AI/LLM tools to enhance engineering productivity and automate workflows.
            </p>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-header">
            <span>Core Skills & Technologies</span>
          </div>
          <div className="skills-grid">
            <div>
              <h3>Languages & Frameworks</h3>
              <ul>
                <li>JavaScript (ES6+), TypeScript</li>
                <li>Node.js, Express.js</li>
                <li>Java (Spring Boot - Exposure)</li>
                <li>React.js</li>
              </ul>
            </div>
            <div>
              <h3>Frontend</h3>
              <ul>
                <li>React.js, Redux</li>
                <li>Micro Frontends</li>
                <li>Performance Optimization</li>
                <li>Component Architecture</li>
              </ul>
            </div>
            <div>
              <h3>Backend</h3>
              <ul>
                <li>REST API Design</li>
                <li>Authentication (JWT/OAuth)</li>
                <li>API Security, Rate Limiting</li>
              </ul>
            </div>
            <div>
              <h3>Databases</h3>
              <ul>
                <li>MySQL / PostgreSQL</li>
                <li>Indexing, Query Optimization</li>
                <li>MongoDB</li>
              </ul>
            </div>
            <div>
              <h3>Distributed Systems</h3>
              <ul>
                <li>Caching (Redis)</li>
                <li>Message Queues (Kafka/RabbitMQ)</li>
                <li>Scalability Patterns</li>
              </ul>
            </div>
            <div>
              <h3>Cloud & DevOps</h3>
              <ul>
                <li>Azure / AWS</li>
                <li>Docker, CI/CD (GitLab)</li>
                <li>Nginx</li>
              </ul>
            </div>
            <div>
              <h3>AI / Modern Engineering</h3>
              <ul>
                <li>LLM APIs (OpenAI, Google AI Studio)</li>
                <li>Prompt Engineering</li>
                <li>AI-assisted development</li>
                <li>Automation workflows</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-header">
            <span>Projects</span>
          </div>
          <div className="project-grid">
            <div className="project-card">
            <div className="project-header">
              <h3>Scalable ERP System (Full Stack Architecture)</h3>
            </div>
            <p>
              Designed modular system using Micro Frontends and API-driven architecture with role-based access control and scalable UI modules.
            </p>
            <ul>
              <li>Implemented Micro Frontend architecture for independent deployments</li>
              <li>Optimized API interactions and data handling for performance</li>
              <li>Integrated secure payment workflows using BillDesk</li>
            </ul>
            <p className="project-tech">Tech Stack: React.js, Node.js, Micro Frontends, REST APIs, MySQL</p>
            </div>
            <div className="project-card">
            <div className="project-header">
              <h3>AI Test Script Generator</h3>
            </div>
            <p>
              Built a system to generate UI automation scripts using LLM APIs, reducing manual QA effort and improving testing efficiency.
            </p>
            <ul>
              <li>Applied prompt engineering techniques for structured outputs</li>
              <li>Integrated LLM APIs for automation</li>
              <li>Focused on reducing manual QA effort</li>
            </ul>
            <p className="project-tech">Tech Stack: LLM APIs, JavaScript, Prompt Engineering</p>
            </div>
            <div className="project-card">
            <div className="project-header">
              <h3>Full Stack Application (Cloud Deployed)</h3>
            </div>
            <p>
              Developed React + Node.js application with SQL/MongoDB integration, designed REST APIs with authentication and validation.
            </p>
            <ul>
              <li>Deployed on cloud with CI/CD pipeline</li>
              <li>Implemented authentication and validation</li>
              <li>Optimized database queries and indexing</li>
            </ul>
            <p className="project-tech">Tech Stack: React.js, Node.js, PostgreSQL, MongoDB, Docker, CI/CD</p>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-header">
            <span>Professional Experience</span>
          </div>
          <div className="experience-card">
            <h3>Software Engineer</h3>
            <p className="experience-meta">IOLITE Technologies Pvt Ltd | May 2022 – Present</p>
            <ul>
              <li>Designed and developed scalable enterprise applications handling complex business workflows using React.js and modular architecture</li>
              <li>Implemented Micro Frontend architecture enabling independent deployments and improved scalability across ERP modules</li>
              <li>Built and integrated REST APIs supporting high-volume data operations with optimized request/response handling</li>
              <li>Improved application performance by optimizing rendering, API calls, and state management, reducing load times significantly</li>
              <li>Migrated legacy build systems to Vite + pnpm, reducing build time by 40% and improving developer productivity</li>
              <li>Collaborated on backend integrations and contributed to API contract design and data flow architecture</li>
              <li>Integrated secure payment workflows using BillDesk, ensuring reliable transaction handling</li>
              <li>Mentored junior developers and contributed to sprint planning and technical decision-making</li>
            </ul>
          </div>
        </section>

        <section className="section impact-section" id="impact">
          <div className="section-header">
            <span>Engineering Impact</span>
          </div>
          <div className="impact-grid">
            <div className="impact-tile">Reduced build and deployment time by <strong>40%</strong></div>
            <div className="impact-tile">Improved UI performance and responsiveness across modules</div>
            <div className="impact-tile">Increased development efficiency via reusable component systems</div>
            <div className="impact-tile">Contributed to scalable architecture decisions (Micro Frontend)</div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-header">
            <span>Education</span>
          </div>
          <div className="experience-card">
            <h3>Master of Computer Applications (MCA) - Pursuing</h3>
            <p className="experience-meta">Amrita University (Online Mode)</p>
          </div>
          <div className="experience-card">
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p className="experience-meta">Rabindranath Tagore University</p>
          </div>
        </section>

        <section className="section philosophy-section" id="philosophy">
          <div className="section-header">
            <span>Engineering Philosophy</span>
          </div>
          <div className="section-copy">
            <p>
              I believe in building systems that are not just functional, but scalable, maintainable, and user-focused.
              My goal is to continuously evolve from writing code to designing systems that solve real-world problems efficiently.
            </p>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-header">
            <span>Let's Connect</span>
          </div>
          <div className="section-copy">
            <p>
              I'm currently open to new opportunities and collaborations. Whether you're building something exciting
              or just want to connect — feel free to reach out.
            </p>
            <div className="button-group">
              <a href="mailto:adarshpuliyullathil@gmail.com" className="button button-primary">📧 Email Me</a>
              <a href="https://www.linkedin.com/in/adarsh-puliyullathil" target="_blank" rel="noreferrer" className="button button-secondary">💼 LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Built with React, deployed on Firebase</p>
        <p>Designed and developed by Adarsh P</p>
      </footer>
    </div>
  );
}

export default App;
