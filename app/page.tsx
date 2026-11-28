const LINKEDIN_URL =
  "https://www.linkedin.com/in/iftikhar-ahmad-programmer/";
const GITHUB_URL = "https://github.com/iffi47";
const EMAIL = "iftikharlion958@gmail.com";

const projects = [
  {
    number: "01",
    type: "E-Commerce · 2026",
    title: "Lumora",
    summary:
      "A React-based e-commerce Single Page Application with modular components, centralised state, and persistent client-side data.",
    contribution:
      "Built the application with React, Redux, React Router 6, Firebase, Sass/SCSS, and Styled Components. Structured asynchronous workflows with Redux Thunk and Redux Saga, reusable selectors, and Redux Persist.",
    highlights: [
      "Modular, reusable React components",
      "Centralised Redux state and reusable selectors",
      "Asynchronous workflows with Redux Thunk and Saga",
      "Persistent client-side state with Redux Persist",
    ],
    stack: ["React.js", "Redux", "React Router 6", "Firebase", "Sass / SCSS", "Styled Components"],
    href: "https://lumora-iftikhar2.vercel.app/",
  },
  {
    number: "02",
    type: "InsurTech · Apr 2024 – Jul 2026",
    title: "Jubilee Insurance – Agent Portal",
    summary:
      "An enterprise Agent Portal supporting Health, Life, and Pension insurance operations across multiple regions and product lines.",
    contribution:
      "Developed a scalable Vue 3 frontend with reusable components, composables, modular architecture, Pinia state management, and RESTful API integration.",
    highlights: [
      "Customer onboarding and policy application workflows",
      "Health and Pension policy renewal journeys",
      "Agent and regional target-management dashboards",
      "Meeting, calendar, and activity-tracking interfaces",
    ],
    stack: ["Vue 3", "Pinia", "JavaScript ES6+", "REST APIs"],
    href: "https://jforce.jubileeinsurance.com/login",
  },
  {
    number: "03",
    type: "Learning Platform · 2023 – 2024",
    title: "Techni-K Learning Management System",
    summary:
      "A food-industry learning platform supporting digital training workflows through a consistent, responsive web experience.",
    contribution:
      "Developed web frontend features at Satus Systems using React.js and SCSS, translating UI designs, mockups, and product requirements into maintainable components.",
    highlights: [
      "Reusable React components and responsive layouts",
      "UI designs translated into consistent interfaces",
      "Component-based architecture and clean structure",
      "Frontend features supporting digital training",
    ],
    stack: ["React.js", "JavaScript", "SCSS", "Responsive UI"],
    href: "https://techni-k.co.uk/",
  },
  {
    number: "04",
    type: "Programmatic DOOH · May 2023 – Apr 2024",
    title: "Simi Digital Platform",
    summary:
      "A CMS-based Digital Advertising SPA supporting programmatic Digital Out-of-Home advertising, screen management, and analytics.",
    contribution:
      "Built Vue 2 frontend modules and API-driven workflows with Vuex, Vue Router, BootstrapVue, and Axios. Improved performance through lazy loading, code splitting, and caching.",
    highlights: [
      "Vistar and Hivestack DOOH integrations",
      "Chart.js analytics dashboards and reporting",
      "Auth0 authentication and role-based access control",
      "Reusable UI components and state-management workflows",
    ],
    stack: ["Vue 2", "Vuex", "Auth0", "Chart.js", "BootstrapVue", "REST APIs"],
    href: "https://connect.simiconnect.com/",
  },
  {
    number: "05",
    type: "Delivery Management · May 2020 – Mar 2021",
    title: "Do Buy Admin Panel",
    summary:
      "An enterprise delivery-management system built with reusable Vue.js components, responsive layouts, and modular frontend architecture.",
    contribution:
      "Developed typed Vue and Vuetify interfaces, integrated RESTful APIs, and managed asynchronous application data with Vuex. Collaborated with UI/UX designers on cross-browser-compatible layouts.",
    highlights: [
      "Reusable components and maintainable frontend modules",
      "TypeScript and Vuetify application development",
      "REST API integration and asynchronous data flows",
      "Refactoring, lazy loading, and caching strategies",
    ],
    stack: ["Vue.js", "TypeScript", "Vuetify", "Vuex", "REST APIs"],
    href: "https://nitroxis.com/project/dobuy-pk/",
  },
];

