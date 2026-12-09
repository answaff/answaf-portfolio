
import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  FaJava,
  FaGithub,
  FaGitAlt,
  FaCode,
  FaServer,
  FaDatabase,
  FaFilePdf,
  FaCss3Alt as SiCss3,
} from "react-icons/fa";

import {
  SiPython,
  SiJavascript,
  SiPhp,
  SiC,
  SiHtml5,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiDjango,
  SiFlutter,
  SiExpo,
  SiAndroidstudio,
  SiMysql,
  SiSqlite,
  SiMongodb,
  SiVite,
  SiVercel,
  SiRender,
} from "react-icons/si";

import {
  Code2,
  Globe,
  Layers,
  Smartphone,
  Database,
  Terminal,
  Briefcase,
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  ArrowUpRight,
  Eye,
  X,
} from "lucide-react";

// ==========================================
// TECHNICAL SKILLS DATA
// ==========================================

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    items: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Java", icon: FaJava, color: "#F89820" },
      { name: "PHP", icon: SiPhp, color: "#8993BE" },
      { name: "C", icon: SiC, color: "#A8B9CC" },
    ],
  },

  {
    title: "Frontend Development",
    icon: Globe,
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#38BDF8" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#A78BFA" },
    ],
  },

  {
    title: "Backend Development",
    icon: Layers,
    items: [
      { name: "Django", icon: SiDjango, color: "#44B78B" },
      { name: "Django REST", icon: FaServer, color: "#F87171" },
      { name: "REST API", icon: FaCode, color: "#38BDF8" },
      { name: "JWT Authentication", icon: FaServer, color: "#C084FC" },
    ],
  },

  {
    title: "Mobile Development",
    icon: Smartphone,
    items: [
      { name: "React Native", icon: SiReact, color: "#61DAFB" },
      { name: "Expo", icon: SiExpo, color: "#FFFFFF" },
      { name: "Flutter", icon: SiFlutter, color: "#54C5F8" },
      { name: "Android Studio", icon: SiAndroidstudio, color: "#3DDC84" },
    ],
  },

  {
    title: "Databases",
    icon: Database,
    items: [
      { name: "MySQL", icon: SiMysql, color: "#38BDF8" },
      { name: "SQLite", icon: SiSqlite, color: "#60A5FA" },
      { name: "MongoDB (Basics)", icon: SiMongodb, color: "#47A248" },
    ],
  },

  {
    title: "Tools & Deployment",
    icon: Terminal,
    items: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#FFFFFF" },
      { name: "VS Code", icon: FaCode, color: "#007ACC" },
      { name: "Vite", icon: SiVite, color: "#A78BFA" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Render", icon: SiRender, color: "#46E3B7" },
    ],
  },
];

// ==========================================
// PROFESSIONAL EXPERIENCE DATA
// ==========================================

const experienceData = [
  {
    role: "Python Django Intern",
    company: "Luminar Technolab",
    duration: "June 2026 - July 2026",
    location: "Kerala, India",
    description:
      "Gained practical experience in Python and Django web development through hands-on application development.",

    achievements: [
      "Developed TurfMaster, a sports turf booking platform.",
      "Implemented turf discovery and available time slot features.",
      "Worked on user authentication and booking functionality.",
      "Applied Django's MVT architecture and database integration.",
      "Improved debugging, problem-solving and development skills.",
    ],

    technologies: [
      "Python",
      "Django",
      "HTML",
      "CSS",
      "Bootstrap",
      "SQLite",
    ],
  },
];

// ==========================================
// EDUCATION DATA
// ==========================================

const educationData = [
  {
    degree: "B.Voc Mobile Application Development",
    institution: "Amal College of Advanced Studies",
    university: "University of Calicut",
    year: "2026",
    grade: "CGPA: 7.033 / 10",
    description:
      "Academic studies focused on software development, mobile applications, programming, database management and modern application technologies.",
  },

  {
    degree: "Higher Secondary Education",
    institution: "Class XII",
    university: "",
    year: "2024",
    grade: "84.67%",
    description:
      "Completed higher secondary education with subjects including Computer Application, Business Studies, Economics and Accountancy.",
  },
];

// ==========================================
// CERTIFICATION DATA
// ==========================================

