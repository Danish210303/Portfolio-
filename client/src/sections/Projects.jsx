import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import api from "../api/client.js";

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease: "easeOut" }}
      className="group"
    >
      <Link
        to={`/projects/${project.slug}`}
        className="block overflow-hidden rounded-xl2 border border-line dark:border-line-dark bg-surface/40 dark:bg-surface-dark/40 transition-colors hover:border-accent/30"
      >
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-accent/10 to-transparent">
          <span className="font-display text-5xl font-semibold text-ink/10 dark:text-ink-dark/10 transition-transform duration-500 group-hover:scale-[1.06]">
            {project.title
              .split(" ")
              .map((w) => w[0])
              .slice(0, 2)
              .join("")}
          </span>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-ink-dark/10" />
          <ArrowUpRight className="absolute right-4 top-4 h-5 w-5 -translate-y-1 translate-x-1 text-ink dark:text-ink-dark opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:translate-x-0 group-hover:opacity-100" />
        </div>

        <div className="p-5 sm:p-6">
          {project.featured && (
            <span className="mb-2 inline-block font-body text-[12px] font-semibold uppercase tracking-[3px] text-accent">
              Featured
            </span>
          )}
          <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold leading-snug">{project.title}</h3>
          <p className="mt-2 line-clamp-2 font-body text-[15px] sm:text-[16px] leading-[1.65] text-muted dark:text-muted-dark max-w-prose">
            {project.tagline || project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line dark:border-line-dark px-2.5 py-0.5 font-mono text-[11.5px] font-medium text-muted dark:text-muted-dark transition-colors group-hover:border-accent/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setError(false);
    api
      .get("/projects")
      .then((res) => {
        if (!cancelled) setProjects(res.data.data);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected Work"
          title="Systems I've built, shipped and experimented with."
          description="Full-stack products, an AI voice CRM, and a custom-trained image model — served from the portfolio's own API."
        />

        {error && (
          <div className="mt-14 flex flex-col items-center gap-3 rounded-xl2 border border-line dark:border-line-dark bg-surface/40 dark:bg-surface-dark/40 py-16 text-center">
            <p className="text-[14.5px] text-muted dark:text-muted-dark">
              Couldn't load projects. Make sure the API server is running and seeded.
            </p>
            <button
              type="button"
              onClick={() => setAttempt((a) => a + 1)}
              className="inline-flex items-center gap-2 rounded-full border border-line dark:border-line-dark px-4 py-2 text-[13px] font-medium hover:border-accent/40"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Retry
            </button>
          </div>
        )}

        {!error && !projects && (
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[16/10] animate-pulse-soft rounded-xl2 border border-line dark:border-line-dark bg-surface/40 dark:bg-surface-dark/40"
              />
            ))}
          </div>
        )}

        {!error && projects && (
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {projects.map((project, i) => (
              <ProjectCard key={project._id || project.slug} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
