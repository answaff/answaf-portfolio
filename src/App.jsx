import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Download } from "lucide-react";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import PortfolioEffects, {
  AnimatedRole,
} from "./components/PortfolioEffects";
import {
  Skills,
  Experience,
  Certifications,
} from "./components/CareerSections";

import {
  FaGithub as Github,
  FaLinkedin as Linkedin
} from "react-icons/fa";

import {
  ArrowUpRight,
  ArrowDown,
  Code2,
  Database,
  Smartphone,
  Layers,
  Menu,
  X,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Terminal,
  Globe,
  ShieldCheck,
  Heart,
  Utensils
} from "lucide-react";

// PERSONAL LINKS

const github = "https://github.com/answaff";

const linkedin =
  "https://www.linkedin.com/in/answaf-kp-9b4a69319";

const profileImage = "/images/profile.jpg";

const resume = "/documents/Answaf_KP_Resume.pdf";

// NAVIGATION

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact"
];

// SKILLS DATA


// PROJECT DATA



// CERTIFICATIONS



// REUSABLE SCROLL ANIMATION

function Reveal({ children, delay = 0, className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 30 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : delay
      }}
    >
      {children}
    </motion.div>
  );
}

// SECTION HEADING

function SectionTitle({ label, title, description }) {
  return (
    <Reveal className="mb-12">
      <p className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-3">
        {label}
      </p>

      <h2 className="text-3xl md:text-5xl font-bold mb-4">
        {title}
      </h2>

      <p className="text-slate-400 max-w-2xl leading-relaxed">
        {description}
      </p>
    </Reveal>
  );
}

