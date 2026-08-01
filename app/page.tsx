const LINKEDIN_URL =
  "https://pk.linkedin.com/in/iftikhar-ahmad-programmer";
const GITHUB_URL = "https://github.com/iffi47";
const EMAIL = "iftikharlion958@gmail.com";

const projects = [
  {
    number: "01",
    type: "Enterprise InsurTech",
    title: "Jubilee Insurance Agent Portal",
    summary:
      "A multi-country operations platform that brings acquisition, renewals, targets, meetings, and policy workflows into one responsive Vue 3 experience.",
    contribution:
      "Built modular, stage-based journeys for Health, Life, and Pension products; translated complex regional rules into reusable forms; and made role hierarchies clear from agent to head office.",
    highlights: [
      "Schema-driven forms and multi-step quotation flows",
      "RBAC across agent, unit, agency, region, and head office",
      "PDF previews, signature capture, pagination, and caching",
      "Kenya, Tanzania, and Uganda product workflows",
    ],
    stack: ["Vue 3", "Pinia", "Vue Router", "Axios", "Chart.js"],
    href: "https://jforce.jubileeinsurance.com/login",
  },
  {
    number: "02",
    type: "Programmatic DOOH",
    title: "SIMI Digital Platform",
    summary:
      "A CMS and analytics platform for managing digital-out-of-home screens, advertising inventory, campaign delivery, and performance reporting.",
    contribution:
      "Developed the Vue 2 SPA, device-management workflows, analytics views, and access controls while integrating Vistar and Hivestack into a consistent operator experience.",
    highlights: [
      "Vistar and Hivestack advertising integrations",
      "Real-time and historical Chart.js dashboards",
      "Auth0 authentication and multi-role RBAC",
      "Reusable Vuex modules and Axios service layer",
    ],
    stack: ["Vue 2", "Vuex", "Auth0", "Chart.js", "BootstrapVue"],
    href: "https://connect.simiconnect.com/",
  },
  {
    number: "03",
    type: "Operations & Delivery",
    title: "Do Buy Admin Panel",
    summary:
      "A delivery-management system that helps businesses digitise day-to-day operations and coordinate order fulfilment from a focused admin experience.",
    contribution:
      "Created reusable Vue components, routing and state flows, collaborated closely with UI/UX, and improved application performance through caching and careful refactoring.",
    highlights: [
      "Responsive operational dashboards",
      "Reusable component architecture",
      "Typed front-end development",
      "Delivered in biweekly Agile sprints",
    ],
    stack: ["Vue.js", "TypeScript", "Vuetify", "Vuex"],
    href: "https://nitroxis.com/project/dobuy-pk/",
  },
];

const experience = [
  {
    period: "2024 — 2026",
    company: "Ozoned Digital · InsurTech",
    role: "Vue.js Developer",
    detail:
      "Owned critical Agent Portal modules for multinational insurance operations. Contract completed; available for immediate opportunities.",
  },
  {
    period: "2023 — 2024",
    company: "Satus Systems",
    role: "Software Engineer",
    detail:
      "Built programmatic advertising workflows, dashboards, authentication, and role-based access for a Vue 2 digital signage platform.",
  },
  {
    period: "2020 — 2021",
    company: "Nitroxic, Inc.",
    role: "Web Application Developer",
    detail:
      "Developed typed Vue and Vuetify applications, reusable UI components, routing, state management, and performance improvements.",
  },
];

const capabilities = [
  {
    title: "Product engineering",
    text: "I turn complex business workflows into clear, maintainable interfaces—especially data-heavy portals, dashboards, and multi-step forms.",
  },
  {
    title: "Vue architecture",
    text: "Vue 2 and Vue 3, Composition API, Pinia, Vuex, Vue Router, reusable component systems, API service layers, and modular application structure.",
  },
  {
    title: "Reliable delivery",
    text: "REST integration, validation, RBAC, performance optimisation, Git workflows, Agile collaboration, and close work with backend, QA, design, and product.",
  },
];

const primarySkills = [
  "Vue.js 2 / 3",
  "JavaScript ES6+",
  "TypeScript",
  "Pinia",
  "Vuex",
  "Vue Router",
  "Nuxt.js",
  "REST APIs",
  "HTML5",
  "CSS / SCSS",
  "Tailwind CSS",
  "Bootstrap",
];

