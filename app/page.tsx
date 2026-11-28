import Image from "next/image";
import PortfolioMotion from "./portfolio-motion";

const LINKEDIN_URL = "https://www.linkedin.com/in/iftikhar-ahmad-programmer/";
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
    stack: [
      "React.js",
      "Redux",
      "React Router 6",
      "Firebase",
      "Sass / SCSS",
      "Styled Components",
    ],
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
    skills: [
      "React.js",
      "Vue.js 2 / 3",
      "Next.js",
      "React Router",
      "Vue Router",
      "Vuetify",
      "BootstrapVue",
      "Chart.js",
    ],
  },
  {
    title: "State management",
    skills: [
      "Redux",
      "Redux Toolkit",
      "Redux Thunk",
      "Redux Saga",
      "Redux Persist",
      "Pinia",
      "Vuex",
    ],
  },
  {
    title: "Languages & styling",
    skills: [
      "JavaScript ES6+",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Sass / SCSS",
      "Styled Components",
    ],
  },
  {
    title: "React & Vue ecosystems",
    skills: [
      "React Hooks",
      "Composition API",
      "Component-Based Architecture",
      "Reusable Components",
      "Routing & State Management",
      "Firebase Integration",
    ],
  },
  {
    title: "Frontend engineering",
    skills: [
      "SPA Development",
      "Responsive Design",
      "REST API Integration",
      "Authentication & RBAC",
      "Performance Optimisation",
      "Lazy Loading & Code Splitting",
      "Cross-Browser Compatibility",
      "Accessibility",
    ],
  },
  {
    title: "Testing & quality",
    skills: [
      "Jest",
      "React Testing Library",
      "ESLint",
      "Code Reviews",
      "Clean Code",
    ],
  },
  {
    title: "Tools & platforms",
    skills: [
      "Git / GitHub",
      "Vite",
      "Webpack",
      "Axios",
      "Postman",
      "Firebase",
      "Auth0",
      "Docker",
      "CI/CD",
      "Vercel",
    ],
  },
  {
    title: "Engineering practices",
    skills: [
      "Agile / Scrum",
      "SOLID Principles",
      "Modular Architecture",
      "Reusable Component Design",
    ],
  },
];

