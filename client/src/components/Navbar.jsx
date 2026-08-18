import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { navLinks, site } from "../data/site.js";
import { useScrollSpy } from "../hooks/useScrollSpy.js";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(navLinks.map((l) => l.id));
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function goToSection(id) {
    setOpen(false);
    if (!onHome) {
      navigate(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6"
      >
        <div
          className={`container-page flex h-[74px] items-center justify-between rounded-[20px] border border-line/70 dark:border-white/10 bg-white/85 dark:bg-[#0B0D14]/85 px-5 backdrop-blur-xl transition-all duration-300 ${
            scrolled ? "shadow-soft dark:shadow-soft-dark border-line dark:border-white/15" : ""
          }`}
        >
          <Link to="/" className="flex items-center gap-2.5 font-display text-[15px] sm:text-[16px] font-bold uppercase tracking-[0.06em] text-ink dark:text-ink-dark transition-opacity hover:opacity-90">
            <span className="grid h-[26px] w-[26px] place-items-center rounded-md bg-ink text-base dark:bg-ink-dark dark:text-base-dark text-[10px] font-extrabold font-display shadow-sm opacity-90">
              {site.initials}
            </span>
            DANISH P
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => goToSection(link.id)}
                className={`relative rounded-lg px-4 py-2 font-body text-[15px] font-medium transition-all duration-200 ${
                  activeId === link.id
                    ? "bg-surface/80 dark:bg-surface-dark/80 font-semibold text-ink dark:text-ink-dark"
                    : "text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark hover:bg-surface/40 dark:hover:bg-surface-dark/40"
                }`}
              >
                {link.label}
                {activeId === link.id && (
                  <motion.span
                    layoutId="active-nav-line"
                    className="absolute bottom-1 left-4 right-4 h-[2px] rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              title="GitHub Profile"
              aria-label="GitHub Profile"
              className="hidden h-[40px] w-[40px] place-items-center rounded-full border border-line/70 dark:border-white/10 bg-base/40 dark:bg-base-dark/40 text-ink dark:text-ink-dark transition-colors hover:border-accent/50 hover:bg-surface/50 dark:hover:bg-surface-dark/50 sm:grid"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              title="LinkedIn Profile"
              aria-label="LinkedIn Profile"
              className="hidden h-[40px] w-[40px] place-items-center rounded-full border border-line/70 dark:border-white/10 bg-base/40 dark:bg-base-dark/40 text-ink dark:text-ink-dark transition-colors hover:border-accent/50 hover:bg-surface/50 dark:hover:bg-surface-dark/50 sm:grid"
            >
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              title="Open menu"
              aria-label="Open menu"
              className="grid h-[40px] w-[40px] place-items-center rounded-full border border-line/70 dark:border-white/10 bg-base/40 dark:bg-base-dark/40 text-ink dark:text-ink-dark lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white/95 dark:bg-[#0B0D14]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-page flex items-center justify-between pt-6">
              <span className="font-display text-[15px] font-bold uppercase tracking-[0.06em] text-ink dark:text-ink-dark">DANISH P</span>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  title="Close menu"
                  aria-label="Close menu"
                  className="grid h-[40px] w-[40px] place-items-center rounded-full border border-line/70 dark:border-white/10 text-ink dark:text-ink-dark"
                >
                  <X className="h-[18px] w-[18px]" />
                </button>
              </div>
            </div>

            <motion.nav
              className="container-page mt-14 flex flex-col gap-3"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            >
              {navLinks.map((link) => (
                <motion.button
                  key={link.id}
                  type="button"
                  onClick={() => goToSection(link.id)}
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                  className="py-3 text-left font-display text-2xl font-bold text-ink dark:text-ink-dark border-b border-line/40 dark:border-line-dark/40"
                >
                  {link.label}
                </motion.button>
              ))}
            </motion.nav>

            <div className="container-page mt-10 flex items-center gap-6">
              <a href={site.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-muted dark:text-muted-dark hover:text-ink dark:hover:text-ink-dark">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