const supportingSkills = [
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "Vitest / Jest",
  "Cypress / Playwright",
  "Auth0",
  "Chart.js",
  "Docker",
  "Git / GitHub",
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Iftikhar Ahmad, home">
          <span className="brand-mark">IA</span>
          <span className="brand-copy">
            <strong>Iftikhar Ahmad</strong>
            <span>Frontend Engineer</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>

        <a className="header-cta" href={`mailto:${EMAIL}`}>
          Start a conversation <span aria-hidden="true">↗︎</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" aria-hidden="true" />
            Available immediately · Remote or Lahore
          </div>

          <p className="kicker">Vue.js specialist · Product-minded engineer</p>
          <h1>
            I build frontends that make{" "}
            <span className="accent-text">complex work feel simple.</span>
          </h1>
          <p className="hero-intro">
            Frontend Engineer with 4+ years of experience building secure,
            API-driven SaaS, InsurTech, and digital advertising products with
            Vue.js, JavaScript, and TypeScript.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore selected work <span aria-hidden="true">↓</span>
            </a>
            <a
              className="button button-secondary"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗︎</span>
            </a>
          </div>

          <dl className="hero-metrics">
            <div>
              <dt>4+</dt>
              <dd>Years in frontend</dd>
            </div>
            <div>
              <dt>3</dt>
              <dd>Product domains</dd>
            </div>
            <div>
              <dt>3</dt>
              <dd>Countries supported</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual" aria-label="A snapshot of Iftikhar's engineering approach">
          <div className="visual-toolbar">
            <span>agent-portal.vue</span>
            <span className="toolbar-status">production</span>
          </div>
          <div className="visual-main">
            <div className="code-lines" aria-hidden="true">
              <p>
                <span>01</span>
                <em>define</em> workflow
              </p>
              <p>
                <span>02</span>
                <em>compose</em> reusable modules
              </p>
              <p>
                <span>03</span>
                <em>connect</em> secure APIs
              </p>
              <p>
                <span>04</span>
                <em>optimise</em> the experience
              </p>
            </div>
            <div className="system-card">
              <span className="system-label">System outcome</span>
              <strong>Clear journeys.</strong>
              <strong>Reliable data.</strong>
              <strong>Maintainable code.</strong>
            </div>
          </div>
          <div className="visual-footer">
            <span>Vue 3</span>
            <span>Pinia</span>
            <span>TypeScript</span>
            <span>REST</span>
          </div>
        </div>
      </section>

      <section className="signal-strip" aria-label="Professional focus">
        <p>
          Built for <strong>real users</strong>
        </p>
        <span aria-hidden="true">✦</span>
        <p>
          Designed for <strong>complex domains</strong>
        </p>
        <span aria-hidden="true">✦</span>
        <p>
          Engineered to <strong>scale cleanly</strong>
        </p>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading">
          <div>
            <p className="section-label">Selected work</p>
            <h2>Products with depth, not just polished screens.</h2>
          </div>
          <p>
            My strongest work sits where business rules, permissions, APIs, and
            user experience meet.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-aside">
                <span className="project-number">{project.number}</span>
                <span>{project.type}</span>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <div className="project-details">
                  <div>
                    <h4>My contribution</h4>
                    <p>{project.contribution}</p>
                  </div>
                  <div>
                    <h4>What I delivered</h4>
                    <ul>
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="project-footer">
                  <ul className="tag-list" aria-label={`${project.title} technology stack`}>
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    View product <span aria-hidden="true">↗︎</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-heading">
          <div>
            <p className="section-label">Experience</p>
            <h2>A career built around useful products.</h2>
          </div>
          <p>
            From delivery operations to programmatic advertising and
            multinational insurance.
          </p>
        </div>

        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.company}>
              <p className="timeline-period">{item.period}</p>
              <div>
                <h3>{item.company}</h3>
                <p className="timeline-role">{item.role}</p>
              </div>
              <p className="timeline-detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-lead">
          <p className="section-label">How I work</p>
          <h2>
            I care about the whole journey—from requirement to reliable release.
          </h2>
          <p>
            I combine strong Vue.js experience with a practical understanding
            of product rules, API behaviour, accessibility, performance, and
            team delivery. I’m also actively expanding my React and Next.js
            toolkit.
          </p>
        </div>

        <div className="capability-list">
          {capabilities.map((capability, index) => (
            <article key={capability.title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section">
        <div className="skills-heading">
          <p className="section-label">Technical toolkit</p>
          <h2>Deep in Vue. Broad across modern frontend.</h2>
        </div>

        <div className="skills-grid">
          <div>
            <h3>Core strengths</h3>
            <ul>
              {primarySkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Supporting toolkit</h3>
            <ul>
              {supportingSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section credentials-section">
        <div className="education-card">
          <p className="section-label">Education</p>
          <h2>BSc Software Engineering</h2>
          <p>University of Gujrat · 2016—2020</p>
        </div>

        <div className="certification-card">
          <p className="section-label">Selected certifications</p>
          <ul>
            <li>
              <span>2025</span> JavaScript: Scope and Closures
            </li>
            <li>
              <span>2025</span> Node.js Essential Training
            </li>
            <li>
              <span>2023</span> Vue.js 3 Essential Training
            </li>
            <li>
              <span>2023</span> Meta Front-End Development
            </li>
          </ul>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="section-label">Let’s build something useful</p>
        <h2>Need a frontend engineer who can own complex Vue.js work?</h2>
        <p>
          I’m available immediately for frontend roles, product teams, and
          focused contract work—remote or in Lahore.
        </p>
        <div className="contact-actions">
          <a className="button button-dark" href={`mailto:${EMAIL}`}>
            {EMAIL} <span aria-hidden="true">↗︎</span>
          </a>
          <a
            className="text-link"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <span aria-hidden="true">↗︎</span>
          </a>
          <a
            className="text-link"
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span aria-hidden="true">↗︎</span>
          </a>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">IA</span>
          <span className="brand-copy">
            <strong>Iftikhar Ahmad</strong>
            <span>Frontend Engineer · Lahore, Pakistan</span>
          </span>
        </a>
        <p>Designed around real work, not buzzwords.</p>
        <a href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </main>
  );
}
