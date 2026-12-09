
import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FaGithub } from "react-icons/fa";

import {
  ArrowUpRight,
  Globe,
  Layers,
  Smartphone,
  Utensils,
  X,
  Image as ImageIcon,
} from "lucide-react";

// ==========================================
// PROJECT DATA
// ==========================================

const projects = [
  {
    id: 1,
    title: "Smart Inventory & Order Management System",
    type: "Full Stack Web & Mobile Application",
    categories: ["Full Stack", "Web", "Mobile"],
    featured: true,
    icon: Layers,

    description:
      "A complete inventory and order management system with a responsive web application, Android application and REST API connected to a common database.",

    details:
      "Designed and developed an integrated inventory management solution that helps businesses manage products, stock movements, customers, orders and sales reports. The system provides web and Android interfaces connected through a central REST API.",

    image: "/images/projects/smart-inventory.png",

    screenshots: [
      {
        src: "/images/projects/smart-inventory.png",
        label: "Web Dashboard",
      },
      {
        src: "/images/projects/smart-inventory-mobile.png",
        label: "Android Application",
      },
    ],

    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "React Native",
      "Expo",
      "MySQL",
      "JWT",
      "Vercel",
      "Render",
    ],

    features: [
      "JWT authentication and secure API access",
      "Dashboard with inventory and sales statistics",
      "Product management with CRUD operations",
      "Stock-in and stock-out management",
      "Automatic low-stock alerts",
      "Customer management",
      "Order creation and automatic stock deduction",
      "Order cancellation with stock restoration",
      "Sales and inventory reports",
      "Responsive web application",
      "Standalone Android application",
      "Deployed REST API",
    ],

    github: "https://github.com/answaff/Smart_Inventory_System",
    demo: "https://smart-inventory-system-eta.vercel.app",
  },

  {
    id: 2,
    title: "TurfMaster",
    type: "Full Stack Web Application",
    categories: ["Full Stack", "Web"],
    featured: false,
    icon: Globe,

    description:
      "A sports turf booking platform that allows users to discover turfs, check available time slots and manage bookings online.",

    details:
      "A Django-based web application designed to simplify sports turf reservations. Users can browse sports facilities, view turf details, check slot availability, make bookings and manage their reservation history.",

    image: "/images/projects/turfmaster.png",

    screenshots: [
      {
        src: "/images/projects/turfmaster.png",
        label: "TurfMaster Homepage",
      },
    ],

    technologies: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "SQLite",
    ],

    features: [
      "User registration and authentication",
      "Sports turf discovery",
      "Search and filtering",
      "Turf details and image galleries",
      "Time slot availability",
      "Online turf booking",
      "Booking history and cancellation",
      "Booking invoices",
      "User reviews",
      "Django administration panel",
    ],

    github: "",
    demo: "",
  },

  {
    id: 3,
    title: "Recipe Sharing Platform",
    type: "Full Stack Web Application",
    categories: ["Full Stack", "Web"],
    featured: false,
    icon: Utensils,

    description:
      "An interactive recipe-sharing platform where users can discover, publish, search, rate and share recipes.",

    details:
      "A PHP and MySQL based web application that allows users to create and manage recipes, upload media and interact with other users through likes, comments and ratings. AJAX enables interactive functionality without unnecessary page reloads.",

    image: "/images/projects/recipe-sharing.png",

    screenshots: [
      {
        src: "/images/projects/recipe-sharing.png",
        label: "Recipe Sharing Homepage",
      },
    ],

    technologies: [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
      "AJAX",
      "XAMPP",
    ],

    features: [
      "User registration and login",
      "Create, edit and delete recipes",
      "Recipe image and video uploads",
      "Search and category filtering",
      "Recipe likes and comments",
      "Recipe rating system",
      "AJAX-powered interactions",
      "User dashboard",
    ],

    github: "",
    demo: "",
  },
];

// ==========================================
// CATEGORY FILTERS
// ==========================================

const categories = [
  "All Projects",
  "Full Stack",
  "Web",
  "Mobile",
];

// ==========================================
// SCREENSHOT WITH AUTOMATIC FALLBACK
// ==========================================

function ProjectImage({ src, alt, icon: Icon }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="project-image-fallback">
        <Icon size={64} strokeWidth={1.2} />

        <span className="text-sm text-slate-400">
          Project Screenshot
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="project-image"
      onError={() => setFailed(true)}
    />
  );
}

// ==========================================
// GITHUB AND LIVE DEMO BUTTONS
// ==========================================

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap gap-3">

      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-btn"
        >
          <FaGithub size={18} />
          Source Code
        </a>
      )}

      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-btn"
        >
          <Globe size={18} />
          Live Demo
          <ArrowUpRight size={16} />
        </a>
      )}

    </div>
  );
}

// ==========================================
// PROJECT CARD
// ==========================================