const certificates = [
  {
    id: 1,
    title: "Python Django Internship",
    organisation: "Luminar Technolab",
    year: "2026",
    category: "Internship Certificate",
    file: "/images/certificates/luminar.png",
    description:
      "Practical training in Python programming, Django web development and application development.",
    verification: "",
  },

  {
    id: 2,
    title: "One Million Prompters",
    organisation: "Dubai Future Foundation",
    year: "2026",
    category: "Professional Certification",
    file: "/images/certificates/one-million-prompters.pdf",
    description:
      "Training in prompt engineering and effective interaction with generative artificial intelligence tools.",
    verification: "",
  },

  {
    id: 3,
    title: "Prompt Engineering",
    organisation: "TaLim AI",
    year: "2025",
    category: "Professional Certification",
    file: "/images/certificates/talim-ai.pdf",
    description:
      "Training in prompt design and effective use of artificial intelligence tools.",
    verification: "",
  },

  {
    id: 4,
    title: "10-Day MEAN/MERN Stack Workshop",
    organisation: "Techiespark & Softroniics",
    year: "2026",
    category: "Technical Workshop",
    file: "/images/certificates/mean-mern.png",
    description:
      "Hands-on workshop covering modern full-stack web development technologies and practical application development.",
    verification: "",
  },
];

// ==========================================
// REUSABLE ANIMATION
// ==========================================

function CareerReveal({
  children,
  delay = 0,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 25 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// SECTION HEADING
// ==========================================

function CareerHeading({ label, title, accent, description }) {
  return (
    <CareerReveal className="mb-12">

      <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">
        {label}
      </p>

      <h2 className="text-3xl md:text-5xl font-bold">
        {title}{" "}
        <span className="gradient-text">
          {accent}
        </span>
      </h2>

      <p className="text-slate-400 max-w-2xl mt-4 leading-relaxed">
        {description}
      </p>

    </CareerReveal>
  );
}

// ==========================================
// TECHNOLOGY LOGO
// ==========================================

function Technology({ item }) {
  const Icon = item.icon || FaDatabase;

  return (
    <div
      className="technology-item"
      style={{ "--tech-color": item.color }}
    >

      <div className="technology-logo">
        <Icon
          size={32}
          color={item.color}
          aria-hidden="true"
        />
      </div>

      <span className="technology-name">
        {item.name}
      </span>

    </div>
  );
}

// ==========================================
// TECHNICAL SKILLS SECTION
// ==========================================

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      <CareerHeading
        label="02 / Skills"
        title="My Technical"
        accent="Toolkit."
        description="A collection of programming languages, frameworks, databases and development tools I use to build modern applications."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <CareerReveal
              key={group.title}
              delay={index * 0.06}
            >

              <motion.article
                whileHover={
                  reduceMotion ? {} : { y: -5 }
                }
                className="glass-card skill-group"
              >

                <div className="flex items-center gap-3 mb-6">

                  <div className="career-section-icon">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-semibold text-lg">
                    {group.title}
                  </h3>

                </div>

                <div className="technology-grid">

                  {group.items.map((item) => (
                    <Technology
                      key={item.name}
                      item={item}
                    />
                  ))}

                </div>

              </motion.article>

            </CareerReveal>
          );
        })}

      </div>

      {/* Soft skills */}

      <CareerReveal className="mt-8">

        <div className="glass-card p-7">

          <h3 className="text-xl font-semibold mb-5">
            Professional Skills
          </h3>

          <div className="flex flex-wrap gap-3">

            {[
              "Problem Solving",
              "Teamwork",
              "Communication",
              "Time Management",
              "Adaptability",
              "Quick Learning",
              "Leadership",
              "Creativity",
            ].map((skill) => (
              <span
                key={skill}
                className="career-tag"
              >
                {skill}
              </span>
            ))}

          </div>

        </div>

      </CareerReveal>

    </section>
  );
}

// ==========================================
// EXPERIENCE AND EDUCATION
// ==========================================

