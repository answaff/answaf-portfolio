
import {
  useState,
  useEffect,
  useRef,
  useContext,
  createContext,
} from "react";

import { useReducedMotion } from "motion/react";
import { FaGithub } from "react-icons/fa";
import { Menu, X } from "lucide-react";

// ==========================================
// CONFIGURATION
// ==========================================

const github = "https://github.com/answaff";

const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];

const roles = [
  "Software Developer",
  "Full Stack Developer",
  "Python Django Developer",
  "Mobile App Developer",
];

const MotionContext = createContext(false);

// ==========================================
// ANIMATED TYPING EFFECT
// ==========================================

export function AnimatedRole() {
  const paused = useContext(MotionContext);

  const [typing, setTyping] = useState({
    index: 0,
    count: roles[0].length,
    deleting: false,
  });

  useEffect(() => {
    if (paused) return;

    const { index, count, deleting } = typing;
    const currentRole = roles[index];

    let delay;
    let nextState;

    if (!deleting && count === currentRole.length) {
      delay = 1800;

      nextState = {
        ...typing,
        deleting: true,
      };
    } else if (deleting && count === 0) {
      delay = 250;

      nextState = {
        index: (index + 1) % roles.length,
        count: 0,
        deleting: false,
      };
    } else {
      delay = deleting ? 35 : 65;

      nextState = {
        ...typing,
        count: count + (deleting ? -1 : 1),
      };
    }

    const timer = setTimeout(() => {
      setTyping(nextState);
    }, delay);

    return () => clearTimeout(timer);
  }, [typing, paused]);

  const visibleText = paused
    ? roles[0]
    : roles[typing.index].slice(0, typing.count);

  return (
    <span className="animated-role">

      <span className="sr-only">
        Software Developer
      </span>

      <span
        className="role-placeholder"
        aria-hidden="true"
      >
        Python Django Developer
      </span>

      <span
        className="role-typing gradient-text"
        aria-hidden="true"
      >
        {visibleText}

        {!paused && (
          <span className="typing-cursor" />
        )}
      </span>

    </span>
  );
}

// ==========================================
// LIGHTWEIGHT BACKGROUND PARTICLES
// ==========================================

const particles = [
  [8, 12, 3, 18, -2],
  [18, 38, 2, 22, -6],
  [29, 78, 4, 20, -4],
  [39, 19, 2, 24, -8],
  [48, 61, 3, 19, -3],
  [57, 28, 4, 25, -12],
  [66, 86, 2, 21, -5],
  [74, 15, 3, 23, -9],
  [82, 48, 2, 18, -7],
  [91, 72, 4, 24, -11],
  [94, 22, 3, 20, -4],
  [12, 92, 2, 26, -10],
];

function BackgroundParticles() {
  return (
    <div
      className="portfolio-particles"
      aria-hidden="true"
    >
      {particles.map(
        ([x, y, size, duration, delay], index) => (
          <span
            key={index}
            className="portfolio-particle"
            style={{
              "--particle-x": `${x}%`,
              "--particle-y": `${y}%`,
              "--particle-size": `${size}px`,
              "--particle-duration": `${duration}s`,
              "--particle-delay": `${delay}s`,
              "--particle-color":
                index % 2 === 0
                  ? "#38bdf8"
                  : "#a78bfa",
            }}
          />
        )
      )}
    </div>
  );
}

// ==========================================
// BRANDED PAGE ENTRANCE
// ==========================================

function PageIntro() {
  return (
    <div
      className="portfolio-intro"
      aria-hidden="true"
    >

      <div className="intro-content">

        <div className="intro-logo">
          AK<span>.</span>
        </div>

        <p className="intro-caption">
          SOFTWARE DEVELOPER
        </p>

        <div className="intro-track">
          <div className="intro-track-fill" />
        </div>

      </div>

    </div>
  );
}

// ==========================================
// PREMIUM NAVIGATION BAR
// ==========================================

function Navbar({
  activeSection,
  paused,
  toggleMotion,
  reducedMotion,
}) {
  const [open, setOpen] = useState(false);

  const menuButton = useRef(null);

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1280px)"
    );

    function handleResize(event) {
      if (event.matches) {
        setOpen(false);
      }
    }

    desktop.addEventListener("change", handleResize);

    return () => {
      desktop.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  function handleKeyDown(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header
      className="glass-nav fixed top-0 left-0 w-full z-50"
      onKeyDown={handleKeyDown}
    >

      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4"
      >

        {/* Logo */}

        <a
          id="portfolio-home-link"
          href="#home"
          onClick={() => setOpen(false)}
          className="portfolio-logo"
          aria-label="Portfolio home"
        >
          AK<span>.</span>
        </a>

        {/* Desktop navigation */}

        <div className="hidden xl:flex items-center gap-6">

          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={
                activeSection === item.id
                  ? "location"
                  : undefined
              }
              className={`portfolio-nav-link ${
                activeSection === item.id
                  ? "nav-active"
                  : ""
              }`}
            >
              {item.label}
            </a>
          ))}

        </div>

        {/* Navigation controls */}

        <div className="flex items-center gap-3">

          {!reducedMotion && (
            <button
              type="button"
              className="motion-toggle"
              onClick={toggleMotion}
              aria-label="Pause ambient animations"
              aria-pressed={paused}
            >
              {paused ? "Resume motion" : "Pause motion"}
            </button>
          )}

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github hidden xl:inline-flex"
          >
            <FaGithub size={17} />
            GitHub
          </a>

          <button
            ref={menuButton}
            type="button"
            className="mobile-menu-button xl:hidden"
            onClick={() => setOpen((previous) => !previous)}
            aria-label={
              open
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={open}
            aria-controls="portfolio-mobile-menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

      </nav>

      {/* Mobile navigation */}

      <div
        id="portfolio-mobile-menu"
        className={`portfolio-mobile-menu xl:hidden ${
          open ? "flex" : "hidden"
        }`}
      >

        {navigation.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setOpen(false)}
            aria-current={
              activeSection === item.id
                ? "location"
                : undefined
            }
            className={`mobile-nav-link ${
              activeSection === item.id
                ? "mobile-nav-active"
                : ""
            }`}
          >
            {item.label}
          </a>
        ))}

        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-nav-link flex items-center gap-3"
        >
          <FaGithub size={19} />
          GitHub
        </a>

      </div>

    </header>
  );
}