function ProjectCard({
  project,
  index,
  onOpen,
  featured,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 25 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : index * 0.08,
      }}
      whileHover={
        reduceMotion ? {} : { y: -5 }
      }
      className={`glass-card project-card ${
        featured ? "featured-project" : ""
      }`}
    >

      {/* Screenshot */}

      <div className="project-image-wrapper">

        <ProjectImage
          src={project.image}
          alt={`${project.title} screenshot`}
          icon={project.icon}
        />

        {project.featured && (
          <span className="featured-project-label">
            <Layers size={14} />
            Flagship Project
          </span>
        )}

      </div>

      {/* Project information */}

      <div className="project-content">

        <p className="text-sky-400 text-xs uppercase tracking-wider font-semibold">
          {project.type}
        </p>

        <h3
          className={`font-bold mt-3 ${
            featured
              ? "text-2xl lg:text-3xl"
              : "text-xl"
          }`}
        >
          {project.title}
        </h3>

        <p className="text-slate-400 leading-relaxed mt-4 text-sm">
          {project.description}
        </p>

        {/* Technology tags */}

        <div className="flex flex-wrap gap-2 mt-5">

          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="project-tech-tag"
            >
              {tech}
            </span>
          ))}

          {project.technologies.length > 6 && (
            <span className="project-tech-tag">
              +{project.technologies.length - 6}
            </span>
          )}

        </div>

        {/* Action buttons */}

        <div className="mt-auto pt-7 flex flex-wrap gap-3">

          <button
            type="button"
            onClick={() => onOpen(project)}
            className="primary-btn"
          >
            View Details
            <ArrowUpRight size={17} />
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className="secondary-btn"
            >
              <FaGithub size={19} />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              <Globe size={17} />
              Live Demo
            </a>
          )}

        </div>

      </div>

    </motion.article>
  );
}

// ==========================================
// PROJECT DETAILS POPUP
// ==========================================

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!project || !dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    dialog.scrollTop = 0;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [project]);

  function closeModal() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeModal();
        }
      }}
    >

      {project && (
        <motion.div
          key={project.id}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.97 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.25,
          }}
          className="project-modal-content"
        >

          {/* Modal header */}

          <div className="project-modal-header">

            <div>
              <p className="text-sky-400 text-xs uppercase tracking-wider">
                Project Overview
              </p>

              <h2
                id="project-modal-title"
                className="text-xl md:text-3xl font-bold mt-2"
              >
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={closeModal}
              className="modal-close"
              aria-label="Close project details"
            >
              <X size={23} />
            </button>

          </div>

          <div className="p-6 md:p-8">

            {/* Screenshots */}

            <h3 className="flex items-center gap-2 text-lg font-semibold mb-5">
              <ImageIcon size={21} className="text-sky-400" />
              Project Screenshots
            </h3>

            <div
              className={`grid gap-4 ${
                project.screenshots.length > 1
                  ? "md:grid-cols-2"
                  : "grid-cols-1"
              }`}
            >

              {project.screenshots.map((shot) => (
                <div
                  key={shot.src}
                  className="modal-screenshot"
                >

                  <div className="modal-image-wrapper">

                    <ProjectImage
                      src={shot.src}
                      alt={shot.label}
                      icon={project.icon}
                    />

                  </div>

                  <p className="text-slate-400 text-sm p-3 text-center">
                    {shot.label}
                  </p>

                </div>
              ))}

            </div>

            {/* About project */}

            <h3 className="text-xl font-semibold mt-8 mb-3">
              About the Project
            </h3>

            <p className="text-slate-400 leading-relaxed">
              {project.details}
            </p>

            {/* Features */}

            <h3 className="text-xl font-semibold mt-8 mb-5">
              Key Features
            </h3>

            <div className="grid sm:grid-cols-2 gap-3">

              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="project-feature"
                >
                  <span className="feature-check">
                    ✓
                  </span>

                  <span className="text-sm text-slate-300">
                    {feature}
                  </span>
                </div>
              ))}

            </div>

            {/* Technology stack */}

            <h3 className="text-xl font-semibold mt-8 mb-4">
              Technology Stack
            </h3>

            <div className="flex flex-wrap gap-2">

              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="project-tech-tag"
                >
                  {tech}
                </span>
              ))}

            </div>

            {/* Project links */}

            {(project.github || project.demo) && (
              <div className="border-t border-slate-800 mt-8 pt-6">

                <ProjectLinks project={project} />

              </div>
            )}

          </div>

        </motion.div>
      )}

    </dialog>
  );
}

// ==========================================
// MAIN PROJECTS COMPONENT
// ==========================================

export default function Projects() {
  const [category, setCategory] = useState("All Projects");

  const [selectedProject, setSelectedProject] = useState(null);

  const reduceMotion = useReducedMotion();

  const filteredProjects =
    category === "All Projects"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(category)
        );

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      {/* Section title */}

      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 25 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
        }}
        className="mb-10"
      >

        <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">
          03 / Projects
        </p>

        <h2 className="text-3xl md:text-5xl font-bold">
          Selected <span className="gradient-text">Work.</span>
        </h2>

        <p className="text-slate-400 max-w-2xl leading-relaxed mt-4">
          Real-world applications that demonstrate my
          experience in full-stack development, backend
          systems and mobile application development.
        </p>

      </motion.div>

      {/* Category filter buttons */}

      <div className="flex flex-wrap gap-3 mb-8">

        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`project-filter ${
              category === item
                ? "project-filter-active"
                : ""
            }`}
          >
            {item}
          </button>
        ))}

      </div>

      <p
        className="text-sm text-slate-500 mb-6"
        aria-live="polite"
      >
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      {/* Project cards */}

      <div
        key={category}
        className="grid md:grid-cols-2 gap-7"
      >

        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            featured={project.featured}
            onOpen={setSelectedProject}
          />
        ))}

      </div>

      {/* GitHub profile */}

      <div className="mt-12 text-center">

        <a
          href="https://github.com/answaff"
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-btn"
        >
          <FaGithub size={20} />
          Explore My GitHub
          <ArrowUpRight size={17} />
        </a>

      </div>

      {/* Project details dialog */}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </section>
  );
}