export function Experience() {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      <CareerHeading
        label="04 / Journey"
        title="My Professional"
        accent="Journey."
        description="My industry experience, academic background and continuous development as a software developer."
      />

      <div className="grid lg:grid-cols-2 gap-12">

        {/* PROFESSIONAL EXPERIENCE */}

        <div>

          <CareerReveal>
            <div className="flex items-center gap-3 mb-9">

              <div className="career-section-icon">
                <Briefcase size={24} />
              </div>

              <h3 className="text-2xl font-bold">
                Experience
              </h3>

            </div>
          </CareerReveal>

          <div className="career-timeline">

            {experienceData.map((item, index) => (
              <CareerReveal
                key={item.role}
                delay={index * 0.1}
                className="career-timeline-entry"
              >

                <span className="career-timeline-dot" />

                <article className="glass-card career-timeline-card">

                  <div className="career-date">
                    <Calendar size={15} />
                    {item.duration}
                  </div>

                  <h4 className="text-xl font-bold mt-4">
                    {item.role}
                  </h4>

                  <p className="text-sky-400 font-medium mt-2">
                    {item.company}
                  </p>

                  <p className="flex items-center gap-2 text-sm text-slate-500 mt-3">
                    <MapPin size={15} />
                    {item.location}
                  </p>

                  <p className="text-slate-400 leading-relaxed mt-5 text-sm">
                    {item.description}
                  </p>

                  <div className="space-y-4 mt-6">

                    {item.achievements.map((achievement) => (
                      <div
                        key={achievement}
                        className="flex items-start gap-3"
                      >

                        <span className="career-check">
                          ✓
                        </span>

                        <p className="text-sm text-slate-300 leading-relaxed">
                          {achievement}
                        </p>

                      </div>
                    ))}

                  </div>

                  <div className="flex flex-wrap gap-2 mt-6">

                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="career-tag"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                </article>

              </CareerReveal>
            ))}

          </div>

        </div>

        {/* EDUCATION */}

        <div>

          <CareerReveal>
            <div className="flex items-center gap-3 mb-9">

              <div className="career-section-icon career-icon-purple">
                <GraduationCap size={25} />
              </div>

              <h3 className="text-2xl font-bold">
                Education
              </h3>

            </div>
          </CareerReveal>

          <div className="career-timeline education-timeline">

            {educationData.map((item, index) => (
              <CareerReveal
                key={item.degree}
                delay={index * 0.12}
                className="career-timeline-entry"
              >

                <span className="career-timeline-dot" />

                <article className="glass-card career-timeline-card">

                  <div className="career-date career-date-purple">
                    <Calendar size={15} />
                    {item.year}
                  </div>

                  <h4 className="text-xl font-bold mt-4">
                    {item.degree}
                  </h4>

                  <p className="text-violet-400 font-medium mt-3">
                    {item.institution}
                  </p>

                  {item.university && (
                    <p className="text-slate-400 text-sm mt-2">
                      {item.university}
                    </p>
                  )}

                  <p className="text-slate-400 leading-relaxed text-sm mt-5">
                    {item.description}
                  </p>

                  <div className="career-grade mt-5">
                    <Award size={18} />
                    {item.grade}
                  </div>

                </article>

              </CareerReveal>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

// ==========================================
// CERTIFICATE FILE HELPERS
// ==========================================

function isPdf(file) {
  return /\.pdf$/i.test(file || "");
}

function CertificateFallback({ pdf = false }) {
  return (
    <div className="certificate-fallback">

      {pdf ? (
        <FaFilePdf size={52} />
      ) : (
        <Award size={56} strokeWidth={1.2} />
      )}

      <span className="text-sm text-slate-400">
        {pdf ? "PDF Document" : "Certificate"}
      </span>

    </div>
  );
}

// ==========================================
// CERTIFICATE THUMBNAIL
// ==========================================

function CertificateThumbnail({ certificate }) {
  const [failed, setFailed] = useState(false);

  if (isPdf(certificate.file)) {
    return <CertificateFallback pdf />;
  }

  if (!certificate.file || failed) {
    return <CertificateFallback />;
  }

  return (
    <img
      src={certificate.file}
      alt={`${certificate.title} certificate`}
      className="certificate-image"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

// ==========================================
// FULL SIZE CERTIFICATE PREVIEW
// ==========================================

function CertificatePreview({ certificate }) {
  const [status, setStatus] = useState("loading");

  const pdf = isPdf(certificate.file);

  useEffect(() => {
    if (!pdf || !certificate.file) return;

    const controller = new AbortController();

    fetch(certificate.file, {
      method: "HEAD",
      signal: controller.signal,
    })
      .then((response) => {
        const contentType =
          response.headers.get("content-type") || "";

        if (
          response.ok &&
          contentType.includes("application/pdf")
        ) {
          setStatus("ready");
        } else {
          setStatus("error");
        }
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setStatus("error");
        }
      });

    return () => controller.abort();
  }, [pdf, certificate.file]);

  if (!certificate.file || status === "error") {
    return (
      <div className="certificate-unavailable">
        <Award size={48} className="text-violet-400" />

        <h3 className="font-semibold mt-4">
          Preview unavailable
        </h3>

        <p className="text-slate-400 text-sm mt-2">
          The certificate document is not currently available.
        </p>
      </div>
    );
  }

  return (
    <div>

      <div className="certificate-full-preview">

        {pdf ? (
          status === "ready" ? (
            <iframe
              src={certificate.file}
              title={certificate.title}
              className="certificate-pdf"
            />
          ) : (
            <p className="p-10 text-center text-slate-400">
              Loading certificate...
            </p>
          )
        ) : (
          <img
            src={certificate.file}
            alt={`${certificate.title} full certificate`}
            className="certificate-full-image"
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("error")}
          />
        )}

      </div>

      {status === "ready" && (
        <a
          href={certificate.file}
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-btn mt-5"
        >
          Open Full Certificate
          <ArrowUpRight size={17} />
        </a>
      )}

    </div>
  );
}

// ==========================================
// CERTIFICATE MODAL
// ==========================================

function CertificateModal({ certificate, onClose }) {
  const dialogRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!certificate || !dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    dialog.scrollTop = 0;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [certificate]);

  function closeModal() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog certificate-dialog"
      aria-labelledby="certificate-modal-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeModal();
        }
      }}
    >

      {certificate && (

        <motion.div
          key={certificate.id}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.97 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.25,
          }}
        >

          <div className="project-modal-header">

            <div>

              <p className="text-sky-400 text-xs uppercase tracking-widest">
                {certificate.category}
              </p>

              <h2
                id="certificate-modal-title"
                className="text-xl md:text-2xl font-bold mt-2"
              >
                {certificate.title}
              </h2>

              <p className="text-slate-400 text-sm mt-2">
                {certificate.organisation} · {certificate.year}
              </p>

            </div>

            <button
              type="button"
              className="modal-close"
              aria-label="Close certificate preview"
              onClick={closeModal}
            >
              <X size={23} />
            </button>

          </div>

          <div className="p-5 md:p-8">

            <CertificatePreview
              key={certificate.id}
              certificate={certificate}
            />

            <p className="text-slate-400 leading-relaxed mt-6">
              {certificate.description}
            </p>

            {certificate.verification && (
              <a
                href={certificate.verification}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn mt-6"
              >
                <Award size={18} />
                Verify Credential
                <ArrowUpRight size={16} />
              </a>
            )}

          </div>

        </motion.div>
      )}

    </dialog>
  );
}

