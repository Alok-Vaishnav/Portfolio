import Head from "next/head";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Project = {
  name: string;
  type: string;
  description: string;
  features: string[];
  stack: { area: string; technologies: string[] }[];
  screenshots: { src: string; alt: string }[];
  live: string;
  github: string;
};

const projects: Project[] = [
  {
    name: "Chatify",
    type: "CHAT APP",
    description:
      "Real-time chat built with Socket.io, Express and Node. Fast, secure rooms with presence and typing indicators.",
    features: [
      "One-to-one and group conversations",
      "Online status and message delivery",
      "Responsive UI with smooth animations",
    ],
    stack: [
      { area: "Frontend", technologies: ["Vite JS", "Java-Script"] },
      { area: "Backend", technologies: ["Express JS", "Node JS"] },
      { area: "Real-time", technologies: ["Socket.io"] },
      { area: "Database", technologies: ["Not listed"] },
    ],
    screenshots: [
      { src: "/webp/Chatify-1.png", alt: "Chatify application screenshot" },
      { src: "/webp/Chatify-2.png", alt: "Chatify logo" },
    ],
    live: "https://chatify-orpin.vercel.app",
    github: "https://github.com/Alok-Vaishnav/Chatify",
  },
  {
    name: "Track-Mint",
    type: "EXPENSE TRACKING",
    description:
      "Smart expense tracking app with real-time financial insights and intuitive budget management.",
    features: [
      "Track income and expenses seamlessly",
      "Real-time budget analytics and reports",
      "MongoDB backend with Next.js frontend",
    ],
    stack: [
      { area: "Frontend", technologies: ["Next.js", "Tailwind CSS"] },
      { area: "Backend", technologies: ["Node.js"] },
      { area: "Database", technologies: ["MongoDB"] },
    ],
    screenshots: [
      { src: "/webp/track-mint01.png", alt: "Track-Mint application screenshot" },
      { src: "/webp/track-mint02.png", alt: "Track-Mint logo" },
    ],
    live: "https://track-mint-beryl.vercel.app/",
    github: "https://github.com/Alok-Vaishnav/TrackMint",
  },
  {
    name: "Paper-Trail",
    type: "NOTES APP",
    description:
      "Full-stack notes application with authentication and cloud persistence.",
    features: [
      "JWT auth with protected routes",
      "MongoDB storage via Mongoose",
      "Search and tag management",
    ],
    stack: [
      { area: "Frontend", technologies: ["ReactJs"] },
      { area: "Backend", technologies: ["NodeJs"] },
      { area: "Database", technologies: ["MongoDb"] },
      { area: "Authentication", technologies: ["JSON Token"] },
    ],
    screenshots: [
      { src: "/webp/Paper-Trail-1.png", alt: "Paper-Trail application screenshot" },
      { src: "/webp/Paper-Trail-2.png", alt: "Paper-Trail logo" },
    ],
    live: "https://paper-trail-zeta.vercel.app/",
    github: "https://github.com/Alok-Vaishnav/Paper-Trail",
  },
  {
    name: "Shoping-Mart",
    type: "E-COMMERCE APP",
    description:
      "Modern e-commerce experience with cart, checkout and product management.",
    features: [
      "Express API with MongoDB",
      "Tailwind-styled React frontend",
      "Secure user accounts and orders",
    ],
    stack: [
      { area: "Frontend", technologies: ["ReactJs", "TailwindCss"] },
      { area: "Backend", technologies: ["ExpressJs"] },
      { area: "Database", technologies: ["MongoDB · Mongoose"] },
    ],
    screenshots: [
      { src: "/webp/Shoping-Mart-01 .png", alt: "Shoping-Mart application screenshot" },
      { src: "/webp/Shoping-Mart-02 .png", alt: "Shoping-Mart second screenshot" },
    ],
    live: "https://shoping-mart-sepia.vercel.app/",
    github: "https://github.com/Alok-Vaishnav/Shoping-Mart",
  },
];

const stackGroups = [
  ["Languages", "HTML · CSS · JavaScript · TypeScript · Python · C++ · C"],
  ["Interface", "React.js · Next.js · Vite.js · Tailwind CSS · Bootstrap · Redux"],
  ["Backend & APIs", "Node.js · Express.js · REST APIs · GraphQL · WebSockets · JWT · Microservices · MVC Architecture"],
  ["Data", "MongoDB · MySQL · PostgreSQL · Redis"],
  ["Practical AI", "NumPy · Pandas · Matplotlib · Scikit-learn · OpenAI API"],
  ["Cloud & Delivery", "Git & GitHub · AWS EC2 · AWS S3 · GitHub Actions · CI/CD Pipelines · Docker · Kubernetes · Jenkins · Postman · Vercel · Netlify"],
];

