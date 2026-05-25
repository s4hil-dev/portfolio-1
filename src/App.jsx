import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  FaCode,
  FaEnvelope,
  FaFolderOpen,
  FaGraduationCap,
  FaHouse,
} from "react-icons/fa6";

const techStack = [
  { icon: "PY", label: "PYTHON" },
  { icon: "JS", label: "JAVASCRIPT" },
  { icon: "RE", label: "REACT_JS" },
  { icon: "ND", label: "NODE_EXPRESS" },
  { icon: "DB", label: "MYSQL_MONGODB" },
  { icon: "AI", label: "GENAI_RAG" },
];

const projects = [
  {
    status: "FULL_STACK",
    title: "BLOG_APPLICATION",
    description:
      "Built a blog platform enabling users to create, edit, and manage posts using a React frontend and Appwrite backend services.",
    tags: ["REACT.JS", "APPWRITE", "JAVASCRIPT", "TAILWIND"],
    accent: "plain",
  },
  {
    status: "AI_PROJECT",
    title: "YOUTUBE_RAG_CHATBOT",
    description:
      "Built a RAG-based YouTube chatbot using LangChain to extract transcripts and answer queries contextually with LLM response generation.",
    tags: ["PYTHON", "LANGCHAIN", "FAISS", "GEMINI"],
    accent: "blue",
  },
  {
    status: "ALERT_SYSTEM",
    title: "TRADE_NOTIFIER",
    description:
      "Built a real-time trading notifier that monitors market data and sends alerts based on predefined strategies.",
    tags: ["NODE.JS", "EXPRESS", "AXIOS", "WHATSAPP_API", "AWS"],
    accent: "plain",
  },
  {
    status: "FULL_STACK",
    title: "SUBSCRIPTION_TRACKER",
    description:
      "Built a full-stack subscription system with JWT authentication, Express APIs, MongoDB models, a React frontend, and automated email reminders.",
    tags: ["REACT", "NODE.JS", "EXPRESS.JS", "MONGODB", "JWT"],
    accent: "blue",
  },
];

const skills = [
  { group: "PROGRAMMING", name: "PYTHON / JAVASCRIPT", level: 88, color: "blue" },
  { group: "", name: "REACT.JS / NODE.JS / EXPRESS.JS", level: 84, color: "blue" },
  { group: "DATABASES", name: "MYSQL / MONGODB", level: 78, color: "red" },
  { group: "", name: "LLM INTEGRATION / RAG / LANGCHAIN", level: 76, color: "red" },
  { group: "", name: "GIT / GITHUB / POSTMAN / AWS EC2 / LINUX", level: 82, color: "red" },
];

const bootLines = ["BOOT SAHIL_AHMED.EXE", "LINKING PROJECT_ARCHIVE", "MOUNTING SKILL_MATRIX", "SYSTEM ONLINE"];

const sectionReveal = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const staggerGroup = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const popIn = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

function scrollToSection(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function LoadingOverlay() {
  return (
    <Motion.div
      className="loading-overlay"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: "-100%",
        transition: { duration: 0.55, ease: "easeInOut" },
      }}
    >
      <div className="loader-scanline" />
      <Motion.div
        className="loader-panel"
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="loader-kicker">ANALOG_TERMINAL_CORE</p>
        <h1>LOADING_PORTFOLIO</h1>
        <div className="loader-lines">
          {bootLines.map((line, index) => (
            <Motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.18 + index * 0.18 }}
              key={line}
            >
              &gt; {line}
            </Motion.span>
          ))}
        </div>
        <div className="loader-bar" aria-hidden="true">
          <Motion.span
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.15, ease: "easeInOut" }}
          />
        </div>
      </Motion.div>
    </Motion.div>
  );
}

function Header({ active }) {
  const navItems = [
    { id: "home", label: "HOME" },
    { id: "education", label: "ABOUT" },
    { id: "projects", label: "PROJECTS" },
    { id: "skills", label: "SKILLS" },
    { id: "contact", label: "CONTACT" },
  ];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="site-header">
      {/* LEFT - LOGO */}
      <div className="logo">SAHIL_AHMED</div>

      {/* CENTER - NAV */}
      <nav className="nav-links">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => scrollToSection(e, item.id)}
            className={active === item.id ? "active" : ""}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* RIGHT - BUTTON */}
      <div className="header-actions">
        <a href="/resume.pdf" target="_blank" className="resume-btn">
          RESUME
        </a>
      </div>
    </header>
  );
}

function MobileNav({ active }) {
  const navItems = [
    { id: "home", icon: <FaHouse /> },
    { id: "projects", icon: <FaFolderOpen /> },
    { id: "skills", icon: <FaCode /> },
    { id: "education", icon: <FaGraduationCap /> },
    { id: "contact", icon: <FaEnvelope /> },
  ];

  return (
    <Motion.nav className="mobile-bottom-nav">
      {navItems.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          onClick={(e) => scrollToSection(e, item.id)}
          className={active === item.id ? "active" : ""}
        >
          {item.icon}
        </a>
      ))}
    </Motion.nav>
  );
}

