import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, CheckCircle2, Layers, Server } from "lucide-react";
import api from "../api/client.js";
import fallbackProjects from "../data/projects.js";

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    setStatus("loading");
    let cancelled = false;

    api
      .get(`/projects/${slug}`)
      .then((res) => {
        if (!cancelled && res.data?.data) {
          setProject(res.data.data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) {
          const found = fallbackProjects.find((p) => p.slug === slug);
          if (found) {
            setProject(found);
            setStatus("ready");
          } else {
            setStatus("error");
          }
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (status === "loading") {
    return (
      <div className="container-page pb-24 pt-40">
        <div className="h-6 w-40 animate-pulse-soft rounded bg-surface dark:bg-surface-dark" />
        <div className="mt-6 h-12 w-2/3 animate-pulse-soft rounded bg-surface dark:bg-surface-dark" />
        <div className="mt-4 h-64 animate-pulse-soft rounded-xl2 bg-surface dark:bg-surface-dark" />
      </div>
    );
  }

  if (status === "error" || !project) {
    return (
      <div className="container-page flex flex-col items-center gap-4 pb-24 pt-48 text-center">
        <p className="font-display text-2xl font-semibold">Project not found</p>
        <p className="text-[14px] text-muted dark:text-muted-dark">
          The requested project page could not be located.
        </p>
        <Link to="/#projects" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent">
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>
      </div>
    );
  }

  const sections = [
    ["Overview", project.overview],
    ["Problem", project.problem],
    ["Solution", project.solution],
    ["Architecture", project.architecture],
    ["My Contribution", project.contribution],
  ].filter(([, value]) => value && value.trim().length > 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="container-page pb-28 pt-36 sm:pt-44"
    >
      <Link
        to="/#projects"
        className="inline-flex items-center gap-1.5 font-body text-[15px] font-semibold text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <span className="font-body text-[12.5px] font-semibold uppercase tracking-[3px] text-accent">
          {project.category === "ai-ml" ? "AI / ML Project" : "Full-Stack Project"}
        </span>
        {project.featured && (
          <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Featured
          </span>
        )}
      </div>

      <h1 className="mt-2 text-balance font-display text-[clamp(2.125rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.025em]">
        {project.title}
      </h1>

      {project.tagline && (
        <p className="mt-4 max-w-2xl font-body text-[17px] sm:text-[19px] leading-[1.7] text-muted dark:text-muted-dark font-normal">
          {project.tagline}
        </p>
      )}

      {/* Technology Badges */}
      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-line dark:border-line-dark bg-surface/50 dark:bg-surface-dark/50 px-3 py-1 font-mono text-[11.5px] font-medium text-muted dark:text-muted-dark"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* External Action Links */}
      <div className="mt-7 flex flex-wrap gap-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink dark:bg-ink-dark px-5 py-2.5 font-body text-[15px] font-semibold tracking-tight text-base dark:text-base-dark hover:opacity-90 transition-opacity"
          >
            <Github className="h-4 w-4" /> GitHub Repository
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line dark:border-line-dark px-5 py-2.5 font-body text-[15px] font-semibold tracking-tight hover:border-accent/40 transition-colors"
          >
            <ExternalLink className="h-4 w-4" /> Live Demo
          </a>
        )}
      </div>

      {/* Visual Accent Header Box */}
      <div className="mt-12 overflow-hidden rounded-xl3 border border-line dark:border-line-dark bg-gradient-to-br from-accent/15 via-surface/60 to-surface dark:to-surface-dark p-8 sm:p-10 relative">
        <div className="max-w-xl">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink dark:text-ink-dark">
            Executive Summary
          </h2>
          <p className="mt-3 font-body text-[16px] sm:text-[17.5px] leading-relaxed text-muted dark:text-muted-dark">
            {project.description}
          </p>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_300px]">
        <div className="space-y-10">
          {sections.map(([heading, body]) => (
            <div key={heading} className="rounded-xl2 border border-line/60 dark:border-line-dark/60 bg-surface/30 dark:bg-surface-dark/30 p-6 sm:p-7">
              <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold text-ink dark:text-ink-dark">{heading}</h2>
              <p className="mt-3.5 whitespace-pre-line font-body text-[16px] sm:text-[17.5px] leading-[1.75] text-muted dark:text-muted-dark">
                {body}
              </p>
            </div>
          ))}

          {project.keyFeatures?.length > 0 && (
            <div className="rounded-xl2 border border-line/60 dark:border-line-dark/60 bg-surface/30 dark:bg-surface-dark/30 p-6 sm:p-7">
              <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold text-ink dark:text-ink-dark">Key Highlights & Accomplishments</h2>
              <ul className="mt-4 space-y-3">
                {project.keyFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-body text-[16px] sm:text-[17.5px] leading-[1.7] text-ink/90 dark:text-ink-dark/90">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sidebar Info Card */}
        <aside className="h-fit space-y-5">
          <div className="rounded-xl2 border border-line dark:border-line-dark bg-surface/40 dark:bg-surface-dark/40 p-6">
            <div className="flex items-center gap-2 text-accent">
              <Server className="h-4 w-4" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold">
                Deployment Platform
              </span>
            </div>
            <p className="mt-2 font-body text-[15px] font-semibold text-ink dark:text-ink-dark">
              {project.deployment || "—"}
            </p>

            <div className="mt-6 border-t border-line/60 dark:border-line-dark/60 pt-5">
              <div className="flex items-center gap-2 text-accent">
                <Layers className="h-4 w-4" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold">
                  Category
                </span>
              </div>
              <p className="mt-2 font-body text-[15px] font-semibold capitalize text-ink dark:text-ink-dark">
                {project.category?.replace("-", " ")}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
