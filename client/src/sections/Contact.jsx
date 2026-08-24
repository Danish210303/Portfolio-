import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Github, Linkedin, Mail, Send, XCircle, Database, RotateCcw, Save } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import { site } from "../data/site.js";
import api from "../api/client.js";
import {
  staggerContainer,
  staggerItem,
  defaultViewport,
  EXPO_OUT,
} from "../lib/motion.js";

const initialForm = { name: "", email: "", subject: "", message: "" };
const DRAFT_KEY = "danish_portfolio_contact_draft";

export default function Contact() {
  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      return saved ? JSON.parse(saved) : initialForm;
    } catch {
      return initialForm;
    }
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [statusMessage, setStatusMessage] = useState("");
  const [hasDraft, setHasDraft] = useState(false);

  // Auto-save form draft to localStorage
  useEffect(() => {
    const isFilled = Boolean(form.name.trim() || form.email.trim() || form.subject.trim() || form.message.trim());
    setHasDraft(isFilled);
    try {
      if (isFilled) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
      } else {
        localStorage.removeItem(DRAFT_KEY);
      }
    } catch (err) {
      console.error("Failed to save draft to localStorage", err);
    }
  }, [form]);

  function handleClearDraft() {
    setForm(initialForm);
    setErrors({});
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {}
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.subject.trim()) next.subject = "Subject is required";
    if (!form.message.trim()) next.message = "Message is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      const res = await api.post("/contact", form);
      setStatus("success");
      setStatusMessage(res.data.message || "Message sent and stored in MongoDB!");
      setForm(initialForm);
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {}
      setTimeout(() => setStatus("idle"), 6000);
    } catch (err) {
      setStatus("error");
      setStatusMessage(err.response?.data?.message || "Something went wrong. Please try again.");
    }
  }

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  return (
    <section id="contact" className="py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something useful."
          description="Have a project, opportunity, or idea? Let's talk."
          align="center"
        />

        <motion.div
          variants={staggerContainer(0.09, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <motion.div variants={staggerItem} className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton as="a" href={`mailto:${site.email}`} variant="solid">
              <Mail className="h-4 w-4" /> Email Me
            </MagneticButton>
            <MagneticButton as="a" href={site.linkedin} target="_blank" rel="noreferrer" variant="outline">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </MagneticButton>
            <MagneticButton as="a" href={site.github} target="_blank" rel="noreferrer" variant="outline">
              <Github className="h-4 w-4" /> GitHub
            </MagneticButton>
          </motion.div>

          <motion.form
            variants={staggerItem}
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-14 max-w-xl rounded-xl3 border border-line/70 dark:border-white/10 bg-surface/30 dark:bg-surface-dark/30 p-6 sm:p-8 backdrop-blur-md"
          >
            {/* Header Storage Badges */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-line/60 dark:border-white/10 pb-4 text-[12px] font-medium text-muted dark:text-muted-dark">
              <div className="flex items-center gap-1.5 text-accent dark:text-accent-dark">
                <Database className="h-3.5 w-3.5" />
                <span>MongoDB Local Storage Enabled</span>
              </div>
              {hasDraft && (
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-signal">
                    <Save className="h-3 w-3" /> Draft saved in LocalStorage
                  </span>
                  <button
                    type="button"
                    onClick={handleClearDraft}
                    className="inline-flex items-center gap-1 underline transition-colors hover:text-ink dark:hover:text-ink-dark"
                  >
                    <RotateCcw className="h-3 w-3" /> Clear
                  </button>
                </div>
              )}
            </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" error={errors.name}>
              <input
                type="text"
                value={form.name}
                onChange={update("name")}
                autoComplete="name"
                className={inputClass(errors.name)}
                placeholder="Your name"
              />
            </Field>
            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={update("email")}
                autoComplete="email"
                className={inputClass(errors.email)}
                placeholder="you@example.com"
              />
            </Field>
          </div>

          <div className="mt-5">
            <Field label="Subject" error={errors.subject}>
              <input
                type="text"
                value={form.subject}
                onChange={update("subject")}
                className={inputClass(errors.subject)}
                placeholder="What's this about?"
              />
            </Field>
          </div>

          <div className="mt-5">
            <Field label="Message" error={errors.message}>
              <textarea
                value={form.message}
                onChange={update("message")}
                rows={5}
                className={inputClass(errors.message)}
                placeholder="Tell me a bit about it..."
              />
            </Field>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink dark:bg-ink-dark px-6 py-3 font-body text-[15px] sm:text-[16px] font-semibold tracking-tight text-base dark:text-base-dark transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "loading" ? "Sending..." : "Send Message"}
            {status !== "loading" && <Send className="h-4 w-4" />}
          </button>

          <AnimatePresence>
            {(status === "success" || status === "error") && (
              <motion.div
                initial={{ opacity: 0, y: 8, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: 8, height: 0 }}
                className={`mt-4 flex items-center gap-2 overflow-hidden rounded-xl border px-4 py-3 font-body text-[14px] font-medium ${
                  status === "success"
                    ? "border-signal/30 bg-signal/10 text-signal"
                    : "border-red-400/30 bg-red-400/10 text-red-500"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0" />
                )}
                {statusMessage}
              </motion.div>
            )}
          </AnimatePresence>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-body text-[13.5px] font-semibold text-ink/80 dark:text-ink-dark/80">{label}</span>
      {children}
      {error && <span className="mt-1 block font-body text-[12.5px] font-medium text-red-500">{error}</span>}
    </label>
  );
}

function inputClass(hasError) {
  return `w-full rounded-lg border bg-base/60 dark:bg-base-dark/60 px-3.5 py-2.5 font-body text-[15px] sm:text-[16px] outline-none transition-colors placeholder:text-muted/60 dark:placeholder:text-muted-dark/60 ${
    hasError
      ? "border-red-400/60 focus:border-red-400"
      : "border-line dark:border-line-dark focus:border-accent/50"
  }`;
}
