import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink, Code2, Cpu } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading.jsx";
import api from "../api/client.js";
import fallbackProjects from "../data/projects.js";
import {
  staggerContainer,
  staggerItem,
  defaultViewport,
  EXPO_OUT,
} from "../lib/motion.js";

function ProjectCard({ project }) {
  return (
    <motion.div
      layout
      variants={staggerItem}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.35, ease: EXPO_OUT }}
      className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-line/70 dark:border-white/10 bg-surface/40 dark:bg-surface-dark/40 p-6 sm:p-8 backdrop-blur-md transition-shadow duration-300 hover:border-accent/40 dark:hover:border-accent/40 hover:shadow-soft dark:hover:shadow-soft-dark"
    >
      <div>
        {/* Top Header Badge Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-2">
            {project.category === "ai-ml" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                <Cpu className="h-3 w-3" /> AI / ML
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/10 px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent dark:text-accent-dark">
                <Code2 className="h-3 w-3" /> Full-Stack
              </span>
            )}
            {project.featured && (
              <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Featured
              </span>
            )}
          </div>
          {project.deployment && (
            <span className="font-mono text-[11px] text-muted/80 dark:text-muted-dark/80">
              {project.deployment.split(" (")[0]}
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold leading-tight text-ink dark:text-ink-dark transition-colors group-hover:text-accent dark:group-hover:text-accent-dark">
          <Link to={`/projects/${project.slug}`} className="hover:underline">
            {project.title}
          </Link>
        </h3>

        {/* Tagline / Achievement-Focused Summary */}
        <p className="mt-2.5 font-body text-[15px] sm:text-[16px] leading-[1.65] text-muted dark:text-muted-dark line-clamp-3">
          {project.tagline || project.description}
        </p>

        {/* Technology Badges */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-line/70 dark:border-white/10 bg-base/50 dark:bg-base-dark/50 px-2.5 py-0.5 font-mono text-[11.5px] font-medium text-muted dark:text-muted-dark transition-colors group-hover:border-accent/30"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="rounded-full border border-line/50 dark:border-white/10 px-2 py-0.5 font-mono text-[11px] text-muted/70 dark:text-muted-dark/70">
              +{project.technologies.length - 6} more
            </span>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="mt-7 flex items-center justify-between border-t border-line/50 dark:border-white/10 pt-4">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-ink dark:text-ink-dark transition-colors hover:text-accent dark:hover:text-accent-dark"
        >
          View Case Study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="rounded-full border border-line/70 dark:border-white/10 p-2 text-muted hover:text-ink dark:text-muted-dark dark:hover:text-ink-dark hover:border-accent/40 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} live demo`}
              className="rounded-full border border-line/70 dark:border-white/10 p-2 text-muted hover:text-accent dark:text-muted-dark dark:hover:text-accent-dark hover:border-accent/40 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [projectsList, setProjectsList] = useState(fallbackProjects);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let cancelled = false;
    api
      .get("/projects")
      .then((res) => {
        if (!cancelled && res.data?.data && res.data.data.length > 0) {
          setProjectsList(res.data.data);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProjects = projectsList.filter((p) => {
    if (filter === "all") return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className="py-28 sm:py-36 relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected Work"
          title="Systems I've built, shipped, and fine-tuned."
          description="Full-stack MERN platforms, enterprise AI voice CRMs, custom Stable Diffusion LoRA pipelines, and ML systems."
        />

        {/* Filter Category Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: `All Projects (${projectsList.length})` },
            { id: "ai-ml", label: "AI / ML & Voice" },
            { id: "full-stack", label: "Full-Stack Web" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full border px-4 py-1.5 font-body text-[13.5px] font-semibold tracking-tight transition-all duration-200 ${
                filter === tab.id
                  ? "border-accent/40 bg-accent/10 text-accent dark:text-accent-dark shadow-sm"
                  : "border-line/70 dark:border-white/10 text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark hover:border-line"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid with Stagger Children Reveal */}
        <motion.div
          variants={staggerContainer(0.09, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project._id || project.slug} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