// NAVBAR

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-nav fixed top-0 left-0 w-full z-50">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <a href="#home" className="text-2xl font-bold">
          AK<span className="text-sky-400">.</span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-slate-400 hover:text-sky-400 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="hidden md:flex items-center gap-2 text-sm border border-slate-700 px-4 py-2 rounded-lg hover:border-sky-400 transition"
        >
          <Github size={17} />
          GitHub
        </a>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

      </nav>

      {open && (
        <div className="md:hidden bg-slate-950 border-t border-slate-800 px-6 py-5 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-sky-400"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

// HERO SECTION

function Hero() {
  return (
    <section
      id="home"
      className="relative grid-background min-h-screen flex items-center pt-28 pb-16"
    >
      <div className="glow-orb top-32 right-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center">

        <Reveal>
          <div className="profile-frame mb-8">
  <img
    src={profileImage}
    alt="Answaf KP - Software Developer"
    className="profile-photo"
    width={132}
    height={132}
     loading="eager"
  />
</div>
          <div className="inline-flex items-center gap-3 border border-green-500/20 bg-green-500/5 rounded-full px-4 py-2 mb-8">
            <span className="status-dot" />
            <span className="text-green-400 text-sm">
              Open to work & internships
            </span>
          </div>

          <p className="text-slate-400 text-xl mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            Answaf <span className="gradient-text">KP</span>
          </h1>

          <h2 className="text-xl md:text-3xl text-slate-300 mt-5 font-medium">
  <AnimatedRole />
</h2>

          <p className="text-slate-400 leading-relaxed mt-6 max-w-xl">
            I build scalable web applications, mobile
            experiences and backend systems using modern
            technologies. Passionate about problem-solving
            and transforming ideas into real-world solutions.
          </p>

          <div className="flex items-center gap-2 text-slate-400 mt-5 text-sm">
            <MapPin size={17} className="text-sky-400" />
            Kerala, India
          </div>

          <div className="flex flex-wrap gap-4 mt-8">

  <a href="#projects" className="primary-btn">
    View Projects
    <ArrowUpRight size={18} />
  </a>

  <a
    href={resume}
    download="Answaf_KP_Resume.pdf"
    className="resume-btn"
  >
    <Download size={18} />
    Download CV
  </a>

  <a href="#contact" className="secondary-btn">
    Contact Me
  </a>

</div>

          <div className="flex gap-5 mt-8">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-slate-400 hover:text-sky-400 transition"
            >
              <Github size={23} />
            </a>

            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-slate-400 hover:text-sky-400 transition"
            >
              <Linkedin size={23} />
            </a>
          </div>
        </Reveal>

        {/* Developer code window */}

        <Reveal delay={0.2}>
          <div className="code-window overflow-hidden">

            <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-800">

              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />

              <span className="text-slate-500 text-xs ml-4 font-mono">
                developer.js
              </span>
            </div>

            <div className="p-6 md:p-9 font-mono text-xs sm:text-sm leading-9 overflow-x-auto">

              <p className="text-slate-500">
                // A little about me
              </p>

              <p>
                <span className="text-violet-400">const</span>
                {" developer = {"}
              </p>

              <p className="pl-5">
                name: <span className="text-green-400">"Answaf KP"</span>,
              </p>

              <p className="pl-5">
                role: <span className="text-green-400">"Software Developer"</span>,
              </p>

              <p className="pl-5">
                location: <span className="text-green-400">"Kerala, India"</span>,
              </p>

              <p className="pl-5 text-sky-400">
                skills: [
              </p>

              <p className="pl-10 text-green-400">
                "Python", "Django",
              </p>

              <p className="pl-10 text-green-400">
                "React", "React Native"
              </p>

              <p className="pl-5">],</p>

              <p className="pl-5">
                available: <span className="text-orange-400">true</span>
              </p>

              <p>{"};"}</p>

              <p className="text-slate-500 mt-3">
                // Always learning. Always building.
              </p>

            </div>
          </div>
        </Reveal>

      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-slate-500 hover:text-sky-400"
      >
        <ArrowDown size={24} />
      </a>
    </section>
  );
}

// ABOUT SECTION

function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-24">

      <SectionTitle
        label="01 / About"
        title="Get to know me"
        description="A developer passionate about technology, learning and building meaningful applications."
      />

      <div className="grid md:grid-cols-2 gap-6">

        <Reveal>
          <div className="glass-card p-8 h-full">
            <Code2 className="text-sky-400 mb-5" size={32} />

            <h3 className="text-2xl font-semibold mb-4">
              Who I Am
            </h3>

            <p className="text-slate-400 leading-relaxed">
              I am a B.Voc Mobile Application Development
              student at Amal College of Advanced Studies,
              with practical experience in full-stack
              development, mobile applications and REST APIs.
            </p>

            <p className="text-slate-400 leading-relaxed mt-4">
              I enjoy solving real-world problems by building
              efficient, user-friendly and reliable software.
              I am continuously improving my technical skills
              and exploring modern development technologies.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5">

          {[
            ["3", "Major Projects"],
            ["3", "Development Areas"],
            ["1", "Industry Internship"],
            ["2026", "Graduation Year"]
          ].map(([number, label], index) => (
            <Reveal key={label} delay={index * 0.08}>
              <div className="glass-card p-7 h-full">
                <h3 className="gradient-text text-4xl font-bold">
                  {number}
                </h3>

                <p className="text-slate-400 mt-3 text-sm">
                  {label}
                </p>
              </div>
            </Reveal>
          ))}

        </div>
      </div>
    </section>
  );
}

// SKILLS SECTION


               
  

// PROJECTS SECTION



// EXPERIENCE AND EDUCATION


// CERTIFICATIONS SECTION

// CONTACT SECTION

// FOOTER

function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">

        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Answaf KP. All rights reserved.
        </p>

        <p className="text-slate-500 text-sm">
          Built with React, Tailwind CSS & Motion
        </p>

        <a
          href="#home"
          className="text-sky-400 text-sm hover:text-white transition"
        >
          Back to top ↑
        </a>

      </div>
    </footer>
  );
}

// MAIN APPLICATION

// MAIN APPLICATION

function App() {
  return (
    <PortfolioEffects>

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <Footer />

    </PortfolioEffects>
  );
}

export default App;
    