// ==========================================
// SCROLL PROGRESS INDICATOR
// ==========================================

function ScrollProgress({ progressRef }) {
  return (
    <div
      className="portfolio-scroll-track"
      aria-hidden="true"
    >
      <div
        ref={progressRef}
        className="portfolio-scroll-progress"
      />
    </div>
  );
}

// ==========================================
// BACK TO TOP BUTTON
// ==========================================

function BackToTop({ visible, paused }) {
  if (!visible) return null;

  function scrollToTop() {
    document
      .getElementById("portfolio-home-link")
      ?.focus({ preventScroll: true });

    window.scrollTo({
      top: 0,
      behavior: paused ? "instant" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="portfolio-back-to-top"
      aria-label="Back to top"
      title="Back to top"
    >
      <svg
        width="23"
        height="23"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}

// ==========================================
// MAIN PORTFOLIO EFFECTS WRAPPER
// ==========================================

export default function PortfolioEffects({ children }) {
  const prefersReducedMotion = Boolean(
    useReducedMotion()
  );

  const [manualPause, setManualPause] = useState(false);

  const [activeSection, setActiveSection] =
    useState("home");

  const [showBackToTop, setShowBackToTop] =
    useState(false);

  const progressRef = useRef(null);

  const paused =
    prefersReducedMotion || manualPause;

  useEffect(() => {
    let frame = null;
    let previousSection = "";
    let previousBackToTop = null;

    function updateScroll() {
      frame = null;

      const scrollY = window.scrollY;

      const scrollableHeight = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight
      );

      const progress =
        scrollableHeight > 0
          ? Math.max(
              0,
              Math.min(1, scrollY / scrollableHeight)
            )
          : 0;

      // Determine current section

      let currentSection = "home";

      const offset = 140;

      for (const item of navigation) {
        const section =
          document.getElementById(item.id);

        if (
          section &&
          section.getBoundingClientRect().top <= offset
        ) {
          currentSection = item.id;
        }
      }

      // Highlight Contact at the bottom of the page

      if (
        scrollableHeight > 0 &&
        scrollY >= scrollableHeight - 10
      ) {
        currentSection = "contact";
      }

      // Update the progress bar without React re-rendering

      if (progressRef.current) {
        progressRef.current.style.transform =
          `scaleX(${progress})`;
      }

      // Update state only when the section changes

      if (currentSection !== previousSection) {
        previousSection = currentSection;
        setActiveSection(currentSection);
      }

      const shouldShowBackToTop = scrollY > 500;

      if (shouldShowBackToTop !== previousBackToTop) {
        previousBackToTop = shouldShowBackToTop;

        setShowBackToTop(shouldShowBackToTop);
      }
    }

    function scheduleUpdate() {
      if (frame === null) {
        frame = window.requestAnimationFrame(
          updateScroll
        );
      }
    }

    window.addEventListener(
      "scroll",
      scheduleUpdate,
      { passive: true }
    );

    window.addEventListener("resize", scheduleUpdate);

    window.addEventListener("load", scheduleUpdate);

    window.addEventListener("hashchange", scheduleUpdate);

    // Recalculate when page content changes size

    let resizeObserver;

    const main = document.querySelector("main");

    if (main && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(
        scheduleUpdate
      );

      resizeObserver.observe(main);
    }

    scheduleUpdate();

    // Clean up listeners

    return () => {
      window.removeEventListener(
        "scroll",
        scheduleUpdate
      );

      window.removeEventListener(
        "resize",
        scheduleUpdate
      );

      window.removeEventListener(
        "load",
        scheduleUpdate
      );

      window.removeEventListener(
        "hashchange",
        scheduleUpdate
      );

      resizeObserver?.disconnect();

      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <MotionContext.Provider value={paused}>

      <div
        className="portfolio-shell"
        data-effects-paused={paused}
        
      >
        <a
  href="#main-content"
  className="skip-link"
  onClick={() => {
    document.getElementById("main-content")?.focus();
  }}
>
  Skip to main content
</a>

        {/* Existing gradient background */}

        <div className="site-background" />

        {/* New animated effects */}

        <BackgroundParticles />

        <PageIntro />

        <ScrollProgress
          progressRef={progressRef}
        />

        <Navbar
          activeSection={activeSection}
          paused={paused}
          reducedMotion={prefersReducedMotion}
          toggleMotion={() =>
            setManualPause((previous) => !previous)
          }
        />

        {/* All existing portfolio sections */}

        {children}

        <BackToTop
          visible={showBackToTop}
          paused={paused}
        />

      </div>

    </MotionContext.Provider>
  );
}