function Monitor() {
  return (
    <div className="monitor-shell" aria-label="Terminal preview">
      <div className="monitor-screen">
        <div className="window-bar">
          <span>System Preferences</span>
          <span>Save</span>
          <span>x</span>
        </div>
        <div className="terminal-grid">
          <div className="side-lines">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="terminal-panel">
            <span />
            <span />
            <span />
          </div>
          <div className="terminal-panel short">
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className="monitor-neck" />
      <div className="monitor-base" />
    </div>
  );
}

function Hero() {
  return (
    <Motion.section
      className="hero"
      id="home"
      variants={staggerGroup}
      initial="hidden"
      animate="visible"
    >
      <Motion.div className="hero-copy" variants={staggerGroup}>
        <Motion.p className="status-chip" variants={popIn}>
          SYSTEM_STATUS: ONLINE
        </Motion.p>
        <Motion.h1 variants={popIn}>
          BUILDING
          <span>FULL_STACK</span>
          SYSTEMS.
        </Motion.h1>
        <Motion.p className="hero-text" variants={popIn}>
          Computer Science and Engineering student specializing in Data Science, full-stack development,
          GenAI workflows, RAG systems, and practical cloud deployments.
        </Motion.p>
        <Motion.div className="hero-actions" variants={popIn}>
          <Motion.a className="primary-action" href="#projects" whileHover={{ y: -3 }} whileTap={{ y: 1 }}>
            VIEW_PROJECTS
          </Motion.a>
          <Motion.a className="secondary-action" href="#contact" whileHover={{ y: -3 }} whileTap={{ y: 1 }}>
            GET_IN_TOUCH
          </Motion.a>
        </Motion.div>
      </Motion.div>
      <Motion.div variants={popIn}>
        <Monitor />
      </Motion.div>
    </Motion.section>
  );
}

function About() {
  return (
    <Motion.section
      className="about-section"
      id="education"
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
    >
      <Motion.div className="section-grid" variants={staggerGroup}>
        <Motion.div className="core-block" variants={popIn}>
          <h2>EDUCATION PROTOCOL</h2>
          <Motion.div className="protocol-card" whileHover={{ x: 4, y: -4 }}>
            <p className="protocol-file">[SYS] btech_data_science.sys</p>
            <p>
              B.Tech. Computer Science and Engineering (Data Science), Haldia Institute of Technology,
              Haldia. Expected graduation: 2027. Current CGPA: 8.15.
            </p>
          </Motion.div>
        </Motion.div>
        <Motion.div className="about-copy" variants={popIn}>
          <p className="lead">
            I build React, Node.js, Express.js, database-backed applications, and AI tools with clean APIs,
            authentication, automation, and deployment workflows.
          </p>
          <div className="timeline">
            <article>
              <h3>01_HIGHER_SECONDARY</h3>
              <p>
                CBSE, Bhavan's N. S. C. B. Vidyaniketan, Haldia. Completed 12th Grade in 2023 with
                84%.
              </p>
            </article>
            <article>
              <h3>02_SECONDARY</h3>
              <p>
                CBSE, Bhavan's N. S. C. B. Vidyaniketan, Haldia. Completed 10th Grade in 2021 with
                92%.
              </p>
            </article>
          </div>
        </Motion.div>
      </Motion.div>
    </Motion.section>
  );
}

function TechnicalStack() {
  return (
    <Motion.section
      className="tech"
      id="tech"
      aria-labelledby="tech-title"
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
    >
      <h2 id="tech-title">TECHNICAL_STACK</h2>
      <Motion.div className="title-rule" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} />
      <Motion.div className="tech-grid" variants={staggerGroup}>
        {techStack.map((item) => (
          <Motion.div className="tech-cell" variants={popIn} whileHover={{ y: -6 }} key={item.label}>
            <span>{item.icon}</span>
            <strong>{item.label}</strong>
          </Motion.div>
        ))}
      </Motion.div>
    </Motion.section>
  );
}


