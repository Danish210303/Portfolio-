import { motion } from "framer-motion";
import { Boxes, Cpu, Database, Layers } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import {
  staggerContainer,
  staggerItem,
  defaultViewport,
} from "../lib/motion.js";

const groups = [
  { icon: Layers, label: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
  { icon: Boxes, label: "Backend", items: ["Python", "Node.js", "Django / FastAPI"] },
  { icon: Database, label: "Database", items: ["MongoDB", "MySQL", "SQLite"] },
  { icon: Cpu, label: "AI / Cloud", items: ["OpenAI APIs", "Stable Diffusion", "Render · Vercel"] },
];

export default function About() {
  return (
    <section id="about" className="py-28 sm:py-36">
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="About"
          title="Building software with purpose."
          description="Full Stack Developer focused on modern web applications and AI systems — from REST APIs and relational/document databases to voice-AI and diffusion models, shipped end-to-end and deployed to production."
        />

        <motion.div
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-2 gap-4 sm:gap-5"
        >
          {groups.map(({ icon: Icon, label, items }) => (
            <motion.div
              key={label}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className="rounded-xl2 border border-line/70 dark:border-white/10 bg-surface/50 dark:bg-surface-dark/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/40"
            >
              <Icon className="h-5 w-5 text-accent" strokeWidth={1.75} />
              <p className="mt-4 font-body text-[12.5px] font-semibold uppercase tracking-[3px] text-muted dark:text-muted-dark">
                {label}
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {items.map((it) => (
                  <li key={it} className="font-body text-[15px] sm:text-[16px] font-medium text-ink dark:text-ink-dark">
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

