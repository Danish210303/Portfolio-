import React from "react";

export function ReactLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/react.svg"
      alt="React"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function ViteLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/vite.png"
      alt="Vite"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function TailwindLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/tailwind css.png"
      alt="Tailwind CSS"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function PythonLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/python-logo.png"
      alt="Python"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function NodeLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/node.png"
      alt="Node.js"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function DjangoLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/django.png"
      alt="Django"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function FastAPILogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/fastapi.png"
      alt="FastAPI"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function MongoLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/mongodb.png"
      alt="MongoDB"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function MySQLLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/mysql.png"
      alt="MySQL"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function SQLiteLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/sqlite.png"
      alt="SQLite"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function OpenAILogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/Open ai.png"
      alt="OpenAI"
      className={`${className} object-contain dark:invert`}
      loading="eager"
    />
  );
}

export function AWSLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/aws.png"
      alt="AWS"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function StableDiffusionLogo({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#A855F7" d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
      <circle cx="12" cy="12" r="3" fill="#EC4899" />
    </svg>
  );
}

export function RenderLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/render.png"
      alt="Render"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function ColabLogo({ className = "h-7 w-7" }) {
  return (
    <img
      src="/googlecolab.png"
      alt="Google Colab"
      className={`${className} object-contain`}
      loading="eager"
    />
  );
}

export function VercelLogo({ className = "h-6 w-6" }) {
  return (
    <img
      src="/versel.png"
      alt="Vercel"
      className={`${className} object-contain dark:invert`}
      loading="eager"
    />
  );
}

export function TechMarquee() {
  const logos = [
    { name: "Python", component: PythonLogo },
    { name: "React", component: ReactLogo },
    { name: "FastAPI", component: FastAPILogo },
    { name: "Django", component: DjangoLogo },
    { name: "Node.js", component: NodeLogo },
    { name: "MongoDB", component: MongoLogo },
    { name: "Tailwind CSS", component: TailwindLogo },
    { name: "Vite", component: ViteLogo },
    { name: "OpenAI", component: OpenAILogo },
    { name: "AWS", component: AWSLogo },
    { name: "Vercel", component: VercelLogo },
  ];

  return (
    <div className="relative w-full overflow-hidden py-4">
      {/* Edge Gradient Fades */}
      <div className="absolute left-0 top-0 bottom-0 z-10 w-16 bg-gradient-to-r from-base dark:from-base-dark to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 z-10 w-16 bg-gradient-to-l from-base dark:from-base-dark to-transparent pointer-events-none" />

      <div className="animate-marquee flex items-center gap-10">
        {[...logos, ...logos].map((logo, idx) => {
          const LogoComp = logo.component;
          return (
            <div
              key={`${logo.name}-${idx}`}
              className="flex items-center gap-2.5 rounded-full border border-line/60 dark:border-white/10 bg-surface/50 dark:bg-surface-dark/50 px-4 py-2 text-xs font-semibold text-ink/80 dark:text-ink-dark/80 backdrop-blur-sm transition-transform hover:scale-105"
            >
              <LogoComp className="h-5 w-5" />
              <span>{logo.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

