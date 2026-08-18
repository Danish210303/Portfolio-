import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import api from "../api/client.js";

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    setStatus("loading");
    api
      .get(`/projects/${slug}`)
      .then((res) => {
        setProject(res.data.data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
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
          It may have been renamed, or the API server isn't running.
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

      <span className="mt-8 block font-body text-[12.5px] font-semibold uppercase tracking-[3px] text-accent">Project</span>
      <h1 className="mt-2 text-balance font-display text-[clamp(2.125rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.025em]">{project.title}</h1>
      {project.tagline && (
        <p className="mt-4 max-w-2xl font-body text-[17px] sm:text-[19px] leading-[1.7] text-muted dark:text-muted-dark">
          {project.tagline}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-line dark:border-line-dark px-3 py-1 font-mono text-[11.5px] font-medium text-muted dark:text-muted-dark"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink dark:bg-ink-dark px-5 py-2.5 font-body text-[15px] font-semibold tracking-tight text-base dark:text-base-dark hover:opacity-90 transition-opacity"
          >
            <Github className="h-4 w-4" /> GitHub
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

      <div className="mt-14 aspect-[16/7] rounded-xl3 border border-line dark:border-line-dark bg-gradient-to-br from-accent/10 to-surface dark:to-surface-dark" />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_280px]">
        <div className="space-y-10">
          {sections.map(([heading, body]) => (
            <div key={heading}>
              <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold">{heading}</h2>
              <p className="mt-3 whitespace-pre-line font-body text-[16.5px] sm:text-[18px] leading-[1.7] text-muted dark:text-muted-dark max-w-prose">
                {body}
              </p>
            </div>
          ))}

          {project.keyFeatures?.length > 0 && (
            <div>
              <h2 className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold">Key Features</h2>
              <ul className="mt-3 space-y-2">
                {project.keyFeatures.map((f) => (
                  <li key={f} className="flex gap-2.5 font-body text-[16.5px] sm:text-[18px] leading-[1.7] text-muted dark:text-muted-dark max-w-prose">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-xl2 border border-line dark:border-line-dark bg-surface/40 dark:bg-surface-dark/40 p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            Deployment
          </p>
          <p className="mt-1.5 text-[14px]">{project.deployment || "—"}</p>

          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            Category
          </p>
          <p className="mt-1.5 text-[14px] capitalize">{project.category?.replace("-", " ")}</p>
        </aside>
      </div>
    </motion.div>
  );
}