type GithubActivity = {
  total: { lastYear: number };
  contributions: { date: string; count: number; level: number }[];
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Project | null>(null);
  const [experienceOpen, setExperienceOpen] = useState(false);
  const [github, setGithub] = useState<GithubActivity | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const projectListRef = useRef<HTMLElement | null>(null);
  const projectHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const detailHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
    const resetToHero = () => {
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      root.scrollTop = 0;
      document.body.scrollTop = 0;
      root.style.scrollBehavior = previousScrollBehavior;
    };
    resetToHero();
    // Browsers can apply a fragment or restored scroll position after hydration.
    // Repeat the reset on the next frame so the loader always opens at the hero.
    const frame = window.requestAnimationFrame(resetToHero);
    const restoreTimer = window.setTimeout(resetToHero, 80);

    const timer = window.setTimeout(() => setLoading(false), 2000);
    let savedTheme: string | null = null;
    try {
      savedTheme = window.localStorage.getItem("portfolio-theme");
    } catch {
      // Storage can be unavailable in restricted browser contexts.
    }
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    fetch(
      "https://github-contributions-api.jogruber.de/v4/Alok-Vaishnav?y=last",
    )
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: GithubActivity) => {
        if (Array.isArray(data.contributions) && data.total?.lastYear !== undefined) setGithub(data);
      })
      .catch(() => setGithub(null));

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(restoreTimer);
      window.cancelAnimationFrame(frame);
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    const move = (event: PointerEvent) => {
      cursor.style.setProperty("--x", `${event.clientX}px`);
      cursor.style.setProperty("--y", `${event.clientY}px`);
      cursor.classList.remove("custom-cursor--hidden");
    };
    const hide = () => cursor.classList.add("custom-cursor--hidden");
    const show = () => cursor.classList.remove("custom-cursor--hidden");

    cursor.style.setProperty("--x", `${window.innerWidth / 2}px`);
    cursor.style.setProperty("--y", `${window.innerHeight / 2}px`);
    show();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", hide);
    window.addEventListener("pointerenter", show);
    window.addEventListener("blur", hide);
    window.addEventListener("focus", show);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", hide);
      window.removeEventListener("pointerenter", show);
      window.removeEventListener("blur", hide);
      window.removeEventListener("focus", show);
    };
  }, []);

  useEffect(() => {
    if (selected) {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      detailHeadingRef.current?.focus();
      detailHeadingRef.current?.scrollIntoView({
        block: "center",
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  }, [selected]);

  const showProject = (project: Project) => {
    setSelected(project);
  };

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem("portfolio-theme", next);
      } catch {
        // Keep the in-memory theme toggle usable when storage is unavailable.
      }
      return next;
    });
  };

  const returnToProjects = () => {
    setSelected(null);
    window.requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      projectListRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
      projectHeadingRef.current?.focus();
    });
  };

  return (
    <div className="portfolio" data-theme={theme}>
      <div ref={cursorRef} className="custom-cursor custom-cursor--hidden" aria-hidden="true" />
      <Head>
        <title>Alok Vaishnav — AI &amp; Full-Stack Developer</title>
        <meta
          name="description"
          content="Alok Vaishnav is a Jaipur-based full-stack developer exploring practical AI and modern web development."
        />
        <meta name="theme-color" content={theme === "dark" ? "#101110" : "#f3f1eb"} />
      </Head>

      {loading && (
        <div
          className="boot-screen"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          aria-label="Initializing portfolio"
        >
          <div className="boot-orb" aria-hidden="true">
            <i />
            <span className="boot-orbit-satellite" />
          </div>
          <span>Initializing portfolio</span>
          <strong>AI · SOFTWARE ENGINEER · CLOUD</strong>
          <small>ROUTE /</small>
        </div>
      )}
      <header className="site-nav">
          <a className="wordmark" href="#top">
            <i aria-hidden="true" /> alok
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Engineering</a>
            <a href="#about">About</a>
          </nav>
          <a className="nav-contact" href="mailto:alok.vsnv@gmail.com">
            Get in touch ↗
          </a>
        </header>


      <main id="top">
          <section id="about" className="hero">
            <p className="eyebrow">AI ENGINEER · FULL-STACK · INDIA</p>
            <h1>
              Intelligence, engineered.
              <br />
              <span>Products, made real.</span>
            </h1>
            <p className="hero-copy">
              I’m Alok Vaishnav, a full-stack developer based in Jaipur.
              <br />
              I’m exploring practical AI alongside modern web development.
            </p>
            <div className="orbit" aria-label="AI product engineering orbit">
              <span className="orbit-label orbit-top">MODEL</span>
              <span className="orbit-label orbit-left">INPUT</span>
              <span className="orbit-label orbit-right">PRODUCT</span>
              <span className="orbit-label orbit-bottom">REAL SYSTEMS</span>
              <i className="ring ring-one" />
              <i className="ring ring-two" />
              <i className="ring ring-three" />
              <b>AI</b>
              <em aria-hidden="true" />
            </div>
            <div className="hero-links">
              <a href="#work">Explore selected work ↓</a>
              <a href="/cv" target="_blank" rel="noopener noreferrer" aria-label="View Paper Work in a new tab">Paper Work ↗</a>
              <a href="https://github.com/Alok-Vaishnav" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/alokvaishnav/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href="https://leetcode.com/u/AlokVaishnav/" target="_blank" rel="noopener noreferrer">LeetCode ↗</a>
            </div>
          </section>

          <section id="experience" className="section-shell experience">
            <div className="section-heading">
              <p className="eyebrow">EXPERIENCE / BUILD LOG</p>
              <h2>Experience</h2>
              <p>Professional experience</p>
            </div>
            <article className="experience-row">
              <span className="experience-marker" aria-hidden="true" />
              <div className="experience-role">
                <h3>Full Stack Developer</h3>
                <p>Wabbit India · Product Engineering</p>
                <p>1 May 2024 – 30 July 2025</p>
              </div>
              <div className="experience-summary">
                <span>EMPLOYMENT EXPERIENCE</span>
                <p>Web application development, API integration, and performance optimization.</p>
                <button
                  type="button"
                  onClick={() => setExperienceOpen(!experienceOpen)}
                  aria-expanded={experienceOpen}
                >
                  {experienceOpen
                    ? "Close internship details ↑"
                    : "View internship details →"}
                </button>
              </div>
            </article>
            {experienceOpen && (
              <div className="experience-detail">
                <div>
                  <span>ORGANIZATION</span>
                  <p>Wabbit India</p>
                </div>
                <div>
                  <span>ROLE</span>
                  <p>Full Stack Developer · Product Engineering</p>
                </div>
                <div>
                  <span>DATE RANGE</span>
                  <p>1 May 2024 – 30 July 2025</p>
                </div>
                <div className="experience-detail-note">
                  <span>RESPONSIBILITIES</span>
                  <p>Contributed to scalable web applications, API integration, performance optimization, and client projects in collaboration with the engineering team.</p>
                </div>
                <div className="experience-detail-note">
                  <span>TOOLS &amp; TECHNOLOGIES</span>
                  <p>Web applications · API integration · Performance optimization</p>
                </div>
              </div>
            )}
          </section>

          <section
            id="work"
            className="section-shell work"
            ref={projectListRef}
          >
            <div className="section-heading">
              <p className="eyebrow">02 / PROJECTS</p>
              <h2 id="project-list-title" ref={projectHeadingRef} tabIndex={-1}>
                Selected development work.
              </h2>
              <span>APPLICATION / TECHNOLOGIES</span>
            </div>
            <div className="project-list">
              {projects.map((project, index) => (
                <article className="project-row" key={project.name}>
                  <figure className="project-preview">
                    <img src={project.screenshots[0].src} alt={project.screenshots[0].alt} loading="lazy" />
                    <figcaption>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span>{project.type}</span>
                    </figcaption>
                  </figure>
                  <div className="project-summary">
                    <div className="project-title-line">
                      <h3>{project.name}</h3>
                      <span className="project-mark" aria-hidden="true">↗</span>
                    </div>
                    <p>{project.stack.flatMap((group) => group.technologies).join(" · ")}</p>
                    <button
                      type="button"
                      onClick={() => selected?.name === project.name ? returnToProjects() : showProject(project)}
                      aria-expanded={selected?.name === project.name}
                      aria-controls={`project-detail-${index}`}
                      aria-label={`${selected?.name === project.name ? "Hide" : "View"} details for ${project.name}`}
                    >
                      {selected?.name === project.name ? "Close details" : "View details"} <span aria-hidden="true">{selected?.name === project.name ? "↑" : "↗"}</span>
                    </button>
                  </div>
                  {selected?.name === project.name && (
                    <section className="project-detail" id={`project-detail-${index}`} aria-labelledby={`project-title-${index}`}>
                    <div className="project-detail-heading">
                      <div>
                        <p className="eyebrow">PROJECT / {String(index + 1).padStart(2, "0")} · {project.type}</p>
                        <h3 id={`project-title-${index}`} ref={detailHeadingRef} tabIndex={-1}>{project.name}</h3>
                      </div>
                      <button type="button" className="detail-return" onClick={returnToProjects} aria-label="Close project details and return to the project list">Close ×</button>
                    </div>
                    <div className="case-grid">
                      <div className="case-copy-column">
                        <p className="eyebrow">OVERVIEW</p><p className="case-copy">{project.description}</p>
                        <p className="eyebrow">KEY FEATURES</p><ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                        <p className="eyebrow">TECH STACK</p>
                        <div className="case-stack-groups">
                          {project.stack.map((group) => (
                            <div className="case-stack-group" key={group.area}>
                              <span>{group.area}</span>
                              <p>{group.technologies.join(" · ")}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <figure className="case-preview">
                        <img src={project.screenshots[0].src} alt={project.screenshots[0].alt} />
                        <figcaption>PROJECT INTERFACE / LIVE PRODUCT</figcaption>
                      </figure>
                    </div>
                    <div className="case-actions">
                      <div>
                        <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live demo in a new tab`}>Live demo ↗</a>
                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} GitHub repository in a new tab`}>GitHub ↗</a>
                      </div>
                      <span>{String(index + 1).padStart(2, "0")} / PROJECT CASE STUDY</span>
                    </div>
                  </section>
                )}
              </article>
            ))}
            </div>
            <p className="section-footnote">
              Built across interfaces, services, and data.
            </p>
          </section>

          <section id="stack" className="section-shell stack-section">
            <div className="section-heading">
              <p className="eyebrow">03 / SKILLS</p>
              <h2>The working stack.</h2>
              <p>
                Tools for building across the web,
                <br />
                from the interface to deployment.
              </p>
            </div>
            <div className="stack-timeline">
              {stackGroups.map(([label, technologies], index) => (
                <div className="stack-row" key={label}>
                  <span className="stack-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{label}</h3>
                  <p>{technologies}</p>
                </div>
              ))}
            </div>
            <p className="stack-footnote">
              INTERFACE → SERVICES → DATA → INTELLIGENCE → DELIVERY
            </p>
          </section>

          <section className="section-shell github-section">
            <div className="github-heading">
              <p className="eyebrow">04 / GITHUB ACTIVITY</p>
              <h2>A view into the work.</h2>
              <p>Recent contribution activity from GitHub.</p>
              <a
                href="https://github.com/Alok-Vaishnav"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open GitHub ↗
              </a>
              <span className="github-label">LIVE CONTRIBUTION ACTIVITY</span>
            </div>
            {github?.contributions ? (
              <div
                className="heatmap"
                role="img"
                aria-label={`${github.total.lastYear} GitHub contributions in the last year`}
              >
                {github.contributions.map((day) => (
                  <i
                    key={day.date}
                    title={`${day.count} contributions · ${day.date}`}
                    data-level={day.level}
                  />
                ))}
              </div>
            ) : (
              <div className="heatmap-placeholder" aria-label="GitHub contribution activity unavailable">
                Contribution activity loads from GitHub when available.
              </div>
            )}
            <p className="github-footnote">
              Contribution activity is shown when the GitHub profile data is
              available.
            </p>
          </section>

          <section className="section-shell education">
            <div className="education-heading">
              <p className="eyebrow">05 / EDUCATION</p>
              <h2>Foundations &amp; learning.</h2>
            </div>
            <div className="education-records">
              <article>
                <span>2024–2026</span>
                <h3>
                  MCA Cloud Computing &amp;
                  <br />
                  Full-Stack Development
                </h3>
                <p>JECRC University</p>
              </article>
              <article>
                <span>2021–2024</span>
                <h3>BCA</h3>
                <p>Kuchaman College</p>
              </article>
            </div>
          </section>

          <section className="section-shell contact-section">
            <div>
              <p className="eyebrow">06 / CONTACT</p>
              <h2>
                Let’s build something
                <br />
                worth using.
              </h2>
              <p>Have a project or a role in mind? Let’s talk.</p>
            </div>
            <div className="contact-details">
              <a href="mailto:alok.vsnv@gmail.com">
                alok.vsnv@gmail.com <span aria-hidden="true">↗</span>
              </a>
              <span>BASED IN JAIPUR, INDIA</span>
            </div>
          </section>

          <footer className="footer">
            <span>© {new Date().getFullYear()} Alok Vaishnav</span>
            <span>Full-stack development · Practical AI</span>
            <button className="footer-theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} aria-pressed={theme === "light"}>
              <span className="theme-orbit" aria-hidden="true"><i /></span>
              <span>{theme === "dark" ? "LIGHT MODE" : "DARK MODE"}</span>
            </button>
          </footer>
      </main>
    </div>
  );
}