function Projects() {
  const itemsPerPage = 2;
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(projects.length / itemsPerPage);
  const firstItem = page * itemsPerPage;
  const visibleProjects = projects.slice(firstItem, firstItem + itemsPerPage);

  return (
    <Motion.section
      className="projects-section"
      id="projects"
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
    >
      <div className="section-heading">
        <h2>PROJECTS</h2>
        <span>
          {String(firstItem + 1).padStart(3, "0")}-
          {String(Math.min(firstItem + itemsPerPage, projects.length)).padStart(3, "0")}_OF_
          {String(projects.length).padStart(3, "0")}
        </span>
      </div>
      <AnimatePresence mode="wait">
        <Motion.div
          className="project-list"
          variants={staggerGroup}
          initial="hidden"
          animate="visible"
          exit={{
            opacity: 0,
            x: -24,
            transition: { duration: 0.18 },
          }}
          key={page}
        >
          {visibleProjects.map((project) => (
            <Motion.article
              className={`project-card ${project.accent}`}
              variants={popIn}
              whileHover={{ x: 5, y: -5 }}
              key={project.title}
            >
              <div>
                <p className="project-status">{project.status}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <Motion.button aria-label={`Open ${project.title}`} whileHover={{ rotate: 90 }} whileTap={{ scale: 0.9 }}>
                []
              </Motion.button>
            </Motion.article>
          ))}
        </Motion.div>
      </AnimatePresence>
      <div className="pagination-controls" aria-label="Project pagination">
        <Motion.button
          type="button"
          onClick={() => setPage((current) => Math.max(current - 1, 0))}
          disabled={page === 0}
          whileTap={{ scale: 0.95 }}
        >
          PREV
        </Motion.button>
        <div className="page-dots">
          {Array.from({ length: pageCount }, (_, index) => (
            <Motion.button
              className={index === page ? "active" : ""}
              type="button"
              onClick={() => setPage(index)}
              aria-current={index === page ? "page" : undefined}
              aria-label={`Go to project page ${index + 1}`}
              whileTap={{ scale: 0.9 }}
              key={index}
            >
              {String(index + 1).padStart(2, "0")}
            </Motion.button>
          ))}
        </div>
        <Motion.button
          type="button"
          onClick={() => setPage((current) => Math.min(current + 1, pageCount - 1))}
          disabled={page === pageCount - 1}
          whileTap={{ scale: 0.95 }}
        >
          NEXT
        </Motion.button>
      </div>
    </Motion.section>
  );
}

function Skills() {
  return (
    <Motion.section
      className="skills-section"
      id="skills"
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
    >
      <h2>SKILLS</h2>
      <div className="meter-list">
        {skills.map((skill) => (
          <Motion.div className="meter-row" variants={popIn} key={skill.name}>
            {skill.group && <p className={`skill-group ${skill.color}`}>[+] {skill.group}</p>}
            <div className="meter-label">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="meter-track">
              <Motion.span
                className={`meter-fill ${skill.color}`}
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </Motion.div>
        ))}
      </div>
    </Motion.section>
  );
}

function Contact() {
  return (
    <Motion.section
      className="contact-section"
      id="contact"
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
    >
      <Motion.div className="contact-copy" variants={popIn}>
        <h2>INITIATE_CONTACT.</h2>
        <p>Haldia, West Bengal, India - 721635</p>
        <p>I am available for full-stack development, AI projects, internships, and technical collaboration.</p>
        <p>Send a transmission.</p>
        <div className="contact-lines">
          <a href="mailto:sahilahmed8536@gmail.com">
            <span>@</span>
            <strong>
              EMAIL_CHANNEL
              <b>SAHILAHMED8536@GMAIL.COM</b>
            </strong>
          </a>
          <a href="tel:+918536931304">
            <span>PH</span>
            <strong>
              PHONE_LINK
              <b>+91 8536931304</b>
            </strong>
          </a>
          <a href="https://github.com/s4hil_dev" target="_blank" rel="noreferrer">
            <span>GH</span>
            <strong>
              GITHUB_ID
              <b>S4HIL_DEV</b>
            </strong>
          </a>
        </div>
      </Motion.div>
      <Motion.form className="contact-form" variants={popIn} whileHover={{ y: -4 }}>
        <label>
          SOURCE_IDENTIFIER
          <input type="text" placeholder="NAME / ORGANIZATION" />
        </label>
        <label>
          RETURN_PATH
          <input type="email" placeholder="EMAIL_ADDRESS" />
        </label>
        <label>
          PAYLOAD_DATA
          <textarea placeholder="ENCODE YOUR MESSAGE HERE..." rows="7" />
        </label>
        <Motion.button type="button" whileHover={{ y: -2 }} whileTap={{ y: 1 }}>
          SEND_TRANSMISSION
        </Motion.button>
      </Motion.form>
    </Motion.section>
  );
}

function Footer() {
  return (
    <Motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <div className="section-heading footer-projects">
        <h2>PROJECTS</h2>
        <span>004_ITEMS</span>
      </div>
      <div className="footer-line" />
      <div className="footer-bottom">
        <p>(C) 2026 SAHIL_AHMED</p>
        <nav aria-label="Footer navigation">
          <a href="https://github.com/s4hil_dev" target="_blank" rel="noreferrer">
            GITHUB
          </a>
          <a href="#skills">SYSTEM_LOGS</a>
          <a href="#contact">NETWORK</a>
        </nav>
        <div className="status-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </Motion.footer>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const bootTimer = window.setTimeout(() => setIsLoading(false), 1550);
    return () => window.clearTimeout(bootTimer);
  }, []);

  const [active, setActive] = useState("home");

useEffect(() => {
  const ids = ["home", "education", "tech", "projects", "skills", "contact"];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { threshold: 0.6 }
  );

  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  return () => observer.disconnect();
}, []);

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingOverlay />}</AnimatePresence>
      <Motion.div
        className="app-shell"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.3, delay: isLoading ? 0 : 0.1 }}
      >
        <Header active={active} />
        <main>
          <Hero />
          <About />
          <TechnicalStack />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
        <MobileNav active={active} />
      </Motion.div>
    </>
  );
}
