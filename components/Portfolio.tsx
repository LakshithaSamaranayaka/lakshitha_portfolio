"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import { motion } from "framer-motion";
import HeroAnimation from "./HeroAnimation";
import TechnologySection from "./sections/TechnologySection";
import ScrollLine from "./ScrollLine";
import ThemeSwitcher from "./ThemeSwitcher";
import {
  SiGithub,
  SiJavascript,
  SiReact,
  SiNodedotjs,
} from "react-icons/si";
import {
  Boxes,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Menu,
  X,
  Code2,
  Database,
  Server,
  ShieldCheck,
  Layers3,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function MotionBlock({
  children,
  className = "",
  delay = 0,
  y = 24,
  scale = 1,
  mode = "view",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
  mode?: "mount" | "view";
}) {
  const initial = { opacity: 0, y, scale };
  const target = { opacity: 1, y: 0, scale: 1 };
  const transition = { duration: 0.65, delay, ease: EASE_OUT };

  if (mode === "mount") {
    return (
      <motion.div
        className={className}
        initial={initial}
        animate={target}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: "some" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

const skills = [
  { name: "React.js", short: "R", group: "Frontend", note: "Building responsive interfaces and reusable UI components." },
  { name: "Next.js", short: "N", group: "Frontend", note: "Creating structured React applications and full-stack web experiences." },
  { name: "TypeScript", short: "TS", group: "Frontend", note: "Writing safer, maintainable application code." },
  { name: "JavaScript", short: "JS", group: "Frontend", note: "Developing interactive browser experiences." },
  { name: "Tailwind CSS", short: "TW", group: "Frontend", note: "Building responsive layouts with utility-first styling." },
  { name: "HTML & CSS", short: "H", group: "Frontend", note: "Creating accessible, responsive web interfaces." },
  { name: "Node.js", short: "N", group: "Backend", note: "Building server-side JavaScript applications." },
  { name: "Express.js", short: "Ex", group: "Backend", note: "Designing REST APIs and backend services." },
  { name: "REST APIs", short: "API", group: "Backend", note: "Connecting frontends with reliable backend services." },
  { name: "MongoDB", short: "M", group: "Data", note: "Working with document databases and Mongoose." },
  { name: "MySQL", short: "SQL", group: "Data", note: "Understanding relational data and SQL fundamentals." },
  { name: "Redis", short: "Re", group: "Data", note: "Using caching to improve application performance." },
  { name: "Git & GitHub", short: "Git", group: "Tools", note: "Managing source code and collaborative workflows." },
  { name: "Postman", short: "P", group: "Tools", note: "Testing and documenting API requests." },
  { name: "VS Code", short: "VS", group: "Tools", note: "Daily development environment." },
  { name: "Socket.IO", short: "IO", group: "Backend", note: "Implementing real-time, event-driven features." },
  { name: "JWT", short: "JWT", group: "Security", note: "Implementing token-based authentication." },
  { name: "Stripe", short: "S", group: "Tools", note: "Integrating payment workflows." },
];

type ProjectItem = {
  number: string;
  exploration: string;
  tag: string;
  category: "Full Stack" | "Mobile";
  domainLabel: string;
  name: string;
  subtitle: string;
  description: string;
  stack: string[];
  github: string;
  accent: "gallery" | "campus" | "auction" | "playlog";
  featured?: boolean;
};

const projects: ProjectItem[] = [
  {
    number: "01",
    exploration: "EXPLORATION 01",
    tag: "PORTFOLIO",
    category: "Full Stack",
    domainLabel: "WEB & CREATIVE",
    name: "Art Gallery Portfolio",
    subtitle: "Curated visual showcase & interactive exhibition layout.",
    description:
      "Gallery-focused web portfolio built to frame artworks, case studies, and smooth browsing transitions.",
    stack: ["React", "TypeScript", "CSS", "UI"],
    github: "https://github.com/LakshithaSamaranayaka/Art-Gallery-Portfolio",
    accent: "gallery",
    featured: true,
  },
  {
    number: "02",
    exploration: "EXPLORATION 02",
    tag: "PLATFORM",
    category: "Full Stack",
    domainLabel: "CAMPUS & COMMUNITY",
    name: "UniHub Campus Connect",
    subtitle: "Connected digital space for university students.",
    description:
      "Student collaboration hub for notes, resources, announcements, and moderated campus workflows.",
    stack: ["Next.js", "React", "Node.js", "MongoDB"],
    github:
      "https://github.com/LakshithaSamaranayaka/Uni-hub-connect-to-campus-",
    accent: "campus",
    featured: true,
  },
  {
    number: "03",
    exploration: "EXPLORATION 03",
    tag: "SYSTEM",
    category: "Full Stack",
    domainLabel: "REAL-TIME AUCTIONS",
    name: "AutoBid Lanka",
    subtitle: "Final-year vehicle auction & direct purchasing platform.",
    description:
      "Full-stack vehicle trading platform with live auctions, direct purchasing, secure user workflows, and dashboards.",
    stack: ["React", "Node.js", "Express", "Socket.IO"],
    github:
      "https://github.com/LakshithaSamaranayaka/Auto-Bid-Lanka-Auction-Based-Platform-Final-year-Project-",
    accent: "auction",
    featured: true,
  },
  {
    number: "04",
    exploration: "EXPLORATION 04",
    tag: "MOBILE",
    category: "Mobile",
    domainLabel: "MOBILE & LOGGING",
    name: "PlayLog Mobile App",
    subtitle: "Mobile companion for tracking sessions and activity logs.",
    description:
      "Mobile application designed for structured session tracking, quick lookup, and clean everyday UX.",
    stack: ["Mobile", "TypeScript", "API", "UX"],
    github: "https://github.com/LakshithaSamaranayaka/PlayLog-mobile-app",
    accent: "playlog",
    featured: false,
  },
];

type ExplorerNode = {
  id: string;
  step: string;
  title: string;
  summary: string;
  detail: string;
  repoUrl: string;
  repoLabel: string;
};

type ExplorerTrack = {
  id: string;
  label: string;
  kicker: string;
  headline: string;
  subheadline: string;
  nodes: [ExplorerNode, ExplorerNode, ExplorerNode, ExplorerNode];
};

const explorerTracks: ExplorerTrack[] = [
  {
    id: "fullstack",
    label: "Full-stack architecture",
    kicker: "SYSTEM EXPLORER / FULL-STACK FLOW",
    headline: "From request to response",
    subheadline: "How UI actions, APIs, business logic, and data stay in sync.",
    nodes: [
      {
        id: "ui",
        step: "01",
        title: "Client interface",
        summary: "Captures user actions and renders optimistic state.",
        detail:
          "Start with responsive components in React and Next.js. Every interaction validates input early and keeps layout shifts predictable.",
        repoUrl: "https://github.com/LakshithaSamaranayaka/Art-Gallery-Portfolio",
        repoLabel: "Art Gallery Portfolio",
      },
      {
        id: "api",
        step: "02",
        title: "API & auth layer",
        summary: "Routes REST requests and verifies JWT sessions.",
        detail:
          "Structured endpoints enforce role-based access, rate limits, and clean error contracts before touching application services.",
        repoUrl: "https://github.com/LakshithaSamaranayaka/Uni-hub-connect-to-campus-",
        repoLabel: "UniHub Campus Connect",
      },
      {
        id: "logic",
        step: "03",
        title: "Domain logic",
        summary: "Executes workflows, caching, and event triggers.",
        detail:
          "Node.js and Express services coordinate transactions, Redis caching, and background checks with clear auditability.",
        repoUrl:
          "https://github.com/LakshithaSamaranayaka/Auto-Bid-Lanka-Auction-Based-Platform-Final-year-Project-",
        repoLabel: "AutoBid Lanka",
      },
      {
        id: "data",
        step: "04",
        title: "Persistence & sync",
        summary: "Stores records and pushes live updates back.",
        detail:
          "MongoDB schemas and real-time events reconcile state across dashboards so every connected client sees accurate data.",
        repoUrl: "https://github.com/LakshithaSamaranayaka/PlayLog-mobile-app",
        repoLabel: "PlayLog Mobile App",
      },
    ],
  },
  {
    id: "auctions",
    label: "Real-time auctions",
    kicker: "SYSTEM EXPLORER / LIVE BIDDING",
    headline: "Low-latency bid pipeline",
    subheadline: "How concurrent bids resolve safely without race conditions.",
    nodes: [
      {
        id: "lot",
        step: "01",
        title: "Lot & bid stream",
        summary: "Displays countdowns and current highest bid.",
        detail:
          "Clients subscribe to vehicle rooms over Socket.IO so price changes appear immediately without manual refreshes.",
        repoUrl:
          "https://github.com/LakshithaSamaranayaka/Auto-Bid-Lanka-Auction-Based-Platform-Final-year-Project-",
        repoLabel: "AutoBid Lanka",
      },
      {
        id: "guard",
        step: "02",
        title: "Session & bid guard",
        summary: "Validates buyer eligibility and increments.",
        detail:
          "Middleware verifies JWT identity, account status, and minimum bid increments before queuing a write.",
        repoUrl:
          "https://github.com/LakshithaSamaranayaka/Auto-Bid-Lanka-Auction-Based-Platform-Final-year-Project-",
        repoLabel: "AutoBid Lanka",
      },
      {
        id: "lock",
        step: "03",
        title: "Atomic resolution",
        summary: "Prevents double-wins under peak traffic.",
        detail:
          "Server-side checks and Redis coordination ensure only the highest valid bid closes the round.",
        repoUrl:
          "https://github.com/LakshithaSamaranayaka/Auto-Bid-Lanka-Auction-Based-Platform-Final-year-Project-",
        repoLabel: "AutoBid Lanka",
      },
      {
        id: "settle",
        step: "04",
        title: "Ledger & checkout",
        summary: "Records winners and unlocks payment flow.",
        detail:
          "Persisted auction outcomes trigger buyer/seller dashboards and direct checkout steps.",
        repoUrl:
          "https://github.com/LakshithaSamaranayaka/Auto-Bid-Lanka-Auction-Based-Platform-Final-year-Project-",
        repoLabel: "AutoBid Lanka",
      },
    ],
  },
  {
    id: "campus",
    label: "Campus workflows",
    kicker: "SYSTEM EXPLORER / MODERATION",
    headline: "Community to archive",
    subheadline: "How student uploads move from draft to verified library.",
    nodes: [
      {
        id: "submit",
        step: "01",
        title: "Resource intake",
        summary: "Students tag notes, guides, and links.",
        detail:
          "Guided forms capture course metadata up front so resources stay searchable across semesters.",
        repoUrl: "https://github.com/LakshithaSamaranayaka/Uni-hub-connect-to-campus-",
        repoLabel: "UniHub Campus Connect",
      },
      {
        id: "queue",
        step: "02",
        title: "Moderation queue",
        summary: "Routes submissions for peer or admin review.",
        detail:
          "Draft items remain isolated until reviewers verify accuracy, formatting, and relevance.",
        repoUrl: "https://github.com/LakshithaSamaranayaka/Uni-hub-connect-to-campus-",
        repoLabel: "UniHub Campus Connect",
      },
      {
        id: "index",
        step: "03",
        title: "Catalog indexing",
        summary: "Groups approved material by track.",
        detail:
          "Published entries attach to department views, internship boards, and study collections.",
        repoUrl: "https://github.com/LakshithaSamaranayaka/Uni-hub-connect-to-campus-",
        repoLabel: "UniHub Campus Connect",
      },
      {
        id: "reuse",
        step: "04",
        title: "Discovery & reuse",
        summary: "Delivers fast retrieval across cohorts.",
        detail:
          "Students filter by topic or stack to find verified material without digging through chat threads.",
        repoUrl: "https://github.com/LakshithaSamaranayaka/Uni-hub-connect-to-campus-",
        repoLabel: "UniHub Campus Connect",
      },
    ],
  },
];

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Data",
  "Tools",
  "Security",
];

const CONTRIBUTION_WEEKS = 52;
const CONTRIBUTION_DAYS = 7;
const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function buildContributionGrid() {
  return Array.from({ length: CONTRIBUTION_WEEKS }, (_, weekIndex) =>
    Array.from({ length: CONTRIBUTION_DAYS }, (_, dayIndex) => {
      const seed = (weekIndex * 13 + dayIndex * 7 + (weekIndex % 5) * 3) % 17;
      if (seed === 0 || seed === 1) return 0;
      if (seed <= 5) return 1;
      if (seed <= 10) return 2;
      if (seed <= 14) return 3;
      return 4;
    })
  );
}

const contributionGrid = buildContributionGrid();

const HERO_STAGGER = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.14,
    },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [skillCategory, setSkillCategory] = useState("All");
  const [activeSkill, setActiveSkill] = useState("React.js");
  const [projectFilter, setProjectFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [trackIndex, setTrackIndex] = useState(0);
  const [nodeIndex, setNodeIndex] = useState(0);
  const [autoPlayFlow, setAutoPlayFlow] = useState(true);

  const filteredSkills = skills.filter(
    (skill) => skillCategory === "All" || skill.group === skillCategory
  );

  const selectedSkill =
    skills.find((skill) => skill.name === activeSkill) ?? skills[0];

  const featuredProjects = useMemo(
    () => projects.filter((project) => project.featured).slice(0, 3),
    []
  );

  const filteredProjects = useMemo(() => {
    const query = search.toLowerCase().trim();

    return projects.filter((project) => {
      const matchesCategory =
        projectFilter === "All" || project.category === projectFilter;

      const searchableContent = [
        project.name,
        project.subtitle,
        project.description,
        project.domainLabel,
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchableContent.includes(query);
    });
  }, [projectFilter, search]);

  const activeTrack = explorerTracks[trackIndex];
  const activeNode = activeTrack.nodes[nodeIndex];

  useEffect(() => {
    if (!autoPlayFlow) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setNodeIndex((current) => (current + 1) % activeTrack.nodes.length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, [autoPlayFlow, trackIndex, activeTrack.nodes.length]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <ScrollLine/>
      {/* NAVIGATION */}

      <motion.header
        className="nav"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <div className="nav-inner">
          <a className="brand" href="#home" onClick={closeMenu}>
            lakshitha<span>.</span>
          </a>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#toolkit" onClick={closeMenu}>My toolkit</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#explorer" onClick={closeMenu}>Exploration</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>

          <a className="nav-cta" href="#contact">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
          <ThemeSwitcher/>

          <button
            className="menu-button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.header>

      {/* HEADING */}
      <motion.div
        className="animation-topline"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
      >
        <span>✦</span>
        BUILDING WITH PURPOSE
        <span>✦</span>
      </motion.div>

      {/* HERO */}

      <section className="hero section-wrap" id="home">
        <motion.div
          className="hero-copy"
          variants={HERO_STAGGER}
          initial="hidden"
          animate="show"
        >
          <motion.div className="availability" variants={HERO_ITEM}>
            <span className="pulse" />
            OPEN TO OPPORTUNITIES
            <i />
            SRI LANKA
          </motion.div>

          <motion.p className="eyebrow" variants={HERO_ITEM}>
            HEY THERE, I&apos;M LAKSHITHA SAMARANAYAKA
          </motion.p>

          <motion.h1 variants={HERO_ITEM}>
            Ideas.
            <br />
            <em>Code.</em>
            <br />
            Possibility.
          </motion.h1>

          <motion.p className="hero-lead" variants={HERO_ITEM}>
            I turn ideas into useful digital experiences.
          </motion.p>

          <motion.p className="hero-description" variants={HERO_ITEM}>
            A Full Stack Developer focused on building responsive web
            applications, connecting thoughtful interfaces with reliable backend
            systems.
          </motion.p>

          <motion.div className="hero-tags" variants={HERO_ITEM}>
            <span>Full Stack Development</span>
            <span>MERN Stack</span>
            <span>Web Applications</span>
          </motion.div>

          <motion.div className="hero-actions" variants={HERO_ITEM}>
            <a className="button button-gold" href="#work">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a
              className="button button-outline"
              href="/Lakshitha-Samaranayaka-CV.pdf"
              target="_blank"
              rel="noreferrer"
            >
              My résumé <ArrowDown size={17} />
            </a>
          </motion.div>

          <motion.div className="social-row" variants={HERO_ITEM}>
            <a
              href="https://github.com/LakshithaSamaranayaka"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a
              href="https://www.linkedin.com/in/lakshitha-samaranayaka-5a43ba292"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>

            <span className="social-rule" />
            <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
          </motion.div>
        </motion.div>

        <MotionBlock className="hero-art" mode="mount" delay={0.18} y={14} scale={0.97}>
          <HeroAnimation />
        </MotionBlock>

        <a className="scroll-cue" href="#about">
          <span className="scroll-icon">
            <ArrowDown size={16} />
          </span>
          SCROLL TO DISCOVER
          <span className="scroll-line" />
        </a>

        <div className="hero-footnote">
          SOFTWARE ENGINEERING <b>·</b> FULL STACK DEVELOPMENT <b>·</b> ALWAYS
          EXPLORING
        </div>
      </section>

      {/* TICKER */}
      <motion.div
        className="ticker"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.65, ease: EASE_OUT }}
      >
        <div className="ticker-track">
          <div className="ticker-content">
            BUILD WITH PURPOSE <b>✳</b> THINK IN SYSTEMS <b>✳</b>
            KEEP EXPLORING <b>✳</b> BUILD WITH PURPOSE <b>✳</b>
            THINK IN SYSTEMS <b>✳</b> KEEP EXPLORING <b>✳</b>
          </div>

          <div className="ticker-content" aria-hidden="true">
            BUILD WITH PURPOSE <b>✳</b> THINK IN SYSTEMS <b>✳</b>
            KEEP EXPLORING <b>✳</b> BUILD WITH PURPOSE <b>✳</b>
            THINK IN SYSTEMS <b>✳</b> KEEP EXPLORING <b>✳</b>
          </div>
        </div>
      </motion.div>

      {/* ABOUT */}

      <section className="section section-wrap about-section" id="about">
        <div className="section-kicker">01 / THE PERSON BEHIND THE PROJECTS</div>

        <div className="photo-index">
          <span>01 — A DIFFERENT PERSPECTIVE</span>
        </div>

        <div className="about-grid">
          <MotionBlock className="about-visual" scale={0.97}>
            <div className="about-glow" />

            <div className="about-profile-card">
              <span className="card-label">THE HUMAN ELEMENT</span>
              <span className="card-number">LS / 01</span>
              <div className="card-circle" />

              <div className="about-photo">
                <Image
                  src="/about.png"
                  alt="Portrait of Lakshitha"
                  fill
                  sizes="(max-width: 768px) 80vw, 40vw"
                />
              </div>

              <div className="card-name">Lakshitha Samaranayaka.</div>
              <span className="card-role">SOFTWARE ENGINEER</span>
            </div>

            <div className="about-orbit orbit-one" />
            <div className="about-orbit orbit-two" />

            <div className="about-float float-left">
              <span className="float-symbol">⌘</span>
              <span>BUILD. EXPERIMENT.</span>
            </div>

            <div className="about-float float-right">
              <span className="float-symbol">✳</span>
              <span>DESIGN. REFINE.</span>
            </div>

            <div className="tech-orbit">
              <div className="tech-logo tech-github">
                <SiGithub />
              </div>

              <div className="tech-logo tech-javascript">
                <SiJavascript />
              </div>

              <div className="tech-logo tech-react">
                <SiReact />
              </div>

              <div className="tech-logo tech-node">
                <SiNodedotjs />
              </div>
            </div>

            <div className="about-location">
              <span className="location-dot" />
              BASED IN SRI LANKA
              <span>/</span>
              THINKING BEYOND
            </div>
          </MotionBlock>

          <MotionBlock className="about-copy" delay={0.1}>
            <p className="eyebrow">ALWAYS A WORK IN PROGRESS</p>

            <h2>
              Curiosity is my
              <br />
              <em>starting point.</em>
            </h2>

            <h3>Hi, I&apos;m Lakshitha.</h3>

            <p>
              I&apos;m a Software Engineering graduate with a strong interest in
              full-stack development and building useful digital products.
            </p>

            <p>
              I enjoy working across the stack—from shaping responsive interfaces
              to developing APIs, authentication, real-time features and
              database-backed applications.
            </p>

            <div className="about-pills">
              <span>Frontend experiences</span>
              <span>Backend systems</span>
              <span>Connected applications</span>
            </div>

            <div className="education-card">
              <div className="education-icon">
                <Code2 />
              </div>

              <div>
                <small>THE FOUNDATION</small>
                <strong>BSc (Hons) Software Engineering</strong>
                <span>University of Plymouth</span>
              </div>

              <span className="education-year">2023 – Present</span>
            </div>

            <a
              className="text-link"
              href="https://www.linkedin.com/in/lakshitha-samaranayaka-5a43ba292"
              target="_blank"
              rel="noreferrer"
            >
              Get to know me <ArrowUpRight size={16} />
            </a>
          </MotionBlock>
        </div>

        <MotionBlock className="stats-heading">
          <div className="stats-heading-text">
            <span>A LITTLE CURIOSITY.</span>
            <strong>A LOT OF POSSIBILITY.</strong>
          </div>
        </MotionBlock>

        <div className="stats-grid">
          {[
            {
              icon: Boxes,
              value: `${String(projects.length).padStart(2, "0")}`,
              title: "Featured projects",
              sub: "Built from the ground up",
            },
            {
              icon: Code2,
              value: "18",
              title: "Technologies explored",
              sub: "A connected toolkit",
            },
            {
              icon: Layers3,
              value: "03",
              title: "Core disciplines",
              sub: "Frontend · Backend · Data",
            },
            {
              icon: Sparkles,
              value: "01",
              title: "Curious mindset",
              sub: "Always learning",
            },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                className="stat-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE_OUT }}
              >
                <div className="stat-top">
                  <Icon className="stat-icon" />
                  <ArrowUpRight className="stat-arrow" />
                </div>
                <strong>
                  {stat.value}
                  <sup>+</sup>
                </strong>
                <h3>{stat.title}</h3>
                <span>{stat.sub}</span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* TOOLKIT */}

      <section className="section toolkit-section" id="toolkit">
        <div className="section-wrap">
          <MotionBlock>
            <div className="section-kicker">02 / THE TOOLKIT</div>

            <div className="section-heading-row">
              <div>
                <h2>
                  Tools I use.
                  <br />
                  <em>Things I build.</em>
                </h2>

                <p>
                  From interface details to backend logic, explore the
                  technologies I work with.
                </p>
              </div>

              <div className="heading-aside">
                A CONNECTED DEVELOPER TOOLKIT
                <Sparkles size={20} />
              </div>
            </div>
          </MotionBlock>

          <TechnologySection />
        </div>
      </section>

      {/* PROJECTS */}

      <section className="section section-wrap work-section" id="work">
        <MotionBlock>
          <div className="section-kicker">03 / SELECTED PROJECTS</div>

          <div className="section-heading-row">
            <div>
              <h2>
                Built with intent.
                <br />
                <em>Driven by curiosity.</em>
              </h2>

              <p>
                A selection of projects where I explored problems and turned ideas
                into working applications.
              </p>
            </div>

            <a
              className="text-link"
              href="https://github.com/LakshithaSamaranayaka"
              target="_blank"
              rel="noreferrer"
            >
              All repositories <ArrowUpRight size={16} />
            </a>
          </div>
        </MotionBlock>

        <div className="featured-projects">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.number}
              className={`project-card ${project.accent}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_OUT }}
            >
              <div className="project-preview-frame">
                <div className="project-preview-head">
                  <span>{project.exploration}</span>
                  <span className="project-preview-tag">{project.tag}</span>
                </div>

                <div className="project-window">
                  <div className="project-window-bar">
                    <i />
                    <i />
                    <i />
                    <span>{project.number} / repo</span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.name} on GitHub`}
                      className="project-window-ext"
                    >
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="project-window-body">
                    <div>
                      <strong>{project.name}</strong>
                      <p>{project.subtitle}</p>
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-play-pill"
                    >
                      ▶️ View source
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-meta">
                <span>{project.domainLabel}</span>
                <span>{project.number}</span>
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-title-link"
              >
                <h3>{project.name}</h3>
                <ArrowUpRight size={18} />
              </a>

              <p className="project-summary">{project.description}</p>

              <div className="stack-list">
                {project.stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                className="project-link"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <span>Inside the project</span>
                <span>+</span>
              </a>
            </motion.article>
          ))}
        </div>

        <MotionBlock className="all-projects-head">
          <div>
            <span className="eyebrow">THE WORK, IN ONE PLACE</span>
            <h3>Every build has a story.</h3>
          </div>

          <span>{String(projects.length).padStart(2, "0")} PROJECTS</span>
        </MotionBlock>

        <MotionBlock className="project-controls">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search projects, technologies, or topics..."
            aria-label="Search projects"
          />

          <div>
            {["All", "Full Stack", "Mobile"].map((category) => (
              <button
                key={category}
                type="button"
                className={
                  projectFilter === category ? "filter active" : "filter"
                }
                onClick={() => setProjectFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </MotionBlock>

        <div className="project-results">
          {filteredProjects.map((project) => (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="result-row"
              key={project.number}
            >
              <span>{project.number}</span>

              <div>
                <strong>{project.name}</strong>
                <small>{project.subtitle}</small>
              </div>

              <span className="result-stack">
                {project.stack.slice(0, 3).join(" · ")}
              </span>

              <ArrowUpRight size={17} />
            </a>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="empty-state">
            No projects match that search. Try another technology.
          </p>
        )}
      </section>

      {/* INSIDE THE EXPLORATION */}

      <section className="section explorer-section" id="explorer">
        <div className="section-wrap">
          <MotionBlock>
            <div className="section-kicker">01 / INSIDE THE EXPLORATION</div>

            <div className="section-heading-row">
              <div>
                <h2>
                  Follow the flow.
                  <br />
                  <em>See how things connect.</em>
                </h2>

                <p>
                  Switch domains and select any node to inspect how interfaces,
                  APIs, and data work together.
                </p>
              </div>

              <div className="heading-aside">
                SYSTEM EXPLORER
                <br />
                ILLUSTRATED FLOW
              </div>
            </div>
          </MotionBlock>

          <div
            className="explorer-tabs"
            role="tablist"
            aria-label="Exploration tracks"
          >
            {explorerTracks.map((track, idx) => (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={trackIndex === idx}
                className={
                  trackIndex === idx ? "explorer-tab active" : "explorer-tab"
                }
                onClick={() => {
                  setTrackIndex(idx);
                  setNodeIndex(0);
                  setAutoPlayFlow(true);
                }}
              >
                <span>{track.label}</span>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>

          <MotionBlock className="explorer-card" scale={0.985}>
            <div className="explorer-visual">
              <div className="explorer-topbar">
                <span className="explorer-label">{activeTrack.kicker}</span>
              </div>

              <div className="explorer-intro">
                <strong>{activeTrack.headline}</strong>
                <p>{activeTrack.subheadline}</p>
              </div>

              <div
                className="flow-matrix"
                data-active-step={nodeIndex}
                style={
                  {
                    "--flow-progress": `${
                      ((nodeIndex + 1) / activeTrack.nodes.length) * 100
                    }%`,
                  } as CSSProperties
                }
              >
                {activeTrack.nodes.map((item, idx) => {
                  const isCurrent = nodeIndex === idx;
                  const isPassed = idx < nodeIndex;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={[
                        "flow-node",
                        isCurrent ? "current" : "",
                        isPassed ? "passed" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() => {
                        setAutoPlayFlow(false);
                        setNodeIndex(idx);
                      }}
                    >
                      <div className="flow-node-top">
                        <span>{item.step}</span>
                        <ArrowRight size={14} className="flow-node-arrow" />
                      </div>

                      <div className="flow-node-body">
                        <span className="flow-node-badge">
                          <Layers3 size={14} />
                        </span>
                        <div>
                          <strong>{item.title}</strong>
                          <small>{item.summary}</small>
                        </div>
                      </div>

                      <span
                        key={`${trackIndex}-${nodeIndex}-${
                          autoPlayFlow ? "play" : "pause"
                        }-${item.id}`}
                        className="flow-node-meter"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flow-sequence-track" aria-hidden="true">
                <span className="flow-sequence-fill" />
              </div>
            </div>

            <aside className="explorer-detail">
              <span className="explorer-step-counter">
                STEP {activeNode.step} / 0{activeTrack.nodes.length}
              </span>

              <h3>{activeNode.title}</h3>
              <p>{activeNode.detail}</p>

              <div className="explorer-related">
                <small>EXPLORE THE RELATED WORK</small>
                <a
                  href={activeNode.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="explorer-related-link"
                >
                  <span>{activeNode.repoLabel}</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="stage-controls">
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlayFlow(false);
                    setNodeIndex(
                      (current) =>
                        (current + activeTrack.nodes.length - 1) %
                        activeTrack.nodes.length
                    );
                  }}
                >
                  ← PREVIOUS
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAutoPlayFlow(false);
                    setNodeIndex(
                      (current) => (current + 1) % activeTrack.nodes.length
                    );
                  }}
                >
                  NEXT STAGE <ArrowRight size={14} />
                </button>
              </div>
            </aside>
          </MotionBlock>
        </div>
      </section>

      {/* SERVICES */}

      <section className="section section-wrap services-section" id="services">
        <MotionBlock>
          <div className="section-kicker">05 / HOW I CAN CONTRIBUTE</div>

          <div className="section-heading-row">
            <div>
              <h2>
                From first interface
                <br />
                <em>to full-stack product.</em>
              </h2>

              <p>Areas where I can contribute, collaborate and keep growing.</p>
            </div>
          </div>
        </MotionBlock>

        <div className="services-grid">
          {[
            {
              index: "01",
              kicker: "01 / FRONTEND",
              icon: Layers3,
              title: "Frontend development",
              desc: "Responsive, accessible interfaces that make digital products clear and easy to use.",
              items: ["React and Next.js interfaces", "Reusable components", "Responsive layouts"],
              stack: "REACT · NEXT.JS · TYPESCRIPT",
            },
            {
              index: "02",
              kicker: "02 / BACKEND",
              icon: Server,
              title: "Backend development",
              desc: "Reliable application logic and APIs that connect interfaces, services and data.",
              items: ["REST API development", "Authentication and authorization", "Real-time features"],
              stack: "NODE.JS · EXPRESS · SOCKET.IO",
            },
            {
              index: "03",
              kicker: "03 / DATA",
              icon: Database,
              title: "Database integration",
              desc: "Structured data workflows designed to support useful, maintainable applications.",
              items: ["MongoDB and Mongoose", "MySQL fundamentals", "Redis caching"],
              stack: "MONGODB · MYSQL · REDIS",
            },
            {
              index: "04",
              kicker: "04 / SECURITY",
              icon: ShieldCheck,
              title: "Application security",
              desc: "Practical security features that help protect accounts and application workflows.",
              items: ["JWT authentication", "Password hashing with bcrypt", "Role-based access control"],
              stack: "JWT · BCRYPT · AUTHORIZATION",
            },
          ].map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.index}
                data-index={service.index}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE_OUT }}
              >
                <span>{service.kicker}</span>
                <div className="service-icon">
                  <Icon />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <small>{service.stack}</small>
              </motion.article>
            );
          })}
        </div>

        <MotionBlock className="availability-banner">
          <span>
            A PROJECT, AN INTERNSHIP, OR A CHANCE TO BUILD SOMETHING USEFUL.
          </span>

          <a href="#contact">
            Let&apos;s start a conversation
            <ArrowUpRight size={16} />
          </a>
        </MotionBlock>
      </section>

      {/* GITHUB */}

      <section className="section github-section">
        <MotionBlock className="section-wrap github-graph-shell">
          <div className="github-graph-header">
            <div>
              <div className="section-kicker">THE WORK BETWEEN THE HIGHLIGHTS</div>

              <h2>
                Small commits. <em>Steady progress.</em>
              </h2>
            </div>

            <a
              className="github-handle-link"
              href="https://github.com/LakshithaSamaranayaka"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} />
              <span>@LakshithaSamaranayaka</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="github-graph-card">
            <div className="github-months-row" aria-hidden="true">
              <span className="github-day-spacer" />
              <div className="github-months">
                {MONTH_LABELS.map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>
            </div>

            <div className="github-matrix-wrap">
              <div className="github-day-labels" aria-hidden="true">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              <div
                className="github-heatmap"
                role="img"
                aria-label="GitHub contribution activity heatmap for LakshithaSamaranayaka"
              >
                {contributionGrid.map((days, weekIdx) => (
                  <div className="github-week" key={weekIdx}>
                    {days.map((level, dayIdx) => (
                      <span
                        key={dayIdx}
                        className={`github-cell level-${level}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="github-graph-footer">
              <span>Public contribution activity · @LakshithaSamaranayaka</span>

              <div className="github-legend" aria-hidden="true">
                <span>Less</span>
                <i className="github-cell level-0" />
                <i className="github-cell level-1" />
                <i className="github-cell level-2" />
                <i className="github-cell level-3" />
                <i className="github-cell level-4" />
                <span>More</span>
              </div>
            </div>
          </div>

          <div className="github-subfooter">
            <p>A live look at my public GitHub activity.</p>

            <a
              className="text-link"
              href="https://github.com/LakshithaSamaranayaka"
              target="_blank"
              rel="noreferrer"
            >
              View full profile on GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </MotionBlock>
      </section>

      {/* CONTACT */}

      <section className="section contact-section" id="contact">
        <div className="section-wrap">
          <div className="section-kicker">
            06 / GOOD THINGS START WITH A CONVERSATION
          </div>

          <div className="contact-grid">
            <MotionBlock>
              <h2>
                Have an idea?
                <br />
                <em>
                  Let&apos;s make
                  <br />
                  it happen.
                </em>
              </h2>

              <p>
                A project, an opportunity, or an interesting question. I&apos;d
                love to hear what you&apos;re thinking.
              </p>

              <div className="contact-links">
                <a href="mailto:samaranayakal95@gmail.com">
                  <Mail size={17} />
                  samaranayakal95@gmail.com
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href="https://www.linkedin.com/in/lakshitha-samaranayaka-5a43ba292"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={17} />
                  LinkedIn
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href="https://github.com/LakshithaSamaranayaka"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={17} />
                  GitHub
                  <ArrowUpRight size={15} />
                </a>

                <span>
                  <MapPin size={17} />
                  Mawanella, Sri Lanka
                </span>
              </div>
            </MotionBlock>

            <MotionBlock delay={0.12}>
              <ContactForm />
            </MotionBlock>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="section-wrap footer-inner">
          <a className="brand" href="#home">
            lakshitha<span>.</span>
          </a>

          <div>
            <strong>Made with curiosity.</strong>
            <span>Built to keep evolving.</span>
          </div>

          <a href="#home">BACK TO TOP ↑</a>
        </div>

        <div className="section-wrap footer-bottom">
          <span>©️ {new Date().getFullYear()} LAKSHITHA SAMARANAYAKA</span>

          <span>DESIGNED WITH INTENT. BUILT WITH NEXT.JS.</span>
        </div>
      </footer>
    </main>
  );
}

/* CONTACT FORM */

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:samaranayakal95@gmail.com?subject=${subject}&body=${body}`;

    setStatus(
      "Your email app should open with your message ready to send."
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-heading">TELL ME A LITTLE ABOUT IT.</div>

      <label>
        Your name
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="What should I call you?"
        />
      </label>

      <label>
        Email address
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
      </label>

      <label>
        What&apos;s on your mind?
        <textarea
          required
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell me about your idea..."
        />
      </label>

      <button className="button button-gold" type="submit">
        Send your message <ArrowUpRight size={17} />
      </button>

      {status && (
        <p className="form-status" role="status">
          {status}
        </p>
      )}

      <small>
        This opens your email application. A server-backed contact form can be
        connected later.
      </small>
    </form>
  );
}