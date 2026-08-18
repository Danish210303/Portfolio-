import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-line-dark py-10">
      <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-[15px] font-semibold">{site.name}</p>
          <p className="text-[13px] text-muted dark:text-muted-dark">{site.title}</p>
          <p className="mt-1 font-mono text-[11.5px] text-muted dark:text-muted-dark">
            React · Node.js · Python · AI
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-full border border-line dark:border-line-dark hover:border-accent/40"
          >
            <Github className="h-[16px] w-[16px]" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-full border border-line dark:border-line-dark hover:border-accent/40"
          >
            <Linkedin className="h-[16px] w-[16px]" />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="grid h-9 w-9 place-items-center rounded-full border border-line dark:border-line-dark hover:border-accent/40"
          >
            <Mail className="h-[16px] w-[16px]" />
          </a>
        </div>
      </div>

      <p className="container-page mt-8 text-center font-mono text-[11.5px] text-muted dark:text-muted-dark sm:text-left">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
