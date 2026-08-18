import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import { skillGroups } from "../data/skills.js";
import {
  ReactLogo,
  ViteLogo,
  TailwindLogo,
  PythonLogo,
  NodeLogo,
  DjangoLogo,
  FastAPILogo,
  MongoLogo,
  MySQLLogo,
  SQLiteLogo,
  OpenAILogo,
  StableDiffusionLogo,
  RenderLogo,
  VercelLogo,
  AWSLogo,
  ColabLogo,
} from "../components/TechLogos.jsx";

const skillCategoryCards = [
  {
    id: "frontend",
    title: "FRONTEND",
    items: [
      { name: "React.js", Logo: ReactLogo },
      { name: "Vite", Logo: ViteLogo },
      { name: "Tailwind CSS", Logo: TailwindLogo },
    ],
  },
  {
    id: "backend",
    title: "BACKEND",
    items: [
      { name: "Python", Logo: PythonLogo },
      { name: "Node.js", Logo: NodeLogo },
      {
        name: "Django / FastAPI",
        Logo: () => (
          <div className="flex items-center gap-1">
            <DjangoLogo className="h-6 w-6" />
            <FastAPILogo className="h-6 w-6" />
          </div>
        ),
      },
    ],
  },
  {
    id: "database",
    title: "DATABASE",
    items: [
      { name: "MongoDB", Logo: MongoLogo },
      { name: "MySQL", Logo: MySQLLogo },
      { name: "SQLite", Logo: SQLiteLogo },
    ],
  },
  {
    id: "ai-cloud",
    title: "AI / CLOUD",
    items: [
      { name: "OpenAI APIs", Logo: OpenAILogo },
      { name: "Google Colab", Logo: ColabLogo },
      { name: "AWS Cloud", Logo: AWSLogo },
      {
        name: "Render · Vercel",
        Logo: () => (
          <div className="flex items-center gap-1.5">
            <RenderLogo className="h-5.5 w-5.5" />
            <VercelLogo className="h-5 w-5" />
          </div>
        ),
      },
    ],
  },
];

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState(skillGroups[0].id);
  const [activeSkill, setActiveSkill] = useState(null);
  const group = skillGroups.find((g) => g.id === activeGroup);

  return (
    <section id="skills" className="py-24 sm:py-32 relative">
      {/* Background Soft Ambient Purple Glow */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="container-page">
        <SectionHeading
          eyebrow="Technical Skills"
          title="A technology ecosystem, not a percentage bar."
          description="Powered by industry-standard frameworks, tools, and models. Click any category for detailed notes."
        />

        {/* Authentic Brand Logomark Cards (4-Card Grid) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {skillCategoryCards.map((cat) => {
            const isSelected = activeGroup === cat.id || (activeGroup === "ai-ml" && cat.id === "ai-cloud") || (activeGroup === "devops" && cat.id === "ai-cloud");

            return (
              <motion.button
                key={cat.id}
                type="button"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onClick={() => {
                  const targetId = cat.id === "ai-cloud" ? "ai-ml" : cat.id;
                  setActiveGroup(targetId);
                  setActiveSkill(null);
                }}
                className={`group text-left relative flex flex-col justify-between rounded-[22px] border p-6 sm:p-7 backdrop-blur-sm transition-all duration-300 ${
                  isSelected
                    ? "border-accent/50 dark:border-accent-dark/60 bg-surface/70 dark:bg-surface-dark/70 shadow-soft dark:shadow-soft-dark ring-1 ring-accent/20"
                    : "border-line/70 dark:border-line-dark/70 bg-surface/30 dark:bg-surface-dark/30 hover:border-accent/40 dark:hover:border-accent-dark/40 hover:bg-surface/50 dark:hover:bg-surface-dark/50"
                }`}
              >
                <div>
                  {/* Category Uppercase Header */}
                  <h3 className="font-body text-[12px] font-bold tracking-[0.2em] uppercase text-muted dark:text-muted-dark pb-3 border-b border-line/40 dark:border-line-dark/40">
                    {cat.title}
                  </h3>

                  {/* Technology Brand Items with Project Logo Assets */}
                  <ul className="mt-5 space-y-4">
                    {cat.items.map((item) => {
                      const LogoComponent = item.Logo;
                      return (
                        <li key={item.name} className="flex items-center gap-4 group/item">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-transparent transition-transform duration-300 group-hover/item:scale-[1.08]">
                            <LogoComponent className="h-[28px] w-[28px] max-h-[30px] max-w-[30px] object-contain transition-transform duration-300 group-hover/item:scale-[1.08]" />
                          </div>
                          <span className="font-body text-[16px] sm:text-[17px] font-semibold text-ink dark:text-ink-dark tracking-tight transition-colors group-hover/item:text-accent dark:group-hover/item:text-accent-dark">
                            {item.name}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Detailed Category Deep-Dive Filter */}
        <div className="mt-14 pt-8 border-t border-line/50 dark:border-line-dark/50">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h4 className="font-display text-lg font-bold text-ink dark:text-ink-dark">
              Category Deep-Dive: <span className="text-accent dark:text-accent-dark">{group?.label}</span>
            </h4>

            <div className="flex flex-wrap gap-2">
              {skillGroups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setActiveGroup(g.id);
                    setActiveSkill(null);
                  }}
                  className={`rounded-full border px-4 py-1.5 font-body text-[13.5px] font-semibold tracking-tight transition-all duration-200 ${
                    activeGroup === g.id
                      ? "border-accent/40 bg-accent/10 text-accent dark:text-accent-dark"
                      : "border-line/70 dark:border-line-dark/70 text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark hover:border-line"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={activeGroup}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mt-6 rounded-[20px] border border-line/70 dark:border-line-dark/70 bg-surface/40 dark:bg-surface-dark/40 p-6 sm:p-7 backdrop-blur-sm"
          >
            <p className="font-body text-[15.5px] sm:text-[16.5px] leading-[1.7] text-muted dark:text-muted-dark max-w-prose">
              {group?.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {group?.skills.map((skill) => (
                <div
                  key={skill.name}
                  onMouseEnter={() => setActiveSkill(skill.name)}
                  onMouseLeave={() => setActiveSkill(null)}
                  className="relative rounded-xl border border-line/70 dark:border-line-dark/70 bg-base/60 dark:bg-base-dark/60 px-4 py-2 font-body text-[14.5px] font-semibold text-ink dark:text-ink-dark transition-all hover:border-accent/50 hover:text-accent dark:hover:text-accent-dark cursor-default"
                >
                  {skill.name}
                  {activeSkill === skill.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full z-20 mt-2 w-60 -translate-x-1/2 rounded-xl border border-line/80 dark:border-line-dark/80 bg-base dark:bg-base-dark p-3 text-center font-body text-[13px] font-normal leading-relaxed text-muted dark:text-muted-dark shadow-soft dark:shadow-soft-dark pointer-events-none"
                    >
                      {skill.note}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