const experience = [
  {
    period: "Apr 2024 – Jul 2026",
    company: "Ozoned Digital · InsurTech",
    role: "Frontend Engineer",
    detail:
      "Developed a Vue 3 Agent Portal with Pinia and REST APIs for multi-region insurance operations. Built acquisition, policy renewal, target management, and meeting/calendar modules with reusable components and composables. Applied SOLID principles and worked with product, design, QA, and backend teams in Agile/Scrum.",
  },
  {
    period: "May 2023 – Apr 2024",
    company: "Satus Systems",
    role: "Frontend Engineer",
    detail:
      "Built Vue 2 digital advertising workflows with Vistar/Hivestack integrations, Auth0-based RBAC, and Chart.js reporting. Developed React.js and SCSS frontend features for Techni-K LMS. Improved performance through lazy loading, code splitting, and caching.",
  },
  {
    period: "May 2020 – Jun 2021",
    company: "Nitroxic, Inc",
    role: "Frontend Engineer",
    detail:
      "Developed enterprise delivery-management interfaces using Vue.js, TypeScript, Vuex, and Vuetify. Built reusable components, integrated REST APIs, and optimised performance through refactoring, lazy loading, and caching. Collaborated on responsive, cross-browser layouts, sprint planning, and code reviews.",
  },
];

const capabilities = [
  {
    title: "Product engineering",
    text: "I build maintainable SPAs, secure user workflows, dashboards, and business-critical frontend modules with reusable components and responsive interfaces.",
  },
  {
    title: "React and Vue architecture",
    text: "React Hooks, React Router, Redux Toolkit, Thunk/Saga, and Firebase alongside Vue 2/3, Composition API, Pinia, Vuex, and Vue Router. Modular architecture keeps applications maintainable as they grow.",
  },
  {
    title: "Reliable delivery",
    text: "REST APIs, authentication, RBAC, accessibility, and performance optimisation, supported by Jest, React Testing Library, code reviews, SOLID principles, and Agile collaboration with product, design, QA, and backend teams.",
  },
];

const skillGroups = [
  {
    title: "Frontend frameworks & libraries",
    skills: ["React.js", "Vue.js 2 / 3", "Next.js", "React Router", "Vue Router", "Vuetify", "BootstrapVue", "Chart.js"],
  },
  {
    title: "State management",
    skills: ["Redux", "Redux Toolkit", "Redux Thunk", "Redux Saga", "Redux Persist", "Pinia", "Vuex"],
  },
  {
    title: "Languages & styling",
    skills: ["JavaScript ES6+", "TypeScript", "HTML5", "CSS3", "Sass / SCSS", "Styled Components"],
  },
  {
    title: "React & Vue ecosystems",
    skills: ["React Hooks", "Composition API", "Component-Based Architecture", "Reusable Components", "Routing & State Management", "Firebase Integration"],
  },
  {
    title: "Frontend engineering",
    skills: ["SPA Development", "Responsive Design", "REST API Integration", "Authentication & RBAC", "Performance Optimisation", "Lazy Loading & Code Splitting", "Cross-Browser Compatibility", "Accessibility"],
  },
  {
    title: "Testing & quality",
    skills: ["Jest", "React Testing Library", "ESLint", "Code Reviews", "Clean Code"],
  },
  {
    title: "Tools & platforms",
    skills: ["Git / GitHub", "Vite", "Webpack", "Axios", "Postman", "Firebase", "Auth0", "Docker", "CI/CD", "Vercel"],
  },
  {
    title: "Engineering practices",
    skills: ["Agile / Scrum", "SOLID Principles", "Modular Architecture", "Reusable Component Design"],
  },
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
          <a href="#about">Profile</a>
          <a href="#skills">Skills</a>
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

          <p className="kicker">React.js & Vue.js · JavaScript & TypeScript</p>
          <h1>
            I build frontends that make{" "}
            <span className="accent-text">complex work feel simple.</span>
          </h1>
          <p className="hero-intro">
            Frontend Engineer with 4+ years of experience developing scalable,
            API-driven web applications and enterprise platforms using React.js,
            Vue.js, JavaScript (ES6+), and TypeScript. I build reusable component
            systems, secure workflows, and responsive interfaces with a focus on
            maintainability and frontend performance.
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
              <dt>5</dt>
              <dd>Selected projects</dd>
            </div>
            <div>
              <dt>2</dt>
              <dd>Core frameworks</dd>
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
            Frontend engineering across insurance, digital advertising, learning
            platforms, and enterprise delivery operations in Lahore, Pakistan.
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
          <p className="section-label">Profile</p>
          <h2>
            I care about the whole journey—from requirement to reliable release.
          </h2>
          <p>
            I bring professional React and Vue.js experience to component-based
            applications, REST API integration, authentication, and frontend
            performance optimisation. My React toolkit includes Hooks, React
            Router, Redux Toolkit, Thunk/Saga, Firebase, Next.js, and testing.
            I work closely with product, design, QA, and backend teams to deliver
            maintainable interfaces in Agile environments.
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

      <section className="section skills-section" id="skills">
        <div className="skills-heading">
          <p className="section-label">Technical toolkit</p>
          <h2>React and Vue. Built on frontend fundamentals.</h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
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
              <span>2026</span> React – The Complete Guide (incl. Next.js, Redux) · Udemy
            </li>
            <li>
              <span>2026</span> JavaScript (Basic) Certificate · HackerRank
            </li>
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
        <h2>Need a frontend engineer for React or Vue.js products?</h2>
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
