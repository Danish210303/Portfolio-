import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className={`relative grid h-[40px] w-[40px] place-items-center rounded-full border border-line/70 dark:border-white/10 bg-base/40 dark:bg-base-dark/40 text-ink dark:text-ink-dark transition-colors hover:border-accent/50 hover:bg-surface/50 dark:hover:bg-surface-dark/50 ${className}`}
    >
      <Sun className="h-[18px] w-[18px] scale-100 opacity-100 transition-all duration-300 dark:scale-0 dark:opacity-0" />
      <Moon className="absolute h-[18px] w-[18px] scale-0 opacity-0 transition-all duration-300 dark:scale-100 dark:opacity-100" />
    </button>
  );
}