function Star({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="48"
      height="48"
      viewBox="0 0 40 40"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M30 20H20V30L20 40H10L0 30L10 20H0V0H10L20 10V0H30V20ZM20 10V20H10L20 10ZM30 20H40V40H30L20 30L30 20Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <PortfolioMotion>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Iftikhar Ahmad, home">
          <Star />
          <span>
            Iftikhar<span className="brand-dot">.</span>
          </span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#about">Profile</a>
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
        </nav>
        <a className="header-cta" href={`mailto:${EMAIL}`}>
          Let’s talk
        </a>
      </header>
      <main id="main">
        <section className="hero" id="top">
          <div className="hero-artwork" aria-hidden="true" data-parallax>
            <Image
              src="/images/hero-artwork.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 760px) 100vw, 65vw"
            />
          </div>
          <div className="hero-topline">
            <span>Independent frontend engineer</span>
            <span>Lahore, Pakistan</span>
          </div>
          <div className="hero-layout">
            <div className="hero-side" data-hero-reveal>
              <Star />
              <p>
                Thoughtful interfaces.
                <br />
                Scalable architecture.
                <br />
                Products that work.
              </p>
              <a className="contact-badge" href={`mailto:${EMAIL}`}>
                <span>
                  Let’s build
                  <br />
                  something.
                </span>
              </a>
            </div>
            <div className="hero-copy">
              <p className="kicker" data-hero-reveal>
                Iftikhar Ahmad · React.js & Vue.js
              </p>
              <h1 data-hero-reveal>
                Turning complex
                <br />
                ideas into
                <br />
                <em>simple experiences.</em>
              </h1>
              <p className="hero-intro" data-hero-reveal>
                Frontend Engineer with 4+ years of experience building scalable,
                API-driven applications with React.js, Vue.js, JavaScript, and
                TypeScript.
              </p>
              <div className="hero-actions" data-hero-reveal>
                <a className="button button-light" href="#work">
                  Explore my work
                </a>
                <a className="button button-outline" href={`mailto:${EMAIL}`}>
                  Get in touch
                </a>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>Available immediately · Remote or Lahore</span>
            <a href="#about">Scroll to explore</a>
          </div>
        </section>
        <section className="section about-section" id="about">
          <div className="section-eyebrow" data-reveal>
            <Star />
            <span>A little about me</span>
          </div>
          <h2 className="about-statement" data-reveal>
            I build thoughtful digital experiences, bringing together{" "}
            <span>clean code, clear interfaces, and reliable performance.</span>
          </h2>
          <div className="about-bottom">
            <p data-reveal>
              From enterprise insurance to e-commerce, advertising, and learning
              platforms. I turn complex requirements into maintainable products
              with React and Vue, working closely with product, design, QA, and
              backend teams.
            </p>
            <dl className="metrics" data-reveal>
              <div>
                <dt>4+</dt>
                <dd>Years of experience</dd>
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
        </section>
        <div className="expertise-strip" aria-label="Frontend specialities">
          <span>React.js</span>
          <Star />
          <span>Vue.js</span>
          <Star />
          <span>TypeScript</span>
          <Star />
          <span>Frontend engineering</span>
          <Star />
        </div>
        <section className="section capabilities-section">
          <div className="section-heading" data-reveal>
            <p className="section-label">What I bring</p>
            <h2>
              Good interfaces.
              <br />
              Strong foundations.
            </h2>
          </div>
          <div className="capability-list">
            {capabilities.map((item) => (
              <article data-reveal key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section work-section" id="work">
          <div className="work-heading">
            <Star className="orange" />
            <p className="section-label">Selected projects</p>
            <h2>
              Real products.
              <br />
              <span>Meaningful work.</span>
            </h2>
            <p>
              A selection of React and Vue applications, built around business
              needs and the people using them.
            </p>
            <a
              className="button button-dark"
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
            >
              Explore GitHub
            </a>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <a
                  className={`project-cover cover-${index}`}
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title}`}
                >
                  <span className="cover-category">{project.type}</span>
                  <div className="cover-title" data-reveal>
                    <Star />
                    <span>
                      {
                        ["Lumora", "Jubilee", "Techni-K", "Simi", "Do Buy"][
                          index
                        ]
                      }
                      <small>
                        {
                          [
                            "A modern shopping experience",
                            "Insurance, connected.",
                            "Learning without limits.",
                            "Digital screens. Smarter campaigns.",
                            "Delivery operations, simplified.",
                          ][index]
                        }
                      </small>
                    </span>
                  </div>
                  <span className="cover-footer">
                    {project.stack[0]}
                    <span>View project</span>
                  </span>
                </a>
                <div className="project-copy" data-reveal>
                  <h3>
                    <a href={project.href} target="_blank" rel="noreferrer">
                      {project.title}
                    </a>
                  </h3>
                  <p>{project.summary}</p>
                  <details>
                    <summary>My contribution & delivery</summary>
                    <p>{project.contribution}</p>
                    <ul>
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </details>
                  <ul
                    className="tag-list"
                    aria-label={`${project.title} technology stack`}
                  >
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section experience-section" id="experience">
          <div className="section-heading" data-reveal>
            <p className="section-label">Work experience</p>
            <h2>
              Built with teams.
              <br />
              <span>Made for people.</span>
            </h2>
            <p>
              Frontend engineering across insurance, digital advertising,
              learning platforms, and delivery operations.
            </p>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.company} data-reveal>
                <p className="timeline-period">{item.period}</p>
                <div>
                  <h3>{item.company}</h3>
                  <p className="timeline-role">
                    {item.role} · Lahore, Pakistan
                  </p>
                </div>
                <p className="timeline-detail">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section skills-section" id="skills">
          <div className="section-heading" data-reveal>
            <p className="section-label">Technical toolkit</p>
            <h2>
              Modern tools.
              <br />
              <span>Solid fundamentals.</span>
            </h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.title} data-reveal>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section className="section credentials-section">
          <div className="education-card" data-reveal>
            <Star />
            <p className="section-label">Education</p>
            <h2>
              BSc Software
              <br />
              Engineering
            </h2>
            <p>
              University of Gujrat
              <br />
              August 2016 – June 2020
            </p>
          </div>
          <div className="certification-card" data-reveal>
            <p className="section-label">Always learning</p>
            <h2>Certifications</h2>
            <ul>
              <li>
                <span>2026</span>
                <a
                  href="https://www.udemy.com/certificate/UC-3773ac8d-c6ed-4550-96a4-b8f4aaabefc1/"
                  target="_blank"
                  rel="noreferrer"
                >
                  React – The Complete Guide (incl. Next.js, Redux)
                </a>
              </li>
              <li>
                <span>2026</span>
                <a
                  href="https://www.hackerrank.com/certificates/566dea660dc9"
                  target="_blank"
                  rel="noreferrer"
                >
                  JavaScript (Basic) Certificate · HackerRank
                </a>
              </li>
              <li>
                <span>2025</span>JavaScript: Scope & Closures
              </li>
              <li>
                <span>2025</span>Node.js Essential Training
              </li>
              <li>
                <span>2023</span>Vue.js 3 Essential Training
              </li>
              <li>
                <span>2023</span>Introduction to Front-End Development · Meta
              </li>
            </ul>
          </div>
        </section>
        <section className="contact-section" id="contact">
          <Star className="contact-star" />
          <p className="section-label" data-reveal>
            Have something in mind?
          </p>
          <h2 data-reveal>
            Let’s build
            <br />
            <em>something great.</em>
          </h2>
          <p data-reveal>
            Available immediately for React and Vue frontend roles,
            <br />
            product teams, and focused contract work.
          </p>
          <a
            className="button button-light"
            href={`mailto:${EMAIL}`}
            data-reveal
          >
            Start a conversation
          </a>
        </section>
      </main>
      <footer>
        <a className="brand" href="#top">
          <Star />
          <span>Iftikhar.</span>
        </a>
        <div className="footer-links">
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <p>Frontend Engineer · Lahore, Pakistan</p>
        <a href="#top">Back to top</a>
      </footer>
    </PortfolioMotion>
  );
}
