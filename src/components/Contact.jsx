
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
  Briefcase,
} from "lucide-react";

// ==========================================
// CONTACT CONFIGURATION
// ==========================================

const CONTACT_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || "";

const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || "";

const github = "https://github.com/answaff";

const linkedin =
  "https://www.linkedin.com/in/answaf-kp-9b4a69319";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  _gotcha: "",
};

// ==========================================
// REUSABLE ANIMATION
// ==========================================

function ContactReveal({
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
          : { opacity: 0, y: 30 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// CONTACT INFORMATION CARD
// ==========================================

function ContactInfo({
  icon: Icon,
  title,
  value,
  href,
}) {
  const content = (
    <>
      <div className="contact-info-icon">
        <Icon size={22} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-slate-500 text-xs mb-1">
          {title}
        </p>

        <p className="text-slate-200 text-sm font-medium break-words">
          {value}
        </p>
      </div>

      {href && (
        <ArrowUpRight
          size={17}
          className="text-slate-500 shrink-0"
        />
      )}
    </>
  );

  if (href) {
    const external = href.startsWith("https://");

    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="contact-info-item"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="contact-info-item">
      {content}
    </div>
  );
}

// ==========================================
// SOCIAL MEDIA BUTTON
// ==========================================

function SocialLink({
  href,
  icon: Icon,
  title,
  username,
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="contact-social"
    >
      <Icon size={24} className="text-slate-200" />

      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">
          {title}
        </p>

        <p className="text-slate-500 text-xs mt-1">
          {username}
        </p>
      </div>

      <ArrowUpRight
        size={17}
        className="text-sky-400"
      />
    </a>
  );
}

// ==========================================
// FORM VALIDATION
// ==========================================

function validateForm(form) {
  const errors = {};

  if (form.name.trim().length < 2) {
    errors.name =
      "Please enter your full name.";
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      form.email.trim()
    )
  ) {
    errors.email =
      "Please enter a valid email address.";
  }

  if (form.subject.trim().length < 3) {
    errors.subject =
      "Please enter a subject.";
  }

  if (form.message.trim().length < 10) {
    errors.message =
      "Your message must contain at least 10 characters.";
  }

  return errors;
}

// ==========================================
// MAIN CONTACT COMPONENT
// ==========================================

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const [errors, setErrors] = useState({});

  const [status, setStatus] = useState("idle");

  const [feedback, setFeedback] = useState("");

  const reduceMotion = useReducedMotion();

  const isSending = status === "sending";

  // Handle form input changes

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    if (status !== "sending") {
      setStatus("idle");
      setFeedback("");
    }
  }

  // Handle form submission

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSending) return;

    const validationErrors = validateForm(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");

      setFeedback(
        "Please correct the highlighted fields."
      );

      return;
    }

    // Check whether Formspree is configured

    if (
      !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(
        CONTACT_ENDPOINT
      ) ||
      CONTACT_ENDPOINT.includes("YOUR_FORM_ID")
    ) {
      setStatus("error");

      setFeedback(
        "The contact service is not configured yet. Please connect with me on LinkedIn."
      );

      return;
    }

    setStatus("sending");
    setFeedback("");

    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      20000
    );

    try {
      const response = await fetch(
        CONTACT_ENDPOINT,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },

          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
            _gotcha: form._gotcha,
          }),

          signal: controller.signal,
        }
      );

      if (response.ok) {
        setStatus("success");

        setFeedback(
          "Thank you! Your message has been submitted successfully. I look forward to connecting with you."
        );

        setForm({ ...initialForm });
        setErrors({});
      } else {
        setStatus("error");

        if (response.status === 429) {
          setFeedback(
            "Too many messages have been submitted. Please try again later or connect with me on LinkedIn."
          );
        } else {
          setFeedback(
            "Unable to submit your message. Please try again or contact me directly."
          );
        }
      }
    } catch (error) {
      setStatus("error");

      setFeedback(
        error.name === "AbortError"
          ? "The request timed out. Your message may have been submitted. Please check before retrying."
          : "Unable to connect to the contact service. Please check your internet connection and try again."
      );
    } finally {
      clearTimeout(timeout);
    }
  }

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      {/* Section heading */}

      <ContactReveal className="mb-12">

        <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">
          06 / Contact
        </p>

        <h2 className="text-3xl md:text-5xl font-bold">
          Let's Work{" "}
          <span className="gradient-text">
            Together.
          </span>
        </h2>

        <p className="text-slate-400 max-w-2xl mt-4 leading-relaxed">
          Have a project idea, job opportunity or
          collaboration in mind? I would love to hear
          from you.
        </p>

      </ContactReveal>

      <div className="contact-layout">

        {/* ======================================
            LEFT SIDE - CONTACT INFORMATION
        ====================================== */}

        <ContactReveal>

          <div className="glass-card contact-information">

            <div className="contact-glow" />

            <div className="contact-availability">
              <span className="status-dot" />
              Open to opportunities
            </div>

            <h3 className="text-2xl font-bold mt-7">
              Get in Touch
            </h3>

            <p className="text-slate-400 text-sm leading-relaxed mt-4">
              I'm interested in software development,
              full-stack development and mobile
              application opportunities. Feel free to
              reach out for internships, job roles or
              professional collaborations.
            </p>

            {/* Contact details */}

            <div className="space-y-3 mt-8">

              {CONTACT_EMAIL &&
                CONTACT_EMAIL !== "YOUR_EMAIL_ADDRESS" && (
                  <ContactInfo
                    icon={Mail}
                    title="Email Address"
                    value={CONTACT_EMAIL}
                    href={`mailto:${CONTACT_EMAIL}`}
                  />
                )}

              <ContactInfo
                icon={MapPin}
                title="Location"
                value="Malappuram, Kerala, India"
              />

              <ContactInfo
                icon={Briefcase}
                title="Professional Role"
                value="Software Developer"
              />

              <ContactInfo
                icon={MessageSquare}
                title="Languages"
                value="Malayalam, English"
              />

            </div>

            {/* Social profiles */}

            <div className="border-t border-slate-800 mt-8 pt-7">

              <h4 className="font-semibold mb-5">
                Connect with me
              </h4>

              <div className="space-y-3">

                <SocialLink
                  href={github}
                  icon={FaGithub}
                  title="GitHub"
                  username="@answaff"
                />

                <SocialLink
                  href={linkedin}
                  icon={FaLinkedin}
                  title="LinkedIn"
                  username="Professional Profile"
                />

              </div>

            </div>

          </div>

        </ContactReveal>

        {/* ======================================
            RIGHT SIDE - CONTACT FORM
        ====================================== */}

        <ContactReveal delay={0.15}>

          <div className="glass-card contact-form-card">

            <div className="flex items-center gap-4 mb-8">

              <div className="contact-form-icon">
                <Send size={25} />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  Send a Message
                </h3>

                <p className="text-slate-500 text-sm mt-1">
                  Let's start a conversation.
                </p>
              </div>

            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSending}
            >

              <fieldset
                disabled={isSending}
                className="space-y-6"
              >

                {/* Name and email */}

                <div className="grid sm:grid-cols-2 gap-5">

                  <div>

                    <label
                      htmlFor="contact-name"
                      className="contact-label"
                    >
                      Full Name *
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      autoComplete="name"
                      maxLength={100}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name
                          ? "contact-name-error"
                          : undefined
                      }
                      className={`contact-input ${
                        errors.name ? "input-error" : ""
                      }`}
                    />

                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="contact-error"
                      >
                        {errors.name}
                      </p>
                    )}

                  </div>

                  <div>

                    <label
                      htmlFor="contact-email"
                      className="contact-label"
                    >
                      Email Address *
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      maxLength={254}
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email
                          ? "contact-email-error"
                          : undefined
                      }
                      className={`contact-input ${
                        errors.email ? "input-error" : ""
                      }`}
                    />

                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="contact-error"
                      >
                        {errors.email}
                      </p>
                    )}

                  </div>

                </div>

                {/* Subject */}

                <div>

                  <label
                    htmlFor="contact-subject"
                    className="contact-label"
                  >
                    Subject *
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Job opportunity, project, collaboration..."
                    maxLength={150}
                    required
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject
                        ? "contact-subject-error"
                        : undefined
                    }
                    className={`contact-input ${
                      errors.subject ? "input-error" : ""
                    }`}
                  />

                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="contact-error"
                    >
                      {errors.subject}
                    </p>
                  )}

                </div>

                {/* Message */}

                <div>

                  <label
                    htmlFor="contact-message"
                    className="contact-label"
                  >
                    Your Message *
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your opportunity or project..."
                    rows={6}
                    maxLength={2000}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message
                        ? "contact-message-error"
                        : undefined
                    }
                    className={`contact-input contact-textarea ${
                      errors.message ? "input-error" : ""
                    }`}
                  />

                  <div className="flex justify-between gap-3 mt-2">

                    <div>
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="contact-error"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <span className="text-slate-500 text-xs shrink-0">
                      {form.message.length}/2000
                    </span>

                  </div>

                </div>

                {/* Honeypot spam protection */}

                <div hidden>
                  <input
                    type="text"
                    name="_gotcha"
                    value={form._gotcha}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Submit button */}

                <motion.button
                  type="submit"
                  disabled={isSending}
                  whileHover={
                    reduceMotion || isSending
                      ? {}
                      : { scale: 1.015 }
                  }
                  whileTap={
                    reduceMotion || isSending
                      ? {}
                      : { scale: 0.98 }
                  }
                  className="contact-submit"
                >

                  {isSending ? (
                    <>
                      <LoaderCircle
                        size={20}
                        className="animate-spin"
                      />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={19} />
                      Send Message
                      <ArrowUpRight size={17} />
                    </>
                  )}

                </motion.button>

              </fieldset>

              {/* Success notification */}

              {status === "success" && (

                <motion.div
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  className="contact-feedback contact-success"
                  role="status"
                >

                  <CheckCircle
                    size={23}
                    className="shrink-0"
                  />

                  <div>
                    <p className="font-semibold">
                      Message Submitted!
                    </p>

                    <p className="text-sm mt-1 leading-relaxed">
                      {feedback}
                    </p>
                  </div>

                </motion.div>

              )}

              {/* Error notification */}

              {status === "error" && (

                <div
                  className="contact-feedback contact-failure"
                  role="alert"
                >

                  <AlertCircle
                    size={22}
                    className="shrink-0"
                  />

                  <div>
                    <p className="font-semibold">
                      Submission Error
                    </p>

                    <p className="text-sm mt-1 leading-relaxed">
                      {feedback}
                    </p>
                  </div>

                </div>

              )}

              <p className="text-slate-500 text-xs text-center leading-relaxed mt-5">
                Your contact details and message are
                processed through Formspree to enable
                me to respond to your enquiry.
              </p>

            </form>

          </div>

        </ContactReveal>

      </div>

    </section>
  );
}
