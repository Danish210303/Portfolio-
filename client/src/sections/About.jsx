import { motion } from "framer-motion";
import { Boxes, Cpu, Database, Layers } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";

const groups = [
  { icon: Layers, label: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
  { icon: Boxes, label: "Backend", items: ["Python", "Node.js", "Django / FastAPI"] },
  { icon: Database, label: "Database", items: ["MongoDB", "MySQL", "SQLite"] },
  { icon: Cpu, label: "AI / Cloud", items: ["OpenAI APIs", "Stable Diffusion", "Render · Vercel"] },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="About"
          title="Building software with purpose."
          description="Full Stack Developer focused on modern web applications and AI systems — from REST APIs and relational/document databases to voice-AI and diffusion models, shipped end-to-end and deployed to production."
        />

        <div className="grid grid-cols-2 gap-4">
          {groups.map(({ icon: Icon, label, items }, i) => (
            <motion.div
              key={label}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-xl2 border border-line dark:border-line-dark bg-surface/50 dark:bg-surface-dark/50 p-5 transition-colors hover:border-accent/30"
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
        </div>
      </div>
    </section>
  );
}
