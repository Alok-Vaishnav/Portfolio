import Head from "next/head";

const cvProjects = [
  { name: "Chatify", category: "Chat app", stack: "Vite JS · Java-Script · Socket.io · Express JS · Node JS", live: "https://chatify-orpin.vercel.app", github: "https://github.com/Alok-Vaishnav/Chatify" },
  { name: "Track-Mint", category: "Expense tracking", stack: "Next.js · Node.js · MongoDB · Tailwind CSS", live: "https://track-mint-beryl.vercel.app/", github: "https://github.com/Alok-Vaishnav/TrackMint" },
  { name: "Paper-Trail", category: "Notes app", stack: "ReactJs · MongoDb · JSON Token · NodeJs", live: "https://paper-trail-zeta.vercel.app/", github: "https://github.com/Alok-Vaishnav/Paper-Trail" },
  { name: "Shoping-Mart", category: "E-commerce app", stack: "ReactJs · ExpressJs · TailwindCss · Mongoose", live: "https://shoping-mart-sepia.vercel.app/", github: "https://github.com/Alok-Vaishnav/Shoping-Mart" },
];

export default function CV() {
  return (
    <>
      <Head>
        <title>CV — Alok Vaishnav</title>
        <meta name="description" content="CV of Alok Vaishnav, full-stack developer exploring practical AI." />
      </Head>
      <main className="cv-page">
        <div className="cv-paper">
        <header className="cv-header">
          <a href="/">← Portfolio</a>
          <span>CURRICULUM VITAE · 2026</span>
        </header>
        <section className="cv-intro">
          <p className="eyebrow">AI · FULL-STACK · JAIPUR, INDIA</p>
          <h1>Alok<br />Vaishnav<span>.</span></h1>
          <p>Full-stack developer exploring practical AI and modern web development.</p>
          <div className="cv-links">
            <a href="mailto:alok.vsnv@gmail.com">alok.vsnv@gmail.com</a>
            <a href="https://github.com/Alok-Vaishnav" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/alokvaishnav/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="https://leetcode.com/u/AlokVaishnav/" target="_blank" rel="noopener noreferrer">LeetCode ↗</a>
          </div>
        </section>
        <section className="cv-section">
          <p className="eyebrow">EXPERIENCE</p>
          <div className="cv-experience">
            <h2>Full Stack Developer</h2>
            <p>Wabbit India · Product Engineering · 1 May 2024 – 30 July 2025</p>
            <ul>
              <li>Contributed to the development of scalable web applications.</li>
              <li>Worked on API integration and performance optimization.</li>
              <li>Contributed to client projects with the engineering team.</li>
            </ul>
          </div>
        </section>
        <section className="cv-section">
          <p className="eyebrow">EDUCATION</p>
          <div><h2>MCA · Cloud Computing &amp; Full-Stack Development</h2><p>JECRC University · 2024–2026</p></div>
          <div><h2>BCA</h2><p>Kuchaman College · 2021–2024</p></div>
        </section>
        <section className="cv-section">
          <p className="eyebrow">SELECTED PROJECTS</p>
          {cvProjects.map((project) => (
            <article className="cv-project" key={project.name}>
              <div><h2>{project.name}</h2><p>{project.category}</p></div>
              <p>{project.stack}</p>
              <div className="cv-links"><a href={project.live} target="_blank" rel="noopener noreferrer">Live demo ↗</a><a href={project.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
            </article>
          ))}
        </section>
        <section className="cv-section cv-skills">
          <p className="eyebrow">SKILLS</p>
          <div><h2>Interface</h2><p>React · Next.js · TypeScript · JavaScript · Tailwind CSS</p></div>
          <div><h2>Backend &amp; APIs</h2><p>Node.js · Express · REST · GraphQL · Socket.io</p></div>
          <div><h2>Data</h2><p>MongoDB · PostgreSQL · Redis</p></div>
          <div><h2>Practical AI</h2><p>Python · OpenAI API · Pinecone</p></div>
          <div><h2>Cloud &amp; Delivery</h2><p>AWS · Docker · GitHub Actions · CI/CD</p></div>
        </section>
        </div>
      </main>
    </>
  );
}