// ==========================================
// CERTIFICATIONS SECTION
// ==========================================

export function Certifications() {
  const [selected, setSelected] = useState(null);

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      <CareerHeading
        label="05 / Achievements"
        title="Certifications &"
        accent="Learning."
        description="Professional certifications, industry training and technical workshops that demonstrate my commitment to continuous learning."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {certificates.map((certificate, index) => (

          <CareerReveal
            key={certificate.id}
            delay={index * 0.08}
          >

            <motion.article
              whileHover={
                reduceMotion ? {} : { y: -6 }
              }
              className="glass-card certificate-card"
            >

              {/* Certificate thumbnail */}

              <button
                type="button"
                className="certificate-cover"
                onClick={() => setSelected(certificate)}
                aria-label={`Preview ${certificate.title}`}
              >

                <CertificateThumbnail
                  certificate={certificate}
                />

                <div className="certificate-overlay">
                  <Eye size={24} />
                  <span>Preview</span>
                </div>

              </button>

              {/* Certificate information */}

              <div className="certificate-content">

                <div className="certificate-category">
                  <Award size={14} />
                  {certificate.category}
                </div>

                <h3 className="font-bold text-lg mt-4">
                  {certificate.title}
                </h3>

                <p className="text-slate-400 text-sm mt-3">
                  {certificate.organisation}
                </p>

                <p className="flex items-center gap-2 text-slate-500 text-xs mt-4">
                  <Calendar size={15} />
                  {certificate.year}
                </p>

                <div className="mt-auto pt-6">

                  <button
                    type="button"
                    className="certificate-button"
                    onClick={() => setSelected(certificate)}
                  >
                    <Eye size={17} />

                    View Certificate

                    <ArrowUpRight size={16} />
                  </button>

                </div>

              </div>

            </motion.article>

          </CareerReveal>
        ))}

      </div>

      <CertificateModal
        certificate={selected}
        onClose={() => setSelected(null)}
      />

    </section>
  );
}
